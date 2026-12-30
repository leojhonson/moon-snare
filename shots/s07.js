// 07 The first rush. The dragon outruns the fist that threw it. She steps in instead of back.
import * as M from '../engine/math.js';import {cam,keys} from './kit.js';import {D,H,P,track,step,foot,plant,gust,serp,ROOMLIGHT} from './kitA.js';
import {Dancer} from '../cast/dancer.js';import {Thief} from '../cast/thief.js';import {Dragon} from '../cast/dragon.js';import {Gallery} from '../set/gallery.js';import {Fx} from '../engine/fx.js';
const DL=[[-1.80,.14,84],[15,22,-1.24,.12,92,.10]],DR=[[-2.46,.34,48],[22,28,-2.02,.36,46,.05]];
const lady=track([[0,{...D.lunge,o:[-2.12,0,.22],yaw:90,face:0,look:[1,1.4,.2],lookW:.8,hip:[0,.56,.02],hipR:[34,0,0],spine:[10,0,0],neck:[-20,0,0],hL:[.20,.62,.55],hR:[-.40,.74,-.30],sw:[-.3,-.15,-.94],two:0,swW:1}],
 [8,{hip:[0,.60,-.02],hipR:[26,-10,0],hR:[-.36,.92,.02],sw:[-.35,.55,-.75],hL:[.12,.98,.40]}],[15,{hip:[0,.64,-.06],hipR:[14,-24,0],spine:[8,12,0],two:.0,hR:[-.12,1.14,.22],sw:[-.10,.96,.10],hL:[.02,1.05,.30]},'io'],[17,{two:1}],
 [22,{o:[-1.74,0,.22],hip:[0,.66,.04],hipR:[16,-26,0],spine:[10,12,0],hR:[-.06,1.02,.38],sw:[-.04,.80,.60]},'in'],[27,{hip:[0,.60,.04],hR:[-.05,.92,.42],sw:[-.02,.28,.96]},'out'],[36,{o:[-1.70,0,.22],hip:[0,.54,.06],hipR:[22,-26,0],hR:[-.05,.80,.46],sw:[-.02,-.46,.88]},'out'],[42,{hip:[0,.53,.07],hR:[-.05,.785,.47],sw:[-.02,-.42,.90]}]]);
const man=track([[-4,{...H.punch,o:[2.85,0,.2],yaw:-92,hipR:[4,-20,0],spine:[2,-24,0],hR:[-.34,1.36,.05],look:[-2,1.1,.2],lookW:.9}],[3,{...H.punch,hipR:[18,34,0],spine:[12,26,0],hR:[-.05,1.42,.90],hip:[0,.80,.12]},'in'],[8,{hipR:[15,28,0],spine:[10,21,0],hR:[-.06,1.43,.87],hip:[0,.82,.08]}],[42,{hip:[0,.80,.09],hipR:[17,30,0]}]]);
export default{pre:6,setup(){return{d:new Dancer({wind:gust([-1.4,.2,0],.4)}),t:new Thief({wind:gust([1.6,.3,0],.5)}),w:new Dragon({seed:3}),g:new Gallery(),fx:new Fx(7)}},
 frame(s,f,v){const t=f/24,hx=keys([[-6,2.0],[2,1.45,'in'],[10,.68,'lin'],[24,.20,'out'],[36,.04],[42,-.10,'in']],f);
 s.d.wind=gust(f<18?[-1.2,.2,0]:[-3.2,.5,-.3],.5);step(s.d,k=>plant(lady(k),foot(DL,k,.075),foot(DR,k,.075)),f);step(s.t,man,f);
 const cu=s.t.cuff().p,h=[hx,1.36+.07*Math.sin(f*.42+.6)-.05*M.sat((f-24)/14),.12+.06*Math.sin(f*.3)],grow=keys([[-6,.3],[4,.75],[10,1]],f);
 s.w.pose({path:serp(cu,h,t,{amp:.20*M.sat((f+4)/12),waves:1.05,rate:1.2}),head:{p:h,dir:[-1,-.10+.10*Math.cos(f*.42),.10],up:[.1,1,.1],scale:1.55},grow,jaw:keys([[0,.35],[10,.6],[24,.8],[32,.55],[41,1.05,'in']],f),thick:.92,mane:1.05,wild:1.8},t,1/24);if(!v)return{};
 const eye=keys([[0,[.62,.50,4.0]],[24,[.26,.44,3.75]],[42,[-.10,.40,3.25],'out']],f),at=keys([[0,[.42,1.12,0]],[24,[.20,1.08,0]],[42,[-.26,1.06,0],'out']],f),c=cam(eye,at,21.5+5*M.smooth(14,42,f),-2.5*M.sat(f/42));
 const fx=s.fx.clear();fx.speed([(hx+1.2)/2,1.35,.2],[1.5,.62,.55],[-1,.02,0],f,{n:44,L:.8,w:.0075,v:.24,seed:1});fx.speed([(hx+1.2)/2,.06,.3],[1.4,.02,.8],[-1,0,0],f,{n:18,L:.6,w:.006,v:.24,seed:2});fx.splash(cu,[-1,.25,.2],f-1,{n:46,speed:4.4,spread:.6,size:.9,life:15,seed:3});
 fx.splash([hx+.3,1.3,.3],[.9,.2,.3],f%9,{n:14,speed:2.2,spread:.7,size:.6,life:10,seed:4+Math.floor(f/9)});if(f>=22)fx.skid([-1.15,.012,.14],[1,0,.1],f-22,{L:.45,seed:9});
 return{cam:c,light:ROOMLIGHT,lineW:1.45,list:[...s.g.draws({lily:.4,paintShift:[-1.0,.02,0],smallOff:true},{eye,t}),...s.d.draws({eye}),...s.t.draws({eye}),...s.w.draws({eye}),...[].concat(fx.draws({eye}))]}}};
