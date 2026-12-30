// Lilies and their vase. A petal is one curved sheet: it climbs out of the throat, opens, and rolls back on itself.
import {Geo,loft,tube,frames,lathe,sphere} from '../engine/geo.js';
import {add,sub,mul,mad,norm,cross,lerp,sat,smooth,rng,n1,mms,mm,T,RX,RY,RZ,S,tp,td,aim,curve,spline,rad} from '../engine/math.js';
const c=Math.cos,s=Math.sin,TAU=Math.PI*2;
// flower space: +Z looks out of the throat. L petal length in metres, open 0..1, curl how far the tips roll back
export function petal(g,M,L,W,curl,seed,part,o={}){const nu=10,nv=26,s0=g.nv,ts=g.ni,R=rng(seed),wv=2+R()*2,ph=R()*9,tw=(R()-.5)*.5;
 // centre line in the (r,z) plane, turning steadily outward
 let r=.008,z=0,a=.10;const C=[];for(let i=0;i<=nv;i++){const u=i/nv;C.push([r,z,a]);const k=lerp(.10,.95,smooth(0,.55,u))+curl*smooth(.45,1.02,u)**1.4;a=k;r+=s(a)*L/nv;z+=c(a)*L/nv}
 for(let j=0;j<=nv;j++){const u=j/nv,w=W*(.16+.84*Math.sin(Math.PI*Math.min(1,u*.93+.05)**.86))*(1-smooth(.86,1.0,u)*.86),[cr,cz,ca]=C[j];
  for(let i=0;i<=nu;i++){const v=i/nu*2-1,rip=.13*Math.sin(v*2+u*TAU*wv+ph)*Math.abs(v)**2*smooth(.2,.7,u),cup=(-.34*v*v*(1-u*.7)+.05*Math.exp(-((v/.13)**2))*-1+rip)*W;const x=v*w+tw*w*u*.3,d=cup;
   // normal of the centre line points to the inside of the bell
   const p=[x,cr+c(ca)*d,cz-s(ca)*d];g.vert(tp(M,p),[0,0,1],x,u*L,15,part,sat(1-u*2.1)*.9+.18*Math.abs(v)**3)}}
 g.grid(s0,nu,nv);g.normals(s0,ts)}
export function lily(g,M,o={}){const{L=.115,W=.030,curl=1.25,seed=1,part=0}=o,R=rng(seed*7+3);
 for(let k=0;k<6;k++){const inner=k%2,a=k/6*TAU+(R()-.5)*.12;petal(g,mms(M,RZ(a),T(0,.0,inner?.004:0),RX((R()-.5)*.12)),L*(inner?1:.96)*(1+.06*(R()-.5)),W*(inner?1.18:.82),curl*(1+.25*(R()-.5)),seed*13+k,part+k)}
 // back of the trumpet
 loft(g,[[.004,-.030],[.006,-.018],[.010,-.004],[.0125,.012]].map(([r,z])=>({p:tp(M,[0,0,z]),x:norm(td(M,[1,0,0])),y:norm(td(M,[0,1,0])),z:norm(td(M,[0,0,1])),r})),10,(i,t,a)=>{const r=[.004,.006,.010,.0125][i];return[c(a)*r,s(a)*r]},{mat:15,part:part+6,ext:.7});
 for(let k=0;k<6;k++){const a=(k+.5)/6*TAU+(R()-.5)*.3,b=.020+.012*R(),l=L*(.66+.1*R()),P=[0,.35,.7,1].map(u=>tp(M,[c(a)*b*u*u*1.6,s(a)*b*u*u*1.6-.010*u*u,.004+l*u]));tube(g,P,.00125,5,{mat:15,part:part+7,ext:.1});const e=P[3],d=norm(td(M,[-s(a),c(a),.35]));tube(g,[mad(e,d,-.0085),mad(e,d,-.004),mad(e,d,.004),mad(e,d,.0085)],t=>.0026*Math.sin(Math.PI*(t*.8+.1)),6,{mat:7,part:part+8,ext:.1,cap:true})}
 {const P=[0,.4,.75,1].map(u=>tp(M,[.004*u,-.016*u*u,.004+L*.80*u]));tube(g,P,.0019,6,{mat:15,part:part+9});sphere(g,P[3],.0044,{mat:15,part:part+9,ext:.45,n:6})}}
