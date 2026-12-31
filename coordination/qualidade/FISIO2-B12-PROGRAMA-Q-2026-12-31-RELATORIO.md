# Fisiopatología II · Bloque 12 (`fp2b12`, Enfermedad inflamatoria intestinal) · Programa Q · 31/12/2026

Arquivo: `fisiopatologia-ii.html`. A seção `fp2b12` fica depois da `fp2b02`, fora da ordem numérica; nos flashcards aparece como «bloque 03».

## Questões de prova (2)
- **q22**: Crohn × colitis ulcerosa, achado anatomopatológico distintivo (transmural, salteado, granulomas no caseificantes).
- **q23** (completar): receptores citosólicos NOD (NOD2) e a patogenia do Crohn.

## Decisão por id (complementares)
| id | decisão | motivo |
|---|---|---|
| q06 | **recolhida** | Pergunta o que são os NOD. Quem sabe pela q23 que são receptores citosólicos da imunidade inata elimina os 3 distratores (membrana de linfocitos B, anticuerpos, enzimas lisosomales). «Células de Paneth» e «PAMP/DAMP» só estão na alternativa correta (#1735). |
| q15 | **recolhida** | V/F «na CU a inflamação atravessa todas as camadas»: se resolve sabendo que a transmuralidade distingue o Crohn (q22). Fístulas e estenoses só aparecem na afirmação. |
| q19 | **recolhida** (limite) | Caso clínico cujo enunciado já entrega «lesiones salteadas» e «granulomas no caseificantes», o dado-chave da q22 (lição #1745). Os distratores (tumor, CU, hemorroides) caem com isso. É um dos dois casos de aula; a introdução continua dizendo que dois casos estão no bloco (q20 segue visível). |
| q01–q05 | mantida | Definição de EII, prevalência, genética, herança e tabaco: sem equivalente nas 2 de prova. |
| q07, q08 | mantida | NOD1 × NOD2 e porção que recruta caspasas: além da q23, que só pede o nome NOD. q08 é V/F, um caso inverteria a polaridade. |
| q09 | mantida | Passos da patogenia: a q23 só cobre um deles. |
| q10 | mantida | Localização do Crohn: o distrator «esófago y estómago» pega quem só sabe a q22. |
| q11, q12 | mantida | Empedrado e úlceras aftosas × lineales: sem equivalente. |
| q13 | mantida | Fístula enterovesical em caso: a q22 não pergunta complicações. |
| q14 | mantida | Distribuição da CU: o distrator b (começa no íleon terminal) não cai só com a q22. |
| q16 | mantida | O distrator b (metaplasia intestinal) pega quem só sabe a q22. |
| q17, q18, q20, q21 | mantida | Seudopólipos, classificação do brote, eritema nudoso, manifestações extraintestinales: sem equivalente. |

Reformuladas: **0**. Um caso novo seria decorativo ou repetiria palavras da resposta correta; q08, q15 e q21 são V/F.

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões (bloco / banco) | 23 / 23 | 23 / 23 |
| «Basada en preguntas de examen» | 2 | 2, intactas |
| Complementares visíveis | 21 | 18 |
| Em «➕ Más preguntas complementarias» | 0 | 3 (q06, q15, q19) |

## Alterações no HTML
1. `<details class="video-collapsible rm-mas-complementarias">` no fim do quiz do bloco 12, com q06, q15 e q19 (texto idêntico ao original, mesmo id).
2. Introdução: frase «Tres de las complementarias, que repasan puntos ya cubiertos, están recogidas al final del bloque…» antes de «Tocá la alternativa…».
3. Cópias `-bk` do `bancofp2`: sem mudança.

## Conferido por script
- Lista de `id=`, nº de `quiz-item`, `checkTF` e flashcards idênticos aos da `main`. `<div>` abertos = fechados; `<details>` 6 → 7 (um novo).
- Alternativas, letras, explicações, gabaritos, flashcards: 0 mudanças. O clique usa `normalizeOne` (`assets/app-core.js`) por `.quiz-item`, sem depender de posição. Não testado em navegador.

## Pendências
1. Flashcards não tocados (sem Supabase neste runner): conferir `user_highlights` de `fp2b12` antes de podar.
2. Não vi o site renderizado.
3. Decisão sua: q19 está no limite (caso de aula). Para mantê-la visível, mover de volta, mesmo id.
