# Portfolio · Victor Van Sande

Het ontwerp- en projectwerk op een eigen pagina (21 dec 2026, Victors akkoord), live op
`https://victorvansande.be/portfolio/`. Ze vervangt de draaiende galerij onderaan
Portfolio op het cv; de reden staat in `../ONTWERP.md`. De werkafspraken van het cv
(`../CLAUDE.md`) gelden ook hier.

Geen framework en geen build:

- `index.html`: de inhoud, Nederlands inline en Engels in `data-en`, `data-en-alt`,
  `data-en-aria` en `data-en-href`.
- `../hub/style.css`, `../hub/main.js` en `../hub/fonts/`: de basis, gedeeld met de hub
  (menubalk, titel, taal, licht en donker, zwevende knoppen, voettekst).
- `style.css`: het palet van Portfolio (`g-schelde` van het cv, samen aanpassen), de
  stukken, het venster en de showreel.
- `main.js`: het venster, `?stuk=...` in het adres en het ophalen van de showreel.
- `reel.js`: de showreel, pas geladen bij een klik.
- `../overgang.js`: de overgang van en naar het cv.

## Een stuk toevoegen

1. **Bestanden.** Het beeld als jpg in `../assets/designs/`, en webp-versies in `assets/`
   met de breedte in de naam: 560 en 900 px voor een poster, 1400 of 1100 voor een breed
   stuk, 420 voor een rij in de lijst. Bij een document ook de PDF in `../assets/docs/` en
   de eerste vijf pagina's als `../assets/docs/voorproef/<naam>-1.jpg` tot `-5.jpg`.
2. **Een `<article class="stuk">`** bij Ontwerp of een `<li class="stuk rij">` bij Papers
   en presentaties, met één link op de titel. Die draagt `data-stuk` (de naam in het
   adres, voor een document gelijk aan de bestandsnaam) en bij een document ook
   `data-paginas`, `data-voorproef` en `data-bytes`.
3. **Eén zin** die zegt wat het is, met enkel feiten uit het stuk zelf. Ze staat ook in het venster
   (`.v-zin`, `main.js`, sinds 24 dec 2026 op elk scherm); op gsm staat ze bij de papers enkel daar.
4. **Groepswerk?** Dan het label `.groep` in de regel met de soort. Enkel als het document
   of Victor het zegt, en zonder namen van anderen.
5. **Het aantal** ophogen: `.titel-aantal`, de telling in `.springt`, `.luik-n` op het
   cv en `assets/og-source.html`.
6. Cache-versies `?v=N` ophogen bij wat wijzigt.

Een uitgewerkte case (`.case`: doel, aanpak, resultaat) is bedoeld voor werk met een
aantoonbaar resultaat, zoals later de stukken van Gekkoo en KSA. Op gsm zit dat deel achter een tik:
neem dus ook de knop `.case-knop` en het omhulsel `.vouw` over, met een eigen `id`.

## Gsm

Tot 700 px, en op een liggende gsm, veeg je door het ontwerpwerk en zijn de papers korte rijen (24 dec 2026). De balk
onderaan, de lettermaten en het openklappen deelt deze pagina met de hub: zie `../hub/README.md`,
"Gsm".

## Linkafbeelding

`assets/og-image.jpg` komt uit `assets/og-source.html`: serveer de repo
(`python3 -m http.server 4322`) en maak met Playwright een screenshot van
`/portfolio/assets/og-source.html` op 1200 × 630 als jpeg (kwaliteit 88), nadat
`document.fonts.ready` klaar is.
