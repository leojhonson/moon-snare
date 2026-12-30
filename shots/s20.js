// 20 The return kick. The thief supplies the speed, her heel supplies the rest.
import {M,track,gust,cam,K,DP,HP} from './kitC.js';
import {Dancer} from '../cast/dancer.js';import {Thief} from '../cast/thief.js';import {Dragon} from '../cast/dragon.js';import {Gallery} from '../set/gallery.js';import {Fx} from '../engine/fx.js';
const {add,mms,T,RX,RY,RZ,rad}=M,HIT=[2.06,1.31,.2];
const k=DP.kick;
const D=track([
 [-6,{...k,yaw:90,o:[-.60,.34,.2],hip:[0,.94,0],hipR:[8,-34,-6],spine:[10,22,0],neck:[-14,10,0],aL:[.18,.74,.16],kL:[.5,.8,.7],tL:[0,20],aR:[-.10,.52,-.34],kR:[-.2,0,1],hL:[.44,1.24,.24],gL:.2,sL:.3,hR:[-.46,1.10,-.42],sw:[-.3,-.02,-.95],look:[2.4,1.45,.2],lookW:.8}],
 [0,{o:[-.02,.36,.2]},'lin'],
 [6,{o:[.56,.36,.2],hip:[0,.98,-.02],hipR:[2,-56,-4],spine:[6,34,0],aL:[.20,1.02,.10],kL:[.5,1,.55],tL:[-10,-30],aR:[-.12,.66,-.14],kR:[-.5,-.1,1]},'lin'],     // knee chambered to the chest
 [8,{o:[.72,.35,.2],aL:[.18,1.04,.06],hipR:[4,-60,-4]},'out'],
 [12,{o:[1.02,.30,.2],hip:[0,.95,.10],hipR:[-52,-58,0],spine:[4,26,0],neck:[8,14,0],look:[2.3,1.85,1.0],aL:[.0,1.03,1.05],kL:[.4,.9,.2],tL:[-20,-80],aR:[-.10,.62,.10],kR:[-.5,.2,1],tR:[-30,64],hL:[.40,1.30,.56],gL:.15,sL:.4,hR:[-.42,1.10,-.62],sw:[-.2,-.10,-.97]},'in'],
 [15,{o:[1.035,.30,.2]},'lin'],
 [20,{look:[2.4,1.45,.2],o:[1.20,.22,.2],hipR:[-6,-46,0],spine:[6,24,0],aL:[.14,.82,.34],kL:[.4,.9,.6],tL:[0,10],aR:[-.12,.42,-.18],hL:[.44,1.24,.18],hR:[-.44,1.06,-.36],sw:[-.25,-.12,-.95]},'io'],
 [27,{o:[1.30,.02,.2],hip:[0,.72,0],hipR:[14,-24,0],spine:[12,12,0],aL:[.14,.10,.30],kL:[.3,.2,1],tL:[10,0],aR:[-.14,.10,-.28],kR:[-.4,0,1],tR:[-20,20]},'in'],
 [33,{o:[1.32,0,.2],hip:[0,.56,-.04],hipR:[28,-14,0],spine:[14,6,0],aL:[.14,.075,.32],aR:[-.16,.10,-.42],tR:[-20,34]},'out']]);
const R0=2.30;
const H=track([
 [-6,{...HP.haul,yaw:-90,o:[R0,0,.2],hip:[0,.76,-.18],hipR:[-20,-26,2],hR:[-.28,1.20,.20],face:5}],
 [6,{hip:[0,.75,-.20]},'io'],
 [9,{face:9,neck:[4,30,0],hipR:[-14,-20,2],hR:[-.26,1.24,.26]},'out'],
 [11.6,{hip:[0,.80,-.14],hipR:[-8,-10,0]},'lin'],
 [12,{o:[R0,.10,.2],hip:[0,.88,-.36],hipR:[14,6,0],spine:[34,4,0],neck:[-52,26,0],hL:[.60,.86,.34],fL:[.5,-.6,.8],hR:[-.44,1.46,.56],eL:[.8,-.2,-.6],eR:[-.7,.3,-.4],gL:.1,gR:.15,sL:.5,sR:.4,aL:[.13,.16,.44],aR:[-.15,.10,.12],kL:[.2,.4,1],kR:[-.2,.4,1],tL:[8,24],tR:[-14,30],face:7},'lin'], // folds round the heel
 [15,{hip:[0,.89,-.40],hipR:[16,6,0],spine:[38,4,0]},'lin'],
 [19,{fL:null,o:[R0+.44,.20,.2],hip:[0,.95,-.10],hipR:[-26,-4,0],spine:[-10,0,0],neck:[-24,0,0],aL:[.13,.52,.62],aR:[-.15,.36,.46],face:7,tL:[8,26],tR:[-10,30],hL:[.52,1.34,.44],hR:[-.52,1.50,.40]},'out'],
 [31,{...HP.flight,o:[R0+.90,.34,.2],hipR:[-56,0,0],spine:[16,0,0],neck:[16,0,0]},'lin'],
 [36,{o:[R0+1.15,.38,.2],hipR:[-62,0,0]},'lin']]);
