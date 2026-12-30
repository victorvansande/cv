/* ============================================================
   Victor Van Sande - CV website  ·  interacties
   ------------------------------------------------------------
   Alles staat open in de html, dus de pagina is ook zonder javascript volledig
   leesbaar. Wat hier staat, voegt enkel iets toe. In deze volgorde:
   - gedeelde hulpjes
   - menu, titels die hun kolom vullen, de hero (hoogte, portret in een pil)
   - foto's: kleur in het midden, diepte; wat één keer opkomt als je erbij komt
   - referenties, mailkeuze, de achtergrond die verkleurt
   - taal, adressen, instellingen, het briefje bij de downloadknop
   - duur bij periodes, "Laatst bijgewerkt", licht en donker
   - naar boven, het hoofdstuk in beeld, foto's die nog laden of niet laden
   - lichtbak, fotogalerij, masterproef, citaten
   - labels bij de icoonknoppen, links naar een app, de downloadknop, de opening
   Wat enkel op gsm geldt, staat in gsm.js; wat het cv met de hub en de portfolio
   deelt, in overgang.js; het lint onder Contact in lint.js.
   ============================================================ */
(() => {
  "use strict";

  /* ---- Gedeelde hulpjes ---- */
  const wortel = document.documentElement;
  const isEn = () => wortel.lang === "en";
  // uitleg bij elk in overgang.js, dat ook de hub en de portfolio laden
  const { LIGGEND, KORT, webkit, geenBeweging, zetAdres, tikMeteen } = window.gedeeld;
  // klaar zodra de lettertypes er zijn: wie letters meet, wacht hierop. Een functie, want de
  // browser begint een nieuwe belofte zodra er nog een lettertype geladen wordt
  const letters = () => document.fonts ? document.fonts.ready : Promise.resolve();
  // localStorage kan geblokkeerd zijn (privévenster, instellingen): dan blijft het bij dit bezoek
  const lees = (sleutel) => { try { return localStorage.getItem(sleutel); } catch (e) { return null; } };
  const bewaar = (sleutel, waarde) => { try { localStorage.setItem(sleutel, waarde); } catch (e) {} };
  const navBalk = document.querySelector(".nav");
  const navHoogte = () => (navBalk ? navBalk.offsetHeight : 0);
  // de uitloop van grote vlakken, gelijk aan --ease-glij in style.css
  const GLIJ = "cubic-bezier(.32, .72, 0, 1)";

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
  const meetPunt = (el, aanBegin, meet) => {
    const p = document.createElement("span");
    p.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
    if (aanBegin) el.insertBefore(p, el.firstChild); else el.appendChild(p);
    const y = meet(p);
    p.remove();
    return y;
  };
  const meetLijn = (el, aanBegin) => meetPunt(el, aanBegin, (p) => p.getBoundingClientRect().bottom);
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
  /* ---- Hero en Contact: de tekst ernaast bovenaan uitgelijnd op de titel ----
     Zoals bij de sectietitels: de bovenkant van de hoofdletters van de eerste regel
     rechts ("Ik schrijf, ontwerp en organiseer." en "Ik sta open…") op die van "VICTOR"
     en van de titel van Contact. Gemeten met offsetTop, dat transformaties negeert, zodat
     een animatie de meting nooit verstoort. Enkel als de twee naast elkaar staan (niet op
     gsm of in halve vensters). */
  const absY = (el) => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };
  const kapLijn = (el) => meetPunt(el, true, absY) - kapHoogte(el);
  const lijnNaast = (titel, zij, lead) => {
    if (!titel || !zij || !lead || zij === titel) return;
    zij.style.alignSelf = ""; zij.style.marginTop = ""; titel.style.alignSelf = "";
    if (zij.offsetLeft < titel.offsetLeft + titel.offsetWidth * 0.5) return; // onder elkaar
    // beide bovenaan in hun rij: met de titel onderaan (align-items: end) groeide
    // de rij mee met de marge en zakte de titel evenveel
    zij.style.alignSelf = "start"; titel.style.alignSelf = "start";
    zij.style.marginTop = (kapLijn(titel) - kapLijn(lead)).toFixed(1) + "px";
  };
  const heroLijn = () => lijnNaast(document.querySelector(".hero-name"), document.querySelector(".hero-side"), document.querySelector(".hero-side .hero-kop"));
  const contactLijn = () => {
    const zij = document.querySelector(".contact > :last-child");
    lijnNaast(document.querySelector(".contact-title"), zij, zij && zij.querySelector(".sec-lead"));
  };
  /* ---- Hero schermvullend ----
     (23 dec 2026, Victors keuze B; de staat ervoor is commit 51249e7.) Het zwarte
     kader is zo hoog als het scherm onder de menubalk, zonder strook van de volgende sectie
     onderaan (30 dec 2026, Victors vraag; eerst bleef daar 56 px vrij). Het scherm meet een
     vast element van 100svh: op iOS springt innerHeight mee met de adresbalk.
     Op de pc staat de naam over de volle breedte; --nf zorgt dat de tekst eronder nog in het
     kader past. Op een laag scherm (style.css) staat de tekst ernaast en rekent de css alles.
     Daaronder vult de naam de breedte en krijgt de ruimte erboven wat overblijft (--hb-p; de css
     rekent daarmee de opvulling, r keer). Op gsm (tot 700 px) past alles op één scherm, tussen de
     menubalk en de balk onderaan (24 dec 2026, Victors vraag: "zoals de regel op pc").
     De zon rekent in de lettergrootte en moet enkel nog weten waar de naam begint (--nt). */
  const peil = (hoog) => {
    const el = document.createElement("div");
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = "position:fixed;top:0;left:0;width:0;height:100vh;height:" + hoog + ";visibility:hidden;pointer-events:none";
    document.body.append(el);
    return el;
  };
  const hbPeil = peil("100svh"), hbNu = peil("100dvh"), hbOnder = peil("env(safe-area-inset-bottom, 0px)");
  /* De hoogte van de balk onderaan, met de plaats voor het thuisstreepje van de iPhone erbij.
     Die plaats telt zoals ze is met de adresbalk in beeld: schuift die in, dan maakt Safari er
     34 px bij, en dan versprong de hero onder je vinger. Zonder adresbalk (de site vanaf het
     beginscherm) is die 34 px er altijd, maar soms pas na de eerste meting: de laatste regel
     stond daardoor achter de balk (Victor, 24 dec 2026). Vandaar de ResizeObserver hieronder. */
  let streep = 0, streepBreed = 0;
  const meetBalk = () => {
    const b = document.querySelector(".balk"), nu = hbOnder.offsetHeight;
    if (Math.abs(hbNu.offsetHeight - hbPeil.offsetHeight) < 2 || innerWidth > innerHeight) streep = nu;
    else if (streepBreed !== innerWidth) streep = 0; // geladen met de adresbalk weg
    streepBreed = innerWidth;
    return b && b.offsetHeight ? b.offsetHeight - nu + streep : -1; // 1 px te hoog: bij een schermschaling van 125 % bleef anders een licht randje
  };
  const heroVul = () => {
    const hb = document.querySelector(".hb"), beeld = hb && hb.querySelector(".hb-beeld");
    const hero = hb && hb.querySelector(".hero"), zij = hero && hero.querySelector(".hero-side");
    if (!beeld || !zij) return;
    const naam = hero.querySelector(".hero-name");
    // op een smal en heel hoog venster hoogstens 2,35 keer zo hoog als breed: daarboven is er enkel leeg zwart
    const kader = Math.max(0, Math.min(Math.ceil(hbPeil.getBoundingClientRect().height - navHoogte()) - meetBalk(), innerWidth <= 700 ? innerWidth * 2.35 : Infinity));
    hb.style.setProperty("--hb-min", kader + "px");
    ["--hb-p", "--nf", "--zon-y"].forEach((k) => hb.style.removeProperty(k));
    const tekst = hero.offsetHeight - parseFloat(getComputedStyle(hero).paddingTop);
    const pc = matchMedia(LIGGEND).matches || matchMedia("(min-width: 1181px), (min-width: 901px) and (orientation: landscape)").matches;
    if (pc) {
      // de tekst onder de naam: zo groot als de kolom, zolang de tekst en 68 px zon erboven passen
      if (getComputedStyle(zij).display === "contents") {
        const onder = Math.max(...[...hero.querySelectorAll(".hero-lead, .hero-zoek, .hero-onder")].map((el) => el.offsetHeight));
        const rand = parseFloat(getComputedStyle(hero).paddingBottom);
        hb.style.setProperty("--nf", Math.floor(Math.min(hero.clientWidth * .2555, (kader - onder - 24 - rand - 68) / 1.72)) + "px");
      } else if (!matchMedia(LIGGEND).matches && zij.offsetHeight + parseFloat(zij.style.marginTop || 0) > naam.offsetHeight + 4) {
        // smal en laag: de tekst is hoger dan de naam, dus dan liggen ze onderaan gelijk
        zij.style.marginTop = ""; naam.style.alignSelf = "end";
      }
    } else {
      // een half laptopscherm (style.css): past het niet met 72 px zon erboven, dan een kleinere naam
      let rest = tekst;
      if (innerWidth > 700 && getComputedStyle(zij).display === "grid" && innerWidth <= 900) {
        const onder = tekst - naam.offsetHeight, past = (kader - onder - 72) / 1.72;
        const nf = Math.floor(Math.max(96, Math.min((hero.clientWidth - (matchMedia("(pointer: coarse)").matches ? 0 : 16)) * .25, past)));
        hb.style.setProperty("--nf", nf + "px");
        rest = onder + naam.offsetHeight;
      }
      // de ruimte boven de naam krijgt wat de tekst overlaat, ook als dat weinig is
      const r = innerWidth <= 700 ? .76 : innerWidth <= 900 ? .62 : .8;
      hb.style.setProperty("--hb-p", (Math.max(72, kader - rest) / r).toFixed(1) + "px");
    }
    /* de zon hangt aan de naam: waar hij begint in het kader. Blijft er boven de naam weinig
       plaats, dan zakt ze wat dieper achter de letters, zodat haar boog onder de menubalk blijft */
    const nt = naam.getBoundingClientRect().top - beeld.getBoundingClientRect().top;
    hb.style.setProperty("--nt", nt.toFixed(1) + "px");
    const nf = parseFloat(getComputedStyle(naam).fontSize);
    if (!pc && innerWidth > 700 && nt < nf * .75) hb.style.setProperty("--zon-y", (.55 + (.75 - nt / nf) * .8).toFixed(3));
    if (pc) hb.style.setProperty("--zon-y", Math.min(.85, Math.max(.63, 1.01 - (nt - 14) / nf)).toFixed(3));
  };
  /* De zon schuift mee (26 dec 2026, Victors keuze): terwijl je scrolt, zakt ze trager dan de
     pagina, zodat ze achter de glazen letters beweegt. Enkel zolang de hero in beeld is, en
     niet bij minder beweging. Kan de browser het zelf (style.css, @keyframes zon), dan doet dit
     enkel nog de opening: een script loopt altijd een beeld achter op het scrollen (29 dec 2026). */
  {
    const hb = document.querySelector(".hb"), zelf = window.CSS && CSS.supports("animation-timeline: scroll()");
    let raf = 0, vorig = 0;
    const schuif = () => {
      raf = 0;
      const y = geenBeweging() || (zelf && !wortel.classList.contains("intro")) ? 0 : Math.max(0, Math.min(scrollY, hb.offsetHeight)) * .22;
      if (y !== vorig) hb.style.setProperty("--sy", (vorig = y).toFixed(1) + "px");
    };
    if (hb) addEventListener("scroll", () => { raf = raf || requestAnimationFrame(schuif); }, { passive: true });
  }
  /* De gloed onderaan de hero en onderaan de pagina (30 dec 2026, Victors vraag: geen banen te
     zien). Zo'n zacht verloop telt maar enkele tientallen tinten over de halve breedte van het
     scherm. Daarom krijgt elk echt beeldpunt een snuifje ruis voor het afgerond wordt, zoals bij
     film: de overgang tussen twee tinten verdwijnt. Op een donkere grond is het beeld zwart met
     enkel het licht erin, dat de css bij de grond optelt (plus-lighter); op een lichte grond is het
     wit, en vermenigvuldigt de css (multiply). Waar geen gloed is, verandert er dan echt niets: met
     een doorschijnend beeld kwamen er toch ringen, met een dekkend een randje van één tint. */
  {
    const teken = (vak, klasse, basis, kleur, breed = .47, onder = 0, balk = 0) => { // breed: halve breedte; onder: hoe diep het midden onder de rand zit; balk: wat er onderaan achter een balk zit
      const s = Math.min(devicePixelRatio || 1, 3), b = Math.round(vak.offsetWidth * s), h = Math.round(vak.offsetHeight * s);
      const oud = vak.querySelector("canvas" + klasse);
      if (!b || !h || (oud && oud.width === b && oud.height === h)) return;
      const doek = document.createElement("canvas"), c = doek.getContext("2d", { alpha: false });
      doek.className = klasse.slice(1); doek.width = b; doek.height = h;
      const beeld = c.createImageData(b, h), p = beeld.data, r = h - Math.round(balk * s); // r: de rand
      for (let y = 0, i = 0; y < h; y++) {
        const dy = ((Math.max(0, r - y) + r * onder) / (r + r * onder)) ** 2;
        const dof = 1 - .75 * Math.min(1, Math.max(0, y - r) / (28 * s)); // achter de balk snel zwakker, zodat die haar eigen kleur houdt
        for (let x = 0; x < b; x++, i += 4) {
          const t = Math.max(0, 1 - Math.sqrt(((x / b - .5) / breed) ** 2 + dy)), k = t * t * (1.6 - .6 * t) * dof;
          for (let q = 0; q < 3; q++) {
            const v = k * kleur[q];
            p[i + q] = v ? Math.round(basis + v + (Math.random() + Math.random() - 1) * Math.min(1, Math.abs(v) * 2)) : basis;
          }
          p[i + 3] = 255;
        }
      }
      c.putImageData(beeld, 0, 0);
      if (oud) oud.replaceWith(doek); else vak.prepend(doek);
    };
    // de kleur is wat er in het midden bij de grond komt (donker) of af gaat (licht)
    const hero = document.querySelector(".hb-wenk"), slot = document.querySelector(".slot-gloed");
    // op gsm breder dan het scherm en met het midden onder de balk: anders komt ze uit een punt
    const inHero = () => hero && (innerWidth > 700 ? teken(hero, ".op-donker", 0, [70, 32, 13]) : teken(hero, ".op-donker", 0, [150, 78, 25], .8, .4));
    /* onderaan de pagina ligt op gsm de balk over het onderste stuk: de gloed is er die van de hero,
       vertrekt aan de bovenrand van de balk en dooft erachter uit (30 dec 2026) */
    const inSlot = () => {
      if (!slot) return;
      const onderbalk = document.querySelector("nav.balk"), d = onderbalk ? onderbalk.offsetHeight : 0, meer = d ? [.8, .4, d] : [];
      slot.style.height = d ? 66 + d + "px" : "";
      teken(slot, ".op-donker", 0, d ? [150, 78, 25] : [84, 44, 14], ...meer);
      teken(slot, ".op-licht", 255, d ? [-59, -52, -63] : [-33, -29, -35], ...meer);
    };
    let klok = 0, dichtbij = false;
    (window.requestIdleCallback || setTimeout)(inHero); // pas als het laden klaar is
    if (slot && window.IntersectionObserver) new IntersectionObserver((r, io) => {
      if (r.some((e) => e.isIntersecting)) { dichtbij = true; io.disconnect(); inSlot(); }
    }, { rootMargin: "1200px 0px" }).observe(slot);
    const opnieuw = () => { clearTimeout(klok); klok = setTimeout(() => { inHero(); if (dichtbij) inSlot(); }, 200); };
    addEventListener("resize", opnieuw);
    // op gsm volgt haar hoogte de ruimte onder de tekst, en die staat soms pas na het laden vast
    if (hero && window.ResizeObserver) new ResizeObserver(opnieuw).observe(hero);
  }
  // Meet nooit iets dat verborgen is: zo'n meting geeft 0, en de tekst komt dan te hoog.
  const koppen = () => { if (window.afbreken) window.afbreken(); pasTitels(); lijnKoppen(); heroLijn(); heroVul(); contactLijn(); };
  /* Wie via een link naar een sectie komt, of op gsm vanaf de portfolio of de hub: pas tonen
     als alles op zijn plaats staat (.komt-aan, script in de kop). Het meten hierboven maakt
     de hero hoger of lager, dus daarna nog eens naar de sectie, tenzij je zelf al scrolde.
     Terug of herladen: dan zet de browser je waar je was. */
  let zelf = false;
  ["touchstart", "wheel", "keydown", "mousedown"].forEach((s) => addEventListener(s, () => { zelf = true; }, { once: true, passive: true }));
  const komAan = () => {
    const [nav] = performance.getEntriesByType("navigation");
    const doel = !zelf && (!nav || nav.type === "navigate") && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (doel) doel.scrollIntoView({ behavior: "instant", block: "start" });
    wortel.classList.remove("komt-aan");
  };
  letters().then(koppen).then(komAan);
  addEventListener("resize", koppen);
  addEventListener("cv-layout", koppen);
  // de plaats voor het thuisstreepje kwam later: bovenaan meteen, en verderop pas als Safari klaar is met schuiven
  if (window.ResizeObserver) {
    let streepKlok = 0;
    new ResizeObserver(() => {
      const voor = streep, kijk = () => { meetBalk(); if (streep !== voor) heroVul(); };
      clearTimeout(streepKlok);
      if (scrollY < 1) kijk(); else streepKlok = setTimeout(kijk, 400);
    }).observe(hbOnder);
  }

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
    // een lichtere webp voor in de pil; vergroot laadt de kopie de volledige jpg (zie "De pil vergroten")
    pil.innerHTML = '<picture><source type="image/webp" srcset="assets/photos/m/victor-profiel-480.webp 480w, assets/photos/m/victor-profiel-800.webp 800w" sizes="(max-width: 700px) 33vw, 416px" /><img src="assets/victor-profiel.jpg?v=2" alt="" width="800" height="800" decoding="async" /></picture>';
    /* De pil staat in de naam zelf, niet ernaast in de hero: zo beweegt ze
       altijd mee met de naam. */
    h1.appendChild(pil);
    const img = pil.querySelector("img");
    /* Op een iPhone (in de browser van Messenger) bleef de foto eens weg: dan
       stond er een leeg kader met het vraagteken van een kapotte afbeelding.
       Bij een fout één nieuwe poging; lukt ook die niet, dan verdwijnt de pil
       helemaal (de klasse weg) in plaats van een leeg kader te tonen. */
    let pogingen = 0;
    img.addEventListener("error", () => {
      if (pogingen++ === 0) { setTimeout(() => { img.src = "assets/victor-profiel.jpg?v=2&p=2"; }, 400); return; }
      pil.classList.add("weg");
    });
    let onderlijn = 0;                      // de onderkant van "VAN SANDE", vanaf de h1 (zie zet)
    /* ---- De pil vergroten ----
       Een klik laat de pil zelf groeien, in dezelfde verhouding en met dezelfde uitsnede en
       hoeken (26 dec 2026, Victors vraag; eerst werd ze een afdruk op fotopapier). Haar
       rechterkant blijft op de lijn van de naam. Op gsm vult ze de kolom, op de pc wordt ze
       hoogstens 640 px breed: iets groter, geen foto in het groot. Een klik, Escape of scrollen
       laat haar weer krimpen. Een kopie op ware grootte die klein begint en meegroeit met één
       schaal, dus niets kan vervormen. Ze staat op de pagina en niet op het scherm: wie snel
       verder scrolt, ziet haar gewoon in de pil landen. */
    pil.addEventListener("click", () => {
      if (document.querySelector(".pil-groot")) return;
      const r = pil.getBoundingClientRect(), pi = pil.querySelector("img"), pw = pil.clientWidth;
      const kolom = hero.getBoundingClientRect(), verh = pw / pil.clientHeight;
      const boven = navHoogte() + 16;
      const balk = document.querySelector("nav.balk"), vloer = innerHeight - (balk ? balk.offsetHeight : 0) - 16;
      const lijn = h1.getBoundingClientRect().top + onderlijn;
      const w = Math.round(Math.max(r.width, Math.min(640, kolom.width, (Math.min(vloer, lijn) - boven) * verh))), h = w / verh, k = w / pw;
      // komt ze tot in "VAN SANDE", dan eindigt ze op de onderlijn ervan: anders bleef er een randje letters over
      let T = r.top + r.height / 2 - h / 2;
      if (T + h > lijn - r.height / 2) T = lijn - h;
      T = Math.max(boven, Math.min(vloer - h, T));
      const L = Math.max(kolom.left, r.right - w);
      // de foto ligt onder de balken: de grond dimt de pagina, de laag de balken (29 dec 2026, Victors vraag)
      const laag = document.createElement("div"), grond = document.createElement("div");
      laag.className = "pil-laag"; grond.className = "pil-grond";
      laag.style.setProperty("--pn", navHoogte() + "px");
      if (balk) laag.style.setProperty("--pb", balk.offsetHeight + "px");
      const kop = document.querySelector(".nav"); kop.classList.add("met-pil"); // het briefje wacht zolang
      const groot = document.createElement("div"); groot.className = "pil-groot"; groot.setAttribute("aria-hidden", "true");
      const im = pi.cloneNode();
      // de foto van de pil blijft eronder staan tot de volledige jpg er is
      im.style.background = `url("${pi.currentSrc}") 0 0 / 100% 100%`;
      Object.assign(im.style, { width: pi.offsetWidth * k + "px", height: pi.offsetHeight * k + "px", left: parseFloat(pi.style.left) * k + "px", top: parseFloat(pi.style.top) * k + "px" });
      groot.append(im);
      const px = L + scrollX, py = T + scrollY;
      Object.assign(groot.style, { left: px + "px", top: py + "px", width: w + "px", height: h + "px", borderRadius: h * .14 + "px" });
      const opPil = (q) => ({ transform: `translate(${q.left + scrollX - px}px, ${q.top + scrollY - py}px) scale(${q.width / w})` });
      document.body.append(grond, groot, laag);
      const duur = geenBeweging() ? 0 : 480;
      groot.animate([opPil(r), { transform: "none" }], { duration: duur, easing: GLIJ });
      pil.style.visibility = "hidden";
      requestAnimationFrame(() => { laag.classList.add("aan"); grond.classList.add("aan"); });
      let dicht = false;
      const sluit = () => {
        if (dicht) return; dicht = true;
        removeEventListener("scroll", sluit); removeEventListener("resize", sluit); document.removeEventListener("keydown", toets);
        const nu = getComputedStyle(groot).transform;       // ook halverwege het groeien vloeiend terug
        laag.classList.remove("aan"); grond.classList.remove("aan");
        groot.animate([{ transform: nu }, opPil(pil.getBoundingClientRect())], { duration: duur && 340, easing: "cubic-bezier(.4, 0, .2, 1)", fill: "forwards" }).finished.then(() => {
          pil.style.visibility = ""; groot.remove(); grond.remove(); laag.remove(); kop.classList.remove("met-pil");
        });
      };
      const toets = (e) => { if (e.key === "Escape") sluit(); };
      laag.addEventListener("click", sluit);
      addEventListener("scroll", sluit, { passive: true });
      addEventListener("resize", sluit);
      document.addEventListener("keydown", toets);
    });
    const KOPX = 0.41, KOP = 0.33;          // plaats van het hoofd in de foto (0 tot 1)
    const meet = document.createElement("canvas").getContext("2d");
    const zet = () => {
      const cs = getComputedStyle(h1);
      meet.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
      const m = meet.measureText("VICTOR");
      const kap = m.actualBoundingBoxAscent, asc = m.fontBoundingBoxAscent;
      const regels = [], rects = [];
      const tw = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
      for (let n = tw.nextNode(); n; n = tw.nextNode()) {
        if (!n.textContent.trim()) continue;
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
      onderlijn = regels[1].top + asc - hr.top;
      if (breed < hoog * 1.3) { pil.classList.remove("toon"); return; }
      pil.style.left = (links - hr.left).toFixed(1) + "px";
      pil.style.top = (regels[0].top + asc - kap - hr.top).toFixed(1) + "px";
      pil.style.width = breed.toFixed(1) + "px";
      pil.style.height = hoog.toFixed(1) + "px";
      // de hoeken groeien mee met de hoogte, zodat ze op elk scherm even zacht ogen
      pil.style.setProperty("--pr", (hoog * 0.14).toFixed(1) + "px");
      // de foto vult net de breedte van de pil (zo ver mogelijk uitgezoomd), met het hoofd
      // zo centraal als ze toelaat, zonder dat er rand zichtbaar wordt
      const z = Math.max(breed, hoog);
      const kl = (v, min) => Math.min(0, Math.max(min, v));
      img.style.width = img.style.height = z.toFixed(1) + "px";
      img.style.left = kl(breed / 2 - KOPX * z, breed - z).toFixed(1) + "px";
      img.style.top = kl(hoog / 2 - KOP * z, hoog - z).toFixed(1) + "px";
      pil.classList.add("toon");
    };
    const plan = () => requestAnimationFrame(zet);
    letters().then(plan);
    addEventListener("resize", plan);
    addEventListener("cv-layout", plan);
    // enkel op de klasse reageren, niet op elke wijziging in de style van <html>
    new MutationObserver(plan).observe(wortel, { attributes: true, attributeFilter: ["class"] });
  })();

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
       opmaak opnieuw te berekenen. */
    const vorigF = new WeakMap();
    const focus = () => {
      fRaf = null;
      const h = innerHeight, mid = h / 2;
      const metingen = [...inBeeld].map((img) => [img, img.getBoundingClientRect()]);
      metingen.forEach(([img, r]) => {
        const d = Math.abs(r.top + r.height / 2 - mid) / h;
        const t = Math.min(1, Math.max(0, (0.45 - d) / (0.45 - 0.12)));
        const f = (t * t * (3 - 2 * t)).toFixed(3);
        if (vorigF.get(img) !== f) { vorigF.set(img, f); img.style.setProperty("--f", f); }
      });
    };
    const planFocus = () => { if (fRaf === null) fRaf = requestAnimationFrame(focus); };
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

  /* ---- Diepte ----
     (28 dec 2026, Victors keuze, css onder die naam bij .frame) Elke grote foto schuift iets trager dan de
     pagina: --dr is het deel dat ze boven en onder haar kader uitsteekt, en ze gebruikt dat volledig
     tussen onderaan en bovenaan het scherm. Enkel boven 700 px: op gsm is het kader bij de meeste foto's
     even hoog als de foto. Niet bij minder beweging. */
  if ("IntersectionObserver" in window && !geenBeweging()) {
    const breed = matchMedia("(min-width: 701px)"), dicht = new Set();
    const deel = new Map([...document.querySelectorAll("main .frame:not(.frame-hero, .mp-frame, .ct-frame)")].map((f) => [f, 0]));
    let dRaf = 0;
    const schuif = () => {
      dRaf = 0;
      const h = innerHeight, stil = geenBeweging();
      [...dicht].map((f) => [f, f.getBoundingClientRect()]).forEach(([f, r]) => {
        const p = stil ? 0 : Math.max(-1, Math.min(1, (r.top + r.height / 2 - h / 2) / ((h + r.height) / 2)));
        f.querySelector("img").style.translate = deel.get(f) ? "0 " + (-p * deel.get(f) * .98 * r.height).toFixed(1) + "px" : "";
      });
    };
    const plan = () => { dRaf = dRaf || requestAnimationFrame(schuif); };
    const meet = () => {
      [...deel.keys()].map((f) => {
        const im = f.querySelector("img");
        return [f, breed.matches && f.offsetHeight ? Math.min(.07, (im.getAttribute("height") / im.getAttribute("width") * f.offsetWidth / f.offsetHeight - 1) / 2) : 0];
      }).forEach(([f, d]) => {
        deel.set(f, d < .02 ? 0 : d);
        f.classList.toggle("diep", d >= .02);
        f.style.setProperty("--dr", d.toFixed(4));
      });
      plan();
    };
    const io = new IntersectionObserver((l) => {
      l.forEach((e) => { dicht[e.isIntersecting ? "add" : "delete"](e.target); e.target.classList.toggle("bij", e.isIntersecting); });
      plan();
    }, { rootMargin: "120px 0px" });
    meet();
    deel.forEach((_, f) => io.observe(f));
    addEventListener("scroll", plan, { passive: true });
    addEventListener("resize", meet);
  }

  /* ---- Opkomen ----
     (28 dec 2026, Victors keuzes, css onder "Wat één keer opkomt") De trefwoorden, de
     icoontjes bij Contact en de taalbalkjes komen één keer per bezoek op, als ze op driekwart van het
     scherm staan of het scrollen stilvalt. Enkel wat bij het laden buiten beeld staat, wacht:
     zo verdwijnt er nooit iets dat je al zag. Wat in een dichte rij of een ander tabje staat, begint
     bij het openen. */
  if ("IntersectionObserver" in window && !geenBeweging()) {
    let gehad = [];
    try { gehad = (sessionStorage.getItem("cv-opgekomen") || "").split(","); } catch (e) { /* dan telkens opnieuw */ }
    const talen = document.querySelector(".langs"), namen = new Map(), wacht = new Set();
    const zet = (doel, naam, delen) => {
      if (!doel || gehad.includes("alles") || gehad.includes(naam)) return;
      delen.forEach((d, i) => d.style.setProperty(doel === talen ? "--rij" : "--i", i));
      namen.set(doel, naam);
    };
    document.querySelectorAll("main .tags").forEach((t, i) => zet(t, "t" + i, [...t.children]));
    document.querySelectorAll("main .honour").forEach((h, i) => zet(h, "h" + i, []));
    const lijst = document.querySelector(".contact-list");
    if (lijst) {
      lijst.querySelectorAll(".cl-ico :is(path, circle, rect, line, polyline)").forEach((el) => el.setAttribute("pathLength", "1"));
      zet(lijst, "contact", lijst.querySelectorAll(".cl-ico"));
    }
    if (talen) zet(talen, "talen", talen.querySelectorAll(".taal-lat"));
    // waar elk trefwoord op zijn regel staat: het pilletje loopt van het ene woord naar het volgende
    const meetWoorden = (el) => {
      const regels = [], zacht = 1.6 * parseFloat(getComputedStyle(el).fontSize);
      if (el.matches(".honour")) { // één stuk tekst, eventueel over twee regels
        const vak = document.createRange(); vak.selectNodeContents(el);
        const breed = [...vak.getClientRects()].reduce((t, q) => t + q.width, 0);
        ["--x", "--vx"].forEach((v) => el.style.setProperty(v, 0));
        el.style.setProperty("--rb", Math.ceil(breed + zacht * 1.8));
        return;
      }
      [...el.children].forEach((s) => {
        const r = regels[regels.length - 1];
        if (r && Math.abs(r[0].offsetTop - s.offsetTop) < 4) r.push(s); else regels.push([s]);
      });
      regels.forEach((r) => {
        const x = r.map((s) => s.offsetLeft - r[0].offsetLeft), laatste = r.length - 1;
        r.forEach((s, i) => {
          s.classList.toggle("eerst", !i);
          s.style.setProperty("--x", x[i]);
          s.style.setProperty("--vx", x[i ? i - 1 : 0]);
          s.style.setProperty("--rb", Math.ceil(x[laatste] + r[laatste].offsetWidth + zacht));
        });
      });
    };
    // een andere taal of breedte halverwege: de maten kloppen niet meer, dus dan staat alles er meteen
    ["cv-layout", "resize"].forEach((s) => addEventListener(s, () => document.querySelectorAll(":is(.tags, .honour).gaat").forEach((t) => t.classList.remove("gaat"))));
    const speel = (el) => {
      if (!wacht.delete(el)) return;
      kijk.unobserve(el);
      if (el.matches(".tags, .honour")) meetWoorden(el);
      el.classList.replace("wacht", "gaat");
      gehad.push(namen.get(el));
      try { sessionStorage.setItem("cv-opgekomen", gehad.join(",")); } catch (e) { /* privé venster */ }
      setTimeout(() => el.classList.remove("gaat"), el.matches(".tags") ? 1800 : el.matches(".honour") ? 3200 : 3200);
    };
    // de eerste melding komt meteen: wat dan al in beeld staat, blijft gewoon staan
    const kijk = new IntersectionObserver((l) => l.forEach(({ target: el, isIntersecting, boundingClientRect: r }) => {
      if (wacht.has(el)) { if (isIntersecting) speel(el); return; }
      if (r.height && r.bottom > 0 && r.top < innerHeight) { kijk.unobserve(el); return; }
      el.classList.add("wacht");
      wacht.add(el);
      straks();
    }), { rootMargin: "0px 0px -25% 0px" });
    namen.forEach((_, el) => kijk.observe(el));
    // valt het scrollen stil, dan begint alles wat in beeld staat: na een sprong naar Contact in het menu
    // stonden de icoontjes net onder de grens, en bleven ze weg
    let stilte = 0;
    const rust = () => [...wacht].filter((el) => { const r = el.getBoundingClientRect(); return r.height && r.bottom > 0 && r.top < innerHeight - 16; }).forEach(speel);
    const straks = () => { if (wacht.size) { clearTimeout(stilte); stilte = setTimeout(rust, 200); } };
    ["scroll", "resize", "click"].forEach((s) => addEventListener(s, straks, { passive: true }));
  }

  /* ---- Referenties ----
     Een knop met data-ref opent het venster met die id (een <dialog>, dus
     focus, Escape en schermlezers zitten ingebouwd). Eén luisteraar voor de
     hele pagina. Een klik op de waas sluit; "Toon citaat" klapt het citaat open
     en dicht. */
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
      const t = T[isEn() ? "en" : "nl"];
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
     Victor vond het scrollen soms vreemd: plots sneller, of het stokte. Gemeten: scrol je
     met het wiel terwijl de muis stil op de pagina staat, dan schuiven foto's
     onder de cursor door en zoomt elke foto in. Zolang er
     gescrold wordt, ligt daarom een onzichtbaar schild over de pagina (.scrol-schild, onder
     de menubalk): er start geen hover en de browser hoeft niets opnieuw te tekenen. 160 ms
     na de laatste beweging verdwijnt het. Eerst stond hier een klasse op <html> met
     pointer-events: none op de inhoud: dat herrekende bij elk begin van het scrollen de
     stijl van de hele pagina, en het schild meet beter (de traagste 5 % van de beelden
     17 ms in plaats van 23). Niet zolang een muisknop ingedrukt is (tekst selecteren
     terwijl de pagina meescrolt, de scrollbalk slepen), en enkel met een muis. */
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
     zijn. Scrol je terug, dan loopt de kleur mee terug. Alle lichte (en alle donkere) achtergronden zijn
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
    let kleuren = [];
    const leesKleuren = () => { kleuren = blokken.map((b) => getComputedStyle(b).getPropertyValue("--g-bg").trim()); };
    // wie mee verkleurt: de laag zelf, het glas van de menubalk, "Naar boven" en de
    // grond onder de foto van Contact. De panelen zijn doorschijnend.
    const mee = [laag, navBalk, document.querySelector(".naar-boven"), ...document.querySelectorAll(".luik"), document.querySelector(".settings-pop")];
    const grondOnder = document.querySelector(".ct-inhoud .contact"); // enkel op gsm, zie "Contact in de foto" in style.css
    const onderaan = document.querySelector(".balk"); // enkel voor zijn tint tijdens de overgang naar een andere pagina (WebKit, style.css)
    const gsm = matchMedia(KORT); // daar kleeft de balk met de hoofdstukken onderaan
    /* Safari op de iPhone (vanaf versie 26) kleurt de strook achter het uur en die
       onder de adresbalk met de achtergrond van <body>, niet met de vaste laag: daar
       bleef het beige staan, ook bij het groen van Contact (dec 2026, Victors iPhone).
       Daarom krijgt body dezelfde mengkleur, rechtstreeks en niet via een eigenschap
       die alles erft. Oudere iPhones en Chrome op Android lezen theme-color: die springt
       één keer per sectie. */
    const thema = document.querySelector('meta[name="theme-color"]');
    const zetRand = (grond, hex) => {
      document.body.style.backgroundColor = grond;
      // tijdens de opening blijft de adresbalk eerst donker: de kop van index.html zet hem daarna op deze kleur
      if (thema && thema.dataset.straks) thema.dataset.straks = hex;
      else if (thema && thema.content !== hex) thema.content = hex;
      if (appel && !strookWacht) strookWacht = setTimeout(verfStrook, 120);
    };
    /* Voor de strook achter het uur volstaat body niet: daar kleeft de menubalk, en van
       zo'n vast element neemt Safari één keer een staal. Hij onthoudt die kleur en kijkt
       pas opnieuw als er een vast element bijkomt of weggaat (een bekende fout in WebKit):
       na een wissel naar donker bleef de strook dus licht (Victors iPhone, 22 dec 2026).
       Daarom ligt er een onzichtbaar strookje bovenaan met een echte achtergrondkleur,
       dat bij elke andere kleur vervangen wordt door een nieuw, hoogstens acht keer per
       seconde. Het krijgt de tint van de menubalk in rust: hetzelfde glas (--glas),
       uitgerekend op de grond van de pagina. Op gsm ligt er ook een onderaan, onder de balk
       met de hoofdstukken. Dat strookje ligt
       over de onderkant van de balk: een tik erop gaat door naar de link eronder. Enkel op
       iPhone en iPad; hier niet te testen. */
    const appel = webkit && navigator.maxTouchPoints > 0;
    const staal = appel && Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
    const stroken = {};
    let strookWacht = 0;
    const alsGlas = (rgb) => {
      const g = getComputedStyle(navBalk).getPropertyValue("--glas");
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
      // tijdens de opening zonder glas: op het donkere begin gaf dat een grijze strook boven een zwarte pagina
      const tint = navBalk && !wortel.classList.contains("intro") ? alsGlas(rgb) : rgb;
      legStrook("boven", tint);
      legStrook("onder", gsm.matches && navBalk ? tint : null);
    };
    let vorig = "", vlakGrond = "";
    // de panelen en de knoppen: een diepere tint van de grond in beeld (css onder "Paneel" en "Knoppen"), één keer per hoofdstuk
    const vlakken = document.querySelectorAll(".paneel, .pillar, main .btn:not(.mp-knop), main .doc-btn, .zoom-btn, .set-action");
    const zet = (a, b, t) => {
      const sleutel = a + b + t.toFixed(3);
      if (sleutel === vorig) return;
      vorig = sleutel;
      zetRand(t === 0 ? a : t === 1 ? b : `color-mix(in oklab, ${a}, ${b} ${(t * 100).toFixed(1)}%)`, t < 0.5 ? a : b);
      const grond = t < 0.5 ? a : b;
      if (grond !== vlakGrond) { vlakGrond = grond; vlakken.forEach((v) => v.style.setProperty("--vlak-grond", grond)); }
      for (const el of gsm.matches ? [...mee, grondOnder, onderaan] : mee) {
        if (!el) continue;
        el.style.setProperty("--bg-a", a);
        el.style.setProperty("--bg-b", b);
        el.style.setProperty("--bg-t", (t * 100).toFixed(1) + "%");
      }
    };
    const kleur = () => {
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
    // na een wissel tussen licht en donker veranderen alle kleuren
    new MutationObserver(() => { leesKleuren(); vorig = ""; plan(); }).observe(wortel, { attributes: true, attributeFilter: ["data-mode"] });
    leesKleuren();
    wortel.classList.add("levend");
    kleur();
    letters().then(plan);
    // tijdens de opening gaat body van donker naar licht (style.css, op-rand): de strookjes volgen, ook nog één keer erna
    if (appel && wortel.classList.contains("intro")) {
      const volg = setInterval(() => { verfStrook(); if (!wortel.classList.contains("intro")) clearInterval(volg); }, 130);
    }
  })();

  /* ---- Cijfers in de schrijfwijze van de taal ----
     Het eindgetal staat in de html; bij een taalwissel volgt enkel het scheidingsteken
     (10.000 en 10,000; 4,5 en 4.5) en een achtervoegsel ("33 %" en "33%"). Tot dec 2026
     klapten de cijfers bij het in beeld komen om als een vertrekbord. Dat is weg
     (Victors vraag: de site mag geen "animatie-ding" zijn), zie ONTWERP.md. */
  const hertelGetallen = () => document.querySelectorAll("[data-count]").forEach((el) => {
    el.textContent = parseFloat(el.dataset.count).toLocaleString(isEn() ? "en" : "nl")
      + ((isEn() && el.dataset.suffixEn !== undefined ? el.dataset.suffixEn : el.dataset.suffix) || "");
  });

  /* ---- Taalwissel ---- */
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
     Ook knoppen die dit script zelf bouwt (de citaten) krijgen dit mee, want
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
      if (el.classList.contains("mode-toggle")) return;  // die zet zijn eigen label
      if (el.dataset.nlAria === undefined) el.dataset.nlAria = el.getAttribute("aria-label");
      const e = ariaEn[el.dataset.nlAria];
      if (e) el.setAttribute("aria-label", en ? e : el.dataset.nlAria);
    });
    // de tooltips (title) van de knoppen in de menubalk, uit dezelfde lijst
    document.querySelectorAll("[title]").forEach((el) => {
      if (el.dataset.nlTitle === undefined) el.dataset.nlTitle = el.getAttribute("title");
      const e = ariaEn[el.dataset.nlTitle];
      if (e) el.setAttribute("title", en ? e : el.dataset.nlTitle);
    });
  };
  // de citaten bouwen hun knoppen pas na deze code: één keer opnieuw zodra alles staat
  addEventListener("load", () => vertaalLabels(isEn()));

  // eigen: enkel als de bezoeker zelf koos. Een taal die uit de browser volgt, wordt
  // niet onthouden, anders lijkt ze bij het volgende bezoek een keuze (dec 2026).
  const applyLang = (lang, eigen) => {
    const en = lang === "en";
    wortel.lang = en ? "en" : "nl";
    zetKop(en);
    i18nEls.forEach((el) => {
      const key = el.dataset.i18n;
      el.innerHTML = (en && I18N[key] != null) ? I18N[key] : el.dataset.nlHtml;
    });
    if (eigen) {
      bewaar("cv-lang", lang);
      zetAdres("lang", en ? "en" : null);
    }
    taalKnoppen.forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.lang === "en") === en)));
    hertelGetallen();
    vertaalLabels(en);
    // wie de site in het Engels leest, downloadt ook het Engelse cv
    // een pagina elders die ook in het Engels bestaat (de master bij UAntwerpen)
    document.querySelectorAll("a[data-href-en]").forEach((a) => {
      if (!a.dataset.hrefNl) a.dataset.hrefNl = a.getAttribute("href");
      a.setAttribute("href", en ? a.dataset.hrefEn : a.dataset.hrefNl);
    });
    document.querySelectorAll('a[href$="cv-victor-van-sande.pdf"], a[href$="cv-victor-van-sande-en.pdf"]').forEach((a) => {
      a.setAttribute("href", en ? "assets/cv-victor-van-sande-en.pdf" : "assets/cv-victor-van-sande.pdf");
      if (a.closest(".print-noot")) a.textContent = "victorvansande.be/" + a.getAttribute("href");
    });
    wortel.classList.remove("wacht-taal"); // zie de kop van index.html
    // wie iets meet of zelf tekst bouwt, begint opnieuw
    window.dispatchEvent(new Event("cv-layout"));
  };
  /* Zachte taalwissel (Victors keuze, nov 2026): de tekst vaagt kort uit en in, via vloei() in
     overgang.js. Het blokje schuift intussen (0,26 s in de css), en de pagina vertaalt en hermeet
     pas als het er is: samen schokte het (27 dec 2026, Victors iPhone). */
  // twee standen: een klik waar ook wisselt, ook op de taal die al aanstaat en ook als de
  // vorige wissel nog loopt (26 dec 2026)
  let naarEn = isEn();
  document.querySelector(".taal-keuze")?.addEventListener("click", () => {
    const en = naarEn = !naarEn;
    taalKnoppen.forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.lang === "en") === en)));
    window.gedeeld.vloei(() => applyLang(en ? "en" : "nl", true));
  });
  // de kop van index.html koos de taal al: het adres, de eerdere keuze of de browser
  applyLang(isEn() ? "en" : "nl");

  /* ---- Instellingen: het paneel openen en sluiten ---- */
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
     krijgt het nog eens. Het neemt de focus niet. Laat de browser niets bewaren, dan
     komt het niet: anders kwam het bij elk bezoek terug. Voor een test: cv-tip wissen. */
  const tip = document.querySelector(".tip");
  let tipNieuw = false;
  try { tipNieuw = localStorage.getItem("cv-tip") === null; } catch (e) {}
  if (tip && tipNieuw) {
    const icoon = document.querySelector(".nav-cv"), muis = matchMedia("(hover: hover)");
    const WACHT = 2, BLIJFT = 15, ONTHOUD = 5;
    let open = false, klaar = false, sec = 0, klok = 0;
    const toon = (aan) => {
      open = aan;
      icoon.classList.toggle("tip-aan", aan);
    };
    const bedekt = () => document.hidden || wortel.classList.contains("intro") || document.querySelector(".settings-pop.open, .nav-links.open, dialog[open], .lightbox.open, .mailkeuze, .pil-laag");
    const onthou = () => bewaar("cv-tip", "1");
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
        if (++sec < WACHT) return;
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
    letters().then(() => { if (!klaar) klok = setInterval(tik, 1000); });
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
    const opgeslagen = parseInt(lees("cv-zoom"), 10);
    let huidig = STAPPEN.includes(opgeslagen) ? opgeslagen : 100;
    const pas = (z) => {
      huidig = z;
      // 100% blijft de standaard van de browser, dus dan zetten we niets vast
      if (z === 100) wortel.style.removeProperty("font-size");
      else wortel.style.fontSize = z + "%";
      zoomVal.textContent = z + "%";
      zoomOut.disabled = z === STAPPEN[0];
      zoomIn.disabled = z === STAPPEN[STAPPEN.length - 1];
      // alles in de balk schaalt mee, dus die moet opnieuw nameten of hij past
      window.dispatchEvent(new Event("cv-layout"));
    };
    const stap = (richting) => {
      const volgende = STAPPEN[STAPPEN.indexOf(huidig) + richting];
      if (volgende) { bewaar("cv-zoom", String(volgende)); pas(volgende); }
    };
    zoomOut.addEventListener("click", () => stap(-1));
    zoomIn.addEventListener("click", () => stap(1));
    pas(huidig);
  }

  /* ---- Toegankelijkheid: minder beweging en hoger contrast ----
     Elke schakelaar zet een data-attribuut op <html>, dat de css leest. */
  const schakelaar = (knop, sleutel, naam, aan) => {
    if (!knop) return;
    const pas = (ja) => {
      if (ja) wortel.dataset[naam] = aan; else delete wortel.dataset[naam];
      knop.checked = ja;
    };
    pas(lees(sleutel) === aan);
    knop.addEventListener("change", () => { pas(knop.checked); bewaar(sleutel, knop.checked ? aan : "no"); });
  };
  schakelaar(document.querySelector(".a11y-motion"), "cv-motion", "motion", "reduce");
  schakelaar(document.querySelector(".a11y-contrast"), "cv-contrast", "contrast", "high");

  /* ---- Duur bij elke periode ----
     Uit data-periode="2019-09/2026-09" (of "/nu" voor wat nog loopt). Het
     einde telt niet mee, zoals bij een gewone looptijd: sep 2019 tot sep 2026
     is zeven jaar. Een periode die nu nog loopt, rekent tot vandaag en blijft
     dus vanzelf kloppen. Staat er enkel een jaartal, dan tellen we hele jaren.
     De duur komt naast de datum en niet erin: de vertaling vervangt de inhoud
     van de datum bij elke taalwissel. */
  const zetDuur = () => {
    const en = isEn();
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
    const tekst = MND[isEn() ? "en" : "nl"][bijgewerkt.m - 1] + " " + bijgewerkt.j;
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
      const licht = wortel.dataset.mode === "light", en = isEn();
      modeBtn.setAttribute("aria-pressed", String(licht));
      modeBtn.setAttribute("aria-label", licht ? (en ? "Dark version" : "Donkere versie") : (en ? "Light version" : "Lichte versie"));
    };
    const zetModus = (licht) => {
      if (licht) wortel.dataset.mode = "light"; else delete wortel.dataset.mode;
      if (themaKleur) themaKleur.content = licht ? "#f6f1ea" : "#131111";
      bewaar("cv-modus", licht ? "light" : "dark");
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
     anderhalve schermhoogte gescrold bent. Zolang hij verborgen is, kan hij geen focus
     krijgen en leest een schermlezer hem niet. Na de sprong krijgt de naam in de
     menubalk de focus, zodat wie met het toetsenbord werkt ook boven staat. */
  const naarBoven = document.querySelector(".naar-boven");
  if (naarBoven) {
    let toon = null, klikWeg = false, vorigeY = scrollY;
    const zetBoven = () => {
      /* Na een klik vervaagt de knop meteen en blijft weg tot je weer naar beneden scrolt
         (24 dec 2026, Victors vraag: rustiger dan een pijltje dat wegvliegt). */
      if (scrollY > vorigeY + 2 || scrollY <= innerHeight * 1.5) klikWeg = false;
      vorigeY = scrollY;
      const aan = !klikWeg && scrollY > innerHeight * 1.5;
      if (aan === toon) return;
      toon = aan;
      naarBoven.classList.toggle("zichtbaar", aan);
      naarBoven.toggleAttribute("aria-hidden", !aan);
      naarBoven.tabIndex = aan ? 0 : -1;
    };
    let bovenRaf = 0;
    addEventListener("scroll", () => { if (!bovenRaf) bovenRaf = requestAnimationFrame(() => { bovenRaf = 0; zetBoven(); }); }, { passive: true });
    addEventListener("resize", zetBoven);
    zetBoven();
    naarBoven.addEventListener("click", (e) => {
      e.preventDefault();
      klikWeg = true; zetBoven();
      scrollTo({ top: 0, behavior: geenBeweging() ? "auto" : "smooth" });
      const merk = navBalk && navBalk.querySelector("a");
      if (merk) merk.focus({ preventScroll: true });
    });
    tikMeteen(naarBoven, () => naarBoven.classList.contains("zichtbaar"));
  }
  /* ---- Welke sectie is in beeld: het menu-item onderlijnen ----
     De sectie waar een leeslijn iets boven het midden van het scherm door
     loopt. Onderaan gekomen wint de laatste sectie, ook als ze korter is dan
     wat er onder die lijn overblijft. */
  const secs = [...document.querySelectorAll(".sec[id]")];
  const navAs = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  // dezelfde hoofdstukken in de balk onderaan op gsm
  const balk = document.querySelector(".balk"), balkAs = balk ? [...balk.querySelectorAll("a")] : [];
  if (secs.length && navAs.length) {
    const navLijst = document.querySelector(".nav-links");
    let current = "", onderweg = null;
    const kies = () => {
      const lijn = window.innerHeight * 0.42;
      let gekozen = null;
      for (const s of secs) if (s.getBoundingClientRect().top <= lijn) gekozen = s;
      if (window.innerHeight + window.scrollY >= wortel.scrollHeight - 2) gekozen = secs[secs.length - 1];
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
    // één keer per beeld (scroll vuurt vaker)
    let kiesRaf = 0;
    const planKies = () => { if (!kiesRaf) kiesRaf = requestAnimationFrame(() => { kiesRaf = 0; kies(); }); };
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
      if (!doel) return;
      onderweg = doel; kies();
      clearTimeout(rustKlok); rustKlok = setTimeout(erIs, 400);
    }));
    addEventListener("scroll", () => { if (onderweg) { clearTimeout(rustKlok); rustKlok = setTimeout(erIs, 200); } }, { passive: true });
    ["wheel", "touchmove"].forEach((s) => addEventListener(s, erIs, { passive: true }));
    // na een wissel tussen licht en donker verandert elk accent: opnieuw kiezen
    const kiesHier = () => { current = ""; kies(); };
    new MutationObserver(kiesHier).observe(wortel, { attributes: true, attributeFilter: ["data-mode"] });
    kiesHier();
    /* Glijdend lijntje (Victors keuze, nov 2026): op de pc staat onder het menu één
       lijntje dat naar het actieve hoofdstuk glijdt (0,32 s), in plaats van een
       onderlijn die van link naar link springt. Het volgt de klasse active; opnieuw
       gemeten na een taalwissel (andere breedtes) en zodra de lettertypes er zijn. Css
       onder "Mega subtiel". */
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
    /* Wie het accent van het hoofdstuk in beeld overneemt: het zonnetje in de knop
       licht/donker (dec 2026, Victors vraag; in de hero goud), het downloadicoon, de balk op
       gsm, de min en de plus bij Tekstgrootte, de twee luiken, Bekijk brevet en de knoppen onder de
       galerij voor hun verloop, en de
       naam en de knop Naar boven bij hover. */
    const volgers = [
      [modeBtn, "--c-zon"], [document.querySelector(".nav-cv"), "--nav-acc"],
      [balk, "--nav-acc"], [document.querySelector(".zoom-ctl"), "--nav-acc"], [document.querySelector(".set-action"), "--nav-acc"],
      [document.querySelector(".brand"), "--nav-acc"], [document.querySelector(".naar-boven"), "--nav-acc"],
      [document.querySelector(".luiken"), "--nav-acc"],
      ...[...document.querySelectorAll(".row-split .doc-btn, .gal-meer")].map((k) => [k, "--nav-acc"]), // wat dicht bij het volgende hoofdstuk staat
    ].filter(([el]) => el);
    let navKleur = "", navY = scrollY, navLoop = null;
    const kleurVolgers = () => {
      const k = navLijst.style.getPropertyValue("--nav-acc").trim();
      if (!k || k === navKleur) return;
      const oud = navKleur; navKleur = k;
      /* In de hero kleuren de knoppen in het instellingenpaneel in het huisrood van de schakelaars erboven:
         haar goud werd daar een mosterdbruin vlak (28 dec 2026, Victors vraag). */
      volgers.forEach(([el, naam]) => el.style.setProperty(naam, current === "home" && el.closest(".settings-pop") ? "var(--c-acc)" : k));
      const terug = scrollY < navY; navY = scrollY;
      if (!oud || geenBeweging() || !navStreep.animate) return;
      if (navLoop) navLoop.cancel();
      navStreep.style.setProperty("--nav-oud", oud);
      navStreep.style.setProperty("--nav-r", terug ? "270deg" : "90deg");
      navLoop = navStreep.animate({ "--nav-p": ["0%", "124%"] },
        { duration: 900, easing: "cubic-bezier(.45, .05, .25, 1)" });
      navLoop.finished.then(() => { navStreep.style.removeProperty("--nav-oud"); navLoop = null; }).catch(() => {});
    };
    new MutationObserver(kleurVolgers).observe(navLijst, { attributes: true, attributeFilter: ["style"] });
    kleurVolgers(); // ook al bij het laden, niet pas bij het eerste andere hoofdstuk
    addEventListener("resize", zetStreep);
    addEventListener("cv-layout", zetStreep);
    letters().then(zetStreep);
    zetStreep();
  }

  /* ---- Foto's die nog laden, vervagen in beeld ----
     Enkel de grote foto's (met die bij Gekkoo en boven de galerij) met loading="lazy" die nog niet
     binnen zijn: die krijgen .laadt (onzichtbaar) en bij het laden .foto-in, een
     korte animatie (css onder "Foto's die nog moeten laden"). Wat al in de cache
     zat, staat er meteen. Mislukt het laden, dan neemt "Foto's die niet laden"
     hieronder het over (een nieuwe poging laadt dan alsnog met .foto-in). */
  if (!geenBeweging()) {
    document.querySelectorAll('main .frame img[loading="lazy"], main .org-foto img[loading="lazy"], main .fold-beeld img, main .gallery-photos img').forEach((im) => {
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
     masterproef, Contact en de galerij staat er tekst in het kader: daar verdwijnt enkel de
     foto, en blijft de grond van de sectie. */
  const fotoWeg = (im) => {
    im.classList.remove("laadt");
    const fig = im.closest("figure");
    if (fig && !fig.matches(".frame-hero, .mp-frame, .ct-frame")) fig.classList.add("foto-weg");
    else im.classList.add("foto-weg");
    window.dispatchEvent(new Event("cv-layout"));
  };
  document.querySelectorAll("main .frame img, main .org-foto img, main .fold-beeld img").forEach((im) => {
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

  /* ---- Lichtbak: diploma's en foto's groot ---- */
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
      if (geenBeweging() || !lbImg.animate) { toonUit(t); return; }
      const mijn = ++bezig, d = r > 0 ? 1 : -1;
      const delen = [lbImg, lbCap].filter(Boolean);
      const uit = delen.map((el) => el.animate([{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: (el === lbImg ? -12 * d : 0) + "px 0" }], { duration: 140, easing: "ease-in", fill: "forwards" }));
      const nieuw = new Image(); nieuw.src = src;
      const klaar = nieuw.decode ? nieuw.decode().catch(() => {}) : Promise.resolve();
      Promise.all([klaar, uit[0].finished.catch(() => {})]).then(() => {
        if (mijn !== bezig) return; // intussen al verder gebladerd
        toonUit(t);
        uit.forEach((a) => a.cancel());
        delen.forEach((el) => el.animate([{ opacity: 0, translate: (el === lbImg ? 12 * d : 0) + "px 0" }, { opacity: 1, translate: "0 0" }], { duration: 300, easing: GLIJ }));
      });
    };
    const open = (src, alt, cap, blijf) => {
      lbImg.src = src; lbImg.alt = alt || "";
      [lbVorige, lbVolgende].forEach((p) => { p.hidden = !reeks; });
      lbVorige.setAttribute("aria-label", isEn() ? "Previous photo" : "Vorige foto");
      lbVolgende.setAttribute("aria-label", isEn() ? "Next photo" : "Volgende foto");
      if (lbCap) {
        lbCap.hidden = !cap;
        lbCap.innerHTML = "";
        if (cap) {
          const t = cap.querySelector(".design-cap-t"), o = cap.querySelector(".design-cap-s");
          const b = document.createElement("b"); b.textContent = t ? t.textContent : "";
          lbCap.append(b, o ? " · " + o.textContent : "");
        }
      }
      lb.setAttribute("aria-label", alt || (isEn() ? "Image" : "Afbeelding"));
      lbSluit.setAttribute("aria-label", isEn() ? "Close" : "Sluiten");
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
    // .doc-btn is de kleine knop bij de diploma's: die heeft geen voorbeeldbeeld,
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
     vier), met een knop voor de rest, zodat de pagina niet te lang wordt. Welke foto's buiten die rijen vallen, kan enkel gemeten worden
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
       blijven (elke mogelijke laatste rij, met de beste verdeling ervoor). Eén, twee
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
     vloeiend naar de nieuwe maat, en de galerij komt een paar pixels omhoog en
     fadet in. Het beeld met de titel erboven blijft staan.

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
  document.querySelectorAll("details.fold").forEach((d) => {
    const sum = d.querySelector(":scope > summary"), inh = d.querySelector(":scope > .gallery");
    if (!sum || !inh) return;
    const onder = d.querySelector(":scope > .gal-meer");
    const EASE = "cubic-bezier(.2, .8, .2, 1)", ZACHT = "cubic-bezier(.45, .05, .25, 1)"; // ZACHT: --ease-kleur, met een zachte start
    let anim = null;
    const klaar = () => {
      d.classList.remove("fold-sluit"); d.style.height = d.style.overflow = "";
      wortel.style.overflowAnchor = "";
      [d, inh, onder, sum].forEach((el) => { if (el) el.getAnimations().forEach((a) => a.cancel()); });
      anim = null;
    };
    d.addEventListener("toggle", () => { if (d.open && d.__vorm && !anim) d.__vorm(); });
    const speel = (el, beeld, duration, extra) => el && el.animate(beeld, { duration, easing: ZACHT, fill: "both", ...extra });
    const sluit = (naarKop) => {
      const van = anim ? d.getBoundingClientRect().height : d.offsetHeight;
      if (anim) { anim.onfinish = null; anim.cancel(); klaar(); }
      const vak = d.getBoundingClientRect();
      d.open = false;
      const naar = d.offsetHeight;
      d.open = true; // de inhoud blijft tot het einde staan
      d.classList.add("fold-sluit");
      const duur = 560;
      if (naarKop) {
        const vol = d.offsetHeight, basis = parseFloat(getComputedStyle(inh).marginTop) || 0;
        const marge = (hoogte) => basis - (vol - hoogte) + "px";
        wortel.style.overflowAnchor = "none"; // anders schuift de browser zelf nog eens bij
        inh.style.marginTop = marge(naar);
        d.scrollIntoView({ behavior: "instant", block: "start" });
        inh.style.marginTop = "";
        const zicht = Math.max(0, Math.min(vak.bottom, innerHeight) - d.getBoundingClientRect().top);
        anim = speel(inh, { marginTop: [marge(zicht), marge(naar)] }, duur);
        speel(sum, { opacity: [0, 1] }, 320, { delay: 240, easing: "ease-out" }); // pas als de foto's weg zijn, anders staan ze door elkaar
      } else {
        d.style.overflow = "hidden";
        anim = speel(d, { height: [Math.max(naar, Math.min(van, innerHeight - vak.top)) + "px", naar + "px"] }, duur);
      }
      [inh, onder].forEach((el) => speel(el, { opacity: [1, 0] }, 260, { easing: "ease-out" }));
      anim.onfinish = () => { d.open = false; klaar(); };
    };
    // de knop "Galerij sluiten" onder de foto's; staat de kop nog in beeld, dan klapt ze gewoon op haar plaats dicht
    d.__sluit = () => {
      if (!d.open || d.classList.contains("fold-sluit")) return;
      const naarKop = sum.getBoundingClientRect().top < navHoogte();
      sum.focus({ preventScroll: true });
      if (!geenBeweging() && d.animate) { sluit(naarKop); return; }
      d.open = false;
      if (naarKop) d.scrollIntoView({ behavior: "instant", block: "start" });
    };
    sum.addEventListener("click", (e) => {
      if (geenBeweging() || !d.animate) return;
      e.preventDefault();
      if (d.open && !d.classList.contains("fold-sluit")) { sluit(false); return; }
      const van = anim ? d.getBoundingClientRect().height : d.offsetHeight;
      if (anim) { anim.onfinish = null; anim.cancel(); klaar(); }
      d.open = true;
      if (d.__vorm) d.__vorm();                // het contactblad kiest zijn rijen voor de hoogte gemeten wordt
      const naar = d.offsetHeight, duur = 420;
      d.style.overflow = "hidden";
      anim = d.animate({ height: [van + "px", naar + "px"] }, { duration: duur, easing: EASE });
      inh.animate({ opacity: [0, 1], transform: ["translateY(10px)", "none"] }, { duration: duur, easing: EASE, fill: "both" });
      anim.onfinish = klaar;
    });
  });

  /* ---- Masterproef uitklappen ("Spiegeling") ----
     De masterproef staat eerst ingeklapt (Victors keuze, nov 2026): een strook
     van de foto met de titel en het resultaat. De knop laat de foto
     groeien tot haar volle hoogte en vouwt de inhoud eronder open; de css doet
     de inhoud (rasterrij van 0fr naar 1fr), hier enkel de hoogte van de foto,
     want een aspect-ratio laat zich niet overgaan. Wie via een link naar
     #masterproef komt, krijgt ze meteen open. Zonder script staat alles open. */
  (() => {
    const sec = document.getElementById("masterproef");
    const knop = sec && sec.querySelector(".mp-knop");
    const vouw = sec && sec.querySelector(".mp-vouw");
    const img = sec && sec.querySelector(".mp-frame img");
    if (!sec || !knop || !vouw || !img) return;
    // dicht: niet te bereiken met het toetsenbord, wel te vinden met zoeken op de pagina (overgang.js)
    const zoekt = "onbeforematch" in wortel && !!window.vindbaar;
    const meld = zoekt ? window.vindbaar(vouw, () => zet(true), 500) : () => {};
    const zet = (open, traag) => {
      meld(open, traag);
      sec.classList.toggle("mp-dicht", !open);
      knop.setAttribute("aria-expanded", String(open));
      vouw.toggleAttribute("inert", !open && !zoekt);
    };
    let bezig = false;
    const wissel = (open) => {
      if (bezig || open === !sec.classList.contains("mp-dicht")) return;
      const rust = geenBeweging();
      const doe = () => {
        /* offsetHeight, geen getBoundingClientRect: met de muis op de knop staat
           de foto in haar hoverzoom (2 % groter), en dan eindigde de animatie
           op een te grote maat en schokte de foto daarna naar haar echte maat */
        const van = img.offsetHeight;
        zet(open, !rust);
        if (rust || !img.animate) return;
        const naar = img.offsetHeight;
        bezig = true;
        // zelfde tempo en uitloop als de css (.mp-vouw): openen 700 ms, sluiten 500 ms
        const a = img.animate([{ height: van + "px" }, { height: naar + "px" }], { duration: open ? 700 : 500, easing: GLIJ });
        a.onfinish = a.oncancel = () => { bezig = false; };
      };
      /* Dichtklappen van onderaan: eerst rustig terug naar de foto, dan pas
         dicht. Tegelijk liep het scrollen en het krimpen door elkaar, en schoof
         de pagina onder je door. */
      if (!open && sec.getBoundingClientRect().top < navHoogte()) {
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
    /* Op gsm staat de knop onder de tekst. Neemt die meer regels in (grotere tekst, een heel smal
       scherm), dan wordt de strook hoger: eerst schoof de knop eroverheen (27 dec 2026). */
    const frame = sec.querySelector(".mp-frame"), kop = sec.querySelector(".mp-kop-in"), onder = sec.querySelector(".mp-onder");
    const pasBand = () => {
      frame.style.removeProperty("--mp-band");
      if (knop.offsetLeft > 60) return; // op de pc staat hij rechts, naast de tekst
      const eigen = parseFloat(getComputedStyle(frame).getPropertyValue("--mp-band"));
      const nodig = onder.offsetTop + onder.offsetHeight + 16 + knop.offsetHeight + parseFloat(getComputedStyle(knop).bottom);
      if (nodig > eigen) frame.style.setProperty("--mp-band", Math.ceil(nodig) + "px");
    };
    if (window.ResizeObserver) { const oog = new ResizeObserver(pasBand); [...kop.children, knop].forEach((e) => oog.observe(e)); }
    const openNaarLink = () => { if (location.hash === "#masterproef") zet(true); };
    addEventListener("hashchange", openNaarLink);
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href="#masterproef"]');
      if (a) zet(true);
    }, true);
  })();

  /* ---- Citaten om door te bladeren (dec 2026, Victors vraag) ----
     Onder "In één oogopslag" staan zes citaten uit de referenties, letterlijk, met
     streepjes en twee pijltjes. Sinds 27 dec 2026 (Victors vraag) begint elk bezoek bij een
     willekeurig citaat, niet twee keer na elkaar hetzelfde, en komt het volgende vanzelf na de
     tijd die je nodig hebt om het te lezen. Wie zelf
     bladert, krijgt het gekozen citaat de volle leestijd, en daarna loopt het gewoon verder
     (zelfde dag, zijn vraag; eerst stopte het dan). Zonder script staat enkel het eerste er
     (hidden). */
  (() => {
    const doos = document.querySelector(".essentie .ess-citaten");
    if (!doos) return;
    const citaten = [...doos.querySelectorAll(":scope > .ess-citaat")];
    if (citaten.length < 2) return;
    citaten.forEach((c) => {
      c.hidden = false;
      // klaar: het masker mag weg, dat knipt anders de focusrand en de schuine letters aan de rand
      c.addEventListener("animationend", (e) => { if (e.target === c) c.classList.remove("komt", "gaat"); });
    });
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
      b.appendChild(document.createElement("i")); // wat volloopt; ::after is het raakvlak
      b.addEventListener("click", () => kies(i, i < nu));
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
      b.addEventListener("click", () => kies(nu + stap, stap < 0));
      return b;
    };
    rij.prepend(pijl("Vorig citaat", "m15 18-6-6 6-6", -1));
    rij.append(pijl("Volgend citaat", "m9 18 6-6-6-6", 1));
    doos.prepend(rij);
    let nu = 0, stil = 0; // stil: hoe lang het huidige citaat al te lezen is, in ms
    // de leestijd: 3 s en 45 ms per letter, op een halve seconde (de stap van de klok) afgerond
    const leestijd = () => Math.ceil((3000 + 45 * citaten[nu].querySelector("p").textContent.length) / 500) * 500;
    // het gekozen streepje loopt vol tot het volgende citaat (27 dec 2026, Victors vraag). De css
    // glijdt een halve seconde naar elke stand, dus het is precies vol op het moment van de wissel.
    const vul = () => {
      rij.classList.toggle("telt", !geenBeweging());
      knoppen[nu].style.setProperty("--vul", Math.min(1, stil / (leestijd() - 500)).toFixed(3));
    };
    // de hoogte volgt het getoonde citaat (24 dec 2026, Victors keuze A); de knoppen
    // staan erboven, dus die verspringen niet. Een verborgen doos (hoogte 0) meet niet.
    const hoogte = () => {
      const h = citaten[nu].offsetHeight;
      if (!h || h === hoog) return;
      // wordt het vlak lager, dan wacht dat even: het oude citaat staat er dan nog deels
      doos.style.setProperty("--ess-w", h < hoog ? ".3s" : "0s");
      doos.style.setProperty("--ess-h", (hoog = h) + "px");
    };
    let hoog = 0, leeg;
    // de wissel loopt mee met het streepje, van links naar rechts; terugbladeren andersom (29 dec 2026)
    const toon = (i, terug = false) => {
      const oud = nu;
      nu = (i + citaten.length) % citaten.length;
      stil = 0;
      citaten.forEach((c, j) => { c.classList.remove("komt", "gaat"); c.classList.toggle("aan", j === nu); });
      if (oud !== nu && hoog && !geenBeweging()) {
        void doos.offsetWidth; // de animatie begint opnieuw, ook als iemand snel doorklikt
        doos.classList.toggle("terug", terug);
        citaten[oud].classList.add("gaat"); citaten[nu].classList.add("komt");
      }
      knoppen.forEach((b, j) => b.setAttribute("aria-current", j === nu ? "true" : "false"));
      clearTimeout(leeg); // het vorige streepje dooft eerst uit en begint de volgende keer weer leeg
      leeg = setTimeout(() => knoppen.forEach((b, j) => { if (j !== nu) b.style.setProperty("--vul", 0); }), 600);
      vul();
      hoogte();
    };
    const vorig = parseInt(lees("cv-citaat"), 10);
    let eerst = Math.floor(Math.random() * citaten.length);
    if (eerst === vorig) eerst = (eerst + 1 + Math.floor(Math.random() * (citaten.length - 1))) % citaten.length;
    bewaar("cv-citaat", eerst);
    toon(eerst);
    /* Vanzelf verder na de leestijd, dus 7 s voor een kort en 11,5 s voor het langste.
       Niet bij minder beweging, onder een venster of menu, of terwijl de pagina scrolt, en enkel als
       er minstens 90 px van het vlak in beeld staat. De muis houdt niets tegen (28 dec 2026): elke
       beweging gaf eerst 5 s uitstel, en op een vlak over de hele breedte liep het zo telkens vast.
       Wie langer wil lezen, klikt op het streepje: dan begint de leestijd opnieuw. Enkel wie er met
       Tab in staat, houdt het tegen, tot hij de muis weer gebruikt. Niet met :focus-visible, want dat
       geldt in Chromium ook na een klik zodra je eender welke toets indrukt, en dan stond het voorgoed stil. */
    let gescrold = 0, metTab = false, tab = false;
    const kies = (i, terug) => toon(i, terug);
    addEventListener("keydown", (e) => { tab = e.key === "Tab"; }, true);
    doos.addEventListener("focusin", () => { metTab = tab; });
    doos.addEventListener("focusout", () => { metTab = false; });
    ["pointerdown", "pointermove"].forEach((t) => addEventListener(t, () => { tab = metTab = false; }, { passive: true }));
    const onderste = document.querySelector("nav.balk"); // enkel op gsm te zien, anders hoogte 0
    addEventListener("scroll", () => { gescrold = performance.now(); }, { passive: true });
    const tik = () => {
      if (geenBeweging()) { vul(); return; } // geen aftelling: het streepje is gewoon vol
      if (document.hidden || metTab) return;
      if (document.querySelector('dialog[open], .settings-toggle[aria-expanded="true"], .burger[aria-expanded="true"]')) return;
      const r = doos.getBoundingClientRect();
      if (Math.min(r.bottom, innerHeight - (onderste ? onderste.offsetHeight : 0)) - Math.max(r.top, navHoogte()) < 90) return;
      stil += 500;
      if (stil >= leestijd() && performance.now() - gescrold > 800) toon(nu + 1);
      else vul();
    };
    setInterval(tik, 500);
    // lettertypes, taal, tekstgrootte of een andere breedte veranderen de hoogte
    if ("ResizeObserver" in window) { const ro = new ResizeObserver(hoogte); citaten.forEach((c) => ro.observe(c)); }
  })();

  /* ---- Labels bij de icoonknoppen en de taalkeuze die rekt ----
     Naar WarmTooltip en RubberSegment van React Bits (23 dec 2026, Victors keuze na een demo).
     Het label staat in het glas van de site, onder de knop. Het eerste wacht 450 ms; wie
     binnen 600 ms naar de knop ernaast schuift, krijgt het meteen en het schuift mee. Op gsm
     verschijnt het bij lang drukken. De tekst komt uit aria-label, dat de taal al volgt; de
     title van de knop gaat weg, anders toonde de browser er nog een tweede. */
  {
    const lab = document.createElement("div"); lab.className = "knop-label"; lab.setAttribute("aria-hidden", "true");
    document.body.appendChild(lab);
    let wacht, koel, warm = false;
    const naam = (k) => {
      if (k.classList.contains("nav-cv")) return "CV (PDF)";
      if (k.classList.contains("settings-toggle")) return isEn() ? "Settings" : "Instellingen";
      return k.getAttribute("aria-label") || "";
    };
    const toon = (k) => {
      if (k.getAttribute("aria-expanded") === "true" || wortel.classList.contains("eclips")) return;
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
  }

  /* ---- Links naar een app op gsm ----
     (24 dec 2026, op Victors iPhone gezien) Een link naar LinkedIn met target="_blank" opent
     op een gsm eerst een nieuw, leeg tabblad, waarna de LinkedIn-app de link overneemt: wie
     terugkeert, staat in dat lege tabblad. Zonder nieuw tabblad geeft Safari de link meteen
     door aan de app en blijft de site staan. Op de pc blijft het nieuwe tabblad. */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[target="_blank"][href*="linkedin.com"]');
    if (a && matchMedia("(pointer: coarse)").matches) a.removeAttribute("target");
  }, true);

  /* ---- Downloadknop in de menubalk ----
     Bij een klik valt het pijltje in het bakje (css onder "Downloaden", 24 dec 2026). */
  document.querySelectorAll(".nav-cv").forEach((k) => {
    k.addEventListener("click", () => {
      k.classList.remove("valt"); void k.offsetWidth; k.classList.add("valt");
      setTimeout(() => k.classList.remove("valt"), 700);
    });
  });

  /* ---- De opening: het licht komt op, en het logo wordt de naam ----
     (28 dec 2026, css onder die naam, zie ONTWERP.md) De kop van index.html houdt de pagina donker;
     hier begint ze zodra de letters en de twee beelden van de zon er zijn. Ze houdt niemand tegen:
     wie al scrolt, tikt of een toets gebruikt, laat ze gewoon verder lopen vanaf waar ze is, maar in
     enkele stapjes tot vier keer sneller. Afbreken of overslaan zou een sprong geven.
     metLogo meet waar het logo staat: de V is de eerste letter van de naam, en het pilletje krijgt de
     verhoudingen van het logo (11 op 16, met .165 van de hoogte ertussen) en ligt op het gezicht in
     de foto (op 41 % van de breedte). Lukt het meten niet op tijd, dan staat de naam er meteen. */
  if (wortel.classList.contains("intro")) {
    document.querySelectorAll(".hero-onder .cl-ico :is(path, circle, rect, line, polyline)").forEach((el) => el.setAttribute("pathLength", "1"));
    const lopend = () => (document.getAnimations ? document.getAnimations() : []).filter((a) => /^op-/.test(a.animationName || ""));
    const klaar = () => {
      wortel.classList.remove("intro", "licht", "logo");
      SIGNALEN.forEach((s) => removeEventListener(s, vlug));
    };
    let haast = false;
    const vlug = (e) => {
      if (haast || !wortel.classList.contains("intro")) return;
      if (e.type === "scroll" && scrollY < 4) return;
      if (e.type === "keydown" && !/^(Arrow(Up|Down)|Page(Up|Down)|Home|End|Tab|Enter| )$/.test(e.key)) return;
      haast = true;
      window.licht();
      [1.5, 2.1, 2.9, 4].forEach((v, i) => setTimeout(() => lopend().forEach((a) => a.updatePlaybackRate(v)), i * 50));
    };
    const SIGNALEN = ["wheel", "touchmove", "pointerdown", "keydown", "scroll"];
    SIGNALEN.forEach((s) => addEventListener(s, vlug, { passive: true }));
    // de wissel licht en donker maakt een beeld van de pagina: dan staat ze er best al helemaal
    if (modeBtn) modeBtn.addEventListener("click", () => lopend().forEach((a) => a.finish()), { capture: true, once: true });
    // klaar als de laatste animatie klaar is, dus ook vroeger voor wie scrolt
    new MutationObserver((l, kijker) => {
      if (!wortel.classList.contains("licht")) return;
      kijker.disconnect();
      Promise.all(lopend().map((a) => a.finished)).then(klaar, klaar);
    }).observe(wortel, { attributes: true, attributeFilter: ["class"] });
    const metLogo = () => {
      const h1 = document.querySelector(".hero-name"), pil = document.querySelector(".hero-pil"), im = pil && pil.querySelector("img");
      const [l, w, h, fl, fw] = im ? [pil.style.left, pil.style.width, pil.style.height, im.style.left, im.style.width].map(parseFloat) : [];
      if (!(w > 0) || !(h > 0) || !(im.naturalWidth > 0) || isNaN(l) || wortel.classList.contains("licht")) return;
      const c = document.createElement("canvas").getContext("2d"), s = getComputedStyle(h1);
      c.font = s.fontWeight + " " + s.fontSize + " " + s.fontFamily;
      const gat = h * .165, smal = h * 11 / 16, c0 = Math.max(0, Math.min(w - smal, (fl || 0) + .41 * (fw || w) - smal / 2));
      Object.entries({ x0: c.measureText("V").actualBoundingBoxRight + gat, px: l, pr2: l + w + 8, gat, c0, c1: w - smal - c0 })
        .forEach(([k, x]) => h1.style.setProperty("--" + k, x.toFixed(1) + "px"));
      wortel.style.setProperty("--hbo", (document.querySelector(".hb").getBoundingClientRect().bottom + scrollY).toFixed(0) + "px");
      wortel.classList.add("logo");
    };
    const zon = new Image(), foto = document.querySelector(".hb-beeld img"), portret = document.querySelector(".hero-pil img");
    zon.src = document.querySelector('link[rel="preload"][href*="zon-glas"]').href;
    Promise.all([letters().then(koppen), ...[zon, foto, portret].map((b) => b && b.decode().catch(() => {}))]).then(() => { metLogo(); requestAnimationFrame(window.licht); });
  }

  // alles is gebouwd: wie aankomt, krijgt de pagina nu al te zien, zonder op de letters te wachten
  if (wortel.classList.contains("komt-aan")) { koppen(); komAan(); }
})();
