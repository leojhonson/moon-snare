// Small vector, matrix and easing kit. Vectors are plain [x,y,z] arrays, matrices are column-major 16 arrays.
export const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
export const mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s], mad=(a,b,s)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s];
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], len=a=>Math.hypot(a[0],a[1],a[2]);
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const norm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
export const dist=(a,b)=>len(sub(a,b)), mix3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
export const lerp=(a,b,t)=>a+(b-a)*t, clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, sat=x=>x<0?0:x>1?1:x;
export const smooth=(a,b,x)=>{const t=sat((x-a)/(b-a));return t*t*(3-2*t)}, fract=x=>x-Math.floor(x);
export const rad=d=>d*Math.PI/180;
export const ease={lin:t=>t,in:t=>t*t,in3:t=>t*t*t,out:t=>1-(1-t)*(1-t),out3:t=>1-(1-t)**3,out5:t=>1-(1-t)**5,io:t=>t*t*(3-2*t),io5:t=>t<.5?16*t**5:1-(-2*t+2)**5/2,
 snap:t=>1-(1-t)**4*(1-t*.2),back:t=>1+2.2*(t-1)**3+1.2*(t-1)**2,hold:t=>t<1?0:1};
// column-major mat4
export const I=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
export function mm(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
export const mms=(...m)=>m.reduce(mm);
export const T=(x,y,z)=>Array.isArray(x)?[1,0,0,0,0,1,0,0,0,0,1,0,x[0],x[1],x[2],1]:[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1];
export const S=(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1];
export const RX=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]};
export const RY=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]};
export const RZ=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]};
// Euler in the order the poses use: yaw (Y), then pitch (X, + leans forward), then roll (Z)
export const YXZ=(p,y,r)=>mms(RY(y),RX(p),RZ(r));
export const tp=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]];
export const td=(m,p)=>[m[0]*p[0]+m[4]*p[1]+m[8]*p[2],m[1]*p[0]+m[5]*p[1]+m[9]*p[2],m[2]*p[0]+m[6]*p[1]+m[10]*p[2]];
export const pos=m=>[m[12],m[13],m[14]], col=(m,i)=>[m[i*4],m[i*4+1],m[i*4+2]];
// frame from axes: x,y,z columns + origin
export const basis=(x,y,z,p=[0,0,0])=>[x[0],x[1],x[2],0,y[0],y[1],y[2],0,z[0],z[1],z[2],0,p[0],p[1],p[2],1];
// frame whose Z points along f and whose Y is as close to u as it can be
export function aim(f,u=[0,1,0],p=[0,0,0]){const z=norm(f);let x=cross(u,z);if(len(x)<1e-5)x=cross([0,0,1],z);if(len(x)<1e-5)x=[1,0,0];x=norm(x);return basis(x,cross(z,x),z,p)}
export function inv(m){ // affine inverse
 const a=m[0],b=m[4],c=m[8],d=m[1],e=m[5],f=m[9],g=m[2],h=m[6],i=m[10],D=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g),q=1/D;
 const r=[(e*i-f*h)*q,(f*g-d*i)*q,(d*h-e*g)*q,0,(c*h-b*i)*q,(a*i-c*g)*q,(b*g-a*h)*q,0,(b*f-c*e)*q,(c*d-a*f)*q,(a*e-b*d)*q,0,0,0,0,1];
 const t=td(r,[m[12],m[13],m[14]]);r[12]=-t[0];r[13]=-t[1];r[14]=-t[2];return r}
export function rotAxis(k,a){const c=Math.cos(a),s=Math.sin(a),t=1-c,[x,y,z]=norm(k);return[t*x*x+c,t*x*y+s*z,t*x*z-s*y,0,t*x*y-s*z,t*y*y+c,t*y*z+s*x,0,t*x*z+s*y,t*y*z-s*x,t*z*z+c,0,0,0,0,1]}
export function persp(fovY,asp,n,f){const t=1/Math.tan(fovY/2);return[t/asp,0,0,0,0,t,0,0,0,0,f/(n-f),-1,0,0,n*f/(n-f),0]}
export function ortho(w,h,n,f){return[2/w,0,0,0,0,2/h,0,0,0,0,1/(n-f),0,0,0,n/(n-f),1]}
export function lookAt(e,t,u=[0,1,0]){const z=norm(sub(e,t)),x=norm(cross(u,z)),y=cross(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]}
export function mm4(a,b){return mm(a,b)}
// deterministic noise
export function rng(s){let a=(s*2654435761)>>>0||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const h1=n=>fract(Math.sin(n*127.1+311.7)*43758.5453);
export function n1(x){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(h1(i),h1(i+1),u)*2-1}
export const n3=(t,s=0)=>[n1(t+s*17.3),n1(t+s*17.3+91.7),n1(t+s*17.3+211.3)];
// Catmull-Rom through points, u in 0..1
export function spline(P,u){const n=P.length-1,x=clamp(u)*n,i=Math.min(n-1,Math.floor(x)),t=x-i,a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(n,i+2)],o=[];
 for(let k=0;k<b.length;k++){const p=a[k],q=b[k],r=c[k],s=d[k];o.push(.5*(2*q+(r-p)*t+(2*p-5*q+4*r-s)*t*t+(3*q-p-3*r+s)*t*t*t))}return o}
// 1D table lookup: [[x,v],...] smooth between entries
export function curve(K,x,e=ease.io){if(x<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(x<=K[i][0]){const t=(x-K[i-1][0])/(K[i][0]-K[i-1][0]),f=K[i][2]?ease[K[i][2]]:e,a=K[i-1][1],b=K[i][1];return Array.isArray(a)?a.map((v,j)=>lerp(v,b[j],f(t))):lerp(a,b,f(t))}return K.at(-1)[1]}
