"""Build the web fonts in app/fonts from the full Google Fonts files.

    python3 scripts/subset-fonts.py <folder with the .ttf files>   # needs fonttools + brotli

Smaller than what Google serves: one file per face holds every Latin letter the
recipes use (Slovak and Turkish included), and only the weights the site sets.
Rerun only to change letters or weights. Sources, all under the Open Font Licence:
github.com/google/fonts, ofl/newsreader, ofl/hankengrotesk, ofl/cutivemono, ofl/courierprime.

Newsreader lives in public/fonts/v1, served as immutable (next.config.ts): put a
changed file in a new folder and repoint app/globals.css and app/layout.tsx.
"""
import io, os, sys
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

SRC, OUT = sys.argv[1], os.path.join(os.path.dirname(__file__), '..', 'app', 'fonts')
# Slovak, Czech, Turkish, Polish, Hungarian, Croatian, Romanian, French and long vowels.
EXTRA = 'ČčĎďĚěĹĺĽľŇňŔŕŘřŠšŤťŮůŽžĞğİıŞşĄąĆćĘęŁłŃńŚśŹźŻżŐőŰűĐđĂăŢţŒœĀāĒēĪīŌōŪū'
EXTRA += 'ĐđƠơƯưảạấầẩẫậắằẳẵặẻẽẹếềểễệỉịỏọốồổỗộớờởỡợủũụứừửữựỷỹỵ'  # Vietnamese
LATIN = [*range(0x20, 0x7F), *range(0xA0, 0x100), *map(ord, EXTRA), 0x2BC, 0x2C6, 0x2DA, 0x2DC, 0x218, 0x219, 0x21A, 0x21B,
         *range(0x2010, 0x2016), *range(0x2018, 0x201F), 0x2020, 0x2022, 0x2026, 0x2030, 0x2032, 0x2033, 0x2039, 0x203A,
         0x2044, 0x20AC, 0x2122, *range(0x2150, 0x215F), 0x2190, 0x2191, 0x2192, 0x2193, 0x2212, 0x2215, 0x00D7]
FACES = [
    ('Newsreader[', '../../public/fonts/v1/newsreader.woff2', {'wght': (400, 700), 'opsz': (16, 72)}),
    ('Newsreader-Italic[', '../../public/fonts/v1/newsreader-italic.woff2', {'wght': (400, 600), 'opsz': (16, 72)}),
    ('HankenGrotesk[', 'hanken-grotesk.woff2', {'wght': (400, 800)}),
    ('CourierPrime-Regular', 'courier-prime.woff2', None),
    ('CourierPrime-Bold', 'courier-prime-bold.woff2', None),
    ('CutiveMono-Regular', 'cutive-mono.woff2', None),
]
os.makedirs(OUT, exist_ok=True)
for start, out, limits in FACES:
    name = next(f for f in os.listdir(SRC) if f.startswith(start))
    font = TTFont(os.path.join(SRC, name))
    if limits:
        font = instantiateVariableFont(font, limits)
    buf = io.BytesIO()  # a fresh read, or the subsetter trips on glyphs the limits emptied
    font.save(buf)
    font = TTFont(buf)
    o = Options()
    o.flavor, o.layout_features, o.hinting = 'woff2', ['kern', 'liga', 'calt', 'ccmp', 'locl', 'mark', 'mkmk', 'lnum', 'tnum', 'pnum', 'onum', 'frac', 'numr', 'dnom'], False
    s = Subsetter(o)
    s.populate(unicodes=LATIN)
    s.subset(font)
    font.flavor = 'woff2'
    path = os.path.join(OUT, out)
    font.save(path)
    print(out, round(os.path.getsize(path) / 1024), 'KB')
