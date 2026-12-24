/* ============================================================
   Victor Van Sande - CV website  ·  interacties
   ------------------------------------------------------------
   Bewust weinig: de taalwissel, de
   instellingen, de lichtbak en het voorproefvenster. Alles staat open in
   de html, dus de pagina is ook zonder javascript volledig leesbaar.
   ============================================================ */
(() => {
  "use strict";

  /* ---- Mobiel menu ---- */
  const burger = document.querySelector(".burger");
  const links = document.querySelector(".nav-links");
  /* Eén plek die de drie dingen gelijk houdt: de klasse die het menu toont,
     het kruisje van de burger, en aria-expanded - dat laatste is het enige
     waaraan een schermlezer hoort of het menu openstaat. */
  const zetMenu = (open) => {
    if (!burger || !links) return;
    links.classList.toggle("open", open);
    burger.classList.toggle("on", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  };
  if (burger && links) {
    burger.addEventListener("click", () => zetMenu(!links.classList.contains("open")));
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => zetMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") zetMenu(false); });
  }

  const wortel = document.documentElement;
  /* De korte versie: smalle schermen, en een gsm die ligt (breed maar laag, met een vinger).
     Dezelfde voorwaarden staan in style.css ("Gsm"), gsm.js en hub/main.js. */
  const LIGGEND = "(min-width: 560px) and (max-width: 960px) and (max-height: 500px) and (pointer: coarse)";
  const KORT = "(max-width: 700px), " + LIGGEND;
  const geenBeweging = () => matchMedia("(prefers-reduced-motion: reduce)").matches || wortel.dataset.motion === "reduce";

  /* ---- Sectietitels die hun kolom vullen ----
     Elke titel krijgt precies de lettergrootte waarbij hij 36 px voor de tekst ernaast
     eindigt: ze stoppen allemaal op dezelfde lijn (dec 2026, Victors keuze C uit drie).
     Eerst kromp enkel een te lang woord en bleef de rest op 106 px, zodat elke titel
     ergens anders eindigde. Bij een titel op twee regels telt de breedste. Staat de
     titel boven de tekst (gsm), dan geldt de maat uit de css. Herberekend na een
     taalwissel, bij een andere schermmaat en zodra de lettertypes er zijn. */
  const pasTitels = () => document.querySelectorAll(".sec-head .sec-title").forEach((t) => {
    t.style.fontSize = "";
    const kop = t.closest(".sec-head"), naast = kop && kop.lastElementChild;
    if (!naast || naast === t || getComputedStyle(kop).gridTemplateColumns.split(" ").length < 2) return;
    const r = document.createRange(); r.selectNodeContents(t);
    const breed = [...r.getClientRects()].reduce((m, q) => Math.max(m, q.right), 0) - t.getBoundingClientRect().left;
    const ruimte = naast.getBoundingClientRect().left - t.getBoundingClientRect().left - 36;
    if (breed > 0 && ruimte > 0) t.style.fontSize = (parseFloat(getComputedStyle(t).fontSize) * ruimte / breed).toFixed(1) + "px";
  });
  /* ---- Titel en tekst ernaast op elkaar uitgelijnd ----
     De bovenkant van de hoofdletters in de ondertitel komt op dezelfde hoogte
     als de bovenkant van de sectietitel, en is de tekst korter dan de titel,
     dan valt de laatste regel op de onderlijn van de titel. Gemeten op de
     letters zelf: een onzichtbaar meetpunt geeft de onderlijn (baseline) van
     een regel, het canvas de hoogte van een hoofdletter. Enkel als titel en
     tekst naast elkaar staan; anders blijft de gewone opmaak. */
  const meetLijn = (el, aanBegin) => {
    const p = document.createElement("span");
    p.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
    if (aanBegin) el.insertBefore(p, el.firstChild); else el.appendChild(p);
    const y = p.getBoundingClientRect().bottom;
    p.remove();
    return y;
  };
  const kapHoogte = (el) => {
    const cs = getComputedStyle(el);
    const c = kapHoogte.c || (kapHoogte.c = document.createElement("canvas").getContext("2d"));
    c.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    return c.measureText("H").actualBoundingBoxAscent;
  };
  const lijnKoppen = () => document.querySelectorAll(".sec-head").forEach((kop) => {
    const titel = kop.querySelector(".sec-title"), naast = kop.lastElementChild;
    if (!titel || !naast || naast === titel) return;
    // de ondertitel, of bij gebrek daaraan het eerste tekstelement (bij KSA een label)
    const sub = naast.querySelector(".sec-sub") || naast.firstElementChild, laatste = naast.lastElementChild;
    naast.style.paddingTop = ""; naast.style.marginTop = "";
    if (laatste && laatste !== sub) laatste.style.marginTop = "";
    if (!sub || getComputedStyle(kop).gridTemplateColumns.split(" ").length < 2) return;
    naast.style.paddingTop = "0px";
    const titelTop = meetLijn(titel, true) - kapHoogte(titel);
    const subTop = meetLijn(sub, true) - kapHoogte(sub);
    naast.style.marginTop = (titelTop - subTop).toFixed(1) + "px";
    if (laatste && laatste !== sub) {
      // te kort: de tekst zakt tot op de onderlijn van de titel; een paar
      // pixels te lang: de ruimte boven de tekst krimpt (tot minstens 4 px)
      const tekort = meetLijn(titel, false) - meetLijn(laatste, false);
      const marge = parseFloat(getComputedStyle(laatste).marginTop);
      if (tekort > 1) laatste.style.marginTop = (marge + tekort).toFixed(1) + "px";
      else if (tekort < -1 && marge + tekort >= 4) laatste.style.marginTop = (marge + tekort).toFixed(1) + "px";
    }
  });
  /* ---- Hero: de tekst ernaast bovenaan uitgelijnd op de naam ----
     Zoals bij de sectietitels: de bovenkant van de hoofdletters van de eerste
     regel ("Communicatiewetenschapper.") op die van "VICTOR". Gemeten met
     offsetTop, dat transformaties negeert, zodat een animatie de meting
     nooit verstoort.
     Enkel als de tekst naast de naam staat (niet op gsm of in halve vensters). */
  const absY = (el) => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };
  const basislijn = (el) => {
    const p = document.createElement("span");
    p.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
    el.insertBefore(p, el.firstChild);
    const y = absY(p); p.remove();
    return y;
  };
  const heroLijn = () => {
    const naam = document.querySelector(".hero-name"), zij = document.querySelector(".hero-side");
    const lead = zij && zij.querySelector(".hero-lead");
    if (!naam || !lead) return;
    zij.style.alignSelf = ""; zij.style.marginTop = ""; naam.style.alignSelf = "";
    if (zij.offsetLeft < naam.offsetLeft + naam.offsetWidth * 0.5) return; // onder elkaar
    // beide bovenaan in hun rij: met de naam onderaan (align-items: end) groeide
    // de rij mee met de marge en zakte de naam evenveel
    zij.style.alignSelf = "start"; naam.style.alignSelf = "start";
    const verschil = (basislijn(naam) - kapHoogte(naam)) - (basislijn(lead) - kapHoogte(lead));
    zij.style.marginTop = verschil.toFixed(1) + "px";
  };
  /* ---- Hero schermvullend ----
     (23 dec 2026, Victors keuze B; de staat ervoor is commit 51249e7.) Het zwarte
     kader is minstens zo hoog als het scherm onder de menubalk min een strook van
     56 px, zodat "In één oogopslag" nog net verschijnt. Het scherm meet een vast
     element van 100svh: op iOS springt innerHeight mee met de adresbalk.
     Boven 1180 px (en in een liggend venster vanaf 901 px, zie style.css) schaalt de foto met het kader, maar nooit zo groot dat de
     onderkant van de sikkel (52 % van de fotohoogte, gerekend vanaf de bovenrand
     van het kader) dichter dan 44 px bij de naam en de tekst komt. Daaronder
     staat de foto bovenaan en groeit ze tot het kader vol is (--hb-p); de css
     rekent daarmee de opvulling boven de naam (r keer de fotohoogte).
     Op gsm (tot 700 px) past alles op één scherm, tussen de menubalk en de balk onderaan
     (24 dec 2026, Victors vraag: "zoals de regel op pc"); die balk is 56 px, evenveel als de
     strook op de pc. De foto krijgt er de ruimte die de tekst overlaat, ook als dat minder
     is dan haar gewone hoogte. De sikkel (35 tot 84 % van de fotohoogte) schuift dan mee
     omhoog (--hb-o), zodat haar punt net achter de pil verdwijnt, zoals op een hoger scherm. */
  const hbPeil = document.createElement("div");
  hbPeil.setAttribute("aria-hidden", "true");
  hbPeil.style.cssText = "position:fixed;top:0;left:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none";
  document.body.append(hbPeil);
  /* De hoogte van de balk onderaan, met het thuisstreepje erbij. Enkel opnieuw gemeten als het
     scherm echt verandert: Safari maakt dat streepje pas ruimte zodra zijn adresbalk inschuift,
     en dan versprong de hero onder je vinger. */
  let balkHoog = 56, balkVoor = "";
  const meetBalk = () => {
    const nu = [innerWidth, hbPeil.offsetHeight, getComputedStyle(wortel).fontSize].join();
    if (nu !== balkVoor) { const b = document.querySelector(".balk"); balkVoor = nu; balkHoog = (b && b.offsetHeight) || 56; }
    return balkHoog;
  };
  const heroVul = () => {
    const hb = document.querySelector(".hb"), beeld = hb && hb.querySelector(".hb-beeld");
    const hero = hb && hb.querySelector(".hero"), img = beeld && beeld.querySelector("img");
    if (!img || !hero) return;
    const nav = document.querySelector(".nav");
    const kader = Math.max(0, hbPeil.offsetHeight - (nav ? nav.offsetHeight : 0) - meetBalk());
    hb.style.setProperty("--hb-min", kader + "px");
    ["--hb-p", "--hb-h", "--hb-y", "--hb-o"].forEach((k) => hb.style.removeProperty(k));
    const tekst = hero.offsetHeight - parseFloat(getComputedStyle(hero).paddingTop);
    const ligt = matchMedia(LIGGEND).matches; // een liggende gsm volgt de pc, met minder lucht
    if (ligt || matchMedia("(min-width: 1181px), (min-width: 901px) and (orientation: landscape)").matches) {
      const hoog = beeld.offsetHeight, H = Math.min(hoog * 1.16, (hoog - tekst - (ligt ? 20 : 44)) / .52);
      hb.style.setProperty("--hb-h", Math.round(H) + "px");
      hb.style.setProperty("--hb-y", Math.round(-.138 * H) + "px");
      return;
    }
    if (innerWidth <= 700) {
      const boven = Math.max(72, kader - tekst), P = boven / .76, vol = Math.max(P, innerWidth * .75);
      hb.style.setProperty("--hb-p", Math.round(P) + "px");
      hb.style.setProperty("--hb-o", Math.round(Math.max(P - vol, Math.min(0, boven + 14 - .84 * vol))) + "px");
      return;
    }
    const r = innerWidth <= 900 ? .62 : .8;
    const P0 = img.offsetHeight, P = (kader - tekst) / r;
    if (P > P0 + 1) hb.style.setProperty("--hb-p", Math.round(P) + "px");
  };
  /* Contact lijnt zoals de hero: de bovenkant van de hoofdletters van de
     eerste regel rechts ("Ik sta open…") op die van de titel. Enkel als ze
     naast elkaar staan (boven 1180 px); daaronder staan ze onder elkaar. */
  const contactLijn = () => {
    const titel = document.querySelector(".contact-title"), zij = document.querySelector(".contact > :last-child");
    const lead = zij && zij.querySelector(".sec-lead");
    if (!titel || !lead || zij === titel) return;
    zij.style.alignSelf = ""; zij.style.marginTop = ""; titel.style.alignSelf = "";
    if (zij.offsetLeft < titel.offsetLeft + titel.offsetWidth * 0.5) return; // onder elkaar
    zij.style.alignSelf = "start"; titel.style.alignSelf = "start";
    const verschil = (basislijn(titel) - kapHoogte(titel)) - (basislijn(lead) - kapHoogte(lead));
    zij.style.marginTop = verschil.toFixed(1) + "px";
  };
  /* Enkel meten wat zichtbaar is: in de compacte weergave staan de secties
     op display: none, en een meting gaf dan 0. Wie daarna terugkeerde naar de
     gewone weergave, kreeg overal een marge van -64 px (de tekst stond hoog
     boven de titel). Daarom niets doen zolang de secties verborgen zijn, en
     opnieuw meten zodra de weergave wisselt. */
  const koppen = () => {
    if (wortel.dataset.view === "compact") return;
    pasTitels(); lijnKoppen(); heroLijn(); heroVul(); contactLijn();
  };
  /* Wie via een link naar een sectie komt, of op gsm vanaf de portfolio of de hub: pas tonen
     als alles op zijn plaats staat (.komt-aan, script in de kop). Het meten hierboven maakt
     de hero hoger of lager, dus daarna nog eens naar de sectie, tenzij je zelf al scrolde.
     Terug of herladen: dan zet de browser je waar je was. */
  let zelf = false;
  ["touchstart", "wheel", "keydown", "mousedown"].forEach((s) => addEventListener(s, () => { zelf = true; }, { once: true, passive: true }));
  const komAan = () => {
    const [nav] = performance.getEntriesByType("navigation");
    const doel = !zelf && (!nav || nav.type === "navigate") && wortel.dataset.view !== "compact" && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (doel) doel.scrollIntoView({ behavior: "instant", block: "start" });
    wortel.classList.remove("komt-aan");
  };
  const letters = document.fonts ? document.fonts.ready : Promise.resolve();
  letters.then(koppen).then(komAan);
  addEventListener("resize", koppen);
  addEventListener("cv-layout", koppen);
  new MutationObserver(() => requestAnimationFrame(koppen)).observe(wortel, { attributes: true, attributeFilter: ["data-view"] });

  /* ---- Portret in een pil naast de naam ----
     Rechts van "Victor" staat een pil met het portret, even hoog als de
     hoofdletters en precies zo breed dat ze eindigt waar "Sande" eindigt.
     De maten komen uit de tekst zelf: een Range geeft per regel de rechterrand,
     en het canvas meet hoe hoog een hoofdletter is binnen de regel. Past de pil
     niet (de naam breekt anders, of er is te weinig plaats), dan blijft ze weg. */
  (() => {
    const h1 = document.querySelector(".hero-name");
    const hero = document.querySelector(".hero");
    if (!h1 || !hero) return;
    const pil = document.createElement("span");
    pil.className = "hero-pil";
    pil.setAttribute("aria-hidden", "true");
    pil.innerHTML = '<img src="assets/victor-profiel.jpg" alt="" width="400" height="400" decoding="async" />';
    /* De pil staat in de naam zelf, niet ernaast in de hero: zo beweegt ze
       altijd mee met de naam. */
    h1.appendChild(pil);
    const img = pil.firstChild;
    /* Op een iPhone (in de browser van Messenger) bleef de foto eens weg: dan
       stond er een leeg kader met het vraagteken van een kapotte afbeelding.
       Bij een fout één nieuwe poging; lukt ook die niet, dan verdwijnt de pil
       helemaal (de klasse weg) in plaats van een leeg kader te tonen. */
    let pogingen = 0;
    img.addEventListener("error", () => {
      if (pogingen++ === 0) { setTimeout(() => { img.src = "assets/victor-profiel.jpg?p=2"; }, 400); return; }
      pil.classList.add("weg");
    });
    /* ---- Portret als afdruk ----
       Het portret groeit uit de pil tot een vierkante afdruk met een lichte rand (zoals
       fotopapier) en landt 2° scheef, in de buurt van de pil maar binnen het scherm. Een
       klik, Escape of scrollen laat het terug in de pil krimpen. Het bestand is 400 px: de
       afdruk blijft daarom hoogstens 300 px, scherp genoeg en zo bedoeld (Victors vraag). */
    pil.addEventListener("click", () => {
      if (document.querySelector(".afdruk")) return;
      const stil = matchMedia("(prefers-reduced-motion: reduce)").matches || wortel.dataset.motion === "reduce";
      const r = pil.getBoundingClientRect();
      const rand = 10, onder = 30;                       // rand van het papier, onderaan iets breder
      const z = Math.round(Math.min(300, innerWidth * 0.7, (innerHeight - 120) * 0.75));
      const w = z + 2 * rand, h = z + rand + onder;
      const cx = Math.min(innerWidth - w / 2 - 16, Math.max(w / 2 + 16, r.left + r.width / 2));
      const cy = Math.min(innerHeight - h / 2 - 16, Math.max(h / 2 + 76, r.top + r.height / 2));
      const laag = document.createElement("div"); laag.className = "afdruk-laag";
      const kaart = document.createElement("div"); kaart.className = "afdruk"; kaart.setAttribute("aria-hidden", "true");
      kaart.innerHTML = '<img src="assets/victor-profiel.jpg" alt="" /><span class="afdruk-onder" translate="no">Victor Van Sande</span>';
      const im = kaart.firstChild;
      /* Geen schaal maar echte maten (24 dec 2026): met scale(x, y) werd de kaart op weg naar de
         brede pil ongelijk geschaald en het hoofd plat geduwd. Nu veranderen plaats en maat van de
         kaart, en snijdt object-fit de foto altijd in haar eigen verhouding bij. */
      const L = cx - w / 2, T = cy - h / 2;
      /* Dezelfde uitsnede als de pil (24 dec 2026): de pil zet het hoofd hoger dan 41 % 33 %, en
         op het moment van de wissel sprong de foto anders zo'n 18 px naar beneden. */
      const uitsnede = () => {
        const pi = pil.querySelector("img"), pw = pil.clientWidth, ph = pil.clientHeight;
        const fx = pi.offsetWidth - pw, fy = pi.offsetHeight - ph;
        return (fx > 0.5 ? (-pi.offsetLeft / fx) * 100 : 50).toFixed(1) + "% " + (fy > 0.5 ? (-pi.offsetTop / fy) * 100 : 50).toFixed(1) + "%";
      };
      /* De kaart staat op de pagina, niet op het scherm (24 dec 2026): wie snel verder scrolt
         terwijl ze terugkrimpt, ziet ze nu mee schuiven en in de pil landen. Eerst vloog ze naar
         de plek op het scherm waar de pil stond toen het sluiten begon. */
      const sx0 = scrollX, sy0 = scrollY;
      const opPil = (q) => ({ left: q.left + scrollX + "px", top: q.top + scrollY + "px", width: q.width + "px", height: q.height + "px", borderRadius: getComputedStyle(pil).borderRadius, rotate: "0deg" });
      const open = { left: L + sx0 + "px", top: T + sy0 + "px", width: w + "px", height: h + "px", borderRadius: "4px", rotate: "-2deg" };
      const vol = { padding: "0px" }, papier = { padding: `${rand}px ${rand}px ${onder}px` };
      Object.assign(kaart.style, open, papier, { boxSizing: "border-box", position: "absolute" });
      im.style.objectPosition = "41% 33%";
      document.body.append(laag, kaart);
      const duur = stil ? 0 : 480, ease = "cubic-bezier(.32, .72, 0, 1)";
      kaart.animate([{ ...opPil(r), ...vol }, { ...open, ...papier }], { duration: duur, easing: ease });
      im.animate([{ objectPosition: uitsnede() }, { objectPosition: "41% 33%" }], { duration: duur, easing: ease });
      pil.style.visibility = "hidden";
      requestAnimationFrame(() => { laag.classList.add("aan"); kaart.classList.add("aan"); });
      let dicht = false;
      const sluit = () => {
        if (dicht) return; dicht = true;
        removeEventListener("scroll", sluit); document.removeEventListener("keydown", toets);
        laag.classList.remove("aan"); kaart.classList.remove("aan"); kaart.classList.add("sluit");
        const d2 = stil ? 0 : 340, uit = "cubic-bezier(.4, 0, .2, 1)";
        im.animate([{ objectPosition: "41% 33%" }, { objectPosition: uitsnede() }], { duration: d2, easing: uit, fill: "forwards" });
        kaart.animate([{ ...open, ...papier }, { ...opPil(pil.getBoundingClientRect()), ...vol }], { duration: d2, easing: uit, fill: "forwards" }).finished.then(() => {
          pil.style.visibility = ""; kaart.remove(); laag.remove();
        });
      };
      const toets = (e) => { if (e.key === "Escape") sluit(); };
      laag.addEventListener("click", sluit);
      addEventListener("scroll", sluit, { passive: true });
      document.addEventListener("keydown", toets);
    });
    const KOPX = 0.41, KOP = 0.33;          // plaats van het hoofd in de foto (0 tot 1)
    const ZOOM = 1;                         // zo ver mogelijk uitgezoomd: de foto vult net de breedte van de pil
    const meet = document.createElement("canvas").getContext("2d");
    const zet = () => {
      if (wortel.dataset.view === "compact") { pil.classList.remove("toon"); return; }
      const cs = getComputedStyle(h1);
      meet.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
      const m = meet.measureText("VICTOR");
      const kap = m.actualBoundingBoxAscent, asc = m.fontBoundingBoxAscent;
      // enkel de tekst van de naam zelf meten, niet de verborgen tekst voor schermlezers
      const regels = [], rects = [];
      const tw = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
      for (let n = tw.nextNode(); n; n = tw.nextNode()) {
        if (!n.textContent.trim() || n.parentElement.closest(".sr-tekst")) continue;
        const r = document.createRange(); r.selectNodeContents(n);
        rects.push(...r.getClientRects());
      }
      rects.forEach((q) => {
        if (q.width < 2) return;
        const rg = regels.find((x) => Math.abs(x.top - q.top) < q.height / 2);
        if (rg) { rg.right = Math.max(rg.right, q.right); rg.left = Math.min(rg.left, q.left); }
        else regels.push({ top: q.top, left: q.left, right: q.right });
      });
      regels.sort((a, b) => a.top - b.top);
      if (regels.length < 2 || !kap || !asc) { pil.classList.remove("toon"); return; }
      const fs = parseFloat(cs.fontSize);
      const hr = h1.getBoundingClientRect();
      const links = regels[0].right + fs * 0.14, rechts = Math.max(regels[1].right, regels[0].right);
      const breed = rechts - links, hoog = kap;
      if (breed < hoog * 1.3) { pil.classList.remove("toon"); return; }
      pil.style.left = (links - hr.left).toFixed(1) + "px";
      pil.style.top = (regels[0].top + asc - kap - hr.top).toFixed(1) + "px";
      pil.style.width = breed.toFixed(1) + "px";
      pil.style.height = hoog.toFixed(1) + "px";
      // de hoeken groeien mee met de hoogte, zodat ze op elk scherm even zacht ogen
      pil.style.setProperty("--pr", (hoog * 0.14).toFixed(1) + "px");
      // het hoofd zo centraal als de foto toelaat, zonder dat er rand zichtbaar wordt
      const z = Math.max(breed, hoog) * ZOOM;
      const kl = (v, min) => Math.min(0, Math.max(min, v));
      img.style.width = img.style.height = z.toFixed(1) + "px";
      img.style.left = kl(breed / 2 - KOPX * z, breed - z).toFixed(1) + "px";
      img.style.top = kl(hoog / 2 - KOP * z, hoog - z).toFixed(1) + "px";
      pil.classList.add("toon");
    };
    const plan = () => requestAnimationFrame(zet);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(plan);
    addEventListener("resize", plan);
    addEventListener("cv-layout", plan);
    // enkel op klasse en weergave reageren, niet op elke wijziging in de style van <html>
    new MutationObserver(plan).observe(wortel, { attributes: true, attributeFilter: ["class", "data-view"] });
  })();

  /* (De lichte vlek die op de knoppen de cursor volgde, is weg: Victors vraag,
     nov 2026. Het korrelige verloop zelf zit volledig in css.) */

  /* ---- Foto's op een touchscherm: kleur in het midden ----
     Zonder muis is er geen hover, en bleven de grote foto's gedempt. Hier
     krijgt elke foto haar volle kleur zodra haar midden dicht bij het midden
     van het scherm staat (binnen 12 % van de schermhoogte), en dempt ze
     geleidelijk weer tot 45 % ervandaan (smoothstep, zodat er geen knik in
     zit). Enkel de foto's die in beeld zijn worden herrekend, één keer per
     beeld. De css zet --f om in de gradering. */
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches && "IntersectionObserver" in window) {
    const inBeeld = new Set();
    let fRaf = null;
    /* Eerst alle foto's meten, dan pas schrijven, en enkel een waarde die
       verandert: meten en schrijven door elkaar dwong de browser per foto de
       opmaak opnieuw te berekenen. In de compacte weergave zijn deze foto's
       verborgen, dan doet dit niets. */
    const vorigF = new WeakMap();
    const focus = () => {
      fRaf = null;
      if (wortel.dataset.view === "compact") return;
      const h = innerHeight, mid = h / 2;
      const metingen = [...inBeeld].map((img) => [img, img.getBoundingClientRect()]);
      metingen.forEach(([img, r]) => {
        const d = Math.abs(r.top + r.height / 2 - mid) / h;
        const t = Math.min(1, Math.max(0, (0.45 - d) / (0.45 - 0.12)));
        const f = (t * t * (3 - 2 * t)).toFixed(3);
        if (vorigF.get(img) !== f) { vorigF.set(img, f); img.style.setProperty("--f", f); }
      });
    };
    const planFocus = () => { if (fRaf === null && wortel.dataset.view !== "compact") fRaf = requestAnimationFrame(focus); };
    const io = new IntersectionObserver((items) => {
      items.forEach((it) => {
        if (it.isIntersecting) inBeeld.add(it.target);
        else { inBeeld.delete(it.target); it.target.style.setProperty("--f", "0"); }
      });
      planFocus();
    });
    document.querySelectorAll(".frame img").forEach((img) => io.observe(img));
    addEventListener("scroll", planFocus, { passive: true });
    addEventListener("resize", planFocus);
  }

  /* ---- Referenties ----
     Een knop met data-ref opent het venster met die id (een <dialog>, dus
     focus, Escape en schermlezers zitten ingebouwd). Eén luisteraar voor de
     hele pagina, zodat ook de kopie van een knop op de achterkant van een
     compacte kaart werkt. Een klik op de waas sluit; "Toon citaat" klapt het
     citaat open en dicht. */
  document.addEventListener("click", (e) => {
    const knop = e.target.closest && e.target.closest("[data-ref]");
    if (!knop) return;
    const d = document.getElementById(knop.dataset.ref);
    if (d && typeof d.showModal === "function" && !d.open) d.showModal();
  });
  /* Sluiten met dezelfde kleine beweging als het openen, omgekeerd (Victors keuze,
     nov 2026; css onder "Mega subtiel"): eerst 200 ms uitfaden, dan pas close().
     Ook Escape (het cancel-event) loopt hierlangs. Bij minder beweging meteen. */
  const sluitZacht = (d) => {
    if (!d.open || d.classList.contains("sluit")) return;
    if (geenBeweging()) { d.close(); return; }
    d.classList.add("sluit");
    setTimeout(() => { d.classList.remove("sluit"); d.close(); }, 200);
  };
  document.querySelectorAll(".refbox").forEach((d) => {
    d.addEventListener("click", (e) => { if (e.target === d) sluitZacht(d); });
    d.addEventListener("cancel", (e) => { e.preventDefault(); sluitZacht(d); });
    const sluit = d.querySelector(".refbox-sluit");
    if (sluit) sluit.addEventListener("click", () => sluitZacht(d));
    d.querySelectorAll(".ref-citeer").forEach((b) => b.addEventListener("click", () => {
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      const q = document.getElementById(b.getAttribute("aria-controls"));
      if (q) q.hidden = !open;
    }));
  });

  /* ---- Mailkeuze ----
     Een mailto-link opent het standaardmailprogramma, en op veel computers is
     dat er niet (Windows opent dan Edge of een lege app). Daarom opent elke
     mailto-link op de site een klein menu: Gmail, Outlook (beide in een nieuw
     tabblad), het eigen mailprogramma of het adres kopiëren. Zonder script
     blijft het een gewone mailto-link. Het menu neemt de kleuren over van de
     plek waar je klikte, en staat in een geopend venster (referenties) in dat
     venster, anders viel het eronder. Na slepen aan het lint opent er niets
     (lint.js zet dan preventDefault). */
  (() => {
    const T = {
      nl: { app: "Eigen mailprogramma", kopieer: "Kopieer adres", gekopieerd: "Gekopieerd", tab: "nieuw tabblad" },
      en: { app: "Default mail app", kopieer: "Copy address", gekopieerd: "Copied", tab: "new tab" }
    };
    let menu = null, bron = null;
    const sluit = (terug) => {
      if (!menu) return;
      menu.remove(); menu = null;
      if (terug && bron) bron.focus({ preventScroll: true });
      bron = null;
    };
    const open = (a, x) => {
      sluit(false);
      const adres = decodeURIComponent(a.getAttribute("href").replace(/^mailto:/i, "").split("?")[0]);
      const t = T[document.documentElement.lang === "en" ? "en" : "nl"];
      const enc = encodeURIComponent(adres);
      menu = document.createElement("div");
      menu.className = "mailkeuze";
      menu.setAttribute("role", "menu");
      menu.setAttribute("aria-label", adres);
      menu.innerHTML =
        '<span class="mailkeuze-adres" translate="no"></span>' +
        '<a role="menuitem" target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=' + enc + '"><span>Gmail</span><small></small></a>' +
        '<a role="menuitem" target="_blank" rel="noopener" href="https://outlook.office.com/mail/deeplink/compose?to=' + enc + '"><span>Outlook</span><small></small></a>' +
        '<a role="menuitem" href="mailto:' + adres + '"><span></span></a>' +
        '<button type="button" role="menuitem" class="mailkeuze-kopie"><span></span></button>';
      menu.querySelector(".mailkeuze-adres").textContent = adres;
      menu.querySelectorAll("small").forEach((s) => (s.textContent = t.tab + " \u2197"));
      menu.querySelector('a[href^="mailto:"] span').textContent = t.app;
      const kopie = menu.querySelector(".mailkeuze-kopie");
      kopie.firstChild.textContent = t.kopieer;
      // kleuren van de plek waar je klikte (de menu staat los in de body)
      const cs = getComputedStyle(a);
      ["--g-bg", "--g-ink", "--g-soft", "--g-dim", "--g-line", "--g-acc"].forEach((v) => menu.style.setProperty(v, cs.getPropertyValue(v)));
      (a.closest("dialog[open]") || document.body).appendChild(menu);
      // plaats: onder de link, of erboven als er onder geen ruimte is
      const r = a.getBoundingClientRect(), m = menu.getBoundingClientRect(), rand = 12;
      let left = r.width > 420 && x != null ? x - m.width / 2 : r.left;
      left = Math.max(rand, Math.min(left, innerWidth - m.width - rand));
      let top = r.bottom + 8;
      if (top + m.height > innerHeight - rand) top = Math.max(rand, r.top - m.height - 8);
      menu.style.left = left + "px"; menu.style.top = top + "px";
      bron = a;
      const items = [...menu.querySelectorAll('[role="menuitem"]')];
      items[0].focus({ preventScroll: true });
      menu.addEventListener("keydown", (e) => {
        const i = items.indexOf(document.activeElement);
        if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
        else if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
        else if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
        else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); sluit(true); }
        else if (e.key === "Tab") sluit(false);
      });
      menu.addEventListener("click", (e) => {
        if (e.target.closest(".mailkeuze-kopie")) {
          const klaar = () => {
            kopie.firstChild.textContent = t.gekopieerd; kopie.classList.add("ok");
            if (!kopie.querySelector(".mk-vink")) kopie.insertAdjacentHTML("beforeend", '<svg class="mk-vink" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M3 8.5l3.2 3.2L13 4.8"/></svg>');
            setTimeout(() => sluit(true), 1100);
          };
          const selecteer = () => { // terugval: het adres selecteren, zodat Ctrl+C werkt
            const sel = getSelection(), rg = document.createRange();
            rg.selectNodeContents(menu.querySelector(".mailkeuze-adres")); sel.removeAllRanges(); sel.addRange(rg);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(adres).then(klaar, selecteer);
          else selecteer();
          return;
        }
        if (e.target.closest("a")) setTimeout(() => sluit(false), 0);
      });
    };
    document.addEventListener("click", (e) => {
      if (menu && !menu.contains(e.target) && !(bron && bron.contains(e.target))) sluit(false);
      const a = e.target.closest && e.target.closest('a[href^="mailto:"]');
      if (!a || a.closest(".mailkeuze") || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (menu && bron === a) { sluit(true); return; }
      open(a, e.detail ? e.clientX : null);
    });
    addEventListener("resize", () => sluit(false));
    addEventListener("scroll", () => sluit(false), { passive: true });
    document.addEventListener("close", () => sluit(false), true); // een venster dat sluit, neemt het menu mee
  })();

  /* ---- Tijdens het scrollen reageert de pagina niet op de muis (dec 2026) ----
     Victor vond het scrollen soms vreemd: plots sneller, of het stokte. Gemeten:
     scrol je met het wiel terwijl de muis stil op de pagina staat, dan schuiven
     foto's, waaiers en carrousels onder de cursor door. Elke foto zoomt dan in
     (hover), een waaier waaiert open, en een opengeklapte carrousel vangt het wiel
     (wielStappen in de vroegere galerij.js, tot dec 2026): de pagina stopte plots en ging pas verder als de
     carrousel voorbij was. Zolang er gescrold wordt, ligt daarom een onzichtbaar
     schild over de pagina (.scrol-schild, onder de menubalk): het wiel blijft bij
     de pagina, er start geen hover en de browser hoeft niets opnieuw te tekenen.
     160 ms na de laatste beweging verdwijnt het; wie stilstaat boven een carrousel
     en dan het wiel draait, draait de carrousel zoals voorheen. Eerst stond hier
     een klasse op <html> met pointer-events: none op de inhoud: dat herrekende bij
     elk begin van het scrollen de stijl van de hele pagina, en het schild meet
     beter (de traagste 5 % van de beelden 17 ms in plaats van 23). Niet zolang een
     muisknop ingedrukt is (tekst selecteren terwijl de pagina meescrolt, de
     scrollbalk slepen), en enkel met een muis. */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let scrolTik = 0, aan = false, knopIn = false;
    const schild = document.createElement("div");
    schild.className = "scrol-schild"; schild.setAttribute("aria-hidden", "true");
    document.body.appendChild(schild);
    addEventListener("pointerdown", () => { knopIn = true; }, true);
    addEventListener("pointerup", () => { knopIn = false; }, true);
    addEventListener("pointercancel", () => { knopIn = false; }, true);
    addEventListener("scroll", () => {
      if (knopIn) return;
      if (!aan) { aan = true; schild.style.display = "block"; }
      clearTimeout(scrolTik);
      scrolTik = setTimeout(() => { aan = false; schild.style.display = ""; }, 160);
    }, { passive: true });
  }

  /* ---- Eén achtergrond die verkleurt (dec 2026, Victors keuze A) ----
     De secties hebben geen eigen achtergrond meer die mee omhoog scrolt: één
     vaste laag achter de pagina (.bg-laag) neemt de grondkleur aan van de sectie
     in beeld, en mengt tussen twee secties geleidelijk naar de volgende, in
     oklab (de css doet het mengen met color-mix). De menging loopt over een halve
     schermhoogte (hoogstens 420 px), gecentreerd op het moment dat de grens het
     midden van het scherm passeert, met een smoothstep zodat begin en einde zacht
     zijn. Scrol je terug, dan loopt de kleur mee terug. Dit vervangt vloei(), het
     verloop bovenaan elke sectie. Alle lichte (en alle donkere) achtergronden zijn
     even helder, dus de tekst blijft overal even leesbaar, ook in een mengtint.
     Enkel de laag en de menubalk krijgen de kleuren (--bg-a, --bg-b, --bg-t): een
     eigenschap op <html> zou bij elk beeld de stijl van de hele pagina herrekenen.
     De posities worden elk beeld opnieuw gemeten (negen blokken), zodat ook
     een galerij of de masterproef die openklapt meteen klopt. Zonder script
     houdt elke sectie haar eigen vaste achtergrond. */
  (() => {
    const blokken = [...document.querySelectorAll("main > .grade, main > .sec > .grade, footer.grade")];
    if (!blokken.length) return;
    const laag = document.createElement("div");
    laag.className = "bg-laag"; laag.setAttribute("aria-hidden", "true");
    document.body.prepend(laag);
    const nav = document.querySelector(".nav");
    let kleuren = [];
    const leesKleuren = () => { kleuren = blokken.map((b) => getComputedStyle(b).getPropertyValue("--g-bg").trim()); };
    // wie mee verkleurt: de laag zelf, het glas van de menubalk, "Naar boven" en de
    // grond onder de foto van Contact. De luiken en de panelen zijn doorschijnend.
    const mee = [laag, nav, document.querySelector(".naar-boven")];
    const grondOnder = document.querySelector(".ct-inhoud .contact"); // enkel op gsm, zie "Contact in de foto" in style.css
    const gsm = matchMedia(KORT); // daar kleeft de balk met de hoofdstukken onderaan
    /* Safari op de iPhone (vanaf versie 26) kleurt de strook achter het uur en die
       onder de adresbalk met de achtergrond van <body>, niet met de vaste laag: daar
       bleef het beige staan, ook bij het groen van Contact (dec 2026, Victors iPhone).
       Daarom krijgt body dezelfde mengkleur, rechtstreeks en niet via een eigenschap
       die alles erft. Oudere iPhones en Chrome op Android lezen theme-color: die springt
       één keer per sectie. In de compacte weergave gelden de gewone kleuren. */
    const thema = document.querySelector('meta[name="theme-color"]');
    const zetRand = (grond, hex) => {
      document.body.style.backgroundColor = grond;
      if (thema && thema.content !== hex) thema.content = hex;
      if (appel && !strookWacht) strookWacht = setTimeout(verfStrook, 120);
    };
    /* Voor de strook achter het uur volstaat body niet: daar kleeft de menubalk, en van
       zo'n vast element neemt Safari één keer een staal. Hij onthoudt die kleur en kijkt
       pas opnieuw als er een vast element bijkomt of weggaat (een bekende fout in WebKit):
       na een wissel naar donker bleef de strook dus licht (Victors iPhone, 22 dec 2026).
       Daarom ligt er een onzichtbaar strookje bovenaan met een echte achtergrondkleur,
       dat bij elke andere kleur vervangen wordt door een nieuw, hoogstens acht keer per
       seconde. Het krijgt de tint van de menubalk in rust: hetzelfde glas (--glas),
       uitgerekend op de grond van de pagina. In de compacte weergave ook onderaan, want
       daar kleeft het podium, en op gsm onder de balk met de hoofdstukken. Dat strookje ligt
       over de onderkant van de balk: een tik erop gaat door naar de link eronder. Enkel op
       iPhone en iPad; hier niet te testen. */
    const appel = /AppleWebKit/.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent) && navigator.maxTouchPoints > 0;
    const staal = appel && Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
    const stroken = {};
    let strookWacht = 0;
    const alsGlas = (rgb) => {
      const g = getComputedStyle(nav).getPropertyValue("--glas");
      const [s, c, h] = ["saturate", "contrast", "brightness"].map((n) => parseFloat((g.match(new RegExp(n + "\\(([\\d.]+)")) || [0, 1])[1]));
      const knip = (v) => Math.min(1, Math.max(0, v)), p = rgb.map((v) => v / 255);
      const grijs = 0.213 * p[0] + 0.715 * p[1] + 0.072 * p[2], deel = wortel.dataset.mode === "light" ? 0.5 : 0.48;
      return p.map((v) => Math.round(255 * (deel * v + (1 - deel) * knip(knip((knip(grijs + (v - grijs) * s) - 0.5) * c + 0.5) * h))));
    };
    const legStrook = (plaats, rgb) => {
      const kleur = rgb ? "rgb(" + rgb.join(", ") + ")" : "", oud = stroken[plaats];
      if (oud && oud.style.backgroundColor === kleur) return;
      if (oud) oud.remove();
      stroken[plaats] = null;
      if (!rgb) return;
      const el = stroken[plaats] = document.createElement("div");
      el.className = "safari-strook " + plaats;
      el.setAttribute("aria-hidden", "true");
      el.style.backgroundColor = kleur;
      if (plaats === "onder") el.addEventListener("click", (e) => {
        const a = document.elementsFromPoint(e.clientX, e.clientY).map((x) => x.closest(".balk a")).find(Boolean);
        if (a) a.click();
      });
      document.body.appendChild(el);
    };
    const verfStrook = () => {
      strookWacht = 0;
      staal.fillStyle = getComputedStyle(document.body).backgroundColor;
      staal.fillRect(0, 0, 1, 1);
      const rgb = [...staal.getImageData(0, 0, 1, 1).data].slice(0, 3);
      legStrook("boven", nav ? alsGlas(rgb) : rgb);
      legStrook("onder", wortel.dataset.view === "compact" ? rgb : gsm.matches && nav ? alsGlas(rgb) : null);
    };
    let vorig = "";
    const zet = (a, b, t) => {
      const sleutel = a + b + t.toFixed(3);
      if (sleutel === vorig) return;
      vorig = sleutel;
      zetRand(t === 0 ? a : t === 1 ? b : `color-mix(in oklab, ${a}, ${b} ${(t * 100).toFixed(1)}%)`, t < 0.5 ? a : b);
      for (const el of gsm.matches ? [...mee, grondOnder] : mee) {
        if (!el) continue;
        el.style.setProperty("--bg-a", a);
        el.style.setProperty("--bg-b", b);
        el.style.setProperty("--bg-t", (t * 100).toFixed(1) + "%");
      }
    };
    const kleur = () => {
      if (wortel.dataset.view === "compact") {
        if (vorig !== "compact") { vorig = "compact"; zetRand("", getComputedStyle(wortel).getPropertyValue("--c-bg").trim()); }
        return;
      }
      const midden = innerHeight * 0.5, Z = Math.min(innerHeight * 0.5, 420);
      // de bovenkant van elk blok tegenover het midden van het scherm
      // een kort blok (de ingeklapte masterproef, 360 px) krijgt een kortere
      // menging, anders liepen twee overgangen in elkaar en sprong de kleur
      const vak = blokken.map((b) => b.getBoundingClientRect());
      let k = 0, t = 0;
      for (let i = 1; i < blokken.length; i++) {
        const z = Math.max(1, Math.min(Z, vak[i - 1].height, vak[i].height));
        const p = (midden - (vak[i].top - z / 2)) / z;
        if (p > 0) { k = i; t = Math.min(1, p); } else break;
      }
      if (k === 0) { zet(kleuren[0], kleuren[0], 0); return; }
      zet(kleuren[k - 1], kleuren[k], t * t * (3 - 2 * t));
    };
    let raf = 0;
    const plan = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; kleur(); }); };
    addEventListener("scroll", plan, { passive: true });
    addEventListener("resize", plan);
    gsm.addEventListener("change", () => { vorig = ""; });
    addEventListener("cv-layout", plan);
    // ook als een blok open- of dichtklapt zonder dat er gescrold wordt (24 dec 2026)
    if (window.ResizeObserver) new ResizeObserver(plan).observe(document.body);
    // na een wissel tussen licht en donker veranderen alle kleuren, en bij de
    // terugkeer uit de compacte weergave staan de secties weer op hun plaats
    new MutationObserver(() => { leesKleuren(); vorig = ""; plan(); }).observe(wortel, { attributes: true, attributeFilter: ["data-mode", "data-view"] });
    leesKleuren();
    wortel.classList.add("levend");
    kleur();
    if (document.fonts) document.fonts.ready.then(plan);
  })();

  /* ---- Cijfers in de schrijfwijze van de taal ----
     Het eindgetal staat in de html; bij een taalwissel volgt enkel het scheidingsteken
     (10.000 en 10,000; 4,5 en 4.5) en een achtervoegsel ("33 %" en "33%"). Tot dec 2026
     klapten de cijfers bij het in beeld komen om als een vertrekbord. Dat is weg
     (Victors vraag: de site mag geen "animatie-ding" zijn), zie ONTWERP.md. */
  const telTaal = () => (document.documentElement.lang === "en" ? "en" : "nl");
  const hertelGetallen = () => document.querySelectorAll("[data-count]").forEach((el) => {
    el.textContent = parseFloat(el.dataset.count).toLocaleString(telTaal())
      + ((telTaal() === "en" && el.dataset.suffixEn !== undefined ? el.dataset.suffixEn : el.dataset.suffix) || "");
  });

  /* ---- Language switch (NL / EN) ---- */
  const I18N = (window.I18N && window.I18N.en) || {};
  // de taalkeuze staat in de instellingen: twee knoppen, Nederlands en English
  const taalKnoppen = document.querySelectorAll(".taal-keuze [data-lang]");
  /* De kop van het document volgt de taal mee. Dat gebeurde niet: schakelde je
     naar het Engels, dan bleef de tabtitel en de omschrijving Nederlands - en
     dat is precies wat een gedeelde link laat zien. De Nederlandse waarden
     worden één keer bewaard, zodat terugschakelen ze exact herstelt. */
  const metaOmschrijving = document.querySelector('meta[name="description"]');
  const metaLocale = document.querySelector('meta[property="og:locale"]');
  const nlKop = {
    titel: document.title,
    omschrijving: metaOmschrijving ? metaOmschrijving.content : "",
    locale: metaLocale ? metaLocale.content : "",
  };
  const zetKop = (en) => {
    document.title = (en && I18N.doc_title) ? I18N.doc_title : nlKop.titel;
    if (metaOmschrijving) metaOmschrijving.content = (en && I18N.doc_desc) ? I18N.doc_desc : nlKop.omschrijving;
    if (metaLocale) metaLocale.content = en ? "en_GB" : nlKop.locale;
  };
  const i18nEls = [...document.querySelectorAll("[data-i18n]")];
  i18nEls.forEach((el) => { el.dataset.nlHtml = el.innerHTML; });
  /* Beschrijvingen voor schermlezers volgen de taal: de alt van elke foto
     (per bestand, uit I18N.enAlt), de data-alt van de diplomaknoppen, en de
     aria-labels van knoppen zonder zichtbare tekst (uit I18N.enAria). Het
     Nederlands wordt één keer bewaard, zodat terugschakelen het exact herstelt.
     Ook knoppen die later gebouwd worden (galerijen) krijgen dit mee, want
     dit loopt bij elke wissel opnieuw over de hele pagina. */
  const vertaalLabels = (en) => {
    const altEn = (window.I18N && window.I18N.enAlt) || {}, ariaEn = (window.I18N && window.I18N.enAria) || {};
    const bestand = (pad) => (pad || "").split("/").pop();
    document.querySelectorAll("img[alt]").forEach((im) => {
      if (im.dataset.nlAlt === undefined) im.dataset.nlAlt = im.getAttribute("alt");
      const e = altEn[bestand(im.getAttribute("src"))];
      if (im.dataset.nlAlt && e) im.setAttribute("alt", en ? e : im.dataset.nlAlt);
    });
    document.querySelectorAll("[data-alt]").forEach((b) => {
      if (b.dataset.nlDataAlt === undefined) b.dataset.nlDataAlt = b.dataset.alt;
      const e = altEn[bestand(b.dataset.full)];
      if (e) b.dataset.alt = en ? e : b.dataset.nlDataAlt;
    });
    document.querySelectorAll("[aria-label]").forEach((el) => {
      if (el.classList.contains("mode-toggle")) return;  // die zetten hun eigen label
      if (el.dataset.nlAria === undefined) {
        // een knop die in het Engels gebouwd werd (galerij bij een Engelse start): terug naar zijn Nederlandse sleutel
        let nl = el.getAttribute("aria-label");
        const terug = Object.keys(ariaEn).find((k) => ariaEn[k] === nl);
        if (terug) nl = terug;
        const foto = /^Photo (\d+)$/.exec(nl);
        if (foto) nl = "Foto " + foto[1];
        el.dataset.nlAria = nl;
      }
      const nl = el.dataset.nlAria, foto = /^Foto (\d+)$/.exec(nl);
      const e = ariaEn[nl] || (foto ? "Photo " + foto[1] : null);
      if (e) el.setAttribute("aria-label", en ? e : nl);
    });
    // de tooltips (title) van de knoppen in de menubalk, uit dezelfde lijst
    document.querySelectorAll("[title]").forEach((el) => {
      if (el.dataset.nlTitle === undefined) el.dataset.nlTitle = el.getAttribute("title");
      const e = ariaEn[el.dataset.nlTitle];
      if (e) el.setAttribute("title", en ? e : el.dataset.nlTitle);
    });
    document.querySelectorAll('[aria-roledescription="carrousel"], [aria-roledescription="carousel"]').forEach((el) =>
      el.setAttribute("aria-roledescription", en ? "carousel" : "carrousel"));
  };
  // de galerijen bouwen hun knoppen pas na deze code: één keer opnieuw zodra alles staat
  addEventListener("load", () => vertaalLabels(document.documentElement.lang === "en"));

  /* ---- Deelbare adressen (dec 2026, Victors akkoord) ----
     Het adres in de balk volgt wat je bekijkt, zodat je het zo kunt doorsturen:
     ?lang=en (Engels) en ?weergave=compact (stapel.js). Een stuk uit de portfolio
     (?stuk=...) staat op portfolio/, en de kop van index.html stuurt oude links
     daarheen door. Diezelfde kop leest de andere twee. replaceState, geen pushState: de knop Terug van de browser blijft naar de
     vorige pagina gaan. */
  const zetAdres = window.zetAdres = (naam, waarde) => {
    try {
      const u = new URL(location.href);
      if (waarde == null) u.searchParams.delete(naam); else u.searchParams.set(naam, waarde);
      if (u.href !== location.href) history.replaceState(history.state, "", u);
    } catch (e) {}
  };

  // bewaar: enkel als de bezoeker zelf koos. Een taal die uit de browser volgt, wordt
  // niet onthouden, anders lijkt ze bij het volgende bezoek een keuze (dec 2026).
  const applyLang = (lang, bewaar) => {
    const en = lang === "en";
    document.documentElement.lang = en ? "en" : "nl";
    zetKop(en);
    i18nEls.forEach((el) => {
      const key = el.dataset.i18n;
      el.innerHTML = (en && I18N[key] != null) ? I18N[key] : el.dataset.nlHtml;
    });
    if (bewaar) {
      try { localStorage.setItem("cv-lang", lang); } catch (e) {}
      zetAdres("lang", en ? "en" : null);
    }
    taalKnoppen.forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.lang === "en") === en)));
    hertelGetallen();
    vertaalLabels(en);
    // wie de site in het Engels leest, downloadt ook het Engelse cv
    document.querySelectorAll('a[href$="cv-victor-van-sande.pdf"], a[href$="cv-victor-van-sande-en.pdf"]').forEach((a) => {
      a.setAttribute("href", en ? "assets/cv-victor-van-sande-en.pdf" : "assets/cv-victor-van-sande.pdf");
      if (a.closest(".print-noot")) a.textContent = "victorvansande.be/" + a.getAttribute("href");
    });
    document.documentElement.classList.remove("wacht-taal"); // zie de kop van index.html
    // na de opening de klasse weghalen, zodat een wissel van weergave haar niet opnieuw afspeelt
    if (document.documentElement.classList.contains("intro")) setTimeout(() => document.documentElement.classList.remove("intro"), 1300);
    // het voorproefvenster vertaalt zijn eigen ingevulde zinnen mee
    window.dispatchEvent(new Event("cv-layout"));
  };
  /* Zachte taalwissel (Victors keuze, nov 2026): de tekst vloeit in 0,22 s over
     in plaats van hard te verspringen (view transition, klasse .taalwissel; css
     onder "Mega subtiel"). Zonder view transitions of bij minder beweging meteen. */
  let taalBezig = false;
  taalKnoppen.forEach((b) => b.addEventListener("click", () => {
    if ((b.dataset.lang === "en") === (document.documentElement.lang === "en") || taalBezig) return;
    if (!document.startViewTransition || geenBeweging()) { applyLang(b.dataset.lang, true); return; }
    taalBezig = true;
    wortel.classList.add("taalwissel");
    const t = document.startViewTransition(() => applyLang(b.dataset.lang, true));
    t.finished.finally(() => { wortel.classList.remove("taalwissel"); taalBezig = false; });
  }));
  // de kop van index.html koos de taal al: het adres, de eerdere keuze of de browser
  applyLang(document.documentElement.lang === "en" ? "en" : "nl");

  /* ---- Settings menu (mode · language · theme · accessibility in one popover) ---- */
  const setBtn = document.querySelector(".settings-toggle");
  const setPop = document.querySelector(".settings-pop");
  if (setBtn && setPop) {
    const closePop = () => { setPop.classList.remove("open"); setBtn.setAttribute("aria-expanded", "false"); };
    setBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = setPop.classList.toggle("open");
      setBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    setPop.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", closePop);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePop(); });
  }

  /* ---- Het briefje bij de downloadknop ----
     "Geen tijd om te scrollen?" met het cv als pdf (22 dec 2026, Victors keuze A uit drie):
     bij het eerste bezoek één keer, 2 s nadat de pagina er staat, uit het downloadicoon.
     Het blijft 15 s staan, wat iemand intussen ook scrolt of aanklikt (Victors vraag; eerst
     ging het weg met de hero, en daar is een gsm met één veeg voorbij). Enkel het kruisje,
     Escape of het cv downloaden sluit het vroeger. De klok telt enkel de tijd dat het echt
     te zien is: niet in een ander tabblad, niet onder een venster of een open menu,
     en niet zolang iemand het aanwijst of er met Tab in staat.
     Onthouden onder cv-tip na 5 s in beeld: wie meteen doorklikt naar een andere pagina,
     krijgt het nog eens. Het komt niet als de compacte weergave openstaat (de eerste kaart
     heeft zelf een downloadknop) en neemt de focus niet. Laat de browser niets bewaren, dan
     komt het niet: anders kwam het bij elk bezoek terug. Voor een test: cv-tip wissen. */
  const tip = document.querySelector(".tip");
  let tipOud = true;
  try { tipOud = localStorage.getItem("cv-tip") !== null; } catch (e) {}
  if (tip && !tipOud) {
    const icoon = document.querySelector(".nav-cv"), muis = matchMedia("(hover: hover)");
    const WACHT = 2, BLIJFT = 15, ONTHOUD = 5;
    let open = false, klaar = false, sec = 0, klok = 0;
    const toon = (aan) => {
      open = aan;
      icoon.classList.toggle("tip-aan", aan);
      const bijschrift = document.querySelector(".frame-hero figcaption");
      if (bijschrift) bijschrift.classList.toggle("wijkt", aan);
    };
    const bedekt = () => document.hidden || document.querySelector(".settings-pop.open, .nav-links.open, dialog[open], .lightbox.open, .mailkeuze");
    const onthou = () => { try { localStorage.setItem("cv-tip", "1"); } catch (e) {} };
    const sluit = () => {
      klaar = true;
      clearInterval(klok);
      if (!open) return;
      toon(false);
      // wie met het toetsenbord sluit, blijft in de menubalk staan
      if (tip.contains(document.activeElement)) icoon.focus({ preventScroll: true });
      tip.classList.add("sluit");
      setTimeout(() => { tip.hidden = true; }, geenBeweging() ? 0 : 300);
    };
    const tik = () => {
      if (bedekt()) return;
      if (!open) {
        if (wortel.dataset.view === "compact" || ++sec < WACHT) return;
        sec = 0;
        tip.hidden = false;
        toon(true);
        return;
      }
      if (tip.matches(":focus-within") || (muis.matches && tip.matches(":hover"))) return;
      sec++;
      if (sec === ONTHOUD) onthou();
      if (sec >= BLIJFT) sluit();
    };
    document.addEventListener("click", (e) => {
      const cv = e.target.closest('a[download][href*="cv-victor-van-sande"]');
      if (!cv && !e.target.closest(".tip-x")) return;
      onthou();
      sluit();
    }, true);
    // in de capture-fase: sluit Escape een menu of venster, dan blijft het briefje staan
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !open || bedekt()) return;
      onthou();
      sluit();
    }, true);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { if (!klaar) klok = setInterval(tik, 1000); });
  }

  /* ---- Tekstgrootte ----
     Zet de basislettergrootte op <html>. De site meet in rem, dus tekst én
     witruimte schalen samen mee; de koppen staan in clamp() met vw en groeien
     daardoor beheerst mee in plaats van door te schieten. De keuze wordt
     bewaard en al in de <head> toegepast, zodat de pagina niet zichtbaar
     verspringt bij het laden. */
  const zoomOut = document.querySelector(".zoom-out");
  const zoomIn = document.querySelector(".zoom-in");
  const zoomVal = document.querySelector(".zoom-val");
  if (zoomOut && zoomIn && zoomVal) {
    const STAPPEN = [80, 90, 100, 110, 120, 130];
    let huidig = 100;
    try {
      const opgeslagen = parseInt(localStorage.getItem("cv-zoom"), 10);
      if (STAPPEN.includes(opgeslagen)) huidig = opgeslagen;
    } catch (e) {}
    const pas = (z, bewaar) => {
      huidig = z;
      // 100% blijft de standaard van de browser, dus dan zetten we niets vast
      if (z === 100) document.documentElement.style.removeProperty("font-size");
      else document.documentElement.style.fontSize = z + "%";
      zoomVal.textContent = z + "%";
      zoomOut.disabled = z === STAPPEN[0];
      zoomIn.disabled = z === STAPPEN[STAPPEN.length - 1];
      if (bewaar) { try { localStorage.setItem("cv-zoom", String(z)); } catch (e) {} }
      // alles in de balk schaalt mee, dus die moet opnieuw nameten of hij past
      window.dispatchEvent(new Event("cv-layout"));
    };
    const stap = (richting) => {
      const i = STAPPEN.indexOf(huidig);
      const volgende = STAPPEN[i + richting];
      if (volgende) pas(volgende, true);
    };
    zoomOut.addEventListener("click", () => stap(-1));
    zoomIn.addEventListener("click", () => stap(1));
    pas(huidig, false);
  }

  /* ---- Accessibility preferences (reduce motion / high contrast) ---- */
  const motionCb = document.querySelector(".a11y-motion");
  const contrastCb = document.querySelector(".a11y-contrast");
  if (motionCb && contrastCb) {
    const getLS = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
    const setLS = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
    const applyMotion = (on) => {
      if (on) document.documentElement.dataset.motion = "reduce";
      else document.documentElement.removeAttribute("data-motion");
      motionCb.checked = on;
    };
    const applyContrast = (on) => {
      if (on) document.documentElement.dataset.contrast = "high";
      else document.documentElement.removeAttribute("data-contrast");
      contrastCb.checked = on;
    };
    applyMotion(getLS("cv-motion") === "reduce");
    applyContrast(getLS("cv-contrast") === "high");
    motionCb.addEventListener("change", () => {
      applyMotion(motionCb.checked);
      setLS("cv-motion", motionCb.checked ? "reduce" : "no");
    });
    contrastCb.addEventListener("change", () => {
      applyContrast(contrastCb.checked);
      setLS("cv-contrast", contrastCb.checked ? "high" : "no");
    });
  }

  /* ---- Duur bij elke periode ----
     Uit data-periode="2019-09/2026-09" (of "/nu" voor wat nog loopt). Het
     einde telt niet mee, zoals bij een gewone looptijd: sep 2019 tot sep 2026
     is zeven jaar. Een periode die nu nog loopt, rekent tot vandaag en blijft
     dus vanzelf kloppen. Staat er enkel een jaartal, dan tellen we hele jaren.
     De duur komt naast de datum en niet erin: de vertaling vervangt de inhoud
     van de datum bij elke taalwissel. */
  const zetDuur = () => {
    const en = document.documentElement.lang === "en";
    const nu = new Date();
    document.querySelectorAll(".row-when[data-periode]").forEach((el) => {
      const [van, tot] = el.dataset.periode.split("/");
      const [vj, vm] = van.split("-").map(Number);
      let maanden;
      if (!vm) {
        maanden = 12 * (nu.getFullYear() - vj);
      } else {
        const [tj, tm] = tot === "nu" ? [nu.getFullYear(), nu.getMonth() + 1] : tot.split("-").map(Number);
        maanden = (tj - vj) * 12 + (tm - vm);
        // een schooljaar (september tot juni) telt met de grote vakantie erbij:
        // een opleiding van "sep 2020 - jun 2023" duurt 3 jaar, niet 2 jaar 9 mnd
        if (tot !== "nu" && vm >= 8 && tm >= 6 && tm <= 8) maanden = Math.ceil(maanden / 12) * 12;
      }
      if (maanden < 1) maanden = 1;
      const j = Math.floor(maanden / 12), m = maanden % 12;
      const delen = [];
      if (j) delen.push(j + (en ? (j === 1 ? " yr" : " yrs") : " jaar"));
      if (m) delen.push(m + (en ? (m === 1 ? " mo" : " mos") : " mnd"));
      let uit = el.querySelector(".row-dur");
      if (!uit) { uit = document.createElement("span"); uit.className = "row-dur"; el.appendChild(uit); }
      uit.textContent = delen.join(" ");
    });
  };
  zetDuur();
  window.addEventListener("cv-layout", zetDuur);

  /* ---- Laatst bijgewerkt (voettekst) ----
     De maand in de voettekst volgt de laatste aanpassing aan de site, niet de
     kalender (Victors vraag, dec 2026): wie in januari niets wijzigt, ziet nog
     december. GitHub Pages bouwt de site met Jekyll bij elke push naar main, en
     Jekyll schrijft dat moment in bijgewerkt.json. De maand in de html is de
     terugval (zonder script of lokaal, waar Jekyll niet draait). Na een
     taalwissel (cv-layout) opnieuw, want die zet de vaste tekst terug. */
  let bijgewerkt = null;
  const MND = {
    nl: ["Jan", "Feb", "Mrt", "Apr", "Mei", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"],
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  };
  const zetBijgewerkt = () => {
    if (!bijgewerkt) return;
    const tekst = MND[wortel.lang === "en" ? "en" : "nl"][bijgewerkt.m - 1] + " " + bijgewerkt.j;
    document.querySelectorAll('[data-i18n="footer_updated"]').forEach((el) => { if (el.textContent !== tekst) el.textContent = tekst; });
  };
  fetch("bijgewerkt.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).then((d) => {
    const m = d && /^(\d{4})-(\d{2})$/.exec(d.maand);
    if (!m) return;
    bijgewerkt = { j: +m[1], m: +m[2] };
    zetBijgewerkt();
  }).catch(() => {});
  window.addEventListener("cv-layout", zetBijgewerkt);

  /* ---- Lichte versie ----
     De kop zet data-mode al voor de eerste paint; hier enkel de knop, het
     bewaren en de kleur van de adresbalk op een telefoon. Het label zegt waar
     de knop naartoe gaat, en volgt de taal. */
  const modeBtn = document.querySelector(".mode-toggle");
  if (modeBtn) {
    const themaKleur = document.querySelector('meta[name="theme-color"]');
    const zetLabel = () => {
      const licht = document.documentElement.dataset.mode === "light";
      const en = document.documentElement.lang === "en";
      modeBtn.setAttribute("aria-pressed", String(licht));
      modeBtn.setAttribute("aria-label", licht ? (en ? "Dark version" : "Donkere versie") : (en ? "Light version" : "Lichte versie"));
    };
    const zetModus = (licht) => {
      if (licht) document.documentElement.dataset.mode = "light";
      else document.documentElement.removeAttribute("data-mode");
      if (themaKleur) themaKleur.content = licht ? "#f6f1ea" : "#131111";
      try { localStorage.setItem("cv-modus", licht ? "light" : "dark"); } catch (e) {}
      zetLabel();
    };
    /* Wissel "Eclips" (Victors keuze uit drie voorstellen, nov 2026): de nieuwe
       versie groeit als een cirkel met een zachte rand vanuit de knop over de
       pagina, een knipoog naar de zonsverduistering in de hero. Via een view
       transition: de browser maakt een beeld van de oude en de nieuwe versie, en
       de css (onder "Wissel licht en donker") maskeert de nieuwe met een cirkel
       waarvan de straal (--vr) hier van 0 tot de verste hoek groeit. Zonder view
       transitions of bij minder beweging wisselt alles meteen, zoals vroeger. */
    let wisselBezig = false;
    // WebKit: Safari en elke browser op een iPhone (CriOS, FxiOS, EdgiOS noemen zich geen Chrome)
    const webkit = /AppleWebKit/.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent);
    modeBtn.addEventListener("click", () => {
      const licht = wortel.dataset.mode !== "light";
      if (!document.startViewTransition || geenBeweging()) { zetModus(licht); return; }
      if (wisselBezig) return;
      wisselBezig = true;
      const r = modeBtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      wortel.style.setProperty("--vx", x.toFixed(1) + "px");
      wortel.style.setProperty("--vy", y.toFixed(1) + "px");
      wortel.classList.add("eclips");
      wortel.classList.toggle("eclips-dek", webkit);
      const t = document.startViewTransition(() => zetModus(licht));
      t.ready.then(() => {
        /* De oppervlakte groeit gelijkmatig (dec 2026, verfijnd op Victors gevoel van
           "hakkelig"): eerst groeide de straal met een ease-in-out, en omdat de
           oppervlakte met het kwadraat van de straal meegaat, bleef het eerst lang
           stil, veranderde bijna het hele scherm in een paar tienden, en kroop de
           cirkel op het einde nog door de verste hoek. Nu volgt de oppervlakte een
           zachte S (sinus), en start de zachte rand (140 px, zie css) in één punt
           op de knop in plaats van meteen als vlek van 140 px. */
        const rand = 140, straal = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        const stops = [];
        for (let i = 0; i <= 24; i++) {
          const s = (1 - Math.cos(Math.PI * i / 24)) / 2;
          stops.push(((straal + rand) * Math.sqrt(s) - rand).toFixed(1) + "px");
        }
        wortel.animate({ "--vr": stops },
          { duration: 1200, easing: "linear", fill: "both", pseudoElement: "::view-transition-new(root)" });
      }).catch(() => {});
      t.finished.finally(() => { wortel.classList.remove("eclips", "eclips-dek"); wisselBezig = false; });
    });
    window.addEventListener("cv-layout", zetLabel);
    zetLabel();
  }

  /* ---- Naar boven ----
     Een knop rechtsonder (dec 2026, Victors vraag): pas zichtbaar als je meer dan
     anderhalve schermhoogte gescrold bent, en niet in de compacte weergave (die
     heeft haar eigen balk onderaan). Zolang hij verborgen is, kan hij geen focus
     krijgen en leest een schermlezer hem niet. Na de sprong krijgt de naam in de
     menubalk de focus, zodat wie met het toetsenbord werkt ook boven staat. */
  const naarBoven = document.querySelector(".naar-boven");
  const tikMeteen = (knop, mag = () => true) => {
    let raak = null;
    knop.addEventListener("touchstart", (e) => { const t = e.touches[0]; raak = [t.clientX, t.clientY, e.timeStamp]; }, { passive: true });
    knop.addEventListener("touchend", (e) => {
      const t = e.changedTouches[0], van = raak;
      raak = null;
      // lang indrukken telt niet: dan opent de browser zijn eigen menu bij de link
      if (!van || !mag() || e.timeStamp - van[2] > 500 || Math.hypot(t.clientX - van[0], t.clientY - van[1]) > 12) return;
      e.preventDefault(); knop.click();
    });
  };
  if (naarBoven) {
    let toon = null, klikWeg = false, vorigeY = scrollY;
    const zetBoven = () => {
      /* Na een klik vervaagt de knop meteen en blijft weg tot je weer naar beneden scrolt
         (24 dec 2026, Victors vraag: rustiger dan een pijltje dat wegvliegt). */
      if (scrollY > vorigeY + 2 || scrollY <= innerHeight * 1.5) klikWeg = false;
      vorigeY = scrollY;
      const aan = !klikWeg && wortel.dataset.view !== "compact" && scrollY > innerHeight * 1.5;
      if (aan === toon) return;
      toon = aan;
      naarBoven.classList.toggle("zichtbaar", aan);
      naarBoven.toggleAttribute("aria-hidden", !aan);
      naarBoven.tabIndex = aan ? 0 : -1;
    };
    let bovenRaf = 0;
    addEventListener("scroll", () => { if (!bovenRaf) bovenRaf = requestAnimationFrame(() => { bovenRaf = 0; zetBoven(); }); }, { passive: true });
    addEventListener("resize", zetBoven);
    new MutationObserver(zetBoven).observe(wortel, { attributes: true, attributeFilter: ["data-view"] });
    zetBoven();
    naarBoven.addEventListener("click", (e) => {
      e.preventDefault();
      klikWeg = true; zetBoven();
      scrollTo({ top: 0, behavior: geenBeweging() ? "auto" : "smooth" });
      const merk = document.querySelector(".nav a");
      if (merk) merk.focus({ preventScroll: true });
    });
    /* Op een iPhone telt een tik tijdens het uitglijden van de pagina enkel als "stop
       met scrollen": er volgt geen klik (24 dec 2026, Victors vraag). Daarom reageert de
       knop ook op het loslaten van de vinger zelf, als die niet verschoof; de klik die
       daarna eventueel nog volgt, valt weg (preventDefault op touchend). De balk onderaan
       op gsm doet hetzelfde. */
    tikMeteen(naarBoven, () => naarBoven.classList.contains("zichtbaar"));
  }
  document.querySelectorAll(".balk a").forEach((a) => tikMeteen(a));

  /* ---- Welke sectie is in beeld: het menu-item onderlijnen ----
     De sectie waar een leeslijn iets boven het midden van het scherm door
     loopt. Onderaan gekomen wint de laatste sectie, ook als ze korter is dan
     wat er onder die lijn overblijft. */
  const secs = [...document.querySelectorAll(".sec[id]")];
  const navAs = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  // dezelfde hoofdstukken in de balk onderaan op gsm (in de compacte weergave staat ze er niet)
  const balk = document.querySelector(".balk"), balkAs = balk ? [...balk.querySelectorAll("a")] : [];
  if (secs.length && navAs.length) {
    let current = "", onderweg = null;
    const kies = () => {
      const lijn = window.innerHeight * 0.42;
      let gekozen = null;
      for (const s of secs) if (s.getBoundingClientRect().top <= lijn) gekozen = s;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) gekozen = secs[secs.length - 1];
      if (onderweg) gekozen = onderweg;
      const id = gekozen ? gekozen.id : "";
      if (id === current) return;
      current = id;
      /* een sectie zonder eigen menu-item wijst met data-nav naar het hoofdstuk
         waar ze bij hoort: KSA Herentals onder Over mij (Victors vraag, dec 2026),
         wel met haar eigen accent voor het lijntje */
      const naar = gekozen && gekozen.dataset.nav ? gekozen.dataset.nav : id;
      navAs.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + naar));
      balkAs.forEach((a) => { if (a.getAttribute("href") === "#" + naar) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      /* het lijntje krijgt het accent van dat hoofdstuk: dat van zijn eerste
         palet (.grade), dus bij Opleiding petrol, ook in de masterproef */
      if (gekozen) {
        const palet = gekozen.classList.contains("grade") ? gekozen : gekozen.querySelector(".grade");
        if (palet) navLijst.style.setProperty("--nav-acc", getComputedStyle(palet).getPropertyValue("--g-acc").trim());
      }
    };
    const navLijst = document.querySelector(".nav-links");
    // één keer per beeld (scroll vuurt vaker), en niet in de compacte weergave:
    // daar zijn de secties verborgen en stuurt stapel.js het menu
    let kiesRaf = 0;
    const planKies = () => { if (!kiesRaf && wortel.dataset.view !== "compact") kiesRaf = requestAnimationFrame(() => { kiesRaf = 0; kies(); }); };
    addEventListener("scroll", planKies, { passive: true });
    addEventListener("resize", planKies);
    if (window.ResizeObserver) new ResizeObserver(planKies).observe(document.body); // een blok dat open- of dichtklapt
    /* Een tik in het menu of in de balk onderaan: meteen het gekozen hoofdstuk, tot de pagina
       er is. Eerst lichtten onderweg alle hoofdstukken ertussen om de beurt op, elk in hun
       eigen kleur (24 dec 2026, Victors vraag: "niet schokkerig"). Wie zelf begint te
       scrollen, krijgt weer het hoofdstuk in beeld. */
    let rustKlok = 0;
    const erIs = () => { clearTimeout(rustKlok); if (onderweg) { onderweg = null; planKies(); } };
    [...navAs, ...balkAs].forEach((a) => a.addEventListener("click", (e) => {
      const doel = !e.ctrlKey && !e.metaKey && !e.shiftKey && document.getElementById((a.getAttribute("href") || "").slice(1));
      if (!doel || wortel.dataset.view === "compact") return;
      onderweg = doel; kies();
      clearTimeout(rustKlok); rustKlok = setTimeout(erIs, 400);
    }));
    addEventListener("scroll", () => { if (onderweg) { clearTimeout(rustKlok); rustKlok = setTimeout(erIs, 200); } }, { passive: true });
    ["wheel", "touchmove"].forEach((s) => addEventListener(s, erIs, { passive: true }));
    // na een wissel tussen licht en donker verandert elk accent: opnieuw kiezen
    // in de compacte weergave niet: daar wint anders altijd de laatste sectie
    // (Contact), want verborgen secties staan allemaal op top 0. Bij de terugkeer
    // naar de volledige site opnieuw kiezen.
    const kiesHier = () => { current = ""; if (wortel.dataset.view !== "compact") kies(); };
    new MutationObserver(kiesHier).observe(wortel, { attributes: true, attributeFilter: ["data-mode", "data-view"] });
    kiesHier();
    /* Glijdend lijntje (Victors keuze, nov 2026): op de pc staat onder het menu één
       lijntje dat naar het actieve hoofdstuk glijdt (0,32 s), in plaats van een
       onderlijn die van link naar link springt. Het volgt de klasse active, dus ook
       als stapel.js het menu stuurt; opnieuw gemeten na een taalwissel (andere
       breedtes) en zodra de lettertypes er zijn. Css onder "Mega subtiel". */
    const navStreep = document.createElement("span");
    navStreep.className = "nav-lijn"; navStreep.setAttribute("aria-hidden", "true");
    navLijst.appendChild(navStreep);
    const zetStreep = () => {
      const a = navLijst.querySelector("a.active");
      if (!a || !a.offsetWidth) { navStreep.style.opacity = "0"; return; }
      navStreep.style.opacity = "1";
      navStreep.style.width = a.offsetWidth + "px";
      navStreep.style.transform = "translateX(" + a.offsetLeft + "px)";
    };
    new MutationObserver(zetStreep).observe(navLijst, { subtree: true, attributes: true, attributeFilter: ["class"] });
    /* Nieuwe kleur loopt als inkt over het lijntje (dec 2026, Victors vraag bij KSA:
       "maak dat kleuroverloop mooi en stijlvol"). Het oude accent blijft staan, het
       nieuwe schuift er met een zachte rand van 24 % overheen, in de richting waarin
       je scrolt (naar onder van links naar rechts), gemengd in oklab, 0,9 s. Ook
       als het lijntje tegelijk naar een ander item glijdt. Css onder "Mega subtiel":
       --nav-oud en --nav-p (geregistreerd), --nav-r de richting. */
    const navCv = document.querySelector(".nav-cv");
    let navKleur = "", navY = scrollY, navLoop = null;
    new MutationObserver(() => {
      const k = navLijst.style.getPropertyValue("--nav-acc").trim();
      if (!k || k === navKleur) return;
      const oud = navKleur; navKleur = k;
      /* het zonnetje in de knop licht/donker kleurt mee (dec 2026, Victors vraag):
         het accent van het hoofdstuk in beeld, in de hero dus goud zoals voorheen */
      if (modeBtn) modeBtn.style.setProperty("--c-zon", k);
      // de luiken onderaan Portfolio staan nog in beeld als Ervaring al begint
      const luiken = document.querySelector(".luiken");
      if (luiken) luiken.style.setProperty("--luik-acc", k);
      if (navCv) navCv.style.setProperty("--nav-acc", k);
      if (balk) balk.style.setProperty("--nav-acc", k);
      // de min en de plus bij Tekstgrootte, voor hun verloop bij hover
      const maat = document.querySelector(".zoom-ctl");
      if (maat) maat.style.setProperty("--nav-acc", k);
      const terug = scrollY < navY; navY = scrollY;
      if (!oud || geenBeweging() || !navStreep.animate) return;
      if (navLoop) navLoop.cancel();
      navStreep.style.setProperty("--nav-oud", oud);
      navStreep.style.setProperty("--nav-r", terug ? "270deg" : "90deg");
      navLoop = navStreep.animate({ "--nav-p": ["0%", "124%"] },
        { duration: 900, easing: "cubic-bezier(.45, .05, .25, 1)" });
      navLoop.finished.then(() => { navStreep.style.removeProperty("--nav-oud"); navLoop = null; }).catch(() => {});
    }).observe(navLijst, { attributes: true, attributeFilter: ["style"] });
    addEventListener("resize", zetStreep);
    addEventListener("cv-layout", zetStreep);
    if (document.fonts) document.fonts.ready.then(zetStreep);
    zetStreep();
  }

  /* ---- Foto's die nog laden, vervagen in beeld ----
     Enkel de grote foto's (en de kleine bij Gekkoo) met loading="lazy" die nog niet
     binnen zijn: die krijgen .laadt (onzichtbaar) en bij het laden .foto-in, een
     korte animatie (css onder "Foto's die nog moeten laden"). Wat al in de cache
     zat, staat er meteen. Mislukt het laden, dan neemt "Foto's die niet laden"
     hieronder het over (een nieuwe poging laadt dan alsnog met .foto-in). */
  if (!geenBeweging()) {
    document.querySelectorAll('main .frame img[loading="lazy"], main .org-foto img[loading="lazy"]').forEach((im) => {
      if (im.complete && im.naturalWidth) return;
      im.classList.add("laadt");
      const klaar = () => {
        im.classList.remove("laadt");
        im.classList.add("foto-in");
        im.addEventListener("animationend", () => im.classList.remove("foto-in"), { once: true });
      };
      im.addEventListener("load", klaar, { once: true });
    });
  }

  /* ---- Foto's die niet laden ----
     Eens gezien op een gsm (dec 2026): de foto bij Gekkoo laadde niet, en dan stond
     er een kapot icoon met een lange alt-tekst. Zoals bij de portretpil volgt bij
     een fout één nieuwe poging: kwam de foto uit een <source> (de webp op gsm),
     dan valt die weg en laadt de jpg; anders dezelfde jpg opnieuw. Lukt ook dat
     niet, dan verdwijnt het kader stil (.foto-weg op de figure). Bij de hero, de
     masterproef en Contact staat er tekst in het kader: daar verdwijnt enkel de
     foto, en blijft de grond van de sectie. Niet in de compacte weergave: de
     achterkant van de kaarten is een kopie, die volgt na cv-layout vanzelf. */
  const fotoWeg = (im) => {
    im.classList.remove("laadt");
    const fig = im.closest("figure");
    if (fig && !fig.matches(".frame-hero, .mp-frame, .ct-frame")) fig.classList.add("foto-weg");
    else im.classList.add("foto-weg");
    window.dispatchEvent(new Event("cv-layout"));
  };
  document.querySelectorAll("main .frame img, main .org-foto img").forEach((im) => {
    if (im.closest("#compact")) return;
    let pogingen = 0;
    const fout = () => {
      if (pogingen++ > 0) { fotoWeg(im); return; }
      setTimeout(() => {
        const uitBron = im.currentSrc && im.currentSrc !== im.src;
        const bronnen = im.parentElement.tagName === "PICTURE" ? im.parentElement.querySelectorAll("source") : [];
        if (uitBron && bronnen.length) bronnen.forEach((b) => b.remove());
        else im.src = im.getAttribute("src").split("?")[0] + "?p=2";
      }, 400);
    };
    im.addEventListener("error", fout);
    // al mislukt voor dit script liep (de hero laadt meteen)
    if (im.complete && !im.naturalWidth && im.currentSrc) fout();
  });

  /* ---- Diploma lightbox ---- */
  const lb = document.querySelector(".lightbox");
  if (lb) {
    const lbImg = lb.querySelector("img");
    /* De lichtbak is een venster: de focus gaat naar de sluitknop en blijft
       daar tot je sluit, en keert dan terug naar de knop waarmee je opende.
       Zo weet een toetsenbord- of schermlezergebruiker dat er iets openging. */
    const lbSluit = lb.querySelector(".lightbox-close");
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    let lbTerug = null;
    const isEnLb = () => document.documentElement.lang === "en";
    const lbCap = lb.querySelector(".lb-cap");
    /* Bladeren door de fotogalerij (24 dec 2026): reeks is de lijst van foto's waaruit
       je opende, pos de plaats erin; bij de diploma's is er geen reeks en geen pijltjes. */
    const lbVorige = lb.querySelector(".lb-vorige"), lbVolgende = lb.querySelector(".lb-volgende");
    let reeks = null, pos = 0;
    const toonUit = (t) => {
      const img = t.querySelector("img");
      open(t.dataset.full || (img && (img.currentSrc || img.src)), t.dataset.alt || (img && img.alt), t.parentNode.querySelector(".design-cap"), true);
    };
    /* Overgang tussen twee foto's (24 dec 2026, Victor vond de harde wissel hakkelig): de
       oude schuift 12 px weg en vervaagt, de nieuwe wordt eerst volledig geladen en komt
       dan 12 px van de andere kant in, met het bijschrift mee. Klein en kort, geen schuifbaan.
       Bij minder beweging enkel de wissel. */
    let bezig = 0;
    const blader = (r) => {
      if (!reeks) return;
      pos = (pos + r + reeks.length) % reeks.length;
      const t = reeks[pos], im = t.querySelector("img");
      const src = t.dataset.full || (im && (im.currentSrc || im.src));
      const stil = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "reduce";
      if (stil || !lbImg.animate) { toonUit(t); return; }
      const mijn = ++bezig, d = r > 0 ? 1 : -1, ease = "cubic-bezier(.32, .72, 0, 1)";
      const delen = [lbImg, lbCap].filter(Boolean);
      const uit = delen.map((el) => el.animate([{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: (el === lbImg ? -12 * d : 0) + "px 0" }], { duration: 140, easing: "ease-in", fill: "forwards" }));
      const nieuw = new Image(); nieuw.src = src;
      const klaar = nieuw.decode ? nieuw.decode().catch(() => {}) : Promise.resolve();
      Promise.all([klaar, uit[0].finished.catch(() => {})]).then(() => {
        if (mijn !== bezig) return; // intussen al verder gebladerd
        toonUit(t);
        uit.forEach((a) => a.cancel());
        delen.forEach((el) => el.animate([{ opacity: 0, translate: (el === lbImg ? 12 * d : 0) + "px 0" }, { opacity: 1, translate: "0 0" }], { duration: 300, easing: ease }));
      });
    };
    const open = (src, alt, cap, blijf) => {
      lbImg.src = src; lbImg.alt = alt || "";
      [lbVorige, lbVolgende].forEach((p) => { p.hidden = !reeks; });
      lbVorige.setAttribute("aria-label", isEnLb() ? "Previous photo" : "Vorige foto");
      lbVolgende.setAttribute("aria-label", isEnLb() ? "Next photo" : "Volgende foto");
      if (lbCap) {
        lbCap.hidden = !cap;
        lbCap.innerHTML = "";
        if (cap) {
          const t = cap.querySelector(".design-cap-t"), o = cap.querySelector(".design-cap-s");
          const b = document.createElement("b"); b.textContent = t ? t.textContent : "";
          lbCap.append(b, o ? " · " + o.textContent : "");
        }
      }
      lb.setAttribute("aria-label", alt || (isEnLb() ? "Image" : "Afbeelding"));
      lbSluit.setAttribute("aria-label", isEnLb() ? "Close" : "Sluiten");
      if (blijf) return;
      lbTerug = document.activeElement;
      lb.classList.add("open"); document.body.style.overflow = "hidden";
      lbSluit.focus({ preventScroll: true });
    };
    const close = () => {
      if (!lb.classList.contains("open")) return;
      lb.classList.remove("open"); document.body.style.overflow = "";
      if (lbTerug && lbTerug.focus) lbTerug.focus({ preventScroll: true });
    };
    lb.addEventListener("keydown", (e) => {
      if (e.key === "Tab") { // de focus blijft in de lichtbak: kruisje en, bij foto's, de pijltjes
        e.preventDefault();
        const k = [lbSluit, lbVorige, lbVolgende].filter((x) => !x.hidden);
        const i = k.indexOf(document.activeElement);
        k[(i + (e.shiftKey ? -1 : 1) + k.length) % k.length].focus();
      }
    });
    lbVorige.addEventListener("click", () => blader(-1));
    lbVolgende.addEventListener("click", () => blader(1));
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open") || !reeks) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); blader(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); blader(1); }
    });
    let veeg = null; // vegen op gsm en tablet
    lb.addEventListener("touchstart", (e) => { veeg = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (!veeg || !reeks) return;
      const dx = e.changedTouches[0].clientX - veeg[0], dy = e.changedTouches[0].clientY - veeg[1];
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) blader(dx < 0 ? 1 : -1);
      veeg = null;
    }, { passive: true });
    // .doc-btn is de kleine knop bij de diplomas: die heeft geen voorbeeldbeeld,
    // dus komen pad en omschrijving daar uit data-attributen.
    // Enkel knoppen met een beeld (data-full): de knoppen van de referenties
    // dragen ook .doc-btn voor hun uiterlijk, maar openen een eigen venster.
    document.querySelectorAll(".diploma-thumb, .doc-btn[data-full]").forEach((t) => {
      const img = t.querySelector("img");
      t.addEventListener("click", () => {
        const gal = t.closest(".gallery-photos");
        reeks = gal ? [...gal.querySelectorAll(".diploma-thumb")] : null;
        pos = reeks ? reeks.indexOf(t) : 0;
        open(t.dataset.full || (img && img.src), t.dataset.alt || (img && img.alt),
          gal && t.parentNode.querySelector(".design-cap"));
      });
    });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lightbox-close")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---- Fotogalerij als contactblad (23 dec 2026, Victors keuze A) ----
     Elke foto krijgt haar eigen verhouding (--r, uit width en height in de html),
     de css legt ze in rijen van gelijke hoogte. Eerst staan er drie rijen (op gsm
     vier), met een knop voor de rest: zo blijft de pagina even lang als vroeger met
     de carrousel. Welke foto's buiten die rijen vallen, kan enkel gemeten worden
     terwijl de galerij open en zichtbaar is: bij het openklappen (vorm(), vanuit
     het uitklappen hieronder) en bij een andere breedte. In de lichtbak staat het
     bijschrift onder de foto, want in het contactblad toont het enkel bij hover.
     Ernaast staat "Galerij sluiten" (24 dec 2026, Victors vraag): met alle foto's open
     moest je anders helemaal terug naar boven om ze dicht te klappen. */
  (() => {
    const gal = document.querySelector(".gallery-photos");
    const onder = document.querySelector(".gal-meer");
    if (!gal || !onder) return;
    const meer = onder.querySelector(".gal-alle"), dicht = onder.querySelector(".gal-dicht");
    onder.hidden = false;
    const items = [...gal.querySelectorAll(".design-item")];
    items.forEach((it) => {
      const img = it.querySelector("img");
      const w = +img.getAttribute("width"), h = +img.getAttribute("height");
      if (w && h) it.style.setProperty("--r", (w / h).toFixed(3));
    });
    /* De rijen (24 dec 2026, Victors vraag: "geen foto die er zo wat verloren staat").
       Elke rij vult de volle breedte, ook de laatste, hoeveel foto's er ook zijn: het
       script kiest de verdeling waarbij de rijhoogtes samen het dichtst bij --gal-h
       blijven (elke mogelijke laatste rij, met de beste verdeling ervoor). Vroeger liet
       het de browser de rijen vullen en bleef op het einde over wat overbleef. Eén, twee
       of drie foto's worden hoogstens dubbel zo hoog als een gewone rij. */
    const verdeel = (breedte, doel, gat) => {
      const r = items.map((it) => +it.style.getPropertyValue("--r") || 1.333), best = [{ kost: 0 }];
      for (let tot = 1; tot <= r.length; tot++) {
        let som = 0;
        best[tot] = { kost: Infinity };
        for (let van = tot - 1; van >= 0; van--) {
          som += r[van];
          const hoog = (breedte - gat * (tot - van - 1)) / som;
          const kost = best[van].kost + Math.log(hoog / doel) ** 2;
          if (kost < best[tot].kost) best[tot] = { kost, van, hoog: Math.min(hoog, 2 * doel) };
          if (hoog < doel / 3) break; // nog meer foto's op deze rij wordt enkel slechter
        }
      }
      const rijen = [];
      for (let tot = r.length; tot > 0; tot = best[tot].van) rijen.unshift({ van: best[tot].van, tot, hoog: best[tot].hoog });
      return rijen;
    };
    let alles = false, breed = 0;
    const vorm = () => {
      if (!gal.offsetParent) return;
      const cs = getComputedStyle(gal);
      breed = gal.clientWidth;
      const rijen = verdeel(breed, parseFloat(cs.getPropertyValue("--gal-h")) || 230, parseFloat(cs.columnGap) || 0);
      const eerst = matchMedia(KORT).matches ? 4 : 3, kort = !alles && rijen.length > eerst;
      gal.classList.add("gal-rijen");
      rijen.forEach((rij, n) => items.slice(rij.van, rij.tot).forEach((it) => {
        // een halve pixel speling, zodat afronding nooit een foto naar de volgende rij duwt
        it.style.setProperty("--b", (+it.style.getPropertyValue("--r") * rij.hoog - .5).toFixed(2) + "px");
        it.classList.toggle("gal-weg", kort && n >= eerst);
      }));
      meer.hidden = !kort;
    };
    gal.closest("details").__vorm = vorm;
    addEventListener("resize", () => { if (gal.clientWidth !== breed) vorm(); });
    document.addEventListener("cv-layout", vorm);
    meer.addEventListener("click", () => {
      alles = true;
      const eerste = items.find((it) => it.classList.contains("gal-weg"));
      vorm();
      // de focus naar de eerste foto die erbij kwam, anders valt ze weg met de knop
      const knop = eerste && eerste.querySelector("button");
      if (knop) knop.focus({ preventScroll: true });
    });
    dicht.addEventListener("click", () => gal.closest("details").__sluit());
  })();

  /* ---- Uitklappen van de fotogalerij ----
     Een <details> springt open en dicht. Hier glijdt hij: de hoogte loopt
     vloeiend naar de nieuwe maat, de galerij komt een paar pixels omhoog en
     fadet in, en de waaier van kaartjes schuift samen en vervaagt in plaats
     van in één beeld te verdwijnen. De waaier ligt tijdens de overgang los
     (absoluut) op zijn oude plaats, anders verspringt de kopregel.

     Dichtklappen (24 dec 2026, Victor vond het stroef) is één beweging, over enkel het
     stuk dat in beeld staat. Eerst liep de volle hoogte terug, tot 2200 px in 0,3 s: het
     meeste daarvan zag je niet, en de rest viel in een paar beelden dicht. Met de knop
     onderaan scrolde de pagina er bovendien eerst door alle foto's naar boven, en kwam wat
     eronder stond daarna weer terug: heen, stop en terug.
     Nu springt de pagina bij die knop in hetzelfde beeld naar de kop, en krijgt de galerij
     een negatieve marge zodat ze op het scherm net staat waar ze stond. Die marge loopt
     dan verder: de foto's schuiven omhoog en vervagen, wat eronder staat glijdt mee
     rechtstreeks naar zijn plaats, en de kop komt op. Eén eigenschap, dus foto's, knop en
     het volgende hoofdstuk bewegen altijd gelijk. */
  const rustigMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches || wortel.dataset.motion === "reduce";
  document.querySelectorAll("details.fold").forEach((d) => {
    const sum = d.querySelector(":scope > summary"), peek = d.querySelector(".fold-peek"), inh = d.querySelector(":scope > .gallery");
    if (!sum || !inh) return;
    const onder = d.querySelector(":scope > .gal-meer");
    const EASE = "cubic-bezier(.2, .8, .2, 1)", ZACHT = "cubic-bezier(.45, .05, .25, 1)"; // ZACHT: --ease-kleur, met een zachte start
    let anim = null;
    const zetPeek = () => {
      if (!peek) return;
      const s = sum.getBoundingClientRect(), r = peek.getBoundingClientRect();
      peek.style.left = (r.left - s.left) + "px"; peek.style.top = (r.top - s.top) + "px";
    };
    const klaar = () => {
      d.classList.remove("fold-anim", "fold-sluit"); d.style.height = d.style.overflow = "";
      sum.style.minHeight = wortel.style.overflowAnchor = "";
      if (peek) peek.style.left = peek.style.top = "";
      [d, peek, inh, onder, sum].forEach((el) => { if (el) el.getAnimations().forEach((a) => a.cancel()); });
      anim = null;
    };
    d.addEventListener("toggle", () => { if (d.open && d.__vorm && !anim) d.__vorm(); });
    const speel = (el, beeld, duration, extra) => el && el.animate(beeld, { duration, easing: ZACHT, fill: "both", ...extra });
    const sluit = (naarKop) => {
      const van = anim ? d.getBoundingClientRect().height : d.offsetHeight;
      if (anim) { anim.onfinish = null; anim.cancel(); klaar(); }
      const vak = d.getBoundingClientRect(), kopVan = sum.offsetHeight;
      d.open = false; zetPeek();
      const naar = d.offsetHeight, kopNaar = sum.offsetHeight; // dicht is de kop hoger, want dan ligt de waaier erin
      d.open = true;                                           // de inhoud blijft tot het einde staan
      d.classList.add("fold-anim", "fold-sluit");
      const duur = 560;
      if (naarKop) {
        sum.style.minHeight = kopNaar + "px";
        const vol = d.offsetHeight, basis = parseFloat(getComputedStyle(inh).marginTop) || 0;
        const marge = (hoogte) => basis - (vol - hoogte) + "px";
        wortel.style.overflowAnchor = "none"; // anders schuift de browser zelf nog eens bij
        inh.style.marginTop = marge(naar);
        d.scrollIntoView({ behavior: "instant", block: "start" });
        inh.style.marginTop = "";
        const zicht = Math.max(0, Math.min(vak.bottom, innerHeight) - d.getBoundingClientRect().top);
        anim = speel(inh, { marginTop: [marge(zicht), marge(naar)] }, duur);
        speel(sum, { opacity: [0, 1] }, 300, { delay: 140, easing: "ease-out" });
      } else {
        d.style.overflow = "hidden";
        anim = speel(d, { height: [Math.max(naar, Math.min(van, innerHeight - vak.top)) + "px", naar + "px"] }, duur);
        speel(sum, { minHeight: [kopVan + "px", kopNaar + "px"] }, duur);
      }
      [inh, onder].forEach((el) => speel(el, { opacity: [1, 0] }, 260, { easing: "ease-out" }));
      speel(peek, { opacity: [0, 1], transform: ["scale(.92) translateX(16px)", "none"] }, duur);
      anim.onfinish = () => { d.open = false; klaar(); };
    };
    // de knop "Galerij sluiten" onder de foto's; staat de kop nog in beeld, dan klapt ze gewoon op haar plaats dicht
    d.__sluit = () => {
      if (!d.open || d.classList.contains("fold-sluit")) return;
      const naarKop = sum.getBoundingClientRect().top < (document.querySelector(".nav") || { offsetHeight: 0 }).offsetHeight;
      sum.focus({ preventScroll: true });
      if (!rustigMotion() && d.animate) { sluit(naarKop); return; }
      d.open = false;
      if (naarKop) d.scrollIntoView({ behavior: "instant", block: "start" });
    };
    sum.addEventListener("click", (e) => {
      if (rustigMotion() || !d.animate) return;
      e.preventDefault();
      if (d.open && !d.classList.contains("fold-sluit")) { sluit(false); return; }
      const van = anim ? d.getBoundingClientRect().height : d.offsetHeight;
      if (anim) { anim.onfinish = null; anim.cancel(); klaar(); }
      d.open = false; zetPeek(); const kopVan = sum.offsetHeight; d.open = true; // de waaier is enkel te meten als het blok dicht is
      if (d.__vorm) d.__vorm();                // het contactblad kiest zijn rijen voor de hoogte gemeten wordt
      d.classList.add("fold-anim");
      const naar = d.offsetHeight, kopNaar = sum.offsetHeight, duur = 420;
      d.style.overflow = "hidden";
      anim = d.animate({ height: [van + "px", naar + "px"] }, { duration: duur, easing: EASE });
      sum.animate({ minHeight: [kopVan + "px", kopNaar + "px"] }, { duration: duur, easing: EASE });
      inh.animate({ opacity: [0, 1], transform: ["translateY(10px)", "none"] }, { duration: duur, easing: EASE, fill: "both" });
      if (peek) peek.animate({ opacity: [1, 0], transform: ["none", "scale(.92) translateX(16px)"] }, { duration: 220, easing: EASE, fill: "both" });
      anim.onfinish = klaar;
    });
  });

  /* ---- Masterproef uitklappen ("Spiegeling") ----
     De masterproef staat eerst ingeklapt (Victors keuze, nov 2026): een strook
     van de foto met de titel en de kerncijfers. De knop laat de foto
     groeien tot haar volle hoogte en vouwt de inhoud eronder open; de css doet
     de inhoud (rasterrij van 0fr naar 1fr), hier enkel de hoogte van de foto,
     want een aspect-ratio laat zich niet overgaan. Wie via een link naar
     #masterproef komt (het adres, of "Lees verder" in de compacte weergave),
     krijgt ze meteen open. Zonder script staat alles open. */
  (() => {
    const sec = document.getElementById("masterproef");
    const knop = sec && sec.querySelector(".mp-knop");
    const vouw = sec && sec.querySelector(".mp-vouw");
    const img = sec && sec.querySelector(".mp-frame img");
    if (!sec || !knop || !vouw || !img) return;
    const rustig = () => matchMedia("(prefers-reduced-motion: reduce)").matches || wortel.dataset.motion === "reduce";
    // dicht: niet te bereiken met het toetsenbord, wel te vinden met zoeken op de pagina (overgang.js)
    const zoekt = "onbeforematch" in wortel && !!window.vindbaar;
    const meld = zoekt ? window.vindbaar(vouw, () => zet(true), 500) : () => {};
    const zet = (open, traag) => {
      meld(open, traag);
      sec.classList.toggle("mp-dicht", !open);
      knop.setAttribute("aria-expanded", String(open));
      vouw.toggleAttribute("inert", !open && !zoekt);
    };
    /* zelfde tempo en uitloop als de css (.mp-vouw): openen 700 ms, sluiten 500 ms */
    const EASE = "cubic-bezier(.32, .72, 0, 1)";
    let bezig = false;
    const wissel = (open) => {
      if (bezig || open === !sec.classList.contains("mp-dicht")) return;
      const rust = rustig();
      const doe = () => {
        /* offsetHeight, geen getBoundingClientRect: met de muis op de knop staat
           de foto in haar hoverzoom (2 % groter), en dan eindigde de animatie
           op een te grote maat en schokte de foto daarna naar haar echte maat */
        const van = img.offsetHeight;
        zet(open, !rust);
        if (rust || !img.animate) return;
        const naar = img.offsetHeight;
        bezig = true;
        const a = img.animate([{ height: van + "px" }, { height: naar + "px" }], { duration: open ? 700 : 500, easing: EASE });
        a.onfinish = a.oncancel = () => { bezig = false; };
      };
      /* Dichtklappen van onderaan: eerst rustig terug naar de foto, dan pas
         dicht. Tegelijk liep het scrollen en het krimpen door elkaar, en schoof
         de pagina onder je door. */
      const top = sec.getBoundingClientRect().top;
      const balk = (document.querySelector(".nav") || { offsetHeight: 0 }).offsetHeight;
      if (!open && top < balk) {
        bezig = true;
        let klaar = false;
        const verder = () => { if (klaar) return; klaar = true; removeEventListener("scrollend", verder); bezig = false; doe(); };
        addEventListener("scrollend", verder);
        setTimeout(verder, rust ? 0 : 700);
        sec.scrollIntoView({ behavior: rust ? "auto" : "smooth", block: "start" });
        return;
      }
      doe();
    };
    knop.hidden = false;
    if (location.hash !== "#masterproef") zet(false);
    knop.addEventListener("click", () => wissel(sec.classList.contains("mp-dicht")));
    // het pijltje onder de kaart doet hetzelfde als de knop (Victors vraag, dec 2026)
    const pijl = sec.querySelector(".mp-pijl");
    if (pijl) { pijl.hidden = false; pijl.addEventListener("click", () => wissel(sec.classList.contains("mp-dicht"))); }
    const openNaarLink = () => { if (location.hash === "#masterproef") zet(true); };
    addEventListener("hashchange", openNaarLink);
    /* capture: vóór stapel.js, dat bij "Lees verder" zelf naar de sectie springt */
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href="#masterproef"]');
      if (a) zet(true);
    }, true);
  })();

  /* ---- Citaten om door te bladeren (dec 2026, Victors vraag) ----
     Onder "In één oogopslag" staan zes citaten uit de referenties, letterlijk, met
     streepjes en twee pijltjes. Ze wisselen enkel als iemand klikt: eerst kwam om de
     7 s vanzelf het volgende, maar tekst die verdwijnt terwijl je leest, leidt af
     (Victors akkoord, dec 2026). Zonder script staat enkel het eerste er (hidden). */
  (() => {
    const doos = document.querySelector(".essentie .ess-citaten");
    if (!doos) return;
    const citaten = [...doos.querySelectorAll(":scope > .ess-citaat")];
    if (citaten.length < 2) return;
    citaten.forEach((c) => { c.hidden = false; });
    doos.classList.add("wisselt");
    const rij = document.createElement("div");
    rij.className = "ess-stippen";
    rij.setAttribute("role", "group");
    rij.setAttribute("aria-label", "Citaten");
    const knoppen = citaten.map((c, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ess-stip";
      b.setAttribute("aria-label", "Citaat " + (i + 1));
      b.addEventListener("click", () => toon(i));
      rij.appendChild(b);
      return b;
    });
    // heel subtiele pijltjes links en rechts van de streepjes (Victors vraag)
    const pijl = (label, d, stap) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ess-pijl";
      b.setAttribute("aria-label", label);
      b.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
      b.addEventListener("click", () => toon(nu + stap));
      return b;
    };
    rij.prepend(pijl("Vorig citaat", "m15 18-6-6 6-6", -1));
    rij.append(pijl("Volgend citaat", "m9 18 6-6-6-6", 1));
    doos.appendChild(rij);
    let nu = 0;
    const toon = (i) => {
      nu = (i + citaten.length) % citaten.length;
      citaten.forEach((c, j) => c.classList.toggle("aan", j === nu));
      knoppen.forEach((b, j) => b.setAttribute("aria-current", j === nu ? "true" : "false"));
    };
    toon(0);
  })();

  // alles is gebouwd: wie aankomt, krijgt de pagina nu al te zien, zonder op de letters te wachten
  if (wortel.classList.contains("komt-aan")) { koppen(); komAan(); }
})();

