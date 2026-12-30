# Werkafspraken voor Claude in deze repo

Dit bestand bundelt de afspraken en de technische valkuilen, zodat een sessie op een andere
machine of in de cloud er meteen mee verder kan. De repo is **publiek**: hier staat bewust niets
dat niet ook al op de site zelf te vinden is.

| Bestand | Waarover |
|---|---|
| [README.md](README.md) | Wat waar staat, lokaal bekijken, hosten |
| [ONTWERP.md](ONTWERP.md) | Het ontwerp: keuzes en hun reden, kleuren, wat afgewezen is, stappenlijsten |
| [SCHRIJFSTIJL.md](SCHRIJFSTIJL.md) | De teksten |
| [hub/README.md](hub/README.md), [portfolio/README.md](portfolio/README.md) | De twee andere pagina's |

## Vaste afspraken

- **Communicatie met Victor gebeurt in het Nederlands.**
- **Na elke afgeronde wijziging meteen committen en pushen** naar `origin`
  (`github.com/victorvansande/cv`, branch `main`), zonder eerst te vragen. De site draait op
  GitHub Pages vanaf de root van `main`, dus een push is tegelijk de publicatie. Push als laatste
  stap van een taak, niet per losse edit, en meld de commit-hash in de samenvatting.
- **In een cloudsessie** krijgt Claude een eigen werkbranch toegewezen (bijvoorbeeld
  `main-xxxxxx`). Victor heeft uitdrukkelijk toestemming gegeven om daar niet op te blijven
  hangen: commit op de werkbranch, push die, en zet `main` daarna meteen gelijk met `git push
  origin <werkbranch>:main`. Dat moet een fast-forward zijn; lukt dat niet omdat `main` intussen
  verder staat, dan eerst `git fetch origin main` en `git merge origin/main`, nooit force-pushen.
  Pas na de push naar `main` staat de wijziging live. Geen pull request maken.
- **"Laatst bijgewerkt" in de voettekst volgt de laatste aanpassing**, niet de kalender (Victors
  vraag, dec 2026): komt er in een nieuwe maand ook maar één wijziging, dan toont de site die
  maand; wie een maand niets wijzigt, ziet nog de vorige. Dit gebeurt vanzelf: GitHub Pages bouwt
  de site met Jekyll bij elke push naar `main`, Jekyll schrijft dat moment in `bijgewerkt.json`
  (`site.time`, tijdzone Europe/Brussels in `_config.yml`), en `main.js` ("Laatst bijgewerkt") zet
  de maand in beide voetteksten, ook na een taalwissel. Zet daarnaast bij elke commit in een
  nieuwe maand de terugvaltekst gelijk (`footer_updated`: de twee spans in `index.html` en de
  Engelse in `i18n.js`, notatie "Dec 2026"): die tonen bezoekers zonder script en de lokale
  server, waar Jekyll niet draait. `bijgewerkt.json` mag nooit in `exclude:` van `_config.yml`
  komen.
- **Cache-versie ophogen** bij elke wijziging aan een stylesheet of script: de `?v=N` in **elke**
  pagina die het bestand laadt, anders zien bezoekers de oude versie. `style.css` staat ook in
  `404.html`, `overgang.js` in `index.html`, `hub/index.html`, `portfolio/index.html` en
  `hub/thesis/index.html`, en `hub/style.css` en `hub/main.js` ook in `portfolio/index.html` en
  `hub/thesis/index.html`. `git grep "main.js?v"` toont waar een versie staat.
- **Een bestand dat op de site staat, hernoemen of verwijderen in twee stappen.** GitHub Pages en
  de browser houden een pagina zo'n tien minuten bij. Zet dus eerst het nieuwe bestand en de
  nieuwe verwijzing live, en verwijder het oude pas een kwartier later, in een eigen commit.
  Hetzelfde geldt voor een script dat een functie uit een ander script nodig heeft: eerst dat
  andere.
- **Alle tekst in Victors eigen schrijfstijl**: de site, beide cv's en de Engelse versie. Lees
  eerst [SCHRIJFSTIJL.md](SCHRIJFSTIJL.md). De kern: geen em-dashes (ook geen `&mdash;`), nooit
  het kernwoord van een kop of ondertitel schuin als accent (Victors vraag, 21 dec 2026; gewone
  schuine opmaak waar ze logisch is, zoals een citaat, een titel of een vakterm, mag), geen
  antithese-koppen, geen "van X tot Y", geen "niet X maar Y", geen aforismen. Zinnen hangen aan
  elkaar via `Dit`/`Deze`, voorbeelden openen met `Zo`, nuance via `doorgaans`, `al dan niet`,
  `vrij`. Feiten, cijfers en data blijven altijd ongewijzigd.
- **De PDF's altijd mee bijwerken.** Elke aanpassing aan de inhoud of de stijl van het cv
  (teksten, data, vertalingen, kleuren, vormen zoals de portretpil of de hoeken) gaat ook naar
  `cv-print.html`, `cv-print-en.html` en, voor de inhoud, `cv-print-ats.html` in `bronnen/`.
  Genereer daarna alle drie de PDF's opnieuw (`tools/pdf.js` zonder argumenten, zie onderaan) en
  controleer dat ze op 2 bladen blijven. Ook de linkafbeelding (`bronnen/og-cv.html`) volgt mee
  als naam, rol of stijl verandert. Meld in de samenvatting welke PDF's opnieuw gemaakt zijn.
- **Het huisstijlboekje op de portfolio bijhouden, maar spaarzaam** (28 dec 2026, Victors vraag):
  verandert een vaste regel van het ontwerp (kleuren, letters, knoppen, logo, beweging), dan volgen
  `boek.html`, `huisstijl.css` en `huisstijl.md` in `bronnen/huisstijl/`, en maakt `python3
  tools/huisstijl.py` de PDF en de voorproef opnieuw. Niet bij kleine aanpassingen, want dat kost te
  veel tokens: verzamel ze voor een volgende keer.
- **Lees ONTWERP.md voor elke wijziging aan het ontwerp** en volg de stappenlijst van die soort
  wijziging (foto, palet, hoofdstuk, inhoud, knop). Leidt een gesprek tot een nieuwe keuze of
  wordt een voorstel afgewezen, werk ONTWERP.md dan bij in dezelfde commit, in het hoofdstuk waar
  het bij hoort en met de reden. Vervangt de keuze een oudere, herschrijf dan dat punt in plaats
  van er een bij te zetten; dat geldt ook voor dit bestand. Stel niets opnieuw voor dat daar als
  afgewezen staat, tenzij Victor er zelf om vraagt.
- **Kleine, gerichte wijzigingen.** Victor vraagt doorgaans om fijnafstelling, geen herontwerp.
  Grotere ingrepen eerst voorstellen.

## Grenzen

- Nooit e-mails of berichten versturen zonder uitdrukkelijke toestemming.
- **Geen sollicitatie-specifieke cv's in deze repo.** Die horen niet in een publieke repo; ze gaan
  als los bestand naar Victor.
- **Solliciteren** (sinds dec 2026, Victors vraag): stuurt Victor een vacature door, of typt hij
  `/solliciteer`, volg dan de skill in `.claude/skills/solliciteer/` (`SKILL.md`). Die maakt een
  motivatiebrief en een aangepast cv als PDF in de scratchpad, en een begeleidende mail die klaar
  is om te versturen, met een sjabloon voor de brief in de stijl van `cv-print.html` en een script
  dat maakt en controleert (`maak.js`). De map begint met een punt, dus Jekyll zet ze niet op de
  site.
- **Audit** (sinds dec 2026, Victors vraag): typt Victor `/audit`, volg dan de skill in
  `.claude/skills/audit/` (`SKILL.md`, met `checklists.md`, een sjabloon voor het rapport en drie
  scripts: `inventaris.py`, `ai-tells.py` en `scan-web.js`). Twee sporen (Victors vraag): wat
  veilig en nodig is, voert de audit meteen uit; al de rest (kritiek, groot, inhoud, smaak) komt
  als genummerde lijst, die hij na de audit uitvoert voor de nummers die Victor kiest. Grote
  ingrepen voorstellen mag en moet, ook AI-tells in tekst, ontwerp en code. Draai `ai-tells.py`
  hier met `--sluit-uit v1,SCHRIJFSTIJL.md` (archief, en een stijlgids die de verboden patronen
  citeert). De skill is algemeen, voor elk project; deze afspraken gaan erin voor. Het rapport
  gaat naar de scratchpad, niet in deze publieke repo.
