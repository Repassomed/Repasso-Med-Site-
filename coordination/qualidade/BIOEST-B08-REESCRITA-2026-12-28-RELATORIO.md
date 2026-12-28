# Bioestadística · Bloque 08 (`biob08`, binomial y Poisson) — reescrita do texto de ensino · 28/12/2026

Issue #1684. Fonte 1: `coordination/source-packs/bioestadistica-08-binomial-poisson-catedra-2026-12-28.md` (PR #1704). Arquivo alterado: `.../materias-privadas/bioestadistica.html`, só o texto de ensino de `biob08`. Sem merge nem publicação.

## Palavras (texto visível, sem SVG)
| | Antes | Depois |
|---|---|---|
| Só o ensino (até `quiz-section`) | 2.917 | 2.952 |
| Bloco inteiro | 5.805 | 5.840 |

Tabelas no bloco: de 4 para 14.

## Antes → depois, por trecho
| Trecho | Mudança | Fonte |
|---|---|---|
| «Desde cero» | lembrete curto, sem «se evalúan» | cátedra §1, §4 |
| Seção 1 | tabela das 4 condições (mantida, sem «distractores»); fórmulas, C(n,x), μ, σ², σ em **tabela**; tabela da distribuição completa x = 0…5 (n = 5, p = 0,8; soma 1) | cátedra §1–3 |
| Seção 2 | prosa → tabela «frase → o que somar → entra x?» (exatamente, al menos, como mucho, más de, menos de, alguno, negação); exemplo resolvido da sobrevida (P(X ≥ 9) = 0,3874 + 0,3487 = 0,7361) em 4 passos; atalho 1 − P(0) com os dois caminhos | cátedra §3, §5, §6 |
| Seção 3 | 4 supostos de Poisson e 5 exemplos em tabela; fórmula, μ = variância em tabela; exemplo do consultório (μ = 4: P(3) = 0,1954; P(5) = 0,1563) | cátedra §4 |
| Seção 4 | ajuste de μ em tabela (6/min → 0,5 min = 3 → 0,9502; 3/dia → semana = 21 → 0,0867); Poisson como aproximação da binomial, **nota de literatura** rotulada, com p = 0,01 | cátedra §4, §7.1 |
| Tabela de exercícios | mantida (as questões dependem dela); arredondamentos alinhados à cátedra | cátedra §5 |
| Figuras, 5 SVG, 3 imagens | mantidos; só textos de SVG ajustados | — |

## Erros do slide (cátedra §7)
1. **p = 0,001 (exercício 10):** o bloco tinha um aside «Un aviso sobre ese enunciado» que repetia «0,001». **Removido**; o texto diz só p = 0,01, μ = 50, P(25) ≈ 3,7 × 10⁻⁵.
2. **«O mais provável é a média»:** não é ensinado como regra. Há nota de literatura: com n = 10, p = 0,9 a moda (9) coincide com μ, mas em geral n·p não é o valor mais provável.
3. **«Computadoras en el siglo XXI»:** não estava no bloco; não reproduzido.
4. Exercício 15 cortado: não usado.

## Estratégia de prova removida do texto do aluno
4 «Lo que el examen busca» dos glossários (distribución discreta, éxito, independientes, número combinatorio) e o de valor esperado; «se preguntan textualmente»; «se preguntan sueltas»; «con la que el examen arma los distractores»; «pregunta de definición más directa del cuestionario»; «el 80 % de los errores nace acá» (SVG); «DÓNDE SE PIERDE EL PUNTO» (SVG); «LO QUE RESUELVE LA PREGUNTA» e aria-label «pregunta de examen» (SVG mapa mental); «los pares que el examen usa para armar distractores». «Las tres trampas clásicas» → «Los tres errores más frecuentes». Resta o rótulo `PARCIAL 2 · ARCHIVO VIII`, que só identifica a unidade.

## Preservado / verificado
- `id=` do ensino idênticos; `id="biob08"` e estrutura mantidos.
- Questões `q-bio111…125`, flashcards e `bancobio`: **0 linhas alteradas**. Conferido por comparação de texto: tudo antes do bloco e tudo a partir de `quiz-section` é idêntico ao da main.
- Pares de tags (div, table, span, aside, figure, svg, i, tr, td, th, p, b) fecham.
- Recálculo por script: 0,2048 · 0,7361 · 0,9298 · 0,0579 · 0,15625 · 0,2492 · 0,1954 · 0,1563 · 0,0498 · 0,9502 · 0,0867 · 0,0334 · 3,7 × 10⁻⁵.

## Questões ainda cobertas
111 (0,2048): seção 1, SVG, tabela da distribuição · 112 (0,7361): seção 2, exemplo 2 · 113 (0,9375): seção 2, atalho · 114 (0,1954): seção 3, exemplo 3 · 115 (0,9502): seção 4 · 116 (não binomial): árvore, seção 3 · 117 (al menos 3 não mejoran): seção 2, linha da negação, tabela de exercícios · 118 (variância 4): seção 3 · 119 (ninguno): seção 2, tabela de exercícios · 120 (μ = 21): seção 4 · 121 (p constante): seção 1 · 122 (eventos simultâneos): seção 3 · 123 (μ, σ², σ): seção 1 e SVG · 124 (daltonismo, P(X = 1)): tabela de exercícios; **o ensino de «definir o que X conta» ficou só no SVG e na lista de passos** · 125 (ojos azules): tabela de exercícios.

## Pendências para o gerente
1. Não vi o site renderizado; as tabelas com glossário dentro da célula precisam de olhada na prévia.
2. Diferenças de arredondamento entre a cátedra e as questões, **não tocadas**: q-bio125 usa 0,1562 (exato 0,15625; cátedra 0,1563); q-bio124 usa 0,25 (exato 0,2492); q-bio120 usa 0,086 (exato 0,0867); q-bio119 usa 0,000219 (cátedra 0,00022). O texto mostra os dois valores.
3. q-bio123 diz que 9 é o número que «más probablemente» passa o controle. Aqui coincide, mas vale revisar em PR de questões (ver §7.2 da fonte).
4. Poisson e binomial → normal: só mencionada a ponte para o Bloque 09.
