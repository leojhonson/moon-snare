// 22 Only the hat. Lands on his coat, slides, chases the bowler, gone.
import {night,M,track,mixPose,gust,cam,K,HP,pin} from './kitC.js';
import {Thief} from '../cast/thief.js';import {Street} from '../set/street.js';import {Fx} from '../engine/fx.js';
const {mms,T,RX,RY,RZ,rad,add,mix3}=M;
const sit={...HP.sit,yaw:-78};
const R=HP.run,R2={...R,aR:R.aL.map((v,i)=>i?v:-.08),tR:R.tL,aL:R.aR.map((v,i)=>i?v:.09),tL:R.tR,hR:[-.20,1.22,.34],eR:[-.5,-.8,-.3],hL:[.28,1.02,-.32],eL:[.6,.2,-1],hipR:[24,-10,0],spine:[10,14,0]};
// slide first, then a scramble, then the sprint
const P=track([
 [-6,{...sit,o:[6.62,.40,.9],hipR:[-52,0,0],hip:[0,.36,0],aL:[.14,.86,.62],aR:[-.13,.70,.76],hL:[.42,.66,-.22],hR:[-.44,.62,-.16],face:7}],
 [0,{o:[7.10,.02,.9],hip:[0,.17,0],hipR:[-46,0,0],aL:[.16,.66,.66],aR:[-.13,.46,.84],kL:[.14,1,.2],hL:[.40,.20,-.40],hR:[-.42,.16,-.36]},'in'],
 [3,{o:[7.42,0,.9],hip:[0,.145,0],hipR:[-38,0,0],aL:[.14,.42,.72],hL:[.36,.06,-.38],hR:[-.38,.06,-.34],face:7},'lin'],
 [16,{o:[8.20,0,.9],hip:[0,.15,0],hipR:[-22,6,0],spine:[12,4,0],neck:[10,34,0],aL:[.16,.085,.56],kL:[.2,1,.4],aR:[-.13,.10,.90],tL:[14,-4],face:9},'out'],
 [20,{o:[8.24,0,.9],hipR:[-14,20,0],spine:[14,26,0],neck:[6,50,0],hL:[.44,.10,-.22],hR:[-.10,.42,.18]},'io'],                     // sees the hat behind him
 [25,{yaw:18,o:[8.36,0,.92],hip:[0,.42,0],hipR:[46,-10,0],spine:[20,0,0],neck:[-30,40,0],aL:[.12,.085,.30],kL:[.2,.3,1],tL:[10,0],aR:[-.14,.12,-.36],kR:[-.2,-.3,1],tR:[-10,50],hL:[.40,.12,.34],hR:[-.30,.30,.30],nL:[0,-1,0],nR:[0,-1,0],gR:.2},'in'],
 [30,{yaw:84,o:[8.98,0,.82],hip:[0,.60,.04],hipR:[58,-12,0],spine:[24,-10,0],neck:[-40,0,0],aL:[.10,.12,-.52],tL:[0,58],kL:[.1,-.2,1],aR:[-.10,.085,.30],kR:[-.2,.2,1],tR:[0,0],hR:[-.16,.26,.66],fR:[0,-.6,.8],nR:[.2,-1,0],gR:.15,hL:[.44,.74,-.30],gL:.3,eR:null??[-.6,.4,-.6],face:5},'out'],   // the lunge for the brim
 [32,{gR:.9,o:[9.16,0,.80]},'lin'],
 [36,{...R,yaw:90,o:[9.70,0,.68],hip:[0,.84,.02],hR:[-.30,1.02,-.24],gR:.9,hipR:[36,8,0]},'io'],
 [70,{...R,yaw:96,hip:[0,.86,.02],hipR:[26,6,0],gR:.9},'io']]);
// running by distance: a foot stays put while it is down, then swings through high
const STEP=.98,runX=f=>K([[36,9.70,'lin'],[42,10.75,'in'],[64,16.4,'lin']],f),stepPose=(p,d)=>{const q={...p},ph=d/STEP;for(const[S,sg,o]of[['L',1,1],['R',-1,0]]){const u=M.fract((ph+o)/2+.02),st=u<.5;let z,y,t;if(st){const v=u*2;z=M.lerp(.46,-.52,v);y=.08+.08*M.smooth(.7,1,v);t=M.lerp(-12,42,M.smooth(.1,1,v))}else{const v=u*2-1;z=M.lerp(-.52,.46,M.ease.io(v));y=.16+.42*Math.sin(Math.PI*Math.min(1,v*.9+.05))**.9*(1-.45*v);t=M.lerp(70,-14,v)}
  q['a'+S]=[sg*.08,y,z];q['t'+S]=[0,t];q['k'+S]=[sg*.08,.3,1]}
 const c=Math.cos(ph*Math.PI);q.hip=[0,.87+.035*Math.cos(ph*Math.PI*2+2.6),.02];q.hipR=[26,-10*c,0];q.spine=[10,16*c,0];q.neck=[-22,-4*c,0];
 q.hL=[.26,1.08+.10*c,-.02+.32*c];q.eL=[.6,-.1,-1];q.hR=[-.28,1.08-.08*c,-.04-.28*c];q.eR=[-.6,-.1,-1];return q};
