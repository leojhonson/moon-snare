// node tools/draw.mjs <shot|all> [--size 960x540] [--ss 2] [--frames 0,12,24 | --every 6] [--out dir] [--sheet file]
import {host,savePNG} from '../engine/host.js';import {play,TABLE} from '../film.js';import {mkdirSync,writeFileSync,existsSync,renameSync} from 'node:fs';import {spawnSync} from 'node:child_process';
const A=process.argv.slice(2),opt=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:A[i+1]},[W,H]=opt('size','960x540').split('x').map(Number),ss=+opt('ss',2),ids=A[0]==='all'?TABLE.map(t=>t[0]):A[0].split(',').map(Number),dir=opt('out','out/frames'),sheet=opt('sheet'),raw=A.includes('--raw');
mkdirSync(dir,{recursive:true});const E=await host(W,H,ss,+opt('face',1024)),got=[];
for(const id of ids){const[,s,len]=TABLE[id-1],fr=opt('frames'),ev=+opt('every',1),pick=fr?new Set(fr.split(',').map(Number)):null;const fn=f=>`${dir}/${String(f+s).padStart(4,'0')}.${raw?'gray':'png'}`;const t0=Date.now();
 await play(id,f=>pick?pick.has(f):f%ev===0&&!(raw&&existsSync(fn(f))),async(list,scene,F)=>{E.frame(list,scene);const g=await E.read();if(scene.after)scene.after(g,W,H);const p=fn(F-s);if(raw){writeFileSync(p+'.tmp',g);renameSync(p+'.tmp',p)}else await savePNG(p,g,W,H);got.push(p)});
 console.log('shot',id,((Date.now()-t0)/1000).toFixed(1)+'s')}
if(sheet&&!raw){const n=got.length,c=n<=2?n:n<=4?2:3;spawnSync('ffmpeg',['-y','-loglevel','error',...got.flatMap(p=>['-i',p]),'-filter_complex',n>1?`${got.map((_,i)=>`[${i}]scale=${Math.floor(1920/c)}:-1[a${i}]`).join(';')};${got.map((_,i)=>`[a${i}]`).join('')}xstack=inputs=${n}:layout=${got.map((_,i)=>`${Array(i%c).fill('w0').join('+')||0}_${Array(Math.floor(i/c)).fill('h0').join('+')||0}`).join('|')}:fill=gray`:'null',sheet],{stdio:'inherit'})}
if(E.err.length)console.log('GPU ERRORS',E.err.length);process.exit(0)
