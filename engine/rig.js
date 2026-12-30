// Poses are written the way an animator thinks: where the feet, hands and hips are, and which way they point.
// The solver works out knees and elbows. Actor space: +Z is where the actor faces, +X is the actor's left, Y is up.
import {add,sub,mul,mad,dot,cross,norm,len,mix3,lerp,mm,mms,T,RX,RY,RZ,YXZ,tp,td,basis,aim,pos,col,inv,ease,rad,clamp,I} from './math.js';
export const BODY={dancer:{h:1.72,thigh:.435,shin:.415,ankle:.075,hipW:.082,upper:.265,fore:.245,shW:.150,spine:.43,neck:.080,head:.098},
 thief:{h:1.83,thigh:.455,shin:.435,ankle:.08,hipW:.09,upper:.295,fore:.27,shW:.2,spine:.47,neck:.095,head:.103}};
export const REST={o:[0,0,0],yaw:0,flip:[0,0],hip:[0,.93,0],hipR:[0,0,0],spine:[0,0,0],neck:[0,0,0],look:null,lookW:0,
 hL:[.26,.86,.1],hR:[-.26,.86,.1],eL:[.35,-.2,-1],eR:[-.35,-.2,-1],fL:null,fR:null,nL:null,nR:null,gL:.35,gR:.35,sL:.1,sR:.1,
 aL:[.11,.075,0],aR:[-.11,.075,0],tL:[8,0],tR:[-8,0],kL:[.12,0,1],kR:[-.12,0,1],
 wL:null,wR:null,wLw:0,wRw:0,sw:[-.1,-.45,.9],swW:0,two:0,scale:1,face:0};
const D2=['flip','hipR','spine','neck','tL','tR'];
// keys: [[frame,{channels},ease],...]  Missing channels carry over from the key before. An ease belongs to the move INTO its key.
export function track(keys,base={}){let cur={...REST,...base};const K=keys.map(([f,p,e])=>{cur={...cur,...p};return{f,p:cur,e:e??'io'}});
 return f=>{if(f<=K[0].f)return{...K[0].p};for(let i=1;i<K.length;i++)if(f<K[i].f){const a=K[i-1],b=K[i],t=ease[b.e]((f-a.f)/(b.f-a.f)),o={};for(const k in b.p)o[k]=blend(a.p[k],b.p[k],t);return o}return{...K.at(-1).p}}}
