# Anestesiología · aneb16 (Bloque 05, complicaciones) · Programa Q · 01/01/2027

Base: `origin/main` (620b085). Só `anestesiologia.html` (bloco aneb16) e este relatório. `bancoane`, flashcards e introdução não foram tocados.

## Contagem (pelas tags)

| | Antes | Depois |
|---|---|---|
| Questões no bloco | 25 | 25 |
| «Basada en preguntas de examen» | 20 | 20, intactas |
| Complementares visíveis | 5 | 2 |
| Em «➕ Más preguntas complementarias» | 0 | 3 |

Questões de prova: q180, 181, 182, 184, 186, 188, 268–272, 278–285, 189.

## Decisão por complementar

| id | Decisão | Motivo |
|---|---|---|
| q-ane179 (caso: sevoflurano + succinilcolina, ↑CO₂ e rigidez) | **Recolhida** | Se resolve com q180 (↑EtCO₂ e rigidez de maseteros), q270 (desencadeantes) e q278/q280. Os distratores (anafilaxia, hipotermia, despertar intraoperatório) são outros quadros e caem sabendo a prova. «Suspender, pedir ajuda, O₂ 100 %» só está na alternativa correta (#1735). |
| q-ane183 (CITA 4: passos do tratamento) | Mantida visível | A prova só cobre dantroleno (q181, q280). Ventilação com O₂ 100 %, resfriamento ativo, tratar acidose/K⁺ e diurese não são cobrados. |
| q-ane185 (anafilática × anafilactoide) | Mantida visível | Nenhuma questão de prova cobre a diferença por IgE nem por que se tratam igual. |
| q-ane187 (COMPLETÁ: clínico; alergológicos) | **Recolhida** | A explicação da q284 ensina as duas ideias («o diagnóstico inicial sigue siendo clínico»; triptasa «orienta el estudio alergológico posterior»), e a q279 reforça o raciocínio clínico. Não há distrator. |
| q-ane190 (por que NVPO usa grupos distintos) | **Recolhida** | As explicações de q272, q285 e q189 ensinam que cada grupo bloqueia um receptor e que por isso a profilaxia combina grupos; o fator de risco está em q188. Não há distrator. |

## Pontos de atenção (decisão do gerente)

1. **q187 e q190 são de resposta aberta** (COMPLETÁ e DEFINE). Recolhi pelo conhecimento, que está nas explicações da prova, mas elas exigem recordar, não reconhecer. Se preferir manter formato aberto visível, basta mover de volta, mesmo id.
2. q179 é o único caso clínico integrador de HM do bloco. Segue acessível dentro do `<details>`.

## Conferido

- Lista de `id=` idêntica à da main; 588 `quiz-item`; `<div>` 3653 → 3654 (=), `<details>` 4 → 5 (o novo), todos balanceados.
- Itens movidos com texto idêntico (alternativas, letra, explicação). 0 mudanças em gabaritos.
- Modelo: `<details class="video-collapsible rm-mas-complementarias">` do aneb07, antes do `</div>` que fecha o quiz e dos flashcards.
- Não testei o clique em navegador; o corretor trata cada `.quiz-item` isoladamente.
- Não revisei «Para no confundir» nem flashcards (sem Supabase neste runner).
