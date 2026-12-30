// Cloth and hair. Points remember where they were a moment ago, so they swing, lag and settle by themselves.
import {add,sub,mul,mad,dot,norm,len,lerp,n1,mix3} from './math.js';
export class Sheet{ // nu columns pinned along the top row, nv rows down
 constructor(nu,nv,rest,o={}){this.nu=nu;this.nv=nv;this.o={stiff:.9,drag:.035,grav:9.8,bend:.25,...o};this.rest=rest;const n=nu*nv;this.p=null;this.n=n;this.links=[];const at=(i,j)=>j*nu+i,L=(a,b,k)=>this.links.push([a,b,len(sub(rest[a],rest[b])),k]);
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){if(i+1<nu)L(at(i,j),at(i+1,j),1);if(j+1<nv)L(at(i,j),at(i,j+1),1);if(i+1<nu&&j+1<nv){L(at(i,j),at(i+1,j+1),.35);L(at(i+1,j),at(i,j+1),.35)}if(j+2<nv)L(at(i,j),at(i,j+2),this.o.bend);if(i+2<nu)L(at(i,j),at(i+2,j),this.o.bend*.6)}}
 reset(pins,init){this.p=this.rest.map((r,k)=>k<this.nu?pins[k]:init?init(k):add(pins[k%this.nu],sub(r,this.rest[k%this.nu])));this.q=this.p.map(v=>[...v])}
 step(pins,dt,cols,wind,t,pins2){if(!this.p)this.reset(pins);const{drag,grav}=this.o,N=6,h=dt/N,from=this.last??pins;
  for(let s=1;s<=N;s++){for(let k=0;k<this.n;k++){if(k<this.nu){this.p[k]=mix3(from[k],pins[k],s/N);continue}const p=this.p[k],q=this.q[k],w=wind(p,t+s*h/dt);const v=[0,1,2].map(i=>(p[i]-q[i])*(1-drag)+(w[i]*4+(i===1?-grav:0))*h*h);const l=len(v),m=.32;if(l>m){v[0]*=m/l;v[1]*=m/l;v[2]*=m/l}this.q[k]=p;this.p[k]=add(p,v)}
   for(let it=0;it<5;it++){for(const[a,b,r,k]of this.links){const A=this.p[a],B=this.p[b],dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],l=Math.hypot(dx,dy,dz)||1e-6,f=(l-r)/l*k*.5,pa=a<this.nu,pb=b<this.nu;if(pa&&pb)continue;const fa=pa?0:pb?2:1,fb=pb?0:pa?2:1;if(!pa){A[0]+=dx*f*fa;A[1]+=dy*f*fa;A[2]+=dz*f*fa}if(!pb){B[0]-=dx*f*fb;B[1]-=dy*f*fb;B[2]-=dz*f*fb}}
    if(it%2===0||it===4)this.push(cols)}}
  this.last=pins.map(v=>[...v])}
 push(cols){for(let k=this.nu;k<this.n;k++){const p=this.p[k];for(const c of cols){const ax=c.b[0]-c.a[0],ay=c.b[1]-c.a[1],az=c.b[2]-c.a[2],px=p[0]-c.a[0],py=p[1]-c.a[1],pz=p[2]-c.a[2],l2=ax*ax+ay*ay+az*az||1e-9;let t=(px*ax+py*ay+pz*az)/l2;t=t<0?0:t>1?1:t;const x=px-ax*t,y=py-ay*t,z=pz-az*t,r=c.r+(c.rb!==undefined?(c.rb-c.r)*t:0),d=Math.hypot(x,y,z);if(d<r){const f=(r-d)/(d||1e-6);p[0]+=x*f;p[1]+=y*f;p[2]+=z*f}}if(p[1]<.012){p[1]=.012;const q=this.q[k];q[0]=lerp(q[0],p[0],.5);q[2]=lerp(q[2],p[2],.5)}}}
}
export class Chain{ // one strand: first two points are held, the rest follow
 constructor(n,L,o={}){this.n=n;this.seg=L/(n-1);this.o={drag:.05,grav:5,stiff:.18,...o}}
 step(root,dir,dt,cols,wind,t){const n=this.n,sg=this.seg;if(!this.p){this.p=[...Array(n)].map((_,i)=>add(root,mul(add(mul(dir,1-.9*i/n),[0,-1.1*i/n,0]),sg*i)));this.q=this.p.map(v=>[...v]);this.lr=root;this.ld=dir}const N=6,h=dt/N;
  for(let s=1;s<=N;s++){const r=mix3(this.lr,root,s/N),d=norm(mix3(this.ld,dir,s/N));for(let k=2;k<n;k++){const p=this.p[k],q=this.q[k],w=wind(p,t+s*h/dt,k/n);const v=[0,1,2].map(i=>(p[i]-q[i])*(1-this.o.drag)+(w[i]*5+(i===1?-this.o.grav:0))*h*h);const l=len(v);if(l>.3)for(let i=0;i<3;i++)v[i]*=.3/l;this.q[k]=p;this.p[k]=add(p,v)}
   this.p[0]=r;this.p[1]=mad(r,d,sg);
   // walk down the strand: keep each link its length, lean it a little toward the one before, then smooth out kinks
   for(let k=2;k<n;k++){const g=add(this.p[k-1],sub(this.p[k-1],this.p[k-2])),st=(this.o.stiff*(1-k/n)**2+.02)*.16,x=mix3(this.p[k],g,st),e=sub(x,this.p[k-1]);this.p[k]=mad(this.p[k-1],e,sg/(len(e)||1e-6))}
   for(let k=2;k<n;k++){let p=this.p[k];for(const c of cols){const ab=sub(c.b,c.a),t=Math.max(0,Math.min(1,dot(sub(p,c.a),ab)/(dot(ab,ab)||1e-9))),e=sub(p,mad(c.a,ab,t)),d=len(e);if(d<c.r)p=this.p[k]=mad(p,e,(c.r-d)/(d||1e-6))}if(p[1]<.015)p[1]=.015}
   for(let k=2;k<n-1;k++){const m=mul(add(this.p[k-1],this.p[k+1]),.5),d=mul(sub(m,this.p[k]),.14);this.p[k]=add(this.p[k],d);this.q[k]=add(this.q[k],d)}}
  this.lr=root;this.ld=dir}
}
export const gust=(base,amp=.6,f=.35)=>(p,t)=>[base[0]+amp*n1(t*f+p[1]*1.7+p[0]*.8),base[1]+amp*.6*n1(t*f*1.1+p[0]*2.1+40),base[2]+amp*n1(t*f*.9+p[1]*1.9+80)];
