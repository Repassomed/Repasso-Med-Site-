/* NOVA ERA · SMOKE INTEGRADO DO LOTE PRIVADO DO 7.º SEMESTRE (seis matérias) — exigido no cartão final da #805.
   Seis matérias do 7.º semestre (decisão de José de 26/11; Imagenología e Bioestadística fora do plano):
     Toxicología · Anestesiología · Dermatología · Oftalmología · Ortopedia y Traumatología · Neurología
   Cenário do lote recomendado pela coordenação: layout «preview» + visual «preview» + pen «off», só na conta do administrador.
   Medicina Familiar e Semiología II ficam INTOCADAS (nem entram na tabela simulada: respondem como qualquer matéria fora do lote).

   Cadeia REAL em teste: função netlify get-pilot-flags.js REAL (Supabase simulado por lib-servidor.cjs, 0 rede, 0 escrita)
     → rm-pilot.js REAL (CANDIDATAS do repositório) → rm-layout → rm-materia-sistema (tema) → rm-materia-nav.
   Só o Supabase e o transporte HTTP da função são simulados. Nenhuma matéria é ativada para alunos; nenhum SQL é executado.

   Cenas, em 1440×900 e 390×844:
     A  abre cada uma das seis: shell na aba certa, faixa com o título certo, tema da PRÓPRIA matéria, conteúdo visível, pen OFF.
     B  troca encadeada pelas seis em sequência e volta: nada de shell/tema/navegação da anterior sobra em nenhum passo.
     C  off intercalado: Medicina Legal fora do lote entre duas do lote ⇒ nada de shell/tema; e a volta religa a do lote.
     D  trocas rápidas sem esperar, com resposta atrasada: o estado final é o da matéria em que se parou.
     E  conta de ALUNO na mesma aba: «preview» nega as seis; nada da sessão do administrador sobra.
     F  rastreabilidade: só GET na função; Medicina Familiar/Semiología II nunca aparecem na tabela do lote.

   Uso: export NODE_PATH=$(npm root -g); node tools/qa/nova-era/lote-7semestre.test.cjs [--rapido] */
'use strict';
const { serve } = require('../browser-qa/layout/serve.cjs');
const S = require('./lib-servidor.cjs');
const RAPIDO = process.argv.includes('--rapido');
let N = 0, F = 0;
const ok = (c, m) => { N++; if (!c) F++; console.log((c ? '    ✓ ' : '    ✗ FALHA: ') + m); return !!c; };

/* as SEIS do 7.º semestre (slug/aba/título exatos do catálogo do index.html) + duas de controle */
const SEIS = [
  { slug: 'toxicologia', tab: 'toxico', title: 'Toxicología' },
  { slug: 'anestesiologia', tab: 'ane', title: 'Anestesiología' },
  { slug: 'dermatologia', tab: 'derma', title: 'Dermatología' },
  { slug: 'oftalmologia', tab: 'oftalmo', title: 'Oftalmología' },
  { slug: 'ortopedia', tab: 'orto', title: 'Ortopedia y Traumatología' },
  { slug: 'neurologia', tab: 'neuro', title: 'Neurología' }
];
const FORA = [
  { slug: 'medicina-legal', tab: 'medlegal', title: 'Medicina Legal' },   // candidata, mas FORA do lote ⇒ servidor responde off
  { slug: 'imagenologia', tab: 'imagen', title: 'Imagenología' }          // FORA das CANDIDATAS ⇒ nem pergunta ao servidor
];
const CAT = SEIS.concat(FORA).map(c => Object.assign({ sub: '' }, c));
const TITULO = Object.fromEntries(CAT.map(c => [c.tab, c.title]));
const LOTE = Object.fromEntries(SEIS.map(c => [c.slug, 1]));

/* tabela rm_materia_rollout simulada = o lote privado: as seis em preview/preview, pen off. Mais nada. */
const tabelaDoLote = () => Object.fromEntries(SEIS.map(c =>
  [c.slug, { layout_stage: 'preview', pen_stage: 'off', visual_stage: 'preview' }]));
/* Medicina Legal existe na tabela, mas tudo off (é o controle de «matéria candidata que o lote não promoveu») */
const tabela = Object.assign(tabelaDoLote(), { 'medicina-legal': { layout_stage: 'off', pen_stage: 'off', visual_stage: 'off' } });

