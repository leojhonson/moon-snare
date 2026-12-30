// 01 The long shadow. The door swings open and a man's shadow reaches us before he does.
import * as M from '../engine/math.js';import {cam,keys} from './kit.js';import {H,P,track,step,foot,plant,gust,quad} from './kitA.js';
import {Thief} from '../cast/thief.js';import {Gallery} from '../set/gallery.js';
const L=[[3.80,.14,-90],[16,30,3.12,.12,-90,.16]],R=[[3.72,-.12,-90],[33,46,2.98,-.13,-86,.12]];
const body=track([[0,{...H.stand,o:[3.76,0,0],yaw:-90,hip:[0,.968,0],spine:[0,0,0],neck:[10,0,0]}],
 [14,{hipR:[2,0,0],hip:[0,.965,.0]}],[30,{o:[3.30,0,0],hip:[0,.925,.03],hipR:[7,8,0],spine:[2,-10,0],hR:[-.30,.90,.20],hL:[.30,.88,-.12],neck:[8,0,0]}],
 [44,{o:[3.06,0,0],hip:[0,.965,0],hipR:[2,0,0],spine:[0,0,0],hR:[-.30,.88,.05],hL:[.30,.88,.06],neck:[6,-4,0]}],[51,{neck:[16,-34,-8],spine:[0,-8,0]},'snap'],[60,{neck:[16,-38,-8]}]]);
export default{pre:4,setup(){return{t:new Thief({wind:gust([-1.6,.1,0],.5)}),g:new Gallery(),glare:quad([4.7,-.4,2.0],[4.7,-.4,-4],[4.7,4,-4],[4.7,4,2.0],0,.97)}},
 frame(s,f,v){step(s.t,k=>plant(body(k),foot(L,k),foot(R,k)),f,f<14?2:1);if(!v)return{};
 const dr=keys([[0,.08],[4,.14],[15,1,'out3']],f),x=keys([[0,0],[18,.03],[54,.40]],f),c=cam([-1.35-x*.7,1.34-x*.1,4.35-x*.3],[1.66-x*.5,.72,.35],29);
 const pet=f*.030,TB=M.T(2.28,0,2.75),keep={102:1,107:1,108:1,110:1,111:1,100:1,120:1};
 const G=s.g.draws({door:dr,floorLight:true,castWalls:true,leafShadow:false,lily:.5+.4*M.sat(f/20),street:false,petals:[[-.10+.22*pet,1.28-.40*pet,1.0+.12*pet,1+pet*2,pet*1.4,pet*2.3,1.2]]},{eye:c.eye,t:f/24}).filter(d=>keep[d.id]).map(d=>d.id===107||d.id===108?{...d,m:M.mm(TB,d.m??M.I())}:d);
 return{cam:c,light:{pos:[8.0,5.9,-4.1],at:[2.6,.6,.3],fov:1.75,near:1.5,far:19,rim:[.8,.3,-.6],rimK:.7,k:1.25},amb:.3,moon:0,reflect:false,lineW:1.6,
  list:[...G,{g:s.glare,id:190,noShadow:true},...s.t.draws({eye:c.eye,tone:-.02})]}}};
