/* ============================================================
   Victor Van Sande - CV website  ·  compacte weergave
   ------------------------------------------------------------
   De hele site als stapel kaarten, één per onderdeel. Bij het scrollen
   schuift de volgende kaart over de vorige; een bedekte kaart krimpt een
   beetje, schuift omhoog zodat haar rand nog uitpiept, en wordt wazig en
   donkerder. Eigen bouw, geïnspireerd op de Scroll Stack van React Bits Pro
   (zonder hun code); de standaardwaarden staan hieronder.

   Aan en uit via de instellingen; de keuze staat onder cv-weergave in
   sessionStorage (enkel voor dit bezoek: een gedeelde link start altijd op de
   volledige site, Victors vraag nov 2026) en wordt al in de kop toegepast. Elke kaart krijgt één schermhoogte scrollruimte.
   ============================================================ */
(() => {
  "use strict";

  const S = { peek: 26, scaleStep: 0.07, blur: 4, dim: 0.28, smooth: 0.16, depth: 3 };
  const wortel = document.documentElement;
  const stapel = document.getElementById("compact");
  const knop = document.querySelector(".view-compact");
  if (!stapel) return;
  const podium = stapel.querySelector(".stack-stage");
  const kaarten = [...stapel.querySelectorAll(".stack-card")];
  const balk = stapel.querySelector(".stack-rail i");
  const teller = stapel.querySelector(".stack-count");
  const ui = stapel.querySelector(".stack-ui");
  const voet = stapel.querySelector(".stack-voet");
  const n = kaarten.length;
  const rustig = () =>
    matchMedia("(prefers-reduced-motion: reduce)").matches || wortel.dataset.motion === "reduce";
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const aan = () => wortel.dataset.view === "compact";
  /* Gsm en tablet (dec 2026, Victor vond het vegen op Safari stroef): daar volgt de
     stapel je vinger zonder naloop, en worden de kaarten eronder enkel donkerder en
     niet wazig. Een waas die elk beeld verandert, tekent een iPhone telkens opnieuw
     over de volle kaart; een zwarte laag die doorschijnt, kost bijna niets. */
  const raak = matchMedia("(hover: none), (pointer: coarse)");

  stapel.style.setProperty("--n", n);
  /* Een andere schermmaat. Safari op de iPhone meldt "resize" bij elk beeld waarin de
     adresbalk in- of uitschuift, dus midden in het vegen, terwijl de stapel (in svh)
     even groot blijft: enkel een echte andere maat telt. */
  const bijMaatWerk = [];
  const bijMaat = (f) => bijMaatWerk.push(f);
  let maat = "";
  addEventListener("resize", () => {
    const m = innerWidth + "x" + podium.clientHeight;
    if (m === maat) return;
    maat = m;
    bijMaatWerk.forEach((f) => f());
  });
  // snap-punten om de kaarten in focus te laten vastklikken (css: .stack-snap)
  kaarten.forEach((k, i) => {
    const p = document.createElement("span");
    p.className = "stack-snap";
    p.setAttribute("aria-hidden", "true");
    p.style.setProperty("--i", i);
    stapel.appendChild(p);
  });

  /* ---- Omdraaien (eigen bouw naar de Flip Card van React Bits) ----
     Elke kaart krijgt een voor- en een achterkant. De voorkant is de kaart
     zoals ze was; op de achterkant staat de volledige inhoud van dat
     onderdeel, gekopieerd uit de gewone pagina zelf, zodat ze altijd klopt met
     wat verderop staat. Na een taalwissel wordt opnieuw gekopieerd. De kaart
     behoudt haar maat; wat niet past, scrol je binnen de achterkant. */
  const ACHTER = {
    "#home": [".essentie .facts", ".essentie .ess-citaten"],
    "#portfolio": ["#portfolio .cols-3"],
    "#ervaring": ["#ervaring .org > .rows"],
    "#ksa": ["#ksa > .grade > .wrap > .rows"],
    "#over-mij": ["#over-mij .prose", "#over-mij .list-2"],
    "#opleiding": ["#opleiding .g-centraal .rows"],
    "#masterproef": ["#masterproef .numbers", "#masterproef .findings"],
    "#contact": ["#contact .contact-list"],
  };
  const sjabloon = (naam) => { const el = stapel.querySelector('[data-sjabloon="' + naam + '"]'); return el ? el.textContent.trim() : ""; };
  const draaiKaarten = kaarten.map((k) => {
    const voor = document.createElement("div");
    voor.className = "stack-face stack-front";
    while (k.firstChild) voor.appendChild(k.firstChild);
    const achter = document.createElement("div");
    achter.className = "stack-face stack-back";
    achter.setAttribute("aria-hidden", "true");
    const draai = document.createElement("div");
    draai.className = "stack-flip";
    draai.append(voor, achter);
    k.appendChild(draai);
    // de donkere laag over een bedekte kaart, op een aanraakscherm (zie raak)
    const waas = document.createElement("span");
    waas.className = "stack-waas"; waas.setAttribute("aria-hidden", "true");
    k.appendChild(waas);
    k.__waas = waas;
    const knop = document.createElement("button");
    knop.type = "button"; knop.className = "btn btn-line stack-flipknop";
    const rij = voor.querySelector(".btn-row");
    if (rij) rij.appendChild(knop);
    return { k, voor, achter, knop };
  });
  /* ---- Eigen scrollbalk op de achterkant ----
     Een lijn met een kapsule in het accent van de kaart (css: .stack-scroll).
     De kapsule is even hoog als het zichtbare deel van de inhoud tegenover het
     geheel (minstens 32 px) en staat waar je bent. Slepen schuift mee, een
     klik op de lijn springt een scherm verder in die richting. Scrollen met
     wiel, vinger of toetsen blijft gewoon op de inhoud zelf werken. */
  const balken = [];
  const zetBalk = (b) => {
    const { inhoud, rail, duim } = b;
    const sh = inhoud.scrollHeight, ch = inhoud.clientHeight;
    rail.style.top = inhoud.offsetTop + "px";
    rail.style.height = ch + "px";
    if (sh - ch < 2) { rail.hidden = true; return; }
    rail.hidden = false;
    const th = Math.max(32, ch * ch / sh);
    b.th = th;
    duim.style.height = th.toFixed(1) + "px";
    duim.style.transform = "translateY(" + (inhoud.scrollTop / (sh - ch) * (ch - th)).toFixed(1) + "px)";
  };
  const zetBalken = () => balken.forEach(zetBalk);
  const maakBalk = (inhoud) => {
    const rail = document.createElement("div");
    rail.className = "stack-scroll";
    rail.setAttribute("aria-hidden", "true");
    const duim = document.createElement("i");
    rail.appendChild(duim);
    const b = { inhoud, rail, duim, th: 32 };
    // na een taalwissel wordt de achterkant opnieuw gemaakt: oude balken weg
    for (let j = balken.length - 1; j >= 0; j--) if (!balken[j].rail.isConnected) balken.splice(j, 1);
    balken.push(b);
    let r = null;
    inhoud.addEventListener("scroll", () => { if (r === null) r = requestAnimationFrame(() => { r = null; zetBalk(b); }); }, { passive: true });
    let start = null;
    duim.addEventListener("pointerdown", (e) => {
      e.preventDefault(); e.stopPropagation();
      duim.setPointerCapture(e.pointerId);
      start = { y: e.clientY, st: inhoud.scrollTop };
      rail.classList.add("sleept");
    });
    duim.addEventListener("pointermove", (e) => {
      if (!start) return;
      const sh = inhoud.scrollHeight, ch = inhoud.clientHeight;
      inhoud.scrollTop = start.st + (e.clientY - start.y) * (sh - ch) / Math.max(1, ch - b.th);
    });
    const los = () => { start = null; rail.classList.remove("sleept"); };
    duim.addEventListener("pointerup", los);
    duim.addEventListener("pointercancel", los);
    rail.addEventListener("click", (e) => {
      if (e.target === duim) return;
      const dr = duim.getBoundingClientRect();
      const richting = e.clientY > dr.top + dr.height / 2 ? 1 : -1;
      inhoud.scrollBy({ top: richting * inhoud.clientHeight * 0.85, behavior: rustig() ? "auto" : "smooth" });
    });
    requestAnimationFrame(() => zetBalk(b));
    return rail;
  };

  const vulAchter = () => {
    draaiKaarten.forEach(({ k, voor, achter, knop }) => {
      const meer = voor.querySelector(".stack-more");
      const doel = meer ? meer.getAttribute("href") : "";
      achter.textContent = "";
      const kop = document.createElement("div");
      kop.className = "stack-back-kop";
      const lbl = voor.querySelector(".label"), titel = voor.querySelector(".stack-title");
      if (lbl) kop.appendChild(lbl.cloneNode(true));
      if (titel) { const t = titel.cloneNode(true); t.removeAttribute("id"); kop.appendChild(t); }
      const terug = document.createElement("button");
      terug.type = "button"; terug.className = "btn btn-line stack-terug"; terug.textContent = sjabloon("terug");
      kop.appendChild(terug);
      const inhoud = document.createElement("div");
      inhoud.className = "stack-back-inhoud";
      // met het toetsenbord te scrollen: de eigen scrollbalk is enkel voor de muis
      inhoud.tabIndex = 0;
      inhoud.setAttribute("role", "region");
      if (titel) inhoud.setAttribute("aria-label", titel.textContent.trim());
      (ACHTER[doel] || []).forEach((sel) => {
        const bron = document.querySelector(sel);
        if (!bron) return;
        const kopie = bron.cloneNode(true);
        // het zachte vlak hoort bij de gewone site: op de achterkant is de kaart zelf al
        // het vlak, en het stond er als een donkere kader in de tekst (Victors iPhone)
        [kopie, ...kopie.querySelectorAll(".paneel")].forEach((el) => el.classList.remove("paneel"));
        // op gsm klapt gsm.js rijen en lijsten in: op de achterkant staat alles open
        kopie.querySelectorAll(".lg-knop, .lg-kort, .seg").forEach((el) => el.remove());
        kopie.querySelectorAll(".lg-vouw > div, .lg-vouw, .tab-vak").forEach((el) => el.replaceWith(...el.childNodes));
        [kopie, ...kopie.querySelectorAll(".lg, .lg-vak")].forEach((el) => el.classList.remove("lg", "lg-stil", "lg-blok", "lg-vak", "open"));
        kopie.querySelectorAll('[hidden="until-found"]').forEach((el) => el.removeAttribute("hidden"));
        kopie.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
        kopie.querySelectorAll("[data-i18n]").forEach((el) => el.removeAttribute("data-i18n"));
        kopie.removeAttribute("data-i18n");
        inhoud.appendChild(kopie);
      });
      achter.append(kop, inhoud, maakBalk(inhoud));
      knop.textContent = sjabloon("flip");
      terug.addEventListener("click", () => zetGedraaid(k, false));
    });
  };
  const zetGedraaid = (k, op) => {
    const d = draaiKaarten.find((x) => x.k === k);
    if (!d) return;
    /* Tijdens het draaien telt geen tweede tik: "Terug" ligt op de plek waar aan de
       voorkant de rondjes staan, en wie twee keer tikte, opende zo de portfolio. */
    if (k.classList.contains("gedraaid") !== op) {
      k.classList.add("draait");
      clearTimeout(k.__draait);
      k.__draait = setTimeout(() => k.classList.remove("draait"), 550);
    }
    k.classList.toggle("gedraaid", op);
    d.achter.setAttribute("aria-hidden", op ? "false" : "true");
    d.voor.setAttribute("aria-hidden", op ? "true" : "false");
    d.achter.toggleAttribute("inert", !op);
    d.voor.toggleAttribute("inert", op);
    if (op) requestAnimationFrame(zetBalken);
  };
  draaiKaarten.forEach(({ k, knop }) => {
    knop.addEventListener("click", () => { k.classList.remove("links"); zetGedraaid(k, true); });
    zetGedraaid(k, false);
  });
  vulAchter();
  addEventListener("cv-layout", vulAchter);
  bijMaat(zetBalken);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(zetBalken);

  /* ---- Draaien met een klik op of naast de kaart ----
     Een klik op de kaart in beeld, of in de lege ruimte ernaast, draait haar
     om, en een tweede klik terug. Rechts draait ze naar rechts om, links naar
     links (klasse links), zoals je een kaart aan die kant zou omslaan. Op de
     kaart zelf telt de helft waarin je klikt, behalve op een link, knop of de
     scrollbalk, en niet als je net tekst selecteerde. */
  const naastKaart = (e) => {
    const k = kaarten[Math.round(huidig)];
    if (!k || e.target.closest(".stack-pijlen") || onderweg || k.classList.contains("draait")) return null;
    const opKaart = e.target.closest(".stack-card");
    if (opKaart) {
      if (opKaart !== k || e.target.closest("a, button, input, label, select, textarea, summary, [data-ref], .stack-scroll, .stack-hoek")) return null;
      const r = k.getBoundingClientRect();
      return { k, kant: e.clientX < r.left + r.width / 2 ? "links" : "rechts" };
    }
    const r = k.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) return null;
    if (e.clientX < r.left) return { k, kant: "links" };
    if (e.clientX > r.right) return { k, kant: "rechts" };
    return null;
  };
  podium.addEventListener("click", (e) => {
    const n = naastKaart(e);
    if (!n || String(getSelection && getSelection()).trim()) return;
    const op = !n.k.classList.contains("gedraaid");
    if (op) n.k.classList.toggle("links", n.kant === "links");
    zetGedraaid(n.k, op);
  });
  podium.addEventListener("mousemove", (e) => { podium.classList.toggle("kan-draaien", !!naastKaart(e)); });
  podium.addEventListener("mouseleave", () => podium.classList.remove("kan-draaien"));

  /* ---- Tekst op de voorkant: enkel hele regels ----
     Op een gsm is er onder de foto weinig plaats, en de tekst krimpt dan mee
     tot een halve regel onderaan zichtbaar bleef. Hier wordt geteld hoeveel
     volledige regels er passen, en daar kapt line-clamp af met een
     beletselteken. Enkel waar de css de tekst al afkapt (line-clamp, op smalle
     en lage schermen); opnieuw na een taalwissel en bij een andere
     schermmaat. */
  const teksten = kaarten.map((k) => k.querySelector(".stack-front .stack-text")).filter(Boolean);
  const pasTekst = () => {
    if (!aan()) return;
    teksten.forEach((t) => { t.style.removeProperty("-webkit-line-clamp"); t.hidden = false; });
    teksten.forEach((t) => {
      const cs = getComputedStyle(t);
      // Chromium meldt zo'n tekst als flow-root, dus kijken naar de afkapping zelf
      if (!cs.webkitLineClamp || cs.webkitLineClamp === "none") return;
      const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.6;
      let n = Math.floor((t.clientHeight + 1) / lh);
      /* Na het afkappen opnieuw kijken: met minder regels verdeelt de kaart haar plaats
         anders, en dan bleef er op een liggende gsm soms nog een halve regel staan. */
      for (; n >= 1; n--) {
        t.style.setProperty("-webkit-line-clamp", String(n));
        if (t.clientHeight + 1 >= Math.floor(n * lh)) return;
      }
      // past er geen volledige regel, dan liever geen tekst dan een halve
      t.hidden = true;
    });
  };
  addEventListener("cv-layout", () => requestAnimationFrame(pasTekst));
  bijMaat(pasTekst);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(pasTekst);

  /* Het accent van elke kaart, voor de kleur van de voortgangsbalk. Opnieuw
     gelezen na een wissel tussen licht en donker, want dan verandert elk palet. */
  let accenten = [];
  /* Het menu volgt de kaart in beeld: het hoofdstuk waar haar "Lees verder" naartoe
     gaat (de masterproef hoort bij Opleiding, de eerste kaart bij geen enkel
     item, KSA bij Over mij), met het accent van die kaart voor het lijntje. Zonder dit bleef Contact
     de hele tijd actief. */
  const navAs = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const navLijst = document.querySelector(".nav-links");
  const navVan = kaarten.map((k) => {
    const a = k.querySelector(".stack-more"), h = a ? a.getAttribute("href") : "";
    const el = h ? document.querySelector(h) : null, sec = el && el.closest(".sec[id]");
    // KSA heeft geen eigen menu-item: data-nav wijst naar Over mij, zoals in main.js
    return sec ? "#" + (sec.dataset.nav || sec.id) : h;
  });
  let navKaart = -1;
  const zetNav = (r) => {
    if (r === navKaart) return;
    navKaart = r;
    navAs.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === navVan[r]));
    if (navLijst && accenten[r]) navLijst.style.setProperty("--nav-acc", accenten[r]);
  };
  const pijlGroepen = [...podium.querySelectorAll(".stack-pijlen")];
  let pijlKaart = -1;
  const zetPijlen = (r) => {
    if (r === pijlKaart || !accenten[r]) return;
    pijlKaart = r;
    pijlGroepen.forEach((g) => {
      g.style.setProperty("--pijl-acc", accenten[r]);
      g.querySelectorAll(".stack-pijl").forEach((b) => {
        const rand = b.dataset.stap === "-1" ? r === 0 : r === n - 1;
        b.setAttribute("aria-disabled", String(rand));
      });
    });
  };
  const leesAccenten = () => { accenten = kaarten.map((k) => getComputedStyle(k).getPropertyValue("--g-acc").trim()); navKaart = -1; pijlKaart = -1; };
  leesAccenten();
  new MutationObserver(() => { leesAccenten(); if (aan()) teken(); }).observe(wortel, { attributes: true, attributeFilter: ["data-mode"] });

  // onderweg: tussen twee kaarten in; dan telt geen enkele tik (css: .onderweg)
  let huidig = 0, raf = null, onderweg = false;
  /* Het podium kleeft onder de menubalk (top: 60px in de css), dus de stapel
     begint te bewegen zodra haar bovenrand die lijn haalt, niet de bovenrand
     van het scherm. Eerder werd vanaf 0 gerekend: alles liep 60 px achter en
     de laatste kaart was enkel volledig te bereiken dankzij de footer eronder. */
  const plak = () => parseFloat(getComputedStyle(podium).top) || 0;
  // hoeveel elke vorige kaart bovenaan uitsteekt: uit de css (--peek), want op
  // de pc staat de kaart lager en is er meer plaats dan op een gsm
  const leesPeek = () => {
    S.peek = parseFloat(getComputedStyle(podium).getPropertyValue("--peek")) || 26;
    S.top = kaarten[0].offsetTop;
  };
  /* De hoekknoppen schuiven bij hover open tot precies de breedte van hun
     label (--vol). Met een vaste bovengrens van 280 px stond het vlak al na
     60 ms open en leek de beweging bruut. Opnieuw na een taalwissel. */
  const meetHoeken = () => document.querySelectorAll(".stack-hoek a").forEach((a) => {
    const span = a.querySelector("span");
    a.style.transition = "none"; a.style.maxWidth = "none";
    const w = a.scrollWidth + (span ? 8 : 0); // + de marge van het label bij hover
    a.style.maxWidth = ""; a.style.transition = "";
    if (w > 44) a.style.setProperty("--vol", Math.ceil(w) + "px");
  });
  meetHoeken();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(meetHoeken);
  addEventListener("cv-layout", meetHoeken);
  leesPeek();
  bijMaat(leesPeek);
  const doelStand = () => {
    const r = stapel.getBoundingClientRect();
    const loop = stapel.offsetHeight - podium.offsetHeight;
    return loop > 0 ? clamp((plak() - r.top) / loop, 0, 1) * (n - 1) : 0;
  };
  /* De foto's van de volgende twee kaarten al ophalen en uitpakken: anders gebeurde dat
     pas terwijl de kaart inschoof, en dan haperde net dat beeld. */
  let gehaald = -1;
  const haalOp = (r) => {
    if (r <= gehaald) return;
    gehaald = r;
    kaarten.slice(0, r + 3).forEach((k) => {
      const im = k.querySelector("img");
      if (!im || im.loading === "eager") return;
      im.loading = "eager";
      if (im.decode) im.decode().catch(() => {});
    });
  };
  const teken = () => {
    const h = podium.clientHeight, vinger = raak.matches;
    kaarten.forEach((k, i) => {
      const rel = huidig - i;
      let t, f = "none", z = i, zicht = true;
      if (rel < 0) {
        // nog te komen: schuift van onderen in beeld
        zicht = rel > -1.02;
        t = "translate3d(0," + (-rel * h).toFixed(1) + "px,0)";
      } else {
        // op gsm ook niet meer tekenen wat helemaal achter de menubalk verdween
        zicht = rel <= S.depth + 1 && (!vinger || rel < 2 || S.top - (rel - 2) * S.peek > 0);
        const d = Math.min(rel, S.depth);
        t = "translate3d(0," + (-d * S.peek).toFixed(1) + "px,0) scale(" + (1 - d * S.scaleStep).toFixed(4) + ")";
        if (rel > 0.4 && k.classList.contains("gedraaid")) zetGedraaid(k, false);
        const diep = Math.min(rel, 1);
        const vaag = rustig() ? 0 : S.blur * diep;
        // de bovenste kaart krijgt geen filter: een filter maakt de 3D-draai plat
        f = rel < 0.02 || vinger ? "none" : "brightness(" + (1 - S.dim * Math.min(rel, 1.6)).toFixed(3) + ")" + (vaag > 0.2 ? " blur(" + vaag.toFixed(2) + "px)" : "");
      }
      // enkel schrijven wat verandert: dit loopt elk beeld tijdens het
      // scrollen, en elke schrijfactie (zeker inert) kost een herberekening
      const v = k.__vorig || (k.__vorig = {});
      const vis = zicht ? "visible" : "hidden", inert = Math.round(huidig) !== i;
      const waas = vinger && rel >= 0.02 ? (S.dim * Math.min(rel, 1.6)).toFixed(3) : "0", dicht = rel > 0.5;
      if (v.waas !== waas) k.__waas.style.opacity = v.waas = waas;
      if (v.dicht !== dicht) k.classList.toggle("bedekt", v.dicht = dicht);
      if (v.vis !== vis) k.style.visibility = v.vis = vis;
      if (v.t !== t) k.style.transform = v.t = t;
      if (v.f !== f) k.style.filter = v.f = f;
      if (v.z !== z) k.style.zIndex = v.z = z;
      if (v.inert !== inert) k.toggleAttribute("inert", v.inert = inert);
    });
    if (balk) {
      balk.style.transform = "scaleX(" + (n > 1 ? huidig / (n - 1) : 1).toFixed(4) + ")";
      // de kleur schuift mee: tussen twee kaarten een menging van hun accenten
      const i = Math.floor(huidig), f = huidig - i;
      const a = accenten[clamp(i, 0, n - 1)], z = accenten[clamp(i + 1, 0, n - 1)];
      if (a && z) balk.style.background = f < 0.002 || a === z ? a : "color-mix(in oklab, " + a + " " + ((1 - f) * 100).toFixed(1) + "%, " + z + ")";
    }
    if (teller) teller.textContent = (Math.round(huidig) + 1) + " / " + n;
    const r = Math.round(huidig);
    zetPijlen(r);
    zetNav(r);
    haalOp(r);
    /* Tussen twee kaarten in telt geen tik. De kaart die inschuift, is dan nog niet
       aan de beurt en liet een tik door naar de kaart eronder: wie op Gekkoo tikte,
       kwam via "Lees verder" van de kaart Portfolio op de portfolio terecht. */
    const o = Math.abs(huidig - r) > (raak.matches ? 0.04 : 0.12);
    if (o !== onderweg) podium.classList.toggle("onderweg", onderweg = o);
    /* Op weg naar de laatste kaart maken balk en teller plaats voor de footer:
       ze vloeien in elkaar over op dezelfde plek, mee met het scrollen. */
    if (ui && voet) {
      const e = clamp((huidig - (n - 1.6)) / 0.6, 0, 1);
      ui.style.opacity = (1 - e).toFixed(3);
      voet.style.opacity = e.toFixed(3);
      // de link naar de volledige versie staat in beide: enkel de zichtbare is te bedienen
      ui.style.visibility = e > 0.5 ? "hidden" : "";
      voet.style.visibility = e > 0.5 ? "visible" : "";
      voet.style.pointerEvents = e > 0.5 ? "auto" : "";
      voet.style.transform = "translate(-50%, " + ((1 - e) * 6).toFixed(1) + "px)";
    }
  };
  const stap = () => {
    raf = null;
    if (!aan()) return;
    const doel = doelStand();
    const factor = rustig() || raak.matches ? 1 : 1 - Math.pow(S.smooth, 0.35);
    huidig += (doel - huidig) * factor;
    if (Math.abs(doel - huidig) < 0.0015) huidig = doel;
    teken();
    if (huidig !== doel) raf = requestAnimationFrame(stap);
  };
  const plan = () => { if (raf === null && aan()) raf = requestAnimationFrame(stap); };
  addEventListener("scroll", plan, { passive: true });
  bijMaat(plan);

  const zet = (op, bewaar) => {
    if (op) wortel.dataset.view = "compact";
    else delete wortel.dataset.view;
    if (knop) knop.checked = op;
    if (bewaar) {
      try { sessionStorage.setItem("cv-weergave", op ? "compact" : "normaal"); } catch (e) {}
      // het adres volgt mee, zodat je de compacte versie zo kunt doorsturen (zetAdres in main.js)
      if (window.zetAdres) window.zetAdres("weergave", op ? "compact" : null);
    }
    if (op) { leesPeek(); huidig = doelStand(); teken(); requestAnimationFrame(pasTekst); }
    // vastklikken pas na een beeld, op de stand waar je nu staat (css: .klikt)
    wortel.classList.remove("klikt");
    if (op) requestAnimationFrame(() => requestAnimationFrame(() => { if (aan()) wortel.classList.add("klikt"); }));
  };
  // meteen, niet met de zachte scroll van de site: die gleed zichtbaar langs alles heen
  const naarBoven = () => scrollTo({ top: 0, behavior: "instant" });
  if (knop) knop.addEventListener("change", () => { zet(knop.checked, true); naarBoven(); });
  /* "Weinig tijd? Lees de compacte versie" in de hero: zelfde als de
     schakelaar in de instellingen, en de keuze wordt onthouden. */
  document.querySelectorAll("[data-naar-compact]").forEach((b) => {
    b.hidden = false;
    b.addEventListener("click", () => { zet(true, true); naarBoven(); });
  });
  /* "Bekijk de volledige versie" onder de stapel: terug naar de gewone weergave,
     bovenaan de site, en de keuze wordt onthouden (Victors vraag, dec 2026). */
  document.querySelectorAll("[data-naar-volledig]").forEach((b) => {
    b.hidden = false;
    b.addEventListener("click", () => { zet(false, true); naarBoven(); });
  });
  zet(aan(), false);

  /* "Lees verder": terug naar de gewone weergave en naar het onderdeel. De
     keuze wordt mee bijgewerkt, anders kom je bij het volgende bezoek weer in
     de compacte weergave terwijl je die net verliet. */
  const naarSectie = (hash) => {
    zet(false, true);
    requestAnimationFrame(() => {
      const el = document.querySelector(hash);
      /* instant: "auto" volgt de zachte scroll van de site, en dan gleed de pagina een tot
         twee seconden langs de secties ervoor. Wie intussen het scherm raakte, bleef daar
         staan: van Gekkoo kwam je zo op de portfolio uit (dec 2026, Victors iPhone). */
      if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
      history.replaceState(null, "", hash);
    });
  };
  stapel.addEventListener("click", (e) => {
    const a = e.target.closest(".stack-more");
    if (!a) return;
    e.preventDefault();
    naarSectie(a.getAttribute("href"));
  });

  /* Naar kaart i springen: dezelfde plek als waar de snap-punten liggen. */
  const naarKaart = (i) => {
    const loop = stapel.offsetHeight - podium.offsetHeight;
    const top = stapel.getBoundingClientRect().top + scrollY - plak() + (n > 1 ? loop * clamp(i, 0, n - 1) / (n - 1) : 0);
    scrollTo({ top, behavior: rustig() ? "auto" : "smooth" });
  };
  /* ---- Pijlen naar de vorige en volgende kaart ----
     Eén paar onderaan rechts, op de lijn van de teller (Victors vraag, dec 2026).
     Een klik springt één kaart verder of terug, vanaf de kaart in beeld (of waar
     een vorige sprong naartoe gaat, zodat twee snelle klikken twee kaarten ver
     gaan). De chevrons kleuren in het accent van die kaart; aan het begin en het
     einde staat er één gedempt (aria-disabled, zodat de focus niet wegvalt). */
  let sprongDoel = -1, sprongTijd = 0;
  podium.querySelectorAll(".stack-pijl").forEach((b) => {
    b.addEventListener("click", () => {
      if (b.getAttribute("aria-disabled") === "true") return;
      const van = performance.now() - sprongTijd < 700 && sprongDoel >= 0 ? sprongDoel : Math.round(huidig);
      sprongDoel = clamp(van + Number(b.dataset.stap), 0, n - 1);
      sprongTijd = performance.now();
      naarKaart(sprongDoel);
    });
  });
  podium.querySelectorAll(".stack-pijlen").forEach((p) => p.removeAttribute("hidden"));

  /* In de compacte weergave springen de menu-items naar de juiste kaart in de
     stapel in plaats van naar een verborgen sectie. */
  const doelen = kaarten.map((k) => { const a = k.querySelector(".stack-more"); return a ? a.getAttribute("href") : ""; });
  document.querySelectorAll('.nav-links a[href^="#"], .brand').forEach((a) => {
    a.addEventListener("click", (e) => {
      if (!aan()) return;
      const i = doelen.indexOf(a.getAttribute("href"));
      if (i < 0) return;
      e.preventDefault();
      naarKaart(i);
    }, true);
  });
})();
