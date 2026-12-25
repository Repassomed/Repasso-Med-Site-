# AP I (teórica) · rótulo das 3 questões reformuladas na #1581 e na #1590 (25/12/2026)

**Tarefa:** PLANO §7, próxima (1) (rodada 21:55). **Grupo A** — correção de achado do Codex já aplicado na #1598 (P2: quando a 8-A.1-B troca o **conceito** cobrado, o rótulo «Basada en preguntas de examen» não se transfere). Arquivo: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/anatomia-patologica.html`.

## O que muda (bloco + banco, 6 cópias)
| Questão (reformulada em) | Conceito da prova original | Conceito agora | Decisão |
|---|---|---|---|
| «En la calcificación distrófica, ¿dónde empieza el depósito de calcio **fuera** de las células?» (#1581) | organela do depósito **intracelular** (mitocôndria) — segue cobrado pelo COMPLETAR canônico | sítio **extracelular** da nucleação (vesículas de membrana) | → «Pregunta complementaria». Já era a última do grupo no bloco e no banco: só o rótulo |
| «Tras una necrosis hepática, ¿qué determina que el hígado (tejido estable) se regenere…?» (#1590) | classificação da médula ósea (lábil) — segue cobrada pelo COMPLETAR canônico | armazón/membrana basal intactos decide regeneração × fibrose | → «Pregunta complementaria». Bloco: já era a última (só rótulo). Banco: vai para o fim do subgrupo (4 itens depois dela) |
| «…¿De dónde viene el líquido claro de la ampolla y dónde se acumula?» (#1590) | padrão morfológico (inflamação serosa) — segue cobrado pelo CASO canônico | origem (plasma) e sítio do líquido | → «Pregunta complementaria» e vai para o fim do grupo (bloco: 25 itens depois; banco: 35) |

Rótulo no padrão do site (`<span class="quiz-tag variante">Pregunta complementaria</span>`, como na #1598). Enunciados, alternativas, letras, explicações e pontes do Guard (`data-guard-previous-stem-sha1`) **idênticos**. Ordem exame → complementar (#892).

## Verificação (script)
- 734 quiz-items antes e depois; multiconjunto idêntico ignorando só o rótulo; texto fora dos quiz-items idêntico (sem espaços); `<div>` = `</div>`.
- Cada enunciado: 2 cópias (bloco + banco), ambas «Pregunta complementaria».
- Agora: 726 «Basada en preguntas de examen» + 8 «Pregunta complementaria» (4 questões × 2 cópias). 0 grupos com questão de exame depois de complementar.
- A página não declara contagens por origem → nada a ajustar (8-A.10).
- Grifos: 0 em `calcificacion`, `reparacion`, `inflamacao` e no banco (§5 9i); 0 traços de caneta em AP I.

## Fica para conferir (fora do escopo)
As reformulações dos lotes 8-A.1-B de Inflamación aguda (#1571–#1575) e da #1567 (primera intención) também mantiveram o rótulo de exame como «derivadas do item de prova». Conferir uma a uma se o **conceito** cobrado mudou; se mudou, mesmo relabel numa PR própria.
