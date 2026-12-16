import numpy as np, trimesh, json
from scipy.interpolate import splprep,splev
from skimage.measure import marching_cubes
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
from scipy.ndimage import gaussian_filter
from numba import njit

import os
O=Path(os.environ.get('ZIKI_OUT', '.')); O.mkdir(parents=True, exist_ok=True); meshes=[]
blue=np.array([43,120,209]); dark=np.array([24,40,91]); aqua=np.array([74,205,239]); pink=np.array([211,111,165]);

def smooth(a,b,k):
 h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)

def ell(X,Y,Z,c,r,ang=0):
 x=X-c[0]; y=Y-c[1]; z=Z-c[2]; co=np.cos(ang); si=np.sin(ang); xx=co*x+si*y; yy=-si*x+co*y
 q=np.sqrt((xx/r[0])**2+(yy/r[1])**2+(z/r[2])**2); return (q-1)*min(r)

def capsule(X,Y,Z,a,b,r1,r2):
 x=X-a[0]; y=Y-a[1]; z=Z-a[2]; v=np.array(b)-a; t=np.clip((x*v[0]+y*v[1]+z*v[2])/(v@v),0,1)
 return np.sqrt((x-t*v[0])**2+(y-t*v[1])**2+(z-t*v[2])**2)-(r1+(r2-r1)*t)

def material(m,name,c,rough=.68,metal=0):
 m.visual=trimesh.visual.TextureVisuals(uv=np.zeros((len(m.vertices),2)),material=trimesh.visual.material.PBRMaterial(name=name,baseColorFactor=np.r_[np.array(c)/255,1],roughnessFactor=rough,metallicFactor=metal));meshes.append((name,m));return m

def vc(m,name,colors):
 m.visual.vertex_colors=np.column_stack([np.clip(colors,0,255).astype(np.uint8),np.full(len(m.vertices),255,np.uint8)]);meshes.append((name,m));return m

def sphere(name,c,r,color,rot=0,rough=.65,sub=3):
 m=trimesh.creation.icosphere(subdivisions=sub);m.vertices*=r
 if rot:
  m.apply_transform(trimesh.transformations.rotation_matrix(rot,[0,0,1]))
 m.vertices+=c;return material(m,name,color,rough)

# --- Canonical body refined against front/back/profile crops ---
step=.0115
x=np.arange(-1.25,1.25+step,step,dtype=np.float32);y=np.arange(-.05,3.15+step,step,dtype=np.float32);z=np.arange(-1.0,1.02+step,step,dtype=np.float32)
X,Y,Z=np.meshgrid(x,y,z,indexing='ij',sparse=True)
f=ell(X,Y,Z,(0,1.0,-.02),(.42,.62,.34)) # lower torso

def add(c,r,ang=0,k=.09):
 global f;f=smooth(f,ell(X,Y,Z,c,r,ang),k)

def cap(a,b,r1,r2,k=.06):
 global f;f=smooth(f,capsule(X,Y,Z,a,b,r1,r2),k)

# torso + chest + neck + head volumes
add((0,.66,-.03),(.46,.34,.34),k=.11)
add((0,1.12,-.005),(.42,.52,.33),k=.11)
add((0,1.72,.06),(.45,.36,.33),k=.11)
add((0,2.29,-.01),(.72,.56,.50),k=.11)  # cranium
add((0,2.04,.19),(.53,.28,.36),k=.10)   # muzzle plane
add((0,1.88,.07),(.35,.25,.28),k=.10)   # cheeks / lower face
for s in (-1,1):
 add((s*.40,2.04,.10),(.28,.28,.35),k=.10)
 # shoulders and arms, more faithful downward drop and four digits
 cap((s*.31,1.50,.00),(s*.60,1.22,.015),.16,.135,.08)
 cap((s*.60,1.22,.015),(s*.84,1.02,.04),.136,.10,.07)
 add((s*.89,.97,.055),(.14,.16,.105),s*.42,.07)
 for i in range(4):
  off=(-0.5+i)*0.055
  a=(s*(.88+off),.95-0.01*i,.10-0.012*i); b=(s*(.95+off),.82+0.04*i,.11-0.015*i)
  cap(a,b,.043,.030,.028)
 # thighs, calves and feet with 4 toes
 add((s*.28,.54,-.035),(.25,.35,.28),s*.06,.10)
 add((s*.29,.27,-.005),(.18,.22,.22),k=.08)
 add((s*.30,.13,.13),(.24,.13,.33),k=.08)
 for i in range(4):
  tx=s*(-.02 + .11*i)
  add((tx,.122,.36),(.075,.083,.108),k=.04)