// the bowler: bounces, then rolls on its brim
const hatPath=f=>{const g=[[-6,[7.7,1.2,.95]],[0,[8.15,.62,.95],'in'],[4,[8.62,.16,.95],'in'],[8,[8.98,.44,.93],'out'],[12,[9.24,.16,.92],'in'],[15,[9.42,.24,.91],'out'],[18,[9.55,.155,.90],'in'],[32,[9.86,.15,.86],'out']];return K(g,f)};
export default{pre:6,setup(){return{t:new Thief({wind:gust([-1,.2,0],.5)}),st:new Street(),fx:new Fx(22)}},
 frame(s,f,on){let p=P(f);if(f>=36){const x=runX(f),w=M.smooth(36,39,f),r=stepPose(p,x-9.70);r.o=[x,0,M.lerp(.68,-.75,M.smooth(36,64,f))];r.yaw=97;p=w<1?mixPose({...p,o:r.o},r,w):r}const g=M.smooth(28,30.5,f);if(f>21&&f<36)p={...p,o:[K([[21,8.24],[25,8.40,'io'],[36,9.70,'lin']],f),0,p.o[2]]};
  if(f>=28&&f<=32){p.wR=add(hatPath(f),[-.14,.14,0]);p.wRw=g}
  s.t.wind=f<16?gust([-2.6,.9,.2],.7):f<23?gust([-.4,.2,.1],.4):gust([-M.lerp(6.5,3.6,M.smooth(33,40,f)),-M.lerp(1.4,.1,M.smooth(33,42,f)),.1],.25);s.t.pose(p,f/24,1/24);if(!on)return{};
  const h=hatPath(f),roll=mms(T(h),RY(rad(12)),RZ(-.34*(f+6)*(f<18?1:.6)-.4),RX(rad(90)-M.lerp(.7,.16,M.smooth(0,18,f))));
  let hat=roll;if(f>=31){const H=s.t.j.handR,held=mms(H,T(0,-.03,.10),RX(rad(80)),T(0,0,.115));hat=held}
  const x=M.pos(s.t.j.pel)[0];
  const e=K([[0,[7.75,.30,3.15]],[16,[8.62,.27,3.0],'out'],[28,[8.95,.28,3.05],'io'],[40,[9.30,.34,3.25],'io'],[62,[9.45,.40,3.3],'out']],f),a=K([[0,[7.25,.66,.5]],[16,[8.42,.56,.7],'out'],[24,[8.72,.68,.7],'io'],[28,[8.95,.58,.7],'io'],[38,[10.0,.98,.1],'io'],[48,[11.5,1.20,-.8],'io'],[62,[13.7,1.35,-2.2],'io']],f),c=cam(e,a,K([[0,28],[62,30]],f),K([[0,-4],[16,-1],[30,2],[62,-2]],f));
  s.fx.clear();if(f>=1){for(let k=0;k<3;k++)s.fx.skid([x-.25+.0*k,.02,.85+.12*k],[-1,0,0],f-1-k*3,{L:.7,life:18,grit:22,seed:k+1});s.fx.splash([7.35,.05,1.0],[-.4,1,.5],f-1,{n:46,speed:2.8,spread:.8,size:.85,life:15,grav:8})}
  for(const[k,q]of[[4,8.62],[12,9.24]])s.fx.splash([q,.03,.95],[.4,1,.2],f-k,{n:14,speed:1.6,spread:.8,size:.5,life:9,grav:8,seed:k});
  for(const[k,q,z]of[[36,9.9,.6],[41,10.9,.45],[45,11.9,.2],[49,12.8,0],[53,13.8,-.2]])s.fx.splash([q,.03,z],[-.6,1,.1],f-k,{n:16,speed:2,spread:.7,size:.7,life:9,grav:8,seed:k});
  return{list:[...night(s.st.draws({nearLamp:false,doorLight:false},{eye:c.eye,t:f/24})),...s.t.draws({eye:c.eye,hat:{m:hat},skin:-.06}),...s.fx.draws({eye:c.eye})],cam:c,light:{dir:[-.2,.6,.9],at:[9.4,1,.4],size:9,rim:[-.75,.5,-.3],rimK:2.3,k:1.3}}}};
