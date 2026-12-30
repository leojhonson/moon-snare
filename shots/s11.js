// 11 The false opening: the loose coil scythes her ankles, she wheels over it on one palm, and the head slips past her to the picture.
import * as M from '../engine/math.js';import {Dancer} from '../cast/dancer.js';import {Dragon} from '../cast/dragon.js';import {Fx} from '../engine/fx.js';import {gust} from '../engine/sim.js';import {track} from '../engine/rig.js';
import {cam,keys,shake} from './kit.js';import {gallery,INT,feet,dbg,pathKeys} from './kitB.js';import {D} from '../tools/testposes.mjs';
const PALM=[-1.42,.045,.62];
const st={...D.stand,hip:[0,.80,0],aL:[.24,.075,.10],aR:[-.26,.075,-.06],hR:[-.52,1.02,.10],sw:[-.9,-.3,.2],swW:1,hL:[.42,.98,.22],face:0};
const wh={hipR:[0,0,0],aL:[.46,.30,.06],aR:[-.58,.30,-.02],tL:[20,60],tR:[-20,60],kL:[.6,.2,1],kR:[-.6,.2,1],hR:[-.62,1.42,.14],sw:[-.96,.10,.22],neck:[-22,0,0]};
const DK=track([[-10,{...st,o:[-.98,0,.55],yaw:12,flip:[0,0]}],[2,{},'lin'],[7,{hip:[-.08,.62,.04],hipR:[16,0,-10],spine:[14,0,-12],hL:[.30,.70,.36],hR:[-.60,.98,.02],aL:[.24,.075,.10],aR:[-.30,.075,-.06]},'io'],
 [12,{...wh,o:[-1.12,.02,.58],flip:[0,82],hip:[0,.90,0],aL:[.34,.10,.0],aR:[-.62,.26,0],spine:[6,0,14],wL:PALM,wLw:.0,hL:[.34,1.72,.1],fL:[.1,1,.2],nL:[0,.2,1],gL:.05,sL:.5},'in'],
 [17,{flip:[0,140],o:[-1.26,.12,.60],wLw:1,face:3,spine:[4,0,6]},'lin'],[24,{flip:[0,186],o:[-1.38,.16,.62],aL:[.54,.34,.02],aR:[-.66,.34,.02],spine:[0,0,-4]},'out'],[28,{flip:[0,208],o:[-1.46,.14,.62]},'lin'],
 [34,{flip:[0,290],yaw:46,o:[-1.66,.0,.58],wLw:0,hL:[.40,1.40,.24],hip:[0,.88,0],aR:[-.50,.16,.0],aL:[.52,.30,0]},'io'],[38,{flip:[0,338],yaw:70,o:[-1.80,0,.55],aR:[-.26,.05,.0],aL:[.30,.20,.12],tR:[-20,10],tL:[20,30],spine:[10,0,6],kL:[.3,.2,1],kR:[-.3,.2,1],face:0},'lin'],
 [42,{flip:[0,360],yaw:84,o:[-1.88,0,.55],hip:[0,.58,-.02],hipR:[16,8,0],spine:[4,-8,0],aL:[.14,.075,.40],aR:[-.16,.10,-.54],tL:[4,0],tR:[-26,34],kL:[.25,.2,1],kR:[-.25,-.1,1],hL:[.40,.70,.46],eL:[.8,-.2,-.6],fL:[.2,.1,1],nL:[0,-1,0],gL:.12,hR:[-.44,.86,-.40],eR:[-.7,.6,-.3],sw:[-.22,-.20,-.95],neck:[-8,0,0]},'out'],[48,{hip:[0,.62,-.02],hipR:[12,10,0],hL:[.38,.86,.42]},'io']]);
