/* Maakt de twee rijen puntvormen op de portfoliokaarten van het cv:
     node tools/punten.js   ->   assets/peek/punten-werk.svg en punten-apps.svg
   Links drie vormen uit de showreel (zonsverduistering, volgspot, afstudeerhoed) in de
   kleuren uit P in portfolio/reel.js, rechts drie apps van de hub (weer, kleur, bonsai).
   Elke vorm is een functie f(u, v) van -1 tot 1 die zegt hoe groot de punt daar is
   (0 tot 1), al dan niet met een kleur: [grootte, kleur]. Een vorm vervangen: zet ze in
   VORMEN en in een van de twee rijen onderaan. */
const fs = require("fs"), path = require("path");
const N = 19, TUSSEN = 3; // punten per zijde, en de ruimte tussen twee vormen
const H = Math.hypot, tussen = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

const VORMEN = {
  // de rand is onderaan het felst, zoals bij de echte eclips
  eclips: (u, v) => { const d = H(u, v); return d < .56 ? 0 : d < .7 ? .45 + .55 * tussen(v + .35) : tussen(.6 - (d - .7) * 2) * (.4 + .6 * tussen(v + .5)); },
  spot: (u, v) => v > .62 ? (H(u / .9, (v - .79) / .24) < 1 ? 1 : 0) : Math.abs(u) < .08 + (v + 1) * .3 ? .4 + .26 * (v + 1) : 0,
  hoed: (u, v) => Math.abs(u) / 1.02 + Math.abs(v + .34) / .44 < 1 ? 1
    : Math.abs(u) < .54 && v > -.3 && v < .42 - .12 * (u / .54) ** 2 + .12 ? .55
    : Math.abs(u - .89) < .06 && v > -.34 && v < .5 ? .7 : H(u - .89, v - .6) < .13 ? 1 : 0,
  weer: (u, v) => {
    // de wolk iets ruimer uitgeknipt uit de zon, zodat er een rand tussen de twee blijft
    const wolk = (r) => H(u + .55, v - .4) < .34 + r || H(u + .1, v - .16) < .5 + r || H(u - .5, v - .36) < .38 + r || (Math.abs(u + .02) < .66 && v > .3);
    return v < .78 && wolk(0) ? [.95, "#6d93b3"] : !wolk(.14) && H(u - .46, v + .46) < .5 ? [.95, "#e8a33a"] : 0;
  },
  kleur: (u, v, x, y) => (x + 1) % 7 === 0 || (y + 1) % 7 === 0 || x > 19 ? 0
    : [.95, ["#d3202f", "#ef7f1a", "#f2c12e", "#a03345", "#35a35b", "#1ca3b0", "#3553c4", "#8b5bd6", "#e86aa6"][Math.floor(y / 7) * 3 + Math.floor(x / 7)]],
  bonsai: (u, v) => {
    if (H((u + .5) / 1.25, v + .22) < .3 || H((u - .02) / 1.2, v + .64) < .33 || H((u - .58) / 1.2, v + .08) < .29) return [.95, "#4b9560"];
    if (v >= .66 && v < .95 && Math.abs(u) < .62 - (v - .66) * .5) return [.95, "#b0553c"];
    return v > -.4 && v < .66 && Math.abs(u - .14 * Math.sin(v * 4.4)) < .13 + .1 * tussen(v) ? [.8, "#a0714a"] : 0;
  }
};

function rij(naam, vormen) {
  const groepen = {}; // per kleur en grootte één pad: dat houdt het bestand klein
  vormen.forEach(([vorm, kleur], i) => {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const uit = VORMEN[vorm]((x - 9) / 9, (y - 9) / 9, x, y), [g, k] = Array.isArray(uit) ? uit : [uit, kleur];
      if (g < .08) continue;
      const d = (.18 + Math.round(g * 8) / 8 * .64).toFixed(2);
      (groepen[k + "|" + d] ||= []).push(`M${x + i * (N + TUSSEN) + .5} ${y + .5}h0`);
    }
  });
  const breed = vormen.length * N + (vormen.length - 1) * TUSSEN;
  const paden = Object.entries(groepen).map(([s, p]) => { const [k, d] = s.split("|"); return `<path stroke="${k}" stroke-width="${d}" d="${p.join("")}"/>`; }).join("");
  fs.writeFileSync(path.join(__dirname, "../assets/peek", naam + ".svg"),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${breed} ${N}" width="${breed * 5}" height="${N * 5}" fill="none" stroke-linecap="round">${paden}</svg>\n`);
}
rij("punten-werk", [["eclips", "#e0a870"], ["spot", "#f56167"], ["hoed", "#7fb8b8"]]);
rij("punten-apps", [["weer"], ["kleur"], ["bonsai"]]);
