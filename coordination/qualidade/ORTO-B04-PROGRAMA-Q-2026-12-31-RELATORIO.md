# Ortopedia · Bloque 04 (`otb04`, rótulo «Bloque 03 · Fracturas») · Programa Q · 31/12/2026

**Executor:** Claude (runner `@claude`) · **Arquivo:** `ortopedia.html` (seção `otb04`) · **Banco `bancoorto` e flashcards `bancofcorto`:** não tocados.

## Contagem por id
- 32 quiz-items, ids únicos. **16 de prova:** q-orto279, 280, 370–378, 437, 439, 444, 445, 453. **16 complementares:** q-orto49–64.
- Introdução («32 preguntas… 16 complementarias y 16 basadas en preguntas de examen») confere e não muda.
- O `rm-mas-complementarias` anterior (q-orto49, 51, 57, 58, 62) foi **mantido**; as novas entraram no mesmo `<details>`, em ordem de id. O resumo passou de «5» para «7 preguntas de repaso».

## Decisão por complementar visível
| id | Ponto | Prova | Decisão |
|---|---|---|---|
| q-orto50 | causas da patológica: gerais × locais | q376 (explicação lista osteoporose, osteomalacia, OI, tumores e defeito iatrogénico) | **Recolhida (limite).** A lista só está na alternativa correta; os distratores (congénitas/adquiridas, alta/baixa energia, metabólicas/traumáticas) caem com a q376 (#1735) |
| q-orto59 | significado da letra B na AO | q279/q280 (letra nos extremos), q453 (letra na diáfise) | **Recolhida.** As duas leituras estão nas explicações de prova; a, c e d só generalizam uma leitura ou trocam segmento por osso |
| q-orto52 | mecanismo direto | — | Visível. Nenhuma questão de prova ensina mecanismo |
| q-orto53 | trazo espiroideo → torsión | — | Visível. Idem |
| q-orto54 | cizallamiento | — | Visível. Idem |
| q-orto55 | tallo verde | q444 | Visível. O distrator d (abombamiento sem linha) descreve o torus e pega quem só sabe os nomes da q444 |
| q-orto56 | origem do nome «torus» | q444 só o nomeia | Visível. A definição geométrica não está na prova |
| q-orto60 | ordem dos objetivos do tratamento | q374, q375 | Visível. A ordem não está na prova |
| q-orto61 | consolidação primária (V/F) | — | Visível. Sem equivalente |
| q-orto63 | embolia grasa (V/F) | q378 (complicações, sem embolia grasa) | Visível |
| q-orto64 | estabilidade absoluta × relativa (V/F) | — | Visível |

**Recolhidas agora: 2 (q-orto50, q-orto59). Já recolhidas e mantidas: 5 (q-orto49, 51, 57, 58, 62). Reformuladas: 0.** Um caso novo seria decorativo ou repetiria palavras da resposta correta; as V/F inverteriam a polaridade.

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 32 | 32 |
| Basada en preguntas de examen | 16 | 16 (intactas) |
| Complementares visíveis | 11 | 9 |
| Em «➕ Más preguntas complementarias» | 5 | 7 |

## Conferências (script)
- Lista de `id=` do arquivo idêntica; 968 quiz-items e 328 `checkTF(` antes e depois.
- `<div>` 6640 = `</div>` 6640; `<details>` 11 = `</details>` 11.
- Diferença de linhas do arquivo: só o resumo («5» → «7») e as 2 linhas em branco que separavam os itens movidos. Os itens movidos têm texto idêntico (alternativas, letras, explicações, `rmc-trap`, handlers inline).
- `bancoorto` e `bancofcorto` fora do diff. Não testei em navegador.

## Pendências
1. Flashcards não tocados. Conferir `user_highlights` de `otb04` no Supabase antes de podar (sem acesso neste runner).
2. Não vi o site renderizado; olhar o recolhimento na prévia.
3. **Decisão sua:** q-orto50 é o caso mais no limite (a divisão geral × local é terminologia da cátedra que a q376 só ensina em lista). Se preferir visível, mover de volta, mesmo id.
