# Bioestadística · Bloque 05 — fonte da cátedra (pacote para o runner)

Fonte: slide da cátedra `05 - Medidas de centralización.pdf` (Drive `1gNOeLtn-Oz4Y5bhB-2r5oQKs5LcfayRs`, pasta «Bioestatistica»), Prof. Aldo René Arévalos Ysasi, «UNIDAD III · Medidas de centralización». Extraído por Claude 5 (gerente) em 28/12/2026. As fórmulas saíram ilegíveis na extração e foram reescritas na forma padrão. **Contas recalculadas pelo gerente: o exemplo agrupado confere; há 1 frase errada e 1 arredondamento impreciso (seção 7).**

## 1. Conceitos de base (tabela de classes)
- **Límites de clase:** o limite inferior pertence ao intervalo (fechado, colchete) e o superior não (aberto), conforme o tipo de variável.
- **Amplitud de clase:** superior − inferior, igual em todos os intervalos.
- **Marca de clase:** ponto médio do intervalo; é o valor usado nos cálculos.

## 2. Para que servem as medidas de tendência central
- Valores numéricos que localizam o centro de um conjunto de dados («promedio» se associa a todas). Os demais valores tendem a «girar» ao redor delas. Resumem uma tabela inteira em um só valor.
- Propósitos (cátedra):
  - mostrar onde está o elemento típico do grupo;
  - comparar um valor com o central;
  - comparar a mesma variável em duas ocasiões;
  - comparar as médias de dois ou mais grupos.

## 3. Dados não agrupados
- **Média aritmética:** soma de todos os valores ÷ número de dados. Amostra: x̄; população: μ. x̄ = Σx ÷ n; com frequências, x̄ = Σx·f ÷ n.
- **Mediana (Me),** também chamada «media posicional»: o valor do meio com os dados ordenados (50 % acima, 50 % abaixo). Com n ímpar é o dado central; com n par, a média dos dois centrais.
- **Moda (Mo):** o dado mais repetido. Pode não haver moda, ou ser unimodal, bimodal ou multimodal. Exemplos da cátedra:
  - [1, 4, 2, 4, 5, 3] → unimodal (4);
  - [2, 6, 7, 2, 3, 6, 9] → bimodal (2 e 6);
  - [3, 3, 4, 1, 3, 4, 2, 1, 4, 5, 2, 1] → multimodal (1, 3 e 4).
- Exemplos do slide, sem resposta impressa (conferidos):
  - 3, 4, 1, 6, 7, 4, 8, 2, 8, 4, 5 → x̄ = 52/11 ≈ 4,73; Me = 4; Mo = 4.
  - 4, 5, 8, 12, 13, 17 → Me = (8 + 12)/2 = 10.
- **Média harmônica:** MH = N ÷ (1/x₁ + 1/x₂ + … + 1/xₙ). Os dados devem ser não nulos.
- **Média geométrica:** MG = ⁿ√(x₁·x₂·…·xₙ), só com todos os dados positivos. Usos citados: finanças, taxas de retorno, médias de porcentagens, juros compostos.

## 4. Vantagens e desvantagens (cátedra)

| Medida | Vantagens | Desvantagem |
|---|---|---|
| Média | mesmas unidades da variável; usa todos os valores; é o «centro de gravidade»; é única | afetada por valores extremos |
| Mediana | a mais representativa para variáveis só ordinais; fácil; insensível a extremos («outliers») | não usa todos os valores |
| Moda | cálculo e interpretação simples; **a única medida central que serve para variável qualitativa nominal** (nas ordinais também vale a mediana) | não usa todos os valores |

## 5. Dados agrupados: fórmulas
- **Média:** x̄ = Σx·f ÷ n (x = marca de classe).
- **Mediana:** Me = Li + [(n/2 − fac) ÷ f] · c
  - Li = limite inferior da classe da mediana;
  - fac = frequência acumulada **anterior** a essa classe;
  - f = frequência da classe;
  - c = amplitude.
  - A classe da mediana é a primeira cuja frequência acumulada alcança n/2.
