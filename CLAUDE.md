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
  `i18n.js` of een ander script (`stapel.js`, `lint.js`, `gsm.js`, `overgang.js`; die laatste ook in `hub/index.html` en `portfolio/index.html`): de `?v=N` in de kop van `index.html` (bij de stylesheet en de
  scripts). `portfolio/` laadt ook `hub/style.css` en `hub/main.js`: wijzigt er daar een, hoog dan de versie op in beide pagina's. Anders zien
  bezoekers de oude versie.
- **Alle tekst in Victors eigen schrijfstijl**: de site, beide cv's en de
  Engelse versie. Lees eerst [SCHRIJFSTIJL.md](SCHRIJFSTIJL.md). De
  kern: geen em-dashes (ook geen `&mdash;`), nooit het kernwoord van een
  kop of ondertitel schuin als accent (Victors vraag, 21 dec 2026; gewone schuine opmaak
  waar ze logisch is, zoals een citaat, een titel of een vakterm, mag), geen antithese-koppen, geen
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
  elke knop (dec 2026, Victors keuze A; eerst droegen ze het verloop al in rust en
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
  Onder "In één oogopslag" staan sinds dec 2026 zes citaten om
  door te bladeren (`.ess-citaten`, main.js "Citaten om door te bladeren", Victors
  vraag; eerst één, review B5), met streepjes en twee pijltjes (`.ess-pijl`), en nooit
  vanzelf (eerst om de 7 s): zinnen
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
  Engels. De functie staat vier keer, inline in de kop van `index.html`,
  `hub/index.html`, `portfolio/index.html` en `404.html`, want ze moet voor de eerste paint klaar zijn: samen
  aanpassen. `applyLang(lang, bewaar)` bewaart enkel een eigen keuze (`bewaar`), nooit
  een taal die uit de browser volgt. In het Engels blijft de tekst onzichtbaar
  (`.wacht-taal`, hoogstens 3 s) tot main.js ze vertaald heeft: op een trage gsm stond
  er anders bijna een seconde Nederlands. Playwright start in het Engels en in UTC: geef
  een test `locale: "nl-BE"` en `timezoneId: "Europe/Brussels"` mee, zoals `tools/shot.js`.
- **Deelbare adressen** (dec 2026, Victors akkoord): het adres volgt wat je bekijkt,
  met `zetAdres(naam, waarde)` in main.js (en een eigen versie in `hub/main.js`),
  via `replaceState`. `?weergave=compact` (de compacte versie), op de portfoliopagina
  `?stuk=<naam>` (een stuk, open in zijn venster; de naam is `data-stuk` op de link,
  bv. `struddy-pitch` of `poster-kokerjuffer`), en op de hub
  `?filter=<app|gsm|jeugdwerk|evenement|werk>`. Te combineren met `&lang=en`. Hernoem een
  `data-stuk` niet zonder reden, want dan breken gedeelde links. Links van voor de
  portfoliopagina (`victorvansande.be/?stuk=...`) blijven werken: een script vooraan in
  de kop van `index.html` stuurt ze door naar `portfolio/`.
- **Vertalingen.** Nederlands staat inline in `index.html` met `data-i18n="sleutel"`.
  Engels staat in `window.I18N.en` in `i18n.js`, als template literals. Elke
  nieuwe zichtbare tekst krijgt dus een sleutel in beide bestanden, ook
  datums, plaatsnamen en skill-tags. `applyLang()` in `main.js` neemt bij de
  eerste wissel een momentopname van de Nederlandse innerHTML; daarna roept het
  `hertelGetallen()` aan en stuurt het een `cv-layout`-event (voor
  wie iets meet of zelf tekst bouwt, zoals het lint). De hub en de portfolio vertalen
  anders: Engels in `data-en`, `data-en-alt`, `data-en-aria` en `data-en-href`, en het
  event heet daar `hub-taal`.
- **Cijfers** (`data-count`): het eindgetal staat in de html. `hertelGetallen()` in
  main.js schrijft het bij een taalwissel in de juiste vorm (10.000 / 10,000, 4,5 / 4.5),
  met een achtervoegsel waar het Engels anders schrijft (`data-suffix`,
  `data-suffix-en`: "33 %" en "33%"). Tot dec 2026 klapten de cijfers om als een
  vertrekbord; dat is weg.
- **Niets beweegt uit zichzelf, behalve het lint en één keer het briefje bij de
  downloadknop** (dec 2026, Victors vraag: de site mag geen "animatie-ding" zijn): geen intro, geen tellers, geen citaten die vanzelf
  wisselen, geen golf in de knoppen. Zie "Beweging" in ONTWERP.md. De intro's (de
  showreel met de eclips naar de site, daarvoor de Drukproef en het vel papier) staan in
  de geschiedenis van git.
