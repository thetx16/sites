import numpy as np, struct, json
from scipy.spatial.transform import Rotation
from scipy import ndimage as ndi
from PIL import Image
b=open('neural/brain.glb','rb').read()
l=struct.unpack('<I',b[12:16])[0]
d=json.loads(b[20:20+l])
def acc(i):
 a=d['accessors'][i]; v=d['bufferViews'][a['bufferView']]; n=3 if a['type']=='VEC3' else 1
 t={5126:'f4',5125:'u4',5123:'u2',5121:'u1'}[a['componentType']]
 return np.ndarray((a['count'],n),dtype=t,buffer=b,offset=28+l+v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',np.dtype(t).itemsize*n),np.dtype(t).itemsize))
vs=[];fs=[];ns=[];groups=[]
for j,m in enumerate(d['meshes']):
 if not (j<8 or 10<=j<=13):continue
 for p in m['primitives']:
  v=acc(p['attributes']['POSITION'])
  f=acc(p['indices']).reshape(-1,3).astype(int)+sum(len(v) for v in vs)
  vs.append(v);fs.append(f);ns.append(acc(p['attributes']['NORMAL']));groups.extend([j]*len(v))
v=np.vstack(vs);f=np.vstack(fs);norm=np.vstack(ns);g=np.array(groups)
def normed(x): return x / np.maximum(1.e-11,np.linalg.norm(x,axis=-1,keepdims=True))
def sample(N,seed=702194,w=None):
 r=np.random.default_rng(seed)
 a,b,c=v[f].transpose(1,0,2)
 areas=np.linalg.norm(np.cross(b-a,c-a),axis=1)
 if w is not None:areas*=w
 ids=f[r.choice(len(f),N,p=areas/areas.sum())]
 x,y=r.random((2,N,1),dtype=np.float32);x=x**.5
 bary=np.hstack([1-x,x*(1-y),x*y])[...,None]
 def interp(q):return np.sum(q[ids]*bary,axis=1)
 return interp(v),normed(interp(norm)),ids,bary
def rot(yaw=-76,pitch=8,roll=0):
 return Rotation.from_euler('yxz',[yaw,pitch,roll],degrees=True).as_matrix().T.astype('f')
if __name__=='__main__':
 pts,n,ids,bary=sample(1700000)
 imgs=[]
 for yaw,pitch in [(-78,8),(0,8),(0,90)]:
  M=rot(yaw,pitch)
  x,y,z=(pts@M).T
  idx=(np.round(300-y*156)*600+np.round(300+x*156)).astype(int);depth=np.full(600*600,-3.)
  np.maximum.at(depth,idx,z)
  good=depth[idx]==z; xx=(n[good]@M)
  img=np.zeros((600*600,3));img[idx[good]]=np.clip((xx@[-.42,.63,.53])[:,None]*.7+.32,.05,1)*[188,223,247]
  imgs.append(img.reshape(600,600,3))
 Image.fromarray(np.hstack(imgs).astype('u1')).resize((1320,440)).save('solid.png')
