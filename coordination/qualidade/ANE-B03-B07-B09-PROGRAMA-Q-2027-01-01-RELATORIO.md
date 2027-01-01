# Anestesiología · Programa Q · aneb03, aneb07, aneb09 (2027-01-01)

Arquivo: `anestesiologia.html`. Regra: recolher só quando a questão de prova (alternativas e explicação) já ensina o mesmo conhecimento e nenhum distrator pega quem só sabe a prova (#1743, #1767, #1771). Não foram tocados `bancoane`, flashcards, introduções, alternativas, letras, explicações nem gabaritos.

## Contagens (bloco)

| Bloco | Questões | Prova (antes = depois) | Visíveis antes → depois | Recolhidas |
|---|---|---|---|---|
| aneb03 | 10 | 1 (q-ane025) | 10 → 10 | 0 |
| aneb07 | 12 | 3 (q-ane065, 069, 072) | 12 → 10 | 2 |
| aneb09 | 12 | 1 (q-ane094, CITA 5 pruebas básicas) | 12 → 12 | 0 |

Divergência com o pedido: a introdução de aneb03 diz «una basada en exámenes y nueve complementarias» e há 1 só tag «Basada en preguntas de examen» (o pedido dizia 2). aneb09 também tem 1 (pedido: 2), conforme a introdução («una… y once»). aneb07 confere (3). Não alterei introduções.

## aneb03 · Anestesia general

Prova: q-ane025 (objetivos da AG). Ela ensina os 4 rasgos e que «equilibrada» combina fármacos, mas não ensina etapas, TIVA/VIMA, «alteración mínima» nem a distinção equilibrada × balanceada.
Decisão: **nenhuma recolhida**; todas mantidas (q-ane021–024, 026–030). Pontos no limite: q-ane030 (o distrator «son sinónimos» pega quem só sabe «combinar fármacos») e q-ane024/029 («reversible» aparece na prova só de passagem; «alteración mínima» não).

## aneb07 · Clasificación ASA

Prova: q-ane065 (ASA = estado físico; vía aérea, tipo de cirugía e pruebas não entram; exemplo catarata × laparotomía), q-ane069 (ASA III), q-ane072 (ASA II).

| id | Decisão | Motivo |
|---|---|---|
| q-ane071 (dois ASA IV, catarata × laparotomía) | **recolhida** | A explicação da q-ane065 traz este mesmo exemplo e a mesma conclusão (mesmo estado físico, riscos distintos). É aberta, sem distrator. |
| q-ane074 (ASA I com retrognatia) | **recolhida** | Correta = «vía aérea fuera de la escala», ponto que a q-ane065 ensina (alternativa b e explicação). Distratores (ASA III, pedir pruebas, suspender) caem com esse conhecimento. Ponto no limite: o distrator «d» (não operar) testa prever × proibir, mas é implausível para quem sabe a prova. |
| q-ane066 (4 características) | mantida | Inclui «no edad» e «cualitativa», que a prova não ensina. |
| q-ane067 (82 años) | mantida | Edad não está na prova. |
| q-ane068 (modificador E) | mantida | Sem equivalente. |
| q-ane070 (5 elementos que ASA no incluye) | mantida | Pede fragilidad, riesgo hemorrágico, probabilidad individual, além de vía aérea/cirugía. |
| q-ane073 (cualitativa aproximada) | mantida | Sem equivalente. |
| q-ane075 (ASA V e VI) | mantida | ASA VI não está na prova. |
| q-ane076 (colega «autorizo») | mantida | Erro de papel e uso conjunto da escala: além da prova. |

## aneb09 · Riesgo pulmonar y pruebas complementarias

Prova: uma CITA 5 (hemograma, bioquímica, coagulación, ECG, RX). A explicação dela diz que a indicação depende de cinco variáveis (edad, antecedentes/ASA, tipo y magnitud, tipo de anestesia, criterio del centro) e que «hay que poder contestar por qué se pide».
Decisão: **nenhuma recolhida**.
- q-ane090 (5 variables): a resposta inclui «urgencia» em vez de «criterio del centro»; difere da prova.
- q-ane091 (58 años) (no pedir por rutina): o distrator «sólo espirometría» pega quem só sabe a lista das básicas.
- q-ane099 («pedir una prueba con pregunta clínica»): vai além do «por qué se pide».
- As demais (q-ane089, 092, 093, 095–098, 100) não têm equivalente na prova.

## Conferido por script

- Lista de `id=` idêntica à da `main`; 588 `quiz-item` antes e depois.
- `<div>` 3650→3651 e `</div>` 3650→3651 (o wrapper novo); `<details>` 1→2 e `</details>` 1→2.
- Os itens movidos têm texto idêntico. `<details class="video-collapsible rm-mas-complementarias">` criado antes do `</div>` que fecha o quiz do aneb07, como no aneb20.

## Pendências

1. Não vi o site renderizado; olhar o recolhimento do aneb07 na prévia e o clique nas alternativas dentro do `<details>`.
2. Decisão do gerente: q-ane074 está no limite; pode voltar a visível movendo o item de volta, com o mesmo id.
