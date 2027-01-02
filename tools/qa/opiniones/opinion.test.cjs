/* Botões de opinião (assets/rm-opinion.js) nas matérias REAIS, com o layout por blocos REAL e Supabase simulado.
   Confere, por matéria: onde os cartões entram, que o índice de texto dos grifos NÃO muda, que nenhum nó do
   conteúdo some, que as matérias congeladas ficam intactas e o fluxo clicar → caixa → enviar → mudar.
     NODE_PATH=$(npm root -g) node tools/qa/opiniones/opinion.test.cjs [slug…] [--fotos=pasta] */
'use strict';
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const L = require('../ensaio-layout/lib.cjs');
const args = process.argv.slice(2), fotos = (args.find(a => a.startsWith('--fotos=')) || '').slice(8);
const so = args.filter(a => !a.startsWith('--'));
const CONGELADAS = ['imagenologia', 'bioestadistica'];
let falhas = 0;
const ok = (c, m) => { if (!c) { falhas++; console.log('   ✗ ' + m); } };

/* assinatura do conteúdo: o texto de cada seção como o motor de grifos o indexa + ids + elementos ancoráveis */
const assinar = () => {
  const t = document.querySelector('#materias-container > .tab-content');
  return [...t.querySelectorAll(':scope > section[id]')].map(s => {
    const i = window.RMTools.indexar(s);
    return [s.id, typeof i === 'string' ? i : (i && (i.texto || i.txt || i.text)) || JSON.stringify(Object.keys(i || {})),
      s.querySelectorAll('p,li,h1,h2,h3,h4,h5,table,figure,blockquote').length, s.querySelectorAll('[id]:not([data-rm-ui] *)').length];
  });
};
const simular = (modo) => {
  window.__rpc = []; window.__db = {}; window.__modo = modo;
  window.RM_SB.rpc = (f, a) => {
    window.__rpc.push([f, a]);
    if (window.__modo === 'sin-migration') return Promise.resolve({ data: null, error: { message: 'Could not find the function public.' + f + ' in the schema cache' } });
    if (window.__modo === 'falla' && f === 'opinar') return Promise.resolve({ data: null, error: { message: 'network' } });
    if (f === 'mis_opiniones') return Promise.resolve({ data: Object.values(window.__db), error: null });
    if (f === 'opinar' && window.__modo === 'lenta') return new Promise(r => { window.__soltar = () => { window.__db[a.p_bloque + a.p_lugar] = { bloque: a.p_bloque, lugar: a.p_lugar, valor: a.p_valor }; r({ data: { ok: true }, error: null }); }; });
    if (f === 'opinar') { window.__db[a.p_bloque + a.p_lugar] = { bloque: a.p_bloque, lugar: a.p_lugar, valor: a.p_valor }; return Promise.resolve({ data: { ok: true }, error: null }); }
    return Promise.resolve({ data: null, error: null });
  };
};

