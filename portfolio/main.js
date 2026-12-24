/* Portfolio · Victor Van Sande (dec 2026)
   Het venster met de voorproef, de deelbare adressen (?stuk=...) en de showreel. De
   taal, licht en donker, "Naar boven" en de voettekst komen uit hub/main.js, dat voor
   dit bestand laadt en bij een taalwissel het event "hub-taal" stuurt. */
(() => {
  "use strict";
  const d = document.documentElement;
  const script = document.currentScript;
  const en = () => d.lang === "en";
  const rustig = () => d.dataset.motion === "reduce" || matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Het adres volgt het stuk dat open staat, zodat je precies dat stuk kunt doorsturen.
     Ook reel.js gebruikt dit. */
  const zetAdres = window.zetAdres = (naam, waarde) => {
    try {
      const u = new URL(location.href);
      if (waarde === null) u.searchParams.delete(naam); else u.searchParams.set(naam, waarde);
      if (u.href !== location.href) history.replaceState(history.state, "", u);
    } catch (e) {}
  };

  /* ---- Het venster ----
     Een document opende vroeger rechtstreeks de PDF, en een browser haalt die dan meteen
     op: vijf megabyte voor wie enkel even wou kijken. Daarom eerst de eerste pagina's als
     jpg; pas de knop onderaan haalt het hele bestand. Een beeld staat er op volle breedte. */
  const v = document.querySelector(".venster");
  const soort = v.querySelector(".v-soort"), naam = v.querySelector(".v-naam"), blad = v.querySelector(".v-blad"), zin = v.querySelector(".v-zin");
  const voet = v.querySelector(".v-voet"), uitleg = voet.querySelector("p"), knop = voet.querySelector(".knop");
  let huidig = null;

  // megabytes met één cijfer na de komma, in de schrijfwijze van de taal: 5,7 of 5.7
  const inMb = (b) => (b / 1048576).toLocaleString(en() ? "en" : "nl", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " MB";

  // alles met tekst, ook opnieuw na een taalwissel
  const teksten = () => {
    if (!huidig) return;
    const { paginas, voorproef, bytes } = huidig.dataset, stuk = huidig.closest(".stuk");
    naam.textContent = huidig.textContent;
    // wat het is en voor welk vak: op gsm staat die zin niet in de lijst, enkel hier
    const over = stuk.querySelector(".zin");
    zin.textContent = over ? over.textContent : "";
    soort.textContent = paginas ? (en() ? "Preview" : "Voorproef") : (en() ? "Full image" : "Volledig beeld");
    // wie via een gedeelde link binnenkomt, ziet enkel het venster: het label staat er dus ook
    const groep = stuk.querySelector(".groep");
    if (groep) soort.append(groep.cloneNode(true));
    voet.hidden = !paginas;
    if (paginas) {
      const heel = +voorproef >= +paginas;
      uitleg.textContent = en()
        ? (heel ? `You are seeing all ${paginas} pages here, at reduced resolution.` : `You are seeing the first ${voorproef} of ${paginas} pages here, at reduced resolution.`)
        : (heel ? `Je ziet hier alle ${paginas} pagina’s, in verlaagde resolutie.` : `Je ziet hier de eerste ${voorproef} van ${paginas} pagina’s, in verlaagde resolutie.`);
      knop.textContent = (en() ? "Download the full document" : "Download het volledige document") + ` (${inMb(+bytes)})`;
    }
    blad.querySelectorAll("img").forEach((im, i) => {
      im.alt = paginas ? (en() ? "Page " : "Pagina ") + (i + 1) : stuk.querySelector(".stuk-beeld img").alt;
    });
  };

  const open = (link) => {
    huidig = link;
    const pad = link.getAttribute("href"), n = +link.dataset.voorproef || 0;
    blad.textContent = "";
    const zet = (src, lui) => { const im = document.createElement("img"); if (lui) im.loading = "lazy"; im.src = src; blad.append(im); return im; };
    if (n) {
      for (let i = 1; i <= n; i++) zet(`../assets/docs/voorproef/${link.dataset.stuk}-${i}.jpg`, i > 1);
      knop.href = pad; knop.setAttribute("download", "");
    } else {
      const bron = link.closest(".stuk").querySelector(".stuk-beeld img"), im = zet(pad);
      // de maten vooraf, zodat het venster niet verspringt als het beeld binnenkomt
      im.width = bron.getAttribute("width"); im.height = bron.getAttribute("height");
    }
    teksten();
    v.classList.remove("sluit");
    v.showModal();
    blad.scrollTop = 0;
    d.classList.add("venster-open");
    zetAdres("stuk", link.dataset.stuk);
  };
  const dicht = () => {
    if (!v.open || v.classList.contains("sluit")) return;
    if (rustig()) { v.close(); return; }
    v.classList.add("sluit");
    setTimeout(() => v.close(), 200);
  };
  v.querySelector(".v-x").addEventListener("click", dicht);
  v.addEventListener("cancel", (e) => { e.preventDefault(); dicht(); });
  v.addEventListener("click", (e) => { if (e.target === v) dicht(); });
  v.addEventListener("close", () => {
    v.classList.remove("sluit");
    d.classList.remove("venster-open");
    blad.textContent = "";
    zetAdres("stuk", null);
    if (huidig) huidig.focus({ preventScroll: true });
    huidig = null;
  });
  document.addEventListener("hub-taal", teksten);

  /* ---- De showreel ----
     reel.js komt pas binnen als iemand hem opent: wie hem niet bekijkt, laadt hem niet.
     Lukt het laden niet, dan toont het venster gewoon het beeld. */
  let bezig = null;
  const reel = () => bezig || (bezig = new Promise((klaar, fout) => {
    const s = document.createElement("script");
    s.src = script.dataset.reel;
    s.onload = klaar;
    s.onerror = () => { bezig = null; s.remove(); fout(); };
    document.head.append(s);
  }));

  const toon = (link) => {
    if (link.dataset.stuk !== "showreel") { open(link); return; }
    reel().then(() => window.__reel.open()).catch(() => open(link));
  };
  const links = [...document.querySelectorAll("a[data-stuk]")];
  links.forEach((a) => a.addEventListener("click", (e) => {
    // ctrl, cmd, shift en de middelste muisknop openen zoals gewoonlijk een nieuw tabblad
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    toon(a);
  }));

  /* Doel, aanpak en resultaat van een case staan op gsm achter een tik. */
  const kort = matchMedia("(max-width: 700px), (min-width: 560px) and (max-width: 960px) and (max-height: 500px) and (pointer: coarse)");
  document.querySelectorAll(".case-knop").forEach((k) => {
    const geval = k.closest(".case"), open = () => geval.classList.contains("open");
    const zet = (o) => { geval.classList.toggle("open", o); k.setAttribute("aria-expanded", String(o)); };
    const meld = window.vindbaar ? window.vindbaar(geval.querySelector(".vouw"), () => zet(true), 320) : () => {}; // te vinden met zoeken op de pagina (../overgang.js)
    const vorm = () => meld(!kort.matches || open());
    vorm();
    kort.addEventListener("change", vorm);
    k.addEventListener("click", () => { const o = !open(); meld(o, true); zet(o); });
  });

  /* Een gedeelde link (?stuk=poster-kokerjuffer) opent dat stuk meteen. De pagina staat
     dan al bij het stuk, zodat je na het sluiten verder kunt kijken. Onbekende naam:
     gewoon de pagina. */
  let gevraagd = null;
  try { gevraagd = new URLSearchParams(location.search).get("stuk"); } catch (e) {}
  if (gevraagd !== null) {
    const a = links.find((l) => l.dataset.stuk === gevraagd);
    if (!a) zetAdres("stuk", null);
    else {
      a.closest(".stuk").scrollIntoView({ block: "center", behavior: "instant" });
      a.focus({ preventScroll: true });
      toon(a);
    }
  }
})();
