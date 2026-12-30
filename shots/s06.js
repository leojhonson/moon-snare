// 06 Over his left shoulder. He hears her land. The head goes first, then the wrist, then the dragon.
import * as M from '../engine/math.js';import {cam,keys} from './kit.js';import {H,P,track,step,gust} from './kitA.js';
import {Thief} from '../cast/thief.js';import {Dragon} from '../cast/dragon.js';import {Gallery} from '../set/gallery.js';import {Fx} from '../engine/fx.js';
const N=[-.6,1.75,-6],W=[-5,1.30,1.2];
const body=track([[0,{...H.stand,o:[.43,0,-1.30],yaw:200,look:N,lookW:1,face:4,wR:[-.02,1.42,-1.72],wRw:1,gR:.3,hL:[.30,.88,.05],eR:[-.8,-.5,0]}],[3,{face:6}],[5,{look:[-.3,1.8,-6],face:6,spine:[2,-3,0]}],[9,{look:W,yaw:206,spine:[2,10,0]},'snap'],[12,{yaw:212}],[19,{yaw:258,spine:[4,0,0],hipR:[2,6,0],wR:[-.03,1.375,-1.42],gR:.55,neck:[4,0,0]},'out'],[26,{yaw:262,wR:[-.035,1.38,-1.42]}],[36,{yaw:268,spine:[8,14,0],hipR:[6,12,0],wR:[-.18,1.42,-1.38],gR:1,face:5},'in']]);
export default{pre:4,setup(){return{t:new Thief({wind:gust([.9,.2,0],.35)}),d:new Dragon({seed:3}),g:new Gallery(),fx:new Fx(6)}},
 frame(s,f,v){step(s.t,body,f,f<5?2:1);const t=f/24,cu=s.t.cuff().p,q=M.ease.io(M.sat((f-8)/11)),r=M.ease.in(M.sat((f-27)/9)),w=(k,a=.02)=>a*M.n1(t*2.2+k*3);
 // before the turn the head hangs by the moon looking right at it; then it swings round to the west
 const h=M.mix3([-.42,1.78,-1.92],[-.42,1.765,-1.82],q),hh=M.add(h,[-.16*r+w(1),w(2),w(3)]);
 // profile to profile: it starts facing the moon (right) and whips round through the lens to face west
 const th=M.lerp(-.25,2.80,q),dir=M.norm([Math.cos(th),M.lerp(.10,-.20,q),Math.sin(th)]),X=(a,b)=>M.mix3(a,b,q);
 const path=[cu,[cu[0]-.18,cu[1]-.06,cu[2]-.02],[-.46+w(4),1.31,-1.60],[-.72+w(5),1.37+w(6),-1.74],X([-.84,1.52+w(7),-1.90],[-.72,1.50+w(7),-1.90]),X([-.86,1.68+w(8),-2.02],[-.40,1.50+w(8),-2.06]),X([-.76,1.80+w(9),-2.06],[-.12,1.55+w(9),-2.12]),X(M.add(hh,[-.34,-.03,-.02]),[.02,1.68,-2.06]),M.mad(hh,dir,-.20),hh];
 s.d.pose({path,head:{p:hh,dir,up:[.1*q,1,.1],scale:.68},jaw:keys([[0,.1],[12,.15],[20,.62,'back'],[27,.5],[36,.95]],f),thick:.40,mane:.70,wild:1+.8*r},t,1/24);if(!v)return{};
 const a=keys([[0,0],[36,1]],f),eye=[.60-.34*a,1.47-.03*a,.20-.03*a],at=[.13-.02*a,1.74,-1.35],c=cam(eye,at,45-1*a);
 const fx=s.fx.clear();if(f>=30)fx.speed([-.4,1.5,-1.7],[1.2,.4,.4],[-1,.05,0],f,{n:22,L:.7,w:.005,seed:2});
 return{cam:c,light:{dir:[-.9,.55,.45],at:[.2,1.5,-1.4],size:3,rim:[-.5,.75,-.55],rimK:1.4,k:1.1},reflect:false,lineW:2.1,
  list:[...s.g.draws({paintShift:[-1.72,.16,-3.8],wallOff:true,smallOff:true,tableOff:true,windowOff:true,doorOff:true,floorOff:true,street:false},{eye,t}),...s.d.draws({eye}),...s.t.draws({eye}),...[].concat(fx.draws({eye}))]}}};
