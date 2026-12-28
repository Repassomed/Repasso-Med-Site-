# Fonte da cátedra · Bioestadística · Bloque 06 · Medidas de posición

- Fonte: slide da cátedra «06 - Medidas de posición.pdf» (Drive, pasta de Bioestadística, id `1lhmx9UKMcQlrVh3MgA-5dnd6w1Ho7Ca9`), lido em 28/12/2026 pelo gerente (Claude 5).
- Todas as contas abaixo foram refeitas em Python pelo gerente. Onde o slide erra ou é impreciso, está na seção 7.
- Uso: base para reescrever **só** o bloco `biob06` de `bioestadistica.html`. Nada de estratégia de prova no texto do aluno.

## 1. Definição e tipos
- Medidas de posição: valor da variável que divide um conjunto de dados **ordenados** em partes iguais.
- **Cuartiles** Q1, Q2, Q3: 4 partes (25 %, 50 %, 75 %).
- **Deciles** D1…D9: 10 partes (10 %…90 %).
- **Percentiles** P1…P99: 100 partes (1 %…99 %).
- **Quintiles**: 5 partes (k = 1…4), aparecem só na tabela de fórmulas.
- Leitura de um percentil: P12 é o valor que deixa abaixo dele (ou igual) 12 % dos dados. Uso clínico citado pela cátedra: curvas de crescimento de bebês, comparando com crianças da mesma **idade e sexo**.

## 2. Equivalências (cátedra, conferidas)
Q1 = P25 · **Q2 = D5 = P50 = mediana** · Q3 = P75 · D2 = P20 · D4 = P40 · D6 = P60 · D8 = P80.

## 3. Dados não agrupados: regra da cátedra
- Ordenar de menor a maior.
- Posição: **n·k / 4** (quartil), **n·k / 10** (decil), **n·k / 100** (percentil), n·k / 5 (quintil).
- Se a posição **não é inteira** → arredondar **para cima** e tomar esse dado (1,75 → 2.º dado).
- Se a posição **é inteira** → **promediar** o dado dessa posição com o seguinte (posição 2 → média do 2.º e do 3.º).

## 4. Exemplos resolvidos do slide (todos conferidos)
| Dados | n | Posições | Resultado |
|---|---|---|---|
| a) 3,5,2,7,6,4,9 → 2,3,4,5,6,7,9 | 7 | 1,75→2 · 3,5→4 · 5,25→6 | Q1 = 3 · Q2 = 5 · Q3 = 7 |
| b) 1,6,8,9,11,16,17,19 | 8 | 2 · 4 · 6 (inteiras) | Q1 = (6+8)/2 = 7 · Q2 = (9+11)/2 = 10 · Q3 = (16+17)/2 = 16,5 |
| c) 3,4,4,5,6,7,7,8,8,9,9,10,10,10,10,11,12,13,13,14,16,16,17,18,18,20 | 26 | 6,5→7 · 13 · 19,5→20 | Q1 = 7 · Q2 = (10+10)/2 = 10 · Q3 = 14 |
| d) 1,1,2,2,2,2,3,3,3,4,4,4,4,4,5,5,5,5 | 18 | 9 nas três | Q2 = D5 = P50 = (3+4)/2 = 3,5 (mostra a equivalência) |
| e) 1-0-2-4-7-2-0-1-3-4-6-3-5-1-2 → 0,0,1,1,1,2,2,2,3,3,4,4,5,6,7 | 15 | P90: 13,5→14 · P10: 1,5→2 · P75: 11,25→12 | P90 = 6 · P10 = 0 · P75 = 4 |

Interpretação da cátedra (e): P90 = 6 → 90 % dos dados valem no máximo 6; P10 = 0 → 10 % são iguais ou menores que 0; P75 = 4 → 75 % chegam no máximo a 4.

