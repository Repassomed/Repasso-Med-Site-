# Dermatología · Programa Q · lote 2 (dermb07–dermb13)

Data: 02/01/2027 · base: `main` c3943f6 · arquivo: `dermatologia.html` (só ele).
Não tocados: `dermportada`, `dermcierre`, b01–b06, flashcards, introduções, gabaritos, grifos.

## Resultado

Recolhidas em «➕ Más preguntas complementarias» (mesmo id, texto idêntico): **q-derma09-05** e **q-derma10-03**.
Todas as demais complementares ficam visíveis. Nenhuma reformulada.

| Bloco | Prova | Complementares visíveis antes → depois | Recolhidas |
|---|---|---|---|
| dermb07 (candidiasis) | 9 | 5 → 5 | 0 |
| dermb08 (acné/rosácea) | 13 | 5 → 5 | 0 |
| dermb09 (virales) | 9 | 5 → 4 | 1 (q05) |
| dermb10 (eccema) | 9 | 3 → 2 | 1 (q03) |
| dermb11 (tumores benignos) | 5 | 3 → 3 | 0 |
| dermb12 (cáncer no melanoma) | 1 | 5 → 5 | 0 |
| dermb13 (melanoma) | 3 | 4 → 4 | 0 |

Nota: `q-derma07-04` é complementar (o rótulo de prova não aparece nela; só a palavra «examen directo» no enunciado).

## Decisão por id

**b09**
- q05 (V/F Koplik 1–2 dias antes do exantema): **recolhida**. A q14 exige saber que Koplik na mucosa yugal, antes do exantema, é típico (a alternativa c só se descarta assim) e a q08 traz o mesmo dado na explicação. V/F: não há distrator.
- q01 (exantema súbito), q02 (EBV + amoxicilina), q04 (eczema herpético): visíveis, sem equivalente na prova.

**b10**
- q03 (emoliente diário de manutenção): **recolhida**. As q06, q09 e q11 exigem emoliente diário como base; os distratores (suspender, só no inverno, corticoide 2×/semana) caem com isso.
- q02 (localização da atopia aos 6 anos) e q04 (prurito crônico sem lesão primária → causas sistêmicas): visíveis, a prova não cobre.

**b07**
- q01 (intertrigo, satélites), q03 (fralda com Candida), q05 (V/F contágio): sem equivalente. q01 e q03 pedem reconhecer o padrão clínico que a prova só nomeia.
- q02 (muguet extenso em adulto sadio → investigar): visível; a q13 e a q14 só tocam a investigação na explicação.
- q04 (KOH: pseudohifas × hifas): visível; a q13 pode ser resolvida pelo tratamento sem usar o KOH.

**b08**
- q01 (por que antibiótico sozinho não resolve): visível; o ponto «passo inicial é a obstrução» só está na explicação da q13, e o distrator c pega quem sabe só a prova.
- q02 (erupção acneiforme), q03 (isotretinoína × tetraciclinas), q04 (rosácea papulopustulosa), q05 (V/F ponto negro): sem equivalente.

**b11**: q01 (sinal do hoyuelo), q03 (granuloma piógeno), q05 (V/F hemangioma): visíveis. A q06 só cita o hoyuelo na explicação de um distrator.

**b12**: q01–q05 visíveis. A única questão de prova (q06) cobre histologia (perlas/puentes × empalizada); nenhuma complementar pede isso.

**b13**: q01 (biópsia excisional × Breslow), q02 (EFG), q03 (Hutchinson ungueal), q04 (patito feo): visíveis. As provas cobrem Breslow como fator principal e ABCDE + seguimento; q01 acrescenta a técnica de biópsia, q04 o sinal do patito feo (só na explicação da q07), q02 e q03 são reconhecimento.

## Conferências (script)
- Lista de `id=` idêntica (232); `quiz-item` 209 → 209; `flashcard` 482 → 482.
- `<div>`/`</div>` abertos = fechados; `<details>`/`</details>` 2 → 4.
- Linhas removidas: 0. Linhas acrescentadas: só o wrapper (2×: `<details>`, `<summary>`, `<div class="video-collapsible-body">`, 2× `</div>`, `</details>`, 1 linha vazia).
- O wrapper fica no fim do quiz de cada bloco, antes de `</div><!-- /quiz-section -->` e dos flashcards. Em b10 a q03 foi movida depois da q04 (ordem relativa das demais intacta).

## Pendências
1. O clique em alternativas dentro do `<details>` não foi testado em navegador; a lógica (`normalizeOne` por `.quiz-item`) não depende de posição.
2. Introduções dos blocos não foram alteradas (pedido); se citarem contagem de complementares visíveis, vale conferir.
3. Flashcards e `user_highlights` não consultados (sem Supabase neste runner).
4. Decisões no limite, a seu critério: b07 q02 e q04; b08 q01; b13 q04.