# tail
cap((0,.61,-.29),(0,.58,-.55),.125,.11,.06)
cap((0,.58,-.55),(0,.74,-.66),.11,.08,.055)
# top tuft
for (a,b,r1,r2) in [((-.10,2.78,-.05),(-.16,2.96,-.08),.08,.020),((.01,2.79,-.03),(.02,3.03,-.07),.09,.022),((.10,2.79,-.05),(.16,2.91,-.11),.08,.020)]:
 cap(a,b,r1,r2,.05)

f=gaussian_filter(f,.6)
v,faces,_,_=marching_cubes(f,level=0,spacing=(step,step,step),gradient_direction='ascent',allow_degenerate=False)
v+=np.array([x[0],y[0],z[0]])
m=trimesh.Trimesh(v,faces,process=False); m.fix_normals()
if m.volume<0: m.invert()
if not m.is_watertight: trimesh.repair.fill_holes(m)

# body color fields
v=m.vertices; xx,yy,zz=v.T
col=np.tile(blue.astype(float),(len(v),1))
def paint(mask,c):
 global col; mask=np.clip(mask,0,1); col=col*(1-mask[:,None])+np.array(c)*mask[:,None]
def soft(q,w=.07):return np.clip((1-q)/w+.5,0,1)
# belly patch more faithful
q=((xx/.31)**2+((yy-1.03)/.60)**2)**.5; paint(soft(q,.11)*np.clip((zz-.05)/.14,0,1),[92,204,238])
# muzzle/eye surrounds/chin
q=((xx/.52)**2+((yy-2.01)/.22)**2)**.5; paint(soft(q,.14)*np.clip((zz-.15)/.14,0,1),[82,196,237])
for sign in (-1,1):
 q=np.sqrt(((xx-sign*.30)/.24)**2+((yy-2.30)/.30)**2);paint(soft(q,.10)*np.clip((zz-.15)/.12,0,1),[84,201,241])
smile=1.97+.10*(np.abs(xx)/.45)**2
paint(np.clip((.014-np.abs(yy-smile))/.008+.5,0,1)*np.clip((.46-np.abs(xx))/.04,0,1)*np.clip((zz-.22)/.12,0,1),[21,67,110])
# dorsal markings and side spots
for cy,rx,ry in [(2.56,.10,.09),(2.44,.18,.10),(2.29,.31,.12),(2.10,.12,.11),(1.42,.09,.08),(1.28,.19,.09),(1.11,.24,.10),(.92,.26,.10),(.77,.11,.10)]:
 q=np.sqrt((xx/rx)**2+((yy-cy)/ry)**2);paint(soft(q,.08)*np.clip((-zz-.12)/.14,0,1),[27,66,143])
for s in (-1,1):
  for cx,cy,rx,ry in [(s*.43,1.55,.07,.05),(s*.46,1.36,.08,.06),(s*.44,.42,.07,.05)]:
   q=np.sqrt(((xx-cx)/rx)**2+((yy-cy)/ry)**2);paint(soft(q,.08)*np.clip((-zz+.03)/.16,0,1),[35,77,157])
# No-op from original omitted.
vc(m,'continuous_body',col)

# ears, slightly larger and more upright with notched outer silhouette
outline=np.array([[.50,2.03],[.64,2.00],[.84,2.05],[1.05,2.19],[1.20,2.35],[1.28,2.50],[1.20,2.56],[1.31,2.66],[1.35,2.86],[1.31,3.03],[1.20,3.09],[1.08,3.04],[.95,2.90],[.84,2.70],[.73,2.48],[.61,2.31]])
tck,_=splprep(np.vstack([outline,outline[0]]).T,s=0.00035,per=True)
poly=np.array(splev(np.linspace(0,1,112,endpoint=False),tck)).T
for s in (-1,1):
 center=np.array([.99,2.56]); n=len(poly); rings=22; vs=[]; cs=[]; fs=[]
 for side in [1,-1]:
  for j in range(rings):
   r=.001+(1-.001)*j/(rings-1); pts=center+(poly-center)*r
   basez=-.06-.33*(pts[:,0]-.6)-.07*(pts[:,1]-2.4)
   thickness=.12*np.sqrt(np.maximum(0,1-r*r))+.008
   z=basez+(thickness*(.36+.62*r*r) if side==1 else -thickness)
   vs.extend(np.column_stack([s*pts[:,0],pts[:,1],z]))
   edge=np.clip((r-.76)/.17,0,1);inner=np.array([227,144,189])*(.89+.11*r)
   c=inner*(1-edge)+blue*edge if side==1 else blue*(.84+.16*r)
   cs.extend(np.tile(c,(n,1)))
 for side in range(2):
  off=side*rings*n
  for j in range(rings-1):
   for i in range(n):
    a=off+j*n+i;b=off+j*n+(i+1)%n;c=a+n;d=b+n;fs.extend([(a,b,c),(b,d,c)])
  for i in range(1,n-1): fs.append((off,off+i,off+i+1))
 for i in range(n):
  a=(rings-1)*n+i;b=(rings-1)*n+(i+1)%n;c=a+rings*n;d=b+rings*n;fs.extend([(a,c,b),(b,c,d)])
 ear=trimesh.Trimesh(np.array(vs),np.array(fs),process=False); ear.fix_normals(); vc(ear,f'ear_{s}',np.array(cs))

