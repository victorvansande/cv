# Huisstijl

Alle regels als tekst, om mee te geven aan wie of wat er verder aan bouwt. De uitleg met beelden staat in het boekje (`huisstijl-boekje.pdf`), de code in `huisstijl.css` en een werkend voorbeeld in `voorbeeld.html`. Wijzig je hier een maat, pas ze dan ook in de css aan.

## De kern

Met deze zes kom je er al. De rest van dit bestand is naslag, voor als je iets precies wil weten.

1. **Twee letters.** Big Shoulders Display voor titels en grote cijfers, Familjen Grotesk voor al de rest.
2. **Vier tekstmaten.** 13, 14,5, 16 en 19 px. Daarboven staan enkel de ondertitel en de titel van een hoofdstuk.
3. **Eén huisrood.** Karmijn, `#c23a50` in licht en `#d75363` in donker, met het goud van het logo ernaast. Het staat in alles wat bij geen foto hoort.
4. **Drie hoeken.** 6 px voor een knop, 12 px voor een foto of een vlak, 16 px voor een venster.
5. **Eén knop.** Een vlak in een diepere toon van de grond, met rechts de pil uit het logo.
6. **Eén soort glas.** Voor alles wat over de pagina zweeft: `blur(14px) saturate(2.4)`.

## Beginnen

1. Laad `fonts/fonts.css` en daarna `huisstijl.css`. Licht is de standaard, `data-modus="donker"` op `<html>` geeft de donkere versie.
2. Geef elk hoofdstuk een palet (`class="hoofdstuk p-schelde"`). Alles erin kleurt mee via `--grond`, `--inkt`, `--zacht`, `--gedempt`, `--lijn` en `--accent`.
3. Zet de kop op `.kop`: `.titel` in vier van de twaalf kolommen, `.ondertitel` en `.inleiding` in de acht ernaast.
4. Kies elke maat uit de lijst hieronder. Valt iets er net tussen, neem dan de dichtstbijzijnde.
5. Heeft een hoofdstuk geen sterke foto, geef het dan `.p-huis`: de gewone grond met het huisrood.

## Principes

1. **Rust eerst.** Een effect dat enkel opvalt om op te vallen, gaat eruit.
2. **Kleur uit eigen beeld.** Elk palet begint bij de eigen foto van het hoofdstuk: één kleur komt eruit, de andere is haar buur of haar tegenkleur.
3. **Beweging is een antwoord.** Wat niet klikbaar is, beweegt niet. Bijna niets start vanzelf.
4. **Eén regel, overal.** Wat hetzelfde is, ziet er hetzelfde uit en doet hetzelfde.
5. **Alles kleurt mee** met het hoofdstuk in beeld, ook balken en zwevende knoppen.
6. **Elk gegeven één keer.** Geen twee knoppen of links die hetzelfde doen.
7. **Een plaats met een reden.** Alles staat op een lijn die ergens uit volgt.
8. **Eerst tonen, dan kiezen.** Opties naast elkaar op het echte ontwerp.

## Logo en pilletje

- Een V in Big Shoulders Display 800 met een pilletje ernaast: 11 op 16, hoeken 14 % van de hoogte, afstand 3/16 van de hoogte.
- Verloop van links naar rechts: licht `#c23a50`, `#d8734d` (55 %), `#dfa050`; donker `#d75363`, `#e4865f` (55 %), `#f0c27e`.
- De naam met het pilletje erachter is één woordmerk: letterafstand .04 em, het pilletje .24 em erachter, .55 op .8 em. Enkel de maat mag verschillen, de verhouding nooit.
- Het pilletje staat vlak na een naam (verloop), voor een trefwoord (accent), tussen twee feiten en op een lint. Klein komt het nergens anders. Gewone opsommingen houden een puntje.
- Het logo beweegt niet en opent niets.

## Merk en beeld

Groot gezet is de pil een kader voor eigen beeld. Er zijn vier manieren; kies er één per ontwerp en houd de rest stil.

