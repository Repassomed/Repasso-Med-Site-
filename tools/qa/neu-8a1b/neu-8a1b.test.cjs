/* Neurología · revisión 8-A.1-B + auditoría de viés (18/11). Estático. Base = main 1ea1021f.
   Comprueba: ids preservados, espelho bloco = banco, nenhuma pista visual (negrito/ênfase) nas alternativas e nos V/F,
   letra correta equilibrada e sem padrão, correta não sistematicamente a mais longa, notas de reconstrução, contagens declaradas. */
'use strict';
const fs = require('fs'), cp = require('child_process'), path = require('path');
const REPO = path.resolve(__dirname, '../../..');
const REL = 'Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/neurologia.html';
const cur = fs.readFileSync(path.join(REPO, REL), 'utf8');
const base = cp.execSync('git show 1ea1021f:"' + REL + '"', { cwd: REPO, maxBuffer: 1 << 28 }).toString();
let ok = 0, bad = 0; const T = (c, m) => { if (c) { ok++; } else { bad++; console.log('  ✗ FALHA:', m); } };
const items = h => { const o = {}; const re = /<div class="quiz-item" id="((?:q|bq)-neu[\d-]+)">/g; let m; while ((m = re.exec(h))) { const j = h.indexOf('</div></div>\n', m.index); o[m[1]] = h.slice(m.index, j + 13); } return o; };
const txt = x => x.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const stemOf = h => txt((h.match(/<p class="quiz-question">([\s\S]*?)<\/p>/) || [])[1] || '').replace(/^(Basada en preguntas de examen|Pregunta complementaria|Verdadero o falso · basada en examen|Verdadero o falso)\s*(MCQ|DEFINE)?\s*/, '');
const optsOf = h => [...((h.match(/<ul class="options">([\s\S]*?)<\/ul>/) || [])[1] || '').matchAll(/<li>([a-d])\) ([\s\S]*?)<\/li>/g)].map(m => m[2]);
const corrOf = h => { const m = h.match(/<div class="answer"><p><strong>([a-d])\) /); return m ? m[1] : null; };
const A = items(base), B = items(cur);
const GONEIDS = ['263', '265', '266', '267', '268', '283'];
const KEEP = ['233', '234'], NEWID = ['249', '250', '251', '252', '253', '254', '255', '256', '257', '258', '259', '260', '261', '262', '264', '269', '270', '271', '272', '273', '274', '275', '276', '277', '278', '279', '280', '281', '282', '284', '285', '286', '287', '288', '289', '290', '291', '292', '293', '294', '295', '296', '297'];
const REWORDED = new Set(["-2509-01", "-2509-05", "002", "005", "007", "011", "014", "015", "016", "025", "026", "032", "043", "044", "046", "048", "051", "057", "058", "060", "061", "064", "066", "067", "068", "071", "073", "075", "078", "081", "082", "086", "087", "090", "091", "093", "099", "101", "102", "109", "111", "114", "115", "120", "121", "123", "124", "130", "132", "135", "138", "144", "145", "146", "173", "175", "179", "180", "182", "183", "184", "187", "188", "190", "191", "192", "193", "197", "199", "203", "205", "207", "210", "212", "213", "214", "217", "219", "224", "225", "232", "234", "238", "242", "243", "244", "247", "248", "249", "250"]); /* alternativas reescritas na revisão de viés: mesmo conceito e mesma resposta */
const STEM_CHANGED = new Set(['135', '090', '181', '224', '249']); /* enunciado reformulado (8-A.1-B) */
/* enxugar complementares (decisão 20 de José, 08/12): saíram só do bloco; continuam no banco */
const MOVED = new Set(['q-neu026', 'q-neu186', 'q-neu188', 'q-neu231']);
const nq = Object.keys(B).filter(k => k.startsWith('bq-')).length;
const nBody = Object.keys(B).filter(k => k.startsWith('q-')).length;
T(nq === 317 && nBody === 317 - MOVED.size, '317 perguntas no banco e ' + (317 - MOVED.size) + ' nos blocos (4 complementares só no banco): ' + nq + '/' + nBody);
for (const k of MOVED) T(!(k in B) && ('b' + k) in B, 'movida para o banco ' + k);
/* ids */
for (const k of Object.keys(A)) if (!MOVED.has(k)) T(k in B, 'id preservado ' + k);
for (const n of NEWID) for (const p of ['q', 'bq']) T(p + '-neu' + n in B, 'nova ' + p + '-neu' + n);
/* espelho */
for (const k of Object.keys(B)) if (k.startsWith('q-')) T(B[k].replace('id="q-', 'id="bq-') === B['b' + k], 'espelho bloco = banco ' + k);
/* 233/234: mesma pergunta e mesma resposta que na main (só mudam a ordem e a extensão das alternativas) */
for (const n of KEEP) { const a = A['q-neu' + n], b = B['q-neu' + n]; T(stemOf(a) === stemOf(b), 'enunciado idêntico ' + n); T(txt(optsOf(a)['abcd'.indexOf(corrOf(a))]).slice(0, 30) === txt(optsOf(b)['abcd'.indexOf(corrOf(b))]).slice(0, 30), 'mesma resposta (início idêntico; alternativas reordenadas/equilibradas) ' + n); }
/* perguntas antigas: enunciado e (salvo reescritas declaradas) alternativas iguais; resposta correta = mesmo texto */
for (const k of Object.keys(A)) {
  if (!k.startsWith('q-')) continue; const n = k.slice(5), a = A[k], b = B[k] || B['b' + k]; /* movida: confere a cópia do banco */
  if (!STEM_CHANGED.has(n)) T(stemOf(a).replace(/\s+/g, '') === stemOf(b).replace(/\s+/g, '') || /^q-neu-2509-0[35]$|neu(091|134|-2509-03)/.test(k), 'enunciado preservado ' + k);
  if (/class="options"/.test(a) && !REWORDED.has(n) && !STEM_CHANGED.has(n) && !/^(091|134|-2509-03)$/.test(n)) {
    const oa = optsOf(a).map(txt).sort(), ob = optsOf(b).map(txt).sort(); T(JSON.stringify(oa) === JSON.stringify(ob), 'alternativas preservadas (só reordenadas) ' + k);
    T(txt(optsOf(a)['abcd'.indexOf(corrOf(a))]) === txt(optsOf(b)['abcd'.indexOf(corrOf(b))]), 'a mesma alternativa continua correta ' + k);
  }
}
/* 1) nenhuma pista visual antes de responder */
for (const k of Object.keys(B)) {
  const h = B[k]; const ul = (h.match(/<ul class="options">([\s\S]*?)<\/ul>/) || [])[1];
  if (ul) T(!/<(b|i|em|strong|u|mark|span|font)[ >]/.test(ul) && !/style=|class=|[✓✔✅❌⭐★]/.test(ul), 'sem ênfase/cor/símbolo nas alternativas ' + k);
  if (/tf-btn/.test(h)) { const st = (h.match(/<p class="quiz-question">([\s\S]*?)<\/p>/) || [])[1] || ''; T(!/<(b|i|em|strong)>/.test(st), 'V/F sem ênfase no enunciado ' + k); T(!/data-correct|class="[^"]*correct/.test(h.split('<div class="answer">')[0]), 'V/F sem marca de resposta ' + k); }
  if (ul) T(!/data-correct|class="[^"]*(correct|right)/.test(h.split('<div class="answer">')[0]), 'sem marca de resposta no enunciado/alternativas ' + k);
}
/* V/F: o argumento de checkTF deve coincidir com a resposta (VERDADERO → true, FALSO → false) */
for (const k of Object.keys(B)) if (/tf-btn/.test(B[k])) { const ans = (B[k].match(/<strong>(VERDADERO|FALSO)/) || [])[1]; const args = [...B[k].matchAll(/checkTF\(this, (true|false)\)/g)].map(m => m[1]); T(args.length === 2 && args.every(a => a === (ans === 'VERDADERO' ? 'true' : 'false')), 'V/F calificado corretamente (checkTF) ' + k + ' · ' + ans + ' · ' + args.join(',')); }
/* 2) letra correta equilibrada e sem padrão; comprimento; consistência da explicação */
const seq = [], lens = []; let longest = 0, mcq = 0;
const secs = [...cur.matchAll(/<section class="container" id="neub\d\d"/g)].map(m => m.index);
for (const k of Object.keys(B)) {
  if (!k.startsWith('q-') || !/class="options"/.test(B[k])) continue; const h = B[k], c = corrOf(h), o = optsOf(h);
  T(o.length === 4 && c, '4 alternativas e resposta ' + k); if (o.length !== 4) continue; mcq++;
  const ci = 'abcd'.indexOf(c); if (k !== 'q-neu166') T(txt(o[ci]) === txt((h.match(/<div class="answer"><p><strong>[a-d]\) ([\s\S]*?)<\/strong>/) || [])[1]), 'texto da resposta = alternativa ' + k);
  const rest = h.split('<div class="answer">')[1].replace(/^<p><strong>[\s\S]*?<\/strong><\/p>/, '');
  const starts = [...rest.matchAll(/<p>((?:[a-d]\))(?:(?:, | y | e )[a-d]\))*)/g)].map(m => m[1]).join(' ');
  T(!new RegExp(c + '\\)').test(starts), 'a letra correta não aparece nas notas das erradas ' + k);
  seq.push([k, c]); const L = o.map(x => txt(x).length); const oth = L.filter((_, i) => i !== ci);
  if (L[ci] >= Math.max(...oth) + 5) longest++; lens.push(L[ci] / (oth.reduce((a, b) => a + b, 0) / 3));
}
const cnt = { a: 0, b: 0, c: 0, d: 0 }; seq.forEach(([, c]) => cnt[c]++);
for (const l of 'abcd') T(cnt[l] / mcq > 0.22 && cnt[l] / mcq < 0.28, 'letra ' + l + ' entre 22% e 28%: ' + cnt[l] + '/' + mcq);
let runs = 0; for (let i = 2; i < seq.length; i++) if (seq[i][1] === seq[i - 1][1] && seq[i][1] === seq[i - 2][1]) runs++; T(runs === 0, 'sem 3 iguais seguidas: ' + runs);
T(longest / mcq <= 0.35, 'a correta é a mais longa (≥5 caracteres) em no máximo 35%: ' + longest + '/' + mcq);
lens.sort((x, y) => x - y); T(lens[Math.floor(lens.length / 2)] <= 1.2, 'razão mediana correta/média das erradas ≤ 1,2: ' + lens[Math.floor(lens.length / 2)].toFixed(2));
/* rótulos e reconstruções */
for (const k of Object.keys(B)) if (k.startsWith('q-')) T(!/Pregunta oficial/i.test(B[k]), 'sem «Pregunta oficial» ' + k);
for (const n of ['090', '091', '135', '181', '224', ...NEWID]) T(/quiz-tag oficial/.test(B['q-neu' + n].slice(0, 160)), 'rótulo de exame ' + n);
for (const n of ['251', '252', '255']) T(/Pregunta reconstruida/.test(B['q-neu' + n].slice(0, 1600)), 'nota de reconstrução no enunciado ' + n);
for (const n of ['090', '181', '224', '253', '254', '261']) T(/<i>Reconstruida/.test(B['q-neu' + n]), 'nota de reconstrução na explicação ' + n);
for (const n of ['249', '250', '256', '257', '258', '259', '260']) T(/<i>(Clave no publicada|Enunciado|Caso copiado)/.test(B['q-neu' + n]), 'nota de proveniência/clave ' + n);
/* contagens declaradas */
const mcqN = Object.keys(B).filter(k => k.startsWith('bq-') && /class="options"/.test(B[k])).length, vfN = Object.keys(B).filter(k => k.startsWith('bq-') && /tf-btn/.test(B[k])).length;
T(cur.includes('<h3>Las ' + nq + ' preguntas de la asignatura, reunidas y en orden</h3>') && cur.includes('<div><b>' + nq + '</b><span>Preguntas</span></div>') && cur.includes('<span>' + nq + ' preguntas</span>'), 'total declarado = ' + nq);
T(cur.includes('<div><b>' + mcqN + '</b><span>MCQ</span></div>'), 'MCQ declarado = ' + mcqN); T(cur.includes('<div><b>' + vfN + '</b><span>Verdadero o falso</span></div>'), 'V/F declarado = ' + vfN);
for (let b = 1; b <= 27; b++) {
  const n2 = String(b).padStart(2, '0'); const a = cur.indexOf('<section class="container" id="neub' + n2 + '"'); const e = cur.indexOf('<section', a + 10); const sec = cur.slice(a, e);
  const q = sec.indexOf('<div class="quiz-section">'), fc = sec.indexOf('<h3>🎴 Flashcards'); const part = sec.slice(q, fc);
  const real = (part.match(/<div class="quiz-item" id="q-neu[\d-]+">/g) || []).length;
  const m = sec.match(/Preguntas del bloque \d\d<\/h3>\s*<p>(\d+) preguntas/); if (m) T(+m[1] === real, 'cabeçalho do bloco ' + n2 + ' (' + m[1] + ' × ' + real + ')');
  const bm = cur.match(new RegExp('Bloque ' + n2 + ' · [^<]*<small>(\\d+) preguntas</small>')); if (bm) { const ba = cur.indexOf('id="banconeu"'); const st = cur.indexOf(bm[0], ba); const nx = cur.indexOf('<div class="rmc-bank-sub">Bloque', st + 10); const g = cur.slice(st, nx < 0 ? undefined : nx); T(+bm[1] === (g.match(/id="bq-neu[\d-]+"/g) || []).length, 'subtítulo do banco ' + n2); }
}
/* o resumo ensina antes de cobrar */
T(/predominio del tono <b>parasimpático<\/b> \(fisiología general\)/.test(cur), 'ensina: NREM parasimpático');
T(/humor fuera de lugar \(<b>moria<\/b>\)/.test(cur), 'ensina: moria');
T(/<b>Distonía paroxística<\/b> y otros <b>movimientos anormales<\/b>/.test(cur), 'ensina: distonía paroxística');
T(/buen pronóstico si se drena a tiempo<\/b> —el parénquima/.test(cur), 'ensina: epidural pronóstico');
T(/El propranolol es un betabloqueante no selectivo: se evita en pacientes con <b>asma<\/b>/.test(cur), 'ensina: propranolol y asma');
T(!/con disfunción de la <b>médula espinal<\/b>/.test(B['q-neu-2509-03']), 'tijeras sem obrigatoriedade medular');
T(/no publicó la clave|no publicó clave/.test(B['q-neu135']) && /selección según el tipo de crisis/.test(B['q-neu135']), 'q-neu135: clave não oficial declarada + slide');
/* triagem do compilado: 186 linhas, um só código por linha, soma = 186 (corrige a soma 193) */
{ const tri = fs.readFileSync(path.join(REPO, 'coordination/source-packs/neurologia-revisar-triagem-v1.md'), 'utf8');
  const rows = [...tri.matchAll(/^\| (\d+) \| .*? \| \*\*(COB-P|COB|ACR|PEND-R|ENS|FNT|DESC)\*\* \|/gm)];
  T(rows.length === 186, 'triagem: 186 linhas com código (' + rows.length + ')');
  T(new Set(rows.map(r => r[1])).size === 186 && rows.every((r, i) => +r[1] === i + 1), 'triagem: linhas 1..186 sem repetir');
  const cnt = {}; rows.forEach(r => cnt[r[2]] = (cnt[r[2]] || 0) + 1);
  T(Object.values(cnt).reduce((a, b) => a + b, 0) === 186, 'triagem: soma das categorias = 186 ' + JSON.stringify(cnt));
  T(cnt.ACR === 28 && cnt["PEND-R"] === 9 && cnt.COB === 61 && cnt["COB-P"] === 26 && cnt.ENS === 40 && cnt.FNT === 20 && cnt.DESC === 2, "triagem: 61+26+28+9+40+20+2"); }