- **De naam in de hero** is gewone tekst in de inktkleur (`.hero-name .grad-text`,
  zonder verloop) en staat zonder kerning (`font-kerning: none`), zoals toen hij nog
  in letters opgesplitst werd: zo staat de pil op dezelfde plaats. Geen effect bij
  hover: de "aanslag van de typemachine" en eerder de Tech Text zijn weg (zie
  ONTWERP.md). Elke klikbare knop in een sectie (`.btn`,
  `.doc-btn` "Bekijk diploma/brevet" en de referentieknoppen, `.stack-hoek a`, `.ref-citeer` in de referentievensters, en sinds 24 dec 2026 ook de min en de plus bij Tekstgrootte, `.zoom-btn`)
  krijgt bij hover een korrelig verloop ("Grainient", css onder die naam; de vaste
  regel sinds dec 2026: in rust zie je wat voor knop het is, bij hover kleurt hij; het
  verloop loopt zacht in en staat dan stil, eerst golfde het door de knop), enkel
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
  Zonder `startViewTransition` of bij minder beweging wisselt het meteen. Weinig beweging: enkel hovers en het lint onder Contact (zie daar). Alles staat open,
  behalve de fotogalerij: die is op Victors vraag een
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
  Elke sectietitel vult in main.js (`pasTitels`) de linkerkolom, tot 36 px voor de
  tekst ernaast, zodat ze allemaal op dezelfde lijn eindigen (dec 2026, Victors keuze
  C). Een heel kort woord wordt zo te groot: daarom heet Over mij in het Engels
  "About me" en niet "About" (175 px). Daarna lijnt `lijnKoppen`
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
  Open- en dichtklappen glijdt (main.js, "Uitklappen van de fotogalerij": hoogte, galerij fadet in, waaier schuift samen; 420 ms open, 560 ms dicht). Sluiten loopt enkel over het stuk dat in beeld staat (24 dec 2026): met "Galerij sluiten" springt de pagina in hetzelfde beeld naar de kop en houdt een negatieve marge de foto's op hun plaats, die dan verder loopt.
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
- **Fotogalerij** (23 dec 2026, Victors keuze A "contactblad" uit drie; eerst een
  lenticulaire carrousel in `galerij.js`, die elke foto bijsneed tot een staande kaart en
  glom, nu weg): rijen van gelijke hoogte (`--gal-h`), elke foto op haar eigen verhouding
  (`--r`, door main.js uit `width`/`height` in de html: die moeten dus kloppen), niets
  bijgesneden. main.js ("Fotogalerij als contactblad") toont eerst drie rijen (op gsm
  vier) en de knop `.gal-alle` (`photos_alle`) de rest, met `.gal-dicht` (`photos_dicht`)
  ernaast om te sluiten; gemeten bij het openklappen
  (`__vorm` op de details) en bij een andere breedte. `verdeel()` kiest de rijen samen, zodat
  elke rij tot de rand loopt en er nooit een losse foto overblijft (24 dec 2026), en geeft elke
  foto haar breedte (`--b`). Het bijschrift staat bij hover
  in de foto en in de lichtbak eronder (`.lb-cap`). Komt er een foto bij, pas dan ook
  het getal in `photos_alle` en `photos_toggle_sub` aan. Zonder script staan alle foto's er.