- **Foto in de pil** (`.merk .merk-foto`). De foto vervangt het verloop. De V en de grond krijgen elk een kleur uit die foto, de ene diep en de andere licht, minstens 3 op 1. Het logo mag rechts en onderaan van het blad lopen, de V blijft bovenaan en links heel. Vanaf 20 mm of 80 px hoog, kleiner blijft het verloop.
- **Scherpstellen** (`.scherpstel` met `.venster-pil`). De foto is wazig, enkel in de pil scherp. De pil ligt op het onderwerp, 40 tot 70 % zo hoog als het beeld, zonder rand of schaduw. Waas 7 % van de kortste kant, `saturate(1.6) brightness(1.1)`, met een fijne korrel over het wazige deel.
- **Gloed** (`.gloed`). Een foto vervaagd tot enkel de kleur overblijft, met korrel. Het logo in één lichte tint in het midden (`.merk-een`, `#fff3e6`).
- **Venster over een woord** (`.woordvenster`). Het woord is wazig (8 % van de lettergrootte, 85 % dekking) en in de pil scherp. De grond in de pil is exact die eromheen, met een zachte schaduw. Hetzelfde woord staat ergens ook gewoon leesbaar.

Omgekeerd kan ook (`.glas .pilvak`): een scherpe foto met de pil als matte plek, voor een titel en hoogstens drie regels.

Kleur van het logo: op een effen grond een V in inkt met het verloop, op een foto of gloed alles in één tint (licht op donker beeld, diep op licht beeld). Op een scherpe foto staat het klein, op een rustig deel, of als helder glas zonder rand in de hoek rechtsboven. Is het beeld te licht voor 3 op 1, verschuif het dan; donkerder maken geeft modderige kleuren.

Combinaties (V, grond): Amsterdam `#c23a5e` op `#d8e6cb`, theaterzaal `#f56167` op `#25070d`, kampeerveld `#1f3a28` op `#f0c48c`, station `#f0b468` op `#1a1310`, strand `#7a4a24` op `#c3d6ea`, kampvuur `#ff7a45` op `#161a3a`.

Gebruik op een site die lang openstaat een vooraf vervaagd beeld, dat scrolt lichter. De css rekent met container-eenheden (Safari 16, Chrome 105, Firefox 110 of recenter).

## Kleur

| Palet | Licht: grond, inkt, zacht, gedempt, lijn, accent | Donker: grond, inkt, zacht, gedempt, lijn, accent |
|---|---|---|
| Eclips (`.p-eclips`) | `#fbf9f6` `#1b1612` `#4d453d` `#72685e` `#e7d5c0` `#975d22` | `#131111` `#efe9e2` `#c9c1b8` `#9a9087` `#3d3022` `#e0a870` |
| Schelde (`.p-schelde`) | `#e0ebf8` `#141a21` `#46505b` `#5e6975` `#d0dde9` `#3a546a` | `#161923` `#e8edf2` `#bfc8d1` `#8d98a4` `#2e3543` `#a7bccd` |
| Theater (`.p-theater`) | `#fee0e0` `#211113` `#573d40` `#796062` `#f2d0d2` `#ab2833` | `#25070d` `#f5e4e2` `#dcbfbc` `#b08f8b` `#531d22` `#f56167` |
| Centraal (`.p-centraal`) | `#e1efef` `#121a1b` `#435456` `#5c6c6e` `#cee0e0` `#2c6a6c` | `#0f191c` `#e7eff0` `#c0cfd1` `#8ea0a3` `#263a3e` `#7fb8b8` |
| Spiegeling (`.p-spiegel`) | `#e2e8fa` `#131620` `#444b5c` `#606778` `#d4daeb` `#a74221` | `#131621` `#ebedf3` `#c5cad6` `#939aab` `#2a3041` `#e8663c` |
| Gracht (`.p-gracht`) | `#def5eb` `#121a17` `#42514b` `#606f69` `#cee2d9` `#b23a5a` | `#0f1a18` `#ebf2ef` `#c4d0cb` `#91a39c` `#263834` `#f08aa0` |
| Herfst (`.p-herfst`) | `#f9edcf` `#1d1a10` `#4f4835` `#726a55` `#e8dab4` `#925614` | `#17180f` `#f1e9dc` `#d5c9b5` `#a59880` `#3f3723` `#e4a55b` |
| Veld (`.p-veld`) | `#e1f5dc` `#121a13` `#445043` `#626f60` `#d0e2ca` `#506e28` | `#112014` `#eef1e9` `#c9d2c4` `#97a493` `#273d2c` `#f0d4ac` |