async function nova(br, base, w, h, { inicio = 'dermatologia', atraso = {}, persona = 'JOSE', acessos = {} } = {}) {
  const page = await br.newPage({ viewport: { width: w, height: h } }); const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  const cena = { admins: [S.U.JOSE], tabela, acessos, env: S.ENV_JOSE, chamadas: [] };
  const ctx = { page, errs, cena, pedidos: [], persona };
  /* transporte simulado; a DECISÃO é da função netlify REAL */
  await page.route('**/get-pilot-flags*', async r => {
    const slug = new URL(r.request().url()).searchParams.get('slug');
    ctx.pedidos.push(slug + '@' + ctx.persona);
    if (atraso[slug]) await new Promise(z => setTimeout(z, atraso[slug]));
    if (!ctx.persona) return r.fulfill({ status: 401, body: '{}' });
    const j = await S.chamar(ctx.cena, ctx.persona, slug);
    r.fulfill({ status: j._status || 200, contentType: 'application/json', body: j._corpo });
  });
  await page.addInitScript((cat) => {
    let c; Object.defineProperty(window, 'RM_CATALOGO', { configurable: true, get: () => c, set: () => { c = cat; } });
    let v; Object.defineProperty(window, 'RM_SB', { configurable: true, get: () => v, set: (x) => { if (x && x.auth) x.auth.onAuthStateChange = function (cb) { (window.__cbs = window.__cbs || []).push(cb); return { data: { subscription: { unsubscribe() { window.__cbs = window.__cbs.filter(z => z !== cb); } } } }; }; v = x; } });
    const iv = setInterval(() => { if (window.RMPilot) { window.RMPilot._trocarRecarregar(() => { window.__recargas = (window.__recargas || 0) + 1; }); clearInterval(iv); } }, 5);
  }, CAT);
  const tab = CAT.find(c => c.slug === inicio).tab;
  await page.goto(`${base}/p.html?slug=${inicio}&tab=${tab}&uid=${S.U[persona] || S.U.JOSE}&wait=2000`, { timeout: 120000 });
  await page.waitForFunction('window.__ready===true', { timeout: 120000 }); await page.waitForTimeout(1500);
  return ctx;
}

/* abre (1.ª vez) ou volta (switchTab) a uma matéria, carregando pelo id EXATO da aba */
const ir = (page, slug) => page.evaluate(({ slug, tab }) => {
  if (document.getElementById('tab-' + tab)) return void switchTab(tab);
  return fetch('m/' + slug + '.html').then(r => r.text()).then(t => {
    const doc = new DOMParser().parseFromString(t, 'text/html');
    document.getElementById('materias-container').appendChild(document.importNode(doc.getElementById('tab-' + tab), true));
    RepassoMed.enhanceAll(); switchTab(tab);
  });
}, { slug, tab: CAT.find(c => c.slug === slug).tab });

const foto = (page) => page.evaluate(() => {
  const vis = (el) => { if (!el) return false; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity !== 0 && r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; };
  const R = document.documentElement, band = document.getElementById('rm-l2-band'), ativa = document.querySelector('#materias-container > .tab-content.active');
  const clicaveis = [...document.querySelectorAll('[data-rm-ui] a, [data-rm-ui] button')].filter(vis).filter(el => { const r = el.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return t && (t === el || el.contains(t)); }).length;
  const est = window.RMPilot && window.RMPilot._estado ? window.RMPilot._estado() : null;
  return {
    ativa: ativa && ativa.id, layout: window.RMLayout ? window.RMLayout._estado() : null,
    rmL2: R.classList.contains('rm-l2'), rmSis: R.classList.contains('rm-sis'), rmNav: R.classList.contains('rm-nav'),
    tema: R.getAttribute('data-rm-tema'), uiVisiveis: [...document.querySelectorAll('[data-rm-ui]')].filter(vis).length, clicaveis,
    banda: band && vis(band) ? band.innerText.replace(/\s+/g, ' ').slice(0, 70) : null,
    conteudoVisivel: ativa ? [...ativa.querySelectorAll('section[id], .rm-l2-cover, [class*="capa"]')].filter(vis).length : 0,
    pen: est && est.porSlug ? Object.entries(est.porSlug).filter(([, f]) => f && f.pen === true).map(([k]) => k) : [],
    recargas: window.__recargas || 0
  };
});
const slugDaAba = (t) => (CAT.find(c => 'tab-' + c.tab === t) || {}).slug;

