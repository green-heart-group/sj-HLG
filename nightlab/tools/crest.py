"""Geometric school crest drawn for this game, matching the field notebook."""
from PIL import Image,ImageDraw
import math
from pathlib import Path
from io import BytesIO
import struct
sizes=[16,20,24,32,40,48,64,96,128,256]
def render(side):
 scale=4*side/256
 u=lambda s:round(s*scale)
 im=Image.new('RGBA',(side*4,)*2,(0,0,0,0));d=ImageDraw.Draw(im)
 cyan='#61bba7';night='#0a151b';gold='#f1d39d'
 def line(pp,col,w):d.line([(u(x),u(y)) for x,y in pp],fill=col,width=max(1,u(w)),joint='curve')
 def disc(x,y,r,col):d.ellipse([u(x-r),u(y-r),u(x+r),u(y+r)],fill=col)
 # Brushed green enamel, diamonds and brass.
 d.rounded_rectangle((u(4),u(4),u(252),u(252)),radius=u(56),fill=night,outline='#47736f',width=u(5))
 disc(128,128,106,'#143034');disc(128,128,98,night)
 if side>24:
  for i in range(36):
   angle=i*math.pi/18;line([(128+math.sin(angle)*r,128+math.cos(angle)*r)for r in (83,96 if i%3 else 101)],'#ad8652' if i%3==0 else '#3c5e56',3)
 line([(15,128),(128,15),(241,128),(128,241),(15,128)],gold,6 if side>24 else 10)
 for q in [-1,1]:
  line([(25+i,128+q*math.sin(i*math.pi/206)*56) for i in range(207)],gold,8)
 disc(128,128,53,gold);disc(128,128,43,'#a33624')
 for i in range(20):
  t=i*math.pi/10;line([(128+math.sin(t)*r,128+math.cos(t)*r)for r in(19,41)],'#e27647' if i%2==0 else '#c5492b',5)
 d.polygon([(u(x),u(y)) for x,y in [(127,80),(142,125),(129,175),(111,130)]],fill=night)
 disc(143,109,9,'#fff5cf');disc(155,119,3,'#fffdf9')
 dst=BytesIO();im.resize((side,side),Image.Resampling.LANCZOS).save(dst,format='PNG')
 return dst.getvalue()
path=Path(__file__).with_name('hlg.ico')
ims=list(map(render,sizes));data=struct.pack('<HHH',0,1,len(ims));offset=6+len(ims)*16
for size,img in zip(sizes,ims):
 data+=struct.pack('<BBBBHHII',size%256,size%256,0,0,1,32,len(img),offset);offset+=len(img)
path.write_bytes(data+b''.join(ims))
