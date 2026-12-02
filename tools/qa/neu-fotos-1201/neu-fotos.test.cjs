'use strict';
/* Neurología · 20 fotos de prova (29/11, enviadas em 01/12) → 20 perguntas novas (q-neu298…318 menos 315 + bq-) e 1 reclassificação (q-neu217). 02/12: q-neu315 saiu (duplicata de q-neu098) e q-neu199 voltou a complementar (já há q-neu070 de exame).
   Uso: node neu-fotos.test.cjs [--main aa7b3ad0] */
const fs = require('fs'), cp = require('child_process'), path = require('path');
const REPO = path.resolve(__dirname, '../../..');
const F = 'Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/neurologia.html';
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const base = arg('--main', 'aa7b3ad0');
const now = fs.readFileSync(path.join(REPO, F), 'utf8');
const main = cp.execSync(`git show ${base}:"${F}"`, { cwd: REPO, maxBuffer: 1 << 29 }).toString('utf8');
let ok = 0, bad = 0; const t = (n, c) => { c ? ok++ : (bad++, console.log('  ✗', n)); };
const rev = require('./reverter.cjs');
t('o arquivo, sem as 20 perguntas novas (bloco + banco), sem a reclassificação e com as contagens antigas, é IDÊNTICO à main (só adições)', rev(now) === main);

const items = h => { const o = {}; for (const m of h.matchAll(/<div class="quiz-item" id="((?:b)?q-neu[^"]+)">([\s\S]*?)<\/div><\/div>/g)) o[m[1]] = m[0]; return o; };
const A = items(now), M = items(main);
const NOVAS = []; for (let i = 298; i <= 318; i++) if (i !== 315) NOVAS.push('q-neu' + i);
t('q-neu315 e bq-neu315 não existem (duplicata semântica de q-neu098; nunca publicados)', !/id="b?q-neu315"/.test(now));
t('297 → 317 perguntas únicas e 634 itens (bloco + banco)', Object.keys(M).length === 594 && Object.keys(A).length === 634);
t('as 297 antigas: mesmos IDs; texto igual exceto q-neu217 (bloco e banco)', Object.keys(M).every(k => A[k] && (A[k] === M[k] || /q-neu217$/.test(k))));
const txt = s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const stemOf = h => txt((h.match(/<p class="quiz-question">([\s\S]*?)<\/p>/) || [, ''])[1]).replace(/^(Basada en preguntas de examen|Verdadero o falso · basada en examen|Pregunta complementaria|Verdadero o falso)\s*(MCQ|DEFINE)?\s*/, '');
const stems = {}; for (const k of Object.keys(M)) if (!k.startsWith('b')) stems[stemOf(M[k])] = k;
for (const id of NOVAS) {
  const q = A[id], b = A['b' + id];
  t(id + ': existe no bloco e no banco, idênticos (só muda o id)', !!q && !!b && q.replace('id="q-', 'id="bq-') === b);
  t(id + ': rótulo «Basada en preguntas de examen» (nunca «Pregunta oficial»)', /Basada en preguntas de examen|basada en examen/.test(q) && !/Pregunta oficial/.test(q));
  t(id + ': não repete o enunciado de nenhuma pergunta antiga', !stems[stemOf(q)]);
  t(id + ': nota de rastreabilidade (foto, sem clave oficial)', /sin clave oficial/.test(q));
  const pre = q.split('<div class="answer">')[0];
  const ul = (pre.match(/<ul class="options">([\s\S]*?)<\/ul>/) || [, ''])[1];
  if (ul) t(id + ': alternativas sem ênfase/cor/símbolo', !/<(b|i|em|strong|u|mark|span|font)[ >]/.test(ul) && !/style=|class=|[✓✔✅❌⭐★]/.test(ul));
  if (/tf-btn/.test(q)) t(id + ': V/F sem ênfase no enunciado', !/<(b|i|em|strong)>/.test((q.match(/<p class="quiz-question">([\s\S]*?)<\/p>/) || [, ''])[1]));
  if (ul) { const L = [...ul.matchAll(/<li>([a-d])\) ([\s\S]*?)<\/li>/g)].map(m => m[2].length); const ans = q.match(/<div class="answer"><p><strong>([a-d])\)/)[1]; const c = L['abcd'.indexOf(ans)], o = L.filter((_, j) => j !== 'abcd'.indexOf(ans)); t(id + ': a certa não é desproporcionalmente longa (' + c + ' × média ' + (o.reduce((a, b) => a + b) / 3).toFixed(0) + ')', c <= (o.reduce((a, b) => a + b) / 3) * 1.4); }
}
/* gabarito sem padrão: 3 letras iguais seguidas nas MCQ (ordem do arquivo) */
const seq = []; for (const m of now.matchAll(/<div class="quiz-item" id="(q-neu[^"]+)">([\s\S]*?)<\/div><\/div>/g)) if (/quiz-tag mcq/.test(m[2])) seq.push((m[2].match(/<div class="answer"><p><strong>([a-d])\)/) || [])[1]);
let runs = 0; for (let i = 2; i < seq.length; i++) if (seq[i] === seq[i - 1] && seq[i] === seq[i - 2]) runs++; t('sem 3 letras corretas iguais seguidas (MCQ): ' + runs, runs === 0);

