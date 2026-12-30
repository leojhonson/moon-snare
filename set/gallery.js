// Inside: a dark panelled gallery, one big painting, a table with lilies, and a door that stays open.
import {Geo,loft,tube,box,lathe,ribbon} from '../engine/geo.js';
import {add,sub,mul,mad,norm,cross,lerp,sat,rng,I,T,RX,RY,RZ,S,mm,mms} from '../engine/math.js';
import {plane,frame,turned,TAU} from './kit.js';
import {bouquet,loosePetal} from './lily.js';
import {doorLeaf,leafM} from './door.js';
import {Street} from './street.js';
import {ROOM,PAINT,TABLE,BASE,VASE,DOOR,WINDOW} from './plan.js';
let floor0,floor1,shell,east,pic,canvas,small,win,table,vase,base,leaf,petalG,street;
function build(){
 floor0=new Geo();floor1=new Geo();for(const[g,e]of[[floor0,0],[floor1,1]]){const s=g.nv,nu=16,nv=16;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const x=lerp(ROOM.w,ROOM.e+.18,i/nu),z=lerp(ROOM.n,ROOM.s+3,j/nv);g.vert([x,0,z],[0,1,0],x,z,9,0,e)}g.grid(s,nu,nv,true)}
 // ---- walls: panels between a dado and a cornice ----
 const wall=(g,M,x0,x1,o={})=>{const L=x1-x0,c=(x0+x1)/2,b=(c,h,e,p)=>box(g,c,h,{mat:10,part:p,ext:e,m:M}),pt=o.part??0;
  const s=g.nv;{const a=new Geo();plane(a,[c,ROOM.h/2,0],[L/2,0,0],[0,ROOM.h/2,0],[0,0,1],10,{part:pt,nu:4,nv:2});g.addGeo(a,M)}
  b([c,.09,.018],[L/2,.09,.018],.30,pt+10);b([c,.20,.012],[L/2,.012,.012],.62,pt+20);b([c,.93,.022],[L/2,.018,.022],.62,pt+30);b([c,.89,.012],[L/2,.022,.012],.34,pt+40);b([c,ROOM.h-.09,.06],[L/2,.05,.06],.40,pt+50);b([c,ROOM.h-.20,.03],[L/2,.025,.03],.62,pt+60);
  const n=Math.max(1,Math.round(L/1.02));for(let i=0;i<n;i++){const x=lerp(x0,x1,(i+.5)/n),hw=L/n/2-.085;frame(g,mm(M,T(x,.55,0)),hw-.03,.235,[[0,.001],[.008,.013],[.022,.013],[.030,.001]],10,{part:pt+70,ext:[.2,.62,.45]});if(o.upper!==false)frame(g,mm(M,T(x,2.22,0)),hw-.03,1.06,[[0,.001],[.009,.014],[.026,.014],[.036,.001]],10,{part:pt+80,ext:[.15,.45,.35]})}};
 shell=new Geo(20000,60000);wall(shell,T(0,0,ROOM.n),ROOM.w,ROOM.e,{upper:false});
 plane(shell,[(ROOM.w+ROOM.e)/2+.1,ROOM.h,(ROOM.n+ROOM.s)/2],[(ROOM.e-ROOM.w)/2+.2,0,0],[0,0,(ROOM.s-ROOM.n)/2],[0,-1,0],10,{part:300});for(let i=0;i<4;i++)box(shell,[(ROOM.w+ROOM.e)/2,ROOM.h-.02,-1.2+i*1.9],[(ROOM.e-ROOM.w)/2,.03,.05],{mat:10,part:310,ext:.3});
 // big quiet panel behind the picture and slim ones at the sides
 for(const[x,hw]of[[PAINT.c[0],1.42],[-3.12,.86],[2.36,.86]])frame(shell,T(x,2.22,ROOM.n),hw,1.10,[[0,.001],[.009,.014],[.026,.014],[.036,.001]],10,{part:90,ext:[.15,.42,.3]});
 // west wall round the window
 {const M=mms(T(ROOM.w,0,0),RY(Math.PI/2)),g=shell;const seg=(z0,z1,y0,y1)=>{const a=new Geo();plane(a,[0,(y0+y1)/2,(z0+z1)/2],[0,0,-(z1-z0)/2],[0,(y1-y0)/2,0],[1,0,0],10,{part:200});g.addGeo(a,T(ROOM.w,0,0))};seg(ROOM.n,WINDOW.z0,0,ROOM.h);seg(WINDOW.z1,ROOM.s,0,ROOM.h);seg(WINDOW.z0,WINDOW.z1,0,WINDOW.y0);seg(WINDOW.z0,WINDOW.z1,WINDOW.y1,ROOM.h);
  box(g,[ROOM.w+.018,.09,(ROOM.n+ROOM.s)/2],[.018,.09,(ROOM.s-ROOM.n)/2],{mat:10,part:210,ext:.3});box(g,[ROOM.w+.03,ROOM.h-.1,(ROOM.n+ROOM.s)/2],[.06,.05,(ROOM.s-ROOM.n)/2],{mat:10,part:220,ext:.45})}
 // ---- east wall, split round the door ----
 east=new Geo();{const g=east,X=ROOM.e;const seg=(z0,z1,y0,y1)=>box(g,[X+.09,(y0+y1)/2,(z0+z1)/2],[.09,(y1-y0)/2,(z1-z0)/2],{mat:10,part:0});seg(ROOM.n,DOOR.z0,0,ROOM.h);seg(DOOR.z1,ROOM.s,0,ROOM.h);seg(DOOR.z0,DOOR.z1,DOOR.h,ROOM.h);
  for(const[a,b]of[[ROOM.n,DOOR.z0-.14],[DOOR.z1+.14,ROOM.s]]){box(g,[X-.018,.09,(a+b)/2],[.018,.09,(b-a)/2],{mat:10,part:10,ext:.3});box(g,[X-.02,.93,(a+b)/2],[.02,.018,(b-a)/2],{mat:10,part:20,ext:.6});frame(g,mms(T(X,2.22,(a+b)/2),RY(-Math.PI/2)),(b-a)/2-.14,1.06,[[0,.001],[.009,.014],[.026,.014],[.036,.001]],10,{part:30,ext:[.15,.45,.3]});frame(g,mms(T(X,.55,(a+b)/2),RY(-Math.PI/2)),(b-a)/2-.14,.235,[[0,.001],[.009,.014],[.026,.014],[.036,.001]],10,{part:40,ext:[.15,.45,.3]})}
  frame(g,mms(T(X,DOOR.h/2,0),RY(-Math.PI/2)),(DOOR.z1-DOOR.z0)/2,DOOR.h/2,[[0,0],[0,.035],[.02,.045],[.085,.03],[.12,.045],[.135,0]],26,{part:60,ext:[.2,.5,.12,.45,.2]});box(g,[X+.09,.006,0],[.09,.006,.75],{mat:26,part:70,ext:.3})}
 // ---- the painting ----
 pic=new Geo();const PM=T(PAINT.c[0],PAINT.c[1],ROOM.n+.012),h=PAINT.half;
 frame(pic,PM,h,h,[[0,.058],[.008,.072],[.030,.076],[.034,.096],[.060,.104],[.085,.092],[.110,.070],[.135,.076],[.160,.112],[.185,.120],[.205,.100],[.215,.045],[.22,0]],12,{group:[0,0,0,1,1,1,1,2,2,2,2,2],ext:[-.1,.2,-.25,.30,-.12,-.35,-.4,-.05,.34,-.05,-.3,-.4]});
 // carved beads and corner leaves
 for(let k=0;k<4;k++){const A=mms(PM,RZ(k*Math.PI/2));for(let i=-15;i<=15;i++)box(pic,[i*.066,h+.122,.074],[.020,.009,.009],{mat:12,part:100,ext:.22,m:A});for(const q of[-1,1])for(let i=0;i<4;i++){const P=[];for(let j=0;j<=6;j++){const u=j/6,a=.2+i*.42;P.push(mm(A,T(q*(h+.12-.20*u*Math.cos(a)),h+.12-.20*u*Math.sin(a)*.55+.02*Math.sin(u*3),.10+.02*Math.sin(u*3.1))).slice(12,15))}tube(pic,P,t=>.011*Math.sin(Math.PI*(t*.85+.12)),6,{mat:12,part:110+i,ext:.4})}}
 // glass trim: the bright line that rings when a horn touches it
 frame(pic,PM,h-.014,h-.014,[[0,.050],[.007,.056],[.014,.050]],21,{part:120,ext:.32});frame(pic,PM,h-.022,h-.022,[[0,.046],[.008,.050]],0,{part:121,ext:.03});
 canvas=new Geo();plane(canvas,[PAINT.c[0],PAINT.c[1],PAINT.c[2]],[h,0,0],[0,h,0],[0,0,1],11,{uv01:true});
 // ---- four small landscapes ----
 small=new Geo();[[-1.98,2.42],[-1.98,1.62],[1.40,2.42],[1.40,1.62]].forEach(([x,y],i)=>{const M=T(x,y,ROOM.n+.012);frame(small,M,.205,.29,[[0,.018],[.006,.028],[.018,.024],[.028,.036],[.042,.032],[.05,0]],12,{part:i*20,ext:[.2,.4,-.2,.45,.05]});frame(small,M,.200,.285,[[0,.016],[.005,.018]],0,{ext:.6});plane(small,[x,y,ROOM.n+.026],[.205,0,0],[0,.29,0],[0,0,1],27,{uv01:true,part:i*20+15,ext:i})});
 // ---- window ----
 win=new Geo();{const g=win,W=WINDOW,cz=(W.z0+W.z1)/2,hz=(W.z1-W.z0)/2,cy=(W.y0+W.y1)/2,hy=(W.y1-W.y0)/2,X=ROOM.w;plane(g,[X-.05,cy,cz],[0,0,-hz],[0,hy,0],[1,0,0],16,{});frame(g,mms(T(X,cy,cz),RY(Math.PI/2)),hz,hy,[[-.05,-.03],[-.02,.02],[.03,.05],[.09,.04],[.12,0]],26,{part:10,ext:[.1,.3,.5,.1]});
  for(let i=1;i<6;i++)box(g,[X-.02,cy,lerp(W.z0,W.z1,i/6)],[.02,hy,i===3?.030:.013],{mat:26,part:20,ext:-.12});for(let i=1;i<6;i++)box(g,[X-.02,lerp(W.y0,W.y1,i/6),cz],[.018,i===4?.026:.013,hz],{mat:26,part:30,ext:-.12});box(g,[X+.05,W.y0-.05,cz],[.09,.03,hz+.16],{mat:26,part:40,ext:.35})}
 // ---- side table ----
 table=new Geo(20000,60000);{const g=table,{c,top,hx,hz}=TABLE;const slab=(y,h,ox,oz,e,p)=>box(g,[c[0],y,c[2]],[hx+ox,h,hz+oz],{mat:26,part:p,ext:e});slab(top-.012,.012,0,0,-.10,0);slab(top-.030,.007,-.012,-.012,.45,10);slab(top-.045,.009,-.03,-.03,.05,20);
  // apron, scalloped by a sum of cosines
  for(const[M,L]of[[T(c[0],0,c[2]+hz-.065),hx-.09],[mms(T(c[0]+hx-.065,0,c[2]),RY(Math.PI/2)),hz-.09],[T(c[0],0,c[2]-hz+.065),hx-.09],[mms(T(c[0]-hx+.065,0,c[2]),RY(-Math.PI/2)),hz-.09]]){const a=new Geo(),n=60,s=a.nv;for(let i=0;i<=n;i++){const u=i/n*2-1,x=u*L,dr=.075+.045*Math.exp(-((u/.16)**2))+.028*Math.cos(u*Math.PI*3)*(1-.3*Math.abs(u))+.03*Math.abs(u)**6;for(const k of[0,1])a.vert([x,top-.054-k*dr,0],[0,0,1],k*dr,x,26,40,.02)}for(let i=0;i<n;i++)a.quad(s+i*2,s+i*2+2,s+i*2+3,s+i*2+1);g.addGeo(a,M);const P=[];for(let i=0;i<=n;i++){const v=(s+i*2+1)*11;P.push(mm(M,T(a.v[v],a.v[v+1],.004)).slice(12,15))}tube(g,P,.0055,6,{mat:26,part:41,ext:.5});}
  const y=top-.05,p=[[.0,.0],[.026,.0],[.030,.012],[.026,.030],[.015,.045],[.013,.075],[.020,.09],[.017,.11],[.020,.24],[.027,.36],[.031,.44],[.024,.485],[.017,.50],[.030,.512],[.032,.525],[.020,.54],[.018,.555],[.034,.575],[.036,.60]];for(const i of[-1,1])for(const j of[-1,1]){const x=c[0]+i*(hx-.075),z=c[2]+j*(hz-.075);turned(g,x,z,p,26,{part:50+i*2+j,ext:.06,seg:14});box(g,[x,(y+.60)/2+.0,z],[.036,(y-.60)/2,.036],{mat:26,part:60,ext:.12})}
  // stretcher
  for(const j of[-1,1])tube(g,[-1,-.5,0,.5,1].map(u=>[c[0]+u*(hx-.075),.20+.012*Math.cos(u*3.1),c[2]+j*(hz-.075)]),t=>.012+.006*Math.sin(t*25),8,{mat:26,part:80,ext:.15});tube(g,[[c[0],.21,c[2]-hz+.075],[c[0],.21,c[2]+hz-.075]],.013,8,{mat:26,part:81,ext:.1})}
 vase=new Geo(30000,90000);bouquet(vase,0,0);
 // ---- figurine base: stepped porcelain disc ----
 base=new Geo();lathe(base,[[0,-.035],[.066,-.035],[.070,-.032],[.071,-.026],[.067,-.022],[.064,-.020],[.0655,-.016],[.0655,-.008],[.0635,-.004],[.060,-.001],[.056,0],[0,0]],56,{mat:13,ext:0});
 for(let k=0;k<30;k++){const a=k/30*TAU;box(base,[Math.cos(a)*.0660,-.012,Math.sin(a)*.0660],[.0008,.0028,.0022],{mat:0,ext:.10,m:mms(T(Math.cos(a)*.0660,0,Math.sin(a)*.0660),RY(-a),T(-Math.cos(a)*.0660,0,-Math.sin(a)*.0660))})}
 leaf=doorLeaf();petalG=new Geo();loosePetal(petalG);street=new Street()}
