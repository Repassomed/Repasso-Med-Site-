/* Anatomía Patológica II (teórica) · P1 «Turma D» + «todas las pruebas P1 chacha» (Turmas D, E, F, H y sin rótulo) cruzadas con el banco · SOMENTE LEITURA.
   Prueba: (1) nada se perdió: quitados los 7 tramos marcados (<!-- ap2t-p1-1202:begin … :end -->) y normalizadas las 4 cifras declaradas, el archivo es idéntico a la main (byte a byte);
   (2) las 7 preguntas nuevas: espejo bloque = banco, mismo lugar (después de la pregunta ancla), rótulo «Basada en preguntas de examen», estructura, respuesta = alternativa, correcta no es la más larga, sin pistas visuales, sin enunciado repetido;
   (3) cifras declaradas = reales (259 / 199 / 60; tramos 40,33,30,33,30,29,47,17);
   (4) gabarito sin patrón previsible sobre TODAS las MCQ de la materia (8-A.7);
   (5) el resumen ya enseña lo que cada pregunta cobra (8-A.2);
   (6) navegador: «Ver respuesta» real en las 14 copias.
   Uso: NODE_PATH=$(npm root -g) node tools/qa/ap2t-p1-1202/ap2t-p1.test.cjs [--main origin/main] */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const arg = (k, d) => (process.argv.indexOf(k) > 0 ? process.argv[process.argv.indexOf(k) + 1] : d);
