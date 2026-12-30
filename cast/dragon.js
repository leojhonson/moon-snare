// The white dragon: a skull and jaw grown from distance math, and a body that is really a river of brush strokes.
import {Geo,tube,loft,sphere,frames} from '../engine/geo.js';
import {mesh,ell,cap,sm,cut} from '../engine/sdf.js';
import {add,sub,mul,mad,dot,cross,norm,len,mix3,lerp,sat,clamp,smooth,mm,mms,T,S,RX,RY,RZ,aim,tp,td,pos,col,rng,n1,curve,spline,rotAxis,I} from '../engine/math.js';
const c=Math.cos,s=Math.sin,TAU=Math.PI*2,ab=p=>[Math.abs(p[0]),p[1],p[2]],HINGE=[0,-.036,.070];
// ---------------- skull, looking down +Z, about 43 cm from crown to nose at scale 1 ----------------
function skull(p){const q=ab(p);
 let d=ell(q,[0,.018,.045],[.084,.070,.110]);
 d=sm(d,cap(q,[0,.012,.10],[0,.000,.335],.070,.049),.045);
 d=sm(d,cap(q,[.020,.004,.12],[.016,-.004,.345],.054,.040),.02);
 d=sm(d,ell(q,[.018,.015,.388],[.027,.030,.034]),.018);                     // nose bulb
 d=sm(d,cap(q,[0,.050,.20],[0,.036,.35],.014,.011),.022);                     // ridge down the snout
 d=sm(d,cap(q,[.032,.047,.222],[.086,.068,.078],.0150,.0235),.012);            // brow
 d=sm(d,ell(q,[.066,-.022,.085],[.034,.040,.062]),.03);                       // cheek
 d=sm(d,cap(q,[.046,-.030,.125],[.027,-.034,.372],.0135,.0120),.012);         // lip
 d=cut(d,ell(q,[.077,.030,.150],[.026,.0165,.034]),.010);                     // eye hollow
 d=cut(d,ell(q,[.036,.0225,.412],[.0075,.0062,.0120]),.004);                  // nostril
 d=cut(d,cap(q,[.050,.004,.30],[.044,.012,.205],.007,.006),.010);             // snarl fold
 d=sm(d,ell(q,[0,-.018,.383],[.036,.030,.028]),.014);const roof=ell(q,[0,-.062,.215],[.036,.040,.135]);d=cut(d,roof,.010);
 return Math.max(d,-(q[1]+.047-.012*smooth(.12,.02,q[2])))}
function jawF(p){const q=ab(p);
 let d=cap(q,[.050,-.012,.000],[.026,-.016,.262],.029,.0210);
 d=sm(d,cap(q,[0,-.024,.05],[0,-.028,.262],.034,.024),.03);d=sm(d,ell(q,[0,-.022,.268],[.036,.026,.031]),.014);
 d=sm(d,cap(q,[.054,-.004,-.02],[.060,.006,.02],.020,.022),.02);
 return cut(d,ell(q,[0,.012,.135],[.034,.026,.145]),.008)}
