/* ============================================================
   Victor Van Sande  ·  wat het cv, de hub en de portfolio delen
   ------------------------------------------------------------
   In deze volgorde:
   1. gedeelde hulpjes (window.gedeeld), voor de andere scripts, en de stroken om te vegen
   2. webp die niet laadt
   3. meteen op de plaats van het adres (#sectie)
   4. ingeklapte tekst vindbaar (window.vindbaar)
   5. je gsm draaien
   6. de andere pagina's vooraf ophalen
   7. begrippen: de uitleg bij een onderlijnde vakterm
   8. de overgang tussen de drie pagina's

   Staat als gewoon script in de kop van de drie pagina's (niet defer): de overgang moet
   luisteren voor het eerste beeld, en de andere scripts rekenen erop dat dit er al is.
   ============================================================ */
(function () {
  "use strict";
  var d = document.documentElement;

  /* ---- 1. Gedeelde hulpjes ---- */
  var LIGGEND = "(min-width: 560px) and (max-width: 960px) and (max-height: 500px) and (pointer: coarse)";
  // alles waarvan de tekst met de taal wisselt: vertaalde tekst, en wat een script zelf bouwt
  var VLOEIT = "[data-i18n], [data-en], [data-count], .row-dur, .lint-svg, .lg-kort, .seg button, .fig, .chart, .stage";
  var gedeeld = window.gedeeld = {
    /* De korte versie: smalle schermen, en een gsm die ligt (breed maar laag, met een vinger).
       Dezelfde voorwaarde staat in de drie stylesheets ("Gsm") en in de kop van index.html
       (daar inline, want dat script loopt voor dit): samen aanpassen. */
    LIGGEND: LIGGEND,
    KORT: "(max-width: 700px), " + LIGGEND,
    // WebKit: Safari en elke browser op een iPhone (CriOS, FxiOS, EdgiOS noemen zich geen Chrome)
    webkit: /AppleWebKit/.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent),
    // minder beweging: van het toestel, of gekozen in de instellingen van de site
    geenBeweging: function () { return d.dataset.motion === "reduce" || matchMedia("(prefers-reduced-motion: reduce)").matches; },
    /* Deelbare adressen (dec 2026, Victors akkoord): het adres volgt wat je bekijkt (?lang=en,
       ?filter=app, ?stuk=poster-kokerjuffer), zodat je precies dat kunt doorsturen. null haalt
       het weg. replaceState, geen pushState: de knop Terug van de browser blijft naar de
       vorige pagina gaan. */
    zetAdres: function (naam, waarde) {
      try {
        var u = new URL(location.href);
        if (waarde == null) u.searchParams.delete(naam); else u.searchParams.set(naam, waarde);
        if (u.href !== location.href) history.replaceState(history.state, "", u);
      } catch (e) {}
    },
    /* De zachte taalwissel (27 dec 2026, op Victors iPhone gezien): enkel de tekst in beeld vaagt
       kort uit, wisselt en komt terug (css: .vloeit). Eerst was dit een view transition, maar
       daarin laat Safari de vervaging van glas weg, en dan stonden alle balken en menu's even
       doorschijnend. Tijdens het uitvagen (0,2 s) schuift ook het blokje van de taalkeuze, en
       pas daarna doet de pagina het zware werk. Een klik tijdens het uitvagen telt mee: de
       laatste fn wint. Enkel wat in beeld staat, want elk vervagend stuk is een eigen laag. */
    vloei: (function () {
      var laatste = null;
      return function (fn) {
        if (gedeeld.geenBeweging()) { fn(); return; }
        var loopt = laatste;
        laatste = fn;
        if (loopt) return;
        var els = [].filter.call(document.querySelectorAll(VLOEIT), function (e) {
          var r = e.getBoundingClientRect();
          return r.width && r.bottom > 0 && r.top < innerHeight;
        });
        // enkel de buitenste stukken: de hub onthoudt de html van een vertaald stuk, en zou de
        // klasse van een stuk daarbinnen mee onthouden (en dan bleef het onzichtbaar)
        els = els.filter(function (e) { return !els.some(function (o) { return o !== e && o.contains(e); }); });
        els.forEach(function (e) { e.classList.add("vloeit"); });
        d.offsetWidth; // eerst de overgang, dan pas de nieuwe stand
        els.forEach(function (e) { e.classList.add("uit"); });
        setTimeout(function () {
          var doe = laatste;
          laatste = null;
          doe();
          requestAnimationFrame(function () {
            els.forEach(function (e) { e.classList.remove("uit"); });
            setTimeout(function () { if (!laatste) els.forEach(function (e) { e.classList.remove("vloeit"); }); }, 240);
          });
        }, 320); // het blokje schuift 0,26 s, en begint op een trage gsm tot 60 ms later
      };
    })(),
    /* Op een iPhone telt een tik tijdens het uitglijden van de pagina enkel als "stop met
       scrollen": er volgt geen klik (24 dec 2026, Victors vraag). Een knop die vastzweeft
       ("Naar boven", de balk onderaan) reageert daarom ook op het loslaten van de vinger, als
       die niet verschoof; de klik die daarna eventueel nog volgt, valt weg (preventDefault op
       touchend). Lang indrukken telt niet: dan opent de browser zijn eigen menu bij de link.
       mag(): mag de knop nu reageren? */
    tikMeteen: function (knop, mag) {
      var raak = null;
      knop.addEventListener("touchstart", function (e) { var t = e.touches[0]; raak = [t.clientX, t.clientY, e.timeStamp]; }, { passive: true });
      knop.addEventListener("touchend", function (e) {
        var t = e.changedTouches[0], van = raak;
        raak = null;
        if (!van || (mag && !mag()) || e.timeStamp - van[2] > 500 || Math.hypot(t.clientX - van[0], t.clientY - van[1]) > 12) return;
        e.preventDefault(); knop.click();
      });
    }
  };

  /* Stroken om te vegen (26 dec 2026, Victors vraag): aan de kant waar nog iets staat,
     vervaagt de rand, en die komt helder op naarmate je het einde nadert. Hier enkel hoeveel
     er links en rechts nog is (0 tot 1); het masker staat in style.css en hub/style.css
     ("Vegen") en geldt enkel waar het echt stroken zijn. */
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".sec .cols-3, .wand, .filters").forEach(function (s) {
      var meet = function () {
        var links = s.scrollLeft, rechts = s.scrollWidth - s.clientWidth - links;
        s.style.setProperty("--meer-l", Math.min(1, Math.max(0, links / 48)).toFixed(2));
        s.style.setProperty("--meer-r", Math.min(1, Math.max(0, rechts / 48)).toFixed(2));
      };
      s.addEventListener("scroll", meet, { passive: true });
      if (window.ResizeObserver) {
        var kijk = new ResizeObserver(meet);
        [s].concat([].slice.call(s.children)).forEach(function (e) { kijk.observe(e); });
      } else meet();
    });
  });

  /* ---- 2. Webp die toch niet laadt ----
     (dec 2026, op Victors iPhone gezien: de waaiers toonden een kapot icoon; zo gaat het in de
     Lockdown-modus van iOS en in sommige ingebouwde browsers, die webp weigeren of half
     ondersteunen.) Elke webp staat in een <picture> met een jpg in de img; faalt de webp toch,
     dan vallen de webp-bronnen weg en laadt de jpg. Eén luisteraar in de capture-fase voor de
     hele pagina. */
  addEventListener("error", function (e) {
    var im = e.target;
    if (!(im instanceof HTMLImageElement) || !/\.webp(\?|$)/.test(im.currentSrc || "")) return;
    var p = im.parentElement;
    if (p && p.tagName === "PICTURE") p.querySelectorAll('source[type="image/webp"]').forEach(function (s) { s.remove(); });
    var src = im.getAttribute("src");
    if (src) { im.removeAttribute("src"); im.setAttribute("src", src.replace(/\.webp/, ".jpg")); }
  }, true);

  /* ---- 3. Meteen op de plaats van het adres ----
     Rechtstreeks naar een sectie: de site scrolt zacht, en dan gleed de pagina na het openen
     nog zichtbaar van boven naar beneden. */
  if (location.hash) {
    d.style.scrollBehavior = "auto";
    addEventListener("load", function () { setTimeout(function () { d.style.scrollBehavior = ""; }, 200); });
  }

  /* ---- 4. Ingeklapte tekst vindbaar met "Zoeken op deze pagina" ----
     (24 dec 2026, Victors akkoord.)
     Wat dicht is, krijgt hidden="until-found": de browser doorzoekt het dan toch, en klapt het
     via beforematch open op de plaats van de treffer. Voor schermlezers en het toetsenbord
     blijft het verborgen. Kent de browser dat niet, dan doet dit niets en verbergt de css het
     zoals voorheen. open(): klapt open. Je krijgt een functie terug om te melden of het open
     is; duur is hoelang het dichtglijden duurt (0: meteen). */
  window.vindbaar = function (vouw, open, duur) {
    if (!("onbeforematch" in d)) return function () {};
    var klok = 0;
    vouw.addEventListener("beforematch", function () {
      // zonder glijden: de browser springt meteen naar de treffer, en die moet er dan al staan
      vouw.classList.add("meteen");
      open();
      setTimeout(function () { vouw.classList.remove("meteen"); }, 100);
    });
    return function (isOpen, traag) {
      clearTimeout(klok);
      if (isOpen) vouw.removeAttribute("hidden");
      else if (traag && duur) klok = setTimeout(function () { vouw.setAttribute("hidden", "until-found"); }, duur);
      else vouw.setAttribute("hidden", "until-found");
    };
  };

  /* ---- 5. Je gsm draaien ----
     (24 dec 2026.) Wat je las, blijft in beeld. De browsers doen dat zelf ook,
     maar rekenen voor de scripts de hero en de foto's opnieuw gemeten hebben. Onthouden wordt
     het element op een derde van het scherm, en hoe ver dat al voorbij was. */
  var anker = null, breedte = innerWidth, plan = 0, los = true;
  function onthoud() {
    plan = 0;
    if (innerWidth !== breedte) return;
    var lijn = innerHeight / 3, el = scrollY > 40 && document.elementFromPoint(innerWidth / 2, lijn);
    var r = el && el.closest("main, footer") && el.getBoundingClientRect();
    anker = r && r.height ? { el: el, deel: (lijn - r.top) / r.height } : null;
  }
  function herstel() {
    if (los || !anker || !anker.el.isConnected) return;
    var r = anker.el.getBoundingClientRect();
    if (r.height) scrollBy({ top: r.top + anker.deel * r.height - innerHeight / 3, behavior: "instant" });
  }
  if (matchMedia("(hover: none) and (pointer: coarse)").matches) {
    addEventListener("scroll", function () { if (!plan) plan = setTimeout(onthoud, 120); }, { passive: true });
    addEventListener("touchstart", function () { los = true; }, { passive: true });
    addEventListener("resize", function () {
      if (innerWidth === breedte) return; // enkel de adresbalk
      los = false;
      requestAnimationFrame(function () { requestAnimationFrame(herstel); });
      setTimeout(function () { herstel(); breedte = innerWidth; los = true; onthoud(); }, 350);
    });
  }

  /* ---- 6. De andere twee pagina's alvast ophalen ----
     Zodra deze klaar is, met hun stijl en scripts: Safari kent geen prefetch, een gewone fetch vult dezelfde cache. Niet bij databesparing. */
  addEventListener("load", function () {
    if (navigator.connection && navigator.connection.saveData) return;
    setTimeout(function () {
      var gezien = {};
      document.querySelectorAll("a.luik, .onderbalk a:not([aria-current])").forEach(function (a) {
        var url = a.href.split("#")[0];
        if (gezien[url] || !/^http/.test(url)) return;
        gezien[url] = 1;
        fetch(url, { priority: "low" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
          (t.match(/ (?:href|src)="[^":]+\.(?:css|js)\?v=\d+"/g) || []).forEach(function (x) {
            fetch(new URL(x.split('"')[1], url), { priority: "low" }).catch(function () {});
          });
        }).catch(function () {});
      });
    }, 1200);
  });

  /* ---- 7. Begrippen ----
     (26 dec 2026, Victors vraag.) Een onderlijnde vakterm (.begrip) toont haar uitleg in het
     vakje van aria-controls: bij hover, bij een tik of klik, en met Enter of spatie. Op het cv
     en de portfolio. Eén luisteraar voor de hele pagina, want een taalwissel vervangt de tekst
     en dus ook het woord. Een klik zet het vakje vast tot je ernaast klikt; hover alleen niet.
     Escape sluit het altijd. De css staat in style.css en in portfolio/style.css. */
  (function () {
    var open = null, vast = false, klok = 0;
    function sluit() {
      clearTimeout(klok);
      if (!open) return;
      var vak = open.vak;
      open.woord.setAttribute("aria-expanded", "false");
      open = null; vast = false;
      vak.classList.add("sluit");
      setTimeout(function () { if (!open || open.vak !== vak) { vak.hidden = true; vak.classList.remove("sluit"); } }, gedeeld.geenBeweging() ? 0 : 200);
    }
    function toon(woord) {
      clearTimeout(klok);
      if (open && open.woord === woord) return;
      sluit();
      var vak = document.getElementById(woord.getAttribute("aria-controls"));
      vak.classList.remove("sluit", "boven");
      vak.hidden = false;
      // onder het woord (bij een woord over twee regels onder het laatste stuk), of erboven als
      // het anders onder de rand of achter de balk van een gsm valt. De menubalk heet op het cv
      // .nav en elders header.balk, de balk onderaan nav.balk en .onderbalk.
      var ouder = vak.offsetParent.getBoundingClientRect(), stukken = woord.getClientRects();
      var w = stukken[stukken.length - 1], top = stukken[0].top;
      var hoog = function (sel) { var e = document.querySelector(sel); return e ? e.offsetHeight : 0; };
      var x = Math.max(0, Math.min(w.left - ouder.left - 20, ouder.width - vak.offsetWidth));
      var boven = w.bottom + vak.offsetHeight > innerHeight - hoog("nav.balk, .onderbalk") - 8 && top - vak.offsetHeight > hoog(".nav, header.balk");
      vak.classList.toggle("boven", boven);
      vak.style.setProperty("--x", x + "px");
      vak.style.setProperty("--y", (boven ? top - vak.offsetHeight - 2 : w.bottom + 2) - ouder.top + "px");
      vak.style.setProperty("--wx", Math.max(0, w.left - ouder.left - x) + "px");
      vak.style.setProperty("--wb", w.width + "px");
      woord.setAttribute("aria-expanded", "true");
      open = { woord: woord, vak: vak };
    }
    function bij(el) { return el && el.closest ? el.closest(".begrip, .begrip-vak") : null; }
    document.addEventListener("DOMContentLoaded", function () {
      if (!document.querySelector(".begrip")) return;
      document.addEventListener("pointerover", function (e) {
        if (e.pointerType !== "mouse") return;
        var el = bij(e.target);
        clearTimeout(klok);
        if (el && el.matches(".begrip")) klok = setTimeout(function () { toon(el); }, 120);
        else if (!el && open && !vast) klok = setTimeout(sluit, 220);
      });
      document.addEventListener("click", function (e) {
        var el = bij(e.target);
        if (!el) return sluit();
        if (!el.matches(".begrip")) return;
        if (vast && open.woord === el) return sluit();
        toon(el);
        vast = true;
      }, true);
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") return sluit();
        if ((e.key !== "Enter" && e.key !== " ") || !e.target.matches(".begrip")) return;
        e.preventDefault();
        e.target.click();
      });
      // wie met Tab verdergaat dan de bron, laat het vakje achter zich
      document.addEventListener("focusin", function (e) { if (open && vast && !bij(e.target)) sluit(); });
      addEventListener("resize", sluit);
      addEventListener("cv-layout", sluit);
      document.addEventListener("hub-taal", sluit);
    });
  })();

  /* ---- 8. De overgang tussen de drie pagina's ----
     (dec 2026, Victors akkoord.) De nieuwe pagina opent als een eclips vanuit het getal op haar
     luik (de "13" van de hub, de "14" van de portfolio), en dat getal groeit in dezelfde
     beweging uit tot het getal in de titel van die pagina (en terug). Dat is een view transition
     tussen twee pagina's: de browser houdt een beeld van de oude pagina vast en toont de nieuwe
     erdoorheen. De css staat in style.css en in hub/style.css (dat ook de portfolio laadt),
     telkens onder "Van het cv naar de hub". Een browser zonder ondersteuning (Firefox) opent
     gewoon de pagina. Niets bij minder beweging.

     Op gsm bij elke tik op een link, ook in de balk onderaan: dan opent de eclips vanuit die
     knop, zonder het getal, want dat vloog door het beeld (25 dec 2026, Victors vraag). Wie met
     een veeg teruggaat, ziet enkel de beweging van het toestel zelf. */
  if (!("onpagereveal" in window)) return;
  var KLUIS = "vvs-overgang", klik = null, kant = null, luik = false, tik = false;
  var gsm = matchMedia(gedeeld.KORT);

  // .overgang-dek: zoals bij de wissel licht/donker laat WebKit de vervaging van glas weg in het beeld
  function opruimen() {
    var el = cijfer(true);
    if (el) el.style.viewTransitionName = "";
    d.classList.remove("overgang", "overgang-dek");
    d.style.scrollBehavior = "";
  }
  function map(url) { try { return new URL(url, location.href).pathname.replace(/index\.html$/, ""); } catch (f) { return ""; } }
  // het getal dat meereist; enkel als het in beeld staat, anders komt het van ver aangevlogen.
  // Op het cv staan er twee: dat van het luik naar de andere pagina (kant, een pad)
  function cijfer(altijd) {
    var el = document.querySelector(".titel-aantal");
    if (!el) document.querySelectorAll("a.luik").forEach(function (a) {
      if (map(a.href) === kant) el = a.querySelector(".luik-n");
    });
    if (!el || altijd) return el;
    var r = el.getBoundingClientRect();
    return r.width && r.top > 40 && r.bottom < innerHeight ? el : null;
  }

  addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (!a) return;
    tik = true;
    luik = a.classList.contains("luik");
    if (e.clientX || e.clientY) klik = [e.clientX, e.clientY];
  }, true);

  addEventListener("pageswap", function (e) {
    if (!e.viewTransition) return;
    if (gedeeld.geenBeweging() || (gsm.matches && !tik)) { e.viewTransition.skipTransition(); return; }
    kant = e.activation && e.activation.entry ? map(e.activation.entry.url) : null;
    var el = gsm.matches && !luik ? null : cijfer(), r = el && el.getBoundingClientRect();
    var punt = r ? [r.left + r.width / 2, r.top + r.height / 2] : klik || [innerWidth / 2, innerHeight / 2];
    if (el) el.style.viewTransitionName = "aantal";
    d.classList.toggle("overgang-dek", gedeeld.webkit);
    try { sessionStorage.setItem(KLUIS, JSON.stringify({ x: punt[0], y: punt[1], n: !!el, van: map(location.href) })); } catch (f) {}
  });

  // terug uit het geheugen van de browser (de knop Terug): de pagina staat er nog zoals
  // ze vertrok, dus eerst opruimen
  addEventListener("pageshow", function (e) { if (e.persisted) { luik = tik = false; opruimen(); } });

  addEventListener("pagereveal", function (e) {
    var t = e.viewTransition;
    if (!t) return;
    if (gedeeld.geenBeweging()) { t.skipTransition(); return; }
    var van = null;
    try { van = JSON.parse(sessionStorage.getItem(KLUIS)); sessionStorage.removeItem(KLUIS); } catch (f) {}
    van = van || { x: innerWidth / 2, y: innerHeight / 2 };
    kant = van.van;
    d.style.setProperty("--vx", van.x.toFixed(1) + "px");
    d.style.setProperty("--vy", van.y.toFixed(1) + "px");
    d.classList.add("overgang");
    d.classList.toggle("overgang-dek", gedeeld.webkit);
    /* "Terug naar mijn cv" leidt naar #portfolio. De site scrolt zacht (scroll-behavior),
       en dan zag je haar in de open cirkel van boven naar Portfolio glijden: hier meteen */
    var doel = location.hash && document.getElementById(location.hash.slice(1));
    if (doel && !scrollY) { d.style.scrollBehavior = "auto"; doel.scrollIntoView(); }
    var el = van.n && cijfer();
    if (el) el.style.viewTransitionName = "aantal";
    t.ready.then(function () {
      // dezelfde zachte S als de wissel licht/donker (main.js bij modeBtn): de oppervlakte
      // van de cirkel groeit gelijkmatig, de straal is dus de wortel daarvan
      var rand = 140, stops = [];
      var straal = Math.hypot(Math.max(van.x, innerWidth - van.x), Math.max(van.y, innerHeight - van.y));
      for (var i = 0; i <= 24; i++) stops.push(((straal + rand) * Math.sqrt((1 - Math.cos(Math.PI * i / 24)) / 2) - rand).toFixed(1) + "px");
      d.animate({ "--vr": stops }, { duration: 850, easing: "linear", fill: "both", pseudoElement: "::view-transition-new(root)" });
    }).catch(function () {});
    t.finished.then(opruimen, opruimen);
  });
})();
