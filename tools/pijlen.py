#!/usr/bin/env python3
"""Tekent de pijltjes van de site en zet ze in fonts/fonts.css (28 dec 2026, Victors akkoord).

Familjen Grotesk heeft geen → ← ↗ ↔, dus tekende elk toestel ze in een eigen letter. Dit maakt
een lettertype met enkel die tekens (en ↑ ↓, zodat ze bij elkaar passen): één lijn van zo’n 9 %
van de lettergrootte, dus 1,5 px bij 17 px, met ronde uiteinden zoals de iconen. Het staat als
data in fonts.css, dus zonder extra verzoek, voor elke dikte van
Familjen Grotesk apart: met één regel voor alle diktes samen kiest de browser enkel dit bestand en
valt al de gewone tekst terug op een andere letter.
    python3 tools/pijlen.py      (vraagt fonttools en brotli)
"""
import base64, io, math, pathlib, re
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

DIK, MIDDEN = 88, 270  # lijndikte en hoogte van de as, op 1000
KOP = 215

def staaf(pen, a, b):
    """een lijnstuk met ronde uiteinden"""
    r, h = DIK / 2, math.atan2(b[1] - a[1], b[0] - a[0])
    def boog(c, van):
        uit = []
        for i in range(4):
            t0, t1 = van - i * math.pi / 4, van - (i + 1) * math.pi / 4
            k = r / math.cos(math.pi / 8)
            m = (t0 + t1) / 2
            uit.append(((c[0] + k * math.cos(m), c[1] + k * math.sin(m)), (c[0] + r * math.cos(t1), c[1] + r * math.sin(t1))))
        return uit
    rond = lambda p: (round(p[0]), round(p[1]))
    start = (a[0] + r * math.cos(h + math.pi / 2), a[1] + r * math.sin(h + math.pi / 2))
    pen.moveTo(rond(start))
    pen.lineTo(rond((b[0] + r * math.cos(h + math.pi / 2), b[1] + r * math.sin(h + math.pi / 2))))
    for q, e in boog(b, h + math.pi / 2): pen.qCurveTo(rond(q), rond(e))
    pen.lineTo(rond((a[0] + r * math.cos(h - math.pi / 2), a[1] + r * math.sin(h - math.pi / 2))))
    for q, e in boog(a, h - math.pi / 2)[:-1]: pen.qCurveTo(rond(q), rond(e))
    q, e = boog(a, h - math.pi / 2)[-1]; pen.qCurveTo(rond(q), rond(start))
    pen.closePath()

def teken(lijnen):
    pen = TTGlyphPen(None)
    for a, b in lijnen: staaf(pen, a, b)
    g = pen.glyph(); g.flags[0] |= 0x40  # de lijnstukken overlappen
    return g

M = MIDDEN
rechts = [((100, M), (720, M)), ((720 - KOP, M + KOP), (720, M)), ((720 - KOP, M - KOP), (720, M))]
links = [((820 - x1, y1), (820 - x2, y2)) for (x1, y1), (x2, y2) in rechts]
op = [((310, M - 300), (310, M + 300)), ((310 - KOP, M + 300 - KOP), (310, M + 300)), ((310 + KOP, M + 300 - KOP), (310, M + 300))]
neer = [((x1, 2 * M - y1), (x2, 2 * M - y2)) for (x1, y1), (x2, y2) in op]
schuin = [((100, M - 210), (520, M + 210)), ((210, M + 210), (520, M + 210)), ((520, M - 100), (520, M + 210))]
beide = [((100, M), (900, M)), ((900 - KOP, M + KOP), (900, M)), ((900 - KOP, M - KOP), (900, M)), ((100 + KOP, M + KOP), (100, M)), ((100 + KOP, M - KOP), (100, M))]
TEKENS = {0x2190: ("links", links, 820), 0x2191: ("op", op, 620), 0x2192: ("rechts", rechts, 820), 0x2193: ("neer", neer, 620), 0x2194: ("beide", beide, 1000), 0x2197: ("schuin", schuin, 620)}

fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder([".notdef"] + [n for n, _, _ in TEKENS.values()])
fb.setupCharacterMap({c: n for c, (n, _, _) in TEKENS.items()})
fb.setupGlyf({".notdef": TTGlyphPen(None).glyph(), **{n: teken(l) for n, l, _ in TEKENS.values()}})
glyf = fb.font["glyf"]
fb.setupHorizontalMetrics({".notdef": (500, 0), **{n: (b, glyf[n].xMin) for n, _, b in TEKENS.values()}})
fb.setupHorizontalHeader(ascent=900, descent=-300)
fb.setupNameTable({"familyName": "Pijlen", "styleName": "Regular"})
fb.setupOS2(sTypoAscender=900, sTypoDescender=-300, sTypoLineGap=0, usWinAscent=900, usWinDescent=300)
fb.setupPost(keepGlyphNames=False)
fb.font.flavor = "woff2"
uit = io.BytesIO(); fb.save(uit)
data = base64.b64encode(uit.getvalue()).decode()
regels = "".join(
    f"@font-face {{ font-family: 'Familjen Grotesk'; font-style: {stijl}; font-weight: {dikte}; src: url(data:font/woff2;base64,{data}) format('woff2'); unicode-range: {', '.join(f'U+{c:04X}' for c in TEKENS)}; }}\n"
    for stijl, dikte in (("normal", 400), ("normal", 500), ("normal", 600), ("italic", 400)))
css = pathlib.Path(__file__).resolve().parent.parent / "fonts" / "fonts.css"
kop = "/* De pijltjes, zelf getekend (tools/pijlen.py): die staan niet in het lettertype */\n"
t = re.sub(re.escape(kop) + r"(?:@font-face [^\n]*\n)*", "", css.read_text(encoding="utf8"))
css.write_text(t.rstrip("\n") + "\n" + kop + regels, encoding="utf8", newline="\n")
print(len(uit.getvalue()), "bytes")
