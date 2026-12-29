# Projecten · Victor Van Sande

Eén pagina die alle sites en apps van Victor Van Sande bundelt, elk met een korte uitleg, een
voorbeeldbeeld en een link naar de site. Geen links naar de broncode (Victors vraag, dec 2026).
Onderaan elke kaart staat een korte actie ("Open de app", "Bezoek de site", "Probeer de demo") en
nooit het adres zelf: de adressen op github.io en workers.dev verraden dat het om repo's gaat
(Victors vraag, dec 2026). Sinds dec 2026 een pagina van het cv (Victors keuze: één site in plaats
van twee): live op `https://victorvansande.be/hub/`, de map `hub/` van de repo `cv`. De oude
repo `hub` stuurt enkel nog door en mag weg (zie `CLAUDE.md`). Taal en licht of donker delen de keuze met
het cv (`cv-lang`, `cv-modus`), en de hub start zoals het cv licht. Sinds 21 dec 2026 volgt ze ook
de tekstgrootte, het hogere contrast en minder beweging uit de instellingen van het cv (`cv-zoom`,
`cv-contrast`, `cv-motion`); daarom staan alle lettermaten in rem. De taal zonder keuze volgt de
browser, met dezelfde functie als het cv (zie `CLAUDE.md`, "Welke taal een bezoeker krijgt").

Een filter is te delen: `?filter=evenement` (of `app`, `gsm`, `jeugdwerk`, `werk`), ook samen met
`&lang=en`. De maand in de voettekst komt uit `../bijgewerkt.json`, zoals op het cv. De overgang
van en naar het cv zit in `../overgang.js`. De werkafspraken van het cv (`CLAUDE.md`) gelden ook
hier.

De vormgeving volgt de vaste maten van het cv (dec 2026, zie "Vaste maten" in `../ONTWERP.md`):
hetzelfde raster, dezelfde lettergroottes, labels, menubalk, knoppen, curves en hetzelfde glas.
Pas ze samen aan; `node tools/ontwerp.js` kijkt ze na.

De portfoliopagina (`../portfolio/`, dec 2026) laadt `style.css` en `main.js` van deze map mee.
Kijk bij een wijziging hier dus ook daar, en hoog de cache-versie op in beide
`index.html`-bestanden. Wat enkel op de hub bestaat (de filters, het gsm-venster), moet in
`main.js` kunnen ontbreken.

Geen framework en geen build: `index.html` (inhoud, Nederlands inline en Engels in `data-en`),
`style.css` en `main.js` (taal, licht en donker, filters). Uit de root komen `../overgang.js` (de
gedeelde hulpjes en de overgang), `../fonts/` en `../assets/icons/`.

## Wat erin staat

| Nr | Project | Adres | Repo |
|----|---------|-------|------|
| 01 | Stamboom Caerels | victorvansande.github.io/stamboom | stamboom |
| 02 | Kwick Weather | victorvansande.github.io/kwick | kwick |
| 03 | My True Colors | victorvansande.github.io/color | color |
| 04 | Orbit | victorvansande.github.io/orbit | orbit |
| 05 | Aligno (gsm) | victorvansande.github.io/aligno | aligno |
| 06 | De Macht van Misleiding | `thesis/` op deze site | Thesis |
| 07 | Bonsai-almanak (gsm) | victorvansande.github.io/bonsai | bonsai |
| 08 | Slaaptracker (gsm, demo) | `sleeper/` op deze site | sleeper |
| 09 | Fitness hub (gsm, demo) | `fitness/` op deze site | fitness |
| 10 | GekkooPedia | gekkoo.victorvansande.workers.dev | gekkoopedia |
| 11 | KSA Herentals | www.ksaherentals.be | (geen repo) |
| 12 | Kleurenroof (in het spel zelf "Gekkoo for Color") | victorvansande.github.io/splash | splash |
| 13 | Herentalse Bierfeesten | bierfeesten.victorvansande.workers.dev | bierfeesten |
| 14 | Cv en portfolio | victorvansande.be (`../`) | cv |

Het cv staat als laatste (Victors vraag, 21 dec 2026: "mega irrelevant om eerst te zetten"), met
erbij dat hij ook die site zelf maakte. Een nieuw project komt dus voor het cv.
De stamboom opent de pagina als een van de twee grote kaarten, in de plaats van Orbit (28 dec 2026,
Victors vraag: hij is er trots op); eerst stond hij op dertien.