- De `noindex`-metatags blijven staan, op elke html-pagina (ook `404.html`, de bronnen van de
  PDF's en de linkafbeeldingen). `robots.txt` laat crawlen bewust toe, zodat zoekmachines de
  `noindex` ook effectief lezen; enkel AI- en archiefcrawlers zijn geblokkeerd. Assistenten die de
  site ophalen omdat iemand er op dat moment naar vraagt (ChatGPT-User, Claude-User,
  Perplexity-User, MistralAI-User) mogen dat sinds dec 2026 wel (Victors keuze): een recruiter kan
  zo zijn cv laten samenvatten. Crawlers voor training en zoekindexen van AI blijven buiten.
  Victor vroeg eens "Disallow: /" voor alles en koos na uitleg voor deze aanpak (nov 2026).
- **Domein** (sinds nov 2026): de site draait op `victorvansande.be` (bestand `CNAME` in de root,
  door Victor op GitHub aangemaakt); het oude adres `victorvansande.github.io/cv` stuurt door.
  Gebruik relatieve paden, behalve in `404.html`: die pagina toont GitHub op elk foutief adres,
  ook diep (`/a/b`), dus daar staan paden vanaf de root (`/style.css`). Ze volgt de
  taal van de site (`cv-lang`; de Engelse tekst in `data-en`) en is sinds 28 dec 2026 altijd donker
  (zie ONTWERP.md, "Icoon en 404"). De QR-code in de
  PDF's (`bronnen/cv-print.html` en `-en.html`) wijst sinds nov 2026 naar
  `https://victorvansande.be`: gemaakt met het npm-pakket `qrcode` (in de scratchpad
  geïnstalleerd, niet in de repo) en nagelezen met `jsqr`, zowel uit de html als uit de gerenderde
  PDF.

## Structuur van de code

Geen framework en geen build: wat in de repo staat, is wat de browser krijgt. De tabel met alle
mappen en bestanden staat in [README.md](README.md). In het kort:

| Plek | Wat |
|---|---|
| root | het cv: `index.html`, `style.css` en de scripts, `404.html`, en de doorstuurpagina's voor oude adressen |
| `hub/`, `portfolio/` | de twee andere pagina's, elk met een eigen README; de portfolio laadt de stijl en het script van de hub mee |
| `assets/`, `fonts/` | beelden, PDF's en lettertypes, gedeeld door de drie pagina's |
| `bronnen/`, `tools/` | wat enkel dient om iets te maken of na te kijken, niet op de site |
| `v1/` | het archief, niet op de site |

- **De scripts, in laadvolgorde.** `overgang.js` staat als gewoon script in de kop en is gedeeld met
  de hub en de portfolio; daarna, met `defer`: `i18n.js` (Engelse teksten), `afbreken.js` (lange
  woorden, ook op de hub en de portfolio), `gsm.js` (de korte versie), `main.js`, `lint.js` en
  `voorproef.js` (wazige beeldjes tijdens het laden). Elk begint met een inhoudstafel of een korte
  uitleg.
- **Wat meer dan één pagina nodig heeft, staat in `window.gedeeld`** (`overgang.js`, sinds 25 dec
  2026): `KORT` en `LIGGEND` (de voorwaarde voor gsm), `webkit`, `geenBeweging()`, `zetAdres()` en
  `tikMeteen()`. Eerst stonden die drie of vier keer uitgeschreven. Zet een nieuwe hulp die ook de
  hub of de portfolio gebruikt daar, en wat enkel het cv gebruikt onder "Gedeelde hulpjes"
  bovenaan `main.js` (`isEn()`, `lees()`, `bewaar()`, `navHoogte()`, `letters()`).
- **De volgorde in `style.css` telt**: een later deel overschrijft een eerder bij gelijk gewicht.
  Bovenaan staat een inhoudstafel. Verplaats geen blok zonder daarna alles na te meten. Daarom
  staan de css en de scripts ook gewoon in de root en niet opgesplitst: zonder build-stap zou elk
  extra bestand een extra verzoek en een extra `?v=N` betekenen.
- **Wat niet op de site komt** (`_config.yml`, sinds nov 2026, review E1 en B7): GitHub Pages
  bouwt de site met Jekyll (er is geen `.nojekyll`), en `exclude:` houdt de werkafspraken,
  `tools/`, `bronnen/`, `assets/originelen/` en `v1/` van victorvansande.be. De repo zelf blijft
  publiek, dus op GitHub zijn ze wel te lezen. Wie een intern bestand toevoegt, zet het in die
  lijst; wie een bestand toevoegt dat de site nodig heeft, kijkt na dat het er niet onder valt.
  Getest met Jekyll 3.10 (de versie van GitHub Pages): de site zelf komt er byte voor byte
  ongewijzigd uit.
- **Lettertypes zelf gehost** (sinds nov 2026, review A3): `fonts/fonts.css` met woff2-bestanden uit
  de npm-pakketten van Fontsource (latin en latin-ext), licentie SIL OFL 1.1 in de map. Geladen door
  `index.html`, `hub/index.html` en `portfolio/index.html` (met een preload voor Big Shoulders 800
  en Familjen 400), `404.html` (pad vanaf de root) en alles in `bronnen/`. Enkel de demo's van Slaap
  en de Fitness hub hebben eigen lettertypes. Geen verkeer meer naar Google Fonts. De pijltjes (→ ←
  ↗ ↑ ↓ ↔) staan niet in het lettertype en zijn zelf getekend: `python3 tools/pijlen.py` zet ze als
  data in `fonts.css`, per dikte apart (28 dec 2026). Een nieuw gewicht of lettertype: het bestand
  uit het Fontsource-pakket in `fonts/` zetten en een `@font-face` in `fonts.css` toevoegen (de
  unicode-range staat in de css van het pakket per gewicht).
- **Diplomascans** (sinds nov 2026, review A2): de site toont afgeschermde versies als PNG
  (`assets/diploma-*.png`): geboortedatum, geboorteplaats en handtekeningen zijn vervaagd, verder
  is geen pixel veranderd. PNG omdat Victor nooit kwaliteitsverlies wil (geen nieuwe
  jpg-compressie). De onbewerkte originelen staan ongewijzigd in `assets/originelen/`, uitgesloten
  van de site in `_config.yml` (de repo is wel publiek). Een nieuwe scan (zoals het officiële
  diploma van UAntwerpen, C11): origineel in `assets/originelen/`, de afgeschermde PNG in
  `assets/`, en de Engelse beschrijving in `I18N.enAlt` op de naam van de PNG.
- **Vorige versie**: `v1/` is de site van voor de herwerking, enkel nog in de repo (nov 2026,
  Victors vraag; uitgesloten in `_config.yml`). Niet meer aanpassen, enkel bewaren.
- **Regeleinden**: overal LF, ook op Windows; `.gitattributes` dwingt dat af (30 dec 2026). In een
  oudere werkmap op Victors Windows-machine kan `main.js` nog op CRLF staan, tot git het bestand
  opnieuw uitcheckt. Laat een bestand nooit in zijn geheel van regeleinden wisselen.
- **Codecommentaar** is in het Nederlands en legt vaak uit *waarom* iets zo gebouwd is. Lees het
  voor je iets "opruimt".

## Taal, adressen en teksten

- **Taalkeuze** (sinds nov 2026, Victors vraag): bovenaan het instellingenpaneel, twee knoppen
  "Nederlands" en "English" (`.taal-keuze`, `aria-pressed`, elke taal in haar eigen taal). Enkel
  licht/donker staat nog los in de menubalk. De schakelaars in het paneel staan aan in het huisrood
  (`--c-acc`: het karmijn uit het logo, `#c23a50` in licht en `#d75363` in donker; 28 dec 2026, zie
  ONTWERP.md).
- **Een schakelaar met twee standen wisselt waar je ook klikt** (26 dec 2026, Victors regel voor
  elke schakelaar): ook op de stand die al aanstaat en in de marge ertussen. De klik hangt dus aan
  het hele vak (`.taal-keuze`, `.taal`) en niet aan de twee knoppen. Zo ook de rijen in het
  instellingenpaneel (een `label` over de hele rij), licht/donker en week/maand in de
  slaapanalyse. Een keuze uit drie of meer (de filters van de hub, de tabjes bij Over mij) is geen
  schakelaar: daar kies je wat je aantikt.
- **Welke taal een bezoeker krijgt** (dec 2026, Victors akkoord): eerst `?lang=en` of `?lang=nl` in
  het adres (en dan onthouden), dan zijn eerdere keuze (`cv-lang`), dan de browser. Een browser
  zonder Nederlands krijgt Engels, behalve een Engelse browser in de tijdzone van Brussel of
  Amsterdam: veel Vlamingen hebben hun computer in het Engels. De functie staat vijf keer, inline in
  de kop van `index.html`, `hub/index.html`, `portfolio/index.html`, `hub/thesis/index.html` en
  `404.html`, want ze moet voor de eerste paint klaar zijn: samen aanpassen. `applyLang(lang,
  bewaar)` bewaart enkel een eigen keuze (`bewaar`), nooit een taal die uit de browser volgt. In het
  Engels blijft de tekst onzichtbaar (`.wacht-taal`, hoogstens 3 s) tot main.js ze vertaald heeft:
  op een trage gsm stond er anders bijna een seconde Nederlands. Playwright start in het Engels en
  in UTC: geef een test `locale: "nl-BE"` en `timezoneId: "Europe/Brussels"` mee, zoals
  `tools/shot.js`.
- **Deelbare adressen** (dec 2026, Victors akkoord): het adres volgt wat je bekijkt, met
  `zetAdres(naam, waarde)` uit `overgang.js`, via `replaceState`: op het cv `?lang=en`, op de
  portfoliopagina `?stuk=<naam>` (een stuk, open in zijn venster; de naam is `data-stuk` op de
  link, bv. `struddy-pitch` of `poster-kokerjuffer`), en op de hub
  `?filter=<app|gsm|jeugdwerk|evenement|werk>`. Te combineren met `&lang=en`. Hernoem een
  `data-stuk` niet zonder reden, want dan breken gedeelde links. Links van voor de portfoliopagina
  (`victorvansande.be/?stuk=...`) blijven werken: een script vooraan in de kop van `index.html`
  stuurt ze door naar `portfolio/`. Oude links met `?weergave=compact` openen gewoon de site: die
  weergave is weg.
- **Vertalingen.** Nederlands staat inline in `index.html` met `data-i18n="sleutel"`. Engels staat
  in `window.I18N.en` in `i18n.js`, als template literals. Elke nieuwe zichtbare tekst krijgt dus
  een sleutel in beide bestanden, ook datums, plaatsnamen en skill-tags. `applyLang()` in
  `main.js` neemt bij de eerste wissel een momentopname van de Nederlandse innerHTML; daarna roept
  het `hertelGetallen()` aan en stuurt het een `cv-layout`-event (voor wie iets meet of zelf tekst
  bouwt, zoals het lint). De hub en de portfolio vertalen anders: Engels in `data-en`,
  `data-en-alt`, `data-en-aria` en `data-en-href`, en het event heet daar `hub-taal`. Op
  de pagina van de thesis staat het Engels in `hub/thesis/en.js` (zie `hub/README.md`).
- **Altijd in beide talen testen**: een `data-i18n` op een element met geneste opmaak (zoals een
  badge) verliest die in het Engels; zet de sleutel dan op een eigen span.
- **Cijfers** (`data-count`): het eindgetal staat in de html. `hertelGetallen()` in main.js
  schrijft het bij een taalwissel in de juiste vorm (10.000 / 10,000, 4,5 / 4.5), met een
  achtervoegsel waar het Engels anders schrijft (`data-suffix`, `data-suffix-en`: "33 %" en
  "33%").
- **Duur bij periodes**: elke periode staat in een `.row-when` met `data-periode="2019-09/2026-09"`
  (of `/nu`, of enkel een jaartal). `zetDuur()` in `main.js` rekent daaruit de duur ("7 jaar", "2
  mnd") en zet die eronder, in de zachte inkt (`.row-dur`); de periode zelf staat halfvet in het
  accent (28 dec 2026, zie ONTWERP.md). Een schooljaar (vanaf augustus of september tot juni, juli
  of augustus) rondt af op hele jaren, met de grote vakantie erbij: "sep 2020 - jun 2023" is 3 jaar
  (Victors vraag, nov 2026). Wie een datum aanpast, past ook `data-periode` aan.
- **Beschrijvingen voor schermlezers**: de Engelse alt-teksten staan per bestandsnaam in
  `I18N.enAlt`, de Engelse labels van knoppen zonder tekst in `I18N.enAria` (onderaan `i18n.js`);
  `vertaalLabels()` in `main.js` zet ze bij een taalwissel. Wie een foto of icoonknop toevoegt,
  vult die lijsten aan.
- **Lange woorden afbreken** (`afbreken.js`, 26 dec 2026, Victors vraag om een gouden middenweg):
  een samenstelling van minstens twaalf letters breekt op haar naad (event-coördinator), enkel als
  de regel erboven anders een gat van een zesde of meer laat en de alinea er rustiger van wordt, en
  altijd bij een gat van een kwart (28 dec 2026, Victors regel). Nooit `hyphens: auto`.
  `tools/ontwerp.js` meldt een lang woord dat nog nergens staat. Een nieuw lang woord in een tekst
  komt in de lijst `NADEN` (en `?v=` van `afbreken.js` omhoog op drie pagina's); wat er niet in
  staat, blijft heel. Datzelfde script zet een vaste spatie voor elk scheidingspunt ( · ), zodat er
  nooit een vooraan op een regel staat (28 dec 2026). Het zachte koppelteken staat enkel in de
  pagina, nooit in de html of `i18n.js`. In de PDF's breekt niets af, want een systeem voor
  sollicitaties leest een gebroken woord als twee.
- **Links naar een andere website** in de tekst (gekkoo.be, ksaherentals.be en, sinds dec 2026,
  ksa.be bij de beschrijving van KSA; sinds nov 2026, Victors vraag) krijgen `class="web-link"` en
  het pijltje een eigen `<span class="web-pijl" aria-hidden="true">↗</span>`, in `index.html` én
  in `i18n.js`: overal dezelfde hover (onderlijn naar het accent, tekst helderder, pijltje schuift
  2 px schuin mee). De link breekt niet (`white-space: nowrap`), anders stond het pijltje alleen
  op de volgende regel. Bij Gekkoo en KSA dragen ze `.zonder-logo`: vanaf 901 px staat daar het logo
  als link, en zou de tekstlink dubbel zijn (28 dec 2026).

## Opbouw, kleur en vorm

- **Volgorde van de secties** (sinds nov 2026, op feedback): Portfolio (`#portfolio`), Ervaring
  met Gekkoo (`#ervaring`), Opleidingen met de masterproef (`#opleiding`, `#masterproef`), Over
  mij (`#over-mij`), KSA Herentals (`#ksa`, een eigen `div.sec` zonder menu-item) en Contact
  (`#contact`). Elk adres volgt de naam van zijn sectie: controleer dat bij elke hernoeming. Oude
  adressen (`#werk`, `#over`) zet een inlinescript in de kop om. De PDF's volgen: Opleidingen op
  blad 1, KSA op blad 2; in de ATS-versie KSA onder Vrijwilligerswerk. De masterproef staat niet
  als apart luik in de PDF's (Victors vraag, nov 2026: niemand zet die zo groot op een cv).
- **Elke sectie haalt haar kleuren uit haar eigen foto** (sinds nov 2026, richting "Gegradeerd"),
  via de klassen `.g-*` in `style.css`: één kleur komt uit de foto, de andere is haar buur of haar
  tegenkleur (28 dec 2026). De achtergrond is de donkerste tint, het accent een
  heldere. De tabel met alle paletten staat in ONTWERP.md, hoofdstuk 3. Er is geen vrij
  kleurthema: dat zou dat systeem doorkruisen. Wie een nieuw palet `.g-*` toevoegt, voegt ook de
  lichte tegenhanger toe.
- **Licht is de standaard** (dec 2026, Victors vraag; eerst donker). `data-mode="light"` staat al
  op `<html>` in `index.html`; de kop haalt het weg als `cv-modus` in `localStorage`
  op `dark` staat. Die sleutel heet bewust niet `cv-mode`, zoals in `v1/`.
- **Eén achtergrond die verkleurt** (dec 2026, Victors keuze A uit twee): de secties hebben geen
  eigen achtergrond meer die mee scrolt. main.js zet één vaste laag `.bg-laag` achter de pagina
  (klasse `.levend` op `<html>`; de secties `main > .grade`, `main > .sec > .grade` en
  `footer.grade` worden doorzichtig) en geeft haar de `--g-bg` van de sectie in beeld. Tussen twee
  secties mengt ze naar de volgende (`--bg-a`, `--bg-b`, `--bg-t`, color-mix in oklab,
  smoothstep), over een halve schermhoogte (hoogstens 420 px, korter bij een kort blok zoals de
  ingeklapte masterproef), gecentreerd op het moment dat de grens het midden van het scherm
  passeert. Ook de glazen menubalk tint mee (`--bg-live` op `.nav`). Zet die eigenschappen nooit
  op `<html>`: dan herrekent elk beeld de stijl van de hele pagina. Om dezelfde reden erven
  `--bg-a`, `--bg-b`, `--bg-t` en `--bg-live` niet (`@property`, 24 dec 2026): wie zo'n kleur in
  een kind of een `::before` nodig heeft, schrijft daar `inherit`. `body` krijgt dezelfde
  mengkleur rechtstreeks als `background-color` (`zetRand` in main.js, dec 2026): Safari op de
  iPhone kleurt daarmee de strook achter het uur en die onder de adresbalk, en die bleven anders
  beige. Achter het uur volstaat dat niet, want daar kleeft de menubalk: van een vast element
  onthoudt Safari de kleur tot er een bijkomt of weggaat. Daarom legt main.js op iPhone en iPad
  een onzichtbaar strookje bovenaan (`.safari-strook`, op gsm ook onderaan, onder de balk) in de
  tint van de menubalk, en vervangt het bij elke nieuwe kleur (`verfStrook`, 22 dec 2026). Geen
  WebKit in de cloud: enkel op een echte iPhone na te kijken. `theme-color` springt mee per
  sectie, voor oudere iPhones en Chrome op Android. Zonder script houdt elke sectie haar vaste
  achtergrond. Wie een sectie toevoegt, geeft ze een `.grade` met palet op die plaats, dan doet ze
  vanzelf mee.
- **Paneel** (dec 2026, Victors keuze C, als regel voor de hele site): een blok dat druk oogt, staat
  op een zacht vlak (`.paneel`, nooit het accent: in donker 18 % zwart, in licht 10 % van een
  diepere, vollere toon van de grond in beeld, `--vlak` uit `--vlak-grond`, die main.js zet; 5 %
  zwart werd daar vies grijs, 24 dec 2026; op de portfolio dezelfde `--vlak`; hoeken `--r-l`, zonder
  bovenste en onderste lijn): nu Gekkoo (`.org.paneel`), de drie diploma's (`.rows.paneel`), de zes
  kerncijfers van de masterproef (`.numbers.paneel`, sinds 23 dec 2026, Victors keuze A) talen,
  vaardigheden en tools bij Over mij (`.cols-2.paneel`) en de citaten onder "In één oogopslag"
  (`.ess-citaten.paneel`, sinds 27 dec 2026), en de drie troeven bij Portfolio (`.cols-3.paneel`,
  sinds 28 dec 2026; op gsm elk een eigen kaartje). Wordt een ander blok te druk, geef het dan ook
  die klasse (zie ONTWERP.md).
- **De sectietitels vullen de linkerkolom** (`.sec-head`, 4 van de 12 kolommen). main.js
  (`pasTitels`) kiest per titel de lettergrootte waarbij hij 36 px voor de tekst ernaast eindigt,
  zodat ze allemaal op dezelfde lijn stoppen (dec 2026, Victors keuze C); een titel van twee
  regels krijgt `.sec-title-lang`. Een heel kort woord wordt zo te groot: daarom heet Over mij in
  het Engels "About me" en niet "About" (175 px).
- **Titel en tekst ernaast liggen op één lijn.** `lijnKoppen` zet de bovenkant van de hoofdletters
  van de ondertitel op die van de titel, en is de tekst korter, de laatste regel op de onderlijn
  van de titel (een paar pixels te lang: de marge krimpt, tot 4 px). `lijnNaast` doet hetzelfde
  voor de hero ("Ik schrijf, ontwerp en organiseer." op "VICTOR") en het slot van Contact, enkel
  als ze naast elkaar staan. Gemeten met een meetpunt op de baseline (`meetPunt`) en het canvas
  voor de hoogte van een hoofdletter. **Meet nooit een verborgen element**: zo'n meting geeft 0,
  en de tekst stond daardoor eens 64 px te hoog (nov 2026).
- **Grote foto's** hebben hoeken van 12 px; op gsm onder 700 px lopen ze van rand tot rand, zonder
  hoeken. Een kop binnen een sectie (`.sub-head > .sec-sub`, Wat me drijft) staat in de
  titelletter, kleiner dan de sectietitel. Hoeken volgen één schaal (`--r-xs` 4, `--r-s` 6,
  `--r-m` 10, `--r-l` 12, `--r-xl` 16 px, bovenaan `style.css`): labels xs, knoppen s, kleine
  beelden, zwevende knoppen en menu's m, grote foto's en galerijkaarten l, grote vensters xl.
  Uitzondering: de schakelaars (pil). Geen volledig ronde pillen: ook het portret is een afgeronde
  rechthoek (14 % van de hoogte via `--pr`), net als in de PDF's en de linkafbeelding.
- **Trefwoorden** (`p.tags`, sinds 24 dec 2026, Victors keuze 1 uit zes): halfvette woorden op een
  regel, elk met het pilletje uit het logo ervoor (`::before`, maat `--pil-h`; elk pilletje op de
  site heeft dezelfde vorm, 11 op 16), in het accent van het hoofdstuk;
  zonder hekje, rand of hover, want het zijn labels en geen knoppen. Zet een spatie tussen de
  spans, anders plakken de woorden aan elkaar bij kopiëren. Een regel bij hoog contrast en bij
  afdrukken staat in die blokken.
- **Talen** (`.langs` bij Over mij): per taal een begroeting in die taal in de titelletter
  (`.taal-groet`, aria-hidden; Hallo, Hi there, Bonjour) met de taalnaam eronder, en zes blokjes
  voor A1 tot C2 (`.taal-lat` met zes `<i>`, de behaalde met klasse `aan`): de behaalde vullen zich
  van een diepe naar een heldere tint van het accent, de rest staat er enkel als omtrek (variant B4,
  Victors keuze uit een reeks voorstellen; de dunne lat vond hij saai). De tools ernaast zijn sinds
  24 dec 2026 een lijst zoals de vaardigheden, zonder lijnen (`.list-2.tools`, geen `.tags` meer).
  Vanaf 901 px eindigen beide kolommen op dezelfde lijn: de laatste rij van `.langs` heeft onderaan
  even veel ruimte als een regel van de lijst, zie de css bij `.over-rechts`.
- **Koppen**: geen niveau overslaan, en geen kop voor de h1: de opschriften in het
  instellingenpaneel zijn gewone regels (`.set-kop`, 26 dec 2026). Tekst enkel voor schermlezers
  krijgt de klasse `.vh`. Onder een sectietitel (h2) staan de rijen van Opleiding en KSA als h3;
  enkel bij Gekkoo, waar de organisatie al een h3 is, zijn de rollen h4. De css (`.row :is(h3, h4)`)
  geeft ze dezelfde opmaak.
- **Strepen**: tussen de rijen van een lijst en boven de vakjes van "In één oogopslag", niet waar
  een opschrift, icoon of kaart het al opdeelt (27 dec 2026, zie ONTWERP.md). Geen lijn onder het
  laatste item van een opsomming (css onderaan "Geen streep na het laatste item"); wie een nieuwe
  lijst met lijnen toevoegt, volgt dat.

## Beweging en knoppen

- **Niets beweegt uit zichzelf, behalve het lint, het briefje bij de downloadknop, de opening, de
  citaten onder "In één oogopslag" en de gloed onderaan de hero** (dec 2026, Victors vraag: de site mag geen "animatie-ding"
  zijn): geen tellers, geen golf in de knoppen. Zie ONTWERP.md, hoofdstuk 1 en 4.
- **De opening: het licht komt op, en het logo wordt de naam** (28 dec 2026, zie ONTWERP.md): de kop
  van `index.html` zet `.intro` (de pagina is donker, alle animaties staan stil op hun eerste
  beeld), en `window.licht()` zet `.licht` zodra main.js de letters en de twee beelden van de zon
  heeft, of na 1,5 s. Alle namen van die animaties beginnen met `op-`: daaraan herkent main.js ze om
  ze te versnellen bij het scrollen en om te weten wanneer het klaar is. `--m` (de weg van de maan)
  en `--sy` (het scrollen) gelden voor de foto, het glas en de maan samen. Komt er een onderdeel bij
  in de hero of een balk, geef het daar dan ook een moment. Een test die de gewone pagina nodig
  heeft, zet `cv-intro` in sessionStorage, zoals `tools/shot.js`. main.js (`metLogo`) meet waar het
  logo staat en zet `.logo`; lukt dat niet op tijd, dan staat de naam er meteen. Logo en maan lopen
  gelijk (`op-uit` en `op-maan`: zelfde begin, duur en curve, dus samen aanpassen); de tekst komt
  met `.logo` een tel later (`--wt`).
- **Ademen** (28 dec 2026, Victors keuzes; redenen in ONTWERP.md): "Diepte" (`.frame.diep`, main.js
  zet `--dr` en `translate`; de verhouding van het kader staat in `--ar`) en "Opkomen" (`.wacht` en
  `.gaat` op `.tags`, `.contact-list` en `.langs`). In rust gelden enkel de gewone regels: wie zo'n
  onderdeel wijzigt, hoeft niets aan de animatie te doen, behalve bij de kleur van de taalbalkjes
  (`--vol`). Een test die alles meteen wil zien, zet `cv-opgekomen` op `alles` in sessionStorage.
- **Knoppen: twee soorten** (28 dec 2026, Victors keuze; css onder "Knoppen" in `style.css` en
  dezelfde regels in `hub/style.css`: samen aanpassen). Groot (`.btn`, `.knop`) is een toonvlak met
  rechts de pil uit het logo, die bij hover de knop vult; klein (`.doc-btn`, `.ref-citeer`,
  `.zoom-btn`, `.set-action`) is hetzelfde vlak zonder pil. Het vlak rekent met `--vlak-grond`, die
  main.js zet (`vlakken`), en het verloop zit met de korrel in één `::before` (de `::after` van
  `.doc-btn` is haar raakvlak van 44 px). De tekst staat in een eigen span met de vertaalsleutel,
  anders wist de taalwissel het icoon. Wanneer een knop anders mag zijn (glas, dunne rand, kaart),
  staat in ONTWERP.md, "Knoppen en links".
- **Mega subtiele effecten** (sinds nov 2026, Victors keuze; css onder "Mega subtiel" onderaan
  `style.css`): een lijntje onder het menu dat naar het actieve hoofdstuk glijdt (`.nav-lijn`, gezet
  door main.js op de klasse `active`; enkel boven 900 px; een nieuw accent loopt er als inkt over
  het oude, 0,9 s in oklab, in de richting waarin je scrolt, via `--nav-p` en `--nav-oud`; KSA
  Herentals heeft geen eigen item en duidt met `data-nav="over-mij"` Over mij aan, in het accent van
  KSA, dec 2026), knoppen die bij indrukken 3 % kleiner worden (de losse eigenschap `scale`, zodat
  het niet botst met een bestaande `transform`; een nieuwe knop komt in die lijst), een mini-eclips
  in het icoon licht/donker (sinds dec 2026 dezelfde als op de hub: een zon, in donker schuift een
  maan ervoor; de zon kleurt mee met het accent van het hoofdstuk in beeld, `--c-zon`, gezet door
  main.js waar ook `--nav-acc` verandert, in de hero goud; de maan is sinds 21 dec 2026 een echt
  schijfje in een donkere tint van de zon, Victors keuze A, op het cv, de hub en de portfolio
  gelijk: `.mode-toggle` in `style.css` en `.modus` in `hub/style.css` samen aanpassen; geen
  `overflow: hidden` op de knop, dat knipte het raakvlak af), een menuknop op gsm als svg
  (`.burger`, vier paden met `pathLength="1"`: de lijnen trekken zich terug als een schaar en het
  kruisje tekent zich via `stroke-dashoffset`), een tandwiel dat als palrad één tand (60°) draait en
  een as die zich vult zolang het paneel open is (`.tandwiel`, `.tw-as`, op `aria-expanded`; dec
  2026, zie ONTWERP.md), een zachte taalwissel (`gedeeld.vloei()` in overgang.js: enkel de tekst in
  beeld vaagt uit en in, klasse `.vloeit`; geen view transition, want daarin verliest Safari het
  glas van alle balken en menu's, 27 dec 2026; wat een script zelf vertaalt, komt in de lijst
  `VLOEIT`) en referentievensters die zacht sluiten (`sluitZacht` in main.js, klasse `.sluit`, ook
  bij Escape via het cancel-event). Ook het instellingenpaneel, het uitklapmenu op gsm en de
  lichtbak vagen open en dicht (0,2 s): ze staan altijd in de opmaak, verborgen met `visibility` en
  `opacity`, niet met `display: none` (anders is het sluiten niet te zien).
- **De wissel tussen licht en donker is een view transition, "Eclips"** (Victors keuze, nov 2026):
  main.js (bij `modeBtn`) zet het middelpunt `--vx`/`--vy` op de knop en laat de geregistreerde
  `--vr` groeien tot de verste hoek (1,2 s). De css onder "Eclips" maskeert
  `::view-transition-new(root)` met een cirkel met zachte rand, enkel zolang de klasse `.eclips`
  op `<html>` staat. Een tweede klik tijdens de wissel telt niet, en geen andere knop krijgt dan
  een klik. De oppervlakte van de cirkel groeit als een zachte S (24 sleutelbeelden, de straal is
  de wortel daarvan) en de zachte rand start in één punt (`--vr` vanaf -140 px). Zolang `.eclips`
  staat, loopt er geen enkele css-overgang in de pagina behalve het icoon in de knop: anders
  liepen er zo'n negentig tegelijk, die achter de rand van de cirkel nog nakwamen. Een nieuwe
  overgang doet daar vanzelf aan mee. Zonder `startViewTransition` of bij minder beweging wisselt
  het meteen.
- **WebKit laat in het beeld van een view transition de vervaging van glas weg**: dan stond de
  tekst scherp onder de menubalk (nov 2026, op Victors iPhone gezien). Daarom is de balk tijdens
  de eclips en de overgang tussen de pagina's bijna dekkend (94 %), enkel in WebKit
  (`.eclips-dek`, `.overgang-dek`, naar `gedeeld.webkit`). In Chromium niet: daar sprong de balk
  bij elke klik. Hier enkel na te kijken door de klasse te controleren.
- **Scrollen zonder hover** (dec 2026, Victor vond het scrollen soms vreemd: plots sneller of
  stokkend): zolang de pagina scrolt, legt main.js een onzichtbaar schild over de inhoud
  (`.scrol-schild`, z-index 90, onder de menubalk), en 160 ms na de laatste beweging haalt het dat
  weg. Zo starten er geen hovers op foto's die onder een stilstaande cursor door
  schuiven. Enkel met een muis, niet zolang een muisknop ingedrukt is (tekst selecteren). Geen
  klasse op `<html>` met pointer-events: dat herrekende bij elk begin van het scrollen de hele
  stijl en mat slechter. Geen bibliotheek die het scrollen overneemt (Lenis en dergelijke): die
  maken het scrollen net onnatuurlijk. Eén uitzondering, op Victors vraag (26 dec 2026): de grafiek
  met de respondenten in `hub/thesis/` klikt per stap vast (zie `hub/README.md`).

## Menubalk, instellingen en zwevende knoppen

- **Menubalk**: glas (`--glas`, variant B sinds 23 dec 2026: blur 14 px, saturate 2,4, contrast en
  brightness) over een tint van 40 % (licht 42, hub 41), met enkel een dunne lijn onderaan en de
  bijna dekkende balk als terugval. Geen lichtverloop, lichtrand of schaduw: op zwart lazen die
  als een witte gloed. Het glas zit op `.nav::before`, niet op de balk zelf: een element met
  backdrop-filter laat zijn kinderen enkel vervagen wat erin zit. Zo zijn ook het uitklapmenu op
  smalle vensters (`.nav-links.open`) en het instellingenpaneel (`.settings-pop`) glas over de
  site. Het paneel heeft het glas en de tint van de balk (main.js geeft het `--bg-a/b/t`), enkel dichter:
  68 % in donker, 80 in licht, want op 42 % was de tekst boven een foto niet te lezen (30 dec 2026). Links staat de naam met het pilletje erachter (`.merk-pil`, het logo, zie "Vaste maten" in
  ONTWERP.md), ook in de voettekst, op de hub en de 404: overal in
  dezelfde verhouding, enkel de maat mag verschillen (28 dec 2026, `tools/ontwerp.js` kijkt het na).
- **Glas voor alles wat openklapt** (nov 2026, Victors vraag): naast het uitklapmenu en de
  instellingen zijn ook de referentievensters (`.refbox`) en het mailmenu (`.mailkeuze`) glas: 74
  % (licht 76 %) van de grondkleur van hun eigen sectie met blur en saturate, css onder "Glas voor
  alles wat openklapt". De laag erachter dimt daarom minder (`::backdrop` .32). Ook het venster op
  `portfolio/` is glas. De lichtbak voor foto's blijft donker: dat is geen menu.
- **CV (PDF) in de menubalk** (`.nav-cv`, dec 2026, Victors vraag): sinds zijn keuze B enkel het
  downloadicoon in een knop zoals het zonnetje (de tekst voor schermlezers en als tooltip), sinds 22
  dec 2026 ook op gsm en tablet (Victors akkoord). Met vier knoppen (nu nog van 701 tot 900 px) is
  de balk daar vol: de naam krimpt mee met de breedte (`.brand`, een `min()` onder 560 en 380 px,
  gemeten van 320 tot 900 px en bij tekst van 80 tot 130 %). Het icoon wisselt mee met de taal zoals
  elke link naar de PDF; main.js geeft het `--nav-acc` door (bij de MutationObserver van het menu,
  `volgers`), en sinds 26 dec 2026 ook aan de naam en aan de knop Naar boven, voor hun kleur bij
  hover. **Afdrukken**: `.print-noot` bovenaan (enkel op papier, sleutel `print_noot`, de link
  wisselt mee met de taal) en een printblok onder "Afdrukken" in `style.css` dat knoppen, panelen,
  galerijen, het lint en de zwevende knoppen verbergt. Wie een nieuw interactief element toevoegt,
  zet het daar mee in de lijst.
- **Het briefje bij de downloadknop** (22 dec 2026, Victors keuze A uit drie; `.tip` in
  `.nav-right`, css en main.js onder die naam, sleutels `tip_kop`, `tip_tekst`, `tip_knop`): bij
  het eerste bezoek één keer, 2 s na het laden, met het cv als pdf. Het blijft 15 s in beeld, wat
  iemand ook scrolt of aanklikt (Victors vraag; eerst ging het weg met de hero, op gsm dus na één
  veeg). Enkel het kruisje, Escape of het cv downloaden sluit het vroeger. Eén klok (`tik`, elke
  seconde) telt enkel de tijd dat het te zien is: ze wacht in een ander tabblad, onder een
  venster, het instellingenpaneel of het uitklapmenu (op dezelfde plek, dus daar is het briefje
  zolang verborgen) en bij hover of focus. Onthouden onder `cv-tip` in localStorage na 5 s in
  beeld; wis die sleutel om het opnieuw te zien. Het vouwt op elk scherm uit het icoon in de
  menubalk. Zet geen kaartje in de hoeken van het scherm: die botsen met de ronde hoeken van een
  iPhone. Het glas zit op `::before` en die laag groeit met `inset`, niet met een `clip-path`:
  Safari knipt een vervaagde achtergrond niet altijd mee. `--tip-r` is de afstand van het icoon
  tot de rechterrand (twee knoppen, drie waar de hamburger staat, elk `--kb` breed met `--kg`
  ertussen, gezet op `.nav-inner`): komt er een knop bij, pas dat dan aan. `tools/shot.js` en
  `tools/witruimte.js` zetten `cv-tip`, zodat het niet op elke screenshot staat. De hero heeft
  sinds 24 dec 2026 geen enkele knop of link meer (Victors vraag, zie ONTWERP.md): zet er geen
  terug.
- **Naar boven** (dec 2026, Victors vraag): een knop rechtsonder (`.naar-boven`, main.js "Naar
  boven", sleutel `naar_boven`), pas zichtbaar na anderhalve schermhoogte; op gsm (tot 700 px)
  niet meer sinds de balk met de hoofdstukken onderaan. De voettekst houdt boven 700 px rechts
  plaats vrij (`padding-right`), want helemaal onderaan zweeft de knop op haar hoogte. Donker glas
  met lichte tekst, in de volle toon van de achtergrond in beeld (main.js geeft hem `--bg-a/b/t`
  zoals de menubalk; `--nb-diep` rekent daarmee in oklab, want in oklch werd een bleke grond in
  Chromium pruimpaars), in de donkere versie een lichtere toon. Verborgen is hij aria-hidden en
  niet te focussen. Na de sprong krijgt de naam in de menubalk de focus. De hub heeft dezelfde
  knop, plus links "Terug naar mijn cv", beide enkel boven 700 px (zie `hub/README.md`).

## Hero

- **De naam in glas** (26 dec 2026, Victors keuze "halfmat, bijna wit, zon schuift mee"; redenen en
  wat afgewezen is in ONTWERP.md). Het kader (`.hb`, een raster met `figure.frame-hero` op `display:
  contents` en `.hero` in dezelfde cel) loopt van rand tot rand en vult het scherm onder de menubalk
  (`--hb-min`; er piept niets van de volgende sectie, 30 dec 2026, Victors vraag). De echte tekst van `.hero-naam` is doorzichtig;
  `.hero-name::after` toont in dezelfde letters `assets/photos/zon-glas.jpg` (een vervaagde versie
  van de foto, gemaakt met `tools/zon-glas.sh`) met een zachte lichtval per regel en zonder
  lichtrand (die gaf trapjes langs de schuine letters, 28 dec 2026). **De naam staat dus ook in
  `content` in de css**: samen aanpassen. Geen `backdrop-filter`, want dat laat zich niet op letters
  knippen. Alles rekent in `--nf`, de lettergrootte van de naam, op `.hb`: wijzig die daar en nooit
  op `.hero-name`, anders lopen de zon in en achter de letters uiteen. De css schat elke maat al,
  zodat er niets verspringt; `heroVul` in main.js rekent `--nf` (hoog scherm), `--hb-p` (gsm,
  tablet), `--nt` (waar de naam begint) en `--zon-y` na. Hoe mat het glas is: de twee dekkingen bij
  `--melk`.
- **Titelwoorden in de hero** (`.hero-kop`, Victors keuze C): de tekst onder de naam opent in de
  titelletter, behalve op gsm. `heroLijn` meet erop. Op een lange gsm volgen `--zh` en `--zt` de
  ruimte boven de naam (maat en plaats van de zon, voor de foto en het glas samen).
- **De drie opbouwen van de hero**: vanaf 1181 px (of liggend vanaf 901 px) de tekst in drie
  kolommen onder de naam, en tot 779 px hoog rechts ernaast; daaronder de naam over de breedte met
  de tekst eronder, op een half laptopscherm (701 tot 900 px, laag) in twee kolommen en met een naam
  die zo nodig krimpt (30 dec 2026). Die voorwaarden staan in style.css ("De naam in glas") en in `heroVul`: samen
  aanpassen. Een liggende gsm heeft een eigen blok.
- **De zon schuift mee**: 22 % van het scrollen, niet bij minder beweging, voor de foto en het glas
  samen. Sinds 29 dec 2026 zonder script (style.css, `@keyframes zon` en `zon-glas`: 880 px op
  4000), omdat het hakkelde; main.js zet `--sy` enkel nog tijdens de opening en in browsers zonder
  `animation-timeline`. Wijzigt de plaats van de zon, pas dan ook `zon-glas` aan.
- **Zonder glas** (volle letters): hoger contrast (de zon houdt daar boven de naam haar eigen kleur
  en is gedempt vanaf de letters, 26 dec 2026), Windows met hoog contrast, afdrukken, en zolang
  zon-glas.jpg niet geladen is (de inktkleur is de onderste laag). In het beeld en de tekst gelden
  altijd de donkere `--g-*` van eclipse. **Geen bijschriften onder de grote foto's** (25 dec 2026,
  Victors vraag), enkel in de fotogalerij en de lichtbak. Enkel de opening en het einde staan in hun
  foto; elke sectie zo is geprobeerd en afgewezen (zie ONTWERP.md).
- **De portretpil** (`.hero-pil`, `assets/victor-profiel.jpg`) staat rechts van "Victor" in de h1
  zelf, even hoog als de hoofdletters, en eindigt waar "Sande" eindigt. main.js meet de letters,
  dus geen kerning (`font-kerning: none`). Laadt de foto niet (gezien op een iPhone in de browser
  van Messenger), dan volgt één nieuwe poging en anders verdwijnt de pil (klasse `weg`). Een klik
  laat de pil zelf groeien (main.js, "De pil vergroten"), altijd achter de twee balken (29 dec 2026,
  Victors vraag). Het bestand is
  800 × 800 (Victors eigen foto, 26 dec 2026; eerst 400 × 400), met de schouder rechts erin: zo wil
  hij de uitsnede. In de pil laadt een webp van 480 of 800 px (`assets/photos/m/victor-profiel-*`,
  zo'n 65 KB lichter), pas bij het vergroten de volledige jpg. Vervang je het, maak dan ook die twee
  webp's opnieuw, hoog `?v=` in main.js op en maak de PDF's en `og.js` opnieuw.
- **Beschikbaarheid, regio, rol en master** (`.hero-onder`, na de h1): vier regels (`.ho-regel`;
  de master sinds 26 dec 2026, Victors vraag om een derde punt onder "Voltijds beschikbaar") met een
  lijnicoon uit Streamline Flex, zoals bij Contact (Victors keuze A, 26 dec 2026). Op gsm twee aan twee
  onder de naam (het eerste woord is een `<b>`, ook in `i18n.js`), op tablet onder elkaar, op de pc de derde kolom, op een laag scherm op één regel onder de naam, op een
  liggende gsm onder de tekst. De vertaalsleutel staat op de span binnenin, niet op `.ho-regel`,
  anders wist de taalwissel het icoon. De selector is `.hero > .hero-onder`: de algemene
  `.hero-meta` staat verderop en won anders. Zonder data (Victors vraag). In januari wisselt
  `tools/januari.py` ook het derde icoon.
- **Het pijltje met de gloed** (`.hb-wenk`, 30 dec 2026, zie ONTWERP.md): geen knop; op gsm enkel de
  gloed, in de ruimte onder de tekst (`--lucht`; ook `--zh` en `--zt` rekenen ermee). main.js ("De gloed") tekent ze op een canvas met ruis, op de echte beeldpunten. Onderaan de
  pagina staat dezelfde (`.slot-gloed`), in donker oranje en in licht salie, elk op een eigen canvas.
- **De openingszin van de hero** (`hero_role` in `.hero-lead`) loopt van karmijn (`--g-acc2`) naar
  goud: een gewone inline span met `background-clip: text`, geen inline-block letters (WebKit). In
  het palet van de hero (`.g-eclipse`) loopt ook het verloop van een knop zo, en staan de nummers
  van "In één oogopslag" in karmijn.
- **Halve, staande vensters (901 tot 1180 px)**: de hero staat daar onder elkaar en volgt variant D
  (Victors keuze, nov 2026): de naam vult de breedte (met 16 px speling voor een scrollbalk, anders
  loopt "VAN SANDE" eruit op 901 px; op een touchscherm zonder die speling), en de tekst staat
  eronder in twee kolommen. Contact heeft er sinds 26 dec 2026 de opbouw van de pc, met de tekst
  naast de titel.

## Foto's, fotogalerij en masterproef

- **Nieuwe foto's** gaan op 1600 pixels en zonder metadata (geen GPS) in `assets/photos/`, met een
  webp-versie van 1080 px in `assets/photos/m/`. De grote foto's laden die enkel op gsm (`<picture>`
  met `media="(max-width: 700px)"`; de pc krijgt het origineel), de rijen van de galerij overal.
  Draai daarna `python3 tools/voorproef.py` en hoog `?v=` van `voorproef.js` op: dat script maakt
  het wazige beeldje dat er staat tot de foto geladen is (28 dec 2026, zie ONTWERP.md).
  Uitzonderingen sinds het snelheidsrapport van 26 dec 2026: de kleine foto bij Gekkoo (`.org-foto`,
  webp van 640 of 1080 px), Antwerpen-Centraal (`antwerpen-centraal-vensters.webp`, ook op de pc; de
  lichtbak toont het origineel), de portretpil (zie "Hero") en de zon in de hero (`zon-hero.webp`
  van 2576 px, op gsm 1800, met een jpg als terugval; `zonsverduistering.jpg` blijft voor de galerij
  en de PDF's). Vergelijk een nieuwe webp altijd op 200 % met het origineel: Victor wil geen
  zichtbaar verlies. `picture` staat op `display: contents`, de `source` op `display: none`. Weigert
  een browser webp (Lockdown-modus, sommige ingebouwde browsers), dan zet `overgang.js` de jpg in de
  plaats: elke webp staat dus in een `<picture>` met een jpg in de `img`.
- **Laadt een foto niet**, dan volgt één nieuwe poging en anders verdwijnt het kader (`.foto-weg`
  op de figure); bij de hero, de masterproef en Contact enkel de foto, want daar staat tekst in
  het kader (main.js, "Foto's die niet laden"). Wat nog laadt, krijgt `.laadt` en daarna
  `.foto-in`: een animatie en geen transition, zodat de gradering en de zoom hun eigen overgang
  houden.
- **Hover over de grote foto's** (sinds nov 2026, vervangt de glaslens, die op feedback te veel
  aandacht trok): in rust staat elke `.frame img` licht gedempt (`--gr`: minder verzadiging en
  contrast; in licht iets bleker in plaats van donkerder). Bij hover valt die gradering traag weg
  en zoomt de foto 2 % in; een meekrimpend `clip-path` houdt de zoom binnen de hoeken (`--fr`, op
  gsm 0). Enkel css, enkel met een muis; bij minder beweging enkel de kleur. Zonder muis (gsm,
  tablet) volgt de gradering het scrollen: main.js zet `--f` (0 tot 1) naargelang de afstand van
  de foto tot het midden van het scherm (volle kleur binnen 12 % van de schermhoogte, gedempt
  vanaf 45 %, smoothstep), de css rekent daarmee in `--gr`. Geen zoom. Beide gebruiken dezelfde
  voorwaarde (`(hover: hover) and (pointer: fine)`), zodat elk toestel er één krijgt.
- **Fotogalerij** (23 dec 2026, Victors keuze A "contactblad" uit drie; eerst een carrousel):
  rijen van gelijke hoogte (`--gal-h`), elke foto op haar eigen verhouding (`--r`, door main.js
  uit `width`/`height` in de html: die moeten dus kloppen), niets bijgesneden. main.js
  ("Fotogalerij als contactblad") toont eerst drie rijen (op gsm vier) en de knop `.gal-alle`
  (`photos_alle`) de rest, met `.gal-dicht` (`photos_dicht`) ernaast om te sluiten; gemeten bij
  het openklappen (`__vorm` op de details) en bij een andere breedte. `verdeel()` kiest de rijen
  samen, zodat elke rij tot de rand loopt en er nooit een losse foto overblijft (24 dec 2026), en
  geeft elke foto haar breedte (`--b`). Het bijschrift staat bij hover in de foto en in de
  lichtbak eronder (`.lb-cap`). Komt er een foto bij, pas dan ook het getal in `photos_alle` en
  in `.fold-n` aan. Zonder script staan alle foto's er.
- **Open- en dichtklappen van de galerij** (`<details class="fold">`) glijdt (main.js, "Uitklappen
  van de fotogalerij"): 420 ms open, 560 ms dicht. Sluiten loopt enkel over het stuk dat in beeld
  staat: met "Galerij sluiten" springt de pagina in hetzelfde beeld naar de kop en houdt een
  negatieve marge de foto's op hun plaats, die dan verder loopt.
- **"Eén dag"** (`.fold-beeld` in de `summary`, 25 dec 2026, Victors keuze 5 uit vijf; eerst een
  waaier van zes kaartjes): vijf foto's op één horizon, met de titel erin; het blijft staan als de
  galerij opengaat. `python3 tools/dag.py` maakt `assets/peek/dag.*` (pc) en `dag-gsm.*` (tot
  700 px), telkens webp en jpg. De horizon staat daar per beeld vast, zodat hij boven de titel
  blijft: wie de hoogte van het vak of de lettergrootte wijzigt, kijkt dat na. De donkere laag
  (`summary::before`) staat in rem en groeit mee met de tekstgrootte.
- **De masterproef staat eerst ingeklapt** (nov 2026, Victors keuze "Spiegeling"): een strook van de
  foto (`--mp-band`) met de titel, het resultaat in gewone taal en de steekproef (`.mp-onder`). De
  knop `.mp-knop` op de foto laat ze groeien en vouwt `.mp-vouw` open (main.js, "Masterproef
  uitklappen"; klasse `.mp-dicht` op `#masterproef`). Een link naar `#masterproef` opent ze; zonder
  script staat alles open. De titel op de strook is een aria-hidden kopie met dezelfde sleutels.
  Hoogtes meten met `offsetHeight`, nooit `getBoundingClientRect`: de foto staat bij hover 2 %
  ingezoomd, en dan schokte ze na de animatie terug. Het verloop `.mp-kop` bedekt altijd de hele
  foto; de tekst staat in `.mp-kop-in` (hoogte van de strook). Openen 700 ms, sluiten 500 ms, met
  `--ease-glij` in de css en `GLIJ` in main.js: gelijk houden. Sluiten van onderaan: eerst terug
  naar de foto scrollen (`scrollend`), dan pas dicht. De twee labels van de knop liggen op elkaar
  (`.mp-k-tekst`), zodat hij niet van breedte verspringt. De knop is glas zoals de menubalk: geen
  rand, geen pil, bij hover iets helderder (`.mp-frame .mp-beeld .mp-knop`, dat gewicht is nodig
  tegen de algemene hoverregel). Het pijltje staat los onder de kaart (`.mp-pijl` in een
  `.mp-pijl-plek` zonder hoogte) en doet hetzelfde als de knop; het is aria-hidden met tabindex -1.

## Referenties en citaten

- **Referenties** (sinds nov 2026, op Victors vraag): geen eigen sectie, wel drie knoppen bij de rol
  waar ze bij horen, die elk een `<dialog class="refbox">` openen (`data-ref`, script in `main.js`
  onder "Referenties"): "Referentie" bij Gekkoo (Sara Janssens, naast de naam, rechts uitgelijnd:
  `.org-titel`), "Referenties (5)" bij de master (de vijf professoren van UAntwerpen) en "Citaat van
  mijn promotor" naast "Meer details" (sinds 26 dec 2026 onder de linkse kolom, Victors vraag; onder
  elkaar, tot 900 px, helemaal onderaan). De vensters staan buiten `<main>` en dragen zelf het palet
  van hun hoofdstuk. "Referentie" en "Toon citaat" zijn kleine knoppen met het sterretje of het
  aanhalingsteken in het accent, "Citaat van mijn promotor" is een grote (28 dec 2026). Het
  sterretje (`.ref-ster`, een lijnster) vult zich bij hover. Wie een citaat heeft, krijgt in het
  venster een knop "Toon citaat". Victor koos uitdrukkelijk om de contactgegevens van alle
  referenties te tonen, en bevestigde dat na de review van nov 2026 (die voorstelde de gsm-nummers
  weg te halen): alles blijft staan. Voeg geen referentie toe en wijzig er geen zonder zijn vraag.
  Een citaat wordt nooit herschreven: inkorten mag, enkel met hele zinnen. Het kruisje
  (`.refbox-sluit`) draagt `.doc-btn` voor zijn uiterlijk; het blok "Knoppen" zet elke `.doc-btn` op
  `position: relative`, dus de absolute plaats van het kruisje heeft `.refbox-in >` nodig voor het
  gewicht. Bij het openen krijgt de titel de focus (`autofocus`), niet het kruisje. Onder "In één
  oogopslag" staan sinds dec 2026 zes citaten om door te bladeren (`.ess-citaten`, main.js "Citaten
  om door te bladeren", Victors vraag; eerst één, review B5), met streepjes en twee pijltjes
  (`.ess-pijl`) boven het citaat (op de pc rechts ernaast). Sinds 27 dec 2026 (Victors vraag) begint
  elk bezoek bij een willekeurig citaat (`cv-citaat` onthoudt het vorige) en wisselen ze vanzelf na
  de leestijd, ook nadat iemand zelf bladerde; het gekozen streepje loopt intussen vol (`--vul`,
  klasse `telt`, zelfde dag); een test die een bepaald citaat nodig heeft, klikt eerst op een
  streepje. De hoogte volgt het getoonde citaat (`--ess-h`, 24 dec 2026, Victors keuze A; eerst
  bleef onder een kort citaat een leeg vlak): zinnen van Janssens, De Vries en De Bruijn,
  letterlijk, met eigen vertaalsleutels (`ess_citaat`, `ess_citaat2` tot `6`, `ess_citaat_wie`,
  `_vries`, `_bruijn`). Wie een citaat in een venster aanpast, past dit mee aan.
- **Begrippen met uitleg** (26 dec 2026, Victors vraag; `.begrip` en `.begrip-vak`, script in
  `overgang.js`, css in `style.css` en `portfolio/style.css`: samen aanpassen): een onderlijnde
  vakterm met een vakje dat opent bij hover, een tik of Enter. Het woord is een span met
  `role="button"` in de vertaalde tekst (dus ook in `i18n.js`), het vakje staat in de html vlak na
  de alinea, in een ouder met `.heeft-begrip`. Elke definitie heeft een bron in APA 7, in de tekst
  en voluit eronder, en de bron moet na te kijken zijn: verzin of schat er nooit een. Een nieuw
  begrip enkel na Victors akkoord.
- **"Meer details"** bij de masterproef leidt naar `hub/thesis/` (zelfde dag); de PDF staat daar in
  de menubalk. Zie `hub/README.md`.

## Contact

- **Contact in de foto** (nov 2026, Victors keuze A "Avondval" uit drie): de titel, de tekst
  en de gegevens staan onderaan in de dronefoto (`figure.frame.ct-frame > .ct-foto >
  picture + .ct-inhoud`). Een verloop in de donkere grondkleur van veld stijgt van onderen op tot
  ongeveer halverwege (`.ct-foto::before`); bovenaan houdt `padding-top` de zonsondergang vrij, de
  inhoud bepaalt de rest van de hoogte. De foto blijft ook in licht donker: binnen `.ct-foto`
  staan de donkere `--g-*` van veld vast. `lijnNaast` werkt er gewoon in. Op gsm van rand tot
  rand, zonder hoeken, en de foto enkel bovenaan op haar eigen verhouding (hoogte 75vw): eerst
  vulde ze het hele blok van zo'n 900 px en zag je maar een derde van de breedte. Uitzondering: in
  de lichte versie op gsm (onder 700 px) vloeit de foto onderaan over in de lichte grond van veld
  en staat de inhoud in de lichte kleuren (Victors keuze B, nov 2026): de foto is daar maar een
  strook, en alles eronder liep als een effen donker blok door. Twee lagen achter `.contact`
  (`::before` het verloop boven de titel, `::after` de effen grond tot onderaan, geknipt door
  `overflow: hidden` van `.ct-foto`).
- **Iconen bij Contact** (nov 2026, Victors keuze F uit zes voorstellen): elk veld van
  `.contact-list` heeft een icoon uit Streamline Flex (lijn, CC BY 4.0) als inline svg (`.cl-ico`,
  18 px, in het accent). De vertaalsleutel staat daarom op een eigen span in de `dt`, niet op de
  `dt` zelf (anders wist de taalwissel het icoon). Naamsvermelding in een commentaar boven de
  lijst en in README.md. Bij LinkedIn een naamkaartje: Streamline heeft geen merklogo's. Het
  mailadres breekt op heel smalle schermen na de `@` (`<wbr>`).
- **Lint onder Contact** (`lint.js`, sinds nov 2026, eigen bouw naar de TextLoop van React Bits):
  "Laten we samenwerken" op een golvende band in het accent van Contact, met de tekst in de
  grondkleur, over de volle breedte onderaan `#contact`. Victor koos variant A uit vier
  voorstellen. Tekst langs een pad in svg (`textPath`, `startOffset` schuift); de kleuren staan in
  de css (`.lint-band`, `.lint-tekst`), dus licht en donker volgen vanzelf. Eén link naar de mail
  met de verborgen tekst `.lint-txt` (`lint_txt` in `i18n.js`); de svg is aria-hidden en bouwt
  opnieuw na een taalwissel (`cv-layout`). Te slepen, stil bij hover, na slepen geen mail, stil
  bij minder beweging, en de lus loopt enkel in beeld. Geen pauzeknopje (Victors vraag). Onderaan
  padding in plaats van een marge: een marge liep door `#contact` heen en liet een strook in de
  kleur van de pagina staan. De enige beweging die blijft lopen zonder dat iemand iets doet.
- **Mailkeuze** (main.js, "Mailkeuze", sinds nov 2026): elke `mailto:`-link op de site (het
  e-mailadres, het lint, de referentievensters) opent een klein menu `.mailkeuze` met Gmail en
  Outlook (nieuw tabblad), het eigen mailprogramma en "Kopieer adres". Reden: op Victors pc opende
  mailto gewoon Edge. Eén luisteraar voor de hele pagina, dus nieuwe mailto-links doen vanzelf mee.
  Het menu neemt de `--g-*`-kleuren over van de plek waar je klikte en staat in een geopend
  `<dialog>` in dat venster (anders valt het onder de bovenste laag). Toetsen: pijltjes, Home/End,
  Escape (sluit enkel het menu, niet het venster). Zonder script een gewone mailto-link.

## Gsm

- **Kortere versie op gsm** (24 dec 2026, Victors keuze "Zo kort mogelijk" uit vijf versies in een
  proef; het ontwerp staat in ONTWERP.md, "Gsm"). Tot 700 px, en sinds 24 dec 2026 ook op een
  liggende gsm. De voorwaarde staat voor alle scripts op één plek (`gedeeld.KORT` in
  `overgang.js`), en daarnaast enkel nog in de kop van `index.html` en in de drie stylesheets
  ("Een liggende gsm"): samen aanpassen. In drie delen:
  - `gsm.js` (voor `main.js` geladen) zet knoppen over de rijen van Ervaring, Opleiding en KSA
    (`.lg`, `.lg-knop`, inhoud in `.lg-vouw`), over de blokken Stages en Certificaten (`.lg-blok`,
    met de korte regel `.lg-kort` uit `index.html`) en bouwt de tabjes bij Over mij (`.seg`,
    `.tab-vak`). Het verplaatst bestaande html en kopieert ze niet, zodat vertaling, duur en
    vensters blijven werken. Een nieuwe rij in die hoofdstukken doet vanzelf mee; komt er een
    stage of certificaat bij, pas dan ook `stages_kort` of `cert_kort` aan.
  - de css staat onderaan `style.css` onder "Gsm: zo kort mogelijk", binnen `@media screen`: op
    papier staat alles open. Wordt het venster breder dan 700 px (of draait een grote gsm), dan
    haalt `gsm.js` alles weer weg (`breekAf`): wie er iets toevoegt, zet in `terug` ook hoe het
    weer verdwijnt. Let op met `+` in selectors: `.lg-kort` staat altijd in de html, ook als hij
    verborgen is (zo werd de pc-versie eerst 12 px korter).
  - de balk onderaan is gewone html (`nav.balk` in `index.html`), en main.js duidt het hoofdstuk
    in beeld aan (`aria-current`), kleurt ze mee en legt er op iPhone en iPad het strookje voor
    Safari onder. Wie een menu-item toevoegt of hernoemt, past ook de balk aan. In een icoon
    krijgt enkel het hoofdvlak `class="vul"`. Een tik zet het hoofdstuk meteen vast (`onderweg` in
    main.js) tot de pagina er is.
  - `heroVul` laat de hero op gsm precies tussen de twee balken passen (`--hb-p`).
    `meetBalk` rekent de plaats voor het thuisstreepje van de iPhone (34 px) enkel mee als er geen
    adresbalk is (`100dvh` gelijk aan `100svh`), en een ResizeObserver meet opnieuw als ze pas na
    het laden komt (24 dec 2026: de laatste regel stond achter de balk). Na te bootsen in
    Playwright met `Emulation.setSafeAreaInsetsOverride`. De hamburger bestaat enkel nog van 701
    tot 900 px. `viewport-fit=cover` staat aan voor de ruimte onder de balk
    (`env(safe-area-inset-bottom)`); daarom rekent `--gutter` met de inkeping van een liggende
    iPhone.
- **De hub en de portfolio op gsm** volgen hetzelfde (24 dec 2026, Victors vraag): een balk
  onderaan met de drie pagina's (`nav.onderbalk`, gelijk in beide html-bestanden), op de hub rijen
  die openklappen, op de portfolio een strook om te vegen en korte rijen. Uitleg in
  `hub/README.md`, "Gsm". Lettermaten, balk en gebaren staan dus dubbel, in `style.css` en
  `hub/style.css`: samen aanpassen.
- **Stroken om te vegen** (26 dec 2026, Victors vraag): `.sec .cols-3` op het cv, `.wand` op de
  portfolio en `.filters` op de hub vervagen aan de kant waar nog iets staat. `overgang.js` zet
  `--meer-l` en `--meer-r` (0 tot 1), het masker staat in `style.css` en onderaan `hub/style.css`:
  samen aanpassen. Een nieuwe strook komt in die lijst in `overgang.js` en in die css. Het masker
  valt weg bij focus, want het knipt de focusring af.
- **Aankomen op gsm** (24 dec 2026): wie van de hub, de portfolio of een link naar een sectie
  komt, krijgt de inhoud van het cv pas te zien als ze op haar plaats staat (`.komt-aan`, script
  in de kop van `index.html`, `komAan` in main.js, hoogstens 1,5 s). Eerst zag je de hero, die
  zich nog herschikte, en gleed de pagina dan naar Portfolio. De balk op de hub en de portfolio
  kleurt meteen en gaat met `history.back()` terug als je daar net vandaan kwam (`hub/main.js`).
  `overgang.js` haalt de andere twee pagina's vooraf op, en houdt bij het draaien van een gsm in
  beeld wat je las.
- **Ingeklapte tekst is te vinden met zoeken op de pagina** (24 dec 2026, Victors akkoord):
  `vindbaar(omhulsel, open, duur)` in `overgang.js` geeft wat dicht is `hidden="until-found"`, en
  de browser klapt het bij een treffer open. Gebruikt voor de rijen en tabjes (`gsm.js`), de
  masterproef (main.js), de rijen van de hub en de case op de portfolio. Een nieuw omhulsel dat
  inklapt, krijgt dat ook, en mag dan niet met `visibility` of `inert` verborgen zijn, want dan
  vindt de browser het niet. Testen: open de pagina met `#:~:text=<woorden>` achter het adres.
- **Verborgen is verborgen** (24 dec 2026): `[hidden]:not([hidden="until-found"]) { display: none
  !important; }` staat bovenaan `style.css` en `hub/style.css`. Een klasse met een eigen `display`
  toonde een verborgen onderdeel anders toch (de brede kaarten bij elke filter van de hub, een
  lege knop in het venster van een poster).

## De hub, de portfolio en de showreel

- **De hub** (dec 2026, Victors vraag): de pagina met al zijn sites en apps staat sinds dec 2026 in
  deze repo, in de map `hub/`, live op `victorvansande.be/hub/` (Victors keuze: één site in plaats
  van twee). De uitleg, de lijst van projecten en de stappen om er een toe te voegen staan in
  `hub/README.md` (niet op de site). De hub heeft haar eigen `index.html`, `style.css` en `main.js`,
  deelt de lettertypes, de iconen en `overgang.js` met het cv, en heeft haar eigen manier van
  vertalen (`data-en`, niet `i18n.js`); de cache-versies staan in `hub/index.html`. Taal, licht of
  donker, tekstgrootte, hoger contrast en minder beweging delen de keuze met het cv (`cv-lang`,
  `cv-modus`, `cv-zoom`, `cv-contrast`, `cv-motion`), en zoals het cv start ze licht. Paden zijn
  relatief (het cv is `../`). De oude repo `victorvansande/hub` stuurt
  `victorvansande.github.io/hub/` (ook `sleeper/` en `thesis/`) enkel nog door. Niets hier hangt
  ervan af en haar geschiedenis zit sinds 30 dec 2026 ook in deze repo (`git log fa1926e`), dus
  Victor mag ze verwijderen; dan werken enkel die oude adressen niet meer. Op het cv staat ze als
  rechtse kaart van de twee luiken onderaan Portfolio (`.luiken`: links `a.luik.luik-werk` naar
  `portfolio/`, rechts `a.luik.luik-hub` naar `hub/`, sinds 25 dec 2026 enkel tekst en een pijltje
  →, geen nieuw tabblad; sleutels `designs_toggle_open`, `designs_toggle_sub`, `hub_titel` en
  `hub_sub`, zie ONTWERP.md). Ze blijven laag: 114 tot 134 px naargelang de uitleg op één of twee
  regels staat, op gsm 64 per kaart. Dat is een harde eis van Victor, dus meet de hoogte na bij elke
  wijziging, ook van 701 tot 1180 px. Het aantal staat in `.luik-n` (15 stukken, 14 projecten): komt
  er een stuk of een project bij, dan dat getal mee aanpassen (ook op de pagina zelf, zie
  `portfolio/README.md` en `hub/README.md`). Op de hub staan de eerste projecten groot en de rest
  per drie; `verdeel()` in `hub/main.js` kiest hoeveel, zodat elke rij vol is, ook na een filter (24
  dec 2026, Victors keuze A). Het linkse vlak is altijd donker en neutraal, het rechtse
  doorschijnend: ze staan nog in beeld als Ervaring al begint, en mogen dan niet blauw blijven.
- **Portfoliopagina** (dec 2026, Victors akkoord op een voorbeeld): het ontwerp- en projectwerk
  staat op een eigen pagina, `portfolio/`, live op `victorvansande.be/portfolio/`. Bovenaan het
  ontwerpwerk, groot en nooit bijgesneden; daaronder de papers en presentaties als lijst, met één
  uitgewerkte case (doel, aanpak, resultaat). Elk stuk is een gewone link naar het beeld of de
  PDF; `portfolio/main.js` opent er het venster mee (de eerste vijf pagina's als jpg, pas de knop
  onderaan haalt het hele bestand). Vijf stukken zijn groepswerk en dragen het label `.groep` (ook
  in het venster): dat label komt enkel waar het document of Victor het zegt. Bouw, tekst en
  stappen om een stuk toe te voegen: `portfolio/README.md`.
- **Showreel** (`portfolio/reel.js`, sinds dec 2026, Victors keuze A "Ritme" uit drie voorstellen,
  met zijn vraag om "meer tempo, pit en ritme": geen samenvatting maar een inleiding van 8 s), in
  `<dialog id="showreel">` over het hele scherm. Een stuk op de portfoliopagina ("Mijn cv in 8
  seconden", deelbaar als `portfolio/?stuk=showreel`), niet meer de intro (Victors akkoord, dec
  2026). `portfolio/main.js` haalt `reel.js` pas op bij een klik; de versie staat in `data-reel`
  op de scripttag. Bij minder beweging opent hij stil op het slotbeeld. Een raster van punten op
  een canvas neemt op elke slag (zo'n 0,55 s) een vorm aan in de donkere kleuren van een
  hoofdstuk: zonsverduistering, drie cirkels voor schrijven, ontwerpen en organiseren, volgspot
  (Gekkoo), afstudeerhoed (opleiding), puntenwolk rond een dalende stippellijn in de inktkleur
  (masterproef), de grachtenpanden als raster (fotografie), kampvuur (KSA) en de zon boven het
  kampeerveld (Contact). Harde snedes met een flard van 80 ms (minder dan twee wissels per
  seconde, ruim onder de grens voor flitsen), woorden die inslaan, een camerastoot van 3,5 % per
  slag. De maat staat in `S` bovenaan `reel.js`, de paletten in `P` (gelijk houden met
  `style.css`). De teksten staan in `.reel-bron` in de dialog (Engels in `data-en`); reel.js leest
  ze bij elke opening. Het slot (`.reel-eind`) zijn echte knoppen: cv (volgt de taal,
  `data-en-href`), "Neem contact op" (naar Contact op het cv, want de mailkeuze leeft in main.js
  van het cv) en "Terug naar de portfolio" (op gsm weg, het kruisje volstaat). Altijd donker, ook
  in de lichte versie, zoals de hero. Voor screenshots: `window.__reel.open()` en
  `window.__reel.zet(t)`. Op gsm stopt het veld van Contact boven de tekst (`G.tt`).
- **Van het cv naar de hub en de portfolio** (`overgang.js`, dec 2026, Victors akkoord): een view
  transition tussen twee pagina's. Voor de portfolio geldt hetzelfde met het zijne; het pad van de
  andere pagina zegt welk luik meedoet (`kant`). De hub opent als een eclips vanuit het getal op de
  hubkaart, en dat getal (`.luik-n`) groeit uit tot die in de titel (`.titel-aantal`); met de knop
  Terug van de browser krimpt ze terug op de kaart. `overgang.js` staat zonder `defer` in de kop
  van de drie pagina's (pagereveal komt voor het eerste beeld) en zet `view-transition-name` enkel
  tijdens de overgang, anders deed het getal ook mee met de wissel licht/donker. De css staat
  dubbel, in `style.css` en `hub/style.css` ("Van het cv naar de hub"): samen aanpassen. "Terug
  naar mijn cv" scrolt meteen naar Portfolio, want met de zachte scroll van de site zag je haar in
  de cirkel van boven naar beneden glijden. Op gsm bij elke tik op een link, ook in de balk
  onderaan, maar dan zonder het getal (25 dec 2026, Victors vraag); met de veeg terug van het
  toestel niet. Niets bij minder beweging; Firefox opent gewoon de pagina. In WebKit is de
  menubalk zolang bijna dekkend (`.overgang-dek`), zoals bij de eclips; hier niet te testen.

## Toegankelijkheid

- **Raakvlakken**: kleine knoppen (menubalk, galerij, diploma's) krijgen een onzichtbare `::after`
  rond zich, zodat ze 44 px hoog zijn zonder er anders uit te zien (css onderaan "Toegankelijkheid
  zonder zichtbaar verschil"). `404.html` laadt `style.css` met dezelfde `?v=N` als `index.html`:
  mee ophogen.
- **Windows met hoog contrast** (`forced-colors`, dec 2026): de browser vervangt daar elke
  achtergrondkleur. Wat enkel met een vlak toont of het aan of gekozen is, krijgt een systeemkleur
  in het blok onderaan `style.css` (en in `hub/style.css`). Wie zo'n onderdeel toevoegt, zet het
  erbij. Testen: `forcedColors: "active"` in Playwright.

## Bekijken en controleren

- Lokaal serveren: `python3 -m http.server 4322` (werkt overal), `npx serve -l 4321 .` (zie
  `.claude/launch.json`) of op Windows `powershell -ExecutionPolicy Bypass -File tools/serve.ps1`
  (poort 5180).
- Controleer na een wijziging beide talen (in de instellingen, `.taal-keuze [data-lang]`) en beide
  versies (knop `.mode-toggle`), op 1280 en 375 pixels breed: geen horizontale overloop, geen
  fouten in de console.
- **Vaste maten nakijken** (sinds dec 2026, regel in ONTWERP.md): `node tools/ontwerp.js` leest
  `style.css`, `hub/style.css` en `portfolio/style.css` en meldt elke lettergrootte, hoek,
  tussenruimte, curve of schaduw buiten de schaal, en rechte apostrofs in zichtbare tekst. Draai
  het na elke wijziging aan de stijl. Een bewuste uitzondering komt met haar reden in `VRIJ`.
- **Witruimte nameten** (sinds nov 2026, regel in ONTWERP.md): met de server aan `NODE_PATH=$(npm
  root -g) node tools/witruimte.js [drempel]` toont elke zichtbare afstand vanaf de drempel
  (standaard 56 px), op 1280 en 390 px, met wat erboven en eronder staat. Gemeten op tekst en
  beeld, niet op vakken met opvulling.
- In een headless browser laden afbeeldingen met `loading="lazy"` pas als je erlangs scrolt; een
  volledige screenshot zonder scrollen toont dus lege vakken. Dat is geen bug.
- **In de cloud** staat Chromium klaar met Playwright (`/opt/pw-browsers`, nooit `playwright
  install` draaien). `tools/shot.js` maakt screenshots op 1280 en 375 pixels en meldt
  consolefouten: `NODE_PATH=$(npm root -g) node tools/shot.js <uitmap> [tijdstippen in s]`. Met
  tijdstippen zet het alle animaties stil op die momenten, zodat je een animatie beeld per beeld
  kunt bekijken; zonder tijdstippen neemt het de pagina na het laden. Zet de server eerst aan met
  `python3 -m http.server 4322`. Screenshots horen in de scratchpad, niet in de repo.
- **Fotografeer na het inbouwen het echte resultaat**, niet enkel het voorstel ervan: een voorstel
  met losse css botst niet met de bestaande regels, de echte bouw wel (zo stond het kruisje van de
  referentievensters over de titel).
- **Altijd ook Android testen** (Victors vraag, nov 2026: recruiters hebben even goed een
  Android). Android draait Chrome op dezelfde motor als Chromium, dus `devices['Pixel 7']` (412
  px) en `devices['Galaxy S8']` (360 px) in Playwright zijn hier vrij betrouwbaar: test elke
  wijziging ook daarop, in licht en donker, op overloop, fouten en tikken. `tools/shot.js` doet
  die profielen nu mee.
- **Enkel Chromium in de cloud, geen WebKit.** Elke browser op een iPhone draait op WebKit, en dat
  rekent soms anders. Zo liep een foto op een kaart op de iPhone eens onder de tekst door, terwijl
  Chromium het goed toonde. Test elke wijziging ook met een gsm-profiel (`devices['iPhone SE']` en
  `['iPhone 13']` in Playwright), in licht en donker, en vermijd constructies die WebKit anders
  leest: een percentage-hoogte binnen een rasterrij, zeker in een absoluut geplaatst element.
  Vraag Victor bij opmaak voor de gsm om het op zijn iPhone na te kijken.

## De PDF's, de linkafbeelding en het icoon

- **Bronnen en PDF's.** De html staat in `bronnen/`, de PDF's in `assets/`: `cv-print.html` →
  `cv-victor-van-sande.pdf`, `cv-print-en.html` (Engels) → `cv-victor-van-sande-en.pdf` en
  `cv-print-ats.html` → `cv-victor-van-sande-ats.pdf`. De downloadknoppen wisselen mee met de taal
  (`applyLang()` in `main.js`).
- Ze lopen niet automatisch mee met de site: wie de inhoud van het cv aanpast, past de bronnen aan
  (Nederlands en Engels samen) en genereert de PDF's opnieuw. Ze moeten op **2 pagina's** blijven.
  - Windows: headless Edge met `--headless=new --no-pdf-header-footer --print-to-pdf=<uit>
    file:///<bron>`.
  - Cloud: `NODE_PATH=$(npm root -g) node tools/pdf.js [bron.html uit.pdf]` (zonder argumenten:
    alle drie). Dat wacht op de webfonts; `chrome --print-to-pdf` doet dat niet, en voor Big
    Shoulders en Familjen Grotesk is dat nodig. Controleer met `pdftotext`: `pdftotext <pdf> - |
    tr -cd '\f' | wc -c` moet `2` geven, en kijk of het laatste item van de zijkolom op blad 1 er
    nog staat (blad 1 heeft `overflow: hidden`, dus wat niet past valt stil weg).
  - `cv-print.html` volgt sinds nov 2026 de stijl van de site, op wit papier. Accenten zoals op de
    site: elk hoofdstuk zijn eigen kleur, de labels in de zachte inkt, en één keer het huisrood
    (`#c23a50`): de huidige rol in de kop, zoals het karmijn naast het goud in de hero (dec 2026).
    Niet meer: naast het theaterrood van Gekkoo leest het als een vergissing. De contactgegevens
    staan rechts in de kop (`.hd-right`, zonder LinkedIn), even hoog als de naam: een script
    onderaan kiest de lettergrootte (regelafstand 1,7, hoogstens 12 pt) zodat de eerste regel op de
    bovenkant van de hoofdletters van "VICTOR" begint en de laatste op de onderlijn van "VAN SANDE"
    staat (dec 2026; zie ONTWERP.md). De zijkolom van blad 1 is vol: sinds copywriting en
    contentplanning elk een eigen regel hebben (28 dec 2026, Victors vraag) staan de rijen er .98mm
    van elkaar (eerst 1.15) en blijft er 1,7 mm boven de ondermarge van 11 mm. Komt er nog een regel
    bij, dan moet er een andere weg. De tools staan op drie volle rijen dankzij hun volgorde en maat
    (7,2 pt, 1,5 mm opvulling, 1 mm tussenruimte): een nieuwe tool of een andere naam vraagt een
    nieuwe puzzel. Links zijn klikbaar in alle drie de PDF's (dec 2026, Victors vraag): naar een
    website met `class="web-link"` en het pijltje `.web-pijl` (↗), onderlijnd in de kleur van de
    tekst; mail en telefoon als `mailto:`/`tel:` zonder ander uitzicht; de QR-code in een link. In
    de ATS-versie enkel klikbaar, zonder pijltjes. Let op: `.qr-end-txt > span` (met `>`), anders
    werd het pijltje een blok op een eigen regel. Na het genereren nakijken met een grep op `/URI`
    in de PDF.
  - **Leesbaar voor machines** (dec 2026): de letterafstand van de labels (`.lbl`) blijft
    hoogstens .6pt. Met 1.3pt lazen pypdf, pdfminer en mupdf "P R O F I E L" als losse letters, en
    systemen voor sollicitaties gebruiken zulke lezers. `tools/pdf.js` maakt getagde PDF's (koppen
    en lijsten voor schermlezers). De vijf presentaties in `assets/docs/` die enkel uit beelden
    bestonden, hebben sindsdien een onzichtbare tekstlaag (`ocrmypdf --output-type pdf --optimize
    0 -l nld+eng`; de beelden zelf bleven byte voor byte gelijk). Een nieuwe presentatie zonder
    tekst: zelfde weg, en daarna `data-bytes` in `portfolio/index.html` aanpassen. De vorige PDF
    en haar bron staan in `v1/` en horen bij de archiefversie.
  - Elders op Linux: hetzelfde met `chromium` of `google-chrome`. Is er geen browser, laat de PDF
    dan staan en meld aan Victor dat hij ze lokaal opnieuw moet laten genereren.
- **Linkafbeeldingen**: `NODE_PATH=$(npm root -g) node tools/og.js [cv|hub|portfolio|thesis]
  [uit.jpg]` maakt `og-image.jpg` in `assets/`, `hub/assets/` of `portfolio/assets/` (bij de thesis
  `hub/assets/og-thesis.jpg`) uit `bronnen/og-<naam>.html`. Op Windows doet `tools/og-gen.ps1` dat
  voor het cv. Niet `chrome --screenshot` gebruiken: dat snijdt onderaan een strook af.
- **Favicon en app-icoon** (sinds nov 2026, vernieuwd op Victors keuze F): een V in Big Shoulders
  Display 800 in de inktkleur (#ece8e2), met ernaast de pil uit de hero (afgeronde rechthoek, even
  hoog als de V, hoeken 14 % van de hoogte), gevuld met het verloop van de openingszin in de hero
  (karmijn naar goud), op bijna zwart (#0c0a0a). De V staat als pad in de svg (geen webfont nodig).
  **Verandert het logo of het icoon ergens, dan gaan ze samen mee**: favicon, `favicon.ico`,
  app-icoon en de versies in de html en het manifest (28 dec 2026, Victors vraag: het app-icoon op
  het beginscherm bleef op de oude, kleine maat staan toen de favicon groter werd). De favicon
  (`assets/icons/favicon.svg`, afgeronde tegel) toont het logo op 62,5 % van de hoogte, met de
  randen op een raster van 6,25, zodat ze op 16 en 32 px op hele pixels vallen; `favicon-32.png`
  komt eruit. Het app-icoon maakt `NODE_PATH=$(npm root -g) python3 tools/iconen.py` uit het echte
  logo: `icon-full.svg` (logo 50 % hoog; iPhone, 192 en 512 px) en `icon-maskable.svg` (45,8 %; voor
  Android, dat er een cirkel uit mag knippen). `tools/icon-gen.ps1` maakt de png's op Windows.
  `favicon.ico` in de root (16, 24, 32 en 48 px, uit dezelfde svg) dient voor wat geen `<link>` kan
  lezen, zoals het tabblad van een PDF. De links dragen `?v=N` (favicons blijven anders lang in de
  cache): mee ophogen bij een nieuw icoon, ook in `404.html`, `manifest.webmanifest`, de hub, de
  portfolio en de drie demo's, die dezelfde bestanden laden.

## Openstaande punten

**Klaar voor 1 januari 2027** (26 dec 2026, Victors akkoord): `python3 tools/januari.py` past alles
hieronder in één keer aan (eerst met `--proef`); daarna de PDF's en de linkafbeelding opnieuw maken,
nakijken, en het script en dit stuk verwijderen. Heeft Victor intussen een nieuwe job, dan eerst de
teksten in het script aanpassen. Wie voor die tijd een van die teksten wijzigt, past het script mee
aan. Waarover het gaat: Victors rol bij Gekkoo loopt tot en met 31 december 2026 (zijn vraag van 21
dec 2026: dat vermelden). Samen aan te passen (Nederlands en Engels): de regel onder de naam
(`tldr_role_val`, `hero_eyebrow`), "Huidige werkgever" (`job_eyebrow`), "mijn huidige werkgever" bij
de citaten en in het venster met de referentie (`ess_citaat_wie`, `ref_janssens_role`), de tekst van
de rol en de inleiding van Ervaring in de tegenwoordige tijd (`gekkoo_role1_p`, `exp_lead`), "Vanaf
januari 2027" bij Contact (`contact_final_lead`), de kop van de drie PDF's en de linkafbeelding, en
de regel op het slotbeeld van de showreel (`portfolio/index.html`, `.reel-sub`). In de kop van de
twee gestileerde PDF's staat de einddatum niet: met de datum erbij brak die regel in twee en schoof
de kop open. Ze staat er wel bij Ervaring.

Bekend bij Victor, nog niet beslist. Uit de review van nov 2026 vroeg Victor om hem hier later aan
te herinneren (de nummers verwijzen naar die review). Op 21 dec 2026 zei hij dat B2, B3, C3 en C11
en de teksten van januari hierboven genegeerd mogen worden: begin er niet meer uit jezelf over,
maar gebruik deze lijst als hij er zelf op terugkomt.

- **B2** Echt werk toevoegen als cases (doel, aanpak, resultaat met een cijfer): Victor levert
  documenten aan die hij voor zijn werk maakte (Gekkoo, KSA). Ze komen op de portfoliopagina, in
  dezelfde vorm als de paper over Trump (`.case`). Het tweede deel van die afspraak (D7, visueel
  werk apart van papers en presentaties, met duidelijke titels) is sinds 21 dec 2026 gebouwd.
- **B3** Cijfers bij de rol van fondsenwerver (dossiers, benaderde bedrijven).
- **C3** Bewijs voor Engels C2: Victor voegt een certificaat toe.
- **C11** Het officiële diploma van UAntwerpen inscannen en toevoegen (nu een voorlopig
  getuigschrift); bij het toevoegen ook geboortedatum, -plaats en handtekening afschermen zoals
  bij de andere scans.