export default{pre:8,setup(){return{d:new Dancer({wind:gust([-3,.4,0],.5)}),t:new Thief({wind:gust([-.6,.1,0],.3)}),dr:new Dragon({seed:7}),set:new Gallery(),fx:new Fx(20)}},
 frame(s,f,on){const p=D(f),q=H(f);p.face=f>=8&&f<18?3:0;
  s.d.wind=f<12?gust([-3.4,.5,.2],.5):gust([-1.4,.6,.3],.6);s.t.wind=f<12?gust([-.8,.1,0],.3):f<17?gust([4.5,1.0,.4],.8):gust([-3.2,.5,.2],.6);
  s.d.pose(p,f/24,1/24);s.t.pose(q,f/24,1/24);
  (s.tr??=[]).push([s.d.j.kneeL,M.tp(s.d.j.footL,[0,-.02,.02])].map(v=>add(v,[0,0,-.16])));if(s.tr.length>6)s.tr.shift();
  if(f===12)s.h0=s.t.hatMatrix();let hat;if(f>=12&&s.h0){const a=f-12,u=a/24;hat=mms(T(2.2*u,2.0*u-2.0*u*u,-.01*a),T(M.pos(s.h0)),RZ(-.12*a),T(M.mul(M.pos(s.h0),-1)),s.h0)}
  if(!on)return{};
  const cu=s.t.cuff(),hv=f<14;let dl=[];
  // slack tether: snaps three frames after the hit
  {const a=cu.p,b=K([[-6,[.4,.9,.4]],[6,[.55,1.0,.55]],[12,[.75,1.0,.75]],[20,[.6,.7,1.0]]],f),pt=[];for(let i=0;i<=7;i++){const u=i/7,m=M.mix3(a,b,u);m[1]+=-.28*Math.sin(u*3.14)+.05*Math.sin(u*9+f);pt.push(m)}const g=f<12?.2:0;if(g>.03){s.dr.pose({path:pt,grow:g,thick:.8,wild:1.6},f/24,1/24);dl=s.dr.draws({eye:[2,1,4]})}}
  const e=K([[0,[.95,1.12,3.75]],[10,[1.35,.92,2.75],'io'],[15,[1.38,.92,2.70],'lin'],[20,[1.85,.95,3.05],'out'],[32,[2.05,1.0,3.45],'lin']],f),a=K([[0,[1.18,1.42,.1]],[9,[1.50,1.56,.1],'lin'],[12,[1.61,1.27,.1],'io'],[15,[1.62,1.27,.1]],[20,[2.12,1.25,.1],'out'],[32,[2.40,1.18,.1],'lin']],f),c=cam(e,a,30,K([[0,-2],[11,-5],[14,-5],[32,-2]],f));
  const st=f>=11&&f<16;s.fx.clear();if(f>=12){s.fx.slash(s.kick??=s.tr.slice(-5),f-12,{life:6,inner:.0,ink:1.3});{const h=M.pos(s.d.j.pel);[[.0,.24,1.3]].forEach(([o,w,k])=>s.fx.stroke([0,1,2,3,4,5,6,7,8].map(i=>{const u=i/8;return add(M.mix3(add(h,[-.75,-.10,-.30]),add(HIT,[.0,-.02,-.30]),u),[0,-.10*Math.sin(u*3.14),0])}),u=>w*Math.max(0,1-(f-12)/7)*Math.sin(Math.PI*Math.min(1,u*.86+.05))**.7,k))}s.fx.burst(add(HIT,[.0,-.02,-.12]),f-12,{r:1.15,n:46,life:6,flat:.35});s.fx.splash(HIT,[1,.35,.25],f-12,{n:64,speed:7,spread:.85,size:1.15,life:18});s.fx.splash(HIT,[-.5,.7,.5],f-12,{n:34,speed:4,spread:.9,size:.8,life:16,seed:4});s.fx.ring(add(HIT,[.03,0,0]),[1,.1,.25],.16+.17*(f-12),{w:.04*Math.max(0,1-(f-12)/7),ink:1.1-(f-12)*.06})}
  if(f>=15){const g=f-15,L=[];for(let i=0;i<=16;i++){const u=i/16;L.push(add(cu.p,[-(.15+1.5*M.smooth(0,8,g))*u,.16*Math.sin(u*5.5-g*.5)*u-.35*u*u*Math.min(1,g/8),.12*Math.sin(u*4+g*.3)*u+.1]))}s.fx.stroke(L,u=>.026*Math.sin(Math.PI*Math.min(1,u*.9+.08))*Math.max(0,1-g/12),1.0)}
  if(f<12)s.fx.speed([.6,1.25,-.5],[1.6,.7,.3],[-1,0,0],f,{n:18,L:1.1,w:.006,v:1.1,seed:9});
  const L=[...s.set.draws({door:1,wallOff:st,paintOff:st,smallOff:st,tableOff:st,windowOff:st,street:!st},{eye:c.eye,t:f/24}),...s.d.draws({eye:c.eye}),...s.t.draws({eye:c.eye,hat:hat?{m:hat}:undefined,flash:0,skin:f<12?-.2:-.06}),...dl,...s.fx.draws({eye:c.eye})];
  return{list:L,cam:c,light:{dir:[.55,.6,.75],at:[1.7,1.1,.2],size:6,rim:[.4,.6,-.7],rimK:st?2.6:1.5,k:1},moon:1,speed:st?[1,1.05,.10,.02]:undefined,invert:f===12}}};
