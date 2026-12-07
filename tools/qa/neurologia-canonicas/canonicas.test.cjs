/* Neurología · canônicas · testes do protótipo (OFFLINE, sintéticos, Chromium local) · rodada de correção 7367048167.
   Uso: NODE_PATH=$(npm root -g) node tools/qa/neurologia-canonicas/canonicas.test.cjs [--estatico]
   Cada asserção imprime «✓»/«✗» (log completo). Partes: (A) estática; (B) leitura da neurologia.html da main SEM scripts (nenhuma rede, nenhum dado real);
   (C) fixture sintética com o motor REAL de marcações (assets/rm-tools.js) e o app-core.js real, só leitura, uma página nova por cenário. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const REPO = path.resolve(__dirname, '..', '..', '..');
const SITE = path.join(REPO, 'Repasso-Med-Site--main', 'Atual - Copia');
const NEU = path.join(SITE, 'netlify/functions/materias-privadas/neurologia.html');
const FIX = path.join(__dirname, 'fixture.html'), JS = path.join(__dirname, 'canonicas.js');
const DOC = path.join(REPO, 'docs/nova-era-temas/NEUROLOGIA-CANONICAS-FIXTURE.md');
let ok = 0, bad = 0;
const T = (c, m, x) => { if (c) { ok++; console.log('  ✓ ' + m); } else { bad++; console.log('  ✗ FALHA: ' + m + (x !== undefined ? ' → ' + JSON.stringify(x).slice(0, 400) : '')); } };
const H = t => console.log('\n## ' + t);

/* ------------------------------ A · estático ------------------------------ */
H('A · estático');
const src = fs.readFileSync(JS, 'utf8'), fix = fs.readFileSync(FIX, 'utf8'), doc = fs.existsSync(DOC) ? fs.readFileSync(DOC, 'utf8') : '';
const code = src.replace(/\/\*[\s\S]*?\*\//g, '');
T(fs.existsSync(JS) && fs.existsSync(FIX), 'canonicas.js e fixture.html existem');
for (const proibido of [/\bfetch\s*\(/, /XMLHttpRequest/, /localStorage/, /sessionStorage/, /indexedDB/, /document\.cookie/, /supabase/i, /\beval\s*\(/, /new Function/, /sendBeacon/, /WebSocket/, /\.remove\(\)/, /innerHTML|outerHTML|insertAdjacentHTML/])
  T(!proibido.test(code), 'canonicas.js sem ' + proibido.source);
T((code.match(/removeChild\(/g) || []).length === 2 && /it\.toggle\.parentNode\.removeChild\(it\.toggle\)/.test(code) && /st\.parentNode\.removeChild\(st\)/.test(code), 'as ÚNICAS remoções de nó são o botão e o <style> criados pelo próprio módulo (nunca um item de questão)');
T(!/https?:\/\//.test(fix.replace(/<!--[\s\S]*?-->/g, '')), 'fixture sem URL externa');
T(!/facies|parkinson|trig[eé]mino|neuralgia|miastenia/i.test(fix), 'fixture sem conteúdo médico real (só texto inventado)');
T(/inventad/i.test(fix) && /fx-estado/.test(fix) && /sintetico-explicito/.test(fix), 'fixture declara conteúdo inventado e traz o ESTADO PERSISTIDO sintético explícito (#fx-estado)');
T(doc.length > 4000 && /fail closed|falha fechado|fail-closed/i.test(doc), 'documentação presente e atualizada (fail closed)');
const v2 = fs.readFileSync(path.join(SITE, 'assets/rm-tools-v2.js'), 'utf8');
const SUB_SEL = (v2.match(/var SUB_SEL = '([^']+)'/) || [])[1];
T(SUB_SEL === 'p,li,h2,h3,h4,h5,table,figure,blockquote', 'SUB_SEL de produção (âncora de traço) = o que o teste replica', SUB_SEL);
const rt = fs.readFileSync(path.join(SITE, 'assets/rm-tools.js'), 'utf8');
T(/var SKIP = 'button,[\s\S]*?\[data-rm-ui\]'/.test(rt), 'o motor real ignora `button` e `[data-rm-ui]` no índice de texto (o botão do protótipo não entra nele)');
const headNeu = cp.execFileSync('git', ['hash-object', NEU], { cwd: REPO }).toString().trim();
let baseNeu = ''; try { baseNeu = cp.execFileSync('git', ['rev-parse', 'HEAD:Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/neurologia.html'], { cwd: REPO }).toString().trim(); } catch (e) { }
T(!baseNeu || headNeu === baseNeu, 'neurologia.html do checkout = a do commit (não foi alterada)', { headNeu, baseNeu });
if (process.argv.includes('--estatico')) { console.log('\ncanonicas (estático): ' + ok + '/' + (ok + bad) + (bad ? ' — ' + bad + ' FALHAS' : ' OK')); process.exit(bad ? 1 : 0); }

const { chromium } = require('playwright');
const fileUrl = p => 'file://' + p.split('/').map(encodeURIComponent).join('/');
const SUBS = SUB_SEL;
const MAPA_MCQ = { 'bq-neu234': 'bq-neu-2509-05' }, MAPA_DEF = { 'bq-neu289': 'bq-neu148' };

(async () => {
  const br = await chromium.launch();
  const reqsExternas = [], storages = []; let opacas = 0;
  async function pagina(url) {
    const ctx = await br.newContext({ viewport: { width: 900, height: 700 } });
    await ctx.route(/^(?!file:|about:|data:|blob:)/, r => { reqsExternas.push(r.request().url()); r.abort(); });
    const p = await ctx.newPage(); p.on('request', r => { if (!/^(file|about|data|blob):/.test(r.url())) reqsExternas.push(r.url()); });
    p.erros = []; p.on('pageerror', e => p.erros.push(String(e)));
    if (url) await p.goto(url);
    return p;
  }
  async function fixture() {
    const p = await pagina(fileUrl(FIX));
    await p.addScriptTag({ path: path.join(SITE, 'assets/rm-tools.js') });
    await p.evaluate(() => { RepassoMed.normalizeQuizzes(document.getElementById('tab-neu-fixture')); });
    return p;
  }
  async function fim(p) { try { storages.push(await p.evaluate(() => ({ ls: localStorage.length, ss: sessionStorage.length, ck: document.cookie }))); } catch (e) { opacas++; } await p.context().close(); }
  // helpers executados DENTRO da página
  const PRE = `
    window.RAIZ = document.getElementById('tab-neu-fixture');
    window.EST = () => JSON.parse(document.getElementById('fx-estado').textContent);
    window.OPT = (extra) => Object.assign({ secoes: ['fxbanco'], estado: EST() }, extra || {});
    window.DUMP = (r) => [r].concat([...r.querySelectorAll('*')]).map(e => e.tagName + '|' + [...e.attributes].map(a => a.name + '=' + a.value).sort().join(';')).join('\\n');
    window.ITENS = (sec) => [...document.querySelectorAll('#' + sec + ' .quiz-item')].map(e => e.id);
  `;

  /* ============ B · leitura da neurologia.html da main (sem executar scripts) ============ */
  H('B · neurologia.html da main (leitura; <script> removidos)');
  {
    const html = fs.readFileSync(NEU, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
    const p = await pagina(); await p.setContent(html, { waitUntil: 'domcontentloaded' }); await p.addScriptTag({ path: JS });
    const r = await p.evaluate(() => {
      const v = RMCanonicas.varrer(document.body); const q = id => document.getElementById(id), a = id => RMCanonicas.assinatura(q(id));
      const esp = []; document.querySelectorAll('.quiz-item[id^="q-neu"]').forEach(el => { const b = q('b' + el.id); esp.push(!!b && RMCanonicas.assinatura(b).sigCompleta === RMCanonicas.assinatura(el).sigCompleta); });
      const info = id => { const s = a(id); return { tipo: s.tipo, chave: s.chave, estado: s.chaveEstado, nExpl: s.explicacao.length, reconstruida: /reconstruid/i.test(s.explicacao) }; };
      return { v: { ids: v.ids, oc: v.ocorrencias, ta: v.textoAlternativas, av: v.avaliacoes, inv: v.chavesInvalidas, sem: v.semelhantes.length, grupos: v.grupos }, esp: [esp.length, esp.filter(Boolean).length],
        i148: info('q-neu148'), i289: info('q-neu289'), i2509: info('q-neu-2509-05'), i234: info('q-neu234'),
        secs: ['q-neu148', 'q-neu289', 'q-neu-2509-05', 'q-neu234', 'bq-neu148'].map(i => q(i).closest('section').id) };
    });
    T(r.v.ids === 317, 'recontagem 1 · IDS: 317 (q-neu…)', r.v.ids);
    T(r.v.oc === 634, 'recontagem 2 · OCORRÊNCIAS: 634 (317 corpo + 317 espelhos bq-)', r.v.oc);
    T(r.v.ta === 315, 'recontagem 3 · TEXTO+ALTERNATIVAS distintas: 315 (a medida da #797)', r.v.ta);
    T(r.v.av === 315, 'recontagem 4 · AVALIAÇÃO distinta (texto+alternativas+chave): 315 (DEFINE sem chave conta pelo enunciado)', r.v.av);
    T(r.v.inv.length === 0, 'chaves MCQ/VF: nenhuma ausente/inválida/contraditória/ambígua na main (letra de data-correct/negrito coerente)', r.v.inv);
    T(r.esp[0] === 317 && r.esp[1] === 317, 'os 317 ids têm espelho bq- idêntico no banco (comparação completa)', r.esp);
    const g = Object.fromEntries(r.v.grupos.map(x => [x.ids.slice().sort().join('='), x.classes[0]]));
    T(Object.keys(g).length === 2, 'exatamente 2 grupos repetidos', g);
    T(g['q-neu-2509-05=q-neu234'] === 'MESMA_AVALIACAO', 'par 2 (MCQ, mesma chave, explicações diferentes) = MESMA_AVALIACAO', g);
    T(g['q-neu148=q-neu289'] === 'DEFINE_REVISAO_HUMANA', 'par 1 (DEFINE, respostas diferentes) = DEFINE_REVISAO_HUMANA: NÃO colapsa automaticamente', g);
    T(r.i289.reconstruida && !r.i148.reconstruida && r.i148.nExpl > r.i289.nExpl, 'par 1: q-neu289 se declara «reconstruida»; q-neu148 é mais completa → evidência a favor de q-neu148 (decisão fica humana)', { a: r.i148, b: r.i289 });
    T(r.i2509.estado === 'ok' && r.i234.estado === 'ok' && r.i2509.chave === r.i234.chave, 'par 2: chaves válidas e iguais', { a: r.i2509, b: r.i234 });
    console.log('   par 2 · explicação: q-neu-2509-05=' + r.i2509.nExpl + ' · q-neu234=' + r.i234.nExpl + ' caracteres (complementares; canônica definitiva PENDENTE)');
    T(r.secs.join() === 'neub03,neub03,neub05,neub09,banconeu', 'par 1 no MESMO bloco (neub03); par 2 em neub05/neub09; banco = banconeu', r.secs);
    await fim(p);
  }

  /* ============ C · fixture ============ */
  H('C0 · globais');
  { const p = await pagina('about:blank'); const a = await p.evaluate(() => Object.keys(window)); await p.addScriptTag({ path: JS }); const d = await p.evaluate(() => Object.keys(window)); const n = d.filter(k => !a.includes(k));
    T(n.length === 1 && n[0] === 'RMCanonicas', 'o protótipo cria UM global (RMCanonicas)', n); await fim(p); }

  H('C1 · aplicação positiva (par 2 MCQ) · prova em navegador antes/depois');
  {
    const p = await fixture(); await p.evaluate(PRE);
    T(await p.evaluate(() => document.querySelectorAll('.interactive-options').length) === 14, 'fixture: app-core real normalizou as 14 MCQ');
    const base = await p.evaluate((SUB) => {
      const bloco = document.getElementById('fxbanco'), RT = RMTools, idx = RT.indexar(bloco), n = idx.norm;
      function reg(txt, occ) { let pos = -1, k = -1; do { pos = n.indexOf(txt, pos + 1); k++; } while (k < occ); if (pos < 0) return null; return { exact_text: txt, prefix: n.slice(Math.max(0, pos - 40), pos), suffix: n.slice(pos + txt.length, pos + txt.length + 40), occurrence: occ }; }
      const alvos = [['objeto de prueba BETA', 0], ['objeto de prueba BETA', 1], ['Versión con análisis detallado', 0], ['Versión con mecanismo adicional', 0], ['objeto de prueba GAMMA', 0], ['objeto de prueba GAMMA', 1], ['Pregunta única inventada ZETA', 0], ['Texto introductorio del banco', 0], ['Explicación inventada sim2', 0], ['Versión completa de la respuesta de prueba', 0]];
      const hs = alvos.map(a => reg(a[0], a[1])).filter(Boolean);
      const rect = h => { const r = RT.resolverAncora(bloco, h); if (!r) return null; const a = r.idx.map[r.ini], b = r.idx.map[r.fim - 1]; const rg = document.createRange(); rg.setStart(a.node, a.off); rg.setEnd(b.node, b.off + 1); const q = rg.getClientRects(); return { n: q.length, w: Math.round(q[0] ? q[0].width : 0), h: Math.round(q[0] ? q[0].height : 0), nivel: r.nivel, ini: r.ini, txt: r.idx.norm.slice(r.ini, r.fim) }; };
      const aliasEl = document.getElementById('bq-neu234');
      return {
        dump: DUMP(RAIZ), hs, rects: hs.map(rect), idxNorm: idx.norm, subs: [...document.querySelectorAll('#tab-neu-fixture section')].map(s => [s.id, [...s.querySelectorAll(SUB)].map(e => e.tagName).join(',')]),
        ordem: ITENS('fxbanco'), antesAlias: aliasEl.previousElementSibling && aliasEl.previousElementSibling.id, depoisAlias: aliasEl.nextElementSibling && aliasEl.nextElementSibling.id,
        expl: { alias: aliasEl.querySelector('.answer').textContent, canon: document.getElementById('bq-neu-2509-05').querySelector('.answer').textContent }, ariaOrig: aliasEl.getAttribute('aria-hidden'), styleOrig: aliasEl.getAttribute('style'), tabOrig: document.getElementById('bq-neu-2509-05').getAttribute('tabindex'),
        rec: RMCanonicas.varrer(document.body)
      };
    }, SUBS);
    const VIS0 = base.rects.map(r => r.n > 0);
    T(base.hs.length === 10 && base.rects.every(r => r && r.nivel === 1), 'ANTES: 10 marcações sintéticas resolvem no nível 1 (motor real)', base.rects);
    T(VIS0.filter(Boolean).length === 6 && [2, 3, 8, 9].every(i => !VIS0[i]), 'ANTES (layout medido): 6 marcações têm retângulo visível; as 4 em explicações (.answer) só aparecem depois de responder — comportamento normal do app-core, não do módulo', VIS0);
    T(base.rec.ids === 10 && base.rec.ocorrencias === 20 && base.rec.textoAlternativas === 7 && base.rec.avaliacoes === 8, 'recontagem separada da fixture: ids 10 · ocorrências 20 · texto+alternativas 7 · avaliações 8 (key1/key2 têm chaves diferentes)', base.rec);
    T(base.rec.chavesInvalidas.length === 0, 'fixture limpa: nenhuma chave inválida');
    const rel = await p.evaluate(() => RMCanonicas.aplicar(RAIZ, RMCanonicas.espelhar({ 'q-neu234': 'q-neu-2509-05' }, 'bq-'), OPT()));
    T(rel.erro === null && rel.aplicados.length === 1 && rel.aplicados[0].alias === 'bq-neu234' && rel.aplicados[0].classe === 'MESMA_AVALIACAO' && rel.recusados.length === 0, 'aplicar: 1 alias recolhido (bq-neu234 → bq-neu-2509-05), 0 recusas', rel);
    const dep = await p.evaluate(({ SUB, hs }) => {
      const bloco = document.getElementById('fxbanco'), al = document.getElementById('bq-neu234'), RT = RMTools;
      const rect = h => { const r = RT.resolverAncora(bloco, h); if (!r) return null; const a = r.idx.map[r.ini], b = r.idx.map[r.fim - 1]; const rg = document.createRange(); rg.setStart(a.node, a.off); rg.setEnd(b.node, b.off + 1); const q = rg.getClientRects(); return { n: q.length, w: Math.round(q[0] ? q[0].width : 0), h: Math.round(q[0] ? q[0].height : 0), nivel: r.nivel, ini: r.ini, txt: r.idx.norm.slice(r.ini, r.fim) }; };
      const btn = document.getElementById('rm-canon-toggle-bq-neu234');
      return { ordem: ITENS('fxbanco'), subs: [...document.querySelectorAll('#tab-neu-fixture section')].map(s => [s.id, [...s.querySelectorAll(SUB)].map(e => e.tagName).join(',')]), idxNorm: RT.indexar(bloco).norm,
        rects: hs.map(rect), display: getComputedStyle(al).display, ariaHidden: al.getAttribute('aria-hidden'), altura: al.getBoundingClientRect().height,
        btn: btn && { tag: btn.tagName, type: btn.type, exp: btn.getAttribute('aria-expanded'), ctl: btn.getAttribute('aria-controls'), ui: btn.getAttribute('data-rm-ui'), nome: btn.textContent, prox: btn.nextElementSibling === al },
        canon: document.getElementById('bq-neu-2509-05').getAttribute('data-rm-aliases'), corpoSemAttrs: [...document.querySelectorAll('#fxb03 *, #fxb05 *, #fxb09 *')].every(e => !e.hasAttribute('data-rm-dup') && e.getAttribute('data-rm-ui') === null),
        cont: RMCanonicas.contar(document.body, { secoes: ['fxbanco'] }), contCorpo: RMCanonicas.contar(document.body, { secoes: ['fxb03', 'fxb05', 'fxb09'] }) };
    }, { SUB: SUBS, hs: base.hs });
    T(JSON.stringify(dep.ordem) === JSON.stringify(base.ordem), 'nenhum item perdido/renomeado/reordenado no banco (mesma lista de ids na mesma ordem)');
    T(JSON.stringify(dep.subs) === JSON.stringify(base.subs), 'estrutura SUB_SEL por seção idêntica COM o botão presente (o botão não é alvo de âncora de traço)');
    T(dep.idxNorm === base.idxNorm, 'índice de texto do motor real (indexar) IDÊNTICO com o alias recolhido e o botão presente');
    T(dep.display === 'none' && dep.altura === 0 && dep.ariaHidden === 'true', 'alias recolhido: display none, altura 0, aria-hidden=true (não há texto «fantasma» para leitor de tela)', dep);
    T(dep.btn && dep.btn.tag === 'BUTTON' && dep.btn.type === 'button' && dep.btn.exp === 'false' && dep.btn.ctl === 'bq-neu234' && dep.btn.ui === 'canon-toggle' && dep.btn.prox, 'botão acessível: <button type=button>, aria-expanded=false, aria-controls=alias, imediatamente antes do alias', dep.btn);
    T(dep.rects.every((r, i) => r && r.nivel === 1 && r.txt === base.rects[i].txt && r.ini === base.rects[i].ini), 'DEPOIS: as 10 marcações resolvem na MESMA posição/nível/texto (motor real)');
    const vis = dep.rects.map((r, i) => (r.n > 0) === (base.rects[i].n > 0));
    const ocultas = dep.rects.map((r, i) => r.n === 0 && base.rects[i].n > 0).filter(Boolean).length;
    T(ocultas === 1 && dep.rects.every((r, i) => (r.n > 0) === (VIS0[i] && i !== 1)), 'VISIBILIDADE medida: recolhido, só a marcação do enunciado do alias (BETA, 2ª ocorrência) perde o retângulo; as outras 5 visíveis seguem iguais', { vis, ocultas });
    T(dep.corpoSemAttrs && dep.contCorpo.ocultas === 0 && dep.contCorpo.visiveis === 10, 'corpo intocado: 10 itens visíveis, nenhum atributo/botão', dep.contCorpo);
    T(dep.cont.ids === 10 && dep.cont.ocorrencias === 10 && dep.cont.ocultas === 1 && dep.cont.visiveis === 9 && dep.cont.avaliacoes === 8, 'banco: ids 10 · ocorrências 10 · ocultas 1 · visíveis 9; avaliações distintas 8 (recontagem separada)', dep.cont);
    // reabrir pelo teclado (acessível), no MESMO lugar
    await p.focus('#rm-canon-toggle-bq-neu234'); await p.keyboard.press('Enter');
    const ab = await p.evaluate(({ hs, base }) => {
      const bloco = document.getElementById('fxbanco'), al = document.getElementById('bq-neu234'), RT = RMTools, btn = document.getElementById('rm-canon-toggle-bq-neu234');
      const rect = h => { const r = RT.resolverAncora(bloco, h); const a = r.idx.map[r.ini], b = r.idx.map[r.fim - 1]; const rg = document.createRange(); rg.setStart(a.node, a.off); rg.setEnd(b.node, b.off + 1); const q = rg.getClientRects(); return { n: q.length, w: Math.round(q[0] ? q[0].width : 0), h: Math.round(q[0] ? q[0].height : 0) }; };
      const antes = al.previousElementSibling; const r = al.getBoundingClientRect();
      return { exp: btn.getAttribute('aria-expanded'), display: getComputedStyle(al).display, ariaHidden: al.getAttribute('aria-hidden'), altura: r.height, ordem: ITENS('fxbanco'),
        prev: antes === btn, prevPrev: btn.previousElementSibling && btn.previousElementSibling.id, next: al.nextElementSibling && al.nextElementSibling.id,
        rects: hs.map(rect), foco: document.activeElement === btn, alias: RMCanonicas.resolver(RAIZ, 'bq-neu234') };
    }, { hs: base.hs, base: base.rects });
    T(ab.exp === 'true' && ab.display !== 'none' && ab.altura > 0 && ab.ariaHidden === base.ariaOrig, 'Enter no botão reabre o alias: aria-expanded=true, visível, aria aria-hidden volta ao valor ORIGINAL (' + base.ariaOrig + ')', ab);
    T(JSON.stringify(ab.ordem) === JSON.stringify(base.ordem) && ab.prevPrev === base.antesAlias && ab.next === base.depoisAlias, 'localização ORIGINAL: o alias reaberto está entre os mesmos vizinhos de antes (' + base.antesAlias + ' · ' + base.depoisAlias + ')', ab);
    T(ab.rects.every((r, i) => (r.n > 0) === VIS0[i] && r.w === base.rects[i].w && r.h === base.rects[i].h), 'reaberto: as marcações voltam EXATAMENTE ao estado de antes (mesmos retângulos visíveis, mesma largura/altura; medido no layout, não deduzido dos índices)', ab.rects);
    T(ab.foco && ab.alias.alias && !ab.alias.oculto && ab.alias.destino === 'bq-neu234', 'foco permanece no botão; resolver() reporta alias aberto → destino = ele mesmo', ab.alias);
    // as duas explicações complementares preservadas e visíveis
    const ex = await p.evaluate(() => {
      document.getElementById('bq-neu234').querySelector('li[data-option="a"]').click(); document.getElementById('bq-neu-2509-05').querySelector('li[data-option="a"]').click();
      return new Promise(r => setTimeout(() => { const v = id => { const a = document.getElementById(id).querySelector('.answer'); const q = a.getBoundingClientRect(); return { h: q.height, t: a.textContent }; }; r({ alias: v('bq-neu234'), canon: v('bq-neu-2509-05') }); }, 900));
    });
    T(ex.alias.t === base.expl.alias && ex.canon.t === base.expl.canon && ex.alias.t !== ex.canon.t, 'as DUAS explicações do par permanecem intactas e diferentes (textos idênticos aos de antes)');
    T(ex.alias.h > 0 && ex.canon.h > 0, 'ambas as explicações ficam visíveis em navegador depois de responder (alias reaberto e canônica)', { a: ex.alias.h, c: ex.canon.h });
    await p.evaluate(() => document.getElementById('rm-canon-toggle-bq-neu234').click());
    T(await p.evaluate(() => getComputedStyle(document.getElementById('bq-neu234')).display === 'none' && document.getElementById('bq-neu234').getAttribute('aria-hidden') === 'true' && document.getElementById('rm-canon-toggle-bq-neu234').getAttribute('aria-expanded') === 'false'), 'clique no botão recolhe de novo (aria-expanded=false, display none)');
    T(p.erros.length === 0, 'sem erro de página', p.erros);
    await fim(p);
  }

  H('C2 · desfazer: restauração EXATA, limitada à raiz, teardown');
  {
    const p = await fixture(); await p.evaluate(PRE);
    const r = await p.evaluate(() => {
      const out = {}; const antes = DUMP(RAIZ);
      // elemento FORA da raiz com atributo forjado e uma 2ª raiz
      const fora = document.getElementById('fx-fora'); fora.innerHTML = '<div class="quiz-item" id="forja" data-rm-dup="x" aria-hidden="true"></div>';
      const dumpFora = fora.outerHTML; const estiloAntes = !!document.getElementById('rm-canon-style');
      out.antesEstilo = estiloAntes;
      const rel = RMCanonicas.aplicar(RAIZ, { 'bq-neu234': 'bq-neu-2509-05' }, OPT());
      RMCanonicas.irPara(RAIZ, 'bq-neu148', { semScroll: true });        // põe tabindex temporário numa canônica que não tinha
      out.tmp = document.getElementById('bq-neu148').getAttribute('tabindex');
      out.resolverForja = RMCanonicas.resolver(RAIZ, 'forja'); out.resolverFora = RMCanonicas.resolver(fora, 'forja');
      out.durante = { estilo: !!document.getElementById('rm-canon-style'), btn: !!document.getElementById('rm-canon-toggle-bq-neu234'), aria: document.getElementById('bq-neu234').getAttribute('aria-hidden') };
      out.desf = RMCanonicas.desfazer(RAIZ); out.desf2 = RMCanonicas.desfazer(RAIZ);
      out.depois = DUMP(RAIZ); out.igual = (antes === out.depois); out.foraIntacto = fora.outerHTML === dumpFora;
      out.estiloDepois = !!document.getElementById('rm-canon-style'); out.btnDepois = !!document.getElementById('rm-canon-toggle-bq-neu234');
      out.attrs = { aria: document.getElementById('bq-neu234').getAttribute('aria-hidden'), style: document.getElementById('bq-neu234').getAttribute('style'), tabCanon: document.getElementById('bq-neu-2509-05').getAttribute('tabindex'), tab148: document.getElementById('bq-neu148').getAttribute('tabindex') };
      out.invalida = [RMCanonicas.desfazer(null), RMCanonicas.desfazer(document), RMCanonicas.desfazer({})];
      out.rel = rel.aplicados.length; return out;
    });
    T(r.rel === 1 && r.tmp === '-1' && r.durante.estilo && r.durante.btn && r.durante.aria === 'true', 'durante: alias recolhido, botão e <style> presentes, tabindex temporário na canônica sem tabindex', r.durante);
    T(r.igual, 'desfazer(): DUMP completo (todos os elementos, todos os atributos e estilos) IDÊNTICO ao anterior à aplicação');
    T(r.attrs.aria === 'false' && r.attrs.style === 'margin-top:3px' && r.attrs.tabCanon === '0' && r.attrs.tab148 === null, 'atributos PRÉ-EXISTENTES restaurados exatamente (aria-hidden="false", style, tabindex="0") e o tabindex temporário removido', r.attrs);
    T(!r.estiloDepois && !r.btnDepois && r.antesEstilo === false, '<style> e botão criados pelo módulo foram removidos');
    T(r.foraIntacto, 'desfazer limitado à raiz: elemento FORA da raiz com data-rm-dup forjado fica intacto');
    T(!r.resolverForja.alias && !r.resolverFora.alias, 'resolver() ignora atributo forjado: só aliases REGISTRADOS pelo módulo na raiz contam', { a: r.resolverForja, b: r.resolverFora });
    T(r.desf === true && r.desf2 === false && r.invalida.every(x => x === false), 'desfazer é idempotente (2ª chamada = false) e rejeita raiz inválida (null, document, objeto)', r);
    await fim(p);
  }

  H('C2-B · desfazer com mapa MUITOS-PARA-UM (dois aliases → mesma canônica)');
  {
    const p = await fixture(); await p.evaluate(PRE);
    const r = await p.evaluate(() => {
      const bank = document.getElementById('fxbanco'); const est = EST();
      for (const id of ['bq-vf-a', 'bq-vf-b']) { const c = document.getElementById('bq-neu-vf1').cloneNode(true); c.id = id; bank.appendChild(c); est.itens[id] = { grifos: 0, notas: 0, tracos: 0, respondido: false }; }
      const canon = document.getElementById('bq-neu-vf1'); const attrAntes = canon.getAttribute('data-rm-aliases');
      const antes = DUMP(RAIZ);
      const rel = RMCanonicas.aplicar(RAIZ, { 'bq-vf-a': 'bq-neu-vf1', 'bq-vf-b': 'bq-neu-vf1' }, { secoes: ['fxbanco'], estado: est });
      const durante = canon.getAttribute('data-rm-aliases');
      const desf = RMCanonicas.desfazer(RAIZ);
      return { ap: rel.aplicados.length, durante, attrAntes, attrDepois: canon.getAttribute('data-rm-aliases'), desf, igual: antes === DUMP(RAIZ) };
    });
    T(r.ap === 2 && r.durante === 'bq-vf-a bq-vf-b', 'durante: a canônica lista os DOIS aliases', r);
    T(r.desf === true && r.attrDepois === r.attrAntes && r.igual, 'desfazer(): data-rm-aliases da canônica volta ao ORIGINAL (sem alias velho) e o DUMP fica idêntico', r);
    await fim(p);
  }

  H('C2-C · cadeias e ciclos ENTRE CHAMADAS (aplicação incremental)');
  {
    const p = await fixture(); await p.evaluate(PRE);
    const r = await p.evaluate(() => {
      const bank = document.getElementById('fxbanco'); const est = EST();
      for (const id of ['bq-inc-a', 'bq-inc-b', 'bq-inc-c']) { const c = document.getElementById('bq-neu-vf1').cloneNode(true); c.id = id; bank.appendChild(c); est.itens[id] = { grifos: 0, notas: 0, tracos: 0, respondido: false }; }
      const o = { secoes: ['fxbanco'], estado: est };
      const r1 = RMCanonicas.aplicar(RAIZ, { 'bq-inc-a': 'bq-inc-b' }, o);
      const antes = DUMP(RAIZ);
      const ciclo = RMCanonicas.aplicar(RAIZ, { 'bq-inc-b': 'bq-inc-a' }, o);          // A→B ativo; B→A fecharia ciclo
      const depoisCiclo = DUMP(RAIZ);
      const cadeia = RMCanonicas.aplicar(RAIZ, { 'bq-inc-b': 'bq-inc-c' }, o);         // A→B ativo; B→C faria cadeia A→B→C
      const cadeiaInv = RMCanonicas.aplicar(RAIZ, { 'bq-inc-c': 'bq-inc-a' }, o);      // C→A com A já alias (canônica oculta)
      const depois = DUMP(RAIZ);
      const legit = RMCanonicas.aplicar(RAIZ, { 'bq-inc-c': 'bq-inc-b' }, o);          // C→B: mesma canônica visível, permitido
      const resA = RMCanonicas.resolver(RAIZ, 'bq-inc-a'), resC = RMCanonicas.resolver(RAIZ, 'bq-inc-c');
      const bVisivel = !document.getElementById('bq-inc-b').hasAttribute('data-rm-dup');
      const desf = RMCanonicas.desfazer(RAIZ);
      return { r1: r1.aplicados.length, ciclo: ciclo.erro, cicloAp: ciclo.aplicados.length, cadeia: cadeia.erro, cadeiaInv: cadeiaInv.erro,
        intacto: antes === depoisCiclo && antes === depois, legit: legit.aplicados.length, resA: resA.destino, resC: resC.destino, bVisivel, desf };
    });
    T(r.r1 === 1 && r.ciclo === 'mapa-com-cadeia-ou-ciclo' && r.cicloAp === 0, 'A→B ativo e depois B→A → recusado como ciclo, nada aplicado', r);
    T(r.cadeia === 'mapa-com-cadeia-ou-ciclo' && r.cadeiaInv === 'mapa-com-cadeia-ou-ciclo' && r.intacto, 'cadeia distribuída entre chamadas (B→C ou C→A) → recusada e o DOM fica intacto', r);
    T(r.legit === 1 && r.resA === 'bq-inc-b' && r.resC === 'bq-inc-b' && r.bVisivel && r.desf === true, 'C→B (mesma canônica visível) continua permitido; A e C resolvem para B visível', r);
    await fim(p);
  }

  H('C3 · navegação por hash · hash malformado · instalação repetida · teardown');
  {
    const p = await fixture(); await p.evaluate(PRE);
    const r = await p.evaluate(async () => {
      const o = {}; const sleep = ms => new Promise(r => setTimeout(r, ms));
      let adds = 0, rems = 0; const A = window.addEventListener.bind(window), R = window.removeEventListener.bind(window);
      window.addEventListener = (t, f, ...x) => { if (t === 'hashchange') adds++; return A(t, f, ...x); }; window.removeEventListener = (t, f, ...x) => { if (t === 'hashchange') rems++; return R(t, f, ...x); };
      RMCanonicas.aplicar(RAIZ, { 'bq-neu234': 'bq-neu-2509-05' }, OPT());
      const h1 = RMCanonicas.instalarHash(window, RAIZ), h2 = RMCanonicas.instalarHash(window, RAIZ), h3 = RMCanonicas.instalarHash(window, RAIZ);
      o.idempotente = h1 === h2 && h2 === h3 && adds === 1;
      location.hash = '#bq-neu234'; await sleep(150);
      o.alias = { hash: location.hash, foco: document.activeElement && document.activeElement.id, rect: document.getElementById('bq-neu-2509-05').getBoundingClientRect().height > 0 };
      location.hash = '#q-neu234'; await sleep(100); o.corpo = location.hash;
      let erro = null; try { location.hash = '#%E0%A4%A'; await sleep(100); } catch (e) { erro = String(e); } o.malformado = { erro, hash: location.hash }; window.__sem = true;
      try { location.hash = '#%'; await sleep(60); location.hash = '#%FF%FE'; await sleep(60); o.malformado2 = location.hash; } catch (e) { o.malformado2 = 'ERRO ' + e; }
      location.hash = '#bq-neu-2509-05'; await sleep(100); o.canonica = location.hash;
      // alias REABERTO: o link do alias fica no próprio alias (não redireciona)
      document.getElementById('rm-canon-toggle-bq-neu234').click(); location.hash = '#bq-neu148'; await sleep(60); location.hash = '#bq-neu234'; await sleep(120); o.abertoHash = location.hash;
      document.getElementById('rm-canon-toggle-bq-neu234').click(); location.hash = '#bq-neu148'; await sleep(60);
      o.destruir = RMCanonicas.destruir(window, RAIZ); o.removido = rems === 1;
      location.hash = '#bq-neu234'; await sleep(120); o.aposTeardown = location.hash;
      o.estadoApos = { dup: document.querySelectorAll('[data-rm-dup]').length, btn: document.querySelectorAll('.rm-canon-toggle').length, estilo: !!document.getElementById('rm-canon-style') };
      o.desinst2 = RMCanonicas.desinstalarHash(window); return o;
    });
    T(r.idempotente, 'instalarHash repetido não duplica ouvintes (1 addEventListener, mesmo handler)');
    T(r.alias.hash === '#bq-neu-2509-05' && r.alias.foco === 'bq-neu-2509-05' && r.alias.rect, '#bq-neu234 (alias recolhido) → canônica bq-neu-2509-05, com foco e visível', r.alias);
    T(r.corpo === '#q-neu234', '#q-neu234 no CORPO continua no próprio item (não é alias no corpo)', r.corpo);
    T(r.malformado.erro === null && r.malformado.hash === '#%E0%A4%A' && r.malformado2 === '#%FF%FE', 'hash malformado (%E0%A4%A, %, %FF%FE): sem exceção e sem redirecionamento', r);
    T(r.abertoHash === '#bq-neu234', 'alias REABERTO: #bq-neu234 não redireciona (o aluno já está vendo o alias)', r.abertoHash);
    T(r.destruir === true && r.removido && r.aposTeardown === '#bq-neu234', 'destruir(): remove o ouvinte (1 removeEventListener) e desfaz; depois do teardown o hash do alias não redireciona', r);
    T(r.estadoApos.dup === 0 && r.estadoApos.btn === 0 && !r.estadoApos.estilo && r.desinst2 === false, 'teardown completo: sem atributos, botões nem <style>; desinstalar de novo = false', r);
    await fim(p);
  }

  H('C4 · interações com o app-core real (depois da aplicação)');
  {
    const p = await fixture(); await p.evaluate(PRE);
    const r = await p.evaluate(async () => {
      const o = {}; const sleep = ms => new Promise(r => setTimeout(r, ms));
      RMCanonicas.aplicar(RAIZ, { 'bq-neu234': 'bq-neu-2509-05' }, OPT());
      const rev = id => { const it = document.getElementById(id); it.querySelector('.reveal-btn').click(); return it.querySelector('.answer').classList.contains('show'); };
      o.revDef = rev('bq-neu148'); o.revCorpo = rev('q-neu289');
      const mc = document.getElementById('bq-neu-uni'), li = [...mc.querySelectorAll('li[data-option]')]; li.find(x => x.dataset.option === 'a').click(); await sleep(60);
      o.mcq = mc.classList.contains('answered') && li.find(x => x.dataset.option === 'a').classList.contains('wrong') && li.find(x => x.dataset.option === 'd').classList.contains('correct');
      const vf = document.getElementById('bq-neu-vf1'); vf.querySelector('.tf-btn[data-tf="V"]').click(); await sleep(60); o.vf = vf.classList.contains('answered') && vf.querySelector('.tf-btn[data-tf="V"]').classList.contains('correct');
      const c = document.getElementById('bq-neu-2509-05'); c.querySelector('li[data-option="a"]').click(); await sleep(60); o.canon = c.querySelector('li[data-option="a"]').classList.contains('correct');
      o.gabaritos = ['bq-neu-2509-05', 'bq-neu234'].map(i => document.getElementById(i).dataset.correct);
      o.resp = ['bq-neu148', 'bq-neu289', 'bq-neu-2509-05', 'bq-neu234'].map(i => document.getElementById(i).querySelector('.answer').textContent.length > 20);
      return o;
    });
    T(r.revDef && r.revCorpo && r.mcq && r.vf && r.canon, 'reveal (DEFINE), MCQ (erro/acerto) e V/F funcionam com o app-core real depois da aplicação', r);
    T(r.gabaritos.join() === 'a,a' && r.resp.every(Boolean), 'gabaritos (data-correct) e respostas intactos, inclusive no alias recolhido', r);
    await fim(p);
  }

  H('C5 · NEGATIVOS · chave MCQ/VF ausente, inválida, contraditória, ambígua (fail closed)');
  {
    const casos = [
      ['MCQ chave ausente', 'mcq', "const a=document.getElementById('bq-neu234'); a.removeAttribute('data-correct'); a.querySelector('.answer strong').textContent='sin letra'", 'ausente'],
      ['MCQ letra inexistente', 'mcq', "const a=document.getElementById('bq-neu234'); a.setAttribute('data-correct','e'); a.querySelector('.answer strong').textContent='e) inexistente'", 'invalida'],
      ['MCQ contraditória (data-correct × negrito)', 'mcq', "document.getElementById('bq-neu234').setAttribute('data-correct','b')", 'contraditoria'],
      ['MCQ ambígua (alternativas repetidas)', 'mcq', "const a=document.getElementById('bq-neu234'); const l=a.querySelectorAll('li'); l[1].textContent=l[0].textContent.replace(/^\\s*[a-e]/i,'b')", 'ambigua'],
      ['MCQ chave inválida na CANÔNICA', 'mcq', "document.getElementById('bq-neu-2509-05').setAttribute('data-correct','z')", 'contraditoria'],
      ['VF botões divergentes', 'vf', "document.getElementById('bq-vf-b').querySelectorAll('.tf-btn')[1].setAttribute('onclick','checkTF(this, false)')", 'ambigua'],
      ['VF texto da resposta contradiz os botões', 'vf', "document.getElementById('bq-vf-b').querySelector('.answer strong').textContent='FALSO.'", 'contraditoria'],
      ['VF botões ausentes', 'vf', "document.getElementById('bq-vf-b').querySelectorAll('.tf-btn').forEach(b=>b.removeAttribute('onclick'))", 'ausente'],
      ['VF rótulos data-tf repetidos', 'vf', "document.getElementById('bq-vf-b').querySelectorAll('.tf-btn')[1].setAttribute('data-tf','V')", 'invalida'],
      ['VF argumento inválido', 'vf', "document.getElementById('bq-vf-b').querySelectorAll('.tf-btn').forEach(b=>b.setAttribute('onclick','checkTF(this, maybe)'))", 'invalida']
    ];
    for (const [nome, tipo, mut, esperado] of casos) {
      const p = await fixture(); await p.evaluate(PRE);
      const r = await p.evaluate(({ tipo, mut }) => {
        const bank = document.getElementById('fxbanco');
        if (tipo === 'vf') { const c = document.getElementById('bq-neu-vf1').cloneNode(true); c.id = 'bq-vf-b'; bank.appendChild(c); }
        const est = EST(); est.itens['bq-vf-b'] = { grifos: 0, notas: 0, tracos: 0, respondido: false };
        new Function(mut)();
        const mapa = tipo === 'vf' ? { 'bq-vf-b': 'bq-neu-vf1' } : { 'bq-neu234': 'bq-neu-2509-05' };
        const antes = DUMP(RAIZ); const rel = RMCanonicas.aplicar(RAIZ, mapa, { secoes: ['fxbanco'], estado: est });
        const v = RMCanonicas.varrer(RAIZ);
        return { aplicados: rel.aplicados.length, motivo: rel.recusados[0] && rel.recusados[0].motivo, inalterado: antes === DUMP(RAIZ), nIns: v.chavesInvalidas.length };
      }, { tipo, mut });
      T(r.aplicados === 0 && r.motivo === 'classe-CHAVE_INVALIDA' && r.inalterado && r.nIns >= 1, nome + ' → recusa (classe-CHAVE_INVALIDA), DOM inalterado, varrer() lista a chave inválida [' + esperado + ']', r);
      await fim(p);
    }
    // controle positivo do V/F válido
    const p = await fixture(); await p.evaluate(PRE);
    const rp = await p.evaluate(() => { const c = document.getElementById('bq-neu-vf1').cloneNode(true); c.id = 'bq-vf-b'; document.getElementById('fxbanco').appendChild(c); const est = EST(); est.itens['bq-vf-b'] = { grifos: 0, notas: 0, tracos: 0, respondido: false }; const rel = RMCanonicas.aplicar(RAIZ, { 'bq-vf-b': 'bq-neu-vf1' }, { secoes: ['fxbanco'], estado: est }); return { ap: rel.aplicados.length, cls: rel.aplicados[0] && rel.aplicados[0].classe }; });
    T(rp.ap === 1 && rp.cls === 'IDENTICO', 'controle positivo: V/F válido e idêntico é recolhido (classe IDENTICO)', rp);
    await fim(p);
  }

  H('C6 · NEGATIVOS · DEFINE com resposta diferente exige revisão humana');
  {
    const p = await fixture(); await p.evaluate(PRE);
    const r = await p.evaluate(() => {
      const o = {}; const antes = DUMP(RAIZ);
      const a = RMCanonicas.aplicar(RAIZ, MAPA = { 'bq-neu289': 'bq-neu148' }, OPT()); o.semAprov = { ap: a.aplicados.length, m: a.recusados.map(x => x.motivo) }; o.igual1 = antes === DUMP(RAIZ);
      const b = RMCanonicas.aplicar(RAIZ, { 'bq-neu289': 'bq-neu148' }, OPT({ revisaoHumana: ['bq-outro'] })); o.outraAprov = { ap: b.aplicados.length, m: b.recusados.map(x => x.motivo) };
      const c = RMCanonicas.aplicar(RAIZ, { 'bq-neu289': 'bq-neu148' }, OPT({ revisaoHumana: 'bq-neu289' })); o.aprovNaoLista = { ap: c.aplicados.length, m: c.recusados.map(x => x.motivo) };
      o.classe = RMCanonicas.classificar(RMCanonicas.assinatura(document.getElementById('bq-neu289')), RMCanonicas.assinatura(document.getElementById('bq-neu148')));
      const d = RMCanonicas.aplicar(RAIZ, { 'bq-neu289': 'bq-neu148' }, OPT({ revisaoHumana: ['bq-neu289'] })); o.comAprov = { ap: d.aplicados.length, cls: d.aplicados[0] && d.aplicados[0].classe };
      o.ambasExistem = !!document.getElementById('bq-neu289').querySelector('.answer') && !!document.getElementById('bq-neu148').querySelector('.answer');
      return o;
    });
    T(r.classe === 'DEFINE_REVISAO_HUMANA', 'DEFINE com respostas diferentes é classificado DEFINE_REVISAO_HUMANA', r.classe);
    T(r.semAprov.ap === 0 && r.semAprov.m[0] === 'define-exige-revisao-humana' && r.igual1, 'sem aprovação humana: recusa e DOM inalterado', r.semAprov);
    T(r.outraAprov.ap === 0 && r.aprovNaoLista.ap === 0, 'aprovação de OUTRO id, ou fora de lista (string), não vale', r);
    T(r.comAprov.ap === 1 && r.comAprov.cls === 'DEFINE_REVISAO_HUMANA' && r.ambasExistem, 'só com aprovação explícita por id o alias é recolhido (continua reabrível e com a resposta no DOM)', r.comAprov);
    await fim(p);
  }

  H('C7 · NEGATIVOS · raiz, tipo quiz-item, seção do banco, ids únicos, mapa');
  {
    const p = await fixture(); await p.evaluate(PRE);
    const r = await p.evaluate(() => {
      const o = {}; const M = { 'bq-neu234': 'bq-neu-2509-05' }; const A = (raiz, mapa, opt) => { const antes = document.body.innerHTML; const rel = RMCanonicas.aplicar(raiz, mapa, opt || OPT()); return { erro: rel.erro, ap: rel.aplicados.length, rec: rel.recusados.map(x => x.motivo), igual: antes === document.body.innerHTML }; };
      // raiz
      const solto = document.createElement('div'); solto.innerHTML = RAIZ.innerHTML;
      o.raiz = { nula: A(null, M), doc: A(document, M), texto: A(document.createTextNode('x'), M), string: A('#tab-neu-fixture', M), objeto: A({}, M), desconectada: A(solto, M) };
      // mapa
      o.mapa = { nulo: A(RAIZ, null), array: A(RAIZ, ['x']), valorNaoString: A(RAIZ, { 'bq-neu234': 5 }), valorVazio: A(RAIZ, { 'bq-neu234': '' }), mesmo: A(RAIZ, { 'bq-neu234': 'bq-neu234' }),
        cadeia: A(RAIZ, { 'bq-neu234': 'bq-neu-2509-05', 'bq-neu-2509-05': 'bq-neu-uni' }), ciclo: A(RAIZ, { 'bq-neu234': 'bq-neu-2509-05', 'bq-neu-2509-05': 'bq-neu234' }), cadeia3: A(RAIZ, { a1: 'b1', b1: 'c1' }) };
      // seções
      o.secoes = { nenhuma: A(RAIZ, M, { estado: EST() }), vazia: A(RAIZ, M, OPT({ secoes: [] })), inexistente: A(RAIZ, M, OPT({ secoes: ['nao-existe'] })), naoSecao: A(RAIZ, M, OPT({ secoes: ['fx-estado'] })), tipoErrado: A(RAIZ, M, OPT({ secoes: 'fxbanco' })) };
      // alias no banco, canônica no corpo (outra seção) e vice-versa; alias do corpo
      o.escopo = { canonNoCorpo: A(RAIZ, { 'bq-neu234': 'q-neu-2509-05' }, OPT({ secoes: ['fxbanco'] })), aliasNoCorpo: A(RAIZ, { 'q-neu234': 'q-neu-2509-05' }, OPT({ secoes: ['fxbanco'] })), duasSecoes: A(RAIZ, { 'q-neu234': 'bq-neu-2509-05' }, OPT({ secoes: ['fxbanco', 'fxb09'] })) };
      // não-quiz-item com id
      const dec = document.createElement('div'); dec.id = 'bq-decoy'; dec.innerHTML = '<p>x</p>'; document.getElementById('fxbanco').appendChild(dec);
      const dec2 = document.createElement('p'); dec2.id = 'bq-decoy2'; document.getElementById('fxbanco').appendChild(dec2);
      const est = EST(); est.itens['bq-decoy'] = est.itens['bq-decoy2'] = { grifos: 0, notas: 0, tracos: 0, respondido: false };
      o.tipo = { divSemClasse: A(RAIZ, { 'bq-decoy': 'bq-neu-2509-05' }, { secoes: ['fxbanco'], estado: est }), pComClasse: A(RAIZ, { 'bq-decoy2': 'bq-neu-2509-05' }, { secoes: ['fxbanco'], estado: est }), canonNaoQuiz: A(RAIZ, { 'bq-neu234': 'bq-decoy' }, { secoes: ['fxbanco'], estado: est }) };
      // ids duplicados DENTRO da raiz
      const dup = document.getElementById('bq-neu234').cloneNode(true); document.getElementById('fxbanco').appendChild(dup);
      o.idDup = { dentro: A(RAIZ, M) }; dup.parentNode.removeChild(dup);
      // ids duplicados FORA da raiz (DOM fora da raiz)
      const fora = document.createElement('div'); fora.className = 'quiz-item'; fora.id = 'bq-neu234'; document.getElementById('fx-fora').appendChild(fora);
      o.idDup.fora = A(RAIZ, M); const fora2 = document.createElement('div'); fora2.id = 'bq-neu-2509-05'; document.getElementById('fx-fora').appendChild(fora2); o.idDup.foraCanon = A(RAIZ, { 'bq-neu234': 'bq-neu-2509-05' });
      document.getElementById('fx-fora').innerHTML = '';
      // elemento só fora da raiz
      const x = document.createElement('div'); x.className = 'quiz-item'; x.id = 'so-fora'; document.getElementById('fx-fora').appendChild(x); o.soFora = A(RAIZ, { 'so-fora': 'bq-neu-2509-05' }); document.getElementById('fx-fora').innerHTML = '';
      o.controle = A(RAIZ, M);
      return o;
    });
    const nada = x => x.ap === 0 && x.igual;
    T(Object.values(r.raiz).every(x => x.erro === 'raiz-invalida' && nada(x)), 'raiz inválida (null, document, nó de texto, string, objeto, árvore desconectada) → erro raiz-invalida, nada alterado', r.raiz);
    T(r.mapa.nulo.erro === 'mapa-invalido' && r.mapa.array.erro === 'mapa-invalido' && r.mapa.valorNaoString.erro === 'mapa-invalido' && r.mapa.valorVazio.erro === 'mapa-invalido', 'mapa inválido (null, array, valor não-string, valor vazio) → recusado', r.mapa);
    T(r.mapa.cadeia.erro === 'mapa-com-cadeia-ou-ciclo' && r.mapa.ciclo.erro === 'mapa-com-cadeia-ou-ciclo' && r.mapa.cadeia3.erro === 'mapa-com-cadeia-ou-ciclo' && nada(r.mapa.cadeia) && nada(r.mapa.ciclo) && nada(r.mapa.cadeia3), 'cadeia A→B→C e ciclo A↔B → o mapa INTEIRO é recusado e nada é aplicado (inclusive o par legítimo do mesmo mapa)', r.mapa);
    T(r.mapa.mesmo.ap === 0 && r.mapa.mesmo.rec.join() === 'mapa-com-cadeia-ou-ciclo', 'auto-referência (A→A) → recusada como ciclo', r.mapa.mesmo);
    T(['nenhuma', 'vazia', 'inexistente', 'naoSecao', 'tipoErrado'].every(k => nada(r.secoes[k])) && r.secoes.nenhuma.erro === 'secoes-nao-declaradas' && r.secoes.vazia.erro === 'secoes-nao-declaradas' && r.secoes.inexistente.erro === 'secao-do-banco-invalida' && r.secoes.naoSecao.erro === 'secao-do-banco-invalida' && r.secoes.tipoErrado.erro === 'secoes-nao-declaradas', 'seção do banco ausente, vazia, inexistente, que não é <section>, ou não-array → recusada', r.secoes);
    T(nada(r.escopo.canonNoCorpo) && r.escopo.canonNoCorpo.rec[0] === 'canonica-fora-do-escopo' && nada(r.escopo.aliasNoCorpo) && r.escopo.aliasNoCorpo.rec[0] === 'fora-do-escopo' && nada(r.escopo.duasSecoes) && r.escopo.duasSecoes.rec[0] === 'secoes-diferentes', 'alias/canônica fora da seção declarada, ou em seções diferentes → recusado', r.escopo);
    T(Object.values(r.tipo).every(nada) && r.tipo.divSemClasse.rec[0] === 'nao-quiz-item' && r.tipo.pComClasse.rec[0] === 'nao-quiz-item' && r.tipo.canonNaoQuiz.rec[0] === 'nao-quiz-item', 'elemento que não é .quiz-item (div sem classe, <p>, canônica) → nao-quiz-item', r.tipo);
    T(nada(r.idDup.dentro) && r.idDup.dentro.rec[0] === 'id-duplicado-na-raiz', 'id duplicado DENTRO da raiz → recusa', r.idDup.dentro);
    T(nada(r.idDup.fora) && r.idDup.fora.rec[0] === 'id-duplicado-fora-da-raiz' && nada(r.idDup.foraCanon), 'id igual em elemento FORA da raiz (alias ou canônica) → recusa (DOM fora da raiz considerado)', r.idDup);
    T(nada(r.soFora) && r.soFora.rec[0] === 'id-ausente', 'elemento existente só fora da raiz não é resolvido', r.soFora);
    T(r.controle.ap === 1 && r.controle.rec.length === 0, 'controle positivo depois de limpar o DOM de teste: o par legítimo é aplicado', r.controle);
    await fim(p);
  }

  H('C8 · NEGATIVOS · estado persistido desconhecido / marcas não pintadas');
  {
    const casos = [
      ['sem opts.estado', o => { delete o.estado; return o; }, 'estado-persistido-desconhecido'],
      ['estado null', o => { o.estado = null; return o; }, 'estado-persistido-desconhecido'],
      ['estado sem itens', o => { o.estado = { origem: 'x' }; return o; }, 'estado-persistido-desconhecido'],
      ['alias ausente do estado', o => { delete o.estado.itens['bq-neu234']; return o; }, 'estado-do-alias-desconhecido'],
      ['estado malformado (string)', o => { o.estado.itens['bq-neu234'] = { grifos: '0', notas: 0, tracos: 0, respondido: false }; return o; }, 'estado-invalido'],
      ['estado negativo', o => { o.estado.itens['bq-neu234'].notas = -1; return o; }, 'estado-invalido'],
      ['campo faltando', o => { delete o.estado.itens['bq-neu234'].respondido; return o; }, 'estado-invalido'],
      ['GRIFO persistido ainda NÃO pintado (sem .rm-hl no DOM)', o => { o.estado.itens['bq-neu234'].grifos = 1; return o; }, 'alias-com-estado-persistido'],
      ['NOTA persistida', o => { o.estado.itens['bq-neu234'].notas = 2; return o; }, 'alias-com-estado-persistido'],
      ['TRAÇO persistido', o => { o.estado.itens['bq-neu234'].tracos = 1; return o; }, 'alias-com-estado-persistido'],
      ['estado RESPONDIDO persistido', o => { o.estado.itens['bq-neu234'].respondido = true; return o; }, 'alias-com-estado-persistido']
    ];
    for (const [nome, fn, esperado] of casos) {
      const p = await fixture(); await p.evaluate(PRE);
      const r = await p.evaluate(({ f, M }) => { const o = new Function('o', 'return (' + f + ')(o)')({ secoes: ['fxbanco'], estado: EST() }); const antes = DUMP(RAIZ); const rel = RMCanonicas.aplicar(RAIZ, M, o); return { ap: rel.aplicados.length, m: rel.recusados[0] && rel.recusados[0].motivo, igual: antes === DUMP(RAIZ), semHl: !document.querySelector('.rm-hl') }; }, { f: fn.toString(), M: MAPA_MCQ });
      T(r.ap === 0 && r.m === esperado && r.igual && r.semHl, nome + ' → recusa «' + esperado + '», nada escondido, sem .rm-hl no DOM (ausência de .rm-hl NÃO é ausência de marcas)', r);
      await fim(p);
    }
    const p = await fixture(); await p.evaluate(PRE);
    const r = await p.evaluate(() => {
      const o = {}; const al = document.getElementById('bq-neu234');
      const s = document.createElement('span'); s.className = 'rm-hl'; al.querySelector('.quiz-question').appendChild(s);
      const a = RMCanonicas.aplicar(RAIZ, { 'bq-neu234': 'bq-neu-2509-05' }, OPT()); o.hl = { ap: a.aplicados.length, m: a.recusados[0] && a.recusados[0].motivo }; s.parentNode.removeChild(s);
      al.classList.add('answered'); const b = RMCanonicas.aplicar(RAIZ, { 'bq-neu234': 'bq-neu-2509-05' }, OPT()); o.resp = { ap: b.aplicados.length, m: b.recusados[0] && b.recusados[0].motivo }; al.classList.remove('answered');
      const e = EST(); e.itens['bq-neu-2509-05'] = { grifos: 5, notas: 5, tracos: 5, respondido: true };               // estado da CANÔNICA não impede
      const c = RMCanonicas.aplicar(RAIZ, { 'bq-neu234': 'bq-neu-2509-05' }, { secoes: ['fxbanco'], estado: e }); o.canonComEstado = c.aplicados.length;
      return o;
    });
    T(r.hl.ap === 0 && r.hl.m === 'alias-com-marcacao-no-dom', 'marca já pintada (.rm-hl) no alias → recusa', r.hl);
    T(r.resp.ap === 0 && r.resp.m === 'alias-com-marcacao-no-dom', 'alias respondido no DOM (.answered) → recusa', r.resp);
    T(r.canonComEstado === 1, 'estado persistido da CANÔNICA não impede (só o do alias importa: é o que ficaria invisível)', r);
    await fim(p);
  }

  /* ============ rede / armazenamento ============ */
  H('Isolamento');
  T(reqsExternas.length === 0, 'nenhum pedido de rede externa em toda a bateria', reqsExternas);
  console.log('   (páginas de origem opaca sem acesso a storage: ' + opacas + ' — about:blank/setContent)');
  T(storages.length >= 20 && storages.every(s => s.ls === 0 && s.ss === 0 && s.ck === ''), 'nenhum localStorage/sessionStorage/cookie usado em nenhuma página (' + storages.length + ' páginas)', storages.find(s => s.ls || s.ss || s.ck));
  await br.close();
  console.log('\ncanonicas (estático + navegador): ' + ok + '/' + (ok + bad) + (bad ? ' — ' + bad + ' FALHAS' : ' OK'));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
