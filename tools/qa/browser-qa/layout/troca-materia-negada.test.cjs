/* Troca de matéria com o Layout V2 / tema ligados — relato do proprietário em produção (02/12): «a troca de matéria mantém o layout de
   Semiología II e não mostra a matéria nova». Origem técnica: casos C e I do race.test.cjs (4 falhas «shell desanexado»).

   Causa: o rm-pilot.js perguntava ao servidor pela matéria nova e, com layout:false, saía SEM desativar ⇒ faixa/índice/tema/navegação
   por bloco da matéria anterior ficavam por cima da matéria em `off`. E, enquanto a resposta não chegava, o shell antigo seguia visível
   e clicável. Correção (só rm-pilot.js): (1) `!f.layout` ⇒ desativar(); (2) mudou a aba ligada ⇒ desativar() NA HORA, antes de perguntar.

   Fixture: get-pilot-flags e Supabase simulados por matéria/conta; 0 rede externa; 0 escrita. Servidor simulado (conta admin):
     semiologia-ii (piloto) layout+tema · dermatologia `preview` layout+tema · medicina-familiar `preview` layout+tema ·
     medicina-legal `off` · imagenologia FORA das candidatas (não pergunta). Conta aluno: tudo negado.
   Cenas: S sequência real · R trocas rápidas A→B→C · D resposta atrasada (shell antigo não visível/clicável durante a espera) ·
          F falha HTTP do servidor · L falha de carga dos módulos · C logout → conta de aluno. Desktop 1440 e celular 390.
   Uso: export NODE_PATH=$(npm root -g); node tools/qa/browser-qa/layout/troca-materia-negada.test.cjs */
const { serve } = require('./serve.cjs');
let N = 0, F = 0; const ok = (c, m) => { N++; if (!c) F++; console.log((c ? '    ✓ ' : '    ✗ FALHA: ') + m); return !!c; };
const ADMIN = 'aaaaaaaa-0000-4000-8000-00000000adm1', ALUNO = 'bbbbbbbb-0000-4000-8000-0000000alun0';
const CAT = [
  { slug: 'semiologia-ii', tab: 'semio2', title: 'Semiología II', sub: '' }, { slug: 'dermatologia', tab: 'derma', title: 'Dermatología', sub: '' },
  { slug: 'medicina-familiar', tab: 'medfam', title: 'Medicina Familiar', sub: '' }, { slug: 'medicina-legal', tab: 'medlegal', title: 'Medicina Legal', sub: '' },
  { slug: 'imagenologia', tab: 'imagen', title: 'Imagenología', sub: '' }];
const TITULO = Object.fromEntries(CAT.map(c => [c.tab, c.title]));
const LIGADAS = { 'semiologia-ii': 1, dermatologia: 1, 'medicina-familiar': 1 };

