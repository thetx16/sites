#include <vector>
#include <algorithm>
#include <cmath>
using namespace std;
// Rasterize the projected triangles. Accumulate either surface visibility
// at each vertex or scan line parity, in the direction of the local z axis.
extern "C" void scan(float* v,int nv,int* f,int nf,int dim,float* ao,unsigned short* mask,unsigned short group){
  vector<float> zmax(dim*dim,-1e5);
  for(int t=0;t<nf;t++){
    float *a=v+3*f[3*t],*b=v+3*f[3*t+1],*c=v+3*f[3*t+2];
    float bx=b[0]-a[0],by=b[1]-a[1],cx=c[0]-a[0],cy=c[1]-a[1],det=bx*cy-by*cx;
    if(fabs(det)<1e-9f)continue;
    int y0=max(0,int(ceil(min({a[1],b[1],c[1]})))),y1=min(dim-1,int(floor(max({a[1],b[1],c[1]}))));
    int x0=max(0,int(ceil(min({a[0],b[0],c[0]})))),x1=min(dim-1,int(floor(max({a[0],b[0],c[0]}))));
    for(int y=y0;y<=y1;y++) for(int x=x0;x<=x1;x++){
      float u=((x-a[0])*cy-(y-a[1])*cx)/det,w=(-(x-a[0])*by+(y-a[1])*bx)/det;
      if(u<0||w<0||u+w>1)continue;
      float z=a[2]+(b[2]-a[2])*u+(c[2]-a[2])*w;
      if(group)mask[(dim*y+x)*dim+clamp((int)ceil(z),0,dim-1)]^=group;
      else zmax[dim*y+x]=max(zmax[dim*y+x],z);
    }
  }
  if(!group) for(int i=0;i<nv;i++){
    auto a=v+i*3;int x=round(a[0]),y=round(a[1]);
    if(x>0&&x<dim&&y>0&&y<dim)ao[i]=a[2]+2.3f>zmax[dim*y+x];
  }
}
