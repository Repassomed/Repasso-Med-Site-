# Fisiopatología II · Bloque 16 (`fp2b16`, Diabetes mellitus) · Programa Q · 31/12/2026

Arquivo: `fisiopatologia-ii.html`. Ids `b16q01…b16q58` (sem `b16q31`): 57 questões, cópias `-bk` no `bancofp2` (não mudam). No arquivo as de prova (q18–q58) vêm antes das complementares (q01–q17).

## Questões de prova (40): q18–q30 e q32–q58
- **T1 (q18–q30, q32):** HLA, mimetismo, insulitis, linfocitos T CD8⁺, TNF/IL-1β, autoanticuerpos como achado mais precoce, 70–80 % de destruição, luna de miel, amilina baixa, atrofia exócrina leve, gluconeogénesis sem freio, glucagón aumentado, lipólisis → cetogénesis, diuresis osmótica.
- **Resistência à insulina e síndrome metabólica (q33–q44):** definição, PI3K-Akt, GLUT-4, lípidos intramiocelulares, TNF-α/IRS-1, tejido visceral, macrófagos M1, adiponectina baixa, leptina, hiperinsulinemia compensadora, resistência como evento inicial, endotelio/NO.
- **T2 (q45–q49):** fase rápida, glucotoxicidad/lipotoxicidad, amiloide, efecto incretina, hígado graso.
- **Quadros e complicações (q50–q58):** síndrome hiperosmolar, neuropatía dolorosa, gastroparesia, pie diabético, visão borrosa osmótica, Candida, acantosis, sulfonilureas e hipoglucemia, AGE/poliol/NO.

## Decisão por id (complementares)
| id | decisão | motivo |
|---|---|---|
| q04 | **recolhida** | Caso de 55 anos, obeso, com síndrome metabólico. O enunciado já entrega o dado-chave da q43 (resistência à insulina como evento inicial da síndrome metabólica), e a q42 e a q46 cobrem a hiperinsulinemia compensadora e a fadiga da célula β (lição #1745). Os distratores (autoimunidade, falta de glucagón, insulinoma) caem com isso. «Asintomática durante años» e «infarto» só estão na explicação. |
| q01 | mantida | Metabolismo posprandial normal: nenhuma questão de prova o cobre. |
| q02 | mantida | Célula α produz glucagón: a q29 cobre o glucagón aumentado no T1, não a origem. |
| q03 | mantida (limite) | Reconhecer o T1 em caso clínico (péptido C indetectable + anti-GAD). A q23 só pede o autoanticuerpo como achado precoce, e o enunciado não o entrega; o péptido C só aparece na alternativa correta. Decisão do gerente se preferir recolher. |
| q05 | mantida | V/F sobre péptido C: não é cobrado (aparece só como distrator da q42). |
| q06–q10 | mantida | Critérios diagnósticos, prediabetes, critérios de síndrome metabólico, tamizaje e metas: sem equivalente. |
| q11–q13 | mantida | Insulinas, esquema de duas aplicações e Somogyi: sem equivalente. |
| q14, q15, q16 | mantida | Metformina e acidosis láctica, glitazonas e IC, algoritmo: a q57 só cobre sulfonilureas e hipoglucemia. |
| q17 | mantida | Gliptinas: a q48 cobre o efecto incretina diminuído, não o fármaco. |

Reformuladas: **0**. Um caso novo seria decorativo ou repetiria palavras da resposta correta; q05 e q15 são V/F e um caso inverteria a polaridade. q03, q04, q06–q09 e q16 já são caso ou situação concreta.

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões (bloco / banco) | 57 / 57 | 57 / 57 |
| «Basada en preguntas de examen» | 40 | 40, intactas |
| Complementares visíveis | 17 | 16 |
| Em «➕ Más preguntas complementarias» | 0 | 1 (q04) |

## Alterações no HTML
1. `<details class="video-collapsible rm-mas-complementarias">` no fim do quiz do bloco 16, com a q04 (texto idêntico, mesmo id).
2. Introdução: frase «Una de las complementarias, que repasa un punto ya cubierto, está recogida al final del bloque…» antes de «Tocá la alternativa…».
3. Cópias `-bk` do `bancofp2`: sem mudança.

## Conferido por script
- Lista de `id=` idêntica (1386), 1278 `quiz-item`, 220 `checkTF` e 2412 `class="flashcard"` iguais.
- `<div>` abertos = fechados (10686); `<details>` 9 → 10 (o novo).
- O item movido tem texto idêntico ao original. Alternativas, letras, explicações, gabaritos e flashcards: 0 mudanças.
- O clique nas alternativas usa `normalizeOne` por `.quiz-item` em `assets/app-core.js`, sem depender de posição. Não testado em navegador.

## Pendências
1. Flashcards não tocados (sem Supabase neste runner). Conferir `user_highlights` de `fp2b16` antes de podar.
2. Não vi o site renderizado.
3. Decisão do gerente: q03 está no limite.