async function nova(br, base, w, h, { inicio = 'semiologia-ii', atraso = {}, http500 = [], abortar = [] } = {}) {
  const page = await br.newPage({ viewport: { width: w, height: h } }); const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const ctx = { page, errs, pedidos: [], conta: 'admin' };
  await page.route('**/get-pilot-flags*', async r => {
    const s = new URL(r.request().url()).searchParams.get('slug'); ctx.pedidos.push(s + '@' + ctx.conta);
    if (atraso[s]) await new Promise(z => setTimeout(z, atraso[s]));
    if (http500.includes(s)) return r.fulfill({ status: 500, body: 'x' });
    const lig = ctx.conta === 'admin' && !!LIGADAS[s];
    r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ slug: s, layout: lig, visual: lig, pen: false }) });
  });
  for (const a of abortar) await page.route(a, r => r.abort());
  await page.addInitScript((cat) => {
    let c; Object.defineProperty(window, 'RM_CATALOGO', { configurable: true, get: () => c, set: () => { c = cat; } });
    let v; Object.defineProperty(window, 'RM_SB', { configurable: true, get: () => v, set: (x) => { if (x && x.auth) x.auth.onAuthStateChange = function (cb) { (window.__cbs = window.__cbs || []).push(cb); return { data: { subscription: { unsubscribe() { window.__cbs = window.__cbs.filter(z => z !== cb); } } } }; }; v = x; } });
    const iv = setInterval(() => { if (window.RMPilot) { window.RMPilot._trocarRecarregar(() => { window.__recargas = (window.__recargas || 0) + 1; }); clearInterval(iv); } }, 5);
  }, CAT);
  const tab = CAT.find(c => c.slug === inicio).tab;
  await page.goto(`${base}/p.html?slug=${inicio}&tab=${tab}&uid=${ADMIN}&wait=2000`, { timeout: 120000 });
  await page.waitForFunction('window.__ready===true', { timeout: 120000 }); await page.waitForTimeout(1500);
  return ctx;
}
/* abre (1.ª vez) ou volta (switchTab) a uma matéria, sem esperar */
/* (carrega pelo id EXATO da aba: o openMateria do harness pega o 1.º [id^="tab-"], que em Imagenología é um <style id="tab-imagen-postit-style">) */
const ir = (page, slug) => page.evaluate(({ slug, tab }) => {
  if (document.getElementById('tab-' + tab)) return void switchTab(tab);
  fetch('m/' + slug + '.html').then(r => r.text()).then(t => { const doc = new DOMParser().parseFromString(t, 'text/html');
    document.getElementById('materias-container').appendChild(document.importNode(doc.getElementById('tab-' + tab), true)); RepassoMed.enhanceAll(); switchTab(tab); });
}, { slug, tab: CAT.find(c => c.slug === slug).tab });
const foto = (page) => page.evaluate(() => {
  const vis = (el) => { if (!el) return false; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity !== 0 && r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; };
  const R = document.documentElement, band = document.getElementById('rm-l2-band'), ativa = document.querySelector('#materias-container > .tab-content.active');
  const tituloBanda = band ? ((band.querySelector('.rm-l2-title, .rm-l2-mat-title, b, strong, h1, h2') || band).innerText || '').trim() : '';
  /* algo do shell está CLICÁVEL? elementos visíveis [data-rm-ui] que recebem o clique no centro deles */
  const clicaveis = [...document.querySelectorAll('[data-rm-ui] a, [data-rm-ui] button')].filter(vis).filter(el => { const r = el.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return t && (t === el || el.contains(t)); }).length;
  return { ativa: ativa && ativa.id, layout: window.RMLayout ? window.RMLayout._estado() : null, rmL2: R.classList.contains('rm-l2'), rmSis: R.classList.contains('rm-sis'),
    rmNav: R.classList.contains('rm-nav'), tema: R.getAttribute('data-rm-tema'), uiVisiveis: [...document.querySelectorAll('[data-rm-ui]')].filter(vis).length, clicaveis,
    banda: band && vis(band) ? band.innerText.replace(/\s+/g, ' ').slice(0, 60) : null, tituloBanda,
    conteudoVisivel: ativa ? [...ativa.querySelectorAll('section[id], .rm-l2-cover, [class*="capa"]')].filter(vis).length : 0,
    recargas: window.__recargas || 0 };
});
const slugDaAba = (t) => (CAT.find(c => 'tab-' + c.tab === t) || {}).slug;
/* estado final correto para a matéria ativa */
function conferir(s, rot) {
  const slug = slugDaAba(s.ativa), tab = s.ativa && s.ativa.slice(4);
  if (LIGADAS[slug]) {
    ok(s.layout && s.layout.tab === s.ativa && s.rmL2, `${rot}: ${TITULO[tab]} LIGADA — shell anexado à aba certa (${s.layout && s.layout.tab})`);
    ok(s.banda && s.banda.indexOf(TITULO[tab]) === 0, `${rot}: faixa com o título certo («${s.banda}»)`);
    ok(s.tema === slug && s.rmSis, `${rot}: tema da própria matéria (data-rm-tema=${s.tema})`);
  } else {
    ok(!s.layout && !s.rmL2 && !s.rmSis && !s.rmNav && !s.tema && s.uiVisiveis === 0, `${rot}: ${TITULO[tab]} NÃO ativada — nada de shell/tema/navegação de outra matéria (layout=${JSON.stringify(s.layout)}, rm-l2=${s.rmL2}, rm-sis=${s.rmSis}, rm-nav=${s.rmNav}, tema=${s.tema}, UI visível=${s.uiVisiveis}, faixa=«${s.banda}»)`);
  }
  ok(s.conteudoVisivel > 0, `${rot}: o conteúdo da matéria aberta aparece (${s.conteudoVisivel} blocos visíveis)`);
}

