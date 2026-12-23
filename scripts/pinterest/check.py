"""What is left to do: photos with no pin, pins not drawn, not scheduled, not uploaded."""
import os
from common import R, photos, pins, ledger
L = ledger(); done = {(r['file'].rsplit('-', 1)[0], r['photo']) for r in L}; led = {r['file'] for r in L}
entries = pins(); waiting = {p['slug'] for p in entries if p['file'] not in led}
for p in entries:
    assert len(p['title']) <= 100 and len(p['text']) <= 500, f"{p['file']}: title or description too long"
    assert '—' not in p['head'] + p['line'] + p['title'] + p['text'], f"{p['file']}: em dash"
def show(t, xs): print(f'{t}: {len(xs)}'); [print('  ', x) for x in xs]
show('New photo, no pin yet', [f'{s}  {f}' for s, f in sorted(photos().items()) if (s, f) not in done and s not in waiting])
show('Words written, not drawn', [p['file'] for p in entries if not os.path.exists(f"{R}/public/pins/{p['file']}")])
show('Drawn, not scheduled', [p['file'] for p in entries if p['file'] not in led and os.path.exists(f"{R}/public/pins/{p['file']}")])
show('Scheduled, not uploaded to Pinterest', [f"{r['publish']}  {r['file']}" for r in L if r['uploaded'] == 'no'])
print('Last slot taken:', max(r['publish'] for r in L if r['publish']))