- **Portfoliopagina** (dec 2026, Victors akkoord op een voorbeeld): het ontwerp- en
  projectwerk staat op een eigen pagina, `portfolio/`, live op
  `victorvansande.be/portfolio/`. Ze vervangt de draaiende ring op het cv. Bovenaan het
  ontwerpwerk, groot en nooit bijgesneden; daaronder de papers en presentaties als
  lijst, met één uitgewerkte case (doel, aanpak, resultaat). Elk stuk is een gewone link
  naar het beeld of de PDF; `portfolio/main.js` opent er het venster mee (de eerste
  vijf pagina's als jpg, pas de knop onderaan haalt het hele bestand). Vijf stukken zijn
  groepswerk en dragen het label `.groep` (ook in het venster): dat label komt enkel
  waar het document of Victor het zegt. Bouw, tekst en stappen om een stuk toe te
  voegen: `portfolio/README.md` (niet op de site).
- **Compacte weergave** (`stapel.js`, eigen bouw naar de Scroll Stack van React
  Bits Pro): de hele site als stapel kaarten, één per onderdeel, met de foto en
  het palet van dat onderdeel. De eerste kaart draagt ook het portret (`.stack-portret`
  in `.stack-naam`: op de pc `display: contents` en bovenaan het tekstvlak, op gsm
  klein naast de naam). Aan via de instellingen (`data-view="compact"` op
  `<html>`, onthouden onder `cv-weergave` in sessionStorage, dus enkel voor dat
  bezoek: een nieuw bezoek start altijd met de volledige site, Victors
  vraag nov 2026; de kop wist een oude keuze in localStorage), of via de tekstlink "Weinig tijd? Lees
  de compacte versie" onder de knop in de hero (`.kort-knop`, `data-naar-compact`,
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
  **Op gsm en tablet** (22 dec 2026, Victor vond het vegen stroef op zijn iPhone;
  `raak` in `stapel.js`, css onder "Vegen op gsm en tablet"): een kaart is daar 62 % van
  de schermhoogte scrollen (`--stap` op `.stack`; op de pc een volledig scherm) met
  `scroll-snap-stop: always`, dus één veeg is één kaart; ze volgt de vinger zonder
  nabeweging, en in plaats van een `filter` op de foto's (blur en helderheid, duur in
  WebKit) ligt er een zwarte waas over de vorige kaarten (`.stack-waas`). De rondjes
  rechtsboven zijn er bijna dekkend in plaats van glas: Safari tekende het glas pas na
  de draai, dus ze stonden eerst doorzichtig. Meet nooit opnieuw bij elke `resize`: iOS
  stuurt die ook als de adresbalk inschuift (`bijMaat`).
  **Geen tik tussen twee kaarten** (`.onderweg` op `.stack-stage`, en `.draait` op een
  kaart die omdraait): een kaart die nog inschuift, liet een tik door naar de knop van
  de kaart eronder, en zo belandde Victor op de portfolio. "Lees verder" springt sinds dan
  ook meteen naar zijn sectie (`behavior: "instant"`): met de zachte scroll van de site
  gleed je langs de andere, en wie het scherm intussen aanraakte, bleef daar hangen.
  Op de achterkant verliest de kopie de klasse `paneel` (een vlak op een kaart die zelf al
  een vlak is, las als een vlek), en opent ze met één lijn onder de kop.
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
- **Showreel** (`portfolio/reel.js`, sinds dec 2026, Victors keuze A "Ritme" uit drie
  voorstellen, met zijn vraag om "meer tempo, pit en ritme": geen samenvatting,
  daar is de compacte versie voor, maar een inleiding van 8 s), in
  `<dialog id="showreel">` over het hele scherm. Een stuk op de portfoliopagina
  ("Mijn cv in 8 seconden", deelbaar als `portfolio/?stuk=showreel`), niet meer de intro
  (Victors akkoord, dec 2026). `portfolio/main.js` haalt `reel.js` pas op bij een klik;
  de versie staat in `data-reel` op de scripttag. Bij minder
  beweging opent hij stil op het slotbeeld.
  Een raster van punten op een canvas neemt op elke slag (zo'n 0,55 s) een vorm aan
  in de donkere kleuren van een hoofdstuk: zonsverduistering, drie cirkels voor
  schrijven, ontwerpen en organiseren, volgspot (Gekkoo), afstudeerhoed (opleiding),
  puntenwolk rond een dalende stippellijn in de inktkleur (masterproef), de grachtenpanden als raster
  (fotografie), kampvuur (KSA) en de zon boven het kampeerveld (Contact).
  Harde snedes met een flard van 80 ms (minder dan twee wissels per seconde, ruim
  onder de grens voor flitsen), woorden die inslaan, een camerastoot van 3,5 % per
  slag. De maat staat in `S` bovenaan `reel.js`, de paletten in `P` (gelijk houden
  met `style.css`). De teksten staan in `.reel-bron` in de dialog (Engels in `data-en`);
  reel.js leest ze bij elke opening. Het slot (`.reel-eind`) zijn echte knoppen: cv
  (volgt de taal, `data-en-href`), "Neem contact op" (naar Contact op het cv, want de
  mailkeuze leeft in main.js van het cv) en "Terug naar de portfolio" (op gsm weg, het
  kruisje volstaat). Altijd donker, ook in de lichte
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
  links `a.luik.luik-werk` naar `portfolio/`, rechts `a.luik.luik-hub` naar `hub/`, elk met een pijltje → en
  zonder nieuw tabblad; sleutels
  `designs_toggle_open`, `designs_toggle_sub`, `hub_titel` en `hub_sub`, waaiers uit
  `assets/peek/`, zie ONTWERP.md), en in de compacte weergave als rondje `.stack-hoek`
  op de kaart Portfolio (`stack_werk` en `stack_hub`). Het aantal staat groot in `.luik-n` (14 stukken,
  13 projecten): komt er een stuk of een project bij, dan dat getal mee aanpassen
  (ook op de pagina zelf, zie `portfolio/README.md` en `hub/README.md`). Op de hub staan de
  eerste projecten groot en de rest per drie; `verdeel()` in `hub/main.js` kiest hoeveel, zodat
  elke rij vol is, ook na een filter (24 dec 2026, Victors keuze A).
  De kaarten zijn doorschijnend en hun getal, pijltje en vlak achter de waaier volgen
  het accent van het hoofdstuk in beeld (`--luik-acc`, gezet waar ook `--c-zon` gezet
  wordt): ze staan nog in beeld als Ervaring al begint (dec 2026, Victors vraag).
  Het instellingenicoon is sinds dec 2026 een tandwiel
  (de schuifjes leken op het hamburgermenu).
