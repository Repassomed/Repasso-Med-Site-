#!/usr/bin/env node
/* PRÉ-VOO · ÂNCORAS NO DOM HTML5 REAL (Chromium/Playwright já presentes no ambiente de QA; somente leitura).
 *
 * O que faz: lê dois blobs HTML (git SHA:caminho ou arquivos) SOMENTE COMO TEXTO, entrega-os como strings a um Chromium headless
 * descartável (contexto sem persistência/credenciais, rede abortada, serviceWorkers bloqueados, página parada em about:blank) e usa
 * `new DOMParser().parseFromString(html,'text/html')` — o analisador HTML5 real, com scripting desligado: nenhum <script>/handler da
 * matéria roda e nenhum recurso é pedido. Em cima desse DOM reproduz o motor (assets/rm-tools-v2.js):
 *   ANCHOR_SEL='section[id]' · SUB_SEL='p,li,h2,h3,h4,h5,table,figure,blockquote' · anchor_id = secId+'>'+índice de sec.querySelectorAll(SUB_SEL)
 * e compara, por seção, a identidade EXATA de cada elemento (tag + todos os atributos exceto class/style/hidden, com valores literais — sem normalizar
 * id/href/src — + descendentes + texto com espaços colapsados). Alinhamento por LCS; classes: PRESERVADO, MOVIDO, AMBIGUO, EDITADO_NO_LUGAR,
 * SUBSTITUIDO, REMOVIDO; inserção fim×meio; seção removida/adicionada/reaninhada; ids duplicados (qualquer elemento com o id de uma seção:
 * o motor usa tab.querySelector('#id')); mudança de data-rm-content-rev; elementos que o parser ignorou/criou (fonte×DOM, delta head−base);
 * texto novo fora do seletor; <noscript> com blocos (o navegador real, com scripts ligados, o trata como texto).
 *
 * TRÊS DIMENSÕES SEPARADAS no relatório:
 *   estrutural (índices/identidade — decide o exit), apresentação (class/style/hidden/altura — alterada ⇒ exit 3; altura só é MEDIDA em fixtures
 *   sem script/recurso externo com --medir; para blobs reais é NAO_MEDIDO), grifos/notas/traços (NAO_AVALIADO: sem dados de alunos; grifos usam
 *   texto/bloco, notas anchor_id, traços índice). Nenhum estado desconhecido vira aprovação de produção: o campo `aprovacao_producao` é sempre NAO_DECLARADA.
 *
 * EXIT: 0 estruturalmente compatível · 1 incompatível · 2 indeterminado/sem evidência (inclui navegador indisponível) · 3 não aprovado
 *       (texto fora do seletor ou apresentação alterada não medida). Vários arquivos: 1 > 2 > 3 > 0.
 *
 * Uso:
 *   node tools/qa/pre-voo/ancoras-dom-real.cjs --base REF --head REF [--path arq.html ...] [--repo DIR] [--json] [--completo] [--proposta] [--medir]
 *   node tools/qa/pre-voo/ancoras-dom-real.cjs --base-file A.html --head-file B.html [--json] [--proposta]
 * --proposta: constrói EM MEMÓRIA, no DOM real, uma variante em que os elementos NOVOS do head vão para <section id="SEC-apendice"> irmã (conteúdo
 *   anotável e paridade conferida) e re-compara com a base. Nada é gravado; o HTML das PRs não é modificado.
 * LIMITES: DOM inerte ≠ layout real completo (CSS externo, fontes, JS, Layout V2 não rodam); não vê DOM criado por JS; sem marcas/alunos.
 */
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');

const SUB_SEL = 'p,li,h2,h3,h4,h5,table,figure,blockquote';
const SUB_MIN_H = 36;
const TAGS_FONTE = ['section', 'p', 'li', 'h2', 'h3', 'h4', 'h5', 'table', 'figure', 'blockquote'];