De eerste twee projecten staan groot, de andere per drie (24 dec 2026, Victors keuze, zie
`../ONTWERP.md`; met 13 projecten waren er vier groot). `verdeel()` in main.js zet daarvoor de klassen `.groot` en `.sluit`, telkens
zo dat elke rij vol is: bij 14 projecten 2 groot en 12 klein, bij 15 worden dat er 6 en 9, bij 16
dan 4 en 12. Dit gebeurt ook na elke filter. In `index.html` staan die klassen zoals ze met alle
projecten uitkomen, voor wie geen script heeft: pas ze aan als er een project bijkomt.

`thesis/index.html` begon als kopie van `visualisatie/macht-van-misleiding.html` uit de repo Thesis,
maar staat sinds 26 dec 2026 los daarvan (Victors vraag): **kopieer ze niet opnieuw**. De geschiedenis
van die repo zit sinds 30 dec 2026 ook hier, dus ze mag weg. De eerste versie toont
`git show f3f0eb0:visualisatie/macht-van-misleiding.html`, de vier stijlschetsen
`git show dc5eba8:visualisatie/stijlrichtingen.html`. De pagina is
nu in de stijl van het cv, met de menubalk, de balk op gsm, de voettekst en het script van de hub
(`../style.css`, `../main.js`), het palet van de masterproef (`g-urbex`) en de lettertypes van de
site. In de tekst staan vijf verbeteringen die in Thesis nog ontbreken (zie het commentaar bovenaan
het bestand). Goed om te weten:

- De knop "Meer details" bij de masterproef op het cv leidt hierheen, en de naam in de menubalk
  terug naar `#masterproef`. De volledige masterproef staat achter "Download de masterproef" in de
  menubalk (op gsm enkel het icoon).
- In twee talen (26 dec 2026, Victors vraag). Het Engels staat apart, in `thesis/en.js`: een lijst
  met links de Nederlandse inhoud van een element en rechts de Engelse. Het script zet daarmee
  `data-en`, en `../main.js` wisselt zoals op de hub. De grafieken en tooltips vragen hun tekst via
  `T()` en `thesisEn`. **Wijzigt een Nederlandse zin, pas dan ook de sleutel in `en.js` aan** (en
  hoog zijn `?v=` op), anders blijft die zin in het Engels Nederlands. De termen volgen het abstract
  van de thesis (trust, mistrust, conspiracy thinking). Het citaat en de referenties blijven zoals ze
  zijn, en de PDF is er enkel in het Nederlands. Licht of donker, contrast, tekstgrootte en minder
  beweging volgen het cv.
- Vanaf 901 px staat de titel van elk deel links en de tekst rechts, en een grafiek net zo: titel,
  legende en uitleg links, de grafiek rechts. **Alles rechts begint op dezelfde lijn** (kolom 6 van
  12), ook de tweede van twee grafieken, het rekenblad en de beperkingen, en de labels in een grafiek
  beginnen links op die lijn (26 dec 2026, Victors vraag).
- Wat een grafiek al toont, staat niet nog eens in een tabel of bijschrift: de tabellen bij Fig. 1 en
  11, de formule van het rekenblad en de foutenmarge zijn daarom weg (zelfde dag, Victors vraag om te
  schrappen wat te gedetailleerd is). Zet ze niet terug.
- De kleuren van de grafieken (`--neg`, `--pos`,
  `--mark`) staan bij het palet bovenaan de css.
- De grafiek van de steekproef blijft staan terwijl je scrolt. Op gsm en tablet staat ze boven de
  tekst en is ze lager (`hoogteVak`), zodat de stap eronder leesbaar blijft.

`sleeper/index.html` is een demo van de slaaptracker (Victors vraag, dec 2026; sinds 21 dec 2026
heet ze ook in de demo zelf "slaaptracker", eerst stond daar het logo van de echte app, "slaap van
victor"): dezelfde pagina als de echte, met 30 nachten verzonnen gegevens (14 november tot 13
december 2026, gemaakt met een eenvoudig model, geen echte metingen). De echte pagina staat
versleuteld in de repo sleeper en blijft daar; de hub verwijst er niet naar. Verschillen met de
echte: eigen sleutels in `localStorage` (`demo-slaap-...`), geen link "Wachtwoord vergeten",
Figtree zelf gehost in `sleeper/fonts/`, een label "demo" naast de naam en een zin in de voettekst
die zegt dat de gegevens verzonnen zijn. Echte gegevens horen nooit in deze repo.

