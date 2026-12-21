/* ============================================================
   Showreel (dec 2026, Victors keuze A "Ritme" uit drie voorstellen in een
   proefbank, met "meer tempo, pit en ritme": geen samenvatting van het cv,
   daar is de compacte versie voor, maar een korte inleiding van zo'n 8 s).
   Niet gekozen: B "Filmrol" (een strook film met de foto's van de hoofdstukken)
   en C "Drukproef" (het cv getypt, met een stempel per hoofdstuk).

   Een raster van punten in het accent van elk hoofdstuk neemt op elke slag een
   vorm aan die iets betekent: de zonsverduistering van de hero, drie cirkels
   die in elkaar overlopen (schrijven, ontwerpen, organiseren), een volgspot
   (Gekkoo), een afstudeerhoed met een kwastje dat nazwaait (opleiding), een
   puntenwolk rond een dalende lijn (de masterproef, r = -.54), de grachtenpanden
   als raster (fotografie), een kampvuur met vonken (KSA) en de zon boven het
   kampeerveld (Contact). Hoed en kampvuur kwamen in de plaats van vensterbogen
   en groeiende kolommen, die als drie staafjes en een grafiek lazen (Victors
   keuze uit telkens drie, dec 2026; niet gekozen: de koepel van Centraal en een
   diplomarol, een tent met vlag en een kompas). Eigen bouw, geïnspireerd op de Pattern Waves van React Bits.

   Hij is ook de intro van de site (Victors vraag, dec 2026, in de plaats van de
   typemachine): bij het eerste bezoek in een sessie speelt hij vanzelf (klasse
   reel-auto, gezet door het kopscript), en na het slotbeeld gaat hij zelf over
   in de site: die opent als een zonsverduistering die openbreekt, een cirkel met
   een zachte rand vanuit de zon in de foto van de hero, zoals de wissel tussen
   licht en donker, en de hero zakt ondertussen op zijn plaats. Klikken, scrollen, vegen of een toets slaat hem over. De
   link "Bekijk de showreel (8 s)" in de hero is sinds dec 2026 weg (Victors vraag),
   dus hij speelt enkel nog als intro. Bij minder beweging valt enkel de
   camerastoot weg, en pauzeren kan altijd.
   De teksten staan in de html (`.reel-bron`, data-i18n), dus de taalwissel
   werkt vanzelf. De kleuren zijn de donkere paletten van style.css: de reel
   blijft ook in de lichte versie donker, zoals de hero.
   ============================================================ */
