# Dermatología · enxugar complementares (decisão 20 de José, 08/12/2026)

**Executor:** Claude 4 (rodada horária, 10/12/2026 ~14:00 UTC) · **Base:** main `a445fa0` · **Grupo A** (§2 do PLANO: mecânico, já decidido) · modelo da #1026, #1032, #1098, #1100 e #1103.

## Regra aplicada
Em bloco com **≥ 10 questões de prova**, a complementar que repete um ponto já cobrado por uma questão de prova **do mesmo bloco** é recolhida. Critério 8-A.1: um aluno que acertou a de prova pode errar a complementar por não saber algo a mais? Se não → recolhida. **Na dúvida, fica visível.**

**Como (opção 2):** nada sai da página. As recolhidas ficam **no mesmo bloco, com o mesmo id e texto idêntico**, dentro de `<details class="video-collapsible rm-mas-complementarias">` «➕ Más preguntas complementarias», fechado por padrão, no fim da `quiz-section` do bloco. Dermatología **não tem banco geral**.

## Blocos elegíveis (contagem da main a445fa0)
| Seção | Prova | Complementares | Recolhidas | Visíveis depois |
|---|---|---|---|---|
| dermb02 (lesiones elementales) | 23 | 10 | 1 | 9 |
| dermb04 (parasitosis) | 17 | 8 | 0 | 8 |
| dermb05 (piodermitis) | 23 | 2 | 2 | 0 |
| dermb06 (micosis) | 19 | 3 | 0 | 3 |
| dermb08 (acné y rosácea) | 12 | 5 | 0 | 5 |
| dermb09 (virosis) | 10 | 4 | 0 | 4 |
| **Total** | | **32** | **3** | **29** |

Demais blocos: < 10 de prova.

## Recolhidas
| id | Ponto | Já cobrado por (questão de prova do bloco) |
|---|---|---|
| q-derma16 | V/F: lesão primária × secundária (definição) | q-derma02-14 (exige classificar vesícula = primária e costra serosa = secundária) |
| q-derma05-03 | absceso fluctuante → drenagem | q-derma05-10 (colecciones fluctuantes → drenaje + antibiótico; explica que o antibiótico não penetra na cavidade) |
| q-derma05-05 | V/F: escara negra + edema em trabalhador de matadero = *B. anthracis*, não *S. aureus* | q-derma05-11 e q-derma05-18 (carbunco cutáneo; a explicação da 05-11 traz a mesma distinção dos dois «ántrax») |

## Mantidas visíveis (ponto que nenhuma de prova do bloco cobra)
- **dermb02:** erosão × úlcera (q-derma13); fundamento da diascopia eritema × púrpura (q-derma15 — na dúvida); púrpura palpável = vasculite (q-derma17); bolha subepidérmica com Nikolsky negativo (q-derma18); eritrodermia > 90 % (q-derma19); Nikolsky V/F (q-derma21); Köbner (q-derma23); anular × numular (q-derma24); escama × costra (q-derma02-07).
- **dermb04:** retardo do prurido por sensibilização (04-01); **isolamento** na sarna costrosa (04-02 — a de prova 04-07 cobra só o esquema); pediculose do corpo nas costuras (04-03); garrapata (04-05); máculas cerúleas (04-08); piolho do corpo como vetor (04-09); Th2/IgE da sarna norueguesa (04-13); complicações da tungíase crônica (04-14).
- **dermb06:** KOH do borde ativo (06-02); hipopigmentação residual da pitiríase versicolor (06-04); luz de Wood na PV (06-05).
- **dermb08:** por que o antibiótico sozinho não resolve o acne (08-01); erupção acneiforme por inibidor do EGFR (08-02); isotretinoína + tetraciclina → HIC (08-03); diagnóstico de rosácea papulopustulosa (08-04); ponto negro do comedão (08-05).
- **dermb09:** exantema súbito (09-01); exantema por amoxicilina na mononucleose (09-02); eczema herpético (09-04); **momento** das manchas de Koplik (09-05 — as de prova cobram só que são patognomônicas).

## Conferências
- Script: 209 quiz-items antes e depois, mesmos ids; os 3 movidos com **texto idêntico byte a byte**; `<div>` balanceado (diferença 0); `<details>` 2 abertos = 2 fechados.
- Cabeçalhos e contagens declaradas **mantidos** (as recolhidas continuam na página e contadas, como nas PRs anteriores).
- Diff: só `dermatologia.html` (dermb02 e dermb05) + este relatório.
