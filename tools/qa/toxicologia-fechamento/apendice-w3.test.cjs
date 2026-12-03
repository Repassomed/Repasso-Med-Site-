#!/usr/bin/env node
/* Toxicología · apéndice W3 Q18 (tarea 7369137482): prueba DOM/layout en fixture OFFLINE (Chromium, red abortada).
   Uso: NODE_PATH=$(npm root -g) node tools/qa/toxicologia-fechamento/apendice-w3.test.cjs [base-ref=614ea267dc5a8cfe0efcf6bee0aacc99c9708da0]
   Qué prueba (todo contra el HTML REAL de la materia, base vs. HEAD del árbol de trabajo):
   (1) el selector de anclas (ANCHOR_SEL / SUB_SEL) usado aquí es EL MISMO que el de assets/rm-tools-v2.js (se lee del fuente; si cambia, falla);
   (2) ningún índice de trazo existente se mueve: en cada sección la lista de elementos anotables de la base es PREFIJO de la de HEAD
       (mismo tag, mismo texto, mismo id); sólo toxb04 y bancotox crecen y lo hacen AL FINAL; el resto queda idéntico;
   (3) ids: los de la base se conservan, son únicos, y los nuevos son exactamente los tres previstos;
   (4) conteos reales 357 / 714 ítems / 322 MC + 35 V/F, 25 preguntas en toxb04, banco con el espejo; texto histórico (p «Veinticuatro preguntas», h3 de
       flashcards, subtítulo «(24 preguntas)») INTACTO; espejo = cuerpo en todas las preguntas; clave de q-b04q25 = b y única;
   (5) visibilidad: la enseñanza y la pregunta nuevas son visibles (display, hidden, caja > 0) y la respuesta sigue oculta hasta «Ver respuesta»;
   (6) simulaciones sintéticas: grifo (rango de texto sobre un párrafo viejo y sobre la enseñanza nueva), nota (anchor_id = id de la pregunta nueva
       resuelve a su sección toxb04) y trazo (sectionId>índice resuelve al MISMO elemento que en la base para todo índice viejo, y al elemento nuevo
       para los índices nuevos);
   (7) navegación/banco: toxb04 sigue clasificada «bloque» (/^toxb(\d\d)$/ y ningún id nuevo es una sección), bancotox sigue siendo agregadora (por id),
       y la pregunta nueva queda dentro de toxb04 y su espejo dentro de bancotox.
   LÍMITES: no usa datos de alumnos; no prueba el motor completo de la caneta ni Supabase; no valida el contenido clínico (eso es lectura humana de la fuente). */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const REPO = path.resolve(__dirname, '../../..');
const REL = 'Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/toxicologia.html';
const TOOLS = path.join(REPO, 'Repasso-Med-Site--main/Atual - Copia/assets/rm-tools-v2.js');
const BASE = process.argv[2] || '614ea267dc5a8cfe0efcf6bee0aacc99c9708da0';
let ok = 0, fail = 0;
const check = (n, c, d) => { if (c) ok++; else { fail++; console.log('FALHA', n, d === undefined ? '' : JSON.stringify(d)); } };

