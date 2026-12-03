/* Pré-voo Toxicología (fixture): sequência Semiología II / Medicina Familiar / Dermatología / Toxicología com preview → off → volta, caneta OFF, tema e títulos, conta aluno.
   Servidor simulado por slug/conta; Chromium 1440 e 390; 0 rede externa, 0 escrita. Só evidências da fixture: não repete a porta 7/7 nem o real-toxicologia. */
const { serve } = require('./serve.cjs');
const R = []; const ok = (c, m) => { R.push(!!c); console.log((c ? '  ✓ ' : '  ✗ FALHA: ') + m); return !!c; };
const ADMIN = 'aaaaaaaa-0000-4000-8000-00000000adm1', ALUNO = 'bbbbbbbb-0000-4000-8000-0000000alun0';
const M = { 'semiologia-ii': ['semio2', 'Semiología II'], 'medicina-familiar': ['medfam', 'Medicina Familiar'], dermatologia: ['derma', 'Dermatología'], toxicologia: ['toxico', 'Toxicología'], 'medicina-legal': ['medlegal', 'Medicina Legal'] };
const CAT = Object.entries(M).map(([slug, [tab, title]]) => ({ slug, tab, title, sub: '' }));
const fs = require('fs'), path = require('path'); const ASSETS = path.resolve(__dirname, '../../../../Repasso-Med-Site--main/Atual - Copia/assets/');
{ const css = fs.readFileSync(path.join(ASSETS, 'rm-materia-sistema.css'), 'utf8'), js = fs.readFileSync(path.join(ASSETS, 'rm-materia-sistema.js'), 'utf8');
  ok(/ROOT\.setAttribute\('data-rm-tema', S\.slug\)/.test(js) && /classList\.add\('rm-sis-s'\)/.test(js) && /ROOT\.removeAttribute\('data-rm-tema'\)/.test(js) && /classList\.remove\('rm-sis-s'\)/.test(js), 'CONTRATO (produto): attach grava data-rm-tema=<slug> e rm-sis-s; detach remove os dois');
  for (const slug of ['semiologia-ii', 'medicina-familiar', 'dermatologia', 'toxicologia']) ok(css.includes('[data-rm-tema="' + slug + '"]'), `CONTRATO (produto): rm-materia-sistema.css tem o bloco do tema de ${slug}`); }
