// The thief: bowler, white tie, and a long black coat that always arrives a moment after he does.
import {Geo,loft,tube,ribbon,frames,sphere,lathe} from '../engine/geo.js';
import {solve,BODY,bendLine,between} from '../engine/rig.js';
import {Sheet,gust} from '../engine/sim.js';
import {add,sub,mul,mad,dot,cross,norm,len,mix3,lerp,clamp,sat,smooth,mm,mms,T,RX,RY,RZ,S,tp,td,pos,col,rng,n1,curve,spline,I,rad} from '../engine/math.js';
import {headMesh,hairCap} from './heads.js';
import {hand} from './hands.js';
import {drape} from './dancer.js';
const c=Math.cos,s=Math.sin,TAU=Math.PI*2,sup=(a,p)=>[Math.sign(c(a))*Math.abs(c(a))**p,Math.sign(s(a))*Math.abs(s(a))**p];
let HEAD,CAP,HAT,SHOE;
// ---- bowler: origin in the middle of the brim's plane, +Y up, +Z front ----
export function bowler(){const g=new Geo();
 const F=pr=>pr.map(([,y])=>({p:[0,y,0],x:[1,0,0],y:[0,0,1],z:[0,1,0]}));
 const rx=.90,rz=1.06,crown=[[.1035,-.002],[.1040,.018],[.1035,.040],[.0995,.062],[.0905,.083],[.0750,.0995],[.0530,.1105],[.0270,.1160],[.0010,.1172]];
 loft(g,F(crown),40,(i,t,a)=>{const r=crown[i][0];return[c(a)*r*rx,s(a)*r*rz]},{mat:2,part:0,ext:.10,uAng:.1});
 const band=[[.1052,.001],[.1062,.004],[.1062,.026],[.1050,.029]];loft(g,F(band),40,(i,t,a)=>[c(a)*band[i][0]*rx,s(a)*band[i][0]*rz],{mat:7,part:1,ext:.42,uAng:.1});
 // brim: rolls up at the sides, dips front and back
 const prof=[[.1000,.000],[.118,-.002],[.134,.000],[.146,.006],[.1495,.0125],[.1465,.0150],[.134,.0075],[.118,.0035],[.1000,.004]],s0=g.nv,ts=g.ni,N=56;
 for(let i=0;i<prof.length;i++)for(let k=0;k<=N;k++){const a=k/N*TAU,[r,y]=prof[i],w=smooth(.108,.150,r),sd=Math.abs(c(a))**1.6;g.vert([c(a)*r*(rx+.02*w-.045*w*sd),y+w*(.026*sd-.010*(1-sd)),s(a)*r*rz],[0,1,0],a*.1,i*.012,2,2,i>2&&i<6?.75:.06)}
 g.grid(s0,N,prof.length-1);g.normals(s0,ts);g.weld(s0,N,prof.length-1);
 const bow=mms(T(-.098,.015,0));sphere(g,tp(bow,[0,0,0]),[.006,.011,.020],{mat:7,part:3,ext:.3,n:8});return g}
