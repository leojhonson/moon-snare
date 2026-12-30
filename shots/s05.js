// 05 The leap out of porcelain. Eighteen centimetres of china jumps, and a grown woman lands.
import * as M from '../engine/math.js';import {REST} from '../engine/rig.js';import {cam,keys} from './kit.js';import {D,P,track,step,gust,shrink,FIGP} from './kitA.js';
import {BASE,FIG} from '../set/plan.js';import {Dancer} from '../cast/dancer.js';import {Gallery} from '../set/gallery.js';import {Fx} from '../engine/fx.js';
const LZ=-.22,LX=-1.95;
const squat={hip:[0,.55,-.08],hipR:[34,0,0],spine:[14,0,0],neck:[-34,0,0],aL:[.12,.075,.08],aR:[-.12,.075,-.10],tL:[14,0],tR:[-14,0],kL:[.5,.1,1],kR:[-.5,.1,1],hL:[.34,.62,-.34],hR:[-.40,.70,-.36],sw:[-.25,-.15,-.95],fL:null,nL:null,gL:.2};
const fly={hip:[0,.98,0],hipR:[8,-14,0],spine:[-16,10,0],neck:[6,8,0],aL:[.10,.42,.22],aR:[-.12,.26,-.46],tL:[0,40],tR:[-6,66],kL:[.25,.4,1],kR:[-.2,-.1,1],hL:[.42,1.50,.30],hR:[-.46,1.38,-.34],sw:[-.35,.30,-.88],gL:.1,sL:.4};
const dive={hip:[0,.92,0],hipR:[34,8,0],spine:[12,-6,0],neck:[-36,0,0],aL:[.13,.24,.42],aR:[-.15,.36,-.52],tL:[5,-14],tR:[-16,50],kL:[.25,.3,1],kR:[-.2,-.2,1],hL:[.26,.66,.62],hR:[-.44,1.18,-.46],sw:[-.22,.12,-.96],fL:[.1,-.5,.9],nL:[0,-.9,-.3],gL:.05,sL:.45};
const LOOK=[.6,.95,.95];
const LG={...D.lunge,hip:[0,.345,-.10],hipR:[46,6,-10],spine:[20,-10,-8],neck:[-40,0,0],aL:[.17,.075,.34],aR:[-.20,.10,-.76],tL:[8,0],kL:[.42,.5,1],hL:[.36,.052,.52],eL:[.9,.3,-.4],fL:[.45,-.22,1],nL:[0,-1,-.1],hR:[-.50,.62,-.44],sw:[-.42,-.30,-.86],eR:[-.7,.5,-.3]};
const lo={...LG,hip:[0,.30,-.12],hipR:[52,6,-10],spine:[24,-10,-8],hR:[-.48,.74,-.46],sw:[-.40,-.10,-.90]};
const body=track([[0,{...FIGP,...squat,o:[...BASE],yaw:66,face:1,swW:1}],[3,{...squat,hip:[0,.50,-.09]}],[8,{...fly,o:[-2.42,1.02,-1.34],yaw:74},'out'],[14,{...fly,o:[-2.24,1.00,-.92],yaw:84,hip:[0,1.0,0],spine:[-6,8,0]},'lin'],
 [20,{...dive,o:[-2.08,.66,-.50],yaw:90},'lin'],[25,{...dive,o:[LX,.02,LZ],yaw:74,hip:[0,.70,-.02],aL:[.17,.075,.34],aR:[-.20,.12,-.72],tL:[8,0],tR:[-20,42],look:LOOK,lookW:.8},'in'],[28,{...lo,o:[LX,0,LZ],yaw:72,look:LOOK,lookW:.7},'out'],[34,{...LG,face:0,lookW:.9},'io'],[41,{...LG,hip:[0,.355,-.09],lookW:1}],[47,{...LG,hip:[0,.325,-.17],hipR:[50,6,-10],lookW:1}],[54,{...LG,hip:[.0,.46,.12],hipR:[50,6,-6],spine:[12,-4,-4],hL:[.34,.17,.58],tR:[-20,54],aR:[-.20,.135,-.75],lookW:1},'in']]);
const grow=[[0,FIG],[6,FIG],[13,.42],[19,1,'out']],fl=[[0,0],[3,.15],[7,1],[16,1],[24,0]];
export default{pre:3,setup(){return{d:new Dancer({wind:gust([-1,0,0],.3)}),g:new Gallery(),fx:new Fx(5),po:null}},
 frame(s,f,v){const p=body(f);s.d.wind=gust(f<13?[-1,.5,-1]:f<27?[-2.5,-.7,-.8]:f<50?[-3.6,1.5,-.8]:[-3.2,.8,-.5],.5);if(s.po&&f<29){const dl=M.mul(M.sub(p.o,s.po),f<13?.5:.80);for(const h of[...s.d.pan.map(q=>q.sh),...s.d.tail,...s.d.guides])for(const A of[h.p,h.q])if(A)A.forEach((q,i)=>A[i]=M.add(q,dl))}s.po=p.o;s.d.pose(p,f/24+3,1/24);const m=shrink(p.o,keys(grow,f)),W=q=>M.tp(m,q);
 if(!v)return{};
 const x=M.sat((f-24)/30),dn=M.smooth(19,29,f),sk=f>=25?.022*Math.exp(-(f-25)/3):0;
 const cl=M.smooth(20,30,f),eye=[-1.15-.10*cl+.06*x+sk*M.n1(f*2.2),.33+sk*M.n1(f*2.5+7),1.98-.36*cl-.18*x],at=[-1.93+.10*x-.16*(1-dn)-.03*cl,keys([[0,1.27],[10,1.27],[17,1.44],[22,1.30],[30,.60]],f),-.55+.2*dn],c=cam(eye,at,25+2*cl,2-4*dn);
 const fx=s.fx.clear();if(f>=6&&f<22){const o=M.add(p.o,[0,.5*keys(grow,f),0]);fx.swirl(o,[.2,1,.1],.25+.5*keys(grow,f),f*.55,{n:5,h:.9*keys(grow,f)+.1,w:.010+.012*keys(grow,f),seed:1});fx.splash(o,[-.6,-.2,-.6],f-7,{n:30,speed:2.4,size:.7,life:14,seed:2})}
 if(f>=25){fx.skid([LX+.36,.012,LZ-.1],[1,0,0],f-25,{L:.7});fx.splash([LX+.35,.03,LZ-.1],[.8,.55,.35],f-25,{n:44,speed:3.4,spread:.8,size:.8,life:15,seed:3});fx.splash([LX-.6,.03,LZ+.15],[-1,.4,.3],f-26,{n:24,speed:2.6,spread:.6,size:.6,life:14,seed:4})}
 if(f>=25&&f<44){const e=M.tp(s.d.j.hd,[0,-.004,.10]),q=Math.floor(f/2),k=1-M.smooth(34,44,f);for(let b=0;b<2;b++)fx.bolt(e,M.add(e,[.62*k+.1,(b?.16:-.02)+.10*M.n1(q*2.3+b),-.12+.2*b]),q*5+b,{forks:4,w:.011*k+.002,age:2,life:9,jag:.2})}
 return{cam:c,light:{dir:[-.45,.6,.75],at:[-2,.8,-.4],size:4.4,rim:[.7,.55,-.6],rimK:1.1,k:1.05},lineW:1.6,invert:f===25,
  list:[...s.g.draws({lily:f<20?.5:.2,smallOff:false},{eye,t:f/24}),...s.d.draws({eye,m,flash:keys(fl,f),glaze:f<20?1-M.smooth(10,20,f):0}),...[].concat(fx.draws({eye}))]}}};
