#!/usr/bin/env python3
"""Maakt voorproef.js: per foto op het cv een wazig beeldje van 64 px (zo'n 350 bytes).

Terwijl een foto nog laadt, staat dat beeldje op haar plaats (28 dec 2026, Victors keuze C uit
drie, zie ONTWERP.md). Komt er een foto bij in index.html of verandert er een: draai
`python3 tools/voorproef.py` en hoog ?v= van voorproef.js op in index.html. Nodig: Pillow.
De beeldjes worden klein vervaagd: de browser rekt ze uit, dus Safari hoeft niets te vervagen.
"""
import base64
import io
import re
from pathlib import Path

from PIL import Image, ImageFilter

HIER = Path(__file__).resolve().parent.parent
NIET = {"zon-hero"}  # de hero heeft haar eigen opening


def beeldje(pad):
    im = Image.open(pad).convert("RGB")
    im.thumbnail((480, 480))
    im = im.filter(ImageFilter.GaussianBlur(13))
    im.thumbnail((64, 64), Image.LANCZOS)
    uit = io.BytesIO()
    im.save(uit, "WEBP", quality=82, method=6)
    return base64.b64encode(uit.getvalue()).decode()


html = (HIER / "index.html").read_text()
fotos = {Path(p).stem: HIER / p for p in re.findall(r'<img[^>]+src="(assets/photos/[^"?]+)', html)}
regels = [f'    "{n}": "{beeldje(p)}",' for n, p in sorted(fotos.items()) if n not in NIET]
js = HIER / "voorproef.js"
tekst = js.read_text()
begin, eind = tekst.index("    /* beeldjes */"), tekst.index("    /* einde */")
js.write_text(tekst[:begin] + "    /* beeldjes */\n" + "\n".join(regels) + "\n" + tekst[eind:])
print(len(regels), "foto's,", js.stat().st_size // 1024, "KB")
