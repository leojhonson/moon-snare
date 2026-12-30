// 21 Through the front door. Outside: he sails out backwards, the bowler gets there first.
import {night,M,track,gust,cam,K,HP} from './kitC.js';
import {Thief} from '../cast/thief.js';import {Street} from '../set/street.js';import {Fx} from '../engine/fx.js';
const {mms,T,RX,RY,RZ,rad,add}=M;
// the whole body is tipped back with flip, so the limbs can still be posed as if he stood up; hip yaw rolls his chest toward us
const b0={...HP.stand,yaw:-90,hip:[0,.95,0],face:7,gL:.1,gR:.15,sL:.45,sR:.45};
const P=track([
 [-6,{...b0,o:[3.05,.36,.35],flip:[-46,0],hipR:[0,20,0],spine:[18,8,0],neck:[10,34,0],aL:[.12,.36,.50],aR:[-.14,.22,.42],kL:[.1,.4,1],kR:[-.1,.4,1],tL:[8,20],tR:[-8,30],hL:[.46,1.26,.46],hR:[-.44,1.40,.46],eL:[.7,-.7,0],eR:[-.7,-.7,0]}],
 [0,{o:[3.72,.50,.35],flip:[-54,0],hipR:[0,26,0]},'lin'],
 [8,{o:[4.72,.66,.4],flip:[-68,0],hipR:[0,36,0],spine:[6,10,0],neck:[2,40,0],aL:[.13,.42,.46],aR:[-.16,.20,.30]},'lin'],
 [16,{o:[5.62,.64,.45],flip:[-84,-4],hipR:[-4,44,0],spine:[-20,10,0],neck:[-16,44,0],aL:[.15,.34,.26],aR:[-.18,.16,-.02],tL:[8,44],tR:[-8,50],hL:[.58,1.10,.28],hR:[-.52,1.66,.16],gL:.05,gR:.08},'lin'],
 [24,{o:[6.42,.44,.5],flip:[-80,-2],hipR:[0,30,0],spine:[2,8,0],neck:[12,42,0],aL:[.14,.40,.44],aR:[-.16,.26,.34],hL:[.56,1.02,-.10],hR:[-.52,1.10,-.22],nL:[0,-.3,-1],nR:[0,-.3,-1]},'lin'],
 [33,{o:[7.20,.02,.5],flip:[-66,0],hipR:[0,12,0],spine:[14,0,0],neck:[16,36,0],aL:[.14,.48,.56],aR:[-.15,.34,.60],hL:[.48,.78,-.30],hR:[-.48,.80,-.30],face:7},'lin']]);
export default{pre:6,setup(){return{t:new Thief({wind:gust([-4,.3,0],.7)}),st:new Street(),fx:new Fx(21)}},
 frame(s,f,on){s.t.wind=gust([-3.0,.5+.9*Math.sin(f*.55),-.6+.7*Math.sin(f*.4+1)],.9);s.t.pose(P(f),f/24,1/24);if(!on)return{};
const hd=M.pos(s.t.j.hd),u=f/31,hat=mms(T(add(hd,[M.lerp(.30,.62,u),M.lerp(.02,.32,M.sat(u*1.6))-.42*u*u,.10])),RY(.5),RZ(-.5-f*.10),RX(.30+f*.025));
  const x=M.pos(s.t.j.pel)[0],e=K([[0,[4.78,.80,2.75]],[31,[6.05,.66,2.62],'lin']],f),a=K([[0,[4.45,1.46,0]],[10,[5.30,1.34,0]],[18,[6.05,1.22,0]],[31,[7.55,.84,0],'io']],f),c=cam(e,a,24,0);
  const cu=s.t.cuff().p;s.fx.clear();
  // last ink unravelling from the sleeve
  if(f<22){const k=1-M.smooth(8,22,f);for(let i=0;i<4;i++){const L=[];for(let q=0;q<=12;q++){const v=q/12;L.push(add(cu,[-(.2+1.7*k+.25*i)*v,.12*Math.sin(v*6+i*1.7-f*.5)*v+.10*i*v,.10*Math.sin(v*5+i)*v]))}s.fx.stroke(L,w=>(.016-.003*i)*Math.min(1,.3+w*3)*(1-w*.8),.35+.85*k)}}
  s.fx.splash(add(cu,[-.1,0,0]),[-1,.3,.1],f,{n:36,speed:2.4,spread:.7,size:.8,life:26,grav:3});
  s.fx.speed([x-.2,1.5,-.4],[2.2,.9,.5],[1,0,0],f,{n:14,L:1.0,w:.005,v:-1.0*-1});
  return{list:[...night(s.st.draws({doorLight:false},{eye:c.eye,t:f/24})),...s.t.draws({eye:c.eye,hat:{m:hat},skin:-.06}),...s.fx.draws({eye:c.eye})],cam:c,light:{dir:[.15,.62,.9],at:[5.4,1,.4],size:9,rim:[-.75,.5,-.3],rimK:2.4,k:1.35}}}};
