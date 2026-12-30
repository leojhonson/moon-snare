// 12 A bite out of the sky: the jaws close round the painted moon and pull it off the canvas as a pearl.
import * as M from '../engine/math.js';import {Dragon} from '../cast/dragon.js';import {Fx} from '../engine/fx.js';import {Geo,sphere} from '../engine/geo.js';
import {cam,keys,shake} from './kit.js';import {gallery,INT,dbg} from './kitB.js';import {MOON} from '../set/plan.js';
export default {pre:0,setup(){const g=new Geo();sphere(g,[0,0,0],1,{mat:22,n:40});return{dr:new Dragon({}),fx:new Fx(12),g}},
 frame(s,f,on){if(!on)return{};const T=f/24;
  const off=keys([[13,0],[30,.62,'io'],[44,1.05,'out'],[52,1.15,'lin']],f),r=keys([[13,.55],[22,.50,'io'],[34,.34,'io'],[46,.20,'io']],f),dep=keys([[13,.05],[22,.55,'out'],[30,1,'out']],f);
  const pearl=[MOON[0]+off*.42,MOON[1]+.02+off*.10,MOON[2]+.04+r*dep*.6+off*.55],sc=keys([[0,2.7],[30,2.7],[46,2.2,'io'],[52,2.15]],f),jaw=keys([[0,.55],[9,1.02,'out'],[13,.86,'in3'],[18,.80,'out'],[30,.86,'io'],[46,.74,'io']],f);
  // the mouth sits round the moon, so place the skull from it
  const dir=M.norm(keys([[0,[-.92,-.18,-.50]],[13,[-.95,-.10,-.42],'out'],[34,[-.98,-.04,-.10],'io'],[52,[-.97,.08,.16],'io']],f)),mo=M.add(pearl,[.05,.05+r*.42*M.smooth(13,24,f),r*dep*.95]);const come=keys([[-4,1.5],[10,.10,'out3'],[13,0,'in']],f),hp=M.add(M.mad(mo,dir,-.255*sc),[come*1.1,come*.42,come*.7]);
  const w=k=>.10*Math.sin(f*.17+k*1.5),P=[[4.6,-.6,1.6],[3.2,.35+w(0),1.0],[2.9,1.5+w(1),.6],[2.75,2.25+w(2),.2],[2.2,2.62+w(3),-.2],M.add(M.mad(hp,dir,-.75),[0,.20,0]),hp];
  s.dr.pose({path:P,head:{p:hp,dir,up:[.05,1,.12],scale:sc},jaw,thick:2.0,mane:1.05,wild:1.5},T,1/24);dbg('f',f,'pearl',pearl,'mouth',s.dr.mouthPoint(.23),'up',s.dr.jawPoint(.25),'lo',s.dr.lowerJawPoint(.2,false));
  const on1=f>=13,fx=s.fx.clear(),a=f-13;
  // white paint curling off the canvas toward the mouth
  if(a>=0)for(let i=0;i<22;i++){const an=i/22*Math.PI*2+.2*M.h1(i),k=a-i%7;if(k<0||k>26)continue;const b=[MOON[0]+Math.cos(an)*.57,MOON[1]+Math.sin(an)*.57,MOON[2]+.02],q=[],L=M.ease.out(M.sat(k/12));for(let j=0;j<=9;j++){const u=j/9*L,t=M.mix3(b,M.add(pearl,[Math.cos(an)*r*.95,Math.sin(an)*r*.95,.05]),u);q.push(M.add(t,[Math.cos(an+u*3)*.10*Math.sin(u*3.1),Math.sin(an+u*3)*.10*Math.sin(u*3.1),.14*Math.sin(u*3.1)]))}fx.stroke(q,u=>(.010+.016*M.h1(i+9))*Math.sin(Math.PI*M.clamp(u*.9+.05)),1.25-k*.035,{seed:i})}
  fx.splash(M.add(MOON,[0,0,.1]),[.4,.5,1],a,{n:50,speed:2.6,spread:.9,size:1.3,life:24,grav:4});fx.splash(M.add(MOON,[-.3,.2,.1]),[-.8,.6,.6],a-1,{n:40,speed:2.4,spread:.5,size:1,life:22,grav:4});fx.sparks([.70,2.62,-2.2],[-.2,.4,1],f-6,{n:24,speed:3,life:12});
  if(a>=0&&a<10)fx.ring(M.add(MOON,[0,0,.03]),[0,0,1],.58+.05*a,{w:.03-.0025*a,ink:1.2-.08*a});
  const sh=a>=0&&a<7?shake(f,.03*(7-a)/7,2):[0,0,0],eye=M.add(keys([[0,[.55,1.72,2.5]],[14,[.62,1.72,2.25],'io'],[52,[1.02,1.60,2.05],'io']],f),sh),at=M.add(keys([[0,[.05,2.0,-2.3]],[14,[.10,2.02,-2.2],'io'],[52,[.30,2.02,-1.9],'io']],f),sh);
  const list=[...gallery().draws({smallOff:true,tableOff:true},{eye,t:T}),...s.dr.draws({eye}),...fx.draws({eye})];if(on1){const fl=M.mms(M.T(pearl),M.S(r,r,r*dep));list.push({g:s.g,m:fl,id:65})}
  return{list,cam:cam(eye,at,40,keys([[0,3],[52,-2]],f)),light:INT({dir:[.1,.45,.9],rimK:1.1}),moon:on1?0:1,amb:keys([[0,1],[13,1],[20,.35]],f),invert:a===0||a===1}}};