const head = fs.readFileSync(path.join(REPO, REL), 'utf8');
const base = cp.execFileSync('git', ['show', BASE + ':' + REL], { cwd: REPO, maxBuffer: 1 << 28 }).toString('utf8');
const src = fs.readFileSync(TOOLS, 'utf8');
const mAnc = /var ANCHOR_SEL = '([^']+)';/.exec(src), mSub = /var SUB_SEL = '([^']+)';/.exec(src);
check('selectores leídos de rm-tools-v2.js', !!mAnc && !!mSub);
const ANCHOR_SEL = mAnc && mAnc[1], SUB_SEL = mSub && mSub[1];
check('ANCHOR_SEL/SUB_SEL esperados (si cambian, rehacer esta prueba)', ANCHOR_SEL === 'section[id]' && SUB_SEL === 'p,li,h2,h3,h4,h5,table,figure,blockquote', [ANCHOR_SEL, SUB_SEL]);

(async () => {
  const { chromium } = require(process.env.RM_PLAYWRIGHT || 'playwright');
  const br = await chromium.launch();
  const medir = async (html) => {
    const ctx = await br.newContext({ viewport: { width: 1280, height: 900 }, offline: true });
    const page = await ctx.newPage();
    await page.route('**/*', r => r.abort());
    await page.setContent('<!doctype html><meta charset="utf-8"><style>.answer{display:none}.answer.show{display:block}</style><div id="app">' + html + '</div>', { waitUntil: 'domcontentloaded' });
    const data = await page.evaluate(([A, S]) => {
      const sig = e => e.tagName + '|' + (e.id || '') + '|' + e.textContent.replace(/\s+/g, ' ').trim();
      const tab = document.querySelector('#tab-toxico');
      const secs = {};
      tab.querySelectorAll(A).forEach(s => { secs[s.id] = [...s.querySelectorAll(S)].map(sig); });
      const ids = [...tab.querySelectorAll('[id]')].map(e => e.id);
      const items = [...tab.querySelectorAll('.quiz-item')].map(q => ({ id: q.id, html: q.outerHTML, sec: q.closest(A).id, tf: !!q.querySelector('.tf-buttons') }));
      return { secs, ids, items, sectionIds: [...tab.querySelectorAll(A)].map(s => s.id) };
    }, [ANCHOR_SEL, SUB_SEL]);
    return { data, page, ctx };
  };
  const B = await medir(base), H = await medir(head);
  const b = B.data, h = H.data;

  // (2) índices de trazo
  check('mismas secciones y mismo orden', JSON.stringify(b.sectionIds) === JSON.stringify(h.sectionIds), [b.sectionIds.length, h.sectionIds.length]);
  let movidos = 0, crecen = [];
  for (const id of b.sectionIds) {
    const x = b.secs[id], y = h.secs[id];
    for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) movidos++;
    if (y.length < x.length) movidos++;
    if (y.length > x.length) crecen.push(id + ':+' + (y.length - x.length));
  }
  check('NINGÚN índice de trazo existente cambia de elemento (prefijo exacto en todas las secciones)', movidos === 0, movidos);
  check('sólo toxb04 y bancotox crecen', JSON.stringify(crecen.map(s => s.split(':')[0]).sort()) === JSON.stringify(['bancotox', 'toxb04']), crecen);
  const nuevoB04 = h.secs.toxb04.length - b.secs.toxb04.length, nuevoBk = h.secs.bancotox.length - b.secs.bancotox.length;
  check('toxb04 agrega elementos anotables AL FINAL (enseñanza + pregunta) y bancotox agrega el espejo al final', nuevoB04 > 0 && nuevoBk > 0, [nuevoB04, nuevoBk]);

  // (3) ids
  const setB = new Set(b.ids), setH = new Set(h.ids);
  check('ids de la base: todos conservados', [...setB].every(i => setH.has(i)));
  check('ids únicos en HEAD', h.ids.length === setH.size, h.ids.length - setH.size);
  const nuevos = [...setH].filter(i => !setB.has(i)).sort();
  check('ids nuevos = exactamente los tres previstos', JSON.stringify(nuevos) === JSON.stringify(['q-b04q25', 'q-b04q25-bk', 'toxb04-complemento-w3']), nuevos);
  check('ningún id de sección nuevo (el complemento NO es un section[id])', h.sectionIds.length === b.sectionIds.length);

  // (4) conteos y texto histórico
  const corpo = h.items.filter(i => !i.id.endsWith('-bk')), mc = corpo.filter(i => !i.tf);
  check('357 preguntas / 714 ítems / 322 MC + 35 V/F', corpo.length === 357 && h.items.length === 714 && mc.length === 322 && corpo.length - mc.length === 35, [corpo.length, h.items.length, mc.length]);
  check('base: 356 / 712 / 321 + 35 (control)', b.items.filter(i => !i.id.endsWith('-bk')).length === 356 && b.items.length === 712);
  check('toxb04: 25 preguntas en el cuerpo', corpo.filter(i => i.sec === 'toxb04').length === 25);
  check('la pregunta nueva vive en toxb04 y su espejo en bancotox', h.items.find(i => i.id === 'q-b04q25').sec === 'toxb04' && h.items.find(i => i.id === 'q-b04q25-bk').sec === 'bancotox');
  const D = Object.fromEntries(h.items.map(i => [i.id, i.html]));
  check('espejo = cuerpo en todas las preguntas', corpo.every(i => D[i.id] === D[i.id + '-bk'].replace(i.id + '-bk', i.id)));
  const claves = [...D['q-b04q25'].matchAll(/<strong>([a-d])\)/g)].map(m => m[1]);
  check('q-b04q25: una única clave y es b; cuatro alternativas', claves.length === 1 && claves[0] === 'b' && (D['q-b04q25'].match(/<li>[a-d]\)/g) || []).length === 4, claves);
  check('rótulo «Basada en preguntas de examen» y nunca «oficial»', /Basada en preguntas de examen/.test(D['q-b04q25']) && !/Pregunta oficial/i.test(D['q-b04q25']));
  for (const frag of ['<p>Veinticuatro preguntas. Las marcadas como <b>basadas en preguntas de examen</b>', '<small>(24 preguntas)</small>', 'Flashcards del bloque 04']) {
    check('texto histórico intacto: ' + frag.slice(0, 40), base.includes(frag) && head.includes(frag) && head.split(frag).length === base.split(frag).length);
  }
  check('contadores del banco: 357 / 322 / 35 / 16 bloques', /<span>357 preguntas<\/span>\s*<span>322 de múltiple opción<\/span>\s*<span>35 de verdadero o falso<\/span>\s*<span>16 bloques<\/span>/.test(head));
  check('la etiqueta del complemento declara 24 + 1 = 25 sin contradecir el texto histórico', /veinticuatro anteriores \(total del bloque: veinticinco\)/.test(head));
  // ítems antiguos byte a byte
  check('los 712 ítems anteriores quedan idénticos', b.items.every(i => D[i.id] === i.html));

  // (5) visibilidad
  const vis = await H.page.evaluate(() => {
    const q = document.getElementById('q-b04q25'), ap = document.getElementById('toxb04-complemento-w3');
    const caja = e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden' && !e.closest('[hidden]'); };
    const ens = [...ap.querySelectorAll(':scope > p, :scope > ol > li')];
    const resp = q.querySelector('.answer'); const antes = getComputedStyle(resp).display;
    q.querySelector('.reveal-btn').click(); // toggleAnswer no existe en el fixture: simulamos con la clase
    resp.classList.add('show'); const despues = getComputedStyle(resp).display;
    return { ens: ens.length, ensVis: ens.every(caja), qVis: caja(q), opts: [...q.querySelectorAll('.options li')].every(caja), antes, despues, bk: caja(document.getElementById('q-b04q25-bk')), h3: caja(ap.querySelector('h3')) };
  }).catch(e => ({ err: String(e) }));
  check('enseñanza (3 p + 5 li) y pregunta visibles; opciones visibles', vis.ens === 8 && vis.ensVis && vis.qVis && vis.opts && vis.h3, vis);
  check('respuesta oculta hasta «Ver respuesta» y visible después; espejo del banco visible', vis.antes === 'none' && vis.despues === 'block' && vis.bk, vis);

  // (6) simulaciones sintéticas (destaque / nota / trazo)
  const sim = await H.page.evaluate(([A, S, baseSecs]) => {
    const out = {};
    const tab = document.querySelector('#tab-toxico');
    // destaque sintético sobre un párrafo viejo y sobre uno nuevo
    const viejo = [...tab.querySelectorAll('#toxb04 p')].find(p => /Veinticuatro preguntas/.test(p.textContent));
    const nuevo = document.querySelector('#toxb04-complemento-w3 > p');
    const marcar = p => { const t = [...p.childNodes].find(n => n.nodeType === 3 && n.textContent.trim().length > 8); const r = document.createRange(); r.setStart(t, 0); r.setEnd(t, 8); const m = document.createElement('mark'); r.surroundContents(m); return m.textContent.length === 8 && p.contains(m) && p.textContent.replace(/\s+/g, ' ').trim().length > 8; };
    out.hlViejo = marcar(viejo); out.hlNuevo = marcar(nuevo);
    // nota sintética con anchor_id
    const ancla = document.getElementById('q-b04q25'); out.nota = !!ancla && ancla.closest(A).id === 'toxb04';
    // trazos: sectionId>índice
    const resolver = (sid, i) => { const s = tab.querySelector('#' + sid); const l = s.querySelectorAll(S); return l[i] || null; };
    let desvios = 0, total = 0;
    for (const sid of Object.keys(baseSecs)) for (let i = 0; i < baseSecs[sid].length; i++) {
      total++; const e = resolver(sid, i); if (!e) { desvios++; continue; }
      const s = e.tagName + '|' + (e.id || '') + '|' + e.textContent.replace(/\s+/g, ' ').trim();
      if (s !== baseSecs[sid][i] && !(e.querySelector && e.querySelector('mark'))) desvios++;
    }
    out.trazos = { total, desvios };
    const lista = tab.querySelector('#toxb04').querySelectorAll(S); const n0 = baseSecs.toxb04.length;
    out.nuevoIdx = [n0, lista.length - 1].map(i => lista[i] ? (lista[i].closest('#toxb04-complemento-w3') ? 'complemento' : 'FUERA') : 'AUSENTE');
    const lb = tab.querySelector('#bancotox').querySelectorAll(S); const m0 = baseSecs.bancotox.length;
    out.bancoNuevo = [m0, lb.length - 1].map(i => lb[i] ? (lb[i].closest('#q-b04q25-bk') || lb[i].className === 'rmc-bank-sub' || lb[i].closest('.quiz-section') ? 'ok' : 'FUERA') : 'AUSENTE');
    return out;
  }, [ANCHOR_SEL, SUB_SEL, b.secs]);
  check('destaque sintético sobre texto viejo y nuevo', sim.hlViejo && sim.hlNuevo, sim);
  check('nota sintética (anchor_id = q-b04q25) resuelve a toxb04', sim.nota, sim);
  check('trazos sintéticos: los ' + sim.trazos.total + ' índices viejos resuelven al mismo elemento (0 desvíos)', sim.trazos.desvios === 0, sim.trazos);
  check('índices nuevos de toxb04 caen dentro del complemento (primero y último)', JSON.stringify(sim.nuevoIdx) === JSON.stringify(['complemento', 'complemento']), sim.nuevoIdx);
  check('índices nuevos de bancotox caen en el bloque agregado (primero y último)', JSON.stringify(sim.bancoNuevo) === JSON.stringify(['ok', 'ok']), sim.bancoNuevo);

  // (7) navegación / banco
  const nav = await H.page.evaluate(() => {
    const reg = /^toxb(\d\d)$/, ids = [...document.querySelectorAll('#tab-toxico > section[id]')].map(s => s.id);
    const bloques = ids.filter(i => reg.test(i)); const repaso = ids.filter(i => /banco|flashcards/i.test(i) || document.getElementById(i).hasAttribute('data-rm-agrega'));
    return { bloques: bloques.length, repaso, qB04: document.querySelectorAll('#toxb04 .quiz-item').length, bkEnBanco: !!document.querySelector('#bancotox #q-b04q25-bk'), fcB04: document.querySelectorAll('#toxb04 .flashcard').length, otros: ids.filter(i => !reg.test(i) && !repaso.includes(i)) };
  });
  check('16 bloques toxb01–toxb16; bancotox y toxcierre agregadoras; sin secciones «otras» nuevas', nav.bloques === 16 && JSON.stringify(nav.repaso.sort()) === JSON.stringify(['bancotox', 'toxcierre']) && JSON.stringify(nav.otros) === JSON.stringify(['toxportada']), nav);
  check('toxb04: 25 preguntas; espejo dentro del banco; flashcards del bloque intactas', nav.qB04 === 25 && nav.bkEnBanco, nav);
  const fcB = await B.page.evaluate(() => document.querySelectorAll('#toxb04 .flashcard').length);
  check('flashcards de toxb04 sin cambio', nav.fcB04 === fcB, [nav.fcB04, fcB]);

  await B.ctx.close(); await H.ctx.close(); await br.close();
  console.log(`${ok}/${ok + fail} verificaciones`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
