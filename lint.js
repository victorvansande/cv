/* ============================================================
   Victor Van Sande - CV website  ·  lint onder Contact
   ------------------------------------------------------------
   "Laten we samenwerken" op een golvende band in het
   accent van Contact, die traag over de volle breedte loopt (eigen bouw naar
   de TextLoop van React Bits, variant "Lint" uit de voorstellen). Tekst langs
   een pad in svg; de band is een dikke lijn langs hetzelfde pad. De kleuren
   komen uit de css (--g-acc, --g-bg), dus licht en donker volgen vanzelf.

   Het lint is één link naar de mail; de herhaling in de svg is enkel decor
   (aria-hidden), schermlezers lezen de verborgen tekst in .lint-txt. Die tekst
   wordt ook vertaald, en na een taalwissel (cv-layout) bouwt het lint opnieuw.

   Te slepen (het lint volgt de vinger en loopt na het loslaten met die vaart
   verder, tot het terug op zijn eigen tempo zit); staat stil zolang de muis
   erop rust. Na het slepen opent een klik geen mail. Bij minder beweging staat
   het stil (wel te slepen). Het rekent enkel als het in beeld is.
   ============================================================ */
(() => {
  "use strict";
  const host = document.querySelector(".lint");
  if (!host) return;
  const NS = "http://www.w3.org/2000/svg";
  const txtEl = host.querySelector(".lint-txt");
  const wortel = document.documentElement;
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  const rustig = window.gedeeld.geenBeweging;
  const mk = (tag, at = {}) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };

  const SNELHEID = 38; // px per seconde langs het pad
  const svg = mk("svg", { class: "lint-svg", "aria-hidden": "true", focusable: "false" });
  host.appendChild(svg);

  // Een golf als reeks korte lijnstukjes, wat ruimer dan het scherm zodat
  // de band aan beide kanten buiten beeld begint.
  const golf = (W, midden, amp, lambda) => {
    let d = "";
    for (let x = -220; x <= W + 220; x += 4) {
      const y = midden + amp * Math.sin((2 * Math.PI * x) / lambda);
      d += (d ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(2);
    }
    return d;
  };

  /* Tussen de herhalingen een pil, de vorm van het portret naast de naam in de
     hero (afgeronde rechthoek, hoeken 14 % van de hoogte), in de grondkleur.
     Victors keuze D (dec 2026) na zes voorstellen: eerst stond er een sterretje
     (✦), dat hem te hard aan AI deed denken. Een vorm in svg en geen teken, zodat
     ze overal gelijk staat; de tekst laat er een witruimte voor, en zet() legt de
     pil op het pad, mee gedraaid met de golf. */
  const pil = (h) => {
    const H = h * .62, B = H * 11 / 16, R = H * .14;
    return '<rect class="lint-pil" x="' + (-B / 2) + '" y="' + (-H / 2) + '" width="' + B + '" height="' + H + '" rx="' + R + '"/>';
  };
  let W = 0, tekst = "";                          // breedte en tekst waarvoor het lint gebouwd is
  let padEl = null, padL = 0;                     // het pad en zijn lengte
  let woorden = null, vormen = [];                // de herhalingen: textPath en pil
  let L = 1, woordPlek = 0, pilPlek = 0;          // lengte van één herhaling, en het midden van het woord en van de pil daarin
  let off = 0, v = SNELHEID;                      // verschuiving en huidige vaart
  const bouw = (forceer) => {
    const w = host.clientWidth, t = (txtEl.textContent || "").trim().toUpperCase();
    if (!w || (!forceer && w === W && t === tekst)) return;
    W = w; tekst = t;
    const s = W < 700 ? 0.68 : W < 1000 ? 0.84 : 1;
    const amp = 30 * s, dikte = 64 * s, H = Math.round(dikte + amp * 2 + 24);
    svg.replaceChildren();
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("height", H);
    const d = golf(W, H / 2, amp, Math.max(380, W * 0.62));
    const pad = mk("path", { id: "lint-pad", d, fill: "none" });
    const band = mk("path", { class: "lint-band", d, fill: "none", "stroke-width": dikte });
    svg.append(pad, band);
    /* Elk woord staat in een eigen textPath op een vaste plaats (k * L), en de
       pil op die plaats plus de lengte van het woord. Eerst liep alles in één
       textPath met tussenruimtes, en Safari legt die anders uit dan het meet:
       daar schoof de pil per herhaling verder het woord in. Zo telt een
       meetverschil nooit op. */
    const meet = mk("text", { class: "lint-tekst", "font-size": 44 * s, visibility: "hidden" });
    /* Gemeten op een rechte lijn, maar ook met een textPath: Safari zet de letters langs een pad
       iets ruimer dan in een gewone regel, en dan stond de pil dichter bij het woord ervoor dan
       bij het woord erna (Victor, 27 dec 2026). Om die reden ook geen kerning (style.css) en geen
       letterafstand, en wijst startOffset het midden van het woord aan: wat er toch nog aan
       verschil overblijft, valt aan beide kanten even groot uit. */
    const recht = mk("path", { id: "lint-recht", d: "M0 0H6000", fill: "none" });
    const mp = mk("textPath", { href: "#lint-recht" }); mp.textContent = tekst;
    meet.appendChild(mp); svg.append(recht, meet);
    let tl = 0;
    try { tl = mp.getEndPositionOfChar(tekst.length - 1).x - mp.getStartPositionOfChar(0).x; } catch (_) { /* dan de gewone maat */ }
    if (!(tl > 0)) tl = meet.getComputedTextLength() || tekst.length * 22 * s;
    recht.remove(); meet.remove();
    const gat = 88 * s;
    L = tl + gat; woordPlek = tl / 2; pilPlek = tl + gat / 2;
    padEl = pad; padL = pad.getTotalLength();
    const n = Math.ceil(padL / L) + 2;
    woorden = []; vormen = [];
    for (let k = 0; k < n; k++) {
      const tx = mk("text", { class: "lint-tekst", "font-size": 44 * s, "text-anchor": "middle", dy: "0.36em" });
      const t = mk("textPath", { href: "#lint-pad" }); t.textContent = tekst;
      tx.appendChild(t); svg.appendChild(tx); woorden.push(t);
      const g = mk("g", { class: "lint-vorm" }); g.innerHTML = pil(44 * s); svg.appendChild(g); vormen.push(g);
    }
    zet();
  };
  const zet = () => {
    if (!woorden) return;
    const o = ((off % L) + L) % L;
    woorden.forEach((t, k) => t.setAttribute("startOffset", (o - L + k * L + woordPlek).toFixed(2)));
    vormen.forEach((g, k) => {
      const p = o - L + k * L + pilPlek;
      if (p < 0 || p > padL - 1) { g.setAttribute("visibility", "hidden"); return; }
      const a = padEl.getPointAtLength(p), b = padEl.getPointAtLength(p + 1);
      const r = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
      g.setAttribute("visibility", "visible");
      g.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${r.toFixed(1)})`);
    });
  };

  // slepen
  let zweeft = false, sleept = false, versleept = 0, lx = 0, lt = 0, sv = 0;
  host.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") zweeft = true; });
  host.addEventListener("pointerleave", () => { zweeft = false; });
  host.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    sleept = true; versleept = 0; lx = e.clientX; lt = performance.now(); sv = 0;
  });
  addEventListener("pointermove", (e) => {
    if (!sleept) return;
    const nu = performance.now(), dx = e.clientX - lx, dt = Math.max(1, nu - lt);
    versleept += Math.abs(dx);
    if (versleept > 4 && !host.hasPointerCapture?.(e.pointerId)) { try { host.setPointerCapture(e.pointerId); } catch (_) {} }
    off += dx; sv = (dx / dt) * 1000; lx = e.clientX; lt = nu;
    zet(); start();
  });
  const los = () => { if (!sleept) return; sleept = false; if (versleept > 4) v = Math.max(-1600, Math.min(1600, sv)); };
  addEventListener("pointerup", los);
  addEventListener("pointercancel", los);
  // na een sleepbeweging geen mail
  host.addEventListener("click", (e) => { if (versleept > 4) { e.preventDefault(); versleept = 0; } });
  host.addEventListener("dragstart", (e) => e.preventDefault());

  // de lus loopt enkel als het lint in beeld is
  let inBeeld = false, raf = 0, vorige = 0;
  const stap = (nu) => {
    const dt = Math.min(0.05, (nu - vorige) / 1000); vorige = nu;
    if (!sleept) {
      const doel = zweeft || rustig() ? 0 : SNELHEID;
      v += (doel - v) * Math.min(1, dt * (zweeft ? 7 : 2.2));
      off += v * dt;
      zet();
    }
    const stil = !sleept && Math.abs(v) < 0.5 && (zweeft || rustig());
    raf = inBeeld && !stil ? requestAnimationFrame(stap) : 0;
  };
  const start = () => { if (!raf && inBeeld) { vorige = performance.now(); raf = requestAnimationFrame(stap); } };
  new IntersectionObserver((r) => { inBeeld = r[0].isIntersecting; if (inBeeld) start(); }, { rootMargin: "80px 0px" }).observe(host);
  host.addEventListener("pointerleave", start);
  mq.addEventListener?.("change", start);
  new MutationObserver(start).observe(wortel, { attributes: true, attributeFilter: ["data-motion"] });

  new ResizeObserver(() => bouw()).observe(host);
  // pas als de letter binnen is kloppen de maten: anders stond de pil, gemeten in
  // de terugvalletter, na het laden midden in de tekst
  if (document.fonts) {
    document.fonts.ready.then(() => bouw(true));
    document.fonts.addEventListener?.("loadingdone", () => bouw(true));
  } else bouw(true);
  addEventListener("cv-layout", () => bouw());
})();
