/* Validação INDEPENDENTE da #805 (Claude 1): troca entre matérias LIGADA→LIGADA→NEGADA→volta, troca rápida e troca de conta; desktop e celular.
   Servidor simulado: admin = semiologia-ii e dermatologia ligadas (prévia), medicina-legal off; aluno = tudo off. Sem rede externa, sem escrita. */
const { serve } = require('./serve.cjs');
const R = []; const ok = (c, m) => { R.push(!!c); console.log((c ? '  ✓ ' : '  ✗ FALHA: ') + m); return !!c; };
const ADMIN = 'aaaaaaaa-0000-4000-8000-00000000adm1';
const CAT = [{ slug: 'semiologia-ii', tab: 'semio2', title: 'Semiología II', sub: '' }, { slug: 'dermatologia', tab: 'derma', title: 'Dermatología', sub: '' }, { slug: 'medicina-legal', tab: 'medlegal', title: 'Medicina Legal', sub: '' }];
const foto = (page) => page.evaluate(() => {
  const vis = (el) => { if (!el) return false; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight + 4000; };
  const band = document.getElementById('rm-l2-band'); const act = (document.querySelector('#materias-container > .tab-content.active') || {}).id;
  const est = window.RMLayout ? window.RMLayout._estado() : null;
  return { ativa: act, estadoTab: est && est.tab, rmL2: document.documentElement.classList.contains('rm-l2'), ui: [...document.querySelectorAll('[data-rm-ui]')].filter(vis).length,
    banda: band && vis(band) ? band.innerText.replace(/\s+/g, ' ').slice(0, 60) : null, nShell: document.querySelectorAll('#rm-l2-band').length };
});
(async () => {
  const { chromium } = require(process.env.RM_PLAYWRIGHT || 'playwright');
  const srv = await serve(); const base = 'http://127.0.0.1:' + srv.address().port; const br = await chromium.launch();
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    console.log(`\n=== ${w}×${h} ===`);
    const page = await br.newPage({ viewport: { width: w, height: h } }); const errs = []; page.on('pageerror', e => errs.push(String(e)));
    page.__uid = 'admin'; const lig = (s, u) => u === 'admin' && (s === 'semiologia-ii' || (s === 'dermatologia' && !page.__dermOff));
    await page.route('**/get-pilot-flags*', async r => { const s = new URL(r.request().url()).searchParams.get('slug'); const l = lig(s, page.__uid);
      await new Promise(f => setTimeout(f, s === 'dermatologia' ? 700 : 80));   // resposta lenta de Dermatología: provoca a corrida em troca rápida
      r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ slug: s, layout: l, visual: l, pen: false }) }); });
    await page.addInitScript((cat) => { let c; Object.defineProperty(window, 'RM_CATALOGO', { configurable: true, get: () => c, set: () => { c = cat; } });
      let v; Object.defineProperty(window, 'RM_SB', { configurable: true, get: () => v, set: (x) => { if (x && x.auth) x.auth.onAuthStateChange = function (cb) { (window.__cbs = window.__cbs || []).push(cb); return { data: { subscription: { unsubscribe() {} } } }; }; v = x; } });
      const iv = setInterval(() => { if (window.RMPilot) { window.RMPilot._trocarRecarregar(() => { window.__recargas = (window.__recargas || 0) + 1; }); clearInterval(iv); } }, 5); }, CAT);
    await page.goto(`${base}/p.html?slug=semiologia-ii&tab=semio2&uid=${ADMIN}&wait=2500`); await page.waitForFunction('window.__ready===true', { timeout: 120000 }); await page.waitForTimeout(1500);
    let s = await foto(page); ok(s.estadoTab === 'tab-semio2' && s.rmL2, `S1 Semiología II (piloto): shell dela (${s.estadoTab})`);
    await page.evaluate(() => openMateria('dermatologia', 'derma')); await page.waitForTimeout(2800); s = await foto(page);
    ok(s.ativa === 'tab-derma' && s.estadoTab === 'tab-derma' && s.nShell === 1, `S2 Semiología II → Dermatología (ambas ligadas): shell é o de Dermatología e só há 1 faixa (estado=${s.estadoTab}, faixas=${s.nShell}, banda=«${s.banda}»)`);
    ok(!!s.banda && /Dermatolog/i.test(s.banda) && !/Semiolog/i.test(s.banda), `S2 a faixa está VISÍVEL e traz o título de Dermatología, não o da Semiología II («${s.banda}»)`);
    await page.evaluate(() => openMateria('medicina-legal', 'medlegal')); await page.waitForTimeout(2000); s = await foto(page);
    ok(s.ativa === 'tab-medlegal' && s.estadoTab === null && !s.rmL2 && s.ui === 0, `S3 → Medicina Legal (off): nada de shell (estado=${s.estadoTab}, rm-l2=${s.rmL2}, ui=${s.ui})`);
    await page.evaluate(() => openMateria('semiologia-ii', 'semio2')); await page.waitForTimeout(2500); s = await foto(page);
    ok(s.ativa === 'tab-semio2' && s.estadoTab === 'tab-semio2' && s.nShell === 1, `S4 volta a Semiología II: shell dela, 1 faixa (estado=${s.estadoTab})`);
    /* troca rápida: Semiología II → Dermatología (lenta) → Medicina Legal (off) antes de a resposta de Dermatología chegar */
    await page.evaluate(() => { openMateria('dermatologia', 'derma'); setTimeout(() => openMateria('medicina-legal', 'medlegal'), 150); }); await page.waitForTimeout(3500); s = await foto(page);
    ok(s.ativa === 'tab-medlegal' && s.estadoTab === null && !s.rmL2 && s.ui === 0 && s.nShell === 0, `S5 troca rápida (Derma lenta → Med. Legal antes da resposta): a resposta atrasada NÃO monta shell por cima (estado=${s.estadoTab}, ui=${s.ui}, faixas=${s.nShell})`);
    await page.evaluate(() => { openMateria('semiologia-ii', 'semio2'); setTimeout(() => openMateria('dermatologia', 'derma'), 100); setTimeout(() => openMateria('semiologia-ii', 'semio2'), 250); }); await page.waitForTimeout(4000); s = await foto(page);
    ok(s.ativa === 'tab-semio2' && s.estadoTab === 'tab-semio2' && s.nShell === 1, `S6 vai-e-volta rápido Semio→Derma→Semio: termina com o shell da Semiología II e 1 faixa (estado=${s.estadoTab}, faixas=${s.nShell})`);
    /* variante do relato do proprietário: Dermatología NEGADA para a conta (ex.: fora da lista) logo depois da Semiología II ligada */
    page.__dermOff = true; await page.evaluate(() => openMateria('semiologia-ii', 'semio2')); await page.waitForTimeout(2500);
    await page.evaluate(() => { try { window.RMPilot._estado().porSlug['dermatologia'] = undefined; } catch (e) {} });
    await page.evaluate(() => openMateria('dermatologia', 'derma')); await page.waitForTimeout(3000); s = await foto(page);
    ok(s.ativa === 'tab-derma' && s.estadoTab === null && !s.rmL2 && s.ui === 0, `S9 Semiología II → Dermatología NEGADA: o shell da Semiología II não permanece (estado=${s.estadoTab}, rm-l2=${s.rmL2}, ui=${s.ui}, banda=«${s.banda}»)`);
    page.__dermOff = false;
    /* logout + aluno */
    page.__uid = null; await page.evaluate(() => { window.RM_SB.auth.getSession = async () => ({ data: { session: null } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_OUT', null); } catch (e) {} }); }); await page.waitForTimeout(800); s = await foto(page);
    ok(s.estadoTab === null && !s.rmL2 && s.ui === 0, 'S7 logout: nada do shell do admin');
    page.__uid = 'aluno'; await page.evaluate((u) => { window.RM_SB.auth.getSession = async () => ({ data: { session: { access_token: 'tok-aluno', user: { id: u } } } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_IN', { user: { id: u } }); } catch (e) {} }); }, 'bbbbbbbb-0000-4000-8000-0000000alun0'); await page.waitForTimeout(800); s = await foto(page);
    ok((await page.evaluate(() => window.__recargas || 0)) >= 1 && s.estadoTab === null && s.ui === 0, 'S8 entra aluno: recarrega e nenhum shell/UI do admin');
    ok(errs.length === 0, `0 erros JS (${errs.join(' | ').slice(0, 200)})`); await page.close();
  }
  await br.close(); srv.close(); const n = R.filter(Boolean).length; console.log(`\ntroca-independente: ${n}/${R.length}`); process.exit(n === R.length ? 0 : 1);
})();
