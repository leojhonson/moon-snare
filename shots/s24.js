// 24 Still on duty. One leap, the size of a person leaves her in the air, and the figurine is back.
import {M,track,gust,cam,K,DP,two} from './kitC.js';
import {Dancer} from '../cast/dancer.js';import {Gallery} from '../set/gallery.js';import {Fx} from '../engine/fx.js';import {BASE,FIG,PAINT,VASE,TABLE} from '../set/plan.js';
const {mms,T,S,add}=M,LAND=30;
const end={...DP.stand,yaw:14,hip:[0,.905,0],hipR:[-3,-10,2],spine:[-6,14,-2],neck:[-10,4,2],aL:[.17,.075,.12],aR:[-.17,.075,-.10],kL:[.25,0,1],kR:[-.3,0,1],tL:[24,0],tR:[-34,0],hL:[.34,.98,.10],gL:.3,sL:.25,hR:[-.46,1.06,-.02],sw:[-.80,-.55,.10],eR:[-.9,.1,-.6],look:null,lookW:0,face:0};
const P=track([
 [-4,{...end,yaw:-60,hip:[0,.56,-.02],hipR:[34,0,0],spine:[16,0,0],neck:[-30,0,0],aL:[.12,.075,.18],aR:[-.13,.075,-.12],hL:[.36,.72,-.36],hR:[-.44,.80,-.36],sw:[-.4,-.1,-.9]}],
 [1,{hip:[0,.52,-.03]},'out'],
 [6,{yaw:-52,hip:[0,.98,.06],hipR:[16,-10,0],spine:[-4,10,0],neck:[-14,0,0],aL:[.09,.52,.30],kL:[.1,1,1],tL:[0,30],aR:[-.10,.12,-.40],tR:[-4,74],hL:[.34,1.52,.30],eL:[.8,-.2,-.2],gL:.1,sL:.4,hR:[-.50,1.06,-.42],sw:[-.35,-.05,-.93]},'in'],
 [16,{yaw:-10,hipR:[4,10,6],spine:[-10,8,4],aL:[.10,.50,.14],aR:[-.10,.26,-.26],tR:[-4,60],hL:[.50,1.46,.10],hR:[-.54,1.12,-.30]},'out'],
 [LAND-2,{yaw:50,hipR:[0,4,0],spine:[-4,0,0],aL:[.10,.16,.12],tL:[8,30],aR:[-.12,.10,-.08],tR:[-20,36],hL:[.46,1.16,.12],hR:[-.46,1.06,-.16]},'io'],
 [LAND+2,{...end,hip:[0,.87,0],hipR:[6,6,0],spine:[2,-6,0]},'out'],
 [LAND+10,end,'io']]);
