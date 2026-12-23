"""Shared by check.py, render_pins.py and schedule.py.

pins.py holds the words, one entry per pin, append only: the colour and layout of
a pin come from its place in the list. The nth entry for a recipe is the file
<slug>-<n>.jpg. A tenth value in an entry names a picture in photos/ to draw from
instead of the site's hero, for a hero cropped too small to fill a pin. schedule.csv records what each pin shows and when it goes out."""
import csv, os, re, glob
from pins import P
HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.abspath(os.path.join(HERE, '../..'))
LEDGER = os.path.join(HERE, 'schedule.csv')
COLS = ['file', 'photo', 'publish', 'uploaded']

def photos():
    """slug -> hero photo, for recipes that have one of their own."""
    out = {}
    for f in glob.glob(f'{R}/data/recipes/*.ts'):
        t = open(f).read()
        s = os.path.basename(f)[:-3]; m = re.search(r"^ *image: *['\"](/[^'\"]+)", t, re.M)
        if m and not re.search(r'imageIsStock: *true', t): out[s] = m[1]
    return out

def pins():
    seen = {}; out = []
    for i, p in enumerate(P):
        n = seen[p[0]] = seen.get(p[0], 0) + 1
        out.append(dict(i=i, slug=p[0], board=p[1], head=p[2], line=p[3], title=p[4], text=p[5], keys=p[6], x=p[7], y=p[8], own=p[9] if len(p) > 9 else None, file=f'{p[0]}-{n}.jpg'))
    return out

def ledger():
    with open(LEDGER, newline='') as h: return list(csv.DictReader(h))

def save(rows):
    with open(LEDGER, 'w', newline='') as h:
        w = csv.DictWriter(h, COLS, lineterminator='\n'); w.writeheader(); w.writerows(rows)
