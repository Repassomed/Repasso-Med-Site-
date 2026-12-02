'use strict';
/* Oftalmología · 2 PDF de parcial (P1 e P2+REC, 02/12/2026) → 16 perguntas novas (q-oft210…225 + bq-) e 1 reclassificação (q-oft026).
   Uso: node oft-pdfs.test.cjs [--main aa7b3ad0] */
const fs = require('fs'), cp = require('child_process'), path = require('path');
const REPO = path.resolve(__dirname, '../../..');
const F = 'Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/oftalmologia.html';
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const base = arg('--main', 'aa7b3ad0');
const now = fs.readFileSync(path.join(REPO, F), 'utf8');
const main = cp.execSync(`git show ${base}:"${F}"`, { cwd: REPO, maxBuffer: 1 << 29 }).toString('utf8');
let ok = 0, bad = 0; const t = (n, c) => { c ? ok++ : (bad++, console.log('  ✗', n)); };
const rev = require('./reverter.cjs');
t('o arquivo, sem as 16 perguntas novas (bloco + banco), sem a reclassificação e com as contagens antigas, é IDÊNTICO à main (só adições)', rev(now) === main);

const items = h => { const o = {}; for (const m of h.matchAll(/<div class="quiz-item" id="((?:b)?q-oft[^"]+)">([\s\S]*?)<\/div><\/div>/g)) o[m[1]] = m[0]; return o; };
const A = items(now), M = items(main);
const NOVAS = []; for (let i = 210; i <= 225; i++) NOVAS.push('q-oft' + i);
t('209 → 225 perguntas únicas e 450 itens (bloco + banco)', Object.keys(M).length === 418 && Object.keys(A).length === 450);
t('as 209 antigas: mesmos IDs; texto igual exceto q-oft026 (bloco e banco)', Object.keys(M).every(k => A[k] && (A[k] === M[k] || /q-oft026$/.test(k))));
const txt = s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const stemOf = h => txt((h.match(/<p class="quiz-question">([\s\S]*?)<\/p>/) || [, ''])[1]).replace(/^(Basada en preguntas de examen|Verdadero o falso · basada en examen|Pregunta complementaria|Verdadero o falso)\s*(MCQ|DEFINE|CASO|CITA \d)?\s*/, '');
const stems = {}; for (const k of Object.keys(M)) if (!k.startsWith('b')) stems[stemOf(M[k])] = k;
const novasStems = new Set();
for (const id of NOVAS) {
  const q = A[id], b = A['b' + id];
  t(id + ': existe no bloco e no banco, idênticos (só muda o id)', !!q && !!b && q.replace('id="q-', 'id="bq-') === b);
  t(id + ': rótulo «Basada en preguntas de examen» (nunca «Pregunta oficial»)', /Basada en preguntas de examen|basada en examen/.test(q) && !/Pregunta oficial|clave oficial de la cátedra/.test(q));
  t(id + ': não repete o enunciado de nenhuma pergunta antiga nem de outra nova', !stems[stemOf(q)] && !novasStems.has(stemOf(q))); novasStems.add(stemOf(q));
  const pre = q.split('<div class="answer">')[0];
  const stem = (q.match(/<p class="quiz-question">([\s\S]*?)<\/p>/) || [, ''])[1].replace(/<span class="quiz-tag[^>]*>[^<]*<\/span>/g, '');
  t(id + ': enunciado sem negrito/itálico/cor (sem pista visual)', !/<(b|strong|i|em|u|mark|font|span)\b|style=/i.test(stem));
  const ul = (pre.match(/<ul class="options">([\s\S]*?)<\/ul>/) || [, ''])[1];
  if (ul) {
    t(id + ': alternativas sem ênfase/cor/símbolo', !/<(b|i|em|strong|u|mark|span|font)[ >]/.test(ul) && !/style=|class=|[✓✔✅❌⭐★]/.test(ul));
    const opts = [...ul.matchAll(/<li>([a-d])\) ([\s\S]*?)<\/li>/g)]; t(id + ': 4 alternativas a–d sem repetição', opts.length === 4 && new Set(opts.map(m => m[2])).size === 4);
    const L = opts.map(m => m[2].length); const ans = q.match(/<div class="answer"><p><strong>([a-d])\) ([\s\S]*?)<\/strong>/); const i = 'abcd'.indexOf(ans[1]);
    t(id + ': a letra e o texto da resposta coincidem com a alternativa', opts[i][2] === ans[2]);
    const o = L.filter((_, j) => j !== i); t(id + ': a certa não é desproporcionalmente longa (' + L[i] + ' × média ' + (o.reduce((a, b) => a + b) / 3).toFixed(0) + ')', L[i] <= (o.reduce((a, b) => a + b) / 3) * 1.4);
  } else {
    const calls = [...q.matchAll(/checkTF\(this, (true|false)\)/g)].map(m => m[1]); const verd = /<strong>VERDADERO\./.test(q);
    t(id + ': V/F, dois botões com checkTF coerente com a resposta', calls.length === 2 && calls[0] === calls[1] && calls[0] === (verd ? 'true' : 'false'));
  }
}
const seq = []; for (const m of now.matchAll(/<div class="quiz-item" id="(q-oft[^"]+)">([\s\S]*?)<\/div><\/div>/g)) if (/quiz-tag mcq/.test(m[2]) && NOVAS.includes(m[1])) seq.push((m[2].match(/<div class="answer"><p><strong>([a-d])\)/) || [])[1]);
let runs = 0; for (let i = 2; i < seq.length; i++) if (seq[i] === seq[i - 1] && seq[i] === seq[i - 2]) runs++; const cc = {}; seq.forEach(l => cc[l] = (cc[l] || 0) + 1);
console.log('  letras das MCQ novas:', seq.join(''), JSON.stringify(cc));
t('sem 3 letras corretas iguais seguidas e nenhuma letra acima de 40 %', runs === 0 && Math.max(...Object.values(cc)) <= Math.ceil(seq.length * 0.4));

