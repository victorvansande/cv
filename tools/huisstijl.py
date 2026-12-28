#!/usr/bin/env python3
"""Maakt het huisstijlboekje op de portfolio (28 dec 2026, Victors vraag) uit bronnen/huisstijl/boek.html:

    python3 tools/huisstijl.py

- bronnen/huisstijl/beeld/omslag.jpg, uit omslag.html
- assets/docs/huisstijl.pdf, met tools/pdf.js
- de voorproef in het venster: assets/docs/voorproef/huisstijl-1.jpg tot -13.jpg
- het beeld op de pagina: het omslag met vier bladen ernaast (gsm: enkel het omslag)

Daarna: data-bytes in portfolio/index.html (het script zegt welk getal), en data-paginas als het
aantal bladen verandert. Nodig: Playwright, pdftoppm (poppler) en Pillow. Bijwerken enkel als een
vaste regel van het ontwerp verandert, niet bij elke kleine aanpassing van de site.
"""
import glob
import os
import subprocess
import tempfile
from pathlib import Path

from PIL import Image

HIER = Path(__file__).resolve().parent.parent
PDF = HIER / "assets/docs/huisstijl.pdf"
VOORPROEF = 13  # tot en met "In gebruik": het logo, de pil met een foto en scherpstellen
NAAST = (7, 19, 27, 15)  # de bladen naast het omslag, twee op twee

env = dict(os.environ, NODE_PATH=os.environ.get("NODE_PATH") or subprocess.check_output(["npm", "root", "-g"], text=True).strip())
OMSLAG = """
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1123, height: 794 }, deviceScaleFactor: 3 });
  await p.goto("file://" + process.cwd() + "/bronnen/huisstijl/omslag.html", { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  await p.screenshot({ path: "bronnen/huisstijl/beeld/omslag.jpg", type: "jpeg", quality: 90 });
  await b.close();
})();
"""
subprocess.run(["node", "-e", OMSLAG], cwd=HIER, env=env, check=True)
subprocess.run(["node", "tools/pdf.js", "bronnen/huisstijl/boek.html", str(PDF.relative_to(HIER))], cwd=HIER, env=env, check=True)
with tempfile.TemporaryDirectory() as map_:
    subprocess.run(["pdftoppm", "-r", "150", "-png", str(PDF), f"{map_}/b"], check=True)
    bladen = [Image.open(p).convert("RGB") for p in sorted(glob.glob(f"{map_}/b-*.png"))]
    for i, b in enumerate(bladen[:VOORPROEF], 1):
        b.resize((1400, 990), Image.LANCZOS).save(HIER / f"assets/docs/voorproef/huisstijl-{i}.jpg", quality=84, optimize=True, progressive=True)
    b, h = 700, 495
    beeld = Image.new("RGB", (4 * b, 2 * h))
    beeld.paste(bladen[0].resize((2 * b, 2 * h), Image.LANCZOS), (0, 0))
    for i, n in enumerate(NAAST):
        beeld.paste(bladen[n - 1].resize((b, h), Image.LANCZOS), ((2 + i % 2) * b, i // 2 * h))
    beeld.resize((1600, 566), Image.LANCZOS).save(HIER / "assets/designs/huisstijl.jpg", quality=90, optimize=True, progressive=True)
    for w in (1400, 2640):
        beeld.resize((w, round(w * h / (2 * b))), Image.LANCZOS).save(HIER / f"portfolio/assets/huisstijl-{w}.webp", quality=88, method=6)
    bladen[0].resize((800, 566), Image.LANCZOS).save(HIER / "portfolio/assets/huisstijl-omslag-800.webp", quality=88, method=6)
print(f"{len(bladen)} bladen, data-bytes={PDF.stat().st_size}")
