// Joinery for the sets: planes, mitred frames, turned legs, trees and lamps.
import {Geo,loft,tube,box,lathe,ribbon} from '../engine/geo.js';
import {add,sub,mul,mad,norm,cross,len,mix3,lerp,rng,n1,tp,td} from '../engine/math.js';
export const TAU=Math.PI*2;
// flat rectangle: centre, half axes a (u, across strokes) and b (v, along strokes), split for clean interpolation
export function plane(g,c,a,b,n,mat,o={}){const nu=o.nu??1,nv=o.nv??1,s=g.nv,la=len(a),lb=len(b);for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const x=i/nu*2-1,y=j/nv*2-1,p=add(c,add(mul(a,x),mul(b,y)));g.vert(p,n,o.uv01?x:(x*la+(o.u0??0)),o.uv01?y:(y*lb+(o.v0??0)),mat,o.part??0,o.ext??0)}g.grid(s,nu,nv);return s}
// mitred frame: a profile [[distance out from the opening, height off the wall],...] swept round a rectangle
// M places it: local x right, y up, z out of the wall
export function frame(g,M,hw,hh,prof,mat,o={}){const C=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let k=0;k<4;k++){const A=C[k],B=C[(k+1)%4];for(let i=0;i<prof.length-1;i++){const[d0,z0]=prof[i],[d1,z1]=prof[i+1];const P=(c,d,z)=>tp(M,[c[0]*(hw+d),c[1]*(hh+d),z]);const a=P(A,d0,z0),b=P(B,d0,z0),c=P(B,d1,z1),e=P(A,d1,z1);let n=norm(cross(sub(b,a),sub(e,a)));if(n[0]*M[8]+n[1]*M[9]+n[2]*M[10]<-.01)n=mul(n,-1);const L=len(sub(b,a)),w=len(sub(e,a)),s=g.nv,u0=(o.u0??0)+i*.13+k*.7;const pt=(o.part??0)+(o.group?o.group[i]:o.split===false?0:i),ex=Array.isArray(o.ext)?o.ext[i]:o.ext??0;g.vert(a,n,u0,0,mat,pt,ex);g.vert(b,n,u0,L,mat,pt,ex);g.vert(c,n,u0+w,L,mat,pt,ex);g.vert(e,n,u0+w,0,mat,pt,ex);g.quad(s,s+1,s+2,s+3)}}}
export function turned(g,x,z,prof,mat,o={}){const s=g.nv;lathe(g,prof,o.seg??16,{mat,part:o.part??0,ext:o.ext??0});for(let k=s;k<g.nv;k++){g.v[k*11]+=x;g.v[k*11+2]+=z}}
export function lamp(g,x,z,o={}){const h=o.h??3.3,p=o.part??0,m=24;
 turned(g,x,z,[[.0,0],[.17,0],[.17,.10],[.13,.13],[.13,.42],[.15,.46],[.10,.52],[.065,.62],[.05,.95],[.066,1.0],[.045,1.05],[.036,h-.75],[.055,h-.70],[.036,h-.65],[.03,h-.42],[.07,h-.36],[.09,h-.32],[.0,h-.31]],m,{part:p,ext:.05,seg:10});
 tube(g,[[x-.24,h-.62,z],[x+.24,h-.62,z]],.012,5,{mat:m,part:p+1,ext:.2});
 // lantern: glowing glass inside four iron ribs
 const b=h-.31,t=h+.12;loft(g,[[.085,b],[.15,t]].map(([r,y])=>({p:[x,y,z],x:[1,0,0],y:[0,0,1],z:[0,1,0],r})),8,(i,q,a)=>{const r=i?.145:.085;return[Math.cos(a)*r,-Math.sin(a)*r]},{mat:21,part:p+2,ext:.95});
 for(let k=0;k<4;k++){const a=k/4*TAU+.4,c=Math.cos(a),s=Math.sin(a);tube(g,[[x+c*.09,b,z+s*.09],[x+c*.155,t,z+s*.155]],.010,4,{mat:m,part:p+3})}
 turned(g,x,z,[[.19,t],[.185,t+.03],[.10,t+.14],[.05,t+.17],[.035,t+.22],[.045,t+.25],[.0,t+.31]],m,{part:p+4,ext:.1,seg:10})}
// a bare tree by recursion, with noisy leaf cards hung on the twigs
export function tree(g,x,z,o={}){const R=rng(o.seed??1),P=o.part??0,H=o.h??6;const grow=(p,d,L,r,k)=>{const pts=[p];let q=p,e=d;for(let i=0;i<4;i++){e=norm(add(e,[(R()-.5)*.4,(R()-.35)*.18,(R()-.5)*.3]));q=mad(q,e,L/4);pts.push(q)}tube(g,pts,t=>r*(1-.45*t),k>1?4:7,{mat:26,part:P,ext:k?-.12:.0});
  if(k>=(o.deep??4))return;const n=k?2:3;for(let i=0;i<n+(R()>.5?1:0);i++){const a=R()*TAU,f=.45+.5*R();const nd=norm(add(mul(e,.75),[Math.cos(a)*f,.25+.2*R(),Math.sin(a)*f*.5]));grow(mix3(pts[2],pts[4],i?R():1),nd,L*(.62+.16*R()),r*.55,k+1)}
  if(k>=2&&o.leaves!==false&&R()<.75){const w=.5+.55*R(),c=q,s=g.nv,u0=R()*9;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]])g.vert([c[0]+i*w,c[1]+j*w*.8,c[2]+(R()-.5)*.2],[0,0,1],u0+i*w*.8,u0+j*w*.7,25,P+1,R());g.quad(s,s+1,s+2,s+3)}};
 grow([x,0,z],[0,1,0],H*.36,.13*H/6,0)}