De lijntjes op het startscherm ("Kort") hebben sinds 22 dec 2026 houvast (Victors vraag: zonder
referentie, begin- of eindpunt zeiden ze te weinig, en ze moesten minimalistisch blijven): een
open punt bij de eerste week met de waarde en de datum eronder, een vol punt bij de laatste week,
en een stippellijn op de waarde waarmee je vergelijkt. Diezelfde stippellijn staat als sleutel in
de zin erboven (`.stip`, dus geen aparte legende). Geen assen: de grote grafieken verderop hebben
die al. `spark()` krijgt daarvoor `ref` en `f` (de notatie) mee vanuit `kortSignals()`. In de repo
sleeper doet de schil rond de versleutelde pagina hetzelfde na het openen (`LIJNEN` in
`index.html` daar); wie de pagina opnieuw maakt vanuit de bron, neemt de code van hier over.

`fitness/` is een demo van de Fitness hub (Victors vraag, 22 dec 2026): dezelfde code als de app
in de repo `fitness`, met vijftien weken verzonnen gegevens die telkens vanaf vandaag gerekend
worden (`fitness/js/demo.js`), dus ze veroudert niet. Pas ze nooit hier aan: wijzig de app en
draai `node tools/fitness-demo.js <map van de app>`. Dat script zet `data-voorproef` op `<html>`
(de app leest en bewaart dan niets, en koppelen met GitHub kan niet), verbiedt elke verbinding
(`connect-src 'none'`), laat het manifest, de service worker en de QR-code weg, en voegt de weg
terug naar de hub toe. De demo bevat ook geen klacht of aandachtspunten: die in de app leken eerst
op Victors eigen profiel, en gezondheidsgegevens horen nooit in deze repo.

Screenshots tonen altijd een rustige toestand: na het laden van animaties, met algemene inhoud.
Kwick staat op Antwerpen (niet de eigen woonplaats) zonder weerwaarschuwing, de Bierfeesten in hun
demo (`?demo`) na een halve minuut, de Bonsai-almanak op het scherm van vandaag met een verzonnen
bonsai (Kiko), zonder de namen van wie hem kreeg (Victors vraag). Orbit zonder het uitlegvenster
van het eerste bezoek ("Naar mijn taken" aangeklikt), Aligno op het laatste beeld van het huis op
de startpagina ("Month 8", dat even blijft staan). Werden projecten bijgewerkt, fotografeer ze dan
opnieuw (het cv op 24 dec 2026; op 16 dec 2026 Orbit, Aligno, de masterproef, de Kleurenroof en de
Bierfeesten).

De tekst bij Stamboom Caerels zegt wat van wie is (28 dec 2026, Victors vraag om er eerlijk over te
zijn): zijn opa werkte er al heel lang aan in Excel en de meeste voorouders komen uit dat bestand;
Victor verfijnde het onderzoek, werkte de boom verder uit en bouwde de weergave. Verandert het
aantal voorouders op die site, pas dan ook het getal in de kaart aan.

Bewust niet opgenomen (Victors keuze, dec 2026): het streepkarton van KSA (streep), Operatie
Erfpacht en de Gekkoo-steunpuzzel (puzzel). Ook niet: de kopieën van GekkooPedia (website,
gekkooessen) en de lege repo's essen en gekkoo-website.

## Apps voor de gsm

Projecten die voor een gsm gemaakt zijn (Victors vraag, dec 2026: Aligno, de Bonsai-almanak, de
slaaptracker en de Fitness hub) staan in de kaart in een gsm-kader (`.k-gsm` met `.gsm`), met een
screenshot op 390 × 797 (het scherm van een gsm onder de statusbalk). Hun kaart draagt `data-gsm`
(het adres) en `data-qr` (de naam van `assets/qr-<naam>.svg`). Op een computer (muis en minstens
761 px breed) opent een klik het venster `.gsm-venster`: de app live in een iframe van 390 px
breed in een gsm op ware grootte, die enkel krimpt als het venster te laag is, met ernaast een
QR-code en een link naar een nieuw tabblad. Op een gsm of tablet opent de link gewoon de site. De
statusbalk neemt de kleur van de bovenkant van de app over: `--sb` (en `--sb-d`, `--sbt-d` voor
een app die in donker anders oogt, zoals Bonsai) in de `style` van de `.gsm` in de kaart.

Het kader is css, met alle maten in `cqw` van het toestel (412 × 868). De behuizing staat op
`.gsm::before`, omdat een element zijn eigen `cqw` niet kan gebruiken. De QR-codes zijn gemaakt
met het npm-pakket `qrcode` en nagelezen met `jsqr`.

