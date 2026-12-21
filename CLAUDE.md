# Werkafspraken voor Claude in deze repo

Dit bestand bundelt de afspraken die tot nu toe enkel in het lokale geheugen van
Claude stonden, zodat een sessie op een andere machine of in de cloud er
meteen mee verder kan. De repo is **publiek**: hier staat bewust niets dat niet
ook al op de site zelf te vinden is.

Over de site zelf (structuur, kleuren, hosten) gaat [README.md](README.md). Over
de schrijfstijl gaat [SCHRIJFSTIJL.md](SCHRIJFSTIJL.md). Het ontwerp (keuzes en
hun reden, de kleuren per hoofdstuk, wat afgewezen is, en stappenlijsten per
soort wijziging) staat in [ONTWERP.md](ONTWERP.md).

## Vaste afspraken

- **Communicatie met Victor gebeurt in het Nederlands.**
- **Na elke afgeronde wijziging meteen committen en pushen** naar `origin`
  (`github.com/victorvansande/cv`, branch `main`), zonder eerst te vragen. De
  site draait op GitHub Pages vanaf de root van `main`, dus een push is
  tegelijk de publicatie. Push als laatste stap van een taak, niet per losse
  edit, en meld de commit-hash in de samenvatting.
- **In een cloudsessie** krijgt Claude een eigen werkbranch toegewezen
  (bijvoorbeeld `main-xxxxxx`). Victor heeft uitdrukkelijk toestemming gegeven
  om daar niet op te blijven hangen: commit op de werkbranch, push die, en zet
  `main` daarna meteen gelijk met `git push origin <werkbranch>:main`. Dat moet
  een fast-forward zijn; lukt dat niet omdat `main` intussen verder staat, dan
  eerst `git fetch origin main` en `git merge origin/main`, nooit force-pushen.
  Pas na de push naar `main` staat de wijziging live. Geen pull request maken.
- **"Laatst bijgewerkt" in de voettekst volgt de laatste aanpassing**, niet de
  kalender (Victors vraag, dec 2026): komt er in een nieuwe maand ook maar één
  wijziging, dan toont de site die maand; wie een maand niets wijzigt, ziet nog
  de vorige. Dit gebeurt vanzelf: GitHub Pages bouwt de site met Jekyll bij elke
  push naar `main`, Jekyll schrijft dat moment in `bijgewerkt.json` (`site.time`,
  tijdzone Europe/Brussels in `_config.yml`), en `main.js` ("Laatst bijgewerkt")
  zet de maand in beide voetteksten, ook na een taalwissel. Zet daarnaast bij
  elke commit in een nieuwe maand de terugvaltekst gelijk (`footer_updated`: de
  twee spans in `index.html` en de Engelse in `i18n.js`, notatie "Dec 2026"):
  die tonen bezoekers zonder script en de lokale server, waar Jekyll niet draait.
  `bijgewerkt.json` mag nooit in `exclude:` van `_config.yml` komen.
- **Cache-versie ophogen** bij elke wijziging aan `style.css`, `main.js`,
  `i18n.js` of een ander script (`reel.js`, `galerij.js`, `stapel.js`, `lint.js`, `overgang.js`; die laatste ook in `hub/index.html`): de `?v=N` in de kop van `index.html` (bij de stylesheet en de
  scripts). Anders zien
  bezoekers de oude versie.
- **Alle tekst in Victors eigen schrijfstijl**: de site, beide cv's en de
  Engelse versie. Lees eerst [SCHRIJFSTIJL.md](SCHRIJFSTIJL.md). De
  kern: geen em-dashes (ook geen `&mdash;`), geen antithese-koppen, geen
  "van X tot Y", geen "niet X maar Y", geen aforismen. Zinnen hangen aan
  elkaar via `Dit`/`Deze`, voorbeelden openen met `Zo`, nuance via `doorgaans`,
  `al dan niet`, `vrij`. Feiten, cijfers en data blijven altijd ongewijzigd.
- **De PDF's altijd mee bijwerken.** Elke aanpassing aan de inhoud of de stijl
  van het cv (teksten, data, vertalingen, kleuren, vormen zoals de portretpil of
  de hoeken) gaat ook naar `cv-print.html`, `cv-print-en.html` en, voor de
  inhoud, `cv-print-ats.html`. Genereer daarna alle drie de PDF's opnieuw
  (`tools/pdf.js`, zie onderaan) en controleer dat ze op 2 bladen blijven. Ook de
  linkafbeelding (`assets/og-source.html`) volgt mee als naam, rol of stijl
  verandert. Meld in de samenvatting welke PDF's opnieuw gemaakt zijn.
- **Lees ONTWERP.md voor elke wijziging aan het ontwerp** en volg de stappenlijst
  van die soort wijziging (foto, palet, hoofdstuk, inhoud, knop). Leidt een
  gesprek tot een nieuwe keuze of wordt een voorstel afgewezen, vul ONTWERP.md
  dan aan in dezelfde commit, met de reden. Stel niets opnieuw voor dat daar als
  afgewezen staat, tenzij Victor er zelf om vraagt.
- **Kleine, gerichte wijzigingen.** Victor vraagt doorgaans om fijnafstelling,
  geen herontwerp. Grotere ingrepen eerst voorstellen.

## Grenzen

- **Geen sollicitatie-specifieke cv's in deze repo.** Die horen niet in een
  publieke repo; ze gaan als los bestand naar Victor.
- **Solliciteren** (sinds dec 2026, Victors vraag): stuurt Victor een vacature
  door, of typt hij `/solliciteer`, volg dan de skill in
  `.claude/skills/solliciteer/` (`SKILL.md`). Die maakt een motivatiebrief en een
  aangepast cv als PDF in de scratchpad, en een begeleidende mail die klaar is om
  te versturen, met een sjabloon voor de brief in de stijl
  van `cv-print.html` en een script dat maakt en controleert (`maak.js`). De map
  begint met een punt, dus Jekyll zet ze niet op de site.
- **Audit** (sinds dec 2026, Victors vraag): typt Victor `/audit`, volg dan de
  skill in `.claude/skills/audit/` (`SKILL.md`, met `checklists.md`, een
  sjabloon voor het rapport en drie scripts: `inventaris.py`, `ai-tells.py` en
  `scan-web.js`). Twee sporen (Victors vraag): wat veilig en nodig is, voert de
  audit meteen uit; al de rest (kritiek, groot, inhoud, smaak) komt als genummerde
  lijst, die hij na de audit uitvoert voor de nummers die Victor kiest. Grote
  ingrepen voorstellen mag en moet, ook AI-tells in tekst, ontwerp en code. Draai
  `ai-tells.py` hier met `--sluit-uit v1,SCHRIJFSTIJL.md` (archief, en een
  stijlgids die de verboden patronen citeert). De skill is algemeen, voor elk
  project; deze afspraken gaan erin voor. Het rapport gaat naar de scratchpad,
  niet in deze publieke repo.
- **Domein** (sinds nov 2026): de site draait op `victorvansande.be` (bestand
  `CNAME` in de root, door Victor op GitHub aangemaakt); het oude adres
  `victorvansande.github.io/cv` stuurt door. Gebruik relatieve paden, behalve in
  `404.html`: die pagina toont GitHub op elk foutief adres, ook diep (`/a/b`),
  dus daar staan paden vanaf de root (`/style.css`). Ze volgt licht of donker en
  de taal van de site (`cv-modus`, `cv-lang`; de Engelse tekst in `data-en`). De QR-code in de PDF's
  (`cv-print.html`, `cv-print-en.html`) wijst sinds nov 2026 naar
  `https://victorvansande.be`: gemaakt met het npm-pakket `qrcode` (in de
  scratchpad geïnstalleerd, niet in de repo) en nagelezen met `jsqr`, zowel uit
  de html als uit de gerenderde PDF.
- De `noindex`-metatags blijven staan, op elke html-pagina (ook `404.html`, de
  PDF-bronnen en `assets/og-source.html`). `robots.txt` laat crawlen bewust toe,
  zodat zoekmachines de `noindex` ook effectief lezen; enkel AI- en
  archiefcrawlers zijn geblokkeerd. Assistenten die de site ophalen omdat iemand er op
  dat moment naar vraagt (ChatGPT-User, Claude-User, Perplexity-User, MistralAI-User)
  mogen dat sinds dec 2026 wel (Victors keuze): een recruiter kan zo zijn cv laten
  samenvatten. Crawlers voor training en zoekindexen van AI blijven buiten. Victor vroeg eens "Disallow: /" voor alles en
  koos na uitleg voor deze aanpak (nov 2026).
- **Referenties** (sinds nov 2026, op Victors vraag): geen eigen sectie, wel
  drie knoppen bij de rol waar ze bij horen, die elk een `<dialog class="refbox">`
  openen (`data-ref`, script in `main.js` onder "Referenties"): "Referentie" bij
  Gekkoo (Sara Janssens, naast de naam, rechts uitgelijnd: `.org-titel`), "Referenties (5)" bij de master (de vijf professoren van
  UAntwerpen) en "Citaat van mijn promotor" naast "Lees de masterproef" (eerst stond
  een klein knopje midden in de regel met de promotor, wat de regel brak). De vensters
  staan buiten `<main>` (ook bereikbaar vanuit de compacte weergave) en dragen zelf
  het palet van hun hoofdstuk. De drie knoppen (en "Toon citaat" in de vensters)
  zijn een eigen soort knop: in rust een rand en tekst in het accent van het
  hoofdstuk, met het sterretje of het aanhalingsteken; bij hover golven ze zoals
  elke knop (dec 2026, Victors keuze A; eerst droegen ze de golf al in rust en
  werden ze bij hover effen inkt, zodat de hover van "Lees de masterproef" leek op
  de promotorknop in rust). Het sterretje (`.ref-ster`, een lijnster) staat in de
  kleur van de tekst en vult zich bij hover. Wie een citaat heeft, krijgt in het venster een
  knop "Toon citaat". Victor koos uitdrukkelijk om de contactgegevens van alle
  referenties te tonen, en bevestigde dat na de review van nov 2026 (die
  voorstelde de gsm-nummers weg te halen): alles blijft staan. Voeg geen referentie toe en wijzig er geen zonder zijn
  vraag. Een citaat wordt nooit herschreven: inkorten mag, enkel met hele zinnen.
  Het kruisje (`.refbox-sluit`) draagt `.doc-btn` voor zijn uiterlijk; de
  Grainient zet elke `.doc-btn` op `position: relative`, dus de absolute plaats
  van het kruisje heeft `.refbox-in >` nodig voor het gewicht. Bij het openen
  krijgt de titel de focus (`autofocus`), niet het kruisje.
  Onder "In één oogopslag" staan sinds dec 2026 zes citaten die om de 7 s
  wisselen (`.ess-citaten`, main.js "Citaten die wisselen", Victors vraag; eerst
  één, review B5), met streepjes en twee subtiele pijltjes (`.ess-pijl`): zinnen
  van Janssens, De Vries en De Bruijn, letterlijk, met eigen
  vertaalsleutels (`ess_citaat`, `ess_citaat2` tot `6`, `ess_citaat_wie`,
  `_vries`, `_bruijn`). Wie een citaat in een venster aanpast, past dit mee aan.
  `stapel.js` kopieert ze naar de achterkant van de eerste kaart, daar onder elkaar.
  De archiefversie `v1/index.html` bevat nog een oude, uitgecommentarieerde
  sectie met vier referenties; v1 staat sinds nov 2026 niet meer op de site.
