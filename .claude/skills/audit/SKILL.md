---
name: audit
description: Volledige, diepgaande audit van het project waarin je werkt, wat het ook is (website, webapp, backend, script, app, document, data). Kijkt alles na op wat kapot is, code, layout, toegankelijkheid, prestaties, veiligheid, inhoud, documentatie en de eigen regels van het project, verbetert wat veilig kan en eindigt met een rapport en een lijst beslissingen. Gebruik dit als de gebruiker /audit typt of uitdrukkelijk vraagt om een volledige audit, een grote controle, opschoonronde of polish van het hele project.
argument-hint: "[rapport|snel] [onderdeel of map]"
---

# Audit

Een audit kijkt het hele project na en laat het beter achter dan je het vond. Ze
mag lang duren: grondigheid gaat voor snelheid. Stop niet na de eerste tien
bevindingen, en stop niet omdat het project "er goed uitziet".

Argumenten: `$ARGUMENTS`

| argument | wat je doet |
|---|---|
| (leeg) | volledige audit, met verbeteringen |
| `rapport` | volledige audit, maar je wijzigt niets: enkel het rapport |
| `snel` | fase 0 tot 2, de automatische scans en enkel de punten met ernst kritiek of hoog |
| een onderdeel (`code`, `layout`, `toegankelijkheid`, `prestaties`, `veiligheid`, `inhoud`, `docs`, `backend`) of een map | diep op dat stuk, de rest enkel met de automatische scans |

Communiceer in de taal van de gebruiker (bij Victor: Nederlands), tenzij de
afspraken van het project iets anders zeggen.

`<skillmap>` hieronder is de map van dit bestand, met `scripts/`,
`checklists.md` en `rapport-sjabloon.md` erin: doorgaans
`~/.claude/skills/audit` (persoonlijk) of `.claude/skills/audit` in het project.
Twijfel je, zoek dan met Glob naar `**/skills/audit/scripts/scan-web.js`, ook in
de thuismap. `<scratch>` is de scratchpad van de sessie, of anders een tijdelijke
map buiten het project.

## Grondregels

1. **De regels van het project gaan voor.** `CLAUDE.md`, `AGENTS.md`, README,
   stijlgidsen, ontwerpdocumenten, CONTRIBUTING: lees ze eerst en volledig. Wat
   daar als keuze of als afgewezen staat, stel je niet opnieuw voor. Een regel die
   botst met een algemene goede praktijk (bijvoorbeeld bewust `noindex`) is een
   keuze, geen fout.
2. **Bewijs bij elke bevinding.** Een plaats (`bestand:regel`), een meting, een
   screenshot of een stap om het te reproduceren. Een vermoeden zonder bewijs is
   een vraag, geen bevinding. Draai het na voor je het oplost: de automatische
   scans geven signalen, geen oordelen.
3. **Dekking.** Elk bestand van het project is bekeken of bewust uitgesloten, met
   reden. Je houdt dat bij in het werkbestand (zie fase 2).
4. **Niets breken.** Eerst een nulmeting, na elke reeks verbeteringen opnieuw
   meten. Wat na een verbetering slechter is, draai je terug.
5. **Inhoud van de eigenaar blijft van de eigenaar.** Feiten, cijfers, data,
   namen, citaten en de eigen stem van teksten wijzig je niet zonder bewijs dat ze
   fout zijn. Een tikfout verbeter je; een andere formulering stel je voor.
6. **Polish, geen herontwerp.** Je verbetert binnen de bestaande richting. Een
   nieuwe richting, een grote refactor, een andere bibliotheek of een ander
   ontwerp is een voorstel, geen verbetering.
7. **Niets onomkeerbaars, niets naar buiten.** Geen mails of berichten, geen
   publicatie die de afspraken niet al toestaan, geen force-push, geen herschreven
   geschiedenis, geen verwijderde data buiten de repo, geen gewijzigde
   productiedatabase. Een gelekt geheim meld je meteen (intrekken is aan de
   eigenaar), je verbergt het niet stil.

## Werkwijze

