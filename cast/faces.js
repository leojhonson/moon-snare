// Faces are drawn, not modelled: brows, lids, irises and mouths painted with vector strokes, then laid on the head.
// Units are metres on the face. Channels: r ink (1 clean, 0 black), g eye white, b glow, a hide pen lines.
import {Pad} from '../engine/ink2d.js';
import {lerp,mix3,rng} from '../engine/math.js';
export const FB=[-.08,-.125,.08,.095]; // what the picture covers, left/bottom/right/top
export const faceUV=p=>{const x=Math.atan2(p[0],Math.max(p[2],-.02)+.022)*.0875;return[(x-FB[0])/(FB[2]-FB[0]),(FB[3]-p[1])/(FB[3]-FB[1])]};
const mir=(P,s)=>P.map(p=>[p[0]*s,p[1]]);
function eye(D,s,o){const {open=1,lookX=0,lookY=0,glow=0,man=0,angry=1,squint=0}=o;const y0=man?-.010:-.0085;
 const q=open*(1-squint*.45);
 const up=[[.0135,y0-.0062],[.0205,y0+.0022*q-.004*(1-q)],[.0300,y0+.0072*q-.0045*(1-q)],[.0405,y0+.0074*q-.0036*(1-q)],[.0500,y0+.0040-.004*(1-q)]];
 const lo=[[.0135,y0-.0062],[.0205,y0-.0082],[.0300,y0-.0084+.0010*squint],[.0405,y0-.0050],[.0500,y0+.0040-.004*(1-q)]];
 const lid=mir(up,s),low=mir(lo,s);
 if(open>.08){
  const shape=[];const N=14;const sp=(A,t)=>{const n=A.length-1,x=t*n,i=Math.min(n-1,Math.floor(x)),f=x-i,a=A[Math.max(0,i-1)],b=A[i],c=A[i+1],d=A[Math.min(n,i+2)];return[0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(3*b[k]-a[k]-3*c[k]+d[k])*f*f*f))};
  for(let i=0;i<=N;i++)shape.push(sp(lid,i/N));for(let i=N;i>=0;i--)shape.push(sp(low,i/N));
  D.fill('m'+s,shape,1,1);D.fill('g',shape,glow?0:1,1);D.fill('a',shape,1,1);
  if(glow){D.disc('b',[s*.0315,y0-.001],[.030,.013],.30,glow*.8);D.disc('b',[s*.0315,y0-.001],[.023,.0095],.55,glow*.9);D.fill('b',shape,1,glow)}
  else{const c=[s*.0315+lookX,y0-.0004+lookY],r=man?.0072:.0083;const M='m'+s;
   D.disc('r',c,r,.02,1,M);D.disc('g',c,r,0,1,M);D.disc('r',[c[0],c[1]-.001],r*.86,man?.22:.30,1,M);
   for(let k=0;k<26;k++){const a=k/26*6.283,R=r*.84;D.stroke('r',[[c[0]+Math.cos(a)*r*.4,c[1]+Math.sin(a)*r*.4],[c[0]+Math.cos(a)*R,c[1]+Math.sin(a)*R]],.0004,k%3?.10:.55,.8,M,6)}
   D.disc('r',c,r*.42,.0,1,M);D.fill('r',shape.slice(0,N+1).concat(shape.slice(0,N+1).reverse().map(p=>[p[0],p[1]-.0034])),.05,.75,M);
   D.disc('r',[c[0]+.0026,c[1]+.0026],.0017,1,1,M);D.disc('g',[c[0]+.0026,c[1]+.0026],.0017,1,1,M)}
 }
 // lid line, wing and lashes
 const wing=man?[[s*.0525,y0+.0045]]:[[s*.0565,y0+.0100]];
 D.stroke('r',lid.concat(wing),t=>(man?.0019:.0031)*Math.min(1,t*5+.25)*(1-Math.max(0,t-.72)*3.0),.0,1);
 if(!man)for(let k=0;k<7;k++){const t=.5+k*.075,i=Math.min(3,Math.floor(t*4)),f=t*4-i,a=[0,1].map(j=>lerp(lid[i][j],lid[i+1][j],f));D.stroke('r',[a,[a[0]+s*(.0016+k*.0005),a[1]+.0022],[a[0]+s*(.0038+k*.0008),a[1]+.0038+k*.0002]],u=>.0009*(1-u),.0,1,undefined,8)}
 D.stroke('r',low.slice(1),t=>.0007*(.4+t),.05,.95);
 if(!man)for(let k=0;k<5;k++){const t=.45+k*.1,i=Math.min(3,Math.floor(t*4)),f=t*4-i,a=[0,1].map(j=>lerp(low[i][j],low[i+1][j],f));D.stroke('r',[a,[a[0]+s*.0016,a[1]-.0021]],u=>.0006*(1-u),.1,.9,undefined,5)}
 // crease above the lid, shade under the brow
 D.stroke('r',mir(up,s).map((p,i)=>[p[0]+s*.0006,p[1]+.0032+.0012*(i>1?1:0)]).slice(1),t=>.0006*Math.sin(t*3.1),.25,.8);
 D.fill('r',mir([[.0125,y0-.001],[.0175,y0+.0060],[.0145,y0+.0125],[.0100,y0+.0100]],s),.62,.55);
 // brow
 const by=man?.0095:.0115,dr=angry*.0078;const B=mir([[.0092,y0+by-dr+.001],[.020,y0+by+.0035-dr*.35],[.0335,y0+by+.0085+.001*angry],[.0465,y0+by+.0098+.0012*angry],[.0575,y0+by+.0062]],s);
 D.stroke('r',B,t=>(man?.0056:.0047)*(t<.12?.5+t*4.1:1)*(1-Math.max(0,t-.5)*1.9),.0,1);
 const R=rng(s*7+31+man);for(let k=0;k<20;k++){const t=k/20,i=Math.min(3,Math.floor(t*4)),f=t*4-i,a=[0,1].map(j=>lerp(B[i][j],B[i+1][j],f));D.stroke('r',[[a[0]-s*.001,a[1]+(R()-.5)*.003],[a[0]+s*.0042,a[1]+.0024*(1-t)+(R()-.4)*.003]],u=>.0008*(1-u),.0,.9,undefined,5)}
 if(angry>.6){D.stroke('r',mir([[.0050,y0+.0080],[.0062,y0+.0015],[.0052,y0-.0035]],s),t=>.0009*Math.sin(t*3.1),.25,.8)}
}
function mouth(D,o){const{man=0,shout=0,grit=0,smile=0}=o,y=man?-.0680:-.0612,w=man?.0205:.0160;
 if(shout>.05){const h=.004+.013*shout;D.blob('r',[[-w*.95,y+.001],[-w*.4,y+.0045],[0,y+.0036],[w*.4,y+.0045],[w*.95,y+.001],[w*.62,y-h*.7],[0,y-h],[-w*.62,y-h*.7]],.0,1);D.blob('r',[[-w*.62,y+.0026],[0,y+.0022],[w*.62,y+.0026],[w*.5,y-.0012],[0,y-.0018],[-w*.5,y-.0012]],.98,1);D.blob('r',[[-w*.4,y-h*.55],[0,y-h*.42],[w*.4,y-h*.55],[w*.25,y-h*.84],[-w*.25,y-h*.84]],.45,1)}
 else if(grit>.05){D.blob('r',[[-w,y+.0010],[-w*.4,y+.0042],[w*.4,y+.0042],[w,y+.0010],[w*.6,y-.0052],[-w*.6,y-.0052]],.0,1);D.blob('r',[[-w*.82,y+.0008],[-w*.4,y+.0030],[w*.4,y+.0030],[w*.82,y+.0008],[w*.5,y-.0038],[-w*.5,y-.0038]],.97,1);D.stroke('r',[[-w*.8,y+.0002],[0,y-.0004],[w*.8,y+.0002]],.0007,.1,1);for(let k=-4;k<=4;k++)D.stroke('r',[[k*.0031,y+.003],[k*.0030,y-.0036]],.0005,.2,.9,undefined,5)}
 else{D.stroke('r',[[-w,y-.0012+smile*.002],[-w*.45,y+.0006],[0,y-.0006],[w*.45,y+.0006],[w,y-.0012+smile*.002]],t=>.0007+.0009*Math.abs(Math.cos(t*3.14))**2,.0,1);
  if(!man){D.blob('r',[[-w*.72,y+.0002],[-w*.25,y+.0044],[0,y+.0034],[w*.25,y+.0044],[w*.72,y+.0002],[0,y-.0002]],.60,.5);D.blob('r',[[-w*.6,y-.0012],[0,y-.0018],[w*.6,y-.0012],[w*.3,y-.0058],[-w*.3,y-.0058]],.80,.55)}
  D.stroke('r',[[-w*.36,y-.0080],[0,y-.0090],[w*.36,y-.0080]],t=>.0008*Math.sin(t*3.1),.3,.75)}}
