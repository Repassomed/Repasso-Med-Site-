/* Página de apertura + navegación por bloque en TODAS las materias candidatas, y reintento del cargador.
   Uso: node apertura-todas.test.cjs            (27 materias a 1280 y 390, 4 páginas a la vez)
        node apertura-todas.test.cjs guarani,biologia   (solo esas) */
const { serve } = require('./serve.cjs');
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const SITE = path.join(__dirname, '../../../../Repasso-Med-Site--main/Atual - Copia');
const pilot = fs.readFileSync(path.join(SITE, 'assets/rm-pilot.js'), 'utf8');
const CAND = /CANDIDATAS\s*=\s*\[([\s\S]*?)\]/.exec(pilot)[1].match(/'([^']+)'/g).map(x => x.slice(1, -1));
const lista = process.argv[2] ? process.argv[2].split(',') : CAND;
let mal = 0, bien = 0;
const ok = (c, t, d) => { if (c) bien++; else { mal++; console.log('  ✗ FALHA: ' + t + (d === undefined ? '' : ' → ' + JSON.stringify(d).slice(0, 400))); } };

async function abrir(br, base, slug, w, flags) {
  const html = fs.readFileSync(path.join(SITE, 'netlify/functions/materias-privadas/' + slug + '.html'), 'utf8');
  const tab = /id="tab-([^"]+)"/.exec(html)[1];
  const p = await br.newPage({ viewport: { width: w, height: 844 } }); p.errs = [];
  p.on('pageerror', e => p.errs.push(e.message));
  await p.route(/fonts\.g|google|youtube/, r => r.abort());
  p.pedidos = 0;
  await p.route('**/get-pilot-flags*', r => { p.pedidos++; return flags(r, slug, p.pedidos); });
  await p.addInitScript(([s, t]) => { let v; Object.defineProperty(window, 'RM_CATALOGO', { configurable: true, get() { return v; }, set() { v = [{ slug: s, tab: t, title: s, sub: '' }]; } }); }, [slug, tab]);
  await p.goto(`${base}/p.html?slug=${slug}&tab=${tab}&wait=300`);
  await p.waitForFunction('window.__ready', null, { timeout: 60000 });
  return p;
}
const SI = (r, slug) => r.fulfill({ json: { slug, layout: true, visual: true, pen: false, audio: false } });
const indice = (p, ms) => p.waitForFunction(() => window.RMIndice && window.RMIndice.ativo(), null, { timeout: ms }).then(() => true, () => false);

