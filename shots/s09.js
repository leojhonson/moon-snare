// 09 A knee behind the teeth: his flying knee meets the flat of her blade.
import * as M from '../engine/math.js';import {Dancer} from '../cast/dancer.js';import {Thief} from '../cast/thief.js';import {Dragon} from '../cast/dragon.js';import {Fx} from '../engine/fx.js';import {gust} from '../engine/sim.js';import {track} from '../engine/rig.js';
import {cam,keys,shake} from './kit.js';import {gallery,INT,feet,dbg} from './kitB.js';import {D,H} from '../tools/testposes.mjs';
const g={...D.guard,o:[-1.62,0,.2],yaw:90,wAL:[-1.20,.075,.12],wAR:[-2.10,.075,.30],wTL:88,wTR:30,face:0};
const DK=track([[-10,{...g,hR:[-.06,1.42,.30],sw:[.1,.80,.42],hip:[0,.86,0]}],[4,{hR:[-.06,1.42,.30]}],
 [14,{hip:[0,.76,.02],hR:[-.10,1.12,.42],sw:[.30,.42,.86],hipR:[10,-34,0]},'io'],[18,{hip:[0,.70,.06],hR:[-.10,1.10,.46],sw:[.32,.40,.86],face:3},'out'],[20,{hipR:[18,-34,0],hip:[0,.64,.08]},'lin'],
 [23,{hip:[0,.57,-.10],hipR:[-6,-36,0],spine:[-2,16,0],hR:[-.10,1.00,.31],sw:[.34,.44,.83],face:3},'out3'],[26,{hip:[0,.56,-.12]},'out'],
 [29,{hip:[0,.62,-.06],hR:[-.14,.98,.24],sw:[.70,.28,.62],face:2},'io'],[32,{hip:[0,.70,.0],hipR:[12,-16,0],spine:[10,22,0],hR:[-.22,.94,.22],sw:[.80,-.12,.56],face:0},'io'],[40,{hip:[0,.74,.04],hR:[-.28,.92,.20],sw:[.64,-.34,.64]},'out']]);
const TK=track([[-10,{...H.run,o:[1.55,0,.2],yaw:-90,face:5}],[0,{...H.run,o:[.98,.02,.2]},'lin'],
 [6,{hip:[0,.70,.02],hipR:[26,4,0],spine:[14,0,0],aL:[.1,.30,-.30],tL:[0,40],aR:[-.1,.08,.20],tR:[0,0],o:[.62,0,.2],hL:[.3,.9,-.35],hR:[-.34,.95,-.30]},'out'],
 [10,{...H.knee,o:[.30,.14,.2],hip:[0,.95,0],aR:[-.1,.02,-.34],face:5},'in'],[20,{...H.knee,o:[-.42,.27,.2],hipR:[14,-14,0],spine:[24,8,0],hL:[.44,1.50,-.26],hR:[-.40,1.42,-.10],gR:.9,neck:[-14,0,0]},'lin'],
 [23,{o:[-.42,.25,.2],spine:[32,10,0]},'out3'],[31,{o:[-.30,-.02,.46],hip:[0,.72,.0],hipR:[24,20,0],spine:[10,4,0],aL:[.12,.08,.26],tL:[0,0],aR:[-.14,.10,-.40],tR:[-20,30],kR:[-.4,0,1],hL:[.42,1.0,-.2],hR:[-.22,1.16,.42],fR:null},'in'],[40,{hip:[0,.66,.02],hR:[-.18,1.20,.46]},'out']]);
export default {pre:10,setup:()=>({d:new Dancer({wind:gust([-1.2,.2,0],.4)}),t:new Thief({wind:gust([2.4,.3,0],.5)}),dr:new Dragon({}),fx:new Fx(9)}),
 frame(s,f,on){const T=f/24,dt=1/24;s.d.wind=gust(f<20?[-1.0,.1,0]:[-3.2,.5,0],.4);s.d.pose(feet({...DK(f),look:[-.3,1.6,.2],lookW:.8}),T+5,dt);s.t.pose({...TK(f),look:M.add(M.pos(s.d.j.hd),[0,-.05,0]),lookW:.7},T+3,dt);if(!on)return{};
  const c=s.t.cuff(),hit=M.add(s.d.mid(.46),[0,.0,.02]);dbg('f',f,'blade',s.d.mid(.46),'knee',s.t.j.kneeL,'cuff',c.p);
  const w=k=>.08*Math.sin(f*.16+k*1.3);const path=[c.p,M.add(c.p,[.22,.12,-.05]),[.75,1.95+w(0),-.25],[.35,2.28+w(1),-.5],[-.4,2.16+w(2),-.6],[-1.15,2.20+w(3),-.6],[-1.85,2.04+w(4),-.5],[-2.35,1.55+w(5),-.3],[-2.75,1.35,-.1]];
  s.dr.pose({path,head:{p:[-3.0,1.3,.0],dir:[-1,-.2,.2],scale:1},wild:1.4,thick:1.15,jaw:.5},T,dt);
  const a=f-20,fx=s.fx.clear();fx.burst(hit,a,{r:.75,n:38,life:7});fx.sparks(hit,[.5,.8,.4],a,{n:46,speed:6,life:14});fx.splash(hit,[-.2,1,.3],a,{n:20,speed:3,life:12,size:.8});fx.skid([-1.20,0,.14],[1,0,0],a,{L:.8,life:14});fx.skid([-2.10,0,.32],[1,0,0],a,{L:.7,life:14});fx.skid([.45,0,.2],[1,0,0],f-9,{L:.5,life:10});
  const sh=a>=0&&a<6?shake(f,.022*(6-a)/6):[0,0,0];
  const eye=M.add(keys([[0,[-.10,.62,5.0]],[20,[-.62,.50,4.35],'io'],[40,[-.80,.62,4.0],'out']],f),sh),at=M.add(keys([[0,[-.35,1.10,0]],[20,[-.86,1.14,0],'io'],[40,[-.92,1.0,0],'out']],f),sh);
  return{list:[...gallery().draws({smallOff:true},{eye,t:T}),...s.d.draws({eye}),...s.t.draws({eye}),...s.dr.draws({eye}),...fx.draws({eye})],cam:cam(eye,at,35,a>=0?-2:0),light:INT({rimK:1.4}),amb:.9,invert:a===1}}};
