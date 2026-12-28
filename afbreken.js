/* ============================================================
   Victor Van Sande  ·  lange woorden afbreken, enkel als het de regel beter maakt
   ------------------------------------------------------------
   26 dec 2026, Victors vraag om een gouden middenweg. De browser breekt met hyphens: auto
   elk woord af dat net niet past, ook als er amper plaats over is, en Safari en Chrome doen
   dat niet op dezelfde plaats. Daarom beslist de site zelf. Een woord breekt enkel af als
   - het een samenstelling is van minstens twaalf letters, op de naad: event-coördinator,
     nooit even-tcoördinator of verantwoor-delijk (de lijst NADEN hieronder);
   - de regel erboven anders een gat laat van minstens een zesde van de breedte;
   - de alinea er echt rustiger van wordt (een vijfde), of het gat minstens een kwart van de regel is:
     dan breekt het altijd, zolang de alinea er niet slechter van wordt (28 dec 2026, Victors regel, na
     "vakantiekampen" bij Gekkoo). Helpt het niet, dan gaat het streepje weer weg;
   - de regel ervoor niet ook al op zo'n streepje eindigt.
   In een titel nooit, behalve als het woord anders zomaar middenin breekt (heel smalle schermen).

   Het streepje is een zacht koppelteken (U+00AD): onzichtbaar als het woord op de regel past, en
   zoeken op de pagina kijkt erover. Een nieuw lang woord in een tekst: zet het met zijn naad in
   NADEN. Staat het er niet in, dan blijft het gewoon heel (tools/ontwerp.js meldt een nieuw lang woord).
   Het scheidingspunt ( · ) krijgt hier ook een vaste spatie ervoor (28 dec 2026, Victors opmerking):
   het kan dus wel een regel afsluiten, maar er nooit een openen.
   Voor het cv, de hub en de portfolio. Op het cv roept main.js dit aan voor het de koppen meet
   (koppen), want die rekenen met de hoogte van de tekst.
   ============================================================ */
