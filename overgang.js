/* Van het cv naar de hub of de portfolio en terug (dec 2026, Victors akkoord)
   De nieuwe pagina opent als een eclips vanuit het getal op haar luik (de "12" van de hub,
   de "14" van de portfolio), en dat getal groeit in dezelfde beweging uit tot het getal
   in de titel van die pagina (en terug).
   Dat is een view transition tussen twee pagina's: de browser houdt een beeld van de
   oude pagina vast en toont de nieuwe erdoorheen. De css staat in style.css en in
   hub/style.css (dat ook de portfolio laadt), telkens onder "Van het cv naar de hub".

   Staat als gewoon script in de kop van de drie pagina's (niet defer): pagereveal komt
   net voor het eerste beeld, dus dan moet er al iemand luisteren. Een browser zonder
   ondersteuning (Firefox) opent gewoon de pagina. Niets bij minder beweging, ook niet
   als die in de instellingen van het cv aan staat. */
(function () {
  if (!("onpagereveal" in window)) return;
  var d = document.documentElement, KLUIS = "vvs-overgang", klik = null, kant = null;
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
    if (e.target.closest && e.target.closest("a") && (e.clientX || e.clientY)) klik = [e.clientX, e.clientY];
  }, true);

  addEventListener("pageswap", function (e) {
    if (!e.viewTransition) return;
    if (rustig()) { e.viewTransition.skipTransition(); return; }
    kant = e.activation && e.activation.entry ? map(e.activation.entry.url) : null;
    var el = cijfer(), r = el && el.getBoundingClientRect();
    var punt = r ? [r.left + r.width / 2, r.top + r.height / 2] : klik || [innerWidth / 2, innerHeight / 2];
    if (el) el.style.viewTransitionName = "aantal";
    d.classList.toggle("overgang-dek", webkit);
    try { sessionStorage.setItem(KLUIS, JSON.stringify({ x: punt[0], y: punt[1], n: !!el, van: map(location.href) })); } catch (f) {}
  });

  // terug uit het geheugen van de browser (de knop Terug): de pagina staat er nog zoals
  // ze vertrok, dus eerst opruimen
  addEventListener("pageshow", function (e) { if (e.persisted) opruimen(); });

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
