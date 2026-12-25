#!/usr/bin/env python3
"""Maakt het beeld "Eén dag" boven de fotogalerij (assets/peek/dag.* en dag-gsm.*).

Vijf eigen foto's lopen in elkaar over op één horizon, van ochtendmist naar sterren.
Per foto: de naam in assets/photos/, waar haar horizon ligt (deel van de hoogte) en welk
stuk van de breedte in beeld komt (het midden). Een foto vervangen: pas F aan, draai
`python3 tools/dag.py`, bekijk het resultaat op 390 en 1280 px, en hoog ?v= op in index.html.
Nodig: Pillow en numpy. Uitvoer: webp, met een jpg voor wie geen webp toont.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HIER = Path(__file__).resolve().parent.parent
UIT = Path(sys.argv[1]) if len(sys.argv) > 1 else HIER / "assets/peek"
F = [
    ("mist-akker", .735, .36),
    ("strand-wind", .60, .45),
    ("zonsondergang-heuvels", .80, .50),
    ("maansikkel-sparren", .74, .55),
    ("melkweg-sterrenhemel", .70, .42),
]


def dag(naam, breed, hoog, over, horizon):
    """over = hoeveel pixels twee buren in elkaar overlopen."""
    n = len(F)
    b = (breed + over * (n - 1)) / n  # breedte van elke foto, met de overgangen erbij
    som, gewicht = np.zeros((hoog, breed, 3)), np.zeros((hoog, breed, 1))
    for i, (foto, h, midden) in enumerate(F):
        im = Image.open(HIER / f"assets/photos/{foto}.jpg").convert("RGB")
        # groot genoeg voor de breedte, en voor wat er boven en onder de horizon nodig is
        k = max(b / im.width, horizon * hoog / (h * im.height), (1 - horizon) * hoog / ((1 - h) * im.height))
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        y = min(max(round(h * im.height - horizon * hoog), 0), im.height - hoog)
        x = min(max(round(midden * im.width - b / 2), 0), im.width - round(b))
        x0 = round(i * (b - over))
        deel = np.asarray(im.crop((x, y, x + round(b), y + hoog)), float)[:, : breed - x0]
        t = np.arange(deel.shape[1])
        w = np.ones(len(t))
        if i:
            w = np.minimum(w, np.clip(t / over, 0, 1))
        if i < n - 1:
            w = np.minimum(w, np.clip((b - t) / over, 0, 1))
        w = (w * w * (3 - 2 * w))[None, :, None] + 1e-6
        som[:, x0 : x0 + len(t)] += deel * w
        gewicht[:, x0 : x0 + len(t)] += w
    beeld = Image.fromarray((som / gewicht).clip(0, 255).astype("uint8"))
    beeld.save(UIT / f"{naam}.webp", quality=86, method=6)
    beeld.save(UIT / f"{naam}.jpg", quality=84, optimize=True, progressive=True)


# de horizon ligt hoger dan de titel, die onderaan in het beeld staat; op gsm neemt die meer plaats in
dag("dag", 2400, 560, 260, .66)
dag("dag-gsm", 1080, 700, 150, .48)
