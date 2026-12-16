from geometry import *
from scipy.spatial import cKDTree
import ctypes as C
lib=C.CDLL('./vis.so')
def scan(p,faces,n,mask,gr=0):
 p=np.ascontiguousarray(p,dtype=np.float32); faces=np.ascontiguousarray(faces,dtype=np.int32)
 visible=np.empty(len(p),'f')
 lib.scan(C.c_void_p(p.ctypes.data),len(p),C.c_void_p(faces.ctypes.data),len(faces),n,C.c_void_p(visible.ctypes.data),C.c_void_p(mask.ctypes.data),gr)
 return visible
# Area lights at Fibonacci directions, cosine weighted visibility
AO=np.zeros(len(v));tot=AO.copy()
N=100
for i in range(N):
 ax=rot(137.50776*i,np.arcsin(2*(i+.5)/N-1)*180/np.pi)
 weight=np.maximum(0,norm@ax[:,2])
 ao=scan((v@ax)*165+384,f,768,AO)
 AO+=weight*ao;tot+=weight
AO=np.clip(AO/(.001+tot),0,1)
for it in range(2):
 ids=f.reshape(-1);values=(AO[f].mean(axis=1)).repeat(3)
 AO=AO*.42+.58*np.bincount(ids,weights=values)/np.maximum(1,np.bincount(ids))
print('AO quantiles',np.percentile(AO,[0,10,20,35,50,70,80,90,100]))
# Three perpendicular sweeps on the 12 anatomical regions.
D=248;scale=64.0;shift=np.array([.127,.432,.255])+D/2
p=v*scale+shift
inside=np.zeros((D,D,D),'u1')
for k in range(3):
 mask=np.zeros((D,D,D),'u2')
 perm=np.roll(np.arange(3),k)
 for i,m in enumerate(fs): scan(p[:,perm],m,D,mask,1<<i)
 rays=np.bitwise_xor.accumulate(mask,axis=-1)
 valid=(rays & ~rays[:,:,-1:])!=0
 inside+=valid.transpose(np.argsort(perm[[1,0,2]]))
print('voxels',np.bincount(inside.ravel()))
solid=inside>=2
# Fill enclosed numerical gaps inside the sampled lobes.
solid=ndi.binary_fill_holes(solid)
# Interpolate the deep volume missing between the cortical meshes using
# three mutually orthogonal silhouettes. Keep the exterior landmarks and
# the open superior portion of the longitudinal fissure.
def interpolate_volume(solid):
 sx,sy,sz=solid.shape
 mask=ndi.maximum_filter(solid,size=(3,3,3))
 span=np.zeros_like(mask,dtype='u1')
 for ax in range(3):
  a=mask.swapaxes(0,ax)
  bounded=np.logical_or.accumulate(a,axis=0)&np.logical_or.accumulate(a[::-1],axis=0)[::-1]
  span+=bounded.swapaxes(0,ax)
 x,y,z=np.ogrid[:sx,:sy,:sz]
 X=np.abs(x-shift[0])/scale;Y=(y-shift[1])/scale;Z=(z-shift[2])/scale
 inside=(span>=2)&(Y>-.42)&(X<1.20)&(Z<1.53)
 surround=(span>=1)&((X/1.06)**2+((Y-.43)/.84)**2+((Z+.05)/1.4)**2<1)
 # Close narrow gaps with a distance field, removing single-voxel outliers.
 filled=ndi.binary_fill_holes(inside|surround|solid)
 filled=ndi.gaussian_filter(filled.astype('f'),sigma=3.8)>.56
 reduced=filled[::2,::2,::2]
 wrapped=ndi.distance_transform_edt(np.pad(~reduced,11,constant_values=True))<9.5
 filled=ndi.distance_transform_edt(wrapped)[11:-11,11:-11,11:-11]>10.5
 core=ndi.zoom(filled.astype('f'),2,order=1)>.53
 # Keep the lateral cleft and the separation between hemispheres.
 core&=~((Y>.94)&(X<.05+.17*(Y-.94)))
 core&=~((X>.93)&(Y<.10)&(Y>-.12)&(Z>-.48))
 return core&~solid
core=interpolate_volume(solid)
print('Original region voxels',solid.sum(),'Inferred core voxels',core.sum())
solid|=core

rng=np.random.default_rng(702194)
inds=np.unravel_index(rng.choice(np.flatnonzero(solid),170000,replace=False),solid.shape)
ip=(np.stack(inds,axis=1)-shift+rng.uniform(-.48,.48,(170000,3)))/scale
print("Samples in approximated fill",core[inds].sum())
sp,sn,ids,bary=sample(330000,702194,.105+.895*np.sqrt(AO[f].mean(axis=1)))
sao=np.sum(AO[ids]*bary[:,:,0],axis=1)
# Convert the normal to octahedral coordinates
def pack(x,n,occ):
 uv=n/np.abs(n).sum(axis=1,keepdims=True).clip(.00001)
 uv=np.where(uv[:,2:]<0,(1-np.abs(uv[:,1::-1]))*np.where(uv[:,:2]>=0,1,-1),uv[:,:2])
 vertices=np.rint(x*15800).astype('<i2').view('u1')
 attrs=np.column_stack((np.clip(uv*127+128,0,255),occ,rng.integers(0,256,len(x)))).astype('u1')
 return np.hstack([vertices,attrs])
ss=pack(sp,sn,np.round(sao*253)+1)
ii=pack(ip,normed(ip),np.zeros(len(ip)))
# Exact proportions for all LOD levels. Reserve the first outer samples for tracers.
data=np.concatenate([ss.reshape(-1,33,10),ii.reshape(-1,17,10)],axis=1).reshape(-1,10)
show=np.where(sao>.49)[0][:4100];src=sp[show];nn=sn[show];lineTree=cKDTree(src)
dist,ix=lineTree.query(src,5)
edges=np.array([(i,j) for i,row in enumerate(ix) for k,j in enumerate(row[1:]) if j>i and dist[i,k+1]<.223 and nn[i]@nn[j]>.16],dtype='<u2')
print('data',data.shape,'edges',len(edges),'inside',len(ii),'lit',len(show))
nodes=pack(src+nn*.017,nn,np.round(sao[show]*253)+1)
with open('../cortex.bin','wb') as file:
 file.write(struct.pack('<4I',0x3446544e,len(data),len(nodes),edges.size))
 file.write(data.tobytes()+nodes.tobytes()+edges.tobytes())
np.savez('model.npz',sp=sp,sn=sn,sao=sao,ip=ip,src=src,edges=edges,nn=nn)
