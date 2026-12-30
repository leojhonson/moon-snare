// 08 Turn the bite. Flat of the blade under the jaw, two frames of weight, then everything goes up.
import * as M from '../engine/math.js';import {cam,keys} from './kit.js';import {D,H,P,track,step,foot,plant,gust,serp,dock,ROOMLIGHT} from './kitA.js';
import {Dancer} from '../cast/dancer.js';import {Thief} from '../cast/thief.js';import {Dragon} from '../cast/dragon.js';import {Gallery} from '../set/gallery.js';import {Fx} from '../engine/fx.js';
const HIT=9,sl=f=>-.17*M.ease.out3(M.sat((f-HIT)/7)); // both boots skid back together
const G={...D.guard,yaw:90,face:0,swW:1,two:1};
const lady=track([[-3,{...G,o:[-1.66,0,.22],hip:[0,.54,.06],hipR:[22,-26,0],spine:[10,12,0],hR:[-.05,.785,.47],sw:[-.02,-.26,.96],eR:[-.5,-.85,-.1],eL:[.5,-.85,0],neck:[-20,10,0]}],[5,{hip:[0,.56,.04],hR:[-.05,.92,.50],sw:[-.02,.10,.99]}],[HIT,{hip:[0,.62,-.02],hR:[-.05,1.19,.52],sw:[.02,.56,.82],spine:[4,12,0]},'in'],
 [HIT+2,{hip:[0,.55,-.08],hR:[-.05,1.09,.36],spine:[8,14,0],hipR:[18,-26,0]},'out'],[HIT+4,{hip:[0,.55,-.08]}],[HIT+8,{hip:[0,.80,.06],hipR:[2,-14,0],spine:[-10,8,0],neck:[-26,4,0],hR:[-.03,1.50,.34],sw:[.04,.90,.42],face:3},'in'],[HIT+12,{hip:[0,.86,.08],spine:[-14,6,0],hR:[-.03,1.62,.26],sw:[.03,.99,.05]},'out'],[32,{hip:[0,.84,.06],hR:[-.03,1.58,.27],sw:[.03,.97,.20],face:0}]]);
const man=track([[0,{...H.punch,o:[2.3,0,-.2],yaw:-92,look:[-2,1.4,.2],lookW:.8}],[15,{...H.punch}],[20,{...H.run,o:[1.9,0,-.2],look:[-2,1.4,.2]},'in'],[32,{...H.run,o:[.75,0,.0]},'lin']]);
export default{pre:4,setup(){return{d:new Dancer({wind:gust([-2.8,.5,-.2],.5)}),t:new Thief({wind:gust([1.6,.3,0],.5)}),w:new Dragon({seed:3}),g:new Gallery(),fx:new Fx(8)}},
 frame(s,f,v){const t=f/24+2,x=sl(f);s.d.wind=gust(f<HIT?[-3,.5,-.2]:f<HIT+4?[-4.2,1.4,-.3]:[-2.6,.25,-.4],.5);
 step(s.d,k=>{const p=lady(k),q=sl(k);p.o=M.add(p.o,[q,0,0]);return plant(p,{p:[-1.24+q,.075,.12],yaw:92,pitch:0},{p:[-2.0+q,.075,.36],yaw:46,pitch:0})},f);step(s.t,man,f);
 // the bite rides in, sticks to the blade, then is thrown over her head
 const b=s.d.mid(.52),in_=1-M.sat((f+3)/(HIT+3)),up=M.ease.io(M.sat((f-HIT-4)/11)),cu=s.t.cuff().p;
 const dir=M.norm(M.mix3([-1,-.06,.16],[-.72,.80,.30],up)),off=[.80*in_**1.0-.02-.20*up**2,.10*in_+.46*up**1.6,.05*in_+.02];const tail=h=>{const P=serp(cu,h,t,{amp:.16,waves:1.2,rate:1.3});const bk=M.mul(dir,-1);P[P.length-2]=M.mix3(P.at(-2),M.mad(h,bk,.32),.75);P[P.length-3]=M.mix3(P.at(-3),M.mad(h,bk,.62),.5);return P};
 const D0={path:null,head:{p:M.add(b,off),dir,up:[.45*up+.05,1,.10],scale:1.22},jaw:keys([[0,1],[HIT-1,1.05],[HIT+1,.52,'snap'],[HIT+4,.42],[HIT+10,.9],[32,.75]],f),thick:1.12,mane:1.25,wild:f<HIT?1.8:1.4};D0.path=tail(D0.head.p);
 dock(s.w,D0,t,d=>d.lowerJawPoint(.21),M.add(b,off),tail);if(!v)return{};
 const hit=f-HIT,sk=hit>=0?.030*Math.exp(-hit/3):0,tl=M.ease.io(M.sat((f-HIT-3)/13)),eye=[-.42-.10*f/32+sk*M.n1(f*2.3),.86-.20*tl+sk*M.n1(f*2.6+9),2.10+.22*tl],at=[-1.16-.10*tl,1.30+.54*tl,.0],c=cam(eye,at,29-4*tl,4-6*tl);
 const fx=s.fx.clear(),P0=M.add(b,[0,.0,.03]);
 if(hit>=0){fx.burst(P0,hit,{r:.95,n:44,life:9,seed:1});fx.sparks(P0,[.2,.6,.6],hit,{n:44,speed:5,spread:1,size:.6,life:14,seed:2});fx.splash(P0,[-.6,.5,.5],hit,{n:26,speed:3.6,spread:.8,size:.7,life:13,seed:3});fx.skid([-1.12+x,.012,.14],[1,0,0],hit,{L:.5,seed:4});fx.skid([-1.95+x,.012,.38],[1,0,0],hit,{L:.45,seed:5})}
 if(hit>=5)fx.sparks(P0,[0,1,.3],hit-5,{n:22,speed:4,spread:.7,size:.5,seed:6});if(hit<0)fx.speed([-.2,1.3,.2],[1.3,.6,.6],[-1,0,0],f,{n:26,L:.8,w:.006,v:.26,seed:7});
 return{cam:c,light:{...ROOMLIGHT,dir:[-.5,.5,.8]},lineW:1.8,invert:hit===0,list:[...s.g.draws({lily:.3,smallOff:true},{eye,t}),...s.d.draws({eye}),...s.t.draws({eye}),...s.w.draws({eye}),...[].concat(fx.draws({eye}))]}}};
