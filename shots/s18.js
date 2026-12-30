// 18 He calls it back. Heel down, fist closed, the whole body leans away from the line.
import {M,track,gust,cam,K,HP,pin,shake} from './kitC.js';
import {Thief} from '../cast/thief.js';import {Dragon} from '../cast/dragon.js';import {Gallery} from '../set/gallery.js';import {Fx} from '../engine/fx.js';
const {add}=M;
const b={...HP.haul,yaw:-90,look:[-1,1.6,1.3],lookW:.8};
const P=track([
 [-8,{...b,o:[2.05,0,.2],hip:[0,.92,.04],hipR:[2,-10,0],spine:[4,-8,0],hR:[-.10,1.36,.50],eR:[-.9,-.4,-.3],gR:.35,hL:[.34,.96,-.05],aL:[.13,.08,.30],aR:[-.15,.08,-.26],face:9}],
 [2,{gR:.4},'lin'],
 [6,{hR:[-.08,1.40,.54],hip:[0,.90,.07],hipR:[8,6,0],spine:[8,10,0],gR:1,face:4,aR:[-.16,.30,-.34],tR:[-20,10]},'io'],       // reaches out along the line, rear shoe lifts
 [9,{o:[2.07,0,.2],hip:[0,.80,-.06],hipR:[-6,-8,0],spine:[2,-6,0],aR:[-.18,.08,-.50],tR:[-38,0],hR:[-.12,1.34,.46],face:5},'in'],  // stamp
 [12,{hip:[0,.78,-.08],hR:[-.10,1.36,.50]},'out'],
 [18,{hip:[0,.70,-.30],hipR:[-32,20,4],spine:[-12,16,0],neck:[26,-10,0],hR:[-.12,1.34,.34],eR:[-1,-.1,-.5],hL:[.52,.72,-.62],eL:[.8,-.1,-.6],gL:.15,sL:.5,aL:[.15,.08,.42],tL:[10,-14],face:5},'in3'], // the haul: the whole body is one diagonal
 [21,{hip:[0,.68,-.35],hipR:[-37,20,5],hR:[-.13,1.30,.27]},'out'],
 [30,{hip:[0,.69,-.33],hipR:[-35,20,4],hR:[-.13,1.32,.30]},'io'],
 [37,{hip:[0,.66,-.39],hR:[-.13,1.26,.21],hipR:[-40,21,5]},'in']]);
export default{pre:8,setup(){return{t:new Thief({wind:gust([1.2,.2,0],.4)}),dr:new Dragon({seed:5}),set:new Gallery(),fx:new Fx(18)}},
 frame(s,f,on){let p=P(f);p=pin(p,{L:[[1.63,.08,.34],1],R:[[2.57,.08,.02],M.smooth(8.5,9,f)]});
  s.t.wind=f<12?gust([.4,.1,.1],.3):gust([-3.0,.5,.4],.7);s.t.pose(p,f/24,1/24);if(!on)return{};
  const cu=s.t.cuff(),fist=M.tp(s.t.j.handR,[0,-.02,.08]),ten=M.smooth(12,18,f),wv=(1-ten)*.22;
  const far=[-1.6,K([[0,1.0],[12,.95],[18,1.25]],f),.35],pt=[];for(let i=0;i<=9;i++){const u=i/9,q=M.mix3(fist,far,u);q[1]+=Math.sin(u*Math.PI)*(-.42*(1-ten))+wv*Math.sin(u*9-f*.7)*Math.sin(u*Math.PI);pt.push(q)}
  s.dr.pose({path:pt,grow:1,loop:1,head:{p:far,dir:[-1,0,0],up:[0,1,0],scale:1},thick:M.lerp(.70,.86,ten),mane:.8,wild:M.lerp(1.2,1.5,ten)},f/24*(1+ten),1/24);
  const e=K([[0,[1.20,1.24,1.15]],[2,[1.20,1.24,1.15]],[7,[1.30,1.22,2.05],'out'],[13,[1.34,1.16,2.10]],[18,[1.42,.80,2.02],'out'],[36,[1.38,.76,2.08],'lin']],f),a=K([[0,[1.42,1.31,.18]],[2,[1.42,1.31,.18]],[7,[1.74,1.42,.18],'out'],[13,[1.76,1.42,.18]],[18,[2.02,1.13,.15],'out'],[36,[2.07,1.10,.15],'lin']],f);
  const c=cam(e,a,K([[0,40],[18,30],[36,29]],f),K([[0,0],[12,0],[18,-7,'out'],[36,-8]],f));
  s.fx.clear();if(f>=9)s.fx.skid([2.57,.03,.06],[1,0,0],f-9,{L:.5});if(f>=17){s.fx.splash(add(fist,[-.05,0,.03]),[-1,.15,.2],f-17,{n:30,speed:5,spread:.5,size:.8,life:14});s.fx.speed([.6,1.2,.6],[1.8,.9,.35],[-1,.03,0],f,{n:26,L:1.1,w:.006,v:1.0})}
  const st=f>=16;const L=[...s.set.draws({door:1,wallOff:st,paintOff:st,smallOff:st,tableOff:st,windowOff:st,street:!st},{eye:c.eye,t:f/24}),...s.t.draws({eye:c.eye,skin:-.16}),...s.dr.draws({eye:c.eye}),...s.fx.draws({eye:c.eye})];
  return{list:L,cam:c,light:{dir:[-.85,.45,.45],at:[1.9,1,.1],size:5,rim:[-.5,.6,-.6],rimK:1.9,k:1},moon:1,speed:st?[2,Math.min(.72,(f-15)*.3),-.03+rollA(f),0]:undefined,amb:1}}};
const rollA=f=>K([[12,0],[18,.12],[36,.14]],f);
