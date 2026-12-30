// Two heads grown from ellipsoids and cones, welded together with smooth unions.
import {ell,cap,sm,smx,cut,rbox,mesh} from '../engine/sdf.js';
import {smooth,norm,mix3,clamp,sat,n1,lerp} from '../engine/math.js';
import {faceUV} from './faces.js';
const ab=p=>[Math.abs(p[0]),p[1],p[2]];
export function skull(p,man){const q=ab(p),k=man?1.04:1;
 let d=ell(q,[0,.034,-.014],[.0745*k,.088,.093]);
 d=sm(d,ell(q,[0,-.012,.018],[(man?.0655:.0615),.078,.0665]),.03);                      // face plane
 d=sm(d,cap(q,[(man?.047:.0425),-.048,.004],[.009,-(man?.1030:.0915),.0575],.0165,man?.0150:.0092),man?.024:.026); // jaw line
 d=sm(d,ell(q,[0,-(man?.1010:.0895),.0600],[man?.0175:.0125,.0125,.0135]),.016);  // chin
 d=sm(d,ell(q,[0,-(man?.066:.0615),.0445],[man?.032:.0285,.031,.0385]),.020);                      // muzzle
 d=sm(d,ell(q,[.036,-.026,.050],[.021,.020,.017]),.022);                       // cheek
 d=sm(d,cap(q,[0,.014,.0785],[.032,.018,.0650],man?.0085:.0058),.018);          // brow bone
 d=cut(d,ell(q,[.031,-.007,.094],[.019,.0105,.0125]),.014);                    // eye hollow
 d=sm(d,cap(q,[0,.004,.0800],[0,-.034,man?.1000:.0960],.0042,man?.0072:.0056),.011); // nose bridge
 d=sm(d,ell(q,[.0062,-.0405,.0885],[.0052,.0042,.0062]),.006);
 d=sm(d,ell(q,[0,-(man?.0635:.0575),.0805],[.0150,.0042,.0050]),.008);d=sm(d,ell(q,[0,-(man?.0715:.0650),.0790],[.0125,.0046,.0052]),.008);
 return d}
function ear(p){const q=ab(p);const a=-.35,x=q[0]-.071,y=q[1]+.004,z=q[2]+.012;const Y=y*Math.cos(a)-z*Math.sin(a),Z=y*Math.sin(a)+z*Math.cos(a);let d=ell([x,Y,Z],[0,0,0],[.0075,.031,.0185]);d=cut(d,ell([x,Y,Z],[.0075,.003,.002],[.0058,.0200,.0110]),.004);return d}
export function headMesh(man){const f=p=>sm(skull(p,man),ear(p),.006);
 // smooth cartoon light: blend real normals with those of a plain egg so shadows fall in clean shapes
 const nrm=(p,n)=>{const e=norm([p[0]/.075**2,(p[1]-.0)/.115**2,(p[2]+.01)/.09**2]);const w=.62*smooth(.02,.055,p[2])*smooth(-.115,-.085,p[1]);return norm(mix3(n,e,w))};
 return mesh(f,[-.1,-.15,-.125],[.1,.135,.12],.0036,{mat:4,uv:faceUV,nrm,ext:(p,n)=>smooth(.018,.034,p[2])*smooth(-.2,.1,n[2])})}
const zline=(y,man)=>man?lerp(-.012,.07,smooth(-.055,.068,y)):lerp(-.02,.078,smooth(-.062,.072,y));
export function hairCap(man){const tie=[0,.088,-.094];
 const f=p=>{const q=ab(p);const h=skull(p,man);const z=zline(p[1]+.004*Math.sin(p[0]*190),man)+.0045*Math.sin(q[0]*330+p[1]*160);let d=smx(h-.0085-(man?.006:.007)*smooth(-.04,.07,p[1]),p[2]-z,.006);d=Math.max(d,-(p[1]+(man?.088:.075)));if(!man){d=sm(d,ell(p,[0,.084,-.090],[.020,.018,.020]),.018)}d=Math.max(d,-(Math.min(1,1)*(ear(p)-.001)));return d};
 return mesh(f,[-.105,-.11,-.13],[.105,.145,.10],.004,{mat:5,uv:p=>{if(man)return[Math.atan2(p[0],p[2]+.02)*.09,p[1]-p[2]*.4];const d=[p[0]-tie[0],p[1]-tie[1],p[2]-tie[2]],r=Math.hypot(...d);return[Math.atan2(d[0],-d[1]*.8+d[2]*.6)*.10,r]}})}
