# AP I (teórica) · 8-A.1-B · mitocôndria na calcificação (COMPLETAR × MCQ) — relatório

**Data:** 25/12/2026 · **Executor:** Claude 4 (rodada horária 12:55) · **Arquivo:** `netlify/functions/materias-privadas/anatomia-patologica.html` (matéria sem id → ponte `data-guard-previous-stem-sha1`). Grupo B (questão reformulada).

## Achado (8-A.1)
Duas questões «Basada en preguntas de examen», lado a lado no quiz de `#calcificacion` e no banco (⭐ Acumulaciones y Pigmentos), cobravam o mesmo ponto com a mesma resposta (mitocôndria):

| Versão | Decisão |
|---|---|
| COMPLETAR «En el proceso de calcificación patológica, la organela donde inicialmente se deposita el calcio es la ______.» | **Canônica — intacta** (evocação livre, sem pista nas alternativas; diz «inicialmente», como a literatura) |
| MCQ «En la calcificación patológica intracelular, la organela donde se deposita el calcio es:» (Núcleo/Ribosoma/Mitocondria/Golgi) | **Reformulada no lugar** (bloco + banco, mesma letra **c**) — duplicata semântica; um aluno que acerta uma acerta a outra |

## Reformulação (manter as duas com ganho avaliativo real)
Nova MCQ: «En la calcificación distrófica, ¿dónde empieza el depósito de calcio **fuera** de las células?» → **C) En vesículas rodeadas de membrana que se desprenden de las células dañadas.** Distratores: plasma com calcemia alta (= metastásica), tecido sano ao redor, hidroxiapatita desde o início (inverte a ordem). Todos extracelulares, sem pista pelo «fuera».
Ganho: completa o mesmo tema de prova (nucleação) com o sítio extracelular; o COMPLETAR fica com o intracelular. Rótulo «Basada en preguntas de examen» mantido (derivada do item de prova, sem afirmar redação literal), como na #1567 (primera intención).

**Cobertura (8-A.2):** o resumo de `#calcificacion` ensina antes do quiz («Fuera de la célula, empieza en pequeñas vesículas rodeadas de membrana que salen de las células dañadas… fosfolípidos ácidos… fosfatasas… hidroxiapatita») — Robbins. Prosa não alterada.

## Versão anterior (registro 8-A.9)
«En la calcificación patológica intracelular, la organela donde se deposita el calcio es:» A) Núcleo B) Ribosoma C) Mitocondria D) Aparato de Golgi → C. (O ponto segue cobrado pelo COMPLETAR canônico, bloco + banco.)

## Contagens
734 quiz-items no arquivo (= base); banco 367 = 367; nenhuma questão nova ou retirada; nenhum rótulo trocado → contagens declaradas inalteradas.

## Verificação
- Cópias de bloco e banco idênticas; ponte do Guard nas 2 (sha1 do enunciado antigo `0db15b6a…`).
- Grifos: 0 em `calcificacion` e no banco (Supabase, só leitura; os 2 com «organela/mitocondria» estão em `introduccion`, fora do escopo).

## Rastreabilidade
questões de prova já existentes no site → decisão acima → destino: mesmos lugares (bloco `#calcificacion` + banco ⭐ Acumulaciones y Pigmentos).

## Revisor separado
0 P1. 1 P2: rótulo «Basada en preguntas de examen» numa versão derivada (sítio extracelular) — **mantido pelo precedente** já decidido e revisado pelo Codex (#1567, primera intención: «derivadas do item de prova; não se afirma redação literal»); se José preferir outro rótulo para derivadas, vale para todas numa PR mecânica. 2 P3 (A e B se descartam pela distinção distrófica × metastásica — aceitável; «Desde cero» antigo absorvido na explicação).
