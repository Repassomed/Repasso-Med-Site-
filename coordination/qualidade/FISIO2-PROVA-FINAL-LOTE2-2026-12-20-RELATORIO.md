# Fisiopatología II · Prova final (11/12/2025) · Lote 2 — Bloque 2 (IRA y ERC)

**Data:** 20/12/2026 · **Executor:** Claude 5 (coordenação temporária) · **Lei:** MANUTENCAO-DIDATICA 8-A (8-A.1, 8-A.1-B, 8-A.2, 8-A.3, 8-A.5, 8-A.7, 8-A.10)

**Fonte:** `Prova Final_251211_180649.pdf` (Drive, conta Repasso med, id `1JFHZwmcgtBNV3k_tjUpkH9KVD4VAKBNn`), Bloque 2, questões 18–32 (15 questões). Prova real confirmada por Gabriel no card de decisão de 20/12 02:06 UTC («Todos os do item 2»).

**Destino:** `fisiopatologia-ii.html` · bloco `fp2b07` (Injuria renal aguda) e `fp2b08` (Enfermedad renal crónica) + banco geral (Bloque 10 e 11, cópias `-bk`).

## Auditoria por questão (fonte → decisão → destino)

| Prova | Tema | Classificação | Decisão | Destino |
|---|---|---|---|---|
| 18 | Definição KDIGO (creatinina) | Duplicata semântica de `b07q01` | Mantida `b07q01` como canônica: é a aplicação do mesmo critério em caso clínico (mais profunda), e a explicação já ensina o critério de 1,5× em 7 dias. A alternativa da prova vem corrompida («≥1.5 o 1.9 mg/dl»). | — |
| 19 | Causa da prerrenal | Duplicata semântica de `b07q02` | **Reformulada no lugar** (mesmo id): enunciado da prova; resposta une causa (hipoperfusão) + parênquima sano; distratores reconstruídos (8-A.5) a partir dos da versão antiga e da prova. | `b07q02` + `-bk` |
| 20 | Sedimento da NTA | Duplicata semântica de `b07q06` | **Reformulada no lugar**: enunciado da prova; resposta acrescenta «células epiteliales tubulares» (prova + tabela da cátedra); mantidos os distratores fortes da versão do site. | `b07q06` + `-bk` |
| 21 | Posrenal = obstrução | Duplicata semântica de `b07q08` (caso de obstrução do colo vesical) e `b07q20` | Não entra. `b07q08` exige o mesmo conhecimento e mais. | — |
| 22 | Critério de diurese (<0,5 mL/kg/h por 6 h) | Nova | Inserida. Enunciado ajustado para «criterio de diuresis» para não contradizer a definição de oligúria da cátedra (<20 mL/h, ~400 mL/día), que a explicação também ensina. | `b07q21` |
| 23 | BUN/creatinina >20 na prerrenal | Duplicata semântica de `b07q09` | **Reformulada no lugar**: agora com o corte numérico da tabela da cátedra (>20 vs <10–15). | `b07q09` + `-bk` |
| 24 | Hiperpotassemia como complicação | Nova | Inserida; distrator «hipocalcemia sintomática» mantido (o resumo ensina que é em geral assintomática); outros reconstruídos. | `b07q22` |
| 25 | Tratamento inicial | Nova | Inserida; distratores da prova com «en todos los casos» (pista) substituídos por erros plausíveis que o resumo ensina (diálise por número, dopamina renal, furosemida). | `b07q23` |
| 26 | Fatores de risco hospitalares | Nova | Inserida em formato de caso (mesmo objetivo); distratores da prova eram absurdos. | `b07q24` |
| 27 | Recuperação: completa, parcial ou DRC | Nova | Inserida. | `b07q25` |
| 28 | DRC ≥3 meses | Duplicata semântica de `b08q19`, `b08q01`, `b08q22` | Não entra. | — |
| 29 | HTA na DRC | Nova | Inserida (retenção de Na/água + SRAA, literatura). | `b08q23` |
| 30 | Sedimento da DRC avançada | — | **Não entra (pendência):** a resposta da prova («proteinuria leve a moderada, hematíes dismórficos ocasionales, cilindros granulosos») depende da etiologia e a alternativa B (proteinúria >3,5 g) é defensável na nefropatia diabética. Não há como garantir uma única melhor resposta sem inventar outra resposta. | — |
| 31 | Ca↓, P↑, anemia normocítica normocrômica | Relacionada mas distinta (integra `b08q09` e `b08q16`) | Inserida. | `b08q24` |
| 32 | Progressão por eGFR + proteinúria | Nova | Inserida (eixos G e A). | `b08q25` |

**Resumo:** 15 questões da prova → 3 reformuladas no lugar + 8 novas = 11 «Basada en preguntas de examen»; 3 duplicatas não inseridas (18, 21, 28); 1 pendência científica (30).

## Cobertura (8-A.2)
O resumo já ensinava 18–24, 28, 31 e 32. Para 25, 26, 27 e 29 foram acrescentados dois quadros `analysis-card`, só adição (nenhum texto existente apagado, por causa dos grifos dos alunos):
- `fp2b07`: «Quién tiene más riesgo, cómo se empieza a tratar y cómo termina» (fatores de risco hospitalares, tratamento inicial, evolução completa/parcial/DRC).
- `fp2b08`: «La presión arterial en la enfermedad renal crónica» (retenção de sódio e água + SRAA, marcado como literatura).

## Gabaritos (8-A.7)
Letras corretas das 11 de prova: c, c, a, b, d, c, b, a, c, d, a. O Guard aponta «gabarito-alterado» em `b07q02` e `b07q06` (d → c): é efeito da reformulação; a ciência não mudou. `b07q09` continuou em a).

## Contagens (8-A.10)
- Bloco 07: «25 preguntas: 8 basadas en exámenes de la cátedra y 17 complementarias».
- Bloco 08: «25 preguntas: 3 basadas … y 22 complementarias».
- Banco: Bloque 10 e 11 → 25 preguntas cada; stats 442 preguntas, 387 de opción múltiple, 44 basadas en exámenes.
- `quiz-item` no arquivo: 868 → 884. Guard: corpo e banco espelhados (442 = 442), HTML equilibrado.

## Pendências
- Questão 30 (sedimento da DRC avançada): fica fora até haver material da cátedra que a defina.
- Lotes 3 (K/Na) e 4 (ácido-base) da mesma prova.

## Revisão independente (agente revisor, 20/12)
Sem P1; ciência, gabaritos, letras das explicações, cópias `-bk` e contagens conferidas. P2 aplicados:
- `b07q25` e `b08q25`: distratores com «siempre / aislada / sola» (pista) trocados por alternativas plausíveis.
- `b07q24`: cada distrator ganhou um fator menor, para a questão medir o peso dos fatores, não a presença.
- Cobertura de `b07q23` d): o quadro de IRA agora diz que os diuréticos servem para a sobrecarga mas não aceleram a recuperação.
- P3: RIFLE L descrito como «pérdida completa de la función durante más de 4 semanas» na questão e no quadro novo (a tabela existente não foi tocada, para preservar grifos).