- **Kortere versie op gsm** (24 dec 2026, Victors keuze "Zo kort mogelijk" uit vijf versies in
  een proef; het ontwerp staat in ONTWERP.md, "Gsm"). Tot 700 px, en sinds 24 dec 2026 ook op
  een liggende gsm. De voorwaarde (`KORT` in main.js) staat ook in `gsm.js`, `overgang.js`,
  de kop van `index.html`, `hub/main.js`, `portfolio/main.js` en de drie stylesheets ("Een liggende gsm"): overal samen
  aanpassen. In drie delen:
  - `gsm.js` (voor `main.js` geladen) zet knoppen over de rijen van Ervaring, Opleiding en KSA
    (`.lg`, `.lg-knop`, inhoud in `.lg-vouw`), over de blokken Stages en Certificaten
    (`.lg-blok`, met de korte regel `.lg-kort` uit `index.html`) en bouwt de tabjes bij Over
    mij (`.seg`, `.tab-vak`). Het verplaatst bestaande html en kopieert ze niet, zodat
    vertaling, duur en vensters blijven werken. Een nieuwe rij in die hoofdstukken doet vanzelf
    mee; komt er een stage of certificaat bij, pas dan ook `stages_kort` of `cert_kort` aan.
  - de css staat onderaan `style.css` onder "Gsm: zo kort mogelijk", binnen
    `@media screen`: op papier staat alles open. Wordt het venster breder dan 700 px (of
    draait een grote gsm), dan haalt `gsm.js` alles weer weg (`breekAf`): wie er iets toevoegt,
    zet in `terug` ook hoe het weer verdwijnt. Let op met `+` in selectors: `.lg-kort` staat altijd in de html, ook
    als hij verborgen is (zo werd de pc-versie eerst 12 px korter).
  - de balk onderaan is gewone html (`nav.balk` in `index.html`), en main.js duidt het
    hoofdstuk in beeld aan (`aria-current`), kleurt ze mee en legt er op iPhone en iPad het
    strookje voor Safari onder. Wie een menu-item toevoegt of hernoemt, past ook de balk aan.
    In een icoon krijgt enkel het hoofdvlak `class="vul"`. Een tik zet het hoofdstuk meteen
    vast (`onderweg` in main.js) tot de pagina er is.
  `heroVul` laat de hero op gsm precies tussen de twee balken passen (`--hb-p`, `--hb-o`). De
  hamburger bestaat daar enkel nog in de compacte weergave (en overal van 701 tot 900 px).
  `stapel.js` haalt de knoppen en omhulsels weer uit zijn kopie voor de achterkant van de
  kaarten: een nieuw omhulsel in `gsm.js` moet ook daar weg. `viewport-fit=cover` staat aan
  voor de ruimte onder de balk (`env(safe-area-inset-bottom)`); daarom rekent `--gutter` met
  de inkeping van een liggende iPhone.
  **De hub en de portfolio** volgen hetzelfde (24 dec 2026, Victors vraag): een balk onderaan met
  de drie pagina's (`nav.onderbalk`, gelijk in beide html-bestanden), op de hub rijen die
  openklappen, op de portfolio een strook om te vegen en korte rijen. Uitleg in `hub/README.md`,
  "Gsm". Lettermaten, balk en gebaren staan dus dubbel, in `style.css` en `hub/style.css`: samen
  aanpassen.