export class Thief{
 constructor(o={}){HEAD??=headMesh(1);CAP??=hairCap(1);HAT??=bowler();SHOE??=shoe();this.g=new Geo(60000,240000);this.hair=new Geo(20000,60000);this.B=BODY.thief;this.id=o.id??2;this.skin=o.skin??-.42;this.wind=o.wind??gust([0,0,0],.4);
  const nu=28,nv=16,r=[],a0=this.a0=.42,a1=this.a1=TAU-.42,L=.80;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=lerp(a0,a1,i/(nu-1)),d=j/(nv-1),q=.150+.21*d;r.push([s(a)*q,-L*d,c(a)*q*.85])}this.coat=new Sheet(nu,nv,r,{drag:.038,grav:8.2,bend:.32});
  // curls: root and first direction in head space
  const R=rng(11);this.curls=[];const put=(a,y,l,w,out=1)=>this.curls.push({a,y,l,w,out,ph:R()*2.2-.6,k:R()});
  for(let i=0;i<17;i++)put(Math.PI+(i/16-.5)*2.5,-.052-.018*R()+.012*Math.abs(i/16-.5),.050+.035*R(),.0075+.003*R());   // nape
  for(const sd of[-1,1])for(let i=0;i<6;i++)put(sd*(1.05+.16*i),.030-.011*i-.008*R(),.045+.03*R(),.0062+.003*R());             // temples
  for(let i=0;i<9;i++)put((i/8-.5)*1.9+.08,.070-.012*Math.abs(i/8-.5)*2,.030+.022*R(),.0066+.0026*R(),.75);                      // fringe
  for(let i=0;i<44;i++){let y=.112*(1-R()*1.1);const a=R()*TAU;if(Math.cos(a)>.1)y=Math.max(y,.082+.02*R());put(a,y,.05+.03*R(),.0080+.004*R(),1.3)}this.nHat=17+12+9}
 colliders(j){const C=[];for(const S of['L','R'])C.push({a:j['hip'+S],b:j['knee'+S],r:.120,rb:.085},{a:j['knee'+S],b:j['ank'+S],r:.080,rb:.066});C.push({a:pos(j.pel),b:pos(j.s2),r:.142});return C}
 pose(P,t,dt){if(!this.warm){this.warm=1;for(let k=12;k>0;k--)this.pose(P,t-k/24,1/24)}const j=this.j=solve(P,this.B);j.hd=mm(j.hd,S(1.07));const g=this.g.clear(),C=this.colliders(j);this.P=P;this.t=t;
  for(const S of['L','R']){const sg=S==='L'?1:-1,h=j['hip'+S],k=j['knee'+S],a=j['ank'+S],kp=j['kp'+S],h2=add(h,td(j.pel,[-sg*.012,.045,0]));
   const L=bendLine(h2,k,a,38,.07,0,1.0),bend=1-dot(norm(sub(k,h)),norm(sub(a,k)));
   loft(g,frames(L,norm(cross(kp,sub(k,h)))),20,(i,t,q)=>{const r=curve([[0,.104],[.12,.100],[.35,.082],[.52,.068],[.62,.064],[.8,.060],[.95,.054],[1,.055]],t),kn=Math.exp(-(((t-.52)/.09)**2)),f=Math.sin(q*3+t*20+sg)*.0035+kn*bend*.007*Math.sin(t*140)*Math.max(0,s(q-.2))+(t>.9?.003*Math.sin(t*120+q):0);return[c(q)*(r+f),s(q)*(r+f)*1.05]},
    {mat:2,part:1,cap:true,ext:(i,q)=>.20*Math.max(0,Math.sin(q*.9+i*.5+sg))*(i%6<2?1:.2)+(q===5||q===15?.10:-.05)});
   g.addGeo(SHOE,j['foot'+S],{part:sg>0?4:5})}
  // ---- torso ----
  const sh=this.B.spine*.62,lo=mm(j.pel,T(0,-.115,0)),hi=mm(j.ch,T(0,sh+.035,-.008)),TF=[],N=26;for(let i=0;i<=N;i++)TF.push(between(lo,hi,i/N));
  const tw=[[0,.062,.062],[.07,.138,.114],[.18,.158,.126],[.30,.150,.118],[.42,.146,.112],[.55,.160,.120],[.70,.182,.130],[.80,.190,.126],[.87,.172,.110],[.94,.118,.086],[1,.066,.066]],TW=t=>curve(tw.map(a=>[a[0],[a[1],a[2]]]),t);
  loft(g,TF,40,(i,t,a)=>{const[rx,rz]=TW(t),q=sup(a,.84),f=.003*Math.sin(a*5+t*13);return[q[0]*(rx+f),q[1]*(rz+f)]},{mat:2,part:1,ext:(i,q)=>.30*Math.max(0,Math.sin(q*.95+i*.4))**3-.06});
  const surf=(t,a,o)=>{const x=t*N,i=clamp(Math.floor(x),0,N-1),f=x-i,A=TF[i],B=TF[i+1],p=mix3(A.p,B.p,f),X=mix3(A.x,B.x,f),Y=mix3(A.y,B.y,f),[rx,rz]=TW(t),q=sup(a,.84);return add(p,add(mul(X,q[0]*(rx+o)),mul(Y,q[1]*(rz+o))))};
  // shirt front, waistcoat with its button line
  {const pt=(n,t0,t1,w0,w1,o,mat,part,ext)=>{const s0=g.nv,ts=g.ni;for(let i=0;i<=n;i++){const t=lerp(t0,t1,i/n),w=lerp(w0,w1,i/n);for(let q=0;q<=6;q++)g.vert(surf(t,Math.PI/2+lerp(-w,w,q/6),o),[0,1,0],q*.012,i*.02,mat,part,ext)}g.grid(s0,6,n);g.normals(s0,ts)};
   pt(10,.985,.70,.62,.30,.006,2,6,-.28);pt(10,.74,.30,.34,.42,.008,2,7,-.22);for(let i=0;i<4;i++)sphere(g,surf(.66-i*.085,Math.PI/2,.012),[.0065,.0065,.004],{mat:0,ext:.75,part:30+i,n:5})}
  // ---- tie: knot, blade, swings a touch late ----
  {const up=norm(sub(TF[24].p,TF[20].p)),fr=col(j.ch,2),k0=mad(surf(.968,Math.PI/2,.008),fr,-.016),lag=this.tl?sub(this.tl,k0):[0,0,0];this.tl=mix3(this.tl??k0,k0,.55);const lg=len(lag)>.06?mul(norm(lag),.06):lag,L=[];for(let i=0;i<=10;i++){const u=i/10;L.push(add(surf(lerp(.965,.50,u),Math.PI/2,.020*Math.min(1,u*3.5)-.014*(1-Math.min(1,u*5))+.006*Math.sin(u*3)),mul(lg,u*u)))}
   const s0=g.nv,ts=g.ni,X=col(j.ch,0),W=[.011,.013,.016,.019,.021,.0235,.026,.028,.030,.029,.001];L.forEach((p,i)=>{for(let q=-1;q<=1;q++)g.vert(mad(mad(p,X,q*W[i]),fr,q?0:.007),fr,q*W[i],i*.04,1,8,q<0?.26:-.10)});g.grid(s0,2,10);g.normals(s0,ts);
   const kn=[mad(k0,up,.020),mad(k0,up,.008),mad(k0,up,-.010),mad(k0,up,-.018)].map(p=>mad(p,fr,.004));loft(g,frames(kn,X),12,(i,t,a)=>{const r=[.021,.0205,.0135,.011][i];return[c(a)*r,s(a)*r*.62]},{mat:1,part:9,cap:true,ext:-.05})}
  // ---- shirt collar: two folded points, coat collar and lapels ----
  for(const sd of[-1,1]){const s0=g.nv,ts=g.ni,n=14;for(let i=0;i<=n;i++){const u=i/n,a=lerp(-Math.PI/2,Math.PI/2,u)*1,A=sd>0?a:Math.PI-a,w=lerp(.030,.040,smooth(.6,1,u))*(1),t0=.995,p=surf(t0,A,-.004),b=surf(.93-.045*smooth(.75,1,u),sd>0?A-.16*smooth(.7,1,u):A+.16*smooth(.7,1,u),.013);g.vert(add(p,mul(col(j.nk,1),.020)),[0,1,0],0,u*.2,2,sd>0?10:11,.30);g.vert(b,[0,1,0],w,u*.2,2,sd>0?10:11,.0)}g.grid(s0,1,n,sd<0);g.normals(s0,ts);
   // lapel: outer edge swells to a notch, both edges meet at the button
   {const n=22,s1=g.nv,t1=g.ni;const A=a=>sd>0?Math.PI/2-a:Math.PI/2+a;for(let i=0;i<=n;i++){const u=i/n,t=lerp(.965,.545,u),inn=curve([[0,.98],[.2,.62],[.6,.28],[1,-.05]],u),wd=curve([[0,.10],[.18,.62],[.30,.74],[.335,.50],[.36,.72],[.6,.46],[1,.02]],u,x=>x);for(let q=0;q<=3;q++)g.vert(surf(t,A(inn+wd*q/3),.017+.006*Math.sin(q/3*3.1)),[0,1,0],q*.02,i*.02,2,sd>0?12:13,q===0||q===3?.44:.02)}g.grid(s1,3,n,sd<0);g.normals(s1,t1);
    const E=[],F=[];for(let i=0;i<=n;i++){const u=i/n,t=lerp(.965,.545,u),inn=curve([[0,.98],[.2,.62],[.6,.28],[1,-.05]],u),wd=curve([[0,.10],[.18,.62],[.30,.74],[.335,.50],[.36,.72],[.6,.46],[1,.02]],u,x=>x);E.push(surf(t,A(inn+wd),.021));F.push(surf(t,A(inn),.020))}tube(g,E,u=>.0014+.0014*Math.sin(u*9+sd)**2,4,{mat:0,ext:.82,part:40});tube(g,F,.0013,4,{mat:0,ext:.6,part:41})}}
  for(let i=0;i<2;i++)for(const sd of[-1,1])sphere(g,surf(.53-.10*i,Math.PI/2+sd*(.10+.04*i)+.0,.024),[.0095,.0095,.005],{mat:7,part:34+i,ext:.55,n:6});
  // ---- sleeves, cuffs, hands ----
  for(const S of['L','R']){const sg=S==='L'?1:-1,a=j['sh'+S],b=j['elb'+S],w=j['wri'+S],inn=add(a,td(j.ch,[-sg*.125,.004,0]));
   const L=[inn,mix3(inn,a,.35),mix3(inn,a,.65),mix3(inn,a,.88),...bendLine(a,b,w,32,.055,.0,.93)],n=L.length-1,F=frames(L,norm(cross(sub(b,a),sub(w,b)).map((v,i)=>v+1e-3*(i+1)))),bend=1-dot(norm(sub(b,a)),norm(sub(w,b)));
   loft(g,F,22,(i,t,q)=>{const u=sat((i-4)/(n-4)),r=i<4?[.050,.062,.068,.0695][i]:curve([[0,.070],[.2,.069],[.45,.064],[.55,.062],[.8,.053],[.96,.050],[1,.052]],u),el=Math.exp(-(((u-.52)/.10)**2)),k=r+Math.sin(q*4+u*17+sg)*.003*(.4+u)+el*bend*.007*Math.sin(u*110);return[c(q)*k,s(q)*k]},{mat:2,part:sg>0?14:15,ext:(i,q)=>.36*Math.max(0,Math.sin(q*1.1+i*.45+sg*2))**3-.05+(i>=n-1?.5:0)});
   const d=norm(sub(w,b)),cu=[mad(w,d,-.050),mad(w,d,-.020),mad(w,d,.002),mad(w,d,.004)];loft(g,frames(cu,col(j['hand'+S],0)),20,(i,t,q)=>{const r=[.040,.0415,.0420,.0375][i];return[c(q)*r,s(q)*r]},{mat:1,part:sg>0?16:17,ext:(i,q)=>q%9===4?.3:-.12});
   sphere(g,add(mad(w,d,-.012),mul(col(j['hand'+S],0),(sg>0?1:-1)*.0425)),[.0055,.0055,.0055],{mat:0,ext:.03,part:18,n:5});
   hand(g,j['hand'+S],sg,{grip:P['g'+S],spread:P['s'+S],mat:2,part:sg>0?60:80,r:1.20,black:true})}
  // ---- neck ----
  {const a=tp(j.ch,[0,sh-.01,-.012]),b=tp(j.hd,[0,-.018,-.020]);const G=this.neck??=new Geo();G.clear();loft(G,frames([mix3(a,b,-.1),mix3(a,b,.33),mix3(a,b,.66),b],col(j.ch,0)),16,(i,t,q)=>{const r=lerp(.061,.053,t);return[c(q)*r,s(q)*r]},{mat:3,part:16})}
  // ---- coat tails ----
  {const p=this.coat,PM=j.pel,pins=[];for(let i=0;i<p.nu;i++){const a=lerp(this.a0,this.a1,i/(p.nu-1));pins.push(tp(PM,[s(a)*.151,.175,c(a)*.119]))}if(!p.p)p.reset(pins,k=>{const r=p.rest[k];return tp(PM,[r[0],r[1]+.175,r[2]])});p.step(pins,dt,C,this.wind,t);
   drape(g,p.p,p.nu,p.nv,{mat:2,part:1,seed:4,amp:.022,w:.030,ext:-.04});
   // torn white light along the hem and the two front edges
   const at=(i,k)=>p.p[k*p.nu+i],hem=[],eL=[],eR=[];for(let i=0;i<p.nu;i++)hem.push(at(i,p.nv-1));for(let k=0;k<p.nv;k++){eL.push(at(0,k));eR.push(at(p.nu-1,k))}const sm=A=>{const o=[];for(let i=0;i<=A.length*3;i++)o.push(spline(A,i/(A.length*3)));return o};
   for(const[A,z]of[[hem,0],[eL,1],[eR,2]])tube(g,sm(A),u=>.0008+.0030*Math.max(0,n1(u*(z?7:13)+z*5+2))+.0012,4,{mat:0,ext:.88,part:42+z});
   // a few long folds caught by the light
   for(let q=0;q<7;q++){const i=2+q*3.9,o=[];for(let k=0;k<=12;k++){const v=lerp(.22+.2*((q*7)%5)/5,.97,k/12)*(p.nv-1),a=Math.floor(i),f=i-a,b=Math.min(p.nv-2,Math.floor(v)),e=v-b,P1=mix3(mix3(at(a,b),at(a+1,b),f),mix3(at(a,b+1),at(a+1,b+1),f),e),cen=mix3(at(4,b),at(p.nu-5,b),.5);o.push(mad(P1,norm(sub(P1,cen)),.024))}tube(g,o,u=>.0030*Math.sin(Math.PI*u)**.7*(1+.5*n1(u*9+q)),4,{mat:0,ext:q%2?.75:.5,part:46+q})}}
  {const lp=pos(j.hd),lv=this.lp?sub(lp,this.lp):[0,0,0];this.lp=lp;this.hv=mix3(this.hv??[0,0,0],lv,.4);const l=len(this.hv);if(l>.045)this.hv=mul(this.hv,.045/l)}
  this.C=C;return this}
 hatMatrix(){return mms(this.j.hd,T(0,.070,-.010),RX(rad(7)))}
 cuff(){const j=this.j,w=j.wriR,d=norm(sub(w,j.elbR));return{p:mad(w,d,.004),dir:d}}
 cuffL(){const j=this.j,w=j.wriL,d=norm(sub(w,j.elbL));return{p:mad(w,d,.004),dir:d}}
 draws(o={}){const j=this.j,h=this.hair.clear(),eye=o.eye??[0,1,9],t=this.t,P=this.P,bare=!!(o.noHat||o.hat);const sw=this.wind([0,1.6,0],t);
  this.curls.forEach((q,i)=>{if(i>=this.nHat&&!bare)return;const y=q.y,rr=Math.sqrt(Math.max(.02,1-((y-.034)/.108)**2)),dir=[s(q.a),0,c(q.a)],r0=[dir[0]*.079*rr,y,dir[2]*(dir[2]>0?.082:.098)*rr-.012],o2=q.out,p=[];
   for(let k=0;k<=9;k++){const u=k/9,cu=q.ph+u*(1.5+1.1*q.k),fall=-u*q.l*.95+(i>=this.nHat?.025*Math.sin(u*2.6):0),ou=q.l*o2*(.34*u+.20*Math.sin(cu)*u),sd=q.l*.30*c(cu)*u;const l=[r0[0]+dir[0]*ou+dir[2]*sd,r0[1]+fall+q.l*.12*Math.sin(cu*1.3)*u,r0[2]+dir[2]*ou-dir[0]*sd];let v=add(tp(j.hd,l),mul(sw,.012*u*u));p.push(mad(v,this.hv,-.5*u*u))}
   tube(h,p,u=>q.w*(.75+.5*Math.sin(u*2.6))*Math.max(.06,1-u**2.4),5,{mat:5,part:i,flat:.55,ext:.16})});
  const m=o.m,W=x=>m?mm(m,x):x,b={flash:o.flash??0,tone:o.tone??0,glaze:0},id=this.id*10,sk=(o.skin??this.skin)+(o.tone??0);
  return[{g:this.g,m:m??I(),id:id+1,...b},{g:this.neck,m:m??I(),id:id+2,...b,tone:sk},{g:HEAD,m:W(j.hd),id:id+2,face:(P.face|0)||4,seed:.7,...b,tone:sk},{g:CAP,m:W(j.hd),id:id+3,...b},{g:h,m:m??I(),id:id+3,...b},o.noHat?null:{g:HAT,m:o.hat?o.hat.m:W(this.hatMatrix()),id:id+5,...b}].filter(Boolean)}
}
export const hatGeo=()=>HAT??=bowler();
function shoe(){const g=new Geo(),prof=[[-.058,.026,.026],[-.052,.034,.040],[-.02,.040,.052],[.02,.040,.044],[.08,.044,.032],[.14,.046,.026],[.18,.036,.021],[.206,.018,.013],[.212,.006,.006]];
 loft(g,prof.map(([z,rx,ry])=>({p:[0,-.076+ry*.98,z],x:[1,0,0],y:[0,1,0],z:[0,0,1]})),20,(i,t,a)=>{const[z,rx,ry]=prof[i],y=s(a)*ry;return[c(a)*rx,Math.max(y,-ry*.96)]},{mat:7,part:0,cap:true,ext:.18});
 const so=[];for(let k=0;k<=30;k++){const a=k/30*TAU,z=.076+c(a)*.137;so.push([s(a)*(.044-.010*smooth(.05,-.06,z)),-.074,z])}tube(g,so,.0050,5,{mat:0,ext:.55,part:1});return g}
