// De downloadbare cv-PDF's maken vanuit hun html-bron, ook in de cloud.
// Via Playwright en niet via chrome --print-to-pdf: die drukt af zodra de
// pagina geladen is, vaak nog voor de webfonts binnen zijn, en dan staat het
// cv in een vervanglettertype met een andere regelval.
// Gebruik: NODE_PATH=$(npm root -g) node tools/pdf.js [bron.html uit.pdf]
// Zonder argumenten: alle drie de cv's uit bronnen/ naar assets/.
const { chromium } = require("playwright");
const path = require("path");

const ALLE = [
  ["bronnen/cv-print.html", "assets/cv-victor-van-sande.pdf"],
  ["bronnen/cv-print-en.html", "assets/cv-victor-van-sande-en.pdf"],
  ["bronnen/cv-print-ats.html", "assets/cv-victor-van-sande-ats.pdf"],
];

(async () => {
  const [bron, uit] = process.argv.slice(2);
  if (!bron !== !uit) { console.error("Geef de bron en de PDF, of geen van beide."); process.exit(1); }
  const browser = await chromium.launch();
  for (const paar of bron ? [[bron, uit]] : ALLE) {
    const [van, naar] = paar.map((p) => path.resolve(__dirname, "..", p));
    const page = await browser.newPage();
    await page.goto("file://" + van, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    // cv-print.html zet na de fonts nog de portretpil met een script
    await page.waitForTimeout(300);
    await page.pdf({ path: naar, format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true });
    await page.close();
    console.log(naar);
  }
  await browser.close();
})();
