# Biología · Bloque 16 (Ciclo celular, Meiosis, Fecundación y aneuploidías) — revisão editorial

**Data:** 23/12/2026 · **Executor:** Claude 4 (rodada horária 13:55) · **Arquivo:** `netlify/functions/materias-privadas/biologia.html` (seção `bio16` + cópias no banco `#bancobio` e no mazo)
**Fonte da cátedra:** `Unidad  X.pdf` (Lic. Biól. Dayssy Franco; Drive `1V1NZ_bc5W5Xa5U8JLR4WAPicrE0hevRM`). Literatura: Alberts, Langman (rotulada).
**Grifos/traços:** Supabase (só leitura): 0 grifos em `bio16`/banco, 0 traços de caneta na matéria.

## Achados e decisões (fonte → bloco → decisão)

| # | Achado | Fonte | Decisão |
|---|---|---|---|
| 1 | **Contradição:** flashcard «Diacinesis — Máxima condensación» × prosa e cátedra (máximo na prometafase I) | Cátedra, Profase I / Prometafase I | Flashcard corrigido (bloco + mazo, 2 cópias) |
| 2 | **Erro:** tabela mitose × meiose, meiose em «Sexuales (gametos)» — o gameto não faz meiose | Cátedra: «células sexuales» | «Células sexuales (germinales: espermatocitos y ovocitos), que producen los gametos» |
| 3 | «cdc2 (también llamada CDC2)» — redundante | Cátedra: cdk2 e cdc2 | «en la literatura actual, la cdc2 se llama CDK1» |
| 4 | APC/C: o site dava só a versão de literatura (securina/separasa) sem dizer o que a clase diz | Cátedra: o ciclosoma «promueve la degradación de la ciclina M y de las cohesinas» | Cátedra primeiro; securina → separasa rotulada como literatura (prosa + explicação da questão, 2 cópias) |
| 5 | Ovocito II «detenido en metafase II desde la ovulación» × Embriología B07 (#1304: desde poco antes) | Langman | Alinhado: «desde poco antes de la ovulación» |
| 6 | Reacção cortical: onde agem as enzimas | Cátedra + Langman/Alberts | Nota de literatura: agem sobre a membrana pelúcida (cortam a ZP2), coerente com Embriología |
| 7 | Durações 5/7/3 h sem contexto | Cátedra + Alberts | Nota: cifras da clase; G1 é a fase mais variável (literatura) |
| 8 | Hialuronidasa: «pequeñas cantidades … de su membrana plasmática» (cátedra) | Cátedra | Acrescentado |
| 9 | Somatomedina: secreção endócrina só na key-box/flashcard | — | Prosa explica (+ produção local no cartílago, literatura) |
| 10 | «Desde cero» da meiose 2 → 1 parágrafo | — | Enxuto, sem perder os 3 eventos da cátedra |
| 11 | Explicação da questão do ovocito I: «segregación al azar de la profase I» | Literatura | → crossing over (profase I) e segregação dos homólogos (anafase I), 2 cópias |

## Questões

- 26 questões complementares no bloco = 26 no banco (Guard: 175 = 175; 350 quiz-items; 428 flashcards, iguais à base).
- **1 enunciado reformulado** (bloco + banco, ponte `data-guard-previous-stem-sha1`): «¿Qué complejo activa la CDK2…» (a CDK2 não é ativada por um complexo) → «En la fase S, ¿con qué ciclina se une la CDK2, qué complejo forman y qué dispara ese complejo?». Alternativas reconstruídas para não ter pista (8-A.6-C, achado P1 do revisor): todas com ciclina + complexo + efeito; gabarito **b** igual (ciclina G1 → SPF → replicação do ADN).
- Cobertura 8-A.2: todas as questões ensinadas antes do quiz (conferido pelo revisor).

## Revisão

- **Revisor separado:** 1 P1 (pista na questão SPF) + 1 P2 (segregação ao azar na anafase I) + P3 (legenda, somatomedina, atribuição Langman/Alberts, frase do cuerpo polar) — aplicados. Não aplicados (P3): selo «literatura» na key-box/flashcard do APC/C; «condensar» × «descompactación» (provável erro de digitação da cátedra; o site segue a ciência); pista leve «gameto» na questão da trissomia.
- **Guard local:** 🟡 só avisos esperados (enunciado renomeado com ponte; escopo/execução local).
