---
name: solliciteer
description: Maakt voor één vacature een sollicitatiepakket voor Victor Van Sande, een motivatiebrief en een aangepast cv als PDF en een begeleidende mail, in de stijl van victorvansande.be en met inhoud enkel uit zijn site. Gebruik dit als Victor een vacature doorstuurt (pdf, link of tekst) of vraagt om een motivatiebrief, een sollicitatie, een aangepast cv of een sollicitatiepakket.
---

# Sollicitatiepakket

Victor geeft een vacature (pdf, link of geplakte tekst; als argument: $ARGUMENTS).
Jij maakt er een motivatiebrief en een aangepast cv voor, als twee PDF's, en een
begeleidende mail die klaar is om te versturen. Je werkt
alles af zonder tussentijds te vragen. Vraag enkel iets als een harde eis van de
vacature volledig buiten zijn profiel valt, zoals een ander vakgebied of een
verplicht diploma dat hij niet heeft.

Communicatie met Victor gebeurt in het Nederlands.

## 1. Lezen voor je schrijft

- Gebruik de skill `deslop` (anthropic-skills:deslop) als die beschikbaar is, voor
  de documenten en voor je antwoord. Is ze er niet, dan gelden de stijlregels in
  stap 3 alleen.
- Lees `CLAUDE.md` en `SCHRIJFSTIJL.md` in de root van de repo, en je
  geheugennotities over sollicitaties, als die er zijn.
- Haal Victors profiel enkel uit de repo:
  - `index.html`: de site, met de referenties en hun citaten in de `<dialog class="refbox">`;
  - `bronnen/cv-print.html` en `bronnen/cv-print-en.html`.
  Tekst uit html haal je zo:
  `python3 -c "import re,html,sys;s=open(sys.argv[1],encoding='utf8').read();s=re.sub(r'(?s)<(script|style|svg|head)[^>]*>.*?</\1>','',s);print('\n'.join(l.strip() for l in html.unescape(re.sub(r'<[^>]+>','\n',s)).splitlines() if l.strip()))" index.html`
- Zoek het bedrijf op: eerst hun eigen site (via de agent web-fetch of WebFetch),
  en lukt dat niet, een zoekopdracht. Noteer welke bron je gebruikte.
  - Gegevens van derden (klanten, cases, aantal medewerkers) zet je niet in de
    brief. Je meldt ze aan Victor, die ze kan nakijken.
  - Wat in de vacature zelf staat (adres, menu van hun site, eigen woorden) mag je
    wel gebruiken.

## 2. Analyse van de match

Maak voor jezelf, en kort in je antwoord, een tabel: elke eis en taak uit de
vacature tegenover Victors bewijs, met de plek waar dat bewijs staat.

- Benoem de eisen waaraan hij niet voldoet: jaren ervaring, sector, tools,
  beschikbaarheid, rijbewijs, taal.
- Verzin nooit ervaring, tools, cijfers of verantwoordelijkheden.
- Wat je afleidt in plaats van letterlijk leest (een trefwoord dat je uitschrijft
  tot een zin, een doelgroep die je veronderstelt), markeer je voor Victor als
  "na te kijken".

## 3. Motivatiebrief

**Taal.** Die van de vacature. Bij een Engelstalige vacature schrijf je in gewoon
Engels, met dezelfde regels, en de koppen in het Engels ("To", "Date",
"Application FUNCTIE", "Kind regards,").

**Opbouw.** Eén A4, ongeveer 350 tot 420 woorden in vijf alinea's:
1. Waarom deze functie bij dit bedrijf: iets specifieks over het bedrijf of de
   kern van de vacature, met meteen een sterk punt van Victor. Niet openen met
   "Hierbij solliciteer ik"; de kandidaatstelling komt aan het eind van de alinea.
2. Ervaring: Gekkoo en KSA Herentals, gekozen en gewogen naar wat de vacature
   vraagt, met cijfers.
3. Opleiding en inhoud: de master, de masterproef en het portfolio, enkel wat
   relevant is. Ook talen als de vacature erom vraagt.
4. Werkhouding en tools:
   - wat hij al gebruikt;
   - wat hij nog moet leren, eerlijk en kort;
   - één of twee letterlijke stukjes uit een citaat van een referentie. Een citaat
     wordt nooit herschreven, enkel ingekort.
5. Beschikbaarheid en regio (zie de site: voltijds beschikbaar vanaf januari 2027,
   regio Herentals en Antwerpen; kijk na of dat nog zo is), een verwijzing naar
   victorvansande.be, een uitnodiging voor een gesprek.

