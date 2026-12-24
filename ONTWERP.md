# Ontwerpregels van de site

Dit is het regelboek van de site: welke keuzes er gemaakt zijn en waarom, wat al
geprobeerd en afgewezen is, en wat er allemaal mee moet veranderen bij een
aanpassing. Het groeit mee: elke nieuwe beslissing komt hier bij, met de reden.

[CLAUDE.md](CLAUDE.md) legt uit hoe de code werkt en waar de valkuilen zitten,
[SCHRIJFSTIJL.md](SCHRIJFSTIJL.md) gaat over de teksten. Dit bestand gaat over
het ontwerp en over de stappen bij een wijziging.

## 1. Smaak en richting

- **Minimaal en smaakvol.** Victor zoekt fijnafstelling, geen spektakel.
  Effecten die opvallen om op te vallen gaan eruit: de glaslens over de foto's
  was "te extra", de speelse hovers voor de trefwoorden (vetpotlood, stempel,
  vertrekbord, typemachine) waren "te speels", de eerste reeks eenvoudige
  hovers voelde "vibecoded".
- **Rustige, gemoedelijke kleuren.** Elk hoofdstuk haalt zijn kleuren uit zijn
  eigen foto ("Gegradeerd"). Verzadigde kleuren botsen met de rest: een violet
  voor Opleiding werd meteen afgewezen.
- **Beweging enkel waar ze iets betekent.** Een animatie belooft een actie. Wat
  niet klikbaar is, beweegt dus niet.
- **Niets beweegt uit zichzelf** (dec 2026, Victors vraag: "Ik wil niet dat mijn site
  meer op een animatie-ding lijkt dan op een professioneel cv [...] dat hij ademt"). Elke
  beweging antwoordt op wat de bezoeker doet: scrollen, wijzen, klikken. Twee
  uitzonderingen, allebei op Victors vraag: het lint onder Contact en, sinds 22 dec 2026,
  het briefje bij de downloadknop, dat één keer openvouwt en dan stilstaat. Weg zijn de intro, de
  klapperende cijfers, de citaten die vanzelf wisselden en de golf in de knoppen. Wat de
  site laat ademen, bleef: de achtergrond die per hoofdstuk verkleurt, de foto's die bij
  hover hun kleur krijgen, de eclips bij licht en donker en de overgang naar de hub. Stel
  geen nieuwe beweging voor die vanzelf start.
- **Elk detail volgt het hoofdstuk.** Knoppen, het lijntje in de menubalk, de
  voortgangsbalk en de scrollbalk van de compacte weergave nemen het accent over
  van het hoofdstuk waartoe ze horen.
- **Eerst tonen, dan kiezen.** Bij een keuze over kleur of vorm worden de
  opties naast elkaar op de echte site getoond (screenshots of een proefpagina),
  niet in woorden beschreven.

- **Lengte** (feedback van collega's, nov 2026: "heel lang"). Gemeten nemen de
  acht grote foto's ruim een derde van de site in (4,5 van 12,6 schermen op de
  pc); de dubbele tekst maar 1,5 %. Toch blijven de foto's zoals ze zijn: **de
  grote foto's worden niet lager gemaakt** (Victors keuze, ze dragen het
  ontwerp). Lengte winnen gebeurt dus enkel met inhoud. Geschrapt: de tegels
  "2 gevalideerde vragenlijsten" en "14.716 woorden" bij de masterproef (site
  en PDF's; de vragenlijsten staan nog in de tekst van de PDF's).
  Daarna ook alle dubbele tekst: de badge "Sinds sep 2026" bij Fondsenwerver
  (de datum staat ernaast), de inleiding en de eerste alinea van Over mij
  (herhaalden Opleiding en het leiderschap bij KSA), de kaart KSA in "Wat me
  drijft" en "Fotografie" en "Nieuwe technologie" in "En verder nog" (stonden
  er al als kaart), de vakjes Beschikbaarheid en EHBO in "In één oogopslag"
  (staan in de hero, Contact en Opleiding) en de inleiding van Ervaring
  (herhaalde Werk). Regel: elk gegeven staat één keer op de site, buiten de
  samenvatting bovenaan. "In één oogopslag" had toen zes vakjes in drie
  kolommen, "Wat me drijft" drie kaarten.
  Sinds nov 2026 heeft "In één oogopslag" nog vier vakjes op één rij (Opleiding,
  Leiderschap, Masterproef, Talen), onder 1080 px twee kolommen, op gsm één
  (Victors akkoord). Twee kolommen op gsm, met afbreken (`hyphens`), is geprobeerd
  en afgewezen: op Victors iPhone brak Safari bijna elke regel af ("He-rentals",
  "Mislei-ding") en waren de kolommen te smal om vlot te lezen. Chromium brak er
  veel minder af, dus dat was hier niet te zien. Victor vroeg of het blok nog nodig was naast de compacte
  versie, want de site moest compacter. Het blijft: de compacte versie zit achter
  een link en de meeste bezoekers klikken die nooit, dus voor wie scant is dit de
  enige samenvatting; het nam op de pc maar 4 % van de pagina in. Weg zijn Huidige
  rol (stond al in de regel onder de naam) en Sterk in (een claim zonder bewijs).
  Resultaat: op de pc van 429 naar 306 px, op een iPhone 13 van 988 naar 670 px.
  Daarna kwam er bij Ervaring en Over mij toch weer een korte inleiding (Victors
  vraag, nov 2026): zonder stond de ondertitel er alleen naast de grote titel,
  en dat oogde leeg. Elk hoofdstuk heeft nu **titel, ondertitel en een korte
  inleiding**. Die inleiding herhaalt niets uit het hoofdstuk zelf: ze zegt
  waarover het gaat of legt een verband (bij Ervaring: communicatie, content en
  organisatie, en het contact met mensen; bij Over mij: waarom er zoveel foto's
  op de site staan). De intro van Ervaring ging eerst over werk rond kinderen en
  jongeren; op de review van nov 2026 (B6) is ze verbreed, want Victor zoekt
  ook buiten de sociaal-culturele sector (zijn akkoord). KSA (een
  label in plaats van een ondertitel) en Contact (een eigen slot) wijken af.

- **Lint onder Contact** (nov 2026, Victors vraag): een lopende band met
  "Laten we samenwerken" sluit de site af, in het palet van Contact. Uit vier
  voorstellen koos Victor A (golvende band in het accent, naar de TextLoop van
  React Bits). Niet gekozen: B (twee gekruiste banden in tegengestelde
  richting), C (grote lijnletters zonder band) en D (smalle rechte naad met
  lijnen). Dit is een bewuste uitzondering op "weinig beweging": de enige
  animatie die vanzelf blijft lopen. Daarom traag (38 px/s), stil bij hover en
  bij minder beweging, en enkel actief in beeld.
  Tussen de herhalingen staat sinds dec 2026 een pil, dezelfde vorm als het
  portret naast de naam (Victors keuze D). Het sterretje (✦) dat er eerst stond,
  deed hem te hard aan AI denken. Niet gekozen: A, B en C in een eerste ronde, E
  (een sikkel) en F (een pijl).