function nose(D,man){const y=man?-.0445:-.0415;for(const s of[-1,1]){D.stroke('r',[[s*.0022,y-.0020],[s*.0052,y-.0010],[s*.0074,y-.0022]],t=>.0012*Math.sin(t*3.1),.05,.95);D.stroke('r',[[s*.0088,y+.0050],[s*.0105,y+.0010],[s*.0090,y-.0016]],t=>.0007*Math.sin(t*3.1),.25,.8)}
 D.stroke('r',[[.0052,y+.030],[.0046,y+.015],[.0062,y+.006]],t=>.0007*Math.sin(t*3.1),.4,.6)}
export function drawFaces(size=1024){const list=[{},{glow:1,squint:.1},{open:.02},{shout:.8,squint:.15},{man:1,angry:.8,squint:.35},{man:1,grit:1,squint:.1},{man:1,angry:.7,squint:.2,lookX:-.0075},{man:1,open:.05,shout:.9,angry:.3},{angry:.25,squint:0},{man:1,shout:.35,angry:.1,squint:-.25}];
 const w=size,h=Math.round(size*220/160);const layers=list.map(o=>{const D=new Pad(w,h,...FB);D.layer('r',1);D.layer('g',0);D.layer('b',0);D.layer('a',0);D.layer('m1',0);D.layer('m-1',0);
  for(const s of[-1,1])eye(D,s,o);nose(D,o.man);mouth(D,o);D.disc('a',[0,-.0630],[.026,.014],1,1);for(const s of[-1,1])D.disc('a',[s*.034,-.003],[.028,.022],1,1);D.disc('a',[0,-.038],[.012,.012],.5,1);
  const u=new Uint8Array(w*h*4),L=D.L;for(let i=0;i<w*h;i++){u[i*4]=L.r[i]*255;u[i*4+1]=L.g[i]*255;u[i*4+2]=L.b[i]*255;u[i*4+3]=L.a[i]*255}return u});return{w,h,layers}}
export const FACE={calm:0,blaze:1,shut:2,shout:3,thief:4,grit:5,side:6,hurt:7,soft:8,shock:9};