export function blend(a,b,t){if(a===b)return b;if(typeof a==='number'&&typeof b==='number')return lerp(a,b,t);if(Array.isArray(a)&&Array.isArray(b))return a.map((v,i)=>lerp(v,b[i],t));return t<.5?a:b}
export function mixPose(a,b,t){const o={};for(const k in {...a,...b})o[k]=blend(a[k]??REST[k],b[k]??REST[k],t);return o}
export function ik(a,t,l1,l2,pole){let d=sub(t,a),L=len(d);const mx=(l1+l2)*.9985,mn=Math.abs(l1-l2)+.03;if(L>mx){d=mul(d,mx/L);L=mx}if(L<mn){d=mul(norm(L<1e-6?[0,-1,0]:d),mn);L=mn}const u=norm(d);let p=sub(pole,mul(u,dot(pole,u)));if(len(p)<1e-4)p=cross(u,[1,0,0]);p=norm(p);const c=(l1*l1+L*L-l2*l2)/(2*l1*L),x=l1*c,y=l1*Math.sqrt(Math.max(0,1-c*c));return{mid:add(a,add(mul(u,x),mul(p,y))),end:add(a,d),pole:p}}
export function solve(P,B){
 const s=P.scale??1,q=mms(T(P.o),RY(rad(P.yaw)),S1(s)),piv=[0,.95,0];
 const A=mms(q,T(piv),RX(rad(P.flip[0])),RZ(rad(P.flip[1])),T(mul(piv,-1)));             // actor -> world
 const R=a=>YXZ(rad(a[0]),rad(a[1]),rad(a[2]));
 const pel=mms(T(P.hip),R(P.hipR)),k=P.spine.map(v=>v/3);
 const s1=mms(pel,T(0,.07,0),R(k)),s2=mms(s1,T(0,B.spine*.36,0),R(k)),ch=mms(s2,T(0,B.spine*.36,.0),R(k));   // chest origin about the lower ribs
 const sh=B.spine*.62,nk0=[0,sh+.035,-.012];
 let nk=mms(ch,T(nk0),R(P.neck.map(v=>v*.4)));
 let hd=mms(nk,T(0,B.neck,.012),R(P.neck.map(v=>v*.6)),T(0,B.head*.62,.012));
 if(P.look&&P.lookW>0){const e=pos(hd),t=tp(inv(A),P.look),d=limit(norm(sub(t,e)),col(nk,2),1.25),up=mix3(td(nk,[0,1,0]),[0,1,0],.35),F=aim(d,up,e);const w=P.lookW,z=norm(mix3(col(hd,2),col(F,2),w)),y=mix3(col(hd,1),col(F,1),w);hd=aim(z,y,e)}
 const j={A,B,P,pel,s1,s2,ch,nk,hd,scale:s};
 for(const[S,sg]of[['L',1],['R',-1]]){
  // legs
  const hipJ=tp(pel,[sg*B.hipW,-.02,0]);let an=P['a'+S];const kp=P['k'+S],L=ik(hipJ,an,B.thigh,B.shin,kp);
  const [ty,tpz]=P['t'+S],foot=mms(T(L.end),RY(rad(ty)),RX(rad(tpz)));
  j['hip'+S]=hipJ;j['knee'+S]=L.mid;j['ank'+S]=L.end;j['foot'+S]=foot;j['kp'+S]=L.pole;
  // arms
  let shJ=tp(ch,[sg*B.shW,sh-.045,-.005]);let t=P['h'+S];const w=P['w'+S],ww=P['w'+S+'w'];if(w&&ww>0)t=mix3(t,tp(inv(A),w),ww);
  const to=sub(t,shJ);shJ=add(shJ,mul(norm(to),.028));j['tgt'+S]=t;j['sh'+S]=shJ}
 const arm=(S,t)=>{const sg=S==='L'?1:-1,a=ik(j['sh'+S],t,B.upper,B.fore,P['e'+S]);j['elb'+S]=a.mid;j['wri'+S]=a.end;return norm(sub(a.end,a.mid))};
 // right hand first: it owns the sword
 {let d=arm('R',j.tgtR);if(P.swW>.5&&P.sw){const b=norm(P.sw);let z=sub(d,mul(b,dot(d,b)));if(len(z)<.05)z=cross(b,[0,1,0]);z=norm(z);j.handR=basis(b,cross(z,b),z,j.wriR)}else j.handR=handFrame(d,P.fR,P.nR,j.wriR,-1);}
 const GR=[0,-.024,.078];
 {const H=j.handR,b=col(H,0),z=col(H,2),g=tp(H,GR);j.sword=mm(A,basis(cross(z,b),z,b,g))}
 if(P.two>.02){const H=j.handR,b=col(H,0),g=tp(H,GR),gl=mad(g,b,-.115);let t=j.tgtL,dd=arm('L',mix3(t,mad(gl,col(H,2),-.07),P.two));let z=sub(dd,mul(b,dot(dd,b)));z=norm(len(z)<.05?col(H,2):z);const hx=mul(b,-1),h=basis(hx,cross(z,hx),z);const w=sub(gl,td(h,GR));const d2=arm('L',mix3(t,w,P.two));j.handL=P.two>.5?basis(hx,cross(z,hx),z,j.wriL):handFrame(d2,P.fL,P.nL,j.wriL,1)}
 else{const d=arm('L',j.tgtL);j.handL=handFrame(d,P.fL,P.nL,j.wriL,1)}
 // everything to world space
 for(const k of['pel','s1','s2','ch','nk','hd','footL','footR','handL','handR'])j[k]=mm(A,j[k]);
 for(const k of['hipL','hipR','kneeL','kneeR','ankL','ankR','shL','shR','elbL','elbR','wriL','wriR'])j[k]=tp(A,j[k]);
 for(const k of['kpL','kpR'])j[k]=norm(td(A,j[k]));
 return j}
// a neck only turns so far: keep a direction within m radians of straight ahead
function limit(d,z,m){const c=dot(d,z);if(c>=Math.cos(m))return d;let q=sub(d,mul(z,c));q=len(q)<1e-3?cross(z,[0,1,0]):q;return add(mul(z,Math.cos(m)),mul(norm(q),Math.sin(m)))}
function S1(s){return[s,0,0,0,0,s,0,0,0,0,s,0,0,0,0,1]}
// hand frame: Z along the fingers, palm faces -Y, thumb on +X for the right hand and -X for the left
function handFrame(d,f,n,p,sg){const z=norm(f??d);let y=n?mul(n,-1):[sg*.75,.55,0];y=sub(y,mul(z,dot(y,z)));if(len(y)<.05)y=cross(z,[1,0,0]);y=norm(y);return basis(cross(y,z),y,z,p)}
// centre line through three joints with the middle one rounded off
export function bendLine(a,b,c,n,r=.055,t0=0,t1=1){const l1=len(sub(b,a)),l2=len(sub(c,b)),L=l1+l2,P=[];r=Math.min(r,l1*.45,l2*.45);const A=mad(b,norm(sub(a,b)),r),C=mad(b,norm(sub(c,b)),r);for(let i=0;i<=n;i++){const s=lerp(t0,t1,i/n)*L;if(s<l1-r)P.push(mix3(a,b,s/l1));else if(s>l1+r)P.push(mix3(b,c,(s-l1)/l2));else{const t=(s-l1+r)/(2*r);P.push(mix3(mix3(A,b,t),mix3(b,C,t),t))}}return P}
// ring frame between two matrices, for torsos
export function between(A,B,t,h=.18){const a=pos(A),b=pos(B),ya=col(A,1),yb=col(B,1),L=len(sub(b,a)),m0=mul(norm(ya),L),m1=mul(norm(yb),L),t2=t*t,t3=t2*t,p=add(add(mul(a,2*t3-3*t2+1),mul(m0,t3-2*t2+t)),add(mul(b,-2*t3+3*t2),mul(m1,t3-t2)));const x=norm(mix3(col(A,0),col(B,0),t)),z0=mix3(col(A,2),col(B,2),t),y=norm(cross(z0,x));return{p,x,y:norm(cross(x,y)),z:y}}
