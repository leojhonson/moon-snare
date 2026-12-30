// Runs the film without a browser: Dawn from the "webgpu" package on whatever graphics driver is there.
import { create, globals } from 'webgpu';
import {makeInk} from './gpu.js';
import {drawFaces} from '../cast/faces.js';
import {spawn} from 'node:child_process';
import {existsSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
export async function host(W,H,ss,faceSize=1024){Object.assign(globalThis,globals);const gpu=globalThis.__gpu=create(['backend=vulkan','enable-dawn-features=allow_unsafe_apis,disable_robustness']);const ad=await gpu.requestAdapter();const dev=globalThis.__dev=await ad.requestDevice({requiredLimits:{maxTextureDimension2D:ad.limits.maxTextureDimension2D,maxBufferSize:ad.limits.maxBufferSize,maxStorageBufferBindingSize:ad.limits.maxStorageBufferBindingSize,maxColorAttachmentBytesPerSample:32}});
 mkdirSync('out/cache',{recursive:true});const tag=Buffer.from(readFileSync('cast/faces.js')).reduce((a,b)=>(a*31+b)>>>0,faceSize),fn=`out/cache/faces-${tag}.bin`;let F;const h=Math.round(faceSize*220/160);
 if(existsSync(fn)){const b=readFileSync(fn),n=faceSize*h*4;F={w:faceSize,h,layers:[...Array(b.length/n)].map((_,i)=>new Uint8Array(b.buffer,b.byteOffset+i*n,n))}}else{F=drawFaces(faceSize);writeFileSync(fn,Buffer.concat(F.layers.map(l=>Buffer.from(l))))}
 globalThis.__ad=ad;return makeInk(dev,W,H,ss,F)}
export function savePNG(fn,gray,W,H){return new Promise((r,j)=>{const p=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','gray','-s',`${W}x${H}`,'-i','-',fn]);p.on('close',c=>c?j(new Error('png '+c)):r());p.stdin.end(Buffer.from(gray))})}
