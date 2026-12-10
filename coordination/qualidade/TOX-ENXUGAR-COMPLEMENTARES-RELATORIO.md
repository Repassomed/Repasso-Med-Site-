# Toxicología · enxugar complementares (decisão 20 de José, 08/12/2026)

**Executor:** Claude 4 (rodada horária, 10/12/2026 ~02:00 UTC) · **Base:** main `886d11c7` · **Grupo A** (§2 do PLANO: mecânico, já decidido) · modelo da #1026 (Neurología) e da #1032 (Ortopedia).

## Regra aplicada
Em bloco com **≥ 10 questões de prova**, a complementar que repete um ponto já cobrado por uma questão de prova **do mesmo bloco** é recolhida. Critério 8-A.1: um aluno que acertou a de prova pode errar a complementar por não saber algo a mais? Se não → recolhida. Na dúvida, **fica visível**.

**Como (opção 2):** nada sai da página. As recolhidas ficam **no mesmo bloco, com o mesmo id**, dentro de `<details class="video-collapsible rm-mas-complementarias">` «➕ Más preguntas complementarias · N preguntas de repaso», fechado por padrão, no fim da lista de perguntas do bloco. Ids, grifos, notas e traços preservados. **Banco geral inalterado** (conferido byte a byte: tudo a partir de `#bancotox` idêntico).

## Blocos elegíveis
| Seção | Prova | Complementares | Recolhidas | Visíveis depois |
|---|---|---|---|---|
| toxb02 | 10 | 18 | 3 | 15 |
| toxb04 | 13 | 14 | 1 | 13 |
| toxb05 | 20 | 8 | 0 | 8 |
| toxb07 | 12 | 11 | 0 | 11 |
| toxb08 | 15 | 14 | 0 | 14 |
| **Total** | | **65** | **4** | **61** |

Não elegíveis (< 10 de prova): toxb01, toxb03, toxb06, toxb09.

## Recolhidas (continuam no bloco, mesmo id, e no banco)
| id | Ponto | Já cobrado por (prova) |
|---|---|---|
| q-b02q03 | salpicadura ocular: lavado abundante 15 min + oftalmología; sin neutralizante | q-b02q25 |
| q-b02q05 | contraindicaciones de la emesis (< 6 meses, depresión neurológica, cáusticos) — identificar la que no es | q-b02q23 |
| q-b02q09 | contraindicación del lavado gástrico = vía aérea no protegida / depresión del SNC | q-b02q20 |
| q-b04q14 | cloro en piel: retirar ropa y accesorios + irrigar ≥ 20 min con agua abundante | q-b04q25 |

## Mantidas visíveis por cautela
- **q-b04q16** (V/F: no provocar vómito tras ingesta de producto de limpieza): proposta como duplicata de q-b04q28 (pegamento de caucho) por um dos agentes; **mantida** pelo gerente — produto e razão diferentes (cáustico que volta a queimar).
- Casos-limite apontados pelos agentes e mantidos: q-b08q15 × q-b08q25 (leitura do laboratório × mecanismo), q-b08q14 × q-b08q26 (dose do SALon), q-b07q19 × q-b07q22, q-b08q20 × q-b08q22.

## Método e conferências
- Classificação por 2 agentes separados (critério 8-A.1, conservador) + conferência do gerente par a par (aceitas 4 de 5 propostas).
- Script: cada quiz-item movido inteiro (balanço de `<div>` conferido: 6603 = 6603); multiconjunto de quiz-items **idêntico** antes/depois; banco idêntico; `<details>` 2 abertos = 2 fechados.
- Cabeçalhos «Veintiocho preguntas: diez basadas en exámenes… y dieciocho complementarias» **mantidos** (as recolhidas continuam contadas, como na #1026/#1032).

## Observação para depois (fora do escopo, não alterado)
- q-b04q14 traz um detalhe que a q-b04q25 não tem (**agua tibia, ~30 °C**, para evitar hipotermia em irrigação longa). Pode entrar na explicação da q-b04q25 numa PR de conteúdo (grupo B), se o gerente/José quiser.
