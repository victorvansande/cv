// Kijkt na of style.css, hub/style.css en portfolio/style.css de vaste maten uit ONTWERP.md ("Vaste maten")
// volgen (dec 2026): lettergroottes, hoeken, tussenruimtes, curves, schaduwen, een schuin
// kernwoord in een kop, en rechte apostrofs in zichtbare tekst. Leest enkel de bestanden, geen server of browser nodig.
//   node tools/ontwerp.js
// Geeft niets terug als alles klopt; anders bestand, regel en wat er staat (en code 1).
const fs = require("fs"), path = require("path");
const wortel = path.join(__dirname, "..");
// bewuste uitzonderingen: [stuk van de regel, reden]
const VRIJ = [
  ["#contact.sec > .wrap", "de laatste rij van KSA houdt zelf ruimte over"],
  [".row-date {", "3 px: de datum op de basislijn van de titel ernaast"],
  [".findings li {", "plaats voor het pictogram"],
  ["padding: 0 13px", "icoon van 18 in een knop van 44"],
  ["250px 0", "hoogte van de sikkel in de hero"],
  ["calc(", "berekend"],
  ["cubic-bezier(.3, 1", "veer: het tandwiel"],
  [".a11y-row .sw", "veer en schaduw van de schakelaars, naar SquishSwitch van React Bits"],
  ["0 1px 2px rgb(0 0 0 / .2)", "de knop van diezelfde schakelaars"], ["cubic-bezier(.34, 1.56", "de veer van die knop"],
  ["cubic-bezier(.2, .7, 0, 1)", "de hero die op haar plaats zakt"],
  ["cubic-bezier(.65, 0", "de eclips"], ["animation: op-", "de opening: de maan en de icoontjes, een gelijkmatige beweging"], ["cubic-bezier(.55, 0", "de menuknop"], ["cubic-bezier(.4, 0, 1", "een venster dat sluit"],
  ["cqw", "het gsm-kader op de hub"], [".luik-gsm", "het gsm-kader op de kaart van de hub"], [".luik-txt strong", "titelletter"], [".luik-pijl {", "groot pijltje naast de titel"],
  ["font-family: var(--font-head)", "titelletter"], ["var(--f-titel)", "titelletter"],
  [".brand {", "titelletter"], [".merk {", "titelletter"], [".luik-n", "titelletter"], [".fold-n", "titelletter"], [".fold-txt strong", "titelletter"], [".numbers dt", "titelletter"], [".facts dt::before", "titelletter"], [".taal-groet", "titelletter"], [".q {", "titelletter"],
  ["-apple-system, 'SF Pro", "het gsm-kader op de hub"],
  [".lb-", "lichtbak"], ["font-size: 1.6rem", "kruisje van de lichtbak"], ["border-radius: 10px", "schakelaar: een pil"],
];
const REM = [.8125, .90625, 1, 1.1875], PX = [13, 14.5];
let fout = 0;
const meld = (f, n, wat, regel) => { fout++; console.log(`${f}:${n}  ${wat}\n      ${regel.trim().slice(0, 130)}`); };
for (const f of ["style.css", "hub/style.css", "portfolio/style.css"]) {
  // commentaar weg, regelnummers blijven
  const css = fs.readFileSync(path.join(wortel, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
  css.split("\n").forEach((r, i) => {
    if (/^\s*--/.test(r) || VRIJ.some(([s]) => r.includes(s))) return;
    const n = i + 1;
    for (const m of r.matchAll(/font(?:-size)?:[^;}]*?(?<![\w.])([\d.]+)(rem|px)\b/g))
      if (!(m[2] === "rem" ? REM : PX).includes(+m[1]) && !/clamp|min\(|calc/.test(m[0])) meld(f, n, `lettergrootte ${m[1]}${m[2]} staat niet in de vaste maten`, r);
    for (const m of r.matchAll(/border-radius:\s*([\d.]+)px/g))
      if (+m[1] > 4) meld(f, n, `hoek ${m[1]}px: gebruik --r-xs tot --r-xl`, r);
    for (const m of r.matchAll(/(?<![\w-])(?:(?:row-|column-)?gap|(?:padding|margin)(?:-\w+)*):\s*([^;}]+)/g))
      for (const g of m[1].matchAll(/(?<![\w.#-])(\d+(?:\.\d+)?)px/g))
        if (+g[1] % 4 && ![1, 2, 6].includes(+g[1]) && !(+g[1] === 30 && /padding-top: 30px/.test(r))) meld(f, n, `tussenruimte ${g[1]}px is geen stap van 4`, r);
    if (/font-style:\s*(italic|oblique)/.test(r) && /(sec-sub|title|titel|kop|naam|acc-woord|\bh[1-6])\b[^{]*\{/.test(r)) meld(f, n, "schuin woord in een kop of ondertitel: nooit als accent", r);
    for (const m of r.matchAll(/cubic-bezier\([^)]*\)/g)) meld(f, n, `losse curve ${m[0]}: gebruik een van de vier`, r);
    if (/box-shadow:(?!\s*(none|var|inset|0 0 0 |$))/.test(r)) meld(f, n, "losse schaduw: gebruik --sch-zweef of --sch-groot", r);
  });
}
// het woordmerk (naam met pilletje) heeft overal dezelfde verhouding: letterafstand .04em, hetzelfde pilletje
{
  const lees = (f) => fs.readFileSync(path.join(wortel, f), "utf8").replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
  const MERK = /\.(brand|merk|voet-naam)(?![\w-])(?!::)/, pil = [];
  for (const f of ["style.css", "hub/style.css", "portfolio/style.css", "404.html", "hub/thesis/index.html"]) {
    const css = lees(f);
    for (const m of css.matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
      const n = css.slice(0, m.index + m[1].length).split("\n").length;
      if (MERK.test(m[1])) for (const l of m[2].matchAll(/(letter|word)-spacing:\s*([^;}]+)/g))
        if (l[1] !== "letter" || l[2].trim() !== ".04em") meld(f, n, `woordmerk: ${l[1]}-spacing ${l[2].trim()} in plaats van .04em`, m[1] + "{");
      if (m[1].trim() === ".merk-pil") pil.push(m[2].replace(/\s+/g, " ").trim());
    }
  }
  if (pil.length !== 2 || pil[0] !== pil[1]) meld("hub/style.css", 0, "het pilletje van het woordmerk is niet gelijk aan dat in style.css", ".merk-pil {");
}
// een schuin kernwoord als accent in een kop of ondertitel (gewoon schuin in de tekst mag)
const KOP = /<(h[1-6])\b[^>]*>(?:(?!<\/\1>).)*<(em|i|cite)\b[^>]*>\s*[^\s<]|class="[^"]*\bsec-sub\b[^"]*"[^>]*>(?:(?!<\/p>).)*<(em|i|cite)\b[^>]*>\s*[^\s<]|^\s*\w+_(h2|titel|title)\w*: `[^`]*<(em|i|cite)\b/;
for (const f of ["index.html", "i18n.js", "hub/index.html", "portfolio/index.html", "404.html", "bronnen/cv-print.html", "bronnen/cv-print-en.html", "bronnen/cv-print-ats.html"])
  fs.readFileSync(path.join(wortel, f), "utf8").split("\n").forEach((r, i) => { if (KOP.test(r)) meld(f, i + 1, "schuin woord in een kop of ondertitel: nooit als accent", r); });
// rechte apostrofs in tekst die een bezoeker ziet
for (const f of ["index.html", "hub/index.html", "portfolio/index.html", "404.html", "bronnen/cv-print.html", "bronnen/cv-print-en.html"]) {
  const t = fs.readFileSync(path.join(wortel, f), "utf8").replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/g, (c) => c.replace(/[^\n]/g, " "));
  t.split("\n").forEach((r, i) => { if (/\w'\w/.test(r.replace(/<[^>]*>/g, "")) || /(?:alt|aria-label|title|data-en[\w-]*)="[^"]*\w'\w/.test(r)) meld(f, i + 1, "rechte apostrof: gebruik ’", r); });
}
fs.readFileSync(path.join(wortel, "i18n.js"), "utf8").split("\n").forEach((r, i) => { if (/`[^`]*\w'\w|": "[^"]*\w'\w/.test(r)) meld("i18n.js", i + 1, "rechte apostrof: gebruik ’", r); });
// een nieuw lang woord: ofwel met zijn naad in afbreken.js (NADEN), ofwel hier, als het heel blijft
{
  const HEEL = new Set(`
    activiteiten afgestudeerd appartementen architectuur bekritiseert betrokkenheid bijeenkomsten certificaten
    communicatie communiceert communiceren conceptualiseren coördineerde creativiteit documentatie doorschijnende
    engelstalige factchecking functioneren gemotiveerde geperforeerde geschiedenis geïnformeerd herverkiezing
    housewarming improviseren infographics ingesteldheid inhoudelijke instellingen intellectuele internationale
    journalistiek ksaherentals kwantitatief kwantitatieve maandelijkse methodologisch misinformatie misinformation
    nieuwsgierigheid onderscheiding ongelijkheid organiseerde overtuigende overtuigingen particulieren penseelkever
    perspectieven populistische presentaties progressieve psychologisch rechtstreeks respondenten storytelling
    strategische structureren teambuilding technologies technologieën tegengestelde toegankelijkheid transparante
    understanding universiteit vaardigheden verantwoordelijk verantwoordelijkheid verschillende vertegenwoordigde
    victorvansande visualisatie vooroordelen voorstelling vrijblijvende vrijwilliger vrijwilligers waarschuwingen
    weerspiegeling weerspiegelt werkelijkheid wetenschappelijke wetenschappen zelfstandige`.trim().split(/\s+/));
  const naden = fs.readFileSync(path.join(wortel, "afbreken.js"), "utf8").match(/const NADEN = `([^`]*)`/)[1].split(/\s+/).map((n) => n.replace("|", "").toLowerCase());
  for (const f of ["index.html", "hub/index.html", "portfolio/index.html"])
    fs.readFileSync(path.join(wortel, f), "utf8").replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<[^>]*>/g, (c) => " " + c.replace(/[^\n]/g, ""))
      .split("\n").forEach((r, i) => {
        for (const [m] of r.replace(/&eacute;/g, "é").matchAll(/(?<![\p{L}\d_@/.-])\p{L}{12,}(?![\p{L}\d_@/-])/gu)) {
          const w = m.toLowerCase();
          if (!HEEL.has(w) && !naden.some((n) => w.startsWith(n))) meld(f, i + 1, `lang woord "${m}": zet het met zijn naad in NADEN (afbreken.js), of in HEEL hier als het geen samenstelling is`, r);
        }
      });
}
console.log(fout ? `\n${fout} afwijking(en). Bewust? Zet ze met een reden in VRIJ bovenaan tools/ontwerp.js.` : "Alles volgt de vaste maten.");
process.exit(fout ? 1 : 0);
