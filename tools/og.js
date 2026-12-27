// De linkafbeeldingen (1200x630) maken uit hun html-bron in bronnen/.
// Via Playwright en niet via chrome --screenshot: die laatste rekent in de
// nieuwe headless-modus zijn venster mee en snijdt onderaan zo'n 90 pixels af.
// Op Windows doet tools/og-gen.ps1 hetzelfde voor het cv.
// Gebruik: NODE_PATH=$(npm root -g) node tools/og.js [cv|hub|portfolio|thesis] [uit.jpg]
// Zonder argument: die van het cv.
const { chromium } = require("playwright");
const path = require("path");

const SOORT = {
  cv: { bron: "bronnen/og-cv.html", uit: "assets/og-image.jpg", quality: 90 },
  hub: { bron: "bronnen/og-hub.html", uit: "hub/assets/og-image.jpg", quality: 88 },
  portfolio: { bron: "bronnen/og-portfolio.html", uit: "portfolio/assets/og-image.jpg", quality: 88 },
  thesis: { bron: "bronnen/og-thesis.html", uit: "hub/assets/og-thesis.jpg", quality: 92 },
};

(async () => {
  const [naam = "cv", elders] = process.argv.slice(2);
  const s = SOORT[naam];
  if (!s) { console.error("Onbekend: " + naam + ". Kies uit " + Object.keys(SOORT).join(", ") + "."); process.exit(1); }
  const uit = path.resolve(__dirname, "..", elders || s.uit);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto("file://" + path.resolve(__dirname, "..", s.bron), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // op die van het cv plaatst een script na de webfonts nog de pil met het portret
  if (naam === "cv") await page.waitForSelector("body[data-klaar]", { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(200);
  await page.screenshot({ path: uit, type: "jpeg", quality: s.quality });
  await browser.close();
  console.log(uit);
})();
