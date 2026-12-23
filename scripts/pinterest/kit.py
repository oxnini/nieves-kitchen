import csv,os,datetime as d
from pins import P
from PIL import Image
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..')); K=os.path.expanduser('~/Documents/nieves-pinterest')
f=['Title','Media URL','Pinterest board','Thumbnail','Description','Link','Publish date','Keywords']
start=d.date(2026,12,27); rows=[]
for i,(s,b,_,_,t,de,k,*_) in enumerate(P):
    day=start+d.timedelta(days=i//2)
    rows.append([t,f'https://nieveskitchen.com/pins/{s}-1.jpg',b,'',de,f'https://nieveskitchen.com/recipes/{s}',f'{day}T{"08" if i%2==0 else "18"}:00:00',k])
for n,part in (('pins-batch-1.csv',rows[:16]),('pins-batch-2.csv',rows[16:])):
    with open(f'{K}/{n}','w',newline='') as h: w=csv.writer(h); w.writerow(f); w.writerows(part)
    print(n,len(part),part[0][6],part[-1][6])
c=Image.open(f'{R}/public/home/hero-courtyard.webp').convert('RGB'); w,h=c.size; H=w*9//16; y=(h-H)//2
c.crop((0,y,w,y+H)).resize((1920,1080)).save(f'{K}/cover.jpg',quality=90)
