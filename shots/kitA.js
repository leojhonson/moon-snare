// Helpers for shots 1-8: planted feet, held drawings, the little porcelain figure and a few lights.
import * as M from '../engine/math.js';
import {REST,track} from '../engine/rig.js';
import {D,H} from '../tools/testposes.mjs';
import {Geo} from '../engine/geo.js';
import {gust} from '../engine/sim.js';
import {Dancer} from '../cast/dancer.js';
import {BASE,FIG} from '../set/plan.js';
export {D,H,track,gust};
export const P=(b,o={})=>({...b,...o});
// draws on ones or twos, always in time order
export function step(actor,pose,f,on=1){if(on===1||((f%2)+2)%2===0)actor.pose(pose(f),f/24+3,on/24)}
// feet that stay where they are put. list: [[x,z,yaw]] first stance, then [f0,f1,x,z,yaw,lift] moves
export function foot(list,f,ank=.08){let[x,z,y]=list[0];for(let i=1;i<list.length;i++){const[a,b,X,Z,Y,l=.12]=list[i];if(f<=a)break;if(f>=b){x=X;z=Z;y=Y;continue}const t=(f-a)/(b-a),e=t*t*(3-2*t),s=Math.sin(Math.PI*t);return{p:[M.lerp(x,X,e),ank+l*s**.8,M.lerp(z,Z,e)],yaw:M.lerp(y,Y,e),pitch:t<.45?48*Math.sin(t/.45*Math.PI*.5+.0)*(1-t*.6):M.lerp(26,-20,(t-.45)/.55)*(1-.2*t)}}
 return{p:[x,ank,z],yaw:y,pitch:0}}
// put world feet into a pose (no flips)
export function plant(p,L,R){const q=M.inv(M.mm(M.T(p.o),M.RY(M.rad(p.yaw))));const o={...p};if(L){o.aL=M.tp(q,L.p);o.tL=[L.yaw-p.yaw,L.pitch]}if(R){o.aR=M.tp(q,R.p);o.tR=[R.yaw-p.yaw,R.pitch]}return o}
export const shrink=(o,s)=>M.mms(M.T(o),M.S(s),M.T(M.mul(o,-1)));
// the porcelain dancer standing on her base; m shrinks her to 18 cm
export const FIGP={...REST,...D.stand,o:[...BASE],yaw:62,hipR:[-4,-8,2],spine:[-4,10,-2],neck:[-10,16,0],aL:[.13,.075,.05],aR:[-.13,.075,-.06],hR:[-.33,.93,.16],sw:[-.35,-.40,.85],hL:[.27,.92,.06],gL:.5};
export function figurine(){const d=new Dancer({wind:gust([-.35,.1,0],.05)});for(let i=0;i<6;i++)d.pose(FIGP,3+i/24,1/24);return d}
export const FIGM=shrink(BASE,FIG);
export function quad(a,b,c,d,mat,ext=0,uv=[[-1,-1],[1,-1],[1,1],[-1,1]]){const g=new Geo(8,12),n=M.norm(M.cross(M.sub(b,a),M.sub(d,a))),s=g.nv;[a,b,c,d].forEach((p,i)=>g.vert(p,n,uv[i][0],uv[i][1],mat,0,ext));g.quad(s,s+1,s+2,s+3);return g}
export const ROOMLIGHT={dir:[.35,.55,.8],at:[0,1,0],size:9,rim:[.8,.4,-.6],rimK:1.1,k:.9};
// a dragon spine that ripples from the cuff toward the head
export function serp(cu,h,t,o={}){const{amp=.2,waves=1.5,rate=1.1,n=11,sag=0,side=[0,0,.35],end=.25}=o,z=M.norm(M.sub(h,cu));let x=M.cross(z,[0,1,0]);x=M.norm(x);const y=M.cross(x,z),P=[];for(let i=0;i<=n;i++){const u=i/n,e=Math.sin(Math.PI*Math.min(1,u*(1-end*.0)))**.8*(1-.55*u),a=(u*waves-t*rate)*Math.PI*2;P.push(M.add(M.mix3(cu,h,u),M.add(M.mul(y,amp*e*Math.sin(a)+sag*4*u*(1-u)),M.mul(x,amp*e*.55*Math.cos(a*.8+1)))))}P[0]=cu;P[n]=h;return P}
// move a dragon so that a point of its head sits exactly on a world point. pt(d) reads the point back
export function dock(d,D,t,pt,at,tail){d.pose(D,t,1/24);for(let k=0;k<2;k++){const e=M.sub(at,pt(d));D.head.p=M.add(D.head.p,e);if(tail)D.path=tail(D.head.p);d.pose(D,t,1/24)}return D}
