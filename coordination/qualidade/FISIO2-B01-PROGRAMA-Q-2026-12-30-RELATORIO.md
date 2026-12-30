# Fisiopatología II · Bloque 01 (fp2b01, Esófago) · Programa Q · 30/12/2026

Arquivo analisado: `netlify/functions/materias-privadas/fisiopatologia-ii.html`. **O HTML não foi alterado.** Só este relatório.

## Estrutura conferida
- Bloco: 29 questões `b01q01…b01q29` (ids sem `q-`). Introdução «29 preguntas: 3 basadas en exámenes… y 26 complementarias» **já está correta** (conferido: 3 de exame = q24, q27, q28; 26 complementares).
- Banco geral `bancofp2`: tem cópia de cada questão com id `b01qNN-bk` (mesmo texto). Como nada mudou, bloco = banco.
- Clique nas alternativas: `normalizeOne` em `assets/app-core.js` varre cada `.quiz-item` com `ul.options` e `.answer` e lê a letra do `<strong>`; não depende de posição. Um `<details class="video-collapsible rm-mas-complementarias">` não o quebra (e as regras de `rm-layout.js`/`rm-materia-nav.js` já o excluem da contagem de vídeos). Não houve necessidade de usá-lo neste bloco. O bloco 01 não tem nenhum `<details>` hoje.

## Questões de prova
- q24: achados baritados do espasmo esofágico difuso (sacacorchos).
- q27 (V/F): na acalasia há perda, não hipertrofia, das neurônios inibidores de Auerbach → FALSO.
- q28: manometria com peristalse de alta amplitude e EEI relaxa → esôfago em quebra-nozes.

## Decisão por id
| id | decisão | motivo |
|---|---|---|
| q24, q27, q28 | mantidas | prova |
| q01 | mantida | já é caso; diagnóstico de acalasia, que a q27 não exige |
| q02 | mantida | já é caso; Barrett/refluxo, sem equivalente |
| q03 | mantida | tríada da acalasia; a q27 só pede a lesão neuronal; caso novo repetiria palavras da resposta |
| q04 | mantida | já é caso; Chagas → plexo mientérico, a q27 não cobre |
| q05, q25 | mantidas | condutas/dados «según la cátedra»; atribuição preservada (#1734) |
| q06–q08 | mantidas | ERGE e Barrett, sem equivalente |
| q09–q12 | mantidas | Mallory-Weiss e hipertensão portal, sem equivalente |
| q13–q16 | mantidas | câncer e esofagite eosinofílica, sem equivalente; q15 é V/F (caso inverteria a polaridade) |
| q17 | mantida | local do plexo de Auerbach além do «perdem-se as inibidoras» da q27 |
| q18–q21 | mantidas | deglutição e disfagia, sem equivalente (q21 V/F) |
| q22 | mantida | diferença lesional idiopática × chagásica, além da q27 |
| q23 | mantida | já é caso; câncer sobre acalasia |
| q26 | mantida | conduta atribuída à cátedra (#1734) |
| q29 | mantida | sintoma cardinal; caso novo entregaria «pirosis» ou seria decorativo |

Recolhidas: **0**. Reformuladas: **0**. Nenhuma complementar exige exatamente o mesmo conhecimento de q24/q27/q28 (#1730, #1735, #1737, #1741–#1743): espasmo difuso e cascanueces não têm complementar, e a q27 cobre só a lesão neuronal da acalasia.

## Contagens (antes = depois)
| | Antes | Depois |
|---|---|---|
| Questões (bloco / banco `-bk`) | 29 / 29 | 29 / 29 |
| Basada en preguntas de examen | 3 | 3 |
| Complementares visíveis | 26 | 26 |
| Recolhidas | 0 | 0 |

## Pendências
1. Flashcards: não tocados (sem Supabase neste runner); conferir `user_highlights` de `fp2b01` antes de qualquer poda.
2. Não vi o site renderizado.
3. Possível próxima passada: decidir se complementares de recordação pura (q10 5 mmHg, q29) merecem caso, o que exigiria cuidado para não dar pista.
