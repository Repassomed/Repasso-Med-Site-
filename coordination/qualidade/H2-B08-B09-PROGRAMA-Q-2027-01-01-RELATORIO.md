# Histología II · Programa Q · h2b08 e h2b09 (2027-01-01)

Arquivo: `materias-privadas/histologia-ii.html`. Questões identificadas pela posição (P1…) dentro do quiz do bloco. `bancoh2`, flashcards e introduções (`h2-cuenta`) não foram tocados. Branch partida da `main` atual. Lote h2b06/h2b07: #1796.

## Resumo

| Bloco | Questões | De prova | Complementares visíveis antes → depois | Recolhidas | Reformuladas |
|---|---|---|---|---|---|
| h2b08 (tubo digestivo) | 18 | 6 (P1–P6) | 12 → 12 | 0 | 0 |
| h2b09 (hígado, vesícula, páncreas) | 18 | 4 (P1–P4) | 14 → 13 | 1 (P13) | 0 |

Mudança no HTML: um `<details class="video-collapsible rm-mas-complementarias">` («➕ Más preguntas complementarias · 1 pregunta de repaso») no fim do quiz do h2b09, com a P13 movida para dentro, texto idêntico, mesmo modelo do h2b02/h2b06.

## h2b08
Prova: P1 (Auerbach → muscular externa), P2 (epitelio gástrico cilíndrico simple), P3 (vellosidad com quilífero), P4 (Paneth), P5 (Brunner, duodeno), P6 (colon: caliciformes, sin vellosidades).

- P7 (cuatro capas): o distrator c (componentes da mucosa + submucosa) pega quem só sabe P1 → visível.
- P8 (parietal), P12 (yeyuno), P15 (píloro, células G): sem equivalente → visíveis.
- P9 (Meissner): o distrator b (lámina propia) pega quem só sabe a posição de Auerbach; Meissner só aparece na explicação da P1 → visível.
- P10 (caso, vellosidades + glándulas en submucosa → Brunner): o enunciado entrega o dado-chave da P5, mas é leitura de corte → **visível (regra de lâmina)**.
- P11 (V/F, três capas musculares no estómago), P13 (Peyer), P17 (serosa × adventicia): a prova não cobre → visíveis.
- P14 (por que o quilífero é linfático): P3 cobre que a vellosidad tem quilífero, não o porquê → visível.
- P16 (V/F, criptas exclusivas do delgado): «criptas em todo o intestino» só está na explicação da P5 → visível.
- P18 (caso, colon: células claras por mucina dissolvida): mesmo conhecimento de P6, mas leitura de lâmina com ponto extra (aspecto vazio das caliciformes) → **visível (regra de lâmina)**.

Decisão: 0 recolhidas, 0 reformuladas. Conceituais: caso novo seria decorativo ou repetiria palavras da resposta; P11 e P16 são V/F (inverteriam a polaridade); P10 e P18 já são caso.

## h2b09
Prova: P1 (lobulillo clásico), P2 (espacio de Disse), P3 (Kupffer), P4 (alfa → glucagón).

- **P13 (cinco células do islote e produtos) → RECOLHIDA.** Quem sabe pela P4 que alfa = glucagón descarta o distrator b (inverte alfa/beta); c e d enumeram elementos de outros órgãos. Beta/delta/PP/épsilon só estão na alternativa correta (e já na explicação da P4) → sem ganho avaliativo (#1735, #1743).
- P5 (triada portal): P1 só cobra o lobulillo → visível.
- P6 (sentido do sangue e da bile), P8 (V/F, cordones de uma célula), P9 (zonas do ácino), P16 (mistura de sangue), P18 (o que falta à vesícula), P11 (concentração da bilis), P12 (centroacinosa), P15 (V/F, conductos estriados): sem equivalente → visíveis.
- P7 (célula de Ito): o distrator a é Kupffer (P3) e c bate com Disse (P2), mas Ito é outra célula e «vitamina A» só aparece na explicação da P3. Ponto de atenção, **visível**.
- P17 (onde nasce a bilis): o distrator c (conductillo biliar da triada) pega quem só sabe a prova → visível.
- P10 (caso, vesícula biliar) e P14 (caso, islote pálido no páncreas): leitura de corte → **visíveis (regra de lâmina)**.

Decisão: 1 recolhida, 0 reformuladas (mesmos motivos: caso decorativo / resposta entregue / V/F).

## Conferido
- Diff: só o wrapper e o movimento da P13. Alternativas, letras, explicações, gabaritos, `bancoh2` (a cópia da P13 no banco ficou como estava), flashcards e introduções: 0 mudanças. 18 `quiz-item` por bloco; `<div>` e `<details>` do h2b09 fecham.
- A introdução do h2b09 não foi alterada, conforme pedido; pode ter de ganhar a frase do recolhimento se você quiser.
- O clique/correção usa cada `.quiz-item` isoladamente, não depende de posição. Não testei em navegador.

## Pendências
1. Decisão sua: P7 do h2b09 (Ito) e P10/P18 do h2b08 (casos de lâmina) estão no limite; ficaram visíveis.
2. Flashcards não tocados; `user_highlights` de h2b08/h2b09 não consultados (sem Supabase neste runner).
3. Não vi o site renderizado; vale olhar o recolhimento do h2b09.
