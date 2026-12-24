/* Projecten · Victor Van Sande
   De taal (NL en EN), licht en donker, de gsm-weergave, de filters en de inhoud.
   Het Nederlands staat in de html; het Engels in data-en (tekst, ook van <title>),
   data-en-alt (beschrijving van een beeld), data-en-aria (label voor schermlezers) en
   data-en-href (een ander bestand, zoals de Engelse PDF).
   Ook portfolio/index.html laadt dit bestand (dec 2026): wat enkel op de hub bestaat
   (filters, gsm-venster), moet dus kunnen ontbreken. */
(function () {
  'use strict';
  var d = document.documentElement;
  // minder beweging: van het toestel, of gekozen in de instellingen van het cv
  function rustig() { return d.dataset.motion === 'reduce' || matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function overgang(fn) { if (!rustig() && 'startViewTransition' in document) document.startViewTransition(fn); else fn(); }
  // het adres volgt de taal en de filter, zodat je precies die weergave kunt doorsturen
  function zetAdres(naam, waarde) {
    try {
      var u = new URL(location.href);
      if (waarde === null) u.searchParams.delete(naam); else u.searchParams.set(naam, waarde);
      if (u.href !== location.href) history.replaceState(history.state, '', u);
    } catch (e) {}
  }

  /* ---------- Taal ---------- */
  var taal = 'nl';

  function zetTaal(l) {
    taal = l;
    d.lang = l;
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (!el.hasAttribute('data-nl')) el.setAttribute('data-nl', el.innerHTML);
      el.innerHTML = l === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-nl');
    });
    document.querySelectorAll('[data-en-alt]').forEach(function (el) {
      if (!el.hasAttribute('data-nl-alt')) el.setAttribute('data-nl-alt', el.alt);
      el.alt = l === 'en' ? el.getAttribute('data-en-alt') : el.getAttribute('data-nl-alt');
    });
    document.querySelectorAll('[data-en-aria]').forEach(function (el) {
      if (!el.hasAttribute('data-nl-aria')) el.setAttribute('data-nl-aria', el.getAttribute('aria-label'));
      el.setAttribute('aria-label', l === 'en' ? el.getAttribute('data-en-aria') : el.getAttribute('data-nl-aria'));
    });
    document.querySelectorAll('[data-en-href]').forEach(function (el) {
      if (!el.hasAttribute('data-nl-href')) el.setAttribute('data-nl-href', el.getAttribute('href'));
      el.setAttribute('href', l === 'en' ? el.getAttribute('data-en-href') : el.getAttribute('data-nl-href'));
    });
    document.querySelectorAll('.taal [data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === l));
    });
  }

  // data-en bevat een pijltje in een span: de Engelse tekst van het adres "Op deze site"
  // krijgt dat pijltje er hier bij, zodat het in beide talen staat.
  document.querySelectorAll('.k-adres[data-en]').forEach(function (el) {
    var pijl = el.querySelector('.k-pijl');
    if (pijl) el.setAttribute('data-en', el.getAttribute('data-en') + pijl.outerHTML);
  });

  if (d.getAttribute('data-lang-start') === 'en') zetTaal('en');

  document.querySelectorAll('.taal [data-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.dataset.lang;
      if (l === taal) return;
      try { localStorage.setItem('cv-lang', l); } catch (e) {}
      zetAdres('lang', l === 'en' ? 'en' : null);
      overgang(function () { zetTaal(l); meldFilter(); document.dispatchEvent(new Event('hub-taal')); });
    });
  });

  /* ---------- Licht en donker ---------- */
  var modusKnop = document.querySelector('.modus');
  var smalScherm = matchMedia('(max-width: 700px), (min-width: 560px) and (max-width: 960px) and (max-height: 500px) and (pointer: coarse)');
  var themaKleur = document.querySelector('meta[name="theme-color"]');
  function zetThemaKleur() {
    // de grond van de pagina zelf: de hub en de portfolio hebben elk hun eigen palet
    if (themaKleur) themaKleur.content = getComputedStyle(d).getPropertyValue('--bg').trim();
    legStroken();
  }
  /* Safari op de iPhone kleurt de strook achter het uur en die onder de balk met een staal van
     wat daar vast staat. Zoals op het cv (main.js daar, bij zetRand): een onzichtbaar strookje
     met de tint van het glas, zodat die randen bij het wisselen tussen de pagina's niet van
     kleur verspringen (24 dec 2026). Telkens een nieuw element, want enkel dan kijkt Safari
     opnieuw. Hier niet te testen. */
  var appel = /AppleWebKit/.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent) && navigator.maxTouchPoints > 0;
  function legStroken() {
    if (!appel) return;
    document.querySelectorAll('.safari-strook').forEach(function (s) { s.remove(); });
    var cs = getComputedStyle(d), hex = cs.getPropertyValue('--bg').trim(), glas = cs.getPropertyValue('--glas');
    if (!/^#[0-9a-f]{6}$/i.test(hex)) return;
    var maal = function (n) { return parseFloat((new RegExp(n + '\\(([\\d.]+)').exec(glas) || [0, 1])[1]); };
    var knip = function (v) { return Math.min(1, Math.max(0, v)); };
    var p = [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16) / 255; });
    var grijs = 0.213 * p[0] + 0.715 * p[1] + 0.072 * p[2];
    var door = p.map(function (v) { return knip(knip((knip(grijs + (v - grijs) * maal('saturate')) - 0.5) * maal('contrast') + 0.5) * maal('brightness')); });
    [['boven', 0.41], ['onder', 0.58]].forEach(function (s) { // de tint van .balk en .onderbalk
      if (s[0] === 'onder' && !smalScherm.matches) return;
      var el = document.createElement('div');
      el.className = 'safari-strook ' + s[0];
      el.setAttribute('aria-hidden', 'true');
      el.style.backgroundColor = 'rgb(' + p.map(function (v, i) { return Math.round(255 * (s[1] * v + (1 - s[1]) * door[i])); }).join(', ') + ')';
      document.body.appendChild(el);
    });
  }
  smalScherm.addEventListener('change', legStroken);
  zetThemaKleur();
  modusKnop.addEventListener('click', function () {
    var nieuw = d.getAttribute('data-mode') === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('cv-modus', nieuw); } catch (e) {}
    overgang(function () { d.setAttribute('data-mode', nieuw); zetThemaKleur(); });
  });

  /* ---------- Gsm-weergave ----------
     Kaarten met data-gsm zijn apps die voor de gsm gemaakt zijn. Op een computer
     (een muis en een breed venster) opent hun link een venster met de app live in
     een gsm; op een gsm of tablet opent de link gewoon de site. Ctrl-, cmd- en
     middelklik blijven een nieuw tabblad openen. */
  var venster = document.querySelector('.gsm-venster');
  var computer = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)');
  if (venster && venster.showModal) {
    var toestel = venster.querySelector('.gv-toestel');
    var live = venster.querySelector('.gsm-live');
    var frame = venster.querySelector('.gv-frame');
    var vTitel = venster.querySelector('.gv-titel');
    var vNieuw = venster.querySelector('.gv-nieuw');
    var vQr = venster.querySelector('.gv-qr img');
    var vSluit = venster.querySelector('.gv-sluit');
    var huidige = null;

    function schaal() {
      // ware grootte waar het kan; anders krimpt de gsm tot hij in de hoogte past
      var s = Math.min(1, (innerHeight - 48) / 868);
      toestel.style.setProperty('--s', Math.max(.5, s).toFixed(3));
    }
    function zetTitel() {
      if (!huidige) return;
      var naam = huidige.querySelector('.k-link').textContent;
      vTitel.textContent = naam;
      frame.title = naam;
      vQr.alt = (taal === 'en' ? 'QR code to open ' : 'QR-code om ') + naam + (taal === 'en' ? ' on your phone' : ' op je gsm te openen');
    }
    function open(kaart) {
      huidige = kaart;
      var url = kaart.dataset.gsm;
      var kader = kaart.querySelector('.gsm');
      var st = getComputedStyle(kader);
      ['sb', 'sb-d', 'sbt-d'].forEach(function (k) {
        var w = st.getPropertyValue('--' + k).trim();
        if (k === 'sb') live.style.setProperty('--sb-l', w || '#fff');
        else if (w) live.style.setProperty('--' + k, w); else live.style.removeProperty('--' + k);
      });
      venster.style.setProperty('--acc', getComputedStyle(kaart).getPropertyValue('--acc'));
      vNieuw.href = url;
      vQr.src = 'assets/qr-' + kaart.dataset.qr + '.svg';
      zetTitel();
      live.classList.remove('geladen');
      frame.onload = function () { if (frame.src && frame.src !== 'about:blank') live.classList.add('geladen'); };
      frame.src = url;
      schaal();
      venster.classList.remove('sluit');
      venster.showModal();
      vTitel.focus();
    }
    function dicht() {
      if (!venster.open || venster.classList.contains('sluit')) return;
      var weg = function () {
        venster.classList.remove('sluit');
        venster.close();
        frame.removeAttribute('src'); // stopt de app (en een camera die openstaat)
        live.classList.remove('geladen');
        if (huidige) huidige.querySelector('.k-link').focus({ preventScroll: true });
        huidige = null;
      };
      if (rustig()) return weg();
      venster.classList.add('sluit');
      setTimeout(weg, 220);
    }

    document.querySelectorAll('.kaart[data-gsm] .k-link').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (!computer.matches || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        open(a.closest('.kaart'));
      });
    });
    vSluit.addEventListener('click', dicht);
    venster.addEventListener('cancel', function (e) { e.preventDefault(); dicht(); });
    // een klik naast de gsm en het tekstvak sluit het venster
    venster.addEventListener('click', function (e) {
      if (e.target === venster || e.target.classList.contains('gv-in')) dicht();
    });
    addEventListener('resize', function () { if (venster.open) schaal(); });
    document.addEventListener('hub-taal', zetTitel);
  }

  /* ---------- Filters ---------- */
  var knoppen = document.querySelectorAll('.filters [data-filter]');
  var kaarten = document.querySelectorAll('.raster .kaart');
  var status = document.getElementById('filter-status');
  var actief = 'alles';

  function meldFilter() {
    if (!status) return;
    var n = 0;
    kaarten.forEach(function (k) { if (!k.hidden) n++; });
    status.textContent = taal === 'en'
      ? n + (n === 1 ? ' project shown' : ' projects shown')
      : n + (n === 1 ? ' project getoond' : ' projecten getoond');
  }

  /* Volle rijen (24 dec 2026): de eerste kaarten staan groot, per twee, de rest per drie. Zoveel
     grote als nodig om nergens een gat te laten, bij elk aantal: 13 is 4 groot en 9 klein, een
     filter met 2 is 2 groot, een met 3 is één rij van drie. .sluit is voor tussen 761 en 900 px,
     waar alles per twee staat (style.css, "Raster van kaarten"). */
  function verdeel() {
    var zicht = Array.prototype.filter.call(kaarten, function (k) { return !k.hidden; }), n = zicht.length;
    var groot = n % 3 === 1 ? 4 : n % 3 === 2 ? 2 : n > 9 ? 6 : 0;
    zicht.forEach(function (k, i) {
      k.classList.toggle('groot', i < groot);
      k.classList.toggle('sluit', n % 2 === 1 && i === n - 1);
    });
  }
  if (kaarten.length) verdeel();

  function filter(f) {
    actief = f;
    var i = 0;
    kaarten.forEach(function (k) {
      var past = f === 'alles' || (' ' + k.dataset.cat + ' ').indexOf(' ' + f + ' ') > -1;
      k.hidden = !past;
      k.classList.remove('in');
      if (past) {
        k.style.setProperty('--i', i++);
        void k.offsetWidth; // de animatie opnieuw laten starten
        k.classList.add('in');
      }
    });
    verdeel();
    knoppen.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === f)); });
    inhoud.forEach(function (a) {
      var k = document.querySelector(a.getAttribute('href'));
      a.parentNode.classList.toggle('uit', !!k && k.hidden);
    });
    if (inhoudNav) inhoudNav.classList.toggle('gefilterd', f !== 'alles');
    meldFilter();
  }

  /* Inhoud: een project dat buiten de filter valt, is verborgen; een klik erop zet
     de filter eerst terug op Alles, zodat de sprong altijd een kaart vindt. */
  var inhoud = document.querySelectorAll('.inhoud a');
  var inhoudNav = document.querySelector('.inhoud');
  inhoud.forEach(function (a) {
    a.addEventListener('click', function () {
      var k = document.querySelector(a.getAttribute('href'));
      if (!k || !k.hidden) return;
      filter('alles'); zetAdres('filter', null);
      kaarten.forEach(function (x) { x.classList.remove('in'); }); // schuift de kaart nog in, dan komt de sprong 14 px te laag uit
    });
  });

  knoppen.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.filter === actief) return;
      filter(b.dataset.filter);
      zetAdres('filter', b.dataset.filter === 'alles' ? null : b.dataset.filter);
    });
  });
  /* ---------- Kortere versie op gsm ----------
     Tot 700 px is elke kaart een rij met het beeld klein, de soort en de titel; de uitleg en
     de link klappen open na een tik (24 dec 2026, dezelfde lagen als op het cv, gsm.js daar).
     Er staan twee links per kaart, de titel en de actie onderaan ("Open de app"), en telkens
     draagt er één het adres: op gsm de actie, want daar opent de titel de rij. Een <a> zonder
     href is geen link, ook niet voor het toetsenbord en schermlezers. Boven 700 px tellen de
     knop en de omhulsels niet mee (style.css). Zonder dit script is de hele rij een link. */
  var smal = smalScherm, gebouwd = false, melden = [];
  function el(naam, klasse) { var e = document.createElement(naam); e.className = klasse; return e; }
  function bouwRijen() {
    gebouwd = true;
    kaarten.forEach(function (k) {
      var titel = k.querySelector('.k-titel'), adres = k.querySelector('.k-adres');
      var uitleg = k.querySelector('.k-uitleg'), voet = k.querySelector('.k-voet');
      var knop = el('button', 'k-knop'), vouw = el('div', 'vouw'), binnen = document.createElement('div'), actie = el('a', 'k-open');
      titel.id = k.id + '-titel'; vouw.id = k.id + '-uitleg'; actie.id = k.id + '-open';
      knop.type = 'button';
      knop.setAttribute('aria-expanded', 'false');
      knop.setAttribute('aria-labelledby', titel.id);
      knop.setAttribute('aria-controls', vouw.id);
      actie.setAttribute('aria-labelledby', actie.id + ' ' + titel.id); // "Open de app Orbit"
      adres.before(actie); actie.append(adres);
      uitleg.before(vouw); vouw.append(binnen); binnen.append(uitleg, voet);
      k.prepend(knop);
      k.classList.add('rij');
      function zet(open) { k.classList.toggle('open', open); knop.setAttribute('aria-expanded', String(open)); }
      var meld = window.vindbaar ? window.vindbaar(vouw, function () { zet(true); }, 320) : function () {}; // te vinden met zoeken op de pagina (../overgang.js)
      melden.push(function () { meld(!smal.matches || k.classList.contains('open')); });
      knop.addEventListener('click', function () { var open = !k.classList.contains('open'); meld(open, true); zet(open); });
    });
  }
  function vormRijen() {
    if (smal.matches && !gebouwd) bouwRijen();
    if (!gebouwd) return;
    melden.forEach(function (f) { f(); });
    kaarten.forEach(function (k) {
      var titel = k.querySelector('.k-link'), actie = k.querySelector('.k-open');
      var van = smal.matches ? titel : actie, naar = smal.matches ? actie : titel;
      if (!van.hasAttribute('href')) return;
      naar.setAttribute('href', van.getAttribute('href'));
      van.removeAttribute('href');
    });
  }
  if (kaarten.length) { vormRijen(); smal.addEventListener('change', vormRijen); }

  /* Een gedeelde link met ?filter=evenement (of app, gsm, jeugdwerk, werk) opent meteen
     met die filter (dec 2026). Een onbekende naam toont gewoon alles. */
  var gevraagd = /[?&]filter=([\w-]+)/.exec(location.search);
  if (gevraagd && gevraagd[1] !== 'alles') {
    var bestaat = Array.prototype.some.call(knoppen, function (b) { return b.dataset.filter === gevraagd[1]; });
    if (bestaat) filter(gevraagd[1]); else zetAdres('filter', null);
  }

  /* ---------- Laatst bijgewerkt ----------
     Zoals in de voettekst van het cv: de maand komt uit bijgewerkt.json, dat Jekyll bij
     elke push schrijft. De maand in de html is de terugval (zonder script, of lokaal). */
  var maand = null, MND = {
    nl: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };
  function zetBijgewerkt() {
    var el = document.querySelector('.voet-klein');
    if (!el || !maand) return;
    el.textContent = (taal === 'en' ? 'Last updated ' : 'Laatst bijgewerkt ') + MND[taal][maand.m - 1] + ' ' + maand.j + '.';
  }
  fetch('../bijgewerkt.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (b) {
    var m = b && /^(\d{4})-(\d{2})$/.exec(b.maand || '');
    if (!m) return;
    maand = { j: +m[1], m: +m[2] };
    zetBijgewerkt();
  }).catch(function () {});
  document.addEventListener('hub-taal', zetBijgewerkt);
})();