/* Lei 8-A.2 — o resumo ENSINA antes: termo no texto do bloco (fora das perguntas e dos flashcards) */
const secs = [...now.matchAll(/<section class="container" id="([^"]+)"/g)].map(m => [m.index, m[1]]);
const teach = b => { const i = secs.findIndex(s => s[1] === b); const seg = now.slice(secs[i][0], secs[i + 1][0]).replace(/<div class="quiz-item"[\s\S]*?<\/div><\/div>/g, '').replace(/<div class="flashcard[\s\S]*?<\/div><\/div>/g, ''); return txt(seg); };
const COB = { 298: ['neub07', /navaja/i], 299: ['neub05', /arrugar la frente/i], 300: ['neub05', /Wrisberg/], 301: ['neub04', /Ishihara/], 302: ['neub12', /D[eé]jerine/], 303: ['neub04', /cacosmia/i], 304: ['neub16', /timoma/], 305: ['neub09', /carbamazepina/i], 306: ['neub03', /peroneo/], 307: ['neub02', /arqueado/], 308: ['neub18', /apnea/], 309: ['neub15', /Spurling/], 310: ['neub09', /hipocalcemia/i], 311: ['neub17', /par[aá]lisis del sue/i], 312: ['neub15', /claudicación neurógena/i], 313: ['neub25', /albuminocit|albúmino/i], 314: ['neub26', /oxígeno al 100/i], 316: ['neub27', /(Hematoma epidural)[\s\S]{0,400}(lente|biconvex)|(lente|biconvex)[\s\S]{0,400}epidural/i], 317: ['neub27', /corticoides/i], 318: ['neub23', /rigidez/i] };
for (const [n, [b, re]] of Object.entries(COB)) { const id = 'q-neu' + n; const sec = secs.find(s => s[1] === b); t(id + ' está no bloco ' + b, A[id] && now.indexOf(A[id]) > sec[0] && now.indexOf(A[id]) < secs[secs.findIndex(s => s[1] === b) + 1][0]); t(id + ': o bloco ' + b + ' ensina o assunto (' + re + ')', re.test(teach(b))); }

/* contagens declaradas × reais */
const cnt = (re, s = now) => (s.match(re) || []).length;
const real = { total: Object.keys(A).filter(k => !k.startsWith('b')).length };
t('capa, banco (título e tarjeta) declaram 317', cnt(/<span>317 preguntas<\/span>/) === 1 && cnt(/<h3>Las 317 preguntas/) === 1 && cnt(/<div><b>317<\/b><span>Preguntas/) === 1);
const qs = Object.entries(A).filter(([k]) => !k.startsWith('b'));
t('MCQ declaradas (210) = reais', cnt(/<div><b>210<\/b><span>MCQ/) === 1 && qs.filter(([, v]) => /quiz-tag mcq/.test(v)).length === 210);
t('V/F declaradas (72) = reais', cnt(/<div><b>72<\/b><span>Verdadero o falso/) === 1 && qs.filter(([, v]) => /tf-btn/.test(v)).length === 72);
const ex = qs.filter(([, v]) => /quiz-tag oficial/.test(v)).length; t('exame 244 (223 + 20 novas + 1 reclassificada) e 73 sem rótulo de exame', ex === 244 && qs.length - ex === 73);
for (const m of now.matchAll(/Preguntas del bloque (\d\d)<\/h3>\s*<p>(\d+) preguntas(?:: (\d+) tomadas de los exámenes de la cátedra y (\d+) complementarias)?/g)) {
  const i = secs.findIndex(s => s[1] === 'neub' + m[1]); const seg = now.slice(secs[i][0], secs[i + 1][0]); const its = seg.match(/<div class="quiz-item" id="q-[^"]+">\s*<p class="quiz-question">.{0,160}/g) || [];
  t('cabeçalho do bloco ' + m[1] + ' (' + m[2] + ') = real ' + its.length, +m[2] === its.length);
  if (m[3] !== undefined) { const e = its.filter(x => /quiz-tag oficial/.test(x)).length; t('bloco ' + m[1] + ': ' + m[3] + ' de exame / ' + m[4] + ' complementares = real ' + e + '/' + (its.length - e), +m[3] === e && +m[4] === its.length - e); }
  const sm = now.match(new RegExp('<div class="rmc-bank-sub">Bloque ' + m[1] + ' ·[^<]*<small>(\\d+) preguntas')); t('banco, bloco ' + m[1] + ': ' + sm[1] + ' = real', +sm[1] === its.length);
}
/* as 2 reclassificações: mesma pergunta, rótulo de exame, nota */
for (const id of ['q-neu217']) { t(id + ': reclassificada (bloco e banco) com nota', /quiz-tag oficial/.test(A[id]) && /Reclasificada|Reclasificada a/.test(A[id].replace('Reclassificada', 'Reclasificada')) || /Reclasificada a «Basada/.test(A[id])); }
console.log(`neu-fotos-1201: ${ok}/${ok + bad}`); process.exit(bad ? 1 : 0);
