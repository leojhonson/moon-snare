// Helpers for the last act: shared stage pieces, world-pinned feet, and small prop builders.
import * as M from '../engine/math.js';
import {Geo,sphere,ribbon,tube} from '../engine/geo.js';
import {track,mixPose,REST} from '../engine/rig.js';
import {gust} from '../engine/sim.js';
export * from './kit.js';export {track,mixPose,REST,gust,M};
export {D as DP,H as HP} from '../tools/testposes.mjs';
const {mms,T,S,RX,RY,RZ,rad,tp,td,inv}=M;
export const actorM=P=>mms(T(P.o),RY(rad(P.yaw)),T(0,.95,0),RX(rad(P.flip?.[0]??0)),RZ(rad(P.flip?.[1]??0)),T(0,-.95,0));
// hold a foot (or both) on a world point, w fades the pin
export function pin(P,o){const A=inv(actorM(P));const Q={...P};for(const k in o){const[p,w=1]=Array.isArray(o[k][0])?o[k]:[o[k],1];if(w>0)Q['a'+k]=M.mix3(P['a'+k],tp(A,p),w)}return Q}
export const K=(k,f)=>M.curve(k,f);
export const ball=(()=>{let g;return()=>g??=(()=>{const q=new Geo();sphere(q,[0,0,0],1,{mat:22,n:28});return q})()})();
export const ROOMLIGHT={dir:[.35,.55,.8],at:[0,1,0],size:9,rim:[.8,.4,-.6],rimK:1,k:.95};
export const pearlDraw=(p,r,fl=1,o={})=>({g:ball(),m:mms(T(p),o.r??M.I(),S(r,r,r*fl)),id:70,...o});
// straight flight along x with a thrown-body feel
export const arc=(a,b,h,t)=>{const p=M.mix3(a,b,t);p[1]+=h*4*t*(1-t);return p};
const DARK=new Set([141,142,143,144,145,146]);
// push the street back into the night so the man in front of it reads
export const night=(L,k=-.04)=>L.map(d=>d.id===undefined||DARK.has(d.id)?({...d,tone:(d.tone??0)+k}):d);
