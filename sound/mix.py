# Puts every sound where the picture needs it, ducks the music under the big hits, and writes one stereo track.
import subprocess,numpy as np,sys
from scipy import signal
SR=48000;FPS=24;LEN=48.0
START={1:0,2:54,3:108,4:156,5:198,6:252,7:288,8:330,9:362,10:402,11:438,12:486,13:538,14:606,15:658,16:720,17:760,18:816,19:852,20:884,21:916,22:948,23:1010,24:1068}
def load(f,ch=2):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,ch).astype(np.float64);return x
C={}
def fx(n):
    if n not in C:
        x=load(f'sound/fx/{n}.mp3');e=np.abs(x).max(1);on=max(0,np.argmax(e>e.max()*.10)-int(.004*SR));x=x[on:];x=x/np.abs(x).max();C[n]=x
    return C[n].copy()
def pitch(x,r): # r>1 higher and shorter
    n=int(len(x)/r);t=np.linspace(0,len(x)-1,n);i=np.floor(t).astype(int);f=(t-i)[:,None];j=np.minimum(i+1,len(x)-1);return x[i]*(1-f)+x[j]*f
def lp(x,f):b,a=signal.butter(2,f/(SR/2));return signal.lfilter(b,a,x,axis=0)
def hp(x,f):b,a=signal.butter(2,f/(SR/2),'high');return signal.lfilter(b,a,x,axis=0)
N=int(LEN*SR);bed=np.zeros((N,2));wet=np.zeros((N,2))
def put(n,shot,f,g=1.,pan=0,r=1.,cut=None,fade=.05,rev=False,verb=.15,low=None,at_peak=False,start=0,high=None):
    x=n if isinstance(n,np.ndarray) else fx(n)
    if start:x=x[int(start*SR):]
    if r!=1:x=pitch(x,r)
    if rev:x=x[::-1]
    if cut:x=x[:int(cut*SR)].copy()
    if low:x=lp(x,low)
    if high:x=hp(x,high)
    k=min(int(fade*SR),len(x));x[-k:]*=np.linspace(1,0,k)[:,None]
    x[:48]*=np.linspace(0,1,48)[:,None]
    p=int((START[shot]+f)/FPS*SR)
    if at_peak:p-=int(np.abs(x).max(1).argmax())
    if p<0:x=x[-p:];p=0
    x=x[:max(0,N-p)];a=(pan+1)*np.pi/4;G=g*np.array([np.cos(a),np.sin(a)])*1.414
    bed[p:p+len(x)]+=x*G;wet[p:p+len(x)]+=x*G*verb
def thump(f0=95,f1=38,d=.45,g=1):
    t=np.arange(int(d*SR))/SR;ph=2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*18))/SR;x=np.sin(ph)*np.exp(-t*7)*g;return np.stack([x,x],1)
def tone(f,d,g=1,dec=3,up=None):
    t=np.arange(int(d*SR))/SR;F=f if up is None else np.linspace(f,up,len(t));ph=2*np.pi*np.cumsum(np.full(len(t),1.)*F)/SR;x=(np.sin(ph)+.35*np.sin(2.76*ph)*np.exp(-t*5)+.2*np.sin(5.4*ph)*np.exp(-t*9))*np.exp(-t*dec)*g;return np.stack([x,np.roll(x,200)],1)
def breath(d=.5,f=1800,g=1,s=1,up=True):
    r=np.random.default_rng(s);x=r.normal(size=(int(d*SR),2));b,a=signal.butter(2,[f*.5/(SR/2),f*1.6/(SR/2)],'band');x=signal.lfilter(b,a,x,axis=0);t=np.linspace(0,1,len(x));e=(t**1.5*(1-t)**.4 if up else (1-t)**2*np.minimum(1,t*20));return (x/np.abs(x).max()*(e/e.max())[:,None])*g
def riser(d,f0,f1,g=1,s=3):
    r=np.random.default_rng(s);x=r.normal(size=int(d*SR));o=np.zeros_like(x);n=len(x);y1=y2=0.;B=2048
    zi=None
    for i in range(0,n,B):
        t=i/n;f=f0*(f1/f0)**t;b,a=signal.butter(2,[f*.8/(SR/2),min(.95,f*1.25/(SR/2))],'band')
        if zi is None:zi=np.zeros(max(len(a),len(b))-1)
        o[i:i+B],zi=signal.lfilter(b,a,x[i:i+B],zi=zi)
    e=np.linspace(0,1,n)**1.8;o=o/np.abs(o).max()*e*g;return np.stack([o,np.roll(o,331)],1)
exec(open('sound/cues.py').read())
# room: a short decaying tail
r=np.random.default_rng(7);T=int(1.5*SR);ir=r.normal(size=(T,2))*np.exp(-np.arange(T)/SR*4.2)[:,None];ir=lp(ir,4200);ir/=np.sqrt((ir**2).sum(0))
verb=np.stack([signal.fftconvolve(wet[:,c],ir[:,c])[:N] for c in(0,1)],1)
S=bed+verb*.9
M=load(sys.argv[1] if len(sys.argv)>1 else 'sound/music/b.mp3')[:N];M=np.pad(M,((0,N-len(M)),(0,0)))
t=np.arange(N)/SR;g=np.interp(t,[p[0] for p in MUSIC],[10**(p[1]/20) for p in MUSIC])
# duck under the hits
d=np.ones(N)
for sh,f,depth,ln in DUCK:
    a=int((START[sh]+f)/FPS*SR);n=int(ln*SR);k=np.arange(min(n,N-a))/n;d[a:a+len(k)]=np.minimum(d[a:a+len(k)],1-(1-10**(-depth/20))*(1-k)**1.2);p=int(.012*SR);d[max(0,a-p):a]=np.minimum(d[max(0,a-p):a],np.linspace(1,10**(-depth/20),p)[-min(p,a):] if a else 1)
X=M*(g*d)[:,None]*.80+S*.62
X*=np.interp(t,[0,3.5,5.5,8],[10**(-7/20),10**(-6/20),10**(-2/20),1])[:,None];X=hp(X,24);X[-int(.35*SR):]*=np.linspace(1,0,int(.35*SR))[:,None]**1.5
def lufs(f):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;o=o[o.rindex('Integrated'):];return float(o.split('I:')[1].split()[0]),float(o.split('Peak:')[1].split()[0])
def out(gain):subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',f'volume={gain}dB,alimiter=limit=0.84:attack=3:release=60:level=false','-ar',str(SR),'-c:a','pcm_s24le','sound/mix.wav'],input=X.astype(np.float32).tobytes(),check=True);return lufs('sound/mix.wav')
X/=np.abs(X).max();G=0.
for _ in range(4):L,P=out(G);G+=-14-L
print('loudness',out(G),'gain',round(G,1))
