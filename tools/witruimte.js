// Meet de zichtbare witruimte op de site: de afstand tussen wat er echt te zien
// is (tekst en beeld), niet tussen de vakken met hun opvulling. Zo toets je de
// regel "Witruimte" in ONTWERP.md (nov 2026, dec 2026 krapper): tussen hoofdstukken rond 80 px op
// de pc en 64 op gsm, binnen een hoofdstuk rond 60 à 70.
// Gebruik: zet eerst `python3 -m http.server 4322` aan, dan
//   NODE_PATH=$(npm root -g) node tools/witruimte.js [drempel in px, standaard 56]
// Het toont elke afstand vanaf de drempel, op 1280 en 390 px breed, met wat erboven
// en eronder staat. De compacte weergave, het lint en ingeklapte galerijen tellen niet mee.
const { chromium } = require("playwright");
const drempel = Number(process.argv[2]) || 56;
const url = process.env.URL || "http://localhost:4322/";

(async () => {
  const browser = await chromium.launch();
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: "nl-BE", timezoneId: "Europe/Brussels" });
    // de showreel speelt bij het eerste bezoek en verbergt de site zolang (dec 2026):
    // zonder dit vond het script geen enkele zichtbare tekst
    await ctx.addInitScript(() => sessionStorage.setItem("vvs-reel-gezien", "1"));
    const page = await ctx.newPage();
    await page.goto(url);
    await page.waitForTimeout(2200);
    // langs alles scrollen, zodat de lazy foto's laden
    // (dec 2026: eerst 30 ms per stap; dan waren de lazy foto's nog niet binnen en
    // stonden ze met .laadt op opacity 0, zodat het script ze oversloeg en afstanden
    // van 300 tot 600 px meldde die er niet zijn. Nu wachten tot elke foto geladen is.)
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); });
    // lazy foto's onderaan laadde Chromium soms ook dan niet: zet ze op eager
    await page.evaluate(() => document.querySelectorAll("main img[loading=lazy]").forEach((im) => { im.loading = "eager"; }));
    await page.evaluate(() => Promise.all([...document.querySelectorAll("main img")].map((im) => im.complete ? 0 : new Promise((r) => { im.addEventListener("load", r, { once: true }); im.addEventListener("error", r, { once: true }); setTimeout(r, 4000); }))));
    await page.waitForTimeout(800);
    // main.js zet .foto-in pas als het load-event komt terwijl de foto in beeld is
    await page.evaluate(() => document.querySelectorAll("main img.laadt").forEach((im) => { if (im.complete) im.classList.remove("laadt"); }));
    const rij = await page.evaluate((drempel) => {
      const vakken = [];
      const zichtbaar = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return false; } return true; };
      const naam = (el) => { const s = el.closest("[id]"); const k = el.closest("h1,h2,h3,h4,p,dt,dd,li,figcaption,summary,a,button,span"); return (s ? s.id : "") + " | " + (k ? (k.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40) : el.tagName); };
      const tw = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
      let n;
      while ((n = tw.nextNode())) {
        if (!n.textContent.trim()) continue;
        const el = n.parentElement;
        if (el.closest("#compact, .lint, svg, [aria-hidden=true], .vel, details:not([open]) > :not(summary)") || !zichtbaar(el)) continue;
        const r = document.createRange(); r.selectNodeContents(n);
        for (const b of r.getClientRects()) if (b.height > 0 && b.width > 0) vakken.push({ t: b.top + scrollY, b: b.bottom + scrollY, l: naam(el) });
      }
      document.querySelectorAll("main img, main .lint svg, main .peek-kaart, main .ess-stippen, footer p").forEach((im) => {
        if (im.closest("#compact, .gallery") || !zichtbaar(im)) return;
        const b = im.getBoundingClientRect();
        if (b.height > 0 && b.width > 0) vakken.push({ t: b.top + scrollY, b: b.bottom + scrollY, l: ((im.closest("[id]") || {}).id || "") + " | [" + (im.tagName === "IMG" ? "foto " + (im.getAttribute("src") || "").split("/").pop() : im.tagName.toLowerCase()) + "]" });
      });
      vakken.sort((a, b) => a.t - b.t);
      const uit = []; let onder = vakken[0].b, vorige = vakken[0];
      for (const v of vakken.slice(1)) { const g = v.t - onder; if (g >= drempel) uit.push([Math.round(g), vorige.l, v.l]); if (v.b > onder) { onder = v.b; vorige = v; } }
      return uit;
    }, drempel);
    console.log(`=== ${w} px: zichtbare witruimte vanaf ${drempel} px`);
    rij.forEach(([g, a, b]) => console.log(String(g).padStart(4), " ", a, " -> ", b));
    await ctx.close();
  }
  await browser.close();
})();