export default{pre:6,setup(){return{d:new Dancer({wind:gust([0,0,0],.2)}),set:new Gallery(),fx:new Fx(24)}},
 frame(s,f,on){const g=f<LAND+4?f:two(f);s.d.wind=f<LAND?gust([1.0,-.3,.5],.4):gust([-1.5,.25,-.7],.12);
  if(f<LAND+4||(f%2===0&&f<=52))s.d.pose(P(g),g/24,f<=LAND+4?1/24:2/24);if(!on)return{};
  const A=[-1.30,0,-.66],B=[BASE[0],BASE[1],BASE[2]],k=K([[3,1,'lin'],[14,FIG,'io']],f);
  // feet: up and over, then a light drop onto the disc
  const x=K([[1,A[0],'lin'],[16,-2.36,'out'],[LAND,B[0],'io']],f),z=K([[1,A[2],'lin'],[16,-1.40,'out'],[LAND,B[2],'io']],f),y=f<=1?0:K([[1,.95,'lin'],[13,1.27,'io'],[18,1.24,'io'],[LAND,B[1]+.95*FIG,'in']],f)-.95*k;
  const m=mms(T(x,y,z),S(k));
  const FW=[.45,0,-.893],RT=[.893,0,.45],at=(d,y,r=0)=>[BASE[0]-FW[0]*d+.893*r,y,BASE[2]-FW[2]*d+.45*r];
  const e=K([[0,at(1.66,1.02)],[LAND,at(1.30,.985),'io'],[58,at(1.02,.955),'io']],f),a=K([[0,[-2.06,1.02,-1.35]],[5,[-2.06,1.16,-1.36],'io'],[17,[-2.42,1.06,-1.55],'io'],[LAND,[-2.475,.965,-1.54],'io'],[58,[-2.468,.930,-1.534],'io']],f),mmL=K([[0,17],[6,17],[18,33,'io'],[LAND,46],[58,66]],f),c=cam(e,a,mmL);
  // multiplane: the painting is a cel far behind her, so the moon can always stand clear of her face
  const sx=K([[0,-.10],[2,-.09],[9,.44,'io'],[18,.42],[LAND,.52,'io'],[58,.575,'io']],f),sy=K([[0,-.02],[18,.02,'io'],[LAND,.10],[58,.13,'io']],f),sz=K([[0,.36],[18,.50,'io'],[LAND,.62],[58,.68,'io']],f);
  const fw=M.norm(M.sub(a,e)),rt=M.norm(M.cross(fw,[0,1,0])),up=M.cross(rt,fw),hh=Math.tan(c.fov/2),DP_=5.2,pc=add(e,add(M.mul(fw,DP_),add(M.mul(rt,sx*DP_*hh*16/9),M.mul(up,sy*DP_*hh)))),ps=sz*DP_*hh/1.22;
  const pm=mms(T(pc),M.RY(Math.atan2(-fw[0],-fw[2])-.30),S(ps),T(M.mul(PAINT.c,-1)));
  const lk=M.smooth(4,26,f),lm=mms(T(M.mix3(VASE,[-2.775,TABLE.top,-1.600],lk)),S(M.lerp(1,.50,lk)));
  const pf=Math.min(1,Math.max(0,(f-28)/32)),pt=[M.lerp(-2.66,-2.440,pf)+.030*Math.sin(pf*7)*(1-pf),M.lerp(1.09,.811,pf**1.1),M.lerp(-1.50,-1.475,pf)+.02*Math.sin(pf*9)*(1-pf),-1.1+(1-pf)*(1.5+.7*Math.sin(pf*8)),.9+2.1*pf,.30*(1-pf)*Math.cos(pf*7),.50];
  const c0=[x,y+.95*k,z];s.fx.clear();if(f>=5&&f<LAND){s.fx.splash(c0,[1,.2,.3],f-8,{n:46,speed:1.8,spread:1.3,size:.55,life:14,grav:1.5});s.fx.swirl(c0,[.2,1,0],.10+.5*k,f,{n:4,h:.7*k+.05,turns:.7,w:.010*k+.0012,ink:1.1*(1-M.smooth(18,28,f))})}
  if(f>=LAND)s.fx.ring([B[0],B[1]+.004,B[2]],[0,1,0],.03+.012*(f-LAND),{w:.0035*Math.max(0,1-(f-LAND)/9),ink:1.1});
  const set=s.set.draws({door:1,lily:.12*(1-M.smooth(34,56,f)),petals:f>=28?[pt]:[],wallOff:true,smallOff:true,windowOff:true,doorOff:true,street:false},{eye:c.eye,t:Math.min(f,58)/24}).map(d=>d.id===103||d.id===104?{...d,m:pm}:d.id===108?{...d,m:lm}:d);
  const fin=M.smooth(16,LAND,f);
  return{list:[...set,...s.d.draws({eye:c.eye,m,tone:.06*fin,glaze:K([[4,.26],[9,.34],[18,.8],[LAND,1]],f),flash:K([[5,0],[9,.85],[13,.85],[19,0]],f)}).map(d=>f>=16?(d.id===13?{...d,glaze:0}:{...d,extra:1.5}):d),...s.fx.draws({eye:c.eye})],cam:c,light:{dir:M.norm(M.mix3([-.5,.6,.8],[.10,.55,.85],fin)),at:[-2.6,1,-1.5],size:f<14?3.2:2.4,rim:[.8,.4,-.6],rimK:1.2,k:1},reflect:f<16,moon:1,lineW:K([[0,1.3],[20,1.2]],f),boil:f>=60?2.1:Math.floor(f/2)*.137}}};