let G0;
function parts(){if(G0)return G0;const ts=(g,b,d,L,r,o={})=>{const P=[],u=norm(d),k=o.bend??[0,0,-.35];for(let i=0;i<=8;i++){const t=i/8;P.push(add(b,add(mul(u,L*t),mul(k,L*t*t))))}tube(g,P,t=>r*(1-t)**.72+.0004,8,{mat:8,part:o.part??1,ext:t=>-.55,cap:false})};
 const up=mesh(skull,[-.13,-.075,-.08],[.13,.115,.43],.0052,{mat:8,uv:p=>[Math.atan2(p[0],p[1]+.05)*.07,p[2]*1.0],ext:(p,n)=>{const q=ab(p);let e=.06;if(n[1]<-.45&&q[0]<.040&&p[2]>.10)e=1.7;e+=.75*smooth(.030,.004,Math.abs(ell(q,[.077,.030,.150],[.030,.019,.040])))*smooth(.02,-.01,p[1]-.048);e+=1.4*smooth(.011,.005,Math.hypot(q[0]-.038,p[1]-.0225,p[2]-.412));e+=.45*smooth(-.012,-.040,p[1])*smooth(.35,.10,p[2])*(n[1]<0?1:0);e+=.5*smooth(.010,.0,Math.abs(cap(q,[.050,.004,.30],[.044,.012,.205],.007,.006)));return e}});
 const lo=mesh(jawF,[-.10,-.08,-.055],[.10,.045,.315],.0052,{mat:8,uv:p=>[Math.atan2(p[0],-p[1]+.02)*.06,p[2]],ext:(p,n)=>{let e=.10;if(Math.abs(p[0])<.040&&n[1]>.25&&p[2]<.255&&p[1]<.004)e=1.7;e+=.35*smooth(-.02,-.045,p[1]);return e}});
 // teeth
 const tu=new Geo(),tl=new Geo(),R=rng(8);
 for(const x of[-1,1]){ts(tu,[x*.0275,-.034,.362],[x*.10,-1,.16],.064,.0100,{bend:[x*.03,0,-.38],part:x>0?2:3});ts(tu,[x*.0135,-.036,.392],[x*.05,-1,.1],.024,.0060,{part:4+x});ts(tu,[x*.034,-.037,.318],[x*.1,-1,0],.026,.0070,{part:7+x});
  ts(tu,[x*.040,-.037,.245],[x*.14,-1,0],.040,.0085,{part:10+x});for(let i=0;i<7;i++){const z=.300-i*.027;if(Math.abs(z-.245)>.012)ts(tu,[x*lerp(.036,.048,i/7),-.038,z],[x*.1,-1,-.1],.016+.006*R(),.0058,{part:20+i*2+(x>0?1:0)})}
  ts(tl,[x*.0225,-.002,.272],[x*.16,1,.10],.058,.0092,{bend:[x*.02,0,-.36],part:x>0?2:3});ts(tl,[x*.0085,-.001,.285],[0,1,.1],.018,.0050,{part:4+x});
  for(let i=0;i<8;i++){const z=.240-i*.027;ts(tl,[x*lerp(.029,.050,i/8),.000,z],[x*.12,1,-.1],(i===2?.030:.015)+.005*R(),i===2?.0075:.0055,{part:20+i*2+(x>0?1:0)})}}
 // tongue
 {const P=[];for(let i=0;i<=14;i++){const t=i/14;P.push([.004*s(t*5),-.012+.016*s(t*2.6),.02+.215*t])}loft(tl,frames(P,[1,0,0]),12,(i,t,a)=>{const w=curve([[0,.022],[.5,.023],[.85,.016],[1,.002]],t);return[c(a)*w,s(a)*w*.42-(Math.abs(c(a))<.35&&s(a)<0?-.002:0)]},{mat:8,part:60,ext:(i,a)=>.62})}
 // eyes: black socket, white almond, slit
 const ey=new Geo();for(const x of[-1,1]){const m=mms(T(x*.0665,.0315,.150),RY(-x*.27),RZ(-x*.20),RX(.20));const g=new Geo(3000,9000);sphere(g,[0,-.001,0],[.0150,.0125,.040],{mat:0,ext:.012,n:10});sphere(g,[x*.0078,-.0045,.003],[.0092,.0062,.0230],{mat:21,ext:.25,n:10,part:1});sphere(g,[x*.0122,-.0030,.010],[.0056,.0074,.0040],{mat:0,ext:.012,n:8,part:2});ey.addGeo(g,m);
  const ln=(P,r)=>{const L=[];for(let i=0;i<=12;i++){let p=spline(P,i/12);for(let k=0;k<4;k++){const e=.002,f=skull(p),n=norm([skull([p[0]+e,p[1],p[2]])-f,skull([p[0],p[1]+e,p[2]])-f,skull([p[0],p[1],p[2]+e])-f]);p=mad(p,n,-f*.9)}L.push(p)}tube(ey,L,t=>r*Math.sin(Math.PI*clamp(t*.9+.08))+.0002,5,{mat:0,ext:.012,part:9})};
  ln([[x*.044,.040,.222],[x*.066,.044,.180],[x*.086,.052,.120],[x*.096,.062,.070]],.0062);     // hard lid
  ln([[x*.058,.018,.195],[x*.078,.014,.145],[x*.090,.020,.105]],.0022);                        // lower lid
  ln([[x*.030,.040,.340],[x*.044,.030,.300],[x*.050,.016,.255],[x*.056,.018,.215]],.0028);ln([[x*.048,.004,.345],[x*.056,-.004,.300],[x*.060,-.012,.250]],.0022);ln([[x*.022,.052,.300],[x*.034,.048,.260],[x*.040,.048,.232]],.0020);
  ln([[x*.066,-.010,.190],[x*.082,-.018,.150],[x*.092,-.014,.100]],.0020);ln([[x*.024,.034,.408],[x*.046,.030,.398],[x*.050,.014,.392]],.0026)}
 // horns: two dark swept tines, each with a small spur
 const hn=new Geo();for(const x of[-1,1]){const H=[[x*.042,.070,.075],[x*.066,.140,.036],[x*.090,.205,-.045],[x*.106,.252,-.155],[x*.126,.330,-.270],[x*.158,.440,-.345]],P=[];for(let i=0;i<=34;i++)P.push(spline(H,i/34));tube(hn,P,(t,i)=>.0265*(1-t)**.6*(1+.09*s(i*1.9))+.0006,12,{mat:24,part:x>0?1:2,ext:.30,cap:true});
  const Q=[];for(let i=0;i<=12;i++)Q.push(spline([[x*.092,.212,-.060],[x*.124,.232,-.105],[x*.160,.228,-.170]],i/12));tube(hn,Q,t=>.0105*(1-t)**.7+.0004,8,{mat:24,part:x>0?3:4,ext:.25})}
 return G0={up,lo,tu,tl,ey,hn}}