- **De regel.** Eén van de twee kleuren (grond of accent) komt altijd uit de foto. De andere is haar buur of haar tegenkleur op de kleurencirkel. Zo staat petrol tegenover het goudlicht in de foto van Centraal, en ligt karmijn naast het goud van Eclips. Voor een negende palet volstaat dus één sterke tint in een foto.
- **Waar het accent staat.** Grote titels, grote cijfers, pilletjes, iconen, en alles waar je op kan klikken. Ook de periode die een rij opent, halfvet. Labels en andere gewone tekst staan in de zachte inkt, anders wijst het accent niets meer aan.
- **Zonder sterke foto** (`.p-huis`): de gewone grond met het huisrood als accent, hoogstens één of twee keer per project. Neem geen stockfoto en leen geen palet van een ander hoofdstuk.
- Naast elkaar moeten twee paletten duidelijk in tint verschillen. Deze volgorde werkt.
- Tekst haalt minstens 4,5 op 1, knoppen en streepjes minstens 3 op 1.
- Buiten de hoofdstukken: licht `#f6f1ea` met inkt `#1b1612`, donker `#131111` met inkt `#efe9e2`.
- **Huisrood**, karmijn `#c23a50` (donker `#d75363`): een schakelaar die aanstaat, één regel op papier, en alles wat bij geen foto hoort. Eerst waren er drie bijna gelijke roden, met wijnrood `#96324e` in de schakelaars. Theaterrood en roze blijven, want die horen bij hun foto.
- Links in een formeel document: `#2c6194`, onderlijnd.
- Meng kleuren in OKLab, niet in OKLCH. Een vlak is een diepere toon van de grond, nooit een laagje accent.
- Lichte gronden mogen kleur hebben, donkere mogen niet bijna zwart zijn.

## Letters

- **Big Shoulders Display** 800 (titels, namen) en 700 (nummers): hoofdletters, accent, regelhoogte .84.
- **Familjen Grotesk** 400, 500 en 600: al de rest, regelhoogte 1,6. Geen andere lettertypes.

| Maat | Scherm | Gsm (tot 700 px) | Blad A4 | Waarvoor |
|---|---|---|---|---|
| Klein | .8125 rem (13 px) | .78125 rem (12,5 px) | 7,5 pt | labels, datums, bijschriften, duur |
| Ui | .90625 rem (14,5 px) | .875 rem (14 px) | 8,3 pt | menu, knoppen, uitleg in kaarten en kolommen |
| Basis | 1 rem (16 px) | .9375 rem (15 px) | 9 pt | lopende tekst, kopjes in kaarten |
| Kop | 1.1875 rem (19 px) | 1.0625 rem (17 px) | 10,5 pt | koppen van rijen, inleiding van een opening, citaten |
| Ondertitel | 1.35 tot 1.75 rem (tot 28 px) | 1.1875 rem (19 px) | 13 pt | de zin naast een titel, gewicht 600 |
| Titel | 5.25 rem (84 px) | 2.75 tot 4 rem | 19 tot 24 pt | Big Shoulders 800 |

- Een label staat in hoofdletters, op de maat klein, gewicht 600, letterafstand .14 em, in de zachte inkt en zonder punt.
- Eerst waren er zeven tekstmaten, waarvan vier stappen kleiner waren dan een pixel. Een heel vol blad A4 mag de stappen wel dichter bij elkaar leggen: labels op 7 pt, tekst op 8,9 pt en koppen op 9,3 pt.
- **De titel heeft één vaste maat.** Zijn rang hangt zo niet af van het aantal letters. Uitzondering: op een pagina met weinig hoofdstukken mag de titel zijn kolom vullen en op 36 px van de tekst ernaast eindigen. Een heel kort woord wordt dan te groot, dus kies een langere titel.
- De bovenkant van de hoofdletters van titel en ondertitel ligt gelijk.
- Geen kort woord alleen op de laatste regel: `text-wrap: pretty` voor lopende tekst, `balance` voor een titel of een korte zin.
- Hoogstens 70 tekens per regel. Een punt als scheiding hangt aan het woord ervoor. Een lijst breekt overal op dezelfde plaats.
- Lange samenstellingen breken op hun naad, enkel als er anders een gat valt, en nooit in een titel. Gebogen apostrofs.

## Vorm