- Nooit e-mails of berichten versturen zonder uitdrukkelijke toestemming.

## Hoe de code in elkaar zit (de valkuilen)

- **Taalkeuze** (sinds nov 2026, Victors vraag): bovenaan het instellingenpaneel,
  twee knoppen "Nederlands" en "English" (`.taal-keuze`, `aria-pressed`, elke taal
  in haar eigen taal). Enkel licht/donker staat nog los in de menubalk; de oude
  knop "NL EN" (`.lang-toggle`) is weg.
  De schakelaars in het paneel staan aan in wijnrood, Victors lievelingskleur
  (`--c-acc`, dat enkel daar dient: `#96324e` in licht met een lichte knop, `#a6415c`
  in donker voor 3:1 tegen de grond; dec 2026, zie ONTWERP.md).
- **Welke taal een bezoeker krijgt** (dec 2026, Victors akkoord): eerst `?lang=en` of
  `?lang=nl` in het adres (en dan onthouden), dan zijn eerdere keuze (`cv-lang`), dan
  de browser. Een browser zonder Nederlands krijgt Engels, behalve een Engelse browser
  in de tijdzone van Brussel of Amsterdam: veel Vlamingen hebben hun computer in het
  Engels. De functie staat drie keer, inline in de kop van `index.html`,
  `hub/index.html` en `404.html`, want ze moet voor de eerste paint klaar zijn: samen
  aanpassen. `applyLang(lang, bewaar)` bewaart enkel een eigen keuze (`bewaar`), nooit
  een taal die uit de browser volgt. In het Engels blijft de tekst onzichtbaar
  (`.wacht-taal`, hoogstens 3 s) tot main.js ze vertaald heeft: op een trage gsm stond
  er anders bijna een seconde Nederlands. Playwright start in het Engels en in UTC: geef
  een test `locale: "nl-BE"` en `timezoneId: "Europe/Brussels"` mee, zoals `tools/shot.js`.
- **Deelbare adressen** (dec 2026, Victors akkoord): het adres volgt wat je bekijkt,
  met `zetAdres(naam, waarde)` in main.js (en een eigen versie in `hub/main.js`),
  via `replaceState`. `?weergave=compact` (de compacte versie), `?stuk=<naam>` (een stuk
  uit de portfolio, open in zijn venster; de naam is `data-doc-slug` of het bestand van
  het beeld, bv. `struddy-pitch` of `poster-kokerjuffer`), en op de hub
  `?filter=<app|gsm|jeugdwerk|evenement|werk>`. Te combineren met `&lang=en`. Zo'n link
  slaat de intro over. Een nieuw stuk in de galerij doet vanzelf mee; hernoem een
  bestand of slug niet zonder reden, want dan breken gedeelde links. Bij `?stuk=` zet
  main.js de kaart eerst in het midden van de ring (event `toon-stuk` in galerij.js),
  want een klik op een kaart opzij draait enkel de ring.
- **Vertalingen.** Nederlands staat inline in `index.html` met `data-i18n="sleutel"`.
  Engels staat in `window.I18N.en` in `i18n.js`, als template literals. Elke
  nieuwe zichtbare tekst krijgt dus een sleutel in beide bestanden, ook
  datums, plaatsnamen en skill-tags. `applyLang()` in `main.js` neemt bij de
  eerste wissel een momentopname van de Nederlandse innerHTML; daarna roept het
  `hertelGetallen()` aan en stuurt het een `cv-layout`-event (dat het
  voorproefvenster gebruikt om zijn zinnen mee te vertalen).
- **Tellers** (`data-count`): het eindgetal staat al in de html, zodat een
  bezoeker zonder javascript of een schermlezer nooit "0" leest. Bij het in beeld
  komen klapt elk cijfer willekeurig door alle cijfers en landt dan, van links
  naar rechts, zoals een oud vertrekbord; ook `data-flap` (voor 18–65):
  `main.js` splitst elk getal in `.tel-sr` (eindgetal voor schermlezers),
  `.tel-maat` (houdt de breedte vast) en `.tel-live` (aria-hidden, telt op).
  `hertelGetallen()` zet het scheidingsteken volgens de taal (10.000 / 10,000).
  Ook kommagetallen (`data-count="4.5"` wordt 4,5 of 4.5) en een achtervoegsel
  (`data-suffix`, met `data-suffix-en` waar het Engels anders schrijft: "33 %" en
  "33%"); enkel bij gehele getallen staat het scheidingsteken gedempt.
- **Intro: de showreel** (dec 2026, Victors vraag): bij het eerste bezoek, en daarna
  hoogstens één keer per maand (Victors akkoord, dec 2026; eerst in elk nieuw
  tabblad), speelt de showreel (zie onder "Showreel") vanzelf, zoals eerst de
  typemachine-intro "Drukproef". Die is weg, samen met de typemachineletter bij
  hover over de naam, Special Elite en de inktfilter `#vel-inkt`. Het inlinescript
  in de kop zet `reel-auto` op `<html>` voor de eerste paint (`sessionStorage`
  `vvs-reel-gezien`), behalve bij minder beweging, in de compacte weergave of bij
  een link naar een sectie (`#contact`) of een deelbaar adres (`?stuk=`,
  `?weergave=compact`), en ook niet binnen 30 dagen na de vorige keer (`vvs-reel-laatst`
  in localStorage, gezet door `reel.js` als hij echt opent), bij databesparing of op een
  verbinding die de browser 2g of 3g noemt. Safari meldt de verbinding niet: daarom
  slaat `reel.js` hem ook over als er 2 s na het begin van het laden nog niets kon
  spelen. Het haalt `reel-auto` na 2,5 s zelf weg als `reel.js`
  dan nog niet geladen is (`window.__reelAuto`). Zolang `reel-auto` staat, is de
  site verborgen en enkel het donker te zien (css bij de showreel). `reel.js` opent
  de showreel zodra de lettertypes binnen zijn (dop 1,2 s), met "Overslaan" naast
  het kruisje (`.reel-over`, `reel_over`). Als intro toont hij geen slot met
  knoppen: 1,15 s na het begin van de laatste scène (`UIT`) gaat hij zelf over in de
  site, tenzij iemand zelf pauzeerde. Elke klik (niet op een knop), scroll, veeg of
  toets slaat over. De overgang ("Eclips", dec 2026, Victors vraag om een mooiere,
  soepelere overgang; eerst vaagde de showreel in 0,2 s weg en sprong de site in
  beeld): de site opent als een zonsverduistering die openbreekt. Een masker met
  een gat en een zachte rand groeit vanuit de zon in de foto van de hero (`zon()`,
  op 48 % en 59 % van de foto, met object-fit: cover meegerekend), 1,6 s aan het
  einde van de intro, 0,8 s bij overslaan of sluiten, met een sinusuitloop; tekst en
  knoppen van de showreel vagen meteen uit, het raster van punten vervaagt mee.
  Ondertussen zakt de hero op zijn plaats (klasse `na-reel`: foto, naam, regel
  eronder, tekst rechts, bijschrift en menubalk, 0,22 tot 0,6 s na elkaar, met de
  losse eigenschappen `scale` en `translate`). Ook sluiten via de link gebeurt zo.
  De tellers van "In één oogopslag" starten pas daarna (`naIntro` in main.js). Wie de intro ooit
  terug wil, vindt hem in de geschiedenis van git, voor de commit "Intro en
  typemachineletters weg"; het vel papier (`vel.js`) staat voor de commit "Intro
  Drukproef".
- **De naam in de hero** is gewone tekst in de inktkleur (`.hero-name .grad-text`,
  zonder verloop) en staat zonder kerning (`font-kerning: none`), zoals toen hij nog
  in letters opgesplitst werd: zo staat de pil op dezelfde plaats. Geen effect bij
  hover: de "aanslag van de typemachine" en eerder de Tech Text zijn weg (zie
  ONTWERP.md). Elke klikbare knop in een sectie (`.btn`,
  `.doc-btn` "Bekijk diploma/brevet" en de referentieknoppen, `.gal-btn` de galerijpijltjes, `.stack-hoek a`, `.ref-citeer` in de referentievensters)
  krijgt bij hover een korrelig verloop ("Grainient", css onder die naam; de vaste
  regel sinds dec 2026: in rust zie je wat voor knop het is, bij hover golft hij; sinds nov 2026 een
  golf die schuin door de knop schuift, 6 s per lus, nooit in rust), enkel
  uit tinten van het accent van zijn sectie (`--gr-diep`, `--g-acc`, `--gr-licht`,
  gemengd in oklab), met grijze korrel als bovenste laag in soft-light, alles in
  één `::before` (de `::after` van `.doc-btn` en `.gal-btn` is hun raakvlak van
  44 px). Bij knoppen met een rand van 1 px bedekt het verloop de rand mee
  (`inset: -1px`), anders bleef in elke hoek een donker sikkeltje over. Wie een
  nieuwe knop toevoegt, zet hem in die lijst (de lichte vlek die de cursor volgde, is sinds nov 2026 weg). In het palet van de hero (`.g-eclipse`) loopt het verloop van
  karmijn (`--g-acc2`) naar goud, en de nummers van "In één oogopslag" staan in
  karmijn (css onder "Hero: karmijn als tweede accent"). Niet de trefwoorden en niet de menubalk. Rechts van "Victor" staat een
  pil met het portret (`.hero-pil`, `assets/victor-profiel.jpg`), die in de h1 zelf
  staat zodat ze altijd met de naam meebeweegt: main.js meet de
  regels van de naam en de hoogte van een hoofdletter, en zet de pil zo dat ze
  even hoog is als de hoofdletters en eindigt waar "Sande" eindigt. Laadt de
  foto niet (gezien op een iPhone in de browser van Messenger: een leeg kader
  met een vraagteken), dan volgt één nieuwe poging en anders verdwijnt de pil
  (klasse `weg`).
