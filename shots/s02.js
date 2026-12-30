// 02 A thief with empty hands. He walks up to the moon and measures it with his palm.
import * as M from '../engine/math.js';import {cam,keys} from './kit.js';import {H,P,track,step,foot,plant,gust,figurine,FIGM} from './kitA.js';
import {Thief} from '../cast/thief.js';import {Gallery} from '../set/gallery.js';
const L=[[1.55,-.62,-122],[2,14,.62,-1.18,-140,.10],[25,31,.12,-1.42,-178,.07]],R=[[1.80,-1.02,-118],[-10,1,1.10,-1.18,-125,.10],[14,26,.36,-1.55,-172,.10]];
const body=track([[-4,{...H.stand,o:[1.52,0,-.82],yaw:-122,hip:[0,.945,0],hipR:[6,-6,0],spine:[2,6,0],hL:[.31,.90,-.10],hR:[-.31,.92,.18],neck:[-6,0,0]}],
 [2,{o:[1.28,0,-.96],hip:[0,.965,0],hL:[.30,.88,.04],hR:[-.30,.88,.04]},'lin'],[13,{o:[.78,0,-1.20],yaw:-140,hip:[0,.94,0],hipR:[6,8,0],spine:[2,-8,0],hL:[.30,.92,.18],hR:[-.31,.90,-.10],neck:[-12,0,0]},'lin'],
 [26,{o:[.34,0,-1.44],yaw:-172,hip:[0,.962,0],hipR:[1,0,0],spine:[0,0,0],hL:[.30,.88,.06],hR:[-.31,.88,.02],neck:[-16,0,0]},'out'],[31,{o:[.26,0,-1.46],yaw:-178}],
 [34,{hL:[.27,.98,.20],eL:[.9,-.5,-.4],hipR:[3,0,0]}],[41,{hL:[.33,1.93,.33],fL:[.12,.96,.2],nL:[0,.05,1],gL:.03,sL:.62,spine:[-5,6,2],hipR:[-1,0,0],neck:[-20,4,4],hip:[0,.972,0]},'back'],[54,{hL:[.33,1.945,.34],gL:.0,sL:.7,hR:[-.31,.91,.10],gR:.2,neck:[-21,4,5]}]]);
export default{pre:4,setup(){return{t:new Thief({wind:gust([1.6,.1,.5],.5)}),g:new Gallery(),fig:figurine()}},
 frame(s,f,v){if(f>30)s.t.wind=gust([.5,.05,.2],.35);step(s.t,k=>plant(body(k),foot(L,k),foot(R,k)),f,f>42?2:1);if(!v)return{};
 const eye=keys([[0,[2.55,1.62,2.0]],[30,[.30,1.30,2.45],'out'],[54,[-.22,1.20,2.62]]],f),at=keys([[0,[.6,1.55,-2.3]],[30,[-.62,1.52,-2.3],'out'],[54,[-.90,1.50,-2.3]]],f),c=cam(eye,at,22.5);
 return{cam:c,light:{dir:[.55,.5,.75],at:[0,1,0],size:9,rim:[-.55,.55,-.75],rimK:1.25,k:.8},lineW:1.35,
  list:[...s.g.draws({lily:.12},{eye,t:f/24}),...s.t.draws({eye}),...s.fig.draws({eye,m:FIGM,glaze:0,tone:.06})]}}};
