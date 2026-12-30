// 14 Run on the dragon: three strides up a white river that is running the other way.
import * as M from '../engine/math.js';import {Dancer} from '../cast/dancer.js';import {Dragon} from '../cast/dragon.js';import {Fx} from '../engine/fx.js';import {gust} from '../engine/sim.js';import {track,REST} from '../engine/rig.js';
import {cam,keys,shake} from './kit.js';import {INT,dbg,stepper,topAt} from './kitB.js';import {D} from '../tools/testposes.mjs';
const line=x=>x>-1.7?.30-.46*x:.30+.782+.62*(-1.7-x)+.35*(-1.7-x)**2; // the slope, rising to the left
const SR=[[-12,8,.95],[24,41,-.50]],SL=[[-26,-6,1.7],[8,25,.22],[60,61,-2.2]],VV=1.05;
const CK=track([[-10,{...D.run,spine:[10,14,0],neck:[-34,0,0],face:0}],[0,{hL:[.28,.98,.66],hR:[-.42,1.02,-.24],sw:[-.35,.05,-.93]},'io'],[12,{hL:[.40,.98,-.12],hR:[-.36,1.10,.12],sw:[-.55,.0,-.83],spine:[14,-14,0],face:5},'io'],[26,{hL:[.26,1.06,.90],fL:[.1,.25,1],eL:[.8,-.5,.2],gL:.12,sL:.4,hR:[-.44,1.16,-.46],sw:[-.24,-.04,-.97],spine:[16,22,0],face:3},'io'],
 [40,{hL:[.30,1.0,.60],hR:[-.44,1.0,-.20],spine:[22,0,0]},'io'],[47,{hL:[.36,1.26,.54],eL:[.8,-.6,-.2],hR:[-.42,1.30,-.36],sw:[-.35,.35,-.87],spine:[2,10,0],neck:[-12,0,0]},'out'],[52,{spine:[14,0,0]},'io']]);
