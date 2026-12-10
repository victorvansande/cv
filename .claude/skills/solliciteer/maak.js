// Maakt een sollicitatiedocument (brief of aangepast cv) als PDF en controleert
// het meteen: aantal bladen, links, streepjes, de ruimte onderaan, en een
// afbeelding per blad om na te kijken.
// Gebruik (vanuit de root van de repo):
//   NODE_PATH=$(npm root -g) node .claude/skills/solliciteer/maak.js <bron.html> <uit.pdf>
// De bron staat buiten de repo (scratchpad) en heeft een <base href> naar de repo.
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const path = require("path");
const fs = require("fs");

(async () => {
  const bron = path.resolve(process.argv[2]), uit = path.resolve(process.argv[3]);
  if (!process.argv[3]) { console.error("Gebruik: maak.js <bron.html> <uit.pdf>"); process.exit(1); }
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto("file://" + bron, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400); // de pil en het blok rechtsboven worden na de fonts gezet

  // Metingen in mm (96 px per inch: 3,78 px per mm), elk met zijn ondergrens.
  const m = await p.evaluate(() => {
    const mm = (px) => +(px / 3.7795).toFixed(1);
    const vellen = [...document.querySelectorAll(".sheet")], uit = {};
    const ruimte = (vel, el) => mm(vel.getBoundingClientRect().bottom - parseFloat(getComputedStyle(vel).paddingBottom) - el.getBoundingClientRect().bottom);
    const naam = document.querySelector(".naam");
    if (naam) uit["brief: ruimte onder de naam tot de ondermarge (min. 0)"] = [ruimte(vellen[0], naam), 0];
    const side = vellen[0] && vellen[0].querySelector(".side");
    if (side) uit["cv blad 1: ruimte onder de zijkolom tot de ondermarge (min. 4)"] = [ruimte(vellen[0], side), 4];
    const main = vellen[0] && vellen[0].querySelector(".cols .main");
    if (main) uit["cv blad 1: ruimte onder de hoofdkolom tot de ondermarge (min. 4)"] = [ruimte(vellen[0], main), 4];
    const qr = vellen[1] && vellen[1].querySelector(".qr-end");
    if (qr) {
      const blokken = [...vellen[1].querySelectorAll(".blk, .two")].filter((e) => !qr.contains(e));
      const onder = Math.max(...blokken.map((e) => e.getBoundingClientRect().bottom));
      uit["cv blad 2: ruimte boven de QR-code (min. 4)"] = [mm(qr.getBoundingClientRect().top - onder), 4];
    }
    const rechts = document.querySelector(".hd-right");
    if (rechts) { const n = Math.round(rechts.getBoundingClientRect().height / parseFloat(getComputedStyle(rechts).lineHeight)); uit["regels in de gegevens rechtsboven (4)"] = [n, 4, 4]; }
    return uit;
  });

  await p.pdf({ path: uit, format: "A4", printBackground: true, preferCSSPageSize: true });
  await b.close();

  const tekst = execFileSync("pdftotext", [uit, "-"]).toString();
  const bladen = (tekst.match(/\f/g) || []).length;
  const links = (fs.readFileSync(uit).toString("latin1").match(/\/URI/g) || []).length;
  // Een en-dash tussen twee datums mag ("2023 – 2025", "sep 2026 – heden",
  // "mei – sep 2026", SCHRIJFSTIJL.md); elk ander streepje niet.
  const maand = "jan|feb|mrt|maa|apr|mei|may|jun|jul|aug|sep|okt|oct|nov|dec";
  const datum = new RegExp("(\\d|\\b(?:" + maand + "))\\s*–\\s*(?=\\d|heden|now|present|(?:" + maand + ")\\b)", "gi");
  const streepjes = (tekst.replace(datum, "$1 ").match(/[—–]/g) || []).length;
  const woorden = (() => {
    const html = fs.readFileSync(bron, "utf8").split('class="tekst">')[1];
    if (!html) return null;
    return html.split("<script")[0].replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  })();
  const basis = uit.replace(/\.pdf$/, "");
  execFileSync("pdftoppm", ["-r", "80", "-png", uit, basis + "-blad"]);

  console.log(uit);
  console.log("bladen:", bladen, "| links (/URI):", links, "| streepjes buiten datums:", streepjes + (woorden ? " | woorden in de brief: " + woorden : ""));
  for (const [k, [v, min, max]] of Object.entries(m)) console.log(k + ":", v, v >= min && (max === undefined || v <= max) ? "ok" : "TE HERSTELLEN");
  console.log("afbeeldingen:", basis + "-blad-*.png");
})();