// state: {door 0..1, floorLight (floor may turn white where the key light lands), castWalls (walls throw shadows), lily 0..1, petals [[x,y,z,rx,ry,rz]],
//  base, street, wallOff, tableOff, windowOff, paintShift [dx,dy,dz], smallOff}
export class Gallery{constructor(){if(!floor0)build();this.live=new Geo(30000,90000);this.lk=null}
 draws(st={},{eye,t=0}={}){const L=[],cs=!st.castWalls,PS=st.paintShift?T(st.paintShift):undefined;
  if(!st.floorOff)L.push({g:st.floorLight?floor1:floor0,id:100,noReflect:true,noShadow:true});
  if(!st.wallOff)L.push({g:shell,id:101,noShadow:true},{g:east,id:102,noShadow:cs});
  if(!st.paintOff)L.push({g:pic,m:PS,id:103,noShadow:true},{g:canvas,m:PS,id:104,noShadow:true});
  if(!st.smallOff&&!st.wallOff)L.push({g:small,id:105,noShadow:true});if(!st.windowOff)L.push({g:win,id:106,noShadow:true});
  if(!st.tableOff){L.push({g:table,id:107});const s=st.lily??0;let V=vase;if(s>.002){const k=Math.round(t*24)+s*1e3;if(k!==this.lk){bouquet(this.live.clear(),s*.05,t*2);this.lk=k}V=this.live}L.push({g:V,m:T(VASE),id:108,seed:.4});if(st.base!==false)L.push({g:base,m:T(BASE),id:109,seed:.2})}
  if(!st.doorOff)for(const k of[0,1])L.push({g:leaf,m:leafM(k,st.door??1),id:110+k,noShadow:st.leafShadow===false});
  (st.petals??[]).forEach((p,i)=>L.push({g:petalG,m:mms(T(p[0],p[1],p[2]),RY(p[4]??0),RX(p[3]??0),RZ(p[5]??0),S(p[6]??1)),id:120+i,seed:i*.3}));
  if(st.street!==false)L.push(...street.beyond());return L}}