/* ------------------------------------------------------------------ código que roda DENTRO do Chromium (self-contained) */
function analisarNoNavegador(arg) {
  const html = arg.html, SUB = arg.SUB, TAGS = arg.TAGS, MAXN = arg.lim.nos, MAXD = arg.lim.prof;
  const PRES = { class: 1, style: 1, hidden: 1 };
  function h53(str) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) { const ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36) + '.' + str.length;
  }
  const norm = (t) => t.replace(/\s+/g, ' ').trim();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  let nos = 0, estourou = null;
  function attrs(el, pres) {
    const a = [];
    for (const at of el.attributes) if (!!PRES[at.name] === pres) a.push([at.name, at.value]);
    a.sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0));
    return a;
  }
  // serialização da ÁRVORE (aninhamento e limites de nós preservados): estrutural = atributos exatos (sem class/style/hidden) + nós de texto; pres = só class/style/hidden na mesma forma
  function ser(n, pres, d) {
    if (d > MAXD) { estourou = 'profundidade > ' + MAXD; return ''; }
    if (++nos > MAXN) { estourou = 'nós > ' + MAXN; return ''; }
    let s = '<' + n.localName + JSON.stringify(attrs(n, pres)) + '>';
    const filhos = n.localName === 'template' && n.content ? n.content.childNodes : n.childNodes;
    for (const c of filhos) {
      if (c.nodeType === 1) s += ser(c, pres, d + 1);
      else if (c.nodeType === 3 && !pres) { const t = c.nodeValue.replace(/\s+/g, ' '); if (t.trim()) s += '#"' + t + '"'; }
    }
    return s + '</>';
  }
  function cadeia(el) {
    const p = [];
    for (let a = el.parentElement; a; a = a.parentElement) p.push(a.localName + JSON.stringify(attrs(a, true)));
    return p.join('>');
  }
  const cache = new Map();
  function info(el) {
    let r = cache.get(el);
    if (!r) {
      const tx = norm(el.textContent || '');
      r = { tag: el.localName, id: h53(el.localName + '\u0000' + ser(el, false, 0)), pres: h53(ser(el, true, 0) + '\u0000' + cadeia(el)), txt: tx.slice(0, 70), th: h53(tx), eid: el.getAttribute('id'), hid: el.hasAttribute('hidden') };
      cache.set(el, r);
    }
    return r;
  }
  const cont = {};
  for (const e of doc.querySelectorAll('[id]')) cont[e.id] = (cont[e.id] || 0) + 1;
  const secs = [...doc.querySelectorAll('section[id]')];
  const secoes = {}, ordem = [], dupSecId = [];
  for (const s of secs) {
    const id = s.id;
    if (Object.prototype.hasOwnProperty.call(secoes, id)) { if (dupSecId.indexOf(id) < 0) dupSecId.push(id); continue; }
    const pai = s.parentElement ? s.parentElement.closest('section[id]') : null;
    const lista = [...s.querySelectorAll(SUB)].map(info);
    const na = [];
    const w = doc.createTreeWalker(s, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const t = norm(n.nodeValue || ''); if (!t) continue;
      const pe = n.parentElement; if (!pe) continue;
      if (pe.closest(SUB)) continue;
      if (pe.closest('script,style,svg,math,template,noscript,textarea,title')) continue;
      if (pe.closest('section[id]') !== s) continue;
      na.push(t);                                   // texto COMPLETO (sem truncar antes de comparar)
    }
    secoes[id] = { id, lista, naoAnotavel: na, rev: s.hasAttribute('data-rm-content-rev') ? s.getAttribute('data-rm-content-rev') : null, pai: pai ? pai.id : null, ordem: ordem.length,
      presSec: h53(JSON.stringify(attrs(s, true)) + '\u0000' + cadeia(s)) };
    ordem.push(id);
  }
  const dupIds = Object.keys(cont).filter((k) => cont[k] > 1 && Object.prototype.hasOwnProperty.call(secoes, k));
  const idsComEspaco = ordem.filter((k) => /\s/.test(k));
  const src = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|textarea|title|xmp|noscript)\b[\s\S]*?<\/\1\s*>/gi, '');
  function domCount(root, t) {
    let c = root.querySelectorAll(t).length;
    for (const tp of root.querySelectorAll('template')) c += domCount(tp.content, t);
    return c;
  }
  const diverg = {};
  for (const t of TAGS) {
    const m = src.match(new RegExp('<' + t + '(?=[\\s/>])', 'gi'));
    diverg[t] = [m ? m.length : 0, domCount(doc, t)];
  }
  const noscriptComBloco = [...doc.querySelectorAll('noscript')].filter((n) => n.querySelector(SUB + ',section')).length;
  let templateComSub = 0;
  (function rec(root) { for (const tp of root.querySelectorAll('template')) { if (tp.content.querySelector(SUB + ',section')) templateComSub++; rec(tp.content); } })(doc);
  // CSS global / contexto de apresentação do documento (desconhecido quando externo)
  const estilos = [...doc.querySelectorAll('style')].map((x) => x.textContent).join('\u0001');
  const links = [...doc.querySelectorAll('link[rel~="stylesheet" i]')].map((x) => x.outerHTML);
  const cssGlobal = h53(estilos + '\u0002' + links.join('\u0001') + '\u0002' + JSON.stringify(attrs(doc.documentElement, true)) + JSON.stringify(doc.body ? attrs(doc.body, true) : []));
  const sigDoc = [...doc.querySelectorAll(SUB)].map((e) => info(e).id).sort().join(',');
  return { secoes, ordem, dupIds, dupSecId, idsComEspaco, diverg, noscriptComBloco, templateComSub, subTotal: doc.querySelectorAll(SUB).length, paridade: h53(sigDoc),
    cssGlobal, cssExterno: links.length + (/@import/i.test(estilos) ? 1 : 0), limite: estourou, nos };
}