const REPO = path.resolve(__dirname, '../../..'), REL = 'Repasso-Med-Site--main/Atual - Copia/';
const F = REL + 'netlify/functions/materias-privadas/anatomia-patologica-ii.html';
const raw = fs.readFileSync(path.join(REPO, F), 'utf8');
const BRIDGE = / data-guard-previous-stem-sha1="[0-9a-f]{40}"/g; /* los 8 puentes de renombre de la #732 (4 sustituidas × bloque y banco) ya cumplieron su función: esta PR los retira (pendiente 4 de la #732) */
const mainRaw0 = cp.execFileSync('git', ['show', arg('--main', 'origin/main') + ':' + F], { cwd: REPO, maxBuffer: 1 << 28 }).toString();
const mainRaw = mainRaw0.replace(BRIDGE, '');
let n = 0, ko = 0; const ok = (c, m, d) => { n++; if (c) console.log('  ✓ ' + m); else { ko++; console.log('  ✗ FALLA: ' + m + (d !== undefined ? ' → ' + JSON.stringify(d).slice(0, 500) : '')); } };
const txt = s => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const norm = s => txt(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const ITEM = /<div class="quiz-item"[^>]*>\n[\s\S]*?\n<\/div>\n<\/div>\n/g;
const MARK = /<!-- ap2t-p1-1202:begin preguntas -->\n([\s\S]*?)<!-- ap2t-p1-1202:end -->\n/g;
const parse = p => ({ raw: p, tag: txt((/<span class="quiz-tag[^>]*>([\s\S]*?)<\/span>/.exec(p) || [, ''])[1]), tagCls: (/<span class="(quiz-tag[^"]*)"/.exec(p) || [, ''])[1], qraw: (/<p class="quiz-question">([\s\S]*?)<\/p>/.exec(p) || [, ''])[1], q: txt((/<p class="quiz-question">([\s\S]*?)<\/p>/.exec(p) || [, ''])[1].replace(/<span class="quiz-tag[^>]*>[\s\S]*?<\/span>/, '')), strong: txt((/<strong>([\s\S]*?)<\/strong>/.exec(p) || [, ''])[1]), reveal: /class="reveal-btn" onclick="toggleAnswer\(this\)"/.test(p), ans: /<div class="answer">/.test(p), opts: [...p.matchAll(/<li>([a-d])\) ([\s\S]*?)<\/li>/g)].map(x => [x[1], txt(x[2])]), ul: (/<ul class="options">([\s\S]*?)<\/ul>/.exec(p) || [, ''])[1] });
const sec = (t, id) => { const i = t.indexOf('id="' + id + '"'); if (i < 0) return ''; const a = t.lastIndexOf('<section', i), b = t.indexOf('</section>', a); return t.slice(a, b); };
const secIds = t => [...t.matchAll(/<section class="container" id="([^"]+)"/g)].map(m => m[1]);
const bankAt = raw.indexOf('id="bancoap2"');
/* las 7 nuevas: ancla (pregunta existente que las precede), letra correcta esperada, y términos que deben estar en la ENSEÑANZA del bloque */
const NEW = [
  { id: 'N1', blk: 'ap2b01', anchor: '¿Por qué la eritroplasia oral se considera más grave que la leucoplasia?', key: 'd', src: 'Turma D 11 / chacha p1 ítem 6', ens: ['roja, aterciopelada', 'displasia severa', 'carcinoma in situ'] },
  { id: 'N2', blk: 'ap2b01', anchor: '¿Cuál es la característica histológica más llamativa del adenoma pleomorfo?', key: 'a', src: 'chacha Turma F 7', ens: ['encapsulado', 'areas azuladas de estroma condroide', 'mixoide o condroide', 'carece de capsula'] },
  { id: 'N3', blk: 'ap2b02', anchor: '¿Qué hallazgo microscópico caracteriza al esófago de Barrett?', key: 'c', src: 'chacha Turma E 7', ens: ['lenguetas de mucosa roja aterciopelada', 'desde la union gastroesofagica', 'segmento largo'] },
  { id: 'N5', blk: 'ap2b03', anchor: 'Un hombre de 48 años con uso crónico de AINE', key: 'd', src: 'Turma D 16', ens: ['bordes sobreelevados e indurados', 'pliegues rugosos radiantes'] },
  { id: 'N6', blk: 'ap2b03', anchor: null, key: 'b', src: 'chacha Turma H 12', ens: ['toda úlcera gástrica debe biopsiarse'.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(), 'curvatura menor', 'solitario'] },
  { id: 'N4', blk: 'ap2b03', anchor: 'Una mujer de 55 años consulta por cansancio progresivo', key: 'b', src: 'Turma D 14 / chacha Turma H 9C', ens: ['hipoclorhidria', 'gastrina', 'pepsinogeno i', 'celulas g'] },
  { id: 'N7', blk: 'ap2b03', anchor: '¿Cuál es la localización característica de la úlcera de Curling?', key: 'b', src: 'Turma D 18', ens: ['shock, sepsis o traumatismos graves', 'curling', 'cushing'] }
];
const strip = h => h.replace(MARK, '');
const unc = h => h.replace(/<span>\d+ preguntas<\/span><span>\d+ basadas en preguntas de examen<\/span><span>\d+ variantes<\/span>/, '<span>STATS</span>').replace(/<small>\(\d+ preguntas\)<\/small>/g, '<small>(N)</small>');
console.log('\n▸ 1 · nada se perdió');
{
  ok(unc(strip(raw)) === unc(mainRaw), 'quitados los tramos marcados, los 8 puentes de renombre de la #732 y normalizadas las cifras declaradas, el archivo es idéntico a la main (byte a byte)');
  ok((mainRaw0.match(BRIDGE) || []).length === 8 && !BRIDGE.test(raw), 'se retiran los 8 data-guard-previous-stem-sha1 de la #732 (el atributo no es contenido ni id: solo el puente del Guard); ninguno queda en el HTML');
  ok(secIds(raw).join() === secIds(mainRaw).join(), 'ids de sección iguales y en el mismo orden');
  const qs = h => [...h.matchAll(ITEM)].map(m => m[0]); const cur = new Set(qs(raw)); const lost = qs(mainRaw).filter(x => !cur.has(x)); ok(qs(mainRaw).length === 504 && !lost.length, 'las 504 copias de las 252 preguntas existentes (bloque + banco) siguen idénticas, byte a byte', lost.length);
  const fr = t => [...t.matchAll(/<div class="flashcard">[\s\S]*?<\/div><\/div>/g)].map(m => m[0]); ok(fr(raw).length === fr(mainRaw).length && fr(mainRaw).every(x => fr(raw).includes(x)), `flashcards intactas (${fr(raw).length})`);
  const img = t => [...t.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m => m[1]).sort().join('|'); ok(img(raw) === img(mainRaw), 'imágenes: mismo conjunto de src');
  ok((raw.match(/<svg[\s>]/g) || []).length === (mainRaw.match(/<svg[\s>]/g) || []).length, 'SVG: misma cantidad');
  const ids = [...raw.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]); ok(new Set(ids).size === ids.length && [...mainRaw.matchAll(/\bid="([^"]+)"/g)].every(m => ids.includes(m[1])), 'ningún id duplicado ni perdido');
  const g = (raw.match(/<!-- ap2t-p1-1202:begin/g) || []).length, e = (raw.match(/<!-- ap2t-p1-1202:end -->/g) || []).length; ok(g === e && g === 12, `marcadores balanceados (${g}/${e}): 6 tramos en bloques + 6 en banco (N5+N6 comparten tramo)`, [g, e]);
  ok(!/Pregunta oficial/.test(strip(raw).length ? [...raw.matchAll(MARK)].map(m => m[1]).join('') : ''), 'ninguna se presenta como «Pregunta oficial»');
}
console.log('\n▸ 2 · las 7 preguntas nuevas (bloque + banco)');
const ins = [...raw.matchAll(MARK)].map(m => ({ at: m.index, its: [...m[1].matchAll(ITEM)].map(x => x[0]) }));
const blk = ins.filter(x => x.at < bankAt), bnk = ins.filter(x => x.at > bankAt);
{
  ok(blk.map(x => x.its.length).join() === '1,1,1,2,1,1' && bnk.map(x => x.its.length).join() === '1,1,1,2,1,1', 'tramos en orden del documento (N1, N2, N3, N5+N6, N4, N7): bloque y banco', [blk.map(x => x.its.length).join(), bnk.map(x => x.its.length).join()]);
  ok(blk.flatMap(x => x.its).join('') === bnk.flatMap(x => x.its).join(''), 'bloque y banco idénticos, byte a byte (espejo, 0 divergencias)');
  const P = blk.flatMap(x => x.its).map(parse);
  ok(P.length === 7 && P.every(x => x.tag === 'Basada en preguntas de examen' && x.tagCls === 'quiz-tag oficial'), 'las 7 rotuladas «Basada en preguntas de examen»');
  ok(P.every(x => x.reveal && x.ans && x.strong), 'todas con «Ver respuesta» (toggleAnswer), bloque de respuesta y respuesta destacada');
  ok(P.every(x => x.opts.length === 4 && new Set(x.opts.map(o => o[1])).size === 4), 'las 7 son opción múltiple con 4 alternativas distintas');
  const L = x => /^([a-d])\)/.exec(x.strong)[1];
  ok(P.every((x, i) => L(x) === NEW[i].key && x.opts.find(o => o[0] === L(x))[1] === x.strong.slice(3)), 'respuesta destacada = alternativa y letra esperada en cada una', P.map(L).join(''));
  ok(P.every(x => x.opts.find(o => o[0] === L(x))[1].length < Math.max(...x.opts.map(o => o[1].length))), 'la correcta no es la alternativa más larga en ninguna');
  ok(!P.some(x => /<(b|strong|i|em|u|mark|font)\b|style=/i.test(x.qraw.replace(/<span class="quiz-tag[^>]*>[^<]*<\/span>/g, '')) || /<(b|strong|i|em|u|mark|span|font)\b|style=|\sclass=/i.test(x.ul)), 'sin negrita ni resaltado en enunciados ni opciones (sin pistas visuales)');
  const viejos = new Set([...mainRaw.matchAll(ITEM)].map(m => norm(parse(m[0]).q))); ok(P.every(x => !viejos.has(norm(x.q))) && new Set(P.map(x => norm(x.q))).size === 7, 'ningún enunciado repite uno existente ni otro nuevo');
  ok(P.every(x => !/profesor|docente|la cátedra cobra|cobra en el examen/i.test(x.raw)), 'sin referencia a profesor ni a estrategia de examen');
  ok(P.every(x => !/[<>]/.test(txt(x.raw).replace(/[×]/g, ''))), 'sin signos < o > sueltos');
  /* lugar: la nueva sigue inmediatamente a su ancla (N6 sigue a N5), en bloque y en banco */
  const sit = (seg, i) => { const f = NEW[i]; const a = f.anchor || NEW[i - 1].anchor; const m = [...seg.matchAll(ITEM)].map(x => x[0]); return m; };
  const where = (t0, from, to) => { const seg = t0.slice(from, to); return [...seg.matchAll(ITEM)].map(x => x[0]); };
  let okp = true; const bad = [];
  for (const area of ['block', 'bank']) {
    for (let i = 0; i < NEW.length; i++) {
      const f = NEW[i]; let from, to;
      if (area === 'block') { const s = raw.indexOf('id="' + f.blk + '"'); from = raw.lastIndexOf('<section', s); to = raw.indexOf('</section>', from); }
      else { const h = raw.indexOf('<h3 class="ap2-bank-sub">Bloque ' + f.blk.slice(-2) + ' ·', bankAt); from = h; to = raw.indexOf('<h3 class="ap2-bank-sub">', h + 10); }
      const its = where(raw, from, to); const idxNew = its.findIndex(x => x === blk.flatMap(y => y.its)[i]); const prevStem = f.anchor ? its.findIndex(x => x.includes(f.anchor)) : its.findIndex(x => x === blk.flatMap(y => y.its)[i - 1]);
      if (!(idxNew > 0 && idxNew === prevStem + 1)) { okp = false; bad.push([area, f.id, idxNew, prevStem]); }
    }
  }
  ok(okp, 'cada nueva está inmediatamente después de su pregunta ancla (bloque y banco)', bad);
}
console.log('\n▸ 3 · cifras declaradas = reales');
{
  const bk = sec(raw, 'bancoap2'), real = (raw.slice(0, bankAt).match(/class="quiz-item"/g) || []).length, realB = (bk.match(/class="quiz-item"/g) || []).length; ok(real === 259 && realB === 259, 'preguntas reales: 259 en los bloques y 259 en el banco (252 + 7; ninguna sustituida ni retirada)', [real, realB]);
  const ex = (bk.match(/<span class="quiz-tag oficial[^"]*">/g) || []).length, va = (bk.match(/<span class="quiz-tag variante[^"]*">/g) || []).length;
  const st = /<span>(\d+) preguntas<\/span><span>(\d+) basadas en preguntas de examen<\/span><span>(\d+) variantes<\/span>/.exec(raw); ok(st && +st[1] === 259 && +st[2] === ex && +st[3] === va && ex === 199 && va === 60, `estadísticas declaradas = reales: ${st && st.slice(1).join(' · ')} (examen ${ex}, variantes ${va})`);
  const subs = [...bk.matchAll(/Bloque (\d+) · [^<]*<small>\((\d+) preguntas\)<\/small>/g)].map(m => +m[2]); const reales = bk.split('<h3 class="ap2-bank-sub">').slice(1, 9).map(s => (s.match(/class="quiz-item"/g) || []).length);
  ok(subs.join() === reales.join() && subs.join() === '40,33,30,33,30,29,47,17', 'cada tramo del banco declara su número real', [subs.join(), reales.join()]);
  const por = [1, 2, 3, 4, 5, 6, 7, 8].map(k => (sec(raw, 'ap2b0' + k).match(/class="quiz-item"/g) || []).length); ok(por.join() === subs.join(), 'bloque = banco por tramo', por.join());
  const exb = [1, 2, 3, 4, 5, 6, 7, 8].map(k => (sec(raw, 'ap2b0' + k).match(/<span class="quiz-tag oficial/g) || []).length); ok(exb.join() === '37,25,27,30,26,26,28,0' && exb.reduce((a, b) => a + b, 0) === 199, `basadas en examen por bloque: ${exb.join(', ')} (suma ${exb.reduce((a, b) => a + b, 0)})`);
}
console.log('\n▸ 4 · gabarito sin patrón previsible (8-A.7) sobre TODAS las MCQ de los bloques');
{
  const seq = []; for (const m of raw.slice(0, bankAt).matchAll(ITEM)) { const p = parse(m[0]); if (p.opts.length) seq.push(/^([a-d])\)/.exec(p.strong)[1]); }
  const s = seq.join(''); const cnt = { a: 0, b: 0, c: 0, d: 0 }; seq.forEach(l => cnt[l]++);
  let run = 1, mx = 1; for (let i = 1; i < s.length; i++) { run = s[i] === s[i - 1] ? run + 1 : 1; mx = Math.max(mx, run); }
  const gram = (g) => (s.match(new RegExp(g, 'g')) || []).length; const E = s.length / 4; const chi = Object.values(cnt).reduce((a, v) => a + (v - E) ** 2 / E, 0);
  /* ciclo periódico: la mayor corrida con período 2..4 */
  let cyc = 0; for (let per = 2; per <= 4; per++) { let r = 0; for (let i = per; i < s.length; i++) { r = s[i] === s[i - per] ? r + 1 : 0; cyc = Math.max(cyc, r + per); } }
  console.log(`  · ${s.length} MCQ de los bloques; A/B/C/D = ${cnt.a}/${cnt.b}/${cnt.c}/${cnt.d}; χ² = ${chi.toFixed(1)}; corrida máx. misma letra = ${mx}; corrida máx. periódica (per. 2–4) = ${cyc}; «abcd» = ${gram('abcd')}, «dcba» = ${gram('dcba')}`);
  const base = (() => { const q = []; for (const m of mainRaw.slice(0, mainRaw.indexOf('id="bancoap2"')).matchAll(ITEM)) { const p = parse(m[0]); if (p.opts.length) q.push(/^([a-d])\)/.exec(p.strong)[1]); } return q.join(''); })();
  const gb = g => (base.match(new RegExp(g, 'g')) || []).length;
  ok(gram('abcd') <= gb('abcd') && gram('dcba') <= gb('dcba'), 'las nuevas no crean ningún «abcd» ni «dcba» adicional', [gram('abcd'), gb('abcd'), gram('dcba'), gb('dcba')]);
  let runB = 1, mxB = 1; for (let i = 1; i < base.length; i++) { runB = base[i] === base[i - 1] ? runB + 1 : 1; mxB = Math.max(mxB, runB); }
  ok(mx <= Math.max(mxB, 4), `la mayor corrida de una misma letra no aumenta (${mx} vs ${mxB} en la main)`);
  let cycB = 0; for (let per = 2; per <= 4; per++) { let r = 0; for (let i = per; i < base.length; i++) { r = base[i] === base[i - per] ? r + 1 : 0; cycB = Math.max(cycB, r + per); } }
  ok(cyc <= cycB, `la corrida periódica máxima no aumenta (${cyc} vs ${cycB} en la main)`);
}
console.log('\n▸ 5 · el resumen ya enseña lo que cada pregunta cobra (Lei 8-A.2: el resumen enseña → la pregunta cobra)');
{
  for (const f of NEW) {
    const s = sec(raw, f.blk); const T = norm(s.slice(0, s.indexOf('<div class="quiz-section"')).replace(/<!-- ap2t-p1-1202[\s\S]*?-->/g, ''));
    const falta = f.ens.map(t => norm(t)).filter(t => !T.includes(t)); ok(!falta.length, `${f.id} (${f.src}) en ${f.blk}: ${f.ens.length} términos clave presentes en la enseñanza (fuera de las preguntas)`, falta);
  }
  const t = [...raw.matchAll(MARK)].map(m => norm(m[1])).join(' ');
  ok(/eritroplasia/.test(t) && /90%/.test(t) && /carcinoma in situ/.test(t), 'N1: eritroplasia → displasia grave / carcinoma in situ (≈90%)');
  ok(/adenoma pleomorfo/.test(t) && /mixoide/.test(t) && /condroide/.test(t) && /encapsulada/.test(t), 'N2: adenoma pleomorfo → masa encapsulada con áreas mixoides y condroides');
  ok(/lenguetas de mucosa roja aterciopelada/.test(t) && /union gastroesofagica/.test(t), 'N3: Barrett → lengüetas de mucosa roja aterciopelada desde la unión gastroesofágica');
  ok(/hipoclorhidria o aclorhidria/.test(t) && /celulas g/.test(t) && /pepsinogeno i/.test(t), 'N4: gastritis autoinmunitaria → hipoclorhidria con gastrina alta (células G del antro conservado)');
  ok(/bordes irregulares y sobreelevados/.test(t) && /toda ulcera gastrica se biopsia/.test(t), 'N5/N6: bordes sobreelevados sugieren cáncer; toda úlcera gástrica se biopsia');
  ok(/sepsis/.test(t) && /ulceras de estres/.test(t), 'N7: sepsis → úlceras de estrés');
}
console.log('\n▸ 6 · navegador: «Ver respuesta» real en las copias nuevas');
(async () => {
  const { chromium } = require('playwright');
  const core = fs.readFileSync(path.join(REPO, REL + 'assets/app-core.js'), 'utf8');
  const fn = (nm) => { const i = core.indexOf('function ' + nm); let d = 0, j = core.indexOf('{', i); for (let k = j; k < core.length; k++) { if (core[k] === '{') d++; else if (core[k] === '}') { d--; if (!d) return core.slice(i, k + 1); } } };
  const toggle = fn('toggleAnswer');
  const items = ins.flatMap(x => x.its);
  const br = await chromium.launch(), pg = await br.newPage(); await pg.setContent('<body></body>'); await pg.addScriptTag({ content: toggle + ';window.toggleAnswer=toggleAnswer;' });
  let good = 0; const bad = [];
  for (const it of items) { await pg.evaluate(h => { document.body.innerHTML = h; }, it); const r = await pg.evaluate(() => { const b = document.querySelector('.reveal-btn'), a = document.querySelector('.answer'); const before = getComputedStyle(a).display; b.click(); return a.classList.contains('show') || getComputedStyle(a).display !== before; }); if (r) good++; else bad.push(it.slice(0, 80)); }
  ok(good === items.length && items.length === 14, `toggleAnswer abre la respuesta en ${good}/${items.length}`, bad);
  await br.close();
  console.log(`\nap2t-p1-1202: ${n - ko}/${n}${ko ? ' — ' + ko + ' FALLAS' : ' OK'}`); process.exit(ko ? 1 : 0);
})();