**Een gat** benoem je in één zin, gevolgd door wat hij wel kan tonen. Niet
verontschuldigen en niet verbloemen.

**Aanhef en slot.**
- Met een naam als de vacature een contactpersoon noemt.
- Anders "Beste [bedrijf]-team,", of "Geachte" bij een formele organisatie zoals
  een overheid of een zorginstelling.
- De vacature spreekt aan met "je" of "jullie": schrijf "jullie". Een formele
  vacature: "u".
- Slot: "Met vriendelijke groeten,".

**Stijl.** Volgens `SCHRIJFSTIJL.md`.
- Wat er niet in mag:
  - em-dashes en en-dashes;
  - een kernwoord schuin als accent (gewoon schuin mag waar het logisch is, zoals een titel);
  - "niet X maar Y" en "van X tot Y";
  - drie bijvoeglijke naamwoorden op een rij over zichzelf;
  - aforismen en uitroeptekens;
  - opvullende AI-taal: passie, gedreven, uitdaging, meerwaarde bieden, in een
    wereld waarin, naadloos, krachtig, zorgvuldig, duik in, ontdek.
- Wat er wel in hoort:
  - zinnen die aan elkaar hangen met Dit/Deze/Dat;
  - voorbeelden die openen met Zo;
  - een wat-staart ("…, wat …");
  - nuance met doorgaans, al dan niet en vrij;
  - Vlaams-formele woorden, en erg of enorm in plaats van zeer.
- Lees de brief na het schrijven nog één keer volledig na op AI-taal, herhaling,
  grammatica (inversie na een voegwoord) en verwijswoorden die nergens naar
  verwijzen.

**Vormgeving.** Start van `.claude/skills/solliciteer/brief-sjabloon.html`.
- Vervang `REPO` door het absolute pad van de repo (in de cloud `home/user/cv`,
  zonder voorste slash na `file:///`).
- Vul de hoofdletterwoorden in: BEDRIJF, adres, e-mail, DATUM VAN VANDAAG,
  FUNCTIE, AANHEF, ALINEA 1 tot 5.
- Laat de kop staan: de naam met portretpil en de gegevens rechts, zoals blad 1 van
  `cv-print.html`, maar zonder de rol onder de naam (Victors keuze, dec 2026).
- Onderwerp en naam onderaan staan in gewone tekst, en de tekst is uitgevuld over de
  volle breedte, zonder automatisch afbreken. Dat staat al in het sjabloon.
