'use strict';
/* Neurología · lote das 20 fotos de prova (29/11, enviadas em 01/12): desfaz EXATAMENTE a inserção das 20 perguntas novas
   (q-neu298…318 e bq-) e a reclassificação de q-neu217, devolvendo o arquivo ao estado da `main` aa7b3ad0.
   Serve para provar «só adições + 2 reclassificações» (byte a byte) e para manter os testes antigos, que comparam com a base anterior. */
const NOVAS = []; for (let i = 298; i <= 318; i++) if (i !== 315) NOVAS.push(i); /* q-neu315 saiu: duplicata semântica de q-neu098 (parecer 02/12); o id nunca foi publicado */
const POR_BLOCO = { '02': [1, 0], '03': [1, 0], '04': [2, 0], '05': [2, 0], '07': [1, 0], '09': [2, 0], '12': [1, 0], '15': [2, 0], '16': [1, 0], '17': [1, 0], '18': [1, 0], '23': [1, 0], '25': [1, 1], '26': [1, 0], '27': [2, 0] }; /* [novas, reclassificadas] */
const TOT = 20, MCQ = 13, VF = 3;
module.exports = function reverter(h) {
  let t = h;
  /* 02/12 · duplicatas históricas: desfaz o alias (hidden + data-rm-alias) e as contagens «disponíveis» (315 → 317, MCQ 209 → 210, blocos 03 e 09) */
  t = t.replace(/(<div class="quiz-item" id="b?q-neu(?:289|234)") hidden data-rm-alias="[^"]*">/g, '$1>');
  t = t.replace(' Se muestran 315 preguntas distintas: dos que se repetían en otro bloque se conservan como registro histórico (alias) y no se muestran dos veces.', '');
  t = t.replace(/(Preguntas del bloque 03<\/h3>\s*<p>)13 preguntas/, '$114 preguntas').replace(/(Preguntas del bloque 09<\/h3>\s*<p>)8 preguntas/, '$19 preguntas')
    .replace(/(<div class="rmc-bank-sub">Bloque 03 ·[^<]*<small>)13 preguntas/, '$114 preguntas').replace(/(<div class="rmc-bank-sub">Bloque 09 ·[^<]*<small>)8 preguntas/, '$19 preguntas')
    .replace('<span>315 preguntas</span>', '<span>317 preguntas</span>').replace('<h3>Las 315 preguntas', '<h3>Las 317 preguntas').replace('<div><b>315</b><span>Preguntas', '<div><b>317</b><span>Preguntas').replace('<div><b>209</b><span>MCQ', '<div><b>210</b><span>MCQ');
  for (const i of NOVAS) for (const p of ['q', 'bq']) t = t.replace(new RegExp('\\n<div class="quiz-item" id="' + p + '-neu' + i + '">[\\s\\S]*?</div></div>'), '');
  for (const [n, [k, r]] of Object.entries(POR_BLOCO)) {
    t = t.replace(new RegExp('(Preguntas del bloque ' + n + '</h3>\\s*<p>)(\\d+) preguntas(?:: (\\d+) tomadas de los exámenes de la cátedra y (\\d+) complementarias| tomadas de los exámenes de la cátedra)'), (m, a, tot, x, y) =>
      x === undefined ? a + (+tot - k) + ' preguntas tomadas de los exámenes de la cátedra' : a + (+tot - k) + ' preguntas: ' + (+x - k - r) + ' tomadas de los exámenes de la cátedra y ' + (+y + r) + ' complementarias');
    if (k) t = t.replace(new RegExp('(<div class="rmc-bank-sub">Bloque ' + n + ' ·[^<]*<small>)(\\d+) preguntas'), (m, a, tot) => a + (+tot - k) + ' preguntas');
  }
  t = t.replace('<span>' + (297 + TOT) + ' preguntas</span>', '<span>297 preguntas</span>').replace('<h3>Las ' + (297 + TOT) + ' preguntas', '<h3>Las 297 preguntas')
    .replace('<div><b>' + (297 + TOT) + '</b><span>Preguntas', '<div><b>297</b><span>Preguntas').replace('<div><b>' + (197 + MCQ) + '</b><span>MCQ', '<div><b>197</b><span>MCQ').replace('<div><b>' + (69 + VF) + '</b><span>Verdadero', '<div><b>69</b><span>Verdadero');
  for (const id of ['q-neu217', 'bq-neu217']) {
    t = t.replace(new RegExp('(<div class="quiz-item" id="' + id + '">\\s*<p class="quiz-question">)<span class="quiz-tag oficial">Basada en preguntas de examen</span>([\\s\\S]*?)<p><i>Reclasificada a «Basada en preguntas de examen»[^]*?</i></p>(</div></div>)'),
      (m, a, b, c) => a + '<span class="quiz-tag variante">Pregunta complementaria</span>' + b + c);
  }
  return t;
};
