/* Wat het cv, de hub en de portfolio delen. Eerst vier kleine dingen (meteen op de plaats van
   het adres, ingeklapte tekst vindbaar, je gsm draaien, de andere pagina's vooraf ophalen),
   daarna de overgang ertussen:

   Van het cv naar de hub of de portfolio en terug (dec 2026, Victors akkoord)
   De nieuwe pagina opent als een eclips vanuit het getal op haar luik (de "13" van de hub,
   de "14" van de portfolio), en dat getal groeit in dezelfde beweging uit tot het getal
   in de titel van die pagina (en terug).
   Dat is een view transition tussen twee pagina's: de browser houdt een beeld van de
   oude pagina vast en toont de nieuwe erdoorheen. De css staat in style.css en in
   hub/style.css (dat ook de portfolio laadt), telkens onder "Van het cv naar de hub".

   Staat als gewoon script in de kop van de drie pagina's (niet defer): pagereveal komt
   net voor het eerste beeld, dus dan moet er al iemand luisteren. Een browser zonder
   ondersteuning (Firefox) opent gewoon de pagina. Niets bij minder beweging, ook niet
   als die in de instellingen van het cv aan staat.

   Op gsm bij elke tik op een link, ook in de balk onderaan: dan opent de eclips vanuit die
   knop, zonder het getal, want dat vloog door het beeld (25 dec 2026, Victors vraag; een dag
   lang wisselde de balk meteen). Wie met een veeg teruggaat, ziet enkel de beweging van het
   toestel zelf. */
(function () {
  var d = document.documentElement;
  // rechtstreeks naar een sectie: meteen op haar plaats. De site scrolt zacht, en dan gleed de
  // pagina na het openen nog zichtbaar van boven naar beneden
  if (location.hash) {
    d.style.scrollBehavior = "auto";
    addEventListener("load", function () { setTimeout(function () { d.style.scrollBehavior = ""; }, 200); });
  }
  /* Ingeklapte tekst vindbaar met "Zoeken op deze pagina" (24 dec 2026, Victors akkoord).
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

  /* Je gsm draaien (24 dec 2026): wat je las, blijft in beeld. De browsers doen dat zelf ook,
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

  /* De andere twee pagina's alvast ophalen zodra deze klaar is, met hun stijl en scripts:
     Safari kent geen prefetch, een gewone fetch vult dezelfde cache. Niet bij databesparing. */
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

  if (!("onpagereveal" in window)) return;
  var KLUIS = "vvs-overgang", klik = null, kant = null, luik = false, tik = false;
  var gsm = matchMedia("(max-width: 700px), (min-width: 560px) and (max-width: 960px) and (max-height: 500px) and (pointer: coarse)");
  // zoals bij de wissel licht/donker: WebKit laat de vervaging van glas weg in het beeld
  var webkit = /AppleWebKit/.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent);

  function rustig() { return d.dataset.motion === "reduce" || matchMedia("(prefers-reduced-motion: reduce)").matches; }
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
    if (rustig() || (gsm.matches && !tik)) { e.viewTransition.skipTransition(); return; }
    kant = e.activation && e.activation.entry ? map(e.activation.entry.url) : null;
    var el = gsm.matches && !luik ? null : cijfer(), r = el && el.getBoundingClientRect();
    var punt = r ? [r.left + r.width / 2, r.top + r.height / 2] : klik || [innerWidth / 2, innerHeight / 2];
    if (el) el.style.viewTransitionName = "aantal";
    d.classList.toggle("overgang-dek", webkit);
    try { sessionStorage.setItem(KLUIS, JSON.stringify({ x: punt[0], y: punt[1], n: !!el, van: map(location.href) })); } catch (f) {}
  });

  // terug uit het geheugen van de browser (de knop Terug): de pagina staat er nog zoals
  // ze vertrok, dus eerst opruimen
  addEventListener("pageshow", function (e) { if (e.persisted) { luik = tik = false; opruimen(); } });

  addEventListener("pagereveal", function (e) {
    var t = e.viewTransition;
    if (!t) return;
    if (rustig()) { t.skipTransition(); return; }
    var van = null;
    try { van = JSON.parse(sessionStorage.getItem(KLUIS)); sessionStorage.removeItem(KLUIS); } catch (f) {}
    van = van || { x: innerWidth / 2, y: innerHeight / 2 };
    kant = van.van;
    d.style.setProperty("--vx", van.x.toFixed(1) + "px");
    d.style.setProperty("--vy", van.y.toFixed(1) + "px");
    d.classList.add("overgang");
    d.classList.toggle("overgang-dek", webkit);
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
