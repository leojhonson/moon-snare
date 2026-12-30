// Shapes as distance math, then turned into a mesh with surface nets.
import {STRIDE,Geo} from './geo.js';
import {len,sub,dot,clamp,lerp,mad} from './math.js';
export const sm=(a,b,k)=>{const h=clamp(.5+.5*(b-a)/k);return lerp(b,a,h)-k*h*(1-h)};      // smooth union
export const smx=(a,b,k)=>-sm(-a,-b,k);                                                   // smooth intersection
export const cut=(a,b,k)=>smx(a,-b,k);                                                    // a minus b
export const ell=(p,c,r)=>{const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k0=Math.hypot(x,y,z),k1=Math.hypot(x/r[0],y/r[1],z/r[2]);return k1<1e-9?-Math.min(...r):k0*(k0-1)/k1};
export const cap=(p,a,b,ra,rb=ra)=>{const ab=sub(b,a),t=clamp(dot(sub(p,a),ab)/dot(ab,ab));return len(sub(p,mad(a,ab,t)))-lerp(ra,rb,t)};
export const rbox=(p,c,h,r)=>{const q=[0,1,2].map(i=>Math.abs(p[i]-c[i])-h[i]+r);return Math.hypot(Math.max(q[0],0),Math.max(q[1],0),Math.max(q[2],0))+Math.min(0,Math.max(...q))-r};
export function mesh(f,lo,hi,h,o={}){const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/h)+1),[X,Y,Z]=n,D=new Float32Array(X*Y*Z),at=(i,j,k)=>i+X*(j+Y*k);
 for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)D[at(i,j,k)]=f([lo[0]+i*h,lo[1]+j*h,lo[2]+k*h]);
 const g=new Geo(20000,60000),id=new Int32Array(X*Y*Z).fill(-1),C=[];for(let c=0;c<8;c++)C.push([c&1,c>>1&1,c>>2]);const E=[];for(let a=0;a<8;a++)for(let b=a+1;b<8;b++){const d=a^b;if(d===1||d===2||d===4)E.push([a,b])}
 const {mat=3,part=0,ext=()=>0,uv=p=>[p[0],p[1]],proj=2}=o;
 for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){let m=0;const v=[];for(let c=0;c<8;c++){const q=D[at(i+C[c][0],j+C[c][1],k+C[c][2])];v.push(q);if(q<0)m|=1<<c}if(m===0||m===255)continue;let s=[0,0,0],w=0;for(const[a,b]of E){if((v[a]<0)===(v[b]<0))continue;const t=v[a]/(v[a]-v[b]);for(let q=0;q<3;q++)s[q]+=lerp(C[a][q],C[b][q],t);w++}
  let p=[lo[0]+(i+s[0]/w)*h,lo[1]+(j+s[1]/w)*h,lo[2]+(k+s[2]/w)*h];const e=h*.5,G=q=>{const x=f([q[0]+e,q[1],q[2]])-f([q[0]-e,q[1],q[2]]),y=f([q[0],q[1]+e,q[2]])-f([q[0],q[1]-e,q[2]]),z=f([q[0],q[1],q[2]+e])-f([q[0],q[1],q[2]-e]),l=Math.hypot(x,y,z)||1;return[x/l,y/l,z/l]};
  for(let q=0;q<proj;q++)p=mad(p,G(p),-f(p)*.9);const nn=G(p),u=uv(p);id[at(i,j,k)]=g.vert(p,o.nrm?o.nrm(p,nn):nn,u[0],u[1],typeof mat==='function'?mat(p):mat,part,ext(p,nn))}
 for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const a=D[at(i,j,k)]<0;
  if(a!==D[at(i+1,j,k)]<0){const q=[id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i,j-1,k)]];a?g.quad(q[0],q[1],q[2],q[3]):g.quad(q[0],q[3],q[2],q[1])}
  if(a!==D[at(i,j+1,k)]<0){const q=[id[at(i-1,j,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i-1,j,k)]];a?g.quad(q[0],q[3],q[2],q[1]):g.quad(q[0],q[1],q[2],q[3])}
  if(a!==D[at(i,j,k+1)]<0){const q=[id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i,j,k)],id[at(i-1,j,k)]];a?g.quad(q[0],q[1],q[2],q[3]):g.quad(q[0],q[3],q[2],q[1])}}
 return g}