async function materia(br, base, slug, w) {
  const p = await abrir(br, base, slug, w, SI), T = `${slug} · ${w}px · `;
  if (!await indice(p, 20000)) { ok(false, T + 'la página de apertura no apareció', p.errs); return p.close(); }
  await p.waitForTimeout(300);
  const r = await p.evaluate(() => {
    const lin = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };
    const L = c => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]);
    const rgb = s => { const d = document.createElement('i'); d.style.color = s; document.body.appendChild(d); const m = getComputedStyle(d).color.match(/[\d.]+/g).map(Number); d.remove(); return m; };
    const B = window.RMSistema.secciones().filter(s => s.c.tipo === 'bloque');
    return { ov: document.documentElement.scrollWidth - innerWidth,
      fuera: window.RMSistema.secciones().filter(s => s.c.tipo === 'otro' && /^BLOQUE\s+\d/i.test(s.marcador)).map(s => s.id),
      b: B.map(s => { const c = document.querySelector('.rm-sis-card[data-rm-go="' + s.id + '"]'), st = c && getComputedStyle(c);
        const col = st ? rgb(st.getPropertyValue('--cap-strong').trim()) : null, l = col && L(col);
        return { id: s.id, card: !!c, exp: !!c && !!(c.getAttribute('aria-expanded') || c.querySelector('[aria-expanded]') || c.closest('.rm-ix-card, .rm-ix-item')), t: c && c.querySelector('.rm-sis-card-t').innerText, col, k: col && 1.05 / (l + .05), n: s.c.n, parte: s.parte }; }) };
  });
  ok(r.ov <= 0, T + 'desborde horizontal en el índice', r.ov);
  ok(r.fuera.length === 0, T + 'ningún bloque del contenido queda fuera del índice', r.fuera);
  ok(r.b.length > 0 && r.b.every(b => b.card), T + 'cada bloque tiene su tarjeta en el índice', r.b.filter(b => !b.card).map(b => b.id));
  ok(r.b.every(b => b.exp), T + 'cada tarjeta se puede abrir', r.b.filter(b => !b.exp).map(b => b.id));
  ok(r.b.every(b => b.t && !/^\s*(\d+\s*·|parte \d)/i.test(b.t)), T + 'títulos sin numeración repetida', r.b.map(b => b.t));
  await p.evaluate(() => document.querySelectorAll('.rm-sis-card-art img').forEach(i => { i.loading = 'eager'; }));
  const art = await p.waitForFunction(() => { const c = [...document.querySelectorAll('.rm-ix-card')], i = [...document.querySelectorAll('.rm-ix-card .rm-sis-card-art img')]; return c.length > 0 && i.length === c.length && i.every(x => x.complete && x.naturalWidth > 0); }, null, { timeout: 15000 }).then(() => true, () => false);
  ok(art, T + 'cada tarjeta de bloque muestra su ilustración', await p.evaluate(() => [...document.querySelectorAll('.rm-ix-card')].filter(c => { const i = c.querySelector('.rm-sis-card-art img'); return !i || !i.naturalWidth; }).map(c => c.dataset.rmGo)));
  ok(r.b.every(b => b.k >= 4.5), T + 'contraste del color del bloque ≥ 4,5 sobre blanco', r.b.filter(b => !(b.k >= 4.5)).map(b => [b.id, b.k]));
  ok(r.b.every((b, i) => !i || (b.n === r.b[i - 1].n && b.parte ? true : String(b.col) !== String(r.b[i - 1].col))), T + 'bloques vecinos con color distinto (las partes de un mismo bloque lo comparten)', r.b.map(b => [b.n, b.parte, String(b.col)]));
  const medio = r.b[Math.min(1, r.b.length - 1)].id;
  await p.evaluate(b => window.RMNav.go({ view: 'block', block: b }), medio); await p.waitForTimeout(900);
  const v = await p.evaluate(() => ({ ov: document.documentElement.scrollWidth - innerWidth,
    vis: window.RMSistema.secciones().filter(s => s.el.offsetParent !== null || s.el.getClientRects().length).map(s => s.id),
    crumb: (() => { const c = document.querySelector('.rm-nav-crumb'); if (!c) return null; const q = c.getBoundingClientRect(); return { top: Math.round(q.top), t: c.innerText }; })(),
    pg: [...document.querySelectorAll('.rm-nav-pager a')].filter(e => e.getClientRects().length).map(e => e.innerText.replace(/\s+/g, ' ').trim()) }));
  ok(v.vis.length === 1 && v.vis[0] === medio, T + 'al abrir un bloque solo se ve ese bloque', v.vis);
  ok(v.crumb && /Índice general/.test(v.crumb.t) && v.crumb.top >= 0 && v.crumb.top < 300, T + '«Índice general» visible arriba al abrir', v.crumb);
  ok(v.pg.some(t => /índice general/i.test(t)) && v.pg.some(t => /inicio del bloque/i.test(t)) && v.pg.some(t => /siguiente/i.test(t)), T + 'final del bloque: siguiente · inicio del bloque · índice general', v.pg);
  ok(v.ov <= 0, T + 'desborde horizontal en el bloque', v.ov);
  ok(p.errs.length === 0, T + 'errores JS', p.errs);
  await p.close();
}

(async () => {
  ok(!CAND.includes('bioestadistica') && !CAND.some(s => /imagen/.test(s)), 'Bioestadística e Imagenología siguen fuera de las candidatas', CAND);
  const srv = await serve(), base = 'http://127.0.0.1:' + srv.address().port, br = await chromium.launch();
  const cola = lista.flatMap(s => [[s, 1280], [s, 390]]);
  const obrero = async () => { while (cola.length) { const [s, w] = cola.shift(); try { await materia(br, base, s, w); } catch (e) { ok(false, `${s} · ${w}px · ${e.message}`); } } };
  await Promise.all([obrero(), obrero(), obrero(), obrero()]);
  if (!process.argv[2]) {
    /* cargador: falla pasajera → se recupera sola; «no» del servidor → definitivo; caída total → intentos limitados */
    let p = await abrir(br, base, 'guarani', 1280, (r, s, n) => n === 1 ? r.abort() : SI(r, s));
    ok(await indice(p, 9000), 'falla de red al abrir: la página de apertura aparece sola en segundos'); await p.close();
    p = await abrir(br, base, 'guarani', 1280, (r, s) => r.fulfill({ json: { slug: s, layout: false, visual: false, pen: false } }));
    await p.waitForTimeout(4000); ok(p.pedidos === 1 && !await p.evaluate(() => document.documentElement.classList.contains('rm-l2')), 'el «no» del servidor es definitivo (sin reintentos)', p.pedidos); await p.close();
    p = await abrir(br, base, 'guarani', 1280, r => r.abort());
    await p.waitForTimeout(32000); ok(p.pedidos === 4 && !await p.evaluate(() => document.documentElement.classList.contains('rm-l2')), 'caída total: 1 intento + 3 reintentos y nada más, página normal', p.pedidos); await p.close();
  }
  await br.close(); srv.close();
  console.log(`\n${mal ? 'FALHOU' : 'OK'} · ${bien} comprobaciones correctas · ${mal} fallas · ${lista.length} materias`);
  process.exit(mal ? 1 : 0);
})();