/* estado final correto para a matéria ativa, dado o lote */
function conferir(s, rot, { ligadas = LOTE } = {}) {
  const slug = slugDaAba(s.ativa), tab = s.ativa && s.ativa.slice(4);
  if (ligadas[slug]) {
    ok(s.layout && s.layout.tab === s.ativa && s.rmL2, `${rot}: ${TITULO[tab]} no lote — shell anexado à aba certa (${s.layout && s.layout.tab})`);
    ok(!!s.banda && s.banda.indexOf(TITULO[tab]) === 0, `${rot}: faixa com o título certo («${s.banda}»)`);
    ok(s.tema === slug && s.rmSis, `${rot}: tema da PRÓPRIA matéria (data-rm-tema=${s.tema})`);
  } else {
    ok(!s.layout && !s.rmL2 && !s.rmSis && !s.rmNav && !s.tema && s.uiVisiveis === 0,
      `${rot}: ${TITULO[tab]} fora do lote — nada de shell/tema/navegação de outra matéria (layout=${JSON.stringify(s.layout)}, rm-l2=${s.rmL2}, rm-sis=${s.rmSis}, rm-nav=${s.rmNav}, tema=${s.tema}, UI visível=${s.uiVisiveis}, faixa=«${s.banda}»)`);
  }
  ok(s.conteudoVisivel > 0, `${rot}: o conteúdo da matéria aberta aparece (${s.conteudoVisivel} blocos visíveis)`);
  ok(s.pen.length === 0, `${rot}: caneta do lote OFF em todas (pen liberado em: ${s.pen.join(', ') || 'nenhuma'})`);
}

