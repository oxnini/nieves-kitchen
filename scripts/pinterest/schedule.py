"""Gives every drawn, unscheduled pin the next free slot (08:00 and 18:00) and
writes the spreadsheet Pinterest takes. Stops if a pin picture is not live yet,
because Pinterest fetches it from the site."""
import csv, datetime as d, os, sys, urllib.request
from common import R, photos, pins, ledger, save
L = ledger(); led = {r['file'] for r in L}; ph = photos()
new = [p for p in pins() if p['file'] not in led and os.path.exists(f"{R}/public/pins/{p['file']}")]
if not new: sys.exit('Nothing to schedule. Run check.py.')
def live(url, kind):
    try:
        r = urllib.request.urlopen(urllib.request.Request(url, method='HEAD', headers={'User-Agent': 'Mozilla/5.0'}), timeout=15)
        return r.headers['content-type'].startswith(kind)
    except Exception: return False
site = 'https://nieveskitchen.com'
bad = [u for p in new for u, k in ((f"{site}/pins/{p['file']}", 'image/jpeg'), (f"{site}/recipes/{p['slug']}", 'text/html')) if not live(u, k)]
if bad: sys.exit('Not live yet, nothing written:\n' + '\n'.join(bad))
tomorrow = d.datetime.combine(d.date.today() + d.timedelta(days=1), d.time(8))
t = max([tomorrow] + [d.datetime.fromisoformat(r['publish']) + d.timedelta(hours=1) for r in L if r['publish']])
rows = []
for p in new:
    while t.hour not in (8, 18): t += d.timedelta(hours=1)
    when = t.strftime('%Y-%m-%dT%H:00:00'); t += d.timedelta(hours=1)
    rows.append([p['title'], f"{site}/pins/{p['file']}", p['board'], '', p['text'], f"{site}/recipes/{p['slug']}", when, p['keys']])
    L.append(dict(file=p['file'], photo=ph[p['slug']], publish=when, uploaded='no')); print(when, p['file'], '->', p['board'])
out = os.path.expanduser(sys.argv[1] if len(sys.argv) > 1 else f'~/Documents/nieves-pinterest/pins-{d.date.today()}.csv')
if os.path.exists(out): sys.exit(f'{out} is already there. Give another name.')
with open(out, 'w', newline='') as h:
    w = csv.writer(h); w.writerow(['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']); w.writerows(rows)
save(L); print('Wrote', out)
