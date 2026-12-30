// 23 The cost of the leap. She listens, the glaze starts back over her hand, and she runs out of time.
import {M,track,gust,cam,K,DP,pin,two} from './kitC.js';
import {Dancer} from '../cast/dancer.js';import {Gallery} from '../set/gallery.js';import {Fx} from '../engine/fx.js';
const {add}=M;
const kn={...DP.stand,o:[2.10,0,.25],yaw:62,hip:[0,.47,-.02],hipR:[12,-8,0],spine:[10,-4,0],neck:[-6,16,0],aL:[.13,.075,.30],kL:[.18,.3,1],tL:[8,0],aR:[-.13,.14,-.46],kR:[-.12,-.6,1],tR:[-6,62],hL:[.24,.10,.34],fL:[.4,-.35,1],nL:[0,-1,0],gL:.06,sL:.5,hR:[-.40,.60,-.12],sw:[-.55,-.36,-.62],eR:[-.8,.3,-.6],look:[7,1.0,.5],lookW:.8,face:0};
const P=track([
 [-4,kn],[10,{...kn,hip:[0,.475,-.02],spine:[8,-4,0]},'io'],
 [15,{hL:[-.02,.86,.42],fL:[.0,.97,.2],nL:[-.35,.1,-1],eL:[.7,-.9,.1],gL:.16,sL:.5,look:[2.48,.98,.80],spine:[14,0,0],face:8},'io'],      // the hand comes up, she looks at it
 [23,{hL:[-.03,.89,.42],gL:.04,spine:[13,0,0]},'io'],
 [26,{look:[-1.5,.8,1.2],lookW:.55,neck:[4,-24,0],face:0,gL:.5},'in'],                                                       // snaps to the empty base
 [31,{yaw:-66,o:[2.02,0,.22],hip:[0,.62,.06],hipR:[34,-10,0],spine:[14,-8,0],neck:[-26,0,0],look:[-2.5,.95,-1.0],lookW:.5,aL:[.12,.075,.22],kL:[.15,.2,1],aR:[-.14,.13,-.40],tR:[-6,48],kR:[-.12,0,1],hL:[.34,.72,-.24],fL:null,nL:null,gL:.6,hR:[-.42,.86,-.30],sw:[-.4,-.1,-.9]},'io'],
 [34,{o:[1.70,0,.14],yaw:-76,hip:[0,.78,.16],hipR:[34,8,0],aL:[.10,.13,-.38],tL:[0,58],aR:[-.09,.34,.44],tR:[0,-6],kR:[-.1,.5,1]},'lin'],
 [40,{...DP.run,yaw:-78,o:[.92,.26,.02],look:[-3,1.55,.35],lookW:.8,aL:[.08,.30,-.56],tL:[0,68],aR:[-.08,.26,.56],tR:[0,-14],kR:[-.1,.6,1],hL:[.28,1.14,.32],gL:.5,hR:[-.40,1.06,-.40],sw:[-.38,-.02,-.93],hipR:[24,12,0],spine:[8,-14,0],neck:[-22,0,0],kL:[.1,0,1]},'lin'],
 [44,{o:[.34,.02,-.10],yaw:-76,hip:[0,.74,.02],aR:[-.09,.075,.18],tR:[0,0],aL:[.10,.40,-.34],tL:[0,60],hipR:[22,0,0]},'in'],
 [50,{o:[-.52,.24,-.32],yaw:-68,hip:[0,.86,.02],aL:[.08,.28,.56],tL:[0,-14],kL:[.1,.6,1],aR:[-.10,.30,-.56],tR:[0,68],hL:[.30,1.02,-.32],hipR:[24,-12,0],spine:[8,14,0]},'out'],
 [54,{o:[-1.04,0,-.48],yaw:-62,hip:[0,.70,.0],aL:[.11,.075,.24],tL:[4,0],aR:[-.12,.18,-.34],tR:[-4,52]},'in'],
 [57,{o:[-1.16,0,-.52],hip:[0,.55,-.02],hipR:[36,0,0],spine:[16,0,0],neck:[-30,0,0],aL:[.12,.075,.20],aR:[-.13,.075,-.10],tR:[-8,10],hL:[.36,.70,-.36],hR:[-.44,.80,-.36],eL:[.5,.4,-1]},'out'],
 [62,{hip:[0,.52,-.03]},'io']]);
export default{pre:4,setup(){return{d:new Dancer({wind:gust([.2,0,0],.3)}),set:new Gallery(),fx:new Fx(23)}},
 frame(s,f,on){const hold=f<24;const g=hold?two(f):f;let p=P(g);if(f>31)p={...p,o:[K([[31,2.02],[44,.34,'lin'],[54,-1.02,'lin'],[57,-1.16,'out']],f),K([[34,0],[39,.25,'out'],[44,.02,'in'],[49,.23,'out'],[54,0,'in']],f),p.o[2]]};
  if(f<=26)p=pin(p,{L:[2.10+.13*Math.cos(1.08)+.30*Math.sin(1.08),.075,.25-.13*Math.sin(1.08)+.30*Math.cos(1.08)]});
  s.d.wind=f<24?gust([-1.6,-.5,-.7],.15):f<40?gust([7.5,-1.2,-1.6],.12):gust([4.4,-.4,-.4],.25);
  if(!hold||f%2===0)s.d.pose(p,g/24,f===24?1/24:hold?2/24:1/24);if(!on)return{};
  const e=K([[0,[2.62,.46,2.95]],[23,[2.46,.52,2.45],'io'],[32,[2.15,.60,3.0],'io'],[58,[.20,.66,3.1],'io']],f),a=K([[0,[1.55,.92,-.6]],[23,[1.66,.92,-.4],'io'],[32,[1.30,1.04,-.5],'io'],[44,[.10,1.10,-.7],'io'],[58,[-1.30,.98,-.9],'out']],f),c=cam(e,a,30,K([[0,-3],[24,-1],[40,3],[58,1]],f));
  s.fx.clear();
  // the glaze bites: hard little glints hop over the raised hand while it stiffens
  if(f>=13&&f<27){const h=M.tp(s.d.j.handL,[0,-.08,.03]);for(let q=0;q<4;q++){const b=f-13-q*3;if(b>=0&&b<4)s.fx.burst(add(h,[.09*(M.h1(q*3.1)-.5),.17*(M.h1(q*5.7)-.35),.05]),b,{r:.10,n:8,life:4,seed:q+1})}}
  if(f>=34)s.fx.skid([1.62,.02,.20],[1,0,0],f-34,{L:.4,grit:10});if(f>=44)s.fx.skid([.24,.02,-.05],[1,0,0],f-44,{L:.4,grit:10,seed:2});if(f>=54)s.fx.skid([-1.2,.02,-.5],[-1,0,0],f-54,{L:.3,grit:8,seed:3});
  return{list:[...s.set.draws({door:1},{eye:c.eye,t:f/24}),...s.d.draws({eye:c.eye,glaze:K([[12,.10],[24,.185],[58,.20]],f)}),...s.fx.draws({eye:c.eye})],cam:c,light:{dir:[.75,.5,.55],at:[M.pos(s.d.j.pel)[0],1,0],size:6,rim:[.8,.4,-.6],rimK:1.1,k:1},moon:1}}};
