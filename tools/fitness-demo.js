// Zet de demo van de Fitness hub op de hub (hub/fitness/), uit de map van de app zelf.
//   node tools/fitness-demo.js <map van de app>
// De code is dezelfde als die van de app; enkel de kop, de weg terug naar de hub en de
// voettekst verschillen. data-voorproef op <html> houdt de app in de demo: ze leest en
// bewaart dan niets, en koppelen kan niet. De Content-Security-Policy verbiedt bovendien elke
// verbinding (connect-src 'none'), dus er kan ook niets naar buiten.
const fs = require('fs'), path = require('path');
const van = process.argv[2], naar = path.join(__dirname, '..', 'hub', 'fitness');
if (!van || !fs.existsSync(path.join(van, 'js', 'app.js'))) { console.error('Geef de map van de app mee.'); process.exit(1); }

fs.rmSync(naar, { recursive: true, force: true });
for (const m of ['js', 'css', 'fonts']) fs.mkdirSync(path.join(naar, m), { recursive: true });
// qr.js (tweede toestel koppelen), sw.js en het manifest zijn hier niet nodig
for (const f of ['app', 'data', 'demo', 'fitbit', 'grafiek', 'lichaam', 'opslag', 'reken']) fs.copyFileSync(path.join(van, 'js', f + '.js'), path.join(naar, 'js', f + '.js'));
for (const f of fs.readdirSync(path.join(van, 'fonts'))) fs.copyFileSync(path.join(van, 'fonts', f), path.join(naar, 'fonts', f));

let t = fs.readFileSync(path.join(van, 'index.html'), 'utf8');
const vervang = (a, b) => { const n = t.split(a).length - 1; if (n !== 1) throw new Error(`${n} keer gevonden: ${a.slice(0, 80)}`); t = t.replace(a, () => b); };
const zin = 'Een demo van de Fitness hub die Victor Van Sande bouwde: krachttraining bijhouden met enkel sets en een beste set per oefening, met verzonnen gegevens.';
vervang('<html lang="nl">', '<html lang="nl" data-voorproef>');
vervang('<title>Fitness hub</title>', '<!-- Demo voor de hub, gemaakt met tools/fitness-demo.js: pas de app zelf aan, niet dit bestand. Alle gegevens zijn verzonnen. -->\n<title>Fitness hub · demo</title>');
t = t.replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${zin}">
<meta property="og:type" content="website">
<meta property="og:title" content="Fitness hub · demo">
<meta property="og:description" content="${zin}">
<meta property="og:url" content="https://victorvansande.be/hub/fitness/">
<meta property="og:image" content="https://victorvansande.be/hub/assets/og-fitness.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`);
vervang("connect-src 'self' https://api.github.com;", "connect-src 'none';");
t = t.replace(/<meta name="apple-mobile-web-app-title"[^>]*>\n<link rel="manifest"[^>]*>\n<link rel="icon"[^>]*>\n<link rel="apple-touch-icon"[^>]*>/, '<link rel="icon" href="../assets/icons/favicon.svg" type="image/svg+xml">');
if (/manifest|icons\/icon-/.test(t)) throw new Error('de kop van de app is veranderd: kijk de vervangingen na');
vervang('<header class="nav">', '<nav aria-label="Hub"><a class="naar-hub" href="../">← <span>Alle projecten</span></a></nav>\n<header class="nav">');
vervang('<a href="https://victorvansande.be/">', '<a href="../../" target="_top">');
vervang('<script type="module" src="js/app.js"></script>', '<script src="js/naar-hub.js"></script>\n<script type="module" src="js/app.js"></script>');
fs.writeFileSync(path.join(naar, 'index.html'), t);

// In de gsm op de hub staat de demo in een venster van de hub zelf: daar zou de pil de hub nog eens in het toestel openen.
fs.writeFileSync(path.join(naar, 'js', 'naar-hub.js'), "if (self !== top) document.querySelector('.naar-hub').parentNode.remove();\n");
fs.writeFileSync(path.join(naar, 'css', 'style.css'), fs.readFileSync(path.join(van, 'css', 'style.css'), 'utf8') + `
/* Enkel in de demo: terug naar de hub, een vaste pil linksonder zoals op de slaaptracker. Tijdens een training valt ze op gsm weg,
   want dan blijft daar de knop "Eindig training" staan. */
.naar-hub{position:fixed;left:max(16px,env(safe-area-inset-left));bottom:calc(16px + env(safe-area-inset-bottom));z-index:40;display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 14px;border-radius:10px;font-size:14px;font-weight:600;color:var(--ink);text-decoration:none;background:rgba(255,253,251,.86);-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);border:1px solid rgba(59,49,68,.18);box-shadow:0 6px 20px rgba(59,49,68,.10)}
.naar-hub:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
@media(hover:hover){.naar-hub:hover{border-color:var(--ink)}}
@media(max-width:900px){body:has(#vandaag[data-stand=bezig]) .naar-hub{display:none}}
footer{padding-bottom:calc(84px + env(safe-area-inset-bottom))}
@media print{.naar-hub{display:none}}
/* Enkel in de demo: de pagina blijft onzichtbaar tot de app ze getekend heeft (eerst sprong alles
   een fractie van een seconde na het laden op zijn plaats). Na 3 s komt ze er hoe dan ook. */
html[data-voorproef] #w-hub:has(#gw:empty){visibility:hidden;animation:fh-toon 0s 3s forwards}
@keyframes fh-toon{to{visibility:visible}}
`);
console.log('hub/fitness is bijgewerkt');