/* Lei 8-A.2 — o resumo ENSINA antes: termo no texto do bloco (fora das perguntas e dos flashcards) */
const secs = [...now.matchAll(/<section class="container" id="([^"]+)"/g)].map(m => [m.index, m[1]]);
const clean = s => txt(s).replace(/\s+([,.;:?)])/g, '$1').replace(/\(\s+/g, '(');
const teach = b => { const i = secs.findIndex(s => s[1] === b); const seg = now.slice(secs[i][0], secs[i + 1][0]).replace(/<div class="quiz-item"[\s\S]*?<\/div><\/div>/g, '').replace(/<div class="flashcard[\s\S]*?<\/div><\/div>/g, ''); return clean(seg); };
const COB = { 210: ['ofb01', /tercera y la cuarta semana/], 211: ['ofb01', /ectodermo de superficie, el cristalino/], 212: ['ofb01', /poder convergente de 20 D/], 213: ['ofb01', /segunda porción de la úvea/], 214: ['ofb01', /Lagoftalmos/], 215: ['ofb03', /medios opacos[\s\S]*hifema[\s\S]*cataratas/], 216: ['ofb03', /cortes histológicos/], 217: ['ofb04', /no usar corticoides/], 218: ['ofb06', /conjunto de enfermedades que tienen en común una neuropatía óptica/], 219: ['ofb11', /grado II de 1\/3 a 1\/2/], 220: ['ofb13', /ducciones son los movimientos de un solo ojo/], 221: ['ofb13', /el III \(oculomotor\) todo lo demás/], 222: ['ofb13', /motor, acomodativo o mixto/], 223: ['ofb13', /misma dirección, hablamos de versiones/], 224: ['ofb14', /siempre causas eferentes/], 225: ['ofb10', /incapacidad de uno o ambos ojos de percibir detalles/] };
for (const [n, [b, re]] of Object.entries(COB)) { const id = 'q-oft' + n; const i = secs.findIndex(s => s[1] === b); t(id + ' está no bloco ' + b, A[id] && now.indexOf(A[id]) > secs[i][0] && now.indexOf(A[id]) < secs[i + 1][0]); t(id + ': o bloco ' + b + ' ensina o assunto (' + re + ')', re.test(teach(b))); }

/* contagens declaradas × reais */
const cnt = (re, s = now) => (s.match(re) || []).length;
t('banco declara 225 preguntas (título e tarjeta) e 31 de exámenes · 194 complementarias', cnt(/<h3>Las 225 preguntas de la materia/) === 1 && cnt(/<span>225 preguntas<\/span>/) === 1 && cnt(/<span>31 de exámenes · 194 complementarias<\/span>/) === 1 && cnt(/<span>337 flashcards<\/span>/) === 1);
const qs = Object.entries(A).filter(([k]) => !k.startsWith('b'));
const ex = qs.filter(([, v]) => /quiz-tag oficial/.test(v)).length; t('exame 31 (14 + 16 novas + 1 reclassificada) e 194 complementares', ex === 31 && qs.length - ex === 194 && qs.length === 225);
t('rótulos no corpo: 62 de exame (31×2) e 388 complementares (194×2)', cnt(/<span class="quiz-tag oficial[^"]*">/g) === 62 && cnt(/<span class="quiz-tag variante[^"]*">/g) === 388);
t('textos do banco e comentário de cabeçalho atualizados', /<b>225 preguntas<\/b>, <b>194 están escritas/.test(now) && /<b>31 están basadas/.test(now) && /194 preguntas van rotuladas como complementarias y 31 como/.test(now));
for (const m of now.matchAll(/Preguntas del bloque (\d\d)<\/h3>\s*<p>(\d+) preguntas([^<]*)/g)) {
  const i = secs.findIndex(s => s[1] === 'ofb' + m[1]); const seg = now.slice(secs[i][0], secs[i + 1][0]); const its = seg.match(/<div class="quiz-item" id="q-[^"]+">\s*<p class="quiz-question">.{0,160}/g) || [];
  t('cabeçalho do bloco ' + m[1] + ' (' + m[2] + ') = real ' + its.length, +m[2] === its.length);
  const d = /(\d+) escritas a partir del contenido de la cátedra \(complementarias\) y (\d+) basadas? en preguntas/.exec(m[3]);
  if (d) { const e = its.filter(x => /quiz-tag oficial/.test(x)).length; t('bloco ' + m[1] + ': ' + d[1] + ' complementares / ' + d[2] + ' de exame = real ' + (its.length - e) + '/' + e, +d[2] === e && +d[1] === its.length - e); }
  const sm = now.match(new RegExp('<div class="rmc-bank-sub">Bloque ' + m[1] + ' ·[^<]*<small>(\\d+) preguntas')); t('banco, bloco ' + m[1] + ': ' + sm[1] + ' = real', +sm[1] === its.length);
}
for (const id of ['q-oft026', 'bq-oft026']) t(id + ': reclassificada a «Basada en preguntas de examen», com nota de origem e sem mudar a resposta', /quiz-tag oficial/.test(A[id]) && /Reclasificada a «Basada en preguntas de examen»/.test(A[id]) && /<strong>VERDADERO\./.test(A[id]) && /checkTF\(this, true\)/.test(A[id]));
/* nada além do planejado: IDs de seção, flashcards, imagens, SVG iguais à main */
const fr = s => [...s.matchAll(/<div class="flashcard"><div class="fc-front"><b>([\s\S]*?)<\/b>/g)].map(m => m[1]).join('|'); t('flashcards idênticas (' + cnt(/<div class="flashcard">/g, main) + ')', fr(now) === fr(main));
const imgs = s => [...s.matchAll(/<img[^>]*src="([^"]+)"/g)].map(m => m[1]).sort().join('|'); t('imagens iguais', imgs(now) === imgs(main));
console.log(`oft-pdfs-1202: ${ok}/${ok + bad}`); process.exit(bad ? 1 : 0);
