# AP II Práctica · relabel Parcial 2 + Final (decisão 16 de José) — relatório

**Data:** 09/12/2026 · **Executor:** Claude 4 (rodada horária) · **Issue:** #989 · **Grupo A** (relabel já decidido por José; mecânico, verificável por script)
**Arquivo:** `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/anatomia-patologica-ii-practica.html`

## Decisão de origem
José, 08/12 23:02 UTC (decisão 16, PLANO.md anexo): «Parcial 2 e Final (riñón; tiroides y piel) = provas reais → relabel "de examen" **e** notas de origem reescritas (suspensão anterior revogada). 1.º parcial (112) e Refuerzo seguem complementares.»

## O que mudou
| Onde | Antes | Depois | Qtd. |
|---|---|---|---|
| Blocos 08–16 (corpo, Parcial 2) | `quiz-tag variante` «Pregunta complementaria» (V/F: «… · verdadero o falso») | `quiz-tag oficial` «Basada en preguntas de examen» (V/F: «Verdadero o falso · basada en examen», padrão de Ortopedia) | 108 |
| Blocos 17–18 (corpo, Final riñón) | idem | idem | 24 |
| Blocos 19, 20, 22 (corpo, Final tiroides y piel) | idem | idem | 25 |
| Banco · «Parcial 2» / «Final · riñón» / «Final · tiroides y piel» | idem | idem | 108 + 24 + 25 = 157 |
| Notas «Sobre el origen…» das 3 seções do banco | «preguntas de práctica… no oficiales» | «basadas en las preguntas del examen práctico…; no son una copia literal del examen» (8-A.4: rótulo «Basada en…», nunca «oficial» nem transcrição literal) | 3 |

**Total:** 314 etiquetas (157 no corpo + 157 no banco). Nenhum enunciado, alternativa, resposta ou explicação alterado.

## Não mexido (por decisão)
- Parcial 1 (blocos 01–07, 112 no banco) e a nota geral dele — complementares.
- «Bloque 01 · refuerzo», «Bloque 09 · refuerzo» e o banco «Refuerzo · boca e hígado» (8) — complementares.
- Contagens declaradas (tabelas e faixas `ap2p-ask`): continuam corretas, porque nenhuma questão entrou ou saiu.

## Verificação (script)
- Corpo × banco por enunciado: 157 = 157, **0** enunciados só de um lado. Por bloco: B08–B18 = 12 cada; B19 = 8; B20 = 8; B22 = 9.
- Arquivo: 314 `quiz-tag oficial`; 240 `quiz-tag variante` restantes (Parcial 1 + refuerzos, corpo + banco).
- Classe `.quiz-tag.oficial` já existe nos CSS globais (`assets/styles.css`, `rm-materia-sistema.css`).
- Ordem exame → complementar: nos blocos 08–22 todas as questões são agora de exame; os refuerzos ficam em seção própria depois.