## Terug naar het cv en naar boven

Twee vaste knoppen onderaan, boven 700 px (dec 2026, Victors vraag): links "Terug naar mijn cv"
(`.terug`, altijd zichtbaar, naar `../#portfolio`, waar de link naar de hub staat) en rechts "Naar
boven" (`.naar-boven`, pas zichtbaar na anderhalve schermhoogte; main.js onderaan). Donker glas
met lichte tekst zoals op het cv, hoeken `--r-m`. De voettekst heeft onderaan 96 px extra ruimte,
anders lag de linkse knop over de naam. Het cv heeft dezelfde knop "Naar boven".

De demo's `sleeper/` en `fitness/` hebben een weg terug naar de hub, "← Alle projecten" (`.naar-hub`, naar `../`): een
vaste pil linksonder in de kleuren van de demo (op `fitness/` valt ze op gsm weg tijdens een
training, want daar staat dan "Eindig training"). `thesis/` heeft sinds 26 dec 2026 de menubalk van
de hub. De pillen verdwijnen bij het afdrukken. Een
nieuwe demo krijgt er ook een. In de gsm op de hub valt de pil weg (een scriptje eronder): daar
opende ze de hub nog eens in het toestel.

## Inhoud

Onder de titel staat naast de inleiding een inhoudstafel (`nav.inhoud`) met alle projecten, het
nummer in het accent van het project (Victors vraag om meer overzicht, dec 2026). Elke kaart heeft
een id (`p-<naam>`) waar die links naar springen. Valt een project buiten de gekozen filter, dan
staat het gedempt (`.uit`); een klik erop zet de filter eerst terug op Alles. Lange namen breken
af op een nieuwe regel, nooit met puntjes. Tussen 1101 en 1360 px krijgt de inleiding 6 kolommen
en de tafel de rest, anders werden de namen afgekapt. Zonder script zijn de filters en de knoppen
rechts in de balk verborgen (`:root:not(.js)`): ze doen dan niets, en alle kaarten staan er.

## Een project toevoegen

1. Screenshot op 1440 × 900 of 1280 × 800 (16:10), bovenaan de pagina, pas als alle animaties
   stilstaan. Twee webp-versies in `assets/shots/`: `<naam>-1200.webp` en `<naam>-600.webp`,
   kwaliteit 80, en dezelfde twee als jpg (de terugval in de `img`).
2. Een `<article class="kaart">` in `index.html` (en de klassen `groot` en `sluit` zoals
   hierboven), met `data-cat` (app, gsm, jeugdwerk, evenement, werk), een accent `--a` (donker) en
   `--a-l` (licht, donker genoeg voor 4,5:1 op `#f6f1ea`), en de Engelse tekst in `data-en` en
   `data-en-alt`. Is het project enkel in het Nederlands, dan eindigt de Engelse regel boven de
   titel (`.k-meta`) op "· In Dutch" (dec 2026, audit): wie in het Engels leest, weet dan wat hij
   aantreft. Het Nederlands krijgt geen label.
3. Het nummer van de volgende kaarten, de tellers bij de filters en het getal bij de titel
   (`.titel-aantal`, ook in `../bronnen/og-hub.html`) ophogen, en een regel in de inhoudstafel
   (`nav.inhoud`) met hetzelfde accent en een id `p-<naam>` op de kaart. Bij meer dan veertien
   projecten ook het aantal rijen van de tafel in `style.css` aanpassen (`grid-template-rows`, op
   drie breedtes). Ook het getal op de hubkaart van het cv (`.luik-n` in `../index.html`).
4. Cache-versie `?v=N` bij `style.css` en `main.js` ophogen als die wijzigen.

## Linkafbeelding

`assets/og-image.jpg` komt uit `../bronnen/og-hub.html`, met `node tools/og.js hub`.

De masterproef heeft `assets/og-thesis.jpg`, uit `../bronnen/og-thesis.html` met `node tools/og.js
thesis` (27 dec 2026: titel en één stip per respondent; eerst een screenshot, waar oude knoppen in
bleven staan). De demo's van de slaaptracker en de Fitness hub hebben elk een eigen linkafbeelding
(`assets/og-sleeper.jpg`, `assets/og-fitness.jpg`, dec 2026): een screenshot van de bovenkant van de pagina op 1200 × 630, in licht en zonder beweging,
als jpeg (kwaliteit 86). Verandert de bovenkant, maak ze dan opnieuw.

