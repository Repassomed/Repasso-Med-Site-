# Histología II · Programa Q · h2b12 e h2b13 (2027-01-01)

Arquivo: `materias-privadas/histologia-ii.html`. Questões identificadas pela posição (P1…) dentro do quiz do bloco. `bancoh2`, flashcards e introduções não foram tocados. Branch partida da `main` atual (#1797); o lote h2b10/h2b11 ainda não estava na `main` e não foi considerado.

## Resumo

| Bloco | Questões | De prova | Complementares visíveis antes → depois | Recolhidas | Reformuladas |
|---|---|---|---|---|---|
| h2b12 (genital masculino) | 20 | 7 (P1–P7) | 13 → 11 | 2 (P11, P17) | 0 |
| h2b13 (genital feminino) | 20 | 8 (P1–P8) | 12 → 12 | 0 | 0 |

Mudança no HTML: um `<details class="video-collapsible rm-mas-complementarias">` («➕ Más preguntas complementarias · 2 preguntas de repaso») no fim do quiz do h2b12, com P11 e P17 movidas, texto idêntico. h2b13 sem mudança.

## h2b12
Prova: P1 (epitelio do epidídimo), P2 (Sertoli), P3 (fructosa → vesícula seminal), P4 (cuerpos amiláceos → próstata), P5 (estereocilios + muscular espessa → deferente), P6 (albugínea = conjuntivo denso), P7 (mesotelio sobre a albugínea).

- **P11 (caso: luz estrellada, estereocilios, muscular em 3 camadas) → RECOLHIDA.** É a mesma descrição da P5 com dados a mais que entregam a resposta (lição #1745). O distrator b (uréter distal) cai pelo epitelio com estereocilios, que a P5 já ensina; a (epidídimo) cai pela muscular gruesísima; d (trompa) pelos cilios. Ponto de atenção: é um caso de corte, mas a P5 já é uma descrição histológica, não uma lâmina apenas nomeada.
- **P17 (V/F, epidídimo e deferente se distinguem pelo epitelio) → RECOLHIDA.** A P5 exige exatamente isso (o epitelio é compartilhado, a muscular decide); a P1 explica o mesmo. Luz e função só aparecem na explicação.
- P8 (Leydig): na prova, Leydig só é distrator/explicação da P2 → visível.
- P9 (ordem da linha germinativa), P18 (espermatocito primario), P20 (recorrido): sem equivalente → visíveis.
- P10 (barrera hematotesticular): só na explicação da P2 → visível.
- P12 (V/F, estereocilios não são cilios móveis): a imobilidade só está na explicação da P1 → visível.
- P13 (Sertoli atravessa o epitelio): a P2 cobre «célula de soporte en el túbulo»; a propriedade pedida está só na explicação → visível (ponto de atenção).
- P14 (mucosa da vesícula seminal), P15 (organização da próstata), P16 (pene): a prova cobre só fructosa e cuerpos amiláceos → visíveis.
- P19 (caso, luz «en dientes de sierra» → conductos eferentes): sem equivalente, leitura de corte → visível.

## h2b13
Prova: P1 (epitelio do ovario), P2 (teca interna), P3 (folículo secundario), P4 (cuerpo lúteo), P5 (epitelio do endometrio), P6 (capa funcional), P7 (endocérvix), P8 (vagina).

Nenhuma complementar exige o mesmo conhecimento de uma questão de prova sem distrator que pegue quem só sabe a prova. **0 recolhidas, 0 reformuladas.**
- P9 (albugínea do ovario), P10 (médula), P11 (atresia temprana), P12 (primordial → primario), P16 (albicans × atrésico), P18 (ampolla), P20 (V/F, trompa sem submucosa): sem equivalente → visíveis.
- P13 (caso, istmo) e P15 (caso, fase secretora): leitura de corte sem equivalente → visíveis.
- P14 (glándulas uterinas tubulares simples): a P5 cobre só o epitelio; o tipo de glândula está na explicação → visível.
- P17 (vagina × ectocérvix): a P8 cobre o epitelio; o rasgo que distingue (papilas) vai além → visível.
- P19 (V/F, «germinativo» não produz gametos): a P1 cobre o epitelio cúbico simple; o porquê do nome é extra → visível.

Reformulações: nenhuma em ambos os blocos (conceituais: caso novo seria decorativo ou repetiria palavras da resposta; P12 e P19/P20 são V/F e inverteriam a polaridade; os casos já são caso).

## Conferido
- Script: 452 `quiz-item` antes e depois; `checkTF` 104 = 104; lista de `id=` idêntica; `<div>` balanceados; `<details>` 3 → 4. O diff só adiciona o wrapper e move P11/P17 com texto idêntico. `bancoh2`, flashcards, introduções, alternativas, letras, explicações e gabaritos: 0 mudanças.
- O clique/correção usa cada `.quiz-item` isoladamente. Não testei em navegador.

## Fecho de Histología II (h2b01–h2b13)
Recolhidas nos relatórios já na `main`: h2b02 (P16), h2b06 (P18), h2b09 (P13) = 3. Com este lote: h2b12 (P11, P17) = 2, h2b13 = 0. **Total na `main` + este lote: 5.** O lote h2b10/h2b11 não estava na `main` ao começar; some o que ele recolheu ao total. Reformuladas: 0 em todos os blocos com relatório.

## Pendências
1. Decisão sua: P11 do h2b12 (caso recolhido) e P13 (Sertoli atravessa o epitelio, visível) estão no limite.
2. As introduções (`h2-cuenta`) não foram alteradas; a do h2b12 pode ganhar a frase do recolhimento.
3. Flashcards não tocados; `user_highlights` não consultados (sem Supabase neste runner).
4. Não vi o site renderizado; olhar o recolhimento do h2b12.