(() => {
  "use strict";
  const dlg = document.getElementById("showreel");
  // De link "Bekijk de showreel (8 s)" in de hero is weg (dec 2026, Victors vraag):
  // de showreel speelt enkel nog als intro bij het eerste bezoek.
  if (!dlg || typeof dlg.showModal !== "function") return;

  const wortel = document.documentElement;
  const rustig = () => matchMedia("(prefers-reduced-motion: reduce)").matches || wortel.dataset.motion === "reduce";

  // de donkere paletten van style.css (.g-*); houd ze gelijk met daar
  const P = {
    eclipse:  { bg: "#0c0a0a", ink: "#efe9e2", soft: "#c9c1b8", dim: "#9a9087", acc: "#e0a870" },
    schelde:  { bg: "#12151f", ink: "#e8edf2", soft: "#bfc8d1", dim: "#8d98a4", acc: "#a7bccd" },
    theater:  { bg: "#190105", ink: "#f5e4e2", soft: "#dcbfbc", dim: "#b08f8b", acc: "#f56167" },
    centraal: { bg: "#0b1518", ink: "#e7eff0", soft: "#c0cfd1", dim: "#8ea0a3", acc: "#7fb8b8" },
    urbex:    { bg: "#0f121c", ink: "#ebedf3", soft: "#c5cad6", dim: "#939aab", acc: "#eb8762" },
    gracht:   { bg: "#0b1614", ink: "#ebf2ef", soft: "#c4d0cb", dim: "#91a39c", acc: "#f08aa0" },
    herfst:   { bg: "#13140b", ink: "#f1e9dc", soft: "#d5c9b5", dim: "#a59880", acc: "#e4a55b" },
    veld:     { bg: "#0d1c10", ink: "#eef1e9", soft: "#c9d2c4", dim: "#97a493", acc: "#f0d4ac" }
  };
  /* De maat: elke scène begint op een slag, elke regel slaat in op zijn eigen
     slag (r: [sleutel in .reel-bron, moment binnen de scène]). Zo'n 0,55 s per
     slag, iets onder twee wissels per seconde (ruim onder de grens van drie
     flitsen per seconde). */
  const S = [
    { t: 0,    p: "eclipse",  vorm: "eclips",    lbl: "lbl",    r: [["naam1", .1], ["naam2", .42]] },
    { t: 1.5,  p: "schelde",  vorm: "venn",      lbl: "lbl1",   r: [["w1", 0], ["w2", .55], ["w3", 1.1]] },
    { t: 3.35, p: "theater",  vorm: "spot",      lbl: "m1l",    r: [["m1", 0]] },
    { t: 3.9,  p: "centraal", vorm: "hoed",      lbl: "m2l",    r: [["m2", 0]] },
    { t: 4.45, p: "urbex",    vorm: "spreiding", lbl: "m3l",    r: [["m3", 0]] },
    { t: 5.0,  p: "gracht",   vorm: "raster",    lbl: "m4l",    r: [["m4", 0]] },
    { t: 5.55, p: "herfst",   vorm: "vuur",      lbl: "m5l",    r: [["m5", 0]] },
    { t: 6.1,  p: "veld",     vorm: "avond",     lbl: "slotl",  r: [["slot1", .05], ["slot2", .35]], slot: true }
  ];
  const EIND = S[S.length - 1].t + 1.9;
  // als intro: hier begint de overgang naar de site ("samenwerken" staat er dan 0,8 s)
  const UIT = S[S.length - 1].t + 1.15;
  const SLAGEN = S.flatMap((s) => s.r.map(([, a]) => s.t + a)).sort((a, b) => a - b);

  // ---------- hulpjes ----------
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const eo5 = (x) => 1 - Math.pow(1 - x, 5);
  const terug = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2); // veert iets door
  const ss = (x) => x * x * (3 - 2 * x);
  // afstand van punt (px, py) tot het lijnstuk van (x1, y1) naar (x2, y2)
  const lijnD = (px, py, x1, y1, x2, y2) => {
    const vx = x2 - x1, vy = y2 - y1, l = vx * vx + vy * vy || 1;
    const t = Math.min(1, Math.max(0, ((px - x1) * vx + (py - y1) * vy) / l));
    return Math.hypot(px - x1 - t * vx, py - y1 - t * vy);
  };
  const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  // mengen in oklab, zoals de achtergrond van de site
  const lin = (c) => (c /= 255) <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4);
  const delin = (c) => Math.round(255 * cl(c <= .0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - .055));
  const lab = (h) => {
    const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16)));
    const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
  };
  const mix = (a, b, t) => {
    if (t <= 0) return a; if (t >= 1) return b;
    const A = lab(a), B = lab(b), [L, M, N] = A.map((v, i) => v + (B[i] - v) * t);
    const l = (L + .3963377774 * M + .2158037573 * N) ** 3, m = (L - .1055613458 * M - .0638541728 * N) ** 3, s = (L - .0894841775 * M - 1.291485548 * N) ** 3;
    return "rgb(" + [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(delin).join(",") + ")";
  };
  const waar = (t) => { let i = S.length - 1; while (i > 0 && t < S[i].t) i--; return i; };

  // ---------- opbouw ----------
  const buhne = dlg.querySelector(".reel-buhne");
  const cv = buhne.querySelector("canvas");
  const ctx = cv.getContext("2d");
  const lijn = dlg.querySelector(".reel-lijn i");
  const speelKnop = dlg.querySelector(".reel-speel");
  const eind = dlg.querySelector(".reel-eind");
  const bron = (k) => { const e = dlg.querySelector(`.reel-bron [data-r="${k}"]`); return e ? e.textContent.trim() : ""; };
  let scenes = [];
  function bouw() {
    if (eind.parentNode !== dlg) dlg.append(eind); // eerst terug, anders gaat het slot mee weg
    scenes.forEach((x) => x.el.remove());
    scenes = S.map((s) => {
      const el = document.createElement("div");
      el.className = "reel-sc" + (s.slot ? " reel-slot" : "");
      const pal = P[s.p];
      el.style.cssText = `--acc:${pal.acc};--ink:${pal.ink};--soft:${pal.soft}`;
      el.innerHTML = `<span class="reel-lbl" aria-hidden="true"></span><span class="reel-ttl" aria-hidden="true">${s.r.map(() => "<span class=\"reel-r\"><i></i></span>").join("")}</span>`;
      el.querySelector(".reel-lbl").textContent = bron(s.lbl);
      const regels = [...el.querySelectorAll(".reel-r > i")];
      regels.forEach((r, k) => { r.textContent = bron(s.r[k][0]); });
      if (s.slot) { regels[1].parentNode.classList.add("em"); el.append(eind); }
      buhne.after(el);
      return { el, lbl: el.querySelector(".reel-lbl"), r: regels };
    });
  }

  // ---------- het raster van punten ----------
  let W = 0, H = 0, sp = 16, dots = [], G = null, foto = null;
  const img = new Image();
  img.decoding = "async";
  function maat() {
    const r = Math.min(2, devicePixelRatio || 1);
    W = dlg.clientWidth; H = dlg.clientHeight;
    cv.width = Math.round(W * r); cv.height = Math.round(H * r); ctx.setTransform(r, 0, 0, r, 0, 0);
    const smal = W <= 700 || W < H * .9;
    sp = smal ? 13 : Math.max(15, Math.min(22, W / 62));
    G = smal ? { cx: W * .5, cy: H * .3, R: Math.min(W * .36, H * .19), m: true } : { cx: W * .71, cy: H * .48, R: Math.min(H * .3, W * .19), m: false };
    dots = [];
    const nx = Math.ceil(W / sp) + 1, ny = Math.ceil(H / sp) + 1, ox = (W - (nx - 1) * sp) / 2, oy = (H - (ny - 1) * sp) / 2;
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
      const px = ox + x * sp, py = oy + y * sp;
      // de punten veren op van het midden van de vorm naar buiten, een fractie na elkaar
      dots.push({ x: px, y: py, ix: x, iy: y, h: hash(x, y), h2: hash(y + 9, x + 3), w: Math.min(1, Math.hypot(px - G.cx, py - G.cy) / (G.R * 2.6)) });
    }
    foto = null;
    // op gsm staat de tekst onderaan: het veld van Contact houdt op boven het slot
    const slot = scenes.length ? scenes[scenes.length - 1].el : null;
    G.tt = slot ? slot.offsetTop : H;
  }
  function fotoRaster() {
    if (!img.complete || !img.naturalWidth) return null;
    const bw = G.R * (G.m ? 2.6 : 2.1), bh = bw * img.naturalHeight / img.naturalWidth;
    const bx = G.cx - bw / 2, by = G.cy - bh / 2, w = Math.ceil(bw / sp), h = Math.ceil(bh / sp);
    const o = document.createElement("canvas"); o.width = w; o.height = h;
    const oc = o.getContext("2d"); oc.drawImage(img, 0, 0, w, h);
    try { return { bx, by, w, h, d: oc.getImageData(0, 0, w, h).data }; } catch (e) { return null; }
  }
  // grootte van een punt (0 tot 1) in vorm k, lt seconden na de start van de scène
  function veld(k, p, lt) {
    const { cx, cy, R } = G, dx = p.x - cx, dy = p.y - cy, d = Math.hypot(dx, dy);
    switch (k) {
      case "leeg": return .06;
      case "eclips": { // de zonsverduistering van de hero, met de sikkel onderaan
        if (d < R * .93) return .03;
        const a = Math.atan2(dy, dx), ring = Math.exp(-(((d - R) / (R * .075)) ** 2));
        const kant = .3 + .7 * Math.max(0, Math.cos(a - Math.PI / 2));
        const corona = d > R ? Math.exp(-(d - R) / (R * .38)) * .42 * (.75 + .25 * Math.sin(a * 7 + lt * 3)) : 0;
        return Math.max(.05, ring * kant, corona);
      }
      case "venn": { // schrijven, ontwerpen, organiseren: elke slag een cirkel erbij
        let n = 0, rand = false;
        for (let j = 0; j < 3; j++) {
          const groei = terug(seg(lt, j * .55, j * .55 + .3));
          if (groei <= 0) continue;
          const th = -Math.PI / 2 + j * 2 * Math.PI / 3, r0 = R * .6 * groei;
          const dd = Math.hypot(p.x - cx - .5 * R * Math.cos(th), p.y - cy - .5 * R * Math.sin(th));
          if (dd < r0) n++;
          if (Math.abs(dd - r0) < sp * .55) rand = true;
        }
        const v = n === 0 ? .05 : .14 + .2 * (n - 1);
        return rand ? Math.max(v, .9) : v;
      }
      case "spot": { // een volgspot op de scène (Gekkoo)
        const top = G.m ? 0 : -H * .05, vloer = cy + R * .85, x0 = cx + R * .14 * Math.sin(lt * 4);
        const ddx = p.x - x0;
        let v = .05;
        if (p.y < vloer) { const w = R * .12 + (p.y - top) / (vloer - top) * R * .78, binnen = 1 - Math.abs(ddx) / w; if (binnen > 0) v = .1 + .55 * ss(cl(binnen * 1.4)); }
        const e = 1 - ((ddx / (R * .95)) ** 2 + ((p.y - vloer) / (R * .2)) ** 2);
        return Math.max(v, e > 0 ? .25 + .75 * cl(e * 2.2) : 0);
      }
      case "hoed": { // opleiding: de afstudeerhoed, met een kwastje dat nazwaait
        const by = cy - R * .3, bw = R * 1.25, bh = R * .42;
        const q = Math.abs(dx) / bw + Math.abs(p.y - by) / bh;
        const zw = R * .14 * Math.sin(lt * 10) * Math.exp(-lt * 2.5);
        const kx = cx + bw * .9, ky = by + R * .03, ex = kx + zw, ey = by + R * .8;
        if (lijnD(p.x, p.y, cx, by, kx, ky) < sp * .5 || lijnD(p.x, p.y, kx, ky, ex, ey) < sp * .5) return 1;
        if (Math.hypot(p.x - ex, p.y - ey - R * .1) < R * .13) return 1;
        if (q <= 1) return q > 1 - sp / (bh * 1.1) ? 1 : .42 + .14 * ((p.ix + p.iy) % 2);
        const bt = by + bh * .4, bb = by + R * .78 + R * .1 * (1 - (dx / (R * .62)) ** 2);
        if (Math.abs(dx) <= R * .62 && p.y >= bt && p.y <= bb) return (R * .62 - Math.abs(dx) < sp * .9 || bb - p.y < sp * .9) ? .9 : .26;
        return .05;
      }
      case "spreiding": { // de masterproef: een wolk rond een dalende lijn
        const bw = R * 2.3, bh = R * 1.8, bx = cx - bw / 2, by = cy - bh / 2;
        if (p.x < bx - sp || p.x > bx + bw + sp || p.y < by - sp || p.y > by + bh + sp) return .04;
        if (Math.abs(p.x - bx) < sp * .5 || Math.abs(p.y - (by + bh)) < sp * .5) return .42;
        const x1 = bx + bw * .08, y1 = by + bh * .14, x2 = bx + bw * .94, y2 = by + bh * .86;
        const dl = Math.abs((y2 - y1) * p.x - (x2 - x1) * p.y + x2 * y1 - y2 * x1) / Math.hypot(y2 - y1, x2 - x1);
        // langs de lijn blijft het raster leeg: daar staat de stippellijn (teken)
        if (lijnD(p.x, p.y, x1, y1, x2, y2) < sp * .62) return .04;
        return p.h < Math.exp(-((dl / (R * .3)) ** 2)) * .8 ? .35 + .6 * p.h2 : .05;
      }
      case "raster": { // fotografie: de grachtenpanden als raster van punten
        if (!foto) foto = fotoRaster();
        if (!foto) return .05;
        const u = Math.floor((p.x - foto.bx) / sp), v = Math.floor((p.y - foto.by) / sp);
        if (u < 0 || v < 0 || u >= foto.w || v >= foto.h) return .04;
        const o = (v * foto.w + u) * 4, l = (.2126 * foto.d[o] + .7152 * foto.d[o + 1] + .0722 * foto.d[o + 2]) / 255;
        return .06 + .94 * Math.pow(l, 1.5);
      }
      case "vuur": { // KSA: een kampvuur met drie vlammen en vonken
        const base = cy + R * .62;
        if (lijnD(p.x, p.y, cx - R * .9, base + R * .3, cx + R * .75, base - R * .02) < R * .11 || lijnD(p.x, p.y, cx + R * .9, base + R * .3, cx - R * .75, base - R * .02) < R * .11) return .62;
        let best = 0;
        for (const [ox, h, w, f] of [[0, 1.65, .46, 0], [-.36, 1.05, .32, 1.7], [.34, 1.2, .32, 3.1]]) {
          const n = (base - p.y) / (R * h); if (n <= 0 || n >= 1) continue;
          const zw = R * (ox + .16 * n * Math.sin(lt * 7 + f + n * 2.5));
          const hw = R * w * Math.pow(1 - n, .85) * Math.min(1, (n + .1) * 3.2) * (1 + .1 * Math.sin(p.y * .09 + lt * 14 + f));
          const q = Math.abs(dx - zw) / hw;
          if (q < 1) best = Math.max(best, .32 + .68 * Math.min(1, (1 - q) * 1.5) * (1 - n * .35));
        }
        if (best) return best;
        if (p.y < base - R * .7 && Math.abs(dx) < R * .9) { const s = hash(p.ix, Math.floor(p.iy + lt * 24)); if (s < .04 * (1 - Math.abs(dx) / (R * .9))) return 1; }
        return Math.max(.05, Math.exp(-Math.hypot(dx, (p.y - base) * 1.6) / (R * .7)) * .32);
      }
      case "avond": { // Contact: de zon boven het kampeerveld
        const hy = cy + R * .3, zy = hy - R * .15 + lt * R * .05, zr = R * .78;
        if (p.y < hy) { const r = Math.hypot(dx, p.y - zy); return r < zr ? (zr - r < sp ? 1 : .78) : .05 + .25 * Math.exp(-(r - zr) / (R * .25)); }
        const diep = (p.y - hy) / (H - hy);
        const refl = Math.abs(dx) < zr * (1 - diep * 1.6) ? .45 + .35 * Math.sin(p.y * .25 - lt * 4) : 0;
        const weg = G.m ? 1 - ss(cl((p.y - (G.tt - 70)) / 45)) : ss(cl((p.x - W * .5) / (W * .18)));
        return Math.max(.05, (.08 + .45 * (1 - diep) * (p.iy % 2 ? .6 : 1)) * weg, refl * (G.m ? weg : 1));
      }
    }
    return .05;
  }

  // ---------- één beeld op tijdstip t ----------
  function teken(t) {
    const i = waar(t), cur = S[i], vor = i > 0 ? S[i - 1] : null, lt = t - cur.t;
    // harde snede op de slag, met een flard van 80 ms zodat het niet flitst
    const q = vor ? seg(t, cur.t, cur.t + .08) : 1;
    const A = P[(vor || cur).p], B = P[cur.p];
    dlg.style.setProperty("--bg", mix(A.bg, B.bg, q));
    dlg.style.setProperty("--ink", B.ink);
    dlg.style.setProperty("--dim", B.dim);
    dlg.style.setProperty("--acc", B.acc);
    // camerastoot op elke slag
    let slag = 0; for (const s of SLAGEN) if (s <= t) slag = s;
    const stoot = rustig() ? 0 : .035 * (1 - eo(seg(t, slag, slag + .32)));
    const kader = `scale(${1 + stoot})`;
    buhne.style.transform = kader;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = mix(A.acc, B.acc, q);
    ctx.beginPath();
    const lv = vor ? t - vor.t : 0, vv = vor ? vor.vorm : "leeg";
    for (const d of dots) {
      const k = cl((lt - d.w * .12) / .3); // van het midden naar buiten, in 0,3 s
      const v = k >= 1 ? veld(cur.vorm, d, lt) : k <= 0 ? veld(vv, d, lv) : veld(vv, d, lv) + (veld(cur.vorm, d, lt) - veld(vv, d, lv)) * terug(k);
      const r = sp * .43 * Math.max(0, v);
      if (r < .35) continue;
      ctx.moveTo(d.x + r, d.y); ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    }
    ctx.fill();
    if (cur.vorm === "spreiding") { // de dalende lijn door de wolk
      // als stippellijn in de inktkleur, punten op gelijke afstand die zich van links
      // naar rechts trekken (dec 2026, Victors vraag: een getekende streep viel uit de
      // toon tussen al die punten). Zelfde maat als het raster, iets kleiner.
      const bw = G.R * 2.3, bh = G.R * 1.8, bx = G.cx - bw / 2, by = G.cy - bh / 2, k = eo(seg(lt, .08, .4));
      const x1 = bx + bw * .08, y1 = by + bh * .14, x2 = bx + bw * .94, y2 = by + bh * .86;
      const n = Math.round(Math.hypot(x2 - x1, y2 - y1) / sp), r = sp * .43 * .78;
      ctx.fillStyle = B.ink; ctx.beginPath();
      for (let j = 0; j <= n * k; j++) {
        const x = x1 + (x2 - x1) * j / n, y = y1 + (y2 - y1) * j / n;
        ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    // tekst: elke regel slaat in op zijn slag, en bij de volgende snede is alles meteen weg
    scenes.forEach((x, j) => {
      const s = S[j], l = t - s.t, aan = j === i;
      x.el.style.visibility = aan ? "visible" : "hidden";
      x.el.style.transform = aan ? kader : "";
      if (!aan) return;
      x.lbl.style.opacity = seg(l, 0, .1);
      x.r.forEach((r, k) => {
        const a = seg(l, s.r[k][1], s.r[k][1] + .22);
        r.style.opacity = cl(a * 4);
        r.style.transform = `translateY(${(1 - eo5(a)) * 18}%) scale(${1 + .2 * (1 - eo5(a))})`;
      });
    });
    // als intro geen slot met knoppen: daar gaat hij over in de site
    const e = intro ? 0 : eo(seg(t - S[S.length - 1].t, .9, 1.4));
    eind.style.opacity = e;
    eind.style.translate = `0 ${(1 - e) * 10}px`;
    eind.style.visibility = e > 0 ? "visible" : "hidden";
    lijn.style.transform = `scaleX(${cl(t / (intro ? UIT : EIND))})`;
  }

  // ---------- afspelen ----------
  let T = 0, spelen = false, vorig = null, raf = 0;
  const en = () => wortel.lang === "en";
  function zetKnop() {
    const klaar = T >= EIND;
    speelKnop.dataset.staat = spelen ? "pauze" : klaar ? "opnieuw" : "speel";
    speelKnop.setAttribute("aria-label", spelen ? (en() ? "Pause" : "Pauzeer") : klaar ? (en() ? "Replay" : "Opnieuw") : (en() ? "Play" : "Speel af"));
  }
  function lus(n) {
    if (vorig !== null && spelen) {
      T = Math.min(EIND, T + Math.min(.05, (n - vorig) / 1000));
      if (auto && T >= UIT) { T = UIT; sluit(1600); }
      else if (T >= EIND) { spelen = false; zetKnop(); }
    }
    vorig = n;
    teken(T);
    raf = dlg.open ? requestAnimationFrame(lus) : 0;
  }
  // auto: speelt als intro en gaat zelf over; intro: toont daarom geen slot met knoppen
  let auto = false, intro = false, iris = null;
  function open(alsIntro) {
    auto = intro = alsIntro === true;
    dlg.classList.toggle("auto", auto);
    /* als intro staat er "Overslaan" op de knop: dan hoort dat ook zijn naam te zijn
       (wie met spraak bedient, zegt wat hij ziet); anders is het enkel het kruisje */
    const sluitKnop = dlg.querySelector(".reel-sluit"), en = document.documentElement.lang === "en";
    sluitKnop.setAttribute("aria-label", auto ? dlg.querySelector(".reel-over").textContent.trim() : (en ? "Close" : "Sluiten"));
    if (!img.src) img.src = "assets/photos/amsterdam-grachtenpanden-film.jpg";
    // de knop voor de PDF volgt de taal, zoals die in de hero
    const pdf = document.querySelector(".hero .btn[download]");
    if (pdf) eind.querySelector("[download]").setAttribute("href", pdf.getAttribute("href"));
    bouw();
    wortel.classList.add("reel-open");
    dlg.showModal();
    // als intro de focus op de showreel zelf, niet op de pauzeknop: anders staat
    // er meteen een focusring rond, terwijl niemand iets aanraakte
    if (auto) {
      dlg.tabIndex = -1; dlg.focus({ preventScroll: true });
      // pas nu telt hij als gezien: een maand lang speelt hij niet opnieuw (kop van index.html)
      try { localStorage.setItem("vvs-reel-laatst", String(Date.now())); } catch (e) {}
    }
    maat();
    T = 0; spelen = true; vorig = null; zetKnop();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  // ---------- de overgang naar de site ----------
  // waar de zon staat in de foto van de hero; staat die niet in beeld, het midden
  function zon() {
    let x = innerWidth / 2, y = innerHeight * .42;
    const b = document.querySelector(".hb-beeld img");
    if (b) {
      const q = b.getBoundingClientRect();
      if (q.width && q.bottom > 0 && q.top < innerHeight) {
        // de zon staat in de foto op 48 % en 59 %; object-fit: cover snijdt soms bij
        const nw = b.naturalWidth || 4, nh = b.naturalHeight || 3, s = Math.max(q.width / nw, q.height / nh);
        x = q.left + (q.width - nw * s) / 2 + .48 * nw * s;
        y = q.top + (q.height - nh * s) / 2 + .59 * nh * s;
      }
    }
    return { x: cl(x, 0, innerWidth), y: cl(y, 0, innerHeight) };
  }
  // zacht in en uit (sinus): de cirkel versnelt en remt rustig, zonder ruk in het midden
  const ioe = (k) => (1 - Math.cos(Math.PI * k)) / 2;
  function weg() {
    iris = null;
    dlg.classList.remove("onthul");
    dlg.style.removeProperty("-webkit-mask-image"); dlg.style.removeProperty("mask-image");
    buhne.style.opacity = "";
    dlg.close();
    wortel.classList.remove("reel-open", "reel-auto");
  }
  function irisLus(n) {
    if (!iris) return;
    const k = cl((n - iris.start) / iris.duur), e = ioe(k);
    // binnen de cirkel is de showreel weg, met een zachte rand, zoals de wissel licht/donker
    const r = -iris.zacht + e * (iris.R + iris.zacht * 2);
    const m = `radial-gradient(circle at ${iris.x.toFixed(1)}px ${iris.y.toFixed(1)}px, transparent ${Math.max(0, r).toFixed(1)}px, #000 ${Math.max(0, r + iris.zacht).toFixed(1)}px)`;
    dlg.style.setProperty("-webkit-mask-image", m); dlg.style.setProperty("mask-image", m);
    // het raster vervaagt mee, zodat de rand van de cirkel geen punten doormidden knipt
    buhne.style.opacity = (1 - ss(cl((e - .2) / .6))).toFixed(3);
    if (k < 1) requestAnimationFrame(irisLus); else weg();
  }
  function sluit(duur) {
    if (!dlg.open || iris) return;
    spelen = false; auto = false;
    if (rustig()) { weg(); return; }
    const { x, y } = zon();
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    iris = { start: performance.now(), duur: typeof duur === "number" ? duur : 800, x, y, R, zacht: Math.max(140, R * .22) };
    // de site staat klaar onder de showreel; de hero zakt op zijn plaats terwijl de cirkel groeit
    wortel.classList.remove("reel-auto", "reel-open");
    wortel.classList.add("na-reel");
    setTimeout(() => wortel.classList.remove("na-reel"), 2000);
    dlg.classList.add("onthul");
    requestAnimationFrame(irisLus);
  }
  dlg.querySelector(".reel-sluit").addEventListener("click", () => sluit());
  dlg.querySelector("[data-reel-terug]").addEventListener("click", () => sluit());
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); sluit(); });
  dlg.addEventListener("close", () => wortel.classList.remove("reel-open", "reel-auto"));
  speelKnop.addEventListener("click", () => {
    auto = intro = false;   // wie zelf pauzeert, beslist zelf wanneer hij sluit
    if (T >= EIND) T = 0;
    spelen = !spelen; vorig = null; zetKnop();
  });
  dlg.addEventListener("keydown", (e) => {
    if (e.target.closest("a, button")) return;
    if (e.key === " ") { e.preventDefault(); speelKnop.click(); }
  });
  // als intro: elke klik (niet op een knop of link), scroll, veeg of toets slaat over
  const overslaan = (e) => { if (auto && !(e.target.closest && e.target.closest("a, button"))) sluit(); };
  dlg.addEventListener("click", overslaan);
  dlg.addEventListener("wheel", overslaan, { passive: true });
  dlg.addEventListener("touchmove", overslaan, { passive: true });
  dlg.addEventListener("keydown", (e) => { if (auto && !["Tab", "Shift", " ", "Enter"].includes(e.key)) sluit(); });
  addEventListener("resize", () => { if (dlg.open) { maat(); teken(T); } });
  // taalwissel terwijl hij open staat (kan enkel via de toetsen, maar toch)
  addEventListener("cv-layout", () => { if (dlg.open) { bouw(); zetKnop(); teken(T); } });

  // voor de proefbank en screenshots: een vast tijdstip tonen
  // de intro: pas openen als de letters binnen zijn (met een dop), anders springen de woorden
  if (wortel.classList.contains("reel-auto")) {
    window.__reelAuto = true;
    if (wortel.dataset.view === "compact") wortel.classList.remove("reel-auto");
    else {
      const dop = new Promise((r) => setTimeout(r, Math.max(0, Math.min(1200, 2000 - performance.now()))));
      Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), dop]).then(() => {
        if (!wortel.classList.contains("reel-auto")) return;
        /* In een achtergrondtab loopt de klok traag: dan meteen de site. Ook als het
           laden al meer dan twee seconden duurde (een trage gsm of verbinding): dan zou
           de bezoeker nog eens 8 s wachten op wat hij kwam lezen (dec 2026). Zo werkt het
           ook in Safari, dat de snelheid van de verbinding niet meldt. */
        if (document.visibilityState !== "visible" || performance.now() > 1990) { wortel.classList.remove("reel-auto"); return; }
        open(true);
      });
    }
  }
  window.__reel = { open, zet: (t) => { spelen = false; T = t; zetKnop(); teken(t); }, duur: EIND };
})();