async function rodada(br, base, w, h) {
  console.log(`\n===== ${w}×${h} =====`);
  console.log('  -- S · sequência real: Semiología II → Dermatología → Medicina Legal → Dermatología → Medicina Familiar → Imagenología → Semiología II');
  { const c = await nova(br, base, w, h);
    conferir(await foto(c.page), 'S0 Semiología II');
    for (const [i, s] of [['S1', 'dermatologia'], ['S2', 'medicina-legal'], ['S3', 'dermatologia'], ['S4', 'medicina-familiar'], ['S5', 'imagenologia'], ['S6', 'semiologia-ii'], ['S7', 'medicina-legal']]) {
      await ir(c.page, s); await c.page.waitForTimeout(1800); conferir(await foto(c.page), `${i} ${TITULO[CAT.find(x => x.slug === s).tab]}`);
    }
    ok(!c.pedidos.some(p => p.startsWith('imagenologia')), `Imagenología (fora das candidatas) não pergunta ao servidor (${c.pedidos.join(', ')})`);
    ok(c.errs.length === 0, `S: 0 erros JS (${c.errs.join(' | ')})`);
    await c.page.close(); }

  console.log('  -- R · trocas rápidas A→B→C sem esperar');
  for (const seq of [['dermatologia', 'medicina-legal'], ['medicina-legal', 'dermatologia'], ['dermatologia', 'medicina-familiar', 'imagenologia'], ['medicina-legal', 'imagenologia', 'medicina-familiar']]) {
    const c = await nova(br, base, w, h, { atraso: { dermatologia: 300, 'medicina-familiar': 300, 'medicina-legal': 300 } });
    for (const s of seq) { await ir(c.page, s); await c.page.waitForTimeout(60); }
    await c.page.waitForTimeout(2500); conferir(await foto(c.page), `R Semiología II→${seq.join('→')}`);
    ok(c.errs.length === 0, `R: 0 erros JS (${c.errs.join(' | ')})`); await c.page.close();
  }

  console.log('  -- D · resposta ATRASADA (1,5 s): durante a espera o shell antigo não fica visível nem clicável');
  for (const alvo of ['medicina-legal', 'dermatologia']) {
    const c = await nova(br, base, w, h, { atraso: { [alvo]: 1500 } });
    await ir(c.page, alvo); await c.page.waitForTimeout(400);
    const s = await foto(c.page);
    ok(!s.layout && !s.rmL2 && !s.rmSis && s.uiVisiveis === 0 && s.clicaveis === 0, `D ${alvo}, resposta pendente: nada de Semiología II na tela (layout=${JSON.stringify(s.layout)}, UI visível=${s.uiVisiveis}, clicáveis=${s.clicaveis}, faixa=«${s.banda}»)`);
    ok(s.conteudoVisivel > 0, `D ${alvo}, resposta pendente: a matéria nova já aparece (${s.conteudoVisivel})`);
    await c.page.waitForTimeout(2200); conferir(await foto(c.page), `D ${alvo} depois da resposta`);
    ok(c.errs.length === 0, `D: 0 erros JS (${c.errs.join(' | ')})`); await c.page.close();
  }

  console.log('  -- F · falha HTTP do servidor (500) para uma matéria em prévia');
  { const c = await nova(br, base, w, h, { http500: ['dermatologia'] });
    await ir(c.page, 'dermatologia'); await c.page.waitForTimeout(1800);
    const s = await foto(c.page);
    ok(!s.layout && !s.rmL2 && !s.rmSis && s.uiVisiveis === 0 && s.conteudoVisivel > 0, `F: falha ⇒ Dermatología como hoje, sem nada de Semiología II (layout=${JSON.stringify(s.layout)}, UI=${s.uiVisiveis}, conteúdo=${s.conteudoVisivel})`);
    ok(c.errs.length === 0, `F: 0 erros JS (${c.errs.join(' | ')})`); await c.page.close(); }

  console.log('  -- L · falha de CARGA dos módulos do layout (página aberta numa matéria não ativada; rm-modes.js não carrega)');
  { const c = await nova(br, base, w, h, { inicio: 'medicina-legal', abortar: ['**/assets/rm-modes.js*'] });
    conferir(await foto(c.page), 'L0 Medicina Legal');
    await ir(c.page, 'dermatologia'); await c.page.waitForTimeout(2200);
    const s = await foto(c.page);
    ok(!s.layout && !s.rmL2 && s.uiVisiveis === 0 && s.conteudoVisivel > 0, `L: módulo não carregou ⇒ Dermatología como hoje (layout=${JSON.stringify(s.layout)}, UI=${s.uiVisiveis}, conteúdo=${s.conteudoVisivel})`);
    await ir(c.page, 'medicina-legal'); await c.page.waitForTimeout(1200); conferir(await foto(c.page), 'L Medicina Legal de volta');
    await c.page.close(); }

  console.log('  -- C · Dermatología (prévia) → Medicina Legal (off) → logout → entra conta de ALUNO na mesma aba');
  { const c = await nova(br, base, w, h, { inicio: 'dermatologia' });
    conferir(await foto(c.page), 'C0 Dermatología');
    await ir(c.page, 'medicina-legal'); await c.page.waitForTimeout(1800); conferir(await foto(c.page), 'C1 Medicina Legal');
    await ir(c.page, 'dermatologia'); await c.page.waitForTimeout(1800); conferir(await foto(c.page), 'C2 Dermatología de volta');
    c.conta = null;
    await c.page.evaluate(() => { window.RM_SB.auth.getSession = async () => ({ data: { session: null } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_OUT', null); } catch (e) {} }); });
    await c.page.waitForTimeout(800);
    let s = await foto(c.page);
    ok(!s.layout && !s.rmL2 && !s.rmSis && s.uiVisiveis === 0, `C3 logout: nada do Layout V2/tema (UI visível=${s.uiVisiveis})`);
    c.conta = 'aluno';
    await c.page.evaluate((u) => { window.RM_SB.auth.getSession = async () => ({ data: { session: { access_token: 'tok-aluno', user: { id: u } } } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_IN', { user: { id: u } }); } catch (e) {} }); }, ALUNO);
    await c.page.waitForTimeout(800); s = await foto(c.page);
    ok(s.recargas >= 1 && !s.layout && s.uiVisiveis === 0, `C4 aluno entra: a página recarrega (recargas=${s.recargas}) e nada da sessão do admin sobra`);
    ok(c.errs.length === 0, `C: 0 erros JS (${c.errs.join(' | ')})`); await c.page.close(); }
}

(async () => {
  const { chromium } = require(process.env.RM_PLAYWRIGHT || 'playwright');
  const srv = await serve(); const base = 'http://127.0.0.1:' + srv.address().port; const br = await chromium.launch();
  for (const [w, h] of [[1440, 900], [390, 844]]) await rodada(br, base, w, h);
  await br.close(); srv.close();
  console.log(`\ntroca-materia-negada: ${N - F}/${N} verificações OK` + (F ? ` — ${F} FALHAS` : '')); process.exit(F ? 1 : 0);
})();
