// 10 Open the fist: she steps outside his foot and knocks his casting hand open. White ink bursts from the cuff.
import * as M from '../engine/math.js';import {Dancer} from '../cast/dancer.js';import {Thief} from '../cast/thief.js';import {Dragon} from '../cast/dragon.js';import {Fx} from '../engine/fx.js';import {gust} from '../engine/sim.js';import {track} from '../engine/rig.js';
import {cam,keys,shake} from './kit.js';import {gallery,INT,feet,dbg} from './kitB.js';import {D,H} from '../tools/testposes.mjs';
const HIT=[-.36,1.47,.44];
const p={...D.palm,yaw:84,o:[-1.32,0,.32],swW:1,face:0};
const DK=track([[-10,{...p,hip:[0,.80,0],hipR:[8,-20,0],spine:[6,-6,0],neck:[-4,20,0],wAL:[-1.02,.075,.24],wAR:[-1.66,.075,.44],wTL:84,wTR:40,hL:[.16,1.16,.10],fL:[0,.5,.9],nL:[-.6,0,.6],gL:.5,hR:[-.34,.90,.22],sw:[-.55,-.45,.7]}],
 [0,{},'lin'],[8,{hipR:[6,2,0],spine:[2,2,0],neck:[-4,-2,0],hL:[.20,1.14,.16],eL:[.8,-.2,-1],gL:.35,hR:[-.42,.86,.02],sw:[-.6,-.42,.3],hip:[0,.76,-.04]},'io'],
 [12,{o:[-1.14,0,.32],wAL:[-.78,.16,.26]},'in'],[16,{o:[-.98,0,.32],hip:[0,.76,.10],hipR:[14,-28,0],spine:[6,-26,0],neck:[-12,46,0],wAL:[-.60,.075,.28],wL:HIT,wLw:1,hL:[.02,1.26,.6],fL:[0,.78,.62],nL:[0,-.2,1],gL:.06,sL:.3,hR:[-.46,.84,-.22],sw:[-.5,-.5,-.7],face:3},'in3'],
 [19,{o:[-.93,0,.32],hipR:[18,-34,0],wL:[-.31,1.50,.45]},'out'],[24,{o:[-.94,0,.32],wL:[-.28,1.52,.46]},'io'],[36,{wLw:.0,hL:[.06,1.24,.42],hipR:[8,-14,0],spine:[4,-12,0],neck:[-8,18,0],hip:[0,.78,.04],gL:.2,face:0},'io']]);
const TK=track([[-10,{...H.punch,yaw:-90,o:[.24,0,.20],hip:[0,.72,0],hipR:[24,16,0],spine:[16,8,0],neck:[-14,-20,0],wAL:[-.02,.08,.02],wAR:[.70,.10,.40],wTL:-90,wTR:-120,tR:[0,24],kR:[-.4,0,1],wR:[-.30,1.22,.46],wRw:1,gR:.95,hL:[.42,1.0,-.2],face:5}],
 [6,{},'lin'],[14,{hip:[0,.80,0],hipR:[14,22,0],spine:[10,14,0],wR:[-.31,1.47,.43]},'io'],[16,{gR:.95},'lin'],[18,{gR:[.4,.4,.45,.5,.3],wR:[-.28,1.50,.45]},'lin'],
 [21,{wR:[-.10,1.86,.60],fR:[-.35,.9,.3],nR:[-.2,0,1],gR:[.05,.12,.3,.5,.1],sR:.6,spine:[-10,20,0],hipR:[-6,16,0],neck:[2,-30,0],hip:[0,.84,-.10],face:7},'out3'],[24,{gR:[.0,.02,.06,.1,.0]},'out'],
 [28,{o:[.40,0,.20],wAL:[.08,.12,.02],wAR:[.88,.08,.40],wR:[.04,1.62,.58],fR:[-.4,.8,.2],face:5},'io'],[33,{o:[.56,0,.2],wAL:[.22,.08,.02],wR:[.16,.92,.60],fR:[-.6,-.8,0],nR:[0,-.6,.5],gR:.6,spine:[14,20,0],hipR:[12,24,0]},'in'],[36,{o:[.58,0,.2],wR:[.14,.84,.62]},'out']]);
