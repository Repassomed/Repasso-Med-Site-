# Fonte da cátedra · Bioestadística · Bloque 04 · Distribuciones de frecuencias y gráficos

- Fonte: slide da cátedra «04 - Distribuciones de frecuencias y gráficos.pdf» (Drive, pasta de Bioestadística, id `1Ugf-84CHapAdqDFYPHA1NUf5wFWNuiH3`), lido em 28/12/2026 pelo gerente (Claude 5).
- Todas as contas abaixo foram refeitas em Python pelo gerente. Onde o slide erra ou é impreciso, está na seção 7.
- Uso: base para reescrever **só** o bloco `biob04` de `bioestadistica.html`. Nada de estratégia de prova no texto do aluno.

## 1. Três formas de apresentar dados
| Forma | Quando / característica (cátedra) |
|---|---|
| **Escrita** | poucos valores; destaca as informações principais |
| **Tabular** (tabela ou quadro) | filas e colunas com ordem lógica; **a forma mais exata** |
| **Gráfica** | compreensão **mais rápida**; dá um valor **aproximado** (a tabela dá exatidão) |

Partes de uma tabela: 1) **título** (descreve todo o conteúdo) · 2) **encabezados** (subtítulos de cada coluna) · 3) **columna matriz** (a principal) · 4) **cuerpo** (as informações numéricas) · 5) **fuente** (procedência dos dados) · 6) **notas al pie** (esclarecimentos).

## 2. Gráficos (cátedra)
| Gráfico | Para quê |
|---|---|
| **Histograma** | variável quantitativa agrupada em intervalos (na cátedra, de mesma amplitude, mutuamente exclusivos e cobrindo todos os dados); barras **pegadas**; ajuda a detectar valores periféricos e formas atípicas |
| **Polígono de frequências** | gráfico de linha para variável quantitativa: une os pontos médios das bases superiores das barras (do **histograma** se os dados estão agrupados; do **diagrama de barras** se não estão; ver seção 7) |
| **Barras** | retângulos **separados**, de mesma largura e separados à mesma distância; verticais ou horizontais; na cátedra, para variáveis **discretas** (ver seção 7) |
| **Linear** | séries de tempo / cronológicas |
| **Barra 100 % e circular** | partes em que se divide um total |
| **Ojiva** | frequências **acumuladas**; base «menor que» ou «o más»; permite achar a **mediana** |

Para que serve visualizar (cátedra): descartar dados pouco representativos ou errados; identificar variáveis que dependem umas das outras (informação redundante); fazer cortes para ver de vários ângulos; conferir se modelos/tendências devolvem o esperado.

## 3. Tipos de frequência (cátedra)
| Símbolo | Nome | Cálculo | Propriedade |
|---|---|---|---|
| f | absoluta | nº de vezes que o valor se repite | Σf = n |
| fr | relativa | f ÷ n | **Σfr = 1** |
| fp | porcentual | fr × 100 | Σfp = 100 % |
| Fac | acumulada | somas sucessivas de f, da 1.ª fila até a última | a última Fac = n |
(Frequências relativas acumuladas = Fac ÷ n; a última vale 1.)

## 4. Exemplo resolvido da cátedra: nº de filhos em 50 famílias (conferido)
| x | f | fr | fp | Fac |
|---|---|---|---|---|
| 0 | 2 | 0,04 | 4 | 2 |
| 1 | 4 | 0,08 | 8 | 6 |
| 2 | 21 | 0,42 | 42 | 27 |
| 3 | 15 | 0,30 | 30 | 42 |
| 4 | 6 | 0,12 | 12 | 48 |
| 5 | 1 | 0,02 | 2 | 49 |
| 6 | 1 | 0,02 | 2 | 50 |
| Total | 50 | 1 | 100 | |

- Variável: nº de filhos, **quantitativa discreta** (0 a 6).
- b) No máximo dois filhos → Fac de x = 2 → **27** famílias.
- c) Mais de 1 e no máximo 3 → 21 + 15 = **36** (= Fac(3) − Fac(1) = 42 − 6).
- d) Mais de 3 filhos → fp 12 + 2 + 2 = **16 %**.

## 5. Exercícios do slide com resultado conferido pelo gerente (o slide não resolve; usar só se precisar de exemplo)
- **Ex. 1 · idade de 100 pacientes de um hospital infantil:** 12→9 · 13→25 · 14→27 · 15→16 · 16→12 · 17→8 · 18→3 (Fac 9, 34, 61, 77, 89, 97, 100). 15 anos = **16 %**; mais de 14 anos = 16 + 12 + 8 + 3 = **39**.
- **Ex. 2 · estatura de 50 estudantes:** mais de 170 cm = **23** (Fac até 170 = 27).
- **Ex. 6 · idade de 20 crianças:** 10→3 · 11→4 · 12→6 · 13→4 · 14→2 · 15→1. 12 anos = **30 %**; menos de 14 = **17**.
- **Ex. 8 · temperaturas máximas de agosto (31 dias):** 15→4 · 16→5 · 17→5 · 18→7 · 19→6 · 20→4; a de maior porcentagem é **18 °C (22,58 %)**.
- Ex. 3, 4 e 5 vêm com «N = XXX» e sem frequências no PDF: **não criar resultado nem questão a partir deles**. Ex. 7: 4.º A tem 30 dados e 4.º B 29.

## 6. Pontes com outros blocos
- A Fac é a mesma usada como «fac» (acumulada anterior) nas fórmulas dos Bloques 05 e 06.
- A ojiva dá a mediana graficamente (Bloque 05).

## 7. Erros/imprecisões da própria cátedra (não ensinar como estão)
1. Polígono de frequências: o slide diz «unimos los puntos medios … del diagrama de barras o del histograma **según la variable sea agrupada o no agrupada**» — a ordem está trocada. Certo: **histograma** se os dados estão **agrupados** em intervalos; **diagrama de barras** se **não** estão agrupados.
2. Gráfico de barras «se usa para representar variables discretas»: incompleto. Também é o gráfico típico para variáveis **qualitativas** (nominais e ordinais). Apresentar como «discretas e qualitativas».
3. Histograma com «intervalos de la misma anchura»: é o caso usado na cátedra; na literatura há histogramas de amplitudes diferentes (a área, não a altura, representa a frequência). Se mencionar, como nota de literatura.
4. Digitação: «compresión» por «comprensión»; «realiza» por «realizar». Sem impacto.

## 8. Exercícios do slide (sem resolução)
1) idade de 100 pacientes · 2) estatura de 50 estudantes · 3) pontuações (N incompleto) · 4) tempos de controle de uma doença (N incompleto) · 5) PAS de recém-nascidos (N incompleto) · 6) idade de 20 crianças · 7) abdominais 4.º A e 4.º B · 8) temperaturas de agosto.
