// 13 The line goes taut: the whole gallery, moon in the jaws at left, glove at right, an empty sky between them.
import * as M from '../engine/math.js';import {Dancer} from '../cast/dancer.js';import {Thief} from '../cast/thief.js';import {Dragon} from '../cast/dragon.js';import {Fx} from '../engine/fx.js';import {gust} from '../engine/sim.js';import {track} from '../engine/rig.js';
import {cam,keys,shake} from './kit.js';import {gallery,INT,feet,dbg,pathKeys} from './kitB.js';import {D,H} from '../tools/testposes.mjs';
const ST=[-1.42,.60,.26];
const DIP=[[1.9,1.27,.2],[1.1,1.06,.2],[.3,.84,.22],[-.45,.65,.24],[-1.05,.53,.24],[-1.50,.50,.20],[-2.20,.46,-.55],[-2.60,1.06,-.88]];
const DK=track([[-10,{...D.stand,o:[-1.95,0,.2],yaw:66,hip:[0,.86,0],wAL:[-1.80,.075,.08],wAR:[-2.08,.075,.34],wTL:80,wTR:44,hR:[-.34,.88,-.06],sw:[-.35,-.62,-.55],hL:[.30,.94,.12],neck:[-14,0,0],face:0}],[10,{hip:[0,.90,0]},'io'],[40,{},'lin'],
 [47,{hip:[0,.80,-.04],hipR:[8,-10,0],spine:[6,-8,0],hR:[-.44,.92,-.14],sw:[-.5,-.3,-.8]},'io'],[50,{wAR:[-1.72,.42,.34],tR:[0,-20]},'in'],[53,{wAR:[ST[0],ST[1]+.075,ST[2]],wTR:74,tR:[0,-6],hip:[0,.84,.10],hipR:[12,-6,0]},'out'],[57,{wAR:[ST[0],ST[1]-.06,ST[2]],hip:[0,.80,.14],hipR:[20,-4,0],spine:[12,-6,0]},'io'],
 [62,{wAR:[ST[0],ST[1]+.02,ST[2]],hip:[0,.92,.20],hipR:[14,-4,0],hL:[.44,1.12,.16],sL:.4,gL:.15},'out'],[68,{wAR:[ST[0],ST[1]+.06,ST[2]],o:[-1.83,.10,.2],wAL:[-1.80,.16,.08],tL:[0,32],hip:[0,.95,.24],hipR:[20,-4,0]},'io']]);
const TK=track([[-10,{...H.haul,o:[1.70,0,.2],yaw:-90,wAL:[1.36,.08,.06],wAR:[2.04,.08,.36],wTL:-92,wTR:-120,hR:[-.14,1.40,.46],hip:[0,.86,-.04]}],[4,{},'lin'],
 [9,{o:[2.16,0,.2],wAL:[2.30,.20,.02]},'io'],[12,{o:[2.32,0,.2],wAL:[2.56,.08,.0],wTL:-60},'io'],[17,{o:[2.56,0,.2],wAR:[2.84,.10,.40],wTR:-112},'io'],[19,{wAL:[2.28,.08,.06],wTL:-92,hip:[0,.80,-.14]},'io'],
 [25,{o:[2.62,0,.2],hip:[0,.76,-.20],hipR:[-20,-24,0],hR:[-.20,1.30,.26]},'out'],[44,{hip:[0,.77,-.18]},'io'],[54,{hipR:[-26,-28,0],hip:[0,.73,-.22],hR:[-.24,1.22,.16]},'io'],[68,{},'lin']]);