(async () => {
  const srv = await L.servir(), base = 'http://127.0.0.1:' + srv.address().port, br = await chromium.launch();
  const mats = L.reconciliar().ativas.filter(m => !so.length || so.includes(m.slug));
  const fila = mats.slice();
  await Promise.all([1, 2, 3, 4].map(async () => { for (let m; (m = fila.shift());) {
    const { ctx, page, errs } = await L.abrir(br, base, m, { modo: 'nav', w: 1280 });
    const antes = await page.evaluate(assinar);
    await page.evaluate(simular, 'ok');
    await page.addScriptTag({ url: base + '/assets/rm-opinion.js' });
    await page.evaluate(() => window.RepassoMed.enhanceAll());
    await page.waitForTimeout(400);
    const depois = await page.evaluate(assinar);
    const r = await page.evaluate(() => {
      const t = document.querySelector('#materias-container > .tab-content'), T = window.RMOpinion._test;
      const conExamen = T.bloques(t).filter(b => b.secs.some(s => [...s.querySelectorAll('.quiz-item')].some(T.esExamen))).map(b => b.id);
      const cartoes = [...t.querySelectorAll('.rm-op')].map(c => ({ l: c.dataset.rmOp, sec: (c.closest('section[data-rm-parte]') || {}).dataset?.rmParte || c.closest('section').id, pai: c.parentNode.tagName + '.' + c.parentNode.className.slice(0, 20), q: c.querySelector('.rm-op-q').textContent, dentroItem: !!c.closest('.quiz-item,figure,table,details:not([class])') }));
      return { bloques: T.bloques(t).map(b => b.id), conExamen, cartoes };
    });
    const res = r.cartoes.filter(c => c.l === 'resumen'), ex = r.cartoes.filter(c => c.l === 'examen');
    console.log(`${m.slug}: ${r.bloques.length} blocos · ${res.length} no resumo · ${ex.length} nas de exame (${r.conExamen.length} blocos com exame) · ${new Set(r.cartoes.map(c => c.q)).size} redações`);
    ok(JSON.stringify(antes) === JSON.stringify(depois), m.slug + ': o índice de grifos/ids/âncoras mudou');
    ok(!errs.length, m.slug + ': erros de JS: ' + errs.slice(0, 3).join(' | '));
    if (CONGELADAS.includes(m.slug)) { ok(!r.cartoes.length, 'matéria congelada recebeu cartão'); await ctx.close(); continue; }
    const semRes = r.bloques.filter(b => !res.some(c => c.sec === b)); ok(!semRes.length, m.slug + ': blocos sem cartão no resumo: ' + semRes.join(', '));
    ok(ex.length === r.conExamen.length, 'faltam cartões nas de exame');
    ok(new Set(r.cartoes.map(c => c.sec + c.l)).size === r.cartoes.length, 'cartão repetido no mesmo lugar');
    ok(!r.cartoes.some(c => c.dentroItem), 'cartão dentro de questão/figura/tabela');
    await page.evaluate(() => window.RepassoMed.enhanceAll()); await page.waitForTimeout(100);
    ok(await page.locator('.rm-op').count() === r.cartoes.length, 'enhanceAll repetido duplicou cartões');
    await ctx.close();
  } }));

  /* fluxo completo, celular e computador */
  const m = mats.find(x => x.slug === 'toxicologia') || mats.find(x => !CONGELADAS.includes(x.slug));
  if (m) for (const w of [390, 1280]) {
    const { ctx, page } = await L.abrir(br, base, m, { modo: 'controle', w, touch: w < 900, scale: 2 });
    await page.evaluate(simular, 'ok');
    await page.addScriptTag({ url: base + '/assets/rm-opinion.js' });
    await page.evaluate(() => window.RepassoMed.enhanceAll()); await page.waitForTimeout(400);
    const foto = async (n, loc) => { if (fotos) { fs.mkdirSync(fotos, { recursive: true }); await loc.evaluate(e => { const y = e.getBoundingClientRect().top + scrollY - 160; scrollTo(0, y); }); await page.waitForTimeout(500); await loc.evaluate(e => { const y = e.getBoundingClientRect().top + scrollY - 160; scrollTo(0, y); }); await page.waitForTimeout(400); await page.screenshot({ path: path.join(fotos, `${n}-${w}.png`) }); } };
    const c = page.locator('.rm-op[data-rm-op="resumen"]').first();
    await foto('resumo', c);
    await c.getByRole('button', { name: 'No me gustó' }).click();
    ok(await c.locator('textarea').isVisible(), 'a caixa não abriu na negativa');
    await c.getByRole('button', { name: 'Enviar sugerencia' }).click();
    ok(/poquito más/.test(await c.locator('.rm-op-m').textContent()), 'aceitou sugestão vazia');
    await c.locator('textarea').fill('Falta un esquema.');
    await foto('caixa', c);
    await c.getByRole('button', { name: 'Enviar sugerencia' }).click(); await page.waitForTimeout(100);
    ok(await c.locator('textarea').count() === 0 && /llegó/.test(await c.locator('.rm-op-m').textContent()), 'o envio não confirmou');
    const ult = await page.evaluate(() => window.__rpc[window.__rpc.length - 1]);
    ok(ult[0] === 'opinar' && ult[1].p_valor === 2 && ult[1].p_comentario === 'Falta un esquema.' && ult[1].p_slug === m.slug, 'dados enviados errados: ' + JSON.stringify(ult));
    await c.getByRole('button', { name: 'Muy bueno' }).click(); await page.waitForTimeout(100);
    ok(await c.locator('textarea').count() === 0 && await c.locator('[aria-pressed="true"]').count() === 1, 'mudar para positiva');
    await page.evaluate(() => { window.__modo = 'falla'; });
    await c.getByRole('button', { name: 'Regular' }).click(); await page.waitForTimeout(100);
    ok(/Muy bueno/.test(await c.locator('[aria-pressed="true"]').textContent()) && /No se pudo/.test(await c.locator('.rm-op-m').textContent()), 'falha de rede não voltou à resposta anterior');
    /* rede lenta: nota e sugestão gravam a mesma linha, então só um envio por vez, nos dois sentidos */
    const nOp = () => page.evaluate(() => window.__rpc.filter(x => x[0] === 'opinar').length);
    const marcado = () => c.locator('[aria-pressed="true"]').textContent();
    const soltar = async () => { await page.evaluate(() => window.__soltar()); await page.waitForTimeout(100); };
    await page.evaluate(() => { window.__modo = 'ok'; });
    await c.getByRole('button', { name: 'No me gustó' }).click(); await page.waitForTimeout(100);
    await c.locator('textarea').fill('Con red lenta.');
    await page.evaluate(() => { window.__modo = 'lenta'; });
    let n0 = await nOp();
    await c.locator('.rm-op-s').click();
    await c.getByRole('button', { name: 'Muy bueno' }).click();
    ok(await nOp() === n0 + 1 && /No me gustó/.test(await marcado()), 'mudou a nota com a sugestão ainda em envio');
    await soltar();
    ok(/llegó/.test(await c.locator('.rm-op-m').textContent()), 'sugestão lenta não confirmou');
    await c.getByRole('button', { name: 'No me sirvió' }).click(); await soltar();
    await c.locator('textarea').fill('Otra más.');
    n0 = await nOp();
    await c.getByRole('button', { name: 'Muy bueno' }).click();
    await c.locator('.rm-op-s').click();
    ok(await nOp() === n0 + 1, 'enviou a sugestão com a nota ainda em envio');
    await soltar();
    ok(/Muy bueno/.test(await marcado()) && await page.evaluate(() => Object.values(window.__db)[0].valor) === 5, 'tela e banco divergem depois da rede lenta');
    await foto('exame', page.locator('.rm-op[data-rm-op="examen"]').first());
    await ctx.close();
  }
  if (m) {   // sem a migration: nada aparece e não insiste
    const { ctx, page } = await L.abrir(br, base, m, { modo: 'controle' });
    await page.evaluate(simular, 'sin-migration');
    await page.addScriptTag({ url: base + '/assets/rm-opinion.js' });
    await page.evaluate(() => { window.RepassoMed.enhanceAll(); }); await page.waitForTimeout(200);
    await page.evaluate(() => { window.RepassoMed.enhanceAll(); }); await page.waitForTimeout(200);
    ok(await page.locator('.rm-op').count() === 0 && await page.evaluate(() => window.__rpc.length) === 1, 'sem migration: deveria ficar invisível e perguntar uma vez só');
    await ctx.close();
  }
  await br.close(); srv.close();
  console.log(falhas ? `\n${falhas} FALHA(S)` : '\nTUDO PASSOU'); process.exit(falhas ? 1 : 0);
})();
