#!/usr/bin/env node
/* Toxicología · cierre definitivo (convallaria, potasio, compresas, q-b10q20): prueba contra el HTML REAL de la materia, BASE (main a60dc569) vs árbol de trabajo.
   Uso: NODE_PATH=$(npm root -g) node tools/qa/toxicologia-fechamento/cierre-definitivo.test.cjs [base-ref=a60dc569c71919d93e18f810fa5e8223052b48cb]
   PARTE 1 (DOM offline, red abortada): (a) índices de trazo: en toda sección la lista de elementos anotables de la base es PREFIJO de la de HEAD (mismo tag/id; el texto
   sólo difiere en los elementos de la lista EDITADOS_TXT, contados) y sólo toxb10 y bancotox crecen, AL FINAL; (b) ids: los de la base se conservan, únicos, nuevos = 3 previstos;
   (c) conteos 358 / 716 / 323 MC + 35 V/F, bloque 10 = 20; flashcards sin cambio; espejo = cuerpo; ítems de la base idénticos salvo 4 explicaciones (+ espejos) con alternativas y
   clave intactas; (d) textos corregidos presentes y sin la redacción retirada; (e) q-b10q20: clave c única, rótulo «Basada…», sin pista de longitud.
   PARTE 2 (UI REAL con tools/qa/ensaio-layout): diseño TRADICIONAL (modo 'controle') y Nova Era/Layout V2 + navegación (modo 'nav'), a 1440 y 390 px: carga sin errores, bloque 10
   (complemento visible, modo Preguntas, clic REAL en la opción correcta y en una incorrecta), bloque 08 (texto de compresas visible), flashcards, banco general (espejo + contadores),
   y en 'nav' a 1440 herramientas: grifo y trazo REALES sobre texto EDITADO y sobre el complemento, persistencia tras recargar (Supabase simulado; sin datos de alumnos).
   LÍMITES: no valida el contenido clínico (lectura humana de la fuente); no prueba producción ni datos reales de alumnos. */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const REPO = path.resolve(__dirname, '../../..');
const REL = 'Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/toxicologia.html';
const BASE = process.argv[2] || 'a60dc569c71919d93e18f810fa5e8223052b48cb';
let ok = 0, fail = 0;
const check = (n, c, d) => { if (c) ok++; else { fail++; console.log('FALHA', n, d === undefined ? '' : JSON.stringify(d)); } };
const head = fs.readFileSync(path.join(REPO, REL), 'utf8');
const base = cp.execFileSync('git', ['show', BASE + ':' + REL], { cwd: REPO, maxBuffer: 1 << 28 }).toString('utf8');
const ANCHOR_SEL = 'section[id]', SUB_SEL = 'p,li,h2,h3,h4,h5,table,figure,blockquote';
const src = fs.readFileSync(path.join(REPO, 'Repasso-Med-Site--main/Atual - Copia/assets/rm-tools-v2.js'), 'utf8');
check('selectores de rm-tools-v2.js = los esperados', src.includes("var ANCHOR_SEL = '" + ANCHOR_SEL + "';") && src.includes("var SUB_SEL = '" + SUB_SEL + "';"));
const ED_ITEMS = ['q-b08q03', 'q-b08q21', 'q-b10q04', 'q-b10q11'];

