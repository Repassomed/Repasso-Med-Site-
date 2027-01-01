# Oftalmología · Programa Q · ofb02, ofb03 e ofb05 (01/01/2027)

Ramo partido de `origin/main` atualizada (e90bf7f). Só `oftalmologia.html` e este relatório. O `ofb01` (#1788) não foi tocado. Não mexi em `bancooft`, flashcards nem introduções.

Modelo: `<details class="video-collapsible rm-mas-complementarias">` do `ofb01` (#1788), antes do `</div>` que fecha o quiz e antes dos flashcards.

Regra aplicada: recolher só quando a questão de prova, nas alternativas e na explicação, já ensina o mesmo conhecimento e nenhum distrator pega quem sabe só a questão de prova.

## Contagens (pelas tags, ids conferidos no bloco)

| Bloco | Questões | De prova | Complementares visíveis antes → depois | Recolhidas |
|---|---|---|---|---|
| ofb02 | 16 | 2 (q-oft026, q-oft198) | 14 → 14 | 0 |
| ofb03 | 17 | 2 (q-oft215, q-oft216) | 15 → 14 | 1 (q-oft034) |
| ofb05 | 15 | 1 (q-oft063) | 14 → 14 | 0 |

Divergência com o pedido: no `ofb03` há **2** de prova, não 1. A q-oft216 é V/F marcada «Verdadero o falso · basada en examen» (tag de outro formato), e a introdução do bloco também diz «2 basadas en preguntas de examen».

## ofb02 — nada recolhido
Prova: q026 (Brückner: reflejo rojo simultâneo; causas de alteração) e q198 (condições para avaliar a pupila, exceto dilatação anticolinérgica).
- q021 (cover test): o distrator c descreve o Brückner e o d o Hirschberg. Exige saber o que mede o cover test, que a prova não ensina. Mantida.
- q024 (defeito aferente): a q198 só cobre as condições do exame, não a via do reflexo. Mantida.
- q019 (oftalmoscópio direto × indireto), q025 (filtro verde): a q026 usa o oftalmoscópio direto, mas não ensina imagem nem filtros. Mantidas.
- q016, q017, q018, q020, q022, q023, q027, q028, q029, q030: sem equivalente nas 2 de prova. Mantidas.

## ofb03 — 1 recolhida
Prova: q215 (indicações da ecografia convencional; o glaucoma não é) e q216 (V/F: a descrição é do OCT, não da ecografia).
- **q-oft034 recolhida** (hemorragia vítrea → ecografia). A explicação da q215 já ensina «medios opacos… hemorragia vítrea» como indicação, e a q216 ensina que a indicação principal é a de meios opacos e que os cortes são do OCT. O enunciado da q034 já entrega o dado-chave («no se puede ver el fondo»). Os distratores (OCT, angiografia, campimetria) caem com esse conhecimento. O dado a mais (ver se há descolamento atrás do sangue) só está na explicação.
- q036, q037, q039 (gonioscopia): a q215 só cita a gonioscopia pelo nome, entre os estudos do glaucoma. Mantidas.
- q042 (limitações do OCT): a q216 não ensina limitações. Mantida.
- q035 (TC), q038, q040, q041, q043, q044, q045, q031, q032, q033: sem equivalente. Mantidas.

## ofb05 — nada recolhido
Prova: q063 (V/F: a acomodação é do cristalino, não da córnea).
- Nenhuma complementar trata da acomodação. q061 (catarata nuclear/segunda vista) e q062 a q075 tratam de tipos de catarata, glaucomas facogênicos, fármacos, diplopia monocular, reflexo rojo no lactente, etc. Sem equivalente. Mantidas.
- q074 (por que o cristalino depende do humor acuoso) e q075 (leucocoria) não repetem a q063.

## Conferido por script
- Lista de `id=` idêntica à `origin/main` (7092 ids); 450 `quiz-item` e 108 `checkTF` iguais.
- `<div>` abertos = fechados (4429); `<details>` 1 = 1. O item movido tem texto idêntico ao original (mesmo id, mesma letra, mesma explicação).
- `bancooft` (`bq-…`) e flashcards: 0 mudanças.

## Pendências
1. A introdução do `ofb03` não menciona o recolhimento (fora do pedido). Se quiser, uma frase.
2. Não vi o site renderizado; o clique nas alternativas dentro do `<details>` segue o mesmo modelo do Tox/Fisio II, não testado em navegador.
3. Decisão do gerente: ofb02 e ofb05 ficam sem recolhimento por falta de equivalente nas questões de prova.
