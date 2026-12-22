# Fisiopatología II · prova final · lote 13 · ACV hemorrágico (Bloque 23)

**Data:** 22/12/2026 · **Executor:** Claude 5 (temporário) · **Fonte:** `Prova Final_251211` (texto em `/mnt/project-files/coordenacao/fontes/fisio2_provafinal.txt`, seção «ACV Hemorragico», 50 itens, **sem folha de respostas**). Prova real confirmada por Gabriel (20/12). Blocos novos de sistema nervoso em Fisio II: decisão delegada ao gerente (#1412, #1419 mescladas).

## Cobertura (8-A.2)
A cátedra não tem slide de ACV. O **Bloque 23** novo ensina antes de cobrar, pela literatura (Harrison, Robbins y Cotran, Adams y Victor), com nota ao aluno: (1) causas — hipertensão (perforantes, lipohialinose/necrose fibrinoide, Charcot-Bouchard; profundas), angiopatia amiloide (lobares recorrentes), tabela de outras causas (warfarina, trombocitopenia, álcool, cocaína, tumores, micótico, dissecção, MAV/aneurisma); (2) lesão primária — efeito massa, expansão nas primeiras 3 h, PPC = PAM − PIC, CO₂, fluxo perihematoma; (3) lesão secundária — trombina, hemoglobina/ferro/radicais, peroxidação, bilirrubina, microglia, neutrófilos, metaloproteinases, complemento, caspases, edema no tempo (vasogénico 48–72 h); (4) herniações e localizações — uncal, central, cerebelosa, pontina, intraventricular; (5) evolução tardia — macrófagos/hemossiderina, cicatriz glial, atrofia, degeneração axonal.

## Auditoria de duplicatas (8-A.1)
- **Fundidas entre si:** 1+31 (HTA, causa/fator de risco da profunda); 3+32 (amiloide: artérias corticais/leptomeníngeas → lobares recorrentes); 4+15 (efeito mecânico inicial); 9+46 (hemoglobina e ferro → radicais); 11+44 (peroxidação lipídica); 13+45 (apoptose por caspases); 25+29 (cerebelosa: tronco e quarto ventrículo); 43+48 (inflamação tardia → progressão e atrofia); 35+37 (tumores: neovasos, sangramento lobar na explicação); 22+21 (PIC pelo hematoma → PPC); 19+7+16+42 (edema vasogénico: barreira, inflamação, proteínas — cobrado pelo tempo, 48–72 h).
- **Mantidas como distintas:** 2 (Charcot-Bouchard) e 5 (necrose fibrinoide) — lesões diferentes da arteríola; 23 (uncal) e 30 (central).
- **Duplicatas de blocos anteriores (não inseridas):** 8 (edema citotóxico = `b21q10`); 24 (tríade de Cushing = pergunta da tríade no B21). Os itens 7, 16 e 42 também já estavam cobertos por `b21q10` e `b22q12` quanto ao mecanismo; entram só pelo tempo, na `b23` do edema.
- **Pendentes:** nenhum.

## Itens → ids (sem gabarito na prova: resposta pela ciência)
| Item(ns) da prova | id | letra |
|---|---|---|
| 1 y 31 | `b23q01` | b |
| 2 | `b23q02` | c |
| 5 | `b23q03` | a |
| 3 y 32 | `b23q04` | a |
| 33 | `b23q05` | d |
| 36 | `b23q06` | c |
| 39 | `b23q07` | b |
| 34 | `b23q08` | b |
| 35 (y 37) | `b23q09` | c |
| 38 | `b23q10` | a |
| 40 | `b23q11` | b |
| 4 y 15 | `b23q12` | b |
| 6 | `b23q13` | d |
| 22 (y 21) | `b23q14` | c |
| 27 | `b23q15` | d |
| 41 | `b23q16` | b |
| 10 | `b23q17` | d |
| 9 y 46 | `b23q18` | a |
| 11 y 44 | `b23q19` | d |
| 18 | `b23q20` | b |
| 12 | `b23q21` | a |
| 20 | `b23q22` | d |
| 14 | `b23q23` | a |
| 17 | `b23q24` | b |
| 13 y 45 | `b23q25` | c |
| 19 (y 7, 16, 42) | `b23q26` | c |
| 23 | `b23q27` | a |
| 30 | `b23q28` | b |
| 25 y 29 | `b23q29` | a |
| 28 | `b23q30` | c |
| 26 | `b23q31` | c |
| 50 | `b23q32` | d |
| 47 | `b23q33` | a |
| 43 y 48 | `b23q34` | d |
| 49 | `b23q35` | c |

Ids no banco: o mesmo id com sufixo `-bk`, conteúdo idêntico.

## Contagens
- Questões novas: **35** «Basada en preguntas de examen» (bloco 35 = banco 35).
- Banco: 572 → **607** preguntas; 511 → **546** de opção múltipla; 174 → **209** de exame; 22 → **23 blocos**.
- Flashcards: **14** novas no bloco e nas duas grades de `revisaofp2`: 776 → **790**.
- Gabarito: a 9 · b 9 · c 9 · d 8; nenhuma sequência de 3 iguais; nenhum grupo alinhado de 4 é permutação. Posição da correta por comprimento: 1.ª (empatada) 1, 2.ª 13, 3.ª 11, 4.ª 10 — nunca estritamente a mais longa.
- `rm-materia-sistema.js`: `fp2b23: 23` em `FP2_NUM` e `23: 1` em `FP2_SEMVIG` (logotipo).

## Revisor
Agente revisor independente (22/12): **0 P1, 2 P2, P3 leves** — veredito «corrigir os P2 e aprovar». Aplicados:
- **P2** `b23q20`: o distrator «Disminuye los radicales libres» era defensável (a bilirrubina em nível fisiológico é antioxidante) → trocado pelo distrator da própria prova, «Produce una vasodilatación beneficiosa»; resumo e explicação matizados (antioxidante em nível normal, tóxica na concentração do hematoma).
- **P2** `b23q02`: explicação do distrator corrigida («la autorregulación mantiene estable el **flujo**», coerente com PPC = PAM − PIC).
- **P3** `b23q16` e resumo §2: fluxo perihematoma baixo também por menor consumo do tejido. `b23q05`: tirada da pista clínica a conduta não ensinada (reverter anticoagulação).
- P3 não aplicados (aceitos como herdados da prova): pares antônimos em q14/q15/q16, absolutos e distratores fracos que vêm do enunciado original.
- **Codex P1** `b23q13` (+ `-bk`, resumo §2, «Lo esencial» e tarjeta): a explicação negava crescimento do hematoma depois das primeiras horas → qualificada: o período mais comum são as primeiras 3 h, mas com anticoagulantes pode crescer mais tarde, e piora tardia obriga a buscar novo sangramento.
- **Codex P1** `b23q30`: repetia o raciocínio de `b22q24` (formação reticular → coma) → reformulada no mesmo id (e `-bk`) para cobrar a **localização** pelo quadro (coma brusco + pupilas puntiformes + cuadriplejía = protuberância), com putamen, temporal e cerebelo como distratores.
- **Codex P1** `b23q34`: repetia `b22q21` (neuroinflamação → atrofia) → reformulada no mesmo id (e `-bk`) para um discriminador próprio do hematoma: perda neuronal semanas depois, com o hematoma já reabsorvido, pelo **ferro residual** e a inflamação; resumo §5 e tarjeta ajustados.
- Ciência das outras 33, cobertura, duplicatas, fusões, descartes, gabarito, G0 e técnica: **sem problema**.

## Pendências
- Próximo: ACV isquémico (Bloque 24), 50 itens **com** folha de respostas.
