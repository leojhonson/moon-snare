// Tiny vector painter: fills polygons and tapered brush strokes into float layers, with soft edges from 4x4 sampling.
import {spline,lerp,clamp} from './math.js';
export class Pad{
 constructor(w,h,x0,y0,x1,y1){this.w=w;this.h=h;this.b=[x0,y0,x1,y1];this.L={}} // y up in user units
 layer(n,fill=0){return this.L[n]??=new Float32Array(this.w*this.h).fill(fill)}
 X(x){return(x-this.b[0])/(this.b[2]-this.b[0])*this.w} Y(y){return(this.b[3]-y)/(this.b[3]-this.b[1])*this.h}
 // fill a closed polygon. op: value to blend toward, a: opacity
 fill(n,P,val=1,a=1,mask){const L=this.layer(n),Q=P.map(p=>[this.X(p[0]),this.Y(p[1])]);let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;for(const p of Q){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0])}
  y0=Math.max(0,Math.floor(y0));y1=Math.min(this.h-1,Math.ceil(y1));x0=Math.max(0,Math.floor(x0));x1=Math.min(this.w-1,Math.ceil(x1));if(x1<x0||y1<y0)return;
  const cov=new Float32Array(x1-x0+2),SS=4;
  for(let y=y0;y<=y1;y++){cov.fill(0);for(let s=0;s<SS;s++){const yy=y+(s+.5)/SS,xs=[];for(let i=0,j=Q.length-1;i<Q.length;j=i++){const a=Q[j],b=Q[i];if((a[1]<=yy)!==(b[1]<=yy))xs.push([a[0]+(yy-a[1])/(b[1]-a[1])*(b[0]-a[0]),a[1]<b[1]?1:-1])}
    xs.sort((p,q)=>p[0]-q[0]);let w=0;for(let k=0;k<xs.length-1;k++){w+=xs[k][1];if(w!==0){const a=Math.max(x0,xs[k][0]),b=Math.min(x1+1,xs[k+1][0]);for(let x=Math.floor(a);x<b;x++)cov[x-x0]+=(Math.min(b,x+1)-Math.max(a,x))/SS}}}
   for(let x=x0;x<=x1;x++){let c=Math.min(1,cov[x-x0])*a;if(c<=0)continue;const k=y*this.w+x;if(mask)c*=this.L[mask][k];L[k]=lerp(L[k],val,c)}}}
 // smooth closed shape through points
 blob(n,P,val=1,a=1,mask){this.fill(n,smoothLoop(P),val,a,mask)}
 // brush stroke through points with width profile w(t)
 stroke(n,P,w,val=1,a=1,mask,N=40){const W=typeof w==='function'?w:t=>w*Math.sin(Math.PI*clamp(t*.96+.02))**.7,A=[],B=[];for(let i=0;i<=N;i++){const t=i/N,p=spline(P,t),q=spline(P,Math.min(1,t+.01)),r=spline(P,Math.max(0,t-.01));let dx=q[0]-r[0],dy=q[1]-r[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const h=W(t)/2;A.push([p[0]-dy*h,p[1]+dx*h]);B.push([p[0]+dy*h,p[1]-dx*h])}this.fill(n,A.concat(B.reverse()),val,a,mask)}
 disc(n,c,r,val=1,a=1,mask){const R=Array.isArray(r)?r:[r,r],P=[];for(let i=0;i<48;i++){const q=i/48*Math.PI*2;P.push([c[0]+Math.cos(q)*R[0],c[1]+Math.sin(q)*R[1]])}this.fill(n,P,val,a,mask)}
}
export function smoothLoop(P,k=8){const n=P.length,o=[];for(let i=0;i<n;i++){const a=P[(i-1+n)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n];for(let s=0;s<k;s++){const t=s/k;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}return o}