export default {pre:10,setup:()=>({d:new Dancer({wind:gust([-1,0,0],.4)}),t:new Thief({wind:gust([1,0,0],.4)}),dr:new Dragon({}),fx:new Fx(10)}),
 frame(s,f,on){const T=f/24,dt=1/24;s.d.wind=gust(f>14&&f<22?[-3.6,.5,.3]:f>=22?[-3.4,-.5,-.6]:[-1,0,0],.4);s.t.wind=gust(f>15?[3.2,.8,0]:[1,0,0],.4);s.d.pose(feet({...DK(f),look:M.add(HIT,[.15,.12,0]),lookW:.75}),T+7,dt);s.t.pose({...feet(TK(f)),look:M.pos(s.d.j.hd),lookW:.6},T+4,dt);if(!on)return{};
  const c=s.t.cuff(),a=f-16;dbg('f',f,'palm',s.d.j.wriL,'wri',s.t.j.wriR,'cuff',c.p,c.dir);
  // the loose coil: sags from the cuff to the boards, then climbs away behind them
  const dr=M.smooth(16,34,f),w=k=>.07*Math.sin(f*.2+k*1.4),P=[c.p,M.add(c.p,[.10-.1*dr,.10-.24*dr,-.10]),M.mix3([.35,1.75+w(0),-.25],[-.10+w(0),.55,.30],dr),M.mix3([.1,2.1+w(1),-.5],[-.45,.16,.15+w(1)],dr),M.mix3([-.6,2.2+w(2),-.6],[-1.1,.18,-.55],dr),M.mix3([-1.3,2.1+w(3),-.6],[-1.55,1.1,-.9],dr),[-2.1,1.75+w(4),-.6],[-2.9,1.6,-.2]];
  s.dr.pose({path:P,head:{p:[-3.2,1.6,0],dir:[-1,0,.2],scale:1},wild:1.7,thick:.95},T,dt);
  const fx=s.fx.clear(),H0=M.add(c.p,[-.02,0,.03]);fx.burst(HIT,a,{r:.40,n:26,life:6});
  fx.splash(H0,[-.15,1,.15],a,{n:60,speed:3.6,spread:.40,size:1.0,life:20,grav:4});fx.splash(H0,[.55,1,.2],a-1,{n:44,speed:4.6,spread:.3,size:1.15,life:18,grav:3});fx.splash(H0,[-.6,-.5,.5],a-2,{n:26,speed:3,spread:.5,size:.9,life:16});
  for(let i=0;i<7;i++){const k=a-i*.4;if(k<0||k>17)continue;const an=[2.6,2.3,2.0,1.7,1.4,1.1,.8][i],l=(i<4?.8:1.0)*M.ease.out3(M.sat(k/5)),q=[];for(let j=0;j<=10;j++){const u=j/10;q.push(M.add(H0,[Math.cos(an)*l*u+.10*Math.sin(u*5+i+f*.3)*u,Math.sin(an)*l*u-.35*u*u*M.sat((k-4)/12)+.06*Math.cos(u*6+i),.10*Math.sin(i*2)*u]))}fx.stroke(q,u=>(.020-.0014*i)*Math.sin(Math.PI*M.clamp(u*.9+.06))**.6*(1-u*.4),1.25-k*.06,{seed:i})}
  const sh=a>=0&&a<6?shake(f,.018*(6-a)/6,3):[0,0,0];
  const eye=M.add(keys([[0,[-.95,1.22,3.4]],[15,[-.72,1.04,3.0],'io'],[24,[-.60,1.02,2.9],'out'],[36,[-.34,.98,3.15],'io']],f),sh),at=M.add(keys([[0,[-.86,1.22,.2]],[15,[-.58,1.28,.2],'io'],[24,[-.45,1.36,.2],'out'],[36,[-.24,1.13,.3],'io']],f),sh);
  return{list:[...gallery().draws({smallOff:true},{eye,t:T}),...s.d.draws({eye}),...s.t.draws({eye}),...s.dr.draws({eye}),...fx.draws({eye})],cam:cam(eye,at,50-14*M.smooth(24,36,f),-3),light:INT({dir:[-.2,.6,.9],rimK:1.4}),amb:.7,invert:a===1,speed:[0,0,0,0]}}};
