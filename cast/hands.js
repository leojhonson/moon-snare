// A hand from bones up: a palm slab, four fingers and a thumb, each finger curling at three joints.
import {loft,tube,frames,sphere} from '../engine/geo.js';
import {tp,add,mad,mul,lerp,norm,sub,mm,mms,T,RX,RY,RZ,pos,col,curve,clamp} from '../engine/math.js';
const c=Math.cos,s=Math.sin;
// sg +1 left, -1 right. Local frame: Z along the fingers, palm faces -Y, thumb on the -X side for the left, +X for the right
export function hand(g,M,sg,o={}){const {grip=.3,spread=.1,mat=3,part=60,r=1,black=false}=o,th=-sg,N=[];
 const F=[0,.25,.55,.85,1].map(t=>({p:tp(M,[th*.004*t,.002,.002+t*.082*r]),x:col(M,0),y:col(M,1),z:col(M,2)})).map(f=>({p:f.p,x:norm(f.x),y:norm(f.y),z:norm(f.z)}));
 const pr=[[.0265,.0205],[.031,.0195],[.0385,.017],[.0405,.0145],[.036,.0115]];loft(g,F,18,(i,t,a)=>[Math.sign(c(a))*Math.abs(c(a))**.8*pr[i][0]*r,Math.sign(s(a))*Math.abs(s(a))**.85*pr[i][1]*r],{mat,part,cap:true});
 const G=Array.isArray(grip)?grip:[grip,grip,grip,grip,grip];
 const fin=[[.029,.034,.026,.022,.0102],[.0095,.038,.029,.023,.0106],[-.0105,.035,.027,.022,.0100],[-.029,.028,.021,.019,.0090]];
 fin.forEach(([x,a,b,d,w],i)=>{const q=G[i],sp=spread*[.55,.12,-.28,-.72][i]*th;let m=mms(M,T(th*x*r,.003,.080*r-Math.abs(x)*.10),RY(sp),RX(.10+q*1.45));const L=[[0,0,-.012],[0,0,0]].map(p=>tp(m,p));const seg=(l,an)=>{m=mms(m,T(0,0,l*r),RX(an));L.push(pos(m))};seg(a*.55,0);seg(a*.45,.08+q*1.62);seg(b*.5,0);seg(b*.5,.05+q*1.1);seg(d*.55,0);seg(d*.45,0);
  const P=smoothLine(L);tube(g,P,u=>w*r*curve([[0,.70],[.10,.88],[.22,1],[.7,.90],[.92,.76],[.985,.45],[1,.12]],u),9,{mat,part:black?part:part+1+i,side:col(M,0),cap:true})});
 {const q=G[4]??G[0];let m=mms(M,T(th*.022*r,-.004,.018*r),RY(th*(.95-q*.55)),RX(.25+q*.75),RZ(0));const L=[tp(m,[0,0,-.012]),pos(m)];const seg=(l,ax,ay)=>{m=mms(m,T(0,0,l*r),RY(-th*ay),RX(ax));L.push(pos(m))};seg(.022,0,.05);seg(.022,.15+q*.30,.22+q*.35);seg(.017,0,0);seg(.017,.1+q*.4,.10+q*.45);seg(.014,0,0);seg(.013,0,0);
  tube(g,smoothLine(L),u=>r*curve([[0,.0150],[.3,.0130],[.6,.0106],[.9,.0088],[.985,.005],[1,.0015]],u),9,{mat,part:part+6,side:col(M,1),cap:true})}
}
export const finger=null;
function smoothLine(L){const o=[];const n=L.length;for(let i=0;i<n-1;i++){const a=L[Math.max(0,i-1)],b=L[i],d=L[i+1],e=L[Math.min(n-1,i+2)];for(let k=0;k<3;k++){const t=k/3;o.push([0,1,2].map(j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t)))}}o.push(L[n-1]);return o}