- **Aankomen op gsm** (24 dec 2026): wie van de hub, de portfolio of een link naar een sectie komt,
  krijgt de inhoud van het cv pas te zien als ze op haar plaats staat (`.komt-aan`, script in de kop
  van `index.html`, `komAan` in main.js, hoogstens 1,5 s). Eerst zag je de hero, die zich nog
  herschikte, en gleed de pagina dan naar Portfolio. De balk op de hub en de portfolio kleurt meteen
  en gaat met `history.back()` terug als je daar net vandaan kwam (`hub/main.js`).
  `overgang.js` haalt de andere twee pagina's vooraf op, en houdt bij het draaien van een gsm in
  beeld wat je las.
- **Ingeklapte tekst is te vinden met zoeken op de pagina** (24 dec 2026, Victors akkoord):
  `vindbaar(omhulsel, open, duur)` in `overgang.js` geeft wat dicht is `hidden="until-found"`, en de
  browser klapt het bij een treffer open. Gebruikt voor de rijen en tabjes (`gsm.js`), de masterproef
  (main.js), de rijen van de hub en de case op de portfolio. Een nieuw omhulsel dat inklapt, krijgt
  dat ook, en mag dan niet met `visibility` of `inert` verborgen zijn, want dan vindt de browser
  het niet. Testen: open de pagina met `#:~:text=<woorden>` achter het adres.
- **Verborgen is verborgen** (24 dec 2026): `[hidden]:not([hidden="until-found"]) { display: none !important; }` staat bovenaan
  `style.css` en `hub/style.css`. Een klasse met een eigen `display` toonde een verborgen onderdeel
  anders toch (de brede kaarten bij elke filter van de hub, een lege knop in het venster van een
  poster, een halve regel op een compacte kaart).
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
  daar onder elkaar (de hero sinds 23 dec 2026 enkel in een staand venster; liggend
  krijgt ze de opbouw van de pc). De hero volgt variant D (Victors keuze, nov 2026): de naam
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
  dan herrekent elk beeld de stijl van de hele pagina. Om dezelfde reden erven `--bg-a`, `--bg-b`, `--bg-t` en `--bg-live` niet (`@property`, 24 dec 2026): wie zo'n kleur in een kind of een `::before` nodig heeft, schrijft daar `inherit`. `body` krijgt dezelfde mengkleur
  rechtstreeks als `background-color` (`zetRand` in main.js, dec 2026): Safari op de iPhone
  kleurt daarmee de strook achter het uur en die onder de adresbalk, en die bleven anders
  beige. Achter het uur volstaat dat niet, want daar kleeft de menubalk: van een vast
  element onthoudt Safari de kleur tot er een bijkomt of weggaat. Daarom legt main.js op
  iPhone en iPad een onzichtbaar strookje bovenaan (`.safari-strook`, in de compacte
  weergave ook onderaan) in de tint van de menubalk, en vervangt het bij elke nieuwe
  kleur (`verfStrook`, 22 dec 2026). Geen WebKit in de cloud: enkel op een echte iPhone
  na te kijken. `theme-color` springt mee per sectie, voor oudere iPhones en Chrome op Android. Zonder script houdt elke
  sectie haar vaste achtergrond; in de compacte weergave staat de laag uit. Wie een
  sectie toevoegt, geeft ze een `.grade` met palet op die plaats, dan doet ze vanzelf mee.