/* Valida, por DOM (não por regex), que um HTML é FIXTURE CONTROLADA: marcador + só tags/atributos de uma lista fechada + CSS sem url()/@import/escapes. */
function validaFixtureNoNavegador(arg) {
  const html = arg.html;
  if (!html.includes('<!--RM-FIXTURE-CONTROLADA-->')) return { ok: false, motivo: 'sem o marcador <!--RM-FIXTURE-CONTROLADA-->: blobs de PRs nunca são renderizados' };
  const TAGS = new Set(['html', 'head', 'body', 'style', 'section', 'div', 'span', 'p', 'ul', 'ol', 'li', 'h2', 'h3', 'h4', 'h5', 'table', 'thead', 'tbody', 'tr', 'td', 'th', 'figure', 'figcaption', 'blockquote', 'strong', 'em', 'b', 'i', 'br']);
  const ATTR = new Set(['id', 'class', 'style', 'hidden', 'data-rm-content-rev']);
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const ruim = (css) => /url\s*\(|@import|expression\s*\(|image-set|\\|src\s*\(|<|javascript:/i.test(css);
  for (const e of doc.querySelectorAll('*')) {
    if (!TAGS.has(e.localName)) return { ok: false, motivo: 'tag fora da lista fechada: <' + e.localName + '>' };
    for (const at of e.attributes) {
      if (!ATTR.has(at.name)) return { ok: false, motivo: 'atributo fora da lista fechada: ' + at.name };
      if (at.name === 'style' && ruim(at.value)) return { ok: false, motivo: 'style com recurso/escape' };
    }
    if (e.localName === 'style' && ruim(e.textContent)) return { ok: false, motivo: '<style> com url()/@import/escape' };
  }
  return { ok: true };
}

function relocarNoNavegador(arg) {
  const html = arg.html, SUB = arg.SUB, novos = arg.novos; // novos: { secId: [ {i, tag} ] }
  const PRES = { class: 1, style: 1, hidden: 1 };
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const CTRL = 'input,button,select,textarea,details,summary,label,option,form';
  function ser(n) { let s = '<' + n.localName + JSON.stringify([...n.attributes].map((a) => [a.name, a.value]).sort()) + '>'; for (const c of n.childNodes) { if (c.nodeType === 1) s += ser(c); else if (c.nodeType === 3) { const t = c.nodeValue.replace(/\s+/g, ' '); if (t.trim()) s += '#"' + t + '"'; } } return s + '</>'; }
  const criados = new Set();
  function paridade() {
    const sub = [...doc.querySelectorAll(SUB)].map(ser).sort().join('\u0001');
    const ids = [...doc.querySelectorAll('[id]')].map((e) => e.id).filter((x) => !criados.has(x)).sort().join('\u0001');
    const data = []; for (const e of doc.querySelectorAll('*')) for (const a of e.attributes) if (a.name.startsWith('data-') || a.name === 'name' || a.name === 'value' || a.name === 'checked' || a.name === 'for' || a.name.startsWith('aria-')) data.push(e.localName + ':' + a.name + '=' + a.value);
    const ctrl = [...doc.querySelectorAll(CTRL)].map((e) => e.localName + '#' + (e.id || '') + '[' + (e.getAttribute('name') || '') + ']').sort().join('\u0001');
    let refs = 0;
    for (const l of doc.querySelectorAll('label[for]')) if (!doc.getElementById(l.getAttribute('for'))) refs++;
    for (const e of doc.querySelectorAll('[aria-controls],[aria-labelledby],[aria-describedby]')) for (const k of ['aria-controls', 'aria-labelledby', 'aria-describedby']) { const v = e.getAttribute(k); if (v) for (const id of v.split(/\s+/)) if (id && !doc.getElementById(id)) refs++; }
    return { sub, ids, data: data.sort().join('\u0001'), ctrl, refs };
  }
  const antes = paridade();
  const rel = [];
  for (const sid of Object.keys(novos)) {
    const s = [...doc.querySelectorAll('section[id]')].find((x) => x.id === sid);
    if (!s) { rel.push({ sec: sid, erro: 'seção não encontrada no head' }); continue; }
    const lista = [...s.querySelectorAll(SUB)];
    const alvo = new Set(); let incoerente = 0;
    for (const n of novos[sid]) { const e = lista[n.i]; if (!e || e.localName !== n.tag) incoerente++; else alvo.add(e); }
    if (incoerente) { rel.push({ sec: sid, erro: 'lista do head não bate com a alinhada (' + incoerente + ')' }); continue; }
    const todosNovos = (x) => [...x.querySelectorAll(SUB)].every((d) => alvo.has(d));
    const unidades = [], naoReloc = [];
    for (const e of alvo) {
      let u = e;
      while (u.parentElement && u.parentElement !== s && u.parentElement.localName !== 'body' && todosNovos(u.parentElement)) u = u.parentElement;
      if (unidades.some((x) => x.contains(u))) continue;
      const txt = (u.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
      if (!todosNovos(u)) { naoReloc.push({ tag: u.localName, texto: txt, motivo: 'contém elemento antigo' }); continue; }
      if (u.parentElement !== s && ['p', 'li', 'td', 'th', 'tr', 'tbody', 'thead'].includes(u.localName)) { naoReloc.push({ tag: u.localName, texto: txt, motivo: 'p/li isolado dentro de contêiner (' + (u.parentElement ? u.parentElement.localName : '?') + '): desmontaria a unidade didática' }); continue; }
      if (u.matches(SUB) && u.parentElement === s) {
        const adj = (dir) => { for (let x = u[dir]; x; x = x[dir]) { if (x.matches(SUB) || x.querySelector(SUB)) return false; if ((x.textContent || '').trim()) return true; } return false; };
        if (adj('nextElementSibling') || adj('previousElementSibling')) { naoReloc.push({ tag: u.localName, texto: txt, motivo: 'bloco com texto não anotável adjacente (a unidade didática continua fora do seletor): mover só o bloco a desmontaria' }); continue; }
      }
      unidades.push(u);
    }
    const unidadesFinais = unidades.filter((u) => !unidades.some((o) => o !== u && o.contains(u)));
    let nid = sid + '-apendice', k = 2; while (doc.getElementById(nid)) nid = sid + '-apendice-' + k++;
    let nova = null;
    if (unidadesFinais.length) { nova = doc.createElement('section'); nova.setAttribute('id', nid); criados.add(nid); for (const u of unidadesFinais) nova.appendChild(u); s.after(nova); }
    rel.push({ sec: sid, apendice: nova ? nid : null, unidades: unidadesFinais.length, tagsUnidades: unidadesFinais.map((u) => u.localName), anotaveisNoApendice: nova ? nova.querySelectorAll(SUB).length : 0, nao_relocaveis: naoReloc });
  }
  const depois = paridade();
  const par = { subs: antes.sub === depois.sub, ids: antes.ids === depois.ids, data_name_value_for_aria: antes.data === depois.data, controles: antes.ctrl === depois.ctrl, referencias_quebradas: antes.refs === depois.refs };
  return { rel, paridade: Object.values(par).every(Boolean), paridade_detalhe: par, total: doc.querySelectorAll(SUB).length, html: '<!DOCTYPE html>' + doc.documentElement.outerHTML };
}

function medirNoNavegador(arg) {
  const SUB = arg.SUB, out = {}, vistos = {};
  for (const s of document.querySelectorAll('section[id]')) {
    if (vistos[s.id]) continue; vistos[s.id] = 1;
    out[s.id] = [...s.querySelectorAll(SUB)].map((e) => {
      const r = e.getBoundingClientRect();
      return { h: Math.round(r.height * 10) / 10, visivel: e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden' };
    });
  }
  return out;
}

/* ------------------------------------------------------------------ navegador */
class Nav {
  static async abrir() {
    let pw;
    try { pw = require('playwright'); } catch (e) { throw new Error('Playwright indisponível neste ambiente: ' + e.message); }
    let browser;
    try { browser = await pw.chromium.launch({ headless: true }); }
    catch (e) { throw new Error('Chromium indisponível: ' + String(e.message).split('\n')[0]); }
    const ctx = await browser.newContext({ javaScriptEnabled: true, serviceWorkers: 'block', acceptDownloads: false, offline: true, permissions: [], viewport: { width: 900, height: 800 } });
    const n = new Nav(); n.browser = browser; n.ctx = ctx; n.requisicoes = []; n.requisicoesMedicao = []; n.limites = { nos: 1500000, prof: 400 };
    await ctx.route('**/*', (r) => { n.requisicoes.push(r.request().url().slice(0, 120)); return r.abort(); });
    n.page = await ctx.newPage();
    await n.page.goto('about:blank');
    n.versao = browser.version();
    return n;
  }
  async analisar(html) { return this.page.evaluate(analisarNoNavegador, { html, SUB: SUB_SEL, TAGS: TAGS_FONTE, lim: this.limites }); }
  async relocar(html, novos) { return this.page.evaluate(relocarNoNavegador, { html, SUB: SUB_SEL, novos }); }
  /* Medição: SÓ fixtures controladas (marcador + lista fechada de tags/atributos validada por DOM), em contexto SEPARADO com JavaScript DESABILITADO,
     offline, serviceWorkers bloqueados, toda requisição abortada e contada: qualquer tentativa de requisição invalida a medição (BLOQUEADO). */
  async medirFixture(html) {
    let v; try { v = await this.page.evaluate(validaFixtureNoNavegador, { html }); } catch (e) { return { estado: 'NAO_MEDIDO', motivo: 'falha ao validar fixture: ' + e.message.split('\n')[0] }; }
    if (!v.ok) return { estado: 'NAO_MEDIDO', motivo: 'não é fixture controlada — ' + v.motivo + '. DOM inerte ≠ layout real; altura/visibilidade desconhecidas (desconhecido ≠ compatível)' };
    const ctx = await this.browser.newContext({ javaScriptEnabled: false, serviceWorkers: 'block', acceptDownloads: false, offline: true, permissions: [], viewport: { width: 900, height: 800 } });
    const tentativas = [];
    try {
      await ctx.route('**/*', (r) => { tentativas.push(r.request().url().slice(0, 120)); return r.abort(); });
      const p = await ctx.newPage();
      p.on('popup', (x) => tentativas.push('popup')); p.on('download', () => tentativas.push('download'));
      await p.setContent(html, { waitUntil: 'load' });
      const altura = await p.evaluate(medirNoNavegador, { SUB: SUB_SEL });
      const estiloVazou = await p.evaluate(() => document.title === '' && !window.__rm);
      this.requisicoesMedicao.push(...tentativas);
      if (tentativas.length) return { estado: 'BLOQUEADO_REQUISICAO_TENTADA', motivo: 'a renderização tentou ' + tentativas.length + ' requisição(ões)/navegação(ões): medição invalidada e aprovação impedida', tentativas };
      return { estado: 'MEDIDO_EM_FIXTURE', altura, js_desabilitado: true, requisicoes: 0, estiloVazou };
    } finally { await ctx.close(); }
  }
  async fechar() { try { await this.browser.close(); } catch (e) { /* já fechado */ } }
}

/* ------------------------------------------------------------------ comparação (pura, sobre dados vindos do DOM real) */
function alinha(A, B) {
  let s = 0; while (s < A.length && s < B.length && A[s] === B[s]) s++;
  let ea = A.length, eb = B.length; while (ea > s && eb > s && A[ea - 1] === B[eb - 1]) { ea--; eb--; }
  const map = new Int32Array(A.length).fill(-1);
  for (let i = 0; i < s; i++) map[i] = i;
  for (let k = ea; k < A.length; k++) map[k] = eb + (k - ea);
  const la = ea - s, lb = eb - s;
  if (la && lb) {
    if (la * lb > 6e7) throw new RangeError('alinhamento grande demais (' + la + '×' + lb + ')');
    const w = lb + 1, T = new Uint16Array((la + 1) * w);
    for (let i = la - 1; i >= 0; i--) for (let j = lb - 1; j >= 0; j--)
      T[i * w + j] = A[s + i] === B[s + j] ? T[(i + 1) * w + j + 1] + 1 : Math.max(T[(i + 1) * w + j], T[i * w + j + 1]);
    let i = 0, j = 0;
    while (i < la && j < lb) {
      if (A[s + i] === B[s + j]) { map[s + i] = s + j; i++; j++; }
      else if (T[(i + 1) * w + j] >= T[i * w + j + 1]) i++; else j++;
    }
  }
  return map;
}

function faixas(v) {
  if (!v.length) return '';
  const o = []; let a = v[0], b = v[0];
  for (let k = 1; k <= v.length; k++) { if (k < v.length && v[k] === b + 1) { b = v[k]; continue; } o.push(a === b ? String(a) : a + '–' + b); a = v[k]; b = v[k]; }
  return o.join(',');
}

function comparaSecao(sid, o, n) {
  const A = o.lista.map((x) => x.id), B = n.lista.map((x) => x.id);
  const map = alinha(A, B);
  const cA = {}, cB = {}; for (const x of A) cA[x] = (cA[x] || 0) + 1; for (const x of B) cB[x] = (cB[x] || 0) + 1;
  const alvo = new Set(); for (const j of map) if (j >= 0) alvo.add(j);
  const r = { id: sid, antigos: A.length, novos: B.length, preservados: [], movidos: [], ambiguos: [], editados: [], substituidos: [], removidos: [], inseridos: [],
    apresentacao_alterada: [], texto_fora_seletor: [], rev_base: o.rev, rev_head: n.rev, rev_mudanca: null, pai_base: o.pai, pai_head: n.pai, insercao: 'nenhuma', avisos: [] };
  const amb = {};
  const addAmb = (i, motivo) => { const k = A[i] + motivo; (amb[k] = amb[k] || { tag: o.lista[i].tag, texto: o.lista[i].txt, motivo, indices_antigos: [], copias_antigas: cA[A[i]], copias_novas: cB[A[i]] || 0 }).indices_antigos.push(i); };
  for (let i = 0; i < A.length; i++) {
    const j = map[i], f = A[i];
    if ((cB[f] || 0) !== cA[f] && (cB[f] || 0) > 0) { addAmb(i, 'cópia idêntica inserida/removida (sem id estável não se prova qual é a original)'); continue; }
    if (j >= 0) {
      if (j === i) { r.preservados.push(i); if (o.lista[i].pres !== n.lista[j].pres) r.apresentacao_alterada.push({ indice: i, tag: o.lista[i].tag, texto: o.lista[i].txt }); }
      else if (cA[f] > 1) addAmb(i, 'elemento repetido fora da posição antiga (não há como provar qual é o mesmo)');
      else r.movidos.push({ antigo: i, novo: j, tag: o.lista[i].tag, texto: o.lista[i].txt });
      continue;
    }
    if (i < B.length && !alvo.has(i)) {
      if (n.lista[i].tag === o.lista[i].tag) r.editados.push({ indice: i, tag: o.lista[i].tag, causa: o.lista[i].th !== n.lista[i].th ? 'texto' : 'atributos/estrutura interna (src, alt, id, href, data-*…)', antes: o.lista[i].txt, depois: n.lista[i].txt });
      else r.substituidos.push({ indice: i, antes: o.lista[i].tag + ':' + o.lista[i].txt.slice(0, 40), depois: n.lista[i].tag + ':' + n.lista[i].txt.slice(0, 40) });
    } else r.removidos.push(i);
  }
  r.ambiguos = Object.values(amb);
  for (let j = 0; j < B.length; j++) if (!alvo.has(j)) r.inseridos.push(j);
  const ok = r.preservados.length === A.length;
  if (ok && B.length > A.length) r.insercao = 'fim'; else if (!ok) r.insercao = 'meio';
  const pool = {}; for (const t of o.naoAnotavel) pool[t] = (pool[t] || 0) + 1;
  for (const t of n.naoAnotavel) { if (pool[t] > 0) pool[t]--; else r.texto_fora_seletor.push(t.slice(0, 90)); }
  if (o.rev !== n.rev) {
    r.rev_mudanca = o.rev === null ? 'adicionado' : n.rev === null ? 'removido' : 'alterado';
    r.avisos.push('data-rm-content-rev ' + r.rev_mudanca + ' (' + JSON.stringify(o.rev) + ' → ' + JSON.stringify(n.rev) + '): incompatibilidade potencial — o motor orfana traços anteriores à data; nunca aceito como preservação');
  }
  if (o.pai !== n.pai) r.avisos.push('seção reaninhada (pai ' + o.pai + ' → ' + n.pai + '): muda a lista das seções ancestrais');
  const pend = [];
  if (r.texto_fora_seletor.length) pend.push('texto_fora_do_seletor');
  r.apresentacao_secao = o.presSec !== n.presSec;
  if (r.apresentacao_alterada.length || r.apresentacao_secao) pend.push('apresentacao_alterada_nao_medida');
  r.pendencias = pend;
  r.status = (!ok || r.rev_mudanca || o.pai !== n.pai) ? 'INCOMPATIVEL' : pend.length ? 'NAO_APROVADO' : 'COMPATIVEL';
  return r;
}

function pior(cods) { for (const c of [1, 2, 3]) if (cods.includes(c)) return c; return 0; }

function compara(A, B) {
  const rel = { secoes: [], secoes_removidas: [], secoes_adicionadas: [], ids_duplicados_base: [...new Set([...A.dupIds, ...A.dupSecId])], ids_duplicados_head: [...new Set([...B.dupIds, ...B.dupSecId])],
    ids_com_espaco_head: B.idsComEspaco, indeterminado: [], erros: [], divergencia_fonte_dom: {}, notas: [] };
  if (!A.ordem.length) rel.erros.push('base sem <section id> no DOM real: nenhuma evidência de âncoras');
  for (const [lado, X] of [['base', A], ['head', B]]) if (X.noscriptComBloco) rel.indeterminado.push(lado + ': ' + X.noscriptComBloco + ' <noscript> com blocos — o navegador real (scripts ligados) os trata como texto, o DOM inerte como elementos');
  if (B.templateComSub !== A.templateComSub) rel.indeterminado.push('<template> com section/blocos anotáveis mudou (' + A.templateComSub + ' → ' + B.templateComSub + '): conteúdo inerte que o motor não enxerga, a menos que JS o clone — fora do alcance desta prova');
  for (const t of TAGS_FONTE) {
    const dA = A.diverg[t][0] - A.diverg[t][1], dB = B.diverg[t][0] - B.diverg[t][1];
    if (dA || dB) rel.divergencia_fonte_dom[t] = { base: A.diverg[t], head: B.diverg[t] };
    if (dB !== dA) rel.indeterminado.push('<' + t + '>: o parser HTML5 ' + (dB > dA ? 'IGNOROU ' + (dB - dA) + ' elemento(s) do head (fonte>DOM)' : 'CRIOU ' + (dA - dB) + ' elemento(s) a mais no head (DOM>fonte)') + ' em relação à base — inspeção necessária (heurística de texto)');
  }
  for (const [lado, X] of [['base', A], ['head', B]]) if (X.limite) rel.indeterminado.push(lado + ': limite de análise excedido (' + X.limite + '): identidade de árvore não calculada — indeterminado');
  if (rel.erros.length || rel.indeterminado.length) { rel.veredito = rel.indeterminado.length ? 'INDETERMINADO' : 'SEM_EVIDENCIA'; rel.codigo = 2; return rel; }
  for (const sid of A.ordem) {
    if (!(sid in B.secoes)) { rel.secoes_removidas.push(sid); continue; }
    try { rel.secoes.push(comparaSecao(sid, A.secoes[sid], B.secoes[sid])); }
    catch (e) { rel.indeterminado.push(sid + ': ' + e.message); }
  }
  rel.secoes_adicionadas = B.ordem.filter((s) => !(s in A.secoes));
  rel.novas_secoes_texto_fora_seletor = {};
  for (const sid of rel.secoes_adicionadas) if (B.secoes[sid].naoAnotavel.length) rel.novas_secoes_texto_fora_seletor[sid] = B.secoes[sid].naoAnotavel.length;
  rel.css_global_alterado = A.cssGlobal !== B.cssGlobal; rel.css_externo = { base: A.cssExterno, head: B.cssExterno };
  if (rel.indeterminado.length) { rel.veredito = 'INDETERMINADO'; rel.codigo = 2; return rel; }
  const st = rel.secoes.map((s) => s.status);
  if (st.includes('INCOMPATIVEL') || rel.secoes_removidas.length || rel.ids_duplicados_base.length || rel.ids_duplicados_head.length) { rel.veredito = 'INCOMPATIVEL'; rel.codigo = 1; }
  else if (st.includes('NAO_APROVADO') || Object.keys(rel.novas_secoes_texto_fora_seletor).length || rel.css_global_alterado) { rel.veredito = 'NAO_APROVADO_PARA_INTEGRACAO'; rel.codigo = 3; }
  else { rel.veredito = 'COMPATIVEL'; rel.codigo = 0; }
  return rel;
}

function estados(rel, medida) {
  const pres = rel.secoes.some((s) => s.apresentacao_alterada.length || s.apresentacao_secao) || rel.css_global_alterado;
  return {
    estrutural: rel.veredito,
    apresentacao: medida ? medida.estado : pres ? 'ALTERADA_NAO_MEDIDA' : 'SEM_MUDANCA_DE_MARCACAO_NAO_MEDIDA (desconhecido ≠ compatível)',
    css_externo_nao_analisado: !!(rel.css_externo && (rel.css_externo.base || rel.css_externo.head)),
    grifos_notas_tracos: 'NAO_AVALIADO (sem dados de alunos; grifos=texto/bloco, notas=anchor_id, traços=índice)',
    aprovacao_producao: 'NAO_DECLARADA',
  };
}

/* ------------------------------------------------------------------ proposta de apêndice (em memória) */
async function proposta(nav, baseHtml, headHtml, A, B, relBase) {
  const novos = {};
  for (const sx of relBase.secoes) {
    const edit = new Set([...sx.editados.map((e) => e.indice), ...sx.substituidos.map((e) => e.indice)]); // edição no lugar ≠ elemento novo: fica onde está (bloqueio humano)
    const ins = sx.inseridos.filter((i) => !edit.has(i));
    if (!ins.length) continue;
    novos[sx.id] = ins.map((i) => ({ i, tag: B.secoes[sx.id].lista[i].tag }));
  }
  const out = { tipo: 'DEMONSTRACAO_DE_INDICES', integracao_executavel: false, aviso: 'Demonstra o efeito sobre ÍNDICES quando unidades didáticas completas vão para um apêndice; não é proposta de integração executável (não prova paridade clínica, de gabaritos nem de comportamento). Elementos p/li isolados em contêiner NÃO são movidos.',
    secoes: [], paridade: null, status_pos: null, bloqueios_restantes: [], somente_diagnostico_de_indices: false };
  if (!Object.keys(novos).length) { out.nota = 'sem elementos novos a relocar'; return out; }
  const R = await nav.relocar(headHtml, novos);
  out.paridade = R.paridade; out.paridade_detalhe = R.paridade_detalhe; out.secoes = R.rel;
  out.somente_diagnostico_de_indices = R.rel.some((x) => x.erro || (x.nao_relocaveis && x.nao_relocaveis.length));
  const A2 = await nav.analisar(R.html), rel2 = compara(A, A2);
  out.status_pos = rel2.veredito; out.codigo_pos = rel2.codigo;
  for (const sx of rel2.secoes) if (sx.status !== 'COMPATIVEL') out.bloqueios_restantes.push({ secao: sx.id, status: sx.status, movidos: sx.movidos.length, ambiguos: sx.ambiguos.length, editados: sx.editados.map((e) => e.indice + ' (' + e.causa + ')'), substituidos: sx.substituidos.length, removidos: sx.removidos.length, texto_fora_seletor: sx.texto_fora_seletor.length, avisos: sx.avisos });
  if (rel2.indeterminado.length) out.bloqueios_restantes.push({ indeterminado: rel2.indeterminado });
  out.secoes_adicionadas_pos = rel2.secoes_adicionadas;
  Object.defineProperty(out, '_html', { value: R.html, enumerable: false });
  return out;
}

/* ------------------------------------------------------------------ git somente leitura */
const REF_RE = /^[0-9A-Za-z][0-9A-Za-z._/\-]*$/;
class GitErro extends Error {}
function git(repo, args, bin) {
  try { return execFileSync('git', ['--literal-pathspecs', '-C', repo, ...args], { stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 28 }); }
  catch (e) { const er = new Error((e.stderr ? e.stderr.toString() : e.message).trim()); er.git = true; throw er; }
}
function resolveRef(repo, ref, rotulo) {
  if (!REF_RE.test(ref || '') || ref.includes('..')) throw new GitErro(rotulo + ': nome de ref inválido ' + JSON.stringify(ref));
  let out; try { out = git(repo, ['rev-parse', '--verify', '--quiet', ref + '^{commit}']).toString().trim(); } catch (e) { throw new GitErro(rotulo + ': ref ' + JSON.stringify(ref) + ' não resolve para um commit'); }
  if (!/^[0-9a-f]{40}$/.test(out)) throw new GitErro(rotulo + ': ref ' + JSON.stringify(ref) + ' não resolve para um commit');
  return out;
}
function validaCaminho(c) { if (!c || /^[-/:]/.test(c) || c.includes('\0') || c.includes('\\') || c.split('/').some((p) => p === '..' || p === '')) throw new GitErro('caminho inválido: ' + JSON.stringify(c)); }
function decodifica(buf, nome) {
  try { return ['ok', new TextDecoder('utf-8', { fatal: true }).decode(buf).replace(/^﻿/, '')]; }
  catch (e) { return ['erro', 'não é UTF-8 válido (' + nome + ')']; }
}
function leArquivo(repo, sha, caminho) {
  validaCaminho(caminho);
  let ls; try { ls = git(repo, ['ls-tree', '-z', '--name-only', sha, '--', caminho]); } catch (e) { return ['erro', 'git ls-tree falhou: ' + e.message]; }
  if (!ls.toString().replace(/\0/g, '')) return ['ausente', null];
  let t; try { t = git(repo, ['cat-file', '-t', sha + ':' + caminho]).toString().trim(); } catch (e) { return ['erro', 'git cat-file -t falhou: ' + e.message]; }
  if (t !== 'blob') return ['erro', 'caminho não é um arquivo (blob): ' + t];
  let data; try { data = git(repo, ['cat-file', 'blob', sha + ':' + caminho]); } catch (e) { return ['erro', 'git cat-file falhou: ' + e.message]; }
  return decodifica(data, sha.slice(0, 8) + ':' + caminho);
}
function alterados(repo, sb, sh) {
  let out; try { out = git(repo, ['diff', '--name-only', '--no-renames', '-z', sb, sh]).toString(); } catch (e) { throw new GitErro('git diff falhou: ' + e.message); }
  return out.split('\0').filter((x) => x.endsWith('.html'));
}

/* ------------------------------------------------------------------ avaliação de um par */
function relVazio() { return { secoes: [], secoes_removidas: [], secoes_adicionadas: [], ids_duplicados_base: [], ids_duplicados_head: [], ids_com_espaco_head: [], indeterminado: [], erros: [], divergencia_fonte_dom: {}, notas: [] }; }

async function avaliaPar(nav, base, head, opc) {
  const [sb, vb] = base, [sh, vh] = head;
  let rel = relVazio();
  if (sb === 'erro' || sh === 'erro') { if (sb === 'erro') rel.erros.push('base: ' + vb); if (sh === 'erro') rel.erros.push('head: ' + vh); rel.veredito = 'INDETERMINADO'; rel.codigo = 2; return { rel }; }
  if (sb === 'ausente' && sh === 'ausente') { rel.erros.push('caminho inexistente nas duas refs'); rel.veredito = 'SEM_EVIDENCIA'; rel.codigo = 2; return { rel }; }
  if (sh === 'ausente') { rel.erros.push('arquivo removido na versão nova'); rel.veredito = 'INCOMPATIVEL'; rel.codigo = 1; return { rel }; }
  const B = await nav.analisar(vh);
  if (sb === 'ausente') {
    rel.notas.push('arquivo novo comprovado na base (ls-tree vazio)'); rel.secoes_adicionadas = B.ordem; rel.ids_duplicados_head = [...new Set([...B.dupIds, ...B.dupSecId])];
    if (B.noscriptComBloco) { rel.indeterminado.push('head: <noscript> com blocos'); rel.veredito = 'INDETERMINADO'; rel.codigo = 2; }
    else if (rel.ids_duplicados_head.length) { rel.veredito = 'INCOMPATIVEL'; rel.codigo = 1; } else { rel.veredito = 'ARQUIVO_NOVO'; rel.codigo = 0; }
    return { rel };
  }
  const A = await nav.analisar(vb);
  rel = compara(A, B);
  const extra = {};
  if (opc.medir) {
    const mb = await nav.medirFixture(vb), mh = await nav.medirFixture(vh);
    if (mb.estado === 'MEDIDO_EM_FIXTURE' && mh.estado === 'MEDIDO_EM_FIXTURE') {
      const quedas = [];
      for (const sx of rel.secoes) {
        const hb = mb.altura[sx.id] || [], hh = mh.altura[sx.id] || [];
        for (const i of sx.preservados) if (hb[i] && hh[i] && ((hb[i].h >= SUB_MIN_H && hb[i].visivel) !== (hh[i].h >= SUB_MIN_H && hh[i].visivel))) quedas.push({ secao: sx.id, indice: i, altura_base: hb[i].h, altura_head: hh[i].h, visivel_base: hb[i].visivel, visivel_head: hh[i].visivel });
      }
      extra.medida = { estado: 'MEDIDO_EM_FIXTURE', js_desabilitado: true, requisicoes: 0, mudanca_de_ancora_por_altura_ou_visibilidade: quedas };
      if (quedas.length && rel.codigo === 0) { rel.veredito = 'NAO_APROVADO_PARA_INTEGRACAO'; rel.codigo = 3; }
    } else if ([mb.estado, mh.estado].includes('BLOQUEADO_REQUISICAO_TENTADA')) {
      extra.medida = { estado: 'BLOQUEADO_REQUISICAO_TENTADA', base: mb, head: mh };
      if (rel.codigo === 0 || rel.codigo === 3) { rel.veredito = 'INDETERMINADO'; rel.codigo = 2; rel.indeterminado.push('medição tentou requisição/navegação: aprovação impedida'); }
    } else extra.medida = { estado: 'NAO_MEDIDO', motivo: (mb.motivo || mh.motivo), nota: 'só fixtures controladas são renderizadas (JS desabilitado, sem rede); blobs de PRs nunca; SUB_MIN_H=36 só é conhecido com renderização real' };
  }
  extra.estados = estados(rel, extra.medida);
  if (opc.proposta) extra.proposta = await proposta(nav, vb, vh, A, B, rel);
  return { rel, extra };
}

/* ------------------------------------------------------------------ relatório */
const NOMES = { 0: 'ESTRUTURALMENTE COMPATÍVEL', 1: 'INCOMPATÍVEL', 2: 'INDETERMINADO / SEM EVIDÊNCIA', 3: 'NÃO APROVADO PARA INTEGRAÇÃO' };
function texto(nome, rel, extra, completo) {
  const L = ['## ' + nome + ' — ' + rel.veredito];
  for (const n of rel.notas) L.push('  nota: ' + n);
  for (const e of rel.erros) L.push('  ERRO/SEM EVIDÊNCIA: ' + e);
  for (const e of rel.indeterminado) L.push('  INDETERMINADO: ' + e);
  for (const [k, t] of [['secoes_removidas', 'secções REMOVIDAS'], ['secoes_adicionadas', 'secções adicionadas'], ['ids_duplicados_head', 'ids DUPLICADOS no head (qualquer elemento)'], ['ids_duplicados_base', 'ids DUPLICADOS na base'], ['ids_com_espaco_head', 'ids de seção com espaço no head (info)']]) if (rel[k] && rel[k].length) L.push('  ' + t + ': ' + rel[k].slice(0, 20).join(', '));
  const lim = completo ? 1e9 : 6;
  for (const s of rel.secoes) {
    if (s.status === 'COMPATIVEL' && !completo && s.insercao === 'nenhuma' && !s.avisos.length) continue;
    L.push('  [' + s.status + '] ' + s.id + ': antigos=' + s.antigos + ' novos=' + s.novos + ' preservados=' + s.preservados.length + ' inserção=' + s.insercao);
    const naoPres = [...s.movidos.map((m) => m.antigo), ...s.ambiguos.flatMap((a) => a.indices_antigos), ...s.editados.map((e) => e.indice), ...s.substituidos.map((e) => e.indice), ...s.removidos].sort((a, b) => a - b);
    if (naoPres.length) L.push('      índices antigos AFETADOS (' + naoPres.length + '): ' + faixas(naoPres));
    if (s.inseridos.length && s.insercao !== 'nenhuma') L.push('      índices NOVOS no head (' + s.inseridos.length + '): ' + faixas(s.inseridos));
    if (s.movidos.length) L.push('      MOVIDOS (' + s.movidos.length + '): ' + s.movidos.slice(0, lim).map((m) => m.antigo + '→' + m.novo + ' ' + m.tag).join('; '));
    if (s.ambiguos.length) L.push('      AMBÍGUOS (' + s.ambiguos.length + '): ' + s.ambiguos.slice(0, lim).map((a) => JSON.stringify(a)).join('; '));
    if (s.editados.length) L.push('      EDITADOS NO LUGAR (' + s.editados.length + '): ' + s.editados.slice(0, lim).map((e) => e.indice + ' ' + e.tag + ' [' + e.causa + '] «' + e.antes.slice(0, 40) + '» → «' + e.depois.slice(0, 40) + '»').join('; '));
    if (s.substituidos.length) L.push('      SUBSTITUÍDOS (' + s.substituidos.length + '): ' + s.substituidos.slice(0, lim).map((e) => JSON.stringify(e)).join('; '));
    if (s.removidos.length) L.push('      REMOVIDOS (' + s.removidos.length + '): ' + faixas(s.removidos));
    if (s.apresentacao_alterada.length || s.apresentacao_secao) L.push('      apresentação (class/style/hidden do elemento, da seção ou de ancestrais) alterada' + (s.apresentacao_alterada.length ? ' em ' + s.apresentacao_alterada.length + ' elemento(s) preservado(s)' : '') + (s.apresentacao_secao ? ' [contexto da própria seção]' : '') + ' — altura/visibilidade NÃO medidas');
    if (s.texto_fora_seletor.length) L.push('      texto novo FORA DO SELETOR (' + s.texto_fora_seletor.length + '): ' + s.texto_fora_seletor.slice(0, 3).join(' | '));
    for (const a of s.avisos) L.push('      aviso: ' + a);
  }
  if (rel.css_global_alterado) L.push('  CSS global/contexto do documento ALTERADO (style/link/html/body): apresentação desconhecida → não aprovado');
  if (rel.novas_secoes_texto_fora_seletor && Object.keys(rel.novas_secoes_texto_fora_seletor).length) L.push('  seções NOVAS com texto fora do seletor: ' + JSON.stringify(rel.novas_secoes_texto_fora_seletor));
  if (Object.keys(rel.divergencia_fonte_dom).length) L.push('  fonte×DOM (info; [fonte, DOM]): ' + JSON.stringify(rel.divergencia_fonte_dom));
  if (extra && extra.estados) L.push('  ESTADOS SEPARADOS: ' + JSON.stringify(extra.estados));
  if (extra && extra.medida) L.push('  medição: ' + JSON.stringify(extra.medida));
  if (extra && extra.proposta) {
    const p = extra.proposta;
    L.push('  ' + p.tipo + ' (em memória; nada gravado; integracao_executavel=false) — paridade=' + p.paridade + ' ' + JSON.stringify(p.paridade_detalhe || {}) + ' · pós-relocação=' + p.status_pos + ' (exit ' + p.codigo_pos + ')' + (p.somente_diagnostico_de_indices ? ' · SOMENTE DIAGNÓSTICO DE ÍNDICES (há elementos não relocáveis como unidade completa)' : ''));
    for (const x of p.secoes) {
      L.push('      ' + x.sec + ': ' + (x.erro ? 'ERRO ' + x.erro : 'unidades completas movidas=' + x.unidades + (x.apendice ? ' [' + x.tagsUnidades.join(',') + '] → <section id="' + x.apendice + '"> (anotáveis no apêndice=' + x.anotaveisNoApendice + ')' : ' (nenhum apêndice criado)')));
      for (const n of (x.nao_relocaveis || []).slice(0, completo ? 1e9 : 4)) L.push('          NÃO relocável <' + n.tag + '> «' + n.texto + '»: ' + n.motivo);
      if ((x.nao_relocaveis || []).length > 4 && !completo) L.push('          … +' + (x.nao_relocaveis.length - 4) + ' não relocáveis (use --completo)');
    }
    for (const b of p.bloqueios_restantes) L.push('      bloqueio restante: ' + JSON.stringify(b));
  }
  return L;
}

async function main(argv) {
  const a = { path: [], repo: '.' };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--json' || k === '--completo' || k === '--proposta' || k === '--medir') a[k.slice(2)] = true;
    else if (['--base', '--head', '--repo', '--base-file', '--head-file'].includes(k)) a[k.slice(2).replace('-f', 'F')] = argv[++i];
    else if (k === '--path') a.path.push(argv[++i]);
    else if (k.startsWith('--path=')) a.path.push(k.slice(7));
    else { console.error('opção desconhecida: ' + k); return 2; }
  }
  let nav; const saida = {}; let cab = {};
  try {
    const pares = [];
    if (a.baseFile && a.headFile) {
      const rd = (f) => { try { return decodifica(fs.readFileSync(f), f); } catch (e) { return ['erro', 'não foi possível ler ' + f + ': ' + e.code]; } };
      pares.push([a.headFile, rd(a.baseFile), rd(a.headFile)]);
    } else if (a.base && a.head) {
      const sb = resolveRef(a.repo, a.base, 'base'), sh = resolveRef(a.repo, a.head, 'head'); cab = { base: sb, head: sh };
      const caminhos = a.path.length ? a.path : alterados(a.repo, sb, sh);
      if (!caminhos.length) throw new GitErro('nenhum .html alterado entre as refs: sem evidência');
      for (const c of caminhos) pares.push([c, leArquivo(a.repo, sb, c), leArquivo(a.repo, sh, c)]);
    } else { console.error('use --base/--head ou --base-file/--head-file'); return 2; }
    try { nav = await Nav.abrir(); } catch (e) { console.log('INDETERMINADO / SEM EVIDÊNCIA: navegador/DOM real indisponível — ' + e.message + ' (não há substituto por parser aproximado)'); return 2; }
    for (const [nome, b, h] of pares) saida[nome] = await avaliaPar(nav, b, h, a);
  } catch (e) {
    if (e instanceof GitErro) { console.log('INDETERMINADO / SEM EVIDÊNCIA: ' + e.message); return 2; }
    throw e;
  } finally { if (nav) { cab.requisicoes_externas_tentadas = nav.requisicoes.length; cab.chromium = nav.versao; await nav.fechar(); } }
  const codigo = pior(Object.values(saida).map((x) => x.rel.codigo));
  if (a.json) console.log(JSON.stringify({ codigo, veredito: NOMES[codigo], refs: cab, arquivos: saida }, null, 1));
  else {
    console.log('refs=' + JSON.stringify(cab));
    for (const [nome, x] of Object.entries(saida)) console.log(texto(nome, x.rel, x.extra, a.completo).join('\n'));
    console.log('\nVEREDITO GLOBAL: ' + NOMES[codigo] + ' (exit ' + codigo + ')');
    console.log('LIMITES: DOM inerte (DOMParser, scripting desligado) ≠ layout real completo; sem CSS externo/JS/Layout V2/marcas de alunos; grifos, notas e traços são mecanismos distintos; estrutural compatível ≠ preservação real ≠ aprovação de produção (aprovacao_producao=NAO_DECLARADA).');
  }
  return codigo;
}

module.exports = { Nav, compara, comparaSecao, alinha, faixas, leArquivo, resolveRef, avaliaPar, proposta, SUB_SEL, SUB_MIN_H, GitErro, decodifica };
if (require.main === module) main(process.argv.slice(2)).then((c) => process.exit(c), (e) => { console.error('ERRO INTERNO (sem evidência): ' + (e && e.stack || e)); process.exit(2); });
