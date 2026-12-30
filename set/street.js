// Outside: the gallery front, wet cobbles, and a street of tall houses running away to the east.
import {Geo,loft,tube,box,lathe,ribbon} from '../engine/geo.js';
import {add,sub,mul,mad,norm,cross,lerp,rng,I,T,RY,mm,mms} from '../engine/math.js';
import {plane,frame,turned,lamp,tree,TAU} from './kit.js';
import {DOOR,STREET,ROOM} from './plan.js';
import {doorLeaf,leafM} from './door.js';
let far,near,front,lit,dark,leaf;
function house(g,x0,x1,z,h,R,part){const w=x1-x0,cx=(x0+x1)/2,fl=Math.round((h-1.2)/2.7),n=Math.max(2,Math.round(w/1.75)),fh=(h-1.0)/fl,sh=-.62+.16*R();
 box(g,[cx,h/2,z-3],[w/2-.02,h/2,3],{mat:20,part,ext:sh});
 // plinth, string courses, cornice
 box(g,[cx,.35,z+.06],[w/2,.35,.10],{mat:20,part:part+7,ext:-0.16});box(g,[cx,fh+.75,z+.06],[w/2,.09,.12],{mat:20,part:part+14,ext:0.02});box(g,[cx,h-.05,z+.12],[w/2+.05,.14,.26],{mat:20,part:part+21,ext:0.10});box(g,[cx,h-.34,z+.05],[w/2,.05,.10],{mat:20,part:part+28,ext:-0.02});
 for(let k=0;k<Math.floor(w/.42);k++)box(g,[x0+.25+k*.42,h-.24,z+.10],[.055,.07,.11],{mat:20,part:part+35,ext:-0.05});
 for(const x of[x0+.12,x1-.12])box(g,[x,h/2,z+.04],[.13,h/2,.07],{mat:20,part:part+42,ext:-0.18});
 // roof, dormers, chimneys
 const rh=1.5+R()*1.1,s=g.nv;for(const p of[[x0,h+.08,z],[x1,h+.08,z],[x1-.25,h+rh,z-1.3],[x0+.25,h+rh,z-1.3]])g.vert(p,norm([0,1,1]),p[0],p[1],20,part+49,-.6);g.quad(s,s+1,s+2,s+3);
 for(let k=0;k<Math.max(1,n-1);k++){const x=lerp(x0,x1,(k+1)/n);box(g,[x,h+.62,z-.25],[.34,.52,.30],{mat:20,part:part+56,ext:-0.22});plane(g,[x,h+.62,z+.06],[.2,0,0],[0,.34,0],[0,0,1],0,{part:part+63,ext:.03})}
 for(let k=0;k<2;k++){const x=lerp(x0+.6,x1-.6,R());box(g,[x,h+rh+.35,z-1.6],[.30,.75,.25],{mat:20,part:part+70,ext:-0.30});for(const d of[-.14,.14])turned(g,x+d,z-1.6,[[.07,h+rh+1.1],[.06,h+rh+1.4],[0,h+rh+1.41]],20,{part:part+77,seg:7})}
 for(let f=0;f<fl;f++)for(let k=0;k<n;k++){const x=lerp(x0,x1,(k+.5)/n),y=.85+f*fh+fh*.5,on=R()<(f===0?.26:.17),hw=.36,hh=Math.min(fh*.36,.98);
  if(f===0&&k===0){box(g,[x,1.12,z+.02],[.46,1.12,.05],{mat:20,part:part+84,ext:-.5});frame(g,T(x,1.15,z+.03),.42,1.12,[[0,0],[0,.08],[.14,.08],[.14,0]],20,{ext:0,part:part+91});plane(g,[x,2.0,z+.075],[.34,0,0],[0,.16,0],[0,0,1],R()<.3?21:0,{part:part+95,ext:.05});continue}
  plane(g,[x,y,z+.015],[hw,0,0],[0,hh,0],[0,0,1],on?21:0,{part:part+96,ext:on?.42:.035});
  frame(g,T(x,y,z+.01),hw,hh,[[0,0],[0,.07],[.09,.09],[.09,0]],20,{ext:on?.30:-.16,part:part+97});box(g,[x,y+hh+.17,z+.07],[hw+.16,.05,.10],{mat:20,part:part+102,ext:0.02});box(g,[x,y-hh-.13,z+.07],[hw+.14,.04,.10],{mat:20,part:part+103,ext:0.05});
  // glazing bars read as black lines on lit glass
  box(g,[x,y,z+.03],[.018,hh,.015],{mat:0,ext:on?.02:.18});for(const q of[-.34,.34])box(g,[x,y+hh*q,z+.03],[hw,.014,.015],{mat:0,ext:on?.02:.18});
  if(on&&R()<.5){const c=R()<.5?-1:1;plane(g,[x+c*.22,y,z+.022],[.14,0,0],[0,hh,0],[0,0,1],0,{ext:.55})}}}