/* Webp die toch niet laadt (dec 2026, op Victors iPhone gezien: de waaiers toonden
   een kapot icoon; zo gaat het in de Lockdown-modus van iOS en in sommige
   ingebouwde browsers, die webp weigeren of half ondersteunen). Elke webp staat in
   een <picture> met een jpg in de img; faalt de webp toch, dan vallen de webp-
   bronnen weg en laadt de jpg. Eén luisteraar in de capture-fase voor de hele pagina. */
addEventListener("error", (e) => {
  const im = e.target;
  if (!(im instanceof HTMLImageElement) || !/\.webp(\?|$)/.test(im.currentSrc || "")) return;
  const p = im.parentElement;
  if (p && p.tagName === "PICTURE") p.querySelectorAll('source[type="image/webp"]').forEach((s) => s.remove());
  const src = im.getAttribute("src"); if (src) { im.removeAttribute("src"); im.setAttribute("src", src.replace(/\.webp/, ".jpg")); }
}, true);

/* ---------- Labels bij de icoonknoppen en de taalkeuze die rekt ----------
   Naar WarmTooltip en RubberSegment van React Bits (23 dec 2026, Victors keuze na een demo).
   Het label staat in het glas van de site, onder de knop. Het eerste wacht 450 ms; wie
   binnen 600 ms naar de knop ernaast schuift, krijgt het meteen en het schuift mee. Op gsm
   verschijnt het bij lang drukken. De tekst komt uit aria-label, dat de taal al volgt; de
   title van de knop gaat weg, anders toonde de browser er nog een tweede. */
