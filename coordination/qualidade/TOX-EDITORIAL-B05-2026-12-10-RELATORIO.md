# Toxicología · revisão editorial · Bloque 05 — 10/12/2026

**Programa editorial de José (10/12 17:59 UTC), item 1.** Quinta PR de Toxicología (B01 #1135, B02 #1138, B03 #1141, B04 #1148). **Nenhuma questão nova, nenhum enunciado, alternativa, gabarito, explicação, id ou âncora alterado.**

## Fonte conferida
Slides da cátedra (Dr. Bellón), lidos inteiros:
- «Clase 5.1 INTOXICACIÓN POR PRODUCTOS AGRICOLAS.1ra Parte.pptx» (Drive `1UQ_p27CD4kfE_sVGEkzrB4PUvroyWs5y`)
- «Clase 5.2 INTOXICACIÓN POR PRODUCTOS AGRICOLAS.pptx» (`1XGl_NmHu_9af0fyHQkFY65Vux6_pHr8J`)

Conferido e **mantido** porque é cátedra: colores/categorias das etiquetas; graus da colinesterasa (20–50 / 10–20 / < 10 %); metas de atropinização (FC > 60, PAM > 70, sem secreções); doses de atropina e pralidoxima; três fases do paraquat (2–4 h · 24–48 h · 2–14 d); organoclorados com «olor a huevos podridos» e radiopacidade; rodenticidas (fatores II, VII, IX, X → vitamina K; TP em 24–48 h); piretroides sem antídoto; esclarecimento já existente de que o **propoxur** do listado da cátedra é, em rigor, carbamato.

## Achado principal: atribuição errada no tempo da neuropatía retardada
A nota de margem dizia «**a cátedra** fixa 6 a 18 meses» e «**a literatura clássica** descreve o início entre 1 e 3 semanas». Os slides mostram que as **duas cifras são da cátedra**: o slide da neuropatía retardada diz «síntomas empiezan entre **una y tres semanas** después de la exposición aguda», e o «**6 A 18 MESES DESPUES**» aparece no slide do tratamento, junto de «Tto: Fisioterapia larga». A literatura coincide com o início em 1–3 semanas (OPIDN), com recuperação ao longo de meses.

## Mudanças
| Onde | O quê | Por quê |
|---|---|---|
| «Desde cero» do bloco | 2 parágrafos → 1, com os exemplos preservados | «Desde cero» só como lembrete (José 10/12); a segunda metade repetia o mapa muscarínico/nicotínico que a tabela e o bloco 01 já ensinam |
| `rmc-margin` «Una nota honesta sobre el tiempo» | atribuição corrigida: as duas cifras estão nos slides; 6–18 meses como referência do curso, início 1–3 semanas | erro de atribuição (regra 09/12: cátedra 1º, literatura 2º) |
| Tabela «Agudo · intermedio · retardado», célula «Cuándo» | «6 a 18 meses» → «6 a 18 meses (inicio de los síntomas: 1–3 semanas)» | a tabela ficaria contradita pela nota 4 linhas abaixo (P1 do agente revisor) |
| Flashcard «Neuropatía retardada» (**3 cópias idênticas**: bloco, banco geral, mazo geral) | «(la literatura clásica describe inicio a las 1–3 semanas)» → «Cifra del material de la cátedra: 6 a 18 meses (el inicio de los síntomas se describe entre 1 y 3 semanas)» | mesma correção de atribuição, sem autocontradição numa só frase |
| Parágrafo dos rodenticidas | retirada a repetição «24–48 horas … recién a las 24–48 horas»; a frase agora nomeia os sintomas digestivos precoces (gastritis, náuseas, vómitos — **cátedra**, slide «Rodenticidas: Manifestaciones Clínicas») | repetição da mesma informação (José 10/12) |

**Questões:** a nota nova deixa a `q-b05q20` (distrator «entre 1 y 3 semanas», explicado como tempo da neuropatía retardada) **mais coerente** que antes. A `q-b05q06` («pasados 6 a 18 meses… se conoce como») segue intacta pela 8-A.9 e o gabarito b) continua inequívoco.

## Verificação técnica
- **732 quiz-items** antes e depois; os 732 enunciados e as 732 explicações são **byte a byte idênticos** a `HEAD`.
- Lista completa de `id="…"` **idêntica** a `HEAD` (nenhum id/âncora criado, movido ou removido).
- `<div>` 6599/6599; `<p>`/`</p>` caem exatamente 1/1 (a fusão); `<aside>`, `<em>`, glossário `rmc-gl` do parágrafo dos rodenticidas preservados.
- As **3 cópias** do flashcard alterado são idênticas entre si.

## Grifos, traços e notas (Supabase, só leitura, 10/12 ~23:10)
`toxicologia`: **0 grifos, 0 traços, 0 notas** (`user_highlights`, `user_ink_strokes`, `user_notes`).

## Revisão por agente separado
Sem P0. **2 P1 aplicados:** (1) a frase «es la que identifica el cuadro» era evasiva → reescrita dizendo o que cada cifra mede; (2) a célula «Cuándo» da tabela ficaria contradizendo a nota → ganhou o parêntese do início. **P2 aplicado:** 1 exemplo clínico de volta em cada metade do «Desde cero», e flashcard reescrito para não se autocontradizer. P2 **não** aplicados (ficam registrados): o «30 segundos», a pattern-card «LOS TIEMPOS», o SVG `txs0502` e o flashcard «Error frecuente» seguem dizendo «6–18 meses, distal» — é a cifra da cátedra e a nota de margem explica o conjunto; mexer no SVG e em 3 cópias de flashcard por isso seria desproporcional nesta PR.

## Achados que NÃO mudei (para PRs próprias)
- Iguais aos dos relatórios B01–B04: hemoperfusão × EXTRIP; valproato na lista de HD; sonda de Faucher «7 mm — 32 Fr»; volume do lavado 5 ml/kg × 300 ml; pele do sedante-hipnótico; nota tóxico × veneno.

## Cartão de Merge
- **Escopo:** 1 HTML (`toxicologia.html`) + este relatório. Nada fora do bloco 05 e das 3 cópias do flashcard.
- **Grupo:** B (texto de ensino alterado) → autoauditoria + agente separado + `@codex review`.
- **Risco:** baixo. Nenhuma questão, gabarito, id, figura ou tabela removida; só prosa e uma célula de tabela.
- **Pendências:** nenhuma para esta PR.
