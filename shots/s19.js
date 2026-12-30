// 19 Take the pull. The line hooks the back of her left knee and rips her off the wall.
import {M,track,gust,cam,K,DP} from './kitC.js';
import {Dancer} from '../cast/dancer.js';import {Dragon} from '../cast/dragon.js';import {Gallery} from '../set/gallery.js';import {Fx} from '../engine/fx.js';
const {add,sub}=M;
const b={...DP.stand,yaw:90,swW:1,look:[4,1.35,.3],lookW:.85,neck:[-20,0,0]};
const P=track([
 [-10,{...b,o:[-.62,.62,-.35],hip:[0,.84,-.02],hipR:[-6,-14,0],spine:[6,4,0],hL:[.40,1.22,-.02],gL:.2,sL:.3,hR:[-.42,1.0,-.24],sw:[-.35,-.1,-.93],aL:[.10,.42,.20],kL:[.15,.3,1],tL:[0,20],aR:[-.10,.16,-.18],tR:[-10,20],kR:[-.2,0,1]}],
 [0,{o:[-.50,.56,-.25],hip:[0,.78,-.04],hipR:[-14,-18,0],aL:[.10,.44,.12],kL:[.1,.6,1],aR:[-.10,.10,-.16]},'io'],     // knee over the loop
 [3,{o:[-.46,.50,-.22],hip:[0,.72,-.06],hipR:[-22,-20,0],spine:[12,6,0]},'out'],                                         // it takes her weight
 [6,{o:[-.10,.52,-.12],hip:[0,.84,.06],hipR:[-34,-16,-6],spine:[22,6,0],hL:[.46,1.34,-.36],aL:[.08,.66,.18],kL:[.12,1,.8],aR:[-.10,.30,-.50],tR:[0,60]},'in'],
 [14,{o:[.62,.42,.08],hip:[0,.92,.06],hipR:[48,-20,-12],spine:[12,18,2],neck:[-52,0,0],hL:[.30,1.02,.94],fL:[.2,-.15,1],eL:[.9,-.3,-.2],gL:.12,sL:.5,hR:[-.50,1.12,-.40],sw:[-.35,-.02,-.94],aL:[.11,.62,-.04],kL:[.18,.5,1],tL:[0,48],aR:[-.12,.44,-.30],kR:[-.3,.2,1],tR:[0,66]},'out'],
 [20,{o:[1.02,.38,.16],hL:[.30,1.06,.90],hipR:[52,-22,-14]},'lin'],
 [24,{o:[1.34,.36,.2],hipR:[24,-44,-14],spine:[8,26,2],neck:[-30,10,0],aL:[.34,.82,.10],kL:[.8,.7,.6],tL:[30,40],aR:[-.10,.52,-.40],hL:[.34,1.20,.70]},'io'],
 [33,{o:[2.05,.30,.2],hip:[0,.96,0],hipR:[-12,-58,-4],spine:[4,32,0],aL:[.16,.92,.22],kL:[.6,.9,.4],tL:[-10,-30],hL:[.30,1.34,.36],hR:[-.44,1.12,-.44]},'lin']],{});
export default{pre:10,setup(){return{d:new Dancer({wind:gust([-1,.2,0],.4)}),dr:new Dragon({seed:9}),set:new Gallery(),fx:new Fx(19)}},
 frame(s,f,on){const p=P(f),v=M.smooth(3,8,f);p.face=f>4&&f<18?3:0;s.d.wind=gust([M.lerp(-.4,-3.4,v),M.lerp(.1,.7,v),.2],.6);s.d.pose(p,f/24,1/24);if(!on)return{};
  const j=s.d.j,back=M.norm(sub(M.mix3(j.hipL,j.ankL,.5),j.kneeL)),kn=M.mad(j.kneeL,back,.105),peel=M.smooth(21,27,f);
  // the dragon itself is the line: in low from behind her, once round the knee, then away to the fist
  const gr=M.smooth(-2,7,f),R=.265,c0=add(kn,[.02+.02*Math.sin(f*.9),-.10-.95*peel**1.4,.02]),q=peel,wv=(u)=>.05*Math.sin(u-f*.75);
  const loop=[[-3.4,-.62,-.5],[-2.2,-.10,-.35],[-1.15,-.36,-.10],[-.42,-R*1.25,.12],[.02,-R*1.45,.17],[R*1.15,-R*.55,.18],[R*1.05,R*.55,.15],[.02,R*.98,.12],[-R*1.0,R*.40,.02],[-R*.90,-R*.70,-.12],[.02,-R*1.25,-.15],[.62,-R*.95,-.08],[1.35,.08,.0],[2.4,.62,.10],[4.2,.95,.2]];
  const flat=loop.map((p,i)=>{const u=i/(loop.length-1);return[M.lerp(-3.4,4.2,u),-.10+.16*Math.sin(u*9-f*.55),-.05]});
  s.dr.pose({path:loop.map((p,i)=>add(c0,add(M.mix3(p,flat[i],M.ease.io(q)),[0,wv(i*.9)*(1+q),0]))),head:{p:add(c0,[4.2,.95,.2]),dir:[1,.3,0],up:[0,1,0],scale:.5},loop:0,grow:1,thick:M.lerp(.30,.54,gr),wild:1.5,mane:.5},f/24*1.6,1/24);
  const hip=M.pos(j.pel),cx=K([[0,-.35],[5,-.25],[14,.58],[24,1.30],[32,1.72]],f);
  const e=[cx+K([[0,.55],[14,.30],[32,.1]],f),K([[0,1.05],[14,.78],[32,.86]],f),K([[0,3.0],[6,2.85],[14,2.75],[32,2.9]],f)],a=[cx+K([[0,0],[14,.16],[32,.0]],f),K([[0,1.32],[14,1.32],[32,1.34]],f),-.05];
  const c=cam(e,a,28,K([[0,2],[6,-4],[14,-7],[32,-5]],f));
  s.fx.clear();for(let k=0;k<5;k++)if(f>=3){const L=[];for(let i=0;i<=8;i++)L.push(add(c0,[(-.4+.35*k)-(.9+.2*k)*i/8-.10*(f%3),-.34+.10*Math.sin(k*2.1+f*.8)+.20*(k-2)*i/8*.6-.10*i/8,.2]));s.fx.stroke(L,u=>(.012-.0015*k)*Math.sin(Math.PI*Math.min(1,u+.05)),1,{seed:k+f%4})}
  if(f>=4){s.fx.speed([cx,1.2,-.7],[2.2,1.0,.3],[-1,0,0],f,{n:30,L:1.3,w:.008,v:1.1});s.fx.splash(add(kn,[0,-.25,.1]),[-1,.2,.2],f-4,{n:44,speed:5,spread:.6,size:.7,life:16})}if(f>=22)s.fx.splash(kn,[-.6,-.2,.5],f-22,{n:60,speed:4,spread:.9,size:.7,life:12});
  const st=f>=4;const L=[...s.set.draws({door:1,wallOff:st,paintOff:st,smallOff:st,tableOff:st,windowOff:st,doorOff:st,street:!st},{eye:c.eye,t:f/24}),...s.d.draws({eye:c.eye}),...s.dr.draws({eye:c.eye}),...s.fx.draws({eye:c.eye})];
  return{list:L,cam:c,light:{dir:[.75,.6,.6],at:hip,size:5,rim:[-.6,.6,-.6],rimK:1.1,k:1},moon:1,speed:st?[2,Math.min(.72,(f-3)*.25),K([[0,0],[14,.12],[32,.09]],f),0]:undefined}}};
