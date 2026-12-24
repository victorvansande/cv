# Victor Van Sande, CV en portfolio

Een statische one-page portfolio. Elke sectie opent met een eigen foto in
breedbeeld en neemt daar haar kleuren van over. Weinig beweging, alles staat
open. Geen build-stap: pure HTML, CSS en JavaScript.

Live: <https://victorvansande.be/> (eigen domein via `CNAME`; het oude adres victorvansande.github.io/cv stuurt door)

## Structuur

| Bestand | Rol |
|---|---|
| `index.html` | De volledige one-page site (secties: home, werk, ervaring, opleiding met masterproef, over mij, KSA, contact) |
| `style.css` | Paletten per sectie (`.g-*`), layout, responsive |
| `main.js` | Interacties: taal, toegankelijkheid, menu, lightbox |
| `v1/` | De vorige versie van de site, ongewijzigd bewaard in de repo (sinds nov 2026 niet meer op de site, zie `_config.yml`) |
| `portfolio/` | Het ontwerp- en projectwerk op een eigen pagina, met de showreel (`reel.js`, pas geladen bij een klik); zie `portfolio/README.md` |
| `hub/` | De pagina met al mijn sites en apps; zie `hub/README.md` |
| `gsm.js` | De kortere versie op gsm (tot 700 px, en liggend): rijen die openklappen en de tabjes bij Over mij |
| `overgang.js` | Gedeeld door het cv, de hub en de portfolio: de overgang ertussen, de andere pagina's vooraf ophalen, je plaats bewaren bij het draaien van een gsm, en ingeklapte tekst vindbaar houden |
| `i18n.js` | Engelse vertalingen (NL staat inline in `index.html` via `data-i18n`) |
| `404.html` | Custom 404-pagina in dezelfde stijl |
| `over.html`, `opleiding.html`, `ervaring.html`, `contact.html` | Redirect-stubs die oude multi-page URL's doorsturen naar de juiste sectie van `index.html` |
| `serve.ps1` | Lokale dev-server (PowerShell) |
| `cv-print.html` | Print-geoptimaliseerde bron voor de downloadbare CV-PDF |
| `fonts/` | De lettertypes, zelf gehost (`fonts.css` met de `@font-face`-regels, woff2 uit Fontsource, licentie SIL OFL 1.1 in de map) |
| `_config.yml` | Houdt interne bestanden van de site (werkafspraken, hulpscripts, bronnen van de PDF's, `v1/`); GitHub Pages bouwt met Jekyll |
| `assets/` | Profielfoto, diplomascans (afgeschermd als PNG; de originelen in `assets/originelen/`, niet op de site), CV-PDF, masterproef-PDF, og-image + bron/script, favicon en app-iconen (`assets/icons`, script `icon-gen.ps1`) |
| `ONTWERP.md` | Regelboek van het ontwerp: keuzes en hun reden, kleuren per hoofdstuk, wat afgewezen is, stappenlijsten per soort wijziging |
| `CLAUDE.md`, `SCHRIJFSTIJL.md` | Werkafspraken en technische valkuilen, en de schrijfstijl |
| `manifest.webmanifest` | Naam en iconen voor wie de site aan het startscherm toevoegt |

## Functies

- **Kleuren**: vast per sectie, afgeleid van de foto bovenaan die sectie
- **Taal**: NL/EN-schakelaar; vertalingen via `data-i18n` in `index.html`, Engelse teksten in `i18n.js`
- **Toegankelijkheid**: toggle voor minder beweging / hoger contrast
- **Cache-busting**: versies via `?v=N` op `style.css` / `i18n.js` / `main.js` (ophogen bij een wijziging)
- **Lettertypes**: lokaal in `fonts/`, er gaat geen verkeer naar Google Fonts

## Lokaal bekijken

Open `index.html` rechtstreeks, of start de dev-server:

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
# → http://localhost:5180/
```

## Hosten

Statisch: push naar GitHub met Pages aan, of sleep de map in Netlify/Vercel.

## De CV-PDF bijwerken

`assets/cv-victor-van-sande.pdf` wordt los gerenderd uit `cv-print.html`
(headless Edge, `--print-to-pdf`). Bij inhoudelijke wijzigingen op de site
moet de PDF apart opnieuw gegenereerd worden, want die loopt niet automatisch mee.

## De link-preview afbeelding bijwerken

`assets/og-image.jpg` (getoond bij het delen van de link) wordt gerenderd uit
`assets/og-source.html`. Regenereren met:

```powershell
powershell -ExecutionPolicy Bypass -File assets/og-gen.ps1
```

## Naamsvermelding

De lettertypes (Big Shoulders Display, Familjen Grotesk) staan onder de SIL Open Font License 1.1; de licentieteksten staan in `fonts/`.

De iconen bij de contactgegevens komen uit Streamline Flex (lijnversie) van
Streamline (streamlinehq.com), onder de licentie CC BY 4.0
(https://creativecommons.org/licenses/by/4.0/). Ze staan ongewijzigd als
inline svg in `index.html`.

Het tandwiel van de instellingen komt uit Lucide (lucide.dev, licentie ISC,
Copyright (c) Lucide Contributors), als inline svg in `index.html`.
