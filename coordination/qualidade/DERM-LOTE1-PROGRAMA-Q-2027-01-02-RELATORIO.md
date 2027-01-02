# Dermatología · Lote 1 (dermb01–dermb06) · Programa Q · 02/01/2027

Base: `origin/main` = 13b24d5 (#1814). Só `dermatologia.html` e este relatório. `dermportada`, `dermcierre`, flashcards, introduções, gabaritos e grifos não foram tocados. Seções conferidas pelo `id` (ordem no arquivo: b01, b02, b03, b04, b05, b09, b10, b06).

## Resultado

| Bloco | Prova | Complementares antes (visíveis / recolhidas) | Depois (visíveis / recolhidas) | Recolhidas agora |
|---|---|---|---|---|
| dermb01 | 9 | 7 / 0 | 7 / 0 | — |
| dermb02 | 23 | 9 / 1 (q-derma16) | 8 / 2 | q-derma15 |
| dermb03 | 2 | 8 / 0 | 8 / 0 | — |
| dermb04 | 17 | 8 / 0 | 5 / 3 | q-derma04-02, 04-13, 04-14 |
| dermb05 | 23 | 0 / 2 (q05-03, q05-05) | 0 / 2 | — (já todas recolhidas) |
| dermb06 | 19 | 3 / 0 | 3 / 0 | — |

Reformuladas: nenhuma (nenhum caso novo seria necessário nem útil sem repetir palavras da resposta ou dar pista).
Conferido por script: lista de `id=` idêntica (232), 209 `quiz-item`, 58 `checkTF`, 482 flashcards, `<div>` abertos = fechados. Comparando as linhas do arquivo como conjunto, a única diferença é o novo `<details>` do dermb04 e os dois `<summary>` (contagem 1→2 no dermb02 e novo «3 preguntas» no dermb04). Os itens movidos têm texto idêntico; ordem relativa preservada (q-derma15 antes de q-derma16). dermb02 usou o wrapper existente; dermb04 ganhou um wrapper no fim do quiz do próprio bloco.

## Recolhidas

- **q-derma15 (B02, diascopia):** a prova q02-08 e q02-19 já exigem «não blanqueia = sangue fora do vaso = púrpura» e «eritema blanquea». A alternativa a só inverte isso; c e d são manifestamente falsas. Nenhum distrator pega quem sabe só a prova.
- **q-derma04-02 (B04, VIH, sarna costrosa):** q04-07 é o mesmo caso (VIH, costras, prurido mínimo, altíssimo contágio) e sua explicação ensina o isolamento. O distrator «descartar por pouco prurido» cai com esse conhecimento.
- **q-derma04-13 (B04, nome da sarna costrosa):** o nome «noruega/costrosa» é o que q04-07 já ensina; as outras alternativas (nodular, clássica, ampollosa) não descrevem infestação massiva. Th2/IgE só aparece na alternativa correta e não cria ganho avaliativo (lição #1735). **Limite:** a explicação desta complementar ensina a imunologia Th2/IgE, que a prova não cobra; o texto continua disponível, só fica no recolhido.
- **q-derma04-14 (B04, complicação da tungiasis):** q04-22 e q04-25 já exigem revisar a vacina antitetânica e reservam o antibiótico para a sobreinfecção; os distratores (foliculite generalizada, larva migrans, leishmaniose) são absurdos para quem conhece a tungiasis.

## Mantidas visíveis (decisão e motivo)

- **B01:** q-derma02 (origem das 4 células; o distrator d «todas da crista neural salvo o queratinócito» pega quem só sabe o melanócito da q01-01), q-derma10 (Langerhans no espinoso, a prova não cobre), q-derma04, 06, 07, 08, 11 (sem equivalente).
- **B02:** q-derma13 (erosão × úlcera), 17 (púrpura palpável), 18 e 21 (Nikolsky/ampola subepidérmica), 19 (eritrodermia > 90 %), 23 (Köbner), 24 (anular × numular), 07 (escama × costra): sem equivalente na prova.
- **B03:** q-derma26, 27 (lâmpada de Wood: a q33 só diz que não serve para todas as tiñas), 28, 30, 31, 32, 34, 35: sem equivalente em q29/q33.
- **B04:** q-derma04-01 (latência do prurido), 04-03 e 04-09 (piolho do corpo), 04-05 (garrapata), 04-08 (pediculosis pubis): a prova só cobre piolho de cabeça e sem equivalente nos demais.
- **B06:** q-derma06-02 (KOH negativo no centro: amostra do bordo ativo é algo a mais que q06-12), 06-04 (hipocromia residual da versicolor), 06-05 (fluorescência de Wood): sem equivalente.
- **B05:** nada a fazer; as duas únicas complementares já estão recolhidas.

## Pendências

1. Não vi o site renderizado; vale olhar o recolhimento do dermb04 e do dermb02 na prévia.
2. Flashcards não tocados.
3. q-derma04-13 está no limite (ver acima); se preferir mantê-la visível, basta mover de volta com o mesmo id.