export default {pre:10,setup:()=>({d:new Dancer({wind:gust([-.3,0,0],.3)}),t:new Thief({wind:gust([.6,0,0],.3)}),dr:new Dragon({}),fx:new Fx(13)}),
 frame(s,f,on){const T=f/24,dt=1/24,head=keys([[-6,[-.45,2.12,-1.55]],[3,[-1.05,2.42,-1.15],'io'],[14,[-1.98,2.46,-.42],'out'],[24,[-1.86,2.40,-.40],'io'],[40,[-1.90,2.42,-.40],'io'],[51,[-2.66,2.30,-.55],'in'],[56,[-2.74,2.20,-.55],'out'],[68,[-2.70,2.32,-.55],'io']],f);
  s.d.wind=gust(f<16?[-1.6,.2,.2]:f>48?[-1.4,.6,0]:[-.3,0,0],.3);
  s.d.pose(feet({...DK(f),look:f<26?head:f<46?M.mix3(head,[2.4,1.3,.2],M.smooth(26,32,f)):M.mix3([2.4,1.3,.2],[-1.0,.35,.85],M.smooth(45,51,f)),lookW:.85}),T+11,dt);s.t.pose({...feet(TK(f)),look:head,lookW:.7},T+6,dt);if(!on)return{};
  const c=s.t.cuff(),taut=M.smooth(8,24,f),dip=M.smooth(40,53,f)+.0,press=f>=53?.13*Math.exp(-(f-53)/7)*Math.cos((f-53)*.62-.2)+.05:0,vib=f>=22?.11*Math.exp(-(f-22)/6)*Math.cos((f-22)*1.5):0;
  const H0=head,sag=(1-taut)*.75,P=[c.p];for(let i=1;i<=8;i++){const u=i/9,p=M.mix3(c.p,H0,u);p[1]-=Math.sin(Math.PI*u)*sag*(1+.5*Math.sin(u*9+f*.25))-Math.sin(Math.PI*u*3)*vib;p[1]+=Math.sin(Math.PI*u)*.13*taut*(1-dip)*Math.sin(u*6.28);p[2]+=Math.sin(Math.PI*u)*-.25*(1-taut);
   // the bend drops to knee height in front of her, slides behind her boots and rears up at her back
   const q=[...DIP[i-1]];if(q[0]<.4&&q[0]>-2)q[1]-=press*Math.exp(-(((q[0]+1.42)/.6)**2));P.push(M.mix3(p,q,dip))}P.push(M.mix3(M.add(H0,[.18,-.02,.02]),[-2.36,1.86,-.85],dip),H0);
  const up=[.0,1,0],dir=f<30||f<44?M.norm([-1,-.30,.16]):M.norm(M.mix3([-1,-.30,.16],[-.9,-.22,.42],M.smooth(44,54,f)));
  s.dr.pose({path:P,head:{p:H0,dir,up,scale:1.55},jaw:.80,thick:keys([[0,1.0],[24,.78,'io'],[68,.86]],f),wild:M.lerp(1.4,.45,taut)+(f>22&&f<34?.5:0),pearl:{r:.165,z:.245}},T,dt);
  dbg('f',f,'boot',s.d.j.ankR,'top',s.dr.at&&(()=>{let b=null,e=9;for(let i=0;i<=100;i++){const p=s.dr.bodyPoint(i/100),d=Math.abs(p.p[0]+1.42);if(d<e){e=d;b=p}}return b.top})(),'cuff',c.p);
  const fx=s.fx.clear();fx.splash([.4,1.9,0],[0,-1,.2],f-23,{n:40,speed:1.6,spread:1.2,size:.8,life:18,grav:5});fx.skid([2.28,0,.1],[1,0,0],f-20,{L:.4});fx.splash([ST[0],ST[1]-.05,.3],[0,.7,.3],f-54,{n:26,speed:2.2,spread:.9,size:.8,life:14});
  const eye=keys([[0,[.52,1.05,6.0]],[68,[.42,.98,5.75],'io']],f),at=keys([[0,[.52,1.38,0]],[68,[.42,1.30,0],'io']],f);
  return{list:[...gallery().draws({smallOff:true},{eye,t:T}),...s.d.draws({eye}),...s.t.draws({eye,skin:-.2}),...s.dr.draws({eye}),...fx.draws({eye})],cam:cam(eye,at,28),light:INT({rimK:2.2}),moon:0,amb:.6}}};