// tufts that grow out of the head itself: [root, direction, length, width]
const TUFT=(()=>{const R=rng(77),L=[];for(const x of[-1,1]){
 for(let i=0;i<7;i++)L.push([[x*(.040+.0065*i),.060+.0025*i,.200-.020*i],[x*(.30+.05*i),.62-.05*i,-.75],.10+.024*i,.0150]);      // brow flames
 for(let i=0;i<13;i++)L.push([[x*(.070+.012*R()),.020-.070*R(),.100-.090*R()],[x*(.45+.5*R()),-.25+.45*R(),-1],.16+.17*R(),.0200]);  // cheek
 for(let i=0;i<5;i++)L.push([[x*(.030+.004*i),-.018,.375-.030*i],[x*.7,.1+.1*R(),-.75],  .034+.014*R(),.0065])}
 for(let i=0;i<12;i++)L.push([[(i-5.5)*.0085,.078+.004*(i%3),.135-.012*(i%4)],[(i-5.5)*.05,.28,-1],.15+.08*R(),.0150]);
 return L})();
const BEARD=(()=>{const R=rng(41),L=[];for(let i=0;i<26;i++){const x=(R()-.5)*2,z=.285-.27*R();L.push([[x*lerp(.020,.048,sat((.28-z)/.28)),-.030,z],[x*.35,-1,-.75-.5*R()],(z>.2?.11:.13)*(0.6+.8*R()),.0145*(.6+.7*R())])}for(const x of[-1,1])for(let i=0;i<9;i++){const z=.225-i*.026;L.push([[x*lerp(.040,.066,i/9),-.012-.012*(i%3),z],[x*(.45+.3*R()),-.35-.3*R(),-1],.085+.06*R(),.0125+.004*R()])}return L})();
export class Dragon{
 constructor(o={}){this.G=parts();this.g=new Geo(120000,480000);this.h=new Geo(30000,120000);this.fine=new Geo(12000,30000);this.seed=o.seed??1;this.id=o.id??30;const R=rng(this.seed*91+3);
  // body streams: where they peel off (metres behind the skull), angle, length, width, how far they lift
  this.st=[...Array(240)].map((_,i)=>({v:Math.sqrt(R())*0+R(),a:R()*TAU,L:.28+.55*R(),w:.013+.024*R(),lift:(.08+.85*R()**2.4),ph:R()*9,e:R()}));
  this.mn=[...Array(105)].map((_,i)=>{const a=R()*TAU;return{a,z:.085-.10*R(),L:.30+.62*R(),w:.0150+.0210*R(),lift:.30+.75*R(),ph:R()*9,e:R(),top:s(a)>0}});
  this.wh=[...Array(4)].map((_,i)=>({ph:i*2.7+1}));}
 // Follow-the-leader path: every point is where the head was a little while ago, easing into the cuff.
 static chase(headAt,f,cuff,o={}){const{n=10,delay=2,hold=.35}=o,P=[];for(let i=0;i<=n;i++){const u=i/n,h=headAt(f-(n-i)*delay),w=smooth(0,1-hold+.001,u);P.push(mix3(mix3(cuff,headAt(f),u),h,w*(1-u*0)));if(i===0)P[0]=cuff}return P}
 pose(D,t,dt){D={jaw:.15,thick:1,mane:1,wild:1,grow:1,loop:0,pearl:null,...D};this.D=D;this.t=t;const P=D.path,N=this.N=110;
  // even spacing along the spline
  const raw=[];for(let i=0;i<=N*3;i++)raw.push(spline(P,i/(N*3)));const A=[0];for(let i=1;i<raw.length;i++)A.push(A[i-1]+len(sub(raw[i],raw[i-1])));const L=this.L=A.at(-1)||1e-3,Q=[];let k=0;for(let i=0;i<=N;i++){const a=i/N*L;while(k<raw.length-2&&A[k+1]<a)k++;Q.push(mix3(raw[k],raw[k+1],sat((a-A[k])/(A[k+1]-A[k]||1))))}
  const hs=(D.head?.scale??1),last=norm(sub(Q[N],Q[N-3])),hd=norm(D.head?.dir??last),hp=D.head?.p??Q[N];let hu=D.head?.up??[0,1,0];
  const gH=smooth(.22,.95,D.grow)*(1-smooth(.15,.85,D.loop));this.hs=hs*gH;
  // spine frames: x sideways, y to the back; twist eases into the head's own up
  const F=[];let px=null;for(let i=0;i<=N;i++){const z=norm(sub(Q[Math.min(N,i+1)],Q[Math.max(0,i-1)]));let u=[0,1,0];const w=smooth(.8,1,i/N);u=mix3(u,hu,w);let x=cross(u,z);const q=len(x);x=q>1e-4?mul(x,1/q):[1,0,0];if(px){if(dot(x,px)<0&&q<.5)x=mul(x,-1);let tx=sub(px,mul(z,dot(px,z)));tx=norm(tx);x=norm(mix3(tx,x,.10+.5*q*q))}px=x;F.push({p:Q[i],x,y:cross(z,x),z})}
  this.F=F;const base=Math.min(1,(L/2.1)**.65)*D.thick*lerp(.13,1,smooth(.12,1,D.grow));this.base=base;
  this.rad=u=>{const w=u*L;return base*curve([[0,.010],[.06,.020],[.18,.052],[.42,.112],[.62,.128],[.85,.106],[1,.084]],u)*(1+.05*n1(w*4-t*2.2))*Math.min(1,.25+w/.25)*(1-.8*smooth(.55,1,u)*smooth(.2,.8,D.loop))};
  const tilt=RX(-.20*D.jaw);this.H=mms(aim(hd,hu,hp),S(Math.max(this.hs,1e-4)),tilt);this.J=mms(this.H,T(HINGE),RX(D.jaw*.92+.03));
  return this}
 headMatrix(){return this.H}
 jawPoint(z=.24){return tp(this.H,[0,-.050,z])}                                   // roof of the mouth, z along the snout
 lowerJawPoint(z=.20,under=true){return tp(this.J,[0,under?-.040:.004,z])}         // under the chin (sword flat) or on the tongue
 mouthPoint(z=.22){return mix3(this.jawPoint(z+.03),this.lowerJawPoint(z-.06,false),.5)}
 fangPoint(sd=1){return tp(this.H,[sd*.031,-.085,.36])}
 hornPoint(sd=1,u=.35){return tp(this.H,spline([[sd*.042,.070,.075],[sd*.066,.140,.036],[sd*.090,.205,-.045],[sd*.106,.252,-.155],[sd*.126,.330,-.270],[sd*.158,.440,-.345]],u))}
 browPoint(){return tp(this.H,[0,.090,.09])}                                      // top of the skull, where a boot can stand
 loopCenter(){const D=this.D,hu=norm(D.head?.up??[0,1,0]);return mad(pos(this.H),hu,this.loopR())}
 loopR(){return .21*(this.D.head?.scale??1)}
 at(u){const x=clamp(u)*this.N,i=Math.min(this.N-1,Math.floor(x)),f=x-i,a=this.F[i],b=this.F[i+1];return{p:mix3(a.p,b.p,f),x:norm(mix3(a.x,b.x,f)),y:norm(mix3(a.y,b.y,f)),z:norm(mix3(a.z,b.z,f))}}
 bodyPoint(u){const f=this.at(u),r=this.rad(u);return{p:f.p,dir:f.z,up:f.y,side:f.x,r,top:mad(f.p,f.y,r*.96)}}
 draws(o={}){const D=this.D,t=this.t,g=this.g.clear(),h=this.h.clear(),fn=this.fine.clear(),eye=o.eye??[0,1,9],L=this.L,N=this.N,W=D.wild,Hm=this.H,sc=this.hs,out=[],bt=this.base;
  // --- the hide under the streams ---
  const sg=22,FF=this.F,end=N;loft(g,FF,sg,(i,u,a)=>{const r=this.rad(u),v=u*L;const f=1+.10*Math.sin(a*3+v*7-t*5)+.05*Math.sin(a*7-v*11+t*6);return[c(a)*r*f*.90,s(a)*r*f*1.05]},{mat:8,part:1,ext:(i,a)=>{const v=i/N*L,b=-s(a);let e=.10+.26*Math.sin(a*4+v*5-t*3)+.22*Math.sin(a*9-v*8+t*4);if(b>.72)e=Math.abs((v*9)%1-.5)<.14?1.1:.05;else if(b>.52)e+=.6;return e},cap:true});
  // --- streams peeling off along the back, always trailing away from the head ---
  const strand=(root,v0,a0,q,len0,wid,lift,ph,extra)=>{const P=[],n=13;for(let i=0;i<=n;i++){const k=i/n,v=v0-len0*k;if(v<0&&k>.2)break;const f=this.at(v/L),r=this.rad(clamp(v/L));const w=W*k*(1.2-.2*k);const a=a0+.55*n1(ph+k*1.6-t*1.5)*k*W;const R=r*(.97+.06*k)+lift*bt*.17*(k**1.25)*(1+.5*n1(ph*3+k*2.2-t*2.3));
    let p=add(f.p,add(mul(f.x,c(a)*R*.92),mul(f.y,s(a)*R*1.04)));p=add(p,add(mul(f.x,bt*.050*w*n1(ph+v*2.6+t*3.1)),mul(f.y,bt*.060*w*n1(ph+40+v*2.4+t*3.3))));
    if(root){const m=smooth(0,.38,k);p=mix3(add(root,mul(td(Hm,[0,0,-1]),len0*k*1.0/Math.max(sc,.01)*sc)),p,m)}P.push(p)}
   return P};
  const fat=lerp(1.9,1,smooth(.2,.85,bt)),fatH=lerp(1.9,1,smooth(.4,1,sc)),nS=Math.round(clamp(60+L*62,80,240)/fat**1.3);for(let i=0;i<nS;i++){const q=this.st[i],v=q.v*L*.97+.03*L,u=v/L;if(u<.10)continue;const sz=clamp(this.rad(u)/.11,.10,1.1),Ls=q.L*(.35+.65*sz)*Math.min(1,.45+L*.25);const P=strand(null,v,q.a,q,Ls,q.w,q.lift*(s(q.a)>.2?1.35:.75),q.ph);if(P.length>4)tube(g,P,k=>q.w*sz*1.15*fat*Math.sin(Math.PI*Math.min(1,k*.82+.12))**.8*(1-k**4)+.0012,5,{mat:8,part:2+i,flat:.45,ext:(j,a)=>(q.e<.15?1.0:q.e<.36?.42:.0),side:FF[N>>1].x})}
  // --- mane: roots on the skull, tips in the slipstream ---
  if(sc>.05){const mL=Math.min(1,.35+L*.35);for(let i=0;i<this.mn.length/fatH**1.2;i++){const q=this.mn[i],rt=tp(Hm,[c(q.a)*.076,.014+s(q.a)*.068,q.z]),P=strand(rt,L-.02,q.a,q,q.L*D.mane*sc*1.05*mL+.05*sc,q.w,q.lift*(q.top?.45:1.05)*sc/Math.max(bt,.2),q.ph);tube(h,P,k=>q.w*sc*1.25*fatH*Math.sin(Math.PI*Math.min(1,k*.80+.13))**.8*(1-k**4)+.0012,6,{mat:8,part:100+i,flat:.5,ext:(j)=>(q.e<.14?1.0:q.e<.34?.42:0),side:col(Hm,0)})}
   const hv=(M,b,d,l,w,i,pt,cv=.25)=>{const P=[],bk=td(M,[0,0,-1]).map(v=>v/ (sc||1)),dd=norm(td(M,d));for(let k=0;k<=9;k++){const u=k/9;P.push(add(tp(M,b),mul(add(add(mul(dd,l*u),mul(bk,l*cv*u*u*1.6)),mul([n1(i+u*1.7-t*2.4),n1(i+30+u*1.9-t*2.6),n1(i+60+u*1.6-t*2.2)],l*.24*u*W)),sc)))}tube(h,P,u=>w*sc*fatH**.7*Math.sin(Math.PI*Math.min(1,u*.75+.22))**.8*(1-u**4)+.0010,5,{mat:8,part:pt,flat:.5,ext:j=>(i%5===1?.5:.0),side:col(Hm,0)})};
   TUFT.forEach((f,i)=>hv(Hm,f[0],f[1],f[2]*(.7+.3*D.mane),f[3]*1.25,i,300+i));BEARD.forEach((f,i)=>hv(this.J,sub(f[0],[0,0,HINGE[2]*0]),f[1],f[2],f[3],i+60,360+i,.35));
   // whiskers: four long threads from the lip
   for(let i=0;i<4;i++){const sd=i%2?1:-1,lo=i>1,b=lo?[sd*.020,-.030,.262]:[sd*.036,.000,.378],M=lo?this.J:Hm,ln=(lo?.40:.92)*sc,P=[],o0=tp(M,b),X=norm(td(M,[sd,lo?-.5:.25,.35])),B=norm(td(Hm,[0,0,-1])),U=norm(td(Hm,[0,1,0])),ph=this.wh[i].ph;for(let k=0;k<=22;k++){const u=k/22,a=ln*u;P.push(add(o0,add(add(mul(X,(lo?.09:.17)*sc*Math.sin(Math.min(1,u*2.2)*1.57)),mul(B,a*smooth(0,.5,u)*(.95))),add(mul(U,sc*(lo?-.10:.10)*Math.sin(u*5.5-t*4.2*W+ph)*u**.7),mul(X,.07*sc*n1(u*3-t*2.4+ph)*u)))))}tube(fn,P,u=>.0036*sc*(1-u*.82),5,{mat:0,ext:.97,part:i})}
   out.push({g:this.G.up,m:Hm,id:this.id+2,seed:.2},{g:this.G.tu,m:Hm,id:this.id+3,line:.8},{g:this.G.ey,m:Hm,id:this.id+4,noShadow:true},{g:this.G.hn,m:mms(Hm,T(0,.066,.07),S(1,1,lerp(.25,1,smooth(.5,1,D.grow))),T(0,-.066,-.07)),id:this.id+5},{g:this.G.lo,m:this.J,id:this.id+6,seed:.6},{g:this.G.tl,m:this.J,id:this.id+7,line:.8})}
  // --- the collapsed head: one fat stroke bent into a loop ---
  if(D.loop>.02){const C=this.loopCenter(),R=this.loopR()*smooth(0,.7,D.loop),d=norm(D.head?.dir??this.F[N].z),u=norm(sub(D.head?.up??[0,1,0],mul(d,dot(D.head?.up??[0,1,0],d)))),x=cross(u,d),kk=smooth(0,.6,D.loop);
   for(let i=0;i<52;i++){const q=this.st[i],a0=q.v*TAU,ar=1.6+2.4*q.e,P=[];for(let k=0;k<=16;k++){const a=a0+ar*k/16-t*7,r=R*(1+.62*(q.lift-.30)+.10*n1(q.ph+k*.2)+.16*Math.max(0,k/16-.6));P.push(add(C,add(add(mul(d,s(a)*r),mul(u,-c(a)*r)),mul(x,R*.45*(q.e-.5)))))}tube(h,P,w=>q.w*1.25*kk*(D.head?.scale??1)*Math.sin(Math.PI*w)**.6+.001,5,{mat:8,part:420+i,flat:.6,ext:q.e<.2?.8:0,side:x})}
   const P=[];for(let k=0;k<=30;k++){const a=k/30*TAU;P.push(add(C,add(mul(d,s(a)*R),mul(u,-c(a)*R))))}tube(h,P,.036*kk*(D.head?.scale??1),10,{mat:8,part:419,ext:.05,side:x})}
  // loose hairs
  for(let i=0;i<34;i++){const q=this.st[(i*7)%240],v=q.v*L;if(v<L*.2)continue;const P=strand(null,v,q.a+1,q,q.L*1.25*Math.min(1,.4+L*.3),0,q.lift*2.0+.5,q.ph+5);if(P.length>4)tube(fn,P,k=>.0024*bt*(1-k*.6),4,{mat:0,ext:i%4?.93:.02,part:10+i})}
  if(D.pearl&&sc>.05){this.pg??=(()=>{const q=new Geo();sphere(q,[0,0,0],1,{mat:22,n:28});return q})();const p=D.pearl.p??this.mouthPoint(D.pearl.z??.23);out.push({g:this.pg,m:mms(T(p),S(D.pearl.r)),id:this.id+8})}
  const pen=lerp(.80,1,smooth(.03,.10,bt*.12));out.push({g,id:this.id+0,seed:.1,line:pen},{g:h,id:this.id+1,seed:.4,line:pen},{g:fn,id:this.id+9,noShadow:true});
  return out.map(d=>({...d,m:o.m?mm(o.m,d.m??I()):d.m??I(),flash:o.flash??0,tone:o.tone??0}))}
}
