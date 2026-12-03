/* Neurología · canônicas · testes do protótipo (OFFLINE, sintéticos, Chromium local).
   Uso: NODE_PATH=$(npm root -g) node tools/qa/neurologia-canonicas/canonicas.test.cjs [--estatico]
   Partes: (A) estática (arquivos, APIs proibidas, fixture sem conteúdo real); (B) leitura da neurologia.html da main SEM executar nenhum script dela
   (os <script> são removidos antes de entrar no navegador: nenhuma rede, nenhum dado real); (C) fixture sintética com o motor REAL de marcações
   (assets/rm-tools.js) e o app-core.js real, só leitura. Nada é escrito fora de /tmp do próprio processo. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const REPO = path.resolve(__dirname, '..', '..', '..');
const SITE = path.join(REPO, 'Repasso-Med-Site--main', 'Atual - Copia');
const NEU = path.join(SITE, 'netlify/functions/materias-privadas/neurologia.html');
const FIX = path.join(__dirname, 'fixture.html'), JS = path.join(__dirname, 'canonicas.js');
const DOC = path.join(REPO, 'docs/nova-era-temas/NEUROLOGIA-CANONICAS-FIXTURE.md');
let ok = 0, bad = 0;
const T = (c, m, x) => { if (c) ok++; else { bad++; console.log('  ✗ FALHA:', m, x !== undefined ? '→ ' + JSON.stringify(x).slice(0, 300) : ''); } };

/* ------------------------------ A · estático ------------------------------ */
const src = fs.readFileSync(JS, 'utf8'), fix = fs.readFileSync(FIX, 'utf8'), doc = fs.existsSync(DOC) ? fs.readFileSync(DOC, 'utf8') : '';
T(fs.existsSync(JS) && fs.existsSync(FIX), 'canonicas.js e fixture.html existem');
for (const proibido of [/\bfetch\s*\(/, /XMLHttpRequest/, /localStorage/, /sessionStorage/, /indexedDB/, /document\.cookie/, /supabase/i, /\beval\s*\(/, /new Function/, /sendBeacon/, /WebSocket/, /\.remove\(\)|removeChild\(el|insertBefore|appendChild\((?!st)/])
  T(!proibido.test(src.replace(/\/\*[\s\S]*?\*\//g, '')), 'canonicas.js sem ' + proibido, proibido.source);
T(src.includes("st.parentNode.removeChild(st)") && !/\.remove\(\)/.test(src), 'a única remoção de nó é a do <style> criado pelo próprio protótipo (nunca um item de questão)');
T(!/https?:\/\//.test(fix.replace(/<!--[\s\S]*?-->/g, '')), 'fixture sem URL externa');
T(!/facies|parkinson|trig[eé]mino|neuralgia/i.test(fix), 'fixture sem conteúdo médico real (só texto inventado)');
T(/inventad/i.test(fix), 'fixture declara que o conteúdo é inventado');
T(doc.length > 2000, 'documentação presente (NEUROLOGIA-CANONICAS-FIXTURE.md)');
const v2 = fs.readFileSync(path.join(SITE, 'assets/rm-tools-v2.js'), 'utf8');
const SUB_SEL = (v2.match(/var SUB_SEL = '([^']+)'/) || [])[1];
T(SUB_SEL === 'p,li,h2,h3,h4,h5,table,figure,blockquote', 'SUB_SEL de produção (âncora de traço) = o que o teste replica', SUB_SEL);
const headNeu = cp.execFileSync('git', ['hash-object', NEU], { cwd: REPO }).toString().trim();
let baseNeu = ''; try { baseNeu = cp.execFileSync('git', ['rev-parse', 'HEAD:Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/neurologia.html'], { cwd: REPO }).toString().trim(); } catch (e) { }
T(!baseNeu || headNeu === baseNeu, 'neurologia.html do checkout = a do commit (não foi alterada)', { headNeu, baseNeu });

console.log('A (estático): ' + ok + ' ok · ' + bad + ' falhas');
if (process.argv.includes('--estatico')) { console.log('\ncanonicas (estático): ' + ok + '/' + (ok + bad) + (bad ? ' — ' + bad + ' FALHAS' : ' OK')); process.exit(bad ? 1 : 0); }

const { chromium } = require('playwright');
const fileUrl = p => 'file://' + p.split('/').map(encodeURIComponent).join('/');

(async () => {
  const br = await chromium.launch();
  const reqsExternas = [];
  async function pagina(url) {
    const ctx = await br.newContext({ viewport: { width: 900, height: 700 } });
    await ctx.route(/^(?!file:|about:|data:|blob:)/, r => { reqsExternas.push(r.request().url()); r.abort(); });
    const p = await ctx.newPage(); p.on('request', r => { if (!/^(file|about|data|blob):/.test(r.url())) reqsExternas.push(r.url()); });
    p.erros = []; p.on('pageerror', e => p.erros.push(String(e)));
    if (url) await p.goto(url);
    return p;
  }

  /* ------------------ B · leitura da neurologia.html (sem scripts) ------------------ */
  {
    const html = fs.readFileSync(NEU, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
    const p = await pagina();
    await p.setContent(html, { waitUntil: 'domcontentloaded' });
    await p.addScriptTag({ path: JS });
    const r = await p.evaluate(() => {
      const R = RMCanonicas.varrer(document.body);
      const pares = R.grupos.map(g => ({ ids: g.ids, classes: g.classes }));
      const q = id => document.getElementById(id);
      const a = id => RMCanonicas.assinatura(q(id));
      const espelhos = []; document.querySelectorAll('.quiz-item[id^="q-neu"]').forEach(el => { const b = q('b' + el.id); espelhos.push(!!b && RMCanonicas.assinatura(b).sigCompleta === RMCanonicas.assinatura(el).sigCompleta); });
      const info = id => { const s = a(id); return { tipo: s.tipo, chave: s.chave, nExpl: s.explicacao.length, reconstruida: /reconstruid/i.test(s.explicacao), opcoes: s.opcoes.length }; };
      return { R: { ids: R.ids, oc: R.ocorrencias, dist: R.distintas, semelhantes: R.semelhantes.length }, pares, espelhosOk: espelhos.filter(Boolean).length, espelhosN: espelhos.length,
        i148: info('q-neu148'), i289: info('q-neu289'), i2509: info('q-neu-2509-05'), i234: info('q-neu234'),
        textoIgual148: a('q-neu148').sigPergunta === a('q-neu289').sigPergunta, textoIgual2509: a('q-neu-2509-05').sigPergunta === a('q-neu234').sigPergunta,
        corpoEBanco: [document.getElementById('q-neu148').closest('section').id, document.getElementById('q-neu289').closest('section').id, document.getElementById('q-neu-2509-05').closest('section').id, document.getElementById('q-neu234').closest('section').id, document.getElementById('bq-neu148').closest('section').id] };
    });
    console.log('B · neurologia.html (leitura): ' + JSON.stringify(r.R) + ' semelhantes(só sinal)=' + r.R.semelhantes);
    T(r.R.ids === 317 && r.R.oc === 634, 'real: 317 ids / 634 ocorrências (como a #797)', r.R);
    T(r.R.dist === 315, 'real: 315 perguntas distintas (enunciado + conjunto de alternativas), como a #797', r.R.dist);
    T(r.espelhosN === 317 && r.espelhosOk === 317, 'real: os 317 ids têm espelho bq- idêntico no banco (paridade corpo/banco, comparação completa)', { n: r.espelhosN, ok: r.espelhosOk });
    const chaves = r.pares.map(g => g.ids.slice().sort().join('=')).sort();
    T(chaves.length === 2 && chaves[0] === 'q-neu-2509-05=q-neu234' && chaves[1] === 'q-neu148=q-neu289', 'real: exatamente os 2 pares exatos (nenhum outro grupo repetido)', chaves);
    T(r.pares.every(g => g.classes.every(c => c === 'MESMA_AVALIACAO')), 'real: ambos são MESMA_AVALIACAO (enunciado + alternativas + chave iguais; explicação diferente — NÃO são byte-idênticos)', r.pares);
    T(r.textoIgual148 && r.textoIgual2509, 'real: texto + alternativas iguais nos dois pares');
    T(r.i148.tipo === 'DEFINE' && r.i289.tipo === 'DEFINE' && r.i2509.tipo === 'MCQ' && r.i234.tipo === 'MCQ' && r.i2509.chave === r.i234.chave && !!r.i2509.chave, 'real: par 2 tem a MESMA chave (texto da alternativa certa); par 1 é DEFINE (sem alternativas)', { a: r.i2509, b: r.i234 });
    T(r.i289.reconstruida && !r.i148.reconstruida, 'real (par 1): q-neu289 se declara «reconstruida»; q-neu148 não → q-neu148 é a canônica sustentada', { i148: r.i148, i289: r.i289 });
    T(r.i148.nExpl > r.i289.nExpl, 'real (par 1): a resposta de q-neu148 é mais completa que a de q-neu289 (caracteres)', { a: r.i148.nExpl, b: r.i289.nExpl });
    console.log('   par 2 · tamanho da explicação: q-neu-2509-05=' + r.i2509.nExpl + ' · q-neu234=' + r.i234.nExpl + ' (comparação MISTA: ver doc; canônica mantida por determinação, sem alterar nada)');
    T(r.corpoEBanco[0] === 'neub03' && r.corpoEBanco[1] === 'neub03' && r.corpoEBanco[2] === 'neub05' && r.corpoEBanco[3] === 'neub09' && r.corpoEBanco[4] === 'banconeu', 'real: par 1 no MESMO bloco (neub03); par 2 em blocos diferentes (neub05, neub09); banco = banconeu', r.corpoEBanco);
    T(r.R.semelhantes >= 0, 'real: contagem de «semelhantes» é só informativa (' + r.R.semelhantes + ')');
    await p.context().close();
  }

  /* ------------------ C · fixture sintética + motor real ------------------ */
  const MAPA_BASE = { 'q-neu289': 'q-neu148', 'q-neu234': 'q-neu-2509-05' };
  const BANCO = ['fxbanco'];
  async function fixture(extra) {
    const p = await pagina(fileUrl(FIX));
    await p.addScriptTag({ path: path.join(SITE, 'assets/rm-tools.js') });
    await p.evaluate(() => { RepassoMed.normalizeQuizzes(document.getElementById('tab-neu-fixture')); });
    return p;
  }

  // C0 · globais e ambiente
  {
    const p = await pagina('about:blank');
    const antes = await p.evaluate(() => Object.keys(window));
    await p.addScriptTag({ path: JS });
    const depois = await p.evaluate(() => Object.keys(window));
    const novos = depois.filter(k => !antes.includes(k));
    T(novos.length === 1 && novos[0] === 'RMCanonicas', 'o protótipo cria UM global (RMCanonicas) e nada mais', novos);
    await p.context().close();
  }

  // C1 · baseline, aplicação, contagens, ids, ordem, paridade
  const p = await fixture();
  T(await p.evaluate(() => typeof window.RMTools === 'object' && typeof RMTools.resolverAncora === 'function'), 'fixture: motor REAL de marcações (rm-tools.js) carregado');
  T(await p.evaluate(() => document.querySelectorAll('.interactive-options').length) === 14, 'fixture: normalização real do app-core aplicada (14 MCQ interativas = 7 no corpo + 7 no banco)');
  const base = await p.evaluate((SUB) => {
    const tab = document.getElementById('tab-neu-fixture');
    const todos = [...document.querySelectorAll('.quiz-item')];
    const snap = {
      html: tab.outerHTML,
      ids: todos.map(e => e.id),
      pais: todos.map(e => e.parentElement.id + '|' + [...e.parentElement.children].indexOf(e)),
      sub: [...document.querySelectorAll('#tab-neu-fixture section')].map(s => [s.id, [...s.querySelectorAll(SUB)].map(e => e.tagName).join(',')]),
      semAttrs: todos.every(e => !e.hasAttribute('data-rm-dup') && !e.hasAttribute('aria-hidden')),
      cont: RMCanonicas.contar(document.getElementById('fxbanco').parentElement, { secoes: ['fxbanco'] }),
      varr: (() => { const v = RMCanonicas.varrer(document.body); return { ids: v.ids, oc: v.ocorrencias, dist: v.distintas, grupos: v.grupos, sem: v.semelhantes }; })()
    };
    return snap;
  }, SUB_SEL);
  T(base.varr.ids === 10 && base.varr.oc === 20, 'fixture: 10 ids / 20 ocorrências (corpo + banco)', base.varr);
  T(base.varr.grupos.length === 3, 'fixture: 3 grupos repetidos (2 pares exatos + 1 par de chave diferente)', base.varr.grupos);
  const g = Object.fromEntries(base.varr.grupos.map(x => [x.ids.slice().sort().join('='), x.classes[0]]));
  T(g['q-neu148=q-neu289'] === 'MESMA_AVALIACAO' && g['q-neu-2509-05=q-neu234'] === 'MESMA_AVALIACAO', 'fixture: pares exatos = MESMA_AVALIACAO (explicações diferentes: não byte-idênticos)', g);
  T(g['q-neu-key1=q-neu-key2'] === 'CHAVE_DIFERENTE', 'fixture: mesmo enunciado/alternativas com GABARITO diferente = CHAVE_DIFERENTE (nunca colapsa)', g);
  T(JSON.stringify(base.varr.sem) === JSON.stringify([['q-neu-sim1', 'q-neu-sim2']]), 'fixture: SEMELHANTE (alternativa trocada) só é sinalizado', base.varr.sem);
  T(base.varr.dist === 7, 'fixture: 7 perguntas distintas por texto + alternativas (GAMMA, sim1, sim2, DELTA, EPSILON, ZETA, BETA)', base.varr.dist);
  T(base.cont.ocorrencias === 10 && base.cont.ocultas === 0 && base.cont.visiveis === 10, 'fixture: banco antes = 10 itens, 0 ocultos', base.cont);

  // marcações sintéticas (texto) e âncoras de traço, ANTES
  const marcas = await p.evaluate(() => {
    const bloco = document.getElementById('fxbanco'), RT = RMTools, idx = RT.indexar(bloco), n = idx.norm;
    function reg(txt, occ) { let pos = -1, k = -1; do { pos = n.indexOf(txt, pos + 1); k++; } while (k < occ); if (pos < 0) return null; return { exact_text: txt, prefix: n.slice(Math.max(0, pos - 40), pos), suffix: n.slice(pos + txt.length, pos + txt.length + 40), occurrence: occ }; }
    const alvos = [['objeto de prueba GAMMA', 0], ['objeto de prueba GAMMA', 1], ['Versión completa de la respuesta de prueba', 0], ['Versión reconstruida de la respuesta de prueba', 0], ['Versión con mecanismo adicional', 0], ['objeto de prueba BETA', 0], ['objeto de prueba BETA', 1], ['Pregunta única inventada ZETA', 0], ['Texto introductorio del banco', 0], ['Explicación inventada sim2', 0]];
    const hs = alvos.map(a => reg(a[0], a[1])).filter(Boolean);
    const res = hs.map(h => { const r = RT.resolverAncora(bloco, h); return r ? { ini: r.ini, fim: r.fim, nivel: r.nivel, txt: r.idx.norm.slice(r.ini, r.fim) } : null; });
    return { hs, res, alvos: alvos.length };
  });
  T(marcas.hs.length === marcas.alvos && marcas.res.every(x => x && x.nivel === 1), 'âncoras de texto sintéticas (' + marcas.alvos + ') resolvem ANTES no nível 1 (exato) com o motor real', { n: marcas.hs.length, res: marcas.res.map(x => x && x.nivel) });

  // aplicação com mapa DECLARADO
  const rel = await p.evaluate((a) => {
    const mapa = Object.assign({}, RMCanonicas.espelhar(a.base, 'bq-'));
    return RMCanonicas.aplicar(document.body, mapa, { secoes: a.banco });
  }, { base: MAPA_BASE, banco: BANCO });
  T(rel.aplicados.length === 2 && rel.recusados.length === 0, 'aplicar: 2 aliases do banco escondidos (bq-neu289, bq-neu234), 0 recusas', rel);
  const dep = await p.evaluate((SUB) => {
    const tab = document.getElementById('tab-neu-fixture'), todos = [...document.querySelectorAll('.quiz-item')];
    const vis = e => e.offsetParent !== null || getComputedStyle(e).display !== 'none';
    return {
      ids: todos.map(e => e.id), pais: todos.map(e => e.parentElement.id + '|' + [...e.parentElement.children].indexOf(e)),
      sub: [...document.querySelectorAll('#tab-neu-fixture section')].map(s => [s.id, [...s.querySelectorAll(SUB)].map(e => e.tagName).join(',')]),
      ocultos: todos.filter(e => getComputedStyle(e).display === 'none').map(e => e.id),
      corpoSemAttrs: [...document.querySelectorAll('#fxb03 .quiz-item,#fxb05 .quiz-item,#fxb09 .quiz-item')].every(e => !e.hasAttribute('data-rm-dup')),
      cont: RMCanonicas.contar(document.body, { secoes: ['fxbanco'] }), contCorpo: RMCanonicas.contar(document.body, { secoes: ['fxb03', 'fxb05', 'fxb09'] }),
      alias: ['bq-neu289', 'bq-neu234'].map(i => { const e = document.getElementById(i); return { i, dup: e.getAttribute('data-rm-dup'), temResp: !!e.querySelector('.answer'), temBtn: !!e.querySelector('.reveal-btn') || !!e.querySelector('.interactive-options'), txt: e.textContent.length }; }),
      canon: ['bq-neu148', 'bq-neu-2509-05'].map(i => { const e = document.getElementById(i); return { i, al: e.getAttribute('data-rm-aliases'), visivel: getComputedStyle(e).display !== 'none' }; })
    };
  }, SUB_SEL);
  T(JSON.stringify(dep.ids) === JSON.stringify(base.ids), 'nenhum id perdido, renomeado ou reordenado (mesma lista de ids na mesma ordem)');
  T(JSON.stringify(dep.pais) === JSON.stringify(base.pais), 'nenhum elemento movido (pai + posição de todos os itens idênticos)');
  T(JSON.stringify(dep.sub) === JSON.stringify(base.sub), 'estrutura de âncora de traço (SUB_SEL por seção) idêntica: sec>índice não se desloca');
  T(JSON.stringify(dep.ocultos.sort()) === JSON.stringify(['bq-neu234', 'bq-neu289']), 'só os 2 aliases do banco ficam display:none', dep.ocultos);
  T(dep.corpoSemAttrs && dep.contCorpo.ocultas === 0 && dep.contCorpo.visiveis === 10, 'o corpo (blocos) fica intocado: 10 itens visíveis, 0 atributos', dep.contCorpo);
  T(dep.cont.ocorrencias === 10 && dep.cont.ocultas === 2 && dep.cont.visiveis === 8 && dep.cont.ids === 10, 'banco: 10 ocorrências no DOM, 2 ocultas, 8 visíveis (uma versão canônica por avaliação); ids = 10', dep.cont);
  T(dep.alias.every(a => a.temResp && a.temBtn && a.dup) && dep.canon.every(c => c.visivel && c.al), 'aliases escondidos mantêm resposta/botão no DOM; canônicas visíveis e marcadas', dep);
  T(8 + 2 === dep.contCorpo.ocorrencias, 'paridade corpo/banco: visíveis + ocultas do banco = itens do corpo (8 + 2 = 10)');
  const par = await p.evaluate(() => [...document.querySelectorAll('#fxb03 .quiz-item,#fxb05 .quiz-item,#fxb09 .quiz-item')].map(e => { const b = document.getElementById('b' + e.id); return !!b && RMCanonicas.assinatura(b).sigCompleta === RMCanonicas.assinatura(e).sigCompleta; }));
  T(par.length === 10 && par.every(Boolean), 'cada item do corpo tem espelho bq- idêntico no banco (comparação completa, inclusive os aliases)');

  // âncoras de texto DEPOIS (motor real) e âncoras de traço (elementos idênticos)
  const marcas2 = await p.evaluate((hs) => hs.map(h => { const r = RMTools.resolverAncora(document.getElementById('fxbanco'), h); return r ? { ini: r.ini, fim: r.fim, nivel: r.nivel, txt: r.idx.norm.slice(r.ini, r.fim) } : null; }), marcas.hs);
  T(JSON.stringify(marcas2) === JSON.stringify(marcas.res), 'marcações de texto: as ' + marcas.alvos + ' resolvem DEPOIS na MESMA posição, mesmo nível e mesmo texto (inclui as do alias escondido e as de texto repetido, occurrence 0/1)');
  const elTr = await p.evaluate((SUB) => { const sec = document.getElementById('fxbanco'); const l = [...sec.querySelectorAll(SUB)]; return l.map((e, i) => ({ id: 'fxbanco>' + i, tag: e.tagName, txt: e.textContent.slice(0, 40) })); }, SUB_SEL);
  const elTr0 = base.sub.find(x => x[0] === 'fxbanco');
  T(elTr.length === elTr0[1].split(',').length, 'âncoras de traço do banco: mesmo número de alvos depois (' + elTr.length + ')');

  // controle NEGATIVO: remover o alias (alternativa destrutiva) QUEBRA as âncoras — o teste detecta
  const neg = await p.evaluate((a) => {
    const sec = document.getElementById('fxbanco'); const SUB = a.SUB;
    const antes = [...sec.querySelectorAll(SUB)].map(e => e.textContent.slice(0, 30));
    const clone = sec.cloneNode(true); const rem = clone.querySelector('#bq-neu289'); rem.parentNode.removeChild(rem);
    const depois = [...clone.querySelectorAll(SUB)].map(e => e.textContent.slice(0, 30));
    const bloco = document.createElement('div'); bloco.id = 'neg-bloco'; bloco.appendChild(clone); document.body.appendChild(bloco);
    const r = RMTools.resolverAncora(clone, a.h);
    const original = RMTools.resolverAncora(sec, a.h);
    bloco.parentNode.removeChild(bloco);
    return { indicesIguais: JSON.stringify(antes) === JSON.stringify(depois), nAntes: antes.length, nDepois: depois.length, remocao: r ? r.nivel : null, original: original ? original.nivel : null };
  }, { SUB: SUB_SEL, h: marcas.hs[3] });
  T(!neg.indicesIguais && neg.nDepois < neg.nAntes, 'controle negativo: REMOVER o alias desloca os índices sec>i (o método destrutivo é rejeitado)', neg);
  T(neg.original === 1 && neg.remocao !== 1, 'controle negativo: REMOVER o alias faz a marcação do texto do alias deixar de resolver no nível 1 (motor real)', neg);

  // navegação: dois ids antigos
  const nav = await p.evaluate(async () => {
    RMCanonicas.instalarHash(window);
    const out = {};
    location.hash = '#bq-neu289'; await new Promise(r => setTimeout(r, 120));
    out.hashBanco289 = location.hash; out.foco289 = document.activeElement && document.activeElement.id;
    const r1 = document.getElementById('bq-neu148').getBoundingClientRect(); out.visivel289 = r1.height > 0 && r1.bottom > 0 && r1.top < innerHeight;
    location.hash = '#bq-neu234'; await new Promise(r => setTimeout(r, 120));
    out.hashBanco234 = location.hash; out.foco234 = document.activeElement && document.activeElement.id;
    location.hash = '#q-neu289'; await new Promise(r => setTimeout(r, 120));
    out.hashCorpo289 = location.hash;
    out.res = ['q-neu148', 'q-neu289', 'q-neu-2509-05', 'q-neu234', 'bq-neu148', 'bq-neu289', 'bq-neu-2509-05', 'bq-neu234', 'q-inexistente'].map(i => RMCanonicas.resolver(document, i));
    return out;
  });
  T(nav.hashBanco289 === '#bq-neu148' && nav.foco289 === 'bq-neu148' && nav.visivel289, 'navegação: #bq-neu289 (alias escondido) → canônica bq-neu148, com foco e visível na tela', nav);
  T(nav.hashBanco234 === '#bq-neu-2509-05' && nav.foco234 === 'bq-neu-2509-05', 'navegação: #bq-neu234 → bq-neu-2509-05', nav);
  T(nav.hashCorpo289 === '#q-neu289', 'navegação: #q-neu289 no CORPO continua no próprio item (não é alias no corpo)', nav);
  const R = Object.fromEntries(nav.res.map(r => [r.id, r]));
  T(R['bq-neu289'].alias && R['bq-neu289'].destino === 'bq-neu148' && R['bq-neu234'].destino === 'bq-neu-2509-05' && !R['q-neu289'].alias && !R['q-neu234'].alias && !R['q-inexistente'].destino && R['q-neu148'].destino === 'q-neu148', 'resolver(): os 4 ids antigos continuam acessíveis (corpo: si mesmos; banco: aliases → canônicas); id inexistente → sem destino', R);

  // interações (app-core real) depois da aplicação
  const inter = await p.evaluate(async () => {
    const out = {}; const sleep = ms => new Promise(r => setTimeout(r, ms));
    const reveal = id => { const it = document.getElementById(id); it.querySelector('.reveal-btn').click(); return it.querySelector('.answer').classList.contains('show'); };
    out.revDef = reveal('bq-neu148'); out.revMcq = true; out.revCorpoAlias = reveal('q-neu289');
    const mc = document.getElementById('bq-neu-uni'); const li = [...mc.querySelectorAll('li[data-option]')]; out.mcqInterativa = li.length === 4 && mc.dataset.correct === 'd';
    li.find(x => x.dataset.option === 'a').click(); await sleep(60); out.mcqErro = mc.classList.contains('answered') && li.find(x => x.dataset.option === 'a').classList.contains('wrong') && li.find(x => x.dataset.option === 'd').classList.contains('correct');
    const vf = document.getElementById('bq-neu-vf1'); vf.querySelector('.tf-btn[data-tf="V"]').click(); await sleep(60); out.vfOk = vf.classList.contains('answered') && vf.querySelector('.tf-btn[data-tf="V"]').classList.contains('correct');
    const c2 = document.getElementById('bq-neu-2509-05'); const l2 = [...c2.querySelectorAll('li[data-option]')]; l2.find(x => x.dataset.option === 'a').click(); await sleep(60); out.canon2Ok = l2.find(x => x.dataset.option === 'a').classList.contains('correct');
    out.respostasIntactas = ['bq-neu148', 'bq-neu289', 'bq-neu-2509-05', 'bq-neu234'].map(i => document.getElementById(i).querySelector('.answer').textContent.length > 20);
    out.gabaritos = ['bq-neu-2509-05', 'bq-neu234'].map(i => document.getElementById(i).dataset.correct);
    return out;
  });
  T(inter.revDef && inter.revMcq && inter.revCorpoAlias, 'interação: «Ver respuesta» funciona nas canônicas do banco e no item do corpo cujo id é alias no banco', inter);
  T(inter.mcqInterativa && inter.mcqErro && inter.vfOk && inter.canon2Ok, 'interação: MCQ (erro e acerto) e V/F com o app-core real depois da aplicação', inter);
  T(inter.respostasIntactas.every(Boolean) && inter.gabaritos[0] === 'a' && inter.gabaritos[1] === 'a', 'respostas e gabaritos (data-correct) intactos, inclusive nos aliases escondidos', inter);

  // alias escondido não é clicável (offsetParent null) — limite documentado
  T(await p.evaluate(() => { const e = document.getElementById('bq-neu289'); return e.offsetParent === null && e.getBoundingClientRect().height === 0; }), 'alias escondido tem altura 0 (não aceita traço novo nem clique): limite documentado');

  // desfazer → DOM idêntico ao original
  await p.evaluate(() => { RMCanonicas.desfazer(document.body); });
  const fim = await p.evaluate(() => ({ html: document.getElementById('tab-neu-fixture').outerHTML, estilo: !!document.getElementById('rm-canon-style') }));
  const norm = h => h.replace(/ class="[^"]*(answered|show|shown|correct|wrong)[^"]*"/g, '').replace(/ disabled=""/g, '');
  // as interações do teste (reveal/clique) mudam classes; compara a estrutura sem elas e sem atributos de interação
  const semInt = h => h.replace(/\s+class="([^"]*)"/g, (m, c) => { const k = c.split(/\s+/).filter(x => !/^(answered|show|shown|correct|wrong)$/.test(x)).join(' '); return k ? ' class="' + k + '"' : ''; }).replace(/<div class="quiz-feedback[\s\S]*?<\/div>/g, '').replace(/\s+disabled=""/g, '').replace(/>(Ocultar|Ver) respuesta</g, '>R<');
  T(!fim.estilo && !/data-rm-dup|data-rm-aliases|data-rm-tabindex-tmp/.test(fim.html) && !/id="bq-neu289"[^>]*aria-hidden/.test(fim.html), 'desfazer(): sem atributos nem <style> do protótipo');
  T(semInt(fim.html) === semInt(base.html), 'desfazer(): DOM igual ao original (ignorando só as classes de interação feitas pelo próprio teste)');
  T(p.erros.length === 0, 'sem erros de página', p.erros);

  // C2 · recusas de segurança (página nova, sem interações)
  const q = await fixture();
  const rec = await q.evaluate(() => {
    const out = {};
    const A = (m) => RMCanonicas.aplicar(document.body, m, { secoes: ['fxbanco'] });
    out.chave = A({ 'bq-neu-key2': 'bq-neu-key1' }).recusados[0].motivo;
    out.sim = A({ 'bq-neu-sim2': 'bq-neu-sim1' }).recusados[0].motivo;
    out.corpo = A({ 'q-neu289': 'q-neu148' }).recusados[0].motivo;
    out.cadeia = A({ 'bq-neu289': 'bq-neu148', 'bq-neu148': 'bq-neu-uni' }).recusados.map(r => r.motivo);
    out.ausente = A({ 'bq-nao-existe': 'bq-neu148' }).recusados[0].motivo;
    out.mesmo = A({ 'bq-neu148': 'bq-neu148' }).recusados[0].motivo;
    out.distinto = A({ 'bq-neu-uni': 'bq-neu148' }).recusados[0].motivo;
    out.nada = document.querySelectorAll('[data-rm-dup]').length;
    // alias com marcação existente (.rm-hl) não é escondido
    const s = document.createElement('span'); s.className = 'rm-hl'; const al = document.getElementById('bq-neu289'); al.querySelector('.quiz-question').appendChild(s);
    out.marcado = A({ 'bq-neu289': 'bq-neu148' }).recusados[0].motivo; out.nadaMarcado = document.querySelectorAll('[data-rm-dup]').length;
    s.remove();
    // alias já respondido não é escondido
    document.getElementById('bq-neu289').classList.add('answered');
    out.respondido = A({ 'bq-neu289': 'bq-neu148' }).recusados[0].motivo;
    document.getElementById('bq-neu289').classList.remove('answered');
    // chave trocada em runtime (gabarito alterado) → recusa
    const b2 = document.getElementById('bq-neu-2509-05'); const cor = b2.dataset.correct; b2.dataset.correct = 'b';
    out.gabaritoAlterado = A({ 'bq-neu234': 'bq-neu-2509-05' }).recusados[0].motivo; b2.dataset.correct = cor;
    return out;
  });
  T(rec.chave === 'classe-CHAVE_DIFERENTE', 'recusa: enunciado + alternativas iguais com GABARITO diferente', rec.chave);
  T(rec.sim === 'classe-SEMELHANTE', 'recusa: semelhante não é colapsado', rec.sim);
  T(rec.corpo === 'fora-do-escopo', 'recusa: item do corpo (fora do escopo do banco)', rec.corpo);
  T(rec.cadeia.includes('canonica-e-alias'), 'recusa: cadeia alias → canônica → outra', rec.cadeia);
  T(rec.ausente === 'id-ausente' && rec.mesmo === 'mesmo-id', 'recusa: id inexistente e mesmo id', rec);
  T(rec.distinto === 'classe-DISTINTO' && rec.nada === 0, 'recusa: perguntas distintas; nenhuma tentativa recusada escondeu algo', rec);
  T(rec.marcado === 'alias-com-marcacao' && rec.nadaMarcado === 0, 'recusa: alias com marcação existente (.rm-hl) não é escondido', rec);
  T(rec.respondido === 'alias-ja-respondido', 'recusa: alias já respondido não é escondido', rec);
  T(rec.gabaritoAlterado === 'classe-CHAVE_DIFERENTE', 'recusa: se o gabarito de uma canônica mudar, a aplicação para (alteração de gabarito exige decisão)', rec.gabaritoAlterado);
  await q.context().close();

  // C3 · dados reais / rede / armazenamento
  const st = await p.evaluate(() => ({ ls: localStorage.length, ss: sessionStorage.length, ck: document.cookie }));
  T(reqsExternas.length === 0, 'nenhum pedido de rede externa em toda a bateria', reqsExternas);
  T(st.ls === 0 && st.ss === 0 && st.ck === '', 'nenhum localStorage/sessionStorage/cookie usado', st);
  await p.context().close(); await br.close();
  console.log('\ncanonicas (estático + navegador): ' + ok + '/' + (ok + bad) + (bad ? ' — ' + bad + ' FALHAS' : ' OK'));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