## 5. Dados agrupados: fórmula
- Qk = Li + [(k·n/4 − fac) / f] · c
- Dk = Li + [(k·n/10 − fac) / f] · c
- Pk = Li + [(k·n/100 − fac) / f] · c
- Li = limite inferior do intervalo que contém a medida; c = amplitude; **fac = frequência acumulada do intervalo ANTERIOR**; f = frequência absoluta do intervalo da medida. k·n/4, k·n/10, k·n/100 = posição que indica em que intervalo procurar (o primeiro cuja F acumulada alcança essa posição).

## 6. Exemplo agrupado da cátedra: massa corporal de 120 pacientes (o slide só pede; resolução do gerente, conferida)
| Classe | f | F |
|---|---|---|
| 50–60 | 18 | 18 |
| 60–70 | 32 | 50 |
| 70–80 | 45 | 95 |
| 80–90 | 17 | 112 |
| 90–100 | 8 | 120 |

- **P50:** posição 120·50/100 = 60 → classe 70–80 (F passa de 50 a 95). P50 = 70 + (60 − 50)/45 · 10 = **72,22**.
- **D8:** posição 120·8/10 = 96 → classe 80–90. D8 = 80 + (96 − 95)/17 · 10 = **80,59**.
- **Q1:** posição 120·1/4 = 30 → classe 60–70. Q1 = 60 + (30 − 18)/32 · 10 = **63,75**.

Outros resultados conferidos (exercícios do slide, para o runner usar só se precisar de exemplo; os enunciados não trazem resolução):
- Exercício 1 (metros que as crianças caminham, n = 40, frequências 2,6,10,5,10,3,2,2 para 1…8 m): D5 = posição 20 inteira → média do 20.º e 21.º = **4 m**; P75 = posição 30 inteira → **5 m**.
- Exercício 3 (banco, n = 40, amplitude 1,1): Q1 = 8,2 + (10 − 9)/11 · 1,1 = **8,3**; Q2 = posição 20, F do 2.º intervalo é exatamente 20 → **9,3**; Q3 = 10,4 + (30 − 28)/7 · 1,1 = **10,71**.
- Exercício 5 (33 tempos de reação, não agrupados): P50 = posição 16,5 → 17.º dado = **60**; Q1 = 8,25 → 9.º = **55**; Q3 = 24,75 → 25.º = **64**.

## 7. Erros/imprecisões da própria cátedra (não ensinar como estão)
1. «Características de las medidas de posición: deben depender de todas las observaciones»: impreciso. Essa lista é a das condições de Yule para uma boa medida-resumo; quartis, decis e percentis **não** usam todos os valores (como a mediana, dependem só da ordem e do dado na posição). Se aparecer, apresentar como «condições desejáveis de uma medida estatística» e dizer que as medidas de posição, como a mediana, são pouco afetadas por extremos justamente porque não dependem de todos os valores.
2. No exercício 2 (abdominais) os limites são inteiros escritos 20–28, 29–37…: a amplitude é **9** (29 − 20). Não inventar resultado desse exercício.
3. Notação quebrada no PDF (símbolos como «ð» no lugar de P, Q, D, Me). Sem impacto de conteúdo.
4. O PDF termina cortado no exercício 7 (neuroticismo, 16 dados: 2,3,3,3,3,4,4,5,5,5,5,6,7,8,8,9). Não há enunciado completo dessa pergunta: não criar questão a partir dele.

## 8. Exercícios do slide (sem resolução da cátedra)
1) crianças que começam a caminhar (D5, P75) · 2) abdominais (Q2, D5, P80, com interpretação) · 3) banco, 40 clientes (Q1, Q2, Q3) · 4) peso de caixas de material químico (um quartil, dois decis, dois percentis à escolha) · 5) 33 tempos de reação (P50, D5, Q1, Q3 diretos) · 6) os mesmos agrupados em 7 intervalos (P40, D8, Q2) · 7) neuroticismo (cortado).
