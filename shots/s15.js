// 15 Between the fangs: boot hooked behind a horn, blade in the mouth, the hilt rolls and the moon pops out.
import * as M from '../engine/math.js';import {Dancer} from '../cast/dancer.js';import {Dragon} from '../cast/dragon.js';import {Fx} from '../engine/fx.js';import {gust} from '../engine/sim.js';import {track} from '../engine/rig.js';import {Geo,sphere} from '../engine/geo.js';
import {cam,keys,shake} from './kit.js';import {INT,feet,dbg,topAt} from './kitB.js';import {D} from '../tools/testposes.mjs';
const SC=2.0,SK=[-1.42,1.22,-.05];
// She vaults the brow, turns in the air and comes down on the dragon's own coil, in front of its teeth.
const DK=track([[-6,{...D.run,yaw:-90,o:[-.45,1.06,.10],hip:[0,.93,0],hipR:[20,0,0],spine:[10,0,0],neck:[-14,0,0],aL:[.14,.60,.30],kL:[.3,.6,1],tL:[0,30],aR:[-.12,.50,.02],kR:[-.3,.5,1],tR:[0,50],hL:[.44,1.34,.36],gL:.12,sL:.4,hR:[-.50,1.22,-.10],wsw:[.75,.55,-.2],swW:1,wRw:0,wLw:0,face:0,look:[-1.9,1.2,.1],lookW:.7}],
 [0,{o:[-1.05,1.10,.12],yaw:-50},'lin'],
 [6,{o:[-1.96,1.06,.14],yaw:14,hipR:[34,0,0],spine:[20,0,0],aL:[.16,.72,.34],aR:[-.16,.62,.26],hL:[.50,1.40,.20],hR:[-.52,1.30,.06],wsw:[-.55,.70,.2],face:5},'lin'],
 [11,{o:[-2.84,.66,.06],yaw:58,hipR:[30,0,0],aL:[.14,.42,.44],aR:[-.16,.36,-.20],tL:[0,6],tR:[0,30],hR:[-.36,1.14,.10],wsw:[.50,.60,.1],hL:[.46,1.36,.20]},'lin'],
 [14,{o:[-3.10,.42,.04],yaw:62,hip:[0,.60,0],hipR:[40,8,0],spine:[20,6,0],neck:[-30,0,0],wR:[-2.74,.98,.24],wRw:1,eR:[-.8,-.3,-.6],wsw:[.985,.05,-.10],hL:[.42,1.06,.30],eL:[.9,.3,-.2],br:1},'out'],
 [17,{hip:[0,.54,0],wR:[-2.66,.93,.24]},'out'],[26,{hip:[0,.56,0],wR:[-2.68,.94,.24]},'io'],
 [32,{hip:[0,.64,-.05],hipR:[30,4,0],spine:[14,2,0],wR:[-2.72,1.05,.24],wsw:[.975,-.16,-.10],eR:[-.9,.5,-.4]},'io'],   // draws the weight up
 [37,{hip:[0,.50,.06],hipR:[48,16,0],spine:[22,10,0],neck:[-40,0,0],wR:[-2.64,.80,.26],wsw:[.86,.50,-.08],eR:[-.9,.2,-.6],face:3},'in3'],[41,{hip:[0,.49,.07],wR:[-2.63,.78,.26],wsw:[.84,.54,-.08],br:1},'out'],
 [50,{br:0,hip:[0,.66,.02],hipR:[22,-14,0],spine:[10,-10,0],neck:[-34,-10,0],wR:[-3.42,1.14,.34],wsw:[-.86,-.42,.20],eR:[-.7,.4,-.6],face:0,wL:[-2.58,1.52,.16],fL:[.8,.35,.2],nL:[0,1,-.1],gL:.12,sL:.45,eL:[.3,-1,.3]},'io'],[62,{hip:[0,.72,.04],hipR:[18,-14,0],wL:[-2.56,1.58,.16],wR:[-3.44,1.18,.34]},'io']],{br:0});
