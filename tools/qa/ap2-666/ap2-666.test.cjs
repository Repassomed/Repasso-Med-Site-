/* Anatomía Patológica II (teórica) · #666 · ítems de la Retroalimentación P2 que estaban sin gabarito (C12, E12, E13, E17, F15, F17) · SOMENTE LEITURA.
   Prueba: (1) nada se perdió: quitados los tramos marcados (<!-- ap2-666:begin … :end -->) y normalizadas las cifras declaradas, el archivo es idéntico a la main (byte a byte);
   (2) las 4 preguntas nuevas (E12 b04, F17 b05, F15 b06, E13 b07): espejo bloque = banco, al final del tramo, rótulo «Basada en preguntas de examen», estructura, letra esperada, respuesta = alternativa, correcta no es la más larga, sin pistas visuales, sin enunciado repetido;
   (3) cifras declaradas = reales (264 / 204 / 60; tramos 42,33,29,34,31,30,48,17);
   (4) gabarito sin patrón previsible sobre TODAS las MCQ de los bloques (8-A.7);
   (5) el resumen ya enseña lo que cada pregunta cobra (8-A.2), incluidos los 5 complementos marcados;
   (6) C12 y E17 NO entran (duplicata semántica): ningún enunciado nuevo de células estrelladas ni de caso de Crohn;
   (7) navegador: «Ver respuesta» real en las 8 copias.
   Uso: NODE_PATH=$(npm root -g) node tools/qa/ap2-666/ap2-666.test.cjs [--main origin/main] */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const arg = (k, d) => (process.argv.indexOf(k) > 0 ? process.argv[process.argv.indexOf(k) + 1] : d);
