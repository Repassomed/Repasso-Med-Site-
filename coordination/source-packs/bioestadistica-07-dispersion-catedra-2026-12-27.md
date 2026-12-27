# Bioestadística · Bloque 07 — fonte da cátedra (pacote para o runner)

Fonte: slide da cátedra `07 - Medidas de dispersión.pdf` (Drive `1OgqNdnDpqgQhHl3zan1mFgqLIv3mIXD4`, pasta «Bioestatistica», atualizado 04/12/2026), Prof. Aldo René Arévalos Ysasi. Extraído por Claude 5 (gerente) em 27/12/2026. Fórmulas ilegíveis na extração foram reescritas na forma padrão com a notação do slide. **Contas do slide recalculadas pelo gerente: há 2 erros numéricos e 2 frases imprecisas na própria cátedra (seção 7)**.

## 1. Ideia central
- Não basta conhecer as medidas de tendência central: é preciso saber o quanto os dados se desviam da média, para descrever e decidir de forma mais realista.
- Medidas de dispersão = medem a **variabilidade**; pequena quando os valores estão próximos, grande quando muito diferentes. Sinônimos: variabilidad, expansión.
- Exemplo do slide: 10 pacientes pesando 50 kg cada → sem variação; outros 10: 55, 60, 53, 56, 48, 50, 51, 58, 62, 59 → há dispersão.
- Exemplo da farmácia (milhões de guaranis, 2 semanas): 1ª semana 10, 20, 30, 50, 60, 80, 100 (+ total 350); 2ª semana 30, 40, 50, 50, 60, 60, 60 (+ total 350). Média e mediana = 50 nas duas, mas as consequências são bem distintas → é preciso medir a dispersão.
- Medidas estudadas: **rango (amplitud), desviación media, varianza, desviación típica, coeficiente de variación** (+ rango intercuartílico no fim do slide).

## 2. Rango, amplitud total o recorrido
- R = maior valor − menor valor. A mais simples e a que dá menos informação; pode deformar a realidade (só 2 valores influem).
- Ex. 1: salários (US$) 5.000 … 25.000 → R = 20.000.
- Ex. 2: série 1 (1 5 7 7 8 9 9 10 17) e série 2 (2 4 6 8 10 12 14 16 18) têm o mesmo R = 16, mas a 1 é concentrada no centro e a 2 uniforme → uso restrito.

## 3. Desviación media (DM)
- Média aritmética das desviações **em valor absoluto** de cada valor em relação à média. Alta = grande dispersão; baixa = bom agrupamento. Uso cada vez mais restrito porque a desviación típica é mais significativa.
- Sem agrupar: DM = Σ|x − x̄| / n. Exemplo: 2, 2, 4, 4, 4, 5, 6, 7, 8, 8 → x̄ = 5; Σ|x − x̄| = 18; **DM = 1,8** (conferido).
- Agrupados: DM = Σ f·|x − x̄| / n, com x = marca de classe. Exemplo das idades de 100 pacientes (classes 16–20 … 48–52) — **ver erro na seção 7**.

## 4. Varianza e desviación típica
- Varianza: média dos quadrados das distâncias à média. Está em **unidades ao quadrado** → não se compara com a média; por isso se usa a desviación típica (σ), a raiz quadrada da variância.
- Fórmula do slide (agrupados e não agrupados): σ² = Σ x²·f / n − x̄². σ = √σ².
- Desviación típica: medida de incerteza/precisão de medidas repetidas; ≥ 0 sempre.
- **Propriedades (cátedra):** 1) sempre positiva, ou zero se todos os valores são iguais; 2) somar um número a todos os valores **não muda** σ; 3) multiplicar todos por um número **multiplica** σ por esse número; 4) com várias distribuições de mesma média e σ conhecidas, pode-se calcular a σ total.
- Exemplo do slide (42 pacientes, classes 10–20 … 70–80, marcas 15…75, f = 1, 8, 10, 9, 8, 4, 2): Σx·f = 1820; Σx²·f = 88.050; x̄ = 43,33; σ² = 88.050/42 − 43,33² → **218,65** (o slide imprime 218,93 — ver seção 7); σ = √218,65 = **14,79**.

## 5. Coeficiente de variación (CV)
- Relação entre σ e a média; em porcentagem: CV = σ / x̄ · 100. Medida objetiva para **comparar duas populações/amostras**, inclusive em unidades diferentes (altura em m × peso em kg). **Menor CV = mais homogênea.**
- Exemplo: CV = 14,79 / 43,33 · 100 = **34,1 %** (o slide escreve 34,13 %; recalculado 34,12 %).

## 6. Rango intercuartílico (RIC ou RQ)
- RIC = Q3 − Q1; usado no diagrama de caixa, com a mediana como medida central. Estatístico **robusto** (pouco afetado por valores extremos: só entra o que está entre Q1 e Q3). Quanto maior o RIC, maior a dispersão.

## 7. Erros/imprecisões da própria cátedra (não ensinar como estão)
1. **Variância do exemplo:** 88.050/42 − (1820/42)² = 2096,43 − 1877,78 = **218,65**, não 218,93 (o manifesto de infográficos já anotava). Usar 218,65; σ = 14,79 não muda.
2. **DM agrupada (100 pacientes):** a tabela de dados dá f = 15 para 40–44, mas a tabela de cálculo usa 18 (e as frequências passam a somar 103, não 100). Com f = 15 (soma 100): x̄ = 34,72 e DM ≈ 6,09; o slide dá x̄ = 35,98 e DM = 6,41. **Não reproduzir este exemplo**; se usar, refazer com dados coerentes.
3. Frase «La desviación estándar es uno de tres parámetros de ubicación central» — imprecisa: σ é medida de **dispersão**; não reproduzir.
4. Frase «La desviación típica es la desviación media de una variable respecto de su media» — imprecisa (desviación media é outra medida); explicar σ como raiz da variância.

## 8. Exercícios do slide (sem resolução)
Rango/DM/σ/CV de 6 conjuntos (a–f); DM e σ de uma distribuição; DM, σ² e σ de 2, 3, 6, 8, 11, 12, 6, 7, 3, 15, 10, 18, 5; pediatra — meses ao começar a andar de 50 crianças (9:1, 10:4, 11:9, 12:16, 13:11, 14:8, 15:1); rango, DM, σ² e σ de 1, 3, 5, 7; horas de internet (classes 0–10 … 40–50; f = 2, 3, 3, 7, 5); estatura 180 ± 18 cm × peso 60 ± 12 kg: qual tem maior dispersão relativa (CV 10 % × 20 % → peso); idade da menarca em 16 mulheres com menopausa precoce; 6 estudantes (massa corporal); alturas de 103 pacientes em classes de 5 cm.
