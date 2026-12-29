#!/usr/bin/env python3
"""Maakt het app-icoon opnieuw uit het echte logo (bronnen/huisstijl/logo/logo-op-donker.svg).

    NODE_PATH=$(npm root -g) python3 tools/iconen.py

Schrijft in assets/icons/ twee bronnen en hun png's:
- icon-full.svg      logo 50 % van de tegel hoog: apple-touch-icon.png (180), icon-192.png, icon-512.png
- icon-maskable.svg  logo 45,8 %: icon-maskable-192.png en -512.png, voor Android. Daar mag een
                     toestel er een cirkel uit knippen: alles blijft binnen de veilige 80 %.
Op 180, 192 en 512 px vallen de boven- en onderkant op hele pixels, dus scherp. Een kopie van
icon-full.svg gaat naar bronnen/huisstijl/logo/logo-vierkant.svg. De favicon (favicon.svg) heeft een
eigen raster en blijft hier buiten. Hoog daarna ?v= op, zie CLAUDE.md ("Favicon en app-icoon").
"""
import pathlib, re, subprocess
R = pathlib.Path(__file__).resolve().parent.parent
I = R / 'assets/icons'
logo = (R / 'bronnen/huisstijl/logo/logo-op-donker.svg').read_text(encoding='utf8')
B, H = map(int, re.search(r'viewBox="0 0 (\d+) (\d+)"', logo).groups())
binnen = re.search(r'<svg[^>]*>(.*)</svg>', logo, re.S).group(1).strip()
taken = []
for naam, hoog, pngs in (('icon-full', 50, {'apple-touch-icon': 180, 'icon-192': 192, 'icon-512': 512}),
                         ('icon-maskable', 100 * 88 / 192, {'icon-maskable-192': 192, 'icon-maskable-512': 512})):
    s = hoog / H
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><!-- Gemaakt door tools/iconen.py uit logo-op-donker.svg -->'
           f'<rect width="100" height="100" fill="#0c0a0a"/><g transform="translate({(100 - B * s) / 2:.4f} {(100 - hoog) / 2:.4f}) scale({s:.7f})">{binnen}</g></svg>\n')
    (I / f'{naam}.svg').write_text(svg, encoding='utf8')
    if naam == 'icon-full': (R / 'bronnen/huisstijl/logo/logo-vierkant.svg').write_text(svg, encoding='utf8')
    taken += [(svg, px, str(I / f'{png}.png')) for png, px in pngs.items()]
js = '''const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [svg,px,uit] of JSON.parse(require('fs').readFileSync(0))){const p=await b.newPage({viewport:{width:px,height:px}});
await p.setContent('<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>'+svg);await p.screenshot({path:uit});await p.close()}
await b.close()})()'''
import json
subprocess.run(['node', '-e', js], input=json.dumps(taken), text=True, check=True)
