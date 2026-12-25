# AP I (teórica) · 7 `quiz-section` aninhadas desaninhadas (25/12/2026)

**Tarefa:** PLANO §7 (rodada 15:15), próxima (1). **Grupo A** (correção de HTML; nenhuma questão, texto ou id muda). Precedentes: #1103, #1584 (quiz-section desaninhada).

## O que havia
Em 7 blocos de `anatomia-patologica.html` (linhas 238, 528, 802, 1617, 2127, 2686, 3858 da `main` 5e7955ab) o HTML abria `<div class="quiz-section"><div class="quiz-section">`: o grupo «Preguntas de examen · repaso del bloque» (1–5 questões) ficava **dentro** do grupo seguinte «🔁 Preguntas derivadas y de práctica» (10–20 questões). Efeito: o filtro do modo «Preguntas» (`rm-materia-nav.js`, `filtrarPreguntas`) trata cada `.quiz-section` como um grupo; com o aninhamento, o grupo externo nunca some e o subtítulo do repaso ficava preso dentro dele.

## O que mudou
Em cada um dos 7 casos: o `<div class="quiz-section">` interno saiu e o seu `</div>` virou `</div>\n<div class="quiz-section">`. Resultado: dois grupos **irmãos** — repaso do bloco, depois «Preguntas derivadas y de práctica» — na mesma ordem de antes.

## Verificação (script contra a `main`)
- `quiz-item`: 734 antes e depois; lista dos itens **byte a byte igual e na mesma ordem**.
- Texto do arquivo, ignorando `<div class="quiz-section">`, `</div>` e espaços: **idêntico**.
- `<div` 2694 = `</div>` 2694 (igual a antes); `quiz-section` 40 = 40.
- `quiz-section` aninhadas: 7 → **0**. Itens fora de `quiz-section`: iguais a antes (os do banco, sem efeito, §5 item 12).
- Grifos ancoram por texto (texto intacto); 0 traços de caneta em AP I.