**De respondenten op de pagina van de masterproef** (26 dec 2026, Victors vraag: "een soort lock"):
grafiek en tekst staan samen stil in het midden van het scherm, en elke draai van een muiswiel of
veeg is precies één stap. Met een muis of trackpad regelt het script dat (`meetVast` en de luisteraar
op `wheel` in `hub/thesis/index.html`), met een vinger `scroll-snap`. Past de scène niet op het
scherm, dan blijft de grafiek gewoon kleven en schuift de tekst voorbij. In de menubalk staat enkel
het pijltje terug, de download en licht/donker: geen knop naar een andere pagina (zijn vraag).

## Lettertypes

Big Shoulders Display en Familjen Grotesk, uit `../fonts/`, samen met het cv. De demo's van
Slaap en van de Fitness hub (Figtree) hebben hun eigen map `fonts/`. Geen enkele pagina laadt iets van Google Fonts.

## De naam in de menubalk

Sinds 23 dec 2026 staat de naam op de hub en de portfolio op exact dezelfde plek als op het cv
(nagemeten op 390 tot 1920 px). Dat hangt aan drie dingen in `style.css` hier: `scrollbar-gutter:
stable` op `html` (zoals het cv), `--rand` met `100%` in plaats van `100vw`, en `.merk` als gewone
regel (`inline-block`), niet als flexbox. Onder 700 px is de marge 22 px, zoals op het cv.

## Terug naar het cv in de menubalk

Voor de naam staat sinds 26 dec 2026 een pijltje (`.merk-pijl`, Victors vraag), in dezelfde link
naar `../#portfolio` en ook op gsm. De knop "← Mijn cv" rechts in de balk is sindsdien weg
(Victors akkoord): ze deed hetzelfde. De zwevende knop onderaan blijft, boven 700 px. De naam is er
zo groot als op het cv, op 320 px iets kleiner (de formule bij `.merk`); komt er een knop bij in de
menubalk, meet dan opnieuw op 320 en 360 px. Vanaf 901 px hangt het in de kantlijn, zodat de naam op de lijn
van de titel blijft. Boven die grote titel staat de naam niet meer (`.boventitel` is weg): ze staat
al in de menubalk.

## Wisselen tussen de hub en de portfolio

Sinds 23 dec 2026 verwijzen de twee pagina's naar elkaar: boven 700 px als knop in de
menubalk (`.naar-ander`: "Sites en apps →" op de portfolio, "Ontwerpwerk →" op de
hub), daaronder in de balk onderaan.

## Gsm

Tot 700 px en op een liggende gsm krijgen de hub en de portfolio dezelfde korte opmaak als het cv
(24 dec 2026; het waarom staat in `../ONTWERP.md`, "Gsm: zo kort mogelijk"). De regels staan
onderaan `style.css` hier, onder dezelfde naam, en voor de stukken in `../portfolio/style.css`.

- **De balk onderaan** (`nav.onderbalk`; niet op `thesis/`, zie Victors vraag van 27 dec 2026: die
  pagina staat los van de portfolio en de projecten, en de pijl naast de naam volstaat) staat als gewone html in beide pagina's, met dezelfde
  drie links: samen aanpassen. `aria-current="page"` staat op de pagina zelf; een tik daarop
  brengt je naar boven (main.js). De klasse heet niet `.balk`, want zo heet hier de menubalk
  bovenaan. Een tik op een andere pagina kleurt haar knop meteen, en gaat terug in de geschiedenis
  als je daar net vandaan kwam: dan staat ze er zoals je ze achterliet.
- **De rijen op de hub** maakt main.js ("Kortere versie op gsm"): een knop over de rij (`.k-knop`)
  en een omhulsel rond uitleg en voet (`.vouw`). Een nieuwe kaart doet vanzelf mee. Elke kaart
  heeft dan twee links, de titel en de actie ("Open de app"), en telkens draagt er één het adres:
  op gsm de actie, daarboven de titel.
- Wat ingeklapt is, blijft vindbaar met zoeken op de pagina (`vindbaar` in `../overgang.js`).
- Op iPhone en iPad legt main.js een onzichtbaar strookje boven- en onderaan (`legStroken`),
  waarmee Safari de randen van het scherm kleurt, zoals op het cv.
- Wie de tweede zin van een inleiding wijzigt: die staat in `.lead-rest` en valt op gsm weg.
- Een onderdeel met `hidden` blijft verborgen, ook als zijn klasse een `display` zet (de regel
  `[hidden]` bovenaan; `until-found` is de uitzondering). Eerst bleven de brede kaarten bij elke
  filter staan.