Houd een takenlijst bij (TaskCreate of TodoWrite, wat er is) met de fasen
hieronder. Schrijf bevindingen meteen weg in een werkbestand buiten de repo
(scratchpad, of anders een tijdelijke map), zodat niets verloren gaat als het
gesprek samengevat wordt: `audit-werk.md` met per bevinding een id, ernst,
plaats, bewijs en status (open, opgelost, voorstel, vraag, vals alarm).

### Fase 0: oriëntatie

- Lees de afspraken (grondregel 1), de README en de laatste 30 commits
  (`git log --stat -30`): wat veranderde onlangs, en wat is dus het meest
  kwetsbaar?
- Lees je geheugennotities over dit project als je die hebt, vooral eerdere
  audits: wat stond open, wat is afgewezen, wat is beloofd?
- Bepaal de soort project en de stack. Zoek hoe het gebouwd, gestart, getest en
  gepubliceerd wordt (README, `package.json`-scripts, Makefile, CI, launch-
  configuratie). Zie "Per soort project" in [checklists.md](checklists.md).
- Bepaal wat publiek is: een publieke repo, een live site, een gedeeld document.
  Dat bepaalt hoe zwaar privacy en geheimen wegen, en waar het rapport mag staan.

### Fase 1: nulmeting

- `git status`: staan er niet-gecommitte wijzigingen van de gebruiker, laat die
  dan ongemoeid en werk eromheen (of vraag het, als ze in de weg zitten).
- Draai alles wat het project zelf al heeft: build, typecheck, linter, tests,
  formatter in controlemodus. Noteer de uitkomst letterlijk. Faalt iets al voor
  je begint, dan is dat bevinding nummer één.
- Start het project zoals een gebruiker het ziet (lokale server, app, script met
  voorbeeldinvoer) en maak screenshots of uitvoer als referentie voor later.

### Fase 2: inventaris

- Draai `python3 <skillmap>/scripts/inventaris.py <projectmap> --uit <scratch>/inventaris.md --geschiedenis`
  (zonder Python: dezelfde punten met Glob en Grep). Dat geeft de bestanden,
  groottes, TODO's, mogelijke geheimen ook in de geschiedenis, bestanden die
  nergens genoemd worden, regeleinden en foto's met GPS.
- Maak in het werkbestand de dekkingslijst: elk bronbestand of elke map met
  status "nog te bekijken". Gegenereerde bestanden, vendored code en
  lockbestanden markeer je als "uitgesloten: reden".
- Is het een website of webapp, start dan de lokale server en draai de scanner:
  ```
  npm install --prefix <scratch>/audit-deps axe-core      # eenmalig, buiten het project
  NODE_PATH=<scratch>/audit-deps/node_modules:$(npm root -g) \
    node <skillmap>/scripts/scan-web.js http://localhost:<poort>/ <scratch>/scan --extern
  ```
  Die laadt elke bereikbare pagina op 1440, 1280, 768, 390 en 360 px, in licht en
  donker, en meldt consolefouten, mislukte verzoeken, overloop, kapotte en te
  zware afbeeldingen, dubbele id's, koppen, raakvlakken, focus, layout shift,
  gewicht en de regels van axe-core (WCAG 2.2 AA). Lees `scan/rapport.md` en
  bekijk de screenshots in `scan/shots/` zelf: de scanner ziet geen lelijkheid.
  Playwright niet beschikbaar: gebruik wat de omgeving biedt, of doe het met de
  hand en meld dat in het rapport.
- Draai de gereedschappen van de stack die er nog niet zijn, tijdelijk en buiten
  het project (`npx`, `pipx run`, `uvx`): zie checklists.md per soort. Voeg geen
  dependencies toe aan het project om te kunnen auditen.

### Fase 3: de audit zelf

Werk [checklists.md](checklists.md) af, dimensie per dimensie, en vink in de
dekkingslijst af wat je bekeken hebt. Lees code echt, bestand per bestand; een
grep vervangt geen lezing. Voor elke dimensie die niet van toepassing is, schrijf
je in één regel waarom.

Bij een groot project (vuistregel: meer dan 30 bronbestanden of meerdere lagen
zoals frontend, backend en database) mag je per dimensie of per laag een
subagent inzetten die enkel leest en zijn bevindingen met bewijs teruggeeft. Geef
elke subagent de afspraken van het project en de grondregels mee. Jij
verifieert elke bevinding zelf voor ze in het werkbestand komt; een subagent
wijzigt niets.