- Raster van 12 kolommen, 24 px ertussen (gsm 16), breedte 1320 px, marge 40 px (gsm 16). Stappen van 4 px.
- Zichtbare afstand: rond 80 px tussen hoofdstukken (gsm 42 tot 55), 60 tot 70 tussen blokken (gsm 40 tot 60), 12 tot 24 tussen kop en inhoud.
- Hoeken: 6 voor een knop, 12 voor een foto of een vlak, 16 voor een venster. Daarnaast 4 voor iets heel kleins (een blokje, een balk in een grafiek) en 10 voor een menu, een klein beeld of een zwevende knop. Geen ronde pillen, behalve de schakelaar.
- Schaduw enkel als iets zweeft: menu `0 24px 48px -16px rgb(0 0 0/.6)`, venster `0 32px 72px -28px rgb(0 0 0/.75)`.
- Een lijn van 1 px tussen rijen, nooit onder de laatste en niet waar een kop, icoon of kaart al opdeelt.
- Een druk blok krijgt `.paneel`: 12 px hoeken, 28 px opzij, geen rand. Een rustig blok blijft zonder.
- Glas voor balk, menu, venster en zwevende knop: `blur(14px) saturate(2.4)` met `contrast(.55) brightness(1.38)` in licht en `contrast(.62) brightness(.72)` in donker. Dekking van de grond 42/40 % (balk), 82/78 % (menu), 76/74 % (venster). Geen lichtrand, gloed of breking.

## Onderdelen

- **Grote knop** (`.knop`, 44 px): een handeling die op zich staat, zoals “Meer details”. Een vlak in een diepere toon van de grond, zonder rand, met halfvette tekst in de inkt. Rechts staat de pil uit het logo (30 op 44, dus 11 op 16) in het accent, met een icoon dat zegt wat er gebeurt. Bij hover groeit de pil in 0,32 s tot ze de knop vult. Wie teruggaat, heeft de pil links (`.knop-terug`).
- **Kleine knop** (`.knop-klein`, 36 px met een raakvlak van 44): iets bij een rij, een titel of een venster. Hetzelfde vlak zonder pil, want op elke rij een pil wordt druk. Bij hover loopt het verloop in (0,14 s in, 0,3 s uit). Een teken ervoor staat in het accent.
- **Het verloop** loopt in één richting: in licht van diep naar het accent, in donker van het accent naar licht, met een grijze korrel erop. Het staat stil. In het palet Eclips is de knop karmijn.
- **Elke knop** wordt 3 % kleiner bij het indrukken. Twee knoppen horen samen op één rij, ook op een gsm.
- **Wanneer een knop anders mag zijn.** Op een foto of zwevend over de pagina is hij glas (`.glas .knop-glas`). In de menubalk en bij een keuze heeft hij een dunne rand (`.keuze`). Een kaart die in haar geheel klikbaar is, blijft een kaart. Een kruisje is hetzelfde vlak zonder pil (`.kruisje`). Iets anders komt er enkel bij met een regel die hier staat.
- **Link.** ↗ voor een andere website, → voor een eigen pagina. Het pijltje schuift 2 px mee. De pijltjes → ← ↗ ↑ ↓ ↔ zijn zelf getekend en zitten in `fonts/fonts.css`, dus je typt ze gewoon.
- **Focus.** 2 px in het accent, op 3 px afstand.
- **Iconen.** Streamline Flex (lijn, CC BY 4.0, met naamsvermelding), 16 tot 18 px, in het accent, nooit in een schijf. Eén lijndikte: op ware grootte 1,5 px met ronde uiteinden, dus `stroke-width` is 1,5 × de viewBox gedeeld door de maat (2 bij 18 px op een raster van 24).
- **Trefwoorden.** Halfvet met een pilletje ervoor, zonder vak of hover.
- **Schakelaar.** Aan is het huisrood. Twee standen wisselen waar je ook klikt.
- **Foto’s.** Eigen werk, natuurlijk licht, op eigen verhouding. In rust `saturate(.78) contrast(.92) brightness(1.03)`, donker `saturate(.8) contrast(.95) brightness(.93)`, bij hover volle kleur en 2 % zoom. 1600 px, zonder locatiegegevens. Geen bijschriften onder sfeerfoto’s.

## Staten en gegevens