export function bud(g,M,L,part){const P=[];for(let i=0;i<=10;i++)P.push(tp(M,[0,.012*Math.sin(i/10*2)*L*4,i/10*L]));tube(g,P,t=>L*.135*Math.sin(Math.PI*Math.min(1,t*.90+.06))**.8,12,{mat:15,part,ext:.10});for(let k=0;k<3;k++){const Q=[];for(let i=0;i<=8;i++){const t=i/8*.92+.04,a=k*2.1+.6,r=L*.137*Math.sin(Math.PI*Math.min(1,t*.90+.06))**.8;Q.push(tp(M,[c(a)*r,.012*Math.sin(t*2)*L*4+s(a)*r,t*L]))}tube(g,Q,.0007,4,{mat:0,ext:.06})}}
export function leaf(g,P,w,part,o={}){const n=16,s0=g.nv,ts=g.ni;let x=null;for(let i=0;i<=n;i++){const u=i/n,p=spline(P,u),d=norm(sub(spline(P,Math.min(1,u+.03)),spline(P,Math.max(0,u-.03))));x=norm(cross(d,o.up??[0,1,.2]));const nn=cross(x,d),h=w*Math.sin(Math.PI*Math.min(1,u*.9+.08))**.8*(1-smooth(.8,1,u)*.8);for(let k=-2;k<=2;k++)g.vert(add(mad(p,x,h*k/2),mul(nn,-Math.abs(k)*h*.12)),nn,h*k/2,u*.2,o.mat??26,part,(o.ext??.1)+(k===0?.5:0)-(k>0?.18:0))}g.grid(s0,4,n);g.normals(s0,ts)}
// The whole vase, standing on the origin. sway bends stems toward +x by metres at the top
export function bouquet(g,sway=0,t=0){const V=[[.0,0],[.050,0],[.056,.006],[.058,.014],[.076,.035],[.102,.075],[.117,.118],[.118,.150],[.106,.187],[.080,.217],[.055,.236],[.045,.250],[.043,.268],[.047,.284],[.057,.297],[.059,.303],[.053,.305],[.044,.296],[.039,.27],[.0,.26]];
 lathe(g,V,56,{mat:13,part:0,ext:0,uAng:.10});
 const top=[0,.285,0];const F=[ // head position, looking direction, size, curl
  {p:[.165,.425,.110],d:[.42,.30,1],L:.185,W:.052,curl:1.45,s:3,r:.25},
  {p:[-.150,.540,.060],d:[-.75,.35,.75],L:.160,W:.045,curl:1.30,s:5,r:.9},
  {p:[.010,.690,-.030],d:[.15,.95,.55],L:.150,W:.043,curl:1.15,s:8,r:.1},
  {p:[.215,.410,-.090],d:[1,.05,-.1],L:.140,W:.040,curl:1.35,s:11,r:.5}];
 F.forEach((f,i)=>{const k=(f.p[1]-.28)/.35,w=sway*k*(1+.3*Math.sin(t*2.1+i*1.7)),p=add(f.p,[w,-.25*Math.abs(w),.3*w*Math.sin(t*1.7+i)]),d=norm(add(f.d,[w*3,0,w*Math.sin(t*2.6+i*2)*2])),M=mm(aim(d,[0,1,0],p),RZ(f.r));lily(g,M,{L:f.L,W:f.W,curl:f.curl,seed:f.s,part:10+i*12});
  const back=mad(p,d,-.03),P=[add(top,[f.p[0]*.12,-.03,f.p[2]*.12]),add(top,[f.p[0]*.35,.06,f.p[2]*.3]),mad(back,d,-.06),back];tube(g,[0,.2,.4,.6,.8,1].map(u=>spline(P,u)),.0036,7,{mat:26,part:60+i,ext:.25});
  const q=spline(P,.45),sd=i%2?-1:1;leaf(g,[q,add(q,[sd*.05,.05,.02]),add(q,[sd*.11,.045,.05]),add(q,[sd*.155,-.005,.06])],.0125,70+i);leaf(g,[spline(P,.2),add(q,[-sd*.05,.02,-.02]),add(q,[-sd*.10,-.01,-.02]),add(q,[-sd*.13,-.07,0])],.0115,80+i)});
 for(const[i,b]of[[.055,.60,.075,.5,.75,.4,.085],[-.060,.635,.01,-.45,.85,.2,.078],[-.165,.395,.02,-.9,.25,.3,.070]].entries()){const w=sway*1.1,p=[b[0]+w,b[1],b[2]],M=aim(norm([b[3],b[4],b[5]]),[0,0,1],p);bud(g,M,b[6],90+i);const P=[add(top,[b[0]*.1,-.02,0]),add(top,[b[0]*.4,.10,b[2]*.4]),p];tube(g,[0,.25,.5,.75,1].map(u=>spline(P,u)),.0028,6,{mat:26,part:94+i,ext:.25})}}
export function loosePetal(g){petal(g,mms(RX(-Math.PI/2+.95),T(0,-.05,-.03)),.085,.020,.55,21,0)}
