// 17 Put the sky back. Her left palm carries the pearl into the empty sky and presses it flat.
import {M,track,gust,cam,K,DP,pin,pearlDraw,ROOMLIGHT,two} from './kitC.js';
import {Dancer} from '../cast/dancer.js';import {Dragon} from '../cast/dragon.js';import {Gallery} from '../set/gallery.js';import {Fx} from '../engine/fx.js';import {MOON} from '../set/plan.js';
const {rad,mix3,add}=M,C=[MOON[0]-.03,MOON[1]-.02,-2.30];
const base={...DP.stand,yaw:96,hip:[0,.86,0],swW:1,look:[-.1,2.12,-2.3],lookW:.85,kL:[.2,.1,1],kR:[-.3,.1,1]};
const P=track([
 [-12,{...base,o:[-2.20,.42,-1.55],hipR:[30,-14,0],spine:[12,-8,0],hL:[.14,1.16,.50],fL:[.3,.2,1],nL:[.2,1,0],gL:.42,hR:[-.40,1.06,-.40],sw:[-.35,-.05,-.93],eR:[-.7,.5,-.4],aL:[.12,.50,.42],aR:[-.12,.26,-.52],tR:[-10,64],tL:[5,-6]}],
 [0,{o:[-1.70,.58,-1.75],hipR:[26,-14,0],hL:[.14,1.24,.52]},'lin'],
 [9,{o:[-1.26,.56,-1.95],hip:[0,.78,-.02],hipR:[10,-22,0],spine:[6,-20,0],hL:[.14,1.24,.44],aL:[.12,.10,.26],aR:[-.12,.09,-.26],tR:[-12,24],tL:[5,0],kL:[.2,.1,1]},'out'],   // both boots find the coil, knees soak it up
 [16,{o:[-1.25,.53,-1.96],hip:[0,.72,-.07],hipR:[6,-32,0],spine:[0,-30,0],hL:[.18,1.20,.30],gL:.38,hR:[-.40,.98,-.28]},'io'],                          // wind-up: hand drawn in, shoulder back
 [23,{o:[-1.06,.60,-1.97],hip:[0,.94,.05],hipR:[16,24,0],spine:[12,26,0],hL:[.27,1.56,.60],fL:[.1,1,.15],nL:[1,0,.1],gL:.03,sL:.6,eL:[.8,-.8,.1],hR:[-.44,1.0,-.50],sw:[-.3,.02,-.95],aL:[.12,.10,.24],aR:[-.13,.20,-.42],tR:[-12,60]},'in3'],
 [26,{o:[-1.045,.605,-1.97],hipR:[17,26,0],spine:[13,28,0]},'out'],
 [41,{o:[-1.055,.60,-1.97],hipR:[15,23,0],spine:[11,25,0]},'io'],
 [48,{o:[-1.18,.52,-1.88],hip:[0,.84,0],hipR:[2,2,0],spine:[-4,2,0],hL:[.28,1.46,.44],gL:.2,sL:.35,aR:[-.13,.09,-.24],tR:[-14,20]},'io'],
 [58,{o:[-1.30,.34,-1.74],hip:[0,.74,0],hipR:[10,-8,0],hL:[.32,1.22,.34],gL:.3},'in']]);
export default{pre:12,setup(){const d=new Dancer({wind:gust([.5,.15,.8],.5)});return{d,dr:new Dragon({seed:3}),set:new Gallery(),fx:new Fx(17)}},
 frame(s,f,on){const p=P(f),w=M.smooth(18,24,f)*(1-M.smooth(42,48,f));p.wL=[C[0]-.13,C[1]-.10,-2.255];p.wLw=w;
  s.d.wind=f<24?gust([-2.8,-.1,.4],.2):gust([-6,f>42?.6:-.4,1.0],.12);
  s.d.pose(p,f/24,1/24);if(!on)return{};
  const h=s.d.j.handL,palm=M.tp(h,[0,-.02,.075]),foot=M.mix3(s.d.j.ankL,s.d.j.ankR,.5),g=M.smooth(13,23.5,f);
  // the dragon's neck is a springboard under her boots, and slides away after the press
  const pull=M.smooth(40,56,f)*1.3,sag=.05*Math.exp(-Math.max(0,f-2)/7)*Math.sin(f*.8),fy=foot[1]-.19-sag-.25*M.smooth(44,56,f);
  s.dr.pose({path:[[2.9,1.25,.2],[1.7+pull*.2,.8,-.2],[.7+pull*.5,.42,-1.0],[foot[0]+.55+pull*.6,fy-.05,foot[2]+.12],[foot[0]+pull*.7,fy,foot[2]-.02],[foot[0]-.6+pull*.8,fy+.06,foot[2]+.05],[foot[0]-1.1+pull*.9,fy-.12,foot[2]+.55],[foot[0]-.9+pull,fy-.42,foot[2]+1.0]],jaw:.3,wild:1,thick:.95},f/24,1/24);
  const e=K([[0,[-1.75,1.36,1.30]],[23,[-1.42,1.50,.62],'io'],[30,[-1.40,1.52,.56],'out'],[56,[-1.46,1.56,.70],'io']],f),a=K([[0,[-1.02,1.72,-2.0]],[9,[-.86,1.82,-2.1]],[23,[-.60,2.02,-2.2]],[56,[-.60,2.00,-2.2]]],f);
  const c=cam(e,a,36,K([[0,6],[23,2],[56,1.5]],f));
  const moon=f<24?0:1,r=f<24?K([[0,.098],[13,.098],[24,.55,'in']],f):0;
  s.fx.clear();if(f>=23){s.fx.splash(add(C,[0,0,.05]),[-.3,.3,1],f-23,{n:44,speed:4.2,spread:1.25,size:.8,life:15,grav:3});s.fx.burst(add(C,[0,0,.04]),f-23,{r:.95,n:40,life:6,flat:.2,core:false})}
  const L=[...s.set.draws({door:1,lily:.2},{eye:c.eye,t:f/24}),...s.d.draws({eye:c.eye}),...s.dr.draws({eye:c.eye}),...s.fx.draws({eye:c.eye})];
  if(!moon){const at=mix3(palm,[C[0]+.03,C[1]+.02,-2.30],g);L.push(pearlDraw(add(at,[0,0,f<13?-.03:0]),r,M.lerp(1,.45,g)))}
  const br=M.smooth(20,24,f);
  return{list:L,cam:c,light:{...ROOMLIGHT,dir:f<24?[.45,.6,.8]:[.85,.45,.25],at:[-.6,1.6,-1.8],size:5,rim:f<24?[.6,.5,-.7]:[.4,.2,-1],rimK:1.0+.5*br,k:.95},moon,ripple:f>=24&&f<46?.56+(f-24)*.060:0,amb:.7+.3*moon,invert:f===24}}}
