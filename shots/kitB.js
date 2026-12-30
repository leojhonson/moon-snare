// Helpers for shots 9 to 16.
import * as M from '../engine/math.js';
import {solve,BODY,REST} from '../engine/rig.js';
import {Gallery} from '../set/gallery.js';
let G;export const gallery=()=>G??=new Gallery();
export const INT=(o={})=>({dir:[.35,.55,.8],at:[-.4,1,0],size:9,rim:[.8,.4,-.6],rimK:1.15,k:.9,...o});
// World-space feet: put ankles where they stand in the room, whatever the hips do. P.wAL / P.wAR are world points, P.wTL / P.wTR world toe yaw.
export function feet(P){const A=M.mms(M.T(P.o),M.RY(M.rad(P.yaw))),I=M.inv(A),Q={...P};for(const S of['L','R']){if(P['wA'+S])Q['a'+S]=M.tp(I,P['wA'+S]);if(P['wT'+S]!==undefined)Q['t'+S]=[P['wT'+S]-P.yaw,P['t'+S][1]]}if(P.wsw)Q.sw=M.td(M.RY(M.rad(-P.yaw)),P.wsw);return Q}
export const V=(...a)=>a;
// slide a value list along a dragon path
export const lerpPath=(A,B,t)=>A.map((p,i)=>M.mix3(p,B[i],t));
export function pathKeys(K,f){if(f<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(f<=K[i][0]){const t=(f-K[i-1][0])/(K[i][0]-K[i-1][0]);return lerpPath(K[i-1][1],K[i][1],(M.ease[K[i][2]??'io'])(t))}return K.at(-1)[1]}
// remembers blade positions so slashes can be drawn
export class Trail{constructor(n=10){this.n=n;this.a=[]}add(a){this.a.push([a.mid(.18),a.tip()]);if(this.a.length>this.n)this.a.shift()}}
export const dbg=(...a)=>process.env.DBG&&console.log(...a.map(x=>Array.isArray(x)?'['+x.map(v=>(+v).toFixed(2)).join(',')+']':x));
// where a boot can stand on the dragon's back at world x
export function topAt(dr,x,z){let b=null,e=9;for(let i=0;i<=160;i++){const p=dr.bodyPoint(i/160),d=Math.abs(p.top[0]-x);if(d<e){e=d;b=p}}return b}
// feet that plant, ride with whatever they stand on, then swing to the next contact. C=[[from,to,x0],...] v = m/s drift while planted
export function stepper(C,v,yOf,lift=.34){return f=>{for(let i=0;i<C.length;i++){const[a,b,x]=C[i];if(f<=b&&f>=a){const X=x+v*(f-a)/24;return{x:X,y:yOf(X),on:1,k:(f-a)/(b-a)}}if(i+1<C.length&&f>b&&f<C[i+1][0]){const n=C[i+1],t=(f-b)/(n[0]-b),x0=x+v*(b-a)/24,X=M.lerp(x0,n[2],M.ease.io(t));return{x:X,y:M.lerp(yOf(x0),yOf(n[2]),t)+lift*Math.sin(Math.PI*t)**.8,on:0,k:t}}}return null}}
