/* ============================================================
   Victor Van Sande - CV website  ·  kortere versie op gsm
   ------------------------------------------------------------
   (24 dec 2026, Victors keuze "Zo kort mogelijk" uit vijf versies in een proef op zijn
   iPhone.) Tot 700 px breed toont de pagina eerst de kern, en de rest na een tik:
   - elke functie en opleiding is een rij met periode, titel en trefwoorden; de tekst en
     de knoppen klappen open (.lg);
   - de stages en de certificaten zitten achter één regel (.lg-blok);
   - talen, vaardigheden en tools staan achter drie tabjes (.seg).
   Dit script maakt daarvoor de omhulsels en de knoppen, de opmaak staat in style.css
   ("Gsm"). Er verhuist enkel html, er wordt niets gekopieerd behalve de vermelding bij
   een diploma: zo blijven de vertaling en de duur van main.js gewoon werken. Boven 700 px
   doet het niets. Wie het venster daarna breder maakt, of een grote gsm draait, krijgt de
   gewone html terug (breekAf): met de omhulsels er nog in klopten selectors met > en + niet
   meer, en stonden de stages in één smalle kolom. Zonder script staat alles open.
   De balk onderaan staat als gewone html in index.html.
   ============================================================ */
(() => {
  "use strict";
  const smal = matchMedia(window.gedeeld.KORT);
  const een = (s, w = document) => w.querySelector(s);
  const alle = (s, w = document) => [...w.querySelectorAll(s)];
  const vindbaar = window.vindbaar; // overgang.js: ingeklapte tekst blijft te vinden met zoeken
  let klaar = false, nr = 0;
  // [kopie, bron]: teksten die een andere tekst op de pagina volgen, ook na een taalwissel
  const volgt = [];
  // hoe elke ingreep weer ongedaan gemaakt wordt
  const terug = [];
  const volg = () => volgt.forEach(([kopie, bron]) => { kopie.innerHTML = bron.innerHTML; });
  const maak = (naam, klasse, eigenschappen = {}) => {
    const e = document.createElement(naam);
    if (klasse) e.className = klasse;
    Object.entries(eigenschappen).forEach(([k, v]) => e.setAttribute(k, v));
    return e;
  };
  const metId = (e) => { if (!e.id) e.id = "lg-" + ++nr; return e.id; };

  /* Een rij wordt een laag: een knop over de hele rij, met de titel als naam, en een
     omhulsel rond wat eerst dicht is. De knop ligt onder de inhoud van dat omhulsel, zodat
     links en knoppen daarin gewoon werken. */
  const laag = (rij, naam, dicht) => {
    const knop = maak("button", "lg-knop", { type: "button", "aria-expanded": "false", "aria-labelledby": metId(naam) });
    let meld = () => {};
    const zet = (open) => { rij.classList.toggle("open", open); knop.setAttribute("aria-expanded", String(open)); };
    terug.push(() => { knop.remove(); rij.classList.remove("lg", "open"); });
    if (dicht && dicht.length) {
      const vouw = maak("div", "lg-vouw"), binnen = maak("div");
      dicht[0].before(vouw);
      binnen.append(...dicht);
      vouw.append(binnen);
      knop.setAttribute("aria-controls", metId(vouw));
      meld = vindbaar(vouw, () => zet(true), 320);
      meld(false);
      terug.push(() => vouw.replaceWith(...binnen.childNodes));
    }
    rij.classList.add("lg");
    rij.prepend(knop);
    knop.addEventListener("click", () => { const open = !rij.classList.contains("open"); meld(open, true); zet(open); });
  };

  const rijen = () => {
    alle("#ervaring .org .row, #opleiding .rows.paneel > .row, #ksa .rows > .row").forEach((rij) => {
      const vak = rij.lastElementChild, kop = een("h3, h4", vak);
      vak.classList.add("lg-vak");
      terug.push(() => { vak.classList.remove("lg-vak"); rij.classList.remove("lg-stil"); });
      // de periode tussen twee functies heeft geen titel: twee regels, de rest na een tik
      if (!kop) { rij.classList.add("lg-stil"); laag(rij, een(".row-date", rij)); return; }
      const eer = een(".honour", vak);
      if (eer) {
        const regel = maak("p", "lg-kort"), tekst = maak("span", eer.className);
        regel.append(tekst); kop.after(regel); volgt.push([tekst, eer]);
        terug.push(() => regel.remove());
      }
      laag(rij, kop, alle(":scope > p:not(.tags):not(.lg-kort)", vak));
    });
    alle("#ervaring .org + .sub-block, #opleiding .rows.paneel + .sub-block").forEach((blok) => {
      blok.classList.add("lg-blok");
      terug.push(() => blok.classList.remove("lg-blok"));
      laag(blok, een(".label", blok), [een(".rows", blok)]);
    });
  };

  /* Tabjes bij Over mij. De drie lijsten liggen in dezelfde cel op elkaar, zodat het vlak
     even hoog blijft als je wisselt. Met de pijltjes van het toetsenbord ook te wisselen. */
  const tabjes = () => {
    const over = een("#over-mij .cols-2.paneel");
    if (!over) return;
    over.classList.add("over-tabs");
    const seg = maak("div", "seg", { role: "tablist", "aria-label": "Talen, vaardigheden en tools" }), tabs = [], vakken = [], melden = [];
    // het vlak achter het gekozen tabje: een tweede laag met dezelfde woorden, zie de css
    const boven = maak("div", "seg-boven", { "aria-hidden": "true" });
    let nu = 0, klok = 0;
    const kies = (i, focus) => {
      const wisselt = i !== nu;
      nu = i;
      if (wisselt) {
        clearTimeout(klok); seg.classList.add("wisselt");
        klok = setTimeout(() => seg.classList.remove("wisselt"), 400);
      }
      // de vorige lijst vaagt eerst uit (.1 s) en gaat dan pas dicht
      melden.forEach((meld, j) => meld(i === j, wisselt));
      tabs.forEach((t, j) => { t.setAttribute("aria-selected", String(i === j)); t.tabIndex = i === j ? 0 : -1; });
      vakken.forEach((v, j) => { v.classList.toggle("aan", i === j); v.setAttribute("aria-hidden", String(i !== j)); });
      glij();
      if (focus) tabs[i].focus();
    };
    // waar elk tabje begint en eindigt: vooraf gemeten, zodat een tik niets moet uitrekenen
    let plaats = [];
    const glij = () => {
      if (plaats[nu]) boven.style.clipPath = "inset(4px " + plaats[nu][1] + "px 4px " + plaats[nu][0] + "px round 6px)"; // 6 px: --r-s
    };
    const meetTabs = () => {
      if (!seg.offsetWidth) return;
      tabs.forEach((t, j) => { boven.children[j].dataset.t = t.textContent; });
      const s = seg.getBoundingClientRect();
      plaats = tabs.map((t) => { const r = t.getBoundingClientRect(); return [r.left - s.left, s.right - r.right]; });
      glij();
    };
    const labels = alle(".label", over);
    labels.forEach((label, i) => {
      const lijst = label.nextElementSibling, vak = maak("div", "tab-vak", { role: "tabpanel" });
      const tab = maak("button", "", { type: "button", role: "tab" }), tekst = maak("span");
      lijst.before(vak); vak.append(lijst);
      tab.append(tekst); volgt.push([tekst, label]);
      tab.setAttribute("aria-controls", metId(vak));
      vak.setAttribute("aria-labelledby", metId(tab));
      tab.addEventListener("click", () => kies(i));
      tab.addEventListener("keydown", (e) => {
        const naar = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: labels.length - 1 }[e.key];
        if (naar === undefined) return;
        e.preventDefault();
        kies((naar + labels.length) % labels.length, true);
      });
      melden.push(vindbaar(vak, () => kies(i), 200));
      tabs.push(tab); vakken.push(vak); seg.append(tab); boven.append(maak("span"));
    });
    seg.append(boven);
    labels[0].before(seg);
    kies(0);
    /* Een lijst die de browser verbergt maar doorzoekt (hidden="until-found"), telt niet mee
       voor de hoogte: ze krijgt daarom de hoogte die de drie samen nodig hebben. */
    let breed = 0;
    const meet = () => {
      if (!over.offsetWidth) return;
      vakken.forEach((v) => { v.removeAttribute("hidden"); v.style.containIntrinsicBlockSize = ""; });
      const hoogte = vakken[0].offsetHeight + "px";
      vakken.forEach((v) => { v.style.containIntrinsicBlockSize = hoogte; });
      melden.forEach((meld, j) => meld(j === nu));
      meetTabs();
    };
    const kijk = new ResizeObserver(() => { if (over.offsetWidth !== breed) { breed = over.offsetWidth; meet(); } });
    kijk.observe(over);
    addEventListener("cv-layout", meet);
    if (document.fonts) document.fonts.ready.then(() => { if (vakken[0].isConnected) meet(); });
    terug.push(() => {
      kijk.disconnect(); removeEventListener("cv-layout", meet);
      seg.remove(); vakken.forEach((v) => v.replaceWith(...v.childNodes)); over.classList.remove("over-tabs");
    });
  };

  /* De stroken om te vegen: met het toetsenbord te bereiken, en dan met de pijltjes te
     schuiven. Enkel zolang het stroken zijn, op de pc staan de kaartjes naast elkaar. */
  const stroken = () => alle(".sec .cols-3").forEach((s) => {
    const kop = een("h2, .sub-head > h3", s.closest(".sub-block, .sec"));
    if (!smal.matches) { ["tabindex", "role", "aria-labelledby"].forEach((k) => s.removeAttribute(k)); return; }
    s.tabIndex = 0;
    s.setAttribute("role", "group");
    if (kop) s.setAttribute("aria-labelledby", metId(kop));
  });

  const breekAf = () => {
    terug.splice(0).forEach((f) => f());
    volgt.length = 0;
  };

  const bouw = () => {
    stroken();
    if (smal.matches === klaar) return;
    klaar = smal.matches;
    if (!klaar) { breekAf(); return; }
    rijen(); tabjes(); volg();
  };
  addEventListener("cv-layout", volg); // voor bouw(): de tabjes meten hun woorden pas als die vertaald zijn
  bouw();
  smal.addEventListener("change", bouw);
})();
