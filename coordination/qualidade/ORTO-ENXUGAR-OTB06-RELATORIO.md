# Ortopedia · enxugar complementares, 2.ª passada (otb06) + aninhamento de `quiz-section`

**Executor:** Claude 4 (rodada horária, 10/12/2026 ~04:05 UTC) · **Base:** main `f32c5bc` · **Grupo A** (§2 do PLANO: mecânico, já decidido) · modelo da #1032 (Ortopedia, 1.ª passada), #1098, #1100.

## 1. Enxugar complementares — otb06 (Bloque 05 · Consolidación)

O bloco ficou elegível com a #1080/#1091: **14 questões de prova** e 15 complementares.
Critério 8-A.1: um aluno que acertou a de prova pode errar a complementar por não saber algo a mais? Se não → recolhida. Na dúvida, **fica visível**.

| id | Ponto | Já cobrado por (prova, mesmo bloco) | Decisão |
|---|---|---|---|
| q-orto82 | consolidação secundária = movilidad interfragmentaria (clavos, fijadores) | q-orto382 (mesmo ponto) + q-orto461 (yeso, clavo, fijador; 4 fases) | **recolhida** |
| q-orto91 | caso: extremos afilados → atrófica → injerto | q-orto383 (atrófica: avascular, sem callo; «hoja de sable, extremos afilados» na explicação) + q-orto384 (injerto) | **recolhida** |
| q-orto96 | V/F «aloinjerto es osteogénico» (FALSO) | q-orto447 (o que o autoinjerto aporta e o aloinjerto não) + q-orto86 (osteogénico = células + fatores) | **recolhida** |
| q-orto81 | mecanismo da primária (conos perforantes) | q-orto381 cobre só a condição, não o mecanismo | visível |
| q-orto83 | papel dos colágenos menores | q-orto446 só os cita | visível |
| q-orto84 / 85 | excesso de compressão → cartilagem; distração/cizalha → fibroso | nenhuma | visíveis |
| q-orto87 / 88 | autoinjerto (não imunogênico, quantidade limitada) / aloinjerto (disponibilidade × eficácia) | acrescentam pontos que a q-orto447 não cobra | visíveis |
| q-orto89 | huesos de vascularización precaria | nenhuma | visível |
| q-orto90 | definição de retardo | q-orto481 só como distrator | visível |
| q-orto92 | hipertrófica → estabilidad rígida | a prova cobra só a atrófica | visível |
| q-orto93 / 94 / 95 | osteoporose; fatiga na Rx; indicações de TAC | nenhuma | visíveis |

**Como (opção 2):** as 3 recolhidas ficam **no mesmo bloco, mesmo id, texto idêntico**, dentro de `<details class="video-collapsible rm-mas-complementarias">` «➕ Más preguntas complementarias · 3 preguntas de repaso», no fim da lista. **Banco: conteúdo e ordem idênticos.** Contagens declaradas mantidas (as recolhidas continuam contadas, como nas PRs anteriores).

otb01 (12 de prova desde a #1091): a questão nova não repete nenhuma complementar do bloco → segue sem recolher (1.ª passada: 0).

## 2. Correção de HTML (achado durante a passada)

As questões acrescentadas pela #1080/#1091 nos blocos ficaram **depois** do `</div>` que fecha a `quiz-section` (fora do contêiner): **q-orto476** (otb01), **q-orto478/479** (otb04), **q-orto480/481** (otb05/otb06), **q-orto485** (otb08). No modo «Preguntas» da navegação (`rm-materia-nav.js`, que mostra só `.quiz-section`) essas questões de prova ficariam ocultas. No **banco**, 14 itens estavam na mesma situação e 3 estavam **aninhados dentro de outra questão** (`</div><div class="quiz-item">` sem fechar o item anterior) — Bloque 01 e Bloque 04 do banco.

Correção: o `</div>` de fechamento foi movido para depois do último item de cada grupo, e os 2 fechamentos que faltavam foram acrescentados (com a remoção dos 2 `</div>` prematuros correspondentes). Nenhum texto mudou.

## Conferências (script)
- `<div>` 6791 = `</div>` 6791 (antes 6790/6790; +1 = o novo `video-collapsible-body`); `<details>` 9/9.
- 968 quiz-items antes = depois; mesmos ids; texto da página idêntico ignorando `div`/`details`/`summary`.
- Ordem das questões idêntica, exceto as 3 recolhidas (movidas para o fim do otb06).
- Banco: texto idêntico ignorando `div` (ordem preservada).
- **0 quiz-items** fora de `quiz-section`/`collapsible-body` e **0 aninhados** em Ortopedia (antes: 20 fora + 3 aninhados).

## Achado para tarefa futura (grupo A, outras matérias)
O mesmo scanner acusa quiz-items fora de `quiz-section` em: AP I (159), AP II (105), Fisiopato II (53), Embriología (23), Fisiopato I (23), Farmaco I (20), Medicina Legal (14), AP II Práctica (12), Semiología II (7), Histología II (2). Parte pode ser estrutura própria da matéria (outros contêineres) — conferir caso a caso antes de mexer.
