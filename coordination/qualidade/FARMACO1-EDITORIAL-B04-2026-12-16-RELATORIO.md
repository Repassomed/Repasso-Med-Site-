# Farmacología I · Bloque 04 (Placa motora y bloqueadores neuromusculares) — revisão editorial (16/12/2026)

**Executor:** Claude 4 (rodada horária) · **Arquivo:** `farmacologia.html` (seção `#placa-motora` + 2 flashcards no mazo geral) · **Grupo:** B.
**Fonte da cátedra:** `2 - Placa Neuromuscular.pdf` (Drive `1JMzigQJ2G42r_SOy8Jh0GYRU86-xcsqf`, 16 págs., lidas inteiras). **Literatura:** Guyton/Ganong (placa, umbral), Katzung / Goodman & Gilman (bloqueadores).

## Achados e decisões
| # | Achado | Decisão |
|---|---|---|
| 1 | A placa era definida 3 vezes e a comparação despolarizante × não despolarizante aparecia em 2 tabelas e 4 caixas/frases. | «Desde cero» fica só com a sequência de 5 passos; as duas tabelas viram uma, com todas as linhas (mecanismo, fasciculações, colinesterase plasmática, antimuscarínico, sugammadex, adversos). |
| 2 | Faltavam pontos da cátedra: 3 componentes da placa, teloglia, pregas, receptor com 5 subunidades e sítio nas α, potencial de placa × umbral, acoplamento excitação-contração, unidade motora. | Duas seções novas curtas. |
| 3 | Miastenia e Lambert-Eaton (cátedra, págs. 10 e 13) não estavam no bloco; toxina botulínica só em flashcard; dantroleno só em flashcard e figura. | Tabela «antes o después de la hendidura» (5 causas, pela cátedra) e parágrafo que separa miastenia × Lambert-Eaton pelo esforço; dantroleno na tabela. |
| 4 | Figuras 2 e 3 ficavam dentro/depois das perguntas. | Passam para antes delas (resumo ensina → questão cobra). Arquivos e `onclick` iguais. |
| 5 | Margem: «La pregunta suele ser justamente…» (estratégia de prova). | Trocada pela razão do mecanismo. |
| 6 | Flashcards novos (2, iguais no bloco e no mazo geral): estrutura do receptor Nm; miastenia × Lambert-Eaton. | 412 → 416 cópias. |

## Divergências cátedra × literatura (cátedra mantida, literatura rotulada)
- Umbral do potencial de placa: gráfico da aula ≈ −20 mV × textos ≈ −50 mV.
- Subunidade γ (aula) × ε no músculo adulto.
- A aula chama a D-tubocurarina de «derivado sintético del curare»; ela é um alcaloide natural do curare. O site diz «el relajante que se obtiene de él».

## Fora do bloco, de propósito
- Tipos de fibra muscular (1, 2A, 2B, 2C) e unidades fásicas/tónicas (págs. 9 e 14–16 da aula): fisiologia do músculo, sem relação com os fármacos do bloco. Se José quiser, entram numa tabela recolhida.

## Antes / depois (G0 §13)
1. **Mecanismo.** Antes: «La placa queda despolarizada y no puede volver a responder». Depois: a succinilcolina são duas moléculas de ACh unidas, por isso ativa o receptor; a acetilcolinesterase não a degrada, a placa não se repolariza e deixa de responder.
2. **Comparação.** Antes: nada sobre miastenia no bloco. Depois: miastenia cansa porque faltam receptores; Lambert-Eaton melhora com a repetição porque o Ca²⁺ se acumula na terminal.
3. **Integração.** Antes: «hipertermia maligna» só como nome na lista. Depois: ligada ao receptor de rianodina e ao dantroleno.

## Verificações
- 191 `quiz-item` antes e depois, byte a byte iguais (4 do bloco). Nenhum enunciado, alternativa, gabarito ou id alterado. Tags balanceadas.
- Supabase (só leitura): 0 grifos, 0 notas e 0 traços em `placa-motora`; `farmacologia` sem linha em `rm_materia_rollout`.

## Revisão por agente separado
Sem P1. **P2 aplicados:** canais de Na⁺ inativados na succinilcolina; hipertermia maligna completa (halogenados, Ca²⁺ sem controle); limite da neostigmina no bloqueio profundo. **P2 não aplicado:** tipos de fibra (omissão declarada acima; opcional para José). **P3 aplicados:** 12 de 14 (redação, toxina, relaxamento, ptose, hiperpotasemia, neostigmina na miastenia, notas de literatura, «flácida»). Não aplicado: enxugar a repetição «não reverte com neostigmina» (fica na margem, na tabela e na caixa final, uma vez cada).