(() => {
  "use strict";
  const NADEN = `astro|fotografie beroeps|krachten bedrijven|relaties campagne|voorstel communicatie|strateeg
    communicatie|vaardigheden communicatie|wetenschappen complot|denken complot|theorieën
    concept|ontwerp concept|pitch content|creatie content|maker content|planning cross|medialiteit
    data|gedreven deel|kwalificatie discours|analyse doel|gerichte dubbeldeks|trein event|coördinator event|hulpverlener
    fondsen|werver fondsen|werving grachten|panden groeps|gevoel groot|schalige herfst|contrast hoofd|leiderschap hoofd|platform
    hoofd|verantwoordelijke huisstijl|gids huis|reglement inter|persoonlijke jeugd|beweging jeugdwerk|organisatie jeugd|consulent
    jong|volwassenen kassa|systeem kennis|making kleuren|studie kracht|training kwaliteits|gericht laag|drempelige leden|planning les|materiaal les|voorbeeld
    levens|cyclus licht|stralen licht|vlekken lievelings|kleur literatuur|discussies machts|misbruik master|opleiding master|proeven
    media|gebruik media|vertrouwen media|wijsheid natuur|wetenschappen oefen|situaties
    praktijk|opleiding project|management project|oproepen regenboog|kleuren samen|werking slaap|tracker sollicitatie|portalen
    speelplein|werking strand|cabines studenten|jobs team|management tekst|grootte vakantie|kampen
    verkiezings|winst vervolg|cursus vrijwilligers|gids water|lichaam weer|diensten werk|domeinen
    wetenschaps|communicatie winkel|medewerker zons|ondergang zons|verduistering
    astro|photography`.split(/\s+/);
  const GAT = 1 / 6, GROOT = 1 / 4;
  const naad = new Map(NADEN.map((n) => [n.replace("|", ""), n.indexOf("|")]));
  const zoek = new RegExp("(?<![\\p{L}-])(?:" + [...naad.keys()].join("|") + ")", "giu");
  const NIET = "script, style, svg, [aria-hidden], .vh, .tags, nav, button, dialog:not([open])";

  // het blok waarin een stuk tekst loopt (de alinea, het lijstitem)
  const blokVan = (el) => { while (el && /^(inline|contents)$/.test(getComputedStyle(el).display)) el = el.parentElement; return el; };

  const vind = () => {
    const blokken = new Set(), tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
      if (n.nodeValue.includes("\u00AD")) n.nodeValue = n.nodeValue.replaceAll("\u00AD", "");
      // een los punt hangt aan het woord ervoor, zodat het nooit alleen vooraan op een regel staat
      if (n.nodeValue.includes(" · ")) n.nodeValue = n.nodeValue.replaceAll(" · ", "\u00A0· ");
      zoek.lastIndex = 0;
      if (n.nodeValue.length > 11 && zoek.test(n.nodeValue) && !n.parentElement.closest(NIET)) blokken.add(blokVan(n.parentElement));
    }
    return blokken;
  };

  // het laatste vlak: aan het begin van een regel geeft de browser soms eerst een leeg vlak op de vorige
  const vlak = (n, a, b) => { const r = document.createRange(); r.setStart(n, a); r.setEnd(n, b); return [...r.getClientRects()].at(-1); };
  // de regels van een blok: bovenkant, linkerkant en rechterkant van de tekst
  const regelsVan = (blok) => {
    const r = document.createRange(); r.selectNodeContents(blok);
    const uit = [];
    for (const q of r.getClientRects()) {
      if (q.width < 1) continue;
      // een vet stuk geeft zijn regels twee keer (het element en zijn tekst): dus zoeken, niet enkel de laatste
      const l = uit.find((x) => Math.abs((q.top + q.bottom) / 2 - x.midden) < q.height / 2);
      if (l) { l.rechts = Math.max(l.rechts, q.right); l.links = Math.min(l.links, q.left); }
      else uit.push({ midden: (q.top + q.bottom) / 2, links: q.left, rechts: q.right });
    }
    return uit.sort((a, b) => a.midden - b.midden);
  };
  // hoe rafelig een alinea oogt: de som van de gaten in het kwadraat, de laatste regel telt niet
  const rafel = (regels) => {
    const rand = Math.max(...regels.map((l) => l.rechts));
    return regels.slice(0, -1).reduce((s, l) => s + (rand - l.rechts) ** 2, 0);
  };

  const zetBlok = (blok) => {
    let regels = regelsVan(blok);
    if (regels.length < 2) return;
    const titel = blok.closest("h1, h2, h3, h4");
    const tw = document.createTreeWalker(blok, NodeFilter.SHOW_TEXT), knopen = [];
    for (let n = tw.nextNode(); n; n = tw.nextNode()) knopen.push(n);
    let vorige = -2;                                    // de regel van het laatste streepje
    for (const n of knopen) {
      let erbij = 0;                                    // streepjes eerder in dezelfde tekst schuiven de plaats op
      for (const m of [...n.nodeValue.matchAll(zoek)]) {
        const op = m.index + erbij;
        const knip = naad.get(m[0].toLowerCase()), eind = op + m[0].length;
        const [kop, slot] = [vlak(n, op, op + 1), vlak(n, eind - 1, eind)];
        if (!kop || !slot) continue;
        const i = regels.findIndex((l) => Math.abs(l.midden - (kop.top + kop.bottom) / 2) < kop.height / 2);
        let groot = false;
        const gebroken = slot.top - kop.top > kop.height / 2;
        if (!gebroken) {
          if (titel || i < 1 || i - 1 === vorige || i - 2 === vorige || kop.left - regels[i].links > 2) continue;
          const rand = Math.max(...regels.map((l) => l.rechts)), gat = rand - regels[i - 1].rechts;
          const eerste = vlak(n, op, op + knip).width;
          if (gat < (rand - regels[i].links) * GAT || eerste > gat) continue;
          groot = gat >= (rand - regels[i].links) * GROOT;
        }
        const voor = n.nodeValue;
        n.nodeValue = voor.slice(0, op + knip) + "\u00AD" + voor.slice(op + knip);
        const nu = regelsVan(blok);
        if (gebroken || (nu.length <= regels.length && rafel(nu) < rafel(regels) * (groot ? .98 : .8))) { regels = nu; vorige = i - 1; erbij++; }
        else n.nodeValue = voor;
      }
    }
  };

  const maat = new WeakMap(), sleutel = (b) => b.offsetWidth + " " + getComputedStyle(b).fontSize;
  let kijk = null;
  const breek = () => {
    const blokken = [...vind()];
    blokken.forEach((b) => { maat.set(b, sleutel(b)); if (b.offsetWidth) zetBlok(b); });
    if (kijk) { kijk.disconnect(); blokken.forEach((b) => kijk.observe(b)); }
  };
  // een rij die openklapt, een andere tekstgrootte: enkel dat blok opnieuw
  if (window.ResizeObserver) {
    kijk = new ResizeObserver((lijst) => {
      const anders = lijst.map((e) => e.target).filter((b) => b.isConnected && maat.get(b) !== sleutel(b));
      if (anders.length) requestAnimationFrame(() => anders.forEach((b) => {
        const tw = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
        for (let n = tw.nextNode(); n; n = tw.nextNode()) if (n.nodeValue.includes("\u00AD")) n.nodeValue = n.nodeValue.replaceAll("\u00AD", "");
        maat.set(b, sleutel(b));
        if (b.offsetWidth) zetBlok(b);
      }));
    });
  }
  window.afbreken = breek;
  if (!document.querySelector(".hb")) {                 // de hub en de portfolio (op het cv doet main.js dit)
    document.fonts.ready.then(breek);
    document.addEventListener("hub-taal", breek);
  }
})();