/* V/F: o cabeçalho VERDADERO/FALSO concorda com o argumento de checkTF em TODAS (bloco e banco) */
for (const k of Object.keys(B)) { const h = B[k]; if (!/tf-buttons/.test(h)) continue; const a = (h.match(/checkTF\(this, (true|false)\)/) || [])[1]; const hd = (h.match(/<div class="answer"><p><strong>(VERDADERO|FALSO)/) || [])[1]; T((a === 'true') === (hd === 'VERDADERO'), 'V/F checkTF × cabeçalho ' + k); }
/* perguntas novas apoiadas em slide ou no compilado levam a nota de origem */
for (const n of ['262', '264', '269', '270', '271', '272', '273', '274', '275', '276', '277', '278', '279', '280', '281', '282', '284', '285', '286', '287', '288', '289']) for (const p of ['q', 'bq']) T(/Reconstruida a partir del compilado|Reconstruida a partir de preguntas del compilado/.test(B[p + '-neu' + n]) && /Basada en preguntas de examen|Verdadero o falso · basada en examen/.test(B[p + '-neu' + n]) && !/Pregunta oficial/.test(B[p + '-neu' + n]), 'rótulo de examen e nota de reconstrução ' + p + '-neu' + n);
for (const n of ['270', '271', '272', '273', '274', '275']) T(/se apoya en el slide de la cátedra/.test(B['q-neu' + n]), 'apoio em slide declarado q-neu' + n);
for (const n of ['276', '277', '278', '279', '280', '281', '282', '284', '285', '286', '287', '288', '289']) T(/slide de la cátedra/.test(B['q-neu' + n]), 'apoio em slide declarado q-neu' + n);
/* as 6 perguntas sem apoio em slide nem livro (263, 265–268, 283) foram RETIRADAS da entrega: não podem voltar sem fonte */
for (const n of ['263', '265', '266', '267', '268', '283']) for (const p of ['q', 'bq']) T(!(p + '-neu' + n in B), 'retirada ' + p + '-neu' + n);
T(!/Hipertensión endocraneana sin masa|La corea de Sydenham<\/b> aparece|Dos detalles del edema|síndrome de West<\/b>|3 Hz<\/b> \(tres por segundo\)/.test(cur), 'sem texto de ensino que só o compilado sustentava');
T(/pérdida parcial del contacto<\/b> durante 1 a 2 minutos/.test(B['q-neu115']) && /pérdida parcial del contacto<\/b> durante 1 a 2 minutos/.test(B['bq-neu115']), 'q-neu115 melhorada (consciência) no bloco e no banco');
T(/marcha jacksoniana<\/b> empieza/.test(cur), 'ensina: marcha jacksoniana (slide 1)');
/* q-neu090: a resposta certa é a alternativa «Progresa en estadios N1, N2 y N3…», seja qual for a letra (hoje c) */
for (const p of ['q', 'bq']) { const h = B[p + '-neu090'], L = corrOf(h), o = optsOf(h)['abcd'.indexOf(L)]; T(L === 'c' && /^Progresa en estadios N1, N2 y N3/.test(txt(o)) && txt((h.match(/<div class="answer"><p><strong>[a-d]\) ([\s\S]*?)<\/strong>/) || [])[1]) === txt(o) && /<p>a\) describe el <b>REM<\/b>|a\) describe el REM/.test(txt(h)) || /a\) describe el/.test(txt(h)), 'q-neu090: resposta certa = c) "Progresa en estadios N1, N2 y N3…" e a explicação concorda ' + p); }
/* revisão final: TODA pergunta acrescentada (249–284) declara a origem/reconstrução e que não há clave oficial; as 262/264/269/270–282/284 declaram o slide; q-neu233/234 seguem presentes */
for (let n = 249; n <= 297; n++) if (!GONEIDS.includes(String(n))) for (const p of ['q', 'bq']) { const h = B[p + '-neu' + n]; T(!!h && /<p><i>[^<]*(?:clave|Clave|Reconstruida|reconstruid|recordación|Enunciado)/.test(h), 'nota de origem/reconstrução em ' + p + '-neu' + n); }
for (const n of ['262', '264', '269']) T(/se apoya en el slide de la cátedra/.test(B['q-neu' + n]) && /se apoya en el slide de la cátedra/.test(B['bq-neu' + n]), 'slide declarado q-neu' + n);
for (const n of ['233', '234']) for (const p of ['q', 'bq']) T(!!B[p + '-neu' + n], 'duplicata preservada com o id ' + p + '-neu' + n);
/* rastreabilidade: o documento por arquivo existe, declara 295/195/71 e traz os 281 parágrafos e os 71 itens do Notes */
const RAST = fs.readFileSync(path.join(REPO, 'coordination/source-packs/neurologia-rastreabilidade-provas-v1.md'), 'utf8');
T(/\*\*290 perguntas\*\*/.test(RAST) && /MCQ 193 · V\/F 68 · DEFINE 29/.test(RAST), 'rastreabilidade declara 290/193/68/29');
T((RAST.match(/^\| \d+ \| (?:ACR|COB|COB-P|ENS|FNT|PEND|FRAG) \|/gm) || []).length === 281, 'rastreabilidade traz os 281 parágrafos');
T(/Soma: 8 \+ 203 \+ 32 \+ 23 \+ 6 \+ 2 \+ 7 = \*\*281\*\*/.test(RAST) && /71 entradas = \*\*70 COB \+ 1 COB-P\*\*/.test(RAST), 'rastreabilidade: somas fecham (281 e 71)');
/* 254 e 261: fonte exata declarada; 254 sem a afirmação sobre acúmulo/quedas (não está nos slides) */
for (const p of ['q', 'bq']) { T(/benzodiacepinas de corta duración \(máx\. 2 semanas\)/.test(B[p + '-neu254']) && !/riesgo de caídas/.test(B[p + '-neu254']), 'q254 apoiada no slide 7 ' + p); T(/Farmacología II/.test(B[p + '-neu261']) && /slide de cefaleas/.test(B[p + '-neu261']), 'q261 apoiada em slide + Farmacología II ' + p); }
/* auditoria 25/11: q-neu002 sem a fase rápida como resposta; q-neu181 distingue suspeita clínica de confirmação por TC */
for (const p of ['q', 'bq']) {
  const h2 = B[p + '-neu002'], h1 = B[p + '-neu181'];
  T(/<strong>b\) Desviación tónica lenta de ambos ojos hacia el oído irrigado con agua fría\.<\/strong>/.test(h2) && !/sacudidas rápidas hacia el lado opuesto<\/li>/.test(h2) && /no describe esa fase/.test(h2) && /no demuestra<\/b> que todo el tronco/.test(h2) && !/confirma que el tronco funciona/.test(h2) && !/lesión grave del tronco encefálico, no normalidad/.test(h2), 'q002 sem conclusão absoluta sobre o tronco; limites declarados ' + p);
  T(/qué estudio de imagen se pide de inmediato para confirmarla/.test(h1) && /<strong>d\) Sospecha de ACV hemorrágico/.test(h1) && /La clínica orienta, pero no confirma/.test(h1) && (h1.match(/<li>[a-d]\) Sospecha de /g) || []).length === 4 && !/definen un/.test(h1), 'q181 sospecha × confirmação por TC; 4 alternativas simétricas ' + p);
}
console.log('neu-8a1b (estático): ' + ok + '/' + (ok + bad) + (bad ? ' — ' + bad + ' FALHAS' : ' OK')); process.exit(bad ? 1 : 0);