# Eyes: reduce lateral bulge and move slightly inward / forward to match profile better.
for s in (-1,1):
 eye=trimesh.creation.icosphere(subdivisions=5); eye.vertices*=np.array([.185,.245,.145]); eye.vertices+=np.array([s*.285,2.30,.335]); ex,ey,ez=eye.vertices.T
 dx=(ex-s*.272)/.145; dy=(ey-2.30)/.198; rad=np.sqrt(dx*dx+dy*dy); front=np.clip((ez-.325)/.058,0,1)
 colors=np.tile(np.array([150,228,247],float),(len(ex),1))
 iris=np.clip((1-rad)/.08+.5,0,1)*front
 iris_col=np.tile(np.array([14,77,143],float),(len(ex),1)); iris_col+=np.clip((rad-.52)/.46,0,1)[:,None]*np.array([8,52,58])
 colors=colors*(1-iris[:,None])+iris_col*iris[:,None]
 pupil=np.clip((.70-rad)/.055+.5,0,1)*front; colors=colors*(1-pupil[:,None])+np.array([6,13,30])*pupil[:,None]
 glint=np.clip((1-np.sqrt(((ex-s*.310)/.040)**2+((ey-2.375)/.050)**2))/.16+.5,0,1)*front; colors=colors*(1-glint[:,None])+np.array([248,254,255])*glint[:,None]
 glint2=np.clip((1-np.sqrt(((ex-s*.242)/.014)**2+((ey-2.238)/.017)**2))/.25+.5,0,1)*front; colors=colors*(1-glint2[:,None])+np.array([120,204,252])*glint2[:,None]
 vc(eye,f'eye_{s}',colors)
 # brows slightly less bulky and closer to reference arc
 def tube(name,points,radii,color,rough=.7):
  points=np.array(points); tck,_=splprep(points.T,s=0,k=min(3,len(points)-1)); u=np.linspace(0,1,48); p=np.array(splev(u,tck)).T; d=np.array(splev(u,tck,der=1)).T; rr=np.interp(u,np.linspace(0,1,len(radii)),radii); vs=[]; fs=[]; N=16
  for q,t,r in zip(p,d,rr):
   t=t/np.linalg.norm(t); a=np.cross(t,[0,0,1]);
   if np.linalg.norm(a)<1e-6: a=np.array([1,0,0])
   else: a/=np.linalg.norm(a)
   b=np.cross(t,a)
   vs.extend(q+r*(np.cos(np.arange(N)*2*np.pi/N)[:,None]*a+np.sin(np.arange(N)*2*np.pi/N)[:,None]*b))
  for j in range(len(p)-1):
   for i in range(N):
    a=j*N+i;b=j*N+(i+1)%N;c=a+N;dd=b+N;fs.extend([(a,b,c),(b,dd,c)])
  for i in range(1,N-1): fs.extend([(0,i+1,i),((len(p)-1)*N,(len(p)-1)*N+i,(len(p)-1)*N+i+1)])
  mm=trimesh.Trimesh(vs,fs,process=True); mm.fix_normals(); return material(mm,name,color,rough)
 tube(f'brow_{s}',[(s*.10,2.53,.38),(s*.20,2.63,.37),(s*.34,2.68,.29),(s*.47,2.60,.24)],[.022,.055,.058,.020],[22,48,100])
 for i in range(4):
  xx=s*(-.02 + .11*i)
  sphere(f'toe_claw_{s}_{i}',(xx,.125,.445),(.038,.046,.057),[31,49,89],0,.36,2)
  off=(-0.5+i)*0.055
  sphere(f'hand_claw_{s}_{i}',(s*(.95+off),.84+0.04*i,.11-0.015*i),(.028,.041,.034),[31,49,89],s*.20,.38,2)

# nose smaller and less protruding
sphere('nose',(0,2.18,.49),(.20,.145,.12),[23,39,86],0,.24,4)
for s in (-1,1): sphere(f'nostril_{s}',(s*.105,2.14,.58),(.036,.025,.013),[7,14,37],s*.35,.55,2)

