// Shared helpers for shots: lens, camera moves, beats.
import * as M from '../engine/math.js';
export const fovOf=mm=>2*Math.atan(20.25/2/mm*1.0);           // full-frame lens on a 36 x 20.25 mm, 16:9 gate
export const cam=(eye,at,mm=35,roll=0)=>{const f=M.norm(M.sub(at,eye)),up=M.td(M.rotAxis(f,M.rad(roll)),[0,1,0]);return{eye,at,up,fov:fovOf(mm)}};
export const keys=(K,f)=>M.curve(K,f);                         // [[frame,value|vector,ease?],...]
export const two=f=>Math.floor(f/2)*2;
export const shake=(f,amt,s=0)=>[amt*M.n1(f*1.9+s),amt*M.n1(f*2.1+s+50),0];
export const range=n=>[...Array(n).keys()];
