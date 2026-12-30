// WebGPU side. Works with the browser's navigator.gpu and with the "webgpu" npm package.
import {MAIN,INK,BLUR,FINAL} from './ink.wgsl.js';
import {STRIDE} from './geo.js';
import {I as ID,mm,persp,lookAt,norm,sub,cross,ortho} from './math.js';
const MAXI=2048,ISZ=96,FSZ=304;
export async function makeInk(device,W,H,ss,faces){
 const U=GPUBufferUsage,X=GPUTextureUsage,iw=W*ss,ih=H*ss,rw=Math.round(W/2),rh=Math.round(H/2);
 const err=[];device.addEventListener?.('uncapturederror',e=>{e.preventDefault?.();const m=e.error.message;if(!err.includes(m)){err.push(m);console.error('GPU',m.slice(0,1500))}});
 const tex=(w,h,format,usage)=>device.createTexture({size:[w,h],format,usage});
 const A=X.RENDER_ATTACHMENT|X.TEXTURE_BINDING;
 const g0=tex(iw,ih,'rgba8unorm',A),g1=tex(iw,ih,'rgba16float',A),dz=tex(iw,ih,'depth32float',X.RENDER_ATTACHMENT);
 const r0=tex(rw,rh,'rgba8unorm',A),r1=tex(rw,rh,'rgba16float',A),rz=tex(rw,rh,'depth32float',X.RENDER_ATTACHMENT);
 const shz=tex(2048,2048,'depth32float',A),ink=tex(iw,ih,'rgba8unorm',A),bw=Math.ceil(W/4),bh=Math.ceil(H/4),b0=tex(bw,bh,'rgba8unorm',A),b1=tex(bw,bh,'rgba8unorm',A);
 const out=tex(W,H,'rgba8unorm',X.RENDER_ATTACHMENT|X.COPY_SRC|X.TEXTURE_BINDING),black=tex(1,1,'rgba8unorm',A|X.COPY_DST),dsh=tex(1,1,'depth32float',A);
 const ft=device.createTexture({size:[faces.w,faces.h,faces.layers.length],format:'rgba8unorm',usage:X.TEXTURE_BINDING|X.COPY_DST});
 faces.layers.forEach((d,z)=>device.queue.writeTexture({texture:ft,origin:[0,0,z]},d,{bytesPerRow:faces.w*4},[faces.w,faces.h,1]));
 const smp=device.createSampler({magFilter:'linear',minFilter:'linear'});
 const fb=[0,1,2].map(()=>device.createBuffer({size:FSZ,usage:U.UNIFORM|U.COPY_DST})),ib=device.createBuffer({size:MAXI*ISZ,usage:U.STORAGE|U.COPY_DST});
 const V=3,F=2;
 const bgl=device.createBindGroupLayout({entries:[{binding:0,visibility:V,buffer:{type:'uniform'}},{binding:1,visibility:V,buffer:{type:'read-only-storage'}},{binding:2,visibility:F,texture:{sampleType:'depth'}},{binding:3,visibility:F,texture:{}},{binding:4,visibility:F,sampler:{}},{binding:5,visibility:F,texture:{viewDimension:'2d-array'}}]});
 const lay=device.createPipelineLayout({bindGroupLayouts:[bgl]}),mod=device.createShaderModule({code:MAIN});
 const vb={arrayStride:STRIDE*4,attributes:[{shaderLocation:0,offset:0,format:'float32x3'},{shaderLocation:1,offset:12,format:'float32x3'},{shaderLocation:2,offset:24,format:'float32x2'},{shaderLocation:3,offset:32,format:'float32x3'}]};
 const pMain=device.createRenderPipeline({layout:lay,vertex:{module:mod,entryPoint:'vs',buffers:[vb]},fragment:{module:mod,entryPoint:'fs',targets:[{format:'rgba8unorm'},{format:'rgba16float'}]},primitive:{topology:'triangle-list'},depthStencil:{format:'depth32float',depthWriteEnabled:true,depthCompare:'less'}});
 const pSh=device.createRenderPipeline({layout:lay,vertex:{module:mod,entryPoint:'vsh',buffers:[vb]},primitive:{topology:'triangle-list'},depthStencil:{format:'depth32float',depthWriteEnabled:true,depthCompare:'less',depthBias:2,depthBiasSlopeScale:1.5}});
 const fs=(code,entry,format)=>{const m=device.createShaderModule({code});return device.createRenderPipeline({layout:'auto',vertex:{module:m,entryPoint:'vq'},fragment:{module:m,entryPoint:entry,targets:[{format}]}})};
 const pInk=fs(INK,'fs','rgba8unorm'),pDown=fs(BLUR,'down','rgba8unorm'),pBlur=fs(BLUR,'blur','rgba8unorm'),pFin=fs(FINAL,'fs','rgba8unorm');
 const v=t=>t.createView();
 const bg=(buf,sh,re)=>device.createBindGroup({layout:bgl,entries:[{binding:0,resource:{buffer:buf}},{binding:1,resource:{buffer:ib}},{binding:2,resource:v(sh)},{binding:3,resource:v(re)},{binding:4,resource:smp},{binding:5,resource:ft.createView({dimension:'2d-array'})}]});
 const bgSh=bg(fb[0],dsh,black),bgRe=bg(fb[1],shz,black),bgMa=bg(fb[2],shz,r0);
 const ub=a=>{const b=device.createBuffer({size:16,usage:U.UNIFORM|U.COPY_DST});device.queue.writeBuffer(b,0,new Float32Array(a));return b};
 const auto=(p,res)=>device.createBindGroup({layout:p.getBindGroupLayout(0),entries:res.map((r,i)=>({binding:i,resource:r}))});
 const biInk=auto(pInk,[{buffer:fb[2]},v(g0),v(g1)]),biD=auto(pDown,[v(ink),smp,{buffer:ub([1/bw,1/bh,1/W,1/H])}]);
 const pairs=[[b0,b1,1],[b1,b0,1],[b0,b1,2.6],[b1,b0,2.6]].map(([a,b,k],i)=>[auto(pBlur,[v(a),smp,{buffer:ub([1/bw,1/bh,i%2?0:k/bw,i%2?k/bh:0])}]),b]);
 const biF=auto(pFin,[{buffer:fb[2]},v(ink),v(b0),smp]);
 const bufs=new WeakMap();
 function upload(g){let b=bufs.get(g);const vs=g.nv*STRIDE*4,is=g.ni*4;if(!b||b.vs<vs||b.is<is){b?.v.destroy();b?.i.destroy();const gv=Math.max(256,Math.ceil(vs*1.3/4)*4),gi=Math.max(256,Math.ceil(is*1.3/4)*4);b={v:device.createBuffer({size:gv,usage:U.VERTEX|U.COPY_DST}),i:device.createBuffer({size:gi,usage:U.INDEX|U.COPY_DST}),vs:gv,is:gi,ver:-1};bufs.set(g,b)}
  if(b.ver!==g.ver){device.queue.writeBuffer(b.v,0,g.v,0,g.nv*STRIDE);device.queue.writeBuffer(b.i,0,g.i,0,g.ni);b.ver=g.ver}return b}
 const inst=new Float32Array(MAXI*ISZ/4);
 // list: [{g,m,id,glaze,tone,line,face,extra,seed,flash,noShadow,noReflect}]   S: scene settings, see film.js
 function frame(list,S){
  const c=S.cam,asp=W/H,V=lookAt(c.eye,c.at,c.up),f=norm(sub(c.at,c.eye)),r=norm(cross(f,c.up)),u=cross(r,f),vp=mm(persp(c.fov,asp,c.near??.02,c.far??80),V);
  const L=S.light,lk=L.pos??L.dir,at=L.at??[0,1,0],lvp=L.pos?mm(persp(L.fov??1.2,1,L.near??.1,L.far??20),lookAt(L.pos,at,L.up??[0,1,.01])):mm(ortho(L.size??9,L.size??9,.1,40),lookAt([at[0]+L.dir[0]*18,at[1]+L.dir[1]*18,at[2]+L.dir[2]*18],at,L.up??[0,1,.01]));
  const px=2*Math.tan(c.fov/2)/ih,sp=S.speed??[0,0,0,0],pk=(mir,ref,w,h,s)=>{const a=new Float32Array(FSZ/4);a.set(vp,0);a.set(lvp,16);a.set([...c.eye,1],32);a.set([...r,0],36);a.set([...u,0],40);a.set([...f,0],44);a.set(L.pos?[...L.pos,1]:[...norm(L.dir),0],48);a.set([...norm(L.rim??[0,.3,-1]),L.rimK??1],52);a.set([S.boil??0,px*ih/h,mir,ref],56);a.set([S.moon??1,S.ripple??0,S.amb??1,L.k??1],60);a.set(sp,64);a.set([S.lineW??1.5,S.invert?1:0,L.shadow===false?0:1,S.time??0],68);a.set([w,h,s,0],72);return a};
  device.queue.writeBuffer(fb[0],0,pk(1,0,iw,ih,ss));device.queue.writeBuffer(fb[1],0,pk(-1,0,rw,rh,1));device.queue.writeBuffer(fb[2],0,pk(1,S.reflect===false?0:1,iw,ih,ss));
  const D=list.filter(d=>d&&d.g.ni>0);if(D.length>MAXI)throw new Error('too many draws');
  D.forEach((d,i)=>{const o=i*ISZ/4;inst.set(d.m??ID(),o);inst.set([d.id??i,d.glaze??0,d.tone??0,d.line??1,d.face??0,d.extra??0,d.seed??0,d.flash??0],o+16);d.b=upload(d.g)});
  device.queue.writeBuffer(ib,0,inst,0,D.length*ISZ/4);
  const e=device.createCommandEncoder(),go=(p,k)=>D.forEach((d,i)=>{if(d[k])return;p.setVertexBuffer(0,d.b.v);p.setIndexBuffer(d.b.i,'uint32');p.drawIndexed(d.g.ni,1,0,0,i)});
  const zed=t=>({view:v(t),depthClearValue:1,depthLoadOp:'clear',depthStoreOp:'store'}),ca=t=>({view:v(t),loadOp:'clear',storeOp:'store',clearValue:[0,0,0,0]});
  if(L.shadow!==false){const p=e.beginRenderPass({colorAttachments:[],depthStencilAttachment:zed(shz)});p.setPipeline(pSh);p.setBindGroup(0,bgSh);go(p,'noShadow');p.end()}
  if(S.reflect!==false){const p=e.beginRenderPass({colorAttachments:[ca(r0),ca(r1)],depthStencilAttachment:zed(rz)});p.setPipeline(pMain);p.setBindGroup(0,bgRe);go(p,'noReflect');p.end()}
  {const p=e.beginRenderPass({colorAttachments:[ca(g0),ca(g1)],depthStencilAttachment:zed(dz)});p.setPipeline(pMain);p.setBindGroup(0,bgMa);go(p,'hidden');p.end()}
  const q=(p,b,t)=>{const r=e.beginRenderPass({colorAttachments:[ca(t)]});r.setPipeline(p);r.setBindGroup(0,b);r.draw(3);r.end()};
  q(pInk,biInk,ink);q(pDown,biD,b0);for(const[b,t]of pairs)q(pBlur,b,t);q(pFin,biF,out);
  device.queue.submit([e.finish()]);return out}
 const bpr=Math.ceil(W*4/256)*256;let rb=null;
 async function read(){rb??=device.createBuffer({size:bpr*H,usage:U.MAP_READ|U.COPY_DST});const e=device.createCommandEncoder();e.copyTextureToBuffer({texture:out},{buffer:rb,bytesPerRow:bpr},[W,H,1]);device.queue.submit([e.finish()]);await rb.mapAsync(1);const s=new Uint8Array(rb.getMappedRange()),o=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0,k=y*bpr,j=y*W;x<W;x++,k+=4)o[j++]=s[k];rb.unmap();return o}
 return{frame,read,out,W,H,err}}