const REPO = path.resolve(__dirname, '../../..'), REL = 'Repasso-Med-Site--main/Atual - Copia/';
const F = REL + 'netlify/functions/materias-privadas/anatomia-patologica-ii.html';
const raw = fs.readFileSync(path.join(REPO, F), 'utf8');
const mainRaw = cp.execFileSync('git', ['show', arg('--main', 'origin/main') + ':' + F], { cwd: REPO, maxBuffer: 1 << 28 }).toString();
let n = 0, ko = 0; const ok = (c, m, d) => { n++; if (c) console.log('  ✓ ' + m); else { ko++; console.log('  ✗ FALLA: ' + m + (d !== undefined ? ' → ' + JSON.stringify(d).slice(0, 500) : '')); } };
const txt = s => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const norm = s => txt(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const ITEM = /<div class="quiz-item"[^>]*>\n[\s\S]*?\n<\/div>\n<\/div>\n/g;
const MARK = /<!-- ap2-666:begin preguntas -->\n([\s\S]*?)<!-- ap2-666:end -->\n/g;
const MARKR = / *<!-- ap2-666:begin resumen -->[\s\S]*?<!-- ap2-666:end -->\n/g;
const parse = p => ({ raw: p, tag: txt((/<span class="quiz-tag[^>]*>([\s\S]*?)<\/span>/.exec(p) || [, ''])[1]), tagCls: (/<span class="(quiz-tag[^"]*)"/.exec(p) || [, ''])[1], qraw: (/<p class="quiz-question">([\s\S]*?)<\/p>/.exec(p) || [, ''])[1], q: txt((/<p class="quiz-question">([\s\S]*?)<\/p>/.exec(p) || [, ''])[1].replace(/<span class="quiz-tag[^>]*>[\s\S]*?<\/span>/, '')), strong: txt((/<strong>([\s\S]*?)<\/strong>/.exec(p) || [, ''])[1]), reveal: /class="reveal-btn" onclick="toggleAnswer\(this\)"/.test(p), ans: /<div class="answer">/.test(p), opts: [...p.matchAll(/<li>([a-d])\) ([\s\S]*?)<\/li>/g)].map(x => [x[1], txt(x[2])]), ul: (/<ul class="options">([\s\S]*?)<\/ul>/.exec(p) || [, ''])[1] });
const sec = (t, id) => { const i = t.indexOf('id="' + id + '"'); if (i < 0) return ''; const a = t.lastIndexOf('<section', i), b = t.indexOf('</section>', a); return t.slice(a, b); };
const secIds = t => [...t.matchAll(/<section class="container" id="([^"]+)"/g)].map(m => m[1]);
const bankAt = raw.indexOf('id="bancoap2"');
/* las 4 nuevas, en orden del documento; clave y fuente de la clave */
const NEW = [
  { id: 'E12', blk: 'ap2b04', key: 'b', src: 'gabarito manuscrito Turma E Fila 1, ítem 12 (docente)', ens: ['ulcera infiltrante', 'via hematica', 'via linfatica', 'peritoneo', 'pierden la cohesion'] },
  { id: 'F17', blk: 'ap2b05', key: 'b', src: 'literatura + Clase 5 (sin clave de la docente)', ens: ['colangitis esclerosante primaria', 'perforacion', 'megacolon toxico', 'mas grave con la mas probable', 'fistula, estenosis, absceso']  },
  { id: 'F15', blk: 'ap2b06', key: 'c', src: 'literatura + Clase 6 (sin clave de la docente)', ens: ['adenoma convencional', 'velloso', 'focos de invasion', 'colon derecho', 'lesion anular', 'antes de los 30 anos'] },
  { id: 'E13', blk: 'ap2b07', key: 'c', src: 'gabarito manuscrito Turma E Fila 1, ítem 13 (docente)', ens: ['tipos i y iii', 'tgf-β', 'no se cronifica', 'alcoholismo cronico', 'cinco parametros del child-pugh', 'varices esofagicas'] }
];
const strip = h => h.replace(MARK, '').replace(MARKR, '');
const unc = h => h.replace(/<span>\d+ preguntas<\/span><span>\d+ basadas en preguntas de examen<\/span><span>\d+ variantes<\/span>/, '<span>STATS</span>').replace(/<small>\(\d+ preguntas\)<\/small>/g, '<small>(N)</small>');
console.log('\n▸ 1 · nada se perdió');
{
  ok(unc(strip(raw)) === unc(mainRaw), 'quitados los tramos marcados y normalizadas las cifras declaradas, el archivo es idéntico a la main (byte a byte)');
  ok(secIds(raw).join() === secIds(mainRaw).join(), 'ids de sección iguales y en el mismo orden');
  const qs = h => [...h.matchAll(ITEM)].map(m => m[0]); const cur = new Set(qs(raw)); const lost = qs(mainRaw).filter(x => !cur.has(x)); ok(qs(mainRaw).length === 520 && !lost.length, 'las 520 copias de las 260 preguntas existentes (bloque + banco) siguen idénticas, byte a byte', lost.length);
  const fr = t => [...t.matchAll(/<div class="flashcard">[\s\S]*?<\/div><\/div>/g)].map(m => m[0]); ok(fr(raw).length === fr(mainRaw).length && fr(mainRaw).every(x => fr(raw).includes(x)), `flashcards intactas (${fr(raw).length})`);
  const img = t => [...t.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m => m[1]).sort().join('|'); ok(img(raw) === img(mainRaw), 'imágenes: mismo conjunto de src');
  ok((raw.match(/<svg[\s>]/g) || []).length === (mainRaw.match(/<svg[\s>]/g) || []).length, 'SVG: misma cantidad');
  const ids = [...raw.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]); ok(new Set(ids).size === ids.length && [...mainRaw.matchAll(/\bid="([^"]+)"/g)].every(m => ids.includes(m[1])), 'ningún id duplicado ni perdido');
  const g = (raw.match(/<!-- ap2-666:begin/g) || []).length, e = (raw.match(/<!-- ap2-666:end -->/g) || []).length; ok(g === e && g === 13, `marcadores balanceados (${g}/${e}): 4 tramos en bloques + 4 en banco + 5 complementos de resumen`, [g, e]);
  ok(!/data-guard-previous-stem-sha1/.test(raw), 'sin puentes de renombre (no se sustituyó ni renombró ninguna pregunta)');
}
console.log('\n▸ 2 · las 4 preguntas nuevas (bloque + banco)');
const ins = [...raw.matchAll(MARK)].map(m => ({ at: m.index, its: [...m[1].matchAll(ITEM)].map(x => x[0]) }));
const blk = ins.filter(x => x.at < bankAt), bnk = ins.filter(x => x.at > bankAt);
const P = blk.flatMap(x => x.its).map(parse);
const L = x => /^([a-d])\)/.exec(x.strong)[1];
{
  ok(blk.map(x => x.its.length).join() === '1,1,1,1' && bnk.map(x => x.its.length).join() === '1,1,1,1', 'tramos en orden del documento (E12, F17, F15, E13): bloque y banco', [blk.map(x => x.its.length).join(), bnk.map(x => x.its.length).join()]);
  ok(blk.flatMap(x => x.its).join('') === bnk.flatMap(x => x.its).join(''), 'bloque y banco idénticos, byte a byte (espejo, 0 divergencias)');
  ok(P.length === 4 && P.every(x => x.tag === 'Basada en preguntas de examen' && x.tagCls === 'quiz-tag oficial'), 'las 4 rotuladas «Basada en preguntas de examen» (nunca «Pregunta oficial»)');
  ok(P.every(x => x.reveal && x.ans && x.strong), 'todas con «Ver respuesta» (toggleAnswer), bloque de respuesta y respuesta destacada');
  ok(P.every(x => x.opts.length === 4 && new Set(x.opts.map(o => o[1])).size === 4), '4 opciones múltiples con 4 alternativas distintas');
  ok(P.every((x, i) => L(x) === NEW[i].key && x.opts.find(o => o[0] === L(x))[1] === x.strong.slice(3)), 'respuesta destacada = alternativa y letra esperada (b, b, c, c)', P.map(L).join(''));
  ok(P.every(x => x.opts.find(o => o[0] === L(x))[1].length < Math.max(...x.opts.map(o => o[1].length))), 'la correcta no es la alternativa más larga en ninguna');
  ok(!P.some(x => /<(b|strong|i|em|u|mark|font)\b|style=/i.test(x.qraw.replace(/<span class="quiz-tag[^>]*>[^<]*<\/span>/g, '')) || /<(b|strong|i|em|u|mark|span|font)\b|style=|\sclass=/i.test(x.ul)), 'sin negrita ni resaltado en enunciados ni opciones (sin pistas visuales)');
  const viejos = new Set([...mainRaw.matchAll(ITEM)].map(m => norm(parse(m[0]).q))); ok(P.every(x => !viejos.has(norm(x.q))) && new Set(P.map(x => norm(x.q))).size === 4, 'ningún enunciado repite uno existente ni otro nuevo');
  ok(P.every(x => !/profesor|docente|la cátedra cobra|cobra en el examen|gabarito/i.test(x.raw)), 'sin referencia a profesor, gabarito ni estrategia de examen');
  /* lugar: al final del tramo del bloque (antes de las flashcards) y del tramo del banco */
  const bad = [];
  NEW.forEach((f, i) => {
    const s = sec(raw, f.blk); const its = [...s.matchAll(ITEM)].map(x => x[0]); if (its[its.length - 1] !== blk[i].its[0]) bad.push(['bloque', f.id]);
    const h = raw.indexOf('<h3 class="ap2-bank-sub">Bloque ' + f.blk.slice(-2) + ' ·', bankAt), to = raw.indexOf('<h3 class="ap2-bank-sub">', h + 10); const itb = [...raw.slice(h, to).matchAll(ITEM)].map(x => x[0]); if (itb[itb.length - 1] !== bnk[i].its[0]) bad.push(['banco', f.id]);
  });
  ok(!bad.length, 'cada nueva es la última pregunta de su tramo (bloque y banco): no desplaza ninguna existente', bad);
  const t = P.map(x => norm(x.raw));
  ok(/difuso/.test(t[0]) && /ulcera infiltrante/.test(t[0]) && /via hematica/.test(t[0]) && /linfatica/.test(t[0]), 'E12: difuso → úlcera infiltrante; la vía hemática es más propia del intestinal');
  ok(/colitis ulcerosa/.test(t[1]) && /colangitis esclerosante primaria/.test(t[1]) && /megacolon toxico/.test(t[1]) && /mas grave con la mas probable/.test(t[1]), 'F17: colitis ulcerosa → CEP más probable que la perforación (consecuencia del megacolon tóxico)');
  ok(/colon descendente/.test(t[2]) && /apc/.test(t[2]) && /adenoma convencional/.test(t[2]) && /colon derecho/.test(t[2]) && /no define por si sola/.test(t[2]), 'F15: lesión anular del colon izquierdo → vía APC desde adenoma convencional (velloso); el sésil serrado predomina a la derecha; matiz de que la localización no define la vía');
  ok(/tipos i y iii/.test(t[3]) && /factor de crecimiento transformante/.test(t[3]) && /hepatitis a no se cronifica/.test(t[3]) && /no forman parte de esa puntuacion/.test(t[3]), 'E13: colágeno I y III + TGF-β; hepatitis A no cronifica; várices fuera del Child-Pugh');
}
console.log('\n▸ 3 · cifras declaradas = reales');
{
  const bk = sec(raw, 'bancoap2'), real = (raw.slice(0, bankAt).match(/class="quiz-item"/g) || []).length, realB = (bk.match(/class="quiz-item"/g) || []).length; ok(real === 264 && realB === 264, 'preguntas reales: 264 en los bloques y 264 en el banco (260 + 4; ninguna sustituida ni retirada)', [real, realB]);
  const ex = (bk.match(/<span class="quiz-tag oficial[^"]*">/g) || []).length, va = (bk.match(/<span class="quiz-tag variante[^"]*">/g) || []).length;
  const st = /<span>(\d+) preguntas<\/span><span>(\d+) basadas en preguntas de examen<\/span><span>(\d+) variantes<\/span>/.exec(raw); ok(st && +st[1] === 264 && +st[2] === ex && +st[3] === va && ex === 204 && va === 60, `estadísticas declaradas = reales: ${st && st.slice(1).join(' · ')} (examen ${ex}, variantes ${va})`);
  const subs = [...bk.matchAll(/Bloque (\d+) · [^<]*<small>\((\d+) preguntas\)<\/small>/g)].map(m => +m[2]); const reales = bk.split('<h3 class="ap2-bank-sub">').slice(1, 9).map(s => (s.match(/class="quiz-item"/g) || []).length);
  ok(subs.join() === reales.join() && subs.join() === '42,33,29,34,31,30,48,17', 'cada tramo del banco declara su número real', [subs.join(), reales.join()]);
  const por = [1, 2, 3, 4, 5, 6, 7, 8].map(k => (sec(raw, 'ap2b0' + k).match(/class="quiz-item"/g) || []).length); ok(por.join() === subs.join(), 'bloque = banco por tramo', por.join());
  const exb = [1, 2, 3, 4, 5, 6, 7, 8].map(k => (sec(raw, 'ap2b0' + k).match(/<span class="quiz-tag oficial/g) || []).length); ok(exb.join() === '39,25,26,31,27,27,29,0' && exb.reduce((a, b) => a + b, 0) === 204, `basadas en examen por bloque: ${exb.join(', ')} (suma ${exb.reduce((a, b) => a + b, 0)})`);
}
console.log('\n▸ 4 · gabarito sin patrón previsible (8-A.7) sobre TODAS las MCQ de los bloques');
{
  const seqOf = t => { const q = []; for (const m of t.slice(0, t.indexOf('id="bancoap2"')).matchAll(ITEM)) { const p = parse(m[0]); if (p.opts.length) q.push(L(p)); } return q.join(''); };
  const s = seqOf(raw), base = seqOf(mainRaw); const cnt = { a: 0, b: 0, c: 0, d: 0 }; [...s].forEach(l => cnt[l]++);
  const runMax = x => { let r = 1, m = 1; for (let i = 1; i < x.length; i++) { r = x[i] === x[i - 1] ? r + 1 : 1; m = Math.max(m, r); } return m; };
  const cycMax = x => { let c = 0; for (let per = 2; per <= 4; per++) { let r = 0; for (let i = per; i < x.length; i++) { r = x[i] === x[i - per] ? r + 1 : 0; c = Math.max(c, r + per); } } return c; };
  const gram = (x, g) => (x.match(new RegExp(g, 'g')) || []).length; const E = s.length / 4; const chi = Object.values(cnt).reduce((a, v) => a + (v - E) ** 2 / E, 0);
  console.log(`  · ${s.length} MCQ de los bloques; A/B/C/D = ${cnt.a}/${cnt.b}/${cnt.c}/${cnt.d}; χ² = ${chi.toFixed(1)}; corrida máx. misma letra = ${runMax(s)} (main ${runMax(base)}); periódica = ${cycMax(s)} (main ${cycMax(base)})`);
  ok(gram(s, 'abcd') <= gram(base, 'abcd') && gram(s, 'dcba') <= gram(base, 'dcba'), 'las nuevas no crean ningún «abcd» ni «dcba» adicional');
  ok(runMax(s) <= Math.max(runMax(base), 4), `la mayor corrida de una misma letra no aumenta (${runMax(s)} vs ${runMax(base)})`);
  ok(cycMax(s) <= cycMax(base), `la corrida periódica máxima no aumenta (${cycMax(s)} vs ${cycMax(base)})`);
}
console.log('\n▸ 5 · el resumen ya enseña lo que cada pregunta cobra (Lei 8-A.2)');
{
  for (const f of NEW) {
    const s = sec(raw, f.blk); const T = norm(s.slice(0, s.indexOf('<div class="quiz-section"')));
    const falta = f.ens.map(t => norm(t)).filter(t => !T.includes(t)); ok(!falta.length, `${f.id} (${f.src}) en ${f.blk}: ${f.ens.length} términos clave presentes en la enseñanza (fuera de las preguntas)`, falta);
  }
  const R = [...raw.matchAll(/<!-- ap2-666:begin resumen -->([\s\S]*?)<!-- ap2-666:end -->/g)].map(m => m[1]);
  ok(R.length === 5 && R.every(x => /^<div class="ap2-compl"[^>]*><b>Complemento/.test(x) && !/profesor|docente|gabarito|examen/i.test(x)), '5 complementos de resumen rotulados «Complemento», sin mencionar docente, gabarito ni examen');
  ok(R.every(r => raw.indexOf(r) < bankAt), 'los complementos están en los bloques (no en el banco)');
}
console.log('\n▸ 6 · C12 y E17 NO entran (duplicata semántica de 07.31 y 05.30)');
{
  const t = P.map(x => norm(x.q)).join(' | ');
  ok(!/estrellad/.test(t) && !/36 anos/.test(t), 'ninguna pregunta nueva sobre la célula estrellada (C12) ni sobre el caso de Crohn de 36 años (E17)');
  const all = [...raw.matchAll(ITEM)].map(m => parse(m[0]));
  ok(all.some(x => /célula principal responsable del depósito de cicatriz/.test(x.q) && /miofibroblasto/.test(x.strong)), 'sigue la cubridora de C12: célula estrellada que se activa y se transforma en miofibroblasto');
  ok(all.some(x => /36 años/.test(x.q) && /Enfermedad de Crohn/.test(x.strong) && /fístulas/.test(x.strong)), 'sigue la cubridora de E17: caso de Crohn → complicación (estenosis o fístulas)');
}
console.log('\n▸ 7 · navegador: «Ver respuesta» real en las copias nuevas');
(async () => {
  const { chromium } = require('playwright');
  const core = fs.readFileSync(path.join(REPO, REL + 'assets/app-core.js'), 'utf8');
  const fn = (nm) => { const i = core.indexOf('function ' + nm); let d = 0, j = core.indexOf('{', i); for (let k = j; k < core.length; k++) { if (core[k] === '{') d++; else if (core[k] === '}') { d--; if (!d) return core.slice(i, k + 1); } } };
  const toggle = fn('toggleAnswer');
  const items = ins.flatMap(x => x.its);
  const br = await chromium.launch(), pg = await br.newPage(); await pg.setContent('<body></body>'); await pg.addScriptTag({ content: toggle + ';window.toggleAnswer=toggleAnswer;' });
  let good = 0; const bad = [];
  for (const it of items) { await pg.evaluate(h => { document.body.innerHTML = h; }, it); const r = await pg.evaluate(() => { const b = document.querySelector('.reveal-btn'), a = document.querySelector('.answer'); const before = getComputedStyle(a).display; b.click(); return a.classList.contains('show') || getComputedStyle(a).display !== before; }); if (r) good++; else bad.push(it.slice(0, 80)); }
  ok(good === items.length && items.length === 8, `toggleAnswer abre la respuesta en ${good}/${items.length}`, bad);
  await br.close();
  console.log(`\nap2-666: ${n - ko}/${n}${ko ? ' — ' + ko + ' FALLAS' : ' OK'}`); process.exit(ko ? 1 : 0);
})();