- **Volgorde van de secties** (sinds nov 2026, op feedback): Portfolio (`#portfolio`; heette eerst "Werk" met id `#werk`, en Over mij is `#over-mij`; oude adressen zet een inlinescript in de kop om. Elk adres volgt de naam van zijn sectie: controleer dat bij elke hernoeming), Ervaring
  (Gekkoo), Opleiding met de masterproef, Over mij, KSA Herentals, Contact.
  KSA staat dus los van `#ervaring` in een eigen `div.sec#ksa`. De PDF's volgen:
  Opleiding op blad 1, KSA op blad 2; in de ATS-versie KSA onder Vrijwilligerswerk. De masterproef staat niet meer als apart luik in de PDF's (Victors vraag, nov 2026: niemand zet die zo groot op een cv).
- **Ontwerp (sinds nov 2026, richting "Gegradeerd")**: elke sectie opent met een
  eigen foto in breedbeeld en haalt haar kleuren uit die foto, via de klassen
  `.g-*` bovenaan `style.css` (achtergrond = donkerste tint, accent = heldere
  tint). De masterproef is een eigen blok binnen Opleiding, met het gespiegelde MAS op
  zijn zij (een knipoog naar misinformatie), een avondblauwe achtergrond uit de
  lucht en een terracotta accent uit de baksteen (`.g-urbex`, de naam is gebleven). Over mij opent met de Amsterdamse grachtenpanden op film (`.g-gracht`). Opleiding (`.g-centraal`) is petrol: geen ander hoofdstuk zit tussen groen
  en blauw, en het staat tegenover het goudlicht in de foto van Antwerpen-Centraal
  (in de PDF's `--a-centraal`). Violet en een gedempt grijslila (heide) zijn
  geprobeerd en botsten met de rustige, warme tinten van de rest. De
  zwart-witfoto van de fondsenwerving staat klein bij Gekkoo (`.org-foto`). Nieuwe foto's gaan op 1600 pixels en zonder
  metadata (geen GPS) in `assets/photos/`, met een webp-versie van 1080 px in
  `assets/photos/m/` die enkel op gsm laadt (`<picture>` met
  `media="(max-width: 700px)"`; de pc krijgt het origineel, behalve de kleine foto bij Gekkoo, die ook op de pc de webp laadt: audit dec 2026). `picture`
  staat op `display: contents`, de `source` op `display: none`. Er is geen vrij kleurthema meer: dat zou dat systeem doorkruisen.
  Wel een lichte versie (knop `.mode-toggle` in de menubalk, `data-mode="light"`
  op `<html>`): per sectie een lichte tint uit dezelfde foto en een dieper
  accent. De keuze staat in `localStorage` onder `cv-modus`, bewust niet onder
  het oude `cv-mode` van `v1/`. Sinds dec 2026 is licht de standaard (Victors
  vraag; eerst donker): `data-mode="light"` staat al op `<html>` in `index.html`
  en `404.html`, de kop haalt het weg als `cv-modus` op `dark` staat.
  Wie een nieuw palet `.g-*` toevoegt, voegt ook de lichte tegenhanger toe.
  De wissel met de knop in de menubalk is sinds nov 2026 een view transition,
  "Eclips" (Victors keuze uit drie): main.js (bij `modeBtn`) zet het middelpunt
  `--vx`/`--vy` op de knop en laat de geregistreerde `--vr` groeien tot de
  verste hoek (1,2 s), de css onder "Wissel licht en donker" maskeert
  `::view-transition-new(root)` met een cirkel met zachte rand, enkel zolang de
  klasse `.eclips` op `<html>` staat. Een tweede klik tijdens de wissel telt niet.
  Verfijnd in dec 2026 (Victor vond de wissel "hakkelig, stroef of unfinished"):
  de oppervlakte van de cirkel groeit als een zachte S (24 sleutelbeelden, de straal
  is de wortel daarvan), de zachte rand start in één punt (`--vr` vanaf -140 px), en
  zolang `.eclips` staat, loopt er geen enkele css-overgang in de pagina behalve het
  icoon in de knop. Anders liepen er zo'n negentig tegelijk (gradering van de foto's,
  randen en tekst van knoppen) die achter de rand van de cirkel nog nakwamen; met
  4× vertraagde cpu ging de wissel daarmee van 30 naar 60 beelden per seconde. Een
  nieuwe overgang doet daar vanzelf aan mee.
  Zonder `startViewTransition` of bij minder beweging wisselt het meteen. Weinig beweging: enkel hovers, de showreel (als intro) en het lint onder Contact (zie daar). Alles staat open,
  behalve de twee galerijen (werk en fotografie): die zijn op Victors vraag een
  `<details class="fold">` met als voorproef een waaier van zes overlappende,
  licht gedraaide kaartjes (`.peek-kaart`, `--i`), die bij hover verder openwaaiert.
  De kaartjes laden een eigen miniatuur (`assets/peek/`, webp, korte zijde 300 px,
  kwaliteit 82; scherp tot 3× bij hun hoogstens 94 px), niet het origineel: dat
  scheelde 830 KB bij de eerste lading (audit dec 2026). Wie een kaartje van de
  waaier vervangt, maakt er zo'n miniatuur bij. De galerij en de lichtbak zelf
  tonen de originelen.
  Ook de masterproef staat eerst ingeklapt (sinds nov 2026, Victors keuze
  "Spiegeling" uit drie voorstellen): een strook van de foto (`--mp-band`) met de
  titel en daaronder de kerncijfers (`.mp-onder`; de gespiegelde, rimpelende titel
  is op Victors vraag weg: te modern naast de rest); de knop `.mp-knop`
  op de foto laat ze groeien en vouwt `.mp-vouw` open (main.js, "Masterproef
  uitklappen"; klasse `.mp-dicht` op `#masterproef`). Een link naar `#masterproef`
  (ook "Lees verder" in de compacte weergave) opent ze; zonder script staat alles
  open. De titel op de strook is een aria-hidden kopie met dezelfde sleutels.
  Hoogtes meten met `offsetHeight`, nooit `getBoundingClientRect`: de foto staat
  bij hover 2 % ingezoomd, en dan schokte ze na de animatie terug. Het verloop
  `.mp-kop` bedekt altijd de hele foto; de tekst staat in `.mp-kop-in` (hoogte
  van de strook).
  Tempo: openen 700 ms, sluiten 500 ms, uitloop `cubic-bezier(.32, .72, 0, 1)` in css
  (`--mp-ease`) en in main.js gelijk houden. Sluiten van onderaan: eerst terug
  naar de foto scrollen (`scrollend`), dan pas dicht. De twee labels van de knop
  liggen op elkaar (`.mp-k-tekst`), zodat hij niet van breedte verspringt.
  De knop is glas zoals de rondjes op de compacte kaarten (Victors vraag): geen
  rand, geen Grainient, bij hover iets helderder glas (`.mp-frame .mp-beeld
  .mp-knop`, dat gewicht is nodig tegen de algemene hoverregel van de knoppen).
  Het pijltje zit sinds dec 2026 niet meer in de knop maar staat los, gecentreerd
  net onder de kaart op de hoogte van het bijschrift (`.mp-pijl` in een
  `.mp-pijl-plek` zonder hoogte, Victors vraag): het wijst aan dat de kaart
  openklapt en doet hetzelfde als de knop; opengeklapt wijst het omhoog. Voor
  schermlezers en het toetsenbord blijft de knop de bediening (het pijltje is
  aria-hidden, tabindex -1).
  Geen secties die pas bij het scrollen verschijnen. De sectietitels vullen de linkerkolom
  (`.sec-head`, 4 van de 12 kolommen); een titel van twee regels krijgt
  `.sec-title-lang` (kleiner, zodat hij ruim wegblijft van de tekst ernaast).
  Sectietitels krimpen in main.js (`pasTitels`) tot er 36 px vrij blijft tot de
  rechterkolom, zodat ook langere Engelse woorden passen. Daarna lijnt `lijnKoppen`
  de rechterkolom uit op de titel: de bovenkant van de hoofdletters van de
  ondertitel (of het eerste tekstelement) op die van de titel, en is de tekst
  korter, de laatste regel op de onderlijn van de titel (een paar pixels te lang:
  de marge krimpt, tot 4 px). Gemeten met een meetpunt op de baseline en het canvas
  voor de hoogte van een hoofdletter. **Meet nooit een verborgen element**: in de
  compacte weergave staan de secties op `display: none`, een meting gaf daar 0 en
  na de terugkeer stond de tekst 64 px te hoog (nov 2026, op de site gezien; bij
  het verkleinen van het venster herstelde het zich, want dan werd opnieuw
  gemeten). `koppen()` slaat daarom de compacte weergave over en draait opnieuw
  bij elke wissel van `data-view`. Elke nieuwe meting volgt die regel. Ook de
  hero lijnt zo uit: de bovenkant van de hoofdletters van de eerste regel van de inleiding ("Ik schrijf, ontwerp en organiseer.")
  op die van "VICTOR" (`heroLijn`, gemeten met offsetTop, dat transformaties
  negeert), en ook het slot van Contact: de eerste regel rechts op "STUUR" (`contactLijn`, enkel als ze naast elkaar staan, boven 1180 px). Naast een titel mag de tekst 70 tekens breed zijn. De grote foto's
  hebben hoeken van 12 px; op gsm onder 700 px lopen ze van rand tot rand,
  zonder hoeken. De gekleurde lagen die er vroeger rechts onder uitschoven
  (naar de Staggered Menu) zijn op Victors vraag weg. Een kop binnen een sectie (`.sub-head >
  .sec-sub`, Wat me drijft) staat in de titelletter, kleiner dan de sectietitel.
  Hoeken volgen één schaal (`--r-xs` 4, `--r-s` 6, `--r-m` 10, `--r-l` 12,
  `--r-xl` 16 px, bovenaan `style.css`): trefwoorden xs, knoppen s, kleine beelden
  en zwevende knoppen m (ook de zwevende menu's: het instellingenpaneel en het mailmenu), grote foto's en galerijkaarten l, compacte kaarten xl. Bewuste
  uitzonderingen: de schakelaars (pil), de printer en zijn gleuf, de meetlat. Geen
  volledig ronde pillen (ook het portret is een afgeronde rechthoek, hoeken 14 %
  van de hoogte via `--pr`; ook in de PDF's en de linkafbeelding).
  Open- en dichtklappen glijdt (main.js, "Uitklappen van de galerijen": hoogte, galerij fadet in, waaier schuift samen; 420 ms open, 300 ms dicht). Op gsm toont de fotogalerij een teller ("3 / 23") in plaats van de streepjes.
- **Hover over de grote foto's** (sinds nov 2026, vervangt de glaslens, die
  op feedback te veel aandacht trok): in rust staat elke `.frame img` licht
  gedempt (`--gr`: minder verzadiging en contrast; in licht iets bleker in plaats
  van donkerder). Bij hover valt die gradering traag weg en zoomt de foto 2 % in;
  een meekrimpend `clip-path` houdt de zoom binnen de hoeken (`--fr`, op gsm 0).
  Enkel css, enkel met een muis; bij minder beweging enkel de kleur. Zonder muis
  (gsm, tablet) volgt de gradering het scrollen: main.js zet `--f` (0 tot 1)
  naargelang de afstand van de foto tot het midden van het scherm (volle kleur
  binnen 12 % van de schermhoogte, gedempt vanaf 45 %, smoothstep), de css
  rekent daarmee in `--gr`. Geen zoom. Beide gebruiken dezelfde voorwaarde
  (`(hover: hover) and (pointer: fine)`), zodat elk toestel er één krijgt.
- **Galerijen** (`galerij.js`, eigen bouw, geïnspireerd op React Bits Pro maar
  zonder hun code): de fotogalerij wordt een oneindige lenticulaire carrousel (kaart draait
  strook per strook om bij hover; elke kaart staat op `--x`, rond gerekend over de reeks; achterkant met titel en bijschrift uit
  `.design-cap`), de werkgalerij een draaiende ring met bewegingsonscherpte. Zonder
  script blijven de rasters staan. Een klik op een kaart opzij wordt in de
  capture-fase onderschept; de middelste kaart opent de lichtbak of het
  voorproefvenster zoals voorheen. Met de muis in een carrousel draait het
  muiswiel de carrousel, één kaart per stap, in plaats van de pagina
  (`wielStappen`, Victors vraag; ctrl + wiel blijft inzoomen). Cache-versie van `galerij.js` staat naast de
  andere in `index.html`.
- **Compacte weergave** (`stapel.js`, eigen bouw naar de Scroll Stack van React
  Bits Pro): de hele site als stapel kaarten, één per onderdeel, met de foto en
  het palet van dat onderdeel. De eerste kaart draagt ook het portret (`.stack-portret`
  in `.stack-naam`: op de pc `display: contents` en bovenaan het tekstvlak, op gsm
  klein naast de naam). Aan via de instellingen (`data-view="compact"` op
  `<html>`, onthouden onder `cv-weergave` in sessionStorage, dus enkel voor dat
  bezoek: een nieuw bezoek start altijd met de volledige site, Victors
  vraag nov 2026; de kop wist een oude keuze in localStorage), of via de tekstlink "Weinig tijd? Lees
  de compacte versie" onder de knoppen in de hero (`.kort-knop`, `data-naar-compact`,
  `hero_kort`; zonder script verborgen). De kaarten staan als gewone html in
  `#compact` en hergebruiken bestaande vertaalsleutels, behalve de teksten met de essentie (`stack_gekkoo_p`, `stack_edu_p`, `stack_thesis_p`, `stack_ksa_p`; de eerste kaart toont `hero_zoek` en de beschikbaarheid, zie ONTWERP.md); wie een onderdeel
  toevoegt of hernoemt, past ook de kaart aan. "Lees verder" zet de gewone
  weergave terug en springt naar de sectie. Extra knoppen (cv, mail) staan als rond
  icoon rechtsboven in het accent van de kaart (`.stack-hoek`), met een label
  dat openschuift bij hover. Elke kaart is om te draaien
  ("Draai om"); de achterkant is een kopie van de echte inhoud van dat
  onderdeel (`ACHTER` in `stapel.js`), opnieuw gekopieerd na een taalwissel. De kopie verliest haar `id`'s en `data-i18n`-attributen: hang dus nooit opmaak aan `[data-i18n=...]` of een id binnen wat gekopieerd wordt, maar aan een klasse (zo stonden de pictogrammen van de bevindingen van de masterproef er eerst als effen vierkantjes; nu `.ic-find1` enz.).   De kaart staat op de pc op 12vh van de bovenrand (op gsm 7vh), zodat de ruimte
  erboven en eronder in evenwicht is en de vervaagde vorige kaarten bovenaan
  plaats krijgen; hoeveel elke vorige kaart uitsteekt staat in `--peek` op
  `.stack-stage` (38 px op de pc, 28 op gsm), gelezen door `stapel.js`. De
  hoekknoppen schuiven bij hover open tot precies de breedte van hun label
  (`--vol`, gemeten in `stapel.js`), in één rustig tempo: label een tikje later,
  verloop zacht en zonder drijven (Victor vond de eerste versie "bruut").
  De kaarten klikken vast in focus: `stapel.js` zet per kaart een onzichtbaar
  snap-punt (`.stack-snap`, één schermhoogte uit elkaar, met `scroll-padding-top`
  60 px); `scroll-snap-type: y mandatory` staat pas aan zodra de klasse
  `klikt` op `<html>` staat (een beeld na het aanzetten), anders koos Chrome bij
  het laden een verkeerd doel en bleef hij daar hangen. Het menu volgt de kaart in beeld (`zetNav` in `stapel.js`: het hoofdstuk van haar "Lees verder", de masterproef onder Opleiding, de eerste kaart en KSA zonder item); `main.js` kiest in de compacte weergave niet, anders won altijd Contact (nov 2026 gezien en hersteld). De voortgang rekent
  vanaf de lijn waar het podium kleeft (`plak()`, de top van `.stack-stage`,
  60 px), niet vanaf de bovenrand van het scherm.
  Pijlen naar de vorige en volgende kaart (dec 2026, Victors vraag): één gedeelde
  knop (`.stack-pijlen`) onderaan op de lijn van de teller, rechts gelijk met de
  rand van de kaart, achter de kaarten zoals de teller; niet onder 700 px. In het
  accent van de kaart in beeld (`--pijl-acc`, `zetPijlen` in `stapel.js`), met
  `naarKaart(i)`, die ook het menu gebruikt. Een eerste versie met een paar links
  én rechts van de kaart vond Victor dubbel. De hoogte van die regel staat in
  `--ui-onder` op `.stack-stage`.
  De weg terug naar de volledige site (dec 2026, Victors vraag): de tekstlink
  "Bekijk de volledige versie" (`.vol-knop`, `data-naar-volledig`, `stack_vol`)
  staat naast de teller in `.stack-ui` en nog eens als derde regel in
  `.stack-voet`; `stapel.js` maakt enkel de zichtbare van de twee bedienbaar
  (`visibility`), en springt zonder scrollanimatie naar boven.
  Geen gewone footer in de compacte weergave: de inhoud staat als `.stack-voet`
  in het podium en vloeit op weg naar de laatste kaart over met de
  voortgangsbalk, op dezelfde plek. Wie de footer aanpast, past ook die aan.
  Balk, teller en footer liggen achter de kaarten (`z-index: -1`, `isolation` op
  `.stack-stage`; dec 2026, Victors vraag): een kaart die bij het vegen van onderen
  inschuift, gleed eerst onder die regel door. In rust laten de kaarten er ruimte voor.
  Op gsm (onder 700 px) staat de foto bovenaan (`--foto`: 40 %, op lage schermen
  30 %) en de tekst eronder, met absolute posities: met rasterrijen liet WebKit
  de foto over de hele kaart lopen, onder de tekst. `pasTekst()` in `stapel.js`
  kapt de tekst af op hele regels (line-clamp) en verbergt ze als er geen
  volledige regel past. De knoppen staan in elke kaart op dezelfde plek onderaan (op
  gsm `margin-top: auto` op `.btn-row`; op de pc staat alles onderaan uitgelijnd
  en is de rasterrij vastgezet op de kaarthoogte, anders rekte een staande foto
  de kaart op en vielen de knoppen weg). De voortgangsbalk onder de stapel neemt de kleur
  van de kaart in beeld over en mengt tussen twee kaarten hun accenten in oklab
  (`accenten` in `stapel.js`, opnieuw gelezen bij een wissel tussen licht en donker).
  De achterkant heeft een eigen scrollbalk (`.stack-scroll`, `maakBalk()` in
  `stapel.js`): de systeembalk is verborgen, in de plaats een lijn met een
  kapsule in het accent, te slepen, een klik op de lijn springt een scherm
  verder. Een klik op de kaart, of ernaast op haar hoogte, draait haar om en
  terug: in de linkerhelft (of links ernaast) naar links (klasse `links`), in
  de rechterhelft naar rechts. Niet op een link, knop of de scrollbalk, en niet
  als je net tekst selecteerde. De rondjes rechtsboven (`.stack-hoek`) zijn
  glas zoals de menubalk,
  zodat de kleuren van de foto erdoor schijnen: een eenvoudig laagje mat glas
  (blur en saturate met een lichte witte tint), zonder rand, reflectie of
  schaduw (Victors vraag; een eerste versie met lichtrand vond hij te druk).
  Op de pc staan ze boven het effen tekstvlak, op gsm boven de foto. Ze horen
  enkel bij de voorkant: zodra de kaart gedraaid is, vervagen ze (`.gedraaid
  .stack-hoek`). Door hun glas krijgen ze een eigen laag, en WebKit verborg die
  niet mee met de voorkant: op de iPhone stonden ze gespiegeld op de achterkant.
- **Showreel** (`reel.js`, sinds dec 2026, Victors keuze A "Ritme" uit drie
  voorstellen, met zijn vraag om "meer tempo, pit en ritme": geen samenvatting,
  daar is de compacte versie voor, maar een inleiding van 8 s), in
  `<dialog id="showreel">` over het hele scherm. Hij speelt enkel nog als intro: de
  tekstlink "Bekijk de showreel (8 s)" naast "Weinig tijd?" in de hero is weg
  (dec 2026, Victors vraag).
  Een raster van punten op een canvas neemt op elke slag (zo'n 0,55 s) een vorm aan
  in de donkere kleuren van een hoofdstuk: zonsverduistering, drie cirkels voor
  schrijven, ontwerpen en organiseren, volgspot (Gekkoo), afstudeerhoed (opleiding),
  puntenwolk rond een dalende stippellijn in de inktkleur (masterproef), de grachtenpanden als raster
  (fotografie), kampvuur (KSA) en de zon boven het kampeerveld (Contact).
  Harde snedes met een flard van 80 ms (minder dan twee wissels per seconde, ruim
  onder de grens voor flitsen), woorden die inslaan, een camerastoot van 3,5 % per
  slag. De maat staat in `S` bovenaan `reel.js`, de paletten in `P` (gelijk houden
  met `style.css`). De teksten staan in `.reel-bron` in de dialog, met
  vertaalsleutels (`reel_*` en bestaande zoals `nav_ervaring`); reel.js leest ze
  bij elke opening. Het slot (`.reel-eind`) zijn echte knoppen: cv (volgt de taal
  van de knop in de hero), mail (de mailkeuze opent in de dialog) en "Terug naar de
  site" (op gsm weg, het kruisje volstaat). Altijd donker, ook in de lichte
  versie, zoals de hero. Voor screenshots: `window.__reel.open()` en
  `window.__reel.zet(t)`. Op gsm stopt het veld van Contact boven de tekst (`G.tt`).
- **De hub** (dec 2026, Victors vraag): de pagina met al zijn sites en apps staat
  sinds dec 2026 in deze repo, in de map `hub/`, live op `victorvansande.be/hub/`
  (Victors keuze: één site in plaats van twee). De uitleg, de lijst van projecten en
  de stappen om er een toe te voegen staan in `hub/README.md` (niet op de site). De
  hub heeft haar eigen `index.html`, `style.css`, `main.js` en lettertypes, en haar
  eigen manier van vertalen (`data-en`, niet `i18n.js`); de cache-versies staan in
  `hub/index.html`. Taal, licht of donker, tekstgrootte, hoger contrast en
  minder beweging delen de keuze met het cv (`cv-lang`, `cv-modus`, `cv-zoom`,
  `cv-contrast`, `cv-motion`), en zoals het cv start ze licht. Paden zijn
  relatief (het cv is `../`). De oude repo `victorvansande/hub` stuurt
  `victorvansande.github.io/hub/` (ook `sleeper/` en `thesis/`) hierheen door: pas
  de hub hier aan, niet daar. Op het cv staat ze als rechtse kaart van de twee luiken onderaan Portfolio (`.luiken`, Victors keuze A:
  links `details.fold.fold-luik` met de galerij, rechts `a.luik.luik-hub` naar `hub/`, met een pijltje → en
  zonder nieuw tabblad; sleutels
  `designs_toggle_open`, `designs_toggle_sub`, `hub_titel` en `hub_sub`, waaiers uit
  `assets/peek/`, zie ONTWERP.md), en in de compacte weergave als rondje `.stack-hoek`
  op de kaart Portfolio (`stack_hub`). Het aantal staat groot in `.luik-n` (13 stukken,
  12 projecten): komt er een stuk of een project bij, dan dat getal mee aanpassen
  (bij een project ook op de hub zelf, zie `hub/README.md`).
  De kaarten zijn doorschijnend en hun getal, pijltje en vlak achter de waaier volgen
  het accent van het hoofdstuk in beeld (`--luik-acc`, gezet waar ook `--c-zon` gezet
  wordt): ze staan nog in beeld als Ervaring al begint (dec 2026, Victors vraag).
  main.js ("Luiken even hoog") houdt beide kaarten even hoog, want de hubkaart ligt
  naast de `<details>`, die over beide kolommen loopt. Het instellingenicoon is sinds dec 2026 een tandwiel
  (de schuifjes leken op het hamburgermenu).
- **Lint onder Contact** (`lint.js`, sinds nov 2026, eigen bouw naar de TextLoop
  van React Bits): "Laten we samenwerken" op een golvende band in het accent
  van Contact, met de tekst in de grondkleur, over de volle breedte onderaan
  `#contact`. Victor koos variant A uit vier voorstellen. Tekst langs een pad
  in svg (`textPath`, `startOffset` schuift); de kleuren staan in de css
  (`.lint-band`, `.lint-tekst`), dus licht en donker volgen vanzelf. Eén link
  naar de mail met de verborgen tekst `.lint-txt` (`lint_txt` in `i18n.js`);
  de svg is aria-hidden en bouwt opnieuw na een taalwissel (`cv-layout`). Te
  slepen, stil bij hover, na slepen geen mail, stil bij minder beweging, en de
  lus loopt enkel in beeld. Een pauzeknopje (toegankelijkheidsrichtlijn voor
  beweging langer dan 5 s) is op Victors vraag weer weggehaald: het lint staat
  stil bij hover en bij minder beweging, en dat volstaat voor hem. Onderaan padding in plaats van een marge: een marge
  liep door `#contact` heen en liet een strook in de kleur van de pagina staan.
  De enige beweging die blijft lopen zonder dat iemand iets doet.
- **Mailkeuze** (main.js, "Mailkeuze", sinds nov 2026): elke `mailto:`-link op de
  site (knop bij Contact, het e-mailadres, het lint, de rondjes op de compacte
  kaarten, de referentievensters) opent een klein menu `.mailkeuze` met Gmail en
  Outlook (nieuw tabblad), het eigen mailprogramma en "Kopieer adres". Reden: op
  Victors pc opende mailto gewoon Edge. Eén luisteraar voor de hele pagina, dus
  nieuwe mailto-links doen vanzelf mee. Het menu neemt de `--g-*`-kleuren over
  van de plek waar je klikte en staat in een geopend `<dialog>` in dat venster
  (anders valt het onder de bovenste laag). Toetsen: pijltjes, Home/End, Escape
  (sluit enkel het menu, niet het venster). Zonder script een gewone mailto-link.
- **Het bonnetje is weg** (nov 2026, review E2, Victors keuze): de printer
  onderaan Contact die de kern van het cv op een bonnetje drukte, met de
  schuifknop en de prop, stond eerst bewaard voor later en is nu helemaal
  verwijderd (`bonnetje.js`, de css, de `snap_*`-vertalingen en
  `bewaard/bonnetje.md`). Wie het ooit terug wil, vindt het in de geschiedenis
  van git, voor de commit "Verbeterronde na de review".
- **Halve vensters (901 tot 1180 px)**: de hero en het slot van Contact staan
  daar onder elkaar. De hero volgt variant D (Victors keuze, nov 2026): de naam
  op twee regels (de portretpil hoort naast "Victor") en zo groot dat hij de
  volle breedte vult (`font-size` berekend uit `100vw - 2 * --gutter`, met 16 px
  speling voor een scrollbalk, anders brak "VAN SANDE" af op 901 px), en de
  tekst eronder in twee kolommen: links de inleiding, rechts de regel eronder,
  de knoppen en de link naar de compacte versie. Eerst stond de tekst op 8
  kolommen en bleef rechts een leeg vlak. Contact staat nog op 8 kolommen.
  Onder 900 px vult de naam ook de volle breedte (nov 2026), met dezelfde
  berekening; op een touchscherm zonder de 16 px speling (`pointer: coarse`).
- **Eén achtergrond die verkleurt** (dec 2026, Victors keuze A uit twee; vervangt
  `vloei()`, het verloop bovenaan elke sectie): de secties hebben geen eigen
  achtergrond meer die mee scrolt. main.js zet één vaste laag `.bg-laag` achter de
  pagina (klasse `.levend` op `<html>`; de secties `main > .grade`, `main > .sec >
  .grade` en `footer.grade` worden doorzichtig) en geeft haar de `--g-bg` van de
  sectie in beeld. Tussen twee secties mengt ze naar de volgende (`--bg-a`, `--bg-b`,
  `--bg-t`, color-mix in oklab, smoothstep), over een halve schermhoogte (hoogstens
  420 px, korter bij een kort blok zoals de ingeklapte masterproef), gecentreerd op
  het moment dat de grens het midden van het scherm passeert. Ook de glazen
  menubalk tint mee (`--bg-live` op `.nav`). Zet die eigenschappen nooit op `<html>`:
  dan herrekent elk beeld de stijl van de hele pagina. Zonder script houdt elke
  sectie haar vaste achtergrond; in de compacte weergave staat de laag uit. Wie een
  sectie toevoegt, geeft ze een `.grade` met palet op die plaats, dan doet ze vanzelf mee.
- **CV (PDF) in de menubalk** (`.nav-cv`, dec 2026, Victors vraag): sinds zijn keuze B enkel het downloadicoon in een knop zoals het zonnetje (de tekst voor schermlezers en als tooltip), boven
  900 px, wisselt mee met de taal zoals elke link naar de PDF; main.js geeft het
  `--nav-acc` door (bij de MutationObserver van het menu). **Afdrukken**: `.print-noot`
  bovenaan (enkel op papier, sleutel `print_noot`, de link wisselt mee met de taal)
  en een printblok onder "Afdrukken" in `style.css` dat knoppen, panelen, galerijen,
  het lint en de zwevende knoppen verbergt. Wie een nieuw interactief element
  toevoegt, zet het daar mee in de lijst.
- **Van het cv naar de hub** (`overgang.js`, dec 2026, Victors akkoord): een view
  transition tussen twee pagina's. De hub opent als een eclips vanuit de "12" op de
  hubkaart, en die "12" (`.luik-n`) groeit uit tot die in de titel (`.titel-aantal`);
  met de knop Terug van de browser krimpt ze terug op de kaart. `overgang.js` staat
  zonder `defer` in de kop van beide pagina's (pagereveal komt voor het eerste beeld) en
  zet `view-transition-name` enkel tijdens de overgang, anders deed het getal ook mee
  met de wissel licht/donker. De css staat dubbel, in `style.css` en `hub/style.css`
  ("Van het cv naar de hub"): samen aanpassen. "Terug naar mijn cv" scrolt meteen naar
  Portfolio, want met de zachte scroll van de site zag je haar in de cirkel van boven
  naar beneden glijden. Niets bij minder beweging of als de showreel start; Firefox
  opent gewoon de pagina. In WebKit is de menubalk zolang bijna dekkend (`.overgang-dek`),
  zoals bij de eclips; hier niet te testen.
- **Windows met hoog contrast** (`forced-colors`, dec 2026): de browser vervangt daar
  elke achtergrondkleur. Wat enkel met een vlak toont of het aan of gekozen is, krijgt
  een systeemkleur in het blok onderaan `style.css` (en in `hub/style.css`). Wie zo'n
  onderdeel toevoegt, zet het erbij. Testen: `forcedColors: "active"` in Playwright.
- **Paneel** (dec 2026, Victors keuze C, als regel voor de hele site): een blok dat
  druk oogt, staat op een zacht vlak (`.paneel`, doorschijnend zwart, nooit het accent: in licht 5 %, in donker 30 %; zo verkleurt het mee met de achtergrond; hoeken
  `--r-l`, zonder bovenste en onderste lijn): nu Gekkoo (`.org.paneel`), de drie
  diploma's (`.rows.paneel`) en talen, vaardigheden en tools bij Over mij
  (`.cols-2.paneel`). Wordt een ander blok te druk, geef het dan ook die klasse
  (zie ONTWERP.md). In de compacte weergave valt het vlak weg.
- **Naar boven** (dec 2026, Victors vraag): een knop rechtsonder (`.naar-boven`,
  main.js "Naar boven", sleutel `naar_boven`), pas zichtbaar na anderhalve
  schermhoogte en niet in de compacte weergave; op gsm enkel het pijltje. De voettekst
  houdt boven 700 px rechts plaats vrij (`padding-right`), want helemaal onderaan
  zweeft de knop op haar hoogte. Donker
  glas met lichte tekst, in de volle toon van de achtergrond in beeld (main.js geeft hem
  `--bg-a/b/t` zoals de menubalk; `--nb-diep` rekent daarmee in oklab, want in oklch
  werd een bleke grond in Chromium pruimpaars), in de donkere versie een lichtere toon. Verborgen is hij aria-hidden en niet te focussen. Na de
  sprong krijgt de naam in de menubalk de focus. De hub heeft dezelfde knop, plus
  links "Terug naar mijn cv" (zie `hub/README.md`).
- **Scrollen zonder hover** (dec 2026, Victor vond het scrollen soms vreemd: plots
  sneller of stokkend): zolang de pagina scrolt, legt main.js een onzichtbaar schild
  over de inhoud (`.scrol-schild`, z-index 90, onder de menubalk), en 160 ms na de
  laatste beweging haalt het dat weg. Zo vangt een opengeklapte carrousel het wiel
  niet meer als ze onder een stilstaande cursor door schuift (gemeten: de pagina bleef
  daar hangen), en starten er geen hovers op foto's en waaiers. Enkel met een muis,
  niet zolang een muisknop ingedrukt is (tekst selecteren). Geen klasse op `<html>`
  met pointer-events: dat herrekende bij elk begin van het scrollen de hele stijl en
  mat slechter. Geen bibliotheek die het scrollen overneemt (Lenis en dergelijke):
  die maken het scrollen net onnatuurlijk.
- **Duur bij periodes**: elke periode staat in een `.row-when` met
  `data-periode="2019-09/2026-09"` (of `/nu`, of enkel een jaartal). `zetDuur()`
  in `main.js` rekent daaruit de duur ("7 jaar", "2 mnd") en zet die eronder, in het accent van het hoofdstuk (`.row-dur`, sinds dec 2026). Een schooljaar (vanaf augustus of september tot juni, juli of augustus) rondt af op hele jaren, met de grote vakantie erbij: "sep 2020 - jun 2023" is 3 jaar (Victors vraag, nov 2026).
  Wie een datum aanpast, past ook `data-periode` aan.
- **Vorige versie**: de site van voor de herwerking staat ongewijzigd in `v1/`,
  enkel nog in de repo: sinds nov 2026 staat ze ook niet meer op de site (Victors
  vraag, review A1 en E1; uitgesloten in `_config.yml`). Niet meer aanpassen, enkel bewaren.
- **Wat niet op de site komt** (`_config.yml`, sinds nov 2026, review E1 en B7):
  GitHub Pages bouwt de site met Jekyll (er is geen `.nojekyll`), en `exclude:`
  houdt de werkafspraken (deze bestanden, README), de hulpscripts, `tools/`, de
  bronnen van de PDF's en de linkafbeelding en `v1/` van victorvansande.be. De
  repo zelf blijft publiek, dus op GitHub zijn ze wel te lezen. Wie een intern
  bestand toevoegt, zet het in die lijst; wie een bestand toevoegt dat de site
  nodig heeft, kijkt na dat het er niet onder valt. Getest met Jekyll 3.10 (de
  versie van GitHub Pages): de site zelf komt er byte voor byte ongewijzigd uit.
- **Lettertypes zelf gehost** (sinds nov 2026, review A3): `fonts/fonts.css` met
  woff2-bestanden uit de npm-pakketten van Fontsource (latin en latin-ext),
  licentie SIL OFL 1.1 in de map. Geladen door `index.html` (met een preload voor
  Big Shoulders 800 en Familjen 400), `404.html` (pad vanaf de root), beide
  PDF-bronnen en `assets/og-source.html`. Geen verkeer meer naar Google Fonts.
  Een nieuw gewicht of lettertype: het bestand uit het Fontsource-pakket in
  `fonts/` zetten en een `@font-face` in `fonts.css` toevoegen (de unicode-range
  staat in de css van het pakket per gewicht). IBM Plex Mono is sinds dec 2026
  weg: het diende enkel nog voor het label van de Tech Text op de naam. Special
  Elite (de typemachineletter) is weg sinds de intro weg is (dec 2026).
- **Diplomascans** (sinds nov 2026, review A2): de site toont afgeschermde versies
  als PNG (`assets/diploma-*.png`): geboortedatum, geboorteplaats en handtekeningen
  zijn vervaagd, verder is geen pixel veranderd. PNG omdat Victor nooit
  kwaliteitsverlies wil (geen nieuwe jpg-compressie). De onbewerkte originelen staan
  ongewijzigd in `assets/originelen/`, uitgesloten van de site in `_config.yml`
  (de repo is wel publiek). Een nieuwe scan (zoals het officiële diploma van
  UAntwerpen, C11): origineel in `assets/originelen/`, de afgeschermde PNG in
  `assets/`, en de Engelse beschrijving in `I18N.enAlt` op de naam van de PNG.
- **Regeleinden**: in de repo staat alles op LF. Op Victors Windows-machine
  staat `main.js` in de werkmap op CRLF, in de cloud is alles LF. Bij
  vervangingen met scripts rekening mee houden, en nooit bestanden in hun geheel
  van regeleinden laten wisselen.
- **Menubalk**: glas (`--glas`: blur, saturate, contrast en brightness over een tint van
  zo'n 50 %, enkel een dunne lijn onderaan), met de bijna dekkende balk als terugval.
  Uitgesprokener sinds dec 2026 (Victors vraag); hetzelfde recept geldt voor elk menu
  en venster dat openklapt. Links staat de naam met het pilletje erachter (`.merk-pil`,
  het logo, zie "Vaste maten" in ONTWERP.md), ook in de voettekst, op de hub en de 404.
  Geen lichtverloop, lichtrand of schaduw: op zwart lazen die als een witte
  gloed (Victors vraag, nov 2026). Het glas zit op `.nav::before`, niet op de
  balk zelf: een element met backdrop-filter laat zijn kinderen enkel vervagen
  wat erin zit. Zo zijn ook het uitklapmenu op gsm (`.nav-links.open`) en het
  instellingenpaneel (`.settings-pop`) glas over de site (Victors vraag, nov
  2026), met een iets dichtere tint voor de leesbaarheid. Tijdens de eclips (wissel
  licht en donker) is de menubalk in WebKit bijna dekkend (94 %, `:root.eclips.eclips-dek .nav.nav::before`; main.js zet `.eclips-dek` enkel in WebKit):
  WebKit laat in de momentopname van een view transition de vervaging weg, en dan
  stond de tekst eronder scherp onder de balk (op Victors iPhone gezien, nov 2026).
  Daarna glijdt de tint in 0,4 s terug naar glas. Chromium toont dat probleem niet,
  dus het is hier enkel na te bootsen door die klasse te controleren. Sinds dec 2026
  niet meer in Chromium: daar sprong de balk bij elke klik naar dekkend en gleed hij
  na de cirkel nog eens terug, wat de wissel onaf deed lijken.
- **Hero in de foto** (nov 2026, Victors keuze: zoals Contact, "Avondval"): de
  foto over de volle breedte, de donkere grond stijgt van onderen op, en de naam met
  de pil (links) en de inleiding met de knoppen (rechts) staan onderaan in de foto.
  Het beeld is smaller dan het kader (64 %, zijkanten en onderkant vervagen met een
  mask) en steekt bovenaan uit, zodat de sikkel boven de tekst blijft. Eerst stond de
  tekst links naast de foto ("Sikkel rechts"); Victor wou het zoals Contact. Opbouw: `.hb` is een raster
  met `figure.frame-hero` op `display: contents` (bijschrift in rij 1, `.hb-beeld`
  met de foto in rij 2) en `.hero` in dezelfde cel als het beeld. De naam staat
  niet in de figure (een figure op `display: contents` heeft geen vak). Onder 1181 px staat de foto bovenaan en de tekst
  eronder. Onder 700 px, waar de foto van rand tot rand loopt, staat het bijschrift
  niet boven de foto maar verticaal langs de rechterrand erin, van onder naar boven
  (Victors keuze B uit drie, nov 2026), zodat de foto meteen op de menubalk aansluit.
  Gedraaid met de losse eigenschap `rotate`. In het beeld en de tekst gelden altijd de donkere `--g-*` van eclipse,
  ook `--grad-ink` en `--g-acc2`, zodat de naam ook in licht licht blijft. Enkel de
  opening en het einde staan in hun foto; elke sectie zo is geprobeerd en afgewezen
  (zie ONTWERP.md).
- **Contact in de foto** (nov 2026, Victors keuze A "Avondval" uit drie): de
  titel, de tekst met de knoppen en de gegevens staan onderaan in de dronefoto
  (`figure.frame.ct-frame > figcaption + .ct-foto > picture + .ct-inhoud`; het bijschrift staat boven de foto, eronder stond het verloren boven het lint).
  Een verloop in de donkere grondkleur van veld stijgt van onderen op tot ongeveer
  halverwege (`.ct-foto::before`); bovenaan houdt `padding-top` de zonsondergang vrij,
  de inhoud bepaalt de rest van de hoogte. De foto blijft ook in licht donker: binnen
  `.ct-foto` staan de donkere `--g-*` van veld vast. `contactLijn` werkt er gewoon in.
  Op gsm van rand tot rand, zonder hoeken, en de foto enkel bovenaan op haar eigen
  verhouding (hoogte 75vw): eerst vulde ze het hele blok van zo'n 900 px en zag je maar
  een derde van de breedte. Uitzondering: in de lichte versie op gsm
  (onder 700 px) vloeit de foto onderaan over in de lichte grond van veld en staat de
  inhoud in de lichte kleuren (Victors keuze B, nov 2026): de foto is daar maar een
  strook, en alles eronder liep als een effen donker blok door. Twee lagen achter
  `.contact` (`::before` het verloop boven de titel, `::after` de effen grond tot
  onderaan, geknipt door `overflow: hidden` van `.ct-foto`).
- **Iconen bij Contact** (nov 2026, Victors keuze F uit zes voorstellen): elk veld
  van `.contact-list` heeft een icoon uit Streamline Flex (lijn, CC BY 4.0) als
  inline svg (`.cl-ico`, 18 px, in het accent). De vertaalsleutel staat daarom op een
  eigen span in de `dt`, niet op de `dt` zelf (anders wist de taalwissel het icoon).
  Naamsvermelding in een commentaar boven de lijst en in README.md. Bij LinkedIn
  een naamkaartje: Streamline heeft geen merklogo's. Het mailadres breekt op heel
  smalle schermen na de `@` (`<wbr>`).
- **Glas voor alles wat openklapt** (nov 2026, Victors vraag): naast het
  uitklapmenu en de instellingen zijn ook de referentievensters (`.refbox`), het
  voorproefvenster (`.docbox-paneel`, draagt `g-schelde` van Portfolio) en het
  mailmenu (`.mailkeuze`) glas: 74 % (licht 76 %) van de grondkleur van hun eigen
  sectie met blur en saturate, css onder "Glas voor alles wat openklapt". De laag
  erachter dimt daarom minder (`::backdrop` .32, `.docbox` .4). De lichtbak voor
  foto's blijft donker: dat is geen menu.
- **Raakvlakken**: kleine knoppen (menubalk, galerij, diploma's) krijgen een
  onzichtbare `::after` rond zich, zodat ze 44 px hoog zijn zonder er anders uit
  te zien (css onderaan "Toegankelijkheid zonder zichtbaar verschil"). `404.html`
  laadt `style.css` met dezelfde `?v=N` als `index.html`: mee ophogen.
- **Koppen**: geen niveau overslaan. Onder een sectietitel (h2) staan de
  rijen van Opleiding en KSA als h3; enkel bij Gekkoo, waar de organisatie al
  een h3 is, zijn de rollen h4. De css (`.row :is(h3, h4)`) geeft ze dezelfde opmaak.
- **Strepen**: geen lijn onder het laatste item van een opsomming (css onderaan
  "Geen streep na het laatste item"); wie een nieuwe lijst met lijnen toevoegt, volgt dat.
- **Talen** (`.langs` bij Over mij): per taal een begroeting in die taal in de
  titelletter (`.taal-groet`, aria-hidden; Hallo, Hi there, Bonjour) met de
  taalnaam eronder, en zes blokjes voor A1 tot C2 (`.taal-lat` met zes `<i>`,
  de behaalde met klasse `aan`): de behaalde vullen zich van een diepe naar een
  heldere tint van het accent, de rest staat er enkel als omtrek (variant B4,
  Victors keuze uit een reeks voorstellen; de dunne lat vond hij saai).
- **Mega subtiele effecten** (sinds nov 2026, Victors keuze; css onder "Mega
  subtiel" onderaan `style.css`): een lijntje onder het menu dat naar het actieve
  hoofdstuk glijdt (`.nav-lijn`, gezet door main.js op de klasse `active`, ook als
  stapel.js het menu stuurt; enkel boven 900 px; een nieuw accent loopt er als inkt
  over het oude, 0,9 s in oklab, in de richting waarin je scrolt, via `--nav-p` en
  `--nav-oud`; KSA Herentals heeft geen eigen item en duidt met `data-nav="over-mij"`
  Over mij aan, in het accent van KSA, dec 2026), knoppen die bij indrukken 3 %
  kleiner worden (de losse eigenschap `scale`, zodat het niet botst met een
  bestaande `transform`; een nieuwe knop komt in die lijst), een mini-eclips in het
  icoon licht/donker (sinds dec 2026 dezelfde als op de hub: een zon, in
  donker schuift een maan ervoor; de zon kleurt mee met het accent van het hoofdstuk
  in beeld, `--c-zon`, gezet door main.js waar ook `--nav-acc` verandert, in de hero goud; als gat in een svg-masker `#eclips-masker`, want
  de menubalk is glas; geen `overflow: hidden` op de knop, dat knipte het raakvlak af),
  een menuknop op gsm als svg (`.burger`, vier paden met `pathLength="1"`: de lijnen
  trekken zich terug als een schaar en het kruisje tekent zich via
  `stroke-dashoffset`), een tandwiel dat als palrad één tand (60°) draait en een as
  die zich vult zolang het paneel open is (`.tandwiel`, `.tw-as`, op `aria-expanded`;
  dec 2026, zie ONTWERP.md), een zachte taalwissel (view
  transition met `.taalwissel`, 0,22 s) en referentievensters die zacht sluiten
  (`sluitZacht` in main.js, klasse `.sluit`, ook bij Escape via het cancel-event).
  Ook het instellingenpaneel, het uitklapmenu op gsm en de lichtbak vagen open en
  dicht (0,2 s): ze staan altijd in de opmaak, verborgen met `visibility` en
  `opacity`, niet met `display: none` (anders is het sluiten niet te zien). Foto's
  met `loading="lazy"` in `.frame` en `.org-foto` die nog niet binnen zijn, krijgen
  in main.js `.laadt` en bij het laden `.foto-in` (een animatie, geen transition,
  zodat de gradering en de zoom hun eigen overgang houden). Laadt zo'n foto niet
  (dec 2026 gezien: de foto bij Gekkoo, met een kapot icoon en de alt-tekst), dan
  volgt één nieuwe poging (zonder de webp-`source`, of de jpg opnieuw) en anders
  verdwijnt het kader (`.foto-weg` op de figure); bij de hero, de masterproef en
  Contact enkel de foto, want daar staat tekst in het kader (main.js, "Foto's die
  niet laden").
  Tijdens de eclips krijgt geen andere knop een klik: dat is de view transition.
- **Onder de naam in de hero** staat de regel met huidige rol, beschikbaarheid en
  regio (`.hero-meta.hero-onder`, sinds nov 2026, Victors keuze): buiten
  `.hero-side`, direct na de h1. Op de pc staat ze in rij 2 van het raster (de naam
  in rij 1, `.hero-side` over beide rijen, `grid-template-rows: auto 1fr`, anders
  verdeelde het raster de extra hoogte van de tekst rechts ook over de rij van de
  naam). De selector
  is `.hero > .hero-onder`: de algemene `.hero-meta` staat verderop en won anders.
- De openingszin van de hero (`hero_role` in `.hero-lead`) loopt van karmijn naar
  goud zoals de heroknoppen (Victors keuze, nov 2026), een gewone inline span met
  `background-clip: text`, geen inline-block letters (WebKit).
- **Links naar een andere website** in de tekst (gekkoo.be, ksaherentals.be en,
  sinds dec 2026, ksa.be bij de beschrijving van KSA; sinds nov 2026, Victors vraag) krijgen `class="web-link"` en het pijltje een eigen
  `<span class="web-pijl" aria-hidden="true">↗</span>`, in `index.html` én in
  `i18n.js`: dezelfde hover als "Weinig tijd? Lees de compacte versie" (onderlijn
  naar het accent, tekst helderder, pijltje schuift 2 px schuin mee). De link breekt niet
  (`white-space: nowrap`), anders stond het pijltje alleen op de volgende regel.
- **Trefwoorden** (`.tags span`) staan zonder hekje. Bij hover enkel een
  toestand zonder overgang (tekst naar inkt, rand naar 55 % accent): het zijn
  labels, geen knoppen, dus geen beweging die een klik belooft. Beide galerijen vervagen
  links en rechts (mask-image).
- **Beschrijvingen voor schermlezers**: de Engelse alt-teksten staan per
  bestandsnaam in `I18N.enAlt`, de Engelse labels van knoppen zonder tekst in
  `I18N.enAria` (onderaan `i18n.js`); `vertaalLabels()` in `main.js` zet ze bij
  een taalwissel. Wie een foto of icoonknop toevoegt, vult die lijsten aan.
- **Altijd in beide talen testen**: een `data-i18n` op een element met geneste
  opmaak (zoals een badge) verliest die in het Engels; zet de sleutel dan op een
  eigen span.
- **Codecommentaar** is in het Nederlands en legt vaak uit *waarom* iets zo
  gebouwd is. Lees het voor je iets "opruimt".

## Bekijken en controleren

- Lokaal serveren: `python3 -m http.server 4322` (werkt overal),
  `npx serve -l 4321 .` (zie `.claude/launch.json`) of op Windows
  `powershell -ExecutionPolicy Bypass -File serve.ps1` (poort 5180).
- Controleer na een wijziging beide talen (in de instellingen, `.taal-keuze
  [data-lang]`) en beide
  versies (knop `.mode-toggle`), op 1280 en 375 pixels breed: geen horizontale overloop, geen fouten in de console.
- **Vaste maten nakijken** (sinds dec 2026, regel in ONTWERP.md): `node tools/ontwerp.js`
  leest `style.css` en `hub/style.css` en meldt elke lettergrootte, hoek, tussenruimte,
  curve of schaduw buiten de schaal, en rechte apostrofs in zichtbare tekst. Draai het
  na elke wijziging aan de stijl. Een bewuste uitzondering komt met haar reden in `VRIJ`.
- **Witruimte nameten** (sinds nov 2026, regel in ONTWERP.md): met de server aan
  `NODE_PATH=$(npm root -g) node tools/witruimte.js [drempel]` toont elke zichtbare
  afstand vanaf de drempel (standaard 56 px), op 1280 en 390 px, met wat erboven
  en eronder staat. Gemeten op tekst en beeld, niet op vakken met opvulling.
- In een headless browser laden afbeeldingen met `loading="lazy"` pas als je
  erlangs scrolt; een volledige screenshot zonder scrollen toont dus lege
  vakken. Dat is geen bug.
- **In de cloud** staat Chromium klaar met Playwright (`/opt/pw-browsers`, nooit
  `playwright install` draaien). `tools/shot.js` maakt screenshots op 1280 en
  375 pixels en meldt consolefouten:
  `NODE_PATH=$(npm root -g) node tools/shot.js <uitmap> [tijdstippen in s]`.
  Met tijdstippen zet het alle animaties stil op die momenten, zodat je een
  animatie beeld per beeld kunt bekijken; zonder tijdstippen neemt het de pagina
  na het laden. Zet de server eerst aan met `python3 -m http.server 4322`.
  Screenshots horen in de scratchpad, niet in de repo.
- **Fotografeer na het inbouwen het echte resultaat**, niet enkel het voorstel
  ervan: een voorstel met losse css botst niet met de bestaande regels, de echte
  bouw wel (zo stond het kruisje van de referentievensters over de titel).
- **Altijd ook Android testen** (Victors vraag, nov 2026: recruiters hebben even
  goed een Android). Android draait Chrome op dezelfde motor als Chromium, dus
  `devices['Pixel 7']` (412 px) en `devices['Galaxy S8']` (360 px) in Playwright
  zijn hier vrij betrouwbaar: test elke wijziging ook daarop, in licht en donker,
  op overloop, fouten en tikken. `tools/shot.js` doet die profielen nu mee.
- **Enkel Chromium in de cloud, geen WebKit.** Elke browser op een iPhone draait
  op WebKit, en dat rekent soms anders. Zo liep de foto van de compacte kaarten
  op de iPhone onder de tekst door, terwijl Chromium het goed toonde. Test elke
  wijziging ook met een gsm-profiel (`devices['iPhone SE']` en `['iPhone 13']`
  in Playwright), in licht en donker, en vermijd constructies die WebKit anders
  leest: een percentage-hoogte binnen een rasterrij, zeker in een absoluut
  geplaatst element. Vraag Victor bij opmaak voor de gsm om het op zijn iPhone
  na te kijken.

## De PDF's en de linkafbeelding

- `assets/cv-victor-van-sande-en.pdf` komt uit `cv-print-en.html` (Engelse
  versie van `cv-print.html`; wie de inhoud aanpast, past beide aan). De
  downloadknoppen wisselen mee met de taal (`applyLang()` in `main.js`).
- `assets/cv-victor-van-sande.pdf` komt uit `cv-print.html`, en
  `assets/cv-victor-van-sande-ats.pdf` uit `cv-print-ats.html`. Ze lopen niet
  automatisch mee met de site: wie de inhoud van het cv aanpast, past beide
  html-bronnen aan en genereert beide PDF's opnieuw. Ze moeten op **2 pagina's**
  blijven.
  - Windows: headless Edge met `--headless=new --no-pdf-header-footer
    --print-to-pdf=<uit> file:///<bron>`.
  - Cloud: `NODE_PATH=$(npm root -g) node tools/pdf.js [bron.html uit.pdf]`
    (zonder argumenten: `cv-print.html` naar `assets/cv-victor-van-sande.pdf`).
    Dat wacht op de webfonts; `chrome --print-to-pdf` doet dat niet, en sinds
    `cv-print.html` Big Shoulders en Familjen Grotesk gebruikt is dat nodig.
    Controleer met `pdftotext`: `pdftotext <pdf> - | tr -cd '\f' | wc -c` moet
    `2` geven, en kijk of het laatste item van de zijkolom op blad 1 er nog staat
    (blad 1 heeft `overflow: hidden`, dus wat niet past valt stil weg).
  - `cv-print.html` volgt sinds nov 2026 de stijl van de site, op wit papier.
    Accenten zoals op de site: goud voor de labels en de kop, elk hoofdstuk zijn
    eigen kleur, en één keer wijnrood (`#96324e`): de huidige rol in de kop, zoals
    het karmijn naast het goud in de hero (dec 2026). Niet meer: naast het
    theaterrood van Gekkoo leest het als een vergissing.
    De contactgegevens staan rechts in de kop (`.hd-right`, zonder LinkedIn),
    even hoog als de naam: een script onderaan kiest de lettergrootte (regelafstand
    1,7, hoogstens 12 pt) zodat de eerste regel op de bovenkant van de hoofdletters
    van "VICTOR" begint en de laatste op de onderlijn van "VAN SANDE" staat (dec
    2026; zie ONTWERP.md). De
    zijkolom van blad 1 is sinds dec 2026 vol: met "Educatie & pedagogie" bij de
    kerngebieden (Victors vraag) blijft er 1,5 mm boven de ondermarge van 11 mm. Komt er
    nog een regel bij, dan moet er een andere weg. De tools staan op drie volle rijen dankzij
    hun volgorde en maat (7,2 pt, 1,5 mm opvulling, 1 mm tussenruimte): een nieuwe
    tool of een andere naam vraagt een nieuwe puzzel.
    Links zijn klikbaar in alle drie de PDF's (dec 2026, Victors vraag): naar een
    website met `class="web-link"` en het pijltje `.web-pijl` (↗), onderlijnd in de
    kleur van de tekst; mail en telefoon als `mailto:`/`tel:` zonder ander uitzicht;
    de QR-code in een link. In de ATS-versie enkel klikbaar, zonder pijltjes. Let op:
    `.qr-end-txt > span` (met `>`), anders werd het pijltje een blok op een eigen regel.
    Na het genereren nakijken met een grep op `/URI` in de PDF.
  - **Leesbaar voor machines** (dec 2026): de letterafstand van de labels (`.lbl`) blijft
    hoogstens .6pt. Met 1.3pt lazen pypdf, pdfminer en mupdf "P R O F I E L" als losse
    letters, en systemen voor sollicitaties gebruiken zulke lezers. `tools/pdf.js` maakt
    getagde PDF's (koppen en lijsten voor schermlezers). De vijf presentaties in
    `assets/docs/` die enkel uit beelden bestonden, hebben sindsdien een onzichtbare
    tekstlaag (`ocrmypdf --output-type pdf --optimize 0 -l nld+eng`; de beelden zelf
    bleven byte voor byte gelijk). Een nieuwe presentatie zonder tekst: zelfde weg, en
    daarna `data-doc-bytes` in `index.html` aanpassen.
    De vorige PDF en haar bron staan in `v1/` en horen bij de archiefversie.
  - Elders op Linux: hetzelfde met `chromium` of `google-chrome`. Is er geen
    browser, laat de PDF dan staan en meld aan Victor dat hij ze lokaal
    opnieuw moet laten genereren.
- `assets/og-image.jpg` (sinds nov 2026 in de stijl van de site: zwart, naam
  met portretpil, zonsverduistering rechts) komt uit `assets/og-source.html` via
  `assets/og-gen.ps1` (enkel Windows). In de cloud:
  `NODE_PATH=$(npm root -g) node tools/og.js` (getest, webfonts laden mee).
  Niet `chrome --screenshot` gebruiken: dat snijdt onderaan een strook af.
- **Favicon en app-icoon** (sinds nov 2026, vernieuwd op Victors keuze F): een
  V in Big Shoulders Display 800 in de inktkleur (#ece8e2), met ernaast de pil uit
  de hero (afgeronde rechthoek, even hoog als de V, hoeken 14 % van de hoogte),
  gevuld met het verloop van de heroknoppen (karmijn naar goud), op bijna zwart
  (#0c0a0a). De V staat als pad in de svg (geen webfont nodig). Bronnen:
  `assets/icons/favicon.svg` (afgeronde tegel) en `assets/icons/icon-full.svg`
  (vierkant, inhoud op 80 % zodat Android er een cirkel uit kan knippen). De png's
  (32, 180, 192, 512) zijn in de cloud met Playwright uit die svg's gerenderd, via
  de lokale server (een lege pagina mag geen `file://`-afbeeldingen laden);
  `assets/icon-gen.ps1` doet hetzelfde op Windows. De links dragen `?v=N`
  (favicons blijven anders lang in de cache): mee ophogen bij een nieuw icoon,
  ook in `404.html` en `manifest.webmanifest`. Het vorige icoon ("VVS" gevuld met
  de zonsverduistering) paste niet meer bij de site; op 16 px liepen de drie
  letters dicht.

## Openstaande punten

**Op 1 januari 2027** klopt een deel van de tekst niet meer: Victors rol bij Gekkoo
loopt tot en met 31 december 2026 (zijn vraag van 21 dec 2026: dat vermelden). Vraag hem
dan wat er komt, en pas samen aan (Nederlands en Engels): de regel onder de naam
(`tldr_role_val`, `hero_eyebrow`), "Huidige werkgever" (`job_eyebrow`, ook op de compacte
kaart), "mijn huidige werkgever" bij de citaten en in het venster met de referentie
(`ess_citaat_wie`, `ref_gk_intro`), de tekst van de rol en de inleiding van Ervaring in de
tegenwoordige tijd (`gekkoo_role1_p`, `stack_gekkoo_p`, `exp_lead`), "Vanaf januari 2027"
bij Contact (`contact_final_lead`), de kop van de drie PDF's en de linkafbeelding.
In de kop van de twee gestileerde PDF's staat de einddatum niet: met de datum erbij
brak die regel in twee en schoof de kop open. Ze staat er wel bij Ervaring.

Bekend bij Victor, nog niet beslist. Uit de review van nov 2026 vroeg Victor
om hem hier later aan te herinneren (de nummers verwijzen naar die review):

- **B2** Echt werk toevoegen als cases (doel, aanpak, resultaat met een cijfer):
  Victor levert documenten aan die hij voor zijn werk maakte (Gekkoo, KSA).
  De portfoliogalerij wordt daarbij een raster met duidelijke titels, met
  visueel werk apart van papers en presentaties (D7, Victor akkoord).
- **B3** Cijfers bij de rol van fondsenwerver (dossiers, benaderde bedrijven).
- **C3** Bewijs voor Engels C2: Victor voegt een certificaat toe.
- **C11** Het officiële diploma van UAntwerpen inscannen en toevoegen (nu een
  voorlopig getuigschrift); bij het toevoegen ook geboortedatum, -plaats en
  handtekening afschermen zoals bij de andere scans.
- **D2** De volgorde van de hoofdstukken herbekijken (na B2).

