// The film: which shot plays when, and how one frame of it gets built. 24 drawings a second.
import * as M from './engine/math.js';
export const FPS=24;
export const TABLE=[ // id, first frame, frames
 [1,0,54],[2,54,54],[3,108,48],[4,156,42],[5,198,54],[6,252,36],[7,288,42],[8,330,32],[9,362,40],[10,402,36],[11,438,48],[12,486,52],
 [13,538,68],[14,606,52],[15,658,62],[16,720,40],[17,760,56],[18,816,36],[19,852,32],[20,884,32],[21,916,32],[22,948,62],[23,1010,58],[24,1068,84]];
export const LEN=1152;
export async function loadShot(id){return(await import(`./shots/s${String(id).padStart(2,'0')}.js`)).default}
// Plays a shot from its warm-up to its end. visit(f) says whether frame f should be drawn; draw(list,scene,f) does it.
export async function play(id,visit,draw){const S=await loadShot(id),[,start,len]=TABLE[id-1],st=await S.setup(),pre=S.pre??10;
 for(let f=-pre;f<len;f++){const v=f>=0&&visit(f);const r=S.frame(st,f,v);if(v)await draw(r.list,{boil:Math.floor((f+start)/2)*.137%7,time:(f+start)/FPS,...r},f+start)}}
