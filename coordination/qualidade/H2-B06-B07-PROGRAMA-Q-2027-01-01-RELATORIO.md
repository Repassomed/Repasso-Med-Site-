# Histología II · Programa Q · h2b06 e h2b07 (2027-01-01)

Arquivo: `materias-privadas/histologia-ii.html`. As questões não têm `id`; são identificadas pela posição (P1…) dentro do quiz do bloco. `bancoh2`, flashcards e introduções (`h2-cuenta`) não foram tocados. Branch partida da `main` atual (com o wrapper do `h2b02`). Relatório de h2b04/h2b05: #1795.

## Resumo

| Bloco | Questões | De prova | Complementares visíveis antes → depois | Recolhidas | Reformuladas |
|---|---|---|---|---|---|
| h2b06 (endócrino) | 18 | 7 (P1–P7) | 11 → 10 | 1 (P18) | 0 |
| h2b07 (cavidade oral, glândulas salivares, língua) | 16 | 1 (P1) | 15 → 15 | 0 | 0 |

Mudança no HTML: só um `<details class="video-collapsible rm-mas-complementarias">` (summary «➕ Más preguntas complementarias · 1 pregunta de repaso») em volta da P18 do h2b06, mesmo modelo do h2b02. 5 linhas adicionadas, 0 removidas; o texto da questão não mudou.

## h2b06
Prova: P1 (cortisol → fasciculada), P2 (calcitonina → célula C), P3 (aldosterona → glomerular), P4 (epitelio da adenohipófisis, cromófilas/cromófobas), P5 (célula folicular → T3/T4), P6 (célula cromafín → adrenalina/noradrenalina), P7 (adenohipófisis → TSH/ACTH).

- **P18 (V/F, «corteza produce catecolaminas y médula esteroides») → RECOLHIDA.** As duas metades da frase contradizem diretamente P6 (médula = catecolaminas) e P1/P3 (corteza = esteroides). Não há distrator, e a ordem aldosterona/cortisol/andrógenos só está na explicação (#1735).
- P8 (adeno × neuro): a prova nunca afirma que a neurohipófisis só libera; o ponto está só na alternativa correta e é o que a questão avalia → visível.
- P9 (células acidófilas): P7 só cita TSH/ACTH (basófilas); GH e prolactina não são cobradas → visível.
- P10 (componente do coloide): P5 cobre quem produz T3/T4, não a tiroglobulina; o distrator «T3 ya activa» pega quem sabe só P5 → visível.
- P11 (caso, tiroides e paratiroides vecinas): reconhecimento em lâmina; a prova não cobre paratiroides nem aspecto de corte → visível (regra de lâmina).
- P12 (PTH: célula principal e efeito), P13 (V/F PTH × calcitonina): a prova só cobra a calcitonina; a PTH aparece só nas explicações → visíveis.
- P14 (zona com cordones rectos, citoplasma claro): morfologia em corte; P1 cobre só a hormona da zona → visível (lâmina).
- P15 (capilares fenestrados), P16 (origem embrionaria; P4 só pergunta o tipo de epitelio), P17 (pituicito): sem equivalente → visíveis.

Reformulações: nenhuma. Caso novo nas conceituais seria decorativo ou repetiria palavras da resposta (ex.: «pituicito», «tiroglobulina»); V/F (P13) inverteria a polaridade; P11 já é caso.

## h2b07
Prova: P1 (células dos corpúsculos gustativos → neuroepiteliales).

- P14 (tres tipos de células do corpúsculo gustativo) é a mais próxima da P1, mas **fica visível**: o distrator b («Neuroepiteliales, caliciformes y en cepillo») contém neuroepiteliales e pega quem sabe só o que a P1 exige; a resposta exige também células de sostén e basales (#1743).
- P2–P13, P15, P16: papilas, mucosa masticatoria, glândulas salivares, ductos, Stenon, funções da mucosa digestiva e casos de lâmina. Nenhuma tem equivalente na única questão de prova → visíveis.

Reformulações: nenhuma (mesmos motivos; P2, P7, P15 são V/F ou reconhecimento direto, P8 e P16 já são caso).

## Conferido
- Diff do HTML: apenas as 5 linhas acima. Alternativas, letras, explicações, gabaritos, `bancoh2`, flashcards e introduções: 0 mudanças. `<div>` e `<details>` do trecho fecham.
- A introdução de h2b06 («Las 11 restantes son complementarias») continua verdadeira; não foi alterada conforme pedido.
- O clique/correção usa o `.quiz-item` isoladamente, não depende de posição. Não testei em navegador.

## Pendências
1. Decisão sua: P8 e P10 do h2b06 e P14 do h2b07 estão no limite; ficaram visíveis pelos distratores que a prova não cobre.
2. Flashcards não tocados; `user_highlights` de h2b06/h2b07 não consultados (sem Supabase neste runner).
3. Não vi o site renderizado; vale olhar o recolhimento do h2b06.