async function rodada(br, base, w, h) {
  console.log(`\n===== ${w}×${h} =====`);

  console.log('  -- A · abre cada uma das seis do 7.º semestre (uma página por matéria)');
  for (const m of SEIS) {
    const c = await nova(br, base, w, h, { inicio: m.slug });
    conferir(await foto(c.page), `A ${m.title}`);
    ok(c.errs.length === 0, `A ${m.title}: 0 erros JS (${c.errs.join(' | ')})`);
    await c.page.close();
  }

  console.log('  -- B · troca encadeada pelas seis e volta ao começo');
  { const c = await nova(br, base, w, h, { inicio: SEIS[0].slug });
    conferir(await foto(c.page), `B0 ${SEIS[0].title}`);
    const seq = SEIS.slice(1).concat([SEIS[0], SEIS[2]]);
    for (const [i, m] of seq.entries()) {
      await ir(c.page, m.slug); await c.page.waitForTimeout(1800);
      conferir(await foto(c.page), `B${i + 1} ${m.title}`);
    }
    ok(c.errs.length === 0, `B: 0 erros JS (${c.errs.join(' | ')})`);
    await c.page.close(); }

  console.log('  -- C · Medicina Legal (fora do lote) e Imagenología (fora das candidatas) intercaladas');
  { const c = await nova(br, base, w, h, { inicio: 'neurologia' });
    conferir(await foto(c.page), 'C0 Neurología');
    for (const [i, s] of [['C1', 'medicina-legal'], ['C2', 'oftalmologia'], ['C3', 'imagenologia'], ['C4', 'toxicologia'], ['C5', 'medicina-legal'], ['C6', 'neurologia']]) {
      await ir(c.page, s); await c.page.waitForTimeout(1800);
      conferir(await foto(c.page), `${i} ${TITULO[CAT.find(x => x.slug === s).tab]}`);
    }
    ok(!c.pedidos.some(p => p.startsWith('imagenologia')), `C: Imagenología (fora das candidatas) não pergunta ao servidor (${c.pedidos.join(', ')})`);
    ok(c.errs.length === 0, `C: 0 erros JS (${c.errs.join(' | ')})`);
    await c.page.close(); }

  console.log('  -- D · trocas rápidas sem esperar, com resposta atrasada (300 ms)');
  const atraso = Object.fromEntries(SEIS.map(m => [m.slug, 300]));
  const SEQS = RAPIDO ? [['anestesiologia', 'ortopedia', 'medicina-legal']]
    : [['anestesiologia', 'ortopedia', 'medicina-legal'], ['medicina-legal', 'neurologia', 'oftalmologia'], ['toxicologia', 'medicina-legal', 'dermatologia']];
  for (const seq of SEQS) {
    const c = await nova(br, base, w, h, { inicio: 'dermatologia', atraso });
    for (const s of seq) { await ir(c.page, s); await c.page.waitForTimeout(60); }
    await c.page.waitForTimeout(2500);
    conferir(await foto(c.page), `D Dermatología→${seq.join('→')}`);
    ok(c.errs.length === 0, `D: 0 erros JS (${c.errs.join(' | ')})`);
    await c.page.close();
  }

  console.log('  -- E · conta de ALUNO na mesma aba: «preview» nega as seis');
  { const c = await nova(br, base, w, h, { inicio: 'ortopedia' });
    conferir(await foto(c.page), 'E0 Ortopedia (administrador)');
    c.persona = null;
    await c.page.evaluate(() => { window.RM_SB.auth.getSession = async () => ({ data: { session: null } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_OUT', null); } catch (e) {} }); });
    await c.page.waitForTimeout(800);
    let s = await foto(c.page);
    ok(!s.layout && !s.rmL2 && !s.rmSis && s.uiVisiveis === 0, `E1 logout: nada do Layout V2/tema (UI visível=${s.uiVisiveis})`);
    c.persona = 'ALUNO'; c.cena.acessos = { [S.U.ALUNO]: SEIS.map(m => m.slug) };   // aluno COM acesso às matérias: «preview» ainda nega
    await c.page.evaluate((u) => { window.RM_SB.auth.getSession = async () => ({ data: { session: { access_token: 'tok-ALUNO', user: { id: u } } } }); (window.__cbs || []).slice().forEach(cb => { try { cb('SIGNED_IN', { user: { id: u } }); } catch (e) {} }); }, S.U.ALUNO);
    await c.page.waitForTimeout(900); s = await foto(c.page);
    ok(s.recargas >= 1 && !s.layout && s.uiVisiveis === 0, `E2 aluno entra: a página recarrega (recargas=${s.recargas}) e nada da sessão do administrador sobra`);
    /* e, numa página NASCIDA já como aluno COM acesso à matéria, nenhuma das seis liga («preview» é só do administrador) */
    for (const m of (RAPIDO ? SEIS.slice(0, 2) : SEIS)) {
      const a = await nova(br, base, w, h, { inicio: m.slug, persona: 'ALUNO', acessos: { [S.U.ALUNO]: SEIS.map(x => x.slug) } });
      conferir(await foto(a.page), `E3 ${m.title} com aluno`, { ligadas: {} });
      ok(a.pedidos.some(p => p === m.slug + '@ALUNO'), `E3 ${m.title}: o servidor foi consultado como aluno (${a.pedidos.join(', ')})`);
      ok(a.errs.length === 0, `E3 ${m.title}: 0 erros JS (${a.errs.join(' | ')})`);
      await a.page.close();
    }
    ok(c.errs.length === 0, `E: 0 erros JS (${c.errs.join(' | ')})`);
    await c.page.close(); }

  console.log('  -- F · rastreabilidade do servidor simulado');
  { const c = await nova(br, base, w, h, { inicio: 'dermatologia' });
    await ir(c.page, 'neurologia'); await c.page.waitForTimeout(1500);
    const escritas = (c.cena.chamadas || []).filter(x => !x.startsWith('GET '));
    ok(escritas.length === 0, `F: só GET na cadeia do servidor (${escritas.join(', ') || 'nenhuma escrita'})`);
    ok(!('medicina-familiar' in tabela) && !('semiologia-ii' in tabela), 'F: Medicina Familiar e Semiología II INTOCADAS (não entram na tabela do lote)');
    ok(Object.keys(tabelaDoLote()).length === 6 && SEIS.every(m => tabelaDoLote()[m.slug].pen_stage === 'off' && tabelaDoLote()[m.slug].layout_stage === 'preview' && tabelaDoLote()[m.slug].visual_stage === 'preview'),
      'F: o lote simulado é exatamente 6 matérias em layout/visual «preview» e pen «off»');
    await c.page.close(); }
}

(async () => {
  const { chromium } = require(process.env.RM_PLAYWRIGHT || 'playwright');
  const srv = await serve(); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await chromium.launch();
  for (const [w, h] of (RAPIDO ? [[1440, 900]] : [[1440, 900], [390, 844]])) await rodada(br, base, w, h);
  await br.close(); srv.close();
  console.log(`\nlote-7semestre: ${N - F}/${N} verificações OK` + (F ? ` — ${F} FALHAS` : ''));
  process.exit(F ? 1 : 0);
})();
