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
    ('data-i18n="tldr_role_val">Fondsenwerver bij Gekkoo<', 'data-i18n="tldr_role_val">In loondienst of freelance<', 1),
    ("· teamleider bij Gekkoo, mijn huidige werkgever<", "· mijn teamleider bij Gekkoo<", 2),
    ("Sinds mei 2026 werk ik bij Gekkoo, waar communicatie, content en organisatie samenkomen.",
     "In 2026 werkte ik bij Gekkoo, waar communicatie, content en organisatie samenkwamen.", 1),
    ('data-i18n="job_eyebrow">Huidige werkgever<', 'data-i18n="job_eyebrow">Laatste werkgever<', 1),
    ("Ik werf fondsen bij bedrijven", "Ik wierf fondsen bij bedrijven", 1),
    (" Deze rol loopt tot en met 31 december 2026.", "", 1),
    ("Vanaf januari 2027 ben ik voltijds beschikbaar, in loondienst", "Ik ben voltijds beschikbaar, in loondienst", 1),
    ("Mijn teamleider bij mijn huidige werkgever.", "Mijn teamleider bij Gekkoo.", 1),
    ("Dec 2026", "Jan 2027", 1),
  ],
  "i18n.js": [
    ("tldr_role_val: `Fundraiser at Gekkoo`", "tldr_role_val: `Employed or freelance`", 1),
    ("· team leader at Gekkoo, my current employer`", "· my team leader at Gekkoo`", 1),
    ("I have worked at Gekkoo since May 2026, where communication, content and organisation come together.",
     "In 2026 I worked at Gekkoo, where communication, content and organisation came together.", 1),
    ("job_eyebrow: `Current employer`", "job_eyebrow: `Most recent employer`", 1),
    ("I raise funds from companies", "I raised funds from companies", 1),
    (" This role runs until 31 December 2026.", "", 1),
    ("From January 2027 I am available full-time, employed", "I am available full-time, employed", 1),
    ("My team leader at my current employer.", "My team leader at Gekkoo.", 1),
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
