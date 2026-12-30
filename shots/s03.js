// 03 Something up his sleeve. A thread crawls out of the cuff, grows horns, and opens its mouth.
import * as M from '../engine/math.js';import {cam,keys} from './kit.js';import {H,P,track,step,gust} from './kitA.js';import {Geo,ribbon} from '../engine/geo.js';
import {Thief} from '../cast/thief.js';import {Dragon} from '../cast/dragon.js';import {Fx} from '../engine/fx.js';
const base={...H.stand,o:[.62,0,-1.55],yaw:-92,face:4,fR:[.0,.12,1],nR:[-1,-.18,0],eR:[-.7,-.9,-.2],hL:[.32,.86,0]};
const body=track([[0,{...base,hR:[-.05,1.20,.42],gR:.35,sR:.2}],[9,{hR:[-.05,1.45,.60],gR:.10,sR:.45,fR:[0,.22,1]},'back'],[20,{hR:[-.05,1.455,.61],gR:[.10,.16,.22,.32,.05],sR:.55,fR:[0,.10,1]}],[30,{hR:[-.05,1.44,.62],gR:[.02,.06,.16,.30,.02],sR:.75,fR:[0,.02,1]},'out'],[40,{hR:[-.04,1.425,.64],gR:[.0,.02,.12,.26,.0],sR:.85,fR:[0,-.06,1]}],[48,{hR:[-.04,1.42,.645]}]]);
const MC=[.08,1.45,-2.25],MR=.455,disc=(()=>{const g=new Geo(4000,12000),N=160,K=14;
 // a flat disc that carries the normals of a ball, so the moon shader can lay maria and craters on it
 const id=[];for(let k=0;k<=K;k++){const u=k/K;id.push([]);for(let i=0;i<=N;i++){const a=(i%N)/N*Math.PI*2,r=u*(1+(k===K?.006*M.n1((i%N)*.9):0)),x=Math.cos(a)*r,y=Math.sin(a)*r;id[k].push(g.vert([MC[0]+x*MR,MC[1]+y*MR,MC[2]],M.norm([x,y,Math.sqrt(Math.max(.0025,1-u*u))]),0,0,22,0,1))}}
 for(let k=0;k<K;k++)for(let i=0;i<N;i++){g.tri(id[k][i],id[k+1][i],id[k+1][i+1]);if(k)g.tri(id[k][i],id[k+1][i+1],id[k][i+1])}
 // brushed edge: loose strokes that follow the rim
 const R=M.rng(8);for(let k=0;k<34;k++){const a0=R()*6.28,L=.12+.35*R(),r=MR*(1+(R()-.2)*.03),P=[];for(let i=0;i<=8;i++){const a=a0+L*i/8;P.push([MC[0]+Math.cos(a)*r,MC[1]+Math.sin(a)*r,MC[2]+.01])}ribbon(g,P,u=>.0035*Math.sin(u*3.14),{mat:0,ext:r>MR?.9:.12})}
 return g})();
export default{pre:4,setup(){return{t:new Thief({wind:gust([.8,.1,0],.3)}),d:new Dragon({seed:3}),fx:new Fx(3)}},
 frame(s,f,v){step(s.t,body,f,f<9||f>24?1:2);const t=f/24,c0=s.t.cuff(),p0=M.add(c0.p,[-.02,.032,.02]);
 // the head slides up over the knuckles, then rears back and gapes
 const g=keys([[8,0],[20,.20],[34,1,'out'],[48,1]],f),hx=keys([[8,[0,.0,0]],[14,[-.10,.05,.03]],[22,[-.17,.10,.05]],[30,[-.36,.155,.05],'out'],[37,[-.30,.18,.06]],[41,[-.41,.135,.06],'snap'],[48,[-.43,.125,.06]]],f),h=M.add(p0,hx);
 const w=.018*Math.sin(t*9),path=[c0.p,p0,M.add(p0,[hx[0]*.22,hx[1]*.35+.030*g+w,.03]),M.add(p0,[hx[0]*.45,hx[1]*.35+.085*g-w,.045]),M.add(p0,[hx[0]*.74,hx[1]*.92+.055*g,.05]),h];
 const tilt=keys([[20,.25],[34,.10],[37,.35],[41,-.22,'snap'],[48,-.16]],f);
 s.d.pose({path,head:{p:h,dir:[-1,tilt,.20],up:[.1,1,.12],scale:.45},grow:g,jaw:keys([[28,.05],[36,.18],[41,1,'snap'],[48,.86]],f),thick:.55,mane:.9,wild:keys([[20,.6],[40,1.6],[48,1.1]],f)},t,1/24);
 if(!v)return{};const x=keys([[0,0],[48,1]],f,M.ease.lin),c=cam([.05-.15*x,1.38,.46-.05*x],[-.115-.10*x,1.525,-1.6],70);
 const fx=s.fx.clear();if(f>=8&&f<26)fx.splash(p0,[-1,.6,.2],f-9,{n:10,speed:.9,size:.35,life:12,seed:2});
 return{cam:c,light:{dir:[-.35,.55,.6],at:[0,1.45,-1.5],size:3,rim:[.35,.75,-.6],rimK:.95,k:.75},reflect:false,lineW:1.9,
  list:[{g:disc,id:180,noShadow:true},...s.t.draws({eye:c.eye}),...(f>=8?s.d.draws({eye:c.eye}):[]),...[].concat(fx.draws({eye:c.eye}))]}}};