scene=trimesh.Scene()
for name,mesh in meshes: scene.add_geometry(mesh,node_name=name,geom_name=name)
out_glb=O/'ZIKI-V5-Solido.glb'; scene.export(out_glb)
report={'method':'manual procedural volumetric sculpt refinement from V4, no external MCP/plugins','source':'ZIKI approved reference crops front/back/profile; manual anatomical correction','vertices':int(sum(len(m.vertices) for _,m in meshes)),'triangles':int(sum(len(m.faces) for _,m in meshes)),'parts':len(meshes),'all_parts_watertight':all(m.is_watertight for _,m in meshes),'body_watertight':meshes[0][1].is_watertight,'body_components':len(meshes[0][1].split()),'non_watertight':[n for n,m in meshes if not m.is_watertight],'bounds':scene.bounds.tolist(),'changes':['reduced eye protrusion in profile','refined torso/head proportions','four toes and four hand digits','smaller nose and tighter muzzle plane','side spots and dorsal markings adjusted','ears enlarged and reshaped','brows reshaped and slightly reduced'],'limitations':['separate intentional facial/ear/claw components, not production retopology','no rig, morphs or animation yet','manual interpretation from limited crops; no true multiview neural reconstruction','materials/colors are procedural; no UV texture painting']}
(O/'ZIKI-V5-Auditoria.json').write_text(json.dumps(report,indent=2,ensure_ascii=False))
print(report)

@njit
def raster(out,depth,pts,faces,colors):
 H,W=depth.shape
 for f in faces:
  a,b,c=pts[f[0]],pts[f[1]],pts[f[2]]
  xmin=max(0,int(np.floor(min(a[0],b[0],c[0]))));xmax=min(W-1,int(np.ceil(max(a[0],b[0],c[0]))));ymin=max(0,int(np.floor(min(a[1],b[1],c[1]))));ymax=min(H-1,int(np.ceil(max(a[1],b[1],c[1]))))
  den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
  if abs(den)<1e-8: continue
  for yy in range(ymin,ymax+1):
   for xx in range(xmin,xmax+1):
    u=((b[1]-c[1])*(xx+.5-c[0])+(c[0]-b[0])*(yy+.5-c[1]))/den;v=((c[1]-a[1])*(xx+.5-c[0])+(a[0]-c[0])*(yy+.5-c[1]))/den;w=1-u-v
    if min(u,v,w)<0: continue
    z=u*a[2]+v*b[2]+w*c[2]
    if z>depth[yy,xx]:
      depth[yy,xx]=z
      for k in range(3): out[yy,xx,k]=min(255,max(0,u*colors[f[0],k]+v*colors[f[1],k]+w*colors[f[2],k]))

def render(az,el=0,size=680):
 a,e=np.deg2rad([az,el]); eye=np.array([np.sin(a)*np.cos(e),np.sin(e),np.cos(a)*np.cos(e)]); right=np.array([np.cos(a),0,-np.sin(a)]); up=np.cross(eye,right); center=np.array([0,1.55,0]); scale=size/3.5
 yy,xx=np.indices((size,size)); g=np.clip(1-((xx-size*.5)**2+(yy-size*.44)**2)/(size*.75)**2,0,1); out=np.stack([9+g*13,16+g*22,29+g*34],axis=-1).astype(np.uint8); depth=np.full((size,size),-1e6)
 light=eye*.65+up*.65-right*.4; light/=np.linalg.norm(light); half=(light+eye); half/=np.linalg.norm(half)
 for name,m in meshes:
  p=m.vertices-center; pts=np.column_stack([p@right*scale+size*.5,-p@up*scale+size*.5,p@eye]); n=m.vertex_normals
  if m.visual.kind=='vertex': color=m.visual.vertex_colors[:,:3].astype(float); rough=.65
  else: color=np.tile(np.asarray(m.visual.material.baseColorFactor[:3],float),(len(m.vertices),1)); rough=m.visual.material.roughnessFactor
  d=np.clip(n@light,0,1); rim=np.power(np.clip(1-n@eye,0,1),3)*.16; spec=np.power(np.clip(n@half,0,1),max(6,(1-rough)*70))*(1-rough)*105
  color=np.clip(color*(.48+.57*d+rim)[:,None]+spec[:,None]+rim[:,None]*np.array([28,48,80]),0,255)
  raster(out,depth,np.ascontiguousarray(pts),np.ascontiguousarray(m.faces),np.ascontiguousarray(color))
 return Image.fromarray(out)

views=[('FRENTE',0,0),('3/4',35,8),('PERFIL',90,0),('COSTAS',180,0)]
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',19)
canvas=Image.new('RGB',(1360,1420),(9,16,29));draw=ImageDraw.Draw(canvas)
for i,(label,az,el) in enumerate(views):
 im=render(az,el);x0=(i%2)*680;y0=(i//2)*710;canvas.paste(im,(x0,y0));draw.text((x0+25,y0+680),label,font=font,fill=(185,211,238))
canvas.save(O/'ZIKI-V5-Preview.jpg',quality=92)
