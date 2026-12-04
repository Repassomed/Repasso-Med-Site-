#!/usr/bin/env node
/* Toxicología · cierre definitivo (convallaria, potasio, compresas): prueba contra el HTML REAL de la materia, BASE (main a60dc569) vs árbol de trabajo.
   Uso: NODE_PATH=$(npm root -g) node tools/qa/toxicologia-fechamento/cierre-definitivo.test.cjs [base-ref=a60dc569c71919d93e18f810fa5e8223052b48cb]
   PARTE 1 (DOM offline, red abortada): (a) índices de trazo: en toda sección la lista de elementos anotables de la base es PREFIJO de la de HEAD (mismo tag/id; el texto
   sólo difiere en los elementos de la lista EDITADOS_TXT, contados) y sólo toxb10 y bancotox crecen, AL FINAL; (b) ids: los de la base se conservan, únicos, nuevos = 3 previstos;
   (c) conteos 357 / 714 / 322 MC + 35 V/F (sin pregunta nueva: F08 caso 17 queda PENDIENTE), bloque 10 = 19; flashcards sin cambio; espejo = cuerpo; ítems de la base idénticos salvo 3 preguntas (+ espejos) con alternativas y
   clave intactas; (d) textos corregidos presentes y sin la redacción retirada; (e) q-b10q20 NO existe (decisión del parecer 7366326528 mantenida).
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
const ED_ITEMS = ['q-b10q02', 'q-b10q04', 'q-b10q11'];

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
  check('sólo toxb08 (+3: h3 + 2 p) y toxb10 (+4: h3 + 3 p) crecen, y al final', JSON.stringify(crecen.sort()) === JSON.stringify(['toxb08:+3', 'toxb10:+4']), crecen);
  const secTx = [...new Set(cambios.map(c => c.split('>')[0]))].sort();
  check('texto de elementos existentes cambia sólo en toxb10 y bancotox (toxb08 = idéntico a la base)', JSON.stringify(secTx) === JSON.stringify(['bancotox', 'toxb10']), secTx);
  // (b) ids
  const sB = new Set(b.ids), sH = new Set(h.ids), nuevos = [...sH].filter(i => !sB.has(i)).sort();
  check('ids de la base conservados; únicos en HEAD', [...sB].every(i => sH.has(i)) && h.ids.length === sH.size);
  check('ids nuevos = exactamente 2 (complementos de toxb08 y toxb10; ninguna pregunta nueva)', JSON.stringify(nuevos) === JSON.stringify(['toxb08-complemento-compresas', 'toxb10-complemento-convallaria']), nuevos);
  check('ninguna sección nueva', h.sectionIds.length === b.sectionIds.length);
  // (c) conteos
  const corpo = h.items.filter(i => !i.id.endsWith('-bk')), mc = corpo.filter(i => !i.tf), D = Object.fromEntries(h.items.map(i => [i.id, i.html])), DB = Object.fromEntries(b.items.map(i => [i.id, i.html]));
  check('357 preguntas / 714 ítems / 322 MC + 35 V/F (= base)', corpo.length === 357 && h.items.length === 714 && mc.length === 322 && corpo.length - mc.length === 35, [corpo.length, h.items.length, mc.length]);
  check('base 357 / 714 (control)', b.items.length === 714);
  check('bloque 10: 19 preguntas (sin cambio); flashcards sin cambio', corpo.filter(i => i.sec === 'toxb10').length === 19 && h.fc === b.fc, [h.fc, b.fc]);
  check('espejo = cuerpo en todas las preguntas', corpo.every(i => D[i.id] === D[i.id + '-bk'].replace(i.id + '-bk', i.id)));
  const ops = x => (x.match(/<li[^>]*>.*?<\/li>/gs) || []), key = x => ((x.match(/<strong>([a-d])\)/) || [])[1] || null);
  const difieren = Object.keys(DB).filter(k => DB[k] !== D[k]).sort();
  const edEsp = ED_ITEMS.concat(ED_ITEMS.map(k => k + '-bk')).sort();
  check('ítems de la base idénticos salvo q-b10q02 (alternativa b), q-b10q04 y q-b10q11 (explicaciones) y sus espejos', JSON.stringify(difieren) === JSON.stringify(edEsp), difieren);
  check('la CLAVE de las 6 es idéntica; alternativas idénticas salvo la b de q-b10q02 (distractor «reposición de potasio» → «corrección de los electrolitos alterados»)', difieren.every(k => key(DB[k]) === key(D[k])) && difieren.every(k => /q-b10q02/.test(k) ? ops(DB[k]).filter((x, i) => i !== 1).join() === ops(D[k]).filter((x, i) => i !== 1).join() && key(D[k]) === 'a' : JSON.stringify(ops(DB[k])) === JSON.stringify(ops(D[k]))));
  check('F08 caso 17 queda PENDIENTE: q-b10q20 no existe ni en la base ni en HEAD (parecer 7366326528 / #818)', !head.includes('q-b10q20') && !base.includes('q-b10q20'));
  check('exactamente 8 elementos existentes con texto editado en sitio (5 toxb10 + 3 bancotox; índices intactos; toxb08 sin cambios)', cambios.length === 8, cambios);
  check('contadores del banco 357 / 322 / 35 / 16', /<span>357 preguntas<\/span>\s*<span>322 de múltiple opción<\/span>\s*<span>35 de verdadero o falso<\/span>\s*<span>16 bloques<\/span>/.test(head));
  check('texto histórico «Diecinueve preguntas construidas…» y «(19 preguntas)» del bloque 10 intactos', head.includes('<p>Diecinueve preguntas construidas sobre el contenido de la cátedra') && head.includes('Bloque 10 · Plantas tóxicas <small>(19 preguntas)</small>'));
  // (d) textos
  const sinGl = t => t.replace(/<span class="rmc-gl"[^>]*>/g, '');
  const cnt = (t, x) => t.split(x).length - 1;
  const lh = new Set(head.split('\n')); const lb = base.split('\n').filter(l => /compresa tibia|divergencia registrada/.test(l));
  check('compresas: la orientación aprobada (#766) queda IDÉNTICA: las ' + lb.length + ' líneas de la base con «compresa tibia»/«divergencia registrada» siguen byte a byte en HEAD', lb.length >= 8 && lb.every(l => lh.has(l)), lb.length);
  check('complemento de toxb08: distingue cátedra (Clase 8, diapositiva 35: agua fresca o fría) de PCDT 2025 (compresa tibia), no unifica escalas de suero y no toca q-b08q14', /Cátedra<\/b> \(Clase 8, diapositiva 35\)[^<]*<b>compresas con agua fresca o fría<\/b>/.test(head) && /Protocolo brasileño<\/b> \(PCDT 2025[^<]*<b>compresa tibia<\/b>/.test(head) && /no unifica ni corrige<\/b>/.test(head) && D['q-b08q14'] === DB['q-b08q14']);
  check('potasio: sin «reposición de potasio» incondicional ni «Sin corregir el potasio, las arritmias no responden»', !/reposición de potasio<\/b>\.<\/div>/.test(head) && !/Sin corregir el potasio, las arritmias no responden/.test(head) && /potasio según lo que se comprueba en el paciente/.test(head));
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
    check(tag + 'bloque 10: complemento visible (3 párrafos), celda de la convallaria con la conducta, sin desborde horizontal', m && m.vis && m.n === 3 && m.alto > 150 && m.celda && !m.desborda, m);
    if (nav) { await go(p, { view: 'modeblk', mode: 'preguntas', block: 'toxb10' }, 1200);
      const mp = await p.evaluate(() => ({ n: [...document.querySelectorAll('#toxb10 .quiz-item')].filter(e => e.getBoundingClientRect().height > 0).length, q: !!document.getElementById('q-b10q17') })); check(tag + 'modo Preguntas del bloque 10: 19 visibles', mp.q && mp.n === 19, mp); }
    const cl = await p.evaluate(() => { const q = document.getElementById('q-b10q17'); return { correct: q.dataset.correct, op: q.querySelectorAll('li[data-option]').length, oc: q.querySelector('li[data-option="a"]').getAttribute('onclick') }; });
    check(tag + 'app-core normaliza q-b10q17 (convallaria, existente): 4 opciones clicables, data-correct = d', cl.correct === 'd' && cl.op === 4 && cl.oc === 'checkAnswer(this)', cl);
    const bad = await clic(p, 'q-b10q17', 'a'); check(tag + 'clic REAL en incorrecta (a): respuesta visible, a marcada incorrecta y d correcta', bad.av && bad.ans && /wrong|incorrect/.test(bad.sel) && /correct/.test(bad.okc), bad);
    // bloque 08: texto de compresas visible
    if (nav) await go(p, { view: 'block', block: 'toxb08' }, 1400); else await p.evaluate(() => document.getElementById('toxb08').scrollIntoView()); await p.waitForTimeout(500);
    const c8 = await p.evaluate((C) => { const f = eval(C); const ap = document.getElementById('toxb08-complemento-compresas'); if (ap) ap.scrollIntoView({ block: 'center' }); const td = [...document.querySelectorAll('#toxb08 table td')].find(t => /compresa tibia/.test(t.textContent)); return { ap: !!ap && f(ap) && /diapositiva 35/.test(ap.textContent) && /PCDT 2025/.test(ap.textContent), td: !!td }; }, caja);
    check(tag + 'bloque 08: complemento visible (cátedra diap. 35 vs PCDT 2025) y la tabla conserva la orientación aprobada', c8.ap && c8.td, c8);
    if (nav) { await go(p, { view: 'modeblk', mode: 'flashcards', block: 'toxb10' }, 1200);
      const fc = await p.evaluate(() => ({ n: document.querySelectorAll('#toxb10 .flashcard').length, conv: [...document.querySelectorAll('#toxb10 .flashcard')].some(x => /Conducta \(cátedra\)/.test(x.textContent)) })); check(tag + 'flashcards del bloque 10 presentes con la conducta de la convallaria', fc.n > 0 && fc.conv, fc); }
    // banco general
    if (nav) await go(p, { view: 'block', block: 'bancotox' }, 1600); else await p.evaluate(() => document.getElementById('bancotox').scrollIntoView()); await p.waitForTimeout(600);
    const bk = await clic(p, 'q-b10q17-bk', 'd');
    const st = await p.evaluate(() => ({ s: document.querySelector('.rmc-bank-stats').textContent.replace(/\s+/g, ' '), desborda: document.documentElement.scrollWidth > innerWidth + 2 }));
    check(tag + 'banco general: espejo de q-b10q17 responde (clic REAL en d = correcta), contadores 357/322, sin desborde', bk.av && /correct/.test(bk.sel) && /357 preguntas/.test(st.s) && /322 de múltiple opción/.test(st.s) && !st.desborda, [bk, st]);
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

  /* ============ PARTE 3 · PRESERVACIÓN EFECTIVA DE MARCAS EN LOS ELEMENTOS EDITADOS ============
     Fase A: la materia se sirve con el HTML de la BASE (ruta interceptada) y se crean, con el motor real, trazos de lápiz y grifos sobre CADA elemento editado.
     Fase B: se quita la interceptación y se recarga con el HTML NUEVO (misma pestaña; Supabase simulado en sessionStorage, sin datos de alumnos).
     Se exige: cada trazo vuelve una vez, con el MISMO anchor, sobre el elemento editado (texto nuevo), visible y pegado (|dx|≤4); cada grifo sobre texto no editado del elemento vuelve. */
  {
    const edit = []; // [sec, idx] de los elementos con texto editado
    for (const id of b.sectionIds) { const x = b.secs[id], y = h.secs[id]; for (let i = 0; i < x.length; i++) if (x[i][2] !== y[i][2]) edit.push([id, i]); }
    check('parte 3: 8 elementos editados (toxb10: 5 · bancotox: 3)', edit.length === 8 && edit.filter(e => e[0] === 'toxb10').length === 5, edit);
    const r = await L2.abrir(br, urlBase, mat, { w: 1440, h: 900, modo: 'nav', corr: true, touch: false, extra: '&persist=1', initScript: '(() => { window.__penPts = []; })();' });
    const p = r.page;
    const recargar = async (view) => { await p.reload(); await p.waitForFunction('window.__ready===true', { timeout: 120000 }); await p.waitForTimeout(900); await go(p, view, 2200); };
    await p.route(/\/m\/toxicologia\.html/, rt => rt.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: base }));
    await recargar({ view: 'block', block: 'toxb10' });
    const firmaBase = await p.evaluate(() => document.getElementById('toxb10').textContent.length);
    check('parte 3: fase A sirve la BASE (sin el complemento del bloque 10)', await p.evaluate(() => !document.getElementById('toxb10-complemento-convallaria')), firmaBase);
    const cdp = await r.ctx.newCDPSession(p), pen = (type, x, y, e) => cdp.send('Input.dispatchMouseEvent', Object.assign({ type, x, y, pointerType: 'pen' }, e));
    const elem = (sec, ix) => `(() => { const e = [...document.getElementById('${sec}').querySelectorAll('p,li,h2,h3,h4,h5,table,figure,blockquote')].filter(n => !n.closest('[data-rm-ui]'))[${ix}]; return e; })()`;
    const rect = (sec, ix) => p.evaluate(`(() => { const e = ${elem(sec, ix)}; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; })()`);
    const rutas = () => p.evaluate(() => [...document.querySelectorAll('#rm2-ink path[data-ink]')].map(q => ({ id: q.getAttribute('data-ink'), a: q.closest('svg').getAttribute('data-anchor') })));
    const grifos = (sec, ix) => p.evaluate(`(() => { const e = ${elem(sec, ix)}; return e ? e.querySelectorAll('.rm-hl').length : -1; })()`);
    // calibración CDP → cliente
    await p.evaluate(() => window.RMToolsV2.escolherFerramenta('pen')); await p.waitForTimeout(300);
    await p.evaluate(() => { window.__cal = []; window.__calF = e => { if (e.pointerType === 'pen') window.__cal.push([e.clientX, e.clientY]); }; document.addEventListener('pointermove', window.__calF, true); });
    await pen('mouseMoved', 100, 100, { buttons: 0 }); await p.waitForTimeout(60); await pen('mouseMoved', 300, 260, { buttons: 0 }); await p.waitForTimeout(60);
    const cal = await p.evaluate(() => { document.removeEventListener('pointermove', window.__calF, true); return window.__cal.slice(-2); });
    const ax = (cal[1][0] - cal[0][0]) / 200, bx = cal[0][0] - ax * 100, ay = (cal[1][1] - cal[0][1]) / 160, by = cal[0][1] - ay * 100, f = (x, y) => [(x - bx) / ax, (y - by) / ay];
    const trazo = async (sec, ix) => {
      const g = await rect(sec, ix); await p.waitForTimeout(450); const antes = await rutas();
      const y0 = g.y + Math.min(14, g.h / 3), w = Math.min(10, g.h / 3), pts = Array.from({ length: 20 }, (_, i) => [g.x + 24 + Math.min(g.w - 48, 150) * i / 19, y0 + (i % 2 ? w : 0)]).map(q => f(q[0], q[1]));
      await pen('mouseMoved', pts[0][0], pts[0][1], { buttons: 0 }); await pen('mousePressed', pts[0][0], pts[0][1], { button: 'left', buttons: 1, clickCount: 1, force: .5 });
      for (const q of pts.slice(1)) { await pen('mouseMoved', q[0], q[1], { button: 'left', buttons: 1, force: .5 }); await p.waitForTimeout(4); }
      await pen('mouseReleased', pts[pts.length - 1][0], pts[pts.length - 1][1], { button: 'left', buttons: 0, clickCount: 1 }); await p.waitForTimeout(550);
      const dep = await rutas(), ids = new Set(antes.map(x => x.id)); return dep.filter(x => !ids.has(x.id));
    };
    const resaltar = async (sec, ix) => {   // grifo con el marcador sobre el INICIO del elemento (texto no editado)
      const g = await rect(sec, ix); await p.waitForTimeout(450); const y0 = g.y + 12;
      await p.mouse.move(g.x + 6, y0); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(g.x + 6 + Math.min(120, g.w - 12) * i / 8, y0); await p.waitForTimeout(12); } await p.mouse.up(); await p.waitForTimeout(800);
    };
    const A = {};   // clave 'sec>ix' → { trazos:[anchor], grifos:n }
    const ordenar = [['toxb10', 'block'], ['bancotox', 'block']];
    for (const [sec] of ordenar) {
      await go(p, { view: 'block', block: sec }, 1500);
      for (const [s2, ix] of edit.filter(e => e[0] === sec)) {
        const k = s2 + '>' + ix, A1 = { trazos: [], grifos: 0, alto: 0, tag: '' };
        const qid = await p.evaluate(`(() => { const e = ${elem(s2, ix)}; const q = e.closest('.quiz-item'); return q && e.closest('.answer') ? q.id : null; })()`);
        if (qid) { await p.evaluate(() => window.RMToolsV2.escolherFerramenta('none')); await p.waitForTimeout(250); await clic(p, qid, 'a'); }                                  // clic REAL: la explicación es visible para marcarla
        const dim = await rect(s2, ix); A1.alto = Math.round(dim.h); A1.tag = await p.evaluate(`${elem(s2, ix)}.tagName`);
        await p.evaluate(() => window.RMToolsV2.escolherFerramenta('none')); await p.waitForTimeout(200); await p.evaluate(() => window.RMToolsV2.escolherFerramenta('pen')); await p.waitForTimeout(250);
        const t = await trazo(s2, ix); A1.trazos = t.map(x => x.a);
        if (A1.tag === 'P') { await p.evaluate(() => window.RMToolsV2.escolherFerramenta('none')); await p.waitForTimeout(200); await p.evaluate(() => window.RMToolsV2.escolherFerramenta('highlight')); await p.waitForTimeout(350); await resaltar(s2, ix); A1.grifos = await grifos(s2, ix); }
        A[k] = A1;
      }
    }
    // El motor decide el anclaje (SUB_MIN_H = 36: un elemento más bajo no recibe índice y el trazo se ancla a la SECCIÓN). Se registra el anclaje REAL de cada trazo.
    const anclasA = {}; for (const v of Object.values(A)) for (const a of v.trazos) anclasA[a] = (anclasA[a] || 0) + 1;
    const creados = edit.filter(e => A[e[0] + '>' + e[1]].trazos.length === 1).length;
    const conIndice = Object.keys(anclasA).filter(a => a.includes('>'));
    check('parte 3 · fase A: un trazo real por cada uno de los 8 elementos editados; al menos 5 quedan anclados a un ÍNDICE (los más bajos de 36 px, a la sección)', creados === 8 && conIndice.length >= 5, { anclasA, detalle: Object.fromEntries(Object.entries(A).map(([k, v]) => [k, [v.tag, v.alto, v.trazos]])) });
    const pEd = edit.filter(e => A[e[0] + '>' + e[1]].tag === 'P');
    check('parte 3 · fase A: grifo real sobre el inicio (texto NO editado) de cada párrafo editado (' + pEd.length + ')', pEd.length === 5 && pEd.every(e => A[e[0] + '>' + e[1]].grifos > 0), Object.fromEntries(Object.entries(A).map(([k, v]) => [k, v.grifos])));
    await p.unroute(/\/m\/toxicologia\.html/);
    await recargar({ view: 'block', block: 'toxb10' });
    check('parte 3 · fase B sirve el HTML NUEVO (con complemento)', await p.evaluate(() => !!document.getElementById('toxb10-complemento-convallaria')));
    const anclaB = (a) => p.evaluate(a2 => { const sv = document.querySelector(`#rm2-ink svg[data-anchor="${a2}"]`); const [sid, ix] = a2.split('>'); const el = [...document.getElementById(sid).querySelectorAll('p,li,h2,h3,h4,h5,table,figure,blockquote')].filter(n => !n.closest('[data-rm-ui]'))[+ix]; if (!sv || !el) return null; const r1 = sv.getBoundingClientRect(), r2 = el.getBoundingClientRect(); return { dx: Math.round(r1.left - r2.left), disp: getComputedStyle(sv).display, nuevo: /corrección|Hidratación, electrolitos|según lo que se comprueba/.test(el.textContent) || el.tagName === 'LI' }; }, a);
    const res = { trazos: {}, grifos: {} };
    for (const [sec] of ordenar) {
      await go(p, { view: 'block', block: sec }, 1800);
      const rr = await rutas();
      for (const a of Object.keys(anclasA).filter(x => x.split('>')[0] === sec)) {
        const an = a.includes('>') ? await anclaB(a) : null;
        res.trazos[a] = { antes: anclasA[a], despues: rr.filter(x => x.a === a).length, dx: an && an.dx, vis: an ? an.disp !== 'none' : null };
      }
      for (const [s2, ix] of edit.filter(e => e[0] === sec)) res.grifos[s2 + '>' + ix] = await grifos(s2, ix);
    }
    check('parte 3 · fase B (HTML nuevo): todos los trazos vuelven (mismo anchor y mismo número); los anclados a índice quedan visibles y pegados (|dx|≤4)', Object.values(res.trazos).every(q => q.antes === q.despues && (q.dx === null || (Math.abs(q.dx) <= 4 && q.vis))), res.trazos);
    check('parte 3 · fase B: los grifos de los ' + pEd.length + ' párrafos editados vuelven (mismo número, sobre texto no editado)', pEd.every(([s2, ix]) => res.grifos[s2 + '>' + ix] === A[s2 + '>' + ix].grifos), res.grifos);
    await r.ctx.close();
  }
  srv.close(); await br.close();
  console.log(`${ok}/${ok + fail} verificaciones`); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