export default {pre:12,setup:()=>({d:new Dancer({wind:gust([4,.6,0],.5)}),dr:new Dragon({seed:3}),fx:new Fx(14)}),
 frame(s,f,on){const T=f/24,dt=1/24;
  const load=[[-12,8],[8,25],[24,41]].map(([a,b],i)=>f>=a&&f<=b?.17*Math.sin(Math.PI*M.sat((f-a)/(b-a)))**.8:0),fx0=[[-12,.95],[8,.22],[24,-.5]].map(([a,x])=>x+VV*(f-a)/24);
  const P=[];for(let i=0;i<=16;i++){const x=9.5-(i<5?i*1.2:6+(i-5)*.68);let y=line(x)-.30+.06*Math.sin(x*2.2-f*.32);load.forEach((l,k)=>{y-=l*Math.exp(-(((x-fx0[k])/.55)**2))});P.push([x,y-.02,-.14+.05*Math.sin(x*1.3+f*.2)])}P.push([-4.0,3.9,-.3],[-3.6,4.9,-.6]);
  s.dr.pose({path:P,head:{p:[-3.4,5.2,-.7],dir:[.3,1,0],scale:1.4},thick:3.1,wild:1.15,mane:.8},T*1.4,dt);
  const yo=x=>topAt(s.dr,x).top[1]+.02,R=stepper(SR,VV,yo,.30)(f)??{x:-.2,y:1.5},L=stepper(SL,VV,yo,.38)(f);
  // hips ride over the stepping foot
  const hx=keys([[-12,1.25],[0,.98,'lin'],[8,.72,'lin'],[24,-.02,'lin'],[40,-.60,'lin'],[46,-1.10,'out'],[52,-1.62,'lin']],f),ground=yo(hx+.05),bob=.06*Math.cos((f-0)/16*Math.PI*2),hy=keys([[-12,.78],[41,.80],[47,1.10,'out'],[52,1.22]],f)+bob*(f<40?1:0)+(f<41?ground:M.lerp(ground,yo(-.6)+.35,M.smooth(41,46,f)));
  const o=[hx,hy-.90,.10],c=CK(f),toA=p=>[(p[2]-o[2])*1,p[1]-o[1],-(p[0]-o[0])]; // yaw -90: forward is west, left is south
  const air=M.smooth(41,46,f),fr=[R.x,R.y,-.02],fl=[L.x,L.y,.20],aR=M.mix3(toA(fr),[-.10,.44,-.40],f>41?air:0),aL=M.mix3(toA(fl),[.10,.62,.34],air);
  const pitch=20,p={...c,o,yaw:-90,hip:[0,.86,.04],hipR:[f<41?40:M.lerp(40,14,air),12*Math.sin(f/16*Math.PI+.6),0],aR,aL,tR:[-6,R.on?-24:M.lerp(-20,50,Math.sin(Math.PI*M.sat(R.k??.5)))],tL:[4,L.on?-24:M.lerp(-20,50,Math.sin(Math.PI*M.sat(L.k))*(1-air))],look:[hx-2.5,hy+1.6,.1],lookW:.8};
  if(R.on&&R.k>.7)p.tR=[-6,M.lerp(-24,30,(R.k-.7)/.3)];if(L.on&&L.k>.7)p.tL=[4,M.lerp(-24,30,(L.k-.7)/.3)];
  s.d.pose(p,T+13,dt);if(!on)return{};dbg('f',f,'hip',hx,hy,'R',R.x,R.y,R.on,'L',L.x,L.y,L.on);
  const fx=s.fx.clear(),sl=M.norm([1,-.46,0]);
  fx.speed([.2,1.2,-1.2],[3.4,2.4,1.0],sl,f,{n:30,L:1.7,w:.012,v:.34});
 
  for(const[a,x]of[[-12,.95],[8,.22],[24,-.5]]){const k=f-a;fx.splash([x+.05,yo(x)-.05,.1],[.8,.75,.3],k,{n:44,speed:3.6,spread:.5,size:1.1,life:16,grav:5,seed:a+20})}
  // the current: black and white bristle marks rushing down the hide
  for(let i=0;i<64;i++){const h=M.h1(i*3.1),v=.55+.5*M.h1(i+7),u=1-((M.h1(i+40)+f*v*.030)%1),bl=i%4!==0,q=[],an=M.lerp(-1.25,1.45,h);for(let j=0;j<=7;j++){const b=s.dr.bodyPoint(M.clamp(.42+.56*u+j*.014)),r=b.r*1.13,sd=M.dot(b.side,[0,0,1])>0?1:-1;q.push(M.add(b.p,M.add(M.mul(b.side,sd*Math.cos(an)*r),M.mul(b.up,Math.sin(an)*r))))}fx.stroke(q,.010+.020*M.h1(i+3),bl?1.15:1.2,{black:bl,seed:i})}
  fx.splash([-.5+VV*17/24,yo(.2),.1],[.9,.5,.2],f-41,{n:60,speed:4.4,spread:.5,size:1.3,life:16,grav:5});
  const tr=s.tr??=[];const eyeX=keys([[0,.62],[26,-.22,'io'],[52,-1.05,'io']],f),eye=[eyeX+.30,keys([[0,1.18],[26,1.74,'io'],[52,2.62,'io']],f),2.85],at=[eyeX-.02,keys([[0,.60],[26,1.04,'io'],[42,1.62,'io'],[46,2.10,'out'],[52,2.32,'io']],f),0];
  fx.speed([eyeX+.1,at[1]-1.0,1.2],[.3,.28,.25],sl,f,{n:8,L:2.4,w:.010,v:.42,seed:5}); // the near streaks stay under her feet, never across her face
  return{list:[...s.d.draws({eye}),...s.dr.draws({eye}),...fx.draws({eye})],cam:cam(eye,at,30,keys([[0,-4],[52,5]],f)),light:INT({dir:[-.5,.8,.7],at:[eyeX,1.2,0],size:7,rimK:1.5}),reflect:false,moon:0,speed:[2,.55,.44,0]}}};
