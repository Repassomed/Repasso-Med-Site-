/* Troca de matéria LIGADA → matéria candidata NEGADA pelo servidor (off / sem acesso), e troca de conta depois.
   Origem: casos C e I do race.test.cjs (4 falhas «shell desanexado», pré-existentes desde que biologia/dermatologia/… entraram em CANDIDATAS):
   o rm-pilot.js perguntava ao servidor, recebia layout:false e saía SEM desativar ⇒ a faixa/índice/tema da matéria anterior ficavam
   por cima da matéria em `off`. Correção: `!f.layout` ⇒ desativar() (o mesmo caminho das matérias fora da lista).
   Fixture: Supabase e get-pilot-flags simulados por slug/conta; 0 rede externa; 0 escrita.
   Uso: export NODE_PATH=$(npm root -g); node tools/qa/browser-qa/layout/troca-materia-negada.test.cjs  */
const { serve } = require('./serve.cjs');
const R = []; const ok = (c, m) => { R.push(!!c); console.log((c ? '  ✓ ' : '  ✗ FALHA: ') + m); return !!c; };
const ADMIN = 'aaaaaaaa-0000-4000-8000-00000000adm1', ALUNO = 'bbbbbbbb-0000-4000-8000-0000000alun0';
const CAT = [{ slug: 'dermatologia', tab: 'derma', title: 'Dermatología', sub: '' }, { slug: 'medicina-legal', tab: 'medlegal', title: 'Medicina Legal', sub: '' }];
const foto = (page) => page.evaluate(() => {
  const vis = (el) => { if (!el) return false; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; };
  const band = document.getElementById('rm-l2-band');
  return { ativa: (document.querySelector('#materias-container > .tab-content.active') || {}).id, rmL2: document.documentElement.classList.contains('rm-l2'),
    estado: window.RMLayout ? window.RMLayout._estado() : null, uiVisiveis: [...document.querySelectorAll('[data-rm-ui]')].filter(vis).length,
    banda: band && vis(band) ? band.innerText.replace(/\s+/g, ' ').slice(0, 80) : null,
    indiceVisivel: [...document.querySelectorAll('.rm-l2-block-link[data-target]')].filter(vis).length,
    sistema: document.documentElement.getAttribute('data-rm-sistema') || [...document.querySelectorAll('[data-rm-sis],[data-rm-tema]')].length,
    porSlug: window.RMPilot && window.RMPilot._estado().porSlug, recargas: window.__recargas || 0 };
});
async function controle(br, base, w, h, destinoForaDaLista) {
  const page = await br.newPage({ viewport: { width: w, height: h } }); const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.route('**/get-pilot-flags*', r => { const s = new URL(r.request().url()).searchParams.get('slug'); const lig = s === 'semiologia-ii';
    r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ slug: s, layout: lig, visual: false, pen: false }) }); });
  if (destinoForaDaLista) await page.addInitScript(() => { let v; Object.defineProperty(window, 'RM_CATALOGO', { configurable: true, get: () => v, set: (x) => { v = x.map(e => e.tab === 'bio' ? Object.assign({}, e, { slug: 'fora-da-lista' }) : e); } }); });
  await page.goto(`${base}/p.html?slug=semiologia-ii&tab=semio2&uid=${ADMIN}&wait=1800`); await page.waitForFunction('window.__ready===true', { timeout: 120000 }); await page.waitForTimeout(600);
  ok(!!(await page.evaluate(() => window.RMLayout && window.RMLayout._estado())), `${w}: Semiología II (ligada) com shell anexado`);
  await page.evaluate(() => openMateria('biologia', 'bio')); await page.waitForTimeout(1500);
  const s = await foto(page);
  ok(s.ativa === 'tab-bio' && s.estado === null && !s.rmL2 && s.uiVisiveis === 0, `${w}: Biología ${destinoForaDaLista ? '(fora da lista)' : '(candidata NEGADA)'} sem nada do shell anterior (estado=${JSON.stringify(s.estado)}, rm-l2=${s.rmL2}, UI visível=${s.uiVisiveis})`);
  ok(errs.length === 0, `${w}: 0 erros JS`);
  await page.close();
}
(async () => {
  const { chromium } = require(process.env.RM_PLAYWRIGHT || 'playwright');
  const srv = await serve(); const base = 'http://127.0.0.1:' + srv.address().port; const br = await chromium.launch();
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    console.log(`\n=== ${w}×${h} · Dermatología (prévia admin) → Medicina Legal (off) → logout → aluno ===`);
    const page = await br.newPage({ viewport: { width: w, height: h } }); const errs = []; page.on('pageerror', e => errs.push(String(e)));
    const pedidos = [];
    await page.route('**/get-pilot-flags*', r => { const s = new URL(r.request().url()).searchParams.get('slug'); const uid = page.__uid; pedidos.push(s + '@' + uid);
      const lig = s === 'dermatologia' && uid === 'admin';   // servidor: Dermatología `preview` ⇒ só admin; Medicina Legal `off` ⇒ ninguém
      r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ slug: s, layout: lig, visual: lig, pen: false }) }); });
    page.__uid = 'admin';
    await page.addInitScript((cat) => {
      let c; Object.defineProperty(window, 'RM_CATALOGO', { configurable: true, get: () => c, set: () => { c = cat; } });
      let v; Object.defineProperty(window, 'RM_SB', { configurable: true, get: () => v, set: (x) => { if (x && x.auth) x.auth.onAuthStateChange = function (cb) { (window.__cbs = window.__cbs || []).push(cb); return { data: { subscription: { unsubscribe() { window.__cbs = window.__cbs.filter(z => z !== cb); } } } }; }; v = x; } });
      const iv = setInterval(() => { if (window.RMPilot) { window.RMPilot._trocarRecarregar(() => { window.__recargas = (window.__recargas || 0) + 1; }); clearInterval(iv); } }, 5);
    }, CAT);
    await page.goto(`${base}/p.html?slug=dermatologia&tab=derma&uid=${ADMIN}&wait=2500`); await page.waitForFunction('window.__ready===true', { timeout: 120000 }); await page.waitForTimeout(1500);
    let s = await foto(page); console.log('   1 Dermatología:', JSON.stringify({ ...s, porSlug: undefined }));
    ok(s.estado && s.estado.tab === 'tab-derma', '1. admin em Dermatología (prévia): Layout V2 anexado');
    await page.evaluate(() => openMateria('medicina-legal', 'medlegal')); await page.waitForTimeout(2000);
    s = await foto(page); console.log('   2 Medicina Legal:', JSON.stringify(s));
    ok(s.ativa === 'tab-medlegal' && s.porSlug['medicina-legal'] && s.porSlug['medicina-legal'].layout === false, '2. Medicina Legal ativa e o servidor NEGOU o layout (off)');
    ok(s.estado === null && !s.rmL2 && s.uiVisiveis === 0, `2. nada do Layout V2 de Dermatología sobra visível em Medicina Legal (estado=${JSON.stringify(s.estado)}, rm-l2=${s.rmL2}, UI visível=${s.uiVisiveis}, faixa=«${s.banda}», índice=${s.indiceVisivel} links)`);
    
    /* logout sem recarregar (todas as assinaturas recebem SIGNED_OUT) */
    page.__uid = null;
    await page.evaluate(() => { window.RM_SB.auth.getSession = async () => ({ data: { session: null } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_OUT', null); } catch (e) {} }); });
    await page.waitForTimeout(800);
    s = await foto(page); console.log('   3 logout:', JSON.stringify({ ...s, porSlug: Object.keys(s.porSlug) }));
    ok(s.estado === null && !s.rmL2 && s.uiVisiveis === 0, '3. depois do logout, nenhum resto do Layout V2');
    ok(Object.keys(s.porSlug).length === 0, '3. cache de respostas do servidor da conta anterior descartado');
    /* entra o aluno (SIGNED_IN, outra conta) */
    page.__uid = 'aluno';
    await page.evaluate((u) => { window.RM_SB.auth.getSession = async () => ({ data: { session: { access_token: 'tok-aluno', user: { id: u } } } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_IN', { user: { id: u } }); } catch (e) {} }); }, ALUNO);
    await page.waitForTimeout(800);
    s = await foto(page); console.log('   4 aluno:', JSON.stringify({ ...s }));
    ok(s.recargas >= 1, `4. entrada de outra conta depois de algo ligado ⇒ a página RECARREGA (recargas=${s.recargas}); nada da sessão do admin sobrevive`);
    ok(s.estado === null && s.uiVisiveis === 0, '4. aluno: nenhum shell/UI do admin');
    console.log('   pedidos ao servidor:', pedidos.join(', '));
    ok(errs.length === 0, `0 erros JS (${errs.join(' | ')})`);
    await page.close();
  }
  for (const [w, h] of [[1440, 900], [390, 844]]) { await controle(br, base, w, h, false); await controle(br, base, w, h, true); }
  await br.close(); srv.close();
  const n = R.filter(Boolean).length; console.log(`\ntroca-materia-negada: ${n}/${R.length} verificações OK`); process.exit(n === R.length ? 0 : 1);
})();