- **Het briefje bij de downloadknop** (22 dec 2026, Victors keuze A uit drie; `.tip` in
  `.nav-right`, css en main.js onder die naam, sleutels `tip_kop`, `tip_tekst`,
  `tip_knop`): bij het eerste bezoek één keer, 2 s na het laden, met het cv als pdf.
  Het blijft 15 s in beeld, wat iemand ook scrolt of aanklikt (Victors vraag; eerst ging het
  weg met de hero, op gsm dus na één veeg). Enkel het kruisje, Escape of het cv downloaden
  sluit het vroeger. Eén klok (`tik`, elke seconde) telt enkel de tijd dat het te zien is:
  ze wacht in een ander tabblad, onder een venster, het instellingenpaneel of het uitklapmenu
  (op dezelfde plek, dus daar is het briefje zolang verborgen) en bij hover of focus. Onthouden onder
  `cv-tip` in localStorage na 5 s in beeld; wis die sleutel om het opnieuw te zien. Het komt
  niet zolang de compacte weergave openstaat. Het vouwt op elk scherm uit het icoon in de
  menubalk. Op gsm schoof het eerst van onderen in, maar daar botsten zijn hoeken van 10 px
  met de veel rondere hoeken van Victors iPhone: zet geen kaartje meer in de hoeken van het
  scherm. Het verticale bijschrift van de herofoto wijkt er zolang (`.wijkt`).
  Het glas zit op `::before` en die laag groeit met `inset`, niet met een `clip-path`:
  Safari knipt een vervaagde achtergrond niet altijd mee. `--tip-r` is de afstand van
  het icoon tot de rechterrand (twee knoppen, drie waar de hamburger staat, elk `--kb` breed met
  `--kg` ertussen, gezet op `.nav-inner`): komt er een knop bij, pas dat dan aan.
  `tools/shot.js` en `tools/witruimte.js` zetten `cv-tip`, zodat het niet op elke
  screenshot staat. In de hero staat sindsdien één knop, "Bekijk mijn portfolio"
  (Victors vraag: met "Download/print CV" erbij was het te veel).
- **CV (PDF) in de menubalk** (`.nav-cv`, dec 2026, Victors vraag): sinds zijn keuze B
  enkel het downloadicoon in een knop zoals het zonnetje (de tekst voor schermlezers en als
  tooltip), sinds 22 dec 2026 ook op gsm en tablet (Victors akkoord). Met vier knoppen (nu nog van 701 tot 900 px en in de compacte weergave) is de balk daar vol:
  de naam krimpt mee met de breedte (`.brand`, een `min()` onder 560 en 380 px, gemeten van
  320 tot 900 px en bij tekst van 80 tot 130 %). Het icoon wisselt mee met de taal
  zoals elke link naar de PDF; main.js geeft het
  `--nav-acc` door (bij de MutationObserver van het menu). **Afdrukken**: `.print-noot`
  bovenaan (enkel op papier, sleutel `print_noot`, de link wisselt mee met de taal)
  en een printblok onder "Afdrukken" in `style.css` dat knoppen, panelen, galerijen,
  het lint en de zwevende knoppen verbergt. Wie een nieuw interactief element
  toevoegt, zet het daar mee in de lijst.
