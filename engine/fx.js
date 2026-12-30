// Ink that flies: splashes, impact stars, sword arcs, lightning. Everything is a function of age, so any frame can be drawn alone.
// "age" is counted in frames (24 a second). Nothing is drawn before age 0 or after the effect's life.
import {Geo,STRIDE} from './geo.js';
import {add,sub,mul,mad,dot,cross,norm,len,mix3,lerp,sat,clamp,smooth,rng,n1,h1,spline,ease} from './math.js';
const TAU=Math.PI*2,c=Math.cos,s=Math.sin;
export class Fx{
 constructor(seed=1){this.seed=seed;this.g=new Geo(30000,90000);this.k=0;this.q=[]}
 clear(){this.q=[];this.k=0;return this}
 rnd(o){return rng((o.seed??0)*977+this.seed*131+(++this.k)*17+5)}
 // a mark: polyline, half width function, how much ink is left (0..1.4), black or white
 mark(P,w,ink=1.1,o={}){if(ink>.03&&P.length>1)this.q.push({P,w,ink,o});return this}
 // droplets and streaks thrown along dir. speed m/s, grav m/s2
 splash(p,dir,age,o={}){const{n=36,speed=4,spread=.55,size=1,life=16,grav=5,black=false,drag=2.4}=o,R=this.rnd(o),d=norm(dir),t=age/24;for(let i=0;i<n;i++){const j=norm(add(d,mul([R()*2-1,R()*2-1,R()*2-1],spread))),v=speed*(.25+1.1*R()**1.4),L=life*(.45+.75*R()),w=(.004+.012*R()**2.5)*size,st=.030+.055*R(),tw=R()*9;if(age<0||age>L)continue;const at=T=>{T=Math.max(0,T);const q=(1-Math.exp(-drag*T))/drag;return add(p,add(mul(j,v*q),[.02*n1(tw+T*6),-grav*T*T*.5,.02*n1(tw+9+T*6)]))},k=age/L,P=[];for(let a=0;a<=5;a++)P.push(at(t-st*(1-.35*k)*(1-a/5)));this.mark(P,u=>w*(.25+.95*u**1.6)*(u>.92?.75:1)*(1-k*.55),1.38-k*.62,{black,seed:i*.37})}return this}
 // impact star. r = reach in metres. Best on ages 0..5
 burst(p,age,o={}){const{r=.8,n=34,life=8,flat=.55,core=true}=o,R=this.rnd(o);if(age<0||age>life)return this;const k=age/life,g=ease.out3(sat((age+1)/3.5));for(let i=0;i<n;i++){const a=i/n*TAU+(R()-.5)*.22,z=(R()*2-1)*flat,d=norm([c(a),s(a),z]),big=R()<.28,L=r*(big?.65+.45*R():.22+.4*R()),a0=L*(.05+.75*ease.in(k)),a1=L*g*(.55+.45*g);if(a1<=a0)continue;const w=(big?.013:.0065)*(r/.8)*(1-k*.65)*(.7+.6*R()),P=[];for(let q=0;q<=5;q++)P.push(mad(p,d,lerp(a0,a1,q/5)));this.mark(P,u=>w*(1-u)**.75+.0004,1.4-k*.55,{seed:i,solid:true});if(R()<.55){const b=L*g*(1.05+.5*R()),b2=b+L*.10*(1+R());this.mark([mad(p,d,b),mad(p,d,(b+b2)/2),mad(p,d,b2)],u=>.006*(r/.8)*Math.sin(Math.PI*(u*.9+.05))*(1-k*.6),1.35-k*.6,{solid:true})}}
  if(core&&age<4){const q=r*(.15-.03*age);this.q.push({disc:p,r:q,spikes:R()*9})}return this}
 // thin bright sparks, straight and quick, with gravity
 sparks(p,dir,age,o={}){return this.splash(p,dir,age,{n:26,speed:6,spread:.7,size:.42,life:11,grav:7,drag:1.6,...o})}
 // sword arc. pts: [[base,tip],...] oldest to newest, in world space. age 0 = blade still there; it dries up over life
 slash(pts,age,o={}){const{life=7,inner=.15,ink=1.12}=o,k=age/life;if(k<0||k>1||pts.length<2)return this;this.q.push({arc:pts.slice(Math.floor(pts.length*k*.6)),k,inner:inner+(.75-inner)*k*.8,ink:ink-k*.6,seed:o.seed??this.k++,black:o.black});return this}
 // forked lightning from a to b. age 0..3 draws on, then breaks up by life
 bolt(a,b,seed=1,o={}){const{forks=3,w=.014,age=2,life=9,jag=.16,black=false}=o;if(age<0||age>life)return this;const R=rng(seed*311+this.seed),on=sat((age+1)/2.5),off=smooth(life*.45,life,age),B=(p,q,w0,dep)=>{const L=len(sub(q,p));let P=[p,q];for(let it=0;it<5;it++){const N=[P[0]];for(let i=1;i<P.length;i++){const m=mix3(P[i-1],P[i],.4+.2*R()),l=len(sub(P[i],P[i-1]));N.push(add(m,mul([R()*2-1,R()*2-1,(R()*2-1)*.5],l*jag*1.5)),P[i])}P=N}const e=Math.max(2,Math.round(P.length*on)),W=u=>w0*(1-u*.72)*(1-off*.75)*(.65+.7*h1(Math.floor(u*17)+seed));this.mark(P.slice(0,e),W,1.5-off*.8,{glow:true,solid:true});if(dep>0)for(let i=0;i<forks;i++){const j=Math.floor(P.length*(.18+.62*R()));if(j>e)continue;const d=norm(add(norm(sub(q,p)),mul([R()*2-1,R()*2-1,R()-.5],1.0)));B(P[j],mad(P[j],d,L*(.18+.30*R())),w0*.55,dep-1)}};B(a,b,w,forks>0?2:0);return this}
 // brush circle round p, facing normal nr. sweep 0..1 draws it on
 ring(p,nr,r,o={}){const{w=.03,sweep=1,start=0,ink=1.1,wob=.03}=o,z=norm(nr),x=norm(cross(Math.abs(z[1])>.9?[1,0,0]:[0,1,0],z)),y=cross(z,x),P=[],N=Math.max(6,Math.round(44*sweep));for(let i=0;i<=N;i++){const a=start+i/N*TAU*sweep,q=r*(1+wob*n1(i*.22+this.seed));P.push(add(p,add(mul(x,c(a)*q),mul(y,s(a)*q))))}return this.mark(P,u=>w*(.35+.65*Math.sin(Math.PI*clamp(u*.94+.05))),ink,{face:z,...o})}
 // long streaks rushing along dir through a box centred on p. phase advances them (pass frame number)
 speed(p,half,dir,phase,o={}){const{n=40,L=1.2,w=.008,v=.9,ink=1.15,black=false}=o,R=this.rnd(o),d=norm(dir),ax=[0,1,2].reduce((a,i)=>a+Math.abs(d[i])*half[i],0)*2+L;for(let i=0;i<n;i++){const b=add(p,[(R()*2-1)*half[0],(R()*2-1)*half[1],(R()*2-1)*half[2]]),o0=sub(b,mul(d,dot(sub(b,p),d))),ph=R(),sp=v*(.7+.7*R()),l=L*(.35+.9*R()),x=((ph*ax+phase*sp)%ax+ax)%ax-ax/2,P=[];for(let q=0;q<=4;q++)P.push(mad(o0,d,x-l*(1-q/4)));this.mark(P,u=>w*(.3+.9*R0(i))*Math.sin(Math.PI*clamp(u*.95+.03))**.8,ink*(.75+.35*R0(i+99)),{black,seed:i*.7})}return this}
 // boot skid or slide: low strokes and grit thrown along dir
 skid(p,dir,age,o={}){const{n=9,L=.55,life=14,w=.012,grit=16}=o,R=this.rnd(o),d=norm([dir[0],0,dir[2]]),x=[-d[2],0,d[0]],k=age/life;if(k<0||k>1)return this;const g=ease.out3(sat((age+1)/5));for(let i=0;i<n;i++){const l=L*(.4+.8*R())*g,b=mad(add(p,[0,.006,0]),x,(R()-.5)*.16),P=[];for(let q=0;q<=6;q++){const u=q/6;P.push(add(mad(b,d,l*u),[0,.05*(R()*.4+.2)*Math.sin(u*2.6)*(1-k)*u*1.5,0]))}this.mark(P,u=>w*(.4+R0(i)*.8)*(1-u*.8),1.25-k*.75,{seed:i})}return this.splash(p,add(d,[0,.55,0]),age,{n:grit,speed:2.4,spread:.5,size:.5,life:life*.8,grav:7,seed:(o.seed??0)+3})}
 // ribbon winding round an axis: wind, recoil, transformation
 swirl(p,axis,r,phase,o={}){const{n=5,h=.8,turns=.8,w=.018,ink=1.1,flare=.35}=o,z=norm(axis),x=norm(cross(Math.abs(z[1])>.9?[1,0,0]:[0,1,0],z)),y=cross(z,x),R=this.rnd(o);for(let i=0;i<n;i++){const a0=R()*TAU+phase*.35,h0=(R()-.5)*h,rr=r*(.8+.45*R()),P=[];for(let q=0;q<=20;q++){const u=q/20,a=a0+u*TAU*turns;P.push(add(mad(p,z,h0+u*h*.35),add(mul(x,c(a)*rr*(1+flare*u)),mul(y,s(a)*rr*(1+flare*u)))))}this.mark(P,u=>w*(.5+R0(i))*Math.sin(Math.PI*clamp(u*.95+.03)),ink,{seed:i*1.3})}return this}
 // one free stroke
 stroke(P,w,ink=1.1,o={}){return this.mark(P,typeof w==='function'?w:u=>w*Math.sin(Math.PI*clamp(u*.94+.04))**.7,ink,o)}
 draws(o={}){const g=this.g.clear(),eye=o.eye??[0,1,9];for(const m of this.q){
   if(m.disc){const f=norm(sub(eye,m.disc)),x=norm(cross([0,1,0],f)),y=cross(f,x),ce=g.vert(mad(m.disc,f,.02),f,0,0,21,0,1),N=26;let a0=-1,b0;for(let i=0;i<=N;i++){const a=i/N*TAU,q=m.r*(i%2?.62:1.25+.5*h1(i%N+m.spikes)),v=g.vert(add(mad(m.disc,f,.02),add(mul(x,c(a)*q),mul(y,s(a)*q))),f,0,0,21,0,1);if(i)g.tri(ce,a0,v);a0=v}continue}
   if(m.arc){const A=m.arc,n=A.length,st=g.nv,mat=m.black?18:17,N=Math.max(n-1,1)*4,W=4;for(let i=0;i<=N;i++){const u=i/N,b=spline(A.map(a=>a[0]),u),t=spline(A.map(a=>a[1]),u),lo=lerp(.97,m.inner,u**.8);for(let k=0;k<=W;k++){const q=lerp(lo,1.0,k/W),p=mix3(b,t,q);g.vert(p,norm(sub(eye,p)),k/W*2-1,u*1.6+m.seed*3,mat,0,m.ink*(.55+.5*u))}}g.grid(st,W,N);continue}
   const P=m.P,n=P.length,st=g.nv,mat=m.o.glow?21:m.o.solid?(m.o.black?0:21):m.o.black?18:17;let L=0;for(let i=0;i<n;i++){const u=i/(n-1),z=norm(sub(P[Math.min(n-1,i+1)],P[Math.max(0,i-1)])),f=m.o.face??norm(sub(eye,P[i]));let x=cross(z,f);x=norm(x);if(i)L+=len(sub(P[i],P[i-1]));const h=m.w(u);for(const k of[-1,1])g.vert(mad(P[i],x,h*k),f,k,L*2.2+(m.o.seed??0),mat,0,mat===0?.01:mat===21?(m.o.glow?.9:.35):m.ink)}g.grid(st,1,n-1)}
  return[{g,id:o.id??60,noShadow:true,seed:o.seed??0,...(o.m?{m:o.m}:{})}]}
}
const R0=i=>h1(i*3.7+1.3);
