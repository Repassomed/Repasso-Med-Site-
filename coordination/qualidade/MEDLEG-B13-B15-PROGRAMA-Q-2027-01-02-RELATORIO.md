# Medicina Legal · Programa Q · B13–B15 (medlegb13 a medlegb15) · 02/01/2027

Tarefa: issue #1684, último lote da matéria. Só `medicina-legal.html` (blocos) e este relatório. `bancomedleg`, flashcards e introduções **não foram tocados**. Nada apagado, nenhuma questão reescrita; alternativas, letras, explicações e gabaritos iguais. Base: `main` atual (`6bee409`, conferida com `git log -1 origin/main`). As questões não têm `id=`; cada uma é identificada por **posição no bloco** + início do enunciado.

## Contagens (bloco; o banco não muda)

| Bloco | Questões | Basada en examen (`oficial` + V/F) | Complementares | Recolhidas | Visíveis |
|---|---|---|---|---|---|
| medlegb13 (Bloque 15, toxicología) | 11 | 8 | 3 | 2 (pos. 7, 9) | 1 |
| medlegb14 (Bloque 16, psiquiatría forense) | 11 | 8 | 3 | 1 (pos. 7) | 2 |
| medlegb15 (Bloque 17, tocoginecología) | 11 | 8 | 3 | 1 (pos. 7) | 2 |
| **Total** | **33** | **24** | **9** | **4** | **5** |

## Decisão por complementar

Critério: a explicação da questão de prova conta (#1771); se algum distrator pega quem só sabe a prova, fica visível (#1743); detalhe que só aparece na alternativa correta não cria ganho avaliativo (#1735); termo ou elemento só nomeado na complementar fica visível.

### medlegb13
- **pos. 7** toxíndrome anticolinérgico — **RECOLHIDA**. A explicação da prova pos. 1 descreve o anticolinérgico («especular: midriasis, piel seca y roja, boca seca, taquicardia»); os distratores são o colinérgico (a, c) e o opioide (b), ambos explicados nessa mesma prova.
- **pos. 8** tolerância — **mantida**. Nenhuma prova define tolerância (só é citada na V/F pos. 10); o distrator b («a concentração sempre se correlaciona com a gravidade») testa o conceito em si.
- **pos. 9** cianuro/citocromo oxidasa — **RECOLHIDA**. A prova pos. 2 traz «inhibir la citocromo oxidasa» como alternativa e explica que é o cianuro; o «Para no confundir» contrapõe transporte (CO) × utilização (cianuro). Os distratores (carboxihemoglobina, acetilcolinesterase, hierro) caem com isso.

### medlegb14
- **pos. 7** esquizofrenia estabilizada — **RECOLHIDA**. As provas pos. 1 e 4 e a V/F pos. 10 ensinam que diagnóstico ≠ inimputabilidade e que muitos diagnosticados conservam a capacidade. Os distratores b e d repetem o erro; c é descartável.
- **pos. 8** capacidade civil acto por acto — **mantida**. Nenhuma prova cobre o âmbito civil.
- **pos. 9** disimulación — **mantida** (limite). A prova pos. 5 explica que é o contrário da simulação, mas os distratores «sobresimulación» e «metasimulación» só são definidos nesta complementar, e a prova inclui «exagerados» na simulação (pode atrair o b). Reverter ou recolher é só trocar o wrapper.

### medlegb15
- **pos. 7** falso negativo da docimasia — **RECOLHIDA**. A explicação da prova pos. 1 lista os falsos positivos (putrefacción, reanimación, congelación = a, b, d) e a explicação da V/F pos. 11 lista os falsos negativos (respiración breve, atelectasia, prematurez extrema = c).
- **pos. 8** descrição do desgarro himeneal — **mantida**. Localização horária, profundidade e antiguidade não são ensinadas por nenhuma prova (a pos. 2 só diz «descrever hallazgos objetivos»).
- **pos. 9** complicações do aborto — **mantida**. A prova pos. 6 cobre a conduta pericial, não as complicações.

## Como ficou no arquivo
Em cada bloco o `<details class="video-collapsible rm-mas-complementarias">` (summary «➕ Más preguntas complementarias · N preguntas de repaso», N = 2, 1, 1) vai depois da última questão e antes do `</div>` que fecha o quiz, com o mesmo wrapper dos blocos anteriores. Os itens movidos têm texto **idêntico** ao original.

## Conferências (por script)
- 490 `quiz-item` e 140 `checkTF` antes e depois; lista de `id=` idêntica (43); `<div>` e `<details>` abertos = fechados (+3 de cada).
- O conteúdo dos 490 itens é o mesmo; só mudam os limites dos 3 últimos itens de cada bloco, por causa do novo wrapper.
- `checkTF`/`toggleAnswer` são `onclick` inline por item, sem depender de posição; não testei em navegador. Não vi o site renderizado.

## Fecho de Medicina Legal (B01–B15)

| Lote | Recolhidas |
|---|---|
| B01–B04 (#1801 ou equivalente) | 2 |
| B05–B08 | 7 |
| B09–B12 (branch `claude/issue-1684-20270102-0036`, em revisão) | 5 |
| B13–B15 (este) | 4 |
| **Total** | **18** |

Limites para decisão do gerente/Codex: corificación (B04 pos. 12, recolhida), zona pálida (B03 pos. 11, mantida), disimulación (B14 pos. 9, mantida). Flashcards não tocados; conferir `user_highlights` antes de qualquer poda. Rótulos «Para no confundir» não revistos.