- **Van het cv naar de hub en de portfolio** (`overgang.js`, dec 2026, Victors akkoord): een view
  transition tussen twee pagina's. Voor de portfolio geldt hetzelfde met de "14"; het pad van de
  andere pagina zegt welk luik meedoet (`kant`). De hub opent als een eclips vanuit de "13" op de
  hubkaart, en die "13" (`.luik-n`) groeit uit tot die in de titel (`.titel-aantal`);
  met de knop Terug van de browser krimpt ze terug op de kaart. `overgang.js` staat
  zonder `defer` in de kop van de drie pagina's (pagereveal komt voor het eerste beeld) en
  zet `view-transition-name` enkel tijdens de overgang, anders deed het getal ook mee
  met de wissel licht/donker. De css staat dubbel, in `style.css` en `hub/style.css`
  ("Van het cv naar de hub"): samen aanpassen. "Terug naar mijn cv" scrolt meteen naar
  Portfolio, want met de zachte scroll van de site zag je haar in de cirkel van boven
  naar beneden glijden. Op gsm enkel vanaf een luik: via de balk onderaan wisselt de pagina meteen
  (24 dec 2026). Niets bij minder beweging; Firefox
  opent gewoon de pagina. In WebKit is de menubalk zolang bijna dekkend (`.overgang-dek`),
  zoals bij de eclips; hier niet te testen.
- **Windows met hoog contrast** (`forced-colors`, dec 2026): de browser vervangt daar
  elke achtergrondkleur. Wat enkel met een vlak toont of het aan of gekozen is, krijgt
  een systeemkleur in het blok onderaan `style.css` (en in `hub/style.css`). Wie zo'n
  onderdeel toevoegt, zet het erbij. Testen: `forcedColors: "active"` in Playwright.
- **Paneel** (dec 2026, Victors keuze C, als regel voor de hele site): een blok dat
  druk oogt, staat op een zacht vlak (`.paneel`, doorschijnend zwart, nooit het accent: in licht 5 %, in donker 18 %; zo verkleurt het mee met de achtergrond; hoeken
  `--r-l`, zonder bovenste en onderste lijn): nu Gekkoo (`.org.paneel`), de drie
  diploma's (`.rows.paneel`), de zes kerncijfers van de masterproef
  (`.numbers.paneel`, sinds 23 dec 2026, Victors keuze A) en talen, vaardigheden en tools bij Over mij
  (`.cols-2.paneel`). Wordt een ander blok te druk, geef het dan ook die klasse
  (zie ONTWERP.md). In de compacte weergave valt het vlak weg.