const temaOk = (s, slug) => s.tema === slug && s.rmSis && s.temaTab === slug && s.sisS;
/* conteúdo LEGADO ativo e visível (contrato do fixture): todas as <section> não ocultas por natureza estão visíveis e há texto real; sem faixa do layout novo. No código antigo (f0aab5d5) a Medicina Legal tinha secVis=0, texto≈220 e a faixa da matéria anterior (reproduz o relato de campo). */
const legadoVisivel = (s) => s.secs > 0 && s.secVis >= 1 && s.secVis === s.secs - s.secHidden && s.texto >= 2000 && s.faixas === 0;
const igualEstado = (a, b) => ['ativa', 'estadoTab', 'rmL2', 'ui', 'faixas', 'banda', 'tema', 'rmSis', 'temaTab', 'sisS', 'secVis', 'texto'].every(k => JSON.stringify(a[k]) === JSON.stringify(b[k]));
const semTema = (s) => s.tema === null && !s.rmSis && s.temaTab === null && !s.sisS;
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const foto = (page) => page.evaluate(() => {
  const vis = (el) => { if (!el) return false; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0 && r.bottom > 0; };
  const act = document.querySelector('#materias-container > .tab-content.active'); const band = document.getElementById('rm-l2-band'); const est = window.RMLayout ? window.RMLayout._estado() : null;
  return { ativa: act && act.id, estadoTab: est && est.tab, rmL2: document.documentElement.classList.contains('rm-l2'), ui: [...document.querySelectorAll('[data-rm-ui]')].filter(vis).length,
    faixas: document.querySelectorAll('#rm-l2-band').length, banda: band && vis(band) ? band.innerText.replace(/\s+/g, ' ') : '', secs: act ? act.querySelectorAll('section').length : 0, secHidden: act ? [...act.querySelectorAll('section')].filter(x => x.hasAttribute('hidden')).length : 0, secVis: act ? [...act.querySelectorAll('section')].filter(vis).length : 0, texto: act ? act.innerText.length : 0, tema: document.documentElement.getAttribute('data-rm-tema'), rmSis: document.documentElement.classList.contains('rm-sis'), temaTab: act && act.getAttribute('data-rm-tema'), sisS: !!act && act.classList.contains('rm-sis-s'),
    penV2: !!(window.RMToolsV2 && window.RMToolsV2.estado && document.querySelector('[data-rm-ui] .rm-tools-v2, .rm-tools-v2, #rm-tools-v2')), v2flag: window.RM_STUDY_V2_ACTIVE === true };
});
(async () => {
  const { chromium } = require(process.env.RM_PLAYWRIGHT || 'playwright');
  const srv = await serve(); const base = 'http://127.0.0.1:' + srv.address().port; const br = await chromium.launch();
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    console.log(`\n=== ${w}×${h} ===`);
    const page = await br.newPage({ viewport: { width: w, height: h } }); const errs = []; page.on('pageerror', e => errs.push(String(e)));
    page.__uid = 'admin'; const preview = new Set(['semiologia-ii', 'medicina-familiar', 'dermatologia', 'toxicologia']);   // medicina-legal fica off
    await page.route('**/get-pilot-flags*', async r => { const s = new URL(r.request().url()).searchParams.get('slug'); const l = page.__uid === 'admin' && preview.has(s);
      await new Promise(f => setTimeout(f, s === 'toxicologia' ? 500 : 60)); r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ slug: s, layout: l, visual: l, pen: false }) }); });
    await page.addInitScript((cat) => { let c; Object.defineProperty(window, 'RM_CATALOGO', { configurable: true, get: () => c, set: () => { c = cat; } });
      let v; Object.defineProperty(window, 'RM_SB', { configurable: true, get: () => v, set: (x) => { if (x && x.auth) x.auth.onAuthStateChange = function (cb) { (window.__cbs = window.__cbs || []).push(cb); return { data: { subscription: { unsubscribe() {} } } }; }; v = x; } });
      const iv = setInterval(() => { if (window.RMPilot) { window.RMPilot._trocarRecarregar(() => { window.__recargas = (window.__recargas || 0) + 1; }); clearInterval(iv); } }, 5); }, CAT);
    await page.goto(`${base}/p.html?slug=semiologia-ii&tab=semio2&uid=${ADMIN}&wait=2500`); await page.waitForFunction('window.__ready===true', { timeout: 120000 }); await page.waitForTimeout(1500);
    const abrir = async (slug, espera = 3000) => { await page.evaluate(([s, t]) => openMateria(s, t), [slug, M[slug][0]]); await page.waitForTimeout(espera); return foto(page); };
    const ligada = (s, slug) => s.ativa === 'tab-' + M[slug][0] && s.estadoTab === 'tab-' + M[slug][0] && s.rmL2 && s.faixas === 1 && norm(s.banda).includes(norm(M[slug][1]).split(' ')[0]) && temaOk(s, slug);
    let s = await foto(page); ok(ligada(s, 'semiologia-ii'), `1 Semiología II (preview): shell e título próprios («${s.banda.slice(0, 40)}»)`);
    const seq = ['medicina-familiar', 'dermatologia', 'toxicologia'];
    for (const slug of seq) { s = await abrir(slug); ok(ligada(s, slug), `2 → ${slug} (preview): shell, título, 1 só faixa e TEMA próprio (data-rm-tema=${s.tema}, aba=${s.temaTab}, rm-sis=${s.rmSis})`); ok(!s.v2flag && !s.penV2, `2 ${slug}: caneta V2 OFF (etapa A)`); }
    /* NEGATIVO: tema errado/remanescente TEM de reprovar a asserção (mutação do DOM vivo, restaurada) */
    s = await abrir('toxicologia', 2200); ok(ligada(s, 'toxicologia'), 'NEG-0 Toxicología: estado base válido');
    { const o = await page.evaluate(() => ({ h: document.documentElement.getAttribute('data-rm-tema'), t: document.getElementById('tab-toxico').getAttribute('data-rm-tema') }));   /* valores ORIGINAIS capturados antes de qualquer mutação */
      const rest = () => page.evaluate((o) => { const h = document.documentElement, t = document.getElementById('tab-toxico'); o.h === null ? h.removeAttribute('data-rm-tema') : h.setAttribute('data-rm-tema', o.h); o.t === null ? t.removeAttribute('data-rm-tema') : t.setAttribute('data-rm-tema', o.t); }, o);
      await page.evaluate(() => document.documentElement.setAttribute('data-rm-tema', 'tema-errado')); { const t = await foto(page); ok(!ligada(t, 'toxicologia'), 'NEG-1 tema ERRADO no <html> faz a asserção FALHAR'); }
      await rest(); await page.evaluate(() => document.getElementById('tab-toxico').removeAttribute('data-rm-tema')); { const t = await foto(page); ok(!ligada(t, 'toxicologia'), 'NEG-2 aba SEM o tema faz a asserção FALHAR'); }
      await rest(); { const t = await foto(page); ok(igualEstado(t, s) && ligada(t, 'toxicologia'), 'NEG-3 restaurado EXATAMENTE (mesmos valores originais), o estado equivale ao original e a asserção volta a PASSAR'); } }
    s = await abrir('medicina-legal', 2200);   /* estado ORIGINAL do produto, SEM mutação: é este que o cenário 3 valida (antes da mutação negativa) */
    ok(s.ativa === 'tab-medlegal' && s.estadoTab === null && !s.rmL2 && s.ui === 0 && s.faixas === 0 && semTema(s), `3 (original, sem mutação) Toxicología → Medicina Legal (off): nenhum shell, tema nem UI (ui=${s.ui}, faixas=${s.faixas}, tema=${s.tema})`);
    ok(legadoVisivel(s), `3 (original) Medicina Legal mostra o conteúdo LEGADO ativo e visível: ${s.secVis} de ${s.secs - s.secHidden} seções visíveis, ${s.texto} caracteres, sem faixa do layout novo`);
    { const orig = await page.evaluate(() => document.documentElement.getAttribute('data-rm-tema'));   /* captura exata (presença/ausência e valor) */
      await page.evaluate(() => document.documentElement.setAttribute('data-rm-tema', 'remanescente')); { const t = await foto(page); ok(!semTema(t), 'NEG-4 tema REMANESCENTE em matéria OFF faz a asserção «sem tema» FALHAR'); }
      await page.evaluate((o) => { const h = document.documentElement; o === null ? h.removeAttribute('data-rm-tema') : h.setAttribute('data-rm-tema', o); }, orig);
      { const t = await foto(page); ok(igualEstado(t, s), 'NEG-5 restaurado EXATAMENTE o atributo original (' + JSON.stringify(orig) + '), o estado equivale ao original medido antes da mutação'); } }
    s = await abrir('toxicologia'); ok(ligada(s, 'toxicologia'), `4 volta a Toxicología: shell e título dela (faixas=${s.faixas})`);
    /* matéria preview → off no servidor (estágio muda) e a conta recarrega a matéria */
    preview.delete('toxicologia'); await page.evaluate(() => { try { const e = window.RMPilot._estado().porSlug; delete e['toxicologia']; } catch (x) {} });
    s = await abrir('semiologia-ii'); ok(ligada(s, 'semiologia-ii'), '5 Toxicología → Semiología II: shell da Semiología II');
    s = await abrir('toxicologia'); ok(s.ativa === 'tab-toxico' && s.estadoTab === null && !s.rmL2 && s.ui === 0 && s.faixas === 0 && semTema(s) && legadoVisivel(s), `5 Toxicología agora OFF (conteúdo legado visível): nenhum resto da Semiología II (ui=${s.ui}, faixas=${s.faixas})`);
    preview.add('toxicologia'); await page.evaluate(() => { try { delete window.RMPilot._estado().porSlug['toxicologia']; } catch (x) {} });
    /* troca rápida com as abas JÁ carregadas (switchTab): o openMateria do harness é fetch assíncrono e o que termina por último ativa a aba (a Toxicología é um arquivo grande), o que dava corrida do HARNESS e não do produto */
    await page.evaluate(() => { window.switchTab('derma'); setTimeout(() => window.switchTab('toxico'), 120); setTimeout(() => window.switchTab('medfam'), 300); }); await page.waitForTimeout(4200); s = await foto(page);
    ok(ligada(s, 'medicina-familiar'), `6 troca rápida Derma→Tox→MF: termina em MF com 1 faixa e título certo («${s.banda.slice(0, 30)}») ${JSON.stringify({ ativa: s.ativa, est: s.estadoTab, faixas: s.faixas, ui: s.ui })}`);
    page.__uid = null; await page.evaluate(() => { window.RM_SB.auth.getSession = async () => ({ data: { session: null } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_OUT', null); } catch (e) {} }); }); await page.waitForTimeout(800); s = await foto(page);
    ok(s.estadoTab === null && !s.rmL2 && s.ui === 0 && semTema(s), '7 logout: nada do admin (nem tema)');
    page.__uid = 'aluno'; await page.evaluate((u) => { window.RM_SB.auth.getSession = async () => ({ data: { session: { access_token: 'tok-aluno', user: { id: u } } } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_IN', { user: { id: u } }); } catch (e) {} }); }, ALUNO); await page.waitForTimeout(800);
    ok((await page.evaluate(() => window.__recargas || 0)) >= 1, '8 entrada da conta aluno: a página recarrega');
    for (const slug of ['toxicologia', 'dermatologia', 'medicina-familiar', 'semiologia-ii']) { s = await abrir(slug, 2400); ok(s.estadoTab === null && !s.rmL2 && s.ui === 0 && s.faixas === 0 && !s.v2flag && semTema(s), `9 aluno em ${slug}: sem layout, tema, UI nem caneta`); }
    ok(errs.length === 0, `0 erros JS (${errs.join(' | ').slice(0, 160)})`); await page.close();
  }
  await br.close(); srv.close(); const n = R.filter(Boolean).length; console.log(`\nsequencia-toxicologia: ${n}/${R.length}`); process.exit(n === R.length ? 0 : 1);
})();
