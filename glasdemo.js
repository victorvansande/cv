{
  // Tijdelijke glasdemo (23 dec 2026, Victors vraag): laadt enkel met ?glasdemo in het adres
  // (en daarna voor de rest van dat bezoek), zie het laadscript onderaan de drie pagina's.
  // Weg te halen zodra Victor gekozen heeft.
  // Wisselpaneel voor de glasdemo. De keuze geldt op cv, hub en portfolio (localStorage).
  const UIT = {
    nu: 'Het glas van nu: tint 48 %, vervaging 20 px.',
    A: 'A, helderder: tint 38 %, dus meer kleur van wat erachter ligt.',
    B: 'B, helderder en scherper: tint 40 %, vervaging 14 px, je herkent meer vorm.',
    C: 'C, helderder met lijn: zoals A, met een iets duidelijkere lijn onderaan.',
    D: 'D, doorzichtiger en zachter: tint 30 %, vervaging 26 px, meer verzadiging, met de lijn.'
  };
  let s = { balk: 'nu', afw: '0', dicht: false };
  try { Object.assign(s, JSON.parse(localStorage.getItem('glasdemo') || '{}')); } catch (e) {}
  const r = document.documentElement;
  const zet = () => { r.dataset.gdBalk = s.balk; r.dataset.gdAfw = s.afw; try { localStorage.setItem('glasdemo', JSON.stringify(s)); } catch (e) {} };
  zet();
  const p = document.createElement('div'); p.className = 'gd' + (s.dicht ? ' dicht' : '');
  p.innerHTML = `<div class="gd-kop"><b>Glasdemo</b><button type="button" data-gd="scroll" aria-pressed="false">Laat scrollen</button><button type="button" data-gd="stop">Sluit demo</button><button type="button" data-gd="dicht">${s.dicht ? 'Open' : 'Verberg'}</button></div>
  <div class="gd-in">
    <div class="gd-rij"><span>Menubalk</span>${Object.keys(UIT).map(k => `<button type="button" data-balk="${k}">${k === 'nu' ? 'Nu' : k}</button>`).join('')}</div>
    <p class="gd-uitleg"></p>
    <div class="gd-rij"><span>Vier knoppen</span><button type="button" data-afw="0">Nu</button><button type="button" data-afw="1">Zelfde glas als de rest</button></div>
    <p class="gd-uitleg gd-afw">Knop op de masterproef, rondjes op de compacte kaarten, venster op de portfolio, knoppen van de showreel.</p>
  </div>`;
  document.body.append(p);
  const toon = () => {
    p.querySelectorAll('[data-balk]').forEach(b => b.setAttribute('aria-pressed', b.dataset.balk === s.balk));
    p.querySelectorAll('[data-afw]').forEach(b => b.setAttribute('aria-pressed', b.dataset.afw === s.afw));
    p.querySelector('.gd-uitleg').textContent = UIT[s.balk];
  };
  toon();
  // vanzelf scrollen, heen en weer, zodat er dingen onder het glas doorschuiven
  let loopt = false, dir = 1, vorige = 0;
  const stap = t => {
    if (!loopt) return;
    const dt = vorige ? Math.min(50, t - vorige) : 16; vorige = t;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (scrollY >= max - 2) dir = -1; else if (scrollY <= 1) dir = 1;
    scrollTo({ top: scrollY + dir * dt * 0.12, behavior: 'instant' });
    requestAnimationFrame(stap);
  };
  p.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.balk) s.balk = b.dataset.balk;
    if (b.dataset.afw) s.afw = b.dataset.afw;
    if (b.dataset.gd === 'dicht') { s.dicht = !s.dicht; p.classList.toggle('dicht', s.dicht); b.textContent = s.dicht ? 'Open' : 'Verberg'; }
    if (b.dataset.gd === 'scroll') { loopt = !loopt; vorige = 0; b.setAttribute('aria-pressed', loopt); b.textContent = loopt ? 'Stop' : 'Laat scrollen'; if (loopt) requestAnimationFrame(stap); }
    if (b.dataset.gd === 'stop') { try { sessionStorage.removeItem('glasdemo'); localStorage.removeItem('glasdemo'); } catch (e) {} location.href = location.pathname; return; }
    zet(); toon();
  });
  // wie zelf scrolt of veegt, neemt het over
  for (const ev of ['wheel', 'touchstart']) addEventListener(ev, () => { if (!loopt) return; loopt = false; const k = p.querySelector('[data-gd="scroll"]'); k.setAttribute('aria-pressed', false); k.textContent = 'Laat scrollen'; }, { passive: true });
}
