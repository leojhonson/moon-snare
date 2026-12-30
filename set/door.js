// The front door: two tall white leaves with raised panels.
import {Geo,box,sphere} from '../engine/geo.js';
import {T,RY,mm,mms,rad,lerp} from '../engine/math.js';
import {frame,plane} from './kit.js';
import {DOOR} from './plan.js';
const W=(DOOR.z1-DOOR.z0)/2-.006,H=DOOR.h-.02;
// leaf space: hinge on the Y axis, the leaf runs along +X, faces +Z and -Z
export function doorLeaf(){const g=new Geo();box(g,[W/2,H/2,0],[W/2,H/2,.022],{mat:14,part:0,ext:.60});
 for(const f of[1,-1]){const R=f>0?0:Math.PI;for(const[y,h]of[[.42,.27],[1.22,.42],[2.08,.32]]){const M=mms(T(W/2,y,.022*f),RY(R));frame(g,M,W/2-.125,h,[[0,.002],[.012,.016],[.030,.016],[.045,.002]],14,{part:10,ext:[.05,.75,.25]});const M2=mms(T(W/2,y,.022*f),RY(R));frame(g,M2,W/2-.20,h-.075,[[0,.016],[.055,.003]],14,{part:20,ext:.28});box(g,[W/2,y,.030*f],[W/2-.20,h-.075,.008],{mat:14,part:30,ext:.70})}
  box(g,[W-.055,1.08,.028*f],[.022,.10,.006],{mat:24,part:40,ext:.1});sphere(g,[W-.055,1.10,.058*f],.026,{mat:24,part:50,ext:.2,n:8})}
 return g}
// k 0: north leaf, swings into the room. k 1: south leaf, swings out to the street. o 0 closed, 1 open
const IN=82,OUT=160;
export const leafM=(k,o)=>k===0?mms(T(DOOR.x-.02,.01,DOOR.z0+.004),RY(rad(lerp(-90,-90-IN,o)))):mms(T(DOOR.x+.16,.01,DOOR.z1-.004),RY(rad(lerp(90,90-OUT,o))));