function build(){const R=rng(41);
 // cobbles in two versions: plain, and able to catch the light from the doorway
 lit=new Geo();dark=new Geo();for(const[g,e]of[[lit,1],[dark,0]]){const s=g.nv,nu=50,nv=16;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const x=lerp(DOOR.x,STREET.x1,i/nu),z=lerp(STREET.farZ+1.3,11,j/nv);g.vert([x,0,z],[0,1,0],x,z,19,0,e)}g.grid(s,nu,nv,true)}
 far=new Geo(60000,200000);let x=3.7,k=0;const hs=[10.5,12.2,9.6,11.6,10.2,12.8,9.9,11.4,10.6];while(x<STREET.x1){const w=5.2+R()*2.4;house(far,x,x+w,STREET.farZ,hs[k%9],R,1000+k*140);x+=w;k++}
 // pavement and kerb
 box(far,[(DOOR.x+STREET.x1)/2,.06,STREET.farZ+.65],[(STREET.x1-DOOR.x)/2,.06,.65],{mat:20,part:20,ext:-.34});box(far,[(DOOR.x+STREET.x1)/2,.055,STREET.farZ+1.36],[(STREET.x1-DOOR.x)/2,.065,.07],{mat:20,part:30,ext:.12});
 for(let i=0;i<6;i++)lamp(far,6.1+i*6.6,STREET.farZ+1.05,{h:3.4,part:40+i*6});
 [[10.6,7,3],[17.4,6.2,9],[23.8,7.4,14],[30.2,6.5,22],[37,7.2,31]].forEach(([tx,h,sd],i)=>tree(far,tx,STREET.farZ+.85,{h,seed:sd,part:90+i*3}));
 // end of the street: a dark block so the row closes
 box(far,[STREET.x1+3,5,STREET.farZ+6],[1,5,7],{mat:20,part:8,ext:-.6});
 near=new Geo();lamp(near,9.2,3.2,{h:3.4,part:10});
 // ---- gallery front, on the plane of the east wall ----
 front=new Geo(20000,60000);const g=front,X=DOOR.x,wT=.18,top=6.4;
 const wall=(z0,z1,y0,y1,e=-.30)=>box(g,[X+wT/2,(y0+y1)/2,(z0+z1)/2],[wT/2,(y1-y0)/2,(z1-z0)/2],{mat:20,part:0,ext:e});
 wall(-4.2,DOOR.z0-.02,0,top);wall(DOOR.z1+.02,5.6,0,top);wall(DOOR.z0-.02,DOOR.z1+.02,DOOR.h+.02,top);
 // coursed stone: shallow joints
 for(let y=.42;y<top-.6;y+=.42)for(const[a,b]of[[-4.2,DOOR.z0-.42],[DOOR.z1+.42,5.6]])if(!(y>top))box(g,[X+wT+.002,y,(a+b)/2],[.004,.008,(b-a)/2],{mat:0,ext:.015});
 for(let r=0,y=0;y<top-.6;y+=.42,r++)for(let z=-4.0+(r%2)*.45;z<5.5;z+=.9)if(z<DOOR.z0-.5||z>DOOR.z1+.5)box(g,[X+wT+.002,y+.21,z],[.004,.2,.006],{mat:0,ext:.015});
 // pilasters with bases and capitals either side of the door
 for(const z of[DOOR.z0-.30,DOOR.z1+.30,DOOR.z0-2.4,DOOR.z1+2.6]){box(g,[X+wT+.07,1.5,z],[.09,1.36,.16],{mat:20,part:10,ext:0.14});for(const d of[-.08,0,.08])box(g,[X+wT+.162,1.45,z+d],[.003,1.10,.013],{mat:0,ext:.02});box(g,[X+wT+.09,.16,z],[.13,.16,.22],{mat:20,part:20,ext:0.22});box(g,[X+wT+.09,2.72,z],[.12,.05,.20],{mat:20,part:30,ext:0.27});box(g,[X+wT+.10,2.84,z],[.15,.07,.24],{mat:20,part:40,ext:0.32})}
 // entablature and a plain pediment over the door
 box(g,[X+wT+.12,3.02,0],[.17,.12,1.42],{mat:20,part:50,ext:0.12});box(g,[X+wT+.17,3.20,0],[.24,.06,1.55],{mat:20,part:60,ext:0.34});
 {const s=g.nv,q=X+wT+.32;for(const p of[[q,3.26,-1.5],[q,3.26,1.5],[q,3.86,0]])g.vert(p,[1,0,0],p[2],p[1],20,70,-.2);g.tri(s,s+1,s+2);tube(g,[[q,3.27,-1.55],[q,3.90,0]],.06,5,{mat:20,part:71,ext:0.32});tube(g,[[q,3.90,0],[q,3.27,1.55]],.06,5,{mat:20,part:72,ext:0.32})}
 frame(g,mms(T(X+wT,DOOR.h/2,0),RY(Math.PI/2)),(DOOR.z1-DOOR.z0)/2,DOOR.h/2,[[0,0],[0,.05],[.10,.07],[.12,0]],20,{ext:.4,part:80});
 box(g,[X+wT+.16,top-.1,.7],[.30,.12,5],{mat:20,part:90,ext:0.22});box(g,[X+wT+.09,top-.34,.7],[.16,.07,5],{mat:20,part:100,ext:0.12});for(let z=-4.1;z<5.6;z+=.36)box(g,[X+wT+.13,top-.27,z],[.13,.07,.06],{mat:20,part:110,ext:0.12});
 // two tall dark windows
 for(const z of[-2.05,3.0,4.6]){plane(g,[X+wT+.01,1.75,z],[0,0,-.42],[0,.95,0],[1,0,0],0,{part:120,ext:.03});frame(g,mms(T(X+wT,1.75,z),RY(Math.PI/2)),.42,.95,[[0,0],[0,.06],[.10,.09],[.10,0]],20,{ext:.0,part:125});for(const q of[-.32,0,.32])box(g,[X+wT+.03,1.75+q*1.6,z],[.012,.010,.42],{mat:0,ext:.3});box(g,[X+wT+.03,1.75,z],[.012,.95,.010],{mat:0,ext:.3})}
 // one low step, level with the threshold
 box(g,[X+wT+.42,.05,0],[.42,.05,1.35],{mat:20,part:130,ext:0.27});box(g,[X+wT+.62,.018,0],[.62,.018,1.6],{mat:20,part:140,ext:0.17});
 leaf=doorLeaf()}
// state: {door, doorLight (cobbles catch the light from the open door), glow (white light fills the doorway), front:true}
export class Street{constructor(){if(!far)build();this.panel=new Geo();plane(this.panel,[DOOR.x-.35,DOOR.h/2,0],[0,0,-.75],[0,DOOR.h/2,0],[1,0,0],21,{ext:.55})}
 draws(st={},{eye,t}={}){const d=st.door??1,L=[{g:st.doorLight===false?dark:lit,id:140,noReflect:true,noShadow:true},{g:far,id:141,noShadow:true},{g:near,id:142,noShadow:true}];
  if(st.front!==false){L.push({g:front,id:143});if(st.leaves!==false)for(const k of[0,1])L.push({g:leaf,m:leafM(k,d),id:144+k});if(st.glow!==false)L.push({g:this.panel,id:146,noShadow:true})}
  if(st.nearLamp===false)L.splice(2,1);return L}
 // what can be seen of the street through the open door from inside
 beyond(){return[{g:dark,id:140,noReflect:true,noShadow:true},{g:far,id:141,noShadow:true,noReflect:false}]}}
