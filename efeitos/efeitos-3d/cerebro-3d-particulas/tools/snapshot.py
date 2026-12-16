import numpy as np
from geometry import rot
from PIL import Image
from scipy.ndimage import gaussian_filter
u=np.load('model.npz')
sp,sn,sao,ip,src,nn=[u[k] for k in ('sp','sn','sao','ip','src','nn')]
def render(yaw,pitch,roll=0,small=False):
 size=1000
 W=size; M=rot(yaw,pitch,roll)
 p=sp@M;x,y,z=p.T;n=sn@M
 f=1/(1-z/9.5);lam=np.maximum(0,n@np.array([-.47,.77,.58]))
 rim=(1-n[:,2].clip(0,1))**2
 bright=(.09+.91*sao**1.23)*(.35+.57*lam+.14*n[:,2]+.45*rim)*(.8+.2*z)
 rng=np.random.default_rng(9319)
 rand=rng.random(len(p))
 bright*=.27+.72*rand**1.55+.63*(rand>.94)
 C=(np.array([.05,.92,1.5])[None,:]+.42*np.maximum(0,bright[:,None]-.32)*[2.3,1,0])*bright[:,None]
 xx=np.round(500+x*f*245).astype(int);yy=np.round(500-y*f*245).astype(int)
 buf=np.zeros((W*W,3),'f');d=np.full(W*W,-4,'f')
 for a in range(-2,3):
  for b in range(-2,3):
   if a*a+b*b>5:continue
   j=(yy+a)*W+xx+b;np.maximum.at(d,j,z)
   vis=d[j]==z
   buf[j[vis]]=C[vis]*(.3+.7*np.exp(-.46*(a*a+b*b)))
 buf=buf.reshape(W,W,3)
 x,y,z=(src@M).T; f=1/(1-z/9.5)
 xx=np.round(500+x*f*245).astype(int);yy=np.round(500-y*f*245).astype(int)
 cc=(z+.06>d[yy*W+xx])
 yy=yy[cc];xx=xx[cc]
 dots=np.zeros_like(buf);dots[yy,xx]=rng.random((len(yy),1))**1.8*[13,29,37]
 buf+=gaussian_filter(dots,(1.23,1.23,0))+gaussian_filter(dots,(4.5,4.5,0))*1.9
 buf=buf+gaussian_filter(buf,(4,4,0))*.38+gaussian_filter(buf,(17,17,0))*.50
 return Image.fromarray(np.uint8(255*np.clip(buf,0,1)))
for name,ang in [('lateral',(-94,13,-3)),('frente',(0,21,0)),('superior',(0,90,0)),('posterior',(180,11,0))]:
 im=render(*ang)

 px=np.array(im.resize((112,112),Image.Resampling.LANCZOS))/255
 alpha=np.clip(px[:,:,2]*5,0,1)
 rgb=np.clip((px**.78*1.5)/(alpha[:,:,None]+.001),0,1)
 Image.fromarray(np.uint8(np.dstack([rgb,alpha])*255)).save('../'+name+'.webp',quality=95)