/* Naar boven (dec 2026, Victors vraag): rechtsonder, pas zichtbaar als je meer dan
   anderhalve schermhoogte gescrold bent. Zolang hij verborgen is, krijgt hij geen
   focus en leest een schermlezer hem niet. Na de sprong krijgt het merk de focus.
   Op gsm staat hij er niet: daar brengt de balk onderaan je naar boven, met een tik op
   de pagina waar je bent. */
(function () {
  var knop = document.querySelector('.naar-boven');
  function omhoog() {
    window.scrollTo({ top: 0, behavior: document.documentElement.dataset.motion === 'reduce' || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  /* Een tik tijdens het uitglijden van de pagina geeft op een iPhone geen klik: een knop
     die vastzweeft, reageert daarom ook op het loslaten van de vinger (24 dec 2026, zoals op
     het cv). Lang indrukken telt niet: dan opent de browser zijn eigen menu bij de link. */
  function tikMeteen(k, mag) {
    var raak = null;
    k.addEventListener('touchstart', function (e) { var t = e.touches[0]; raak = [t.clientX, t.clientY, e.timeStamp]; }, { passive: true });
    k.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], van = raak;
      raak = null;
      if (!van || (mag && !mag()) || e.timeStamp - van[2] > 500 || Math.hypot(t.clientX - van[0], t.clientY - van[1]) > 12) return;
      e.preventDefault(); k.click();
    });
  }
  var stappen = history.length, zetTerug = null;
  document.querySelectorAll('.onderbalk a').forEach(function (a) {
    tikMeteen(a);
    if (a.hasAttribute('aria-current')) { a.addEventListener('click', function (e) { e.preventDefault(); omhoog(); }); return; }
    /* Wisselen zoals in een app (24 dec 2026, Victors vraag: "niet schokkerig"). De knop kleurt
       meteen, nog voor de andere pagina er is. Kwam je daar net vandaan, dan ga je gewoon terug:
       de browser heeft haar nog klaarstaan, op de plaats waar je was. history.length: enkel als
       er sindsdien geen stap bijkwam, anders bleef je op deze pagina. */
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      var hier = document.querySelector('.onderbalk [aria-current]');
      hier.removeAttribute('aria-current'); a.setAttribute('aria-current', 'page');
      zetTerug = function () { a.removeAttribute('aria-current'); hier.setAttribute('aria-current', 'page'); zetTerug = null; };
      setTimeout(function () { if (zetTerug) zetTerug(); }, 4000); // de pagina kwam niet, bijvoorbeeld zonder netwerk
      var weg = function (u) { return u.split(/[?#]/)[0]; };
      if (stappen > 1 && history.length === stappen && weg(document.referrer) === weg(a.href)) { e.preventDefault(); history.back(); }
    });
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted && zetTerug) zetTerug(); });

  if (!knop) return;
  var toon = null, raf = 0, klikWeg = false, vorigeY = window.scrollY;
  function zet() {
    /* Na een klik vervaagt de knop meteen en blijft weg tot je weer naar beneden scrolt (zoals op het cv). */
    if (window.scrollY > vorigeY + 2 || window.scrollY <= window.innerHeight * 1.5) klikWeg = false;
    vorigeY = window.scrollY;
    var aan = !klikWeg && window.scrollY > window.innerHeight * 1.5;
    if (aan === toon) return;
    toon = aan;
    knop.classList.toggle('zichtbaar', aan);
    if (aan) knop.removeAttribute('aria-hidden'); else knop.setAttribute('aria-hidden', 'true');
    knop.tabIndex = aan ? 0 : -1;
  }
  window.addEventListener('scroll', function () {
    if (!raf) raf = requestAnimationFrame(function () { raf = 0; zet(); });
  }, { passive: true });
  window.addEventListener('resize', zet);
  zet();
  knop.addEventListener('click', function (e) {
    e.preventDefault();
    klikWeg = true; zet();
    omhoog();
    var merk = document.querySelector('.merk');
    if (merk) merk.focus({ preventScroll: true });
  });
  tikMeteen(knop, function () { return knop.classList.contains('zichtbaar'); });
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
