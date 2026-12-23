"""Draws the pins in pins.py that have no picture in public/pins yet. A pin already
there is never redrawn: Pinterest and the site's image cache both keep the old one.
Usage: python3 render_pins.py <empty folder for working files>"""
import html,os,subprocess,sys
from PIL import Image
from common import HERE,R,photos,pins
W=os.path.abspath(sys.argv[1]); PH=photos()
P=[p for p in pins() if not os.path.exists(f"{R}/public/pins/{p['file']}")]
if not P: sys.exit('Every pin is already drawn.')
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
for p in P:
    i=p['i']; bg,fg,ac=T[i%3]
    o.append(f'''<div class="p {"flip" if i%4==3 else ""}" style="background:{bg};color:{fg}"><div class=im style="background-image:url(file://{HERE+'/photos/'+p['own'] if p['own'] else R+'/public'+PH[p['slug']]});background-position:{p['x']}% {p['y']}%"></div><div class=t><h1>{html.escape(p['head']).replace("&#x27;","’")}</h1><div class=s style="color:{ac}">{html.escape(p['line'])}</div><div class=w><div>Nieves’s <i>Kitchen</i></div><span>nieveskitchen.com</span></div></div></div>''')
open(f'{W}/pins.html','w').write('\n'.join(o))

# Draw every pin on one big page, then cut it up: one browser start, not 30.
Image.MAX_IMAGE_PIXELS=None
if os.path.exists(f'{W}/all.png'): os.remove(f'{W}/all.png')
subprocess.run(['sh',f'{HERE}/shot.sh',f'{W}/pins.html',f'{W}/all.png','6000',str(-(-len(P)//6)*1500)],check=True)
a=Image.open(f'{W}/all.png').convert('RGB')
for k,p in enumerate(P):
    x,y=k%6*1000,k//6*1500
    a.crop((x,y,x+1000,y+1500)).save(f"{R}/public/pins/{p['file']}",quality=88,optimize=True,progressive=True); print('drew',p['file'])
