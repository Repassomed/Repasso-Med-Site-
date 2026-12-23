# Fisiopatología II · Bloque 15 (Equilibrio ácido-base, `fp2b15`) — revisão editorial

**Data:** 23/12/2026 · Claude 4 (rodada horária 16:55)
**Arquivo:** `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/fisiopatologia-ii.html` (só a seção `fp2b15`; nenhuma questão nem flashcard alterado)
**Fonte da cátedra:** `09 - Desequilibrio acido- base.pdf` (Dra. Sandrina Kassouf; Drive `1ak5yxGdNMWNZsc0nz-ZLDsR3HP8vGfB8`, 47 páginas, baixado e conferido): cobre conceitos, valores, MIRO, alcalose e acidose **respiratórias**; **não tem slides de distúrbios metabólicos nem de causas crônicas**. Literatura: Porth (cap. 8), Harrison.
**Grifos/traços de alunos (Supabase, só leitura):** 0 em `fp2b15`.

## O que mudou

| Ponto | Antes | Depois | Fonte |
|---|---|---|---|
| «Desde cero» | 3 cartões (2 repetiam as seções 2 e 3 e o key-box) | 1 cartão (homeostase / faixa do pH) | edição |
| Meta-linguagem | «los tres números que hay que saber de memoria»; «conviene saber escribir en una línea» | «Los tres valores normales»; «trabaja sobre esta reacción» | G0 / §1 |
| Transporte do CO₂ | «viaja en la sangre como bicarbonato» | «sobre todo como bicarbonato» | cátedra + literatura |
| Acidose respiratória | linha «Causas agudas» antes de «Causas: agudas, crónicas…»; crônicas não citadas | ordem corrigida + linha **«Causas crónicas (literatura)»**: EPOC, obesidade-hipoventilação, neuromusculares, cifoescoliose | literatura (a cátedra só diz que existem) |
| **Exemplos de prática (erro)** | pH 7,25 · PCO₂ 40 · HCO₃⁻ 12 (pela fórmula de Winter seria distúrbio **misto**, e Henderson-Hasselbalch dá 7,10) e pH 7,30 · PCO₂ 60 · HCO₃⁻ 24 (H-H dá 7,22) | pH 7,29 · PCO₂ 26 · HCO₃⁻ 12 (acidose metabólica com compensação esperada) e pH 7,26 · PCO₂ 60 · HCO₃⁻ 26 (acidose respiratória aguda) — coerentes com H-H e com o recuadro de compensação | literatura |
| Regra do culpado | «PCO₂ < 35 = alcalose respiratória», sem condicionar ao pH (contradizia o exemplo novo e a questão 7,28/14/32) | o culpado é o valor que **explica o pH**; o outro, se alterado contra o pH, costuma ser compensação (seção 3 + «En una frase») | edição (revisor) |
| Transições | nota «Las causas metabólicas… sección 6» + parágrafo «Hasta acá se vieron…» | uma frase | edição |
| Tabela metabólica | sem diarreia nem vômitos | diarreia (acidose) e vômitos (alcalose); linha rotulada «bloques anteriores y literatura» | literatura |
| Título «una décima» | exemplo era de 0,3 | «unas décimas»; parágrafo e o do vômito rotulados «(literatura)» | revisor |

## Questões
Nenhuma alterada: 1278 quiz-items do arquivo byte a byte iguais à `main`; fora da seção `fp2b15` o arquivo é idêntico. Contagem declarada «18 preguntas: 7 … y 11» mantida.

## Revisão
- Autoauditoria: diff, Guard local 🟡 só com os avisos de sempre (escopo/origem do Guard), banco 639 = 639, HTML equilibrado.
- Revisor separado: 0 P1; P2 aplicados (regra do culpado ×2; rótulos de literatura); P3 aplicados (título).
- Não aplicado: frase da cátedra «rara vez se debe a cuadros patológicos orgánicos» (a própria lista da cátedra traz causas orgânicas — sepse, SNC, hipoxemia; incluir sem matiz geraria contradição).

## Pendentes pequenos (questões, grupo B)
- `b15` gasometria pH 7,47 · PCO₂ 28 · HCO₃⁻ 22: H-H dá ~7,52 (não muda a resposta).
- Gasometria pH 7,28 · HCO₃⁻ 14 · PCO₂ 32: Winter 29 ± 2 (32 levemente acima; a questão só pede o primário).
- Explicação da questão de causas de acidose respiratória cita Guillain-Barré, botulismo e bloqueadores neuromusculares, que o resumo só cobre em parte (neuromusculares crônicas).