export default {pre:6,setup(){const g=new Geo();sphere(g,[0,0,0],1,{mat:22,n:32});return{g,d:new Dancer({wind:gust([1.4,.6,0],.5)}),dr:new Dragon({seed:4}),fx:new Fx(15)}},
 frame(s,f,on){const T=f/24,dt=1/24,b=f-37,rec=b>=0?.05*Math.exp(-b/5)*Math.cos(b*1.1):0,j=keys([[0,.52],[14,.46,'io'],[17,.56,'out'],[26,.50,'io'],[31,.44,'io'],[37,1.12,'in3'],[41,1.02,'out'],[50,.92,'io'],[62,.70,'io']],f);
  const hp=M.add(SK,[.10*M.smooth(40,62,f)+rec,-(f>13?.07*Math.exp(-(f-13)/6)*Math.cos((f-13)*.7):0)+.02*Math.sin(f*.2)-rec,0]),roll=keys([[0,0],[14,.10,'out'],[31,.0,'io'],[38,-.16,'out'],[62,.0,'io']],f),dir=M.norm([-1,keys([[0,.02],[14,-.10,'out'],[31,-.12],[37,.16,'in3'],[50,.05,'io'],[62,-.05]],f),.20]);
  s.dr.pose({path:[[-7.5,-.3,-2.2],[-5.4,.10,-1.1],[-4.1,.36,-.30],[-3.1,.40+.03*Math.sin(f*.2),-.04],[-2.1,.12,-.20],[-1.0,-.05,-.75],[-.05,.30,-.95],[.10,.95,-.65],M.add(hp,[.72,.10,-.18]),M.add(hp,[.30,.03,-.05]),hp],head:{p:hp,dir,up:[.0,1,.12+roll],scale:SC},jaw:j,thick:1.75,wild:1.2+(b>=0&&b<12?.8:0)},T,dt);
  const c=DK(f),w=M.smooth(8,14,f),st=x=>{const q=topAt(s.dr,x).top;return[x,q[1]+.055,q[2]]};
  const p=feet(w>0?{...c,wAL:M.add(st(-2.80),[0,0,.0]),wAR:M.add(st(-3.42),[0,0,.10]),wTL:88,wTR:40}:{...c,wAR:undefined,wAL:undefined});if(w>0&&w<1){const q=DK(8);p.aR=M.mix3(q.aR,p.aR,w);p.aL=M.mix3(q.aL,p.aL,w)}if(f>=12){p.tL=[p.tL[0],12];p.tR=[p.tR[0],22]}p.kL=[.3,.7,1];p.kR=[-.5,.3,1];
  // left palm braced on the snout until the pearl flies
  if(c.br>0){const sn=M.tp(s.dr.headMatrix(),[.0,.085,.36]);p.wL=c.wL?M.mix3(c.wL,sn,c.br):sn}if(f>=14)p.wLw=1;else if(f>8)p.wLw=M.smooth(8,14,f);const m0=s.dr.mouthPoint(.235),pop=f>=36,k=f-36,pr=keys([[0,.150],[36,.150],[48,.105,'out'],[62,.10]],f);
  const pearl=pop?keys([[36,m0],[41,[-2.30,1.72,.20],'out'],[49,[-2.40,2.00,.20],'out'],[54,[-2.42,2.02,.20],'lin'],[62,[-2.46,1.90,.20],'in']],f):m0;
  s.d.wind=f<8?gust([2.4,.2,0],.35):f<17?gust([-3.4,-1.4,0],.2):gust([-3.6,f>36&&f<46?.9:.2,-.5],.2);
  if(f===12)for(const q of[...s.d.pan.map(z=>z.sh),...s.d.tail]){q.p=null;q.last=null}   // fresh skirt for the landing, the old one had folded into a box
  s.d.pose({...p,look:f<11?[-1.6,1.5,1.6]:M.mix3([-1.55,1.62,1.25],M.add(pearl,[0,0,.35]),M.smooth(38,46,f)),lookW:f<10?.5:.8},T+17,dt);if(!on)return{};
  dbg('f',f,'pearl',pearl,'grip',s.d.j.wriR,'tip',s.d.tip(),'hd',M.pos(s.d.j.hd),'ankR',s.d.j.ankR,'pel',M.pos(s.d.j.pel));
  const fx=s.fx.clear();fx.sparks(s.dr.fangPoint(1),[-.6,.4,.6],f-15,{n:30,speed:4,life:12});fx.sparks(m0,[-.7,.5,.7],f-20,{n:16,speed:3,life:10,seed:3});fx.burst(m0,b,{r:.62,n:34,life:7,core:false});fx.splash(m0,[-.5,1,.4],b,{n:54,speed:3.8,spread:.6,size:1.2,life:20,grav:4});fx.sparks(m0,[-1,.3,.5],b,{n:36,speed:6,life:12,seed:5});
  if(pop&&k<16)fx.ring(pearl,[0,.2,1],pr*1.15+.02*k,{w:.012-.0006*k,ink:1.25-.07*k});if(pop&&k<9)fx.stroke([m0,M.mix3(m0,pearl,.5),pearl],.05*(1-k/9),1.1);
  const sh=b>=0&&b<6?shake(f,.022*(6-b)/6,8):[0,0,0],eye=M.add(keys([[0,[-1.45,1.72,3.85]],[7,[-1.90,1.62,3.70],'io'],[15,[-2.20,1.34,3.05],'io'],[36,[-2.24,1.28,2.92],'io'],[50,[-2.40,1.50,2.72],'io'],[62,[-2.46,1.60,2.62],'io']],f),sh),at=M.add(keys([[0,[-1.45,2.08,0]],[7,[-1.95,1.95,0],'io'],[15,[-2.26,1.36,0],'io'],[36,[-2.28,1.33,0],'io'],[50,[-2.48,1.58,.1],'io'],[62,[-2.56,1.68,.12],'io']],f),sh);
  return{list:[...s.d.draws({eye}),...s.dr.draws({eye}),...fx.draws({eye}),{g:s.g,m:M.mms(M.T(pearl),M.RY(f*.05),M.S(pr)),id:65}],cam:cam(eye,at,40,keys([[0,5],[16,-2],[36,-4],[62,-2]],f)),light:INT({dir:[-.6,.75,.75],at:[-2.2,1.4,0],size:5,rimK:1.4}),reflect:false,moon:0,speed:f<14?[2,.5,.2,0]:b>=0&&b<9?[1,.75-.06*b,-.02,.02]:[0,0,0,0],invert:b===1}}};
