'use strict';
/* Oftalmología · lote de los 2 PDF de parcial (P1 y P2+REC, 02/12/2026): desfaz EXATAMENTE a inserção das 16 perguntas novas
   (q-oft210…225 e bq-) e a reclassificação de q-oft026 (Brückner), devolvendo o arquivo ao estado da `main` aa7b3ad0.
   Serve para provar «só adições + 1 reclassificação» (byte a byte) e para manter o teste antigo (oft-exame-1125), que compara com a base anterior. */
const NOVAS = []; for (let i = 210; i <= 225; i++) NOVAS.push(i);
const TOT = 16, EXA_ANT = 14, COMP_ANT = 195, TOT_ANT = 209;
/* texto original (main) do parágrafo de cabeçalho de cada bloco que mudou */
const HDR = {
  '01': '20 preguntas sobre la Unidad I: 19 escritas a partir del contenido de la cátedra (complementarias) y 1 basada en preguntas de examen.',
  '02': '16 preguntas sobre la Unidad II: 15 escritas a partir del contenido de la cátedra (complementarias) y 1 basada en preguntas de examen.',
  '03': '15 preguntas complementarias sobre la Unidad II, escritas a partir del contenido de la cátedra.',
  '04': '15 preguntas complementarias sobre la Unidad III, escritas a partir del contenido de la cátedra.',
  '06': '15 preguntas complementarias sobre la Unidad IV, escritas a partir del contenido de la cátedra.',
  '11': '11 preguntas: 8 escritas a partir del contenido de la cátedra (complementarias) y 3 basadas en preguntas de examen.',
  '13': '11 preguntas: 8 escritas a partir del contenido de la cátedra (complementarias) y 3 basadas en preguntas de examen.',
  '10': '9 preguntas: 8 escritas a partir del contenido de la cátedra (complementarias) y 1 basada en preguntas de examen.',
  '14': '9 preguntas: 8 escritas a partir del contenido de la cátedra (complementarias) y 1 basada en preguntas de examen.'
};
const BANK = { '01': [5, 20], '10': [1, 9], '03': [2, 15], '04': [1, 15], '06': [1, 15], '11': [1, 11], '13': [4, 11], '14': [1, 9] }; /* [novas, total original] */
module.exports = function reverter(h) {
  let t = h;
  for (const i of NOVAS) for (const p of ['q', 'bq']) t = t.replace(new RegExp('\\n<div class="quiz-item" id="' + p + '-oft' + i + '">[\\s\\S]*?</div></div>'), '');
  for (const [n, p] of Object.entries(HDR)) t = t.replace(new RegExp('(Preguntas del bloque ' + n + '</h3>\\s*<p>)[^<]*(</p>)'), (m, a, b) => a + p + b);
  for (const [n, [k, orig]] of Object.entries(BANK)) t = t.replace(new RegExp('(<div class="rmc-bank-sub">Bloque ' + n + ' ·[^<]*<small>)\\d+ preguntas'), (m, a) => a + orig + ' preguntas');
  const X = EXA_ANT + TOT + 1, C = COMP_ANT - 1, T = TOT_ANT + TOT;
  t = t.replace('<h3>Las ' + T + ' preguntas de la materia, juntas y en orden</h3>', '<h3>Las ' + TOT_ANT + ' preguntas de la materia, juntas y en orden</h3>')
    .replace('<span>' + T + ' preguntas</span>', '<span>' + TOT_ANT + ' preguntas</span>')
    .replace('<span>' + X + ' de exámenes · ' + C + ' complementarias</span>', '<span>' + EXA_ANT + ' de exámenes · ' + COMP_ANT + ' complementarias</span>');
  t = t.replace(/<p>La cátedra no puso a disposición un banco de exámenes de esta materia\. De las <b>\d+ preguntas<\/b>[\s\S]*?<\/p>/, '<p>La cátedra no puso a disposición un banco de exámenes de esta materia. De las <b>209 preguntas</b>, <b>195 están escritas a partir del contenido de la cátedra</b> y van rotuladas como complementarias; <b>14 están basadas en preguntas de examen</b> (fotos de una prueba de la materia). Esas 14 <b>no traen clave oficial</b>: la respuesta fue verificada contra los slides. Preguntas de exámenes disponibles: <b>19</b>. Aprovechadas: <b>14</b> (4 ya estaban cubiertas por preguntas existentes y 1 queda pendiente por una contradicción en la fuente).</p>');
  t = t.replace(/     \d+ preguntas van rotuladas como complementarias y \d+ como «Basada en preguntas de examen»\n     \(fotos de una prueba, 25\/11\/2026, y dos parciales en PDF, 02\/12\/2026; sin clave oficial: respuestas verificadas contra los slides\)\./, '     195 preguntas van rotuladas como complementarias y 14 como «Basada en preguntas de examen»\n     (fotos de una prueba, 25/11/2026; sin clave oficial: respuestas verificadas contra los slides).');
  for (const id of ['q-oft026', 'bq-oft026']) {
    t = t.replace(new RegExp('(<div class="quiz-item" id="' + id + '">\\s*<p class="quiz-question">)<span class="quiz-tag oficial">Basada en preguntas de examen</span>([\\s\\S]*?)<p><i>Reclasificada a «Basada en preguntas de examen»[^]*?</i></p>(</div></div>)'),
      (m, a, b, c) => a + '<span class="quiz-tag variante">Pregunta complementaria</span>' + b + c);
  }
  return t;
};