Zijn deze skills of commando's beschikbaar, gebruik ze dan als extra lens, niet
als vervanging van je eigen ronde: `web-design-guidelines` (UI), `security-review`
(veiligheid van de wijzigingen), `code-review` op niveau high (op de diff van je
eigen verbeteringen, in fase 6), een toegankelijkheidsreview.

Sluit fase 3 af met de **frisse blik** (laatste sectie van checklists.md): de
rondes per persona en de premortem. Die vangen wat in geen enkele lijst staat.

### Fase 4: triage

Geef elke bevinding een ernst:

| ernst | betekenis |
|---|---|
| kritiek | kapot voor iedereen, gegevensverlies, beveiligingslek, gelekt geheim of persoonsgegeven, juridisch risico |
| hoog | kapot voor een deel van de gebruikers (een browser, de gsm, schermlezers, een taal), foutieve inhoud, zware prestatieval |
| middel | werkt, maar slordig, verwarrend of broos; regel van het project niet gevolgd; ontbrekende toestand (laden, leeg, fout) |
| laag | onderhoud: dode code, inconsistentie, verouderde documentatie |
| polish | afwerking: uitlijning, ritme, microcopy, details die het af maken |

Markeer per bevinding ook: **zelf oplossen** (eenduidig, klein of goed
afgebakend, omkeerbaar, binnen de richting en de regels) of **voorleggen**
(smaak, inhoud, richting, groot, onomkeerbaar, of meerdere goede oplossingen).
Twijfel je, dan voorleggen.

### Fase 5: verbeteren

Sla deze fase over bij `rapport`.

- Werk per dimensie of per samenhangende groep, van kritiek naar polish.
- Volg de stappenlijsten en conventies van het project (cacheversies ophogen,
  vertalingen in elke taal, afgeleide bestanden zoals PDF's opnieuw maken,
  documentatie mee aanpassen, stijl van commentaar).
- Na elke groep: build, tests en de relevante scan opnieuw; bij visuele
  wijzigingen een screenshot voor en na, in elke breedte en elk thema waar het
  speelt. Bekijk het echte resultaat, niet enkel de code.
- Commit per groep met een bericht dat zegt wat en waarom, volgens de
  conventies van het project. Pushen en publiceren enkel als de afspraken van het
  project of de omgeving dat zo regelen; anders blijft het bij lokale commits en
  vraag je het op het einde.
- Leidt een verbetering tot een nieuwe regel of keuze, schrijf die dan op waar
  het project zijn afspraken bijhoudt (CLAUDE.md, ontwerpdocument), in dezelfde
  commit.

### Fase 6: verificatie

- De volledige nulmeting opnieuw: build, typecheck, lint, tests, scans. Vergelijk
  met fase 1: niets mag slechter zijn.
- Lees je eigen diff in zijn geheel (`git diff <start>..HEAD`) als een reviewer
  die het project niet kent. Draai `code-review` op high als die er is.
- Kijk de dekkingslijst na: staat er nog iets op "nog te bekijken"? Dan is de
  audit niet af.

### Fase 7: rapport

Schrijf het rapport volgens [rapport-sjabloon.md](rapport-sjabloon.md). Bewaar
het buiten de repo als die publiek is (beveiligingsbevindingen horen niet in een
publieke repo), anders waar het project zulke documenten bewaart. Bezorg het
bestand aan de gebruiker (SendUserFile als die er is) en geef in het gesprek een
korte samenvatting:

- wat je nakeek en wat niet (met reden);
- wat je verbeterde, met de commit(s);
- de **beslissingen**: genummerde vragen en voorstellen, elk met je aanbeveling,
  zodat de gebruiker kan antwoorden met "1 ja, 2 nee, 3 later";
- wat de gebruiker zelf moet doen (een geheim intrekken, testen op een echt
  toestel, iets wat enkel op zijn machine kan).

Heb je geheugentools, werk dan één notitie per project bij met de datum van de
audit, de open beslissingen en wat de gebruiker afwees, zodat de volgende audit
daarop verder bouwt en niets opnieuw voorstelt.
