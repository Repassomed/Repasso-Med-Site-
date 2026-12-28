# Bioestadística · Bloque 03 — fonte da cátedra (pacote para o runner)

Fonte: slide da cátedra `03 - Método estadístico y muestreo.pdf` (Drive `18U6prOtCkZCWm09MV1qPgRyBi8L58MXx`, pasta «Bioestatistica», atualizado 04/12/2026), Prof. Aldo René Arévalos Ysasi. Extraído por Claude 5 (gerente) em 27/12/2026 com o conector do Drive (texto). **As fórmulas saíram ilegíveis na extração** e foram reconstruídas abaixo pela forma padrão (mesmas variáveis do slide e conferidas com os dois exemplos resolvidos do próprio slide: 185 e 384). Uso: fonte 1 da reescrita do `biob03` (plano `coordination/qualidade/BIOESTADISTICA-PLANO-DE-BLOCOS-2026-12-26.md`, aprovado por José em 27/12 01:41).

## 1. Epígrafe e definição
- «La medicina es la ciencia de la incertidumbre y el arte de la probabilidad.» (William Osler)
- A investigação quantitativa assume o **método estatístico** como processo de obtenção, representação, simplificação, análise, interpretação e projeção das características/variáveis/valores numéricos de um estudo, para compreender melhor a realidade e otimizar a tomada de decisões.
- A estatística tem **método próprio**; usa lógica e matemática: «una forma razonable de emplear el sentido común y la aritmética para el manejo de los datos».

## 2. Etapas do método estatístico (sempre nesta ordem)
1 Recolección → 2 Recuento → 3 Presentación → 4 Síntesis → 5 Análisis.
(O slide não traz a descrição de cada etapa no texto extraído; a literatura pode completar, rotulada como literatura.)

## 3. Muestreo
- **Marco o espacio muestral:** a seleção dos elementos da população para formar a amostra gera o espaço amostral; selecionar é um experimento, e seus resultados geram o espaço amostral.
- **No probabilístico:** desconhece-se a probabilidade de cada indivíduo entrar na amostra; usado em estudos exploratórios/intencionais, sem necessidade de projetar resultados; **não garante representatividade**.
- **Probabilístico:** pode-se calcular a probabilidade de extração de qualquer amostra possível; o mais aconselhável, embora nem sempre possível.
- «Los métodos probabilísticos **no son mejores** que los no probabilísticos, sino que simplemente **permiten calcular el error muestral**.»

### 3.1 Probabilísticos (a cátedra lista 4)
| Tipo | Cátedra |
|---|---|
| Aleatorio simple | cada elemento tem a mesma probabilidade; censar o marco, numerar, sortear (números aleatórios por computador); simples, mas nem sempre há listagem completa (populações grandes); amostras pequenas → erro aleatório. Exemplo: sorteio ao acaso de números de C.I. |
| Estratificado | dividir em estratos por característica que influencia o resultado (ex.: altura → sexo), amostra ao acaso em cada estrato; **simple** (1 característica) × **compuesto** (2+); fração proporcional ao peso do estrato. Exemplo: dos 1,5 milhão de hipertensos paraguaios, 35 % fumam → a amostra mantém 35 % fumantes / 65 % não fumantes |
| Sistemático | lista ordenada, ponto de partida aleatório e intervalo constante **k = N/n**; cobre todos os tipos se a lista segue tendência conhecida; **limitação:** se a constante se associa ao fenômeno → viés. Exemplo: 30 sobrenomes, n = 5 → k = 30/5 = 6 |
| En etapas múltiples | primeiro amostram-se unidades primárias (que não são o objeto, ex.: hospitais), depois secundárias dentro delas (pacientes); técnica diferente em cada etapa; para populações amplas e dispersas; estudos multicêntricos |

Atenção: a cátedra **não** cita «conglomerados» como tipo separado (o plano de 26/12 citava; usar «etapas múltiples» como a cátedra; conglomerados só como nota de literatura, se for útil).

### 3.2 No probabilísticos (a cátedra lista 3)
| Tipo | Cátedra |
|---|---|
| De conveniencia | o investigador escolhe pela disponibilidade (proximidade, amizade…) |
| Discrecional | um especialista indica quais indivíduos mais contribuem; útil quando não se quer perder certos indivíduos |
| Por cuotas | conhecendo a população, respeitam-se cotas prefixadas (idade, sexo, zona…) |

Atenção: a cátedra **não** cita «bola de nieve» (o plano citava); se entrar, só como literatura.

## 4. Tamanho da amostra
Depende do objetivo: determinação de parâmetros e contraste de hipóteses.

**Variáveis qualitativas (proporção)**
- População finita: n = N·Z²·p·q / [ (N − 1)·E² + Z²·p·q ]
- População infinita: n = Z²·p·q / E²

**Variáveis quantitativas (média)**
- População finita: n = N·Z²·S² / [ (N − 1)·E² + Z²·S² ]
- População infinita: n = Z²·S² / E²

Onde: **Z** = nível de confiança (90 % → 1,64; 95 % → 1,96; 99 % → 2,58); **S ou σ** = desvio padrão; **p** = probabilidade de sucesso / proporção esperada; **q** = probabilidade de fracasso (1 − p); **E** = erro máximo, em geral entre 1 % e 10 %.

### Exemplos resolvidos da cátedra
1. Hospital com N = 357 (1 diretivo, 1 administrativo, 21 médicos, 334 pacientes), estudo qualitativo, 95 % (Z = 1,96), E = 5 %, p = q = 0,5 → n = (357·1,96²·0,5·0,5) / [(356·0,05²) + (1,96²·0,5·0,5)] = 342,86 / (0,89 + 0,9604) ≈ **185**.
2. Universidade, população desconhecida (infinita), 95 %, E = 5 %, p = 50 % → n = (1,96²·0,5·0,5) / 0,05² = 0,9604 / 0,0025 ≈ **384**.

### Exercícios de aplicação do slide (sem resolução no slide)
1. N = 1000 pacientes, glicose, 95 %, E = 5 %, p = 40 %, q = 60 %.
2. Eleição de diretor, 5 faculdades, 10.100 alunos, 95 %, E = 3 %: definir população, tamanho, variável, n ótimo.
3. Compra de máscaras na cidade, E = 10 %, 90 % (população infinita): população, tamanho, variável, n.
4. Fabricante recolhe 1 de cada 100 medicamentos/dia (sistemático): população, tamanho, variável, tipo.
5. Empresa de saúde, N = 350 (1 bioquímico, 1 farmacêutico, 21 investigadores, 334 técnicos), qualitativo, 95 %, E = 5 %. (Nota: as partes somam 357, não 350 — inconsistência do próprio slide; usar N = 350 do enunciado ou não usar este exercício.)
6. N = 150, n = 30, sistemático (k = 5): quem forma a amostra.
7. 6617 médicos, satisfação: população × amostra; classificar variáveis (idade, qualificação, tempo de formado, sexo, estado civil, satisfação).
8. Classificar variáveis: nº de plantões mensais, existência de queixas, sanções, sexo, idade.
9. (texto cortado na extração) «¿A cuántas personas tendría que estudiar de una población de 15.000 habitantes…»

## 5. Prova real relacionada (do plano de 26/12)
`Prueba BioEstatistica Parcial I.pdf` traz um exercício de tamanho de amostra com **população finita e 99 %** (Z = 2,58) → o bloco deve ensinar um exemplo resolvido com 99 % (prioridade didática silenciosa, sem dizer que cai em prova).
