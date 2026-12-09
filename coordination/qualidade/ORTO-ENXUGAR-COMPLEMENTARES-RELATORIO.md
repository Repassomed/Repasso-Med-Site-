# Ortopedia · enxugar complementares (decisão 20 de José, 08/12/2026)

**Executor:** Claude 4 (rodada horária, 09/12/2026 ~05:00 UTC) · **Base:** main `faf4fc52` · **Grupo A** (§2 do PLANO: mecânico, já decidido) · modelo da #1026 (Neurología).

## Regra aplicada
Em bloco com **≥ 10 questões de prova**, a complementar que repete um ponto já cobrado por uma questão de prova **do mesmo bloco** é recolhida. Critério de duplicata = 8-A.1: um aluno que acertou a de prova pode errar a complementar por não saber algo a mais? Se não → recolhida. Na dúvida, **fica visível**.

**Como (opção 2, igual à #1026):** nada sai da página. As recolhidas ficam **no mesmo bloco, com o mesmo id** (`q-orto…`), dentro de um `<details class="video-collapsible rm-mas-complementarias">` «➕ Más preguntas complementarias · N preguntas de repaso», fechado por padrão, no fim da lista de perguntas do bloco. Ids, grifos, notas e traços preservados. **Banco geral inalterado** (conferido byte a byte: tudo a partir de `#bancoorto` idêntico).

## Blocos elegíveis
| Seção | Prova | Complementares | Recolhidas | Visíveis depois |
|---|---|---|---|---|
| otb01 | 11 | 18 | 0 | 18 |
| otb03 | 36 | 16 | 4 | 12 |
| otb04 | 16 | 16 | 5 | 11 |
| otb07 | 19 | 16 | 2 | 14 |
| otb08 | 14 | 16 | 2 | 14 |
| otb12 | 16 | 16 | 3 | 13 |
| otb13 | 22 | 16 | 1 | 15 |
| otb14 | 10 | 16 | 2 | 14 |
| otb16 | 11 | 16 | 3 | 13 |
| **Total** | | **146** | **22** | **124** |

Não elegíveis (< 10 de prova): otb02, otb05, otb06, otb09, otb10, otb11, otb15, otb17.

## Recolhidas (continuam no bloco, mesmo id, e no banco)
| id | Ponto | Já cobrado por (prova) |
|---|---|---|
| q-orto33 | esguince = perda **transitória** da congruência (≠ luxação) | q-orto441 |
| q-orto45 | V/F da mesma definição de esguince | q-orto441 |
| q-orto36 | mecanismo indireto (rotatório/angular) do esguince | q-orto406 |
| q-orto42 | esguince ≈ 45 % das lesões musculoesqueléticas atendidas | q-orto405 |
| q-orto49 | fratura por fadiga: osso normal, carga repetida | q-orto439 |
| q-orto51 | fratura exposta = foco comunicado com o exterior | q-orto370 |
| q-orto62 | tamanho da ferida não define fratura exposta (V/F) | q-orto370 |
| q-orto57 | estável × instável (traço < / > 45°) | q-orto445 |
| q-orto58 | AO: 1.º dígito = osso, 2.º = segmento | q-orto453 (decodificar 2.2.A exige o mesmo) |
| q-orto253 | pulso distal presente não descarta síndrome compartimental | q-orto285 |
| q-orto256 | neuropraxia sem degeneração walleriana (V/F) | q-orto293 |
| q-orto264 | LCA: freio da translação anterior da tíbia | q-orto300 |
| q-orto266 | Segond = avulsão do platô tibial externo → LCA | q-orto389 / q-orto390 |
| q-orto146 | Brown-Séquard | q-orto317 |
| q-orto147 | síndrome medular central | q-orto316 |
| q-orto151 | todo politraumatizado = lesado medular até provar o contrário | q-orto320 |
| q-orto169 | fratura de Barton | q-orto331 |
| q-orto177 | quatro preditores de Kocher | q-orto348 |
| q-orto186 | < 18 meses: vasos transepifisários | q-orto355 |
| q-orto209 | escoliose funcional desaparece em decúbito, sem giba | q-orto359 |
| q-orto210 | escoliose = Cobb > 10° em RX de coluna total AP de pé | q-orto357 |
| q-orto211 | teste de Adams → giba costal | q-orto361 |

## Mantidas visíveis por cautela (casos-limite)
q-orto245 (exige também as causas **intrínsecas**; a q-orto297 só cobra as extrínsecas) · q-orto155 (a ordem das causas de lesão medular não é cobrada pela q-orto319) · q-orto12, q-orto34, q-orto40, q-orto59, q-orto158, q-orto172, q-orto179, q-orto181, q-orto183, q-orto190, q-orto218, q-orto223, q-orto243, q-orto252, q-orto259 — cada uma exige um detalhe que a de prova não exige.

## Método e conferências
- Classificação por 3 agentes separados (3 blocos cada, critério 8-A.1, conservador) + conferência do gerente nos casos de risco (aceitas 22 de 24 propostas).
- Script: cada quiz-item movido inteiro (balanço de `<div>` conferido); multiconjunto de quiz-items **idêntico** antes/depois; 457 ids `q-orto`, únicos, todos presentes; banco e mazo idênticos; `<details>` 8 abertos = 8 fechados.
- Cabeçalhos «N preguntas … X complementarias y Y basadas en preguntas de examen» **mantidos** (as recolhidas continuam contadas, como na #1026).

## Observações para depois (fora do escopo, não alterado)
- **q-orto276 × q-orto449** (otb01): duplicatas **entre si**, ambas complementares → candidatas à 8-A.1-B (a 449 é mais completa). Decisão de conteúdo, outra PR.
- **q-orto172** (otb13): a alternativa correta é a única com «túnel carpiano» → pista (8-A.6-C); vale reconstruir distratores.
- **q-orto155** (otb12): só a correta começa por «tránsito» → a ordem das demais nunca é testada; reformular distratores se a intenção for cobrar a ordem.
