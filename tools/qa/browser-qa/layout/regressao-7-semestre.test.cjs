/* Regressão integrada das SEIS matérias do 7.º semestre (Neurología, Toxicología, Anestesiología, Dermatología, Oftalmología, Ortopedia) — fixture, sem ativação real.
   Servidor simulado: layout+visual em PRÉVIA (só administrador), caneta OFF (etapa A); aluno = tudo off. Chromium 1440 e 390; 0 rede externa; 0 escrita.
   A: rodízio pelas 6 (shell/título/tema/1 faixa/caneta off)  B: para CADA matéria, prévia → off → volta  C: sequência rápida pseudo-aleatória (semente fixa)  D: logout + aluno nas 6. */
const { serve } = require('./serve.cjs');
const R = []; const ok = (c, m) => { R.push(!!c); console.log((c ? '  ✓ ' : '  ✗ FALHA: ') + m); return !!c; };
const ADMIN = 'aaaaaaaa-0000-4000-8000-00000000adm1', ALUNO = 'bbbbbbbb-0000-4000-8000-0000000alun0';
const M = { neurologia: ['neuro', 'Neurología'], toxicologia: ['toxico', 'Toxicología'], anestesiologia: ['ane', 'Anestesiología'], dermatologia: ['derma', 'Dermatología'], oftalmologia: ['oftalmo', 'Oftalmología'], ortopedia: ['orto', 'Ortopedia'] };
const SL = Object.keys(M); const CAT = SL.map(slug => ({ slug, tab: M[slug][0], title: M[slug][1], sub: '' }));
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const foto = (page) => page.evaluate(() => {
  const vis = (el) => { if (!el) return false; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0 && r.bottom > 0; };
  const act = document.querySelector('#materias-container > .tab-content.active'); const band = document.getElementById('rm-l2-band'); const est = window.RMLayout ? window.RMLayout._estado() : null;
  return { ativa: act && act.id, estadoTab: est && est.tab, rmL2: document.documentElement.classList.contains('rm-l2'), ui: [...document.querySelectorAll('[data-rm-ui]')].filter(vis).length,
    faixas: document.querySelectorAll('#rm-l2-band').length, banda: band && vis(band) ? band.innerText.replace(/\s+/g, ' ') : '', skin: act && act.getAttribute('data-rm-skin'), v2: window.RM_STUDY_V2_ACTIVE === true };
});
(async () => {
  const { chromium } = require(process.env.RM_PLAYWRIGHT || 'playwright');
  const srv = await serve(); const base = 'http://127.0.0.1:' + srv.address().port; const br = await chromium.launch();
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    console.log(`\n=== ${w}×${h} ===`);
    const page = await br.newPage({ viewport: { width: w, height: h } }); const errs = []; page.on('pageerror', e => errs.push(String(e)));
    page.__uid = 'admin'; const on = new Set(SL);
    await page.route('**/get-pilot-flags*', async r => { const s = new URL(r.request().url()).searchParams.get('slug'); const l = page.__uid === 'admin' && on.has(s);
      await new Promise(f => setTimeout(f, 40 + (s.length * 13) % 220)); r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ slug: s, layout: l, visual: l, pen: false }) }); });
    await page.addInitScript((cat) => { let c; Object.defineProperty(window, 'RM_CATALOGO', { configurable: true, get: () => c, set: () => { c = cat; } });
      let v; Object.defineProperty(window, 'RM_SB', { configurable: true, get: () => v, set: (x) => { if (x && x.auth) x.auth.onAuthStateChange = function (cb) { (window.__cbs = window.__cbs || []).push(cb); return { data: { subscription: { unsubscribe() {} } } }; }; v = x; } });
      const iv = setInterval(() => { if (window.RMPilot) { window.RMPilot._trocarRecarregar(() => { window.__recargas = (window.__recargas || 0) + 1; }); clearInterval(iv); } }, 5); }, CAT);
    await page.goto(`${base}/p.html?slug=dermatologia&tab=derma&uid=${ADMIN}&wait=2500`); await page.waitForFunction('window.__ready===true', { timeout: 120000 }); await page.waitForTimeout(1500);
    for (const slug of SL.filter(x => x !== 'dermatologia')) { await page.evaluate(([s, t]) => openMateria(s, t), [slug, M[slug][0]]); await page.waitForTimeout(2600); }
    const ir = async (slug, espera = 2600) => { await page.evaluate((t) => window.switchTab(t), M[slug][0]); await page.waitForTimeout(espera); return foto(page); };
    const limpa = (slug) => page.evaluate((s) => { try { delete window.RMPilot._estado().porSlug[s]; } catch (e) {} }, slug);
    const lig = (s, slug) => s.ativa === 'tab-' + M[slug][0] && s.estadoTab === s.ativa && s.rmL2 && s.faixas === 1 && norm(s.banda).includes(norm(M[slug][1]).split(' ')[0]);
    const nada = (s, slug) => s.ativa === 'tab-' + M[slug][0] && s.estadoTab === null && !s.rmL2 && s.ui === 0 && s.faixas === 0;
    /* A */
    for (const slug of SL.concat([SL[0]])) { const s = await ir(slug); ok(lig(s, slug), `A ${slug}: shell, título e 1 faixa (skin=${s.skin})`); ok(!s.v2, `A ${slug}: caneta V2 OFF`); }
    /* B */
    for (const x of SL) { const outra = SL[(SL.indexOf(x) + 1) % SL.length];
      await ir(outra); on.delete(x); await limpa(x); let s = await ir(x); ok(nada(s, x), `B ${x} em OFF (vindo de ${outra} ligada): nenhum resto de shell/tema/UI (ui=${s.ui}, faixas=${s.faixas})`);
      s = await ir(outra); ok(lig(s, outra), `B volta a ${outra}: shell certo, 1 faixa`);
      on.add(x); await limpa(x); s = await ir(x); ok(lig(s, x), `B ${x} de novo em PRÉVIA: shell e título voltam`); }
    /* C: sequência rápida com semente fixa */
    let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff; const pass = [];
    for (let i = 0; i < 14; i++) pass.push(SL[Math.floor(rnd() * SL.length)]);
    await page.evaluate((p) => { p.forEach((t, i) => setTimeout(() => window.switchTab(t), i * 90)); }, pass.map(x => M[x][0])); await page.waitForTimeout(5500);
    { const s = await foto(page), ult = pass[pass.length - 1]; ok(lig(s, ult), `C 14 trocas a 90 ms (…${pass.slice(-3).join('→')}): termina na última com shell certo e 1 faixa (ativa=${s.ativa}, estado=${s.estadoTab}, faixas=${s.faixas})`); }
    /* D */
    page.__uid = null; await page.evaluate(() => { window.RM_SB.auth.getSession = async () => ({ data: { session: null } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_OUT', null); } catch (e) {} }); }); await page.waitForTimeout(900);
    { const s = await foto(page); ok(s.estadoTab === null && !s.rmL2 && s.ui === 0, 'D logout: nada do administrador'); }
    page.__uid = 'aluno'; await page.evaluate((u) => { window.RM_SB.auth.getSession = async () => ({ data: { session: { access_token: 'tok-aluno', user: { id: u } } } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_IN', { user: { id: u } }); } catch (e) {} }); }, ALUNO); await page.waitForTimeout(900);
    ok((await page.evaluate(() => window.__recargas || 0)) >= 1, 'D entra aluno: a página recarrega');
    for (const slug of SL) { const s = await ir(slug, 2200); ok(nada(s, slug) && !s.v2, `D aluno em ${slug}: sem layout, tema, UI nem caneta`); }
    ok(errs.length === 0, `0 erros JS (${errs.join(' | ').slice(0, 160)})`); await page.close();
  }
  await br.close(); srv.close(); const n = R.filter(Boolean).length; console.log(`\nregressao-7-semestre: ${n}/${R.length}`); process.exit(n === R.length ? 0 : 1);
})();