- **Uitgeschakeld** (`aria-disabled="true"` op `.knop`). Dezelfde vorm, met de pil in grijs en de tekst in de gedempte inkt. Eronder staat in één zin waarom het nog niet kan (`.waarom`). De knop blijft bereikbaar met Tab en reageert niet op hover. Verberg hem enkel als de handeling hier nooit kan.
- **Focus.** Overal dezelfde ring, 2 px in het accent op 3 px afstand, enkel bij de Tab-toets.
- **Gelukte actie** (`.gelukt` met `role="status"`). Een vinkje in het accent en één zin in de verleden tijd, op de plaats waar de knop stond. Ze blijft staan tot iemand verder gaat. Nooit groen, want de tekst zegt al dat het gelukt is, en nooit als melding in een hoek van het scherm.
- **Tabel** (`.tabel`). Enkel dunne lijnen tussen de rijen, geen vakken of strepen. Namen links, cijfers rechts en even breed (`tabular-nums`), koppen als label. Een brede tabel schuift in haar eigen vak (`.tabel-vak`).
- **Grafiek** (`.grafiek`). Gewone balken of een lijn, met het cijfer erbij. Enkel waar het om gaat staat in het accent, de rest in een grijze toon van de inkt. Balken beginnen op nul. Hoogstens drie reeksen in tinten van één kleur, elk met de naam ernaast; anders maak je er meer kleine grafieken van. De titel zegt wat je ziet en in welke eenheid.
- **Hoofdstuk zonder sterke foto** (`.p-huis`). Zie Kleur.
- Voor een veld om iets in te vullen is er nog geen regel, want er is er nog geen gemaakt.

## Beweging

- Gewoon `.2,.7,.2,1`, hover `.2,0,0,1`, glijden `.32,.72,0,1`, kleur `.45,.05,.25,1` (cubic-bezier).
- Menu 0,2 s, rij die openklapt 0,4 s, foto die laadt 0,45 s (tot dan staat er een wazig beeldje van dezelfde foto), licht naar donker 1,2 s als groeiende cirkel vanuit de knop. Eén opening mag, hoogstens 3 s en één keer per bezoek: het logo schuift uit tot de naam terwijl het licht opkomt. Wat daarna beweegt, antwoordt op het scrollen: een foto die iets trager schuift, pilletjes die groeien, iconen die zich tekenen, balkjes die vollopen. Wie scrolt, laat ze vier keer sneller lopen.
- De grond verkleurt geleidelijk met het scrollen, op één vaste laag achter de pagina.
- Alles heeft een stille variant voor minder beweging.

## Gsm (tot 700 px)

Balk onderaan met drie tot vijf hoofdstukken, rijen die openklappen, kaarten die uitsteken en vervagen aan de rand, foto’s van rand tot rand (5 op 2), en een opening die precies op één scherm past. Tekst minstens 12 px. Test op een iPhone en een Android.

## Papier

- Wit, met de lichte accenten. Labels met hoogstens .6 pt letterafstand, links klikbaar, paginanummer onderaan in het midden.
- Kaartje van 85 op 55 mm met gewone inkt en weinig tekst, vooraan één groot beeld uit “Merk en beeld”. QR-code van 14 mm met vloeiende blokjes, bijna rechte hoekogen, donker op een licht vlak. Test ze voor de druk.

## Taal

- Sober en vriendelijk. Zinnen hangen aan elkaar met “dit” en “deze”, een voorbeeld begint met “Zo”, nuance met doorgaans, vrij en al dan niet. Vlaams Nederlands.
- Nooit: gedachtestreepjes, een schuin accentwoord in een kop, koppen met een tegenstelling, “van X tot Y”, “niet X maar Y”, spreuken, uitroeptekens, superlatieven, emoji.
- Verzin geen cijfers of feiten.

## Bewust weggelaten

Lens of licht rond de cursor, eigen cursor, oplopende tellers, golvende knoppen, spiegelende tekst, lange intro’s, bibliotheken voor glad scrollen, carrousels en draaiende ringen, waaiers, polaroids, hoge donkere kaarten, puntjestekeningen, vakjes rond trefwoorden, gloed rond glas, iconen in schijven, het sterretje ✦, lijntjes als versiering, tijdlijnen met bolletjes, knoppen in de opening, dubbele links, knoppen met een dunne rand als standaard, een accent op gewone labels, zeven tekstmaten.