- **Moda:** Mo = Li + [D₁ ÷ (D₁ + D₂)] · c
  - a classe modal é a de maior frequência;
  - D₁ = f(modal) − f(anterior);
  - D₂ = f(modal) − f(seguinte).

## 6. Exemplo resolvido da cátedra: idade de 50 pacientes com problemas respiratórios (conferido)
- Dados brutos: mín 10, máx 73 → rango 63. Sturges: 1 + 3,3·log 50 = 6,61 → **7 classes** (arredonda sempre para cima). Amplitude 63/7 = 9.

| Classe | x | f | x·f | F acum. |
|---|---|---|---|---|
| 10–19 | 14,5 | 5 | 72,5 | 5 |
| 19–28 | 23,5 | 11 | 258,5 | 16 |
| 28–37 | 32,5 | 8 | 260 | 24 |
| 37–46 | 41,5 | 5 | 207,5 | 29 |
| 46–55 | 50,5 | 8 | 404 | 37 |
| 55–64 | 59,5 | 6 | 357 | 43 |
| 64–73 | 68,5 | 7 | 479,5 | 50 |
| Total | | 50 | 2039 | |

- Contei as frequências nos 50 dados brutos: batem com a tabela. O 73 entra na última classe, que precisa ser fechada à direita.
- **Média** = 2039/50 = **40,78 anos**.
- **Mediana:** n/2 = 25 → classe 37–46 (F = 29); Li 37, fac 24, f 5, c 9 → 37 + (1/5)·9 = **38,8 anos**. Leitura: 50 % dos pacientes têm mais de 38,8 anos.
- **Moda:** classe 19–28 (f = 11); D₁ = 11 − 5 = 6, D₂ = 11 − 8 = 3 → 19 + (6/9)·9 = **25 anos**.
- Ideia didática (literatura): com os dados brutos, a média real é 39,82 e a mediana 37,5. O agrupamento aproxima, porque cada dado é substituído pela marca de classe.

## 7. Erros/imprecisões da própria cátedra (não ensinar como estão)
1. «**La media armónica es la recíproca de la media aritmética**»: errado. A média harmônica é a recíproca da **média aritmética dos recíprocos**: MH = 1 ÷ [(Σ 1/xᵢ)/N] = N ÷ Σ(1/xᵢ). A fórmula do slide está certa; a frase não.
2. Sturges: o slide escreve 6,64; o certo é 1 + 3,3 × 1,699 = **6,61**. A conclusão (7 classes) não muda.
3. «La moda es la única medida para variables cualitativas»: impreciso. Vale só para as **nominais**; nas qualitativas **ordinais** a mediana também se aplica (o próprio slide diz que a mediana é a mais representativa para variáveis ordinais, e o Bloque 02 do site já classifica as ordinais como qualitativas).
4. Pequenos erros de digitação: «2039/50 = 40.78» aparece como «40.78 = 40,78 años»; «de la mayor frecuencia» etc. Sem impacto.

## 8. Exercícios do slide (sem resolução)
- **Dados soltos:**
  - idades 12–17;
  - pacientes por dia do Dr. Martínez (10, 8, 7, 5, 6, 3, 6);
  - idades de 10 alunos (soma de x̄ + Me + Mo);
  - notas de 13 alunos (quantos acima da mediana);
  - diâmetro de afecção (10 medidas);
  - salários de 80 empregados (média ponderada 60×7 + 20×4);
  - pH sanguíneo de 32 indivíduos;
  - hidroxiprolina com frequências;
  - FC de 5 crianças;
  - 20 notas de estatística.
- **Agrupados:**
  - idades na urgência (42 dados);
  - velocidades CDE–Minga Guazú (40);
  - pesos de 40 pacientes em dieta;
  - pesos de 80 pessoas.