- **Showreel, "Ritme"** (dec 2026, Victors vraag naar aanleiding van een reel
  waarin twee AI-modellen een showreel in code maakten: "zoveel websites hebben zo'n
  leuke animatie"). Uit drie voorstellen in een proefbank (video's op pc en gsm)
  koos Victor A: een raster van punten dat per hoofdstuk een vorm aanneemt die iets
  betekent, met de tekst links. Niet gekozen: B "Filmrol" (een strook kleinbeeldfilm
  met de foto van elk hoofdstuk, korrel en een lichtlek) en C "Drukproef" (het cv
  regel per regel getypt, met een stempel per hoofdstuk, op het einde het hele vel).
  De eerste versie duurde 26 s en overliep elk hoofdstuk met titel en zin; Victor
  wou "meer tempo, pit en ritme" en "geen hele recap, daar is de compacte versie
  voor, gewoon bam bam bam even inleiden". Nu 8 s: de naam, drie werkwoorden op
  drie slagen (elk een cirkel erbij), vijf snedes met één woord (Gekkoo, UAntwerpen,
  Onderzoek, Fotografie, KSA) en het slot "Laten we samenwerken" met de knoppen.
  Bij de masterproef stond eerst "Misleiding" (naar de titel), maar los klonk dat
  alsof Victor goed is in misleiden; nu "Onderzoek", in het Engels "Research"
  (Victors vraag, dec 2026).
  Speelt enkel als je hem opent, via een tweede stille tekstlink naast "Weinig
  tijd?" (geen derde knop). Altijd donker, zoals de hero.
- **Showreel: afstudeerhoed en kampvuur** (dec 2026, Victors vraag: "de graphics
  voor de drie diploma's (drie random staafjes) en een grafiek voor KSA passen niet
  super"). Bij opleiding stonden drie vensterbogen van Antwerpen-Centraal, die in een
  halve seconde als drie staafjes lazen; bij KSA groeiende kolommen, die als een
  grafiek lazen. Uit telkens drie voorstellen in de proefbank koos Victor de
  afstudeerhoed (met een kwastje dat nazwaait) en het kampvuur (drie flakkerende
  vlammen op gekruiste blokken, met vonken). Niet gekozen: de koepel van Centraal
  (in 0,55 s te veel details) en een diplomarol (las als een buis), een tent met vlag
  en een kompas. Een kring van mensen rond het vuur werd op dit raster een rij flesjes.
  Een vorm in de showreel moet in een halve seconde te lezen zijn, ook op de gsm.
- **Showreel: de lijn bij Onderzoek als stippellijn** (dec 2026, Victors vraag: de
  lijn door de grafiek "is wat out of place in vergelijking met alle puntjes"). Eerst
  een getekende streep van 2 px, het enige in de showreel dat geen punt was. Nu
  punten op gelijke afstand (één rastermaat), iets kleiner dan een vol rasterpunt,
  in de inktkleur zoals de streep, die zich in 0,3 s van links naar rechts trekken;
  langs de lijn blijft het raster leeg, zodat de stippen niet botsen met de wolk.
  Een lijn uit de rasterpunten zelf (in het accent) is geprobeerd: die verdween als
  trap in de wolk en las niet meer als lijn.
- **Glas ook voor het uitklapmenu en het instellingenpaneel** (Victors vraag,
  nov 2026), zoals de menubalk: de kleuren van de site schijnen erdoor.
- **Vel: "portfolio/cv" onder de naam** in plaats van "- CV" erachter, kleiner
  en gedempt, zodat de naam het eerst gelezen wordt.
- **De periode zonder werk** (sep 2025 tot mei 2026, bij Ervaring) staat er
  enkel ter informatie (Victors vraag): kleinere, gedempte tekst, minder
  ruimte en geen duur eronder, zodat ze niet leest als een functie.
- **Hero in halve vensters: variant D** (nov 2026): grote naam die de breedte
  vult, tekst eronder in twee kolommen. Niet gekozen: A naast elkaar, B grote
  naam met tekst op 8 kolommen, C naam zoals voorheen met tekst in twee
  kolommen, E tekstblok rechts onder de naam, F naam op één regel zonder pil.
- **Pauzeknop van het lint weggehaald** (Victors vraag): de richtlijn vraagt er
  een voor beweging langer dan 5 s, maar het lint staat al stil bij hover en bij
  minder beweging. Niet opnieuw voorstellen.
- **404**: enkel nog "Terug naar home" (de knop naar Contact is weg).
- **Carrousels draaien met het muiswiel** zolang de muis erin staat.
- **Taal in de instellingen** (nov 2026, Victors vraag): "Nederlands" en
  "English" bovenaan het instellingenpaneel; enkel licht/donker blijft los in
  de menubalk.
- **Compacte kaarten lager** (Victors vraag): minder lege ruimte onderaan, en de
  vervaagde vorige kaarten bovenaan komen meer tot hun recht. De hoekknoppen
  bewegen rustiger.
- **Favicon: V met de pil** (nov 2026, Victors keuze F uit zes richtingen): de
  V in de inktkleur met de pil uit de hero, gevuld met karmijn en goud. Niet
  gekozen: het oude "VVS" in de zonsverduistering, V in verloop, de sikkel,
  "VVS" in inkt, een V in de typemachineletter.
- **Taalniveaus: zes blokjes, variant B4** (nov 2026): de dunne lat met
  streepjes vond Victor saai. Uit zes voorstellen en vijf varianten op de zes
  blokjes koos hij B4: behaalde blokjes in een verloop van diep naar helder
  accent, de rest als omtrek. Niet gekozen: letterladder, stippen, het niveau
  groot, lat met label, trap, blokjes met niveaus, smalle reeks, per twee.
- **Knoppen: in rust zie je wat voor knop het is, bij hover kleurt hij** (dec 2026,
  Victors keuze A uit twee). Victor vond de knoppen willekeurig: de Grainient was
  de hover van elke knop en tegelijk de rust van de referentieknoppen, dus de
  hover van "Lees de masterproef" zag eruit als de promotorknop ernaast; de
  referenties werden bij hover bovendien vlakker (effen inkt) in plaats van rijker.
  Nu drie soorten in rust: de hoofdknop gevuld in de inktkleur (enkel hero en
  Contact), de gewone knop met een dunne rand in de inktkleur, en de referentie
  (de drie knoppen en "Toon citaat") met rand en tekst in het accent en het
  sterretje of aanhalingsteken. Bij hover golven ze allemaal. Twee hoogtes (44 en
  36 px), één tempo (in 0,14 s, uit 0,3 s). Niet gekozen (B): de Grainient enkel
  voor de referenties, ook in rust, en een rustige hover voor de rest; dan
  verdween de golf van bijna elke knop. Dit vervangt "Referentieknoppen bij hover
  effen in de inktkleur" (nov 2026). Knoppen op een foto zijn glas; de knop op
  de foto van de masterproef houdt bij hover zijn helderder glas (Victors eerdere
  vraag).
- **Gevulde knoppen enkel in de hero en bij Contact** (dec 2026, Victors vraag):
  een gevulde `.btn` neemt de inktkleur, en die is in de lichte versie bijna
  zwart. In de hero en bij Contact blijft het palet altijd donker, dus daar is de
  vulling licht. "Lees de masterproef" en "Download het volledige document" in het
  voorproefvenster waren de enige zwarte knoppen in licht; ze zijn nu `.btn-line`,
  zoals elke andere knop in een sectie.
- **Pijltje van de masterproef onder de kaart** (dec 2026, Victors vraag): het
  pijltje dat naar beneden wijst, stond in de knop "Bekijk de masterproef" en las
  daar als deel van het label. Nu staat het los, in het midden net onder de kaart:
  zo wijst het aan dat de kaart openklapt, en een klik erop klapt ze ook open. De
  knop blijft. Geen beweging in rust (enkel het lint loopt vanzelf).
- **Compacte kaarten draaien ook bij een klik op de kaart zelf**, per helft
  (links naar links, rechts naar rechts). De rondjes rechtsboven zijn glas.
- **Intro vloeiender** (nov 2026, Victors vraag: "actie A, dan B, dan C"): de
  intro startte al als het vel half weg was, en de stappen overlapten. Sinds dec
  2026 vervangen door de Drukproef (zie hieronder).
- **Intro "Drukproef", zonder vel** (dec 2026, Victors keuze B uit vier
  voorstellen in een proefbank): veel bezoekers vonden de opening te traag. Het
  vel papier typte zo'n 3,8 s, wachtte op een veeg of klik, en daarna volgde nog
  1,45 s intro. Nu wordt de naam meteen op zijn eigen plaats in de hero getypt,
  in Special Elite met een wagentje eronder; daarna zet elke letter zich van
  links naar rechts om naar de letter van de site, en komt de rest van de pagina
  scherp (foto, pil, tekst, menubalk, secties). Zo'n 3,5 s vanaf de eerste
  letter (eerst 2,6 s, zie hieronder), en elke klik, tik, toets of scroll slaat de rest over. Geen intro bij
  minder beweging, in de compacte weergave, bij een herbezoek in dezelfde sessie
  of bij een link naar een sectie. Daarmee vielen ook de keuze licht/donker op
  het vel en het pijltje weg; licht/donker staat in de menubalk. Niet gekozen:
  A "Aanslag" (typen op de plaats, de pagina komt in een lichte trap omhoog),
  C "Landen" (groot getypt in het midden, de naam krimpt naar zijn plaats) en
  D "Ontwikkelen" (alles verschijnt tegelijk uit het donker, als een foto in het
  bad). Het vel papier niet opnieuw voorstellen, tenzij Victor erom vraagt.
  Tweede ronde (Victors feedback: "rushed, net iets te snel op elkaar"): de eerste
  versie typte sneller dan een typemachine, liet geen moment om de naam te lezen,
  zette alle letters om in één flits en liet zeven delen binnen 0,3 s beginnen.
  Nu drie bewegingen met elk hun tempo (typen, korte rust, omzetten) en daarna
  een volgorde die de blik volgt: foto, pil, tekst van boven naar onder, menubalk
  en rest. Eén zachte uitloop voor alles. Zo'n 3,5 s; alles wat telt, staat er na
  2,6 s, en overslaan kan altijd.
- **Intro en typemachineletters weg** (dec 2026, Victors vraag: "De typewriter
  letters intro en hover over de naam mogen weg"): de Drukproef hierboven en de
  aanslag van de typemachine bij hover over de naam zijn verwijderd. De pagina staat
  er meteen, de naam is gewone tekst in de inktkleur, Special Elite is niet meer
  nodig. De typemachine niet opnieuw voorstellen als intro of als effect op de naam,
  tenzij Victor erom vraagt.
- **Opening "Ontwikkelen"** (24 dec 2026, Victors vraag: "iets heel kort, heel strak, heel stijlvol,
  maar toch op zijn minst iets"): een bewuste uitzondering op "niets beweegt uit zichzelf". De
  herofoto komt in 0,9 s uit het donker zoals een afdruk in het bad, de naam stelt scherp (van wazig,
  zonder te verschuiven, want de pil wordt op de letters gemeten) en de tekst ernaast komt 6 px omhoog
  in leesvolgorde. Klaar na 0,9 s, leesbaar vanaf de eerste tienden. Eén keer per bezoek
  (`cv-intro` in sessionStorage), niet bij minder beweging, een link naar een sectie of een gedeelde
  weergave. Het is de vierde opening na de Drukproef, de showreel en het vel papier: die waren te lang.
- **De portfolio krijgt een eigen pagina** (21 dec 2026, Victors vraag en akkoord op een
  voorbeeld): de draaiende ring onderaan Portfolio vond hij verouderd en "niet logisch om
  op die manier documenten weer te geven", terwijl de hub wel soepel opent. Ze toonde één
  stuk tegelijk, sneed posters bij en zei niet wat er te lezen viel. Nu `portfolio/`,
  met dezelfde opening als de hub, in het palet van Portfolio: het ontwerpwerk groot en
  op zijn eigen verhouding, de papers en presentaties als lijst (titelpagina, soort, titel
  en één zin), en de paper over Trump als uitgewerkte case met doel, aanpak en resultaat
  uit zijn eigen abstract. Dezelfde vorm dient later voor werk van Gekkoo en KSA. Dit lost
  ook D7 op (visueel werk apart van papers). Stel de ring of een andere carrousel voor
  documenten niet opnieuw voor. De fotogalerij blijft een carrousel: foto's bekijk je,
  documenten zoek je.
- **Terug naar het cv in de menubalk van hub en portfolio** (23 dec 2026, Victors vraag;
  hij liet de keuze aan mij): een knop "← Mijn cv" zoals de taalkeuze, niet de tekstlink
  "← Terug naar cv", want een kader leest meteen als iets om op te klikken. De naam linkte
  al naar het cv, maar dat ziet niet iedereen.
- **Het downloadknopje beweegt zoals de rest van de menubalk** (24 dec 2026, Victors vraag): bij
  hover zakt het pijltje, bij een klik valt het in het bakje, dat even meeveert, en schuift er een
  nieuw pijltje van boven in (0,62 s).
  "Naar boven" (cv en hub) vervaagt bij een klik meteen en komt pas terug als je weer naar beneden
  scrolt. Een pijltje dat omhoog wegvloog, vond Victor stroef en te veel (afgewezen).
- **Eén regelset voor knoppen en pijltjes** (24 dec 2026, Victors vraag om gelijk te trekken): (1) een
  pijltje in een link of knop schuift bij hover 2 px in zijn richting (eerst 2 of 3 px, en op de hub en
  de portfolio deden "Ook gemaakt →", "↓" en "Open in een nieuw tabblad ↗" niets); (2) elke knop veert
  bij indrukken 3 % in, ook het kruisje van de lichtbak en de knoppen in de balk van hub en portfolio;
  (3) een sluitknop toont bij hover een helderdere rand (het kruisje van de lichtbak deed niets).
  (4) de focusring (Tab) staat overal 3 px van de knop (eerst 0 tot 6 px), behalve waar een vak hem
  zou wegknippen: de achterkant van een compacte kaart (4 px) en de bladen in het venster van de portfolio (−3 px).
  De pijltjes bij de citaten en in de lichtbak schuiven bij hover 2 px in hun richting, zoals op de
  compacte kaarten. Verder krijgt niets een eigen beweging: elke knop veert al bij indrukken, en meer
  zou de site druk maken.
- **Naar boven tijdens het uitglijden** (24 dec 2026, Victors vraag): op een iPhone stopt een tik
  tijdens het uitglijden van de pagina enkel het scrollen, zonder klik. De knop reageert daarom ook
  op het loslaten van de vinger (cv en hub).
- **LinkedIn op gsm in hetzelfde tabblad** (24 dec 2026, op Victors iPhone gezien): met een nieuw
  tabblad nam de app de link over en bleef er een leeg tabblad achter. Op de pc blijft het nieuwe tabblad.
- **Het portret als afdruk** (24 dec 2026, Victors vraag: groter bekijken, maar geen foto over het
  hele scherm): een klik op de pil laat het portret uit de pil groeien tot een vierkante afdruk op
  fotopapier (lichte rand, onderaan breder, met de naam), die 2° scheef landt bij de naam, een
  knipoog naar zijn analoge fotografie. Een klik, Escape of scrollen laat het terugkrimpen. Hoogstens
  300 px: het portret is 400 px groot. Kaart en foto veranderen van maat in plaats van te schalen
  (eerst plette scale(x, y) het hoofd bij het terugkrimpen), en de naam verdwijnt meteen bij het sluiten. De foto
  gaat onderweg naar de uitsnede van de pil, anders sprong ze bij de wissel naar beneden. Ze staat op de
  pagina, niet op het scherm, zodat ze ook bij snel scrollen in de pil landt. Geen plaats of jaartal onder de foto: die zijn niet gekend.
- **Bladeren in de lichtbak** (24 dec 2026, Victors vraag): een geopende foto uit de fotogalerij
  heeft links en rechts een stil pijltje (op gsm onderaan, naast het bijschrift), en volgt ook de
  pijltoetsen en een veeg. De lijst loopt rond. De diploma's openen zonder pijltjes. Bij het bladeren schuift de foto 12 px weg en
  vervaagt (0,14 s), en de volgende komt pas als ze geladen is van de andere kant in (0,3 s): een
  harde wissel oogde hakkelig (Victors vraag).
- **Geen knop om het gsm-nummer te kopiëren** (24 dec 2026): een dag geprobeerd, eerst rechts
  en dan links van het nummer, en op Victors vraag weer weggehaald.
- **Vier onderdelen uit React Bits** (23 dec 2026, Victors keuze na een demo op de site): de
  schakelaars rekken en veren (SquishSwitch), het vlak van de taalkeuze glijdt (RubberSegment),
  bij "Kopieer adres" tekent zich een vinkje (StatusMark) en de icoonknoppen van de menubalk
  krijgen een label in glas (WarmTooltip). Alles antwoordt op een klik of een hover. Nagebouwd
  zonder React of bibliotheek. Niet gekozen: een geleidelijke vervaging onder de menubalk
  (GradualBlur, vier lagen vervaging, zwaar bij scrollen op een iPhone). Bij het doorlopen
  afgewezen omdat ze vanzelf bewegen of om aandacht vragen: de achtergronden, cursoreffecten,
  SpotlightCard, Counter, StarBorder, BorderGlow, Magnet en de 3D-onderdelen.
- **Glas, variant B** (23 dec 2026, Victors keuze uit vier in een demo op de echte site): `--glas`
  vervaagt 14 px in plaats van 20 en verzadigt 2,4 in plaats van 2,1, de menubalk heeft een tint
  van 40 % in plaats van 48. Je herkent de vormen achter het glas, de tekst blijft leesbaar. Alle
  glas volgt: menu's, vensters, het briefje, de zwevende knoppen en de vier knoppen die nog een
  eigen, eenvoudiger recept hadden (masterproef, compacte kaarten, venster op de portfolio,
  showreel). Afgewezen: echt "liquid glass" met breking en kleurschifting (een svg-filter, dat
  enkel Chromium kent, dus niet op de iPhone, en zwaar bij het scrollen) en een glasrand op elk
  element (las in licht als een wit kader). A, C en D (helderder, met lijn, doorzichtiger en
  zachter) waren de andere varianten.
- **Hub en portfolio verwijzen naar elkaar** (23 dec 2026, Victors vraag en akkoord op een
  voorbeeld): op de pc een tweede knop in de menubalk, op gsm een link onder de inleiding.
  Een vijfde knop in de balk op gsm duwde het zonnetje uit beeld.
- **Fotogalerij als contactblad** (23 dec 2026, Victors keuze A uit drie): de
  lenticulaire carrousel oogte als een glimmend speelkaartje naast de rustige rest, en
  sneed alle 37 foto's bij tot dezelfde staande kaart, terwijl 19 ervan liggend zijn.
  Nu rijen van gelijke hoogte, elke foto op haar eigen verhouding, drie rijen en een knop
  voor de rest. Niet gekozen: B, een filmstrook met bijschriften (bleef een carrousel), en
  C, één grote foto met miniaturen (zwaar, en de miniaturen te klein op gsm). Dit vervangt
  de regel hierboven dat de fotogalerij een carrousel blijft.
  Sinds 24 dec 2026 (Victors vraag) loopt elke rij tot de rechterrand, bij eender hoeveel
  foto's: de rijen worden samen verdeeld in plaats van een voor een. Eerst bleef de laatste
  foto soms alleen staan. Naast "Toon alle 37 foto's" staat "Galerij sluiten", die je
  terugbrengt naar de kop van de galerij. Sluiten is één beweging van 0,56 s (Victor vond de
  eerste versie stroef): de foto's vervagen en schuiven omhoog, wat eronder staat glijdt
  rechtstreeks naar zijn plaats en de achtergrond verkleurt mee. Eerst scrolde de pagina door
  alle foto's naar boven, stond ze even stil, en viel de galerij dan in 0,1 s dicht.
- **Groepswerk staat erbij** (21 dec 2026, Victors vraag: "een kleine info-pill-achtig-iets"):
  een label met twee figuurtjes en "Groepswerk", naast de soort van het stuk en in het
  venster. In de vorm van een trefwoord (hoeken `--r-xs`, rand in het accent), geen volle
  pil, zonder hover: het is een label en geen knop. Bij De Kokerjuffer, de twee stukken van
  Struddy, De communicatiestrateeg en VR in fashion. De andere stukken zijn geen
  groepswerk (Victor bevestigde dat voor de pH-infographic, de brochure, Persona van een
  mediagebruiker en Permanently Online). De namen van de medestudenten staan
  bewust niet op de pagina.
- **De showreel is een stuk in de portfolio** (21 dec 2026, Victors akkoord): schrappen
  vond hij jammer, en een losse knop zou niemand aanklikken. In de portfolio klikken
  mensen wel, omdat ze werk willen zien, en de link `?stuk=showreel` kan mee met een
  sollicitatie. Sinds diezelfde dag staat hij op
  `portfolio/`, als eerste stuk. De twee punten hieronder beschrijven hoe het eerder was.
- **De showreel was de intro** (dec 2026, Victors vraag): eerst stond ze enkel achter
  een link in de hero, maar Victor bedoelde ze als intro die bij het laden speelt,
  zoals de typemachine. Nu speelt ze bij het eerste bezoek in een sessie vanzelf en
  gaat ze na het slotbeeld over in de site. De link om ze opnieuw te zien is sinds
  dec 2026 weg (Victors vraag).
  Eenmaal per sessie, zoals de Drukproef: bij elke herlaadbeurt 8 s wachten zou
  storen. Met "Overslaan" naast het kruisje, want wie dit niet kent, moet zien dat
  het mag.
- **Overgang van de intro naar de site: "Eclips"** (dec 2026, Victors vraag: "mooier,
  stijlvoller en soepeler"): eerst bleef het slot met knoppen 1,4 s staan en vaagde
  de showreel in 0,2 s weg, waarna de lichte site plots in beeld sprong. Nu opent de
  site als een zonsverduistering die openbreekt: een cirkel met een zachte rand
  groeit vanuit de zon in de foto van de hero (1,6 s, zacht in en uit), dezelfde
  beweging als de wissel tussen licht en donker. Het raster van punten vervaagt mee
  en de hero zakt in de volgorde van de blik op zijn plaats. Als intro geen slot met
  knoppen meer: "Laten we samenwerken" staat er nog even, en dan opent de site.
- **Mailkeuze** (nov 2026, Victors vraag): mailto opende op zijn pc Edge. Elke
  mailto-link opent nu een klein menu (Gmail, Outlook, eigen mailprogramma,
  adres kopiëren) in de kleuren van zijn hoofdstuk.
- **Contact, eerste zin**: "Ik sta open voor vragen, projecten en een
  vrijblijvende kennismaking." De vraagzin met twee keer "of" ging eruit
  (Victors vraag); een vraagfragment stond ook al bij de weggevers in
  SCHRIJFSTIJL.md.
- **KSA: Webdesigner staat bovenaan** (Victors vraag, nov 2026), voor
  Hoofdleider en Leider, ook in de drie PDF's. Leider blijft net onder
  Hoofdleider, want die tekst verwijst ernaar ("Naast het hoofdleiderschap").
  De ATS-PDF kreeg daarvoor 1 mm minder bladmarge boven en onder: het blok
  Hoofdleider breekt niet over twee bladen en duwde anders een regel naar blad 3.
- **"En verder nog"** (Koffie · Bijleren · Films · Tijd met vrienden · Natuur)
  onder "Wat me drijft" is weg (Victors vraag, nov 2026).
- **Referentieknoppen vallen op** (nov 2026, Victors vraag): de drie knoppen
  met `data-ref` dragen het korrelige verloop van hun hoofdstuk al in rust, met
  de tekst in de grondkleur; bij hover gaat het drijven. Zo springen ze eruit
  naast de gewone knoppen "Bekijk diploma".
- **"Weinig tijd? Lees de compacte versie"** (nov 2026, Victors vraag): een
  stille tekstlink onder de knop in de hero, geen extra knop, zodat die
  haar gewicht houdt. Zelfde werking als de schakelaar in de instellingen.
- **Het briefje bij de downloadknop** (22 dec 2026, Victors vraag om een melding die opvalt
  bij het eerste bezoek; zijn keuze A uit drie): "Geen tijd om te scrollen? Mijn cv past ook
  op twee pagina’s, in een gewone pdf." met een echte knop, op glas zoals elk menu. Niet
  gekozen: B "Druppel" (het pilletje uit het logo valt uit het icoon en rolt open tot een
  gekleurde pil) en C "Twee bladen" (de twee pagina’s van het cv waaieren uit de menubalk).
  Het komt één keer en blijft 15 s in beeld, wat iemand ook scrolt of aanklikt (Victors
  vraag, zelfde dag: eerst ging het weg met de hero, op gsm dus na één veeg). Maak het
  sluiten nooit meer afhankelijk van scrollen. Het vouwt op elk scherm uit het icoon in de
  menubalk. Op gsm schoof het eerst van onderen in, in de hoeken van het scherm: zijn hoeken
  van 10 px vloekten daar met de ronde hoeken van Victors iPhone. Een gemiddelde van alle
  gsm’s, zijn eigen voorstel, zou op elk toestel een beetje fout blijven (een pagina kan die
  hoeken niet uitlezen) en buiten de hoekenschaal vallen. Onder de menubalk raakt het geen
  hoek van het scherm en is het gelijk aan het instellingenpaneel op die plek.
- **Eén knop in de hero** (22 dec 2026, Victors vraag): "Download/print CV" is er weg, want
  met het briefje en het icoon in de menubalk erbij was het te veel. "Bekijk mijn portfolio"
  bleef en is nu de gevulde knop, met de link naar de compacte versie eronder: zonder knop
  had de hero geen duidelijke volgende stap. Het cv staat op gsm sinds dezelfde dag ook als
  icoon in de menubalk (Victors akkoord), en in de instellingen en bij Contact. Zet er geen
  tweede knop naast.
- **Over mij: tools gelijk met de talen** (dec 2026, Victors vraag): naast elkaar eindigen de
  twee kolommen op dezelfde lijn, de laatste tool op de hoogte van de blokjes van Frans. Is de
  linkse kolom de langste, dan zakken de tools; is het de rechtse, dan krijgen de drie talen
  elk evenveel extra lucht. Tussen vaardigheden en tools blijft minstens 32 px.
- **Tools als lijst met lijnen, ook op de pc** (24 dec 2026, Victors akkoord op een voorbeeld):
  twee kolommen zoals de vaardigheden erboven. Eerst waren het vakjes van ongelijke breedte op
  twee rafelige rijen, met een gat erboven. Op gsm stond ze al zo. In de PDF's blijven het
  vakjes op drie volle rijen (zie hieronder): voor een lijst is de zijkolom te vol.
- **Correcte informatie als drijfveer** (dec 2026, Victors vraag): de interesse
  achter het onderwerp van de masterproef (correct geïnformeerd zijn,
  misinformatie herkennen en tegengaan) staat als vierde kaart onder "Wat me
  drijft" en als slotzin bij de inleiding van de masterproef. "Wat me drijft" heeft
  daardoor vier kaarten: op de pc naast elkaar, tot 1180 px twee keer twee, op gsm
  onder elkaar. In de PDF's staat ze als zin in het profiel.
- **Tools in de PDF's op drie volle rijen** (dec 2026, Victors vraag): eerst vielen
  Microsoft 365 en "Markdown & documentatie" elk alleen op een eigen rij. Met de
  labels iets kleiner (7,2 pt, 1,5 mm opvulling, 1 mm ertussen) en een andere
  volgorde (Canva, Lightroom, Google Analytics / DaVinci Resolve, Microsoft 365,
  SPSS / Qualtrics, Markdown) passen ze op drie rijen, met minstens 6 px speling
  in beide talen. Een indeling per soort (beeld, data, kantoor) paste niet.
- **ATS-versie in de huidige stijl** (dec 2026, Victors vraag): ze stond nog in het
  felle rood, de systeemletter en met de ronde pil van de vorige versie (v1). Nu de
  naam en de koppen in Big Shoulders, de tekst in Familjen Grotesk, de inkt en
  grijstinten van het verzorgde cv, het goud van de hero als enige accent, en
  afgeronde rechthoeken. De opbouw bleef: één kolom, geen tabellen, kleine
  letterspatiëring, de naam zonder text-transform.
- **Kop van de PDF's** (dec 2026, na feedback van een vriend op het cv): eerst
  stond het profiel in de kop rechts van de naam en de contactgegevens klein onder
  de rol, met certificaten en kerngebieden als kandidaten om te verhuizen. Victor
  vond de oude opmaak mooier en koos een middenweg ("versie 1"): de layout van
  voor de feedback blijft (contactgegevens rechts in de kop, het profiel bovenaan
  de hoofdkolom, "· Fondsenwerver bij Gekkoo" in het goud naast de rol), met enkel
  de tekstpunten: "expertise in media" in plaats van "in communicatie" (dubbel
  naast communicatiewetenschapper), de zin over correcte informatie, LinkedIn weg,
  regio en beschikbaarheid op twee regels (eerst brak "2027" alleen af). Het blok
  rechts is even hoog als de naam en daardoor groter (ongeveer 11,6 pt in plaats van
  8,3 pt; Victor: het is belangrijke informatie): een script kiest de lettergrootte
  zodat de eerste regel op de hoofdletters van "VICTOR" begint en de laatste op de
  onderlijn van "VAN SANDE" staat. Afgewezen: het profiel in de kop, het
  profiel over de volle breedte bovenaan, KSA naar blad 1, en "Wat me drijft" op
  het cv (Victor: irrelevant voor recruiters; de site draagt de persoonlijkheid).
  Ook getoond en niet gekozen: certificaten ruilen voor stages (EHBO en
  Eventhulpverlener passen bij eventcoördinator).
- **Paginanummers in de PDF's** (dec 2026, Victors vraag): rechts in de kop van
  blad 2 stond "Curriculum vitae · blad 2"; dat is weg. Onderaan elk blad staat
  nu gecentreerd in de ondermarge "1 / 2" en "2 / 2" (`.pnr`): het nummer in Big
  Shoulders in de zachte inktkleur, "/ 2" lichter. Enkel in de twee gestileerde
  PDF's, niet in de ATS-versie.
- **"Engagement" in plaats van "Vrijwilligerswerk"** (dec 2026, Victors vraag): de
  kop boven KSA in de twee gestileerde PDF's (Engels "Community involvement").
  "Vrijwilligerswerk" zei enkel dat het onbetaald was, niet wat het was. Afgewezen:
  "Leiderschap" (de rol van webdesigner valt er niet onder, Victor), "Bijkomende
  ervaring" en "Nevenactiviteiten" (lezen als een restcategorie). De regel eronder
  werd "jeugdbeweging · 10+ jaar", zonder het dubbele "engagement". De ATS-versie
  houdt "Vrijwilligerswerk": een ATS herkent die standaardkop.
- **De duur bij een periode in het accent** (dec 2026, Victors vraag): "3 mnd",
  "7 jaar" en zo onder elke datum (`.row-dur`) staan in het accent van hun
  hoofdstuk in plaats van gedempt grijs. Elk accent haalt minstens 4,6 op 1, ook in
  licht, dus zonder de opacity van eerst.
- **Cijfers van de masterproef** (dec 2026, Victors vraag): "241 respondenten" en
  "18–65 jaar" zeiden niets over de resultaten. In het opengeklapte deel staan nu
  eerst vier resultaten (33 % verklaarde variantie, r = −.54, 4,5/5 en 4,2/5 uit de
  bijkomende stellingen) en daarna de steekproef als context; wie openklapt, wil
  meer weten, dus zes cijfers mogen. De dichte strook toont 33 % en 241. Op gsm
  staat elk cijfer op een eigen regel met het label ernaast.
- **Geen keuze tussen volledig en compact op het vel** (dec 2026): uit vier
  voorstellen koos Victor eerst twee knopjes in blinddruk onder "portfolio/cv"
  (het gekozene ingedrukt, het andere erop), en liet ze na het inbouwen weer
  weghalen. Het vel zelf is sinds dec 2026 weg (Drukproef, hierboven).
  Niet gekozen waren getypte aankruisvakjes, een ezelsoor en een afscheurstrook.
  De compacte versie blijft bereikbaar via "Weinig tijd?" in de hero en de
  instellingen. Niet opnieuw voorstellen, tenzij Victor er zelf om vraagt.
- **"Bekijk de volledige versie"** (dec 2026, Victors vraag): de weg terug uit de
  compacte weergave, als dezelfde stille tekstlink, naast de teller onder de
  stapel (met een dun streepje ertussen), zodat ze op elke kaart te vinden is. Op
  de laatste kaart neemt de footer de plaats van de teller in; daar staat ze als
  derde regel. Ze opent de site bovenaan, zonder de lange scroll terug.
- **Foto in de hero** staat op `object-position: 50% 64%`: de sikkel zit onder
  het midden van de foto. De hele zon past niet in het kader op de pc zonder in
  te zoomen (Victor wil geen kwaliteitsverlies) of het kader hoger te maken.

- **De printer met het bonnetje** (nov 2026) is op Victors vraag uit de site
  gehaald: de site eindigt met Contact. Na de review (E2) is ook de code weg;
  terughalen kan enkel nog uit de geschiedenis van git.

- **De hub in Portfolio** (dec 2026, Victors vraag: "ergens waar het past zonder
  veel plek in te nemen, maar in zijn kracht", en iets dat zijn digitale en
  creatieve vaardigheden en uiteenlopende interesses toont): eerst een regel onder
  de galerij met ontwerpwerk, in dezelfde vorm (titel, een zin met vijf projecten
  uit verschillende domeinen en een waaier van zes apps). Een link naar een andere
  site, dus een pijltje ↗ in plaats van de chevron, en een nieuw tabblad. Geen eigen
  sectie: dat zou meer plaats vragen dan Portfolio zelf.
  In de compacte weergave staat ze als rondje rechtsboven op de kaart Portfolio
  ("Al mijn sites en apps", een raster van vier vakjes), zoals de cv en de mail.
- **Portfolio in twee luiken** (dec 2026, Victors keuze A uit drie, "iets kleiner
  en minder ruimte innemend"): de twee regels met een kleine waaier waren
  uitgegroeid. Het patroon was bedoeld voor één verborgen extraatje en droeg nu al
  het werk (13 stukken en 12 apps) achter kaartjes van 64 px. Nu twee kaarten naast
  elkaar (`.luiken`, `.luik`): bovenaan een waaier van vijf stukken op een vlak in
  het accent, eronder het aantal in de titelletter, een korte titel en een zin.
  Sinds 21 dec 2026 zijn beide een link naar een eigen pagina (`portfolio/` en `hub/`);
  de rest van dit punt beschrijft hoe het daarvoor was.
  Links klapt de galerij open (ze blijft ingeklapt, zoals in D4 beslist), rechts de
  hub (↗). De `<details>` loopt over beide kolommen, zodat de galerij de volle
  breedte houdt; de hubkaart ligt in kolom 2 ernaast, en main.js houdt beide even
  hoog (anders viel een hogere hubkaart over de geopende galerij). Onder 900 px
  staan ze onder elkaar, op halve vensters overlappen de stukken meer. Het aantal
  staat in `.luik-n` in `index.html`, niet meer in de zin: wie een stuk of een app
  toevoegt, past dat getal aan. Niet gekozen: "Drie stapels" (Beeld, Woord, Code,
  elk met een raster met titels, wat ook D7 had afgehandeld) en een "Inhoudstafel"
  (drie kolommen met alle titels en een voorbeeld bij hover; staat open, botst
  met D4). De fotogalerij bij Over mij houdt de oude regel.
- **Naar boven en terug naar het cv** (21 dec 2026, Victors vraag: "duidelijk maar
  stijlvol", "niet te hard storen"). Op het cv en de hub verschijnt rechtsonder een
  knop "Naar boven" zodra je anderhalve schermhoogte gescrold bent; op de hub staat
  links ook altijd "Terug naar mijn cv". Hoeken van een
  zwevende knop (`--r-m`), geen volledig ronde pil (de hoekenschaal). Later die dag
  vond Victor dat hij niet opviel: hij was maar 7 % dieper dan de achtergrond. Nu
  **donker glas in de volle toon van het hoofdstuk** met lichte tekst en een licht
  pijltje, in de donkere versie omgekeerd een lichtere toon; het vervaagt en kleurt wat
  eronder ligt zoals de menubalk. De toon volgt de achtergrond in beeld. Op de hub idem. Op gsm staan beide knoppen
  er sinds 24 dec 2026 niet meer: daar is de balk onderaan (zie "Gsm").
- **"Opleidingen" in het meervoud** (21 dec 2026, Victors vraag: hij heeft er drie).
  De sectietitel, het menu, de compacte weergave, de showreel en de kop in de PDF's
  (ook de ATS-versie). Het label "Opleiding" in "In één oogopslag" blijft enkelvoud,
  net als "Ervaring" ernaast: daar is het een soort, geen titel. Engels blijft
  "Education".
- **Gebruiksgemak** (21 dec 2026, Victors keuze uit vijf ideeën: 1, 3 en 4).
  (1) "CV (PDF)" in de menubalk, enkel boven 1080 px, even hoog en met dezelfde rand
  als de knoppen ernaast; het pijltje kleurt mee met het hoofdstuk, zoals het
  zonnetje. Op gsm staat het cv al in de instellingen en in de hero. (3) Op de twee
  demo's van de hub een weg terug, "← Alle projecten": op de slaaptracker een vaste
  pil linksonder zoals op de hub, in de kleuren van de demo; op de masterproef een
  link boven de kopregel, in de stijl van het rapport (een vaste pil lag daar over
  de cijfers). (4) Wie de website afdrukt, krijgt bovenaan de link naar het
  eigenlijke cv, en geen knoppen, panelen, galerijen of lint; de cijfers tonen het
  eindgetal. Het verzorgde cv blijft de PDF.
- **Paneel voor drukke blokken** (21 dec 2026, Victors keuze C uit drie, met de
  vraag om er een regel voor de hele site van te maken). Wordt een blok druk of
  onrustig (veel rijen met lijnen, trefwoorden en datums onder elkaar, of
  verschillende soorten inhoud naast elkaar), dan staat het op een zacht paneel:
  een donkerdere tint van de grondkleur van het hoofdstuk (in licht 5 % zwart, in
  donker 18 %, eerst 30: dat las bij Ervaring als zwart), nooit een tint van het accent (Victors regel, dec 2026: bij Over
  mij gaf 6 % roze in het mintgroen een grijsroze vlak dat er niet bij hoorde), hoeken `--r-l`, geen rand, en de
  bovenste en onderste lijn vallen weg (css `.paneel`, onderaan `style.css`). Zo
  leest het blok als één geheel en krijgt de rest lucht. Nu bij Ervaring (het blok
  van Gekkoo), Opleidingen (de drie diploma's, en sinds 23 dec 2026 de zes kerncijfers van de masterproef:
  Victor vroeg waarom de masterproef ontbrak. Eerst stond het hele opengeklapte deel op
  één paneel, maar dat ordende niets; hij koos A uit drie, enkel de cijfers, het drukste
  deel. Niet gekozen: B, de hele rechterkolom (te hoog en zwaar) en C, enkel de
  bevindingen (die hadden met hun lijnen al orde)) en Over mij (talen, vaardigheden en tools). KSA Herentals en
  Portfolio blijven zonder: die zijn rustig genoeg. In de compacte weergave en op
  de achterkant van de kaarten geen paneel, want de kaart is al een vlak. Niet
  gekozen: "Adem" (enkel meer witruimte tussen de rijen; te weinig verschil) en
  "Tijdlijn" (een verticale lijn met punten langs de rollen; voegde net meer
  lijnen toe).
- **Het cv als laatste op de hub** (21 dec 2026, Victors vraag: "mega irrelevant om eerst
  te zetten"): wie op de hub komt, kent het cv al, dus de hub opent nu met Orbit en Kwick
  Weather. De kaart van het cv sluit de lijst af als nummer 12, in de brede vorm (zo blijft
  het raster van twee kolommen vol), en begint met "Ook deze site maakte ik zelf." (zijn
  vraag: dat er duidelijk bij zetten).
- **De hub: vier projecten groot, de rest per drie** (24 dec 2026, Victors keuze A uit twee
  voorbeelden). Op een pc van 1440 × 900 ging de pagina van 6,6 naar 4,4 schermen. Eerst
  stonden dertien grote kaarten onder elkaar, per twee, met om de zoveel een brede. Nu
  openen Orbit, Kwick Weather, My True Colors en Aligno groot, en volgen de andere negen in
  een raster van drie, met een kleinere titel en uitleg. Geen enkele rij heeft een gat, ook
  niet na een filter of met een project erbij: main.js kiest hoeveel kaarten groot staan. Het
  cv blijft de laatste kaart, nu even groot als de rest. Tussen 761 en 900 px staat alles
  per twee, en sluit het cv over de volle breedte af. Niet gekozen: B, één groot project en
  twaalf in een raster (4 schermen).
- **De hub op dit domein** (dec 2026, Victors vraag: "geen twee aparte sites"). Uit
  drie voorstellen (uitklappen in Portfolio, een venster over de site, een eigen
  pagina op het domein) koos Victor de eigen pagina: `victorvansande.be/hub/`, met
  het merk linksboven als weg terug naar het cv. Taal en licht of donker lopen nu
  door tussen cv en hub. Het pijltje op de hubkaart werd daarom → in plaats van ↗
  (↗ staat voor een andere website), en de link opent niet meer in een nieuw tabblad.
  Op de hub zelf schoven de filters op brede schermen in het lege vlak links onder de
  inleiding, onderaan gelijk met de inhoudstafel (Victors opmerking: veel wit links
  onder); de streep onder de intro scheidt de kaarten. En "Open de app" staat bij twee
  kaarten naast elkaar op dezelfde hoogte.
- **Verbeteringen na een frisse blik** (21 dec 2026; Claude deed 18 voorstellen, Victor
  koos er acht: 3, 4, 5, 6, 7, 14, 15 en 16). Gebouwd: PDF's die machines goed lezen
  (kleinere letterafstand in de labels, getagd, tekst in de vijf presentaties die enkel
  uit beelden bestonden); de taal volgt een link (`?lang=en`) of de browser; tekst in de
  instellingen in de gewone in plaats van de gedempte tint en iets dichter glas (82 % in
  licht, 78 % in donker; eerst 74 en 72), zodat ze op elke foto 4,5:1 haalt; de voettekst
  houdt plaats vrij voor "Naar boven"; de hub volgt tekstgrootte, contrast en minder
  beweging van het cv; de intro speelde hoogstens één keer per maand (later die dag helemaal weg) en niet op een trage
  verbinding; deelbare links naar de compacte versie, een stuk uit de portfolio en een
  filter op de hub; assistenten mogen de site lezen als iemand erom vraagt; de overgang
  naar de hub. Hoe het werkt, staat in CLAUDE.md.
  Nog niet beslist: de teksten die in januari niet meer kloppen (zie CLAUDE.md), de
  bijschriften bij de portfolio, de volgorde van de projecten op de hub volgens de
  doelrollen, een knop "Bewaar contact", camera, lens en film bij de foto's, en een
  bijschrift met de volgende zonsverduistering. Eerst uitleg gevraagd: een automatische
  controle met kleinere bestanden bij elke push, een link per sollicitatie met
  bezoekcijfers zonder cookies, en een eigen mailadres op het domein. Bouw die niet
  zonder zijn akkoord.
- **Instellingen: een tandwiel** (dec 2026, Victors opmerking): het icoon met
  drie schuifjes leek op gsm te hard op het hamburgermenu ernaast (beide
  horizontale lijntjes), zodat hij soms het verkeerde aantikte. Een tandwiel
  (Lucide, ISC) leest meteen als instellingen.

- **Referenties** (nov 2026): geen eigen sectie, want die nam plaats in. In de
  plaats een knop bij de rol waar ze bij horen, die een venster opent in het
  palet van dat hoofdstuk (zie hoofdstuk 4). Eerst stond er een uitgecommentarieerd
  blok, maar dat was publiek leesbaar in de paginabron en Victor had er niet om
  gevraagd. Een referentie verandert nooit zonder zijn vraag.

### Gsm: zo kort mogelijk

24 dec 2026. Victor: "ik voel alsof het gewoon een PC-website is die toch maar op een
gsm-scherm gepropt is", en het was te veel scrollen. Hij koos "Zo kort mogelijk" uit vijf
versies in een proef op zijn iPhone. Tot 700 px breed ging de pagina van 21,6 naar 11,8
schermen (iPhone 13). Op de pc veranderde niets (vergeleken op vijf breedtes).

- **Eerst de kern, de rest na een tik.** Elke functie en opleiding is een rij met periode,
  titel en trefwoorden, met een pijltje zoals bij de fotogalerij. Stages en certificaten
  zitten achter één regel. De trefwoorden zijn daar gewone tekst met een punt ertussen:
  als vakjes naast een pijltje leken ze op knoppen.
- **Een balk onderaan met de vijf hoofdstukken**, onder de duim, in hetzelfde glas als de
  menubalk en met het hoofdstuk in beeld in zijn eigen accent. Ze vervangt het hamburgermenu
  én "Naar boven" (een tik op de naam brengt je ook bovenaan). Niet in de compacte weergave.
- **De hero past op één scherm**, tussen de twee balken (Victors vraag: "zoals de regel op
  pc"). Van de inleiding blijft de openingszin met wat hij zoekt, en de compacte versie staat
  als korte link naast de knop. Op lage schermen (iPhone SE) krimpt de naam mee met de hoogte,
  en de sikkel schuift omhoog zodat ze altijd achter de pil eindigt. Enkel bij tekst op 130 %
  loopt het kader door.
- **Talen, vaardigheden en tools achter drie tabjes**, in een vlak dat altijd even hoog
  blijft. Vaardigheden en tools zijn lijsten met lijnen, zoals op de pc. In de proef waren het
  losse vakjes van ongelijke breedte: "Vaardigheden blokjes zien er ook wat onafgewerkt uit".
- **Vegen** door de drie troeven en Wat me drijft. De volgende kaart steekt altijd uit.
- **Geen inleiding onder een hoofdstuktitel, en lagere foto's** (5 op 2). Lagere foto's waren
  eerder afgewezen; op gsm koos Victor ze nu zelf, want daar kost elke foto een half scherm.
- **Kleinere letters** (zie "Vaste maten"), maar de lopende tekst blijft 15 px.
- Niet gekozen in dezelfde proef: de middenweg zonder kortere openingen, een app met één
  hoofdstuk per scherm (de site is dan geen pagina meer, en zoeken of afdrukken lijdt
  daaronder), en de compacte kaarten als startpagina op gsm.
- **De hub en de portfolio volgen dezelfde aanpak** (24 dec 2026, Victor: "Vergeet de aparte
  portfolio paginas niet he"). De hub ging van 11,8 naar 2,4 schermen, de portfolio van 9,4
  naar 3 (iPhone 13).
  - Onderaan een balk met de drie pagina's: Cv, Portfolio, Sites en apps. Ze vervangt de twee
    zwevende knoppen, die op gsm telkens een stuk tekst bedekten, en ook "← cv" bovenaan en de
    link naar de andere pagina. De weg terug naar het cv blijft zo altijd in beeld.
  - Op de hub is elk project een rij met een klein beeld, de soort en de titel. De uitleg en de
    link klappen open na een tik. De inhoudslijst bovenaan viel weg: de rijen zijn er een.
  - Op de portfolio veeg je door het ontwerpwerk. Elk stuk staat er in zijn geheel op een vlak
    van dezelfde hoogte (nooit bijgesneden), zodat staande en liggende stukken samen een rustige
    rij vormen. De papers zijn korte rijen, en de zin over elk stuk staat in het venster. Van de
    uitgewerkte case klappen doel, aanpak en resultaat open.
- **Een liggende gsm krijgt dezelfde korte versie** (24 dec 2026, Victors akkoord op een voorstel
  uit de audit): eerst kreeg je er de pc-versie, 36 schermen van 390 px hoog, nu 18. De balken
  zijn er lager, de hero heeft de opbouw van de pc en de foto's zijn 7 op 2. Draai je je gsm, dan
  blijft in beeld wat je las.
- **De balk doet wat een app doet** (24 dec 2026, Victor: "zorg ervoor dat de menu gewoon altijd
  super werkt en niet schokkerig"). De knop kleurt op het moment dat je tikt, de andere pagina
  staat er meteen op haar plaats, en ga je terug naar waar je net was, dan sta je waar je gebleven
  was. Tussen twee hoofdstukken licht enkel het gekozen hoofdstuk op. Geen eclips tussen de
  pagina's via de balk: die blijft voor wie op een van de luiken onder Portfolio tikt.
- **Enkel het hoofdvlak van een icoon in de balk vult zich**, in 22 % van het accent. Eerst vulden
  ook de lijnen erin mee, en oogde de flap van de envelop dubbel zo donker als de rest.
- **Wat ingeklapt is, blijft te vinden** met "Zoeken op deze pagina" (24 dec 2026, Victors
  akkoord): een treffer klapt vanzelf open, ook in de masterproef op de pc.
- Voorgesteld en **niet gekozen** (24 dec 2026): stages en certificaten ook op de pc achter één
  regel. Daar is plaats genoeg, en een recruiter ziet ze er zonder te klikken.

## 2. Volgorde van de hoofdstukken

Portfolio, Ervaring (Gekkoo), Opleiding met de masterproef, Over mij, KSA Herentals,
Contact.

- Opleiding staat voor KSA omdat de opleidingen voor een werkgever relevanter
  zijn dan het jeugdwerk (feedback, nov 2026). Gekkoo blijft eerst als huidige job.
- Over mij staat voor KSA (Victors keuze, nov 2026).
- De volgorde blijft zoals ze is (D2, Victors keuze, 21 dec 2026). Overwogen en niet
  gekozen: KSA meteen na Ervaring (het sterkste bewijs voor eventwerk, maar het jeugdwerk
  staat bewust niet centraal, en "10+ jaar bij KSA Herentals" met de 10.000+ bezoekers
  staat al bij "In één oogopslag") en Ervaring voor Portfolio (de huidige rol staat al
  onder de naam). Niet opnieuw voorstellen tenzij Victor erom vraagt.
- Het eerste hoofdstuk heet "Portfolio" (nov 2026). Eerst heette het "Werk", wat
  verwarde: Victors job bij Gekkoo staat onder "Ervaring". Het toont vakgebieden en
  werkstukken; in het Engels heette het al "Portfolio". De id was eerst nog `#werk`; sinds nov 2026 is het `#portfolio` (Victors vraag: het adres moet de naam volgen), en `#over` werd `#over-mij`. Een inlinescript in de kop zet oude adressen om.
- KSA staat niet in het menu en heeft een eigen blok (`div.sec#ksa`).
- In de PDF's: Ervaring en Opleiding op blad 1, Vrijwilligerswerk (KSA) op blad 2.
  In de ATS-versie staat KSA onder Vrijwilligerswerk. Het luik Masterproef is uit
  alle drie de PDF's weg (Victors vraag, nov 2026): niemand zet een masterproef
  apart en zo groot op een cv. Op de site blijft ze staan.

## 3. Kleuren per hoofdstuk

Elk palet staat in `style.css` als `.g-*` (donker) met een lichte tegenhanger
onder `:root[data-mode="light"]`. Donker: de achtergrond is de donkerste tint uit
de foto, het accent een heldere tint. Licht: een lichte tint uit dezelfde foto,
met een dieper accent. In de PDF's staat het accent als `--a-*` in
`cv-print.html` en `cv-print-en.html`.

De donkere gronden zijn sinds 22 dec 2026 een tikje lichter (Victors vraag, "zeker geen
grote aanpassing": op sommige plekken was het zo donker dat het luguber werd). De kleurtoon
bleef, enkel de helderheid (oklch) steeg: .02 voor de meeste, .03 voor de hero en .05 voor
Ervaring, waar het bijna zwarte rood het ergst was. Alle tekst haalt er minstens 4,5:1. Wie
een donkere grond aanpast, doet dat op alle plaatsen tegelijk: de `.g-*` en `:root` in
`style.css`, de vaste kleuren en verlopen in de hero en bij Contact, `hub/style.css`,
`portfolio/style.css`, `P` in `portfolio/reel.js`, en de `theme-color` in de kop van
`index.html` en `404.html` en in `main.js`.

| Hoofdstuk | Palet | Foto | Accent donker | Accent licht | PDF |
|---|---|---|---|---|---|
| Hero | `g-eclipse` | zonsverduistering | `#e0a870` goud, tweede accent `#d75363` karmijn | `#975d22` (eerst `#9b6026`), karmijn `#a3203a` | `#975d22` |
| Portfolio | `g-schelde` | antwerpen-skyline-schelde | `#a7bccd` staalblauw | `#3a546a` | `#3a546a` |
| Ervaring (Gekkoo) | `g-theater` | theaterzaal-rood-licht | `#f56167` rood | `#ab2833` | `#ab2833` |
| Opleiding | `g-centraal` | antwerpen-centraal-vensters | `#7fb8b8` petrol | `#2c6a6c` | `#2c6a6c` |
| Masterproef | `g-urbex` | mas-spiegeling | `#eb8762` terracotta | `#a74221` | `#a74221` |
| Over mij | `g-gracht` | amsterdam-grachtenpanden-film | `#f08aa0` roze | `#b23a5a` | geen |
| KSA Herentals | `g-herfst` | herfstbos-contrast | `#e4a55b` amber | `#925614` | `#925614` |
| Contact | `g-veld` | drone-zonsondergang-kampeerveld | `#f0d4ac` crème | `#506e28` groen | geen |

- **Opleiding is petrol** (nov 2026): het enige gat in het kleurenwiel tussen het
  groen van Contact en het blauw van Portfolio, en het staat tegenover het goudlicht
  in de foto, waardoor de foto gloeit. Geprobeerd en afgewezen: violet (botst),
  een gedempt grijslila "heide" (zelfde familie als violet), het oude steenbeige
  (saai, te dicht bij het roze van Over mij).
- **Karmijn in de hero** (nov 2026): Victors lievelingskleur is rood. Als tweede
  accent naast het goud (`--g-acc2`), in een analoge harmonie: in OKLCH karmijn op
  16° en het goud op 65°, het rood dieper (helderheid 0,62 tegenover 0,77), zodat
  het goud de hoofdkleur blijft. Gekozen uit drie: corona-rood (40°, uit de foto,
  te oranje), granaat (28°) en karmijn (16°, Victors keuze, het dichtst bij zijn
  rood-roze). Enkel in de heroknoppen (verloop van karmijn naar goud), de nummers
  van "In één oogopslag" (eerst ook het kader van de Tech Text op de naam, dat
  in dec 2026 verdween); spaarzaam houden, anders verliest het zijn kracht. Niet
  in de PDF's, omdat die knoppen en nummers daar niet staan.
- **Lichte achtergronden een tikkeltje voller** (dec 2026, Victors vraag: de pastel
  vibe was goed, maar mocht iets heviger): in de lichte versie kregen de achtergrond
  (`--g-bg`) en de lijnen (`--g-line`) van elk hoofdstuk 1,4 keer zoveel chroma in
  OKLCH, met dezelfde helderheid en kleurtoon. Zo blijft het pastel en verschuift
  geen enkele kleur; het contrast van tekst en accent bleef gelijk (alles boven
  4,5:1). Eerst bijvoorbeeld Ervaring `#f8e2e2`, nu `#fee0e0`. De gewone grond van
  de pagina (`#f6f1ea`, ook de theme-color) en de donkere versie bleven zoals ze waren.
- **Eén achtergrond die verkleurt** (dec 2026, Victors keuze A uit twee): eerst had
  elke sectie een eigen vaste achtergrond die mee omhoog scrolde, met een verloop
  bovenaan naar de kleur van de sectie erboven. Victor wou geen overgangen meer zien
  maar één achtergrond die stil staat en van kleur verandert. Nu mengt één vaste laag
  geleidelijk naar de kleur van de sectie in beeld, in de maat van het scrollen
  (halverwege twee secties een mengtint, terug scrollen loopt mee terug). Gemengd in
  oklab: in oklch zou het roze van Ervaring naar het petrol van Opleiding langs
  geelgroen lopen, een kleur die bij geen van beide hoort; oklab gaat er rechtstreeks
  heen, met heel even een grijzige tussentint. Niet gekozen: B, een wissel op tijd
  (0,8 s zodra een sectie het midden haalt), rustiger bij snel scrollen maar los van
  je hand. Het palet per sectie (tekst, accent, lijnen) blijft; enkel de grond is
  gedeeld. Ook de menubalk tint mee.
- **De balken van de browser verkleuren mee** (21 dec 2026, op Victors iPhone gezien: een
  beige strook onder het groen van Contact, en ook achter het uur). Safari 26 kleurt die
  zones met de achtergrond van `body`; die volgt nu de sectie in beeld, net als de
  `theme-color` voor oudere iPhones en Chrome op Android. In de compacte weergave blijft
  het de gewone grond van de pagina.
- **De schakelaars in het instellingenpaneel staan aan in wijnrood** (dec 2026,
  Victors vraag: het donkere oranje van de opening vond hij minder; `--c-acc`, dat
  enkel in dat paneel dient). Zijn lievelingskleur `#96324e` ligt in OKLCH op 7°,
  even helder als het karmijn van de hero in licht (`#a3203a`, 16°) maar minder
  verzadigd, dus het past in de rustige, warme tinten. In licht staat ze er
  ongewijzigd, met een lichte knop erop (de donkere haalde op dat rood maar 2,4:1,
  de lichte 7,2:1). In donker haalt `#96324e` op de grond van het paneel maar 2,4:1,
  dus daar staat dezelfde toon en verzadiging iets lichter: `#a6415c` (3,1:1 tegen
  de grond, 4,9:1 tegen de knop), de kleinste stap die volstaat.
- **Wijnrood op de cv, één keer** (dec 2026, Victors vraag, "het minst mogelijke"):
  enkel de huidige rol in de kop van `cv-print.html` en `cv-print-en.html`
  ("· Fondsenwerver bij Gekkoo") staat in `#96324e`, zoals het karmijn naast het goud
  in de hero. De labels en de QR-tekst blijven goud: wijnrood naast het theaterrood
  van Gekkoo (`#ab2833`, even helder, 14° verder) leest als een vergissing. De
  ATS-versie bleef ongewijzigd.
- Het ongebruikte palet `g-bos` (violet met olijf) is in nov 2026 uit `style.css` gehaald.
- **De PDF's dragen dezelfde accenten als de lichte site** (dec 2026): vier ervan
  liepen een tikje achter op de site (goud, staalblauw, rood en amber).
- Een nieuw palet moet duidelijk verschillen van de **twee hoofdstukken ernaast**, in
  tint en niet enkel in helderheid (dec 2026; eerst van de hele tabel). Het goud van de
  hero en het amber van KSA liggen 3° uit elkaar in OKLCH, en dat stoort niet: er zitten
  vijf hoofdstukken tussen.
- **Alles in beeld verkleurt mee** (dec 2026, Victors vraag: de luiken onderaan
  Portfolio bleven blauw terwijl de rest al rood was). De achtergrond is één laag die
  van kleur verandert, dus een vlak erop krijgt nooit een eigen effen kleur uit
  `--g-bg`: het is doorschijnend zwart, wit of inkt (de luiken, `.paneel`, de lijnen),
  of het rekent met `--bg-a`, `--bg-b` en `--bg-t`. Wat nog in beeld staat als het
  volgende hoofdstuk begint en een accent draagt (het getal, het pijltje en het vlak
  achter de waaier op de luiken), volgt het accent van het hoofdstuk in beeld
  (`--luik-acc`), in 0,9 s.

## 4. Interactie: wat beweegt en wat niet

| Element | Gedrag | Waarom |
|---|---|---|
| Klikbare knoppen (`.btn`, `.doc-btn`, `.gal-btn`, `.stack-hoek a`, `.ref-citeer`, en de min en de plus bij Tekstgrootte) | Grainient bij hover: een korrelig verloop uit tinten van het accent van het hoofdstuk (in de instellingen dat van het hoofdstuk in beeld) loopt zacht in en staat dan stil (dec 2026; eerst golfde het door de knop). Nooit in rust, ook niet bij de referenties | Een knop mag tonen dat hij iets doet; dezelfde reactie overal, zodat de hover van de ene knop nooit op de rust van een andere lijkt |
| Trefwoorden (`.tags span`) | "Stil": tekst naar inktkleur, rand naar 55 % accent, zonder overgang | Labels, geen knoppen; beweging zou een klik beloven |
| Menubalk | Geen Grainient; het lijntje onder het hoofdstuk in beeld krijgt het accent van dat hoofdstuk | Hoort bij geen enkel hoofdstuk |
| Grote foto's, met muis | In rust licht gedempt; bij hover valt de gradering weg en zoomt de foto 2 % | Vervangt de glaslens, die te veel aandacht trok |
| Grote foto's, zonder muis | Volle kleur in het midden van het scherm, geleidelijk gedempt naar de rand | Op een gsm is er geen hover |
| Rijen, tabjes en de balk onderaan (gsm) | Een rij glijdt open in 0,4 s, het vlakje achter het tabje schuift mee, het icoon in de balk vult zich licht in het accent zodra je tikt | Dezelfde curve als de fotogalerij; je ziet wat je opende |
| Showreel | Speelt enkel als iemand hem opent, op de portfoliopagina of via `portfolio/?stuk=showreel` (dec 2026, Victors akkoord; eerst de intro van de site) | Een intro staat tussen een recruiter en het cv; als stuk werk toont hij net wat Victor kan |
| Citaten onder "In één oogopslag" | Wisselen enkel met een klik op een streepje of pijltje, zacht overvloeiend (dec 2026; eerst om de 7 s vanzelf) | Tekst die verdwijnt terwijl je leest, leidt af |
| Cijfers | Staan stil (dec 2026; eerst klapten ze om als een vertrekbord) | Een cijfer moet je meteen kunnen lezen |
| Lint onder Contact | Loopt traag (38 px/s) langs een golf, volgt de vinger bij slepen en loopt dan met die vaart verder, staat stil bij hover | Een uitnodiging om af te sluiten; de enige beweging die vanzelf blijft lopen |
| Briefje bij de downloadknop | Bij het eerste bezoek, 2 s na het laden: een strookje valt uit het downloadicoon en vouwt open (0,76 s); het pijltje valt twee keer in zijn bakje, daarna staat alles stil. Na 15 s in beeld, los van scrollen en klikken, gaat het vanzelf dicht: terug in het icoon (0,3 s). Bij minder beweging staat het er meteen (22 dec 2026, Victors keuze A) | Moet één keer opvallen voor wie enkel het cv zoekt; daarna stoort het niemand meer |
| Wissel tussen licht en donker (knop in de menubalk) | "Eclips": de nieuwe versie groeit als een cirkel met een zachte rand vanuit de knop over de pagina (1,2 s). Bij minder beweging of zonder view transitions meteen | Een knipoog naar de zonsverduistering in de hero; de beweging vertrekt waar je klikt |
| Van het cv naar de hub of de portfolio en terug | De nieuwe pagina opent als een eclips (0,85 s) vanuit het getal op de kaart ("14" of "13"); bij de hub: vanuit de "13" op de hubkaart, en die "13" groeit uit tot de "13" in de titel van de hub. Met de knop Terug krimpt ze weer op de kaart. Op gsm enkel vanaf een luik, niet via de balk onderaan (24 dec 2026). Niets bij minder beweging; zonder ondersteuning (Firefox) opent gewoon de pagina (dec 2026, Victors akkoord) | Dezelfde eclips als de wissel licht/donker: het voelt als één site |
| Lijntje onder het menu (pc) | Glijdt in 0,32 s naar het hoofdstuk in beeld | Toont rustig waar je bent |
| Knoppen bij indrukken | Heel even 3 % kleiner (`scale`) | Je voelt dat je klikte, ook op gsm zonder hover |
| Icoon licht/donker | Een zon in het accent van het hoofdstuk in beeld (sinds 21 dec 2026, Victors vraag: ze kleurt mee zoals de achtergrond en het lijntje onder het menu, 0,9 s; in de hero goud); in donker schuift er een echte maan voor, in licht schuift ze weg en vervaagt ze. De maan is een schijfje in een donkere tint van de zon (30 % op bijna zwart), dus altijd te zien en per hoofdstuk van kleur (21 dec 2026, Victors keuze A "echte maan"). Tegelijk met de eclips, 0,55 s. Gelijk op het cv, de hub en de portfolio. Eerst: op het cv een gat in de zon (enkel een sikkel), op de hub een maan in de kleur van de pagina, die op het glas nu eens wegviel en dan weer als los bolletje naast de zon stond. Niet gekozen: B, overal enkel de sikkel. Nog eerder een zon met stralen en een maansikkel die van plaats wisselden | Een kleine eclips in het knopje zelf |
| Menuknop (gsm) | De twee lijnen trekken zich terug als de bladen van een schaar (de bovenste naar rechts, de onderste naar links), daarna tekent het kruisje zich als twee pennenstreken, 60 ms na elkaar (0,45 s in het geheel). Dicht gaat het omgekeerd. Bij hover schuiven de lijnen 1,5 px uit elkaar (dec 2026, Victors vraag om iets "afgewerkt, vlot en smaakvol", niet het gewone draaien van drie streepjes) | De lijnen worden geen kruisje door te kantelen: ze maken plaats en het kruisje wordt getekend, zoals met een pen op papier |
| Instellingen (tandwiel) | Een palrad: openen draait het tandwiel precies één tand verder (60°, het heeft er zes) met een kleine nawip, dichtdoen draait het terug; de as in het midden vult zich zolang het paneel openstaat. Bij hover een tikje van 12° (dec 2026, zelfde vraag) | Na het openen staat het tandwiel er weer net zo, enkel de gevulde as toont dat het paneel open is |
| Taalwissel | De tekst vloeit in 0,22 s over (view transition) | Geen harde sprong |
| Referentievensters sluiten | Zelfde kleine beweging als het openen, omgekeerd (0,2 s) | Openen en sluiten voelen gelijk |
| Instellingen en uitklapmenu (gsm) | Vagen in 0,2 s open en dicht en zakken 4 tot 6 px mee | Verschenen eerst plots |
| Lichtbak (diploma's) | Vaagt in 0,22 s in en uit, zonder te groeien uit het kleine beeld | Rustig; een groeiend beeld zou te veel aandacht trekken |
| Foto's die nog laden | Vagen in 0,45 s in beeld zodra ze binnen zijn; wat al geladen is, staat er meteen | Geen beeld dat plots in een leeg vak springt |
| Naam bij hover | Geen effect: gewone tekst in de inktkleur (dec 2026, Victors vraag) | Eerst de "aanslag van de typemachine" (Victors keuze E uit vijf), daarvoor de Tech Text. Beide weg |
| Knoppen naar de referenties | In rust een rand en tekst in het accent van het hoofdstuk, met een sterretje in lijn voor het woord "Referentie(s)", verticaal op het midden van de kleine letters (2 px lager dan het tekstvak); bij hover dezelfde Grainient als elke knop | Subtiel, maar te herkennen als iets bijzonders |
| Venster met referenties | Lijst met initialen, naam, functie en contact; bij wie een citaat heeft een knop "Toon citaat" (rand en tekst in het accent, zoals de referentieknoppen) die omklapt naar "Verberg citaat" | Alles te raadplegen zonder extra lengte op de pagina |
| Compacte kaarten | Klikken vast in focus; klik naast de kaart draait haar om (naar die kant); eigen scrollbalk op de achterkant | Makkelijk scherp krijgen, minder knoppen nodig |

- Knoppen en randen: snel in (140 ms), trager uit (300 tot 320 ms), easing
  `cubic-bezier(.2, 0, 0, 1)`. De gradering van de foto's is bewust traag (0,9 tot 1,2 s).
- Elke animatie heeft een variant voor minder beweging.
- Elk gebaar heeft een alternatief met een klik of toets (galerij: pijltjes;
  kaart: "Draai om").

- **Tijdens het scrollen reageert de pagina niet op de muis** (dec 2026, Victors
  vraag "doe wat het beste is"): hij vond het scrollen soms plots sneller of
  stokkend. Gemeten in Chromium: geen verspringende inhoud, maar met de muis stil
  midden op de pagina zoomden de foto's die onder de cursor door schoven in, en een
  opengeklapte carrousel ving het wiel, zodat de pagina bleef hangen. Een onzichtbaar
  schild zolang er gescrold wordt lost beide op; de traagste 5 % van de beelden ging
  van 23 naar 17 ms, op een trage processor van 11 tot 24 haperende beelden naar 2
  tot 3. Wie stilstaat boven een carrousel, draait die zoals voorheen met het wiel.
  Niet gedaan: een bibliotheek voor "glad" scrollen (maakt het net onnatuurlijk) en
  een zachter vastklikken in de compacte weergave (Victor merkte het op de volledige
  pagina).

## 5. Vormen en maten

### Vaste maten

Dec 2026, na een meting van alle maten op Victors vraag ("check for design
inconsistencies"). Er stonden toen dertien lettergroottes tussen 11,5 en 15 px, zes
afstanden tussen kolommen en regels tot 155 tekens. Kies hieruit; `node tools/ontwerp.js`
zegt wat ervan afwijkt, en bewuste uitzonderingen staan daar met hun reden.

- **Lettergroottes** (`--t-*` bovenaan `style.css`, de hub en de portfolio hebben dezelfde): label .78,
  klein .83, ui .9, knop .94, basis 1, groot 1.06, kop 1.15 rem, en de ondertitel van
  een hoofdstuk (1,35 tot 1,75 rem). Op gsm een halve stap kleiner (24 dec 2026, Victors
  vraag, "maar niet zodat ze niet meer toegankelijk of mooi leesbaar zijn"): .75, .81, .875,
  .9, .94, 1, 1.06 en 1.19 rem. Daar is niets kleiner dan 12 px, behalve de woorden in de
  balk onderaan (11 px). De titelletter (Big Shoulders) heeft haar eigen
  maten. Het instellingenpaneel gebruikt dezelfde maten in px, want het zoomt niet mee.
- **Labels in hoofdletters:** één stijl, `--t-label`, gewicht 600, letterafstand .14em,
  in het accent, zonder punt op het einde.
- **Regels hoogstens 70ch** (`--regel`, zo'n 85 tekens). Een kort inleidend zinnetje
  krijgt `text-wrap: balance`, zodat er geen woord alleen op de tweede regel staat.
- **Eén raster:** 24 px tussen kolommen (`--kolom`). Op de pc begint de tekst van elke
  rij (Opleidingen, KSA, stages, certificaten) op dezelfde lijn, een derde van de
  breedte; ook Gekkoo en de drie troeven bij Portfolio volgen die derden.
- **Tussenruimtes in stappen van 4** (4, 8, 12, 16, 20, 24, 28, 36, 40, 48, 64), met 2
  en 6 enkel binnen kleine onderdelen zoals trefwoorden.
- **Icoonknoppen in de menubalk:** 40 × 36 px met een icoon van 18 px, op cv en hub.
- **Vier curves:** `--ease` (gewoon), `--ease-hover`, `--ease-glij` (grote vlakken, open
  en dicht), `--ease-kleur` (een kleur die verschuift).
- **Drie schaduwen:** `--sch-klein` (kaartjes in een waaier), `--sch-zweef` (menu's),
  `--sch-groot` (kaart, venster, lichtbak). De menubalk en "Naar boven" hebben er geen.
- **Eén glas** (`--glas`) voor alles wat over de site zweeft. Dec 2026 uitgesprokener
  (Victors vraag): de tint van de menubalk ging van 66 naar 50 %, de kleuren erachter
  zijn voller (`saturate(2.1)`), en `contrast` en `brightness` trekken het beeld eerst
  naar de grond toe, zodat de tekst leesbaar blijft. Geen lichtrand, gloed of schaduw.
  In licht is de menutekst een tikje donkerder (`--nav-tekst`). Gemeten op tien plekken
  op de pagina, in licht en donker: menutekst minstens 5,0:1, "Naar boven" 4,5:1.
- **Typografische apostrofs** (’) in elke zichtbare tekst, ook in het Engels.
- **Het pilletje is het logo** (dec 2026, Victors vraag om het te herhalen "als echt
  logo van de site"): het verloop van karmijn naar goud, zoals in het favicon en op het
  lint. Het staat altijd vlak **na** de naam, zo hoog als een hoofdletter
  (`.merk-pil`): in de menubalk en de voettekst van cv en hub, en na "404". Het staat
  stil. Een pil die openschuift en de naam onthult, is overwogen en niet gebouwd: er is
  al genoeg beweging, en een naam die je eerst moet onthullen, werkt op een cv tegen je.
- **Nooit het kernwoord schuin als accent** (21 dec 2026, Victors vraag: "een echte ai-tell.
  Zo een woord in het schuin zetten. Doe dit nooit. Zonder oogt bovendien ook strakker").
  Eerst had elke ondertitel één schuin woord ("Ruim tien jaar engagement"); nu staan ze in
  één stijl. Gewone schuine opmaak mag waar ze logisch is, preciseerde hij: de citaten onder
  "In één oogopslag", en in de masterproef de vaktermen, de onderzoeksvraag en de titels in
  de bronnenlijst. Een eerste versie haalde ook die weg; dat was te ruim gelezen.
  `tools/ontwerp.js` meldt een schuin woord in een kop of ondertitel.
- **De hub volgt dezelfde regels:** raster, maten, labels, menubalk, knoppen en glas.

### Vormen

- **Elke sectietitel vult zijn kolom** (21 dec 2026, Victors keuze C uit drie, zijn eigen
  idee): alle titels eindigen 36 px voor de tekst ernaast, dus op dezelfde lijn, zoals
  de naam in de hero ook haar breedte vult. De letters verschillen daardoor in hoogte
  (op 1440 px van 87 bij "Opleidingen" tot 116 bij "Over mij"). Niet gekozen: A (hoogstens
  106 px, enkel een te lang woord krimpt; elke titel eindigde elders) en B (alle titels
  van één regel op 87 px). Een kort woord wordt te groot: in het Engels kwam "About" op
  175 px en heet het hoofdstuk daarom "About me".
- **Sectiekoppen:** titel en tekst ernaast staan op elkaar uitgelijnd: de
  bovenkant van de hoofdletters op dezelfde hoogte, en waar de tekst korter is,
  de laatste regel op de onderlijn van de titel (Victors vraag, nov 2026).

- **Compacte weergave: titels op regelhoogte 1,08** (Victors vraag, 22 dec 2026; eerst
  .92). Op twee regels viel de komma van "3 diploma's, 2x" over de regel eronder. Geldt
  voor elke kaart, voor- en achterkant.

- **Compacte weergave op gsm: één veeg is één kaart** (22 dec 2026, Victor vond het
  scrollen stroef). De weg tussen twee kaarten is er 62 % van het scherm in plaats van
  een volledig scherm, de kaart volgt de vinger zonder nabeweging, en de vorige kaarten
  worden donkerder in plaats van wazig. Op de pc blijft alles zoals het was.

- **Compacte weergave: geen glas voor de rondjes op gsm** (22 dec 2026). Het mailicoon
  op de laatste kaart stond eerst doorzichtig en kreeg pas daarna zijn kleur; het vlakje is
  daar nu bijna dekkend, in de tint van de kaart. Op de pc blijft het glas.

- **Compacte weergave: de regel onderaan ligt achter de kaarten** (Victors vraag,
  dec 2026). Een kaart die bij het vegen inschuift, bedekt de balk, de teller en
  "Bekijk de volledige versie", in plaats van dat die tekst over haar knoppen staat.

- **Compacte weergave: pijlen naar de vorige en volgende kaart** (Victors vraag,
  dec 2026: niet enkel scrollen). Eén gedeelde knop met een chevron omhoog en
  omlaag, onderaan op de lijn van de teller en rechts gelijk met de rand van de
  kaart, in het accent van de kaart in beeld; aan het begin en het einde is er één
  gedempt. Afgewezen: een paar links én rechts van de kaart (dubbel, en te los van
  de rest). Niet op gsm: daar is die regel vol, en vegen ligt voor de hand.

- **CV in de menubalk: enkel het icoon** (Victors keuze B, dec 2026). De knop met
  "CV (PDF)" was lelijk en trok te veel aandacht. Niet gekozen: A (een gewoon
  menu-item "CV ↓") en C (weg uit de menubalk).

- **Zwevende knoppen tegen de rand van de inhoud** (Victors keuze 2, dec 2026, op
  cv en hub): op een groot scherm stonden ze tegen de rand van het scherm, ver
  buiten het blikveld. Ze dragen ook een tint dieper dan de achtergrond, in
  dezelfde kleur, zodat ze iets meer opvallen. Niet gekozen: "Mijn cv" in de
  menubalk van de hub (1) en oplichten bij terug scrollen (3).

- **Licht is de standaard** (Victors vraag, dec 2026; eerst donker). Wie nooit
  zelf koos, krijgt de lichte versie, ook zonder javascript (`data-mode="light"`
  staat al op `<html>`, met de lichte `theme-color`). Wie met de knop
  donker kiest, houdt dat (`cv-modus` = `dark`); een eerder bewaarde keuze blijft
  gelden.

- **Witruimte** (Victors vraag, nov 2026: afstand is goed, maar hier en daar net
  te extreem). Gemeten op wat zichtbaar is (tekst en beeld), niet op de vakken:
  - tussen twee hoofdstukken (einde inhoud tot de foto van het volgende) rond
    80 px op de pc en 64 op gsm (eerst 105 tot 135, daarna 100 en 80; dec 2026
    nog eens krapper, Victors vraag: na het laatste item staat geen streep, en in
    de lichte versie zie je de grens tussen twee hoofdstukken nauwelijks, dus las
    100 px als een leeg vlak). Ook van de streepjes onder de citaten van "In één
    oogopslag" tot de foto van Portfolio. De masterproef is een blok binnen
    Opleiding en volgt het ritme hieronder (rond 65 px, eerst 102), ook al is ze in
    de opbouw een eigen `section.grade`;
  - tussen blokken binnen een hoofdstuk rond 60 à 70 px (eerst tot 80);
  - tussen de hero en "In één oogopslag" rond 85 px op de pc (eerst 123);
  - tussen een label of kop en zijn inhoud 12 tot 24 px; rijen in een lijst houden
    hun eigen opvulling.
  Nameten met `tools/witruimte.js` (zie CLAUDE.md). Een nieuw blok volgt dit ritme;
  kleiner dan dit niet, want Victor houdt niet van elementen die te dicht staan.
- **Niet te selecteren** (Victors vraag, nov 2026, vaste regel): knoppen en andere
  bediening (menubalk, instellingen, de galerijen, de lichtbak, het lint,
  versiering zoals de begroetingen bij de talen) zijn niet als tekst te selecteren,
  ook niet met een lange tik op gsm. Lopende tekst, titels, het mailadres en het
  telefoonnummer blijven te selecteren. De lijst staat in `style.css` onder
  `touch-action: manipulation`; een nieuwe knop komt erbij.
- **Het instellingenpaneel zoomt niet mee** met de tekstgrootte (Victors vraag, nov
  2026): zijn maten staan in px, zodat "-" en "+" bij snel klikken op hun plaats
  blijven. Eerst schoof het plusje 8 à 9 px per stap op.
- Hoeken volgen één schaal (`--r-xs` 4 tot `--r-xl` 16 px). Geen volledig ronde
  pillen, ook het portret niet.
- Kleine knoppen hebben een onzichtbaar raakvlak van 44 px.
- **Twee knoppen naast elkaar, ook op gsm** (Victors vraag, nov 2026): onder
  elkaar oogde onaf. Onder 700 px delen ze de breedte naar hun tekst (letter
  .88rem, opvulling 12 px); een te lang label loopt over twee regels en beide
  knoppen blijven even hoog. Kleiner dan .88rem wordt het te priegelig, dus op
  een heel smal scherm (iPhone SE) of bij lange labels ("Citaat van mijn
  promotor") liever twee regels. De compacte kaarten hebben hun eigen knoppen.
- Geen streep onder het laatste item van een lijst, behalve waar die streep een
  functie heeft (het lijntje onder Contact in de menubalk).
- **Broodtekst in Familjen Grotesk** (Victors keuze, nov 2026, uit elf kandidaten in
  een proefpagina; eerst Libre Franklin). De wens: iets verfijnder dan de standaard,
  zonder dat het opvalt, en geen lettertype dat vaak in AI-gebouwde sites opduikt
  (dus geen Inter, Geist, DM Sans, Manrope, Plus Jakarta, Outfit, Sora, Space
  Grotesk, Instrument, Bricolage, Figtree, Poppins of IBM Plex). Familjen is een
  rustige Zweedse grotesk met warme details in de g, de y en de cijfers. Geldt voor
  de site, de 404, alle drie de PDF's en de linkafbeelding; de titels blijven in Big
  Shoulders. De ATS-PDF stond eerst in systeemletters en sinds dec 2026 ook in
  Familjen en Big Shoulders: een ATS leest enkel de tekst, en die komt er met
  pdftotext ongeschonden uit (ingebedde letters met tekentabel, geen ligaturen). Sinds nov 2026 (review A3) staan alle
  lettertypes zelf gehost in `fonts/`, niet meer bij Google Fonts. Ook overwogen: Schibsted Grotesk,
  Sofia Sans, Wix Madefor Text, Radio Canada, Commissioner, Proza Libre, Newsreader
  en Literata; afgevallen door gebreken: Golos Text (geen cursief), Alegreya Sans
  (geen gewicht 600).
  Familjen is bij dezelfde grootte kleiner (x-hoogte 50 % tegenover 53 %,
  hoofdletters 65 % tegenover 75 %). Daarom zijn enkel de kleinste teksten (onder
  0,9rem) 6 % groter gezet; de lopende tekst bleef gelijk, want minder plaats vond
  Victor goed.
- **Portret op de eerste compacte kaart** (Victors keuze C uit drie, nov 2026): op
  de pc vult het de lege ruimte bovenaan het tekstvlak (4:3, hoeken l), op gsm
  staat het klein (56 px, hoeken m) naast de naam. Niet gekozen: A (de pil naast
  "Victor" zoals in de hero; op de kaart te klein) en B (een portret op de naad
  tussen foto en tekst; dekte een stuk van de zonsverduistering af).
- **Op elke compacte kaart één woord in de themakleur** (Victors vraag, nov 2026),
  zoals al bij Portfolio ("overlopen"), Over mij en Contact: Victor, Gekkoo,
  onderscheiding, Misleiding en KSA (`.stack-title .acc-woord`). De titels van de
  kaarten hebben daarvoor eigen vertaalsleutels (`stack_gekkoo`, `stack_edu`,
  `stack_thesis`), zodat de gedeelde sleutels elders geen kleur krijgen.
- **Referentieknop van Gekkoo naast de naam** (Victors vraag, nov 2026): op
  dezelfde lijn als "GEKKOO", rechts uitgelijnd op de rand van de foto eronder,
  zoals "Bekijk brevet". Zo hoort de referentie zichtbaar bij de werkgever en
  niet bij de link gekkoo.be, en valt er een rij weg. Past omdat de naam kort
  is; wordt het ooit te smal, dan schuift de knop onder de naam.
- **Masterproef eerst ingeklapt, "Spiegeling"** (Victors keuze, nov 2026, uit drie
  voorstellen in een proefpagina). Niet elke recruiter wil de masterproef lezen,
  en open nam ze 1100 px in op de pc en 1370 op gsm; ingeklapt zo'n 400. Je ziet
  een strook van de foto met het MAS, met de titel en zijn weerspiegeling in het
  water: een knipoog naar het gespiegelde MAS en naar misleiding. De knop laat
  de foto groeien en de inhoud openvouwen. Niet gekozen: "Geredigeerd" (de
  kernbegrippen weggelakt als in een vertrouwelijk dossier; sterk idee, maar het
  kan lezen alsof er iets verborgen wordt) en "Fiche" (een catalogusfiche uit een
  kaartenbak in de typemachineletter; ingeklapt het hoogst). **De weerspiegeling
  van de titel is weer weg** (Victor, nov 2026): een gespiegelde, rimpelende titel
  is een modern effect dat niet past bij een site die verder strak, gedempt en
  natuurlijk oogt. In de plaats staan onder de titel rustig de kerncijfers in de
  broodletter ("241 respondenten · 18–65 jaar, Vlaanderen", `.mp-onder`, met de
  bestaande vertaalsleutels). De knipoog naar spiegeling zit nu enkel nog in de
  foto zelf. Geen gespiegelde of rimpelende tekst meer voorstellen.
  Opengeklapt staat de titel van de masterproef (`.thesis .sec-sub`) in het accent,
  zoals het label erboven (Victors vraag, nov 2026), en ook de titel op de
  ingeklapte strook (altijd de heldere tint #eb8762: de strook is in beide versies donker).
  In licht lag er eerst een verloop in de lichte grondkleur over de strook, wat een
  melkwitte sluier gaf (Victor vond het te fel). Nu een donkere waas in beide
  versies, met lichte titel (keuze A uit drie; niet gekozen: de grond die links
  overloopt in de foto, en donker glas enkel achter de tekst).
  De knop op de foto is glas zoals de rondjes op de compacte kaarten (Victors
  vraag): de Grainient verdrong er het glas, dus bij hover wordt het glas enkel
  iets helderder. Een bewuste uitzondering op "elke knop krijgt de Grainient".
- **Naam in de hero vult ook op gsm en tablet de volle breedte** (Victors
  vraag, nov 2026), zoals al op de halve vensters (variant D): "VAN SANDE" is een
  kwart van de kolom breed, de portretpil groeit mee. Eerst stond de naam op
  17vw met een maximum van 6rem en bleef rechts een lege strook.
- **Menubalk zonder gloed** (Victors vraag, nov 2026): het lichtverloop, de
  lichtrand bovenaan en de schaduw zijn weg. Op een volledig zwart vlak lazen ze
  als een witte gloed, terwijl Victor helder, doorschijnend glas bedoelt: enkel
  vervaging en wat meer kleur van wat eronder ligt, met een dunne lijn onderaan.
- **Grainient, een stil verloop** (dec 2026, Victors vraag om minder beweging): bij hover
  loopt het korrelige verloop van diep over het accent naar licht zacht in de knop en
  blijft dan staan. Van nov tot dec 2026 was het een "golf" die in 6 s door de knop
  schoof (Victors keuze uit drie; niet gekozen: "Zijde", drie zwervende vlekken). In rust
  draagt geen enkele knop het verloop, ook de referentieknoppen niet. De lichte vlek die
  de cursor volgde, is in nov 2026 weggehaald: bijna onzichtbaar (review E3).
- **Compacte weergave enkel voor één bezoek** (Victors vraag, nov 2026): de keuze
  staat in sessionStorage, niet meer in localStorage. Wie de compacte versie ooit
  koos, kwam anders bij elk volgend bezoek (ook via een gedeelde link) zonder vel
  in de compacte weergave terecht.
- **De voorkant van de compacte kaarten draagt de essentie** (nov 2026, Victors
  akkoord): wie enkel de compacte versie leest, draait de kaarten doorgaans niet
  om. Daarom staat op de eerste kaart wat Victor zoekt (`hero_zoek`) en vanaf
  wanneer (`.stack-meta`, zoals onder de naam in de hero); eerst stonden daar enkel
  zijn manier van werken en de fotografie, en de beschikbaarheid pas op de laatste
  kaart. Gekkoo noemt ook de vorige rol met content en grafisch design (die past
  het best bij de doelrollen), Opleiding de master aan UAntwerpen, de masterproef
  haar sterkste bevinding, en KSA de cijfers (20 jongvolwassenen, 10.000+
  bezoekers, de website) in plaats van een algemene zin over jeugdwerk. Eigen
  sleutels `stack_*_p`; de teksten op de site zelf blijven ongewijzigd. Op gsm is
  de foto van de eerste kaart lager (28 %, op lage schermen 20 % en zonder de
  label erboven), anders werd de zoekzin na twee regels afgekapt.
- **Tellers van de masterproef op gsm** (Victors vraag, nov 2026): geen twee
  gelijke kolommen meer (de tweede begon op de helft van het scherm, niet links en
  niet gecentreerd), maar een groepje links met een dun lijntje ertussen.
- **Studentenjobs als klein tabelletje** (Victors vraag, nov 2026): jaren links in
  de letter van de datums, rechts zaak, functie en plaats zoals bij de stages, een
  maat kleiner en de zaak minder vet. Als losse zinnen oogden ze als een hoopje tekst.
- Onder 900 px geen lijn boven "Stages & studentenjobs" (Victors vraag, nov 2026):
  het label staat daar boven de rijen, met al een lijn eronder.
- Koppen slaan geen niveau over: h1 de naam, h2 de hoofdstukken, h3 daaronder.
- Scrollbalken in eigen ontwerp: een fijne lijn met een kapsule in het accent,
  zonder pijltjes (achterkant van de compacte kaarten).

## 6. Stappenlijsten bij een wijziging

### Een foto van een hoofdstuk vervangen

1. **Bestanden.** Origineel op 1600 px breed, zonder metadata (geen GPS), in
   `assets/photos/`. Een webp van 1080 px met dezelfde naam in `assets/photos/m/`
   (enkel voor gsm).
2. **Op de site** (`index.html`): de foto bovenaan het hoofdstuk (`.frame`), de
   kaart in de compacte weergave (`#compact`), en als de foto ook in de
   fotogalerij of de waaier staat ook daar (`.fold-peek`, `.diploma-thumb`).
   Pas de bron (`src`, `srcset`, `data-full`) en de `width`/`height` aan.
   Kijk of de uitsnede nog klopt (`object-position`).
3. **Beschrijving.** Nederlandse `alt` in `index.html`, Engelse in `I18N.enAlt` in
   `i18n.js` (op bestandsnaam). Het bijschrift (`figcaption`) heeft een sleutel in
   beide talen.
4. **Palet.** Een andere foto betekent doorgaans andere kleuren. Haal achtergrond
   en accent uit de nieuwe foto (stappenlijst hieronder) en toets ze aan de tabel
   in hoofdstuk 3.
5. **PDF's.** Opleiding: de foto staat als band bovenaan blad 2. Hero: als band op
   blad 1. Pas `cv-print.html` en `cv-print-en.html` aan en maak de PDF's opnieuw.
6. **Linkafbeelding.** Enkel voor de hero (zonsverduistering): `assets/og-source.html`
   en daarna `tools/og.js`.
7. **Deze tabel** (hoofdstuk 3) bijwerken.

### Het palet van een hoofdstuk wijzigen

1. Toon eerst twee of drie opties op de echte sectie, in licht en donker, met de
   overgang vanuit het hoofdstuk erboven.
2. `style.css`: de `.g-*` regel (donker) en de lichte tegenhanger, alle zes de
   waarden (`--g-bg`, `--g-ink`, `--g-soft`, `--g-dim`, `--g-line`, `--g-acc`).
3. PDF's: `--a-*` in `cv-print.html` en `cv-print-en.html`, daarna beide opnieuw
   genereren (2 bladen). De ATS-versie gebruikt enkel het goud van de hero
   (`--acc`, gelijk aan `--a-eclipse`), voor de koppen, de rol en de beschikbaarheid.
4. Volgt vanzelf: de compacte kaart, de overgang tussen hoofdstukken, het lijntje
   in de menubalk, de voortgangsbalk, de Grainient van de knoppen.
5. Hoofdstuk 3 van dit bestand bijwerken, met de reden en wat afgewezen is.

### Een hoofdstuk toevoegen, verplaatsen of hernoemen

1. `index.html`: het blok zelf, het menu (`.nav-links`) als het daarin hoort, en
   de kaart in `#compact` op dezelfde plaats in de volgorde.
2. `stapel.js`: de achterkant van de kaart (`ACHTER`).
3. Vertalingen: elke zichtbare tekst een sleutel in `index.html` en `i18n.js`.
4. Een nieuw palet: zie hierboven, met een lichte tegenhanger.
5. PDF's (alle drie) als de volgorde of inhoud van het cv verandert.
6. Hoofdstuk 2 van dit bestand en de volgorde in CLAUDE.md bijwerken.

### De inhoud van het cv aanpassen (teksten, data, functies)

1. Site in het Nederlands (`index.html`) en in het Engels (`i18n.js`), in Victors
   schrijfstijl. Feiten en cijfers ongewijzigd laten tenzij Victor ze aanpast.
2. Een datum: ook `data-periode` op de `.row-when` (de duur wordt berekend). Een rol
   met een einddatum: het getal van de maand, niet `/nu`.
3. De kaart in de compacte weergave als die tekst daar ook staat.
4. Alle drie de PDF's en, bij naam of rol, de linkafbeelding.

### Een knop toevoegen

- De regel: in rust zie je wat voor knop het is, bij hover kleurt hij (Grainient).
  Kies een van de drie soorten: `.btn-line` (gewoon), een gevulde `.btn` enkel in
  de hero of bij Contact (in licht is die elders zwart), of een referentie
  (`data-ref`, rand en tekst in het accent). Nooit het verloop in rust, nooit een
  hover die een andere soort knop nabootst.
- Hoogte 44 px, of 36 px voor een kleine knop (zoals "Bekijk diploma"). Een
  ander soort knop die klikbaar is, komt in de lijst van de Grainient
  (`style.css`), dan krijgt hij ook het gewone tempo.
- Een knop met enkel een icoon krijgt een `aria-label` in beide talen (`I18N.enAria`).
- Minstens 44 px raakvlak.

### Een referentie toevoegen of aanpassen

1. Enkel op Victors vraag, met de tekst zoals hij die geeft. Een citaat wordt
   nooit herschreven; inkorten mag, met hele zinnen.
2. In het juiste venster (`#ref-gekkoo`, `#ref-uantwerpen`, `#ref-promotor`,
   onderaan `index.html`) een `<li>` toevoegen naar het voorbeeld van de andere,
   met een `data-i18n`-sleutel per functie en per alinea van het citaat.
3. De Engelse tekst in `i18n.js` (vertaling van het citaat duidelijk als
   vertaling melden aan Victor).
4. Het getal in de knop "Referenties (5)" mee aanpassen.
5. Een nieuwe plek (een andere rol): een knop met `data-ref` en een nieuw
   venster met het palet van dat hoofdstuk.

### Trefwoorden toevoegen

- In een `.tags`-lijst als `<span>`, zonder hekje en zonder eigen animatie.
- Een tool bij Over mij is een `<li>` in `.list-2.tools`, liefst per twee, zodat de laatste rij
  vol is.

## 7. Controleren voor publicatie

1. Cache-versie ophogen (`?v=N` in `index.html`, ook in `404.html` voor `style.css`).
2. Beide talen, licht en donker, op 1280 en 375 px: geen overloop, geen consolefouten.
3. Gsm-profielen in Playwright (iPhone SE en iPhone 13), ook de compacte weergave.
   De cloud heeft enkel Chromium: vraag Victor bij opmaak voor de gsm om het op
   zijn iPhone na te kijken.
4. PDF's opnieuw gemaakt? Dan 2 bladen en blad 1 volledig.
5. Committen, de werkbranch pushen, `main` gelijkzetten. Meld de commit-hash en
   welke PDF's opnieuw gemaakt zijn.

## 8. Aanvullen

Kom je tot een nieuwe beslissing, of wordt een voorstel afgewezen, schrijf het
hier bij in het juiste hoofdstuk: wat, waarom, en wat niet werkte. Zo wordt het
later niet opnieuw voorgesteld.
- **Glas op elk venster dat openklapt** (Victors vraag, nov 2026): de referentievensters,
  het voorproefvenster (nu op `portfolio/`) en het mailmenu kregen hetzelfde glas als de menubalk, met als
  tint de grondkleur van de sectie waar ze bij horen. Het voorproefvenster had eerst
  de algemene kleuren van de site; het draagt nu het palet van Portfolio. De lichtbak
  voor foto's blijft bewust donker: een foto bekijk je op een rustige, donkere grond.
- **Iconen bij de contactgegevens** (Victors keuze, nov 2026): Streamline Flex, voorstel
  F uit zes (proefpagina met Phosphor, Iconoir, Solar, MingCute, Teenyicons en
  Streamline Flex). Gekozen om de licht gebogen lijnen die met de hand getekend lijken,
  dicht bij het typemachinevel en de analoge foto's. Niet gekozen: Phosphor Light (fijn,
  gaat op in de letter), Iconoir (open schets), Solar (twee tinten), MingCute (zacht en
  vol) en Teenyicons (klein raster, het strakst).
- **Instellingenpaneel afgerond** (Victors vraag, nov 2026): het paneel had nog
  scherpe hoeken terwijl de rest van de site afgerond is. Nu --r-m, net als het
  mailmenu (een ander zwevend menu), en de kaart "CV als PDF" erin --r-s, zoals een
  knop. Het uitklapmenu op gsm blijft recht: het hangt over de volle breedte vast
  aan de menubalk.
- **Contact in de foto, "Avondval"** (Victors idee en keuze, nov 2026, uit drie
  voorstellen op een proefpagina): alle inhoud van Contact staat onderaan in de foto,
  waar de grondkleur van onderen opstijgt; boven blijft de zonsondergang vrij. Zo is
  Contact één beeld dat de site afsluit. Niet gekozen: "Glas" (alles op een glazen
  paneel linksonder; een paneel dat altijd zichtbaar is, haalt het bijzondere weg van
  het glas op de vensters die je zelf opent) en "Horizon" (grote titel in het bos en
  de gegevens als glazen strook langs de onderrand; op gsm te krap). De foto blijft in
  licht donker, zoals de strook van de masterproef.
- **Hero in de foto, zoals Contact ("Avondval")** (Victors keuze, nov 2026): de foto
  over de volle breedte, de naam met de pil linksonder en de inleiding met de knoppen
  rechts, in de grond die van onderen opstijgt. Zo openen en sluiten de site met
  hetzelfde gebaar. Om de sikkel boven de tekst te houden is het beeld smaller dan het
  kader en loopt het aan de zijkanten en onderaan over in het zwart. Eerst gebouwd en
  afgewezen: "Sikkel rechts" (de foto rechts, de tekst links ernaast op het zwart);
  Victor wou de tekst in de foto, niet ernaast. Ook niet gekozen: "Enkel de naam".
- **Hero schermvullend** (23 dec 2026, Victors keuze B uit drie, na een vergelijking in
  24 venstermaten): Victor wou dat het zwarte kader met de naam op elk scherm de volle
  ruimte inneemt. Het loopt nu van rand tot rand, zonder hoeken, en is minstens zo hoog
  als het scherm onder de menubalk min 56 px, zodat "In één oogopslag" nog net
  verschijnt en je ziet dat er meer komt. Het bijschrift staat linksboven in de foto. Op
  de pc schaalt de foto met de hoogte, nooit zo groot dat de sikkel achter de tekst
  schuift; op een laag scherm krimpt de naam mee, op twee regels. Op tablet groeit de
  foto bovenaan tot het kader vol is. Op gsm veranderde toen niets, want de inleiding was
  langer dan één scherm; sinds 24 dec 2026 past ze er wel op (zie "Gsm"). Tussen 901 en 1180 px houdt een staand venster
  variant D (de naam vult de breedte), en krijgt een liggend venster de opbouw van de pc
  (Victors vraag, zelfde dag: op zijn laptop op 125 %, zo'n 984 × 496, was het kader met
  variant D twee keer zo hoog als het scherm). Op een laag scherm krimpt ook de ruimte
  boven de naam (tot 150 px). Waar het niet past, loopt het kader door: op een gsm die
  liggend staat en op heel lage vensters (984 × 496: 150 px).
  Niet gekozen: A (schermhoog binnen de kolom, met rand en hoeken) en C (de menubalk als
  donker glas over de foto: botst met de kleur achter het uur op de iPhone).
  **Terugdraaien**: de staat ervoor is commit `51249e7`. `git revert` van de commit
  "Hero schermvullend" zet de hero terug (style.css, main.js "Hero schermvullend",
  de cache-versies en deze notities).
- **Niet elke sectie in de foto** (nov 2026, op proef bekeken en afgewezen): Portfolio,
  Ervaring, Opleiding, Over mij en KSA met hun kop onderaan in de foto. Dezelfde opening
  vijf keer na elkaar viel niet meer op, elke foto werd zo'n 250 px hoger, en de lichte
  versie werd een rij donkere blokken. Enkel de opening (hero) en het einde (Contact)
  staan in hun foto. Niet opnieuw voorstellen tenzij Victor erom vraagt.
- **Review van nov 2026: wat Victor afwees of bevestigde.** Een extern reviewpanel
  lichtte de site door; per punt koos Victor. Niet opnieuw voorstellen tenzij hij
  erom vraagt:
  - *Referenties blijven volledig* (A1): naam, e-mail, telefoon en citaten van alle
    referenties blijven staan; enkel `v1/` (met nog meer nummers) ging offline.
  - *Portfolio blijft ingeklapt* (D4): het voorstel om de galerij standaard open
    te zetten is afgewezen. Sinds dec 2026 staat ze op een eigen pagina, dus ook dan
    neemt ze op het cv geen plaats in.
  - *Het vel papier blijft* (D6), ook al moet een eerste bezoeker eerst vegen.
    Herzien in dec 2026: op Victors vraag (de opening was te traag) is het vel
    vervangen door de intro "Drukproef", zonder vegen.
  - *Het MAS blijft op zijn zij* (D8): het is de bedoeling, een knipoog naar
    misleiding; het bijschrift zegt het al.
  - *Interne bestanden van de site gehaald* (B7, keuze b, en E1): de werkafspraken
    staan niet meer op victorvansande.be (`_config.yml`), de repo blijft publiek.
  - *Bevindingen van de masterproef* (C4 en C5): de richting van het effect staat
    er nu bij (wie media en overheid minder vertrouwt, denkt sterker in
    complotten), met een vierde bevinding voor algemeen wantrouwen en een
    voorzichtiger slotzin. Elke bevinding heeft een eigen pictogram, gekoppeld aan
    haar vertaalsleutel (de nieuwe: een stijgende lijn).
  - *Locatie overal "Herentals en Antwerpen"* (C12; sinds dec 2026 met "en" in
    plaats van een streepje, dat las als een em-dash, Victors vraag): Victor woont in Herentals en
    werkt in Antwerpen, en wil op beide plaatsen werken. "Provincie Antwerpen" in
    de PDF's en "Antwerpen, België" bij Contact en in de voettekst zijn gelijkgetrokken.
  - *"doorgaans" één keer* (F1): het blijft een aangeraden nuancewoord in
    SCHRIJFSTIJL.md, maar vier keer op één pagina werd een tic.
  - *Diplomascans afgeschermd met vervaging* (A2, Victors keuze tegenover een zwarte
    balk): geboortedatum, geboorteplaats en handtekeningen op alle vijf de scans. De
    vervaging is sterk genoeg dat er niets meer te lezen valt, en bedekt enkel die
    regels (de tekst ernaast blijft scherp). Victor wil nooit kwaliteitsverlies: de
    afgeschermde versies staan als PNG (geen nieuwe jpg-compressie, buiten de zones
    is geen enkele pixel veranderd), en de onbewerkte originelen staan ongewijzigd in
    `assets/originelen/` (niet op de site, wel in de publieke repo).
  - *Contrast in licht* (D9): zie de uitleg boven de lichte paletten in `style.css`.
    De gedempte tint per hoofdstuk en het goud van de hero in licht zijn net donker
    genoeg voor 4,6 op 1. Eerst getoond als vergelijking nu/voorstel, Victors akkoord.
  - *Geen lichtere fotoformaten* (E4): AVIF zou de foto's voor de pc 41 % lichter
    maken, maar is verlieslatend, en Victor wil nooit kwaliteitsverlies. De pc krijgt
    de originele jpg's; de gsm houdt zijn webp van 1080 px.
  - *Eén citaat zichtbaar onder "In één oogopslag"* (B5, Victor liet de keuze aan
    Claude): de eerste twee zinnen van Sara Janssens ("Victor is iemand die weet van
    aanpakken. Hij integreert en leert zeer snel nieuwe materie."). Gekozen omdat ze
    van zijn huidige leidinggevende komen (voor een werkgever weegt dat het zwaarst)
    en concreet gedrag beschrijven. Opgemaakt zoals de citaten in de vensters: een
    lijn in het accent links, cursief, de naam eronder. Ook op de achterkant van de
    eerste compacte kaart.
  - *Zes citaten die wisselen* (dec 2026, Victors vraag, de keuze liet hij aan
    Claude): zacht overvloeiend, met een klikbaar streepje per citaat (tot later die
    maand wisselden ze om de 7 s vanzelf, zie hoofdstuk 1), en links en rechts daarvan
    een heel subtiel pijltje (`.ess-pijl`, gedempt, zonder kader; Victors vraag).
    Subtiel, maar wel 3:1 tegen de grond, zoals elke knop (audit dec 2026: eerst
    2,7 voor de pijltjes en 1,9 voor de streepjes in licht). Onder de streepjes
    even veel ruimte tot de foto van Portfolio als bij elke andere overgang (76 px,
    eerst 92; Victors opmerking dec 2026).
    Gekozen op wat een werkgever het meest zegt, afwisselend per persoon: Janssens
    (aanpakken, snel leren), De Vries (maturiteit en interpersoonlijke
    vaardigheden), De Bruijn (creatief en kritisch), De Vries (onderzoek, complexe
    informatie helder communiceren), Janssens (fijn in je team, meerwaarde), De
    Vries (analytisch met warmte). Elk letterlijk, met hele zinnen. De zin over
    onderzoek liet Claude eerst weg (drie regels, dus meer lucht onder de kortere
    citaten); Victor wou hem er toch bij. De citaten liggen op elkaar in één
    rastercel, zodat de hoogte vastligt en niets eronder verspringt. Stil bij hover,
    toetsenbordfocus, buiten beeld en bij minder beweging; geen pauzeknop en geen
    aria-live (zie het lint). Op de compacte kaart staan ze onder elkaar.
  - *De compacte weergave blijft* (D1), ook al herhaalt ze letterlijk de inleidingen.
  - *De originele diplomascans blijven in de repo* op GitHub (Victors keuze), ook al
    is die publiek.
  - *Geen zin over wat elke opleiding aan de volgende meegaf* (C7, Victor: skip).
  - *Doelrollen, voorlopig* (B1, Victor koos voorstel A "tijdelijk"): communicatie-
    medewerker, contentmarketeer of projectcoördinator. In de hero als vette
    openingszin "Communicatie, content en projecten." (die vervangt
    "Communicatiewetenschapper.", een diploma en geen functie) en een eigen regel
    eronder met de drie rollen in de inktkleur; ook in de paginatitel, de
    beschrijving voor zoekmachines en gedeelde links, de linkafbeelding en de drie
    PDF's. Niet gekozen (voorstel B): communicatieadviseur, campagnemedewerker
    gedragsverandering en UX-researcher, omdat er voor UX nog geen bewijs op de
    site staat. Wordt later herbekeken.
  - *Geen lichte vlek meer bij de cursor op de knoppen* (E3, Victors vraag).
  - *Wissel tussen licht en donker: "Eclips"* (Victors keuze uit drie voorstellen,
    nov 2026, getoond als video op de echte site). Eerst wisselde alles meteen. Niet
    gekozen: "Vervloeien" (de hele pagina vloeit in 1 s over; halverwege grijzig)
    en "Daglicht" (naar licht stijgt het licht van onderen op, naar donker valt de
    avond van boven, 1,4 s). Ook de bolletjes op het vel papier wisselen met de
    eclips, vanuit het bolletje waarop je klikt (Victors vraag); het typen pauzeert
    zolang. Verfijnd in dec 2026 zonder de vorm te veranderen (Victor: "hakkelig,
    stroef of unfinished"): de oppervlakte groeit gelijkmatig in plaats van de straal,
    de zachte rand begint in een punt in plaats van als vlek, geen overgangen in de
    pagina tijdens de wissel (foto's en knoppen kwamen achter de rand nog na), en de
    menubalk wordt enkel nog in WebKit even dekkend.
  - *Een klik of tik op het vel gaat ook door* (Victors vraag, nov 2026): wie niet
    begreep dat je moet vegen, slepen of swipen, miste de hele site. Een korte klik
    zonder beweging laat het vel weggaan zoals na een veeg; slepen zonder
    loslaten, lang indrukken en de knopjes voor licht en donker doen dat niet. De
    hint blijft enkel het pijltje (suggereren, niet benoemen).
  - *Openingstekst en doelrollen na een vragenlijst* (B1, Victors keuze, nov 2026).
    Uit zijn antwoorden: mensen komen naar hem om iets helder te schrijven, iets
    vorm te geven en om mee te denken; zijn verschil is tekst én beeld zelf maken;
    hij organiseert en houdt het overzicht; analytisch en warm in de omgang; eerst
    uitzoeken, en besluiteloosheid stoort hem; de meeste energie uit contact met
    mensen; wil naar cultuur, media of een bureau, over drie jaar strategie bepalen,
    liever niet lesgeven; één woord om te onthouden: veelzijdig; jeugdwerk niet
    centraal. Gekozen tekst (variant C, "Hoe ik werk"): "Ik schrijf, ontwerp en
    organiseer. Ik denk analytisch en werk graag met mensen: eerst uitzoeken wie ik
    wil bereiken, dan beslissen en maken. Een tekst krijgt bij mij vaak meteen zijn
    beeld, want buiten het werk fotografeer ik ook." Doelrollen: communicatie- of
    PR-medewerker, contentmaker of eventcoördinator, bij voorkeur in de cultuur,
    de media of bij een bureau. Titel en linkafbeelding: "Communicatie, content en
    events". Niet gekozen: variant A (zakelijker, tekst, beeld en website) en B
    (met de 10.000+ bezoekers vooraan, herhaalde "In één oogopslag"); rollen zonder
    sectoren, met junior accountmanager, of de voorlopige set van voorstel A.
  - *Onvindbaar blijven en effecten behouden* (G1 en G2, Victors keuze, nov 2026):
    de noindex blijft, en de fotografie en de effecten blijven, want de doelrollen
    (communicatie of PR, content, events) passen bij een eigen beeldtaal. Daarmee
    vervallen ook D3 (de grote foto's blijven zoals ze zijn) en E3 (geen effecten
    schrappen; enkel de vlek bij de cursor is weg). Nieuwe effecten blijven mega
    subtiel en beloven een actie (zie hoofdstuk 1).
  - *Links naar websites krijgen de hover van "Weinig tijd?"* (Victors vraag, nov
    2026): onderlijn naar het accent, tekst helderder en het pijltje ↗ schuift 2 px
    mee in zijn eigen richting. Vervangt het voorstel "Pijltjes bij links".
  - *Links in de PDF's klikbaar, zoals op de site* (Victors vraag, dec 2026):
    victorvansande.be onder de QR-code zag er niet uit als een link en was niet
    klikbaar. Nu zijn in de twee gestileerde PDF's de links naar een website
    (victorvansande.be, ksaherentals.be) onderlijnd in de kleur van de tekst, met
    het pijltje ↗ zoals `.web-link` op de site; de QR-code zelf is ook een link.
    Mail en telefoon zijn klikbaar (`mailto:`, `tel:`) zonder ander uitzicht. In de
    ATS-versie is alles klikbaar maar ziet niets er anders uit (geen pijltjes, die
    lezen ATS-systemen als rommel). Sollicitatiedocumenten buiten de repo krijgen op
    Victors vraag klassiek blauwe, onderlijnde links.
  - *Vijf mega subtiele effecten* (Victors keuze, nov 2026, alle vijf na video's op
    de echte site): glijdend lijntje onder het menu, knoppen die meegeven, een
    mini-eclips in het icoon licht/donker, een zachte taalwissel en vensters die
    zacht sluiten. Css onder "Mega subtiel" in `style.css`. Niets bij minder beweging.
  - *KSA duidt Over mij aan, met een kleur die over het lijntje loopt* (Victors
    vraag, dec 2026): bij KSA Herentals stond niets onderlijnd in het menu. KSA gaat
    nog steeds over Victor zelf, dus het lijntje blijft onder "Over mij" maar neemt
    het herfstaccent van KSA over (`data-nav="over-mij"` op `#ksa`, ook in de compacte
    weergave). De kleurwissel was een harde overgang van 0,32 s; nu schuift het
    nieuwe accent met een zachte rand over het oude (0,9 s, gemengd in oklab), mee in
    de richting van het scrollen. Zo zie je dat je een nieuw hoofdstuk binnengaat,
    ook als het lijntje zelf op zijn plaats blijft.
  - *Contact in licht op gsm: de foto vloeit over in licht* (Victors keuze B uit
    twee, nov 2026): op gsm is de foto van Contact maar een strook van 290 px, en
    alles eronder (titel, tekst, knoppen, gegevens) liep in de lichte versie als een
    effen donkergroen blok door. Dat las als vergeten, niet als avond. Nu vloeit de
    foto onderaan over in de lichte grond van veld en staat de inhoud in de lichte
    kleuren. Niet gekozen: A (de titel nog in de donkere foto, pas daaronder licht;
    een zware donkere band die uitvloeit). Op de pc en in donker blijft "Avondval".
    Daarbij bleek de foto op gsm ongeveer drie keer ingezoomd (ze vulde het hele blok,
    zo'n 900 px hoog, en je zag maar 32 % van de breedte; Victors opmerking). Nu staat
    ze op gsm op haar eigen verhouding over de volle breedte, in licht en donker.
  - *Bijschrift van de hero op gsm verticaal in de foto* (Victors keuze B uit drie,
    nov 2026): onder 700 px stond het bijschrift als een losse strook tussen de
    menubalk en de foto. Nu staat het klein langs de rechterrand in de foto, van
    onder naar boven te lezen, zoals een fotovermelding in een tijdschrift, en sluit
    de foto meteen aan op de menubalk. Niet gekozen: A (bovenaan links in de foto,
    nog altijd vlak onder de menubalk) en C (rechts onderaan, concurreert met de
    naam en de pil). Op de pc en tablet blijft het boven de foto.
  - *Drie zachte overgangen* (Victors keuze "alle 3", nov 2026): het
    instellingenpaneel en het uitklapmenu op gsm vagen open en dicht (0,2 s), de
    lichtbak vaagt in en uit (0,22 s) en foto's die nog moeten laden vagen in
    (0,45 s). Gebouwd met opacity en visibility in plaats van display, zodat het
    sluiten ook zichtbaar is en de focus bij het openen meteen werkt. Het gsm-menu
    draagt zijn glas ook dicht, anders versprong de tint tijdens het uitvagen. Niets
    bij minder beweging.
  - *Openingszin in het verloop van de knoppen* (Victors keuze C uit vier, nov 2026):
    "Ik schrijf, ontwerp en organiseer." loopt van karmijn naar goud. Daarmee komt
    karmijn, dat spaarzaam blijft, op één plek meer in de hero. Niet gekozen: A
    (openingszin in goud), B (de rollen in goud), D (beide in goud).
  - *Huidige rol, beschikbaarheid en regio onder de naam* (Victors keuze C uit vier,
    nov 2026): sinds de tekst rechts langer werd, bleef onder de naam een groot
    leeg vlak. Die regel staat nu net onder de naam (op de pc in een eigen rij, de
    tekst rechts loopt over beide rijen; de onderste rij vangt de extra hoogte op).
    Op gsm en halve vensters staat ze onder de naam, voor de rest. Niet gekozen: A
    (naam lijnt onderaan uit met de tekst), B (knoppen onder de naam), D (gegevens
    en knoppen onder de naam; liet rechts een gat).