- **Naar boven** (dec 2026, Victors vraag): een knop rechtsonder (`.naar-boven`,
  main.js "Naar boven", sleutel `naar_boven`), pas zichtbaar na anderhalve
  schermhoogte en niet in de compacte weergave; op gsm (tot 700 px) niet meer sinds de balk
  met de hoofdstukken onderaan. De voettekst
  houdt boven 700 px rechts plaats vrij (`padding-right`), want helemaal onderaan
  zweeft de knop op haar hoogte. Donker
  glas met lichte tekst, in de volle toon van de achtergrond in beeld (main.js geeft hem
  `--bg-a/b/t` zoals de menubalk; `--nb-diep` rekent daarmee in oklab, want in oklch
  werd een bleke grond in Chromium pruimpaars), in de donkere versie een lichtere toon. Verborgen is hij aria-hidden en niet te focussen. Na de
  sprong krijgt de naam in de menubalk de focus. De hub heeft dezelfde knop, plus
  links "Terug naar mijn cv", beide enkel boven 700 px (zie `hub/README.md`).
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
- **Menubalk**: glas (`--glas`: blur 14 px, saturate 2,4, contrast en brightness over een tint van
  40 % (licht 42, hub 41), enkel een dunne lijn onderaan), met de bijna dekkende balk als terugval.
  Uitgesprokener sinds dec 2026 (Victors vraag), en op 23 dec 2026 variant B uit een demo op de
  echte site: minder vervaging en meer verzadiging, zodat je vormen herkent. De zwevende knoppen,
  de knop op de masterproef, de rondjes op de compacte kaarten, het venster op de portfolio en de
  knoppen van de showreel volgen dezelfde stap (14 px, saturate 2,4); hetzelfde recept geldt voor elk menu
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
  Sinds 23 dec 2026 is het kader schermvullend (Victors keuze B; de staat ervoor is
  commit `51249e7`, zie ONTWERP.md): van rand tot rand, minstens het scherm onder de
  menubalk min 56 px (`--hb-min`), het bijschrift linksboven in de foto. `heroVul` in
  main.js (in `koppen()`, dus nooit in de compacte weergave) meet dat met een vast
  element van 100svh en zet op de pc `--hb-h`/`--hb-y` (de foto schaalt met het kader,
  de sikkel eindigt 44 px boven de tekst) en daaronder `--hb-p` (de foto bovenaan groeit
  tot het kader vol is). Tussen 901 en 1180 px krijgt een liggend venster
  (`orientation: landscape`) de opbouw van de pc en een staand venster variant D: die
  voorwaarde staat in style.css en in `heroVul`, samen aanpassen. Zijkanten en
  onderkant vervagen met een mask. Eerst stond de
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
  uitklapmenu en de instellingen zijn ook de referentievensters (`.refbox`) en het
  mailmenu (`.mailkeuze`) glas: 74 % (licht 76 %) van de grondkleur van hun eigen
  sectie met blur en saturate, css onder "Glas voor alles wat openklapt". De laag
  erachter dimt daarom minder (`::backdrop` .32). Ook het venster op `portfolio/` is glas. De lichtbak voor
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
  Victors keuze uit een reeks voorstellen; de dunne lat vond hij saai). De tools ernaast zijn
  sinds 24 dec 2026 een lijst met lijnen zoals de vaardigheden (`.list-2.tools`, geen `.tags`
  meer). Vanaf 901 px eindigen beide kolommen op dezelfde lijn: de laatste rij van `.langs` heeft
  onderaan even veel ruimte als een regel van de lijst, zie de css bij `.over-rechts`.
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
  in beeld, `--c-zon`, gezet door main.js waar ook `--nav-acc` verandert, in de hero goud; de maan is sinds
  21 dec 2026 een echt schijfje in een donkere tint van de zon, Victors keuze A, op het cv, de
  hub en de portfolio gelijk: `.mode-toggle` in `style.css` en `.modus` in `hub/style.css`
  samen aanpassen; geen `overflow: hidden` op de knop, dat knipte het raakvlak af),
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
  labels, geen knoppen, dus geen beweging die een klik belooft. De fotogalerij vervaagt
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
  leest `style.css`, `hub/style.css` en `portfolio/style.css` en meldt elke lettergrootte, hoek, tussenruimte,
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
bij Contact (`contact_final_lead`), de kop van de drie PDF's en de linkafbeelding, en de regel op het
slotbeeld van de showreel (`portfolio/index.html`, `.reel-sub`).
In de kop van de twee gestileerde PDF's staat de einddatum niet: met de datum erbij
brak die regel in twee en schoof de kop open. Ze staat er wel bij Ervaring.

Bekend bij Victor, nog niet beslist. Uit de review van nov 2026 vroeg Victor
om hem hier later aan te herinneren (de nummers verwijzen naar die review). Op
21 dec 2026 zei hij dat B2, B3, C3 en C11 en de teksten van januari hierboven
genegeerd mogen worden: begin er niet meer uit jezelf over, maar gebruik deze lijst
als hij er zelf op terugkomt.

- **B2** Echt werk toevoegen als cases (doel, aanpak, resultaat met een cijfer):
  Victor levert documenten aan die hij voor zijn werk maakte (Gekkoo, KSA).
  Ze komen op de portfoliopagina, in dezelfde vorm als de paper over Trump (`.case`).
  Het tweede deel van die afspraak (D7, visueel werk apart van papers en presentaties,
  met duidelijke titels) is sinds 21 dec 2026 gebouwd.
- **B3** Cijfers bij de rol van fondsenwerver (dossiers, benaderde bedrijven).
- **C3** Bewijs voor Engels C2: Victor voegt een certificaat toe.
- **C11** Het officiële diploma van UAntwerpen inscannen en toevoegen (nu een
  voorlopig getuigschrift); bij het toevoegen ook geboortedatum, -plaats en
  handtekening afschermen zoals bij de andere scans.

