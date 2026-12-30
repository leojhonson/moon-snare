// The sword dancer: every piece of her is a tube, a sheet or a strand built around the solved skeleton, fresh each frame.
import {Geo,loft,tube,ribbon,frames,sphere,box} from '../engine/geo.js';
import {solve,BODY,bendLine,between} from '../engine/rig.js';
import {Sheet,Chain,gust} from '../engine/sim.js';
import {add,sub,mul,mad,dot,cross,norm,len,mix3,lerp,clamp,sat,smooth,mm,mms,T,RX,RY,RZ,S,tp,td,pos,col,rng,n1,h1,curve,spline,I,ease} from '../engine/math.js';
import {headMesh,hairCap} from './heads.js';
import {finger,hand} from './hands.js';
import {FACE} from './faces.js';
const c=Math.cos,s=Math.sin,TAU=Math.PI*2,sup=(a,p)=>[Math.sign(c(a))*Math.abs(c(a))**p,Math.sign(s(a))*Math.abs(s(a))**p];
let HEAD,CAP;
// ---- katana: origin in the grip, +Z to the tip, +Y is the cutting edge ----
export function katana(){const g=new Geo(),N=36,L0=.098,L=.80,curveZ=t=>-.030*t*t;
 const s0=g.nv,ring=(t,w,th)=>{const z=L0+t*(L-L0),y=curveZ(t);return[[0,y+w*.55,z],[th,y-w*.12,z],[th*.8,y-w*.45,z],[-th*.8,y-w*.45,z],[-th,y-w*.12,z],[0,y+w*.55,z]]};
 for(let i=0;i<=N;i++){const t=i/N,k=t>.94?Math.sqrt(Math.max(0,1-(t-.94)/.06)):1,r=ring(Math.min(t,1),.030*lerp(1,.8,t)*Math.max(k,.02),.0038*lerp(1,.8,t));r.forEach((p,j)=>{const u=[1,-.05,-.8,-.8,-.05,1][j];const n=j<3?[1,.15,0]:[-1,.15,0];g.vert(p,norm(n),u,t*.7,6,0)})}
 for(let i=0;i<N;i++)for(let j=0;j<5;j++){const a=s0+i*6+j;g.quad(a,a+1,a+7,a+6)}
 const hd=[];for(let i=0;i<=14;i++)hd.push([0,.0,-.165+i*.0165]);loft(g,frames(hd,[1,0,0]),12,(i,t,a)=>{const w=1+.10*Math.sin(i*2.2);return[c(a)*.0125*w,s(a)*.0165*w]},{mat:26,part:1,ext:(i)=>i%2?.45:-.1,cap:true});
 // guard: round with a pierced look
 loft(g,[{p:[0,0,.080],x:[1,0,0],y:[0,1,0],z:[0,0,1]},{p:[0,0,.0805],x:[1,0,0],y:[0,1,0],z:[0,0,1]},{p:[0,0,.0875],x:[1,0,0],y:[0,1,0],z:[0,0,1]},{p:[0,0,.088],x:[1,0,0],y:[0,1,0],z:[0,0,1]}],28,(i,t,a)=>{const r=(i==0||i==3)?.036:.0385;return[c(a)*r,s(a)*r]},{mat:24,part:2,cap:true,ext:.15});
 for(let k=0;k<8;k++){const a=k/8*TAU;box(g,[c(a)*.023,s(a)*.023,.0893],[.0035,.0085,.0008],{mat:21,part:3,ext:0,m:mms(T(c(a)*.023,s(a)*.023,.0893),RZ(a+Math.PI/2),T(-c(a)*.023,-s(a)*.023,-.0893))})}
 loft(g,[{p:[0,0,.088],x:[1,0,0],y:[0,1,0],z:[0,0,1]},{p:[0,0,.106],x:[1,0,0],y:[0,1,0],z:[0,0,1]}],10,(i,t,a)=>[c(a)*.0062,s(a)*.0175],{mat:24,part:4,ext:.4,cap:true});return g}
