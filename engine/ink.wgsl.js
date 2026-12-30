// The whole look lives here: every surface is black, white and a few greys, broken up by brush strokes,
// then a second pass draws the pen lines on top.
export const COMMON=/* wgsl */`
struct Frame{ vp:mat4x4f, lvp:mat4x4f, eye:vec4f, right:vec4f, up:vec4f, fwd:vec4f,
 key:vec4f,   // xyz direction to light (w=0) or position (w=1)
 rim:vec4f,   // xyz direction to the rim light, w strength
 a:vec4f,     // boil seed, pixel angle, mirror(1/-1), use reflection
 b:vec4f,     // moon in painting 0..1, ripple radius, room light 0..1, key strength
 c:vec4f,     // speed lines: type(0 none 1 radial 2 straight), amount, x/angle, y
 d:vec4f,     // line width, invert, shadow on, time in seconds
 e:vec4f };   // target size xy, supersample, spare
struct Inst{ m:mat4x4f, p:vec4f, q:vec4f }; // p: object id, glaze, tone shift, line scale | q: face expression, face extra, seed, dissolve
fn h21(p:vec2f)->f32{var q=fract(vec3f(p.xyx)*vec3f(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
fn h22(p:vec2f)->vec2f{return vec2f(h21(p),h21(p+vec2f(37.3,91.7)));}
fn vn(p:vec2f)->f32{let i=floor(p);let f=p-i;let u=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2f(1,0)),u.x),mix(h21(i+vec2f(0,1)),h21(i+vec2f(1,1)),u.x),u.y);}
fn fbm(p:vec2f)->f32{return vn(p)*.5+vn(p*2.03+7.1)*.28+vn(p*4.1+3.3)*.15+vn(p*8.3)*.07;}
fn cracks(p:vec2f)->f32{let i=floor(p);let f=p-i;var a=9.;var b=9.;for(var y=-1;y<=1;y++){for(var x=-1;x<=1;x++){let g=vec2f(f32(x),f32(y));let d=length(g+h22(i+g)*.9-f);if(d<a){b=a;a=d;}else if(d<b){b=d;}}}return b-a;}
`;
export const MAIN=COMMON+/* wgsl */`
@group(0) @binding(0) var<uniform> F:Frame;
@group(0) @binding(1) var<storage,read> I:array<Inst>;
@group(0) @binding(2) var shTex:texture_depth_2d;
@group(0) @binding(3) var reTex:texture_2d<f32>;
@group(0) @binding(4) var smp:sampler;
@group(0) @binding(5) var faceTex:texture_2d_array<f32>;
struct V{@builtin(position) cp:vec4f,@location(0) w:vec3f,@location(1) n:vec3f,@location(2) uv:vec2f,@location(3) @interpolate(flat) mat:f32,@location(4) @interpolate(flat) part:f32,@location(5) ext:f32,@location(6) @interpolate(flat) id:u32,@location(7) o:vec3f};
@vertex fn vs(@location(0) p:vec3f,@location(1) n:vec3f,@location(2) uv:vec2f,@location(3) mpe:vec3f,@builtin(instance_index) id:u32)->V{
 var v:V;let m=I[id].m;var w=(m*vec4f(p,1.)).xyz;var nn=normalize((m*vec4f(n,0.)).xyz);w.y*=F.a.z;nn.y*=F.a.z;
 v.cp=F.vp*vec4f(w,1.);v.w=w;v.n=nn;v.uv=uv;v.mat=mpe.x;v.part=mpe.y;v.ext=mpe.z;v.id=id;v.o=p;return v;}
@vertex fn vsh(@location(0) p:vec3f,@builtin(instance_index) id:u32)->@builtin(position) vec4f{return F.lvp*(I[id].m*vec4f(p,1.));}
struct O{@location(0) c:vec4f,@location(1) g:vec4f};
fn st1(uv:vec2f,s:f32)->f32{return vn(uv*vec2f(1.,.06)+s)*.62+vn(uv*vec2f(2.3,.11)+s*1.7)*.38;}
// dry brush: strokes keep the same width on screen however close the camera is
fn stroke(uv:vec2f,px:f32,s:f32,wide:f32)->f32{let l=log2(1./(px*wide));let f=floor(l);let a=exp2(f);return mix(st1(uv*a,s+f),st1(uv*a*2.,s+f+1.),l-f);}
fn sat1(x:f32)->f32{return clamp(x,0.,1.);}
fn step3(x:f32,a:f32)->f32{return smoothstep(a-.035,a+.035,x);}
fn shadow(w:vec3f,n:vec3f,nz:f32)->f32{if(F.d.z<.5){return 1.;}var pw=w;pw.y*=F.a.z;var q=F.lvp*vec4f(pw+n*vec3f(1.,F.a.z,1.)*.012,1.);if(q.w<=0.){return 1.;}q=q/q.w;let u=q.xy*vec2f(.5,-.5)+.5;if(any(u<vec2f(0.))||any(u>vec2f(1.))){return 1.;}
 let D=vec2f(textureDimensions(shTex));var s=0.;for(var i=0;i<4;i++){let o=vec2f(f32(i&1),f32(i>>1))-.5+(nz-.5)*1.4;let c=vec2i(clamp(u*D+o*1.3,vec2f(0.),D-1.));s+=select(0.,1.,textureLoad(shTex,c,0)>q.z-.0012);}return s*.25;}
fn craters(p:vec2f)->f32{ // p in the unit disc
 var t=.97;let a=fbm(p*2.2+3.1);t-=smoothstep(.5,.66,a)*.2;let b=fbm(p*5.+11.);t-=smoothstep(.56,.7,b)*.09;let c=cracks(p*4.+2.);t-=(1.-smoothstep(.0,.05,c))*.0;t-=smoothstep(.8,1.,length(p))*.08*vn(p*9.);return t;}
fn crackD(p:vec2f)->f32{ // like cracks(), but the width stays even where two cells sit close together
 let i=floor(p);let f=p-i;var a=9.;var b=9.;var pa=vec2f(0.);var pb=vec2f(0.);for(var y=-1;y<=1;y++){for(var x=-1;x<=1;x++){let g=vec2f(f32(x),f32(y));let q=g+h22(i+g)*.9;let d=length(q-f);if(d<a){b=a;pb=pa;a=d;pa=q;}else if(d<b){b=d;pb=q;}}}return (b*b-a*a)/(2.*max(length(pa-pb),.02));}
fn pits(p:vec2f)->f32{ // small craters for a moon seen up close: lit lip on one side, inked shadow on the other
 var o=0.;for(var k=0;k<3;k++){let S=select(select(12.,5.6,k==1),2.5,k==0);let has=select(select(.20,.34,k==1),.42,k==0);let q=p*S+vec2f(f32(k)*5.3,2.1);let i=floor(q);for(var y=-1;y<=1;y++){for(var x=-1;x<=1;x++){let c=i+vec2f(f32(x),f32(y));let h=h22(c+3.7);if(h.x>has){continue;}let e=q-c-.2-.6*h;let R=.13+.25*h.y*h.y;let d=length(e)*(1.+.07*(vn(p*S*5.+h*9.)-.5));let sd=dot(e/max(d,.001),vec2f(-.6,.8));
  let inn=1.-smoothstep(R*.94,R,d);o-=inn*smoothstep(R*(.95-.5*max(sd,0.)),R,d)*smoothstep(-.1,.7,sd)*.40;o-=inn*.06;let lip=(1.-smoothstep(.0,.2,abs(d/R-1.09)));o+=lip*.12;}}}
 return o;}
fn ridge(x:f32)->f32{let k=abs(x+.04);var y=.66*exp(-k*1.9)-.12;y+=(fbm(vec2f(x*5.+4.,1.))-.5)*.17+(vn(vec2f(x*23.,3.))-.5)*.05;return y;}
fn painting(uv:vec2f)->vec2f{ // uv -1..1 inside the canvas, returns tone, glow
 var t=.012;var gl=0.;let c=uv-vec2f(.0,.2);let r=length(c);let R=.56;
 let sw=vn(vec2f(atan2(c.y,c.x)*5.+r*3.,r*26.));t+=smoothstep(.72,.95,sw)*.16*smoothstep(1.4,.6,r);
 if(F.b.y>0.){let q=abs(r-F.b.y);t=max(t,(1.-smoothstep(.0,.09,q))*smoothstep(.35,.6,vn(vec2f(atan2(c.y,c.x)*14.,r*9.)+F.a.x))*.95);}
 let on=F.b.x;if(on>.001){let e=r+(vn(c*17.)-.5)*.012;if(e<R*on){t=craters(c/R);gl=.75;}else if(r<R*on+.09){t=max(t,smoothstep(R*on+.09,R*on,r)*.25*step(.45,vn(c*60.)));}}
 else{let e=abs(r-R);t=max(t,(1.-smoothstep(.0,.015,e))*.22*step(.55,vn(c*30.)));}
 let y=uv.y+.62;let h=ridge(uv.x);if(y<h){let d=h-y;let sg=sign(uv.x+.04);let q0=uv*vec2f(5.,6.5)+vec2f(d*3.*sg,0.);let ci=floor(q0);var bd=9.;var bc=vec2f(0.);for(var yy=-1;yy<=1;yy++){for(var xx=-1;xx<=1;xx++){let g=ci+vec2f(f32(xx),f32(yy));let dd=length((g+h22(g)-q0)*vec2f(1.,.55));if(dd<bd){bd=dd;bc=g;}}}
  let hh=h21(bc+5.);let an=mix(.25,1.05,hh)*select(sg,-sg,hh>.68);let sl=stroke(vec2f(uv.x*cos(an)+uv.y*sin(an),-uv.x*sin(an)+uv.y*cos(an))*2.2,.006,floor(hh*9.),1.7)+(h21(bc)-.5)*.34;
  let side=step(-.03,uv.x+(fbm(vec2f(d*6.,5.))-.5)*.34);
  t=mix(select(.02,.93,sl>.33+d*.40),select(.015,.8,sl>.66+d*.35),side);gl=0.;if(d<.012){t=.95;}}
 return vec2f(t,gl);}
fn brk(n:vec3f,L:vec3f,R:vec3f,uv:vec2f,s:f32,K:f32)->f32{let w=dot(n,R)*.36*min(F.rim.w,1.4)+dot(n,L)*.24*K+.50+(vn(uv*vec2f(34.,5.)+s)-.5)*.75+(vn(uv*vec2f(9.,17.)+s)-.5)*.35;return smoothstep(.20,.62,w)*.98;}
@fragment fn fs(v:V,@builtin(front_facing) ff:bool)->O{
 let P=I[v.id].p;let Q=I[v.id].q;let toE=F.eye.xyz-v.w;let dist=length(toE);let E=toE/dist;var n=normalize(v.n);if(dot(n,E)<0.){n=-n;}
 let px=dist*F.a.y;let m=i32(v.mat+.5);let boil=F.a.x;var uv=v.uv;
 var L=F.key.xyz;if(F.key.w>.5){L=normalize(F.key.xyz-v.w*vec3f(1.,F.a.z,1.));}L.y*=F.a.z;
 let s=stroke(uv+vec2f(0.,Q.z*3.7),px,boil*.0+Q.z,5.);let s2=stroke(uv*1.3+9.,px,3.+Q.z,3.);
 let nl=dot(n,L);let nv=max(dot(n,E),0.);let R=normalize(F.rim.xyz*vec3f(1.,F.a.z,1.));
 var sh=1.;if(m!=0&&m!=17&&m!=18&&m!=21&&m!=8){sh=shadow(v.w,n,s2);}
 var t=0.;var line=1.;var lt=0.;var gl=0.;let K=F.b.w;let amb=F.b.z;
 let lit=(nl*.5+.5)*mix(.55,1.,sh)*K+max(dot(n,R),0.)*F.rim.w*.35;
 let H=normalize(L+E);let sp=pow(max(dot(n,H),0.),24.)*sh*K;let fr=pow(1.-nv,2.5);
 let rm=fr*(max(dot(n,R)*.6+.4,0.)*F.rim.w+.25*K);
 switch(m){
 case 0:{t=v.ext;line=0.;}
 case 1:{ // white cloth. ext carries the fold depth
  let k=lit+(s-.5)*.34-v.ext*.62;t=mix(.10,.30,step3(k,.22));t=mix(t,.62,step3(k,.40));t=mix(t,.95,step3(k,.56));
  let c1=vn(vec2f(uv.x*21.+Q.z*5.,uv.y*2.6+3.));let w1=smoothstep(.30,.75,vn(vec2f(uv.x*13.+9.,uv.y*5.5+Q.z)));if(abs(c1-.5)<.024*w1+px*1.0*w1&&w1>.05){t=min(t,.04);}}
 case 2:{ // black cloth: a few brushed lights on the folds, and a rim that breaks up like a dry brush
  let k=rm*1.05+sp*.42+max(nl*sh,0.)*.34*K+v.ext*.42+(s-.5)*.74;t=mix(.012,.11,step3(k,.42));t=mix(t,.34,step3(k,.60));t=mix(t,.86,step3(k,.77));lt=1.;line=brk(n,L,R,uv,Q.z,K);}
 case 3:{ // skin
  let k=lit+(s2-.5)*.14;t=mix(.40,.68,step3(k,.32));t=mix(t,.95,step3(k,.48));line=.72;}
 case 4:{ // face: soft shading plus the drawn features
  let k=lit+(s2-.5)*.08;t=mix(.46,.72,step3(k,.27));t=mix(t,.95,step3(k,.43));line=.8;
  if(v.ext>.01){let f0=textureSampleLevel(faceTex,smp,uv,i32(Q.x+.5),0.);let ink=mix(1.,f0.r,v.ext);let wh=f0.g*v.ext;t=mix(t,.97,wh);t=min(t,ink*1.02);t=max(t,0.012);gl=f0.b*v.ext;t=max(t,smoothstep(.93,.99,gl)*step(.4,ink));line*=1.-smoothstep(.2,.6,f0.a*v.ext);}}
 case 5:{ // hair: ink black with white strand lines
  let a=stroke(uv,px,Q.z+2.,3.2);let w2=vn(vec2f(uv.x*40.+3.,uv.y*7.));let band=smoothstep(.25,.95,sp*1.2+rm*.7+max(dot(n,R),0.)*F.rim.w*.28+v.ext*.5);
  let k=a+band*.36+(w2-.5)*.14;t=mix(.01,.3,step3(k,.72));t=mix(t,.95,step3(k,.80));lt=1.;line=.35+.6*smoothstep(.35,.65,vn(vec2f(uv.x*30.+Q.z,uv.y*9.)));}
 case 6:{ // steel. uv.x across the blade -1..1, uv.y along
  let g=vn(vec2f(uv.y*2.2-dot(E,vec3f(1.,.6,.3))*2.5,3.));let ha=uv.x+(vn(vec2f(uv.y*38.,1.))-.5)*.22;t=select(select(.3,.62,g>.45),.99,ha>.08);if(abs(ha-.08)<.07){t=.08;}t=mix(t,1.,step(.68,g)*step(-.8,uv.x));gl=.18*step(.68,g);lt=1.;}
 case 7:{ // boot leather
  let k=rm*.9+sp*1.5+(s-.5)*.55+v.ext*.5;t=mix(.012,.2,step3(k,.45));t=mix(t,.9,step3(k,.72));lt=1.;line=max(brk(n,L,R,uv,Q.z,K),.3);}
 case 8:{ // dragon hide and mane: paper white, grey wash and black gaps between strokes. ext = shade
  let a=stroke(uv,px,Q.z+boil*.35,5.);let a2=stroke(uv*.8+4.,px,Q.z+7.,2.2);let k=.86-v.ext*.62+(nv-.5)*.30+(a-.5)*.80+(a2-.5)*.22;t=mix(.015,.40,step3(k,.30));t=mix(t,.68,step3(k,.42));t=mix(t,.97,step3(k,.52));gl=.12*step(.9,t);{let vh=px*F.e.y;line=.68*(1.-.55*smoothstep(1.3,3.,vh));}}
 case 9:{ // floor
  let q=v.w.zx;let pl=q.y/.15;let row=floor(pl);let jx=(q.x+h21(vec2f(row,3.))*2.3)/1.7;let e=min(fract(pl),1.-fract(pl))*.15;let ej=min(fract(jx),1.-fract(jx))*1.7;
  let g=stroke(vec2f(q.y,q.x*.6),px,row*.37,5.);t=.012+step3(g,.86)*.06*amb;if(min(e,ej)<max(.0022,px*.7)){t=.10*amb;}
  let dl=max(dot(vec3f(0.,1.,0.),L),0.);t=max(t,step3(sh*dl*K*2.6*v.ext+(g-.5)*.5,.55)*.93*step(.001,v.ext));
  if(F.a.w>.5){let sc=v.cp.xy/F.e.xy;let far=clamp(1.4-dist*.05,.3,1.);var a=0.;let wob=(vn(vec2f(q.x*13.+row*7.,q.y*2.))-.5);for(var i=0;i<5;i++){let j=h21(vec2f(floor(v.cp.x*.5/F.e.z),f32(i)*7.+row));let o=vec2f(wob*.006,(j-.5)*.05*far);a+=textureSampleLevel(reTex,smp,sc+o,0.).r;}a*=.2;let b=vn(vec2f(q.x*46.,q.y*3.+row*5.));let k=a*1.05+(b-.5)*.5;let r=mix(0.,.2,step3(k,.3))+step3(k,.55)*.22+step3(k,.78)*.4;t=max(t,r*(.45+.55*fr+.2));}
  // the painted moon lays a broken path of light on the boards, always toward the viewer
  if(F.b.x>.01&&v.ext<.5){let A=F.eye.xz;let B=vec2f(-.3,-2.3)-A;let l=length(B);let dr=B/l;let r=v.w.xz-A;let a=dot(r,dr)/l;let d=abs(dot(r,vec2f(-dr.y,dr.x)));let wd=mix(.62,.34,a);let k=smoothstep(.08,.45,a)*smoothstep(1.0,.68,a)*(1.-smoothstep(wd*.15,wd*1.25,d));let br=vn(vec2f(v.w.x*92.,v.w.z*2.6+row))*.55+vn(vec2f(v.w.x*37.+3.,v.w.z*4.5))*.45;t=max(t,F.b.x*amb*max(step3(k*.95+(br-.5)*1.6,.86)*.86,step3(k+(br-.5)*1.5,.62)*.24));}
  line=.0;lt=1.;}
 case 10:{ // dark panelled wall. ext marks the raised mouldings
  let g=stroke(uv.yx,px,1.,7.);let g2=vn(uv*3.);t=.010+step3(g+g2*.12,.9)*.07*amb;let k=max(nl*sh,0.)*K*v.ext;t=max(t,step3(k+(g-.5)*.6,.62)*.5);if(v.ext>.4){t=max(t,step3(g+.05,.78)*.15*amb);}lt=1.;line=.27;}
 case 11:{let q=painting(uv);t=q.x;gl=q.y;line=0.;}
 case 12:{ // picture frame, dark timber
  let k=rm*.4+sp+max(nl*sh,0.)*.4*K+(s-.5)*.75+v.ext;t=mix(.015,.2,step3(k,.4));t=mix(t,.75,step3(k,.62));lt=1.;}
 case 13:{ // glazed porcelain
  let k=lit+(s2-.5)*.1;t=mix(.4,.72,step3(k,.26));t=mix(t,.97,step3(k,.44));let cw=uv+(vec2f(vn(uv*60.),vn(uv*60.+8.))-.5)*.012;let c=cracks(cw*38.);let c2=cracks(cw*95.+5.);t=min(t,mix(.28,1.,smoothstep(.015,.045,c)));t=min(t,mix(.70,1.,smoothstep(.0,.05,c2)));t=max(t,step3(sp,.6));}
 case 14:{ // white door panels
  let k=v.ext+(nl*.5+.5)*.35*K+(s-.5)*.22;t=mix(.12,.5,step3(k,.45));t=mix(t,.97,step3(k,.62));gl=.12*step(.9,t);}
 case 15:{ // petals. ext: 1 at the throat
  let a=stroke(uv,px,Q.z,3.);let k=lit*1.25-v.ext*.42+(a-.5)*.42;t=mix(.16,.58,step3(k,.24));t=mix(t,.97,step3(k,.40));let au=abs(uv.x);if(au<.0007+px*.35){t=min(t,.12+.5*step(.62,vn(vec2f(uv.y*90.,Q.z))));}
  let q=uv*vec2f(210.,150.);let i=floor(q);let r=length(fract(q)-.5-(h22(i)-.5)*.5);if(v.ext>.12&&v.ext<.75&&h21(i+3.)<.40*v.ext+.05&&r<.24){t=.05;}
  let ve=abs(fract(uv.x*240.+(vn(uv*60.)-.5)*.5)-.5);if(ve<.07&&au>.003&&vn(uv*vec2f(300.,45.))>.60){t=min(t,.42);}}
 case 16:{ // night window: pale sky, black branches, leaves in clumps
  t=.93-.25*step(.55,fbm(uv*1.3+4.));var br=1e3;for(var i=0;i<5;i++){let fi=f32(i);let sl=mix(-1.1,1.2,h21(vec2f(fi,2.)));let x0=mix(-1.4,1.2,h21(vec2f(fi,5.)));let y=uv.y+1.4;let x=x0+sl*y*.42+(vn(vec2f(y*1.7,fi*9.))-.5)*.5;br=min(br,abs(uv.x-x)-mix(.030,.004,sat1(y/2.9)));let y2=uv.x*(.6+.3*fi)-.9+fi*.62+(vn(vec2f(uv.x*2.3,fi*5.+1.))-.5)*.4;br=min(br,abs(uv.y-y2)-.007);}
  if(br<0.){t=.02;}let g=fbm(uv*2.1+2.);let lf=vn(uv*vec2f(17.,13.)+g*4.);let l2=vn(uv*vec2f(31.,25.)+7.);if(g+lf*.22+l2*.10-abs(uv.y)*.03>.74){t=.03;}gl=.22*step(.6,t);line=.6;lt=1.;}
 case 17:{ // white brush mark: bristle streaks, dry edges, dies out as ext falls
  let e=abs(uv.x);let a=vn(vec2f(uv.x*6.+Q.z*7.+3.,uv.y*1.3+Q.z))*.5+vn(vec2f(uv.x*15.+9.,uv.y*2.6+Q.z*3.))*.32+vn(vec2f(uv.x*31.,uv.y*9.))*.18;if(a+v.ext*1.05-1.12-.48*e*e<0.){discard;}t=.98;gl=.45;line=0.;}
 case 18:{ // black brush mark: bristle streaks, dry edges, dies out as ext falls
  let e=abs(uv.x);let a=vn(vec2f(uv.x*6.+Q.z*7.+3.,uv.y*1.3+Q.z))*.5+vn(vec2f(uv.x*15.+9.,uv.y*2.6+Q.z*3.))*.32+vn(vec2f(uv.x*31.,uv.y*9.))*.18;if(a+v.ext*1.05-1.12-.48*e*e<0.){discard;}t=.01;line=0.;}
 case 19:{ // wet cobbles. uv = world xz
  let c=vec2f(uv.x/.21+.5*floor(uv.y/.13)%2.,uv.y/.13);let i=floor(c);let f=abs(fract(c)-.5);let ed=max(f.x*.21,f.y*.13);let r=h21(i);let g=stroke(uv,px,r,5.);t=.02+step3(g+r*.14,.88)*.18;
  if(F.a.w>.5){let sc=v.cp.xy/F.e.xy;var a=0.;for(var k=0;k<5;k++){let j=h21(i+f32(k)*3.1);a+=textureSampleLevel(reTex,smp,sc+vec2f((r-.5)*.012,(j-.5)*.07),0.).r;}a*=.2;t=max(t,step3(a+(g-.5)*.4+(r-.5)*.3,.45)*.72);}
  let dl=max(L.y*F.a.z,0.);t=max(t,step3(sh*dl*K*2.4*v.ext+(g-.5)*.6+(r-.5)*.25,.55)*.92*step(.001,v.ext));
  if(.5-max(f.x,f.y)<.07){t=min(t,.015);}line=0.;}
 case 20:{ // stone facade. ext = tone
  let g=stroke(uv,px,4.,6.);let k=v.ext+max(nl*sh,0.)*.5*K+(g-.5)*.55;t=mix(.012,.12,step3(k,.35));t=mix(t,.42,step3(k,.6));t=mix(t,.9,step3(k,.85));lt=1.;line=.7;}
 case 21:{t=1.;gl=max(v.ext,.2);line=0.;}
 case 22:{ // the pearl
  let q=vec2f(dot(n,F.right.xyz),dot(n,F.up.xyz));t=craters(q*.95+vec2f(.1,.02));t=mix(t,.8,step3(.35-nv+(s2-.5)*.1,.2));gl=.8;line=.4;if(v.ext>.5){let w=q+.03*vec2f(fbm(q*7.),fbm(q*7.+9.));let m=smoothstep(.47,.56,fbm(w*2.6+1.7));t=.97-m*.26*(.75+.5*vn(w*vec2f(9.,34.)))-.12*smoothstep(.55,.7,fbm(w*8.+4.));t=clamp(t+pits(q*.95),.3,.98);line=0.;}}
 case 24:{let k=rm+sp*1.5+(s-.5)*.5+v.ext;t=mix(.02,.35,step3(k,.4));t=mix(t,.95,step3(k,.66));lt=1.;}
 case 25:{ // leaves
  let g=fbm(uv*7.);if(g+vn(uv*31.)*.25<.56+v.ext*.2){discard;}t=.03+step3(vn(uv*23.)+v.ext*.1,.8)*.35;line=0.;}
 case 26:{ // timber trim
  let k=rm*.7+sp+(s-.5)*.7+v.ext;t=mix(.015,.3,step3(k,.44));t=mix(t,.85,step3(k,.66));lt=1.;}
 case 27:{ // the four small pictures: mist, a tree or bamboo, a ridge
  let sd=v.ext*7.3;let p=uv*vec2f(.7,1.);t=.015;let y1=-.25+.35*fbm(vec2f(p.x*2.+sd,1.))-abs(p.x)*.2;let a=stroke(vec2f(p.x*.3+p.y*.12,p.y*.3),.0016,sd,3.);if(p.y<y1&&a>.5+(y1-p.y)*.35){t=.75;}let y2=-.62+.3*fbm(vec2f(p.x*3.+sd,4.));if(p.y<y2){t=select(.02,.55,a>.62);}
  let bx=p.x+.35-(sd%2.)*.35+(vn(vec2f(p.y*2.,sd))-.5)*.22;if(abs(bx)<.013*(1.3-p.y*.7)&&p.y<.62){t=.85;}let g=fbm(p*vec2f(3.2,3.6)+sd);let l=vn(p*vec2f(24.,17.)+sd);if(p.y>-.1&&g+l*.35>.76&&length(vec2f(bx,p.y-.45)*vec2f(1.,1.1))<.62){t=.9;}t=min(t,.9);line=.4;lt=1.;}
 default:{t=.5;}
 }
 if(P.y>.001&&m!=17&&m!=21){ // porcelain glaze creeping over any material
  let g=P.y;let nn=fbm(v.o.xy*9.+v.o.z*5.);let on=select(step(nn,g*1.25),1.,g>.98);if(on>.5&&Q.y>3.){ // extreme close-up: hairline crazing, two sizes, broken and wandering
   let u=vec2f(atan2(v.o.x,v.o.z+.02)*.085,v.o.y+.25*v.o.z);let w=u+.011*vec2f(fbm(u*42.)-.5,fbm(u*42.+7.)-.5)+.0022*vec2f(vn(u*310.)-.5,vn(u*310.+5.)-.5);t=mix(t,t*.8+.1,.35);let br=vn(u*74.+3.)*(1.-smoothstep(.75,1.,abs(u.x)/.085));let hv=vn(u*160.);
   let a=crackD(w*vec2f(44.,37.));let b=crackD(w*vec2f(118.,104.)+3.);let dk=t>.5;if(a<.017*smoothstep(.24,.72,br)){t=select(.6,mix(.62,.2,hv),dk);}else if(b<.024*smoothstep(.55,.85,br)){t=select(.4,.66,dk);}}
  else if(on>.5){let c=cracks((v.o.xy+vec2f(v.o.z*.7,v.o.z*.4))*17.*max(Q.y,1.));t=mix(t,t*.8+.1,.5);if(c<.045/(1.+.32*(max(Q.y,1.)-1.))){t=select(.62,.12,t>.5);}if(gl>.93){t=1.;}t=max(t,step3(sp*1.2,.5)*.98);}
  if(g<.98&&abs(nn-g*1.25)<.025){t=1.;gl=.8;}}
 if(Q.w>.001){let k=Q.w;let nn=fbm(v.o.xy*6.+v.o.z*4.+2.);if(nn<k*1.3){t=1.;gl=.9;lt=0.;line=0.;}}
 t=clamp(t+P.z,0.,1.);
 let id=f32((v.id*131u+u32(v.part)*17u+u32(P.x)*7u)%2039u+1u);
 var o:O;o.c=vec4f(t,line*P.w,gl,lt);o.g=vec4f(dot(n,F.right.xyz),dot(n,F.up.xyz),dist,id);return o;}
`;
export const INK=COMMON+/* wgsl */`
@group(0) @binding(0) var<uniform> F:Frame;
@group(0) @binding(1) var g0:texture_2d<f32>;
@group(0) @binding(2) var g1:texture_2d<f32>;
@vertex fn vq(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{return vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,0.,1.);}
@fragment fn fs(@builtin(position) q:vec4f)->@location(0) vec4f{
 let c=vec2i(q.xy);let D=vec2i(textureDimensions(g0));let a=textureLoad(g0,c,0);let g=textureLoad(g1,c,0);var t=a.r;var gl=a.b;let R=F.e.xy;let ss=F.e.z;
 if(g.w<.5||F.c.x>2.5){ // empty paper: speed lines
  if(F.c.x>.5&&(g.w<.5)){let p=(q.xy-R*.5)/R.y;var u=0.;var w=0.;let ty=(F.c.x-1.)%2.;if(ty<.5){let d=p-F.c.zw;let r=length(d);let an=atan2(d.y,d.x);u=an*34.;w=r*1.1;let k=vn(vec2f(u,w*2.+F.a.x*3.))*.6+vn(vec2f(u*3.1,w*3.+F.a.x*5.))*.4;t=smoothstep(.0,.03,k-(1.-F.c.y*.5*smoothstep(.12,.7,r)))*.95;}
   else{let cs=cos(F.c.z);let sn=sin(F.c.z);let x=p.x*cs+p.y*sn;let y=-p.x*sn+p.y*cs;let k=vn(vec2f(y*42.,x*1.4+F.a.x*5.3))*.62+vn(vec2f(y*130.,x*2.2+F.a.x*7.1))*.38;t=smoothstep(.0,.03,k-(1.-F.c.y*.5))*.9*(.55+.45*vn(vec2f(y*9.,x*3.+F.a.x)));}}}
 // pen lines: a pixel gets ink when something else starts within reach and this side is the nearer one
 var w=F.d.x*ss*(.62+.75*vn(q.xy/ss/23.+F.a.x*1.3));w*=clamp(3.0/max(g.z,.35),.5,1.9)*mix(.55,1.,smoothstep(.70,.80,a.g));w=max(w,.75*ss*.6);
 var e=0.;var cr=0.;var other=t;var n=0.;var nearO=0.;
 if(g.w>.5){for(var i=0;i<8;i++){let an=f32(i)*.7854+.39;let o=vec2i(round(vec2f(cos(an),sin(an))*w));let p=clamp(c+o,vec2i(0),D-1);let h=textureLoad(g1,p,0);
   if(abs(h.w-g.w)>.5){if(h.w<.5||g.z<=h.z+.004*g.z){e=1.;other=min(textureLoad(g0,p,0).r+0.,1.);nearO+=other;n+=1.;}}
   else{if(h.z-g.z>.045+g.z*.02){e=1.;nearO+=textureLoad(g0,p,0).r;n+=1.;}let dn=dot(h.xy-g.xy,h.xy-g.xy);if(dn>.55){cr=max(cr,.75);}}}
  if(e>.5){let av=nearO/max(n,1.);if(a.w>.5){if(av<.5){t=mix(t,.72,a.g*step(.25,a.g));}else{t=min(t,.02);}}else{t=mix(t,.01,a.g);}}
  else if(cr>.1&&a.g>.3){if(a.w>.5){t=mix(t,.42,cr*a.g*step(.42,vn(q.xy/ss/9.)));}else{t=mix(t,.06,cr*a.g);}}}
 return vec4f(t,gl*step(.3,t),0.,1.);}
`;
export const BLUR=/* wgsl */`
@group(0) @binding(0) var s:texture_2d<f32>;@group(0) @binding(1) var sm:sampler;@group(0) @binding(2) var<uniform> d:vec4f;
@vertex fn vq(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{return vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,0.,1.);}
@fragment fn down(@builtin(position) q:vec4f)->@location(0) vec4f{let u=q.xy*d.xy;var a=0.;for(var y=0;y<4;y++){for(var x=0;x<4;x++){a+=textureSampleLevel(s,sm,u+(vec2f(f32(x),f32(y))-1.5)*d.zw,0.).g;}}return vec4f(a/16.,a/16.,0.,1.);}
@fragment fn blur(@builtin(position) q:vec4f)->@location(0) vec4f{let u=q.xy*d.xy;var a=0.;var w=0.;for(var i=-10;i<=10;i++){let k=exp(-f32(i*i)/36.);a+=textureSampleLevel(s,sm,u+f32(i)*d.zw,0.).g*k;w+=k;}return vec4f(a/w,a/w,0.,1.);}
`;
export const FINAL=COMMON+/* wgsl */`
@group(0) @binding(0) var<uniform> F:Frame;@group(0) @binding(1) var ink:texture_2d<f32>;@group(0) @binding(2) var bl:texture_2d<f32>;@group(0) @binding(3) var sm:sampler;
@vertex fn vq(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{return vec4f(f32(i&1u)*4.-1.,f32(i>>1u)*4.-1.,0.,1.);}
@fragment fn fs(@builtin(position) q:vec4f)->@location(0) vec4f{let R=F.e.xy/F.e.z;let u=q.xy/R;let k=i32(F.e.z);var t=0.;let c=vec2i(q.xy)*k;for(var y=0;y<k;y++){for(var x=0;x<k;x++){t+=textureLoad(ink,c+vec2i(x,y),0).r;}}t/=f32(k*k);
 let b=textureSampleLevel(bl,sm,u,0.).g;t=1.-(1.-t)*(1.-b*.5);
 let p=u-.5;t*=1.-dot(p,p)*.35;let gr=(h21(q.xy+F.a.x*91.)-.5)*.028+(vn(q.xy/2.3+F.a.x*17.)-.5)*.02;t=t+gr*(.35+t);t=.016+t*.955;t=clamp(t,0.,1.);if(F.d.y>.5){t=1.-t*.98;}
 return vec4f(vec3f(pow(t,.94)),1.);}
`;
