# AP I (teórica) · Inflamación aguda — revisão editorial (25/12/2026)

**Executor:** Claude 4 (rodada horária) · **Arquivo:** `netlify/functions/materias-privadas/anatomia-patologica.html`, prosa da seção `#inflamacao` + 1 explicação espelhada (bloco + banco).
**Fonte:** literatura (Robbins). Não há slide da cátedra de AP I teórica no Drive (como nos blocos anteriores, #1545–#1565).
**Grifos/notas/traços:** `user_highlights` com `block_id` de inflamação = 0; `user_notes` e `user_ink_strokes` de `anatomia-patologica` = 0 (Supabase, só leitura, 25/12 ~06:00 UTC).

## Encontrado
- **Lacunas 8-A.2** (questões «de examen» cobravam o que a prosa não ensinava antes do quiz): mieloperoxidase/hipoclorito e H₂O₂ (destruição intracelular); opsoninas IgG/C3b (caso do suero do niño); deficiência de β2-integrina/LAD-1; exceções da cronologia (Pseudomonas) só no SVG; prostaciclina (distrator); **sustância P** (CITA 3 do dor); **fator de Hageman** (início da cascata das cininas).
- **Erros/imprecisões:** mini-tabela «Prostaglandinas / bradicinina → dolor y fiebre» (bradicinina não dá febre); quimiotaxia por «C3a» na tabela funcional (contradizia o «Cómo leer»: só C5a); «Realizan 6 etapas» × «5 fases»; trasudado «solo albúmina»; crônica «se origina cuando la aguda no se resuelve» (pode começar insidiosa); linfangite «ej.: erisipela»; explicação das ampolas (bloco + banco) chamava a inflamação serosa de «trasudado».
- **Repetições:** definição de inflamação 2×; exsudado × trasudado 4× (card «Desde cero» removido; segue ensinado na seção 2, na legenda, no SVG, na tabela e no parágrafo novo «En la práctica»).
- **Meta-linguagem:** «Memorizá» (3×), «¡memorización esencial!», «ahí está la pregunta», «Ejemplo de pregunta», «La tabla pide», «Definición clave».

## Alterado (só prosa, salvo 1 explicação)
- Definição única; «Desde cero» 2 → 1 (fica o dos sinais cardinais, único que ensina o mecanismo).
- Tabela de adesão: selectinas P, E e L + sialil-Lewis X; integrinas β2 → ICAM-1, β1 (VLA-4) → VCAM-1; parágrafo LAD-1/LAD-2.
- Fagocitose em 3 passos na prosa (opsoninas; fagolisossomo; NADPH oxidase → H₂O₂, MPO → hipoclorito, iNOS → NO, grânulos; dano tecidual/abscesso).
- Cronologia: apoptose do neutrófilo 24–48 h e as 4 exceções (= SVG).
- Mediadores: fator XII → coagulação, fibrinólise e cininas; tabela funcional com PGI₂/PGE₂/PGD₂ e NO na vasodilatação, C5a (não C3a) na quimiotaxia, linha TXA₂ × PGI₂, sustância P no dor; anafilatoxinas via histamina dos mastócitos.
- Explicação das ampolas (2 cópias, bloco + banco): «líquido claro, pobre en células, que sale por lesión del endotelio…».
- **Nenhum enunciado, alternativa ou gabarito mudou** (558 quiz-items; só a explicação acima difere).

## Verificação
- Script: enunciados/alternativas iguais ao `main`; HTML da prosa balanceado; banco 367 = 367; explicação nova 2×, antiga 0×.
- Guard local: 🟡 só avisos de escopo/origem (normais fora do workflow).
- Revisor separado (agente): 0 P1 no diff; 2 P1 antigos (sustância P, fator XII), 3 P2 e 6 P3 — todos aplicados, exceto o detalhe opcional da LAD-1 (neutrofilia/pouco pus).

## Pendências (para PR própria)
- **8-A.1 no quiz de Inflamación aguda:** há várias questões «de examen» praticamente iguais entre si (ex.: «proceso más temprano» 2×; absceso cerebral com CIV 2×; COX-2/artrite 2×; C5b-9/prostaciclina 2×; «pan con manteca» 3–4×; apendicite 2×; cambios vasculares e dor 2× cada). Exige análise 8-A.1-B (canônica) — não mexido aqui.
