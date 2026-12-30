// 04 Two white sparks. The glass rings, the little porcelain swordswoman opens her eyes.
import * as M from '../engine/math.js';import {cam,keys} from './kit.js';import {FIGP,FIGM,P,step,gust,track} from './kitA.js';
import {BASE,PAINT} from '../set/plan.js';import {Dancer} from '../cast/dancer.js';import {Gallery} from '../set/gallery.js';import {Fx} from '../engine/fx.js';
const SH=[3.0,-.98,-2.2];
export default{pre:2,setup(){return{d:new Dancer({wind:gust([-.35,.1,0],.06)}),g:new Gallery(),fx:new Fx(4)}},
 frame(s,f,v){const macro=f>=18,face=f<13?0:f<22?1:f<24?2:f<26?0:1;
 const fig={...FIGP,yaw:28,neck:[-16,14,3],face};s.d.wind=gust(macro&&f>=26?[-1.5,.5,.5]:[-.35,.1,0],macro&&f>=26?.6:.05);s.d.pose(fig,f/24+3,1/24);if(!v)return{};
 const fx=s.fx.clear();
 if(!macro){const w=p=>M.tp(FIGM,p),u=M.ease.io(M.sat(f/12)),x=f/18,c=cam([-3.36+.05*x,.885,-.93+.03*x],[-2.56+.03*x,.945,-1.50],64);
  const gl=w(s.d.mid(M.lerp(.78,.12,u)));if(f<13)fx.burst(gl,1.5,{r:.030+.014*M.n1(f*1.7),n:9,seed:1});
  if(f>=13){const e=w(M.tp(s.d.j.hd,[0,-.004,.10]));fx.burst(e,Math.min(3,(f-13)*.8),{r:.05+.02*(f-13)/4,n:16,seed:2});}
  const G=s.g.draws({paintShift:SH,wallOff:true,smallOff:true,doorOff:true,lily:.1,street:false},{eye:c.eye,t:f/24}).map(d=>d.id===108?{...d,m:M.mms(M.T(-2.86,.68,-1.56),M.RY(2.6),M.S(.52))}:d.id===103||d.id===104?{...d,m:M.mms(M.T(2.7,1.22,-4.55),M.RY(-.72),M.T(-PAINT.c[0],-PAINT.c[1],-PAINT.c[2]))}:d);
  return{cam:c,light:{dir:[-.55,.55,.75],at:[-2.6,1,-1.5],size:2.4,rim:[.8,.45,-.5],rimK:1.1,k:1},reflect:false,lineW:1.7,list:[...G,...s.d.draws({eye:c.eye,m:FIGM,glaze:1}).map(d=>d.id===13?{...d,glaze:0}:{...d,extra:1.5,tone:.06}),...[].concat(fx.draws({eye:c.eye}))]}}
 // macro: same figure, full size, nothing else in the world
 const hd=s.d.j.hd,L=p=>M.tp(hd,p),k=f-18,sh=f>=32?.0022*Math.exp(-(f-32)/4):f>=26?.0007:0,z=.415-.0011*k-(f>=26?.012*M.ease.out3(M.sat((f-26)/4)):0);
 const eye=M.add(L([.012,.004,.08+z]),[sh*M.n1(f*2.3),sh*M.n1(f*2.7+9),0]),at=L([.002+sh*2*M.n1(f*3.1),.001,.08]),c={eye,at,up:M.norm(M.td(hd,[-.02,1,0])),fov:cam([0,0,1],[0,0,0],88).fov,near:.05};
 if(f>=26){const q=Math.floor((f-26)/2),pw=f<29?1:.75;for(const sd of[1,-1]){const a=L([sd*.044,-.006,.080]);const far=.07+.05*M.ease.out(M.sat((f-25)/5));
   for(let b=0;b<3;b++){const an=[-.18,.35,.05][b]+.35*M.n1(q*3.1+b*7+sd);fx.bolt(a,L([sd*(.036+far*(b==2?.7:1)),-.005+far*an,.085-.02*b]),q*7+b*3+(sd>0?1:40),{forks:3,w:(b?.0007:.0013)*pw,age:2,life:9,jag:.17})}}
  }
 return{cam:c,light:{dir:M.norm(M.sub(L([-.4,.55,1]),L([0,0,0]))),at:L([0,0,0]),size:.6,rim:M.norm(M.sub(L([.8,.5,-.3]),L([0,0,0]))),rimK:1,k:f<22||f>=26?.82:.6,shadow:false},reflect:false,lineW:2.3,invert:f===26||f===32,list:[...s.d.draws({eye,glaze:1,hairLift:M.mul(M.norm(M.sub(eye,L([0,0,.08]))),.012)}).map(d=>d.id===13?{...d,glaze:0}:{...d,extra:4.6}),...[].concat(fx.draws({eye}))]}}};
