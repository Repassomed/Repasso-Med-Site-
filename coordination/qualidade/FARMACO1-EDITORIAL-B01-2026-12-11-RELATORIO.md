# Farmacología I · Bloque 01 (Farmacocinética) — revisão editorial (11/12/2026)

**Executor:** Claude 4 (rodada horária) · **Arquivo:** `farmacologia.html` (seção `#pk`) · **Grupo:** B (explicação nova de questão) · **Programa editorial de José (10/12).**

## Achados e decisões
| # | Achado | Decisão |
|---|---|---|
| 1 | O «Resumen explicado (desde cero)» repetia, em dois parágrafos, o primer paso hepático e Cl/t½/estado estacionário — já ensinados antes do quiz: primer paso na tabela de vias, na linha «👉 Biodisponibilidad» e na etapa ②; Cl/t½ na etapa ⑤ e na legenda da b01_04 (fórmula t½ ≈ 0,693·Vd/Cl e 4–5 t½); de novo no quadro final «Los 4 parámetros esenciales». | Os 2 parágrafos saem. A tabela LADME e a frase-chave (liposoluble/ionizado) ficam; o key-box «Para recordar» fica. Nenhum conteúdo some do bloco. |
| 2 | Questão «Los fármacos ácidos débiles se absorben mejor en medios alcalinos» (FALSO) e flashcard «Ácido débil · ¿dónde se absorbe?» (2 cópias: bloco + flashcards gerais) diziam só «se absorbe mejor en el estómago», em contradição com o próprio «⚖️ Matiz importante» do bloco (literatura: a maior parte da absorção, mesmo de ácidos fracos, é no intestino delgado — Katzung/Goodman & Gilman). | Gabarito **mantido** (regra cátedra 1º); a explicação e as 2 cópias do flashcard ganham uma linha com o matiz. |
| 3 | Explicação de questão «Mismo concepto que la c, formulado al revés» — remetia à letra «c» de uma lista original que não existe no site. | Reescrita: remete à questão pelo conteúdo («el principal órgano excretor es el hígado»). |
| 4 | «Es un clásico» (meta-linguagem de prova). | Retirado. |

## Verificações
- `quiz-item`: 191 antes = 191 depois; nenhum enunciado, alternativa, gabarito ou id alterado.
- `<div>` balanceadas (0 abertas / 0 sobrando), como na `main`.
- Grifos (Supabase, só `SELECT`): em `pk` há grifos na tabela de vias e na linha «👉 Biodisponibilidad…» → **não tocados**. Dois grifos antigos já estavam órfãos (texto de versão anterior do «Desde cero»); nenhum grifo vigente depende dos parágrafos retirados. Notas/traços: nenhum em `pk`.
- Flashcard alterado: 2 cópias idênticas.

## Limites
- Slides da cátedra de Farmacología I não conferidos nesta rodada; a mudança não altera nenhuma afirmação da cátedra (só retira repetição e acrescenta o matiz da literatura que o bloco já ensinava).

## Revisão por agente separado
Sem P1. P2 aplicados: explicação do ácido fraco sem «se absorbe mejor… estómago» seguido do contrário; «Desde cero» da biotransformação renal reescrito como «confusión inversa». P3 aplicados: «intestino delgado» no flashcard (2 cópias); este relatório corrigido sobre onde Cl/t½ são ensinados. Pré-existente, fora do escopo: flashcard «Base débil — medio ALCALINO (intestino)» simplifica o pH intestinal (≈ 6–7,5).