(() => {
  const lab = document.createElement("div"); lab.className = "knop-label"; lab.setAttribute("aria-hidden", "true");
  document.body.appendChild(lab);
  let wacht, koel, warm = false;
  const naam = (k) => {
    if (k.classList.contains("nav-cv")) return "CV (PDF)";
    if (k.classList.contains("settings-toggle")) return document.documentElement.lang === "en" ? "Settings" : "Instellingen";
    return k.getAttribute("aria-label") || "";
  };
  const toon = (k) => {
    if (k.getAttribute("aria-expanded") === "true" || document.documentElement.classList.contains("eclips")) return;
    const r = k.getBoundingClientRect(); lab.textContent = naam(k);
    const w = lab.offsetWidth; lab.style.top = r.bottom + 8 + "px";
    lab.style.left = Math.min(innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2)) + "px";
    lab.classList.toggle("warm", warm); lab.classList.add("aan"); warm = true;
  };
  const weg = () => { clearTimeout(wacht); lab.classList.remove("aan"); clearTimeout(koel); koel = setTimeout(() => (warm = false), 600); };
  document.querySelectorAll(".nav-cv, .mode-toggle, .settings-toggle").forEach((k) => {
    k.removeAttribute("title");
    const nu = () => { clearTimeout(koel); clearTimeout(wacht); wacht = setTimeout(() => toon(k), warm ? 0 : 450); };
    k.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") nu(); });
    k.addEventListener("focus", () => { if (k.matches(":focus-visible")) nu(); });
    ["pointerleave", "blur", "click"].forEach((t) => k.addEventListener(t, weg));
    let lang;
    k.addEventListener("touchstart", () => { lang = setTimeout(() => { warm = false; toon(k); setTimeout(weg, 1400); }, 500); }, { passive: true });
    ["touchend", "touchmove"].forEach((t) => k.addEventListener(t, () => clearTimeout(lang), { passive: true }));
  });
  addEventListener("scroll", () => { if (lab.classList.contains("aan")) weg(); }, { passive: true });
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".taal-keuze button"); if (!b) return;
    const g = b.parentNode; g.classList.add("rek"); setTimeout(() => g.classList.remove("rek"), 180);
  });
})();


/* ---------- Links naar een app op gsm ----------
   (24 dec 2026, op Victors iPhone gezien) Een link naar LinkedIn met target="_blank" opent
   op een gsm eerst een nieuw, leeg tabblad, waarna de LinkedIn-app de link overneemt: wie
   terugkeert, staat in dat lege tabblad. Zonder nieuw tabblad geeft Safari de link meteen
   door aan de app en blijft de site staan. Op de pc blijft het nieuwe tabblad. Ook voor de
   kopie op de achterkant van de compacte kaart: één luisteraar voor de hele pagina. */
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[target="_blank"][href*="linkedin.com"]');
  if (a && matchMedia("(pointer: coarse)").matches) a.removeAttribute("target");
}, true);

/* ---------- Downloadknop in de menubalk ----------
   Bij een klik valt het pijltje in het bakje (css onder "Downloaden", 24 dec 2026). */
document.querySelectorAll(".nav-cv").forEach((k) => {
  k.addEventListener("click", () => {
    k.classList.remove("valt"); void k.offsetWidth; k.classList.add("valt");
    setTimeout(() => k.classList.remove("valt"), 700);
  });
});
