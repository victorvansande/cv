#!/usr/bin/env python3
"""De teksten vanaf 1 januari 2027 (26 dec 2026, Victors akkoord): zijn rol bij Gekkoo is dan
voorbij en hij is voltijds beschikbaar. Eén keer te draaien vanuit de root van de repo:

    python3 tools/januari.py            past alles aan (site, PDF-bronnen, linkafbeelding, skill)
    python3 tools/januari.py --proef    kijkt enkel na of elke tekst nog te vinden is

Daarna: tools/pdf.js, tools/og.js cv, alles nakijken, ONTWERP.md en CLAUDE.md bijwerken en dit
bestand verwijderen. Heeft Victor intussen een nieuwe job, dan eerst de teksten hieronder aanpassen.
Vindt het een tekst niet (of twee keer), dan stopt het voor er iets geschreven is."""
import re, sys

W = {
  "index.html": [
    ('data-i18n="tldr_role_val"><b>Fondsenwerver</b> bij Gekkoo<', 'data-i18n="tldr_role_val"><b>In loondienst</b> of freelance<', 1),
    # het icoon ernaast: van de hand met de munt naar een tas (allebei Streamline Flex)
    ('<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M10.33 6.835c2.027 0 3.167-1.14 3.167-3.167S12.357.5 10.33.5S7.162 1.64 7.162 3.668c0 2.027 1.14 3.167 3.168 3.167m0-3.78V4.28M.672 6.656l.713-.044a8 8 0 0 1 2.448.227l1.183.298a1.335 1.335 0 0 1-.56 2.608l-1.117-.2l3.938.707l4.078-.968a1.25 1.25 0 0 1 .76 2.376l-3.263 1.325a7 7 0 0 1-4.97.114L.5 11.9"/>',
     '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.64c-1.475 0-3.017 0-4.31.23a1.55 1.55 0 0 0-1.24 1.2c-.21.97-.21 1.874-.21 3.25s0 2.28.21 3.25a1.55 1.55 0 0 0 1.24 1.199c1.293.23 2.835.23 4.31.23s3.017 0 4.31-.23a1.55 1.55 0 0 0 1.24-1.2c.21-.969.21-1.873.21-3.25c0-1.375 0-2.28-.21-3.249a1.55 1.55 0 0 0-1.24-1.2c-1.293-.23-2.835-.23-4.31-.23m-2.4 0V3a2 2 0 0 1 2-2h.8a2 2 0 0 1 2 2v.64"/><path d="M1.247 7L6.37 8.71a2 2 0 0 0 1.267 0L12.76 7"/></g>', 1),
    ("· teamleider bij Gekkoo, mijn huidige werkgever<", "· mijn teamleider bij Gekkoo<", 2),
    ("Sinds mei 2026 werk ik bij Gekkoo, waar communicatie, content en organisatie samenkomen.",
     "In 2026 werkte ik bij Gekkoo, waar communicatie, content en organisatie samenkwamen.", 1),
    ('data-i18n="job_eyebrow">Huidige werkgever<', 'data-i18n="job_eyebrow">Laatste werkgever<', 1),
    ("Ik werf fondsen bij bedrijven", "Ik wierf fondsen bij bedrijven", 1),
    (" Deze rol loopt tot en met 31 december 2026.", "", 1),
    ("Vanaf januari 2027 ben ik voltijds beschikbaar, in loondienst", "Ik ben voltijds beschikbaar, in loondienst", 1),
    ("Teamleider bij mijn huidige werkgever<", "Mijn teamleider in 2026<", 1),
    ("Dec 2026", "Jan 2027", 1),
  ],
  "i18n.js": [
    ("tldr_role_val: `<b>Fundraiser</b> at Gekkoo`", "tldr_role_val: `<b>Employed</b> or freelance`", 1),
    ("· team leader at Gekkoo, my current employer`", "· my team leader at Gekkoo`", 1),
    ("I have worked at Gekkoo since May 2026, where communication, content and organisation come together.",
     "In 2026 I worked at Gekkoo, where communication, content and organisation came together.", 1),
    ("job_eyebrow: `Current employer`", "job_eyebrow: `Most recent employer`", 1),
    ("I raise funds from companies", "I raised funds from companies", 1),
    (" This role runs until 31 December 2026.", "", 1),
    ("From January 2027 I am available full-time, employed", "I am available full-time, employed", 1),
    ("Team leader at my current employer`", "My team leader in 2026`", 1),
    ("footer_updated: `Dec 2026`", "footer_updated: `Jan 2027`", 1),
  ],
  "portfolio/index.html": [
    ('data-en="Available full-time from January 2027">Voltijds beschikbaar vanaf januari 2027<',
     'data-en="Available full-time">Voltijds beschikbaar<', 1),
  ],
  "bronnen/cv-print.html": [
    ("<span>· Fondsenwerver bij Gekkoo</span>", "<span>· In loondienst of freelance</span>", 1),
    ("Voltijds beschikbaar vanaf januari 2027<br>", "Voltijds beschikbaar<br>", 1),
    (" Deze rol loopt tot en met 31 december 2026.", "", 1),
  ],
  "bronnen/cv-print-en.html": [
    ("<span>· Fundraiser at Gekkoo</span>", "<span>· Employed or freelance</span>", 1),
    ("Available full-time from January 2027<br>", "Available full-time<br>", 1),
    (" This role runs until 31 December 2026.", "", 1),
  ],
  "bronnen/cv-print-ats.html": [
    ("Communicatie, content en events; fondsenwerver bij Gekkoo tot en met 31 december 2026<", "Communicatie, content en events<", 1),
    ("Voltijds beschikbaar vanaf januari 2027, in loondienst", "Voltijds beschikbaar, in loondienst", 1),
    (" Deze rol loopt tot en met 31 december 2026.", "", 1),
  ],
  "bronnen/og-cv.html": [
    ("</b> · Fondsenwerver bij Gekkoo<", "</b> · Regio Herentals en Antwerpen<", 1),
  ],
  ".claude/skills/solliciteer/SKILL.md": [
    ("voltijds beschikbaar vanaf januari 2027,", "voltijds beschikbaar,", 1),
  ],
  ".claude/skills/solliciteer/brief-sjabloon.html": [
    ("Voltijds beschikbaar vanaf januari 2027<br>", "Voltijds beschikbaar<br>", 1),
  ],
}

nieuw, fout = {}, []
for pad, paren in W.items():
    t = open(pad, encoding="utf-8", newline="").read()
    for oud, nw, keer in paren:
        n = t.count(oud)
        if n != keer:
            fout.append(f"{pad}: {n} keer in plaats van {keer}: {oud[:70]}")
        t = t.replace(oud, nw)
    if pad == "index.html":  # de Engelse teksten niet uit de cache
        t = re.sub(r"(i18n\.js\?v=)(\d+)", lambda m: m[1] + str(int(m[2]) + 1), t)
    nieuw[pad] = t
if fout:
    sys.exit("Niets aangepast:\n  " + "\n  ".join(fout))
if "--proef" in sys.argv:
    sys.exit(print("Alles nog te vinden.") or 0)
for pad, t in nieuw.items():
    open(pad, "w", encoding="utf-8", newline="").write(t)
print("Aangepast:", ", ".join(nieuw))