const R=(a,r,y,cx=-1.25,cz=.45)=>[cx+Math.cos(a)*r,y,cz-Math.sin(a)*r*.72];
export default {pre:10,setup:()=>({d:new Dancer({wind:gust([0,.2,0],.3)}),dr:new Dragon({}),fx:new Fx(11)}),
 frame(s,f,on){const T=f/24,dt=1/24;s.d.wind=gust(f<12?[-1,.3,0]:f<34?[1.2,-.2,.4]:[-1.9,.35,-.2],.3);const look=f>32?[1.2,2.1,.1]:PALM;s.d.pose({...DK(f),look,lookW:f>32?.8*M.smooth(32,42,f):.0},T+9,dt);if(!on)return{};
  const a0=keys([[0,-1.5],[8,-.6,'in'],[30,4.0,'lin'],[48,5.4,'out']],f);dbg('f',f,'palm',s.d.j.wriL,'ank',s.d.j.ankL,s.d.j.ankR,'hd',M.pos(s.d.j.hd));
  // tail: a flat scythe on the floor. it comes off the cuff at right, sweeps round her and climbs to the picture
  const P=[R(a0-3.5,1.95,.03),R(a0-3.05,1.76,.05)]; // the tail starts as a loose tip: tying it to the cuff made a hairpin that read as a sawn-off end
  for(let i=0;i<=9;i++){const u=i/9;P.push(R(a0-2.6+u*2.6,1.12+.45*(1-u),.065+.02*Math.sin(f*.4+i)))}const k=M.smooth(16,40,f),tip=P.at(-1);
  const rise=M.mix3(tip,[.75,1.15,-.9],k),hd=M.mix3(M.add(tip,[.3,.15,-.2]),[.86,2.32,-1.45],k);P.push(M.mix3(M.add(tip,[.1,.1,-.1]),[.75,.50,.55],k),M.mix3(M.add(tip,[.2,.14,-.14]),[1.62,1.25,-.35],k),M.mix3(M.add(tip,[.26,.15,-.18]),[1.60,2.05,-1.15],k),hd);
  s.dr.pose({path:P,head:{p:hd,dir:M.norm(M.mix3([.6,.3,-.7],[-1,-.08,-.16],k)),scale:M.lerp(.9,1.55,k)},wild:1.8,thick:M.lerp(.42,.95,k),jaw:keys([[0,.2],[30,.3],[44,.95]],f)},T,dt);
  const fx=s.fx.clear();
  for(let j=0;j<6;j++){const q=[],r=1.02+j*.16,sw=1.5-j*.1;for(let i=0;i<=26;i++){const u=i/26;q.push(R(a0-sw*(1-u)-.25*j,r+.10*M.n1(u*3+j),.05+.05*j*u))}fx.stroke(q,u=>(.030-.003*j)*Math.sin(Math.PI*M.clamp(u*.95+.03))**.7,1.12-j*.05,{seed:j})}
  fx.splash(R(a0,1.15,.1),[-Math.sin(a0),.35,-Math.cos(a0)*.7],4+f%2,{n:26,speed:3,life:12,size:.8,seed:Math.floor(f/2)});fx.skid(PALM,[-1,0,0],f-17,{L:.4,life:12});fx.skid([-2.12,0,.6],[-1,0,.2],f-41,{L:.6});fx.skid([-1.6,0,.6],[-1,0,.2],f-42,{L:.5});
  if(f>=43)fx.sparks([.45,2.5,-1.9],[.4,.3,1],f-43,{n:24,speed:3});
  const eye=keys([[0,[-1.45,.24,3.5]],[24,[-1.15,.20,3.15],'io'],[48,[-1.50,.34,3.55],'io']],f),at=keys([[0,[-1.0,.72,0]],[22,[-1.02,.92,0],'io'],[48,[-.98,1.35,-.6],'io']],f);
  return{list:[...gallery().draws({smallOff:true},{eye,t:T}),...s.d.draws({eye}),...s.dr.draws({eye}),...fx.draws({eye})],cam:cam(eye,at,24,keys([[0,2],[24,-5],[48,2]],f)),light:INT({}),amb:.9}}};
