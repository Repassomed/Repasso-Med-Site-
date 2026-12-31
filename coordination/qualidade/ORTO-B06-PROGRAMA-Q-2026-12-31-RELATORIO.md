# Ortopedia · Bloque 06 (`otb06`, rótulo «Bloque 05» · Consolidación) · Programa Q · 31/12/2026

**Executor:** Claude (runner `@claude`) · **Arquivo:** `ortopedia.html` (seção `otb06`) · **`bancoorto` e `bancofcorto`:** não tocados · **HTML do bloco:** q-orto84 e q-orto90 recolhidas na auditoria do gerente.

## Contagem por id
- 29 quiz-items, ids únicos. **14 de prova:** q-orto86, 379, 380, 381, 382, 383, 384, 440, 446, 447, 461, 462, 480, 481. **15 complementares:** q-orto81–85, 87–96.
- Introdução («29 preguntas… 15 complementarias y 14 basadas en preguntas de examen») confere. Não foi tocada (convenção de Ortopedia: só a contagem total).
- O bloco já tinha `rm-mas-complementarias` (`ORTO-ENXUGAR-OTB06-RELATORIO.md`, 3 recolhidas: q-orto82, 91, 96). Nada foi desfeito. «3 preguntas de repaso» continua correto, porque nada foi acrescentado.

## Decisão por complementar (conferida contra as 14 de prova)
| id | Ponto | Prova | Decisão |
|---|---|---|---|
| q-orto82, 91, 96 | consolidação secundária; caso atrófica→injerto; V/F aloinjerto | q382/461, q383/384, q447/86 | Já recolhidas (mantidas) |
| q-orto81 | mecanismo da primária (conos perforantes, sem callo) | q381 só pede a condição (redução anatómica, sem movimento) | Visível |
| q-orto83 | papel dos colágenos menores | q446 só os cita na explicação | Visível |
| q-orto84 | excesso de compressão → cartílago | q446 | **Recolhida pelo gerente.** A explicação da q446 diz literalmente «un exceso de compresión induce cartílago en lugar de hueso», e nenhum distrator (hueso acelerado, reabsorción, fibroso) pega quem sabe isso |
| q-orto85 | excesso de distração/cizalha → fibroso | idem | Visível |
| q-orto87 | autoinjerto: três propriedades, não imunogênico, quantidade limitada | q447 cobre só osteogénico + osteoinductor; distratores de aloinjerto e zonas dadoras vão além | Visível |
| q-orto88 | aloinjerto: disponibilidade × eficácia, risco | q447 só toca o que o aloinjerto não aporta | Visível |
| q-orto89 | huesos de vascularización precaria | nenhuma | Visível |
| q-orto90 | definição de retardo | q481 | **Recolhida pelo gerente.** A explicação da q481 define o retardo («consolida más tarde de lo habitual, 3 a 6 meses, con el proceso en marcha») e a pseudoartrosis, que é o distrator a. O distrator c (mala posición) não pega quem sabe a definição |
| q-orto92 | hipertrófica → estabilidad rígida | a prova cobre só a atrófica (q383/384) | Visível |
| q-orto93, 94, 95 | osteoporose; fatiga na Rx; indicações de TAC | nenhuma | Visíveis |

Verifiquei também a nota do gerente (#1770): nenhuma alternativa de prova do otb06 é literalmente a resposta de uma complementar visível. Por isso não há recolhimento «sem ressalva» a fazer aqui.

**Recolhidas agora: 2 (q-orto84, q-orto90). Reformuladas: 0.** Um caso novo nas conceituais seria decorativo ou repetiria palavras da resposta (ex.: «cartílago» na q84, «conos perforantes» na q81). As V/F (q93–95) inverteriam a polaridade. As condutas da cátedra (q92) mantêm a atribuição (#1734).

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 29 | 29 |
| Basada en preguntas de examen | 14 | 14 (intactas) |
| Complementares visíveis | 12 | 10 |
| Em «➕ Más preguntas complementarias» | 3 | 5 |

## Conferências
- `ortopedia.html`, `bancoorto` e `bancofcorto`: 0 linhas alteradas. Só este relatório entra na branch.
- Não testei em navegador.

## Pendências
1. Flashcards não tocados. Conferir `user_highlights` de `otb06` no Supabase antes de podar (sem acesso neste runner).
2. q-orto84 foi recolhida na auditoria do gerente. A q-orto85 (distracción/cizallamiento → fibroso) fica visível, porque a q446 não ensina o tejido fibroso.

## Ajuste na auditoria do gerente

Pela regra prática do #1767, conta o que a alternativa **e a explicação** da questão de prova ensinam. A q-orto84 e a q-orto90 foram para o `<details>` existente, em ordem de id (82, 84, 90, 91, 96), e o resumo passou a «5 preguntas de repaso». Verificações: 968 quiz-items, `<div>` com diferença 0, cada id presente 1 vez, diff só de movimento mais o resumo.
