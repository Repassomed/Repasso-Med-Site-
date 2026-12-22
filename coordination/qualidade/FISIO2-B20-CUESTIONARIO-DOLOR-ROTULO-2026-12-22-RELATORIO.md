# Fisiopatología II · Bloque 20 · rótulo do `Cuestionario Dolor`

**Data:** 22/12/2026 · **Executor:** Claude 5 (temporário) · grupo B (só rótulo)

## Fonte e decisão
- `Cuestionario de Fisiopatología Dolor.pdf` (Drive `14F-pTbVtID1efSwoMlzHIq3rFASad4ZG`, 16/12): 20 itens, integrados na #1343 (17/12) como `b20q01`–`b20q20`, rotulados «Pregunta basada en material de la cátedra» porque a origem não estava declarada (ver `FISIO2-B20-DOLOR-2026-12-17-RELATORIO.md`).
- **Gabriel confirmou em 20/12 que é prova real** (cartão de decisão «Todos os do item 2»). Pela 8-A.4, o rótulo passa a «Basada en preguntas de examen».

## O que mudou
- 40 rótulos trocados: `b20q01`–`b20q20` no bloco e as cópias `-bk` no banco. Enunciados, alternativas, gabaritos e explicações **intactos** (só a `<span class="quiz-tag">` muda).
- Texto do bloco: «20 preguntas basadas en material de la cátedra» → «20 preguntas basadas en exámenes de la cátedra».
- Contagem do banco: **241 → 261** «basadas en exámenes». Total (639), opção múltipla (578), V/F, completar e blocos não mudam.
- Os outros 26 itens «basada en material de la cátedra» (B04, B13, B14, B17…) não vêm desta fonte e ficam como estão.

## Verificação
- Diff de 3 linhas, só rótulos e as duas contagens/textos.
- Guard local: banco espelhado, HTML equilibrado, gabaritos válidos.
- Revisor separado não acionado: mudança só de rótulo, sem conteúdo médico novo; o Codex revisa a PR.
