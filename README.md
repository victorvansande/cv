# Victor Van Sande, cv en portfolio

Drie statische pagina's die samen één site vormen: het cv, het ontwerpwerk en een overzicht van
sites en apps. Elk hoofdstuk van het cv opent met een eigen foto en neemt daar zijn kleuren van
over. Geen framework en geen build: pure HTML, CSS en JavaScript, dus wat hier staat, is wat de
browser krijgt.

Live: <https://victorvansande.be/>, <https://victorvansande.be/portfolio/> en
<https://victorvansande.be/hub/>

## Structuur

### Op de site

| Plek | Rol |
|---|---|
| `index.html` | Het cv: Portfolio, Ervaring, Opleidingen met de masterproef, Over mij, KSA Herentals en Contact |
| `style.css` | De stijl van het cv, met bovenaan een inhoudstafel |
| `overgang.js` | Wat de drie pagina's delen: hulpjes voor de andere scripts, de overgang ertussen, ingeklapte tekst vindbaar houden |
| `main.js` | De interacties van het cv, met bovenaan een inhoudstafel |
| `afbreken.js` | Breekt een lang woord af op zijn naad, enkel waar de regel anders een gat laat |
| `gsm.js` | De kortere versie op gsm: rijen die openklappen en de tabjes bij Over mij |
| `lint.js` | De lopende band onder Contact |
| `voorproef.js` | Een wazig beeldje per foto, tot ze geladen is (gemaakt met `tools/voorproef.py`) |
| `i18n.js` | De Engelse teksten (Nederlands staat in `index.html`) |
| `portfolio/` | Het ontwerp- en projectwerk, met de showreel; zie `portfolio/README.md` |
| `hub/` | Alle sites en apps, met drie demo's; zie `hub/README.md` |
| `assets/` | Foto's, diploma's, documenten, iconen en de PDF's van het cv |
| `fonts/` | De lettertypes, zelf gehost en gedeeld door de drie pagina's |
| `404.html` | De foutpagina in dezelfde stijl |
| `over.html`, `opleiding.html`, `ervaring.html`, `contact.html` | Sturen oude adressen door naar de juiste sectie |
| `manifest.webmanifest`, `favicon.ico`, `robots.txt`, `CNAME`, `bijgewerkt.json` | Het app-icoon, het icoon in het tabblad, de regels voor zoekmachines, het domein en de maand van de laatste aanpassing |

### Enkel in de repo

`_config.yml` houdt dit van de site.

| Plek | Rol |
|---|---|
| `bronnen/` | De html waaruit de PDF's van het cv en de linkafbeeldingen gemaakt worden |
| `tools/` | Scripts om te maken en na te kijken, zie hieronder |
| `assets/originelen/` | De onbewerkte diplomascans; op de site staan afgeschermde versies |
| `v1/` | De vorige versie van de site, ongewijzigd bewaard |
| `CLAUDE.md`, `ONTWERP.md`, `SCHRIJFSTIJL.md` | De werkafspraken en technische valkuilen, het regelboek van het ontwerp en de schrijfstijl |
| `.claude/` | Vaardigheden voor Claude: solliciteren, een audit en een controle van de interface (die laatste is overgenomen; `skills-lock.json` onthoudt van waar), en `launch.json` voor de lokale server |

## Lokaal bekijken

```bash
python3 -m http.server 4322
```

Op Windows zonder Python:

```powershell
powershell -ExecutionPolicy Bypass -File tools/serve.ps1
```

## Hosten

GitHub Pages bouwt de site bij elke push naar `main`. Wijzigt een stylesheet of een script, hoog
dan de `?v=N` erachter op in elke pagina die het laadt: anders zien bezoekers nog de oude versie.

## Hulpscripts

De scripts in JavaScript draaien met Playwright (`NODE_PATH=$(npm root -g) node tools/...`).

| Script | Doet |
|---|---|
| `pdf.js` | Maakt de drie PDF's van het cv opnieuw uit `bronnen/`. Ze volgen de site niet vanzelf |
| `huisstijl.py` | Maakt het huisstijlboekje op de portfolio en zijn voorproef uit `bronnen/huisstijl/` |
| `og.js [cv\|hub\|portfolio\|thesis]` | Maakt de afbeelding die verschijnt als iemand de link deelt |
| `shot.js <map>` | Schermafdrukken op pc en gsm, met de fouten in de console |
| `ontwerp.js` | Kijkt na of de stijl de vaste maten volgt (zonder Playwright) |
| `witruimte.js` | Meet de afstanden tussen wat zichtbaar is |
| `dag.py` | Maakt het beeld boven de fotogalerij uit vijf foto's (Python met Pillow en numpy) |
| `voorproef.py` | Maakt de wazige beeldjes in `voorproef.js` (Python met Pillow) |
| `zon-glas.sh` | Maakt de vervaagde zon in de letters van de hero uit `zon-hero.jpg` (ImageMagick) |
| `fitness-demo.js <map>` | Maakt de demo van de Fitness hub opnieuw uit de echte app |
| `iconen.py` | Het app-icoon voor het beginscherm, uit het logo |
| `serve.ps1`, `og-gen.ps1`, `icon-gen.ps1` | Voor Windows: de lokale server, de linkafbeelding en de iconen |

## Naamsvermelding

De lettertypes (Big Shoulders Display, Familjen Grotesk) staan onder de SIL Open Font License 1.1;
de licentieteksten staan in `fonts/`.

De iconen in de hero en bij de contactgegevens komen uit Streamline Flex (lijnversie) van Streamline
(streamlinehq.com), onder de licentie CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Ze
staan ongewijzigd als inline svg in `index.html`.

De logo's in `assets/logos/` van de scholen, Gekkoo en KSA Herentals zijn van die organisaties zelf en
dienen enkel als verwijzing. `merk.svg` en `merk-glas.svg` zijn Victors eigen logo, voor de grote foto's.
Bron (27 dec 2026): uantwerpen.be, thomasmore.be en, voor KdG, Wikimedia Commons. Ze zijn herleid tot
één kleur, verder ongewijzigd (van KdG enkel de letters).

Het tandwiel van de instellingen komt uit Lucide (lucide.dev, licentie ISC, Copyright (c) Lucide
Contributors), als inline svg in `index.html`.
