# Histología I Práctica · «anillo de sinete» → «anillo de sello» (26/12/2026)

**Tarefa:** pendente pequeno do PLANO §5 9h («anillo de sinete» na Histología I Práctica, B04). Mesma troca já feita na teórica (#1294).
**Arquivo:** `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/histologia-i-practica.html`.

## O que muda (só terminologia; 8 trechos)
- «sinete» não é palavra do castelhano; o termo histológico é «anillo de sello» (células «en anillo de sello»), que o próprio `hp04` já usa no «Cómo leer» da figura do adiposo.
- `hp04`: subtítulo do cartão «Tejido adiposo blanco», item da lista de reconhecimento, item «💍 Anillo de sello», enunciado da pregunta complementaria e flashcard «Nombre».
- Cópias: enunciado no banco (`bancolam`) e flashcard em `bancofc` e `bancoruleta`.
- Enunciado reformulado nas 2 cópias → ponte do Guard `data-guard-previous-stem-sha1="6e6a14c03ece6e85fabd1ef716243479709c144e"` (matéria sem id). Alternativas, gabarito, explicação e rótulo iguais.

## Grifos
`user_highlights` (Supabase, só leitura): 2 grifos em `hp04`, no «Cómo leer» da figura do adiposo (offset ~259 400), fora dos 8 trechos. Nenhum em `bancolam`/`bancofc`/`bancoruleta`. Achado pré-existente: o texto grifado («ésa es la clave…», «…resuelve la lámina en un vistazo») já não existe literalmente no arquivo (hoje «ésa es la diferencia central… la resume») — o grifo ficou órfão numa edição anterior; nada muda com esta PR.

## Verificação
- «sinete» 8 → 0; «anillo de sello»/«Anillo de sello» presentes; quiz-items 212 → 212.
- Guard local contra `origin/main`.
