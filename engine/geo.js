// A growable triangle bag. Every vertex: position 3, normal 3, uv 2, material, part, ext (11 floats).
// uv is in metres: u runs across the brush strokes, v runs along them. "part" splits outlines inside one mesh.
import {add,sub,mul,mad,cross,norm,dot,len,tp,td,lerp} from './math.js';
export const STRIDE=11;
export class Geo{
 constructor(nv=4096,ni=12288){this.v=new Float32Array(nv*STRIDE);this.i=new Uint32Array(ni);this.nv=0;this.ni=0;this.ver=0}
 clear(){this.nv=0;this.ni=0;this.ver++;return this}
 vert(p,n,u,v,mat,part=0,ext=0){if((this.nv+1)*STRIDE>this.v.length){const o=this.v;this.v=new Float32Array(o.length*2);this.v.set(o)}
  const o=this.nv*STRIDE,a=this.v;a[o]=p[0];a[o+1]=p[1];a[o+2]=p[2];a[o+3]=n[0];a[o+4]=n[1];a[o+5]=n[2];a[o+6]=u;a[o+7]=v;a[o+8]=mat;a[o+9]=part;a[o+10]=ext;return this.nv++}
 tri(a,b,c){if(this.ni+3>this.i.length){const o=this.i;this.i=new Uint32Array(o.length*2);this.i.set(o)}this.i[this.ni++]=a;this.i[this.ni++]=b;this.i[this.ni++]=c}
 quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d)}
 // grid of (nu+1)x(nv+1) points already pushed from index s
 grid(s,nu,nv,flip=false){const w=nu+1;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=s+j*w+i,b=a+1,c=a+w+1,d=a+w;flip?this.quad(a,d,c,b):this.quad(a,b,c,d)}}
 // recompute smooth normals for vertices s..e from triangles ts..te
 normals(s=0,ts=0){const a=this.v,I=this.i;for(let k=s;k<this.nv;k++){const o=k*STRIDE;a[o+3]=a[o+4]=a[o+5]=0}
  for(let t=ts;t<this.ni;t+=3){const x=I[t]*STRIDE,y=I[t+1]*STRIDE,z=I[t+2]*STRIDE,ax=a[y]-a[x],ay=a[y+1]-a[x+1],az=a[y+2]-a[x+2],bx=a[z]-a[x],by=a[z+1]-a[x+1],bz=a[z+2]-a[x+2],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;
   for(const o of[x,y,z]){a[o+3]+=nx;a[o+4]+=ny;a[o+5]+=nz}}
  for(let k=s;k<this.nv;k++){const o=k*STRIDE,l=Math.hypot(a[o+3],a[o+4],a[o+5])||1;a[o+3]/=l;a[o+4]/=l;a[o+5]/=l}}
 // weld the seam of a closed ring grid so its normals match
 weld(s,nu,nv){const a=this.v,w=nu+1;for(let j=0;j<=nv;j++){const p=(s+j*w)*STRIDE,q=(s+j*w+nu)*STRIDE;for(let k=3;k<6;k++){const m=a[p+k]+a[q+k];a[p+k]=a[q+k]=m}const l=Math.hypot(a[p+3],a[p+4],a[p+5])||1;for(let k=3;k<6;k++)a[p+k]=a[q+k]=a[p+k]/l}}
 addGeo(g,m,o={}){const s=this.nv,a=g.v;for(let k=0;k<g.nv;k++){const i=k*STRIDE,p=tp(m,[a[i],a[i+1],a[i+2]]),n=norm(td(m,[a[i+3],a[i+4],a[i+5]]));this.vert(p,n,a[i+6],a[i+7],o.mat??a[i+8],o.part??a[i+9],o.ext??a[i+10])}for(let t=0;t<g.ni;t++){if(this.ni+3>this.i.length){const q=this.i;this.i=new Uint32Array(q.length*2);this.i.set(q)}this.i[this.ni++]=g.i[t]+s}return s}
}
// ---- primitives --------------------------------------------------------------------------------
// loft: rings along frames. F = [{p,x,y}] (x,y span the ring plane). rad(i,a) -> [rx,ry] or function giving a point offset.
// shape(i,t,a) returns [dx,dy] in ring plane, a = angle, t=i/(n-1). Returns first vertex.
export function loft(g,F,seg,shape,o={}){const {mat=1,part=0,ext=0,cap=false,uScale=1,arc=[0,Math.PI*2],flip=false}=o,s=g.nv,ts=g.ni,n=F.length;let v=0;
 for(let i=0;i<n;i++){const f=F[i];if(i)v+=len(sub(f.p,F[i-1].p));let u=0,pp=null;
  for(let k=0;k<=seg;k++){const a=lerp(arc[0],arc[1],k/seg),d=shape(i,i/(n-1),a),z=d[2]||0,p=[f.p[0]+f.x[0]*d[0]+f.y[0]*d[1]+(z?f.z[0]*z:0),f.p[1]+f.x[1]*d[0]+f.y[1]*d[1]+(z?f.z[1]*z:0),f.p[2]+f.x[2]*d[0]+f.y[2]*d[1]+(z?f.z[2]*z:0)];if(pp)u+=len(sub(p,pp));pp=p;
   g.vert(p,[0,1,0],(o.uAng?a*o.uAng:u)*uScale,v,mat,typeof part==='function'?part(i,k):part,typeof ext==='function'?ext(i,k):ext)}}
 g.grid(s,seg,n-1,flip);g.normals(s,ts);if(Math.abs(arc[1]-arc[0]-Math.PI*2)<1e-6)g.weld(s,seg,n-1);
 if(cap){for(const e of[0,n-1]){const f=F[e],c=g.vert(f.p,mul(norm(cross(f.x,f.y)),e?1:-1),0,v*e/(n-1),mat,typeof part==='function'?part(e,0):part,typeof ext==='function'?ext(e,0):ext);for(let k=0;k<seg;k++){const a=s+e*(seg+1)+k;e?g.tri(c,a,a+1):g.tri(c,a+1,a)}}}
 return s}
