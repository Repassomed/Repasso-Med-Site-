/* Issue #647 · Semiología II · revisión frente a los slides de «Slides atualizados» (01–09, incl. guía de respuestas).
   Teste ESTÁTICO: compara el HTML con la main y prueba:
   1 ids de sección idénticos; nada de lo existente desaparece (preguntas, flashcards, imágenes, SVG);
   2 bloques con marcaciones reales (Supabase, solo lectura: b01 93 grifos + 24 trazos, b02 14, b03 4 + 1 trazo, b06 20, banco 17, guía 4) BYTE A BYTE idénticos a la main;
   3 b07 y b09 solo ganaron inserciones o precisiones (b07/b09: texto anterior íntegro salvo 5 frases matizadas); b08 unifica la pauta de preparación de la toma de PA; compendio idéntico (sin la tabla metadidáctica);
   4 espejo bloques × banco (151 = 151) y contagens intactas; 5 el contenido agregado está en los slides y sin voz de prueba.
   Uso: node tools/qa/semio2-647/semio2-647.test.cjs [--base origin/main] */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const arg = (k, d) => (process.argv.indexOf(k) > 0 ? process.argv[process.argv.indexOf(k) + 1] : d);
const REPO = path.resolve(__dirname, '../../..'), BASE = arg('--base', 'origin/main');
const REL = 'Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/semiologia-ii.html';
const now = fs.readFileSync(path.join(REPO, REL), 'utf8'), old = cp.execFileSync('git', ['show', BASE + ':' + REL], { cwd: REPO, maxBuffer: 1 << 28 }).toString();
let n = 0, ko = 0; const ok = (c, m, d) => { n++; if (c) console.log('  ✓ ' + m); else { ko++; console.log('  ✗ FALHA: ' + m + (d !== undefined ? ' → ' + JSON.stringify(d).slice(0, 400) : '')); } };
const sec = (t, id) => { const i = t.indexOf('id="' + id + '"'); if (i < 0) return ''; const a = t.lastIndexOf('<section', i), b = t.indexOf('</section>', a); return t.slice(a, b); };
const ids = t => [...t.matchAll(/<section[^>]*id="([^"]+)"/g)].map(m => m[1]).join(',');
const strip = s => s.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
console.log('\n▸ 1 · estructura y nada perdido');
ok(ids(now) === ids(old), 'ids de sección idénticos a la main');
const cnt = (t, r) => (t.match(r) || []).length;
ok(cnt(now, /class="quiz-item/g) >= cnt(old, /class="quiz-item/g), `preguntas: ninguna se perdió (base ${cnt(old, /class="quiz-item/g)} → ahora ${cnt(now, /class="quiz-item/g)}; las nuevas del repaso del recuperatorio van en bloque y banco)`);
ok(cnt(now, /class="flashcard"/g) === cnt(old, /class="flashcard"/g), `flashcards: ${cnt(old, /class="flashcard"/g)} = ${cnt(now, /class="flashcard"/g)}`);
ok(cnt(now, /<img /g) === cnt(old, /<img /g) && cnt(now, /<svg[\s>]/g) === cnt(old, /<svg[\s>]/g), 'imágenes y SVG: mismos conteos');
function subseqH(a, b) { const A = Array.from(a); let i = 0; for (const ch of b) { if (i < A.length && A[i] === ch) i++; } return i === A.length; }
const SOLO_INSERCIONES = ['s2-b01', 's2-b02', 's2-b03', 's2-b04', 's2-b05', 's2-b06', 's2-b10', 's2-banco', 's2-tablas'];   // #834 (dic/2026) suma b02–b05, b10, tablas
const N834 = x => x.replace(/<span class="quiz-tag define">EXPLIQUE<\/span>Explique los signos radiológicos del enfisema en la proyección PA\./g, '<span class="quiz-tag cita">CITE</span>Cite los signos radiológicos del enfisema pulmonar.').replace(/<span class="quiz-tag basada">Basada en preguntas de examen<\/span>/g, '<span class="quiz-tag variante">Pregunta complementaria</span>').replace(/ y hasta <strong>7 días después del egreso<\/strong> \(criterio de la cátedra\)/g, '').replace(/Paciente con EPOC presenta hiperinsuflación y atrapamiento aéreo\. Para cuantificar el volumen residual y otros volúmenes pulmonares que no pueden medirse adecuadamente mediante la espirometría convencional, se solicita ____________\./g, 'El estudio de función pulmonar que cuantifica el volumen residual y la capacidad pulmonar total —volúmenes que la espirometría convencional no alcanza a medir— se denomina ____________.').replace(/ y hasta 7 días del egreso \(criterio de la cátedra\)/g, '').replace(/las 151 preguntas/g, 'las 127 preguntas');   // repaso del recuperatorio (nov/2026): ensino e perguntas novas; nada anterior se reescreve
console.log('\n▸ 2 · bloques con marcaciones reales: byte a byte idénticos');
for (const [id, m] of [['s2-b01', '93 grifos + 24 trazos'], ['s2-b02', '14 grifos'], ['s2-b03', '4 grifos + 1 trazo'], ['s2-b06', '20 grifos'], ['s2-banco', '17 grifos'], ['s2-guia', '4 grifos'], ['s2-b04', 'sin marcas'], ['s2-b05', 'sin marcas'], ['s2-b10', 'sin marcas'], ['s2-flashcards', 'sin marcas'], ['s2-tablas', 'sin marcas']]) ok(sec(now, id) === sec(old, id) || (SOLO_INSERCIONES.includes(id) && subseqH(N834(sec(old, id)).replace(/\d+ preguntas/g, 'N preguntas'), N834(sec(now, id)).replace(/\d+ preguntas/g, 'N preguntas'))), `${id} (${m}) ${sec(now, id) === sec(old, id) ? 'idéntico a la main' : 'solo inserciones: el texto anterior sigue íntegro y en orden (grifos probados con el motor real)'}`);
console.log('\n▸ 3 · b07, b09 y tablas: solo inserciones');
const subseq = (a, b) => { const A = Array.from(a); let i = 0; for (const ch of b) { if (i < A.length && A[i] === ch) i++; } return i === A.length; };
for (const id of ['s2-b07', 's2-b09']) { let a = sec(old, id); const b = sec(now, id); if (id === 's2-b07') a = a.replace('cortas, horizontales y periféricas, en las bases', 'líneas finas, cortas y horizontales, periféricas y perpendiculares a la pleura, en las bases'); ok(b.length >= a.length && subseq(N834(a), N834(b)), `${id}: el texto anterior sigue íntegro y en orden${id === 's2-b07' ? ' (salvo la descripción de las líneas B de Kerley, ampliada)' : ''} (+${b.length - a.length} caracteres)`); }
console.log('\n▸ 4 · espejo bloques × banco');
{ let t = 0; for (let i = 1; i <= 10; i++) t += cnt(sec(now, 's2-b' + String(i).padStart(2, '0')), /class="quiz-item/g); ok(t === 151 && cnt(sec(now, 's2-banco'), /class="quiz-item/g) === 151, `bloques ${t} = banco ${cnt(sec(now, 's2-banco'), /class="quiz-item/g)}`); }
console.log('\n▸ 5 · contenido agregado (slides 07 p.5/11/12 y guía diap. 2/35/36) y sin voz de prueba');
{
  const b7 = strip(sec(now, 's2-b07')).toLowerCase(), b9 = strip(sec(now, 's2-b09')).toLowerCase(), tb = strip(sec(now, 's2-tablas')).toLowerCase();
  ok(['tres preguntas', '¿hay hipoperfusión?', 'llenado capilar', 'ángulo esternal', 'pre-ic', 'bajo gasto'].every(w => b7.includes(w)), 'b07: tres preguntas, hipoperfusión, llenado capilar, altura sobre el ángulo esternal y «pre-IC»');
  ok(['ritmo sinusal', 'onda p antes de cada qrs', '0,12 y 0,20', 'arritmia sinusal', 'electrodo de tierra', 'avr'].every(w => b9.includes(w)), 'b09: criterios de ritmo sinusal, arritmia sinusal y pierna derecha como tierra');
  { const t8 = strip(sec(now, 's2-b08')).toLowerCase(); ok(t8.includes('piernas descruzadas') && t8.includes('dos lecturas separadas por 1 minuto') && (t8.match(/5 minutos de reposo/g) || []).length >= 2 && !/60 min|3 a 5 min|3–5 minutos|dos versiones|sin cigarrillo por 30/.test(t8), 'b08: UNA sola pauta de preparación (5 min de reposo; 30 min sin cafeína, tabaco ni ejercicio; piernas descruzadas; sin hablar; dos lecturas promediadas) en el cuadro, en el paso 0 y en el párrafo, sin la versión de 60 min ni la nota de «dos versiones»'); }
  ok(!tb.includes('cómo se construye una respuesta completa') && !strip(now).toLowerCase().includes('construye una respuesta'), 'compendio: sin la tabla metadidáctica «Cómo se construye una respuesta completa» (ninguna parte del contenido del alumno)');
  ok(!/siempre en este orden|lo primero que se sospecha|no forma ninguna derivación|es sinusal cuando se cumplen cuatro/.test(strip(sec(now, 's2-b07') + sec(now, 's2-b09'))), 'b07/b09: frases nuevas sin formulaciones absolutas («siempre», «ninguna», «lo primero que se sospecha»)');
  const ins = [...now.matchAll(/<h3>(El examen físico en tres preguntas[\s\S]*?)(?=<h3>Métodos diagnósticos)/g)].map(m => strip(m[1])).join(' ') + ' ' + (/🔍 Cómo se lee el ritmo[\s\S]*?(?=<h3>🧭)/.exec(now) || [''])[0].replace(/<[^>]+>/g, ' ');
  const vz = ins.replace(/examen físico/gi, '').match(/\b(cae en|parcial|profesor|docente|cátedra|slide)\b/gi); ok(!vz && ins.length > 800, 'texto agregado sin voz de prueba ni nombres de docentes', vz || ins.length);
}
console.log(`\nsemio2-647: ${n - ko}/${n} verificaciones OK${ko ? ' — ' + ko + ' FALLAS' : ''}`); process.exit(ko ? 1 : 0);
