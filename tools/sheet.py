# contact sheet from raw gray frames: python3 tools/sheet.py dir W H out.jpg step start end cols width
import sys,numpy as np
from PIL import Image,ImageDraw
d,W,H,o,st,a,b,c,w=sys.argv[1:];W,H,st,a,b,c,w=map(int,(W,H,st,a,b,c,w));h=w*H//W
import os
F=[f for f in range(a,b,st) if os.path.exists(f'{d}/{f:04d}.gray')]
S=Image.new('L',(w*c,h*((len(F)+c-1)//c)))
for i,f in enumerate(F):
    im=Image.fromarray(np.fromfile(f'{d}/{f:04d}.gray',np.uint8).reshape(H,W)).resize((w,h),Image.LANCZOS);ImageDraw.Draw(im).text((4,2),str(f),fill=255,stroke_width=2,stroke_fill=0);S.paste(im,((i%c)*w,(i//c)*h))
S.save(o,quality=88)