- Alle links zijn klikbaar en staan in gedempt blauw (#2c6194), onderlijnd. Dat
  staat al in het sjabloon.
- Past de brief niet op één blad: kort eerst de tekst in. Pas daarna, als het nog
  nodig is, verlaag je `font-size` van body (niet onder 9pt) of de marge tussen de
  alinea's.

## 4. Aangepast cv

Kopieer `bronnen/cv-print.html` (bij een Engelstalige vacature
`bronnen/cv-print-en.html`) naar de werkmap. Zet `<base href="file:///<repo>/bronnen/">` vlak voor de eerste `<link>` in de
kop, zodat lettertypes en foto's laden.

**Wat je aanpast**, enkel met wat op de site staat:
- De rol onder de naam, afgestemd op de vacature. Hij moet zo kort zijn dat de
  gegevens rechts op vier regels blijven.
- Het profiel, vooral de laatste zin: welke rol hij zoekt, afgestemd op deze
  vacature.
- De volgorde van kerncompetenties, tools en kerngebieden: het relevantste eerst,
  met hetzelfde aantal items. De tools moeten op drie volle rijen blijven.
- De nadruk in de beschrijvingen van de rollen. Feiten, data en cijfers blijven
  ongewijzigd.
- Als er plaats is op blad 2: een blok "Selectie uit mijn werk" (`.blk acc-schelde`
  met `.roles` en `.item`; in de kolom `.yr` de soort: Campagne, Print, Beeld) met
  2 tot 4 stukken uit het portfolio of de fotografie op de site die bij de
  vacature passen. Zet het tussen Engagement en Stages.
- De links: vervang de regels `a { … }` en `a.web-link { … }` in de stijl door
  `a, .hd-right b a, .qr-end-txt a { color: #2c6194; text-decoration: underline; text-underline-offset: .2em; text-decoration-thickness: .07em; } a:has(svg) { text-decoration: none; } a.web-link { white-space: nowrap; }`.

**Wat nooit mag:** tools, talen, certificaten of ervaring toevoegen die niet op de
site staan. De masterproef komt niet als apart luik terug (Victors keuze).

**ATS-versie.** Verloopt de sollicitatie via een portaal of scansoftware, maak dan
ook de ATS-versie uit `bronnen/cv-print-ats.html`, met dezelfde inhoudelijke aanpassingen.

## 5. Begeleidende mail

Altijd, ook als de vacature niet om een mail vraagt (via een portaal dient de mail
dan als tekst voor een vrij veld of als opvolging). De mail is volledig af: Victor
kopieert hem en voegt de PDF's toe, zonder iets in te vullen.

**Inhoud.**
- **Aan**: het adres uit de vacature, en de contactpersoon als die er een noemt.
- **Onderwerp**: "Sollicitatie <functie zoals in de vacature>, Victor Van Sande".
  Vermeldt de vacature een referentienummer, dan komt dat erbij.
- **Bijlagen**: de bestandsnamen van de PDF's die hij meestuurt.
- **Tekst**: zo'n 40 tot 70 woorden, in twee korte alinea's, met dezelfde aanhef
  en dezelfde aanspreekvorm (jullie of u) als de brief:
  1. Waarvoor hij solliciteert, dat de vacature hem aanspreekt, en dat cv en
     motivatiebrief in de bijlage zitten.
  2. Beschikbaarheid en een vriendelijke uitnodiging voor een gesprek.
- Geen ervaring, opleiding of andere historiek in de mail (Victors keuze, dec
  2026): die staat al in het cv en de brief.
- **Slot**: "Met vriendelijke groeten," en daaronder Victor Van Sande, 0479 87 81 52
  en victorvansande.be, elk op een eigen regel.

**Toon.** Kort, duidelijk en professioneel, maar vriendelijk. Toon enthousiasme met
woorden, waar het past ("Ik zou erg graag …", "sprak me meteen aan"), maar zonder
uitroeptekens en zonder overdrijven. Dezelfde stijlregels als de brief (stap 3):
geen streepjes, geen AI-taal. Gewone tekst zonder opmaak, zodat hij in elk
mailprogramma goed overkomt.

**Bestand.** Schrijf de mail ook weg als "Mail Victor Van Sande - <Bedrijf>.txt" in
dezelfde map, met de regels Aan, Onderwerp en Bijlagen bovenaan.

## 6. Maken en controleren

- Werk in de scratchpad, in `brieven/<bedrijf>/`.
- Namen:
  - "Motivatiebrief Victor Van Sande - <Bedrijf>.pdf"
  - "CV Victor Van Sande - <Bedrijf>.pdf"
  - "CV Victor Van Sande - <Bedrijf> (ATS).pdf"
- Maak en controleer elk document met één opdracht, vanuit de root van de repo:
  `NODE_PATH=$(npm root -g) node .claude/skills/solliciteer/maak.js <bron.html> "<uit.pdf>"`

Dit script geeft het volgende terug:
- het aantal bladen: de brief moet op precies 1 blad, het cv op precies 2;
- het aantal links;
- het aantal streepjes buiten datums: moet 0 zijn;
- het aantal woorden van de brief;
- de ruimte onderaan en boven de QR-code, en het aantal regels rechtsboven, telkens
  met "ok" of "TE HERSTELLEN";
- per blad een PNG. Bekijk elke PNG: geen overlap, geen afgebroken regels in de
  kop, de zijkolom volledig.

Herstel en draai opnieuw tot alles "ok" is.

## 7. Grenzen

- Niets van een sollicitatie in de repo zetten, niet committen en niet pushen: de
  repo is publiek (CLAUDE.md, "Geen sollicitatie-specifieke cv's").
- Geen mails versturen, geen concepten in Gmail aanmaken en niets indienen, tenzij
  Victor daar uitdrukkelijk om vraagt.

## 8. Wat Victor terugkrijgt

- Beide PDF's (of drie, met de ATS-versie) en het tekstbestand met de mail via
  SendUserFile, met het volledige pad.
- De mail ook in het antwoord zelf, in een codeblok, zodat hij met één klik te
  kopiëren is: eerst Aan, Onderwerp en Bijlagen, dan de tekst.
- De tabel uit stap 2, kort.
- Wat er in het cv veranderd is, in een paar regels.
- Een genummerde lijst met wat hij zelf moet nakijken: gaten, afgeleide beweringen,
  gegevens van derden, de beschikbaarheid.
- De bronnen over het bedrijf, met links.