export class Dancer{
 constructor(o={}){HEAD??=headMesh(0);CAP??=hairCap(0);this.g=new Geo(60000,260000);this.hair=new Geo(60000,200000);this.sword=katana();this.B=BODY.dancer;this.seed=o.seed??1;this.wind=o.wind??gust([0,0,0],.4);this.id=o.id??1;
  // skirt: one long sheet round the back and sides, two shorter flaps in front. tails: sash ends
  const pan=(a0,a1,nu,nv,L,fl=.16)=>{const r=[];for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=lerp(a0,a1,i/(nu-1)),d=j/(nv-1),q=.135+fl*d;r.push([s(a)*q,-L*d,c(a)*q*.85])}return{nu,nv,a0,a1,sh:new Sheet(nu,nv,r,{drag:.045,grav:7.5,bend:.3})}};
  this.pan=[pan(.62,TAU-.62,26,14,.72,.24),pan(-.60,.46,8,12,.60,.13)];
  const strip=(L,w,n)=>{const r=[];for(let j=0;j<n;j++)for(let i=0;i<3;i++)r.push([(i-1)*w/2,-L*j/(n-1),0]);return new Sheet(3,n,r,{drag:.03,grav:6,bend:.12})};
  this.tail=[strip(.62,.052,13),strip(.50,.052,11),strip(.34,.06,8)];
  const R=rng(5);this.guides=[...Array(7)].map((_,i)=>new Chain(15,.78+.10*R()-(i>4?.16:0),{drag:.055+.03*R(),grav:7.5+2.*R(),stiff:.10+.06*R()}));
  this.locks=[...Array(58)].map((_,i)=>({a:R()*TAU,r:Math.sqrt(R()),w:.0080+.0095*R(),L:.72+.28*R(),ph:R()*9,sp:.4+R()}));this.fine=[...Array(84)].map(()=>({a:R()*TAU,r:.7+1.3*R(),L:.8+.32*R(),ph:R()*9,sp:.6+R()*1.2}));
  // loose strands around the face: [root, mid, tip, width]
  this.face=[[[.010,.100,.046],[.040,.082,.088],[.066,.022,.080],[.060,-.072,.070],.0092],[[-.006,.100,.046],[-.036,.086,.090],[-.068,.028,.080],[-.064,-.082,.070],.0098],
   [[.030,.096,.040],[.066,.064,.066],[.084,-.010,.046],[.072,-.098,.044],.0076],[[-.030,.096,.040],[-.066,.064,.067],[-.086,-.006,.047],[-.076,-.104,.040],.0076],
   [[.004,.102,.044],[.022,.086,.092],[.048,.040,.097],[.052,-.012,.090],.0062],[[.000,.102,.044],[-.006,.090,.094],[-.036,.050,.101],[-.056,.002,.090],.0072],[[-.012,.101,.044],[-.040,.080,.089],[-.066,.034,.084],[-.058,-.030,.082],.0056],
   [[.018,.100,.044],[.044,.086,.080],[.074,.036,.074],[.066,-.046,.070],.0040],[[-.004,.102,.044],[.004,.088,.095],[-.010,.052,.104],[-.030,.012,.103],.0034],[[.05,.085,.015],[.082,.04,.034],[.090,-.03,.020],[.070,-.125,.022],.0050],[[-.05,.085,.015],[-.082,.04,.034],[-.090,-.03,.020],[-.072,-.130,.018],.0050]]}
 colliders(j){const C=[];for(const S of['L','R']){C.push({a:j['hip'+S],b:j['knee'+S],r:.118,rb:.088},{a:j['knee'+S],b:j['ank'+S],r:.082,rb:.070})}C.push({a:pos(j.pel),b:pos(j.s2),r:.128});return C}
 // call once per drawing, in order. t is in seconds, dt since the last call. The first call lets cloth and hair settle
 pose(P,t,dt){if(!this.warm){this.warm=1;for(let k=14;k>0;k--)this.pose(P,t-k/24,1/24)}const j=this.j=solve(P,this.B),g=this.g.clear(),C=this.colliders(j);this.P=P;
  const X=col(j.pel,0);
  // ---- legs: trousers, boots, feet ----
  for(const S of['L','R']){const sg=S==='L'?1:-1,h=j['hip'+S],k=j['knee'+S],a=j['ank'+S],kp=j['kp'+S],h2=add(h,td(j.pel,[-sg*.012,.045,0]));
   const L=bendLine(h2,k,a,34,.075,0,.80),bend=1-dot(norm(sub(k,h)),norm(sub(a,k)));
   const F=frames(L,norm(cross(kp,sub(k,h))));
   loft(g,F,22,(i,t,q)=>{const r=curve([[0,.102],[.12,.098],[.35,.080],[.55,.066],[.66,.063],[.74,.062],[.80,.056],[1,.050]],t);const kn=Math.exp(-(((t-.56)/.10)**2)),f=Math.sin(q*3+t*22+sg)*.004*(.4+t)+kn*bend*.007*Math.sin(t*150)*Math.max(0,s(q-.2))+0;return[c(q)*(r+f),s(q)*(r+f)*1.03]},
    {mat:2,part:sg>0?2:3,ext:(i,q)=>.28*Math.max(0,Math.sin(q*.9+i*.62+sg))*(i%5<2?1:.2)-.05});
   // boot shaft
   const top=mix3(k,a,.40),fz=col(j['foot'+S],2),bl=[];for(let i=0;i<=14;i++)bl.push(mix3(top,mad(a,norm(sub(a,k)),.012),i/14));const BF=frames(bl,norm(cross(fz,sub(k,a))));
   loft(g,BF,20,(i,t,q)=>{const r=curve([[0,.0665],[.05,.068],[.1,.0635],[.45,.061],[.8,.046],[1,.046]],t)+.0016*Math.sin(t*34+q)*smooth(.45,.8,t);return[c(q)*r,s(q)*r*1.06]},{mat:7,part:sg>0?4:5,ext:(i,q)=>i<2?.35:0});
   // laces, zigzag up the front
   {const pt=(u,sd)=>{const i=Math.min(13,Math.floor(u*14)),f=u*14-i,p=mix3(bl[i],bl[i+1],f),r=curve([[0,.068],[.45,.0635],[.8,.049],[1,.049]],u),fr=norm(sub(fz,mul(norm(sub(a,k)),dot(fz,norm(sub(a,k)))))),sx=norm(cross(fr,norm(sub(a,k))));return add(p,add(mul(fr,r*1.03),mul(sx,sd*.017)))};for(let u=0;u<9;u++){const v=.10+u*.10;tube(g,[pt(v,-1),pt(v+.04,1)],.0021,4,{mat:0,ext:.78,part:20+u});tube(g,[pt(v,1),pt(v+.04,-1)],.0021,4,{mat:0,ext:.62,part:40+u})}}
   g.addGeo(BOOT??=boot(),j['foot'+S],{part:sg>0?4:5})}
  // ---- torso ----
  const sh=this.B.spine*.62,TF=[];const N=26;for(let i=0;i<=N;i++){const t=i/N;TF.push(t<.0?0:between(mm(j.pel,T(0,-.115,0)),mm(j.ch,T(0,sh+.035,-.008)),t))}
  const tw=[[0,.060,.060],[.07,.128,.108],[.18,.150,.118],[.30,.142,.110],[.42,.124,.100],[.52,.126,.104],[.68,.150,.122],[.79,.158,.118],[.87,.142,.102],[.94,.100,.080],[1,.056,.058]];
  const TW=t=>curve(tw.map(a=>[a[0],[a[1],a[2]]]),t);
  const torso0=g.nv;loft(g,TF,40,(i,t,a)=>{const[rx,rz]=TW(t),q=sup(a,.86),bust=.016*Math.exp(-(((t-.70)/.10)**2))*(Math.exp(-(((a-1.05)/.42)**2))+Math.exp(-(((a-2.09)/.42)**2)));const f=t>.5?.0035*Math.sin(a*5+t*17)+.0025*Math.sin(a*9-t*31):0;return[q[0]*(rx+f),q[1]*(rz+f)+bust]},
   {mat:1,part:1,ext:(i,q)=>.32*Math.max(0,Math.sin(q*1.13+i*.55))**2-.03});
  for(let k=0;k<41*10;k++){const o=(torso0+k)*11;g.v[o+8]=2;g.v[o+9]=2}      // below the sash she wears the same black trousers
  const surf=(t,a,o)=>{const x=t*N,i=clamp(Math.floor(x),0,N-1),f=x-i,A=TF[i],B=TF[i+1],p=mix3(A.p,B.p,f),X=mix3(A.x,B.x,f),Y=mix3(A.y,B.y,f),[rx,rz]=TW(t),q=sup(a,.86);return add(p,add(mul(X,q[0]*(rx+o)),mul(Y,q[1]*(rz+o))))};
  // skin inside the neckline, then the two crossing collar bands
  {const s0=g.nv,ts=g.ni,n=18;for(let i=0;i<=n;i++){const t=lerp(1,.60,i/n),v=Math.max(0,(.955-t)/.465)**(1/.9),w=Math.max(.02,.86-1.24*v);for(let q=0;q<=10;q++)g.vert(surf(t,Math.PI/2+lerp(-w,w,q/10),.0155),[0,1,0],q*.01,i*.02,3,6)}g.grid(s0,10,n);g.normals(s0,ts);
   for(const sd of[-1,1]){const L=[];for(let i=0;i<=8;i++){const u=i/8;L.push(surf(.918+.020*u+.006*Math.sin(u*3),Math.PI/2+sd*lerp(.09,.66,u),.0163))}tube(g,L,u=>.0016*Math.sin(Math.PI*(u*.9+.08)),4,{mat:0,ext:.22,part:6})}
   }
  for(const sd of[-1,1]){const P=[],n=26,W=[];for(let i=0;i<=n;i++){const u=i/n;let t,a;if(u<.38){const v=u/.38;a=sd>0?lerp(-Math.PI/2,Math.PI/2-.80,v):lerp(-Math.PI/2,-Math.PI*1.5+.80,v);t=.985-.03*Math.sin(v*Math.PI/2)}else{const v=(u-.38)/.62;a=sd>0?lerp(Math.PI/2-.80,Math.PI/2+.42,v):lerp(-Math.PI*1.5+.80,-Math.PI*1.5-.42,v);t=lerp(.955,.49,v**.9)}P.push([t,a]);W.push(sd>0?.0250:.0225)}
   const s0=g.nv,ts=g.ni;for(let i=0;i<=n;i++){const[t,a]=P[i],[t2,a2]=P[Math.min(n,i+1)],[t1,a1]=P[Math.max(0,i-1)],o=sd>0?.021:.017,p=surf(t,a,o),d=norm(sub(surf(t2,a2,o),surf(t1,a1,o))),nn=norm(sub(p,surf(t,a,-.05))),x=norm(cross(d,nn));for(let q=0;q<=2;q++)g.vert(mad(mad(p,x,(q-1)*W[i]),nn,q===1?.004:0),nn,(q-1)*W[i],i*.03,1,sd>0?8:7,-.08)}g.grid(s0,2,n);g.normals(s0,ts)}
  // ---- sash ----
  {const F=[];for(let i=0;i<=9;i++)F.push(between(mm(j.pel,T(0,-.115,0)),mm(j.ch,T(0,sh+.035,-.008)),lerp(.335,.535,i/9)));loft(g,F,40,(i,t,a)=>{const[rx,rz]=TW(lerp(.335,.535,t)),q=sup(a,.88),b=.022+.007*Math.sin(t*Math.PI)+.0022*Math.sin(t*26+a*1.3);return[q[0]*(rx+b),q[1]*(rz+b)]},{mat:2,part:9,ext:(i,q)=>i%3===1?.34:-.08});
   for(const t of[.43,.455]){const P=[];for(let k=0;k<=30;k++)P.push(surf(t+.004*Math.sin(k),k/30*TAU,.032));tube(g,P,.0062,6,{mat:2,part:10,ext:.45})}
   sphere(g,surf(.44,1.95,.038),[.022,.017,.016],{mat:2,part:11,ext:.3,n:8})}
  // ---- sleeves and arms ----
  for(const S of['L','R']){const sg=S==='L'?1:-1,a=j['sh'+S],b=j['elb'+S],w=j['wri'+S],inn=add(a,td(j.ch,[-sg*.105,.006,0]));
   const L=[inn,mix3(inn,a,.35),mix3(inn,a,.65),mix3(inn,a,.88),...bendLine(a,b,w,30,.06,.0,.80)],F=frames(L,norm(cross(sub(b,a),sub(w,b)).map((v,i)=>v+1e-3*(i+1)))),n=L.length-1;
   const vel=this.lw?.[S]?mul(sub(w,this.lw[S]),1/Math.max(dt,.02)):[0,0,0],hang=norm(add([0,-1.6,0],mul(vel,-.35)));(this.lw??={})[S]=w;
   const bend=1-dot(norm(sub(b,a)),norm(sub(w,b)));
   loft(g,F,26,(i,t,q)=>{const u=sat((i-4)/(n-4)),r=i<4?[.044,.055,.060,.0615][i]:curve([[0,.062],[.12,.066],[.25,.069],[.45,.069],[.62,.080],[.85,.098],[1,.092]],u);const Z=F[i],dir=add(mul(Z.x,c(q)),mul(Z.y,s(q))),dn=dot(dir,hang),fl=smooth(.35,1,u);const el=Math.exp(-(((u-.55)/.10)**2));
     let k=r+dn*(.034*fl+.008)*(dn>0?1.5:.5)+Math.sin(q*4+u*19+sg)*.0045*(.5+u)+Math.sin(q*7-u*33)*.003*u+el*bend*.008*Math.sin(u*120);return[c(q)*k,s(q)*k]},{mat:1,part:sg>0?12:13,ext:(i,q)=>.36*Math.max(0,Math.sin(q*1.45+i*.42+sg*2))**2+.14*Math.max(0,Math.sin(i*1.3+q*.5))-.05});
   // forearm
   const FA=bendLine(a,b,w,12,.05,.50,1.0);loft(g,frames(FA),14,(i,t,q)=>{const r=curve([[0,.041],[.35,.040],[.8,.028],[1,.0255]],t);return[c(q)*r,s(q)*r*.92]},{mat:3,part:sg>0?14:15});
   hand(g,j['hand'+S],sg,{grip:P['g'+S],spread:P['s'+S],mat:3,part:sg>0?60:80,r:.94})}
  // ---- neck ----
  {const a=tp(j.ch,[0,sh-.01,-.012]),b=tp(j.hd,[0,-.020,-.022]);loft(g,frames([mix3(a,b,-.1),mix3(a,b,.33),mix3(a,b,.66),b],col(j.ch,0)),16,(i,t,q)=>{const r=lerp(.052,.0385,Math.min(1,t*1.6));return[c(q)*r,s(q)*r]},{mat:3,part:6})}
  // ---- skirt sheets ----
  const wind=this.wind,PM=mm(j.pel,I());
  this.pan.forEach((p,z)=>{const pins=[];for(let i=0;i<p.nu;i++){const a=lerp(p.a0,p.a1,i/(p.nu-1)),q=.146;pins.push(tp(PM,[s(a)*q*.97,.155,c(a)*q*.80]))}
   const col0=PM;if(!p.sh.p)p.sh.reset(pins,k=>{const r=p.sh.rest[k];return tp(col0,[r[0],r[1]+.155,r[2]])});p.sh.step(pins,dt,C,wind,t);
   drape(g,p.sh.p,p.nu,p.nv,{mat:1,part:17+z,seed:z*3,amp:.019,w:.028})});
  this.tail.forEach((sh,z)=>{const o=[[.118,.135,.085],[.130,.13,.055],[.108,.135,.10]][z],pins=[-1,0,1].map(k=>tp(PM,[o[0]+k*.004,o[1],o[2]-k*.024]));sh.step(pins,dt,C,wind,t+z);const s0=g.nv,ts=g.ni,n=sh.nv;for(let q=0;q<n;q++)for(let i=0;i<3;i++)g.vert(sh.p[q*3+i],[0,1,0],i*.03,q*.05,z===2?1:2,22+z,z===2?0:.18*(i===1?1:0)+.05);g.grid(s0,2,n-1);g.normals(s0,ts)});
  // ---- hair ----
  this.C=C;const tie=tp(j.hd,[0,.099,-.108]),bk=norm(td(j.hd,[0,.42,-1])),HC=[{a:tp(j.hd,[0,.03,-.02]),b:tp(j.hd,[0,-.03,0]),r:.112},{a:tp(j.ch,[0,.0,-.0]),b:tp(j.ch,[0,sh,0]),r:.135}];
  this.guides.forEach((G,i)=>G.step(add(tie,td(j.hd,[.004*c(i),.004*s(i),0])),norm(add(bk,td(j.hd,[.22*c(i*2.1),.22*s(i*2.1),0]))),dt,HC,wind,t+i*.37));
  {const M=this.guides[6].p;this.guides.forEach((G,i)=>{if(i<6)for(let k=2;k<15;k++){const u=k/14,o=mul(add(mul(col(j.hd,0),c(i*TAU/6)),mul(col(j.hd,1),s(i*TAU/6))),.022+.072*Math.sin(Math.min(1,u*1.12)*2.6)),w=add(M[k],o),d=mul(sub(w,G.p[k]),.42);G.p[k]=add(G.p[k],d);G.q[k]=add(G.q[k],d)}})}
  {const lp=pos(j.hd),lv=this.lp?sub(lp,this.lp):[0,0,0];this.lp=lp;this.hv=mix3(this.hv??[0,0,0],lv,.35);const l=len(this.hv);if(l>.05)this.hv=mul(this.hv,.05/l)}
  this.t=t;return this}
 draws(o={}){ // o.eye keeps thin strands facing the lens
  const j=this.j,h=this.hair.clear(),eye=o.eye??[0,1,9],t=this.t,P=this.P;
  // fast turns bunch the guide strands into zigzags; iron the drawn copy (the simulation keeps its own points)
  const G=this.guides.map(g=>{let p=g.p;for(let n=0;n<6;n++)p=p.map((v,i)=>i<2||i===p.length-1?v:mix3(v,mul(add(p[i-1],p[i+1]),.5),.6));return{p}});
  const at=(a,r,u)=>{const k=((a/TAU)%1+1)%1*6,i=Math.floor(k),f=k-i,A=G[i%6].p,B=G[(i+1)%6].p,M=G[6].p,x=u*14,q=Math.min(13,Math.floor(x)),v=x-q,e=W=>{const a=W[Math.max(0,q-1)],b=W[q],d=W[q+1],f=W[Math.min(14,q+2)];return[0,1,2].map(k=>.5*(2*b[k]+(d[k]-a[k])*v+(2*a[k]-5*b[k]+4*d[k]-f[k])*v*v+(3*b[k]-a[k]-3*d[k]+f[k])*v*v*v))};return mix3(e(M),mix3(e(A),e(B),f),r)};
  const L2=(a,r,Lk,ph,sp,n)=>{const o=[];for(let i=0;i<=n;i++){const u=i/n*Lk,p=at(a,r*Math.min(1,.25+u*2.2),Math.min(u,1)),w=.040*u*sp;o.push(add(p,[w*n1(u*1.7+ph+t*1.1),w*n1(u*1.8+ph+50+t*1.2),w*n1(u*1.6+ph+90+t*.9)]))}return o};
  this.locks.forEach((k,i)=>{const l=L2(k.a,k.r,k.L,k.ph,k.sp,18);tube(h,l,u=>k.w*(.55+1.1*Math.sin(Math.PI*Math.min(1,u*.75+.18)))*Math.max(.04,1-u**3),6,{mat:5,part:i,flat:.6,ext:.12})});
  this.fine.forEach((k,i)=>ribbon(h,L2(k.a,k.r,k.L,k.ph,k.sp*1.6,20),u=>.0019*(1-u**2)+.0003,{eye,mat:0,ext:i%3?.90:.03,part:100}));
  // wrap round the tie
  {const c0=tp(j.hd,[0,.094,-.100]),d=norm(td(j.hd,[0,.5,-.9])),x=norm(td(j.hd,[1,0,0])),y=cross(d,x);for(let k=0;k<3;k++){const R=[];for(let q=0;q<=14;q++){const a=q/14*TAU;R.push(add(mad(c0,d,k*.007),add(mul(x,c(a)*.0185),mul(y,s(a)*.0185))))}tube(h,R,.0052,6,{mat:0,ext:k==1?.8:.55,part:150+k})}}
  const sw=this.wind([0,1.5,0],t);
  this.face.forEach((f,i)=>{const p=[];for(let k=0;k<=12;k++){const u=k/12,q=spline(f.slice(0,4),u);let v=tp(j.hd,q);const a=u*u*(.9+.3*(i%3));v=add(v,mul([sw[0]+.4*n1(t*1.3+i),sw[1]*.6+.2*n1(t*1.1+i+9),sw[2]],.012*a));v=mad(v,this.hv,-.55*a);p.push(v)}tube(h,p,u=>f[4]*(u<.15?.5+u*3.3:1)*Math.max(.05,1-u**2.2)*.72,5,{mat:5,part:160+i,flat:.45,ext:.05,side:col(j.hd,0)})});
  for(let i=0;i<8;i++){const a=(i<4?-1:1)*(.55+.2*(i%4)),p=[];for(let k=0;k<=10;k++){const u=k/10;p.push(add(tp(j.hd,[Math.sin(a)*(.066+.028*u),.100-.02*Math.abs(a)-.15*u*u+.02*n1(i*3),Math.cos(a)*(.06+.045*u)-.0]),mul(sw,.02*u*u)))}ribbon(h,p,u=>.0011*(1-u*.7),{eye,mat:0,ext:.03,part:180+i})}
  h.normals; const m=o.m,W=x=>m?mm(m,x):x,b={glaze:o.glaze??0,flash:o.flash??0,tone:o.tone??0},id=this.id*10;
  return[{g:this.g,m:m??I(),id:id+1,...b},{g:HEAD,m:W(j.hd),id:id+2,face:P.face|0,seed:.3,...b},{g:CAP,m:W(j.hd),id:id+3,...b},{g:h,m:o.hairLift?mm(T(o.hairLift),m??I()):m??I(),id:id+3,noShadow:false,...b},o.noSword?null:{g:this.sword,m:W(j.sword),id:id+4,...b}].filter(Boolean)}
 tip(){return tp(this.j.sword,[0,-.03,.80])} mid(z=.5){return tp(this.j.sword,[0,-.012,z])}
}
// smooth a coarse sheet and press pleats into it that deepen toward the hem
export function drape(g,p,nu,nv,o){const U=(nu-1)*3,V=(nv-1)*2,cr=(a,b,d,e,t)=>[0,1,2].map(k=>.5*(2*b[k]+(d[k]-a[k])*t+(2*a[k]-5*b[k]+4*d[k]-e[k])*t*t+(3*b[k]-a[k]-3*d[k]+e[k])*t*t*t)),at=(i,j)=>p[clamp(j,0,nv-1)*nu+clamp(i,0,nu-1)];
 const Q=[];for(let j=0;j<=V;j++){const y=Math.min(j/2,nv-1-1e-6),b=Math.floor(y),f=y-b;const row=[];for(let i=-1;i<=nu;i++)row.push(cr(at(i,b-1),at(i,b),at(i,b+1),at(i,b+2),f));for(let i=0;i<=U;i++){const x=Math.min(i/3,nu-1-1e-6),a=Math.floor(x),e=x-a;Q.push(cr(row[a],row[a+1],row[a+2],row[Math.min(a+3,nu+1)],e))}}
 const s0=g.nv,ts=g.ni,W=U+1;for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){const k=j*W+i,a=Q[j*W+Math.max(0,i-1)],b=Q[j*W+Math.min(U,i+1)],d=Q[Math.max(0,j-1)*W+i],e=Q[Math.min(V,j+1)*W+i],n=norm(cross(sub(b,a),sub(e,d))),v=j/V,ph=i*.78+Math.sin(i*.21+o.seed)*1.7+n1(v*2+o.seed+i*.05)*1.1,f=Math.sin(ph)+.35*Math.sin(ph*2.3+1),h=o.amp*(.18+.9*v)*f;g.vert(mad(Q[k],n,h),[0,1,0],i*o.w/3*1.5+o.seed,v*nv*.05,o.mat,o.part,(o.ext??0)+.34*sat(-f*.8)*(.5+.5*v))}
 g.grid(s0,U,V);g.normals(s0,ts)}
let BOOT;
function boot(){const g=new Geo();const P=[],R=[];const prof=[[-.052,.028,.030],[-.048,.036,.044],[-.02,.043,.062],[.02,.043,.058],[.07,.046,.040],[.12,.050,.032],[.16,.044,.028],[.185,.028,.020],[.192,.010,.010]];
 const F=prof.map(([z,rx,ry])=>({p:[0,-.072+ry*.98,z],x:[1,0,0],y:[0,1,0],z:[0,0,1]}));loft(g,F,20,(i,t,a)=>{const[z,rx,ry]=prof[i];const y=s(a)*ry;return[c(a)*rx*(y<0?1.04:1),Math.max(y,-ry*.96)]},{mat:7,part:0,cap:true});
 const so=[];for(let k=0;k<=30;k++){const a=k/30*TAU,z=.070+c(a)*.126,x=s(a)*(.047-.010*smooth(.05,-.06,z)+(z>.1?-.0*z:0));so.push([x*(z>.15?.86:1),-.068,z])}tube(g,so,.0075,5,{mat:0,ext:.42,part:1});return g}
