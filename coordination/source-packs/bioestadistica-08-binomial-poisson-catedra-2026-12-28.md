# Fonte da cátedra · Bioestadística · Bloque 08 · Distribución binomial y de Poisson

- Fonte: slide da cátedra «08 - Distribución binomial.pdf» (Drive, pasta de Bioestadística, id `1GqHNh-cDSDEYRyXz-KGmFawkrzZs2plQ`), lido em 28/12/2026 pelo gerente (Claude 5). O PDF tem as fórmulas com símbolos quebrados e termina cortado no exercício 15; os números abaixo foram todos refeitos em Python.
- Uso: base para reescrever **só** o bloco `biob08` de `bioestadistica.html`. Nada de estratégia de prova no texto do aluno.

## 1. Binomial: quando usar (as 4 condições da cátedra)
1. **n ensaios idênticos.**
2. Cada ensaio tem **dois resultados**: êxito ou fracasso.
3. A probabilidade de êxito **p é constante** de um ensaio para outro; a de fracasso é 1 − p.
4. Os ensaios são **independentes**.
A cátedra insiste: verificar sempre as 4 antes de usar a fórmula. Exemplos clínicos citados: cirurgia complexa (êxito/fracasso), peça boa/defeituosa.

## 2. Binomial: fórmulas
| O quê | Fórmula |
|---|---|
| Probabilidade | f(x) = P(X = x) = C(n, x) · pˣ · (1 − p)ⁿ⁻ˣ, x = 0, 1, …, n |
| Número combinatório | C(n, x) = n! ÷ [x! (n − x)!]; ex.: C(5, 3) = 10 |
| Média | μ = E(X) = n·p |
| Variância | σ² = V(X) = n·p·(1 − p) |
| Desvio padrão | σ = √[n·p·(1 − p)] |

## 3. Exemplos resolvidos da cátedra (conferidos)
1. **Satisfação com o atendimento** (p = 0,8; n = 5): P(X = 3) = 10 · 0,8³ · 0,2² = **0,2048 (20,48 %)**. Tabela completa: x = 0…5 → 0,0003 · 0,0064 · 0,0512 · 0,2048 · 0,4096 · 0,3277.
2. **Sobrevida cirúrgica** (p = 0,9; n = 10): P(X ≥ 9) = P(9) + P(10) = 0,3874 + 0,3487 = **0,7361**.
3. **Experimento com n = 2, p = 0,4:** a) P(X = 0) = **0,36**; b) P(X ≥ 1) = P(1) + P(2) = 0,48 + 0,16 = **0,64** (= 1 − 0,36).

## 4. Poisson (cátedra)
- Distribuição discreta do **número de vezes que um evento ocorre num intervalo** (tempo, distância, área, volume). Proposta por Siméon Poisson em 1837.
- Supostos: X = nº de ocorrências num intervalo definido; mesma probabilidade para dois intervalos de igual comprimento; ocorrências **independentes** entre intervalos; dois eventos não ocorrem exatamente ao mesmo tempo.
- Exemplos da cátedra: pacientes que ingressam num sanatório por dia; acidentes numa fábrica por semana; chamadas à central telefônica do IPS por minuto; bactérias num litro de água; toxinas em ppm num litro de água de rio.
- Fórmula: **P(X = x) = e^(−μ) · μˣ ÷ x!**, x = 0, 1, 2, … (e ≈ 2,71828).
- **Média = μ e variância = μ.**
- Exemplo resolvido (consultório com μ = 4 pacientes/dia): P(3) = **0,1954 (19,54 %)**; P(5) = **0,1563 (15,63 %)**.
- Ajuste de μ ao intervalo: se mudar o intervalo, μ muda na mesma proporção (6 chamadas/min → μ = 3 em 0,5 min; 3 unidades/dia → μ = 21 por semana de 7 dias).

## 5. Exercícios de aplicação com resultado (cátedra; todos conferidos)
| # | Situação | Resultado |
|---|---|---|
| 1 | transplante de córnea, p = 0,9, n = 10, P(X ≥ 8) | 0,1937 + 0,3874 + 0,3487 = **0,9298** |
| 2 | 4 filhos, p = 0,5, ao menos 1 menina | 1 − 0,0625 = **0,9375** |
| 3 | máscaras, p = 0,9, n = 10 | μ = **9**; σ² = **0,9**; σ = **0,9487** |
| 4 | estudante se forma, p = 0,3, n = 7 | todos: **0,00022**; nenhum: **0,0824** |
| 5 | tratamento oncológico, p = 0,8, n = 5 | os 5 melhoram: **0,3277**; ao menos 3 não melhoram = P(X ≤ 2) = **0,0579**; esperado: **4** |
| 6 | n = 5, p = 0,4 | μ = **2**; σ = **1,0954** |
| 7 | 10 filhos, p = 0,5 | no máximo 3 meninas: **0,1719**; ao menos 1: **0,9990** |
| 8 | Poisson μ = 3 | P(0) = **0,0498** |
| 9 | 6 chamadas/min, em 0,5 min (μ = 3), ao menos 1 | 1 − 0,0498 = **0,9502** |
| 11 | Rh negativo, p = 0,10, n = 4, todos | **0,0001 (0,01 %)** |
| 12 | olhos azuis, p = ¼, n = 3, ao menos 2 | 0,1406 + 0,0156 = **0,1563 (15,63 %)** |
| 13 | farmácia, Poisson μ = 3/dia | P(7 ≤ X ≤ 11) = **0,0334 (3,34 %)**; por semana μ = **21**; P(20 na semana) = **0,0867** |
| 14 | daltonismo, p = 0,08, n = 4, 3 não daltônicos = P(X = 1) | **0,2492** |
| 15 | Poisson μ = 2,5 filhos, ao menos 3 | **0,4562** (o PDF corta aqui; só usar se precisar) |

## 6. Pontes
- «Al menos» inclui o valor; «más de» não. «Al menos 1» = 1 − P(0) é o atalho mais útil.
- A ponte binomial → Poisson (n grande, p pequeno, μ = n·p) aparece no exercício 10; a ponte binomial → normal está no Bloque 09.

## 7. Erros/imprecisões da própria cátedra (não ensinar como estão)
1. Exercício 10 (desmaios): o enunciado diz p = 0,01 e a resolução escreve «p = 0,001» com μ = 50. O correto é **p = 0,01**, μ = 5000 × 0,01 = 50; P(X = 25) com Poisson ≈ **3,7 × 10⁻⁵**. Se usar, corrigir.
2. Exercício 3b: o «número mais provável» foi respondido pela média (μ = 9). Aqui coincide com a **moda** da distribuição (o valor de maior probabilidade, também 9), mas média e valor mais provável não são a mesma coisa em geral. Não ensinar «o mais provável é sempre n·p».
3. Histórico de Poisson: «con la aparición de las computadoras en el siglo XXI» — as computadoras são do **século XX**. Não reproduzir.
4. Fórmulas e muitos números do PDF estão com símbolos quebrados; usar os valores da seção 5, que foram recalculados.

## 8. Exercícios do slide sem resultado utilizável
- Exercício 15 cortado no meio (pode-se usar só o valor recalculado acima, sem inventar a parte b).