(async () => {
  const { chromium } = require(process.env.RM_PLAYWRIGHT || 'playwright');
  const br = await chromium.launch();
  const medir = async (html) => {
    const ctx = await br.newContext({ viewport: { width: 1280, height: 900 }, offline: true });
    const page = await ctx.newPage(); await page.route('**/*', r => r.abort());
    await page.setContent('<!doctype html><meta charset="utf-8"><div id="app">' + html + '</div>', { waitUntil: 'domcontentloaded' });
    const data = await page.evaluate(([A, S]) => {
      const sig = e => [e.tagName, e.id || '', e.textContent.replace(/\s+/g, ' ').trim()];
      const tab = document.querySelector('#tab-toxico'), secs = {};
      tab.querySelectorAll(A).forEach(s => { secs[s.id] = [...s.querySelectorAll(S)].map(sig); });
      return { secs, ids: [...tab.querySelectorAll('[id]')].map(e => e.id), sectionIds: [...tab.querySelectorAll(A)].map(s => s.id),
        items: [...tab.querySelectorAll('.quiz-item')].map(q => ({ id: q.id, html: q.outerHTML, sec: q.closest(A).id, tf: !!q.querySelector('.tf-buttons') })),
        fc: document.querySelectorAll('#tab-toxico .flashcard').length };
    }, [ANCHOR_SEL, SUB_SEL]);
    await ctx.close(); return data;
  };
  const b = await medir(base), h = await medir(head);
  // (a) índices de trazo
  check('mismas secciones y orden', JSON.stringify(b.sectionIds) === JSON.stringify(h.sectionIds));
  let estruct = 0, txt = 0, crecen = [];
  const cambios = [];
  for (const id of b.sectionIds) {
    const x = b.secs[id], y = h.secs[id];
    if (y.length < x.length) estruct++;
    for (let i = 0; i < x.length; i++) { if (x[i][0] !== y[i][0] || x[i][1] !== y[i][1]) estruct++; else if (x[i][2] !== y[i][2]) { txt++; cambios.push(id + '>' + i); } }
    if (y.length > x.length) crecen.push(id + ':+' + (y.length - x.length));
  }
  check('NINGÚN índice existente cambia de elemento (tag/id idénticos en el prefijo de TODAS las secciones)', estruct === 0, estruct);
  check('sólo toxb10 y bancotox crecen, y al final', JSON.stringify(crecen.map(s => s.split(':')[0]).sort()) === JSON.stringify(['bancotox', 'toxb10']), crecen);
  const secTx = [...new Set(cambios.map(c => c.split('>')[0]))].sort();
  check('texto de elementos existentes cambia sólo en toxb08, toxb10 y bancotox (ediciones declaradas, sin mover índices)', JSON.stringify(secTx) === JSON.stringify(['bancotox', 'toxb08', 'toxb10']), secTx);
  // (b) ids
  const sB = new Set(b.ids), sH = new Set(h.ids), nuevos = [...sH].filter(i => !sB.has(i)).sort();
  check('ids de la base conservados; únicos en HEAD', [...sB].every(i => sH.has(i)) && h.ids.length === sH.size);
  check('ids nuevos = exactamente 3 (complemento, pregunta, espejo)', JSON.stringify(nuevos) === JSON.stringify(['q-b10q20', 'q-b10q20-bk', 'toxb10-complemento-convallaria']), nuevos);
  check('ninguna sección nueva', h.sectionIds.length === b.sectionIds.length);
  // (c) conteos
  const corpo = h.items.filter(i => !i.id.endsWith('-bk')), mc = corpo.filter(i => !i.tf), D = Object.fromEntries(h.items.map(i => [i.id, i.html])), DB = Object.fromEntries(b.items.map(i => [i.id, i.html]));
  check('358 preguntas / 716 ítems / 323 MC + 35 V/F', corpo.length === 358 && h.items.length === 716 && mc.length === 323 && corpo.length - mc.length === 35, [corpo.length, h.items.length, mc.length]);
  check('base 357 / 714 (control)', b.items.length === 714);
  check('bloque 10: 20 preguntas (19 + 1); flashcards sin cambio', corpo.filter(i => i.sec === 'toxb10').length === 20 && h.fc === b.fc, [h.fc, b.fc]);
  check('espejo = cuerpo en todas las preguntas', corpo.every(i => D[i.id] === D[i.id + '-bk'].replace(i.id + '-bk', i.id)));
  const ops = x => (x.match(/<li[^>]*>.*?<\/li>/gs) || []), key = x => ((x.match(/<strong>([a-d])\)/) || [])[1] || null);
  const difieren = Object.keys(DB).filter(k => DB[k] !== D[k]).sort();
  const edEsp = ED_ITEMS.concat(ED_ITEMS.map(k => k + '-bk')).sort();
  check('ítems de la base idénticos salvo 4 explicaciones (+ espejos)', JSON.stringify(difieren) === JSON.stringify(edEsp), difieren);
  check('esas 8 conservan alternativas y clave idénticas', difieren.every(k => JSON.stringify(ops(DB[k])) === JSON.stringify(ops(D[k])) && key(DB[k]) === key(D[k])));
  const claves = [...D['q-b10q20'].matchAll(/<strong>([a-d])\)/g)].map(m => m[1]);
  check('q-b10q20: una única clave = c; cuatro alternativas; rótulo «Basada en preguntas de examen», nunca «oficial»', claves.length === 1 && claves[0] === 'c' && ops(D['q-b10q20']).length === 4 && /Basada en preguntas de examen/.test(D['q-b10q20']) && !/Pregunta oficial/i.test(D['q-b10q20']));
  const L = ops(D['q-b10q20']).map(s => s.replace(/<[^>]+>/g, '').length), maxI = L.indexOf(Math.max(...L));
  check('q-b10q20 (8-A.6-D): la correcta no es la única más larga por >25 % sobre la siguiente', !(maxI === 2 && Math.max(...L) > 1.25 * [...L.slice(0, 2), ...L.slice(3)].sort((a, c) => c - a)[0]), L);
  check('q-b10q20 en toxb10 y su espejo en bancotox', h.items.find(i => i.id === 'q-b10q20').sec === 'toxb10' && h.items.find(i => i.id === 'q-b10q20-bk').sec === 'bancotox');
  check('contadores del banco 358 / 323 / 35 / 16', /<span>358 preguntas<\/span>\s*<span>323 de múltiple opción<\/span>\s*<span>35 de verdadero o falso<\/span>\s*<span>16 bloques<\/span>/.test(head));
  check('texto histórico «Diecinueve preguntas construidas…» y «(19 preguntas)» del bloque 10 intactos', head.includes('<p>Diecinueve preguntas construidas sobre el contenido de la cátedra') && head.includes('Bloque 10 · Plantas tóxicas <small>(19 preguntas)</small>'));
  // (d) textos
  const sinGl = t => t.replace(/<span class="rmc-gl"[^>]*>/g, '');
  check('compresas: sin «compresa tibia» ni PCDT/«divergencia» en el bloque 08 y en los mazos', !/compresa tibia|PCDT oficial de Brasil 2025 \(p\. 16|sugiere compresa|divergencia registrada/.test(head.replace(/<td><b>Suero antiescorpiónico<\/b>[^\n]*PCDT 2025, Cuadro 5[^\n]*/, '')), (head.match(/.{40}(compresa tibia|divergencia registrada).{40}/) || [])[0]);
  check('compresas: «agua fresca o fría» (cátedra) en tabla, resumen, explicaciones y mazos (11 apariciones)', (head.match(/compresas con agua fresca o fría/g) || []).length === 11, (head.match(/compresas con agua fresca o fría/g) || []).length);
  check('potasio: sin «reposición de potasio» incondicional ni «Sin corregir el potasio, las arritmias no responden»', !/reposición de potasio<\/b>\.<\/div>/.test(head) && !/Sin corregir el potasio, las arritmias no responden/.test(head) && /potasio según el valor medido/.test(head));
  check('convallaria: fila de la tabla y tarjeta con la conducta de la cátedra (hidratación, electrolitos, arritmias, antidigoxina si grave)', /<td>Hidratación, electrolitos y arritmias; <b>anticuerpos antidigoxina<\/b> si la toxicidad es grave<\/td>/.test(head) && (head.match(/Conducta \(cátedra\): <b>hidratación, corrección de electrolitos, manejo de arritmias<\/b>/g) || []).length === 3);
  check('soroterapia NO tocada: tabla (3/6 frascos) y q-b08q14 (clave c, 10 ampollas) idénticas a la base', DB['q-b08q14'] === D['q-b08q14'] && head.includes('leve sin suero · moderado 3 frascos-ampolla · grave 6'));

  /* ============ PARTE 2 · UI REAL ============ */
  const L2 = require('../ensaio-layout/lib.cjs');
  const mat = L2.reconciliar().ativas.find(m => m.slug === 'toxicologia');
  check('toxicologia en el catálogo real del ensayo', !!mat);
  const srv = await L2.servir(); const urlBase = 'http://127.0.0.1:' + srv.address().port;
  const go = async (p, spec, ms = 900) => { await p.evaluate(sp => window.RMNav.go(sp), spec); await p.waitForTimeout(ms); };
  const caja = `(e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden' && !e.closest('[hidden]'); })`;
  const clic = async (p, id, opt) => { await p.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'center' }), id); await p.waitForTimeout(400);
    await p.click(`#${id} li[data-option="${opt}"]`); await p.waitForFunction(i => getComputedStyle(document.querySelector('#' + i + ' .answer')).display !== 'none', id, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(300);
    return p.evaluate(([i, o]) => { const q = document.getElementById(i); const a = q.querySelector('.answer'); return { av: getComputedStyle(a).display !== 'none' && a.getBoundingClientRect().height > 0, ans: q.classList.contains('answered'), sel: q.querySelector(`li[data-option="${o}"]`).className, okc: q.querySelector(`li[data-option="${q.dataset.correct}"]`).className }; }, [id, opt]); };
  for (const modo of ['controle', 'nav']) for (const W of [1440, 390]) {
    const tag = `[${modo} ${W}px] `, nav = modo === 'nav';
    const r = await L2.abrir(br, urlBase, mat, { w: W, h: W === 390 ? 844 : 900, modo, corr: true, touch: W < 900, extra: '&persist=1', initScript: '(() => { window.__penPts = []; })();' });
    const p = r.page, E = await p.evaluate(() => window.__ens);
    check(tag + 'carga sin errores de página/consola', r.errs.length === 0 && !!E && !(E.erros || []).length, [r.errs.slice(0, 3), E && E.erros]);
    check(tag + 'ningún pedido externo salió (sólo fuentes tipográficas, abortadas)', [...new Set(r.externas.map(u => new URL(u).hostname))].every(x => /^fonts\.(googleapis|gstatic)\.com$/.test(x)));
    if (nav) check(tag + 'Layout V2 + tema + navegación activos', E.etapas.attach_layout && E.etapas.attach_tema && E.etapas.attach_nav, E.etapas);
    if (nav) await go(p, { view: 'block', block: 'toxb10' }, 1400); else await p.evaluate(() => document.getElementById('toxb10').scrollIntoView()); await p.waitForTimeout(500);
    const m = await p.evaluate((C) => { const f = eval(C); const ap = document.getElementById('toxb10-complemento-convallaria'); if (!ap) return null; ap.scrollIntoView({ block: 'start' });
      const t = [...document.querySelectorAll('#toxb10 table td')].find(td => /Hidratación, electrolitos y arritmias/.test(td.textContent));
      return { vis: f(ap) && [...ap.querySelectorAll(':scope > p')].every(f), n: ap.querySelectorAll(':scope > p').length, alto: Math.round(ap.getBoundingClientRect().height), celda: !!t, desborda: document.documentElement.scrollWidth > innerWidth + 2 }; }, caja);
    check(tag + 'bloque 10: complemento visible (2 párrafos), celda de la convallaria con la conducta, sin desborde horizontal', m && m.vis && m.n === 2 && m.alto > 150 && m.celda && !m.desborda, m);
    if (nav) { await go(p, { view: 'modeblk', mode: 'preguntas', block: 'toxb10' }, 1200);
      const mp = await p.evaluate(() => ({ n: [...document.querySelectorAll('#toxb10 .quiz-item')].filter(e => e.getBoundingClientRect().height > 0).length, q: !!document.getElementById('q-b10q20') })); check(tag + 'modo Preguntas del bloque 10: 20 visibles incl. q-b10q20', mp.q && mp.n === 20, mp); }
    const cl = await p.evaluate(() => { const q = document.getElementById('q-b10q20'); return { correct: q.dataset.correct, op: q.querySelectorAll('li[data-option]').length, oc: q.querySelector('li[data-option="a"]').getAttribute('onclick') }; });
    check(tag + 'app-core normaliza q-b10q20: 4 opciones clicables, data-correct = c', cl.correct === 'c' && cl.op === 4 && cl.oc === 'checkAnswer(this)', cl);
    const bad = await clic(p, 'q-b10q20', 'a'); check(tag + 'clic REAL en incorrecta (a): respuesta visible, a marcada incorrecta y c correcta', bad.av && bad.ans && /wrong|incorrect/.test(bad.sel) && /correct/.test(bad.okc), bad);
    // bloque 08: texto de compresas visible
    if (nav) await go(p, { view: 'block', block: 'toxb08' }, 1400); else await p.evaluate(() => document.getElementById('toxb08').scrollIntoView()); await p.waitForTimeout(500);
    const c8 = await p.evaluate((C) => { const f = eval(C); const td = [...document.querySelectorAll('#toxb08 table td')].find(t => /compresas con agua fresca o fría/.test(t.textContent)); if (td) td.scrollIntoView({ block: 'center' }); return { td: !!td && f(td), tibia: /compresa tibia/.test(document.getElementById('toxb08').textContent) }; }, caja);
    check(tag + 'bloque 08: «compresas con agua fresca o fría» visible en la tabla y ya no queda «compresa tibia»', c8.td && !c8.tibia, c8);
    if (nav) { await go(p, { view: 'modeblk', mode: 'flashcards', block: 'toxb10' }, 1200);
      const fc = await p.evaluate(() => ({ n: document.querySelectorAll('#toxb10 .flashcard').length, conv: [...document.querySelectorAll('#toxb10 .flashcard')].some(x => /Conducta \(cátedra\)/.test(x.textContent)) })); check(tag + 'flashcards del bloque 10 presentes con la conducta de la convallaria', fc.n > 0 && fc.conv, fc); }
    // banco general
    if (nav) await go(p, { view: 'block', block: 'bancotox' }, 1600); else await p.evaluate(() => document.getElementById('bancotox').scrollIntoView()); await p.waitForTimeout(600);
    const bk = await clic(p, 'q-b10q20-bk', 'c');
    const st = await p.evaluate(() => ({ s: document.querySelector('.rmc-bank-stats').textContent.replace(/\s+/g, ' '), desborda: document.documentElement.scrollWidth > innerWidth + 2 }));
    check(tag + 'banco general: espejo de q-b10q20 responde (clic REAL en c = correcta), contadores 358/323, sin desborde', bk.av && /correct/.test(bk.sel) && /358 preguntas/.test(st.s) && /323 de múltiple opción/.test(st.s) && !st.desborda, [bk, st]);
    if (nav && W === 1440) {
      // herramientas reales sobre texto EDITADO (mismo índice) y sobre el complemento
      await go(p, { view: 'block', block: 'toxb10' }, 1400);
      await p.evaluate(() => window.RMToolsV2.escolherFerramenta('none')); await p.waitForTimeout(300); await p.evaluate(() => window.RMToolsV2.escolherFerramenta('highlight')); await p.waitForTimeout(500);
      await p.evaluate(() => document.querySelector('#toxb10-complemento-convallaria > p').scrollIntoView({ block: 'center' })); await p.waitForTimeout(700);
      const gp = await p.evaluate(() => { const r = document.querySelector('#toxb10-complemento-convallaria > p').getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width }; });
      const hl0 = await p.evaluate(() => document.querySelectorAll('#toxb10-complemento-convallaria .rm-hl').length), gy = gp.y + 38;
      await p.mouse.move(gp.x + 8, gy); await p.mouse.down(); for (let i = 1; i <= 10; i++) { await p.mouse.move(gp.x + 8 + Math.min(220, gp.w - 20) * i / 10, gy); await p.waitForTimeout(12); } await p.mouse.up(); await p.waitForTimeout(900);
      const hl1 = await p.evaluate(() => document.querySelectorAll('#toxb10-complemento-convallaria .rm-hl').length);
      check('grifo real con marcador sobre el complemento: se crea', hl1 > hl0, [hl0, hl1]);
      const cdp = await r.ctx.newCDPSession(p), pen = (type, x, y, e) => cdp.send('Input.dispatchMouseEvent', Object.assign({ type, x, y, pointerType: 'pen' }, e));
      await go(p, { view: 'block', block: 'toxb10' }, 1400);
      await p.evaluate(() => window.RMToolsV2.escolherFerramenta('none')); await p.waitForTimeout(300); await p.evaluate(() => window.RMToolsV2.escolherFerramenta('pen')); await p.waitForTimeout(300);
      await p.evaluate(() => { window.__cal = []; window.__calF = e => { if (e.pointerType === 'pen') window.__cal.push([e.clientX, e.clientY]); }; document.addEventListener('pointermove', window.__calF, true); });
      await pen('mouseMoved', 100, 100, { buttons: 0 }); await p.waitForTimeout(60); await pen('mouseMoved', 300, 260, { buttons: 0 }); await p.waitForTimeout(60);
      const cal = await p.evaluate(() => { document.removeEventListener('pointermove', window.__calF, true); return window.__cal.slice(-2); });
      const ax = (cal[1][0] - cal[0][0]) / 200, bx = cal[0][0] - ax * 100, ay = (cal[1][1] - cal[0][1]) / 160, by = cal[0][1] - ay * 100, f = (x, y) => [(x - bx) / ax, (y - by) / ay];
      const rutas = () => p.evaluate(() => [...document.querySelectorAll('#rm2-ink path[data-ink]')].map(q => ({ id: q.getAttribute('data-ink'), a: q.closest('svg').getAttribute('data-anchor') })));
      const trazar = async (sel) => {
        const g = await p.evaluate(s => { const e = [...document.querySelectorAll(s)].find(x => x.getBoundingClientRect().height >= 40 && x.textContent.trim().length > 100 && !x.closest('.quiz-item,.flashcard,table')); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width }; }, sel);
        if (!g) return null; await p.waitForTimeout(500); const antes = await rutas();
        const pts = Array.from({ length: 24 }, (_, i) => [g.x + 20 + Math.min(g.w - 40, 160) * i / 23, g.y + 14 + (i % 2 ? 10 : 0)]).map(q => f(q[0], q[1]));
        await pen('mouseMoved', pts[0][0], pts[0][1], { buttons: 0 }); await pen('mousePressed', pts[0][0], pts[0][1], { button: 'left', buttons: 1, clickCount: 1, force: .5 });
        for (const q of pts.slice(1)) { await pen('mouseMoved', q[0], q[1], { button: 'left', buttons: 1, force: .5 }); await p.waitForTimeout(4); }
        await pen('mouseReleased', pts[pts.length - 1][0], pts[pts.length - 1][1], { button: 'left', buttons: 0, clickCount: 1 }); await p.waitForTimeout(600);
        const dep = await rutas(), ids = new Set(antes.map(x => x.id)); return dep.filter(x => !ids.has(x.id));
      };
      const n0 = b.secs.toxb10.length;
      const tEd = await trazar('#toxb10 > p');                            // párrafo existente (misma posición que en la base)
      const tNu = await trazar('#toxb10-complemento-convallaria > p');   // complemento nuevo
      check('trazo sobre texto existente de toxb10 → índice viejo (< ' + n0 + ')', tEd && tEd.length === 1 && /^toxb10>\d+$/.test(tEd[0].a) && +tEd[0].a.split('>')[1] < n0, tEd);
      check('trazo sobre el complemento → índice nuevo (≥ ' + n0 + ')', tNu && tNu.length === 1 && +tNu[0].a.split('>')[1] >= n0, tNu);
      await p.reload(); await p.waitForFunction('window.__ready===true', { timeout: 120000 }); await p.waitForTimeout(900); await go(p, { view: 'block', block: 'toxb10' }, 2200);
      const rp = await rutas(), hlR = await p.evaluate(() => document.querySelectorAll('#toxb10-complemento-convallaria .rm-hl').length);
      check('tras recargar: el grifo y los 2 trazos vuelven (una vez cada uno)', hlR === hl1 && rp.length === 2, [hlR, hl1, rp.length]);
    }
    await r.ctx.close();
  }
  srv.close(); await br.close();
  console.log(`${ok}/${ok + fail} verificaciones`); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