// frames along a polyline, parallel transported from a starting side vector
export function frames(P,side=[1,0,0]){const n=P.length,F=[];let x=side;for(let i=0;i<n;i++){const z=norm(sub(P[Math.min(n-1,i+1)],P[Math.max(0,i-1)]));x=sub(x,mul(z,dot(x,z)));if(len(x)<1e-5)x=cross(z,[0,1,.3]);x=norm(x);F.push({p:P[i],x,y:cross(z,x),z})}return F}
export function tube(g,P,r,seg=8,o={}){const F=frames(P,o.side),R=typeof r==='function'?r:()=>r,fl=o.flat??1;return loft(g,F,seg,(i,t,a)=>{const q=R(t,i);return[Math.cos(a)*q,Math.sin(a)*q*fl]},o)}
// flat ribbon that faces the camera (or a fixed side). uv.x 0..1 across, uv.y 0..1 along when norm01
export function ribbon(g,P,w,o={}){const {eye,side,mat=17,part=0,ext=0,uv01=true,rows=1}=o,W=typeof w==='function'?w:()=>w,n=P.length,s=g.nv;let L=0;const seed=o.seed??0;
 for(let i=0;i<n;i++){const z=norm(sub(P[Math.min(n-1,i+1)],P[Math.max(0,i-1)]));if(i)L+=len(sub(P[i],P[i-1]));const to=eye?norm(sub(eye,P[i])):[0,0,1];let x=side??cross(z,to);x=norm(x);const h=W(i/(n-1),i),nn=eye?to:norm(cross(x,z));
  for(let k=0;k<=rows;k++){const q=k/rows*2-1;g.vert(mad(P[i],x,q*h),nn,uv01?q:q*h,uv01?i/(n-1)+seed*7:L,mat,part,typeof ext==='function'?ext(i/(n-1),i):ext)}}
 g.grid(s,rows,n-1);return s}
export function box(g,c,h,o={}){const {mat=0,part=0,ext=0,m=null}=o;const ax=[[1,0,0],[0,1,0],[0,0,1]];for(let a=0;a<3;a++)for(const sg of[-1,1]){const n=mul(ax[a],sg),u=ax[(a+1)%3],w=ax[(a+2)%3],hu=h[(a+1)%3],hw=h[(a+2)%3],s=g.nv;
  for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let p=[0,1,2].map(k=>c[k]+n[k]*h[a]+u[k]*i*hu+w[k]*j*hw),nn=n;if(m){p=tp(m,p);nn=norm(td(m,n))}
   // strokes run along the longer side
   const U=i*hu+c[(a+1)%3],V=j*hw+c[(a+2)%3];hu<hw?g.vert(p,nn,U,V,mat,part+a*2+(sg>0?1:0),ext):g.vert(p,nn,V,U,mat,part+a*2+(sg>0?1:0),ext)}sg>0?g.quad(s,s+1,s+2,s+3):g.quad(s,s+3,s+2,s+1)}}
export function lathe(g,prof,seg=32,o={}){const F=prof.map(([r,y])=>({p:[0,y,0],x:[1,0,0],y:[0,0,1],z:[0,1,0]}));return loft(g,F,seg,(i,t,a)=>[Math.cos(a)*prof[i][0],-Math.sin(a)*prof[i][0]],o)}
export function sphere(g,c,r,o={}){const N=o.n??24,R=Array.isArray(r)?r:[r,r,r],s=g.nv,{mat=0,part=0,ext=0}=o;for(let j=0;j<=N;j++)for(let i=0;i<=N*2;i++){const a=i/N*Math.PI,b=j/N*Math.PI,n=[Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)];g.vert([c[0]+n[0]*R[0],c[1]+n[1]*R[1],c[2]+n[2]*R[2]],norm([n[0]/R[0],n[1]/R[1],n[2]/R[2]]),a*R[0],b*R[1],mat,part,ext)}g.grid(s,N*2,N);return s}
