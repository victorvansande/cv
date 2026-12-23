(() => {
  // Tijdelijke demo van onderdelen uit React Bits (23 dec 2026): laadt enkel met ?rbdemo.
  const R = document.documentElement;
  const DELEN = [
    ["sw", "Schakelaars die rekken en veren", "Instellingen (tandwiel): Minder beweging, Hoger contrast, Compacte weergave. Houd ingedrukt om te zien rekken."],
    ["taal", "Glijdend vlak bij de taalkeuze", "Instellingen, bovenaan: Nederlands / English."],
    ["vink", "Vinkje bij Kopieer adres", "Klik een mailknop (Contact) en kies Kopieer adres."],
    ["tip", "Labels bij de icoonknoppen", "Menubalk: download, licht/donker, tandwiel. Schuif van de ene naar de andere."],
    ["blur", "Geleidelijke vervaging onder de menubalk", "Een zachte overloop onder de balk in plaats van een harde rand."]
  ];
  let aan; try { aan = JSON.parse(sessionStorage.getItem("rbdemo-aan")); } catch (e) {}
  if (!aan) aan = { sw: 1, taal: 1, vink: 1, tip: 1, blur: 0 };
  const zet = () => { DELEN.forEach(([k]) => aan[k] ? R.setAttribute("data-rb-" + k, "") : R.removeAttribute("data-rb-" + k)); sessionStorage.setItem("rbdemo-aan", JSON.stringify(aan)); };
  zet();

  const p = document.createElement("div"); p.className = "rbd";
  p.innerHTML = "<b>React Bits op het cv</b>" + DELEN.map(([k, t, s]) => `<label><input type="checkbox" data-k="${k}" ${aan[k] ? "checked" : ""}><span>${t}<small>${s}</small></span></label>`).join("") +
    '<button type="button" class="rbd-open">Open instellingen</button><button type="button" class="rbd-min">Verberg</button><button type="button" class="rbd-stop">Sluit demo</button>';
  document.body.appendChild(p);
  if (innerWidth < 700) { p.classList.add("dicht"); p.querySelector(".rbd-min").textContent = "Toon"; }
  p.addEventListener("change", (e) => { const k = e.target.dataset.k; if (k) { aan[k] = e.target.checked ? 1 : 0; zet(); } });
  p.addEventListener("click", (e) => {
    if (e.target.closest(".rbd-min")) { p.classList.toggle("dicht"); e.target.textContent = p.classList.contains("dicht") ? "Toon" : "Verberg"; }
    if (e.target.closest(".rbd-open")) { const t = document.querySelector(".settings-toggle"); if (t && t.getAttribute("aria-expanded") !== "true") setTimeout(() => t.click(), 0); }
    if (e.target.closest(".rbd-stop")) { sessionStorage.removeItem("rbdemo"); sessionStorage.removeItem("rbdemo-aan"); location.href = location.pathname; }
  });

  // 2. de taalkeuze rekt even bij een wissel
  document.addEventListener("click", (e) => { const k = e.target.closest(".taal-keuze button"); if (!k || !aan.taal) return; const g = k.parentNode; g.classList.add("rb-rek"); setTimeout(() => g.classList.remove("rb-rek"), 180); });

  // 3. vinkje: zodra de kopieerknop .ok krijgt
  new MutationObserver((ms) => ms.forEach((m) => {
    const b = m.target;
    if (aan.vink && b.classList && b.classList.contains("mailkeuze-kopie") && b.classList.contains("ok") && !b.querySelector(".rb-vink"))
      b.insertAdjacentHTML("beforeend", '<svg class="rb-vink" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M3 8.5l3.2 3.2L13 4.8"/></svg>');
  })).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });

  // 4. labels: eerst 450 ms wachten, daarna 600 ms "warm" (meteen, het label schuift mee)
  const tip = document.createElement("div"); tip.className = "rb-tip"; tip.setAttribute("aria-hidden", "true"); document.body.appendChild(tip);
  let wacht, koel, warm = false;
  const knoppen = () => document.querySelectorAll(".nav-cv, .mode-toggle, .settings-toggle");
  const tekst = (k) => k.dataset.rbTitel || k.getAttribute("aria-label") || "";
  const toon = (k) => {
    if (!aan.tip) return;
    if (k.classList.contains("settings-toggle") && k.getAttribute("aria-expanded") === "true") return;
    const r = k.getBoundingClientRect(); tip.textContent = tekst(k);
    const w = tip.offsetWidth; tip.style.top = r.bottom + 8 + "px";
    tip.style.left = Math.min(innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2)) + "px";
    tip.classList.toggle("warm", warm); tip.classList.add("aan"); warm = true;
  };
  const weg = () => { clearTimeout(wacht); tip.classList.remove("aan"); clearTimeout(koel); koel = setTimeout(() => (warm = false), 600); };
  const bind = () => knoppen().forEach((k) => {
    if (k.dataset.rbTip) return; k.dataset.rbTip = 1;
    if (k.title) { k.dataset.rbTitel = k.title; } 
    const nu = () => { if (aan.tip && k.title) k.removeAttribute("title"); clearTimeout(koel); clearTimeout(wacht); wacht = setTimeout(() => toon(k), warm ? 0 : 450); };
    k.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") nu(); });
    k.addEventListener("focus", () => { if (k.matches(":focus-visible")) nu(); });
    k.addEventListener("pointerleave", weg); k.addEventListener("blur", weg); k.addEventListener("click", weg);
    let lang; k.addEventListener("touchstart", () => { lang = setTimeout(() => { warm = false; toon(k); setTimeout(weg, 1400); }, 500); }, { passive: true });
    k.addEventListener("touchend", () => clearTimeout(lang));
  });
  bind();
  // het label volgt de taal
  new MutationObserver(() => knoppen().forEach((k) => { const en = R.lang === "en"; if (k.classList.contains("nav-cv")) k.dataset.rbTitel = "CV (PDF)"; if (k.classList.contains("settings-toggle")) k.dataset.rbTitel = en ? "Settings" : "Instellingen"; if (k.classList.contains("mode-toggle")) k.dataset.rbTitel = en ? "Light / dark" : "Licht / donker"; })).observe(R, { attributes: true, attributeFilter: ["lang"] });

  // 5. geleidelijke vervaging: vier lagen, elk sterker en smaller gemaskeerd
  const gb = document.createElement("div"); gb.className = "rb-gb"; gb.setAttribute("aria-hidden", "true");
  [1, 2, 4, 8].forEach((b, i) => { const l = document.createElement("i"); const m = `linear-gradient(to top, transparent ${i * 25}%, #000 ${(i + 1) * 25}%)`; l.style.cssText = `-webkit-backdrop-filter:blur(${b}px);backdrop-filter:blur(${b}px);-webkit-mask-image:${m};mask-image:${m}`; gb.appendChild(l); });
  document.body.appendChild(gb);
  const nav = document.querySelector(".nav"); const plaats = () => { if (nav) gb.style.top = nav.getBoundingClientRect().bottom + "px"; };
  plaats(); addEventListener("resize", plaats);
})();
