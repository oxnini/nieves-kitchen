import re,html,sys,os
from pins import P
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))
T=[('#1B4345','#F4F7F6','#F0A988'),('#F4F7F6','#1A2B2D','#B4532E'),('#B4532E','#FAFCFB','#FBE3D8')]
css='''@font-face{font-family:N;src:url(file://%s/public/fonts/v1/newsreader.woff2);font-weight:200 800}
@font-face{font-family:N;font-style:italic;src:url(file://%s/public/fonts/v1/newsreader-italic.woff2);font-weight:200 800}
@font-face{font-family:H;src:url(file://%s/app/fonts/hanken-grotesk.woff2);font-weight:400 800}
*{box-sizing:border-box}body{margin:0;width:6000px;display:grid;grid-template-columns:repeat(6,1000px)}
.p{width:1000px;height:1500px;display:flex;flex-direction:column;overflow:hidden}.p.flip{flex-direction:column-reverse}
.im{flex:1;min-height:0;background-size:cover}.t{padding:52px 64px 50px;display:flex;flex-direction:column}
h1{font:450 104px/1 N;letter-spacing:-.018em;margin:0;text-wrap:balance}.s{font:600 42px/1.25 H;margin:22px 0 0}
.w{font:450 38px/1 N;margin-top:44px;display:flex;justify-content:space-between;align-items:baseline}.w span{font:500 28px/1 H}'''%(R,R,R)
o=[f'<!doctype html><meta charset=utf-8><style>{css}</style>']
for i,p in enumerate(P):
    s,b,h,l,*_,x,y=p
    t=open(f'{R}/data/recipes/{s}.ts').read(); im=re.search(r"^ *image: *'([^']+)'",t,re.M)[1]
    bg,fg,ac=T[i%3]
    o.append(f'<div class="p {"flip" if i%4==3 else ""}" style="background:{bg};color:{fg}"><div class=im style="background-image:url(file://{R}/public{im});background-position:{x}% {y}%"></div><div class=t><h1>{html.escape(h).replace(chr(39),"’")}</h1><div class=s style="color:{ac}">{html.escape(l)}</div><div class=w><div>Nieves’s <i>Kitchen</i></div><span>nieveskitchen.com</span></div></div></div>')
open('pins.html','w').write('\n'.join(o))

# Draw every pin on one big page, then cut it up: one browser start, not 30.
import subprocess
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
rows=-(-len(P)//6)
if os.path.exists('all.png'): os.remove('all.png')
subprocess.run(['sh',os.path.join(os.path.dirname(os.path.abspath(__file__)),'shot.sh'),os.path.abspath('pins.html'),os.path.abspath('all.png'),'6000',str(rows*1500)],check=True)
a=Image.open('all.png').convert('RGB')
for i,p in enumerate(P):
    x,y=i%6*1000,i//6*1500
    a.crop((x,y,x+1000,y+1500)).save(f'{R}/public/pins/{p[0]}-1.jpg',quality=88,optimize=True,progressive=True)
