# Bioestadística · Bloque 06 (`biob06`, medidas de posición) · reescrita do texto de ensino · 28/12/2026

Tarefa: issue #1684 (gerente Claude 5). Runner @claude. Fonte: `coordination/source-packs/bioestadistica-06-posicion-catedra-2026-12-28.md` (PR #1698). Só o texto de ensino de `biob06`; questões, flashcards e `bancobio` intactos.

## Palavras (texto visível, sem SVG)
| | Antes | Depois |
|---|---|---|
| Só o ensino (até as questões) | 2.513 | 2.684 |
| Bloco inteiro | 5.661 | 5.832 |

Tabelas no bloco: 2 → 10. Cresceu ~7 %: entraram o exemplo resolvido de 120 pacientes, a tabela de equivalências e a de símbolos.

## Antes/depois e fonte por trecho
| Trecho | Antes | Depois | Fonte |
|---|---|---|---|
| «Desde cero» | 2 parágrafos | lembrete curto | pacote §1 |
| Seção 1 | 4 características em prosa, «depender de todas as observações» como regra | 4 condições desejáveis; nota de literatura de que quartis/decis/percentis, como a mediana, não dependem de todos os valores | pacote §1, §7.1 |
| Seção 2 | 4 parágrafos + equivalências em linha | tabela das escalas (valores, partes, %, conta) + tabela de equivalências + leitura clínica do percentil (curvas de crescimento, idade e sexo) | pacote §1, §2 |
| Seção 3 | prosa + exemplos em parágrafos | tabela dos 2 passos + tabela dos exemplos a)–e) com interpretação de e) | pacote §3, §4 |
| Seção 4 | fórmulas em linha | tabela de fórmulas + tabela de símbolos (fac = acumulada **anterior**) + aside sobre c | pacote §5 |
| Seção 5 (nova) | — | 120 pacientes passo a passo: P50 = 72,22 · D8 = 80,59 · Q1 = 63,75 | pacote §6 |

## Estratégia de prova removida do texto do aluno
«Lo que el examen busca» (3 glossários), «se preguntan», «aparecen como pregunta directa», «pregunta del examen», «el examen usa para armar distractores», «en el examen manda…», «Si te lo toman», «LO QUE RESUELVE LA PREGUNTA» (3 SVG, agora «LA IDEA CLAVE»), aria-label «pregunta de examen», «Las dos trampas clásicas» → «Los dos errores más frecuentes». Ficou o rótulo `PARCIAL 2 · ARCHIVO VI` (só identifica a unidade).

## Imprecisões do slide
- «Depender de todas as observações»: não é mais apresentada como característica de quartis/decis/percentis; entra como nota de literatura rotulada.

## Preservado
`id=` idênticos; 4 SVG, 3 figuras e 3 imagens; abdominales (Q2 = D5 = 47,88; P80 = 57,4) e tabela de exercícios da cátedra, mantidos porque as questões q-bio113 e q-bio125, entre outras, dependem deles (8-A.2). Questões `q-bio111…125`, flashcards e `bancobio`: 0 linhas alteradas (trecho das questões até o fim do bloco, e todo o resto do arquivo, idênticos à main). Pares de tags fecham.

## Questões conferidas como ainda cobertas (as 15, na ordem do bloco)
- 111 (Q1, Q2, Q3 de 3,5,2,7,6,4,9) e 112 (Q3 = 16,5): seção 3, exemplos a) e b).
- 113 (Q2 = D5 = 47,88) e 125 (P80 = 57,4 interpretado): tabela de exercícios mantida, seção 4 e seção 2 (leitura do percentil).
- 114 (25/50/75 % = P25, P50, P75): seção 2, equivalências.
- 115 (Q1 = 55, n = 33): seção 3, regra de arredondar para cima.
- 116 (intervalo e fac de P80): seção 4 (fac anterior) e seção 5.
- 117 (igualdade incorreta Q3 = D3): equivalências e truco do porcentaje.
- 118 (interpretar P25 = 12): seção 2, leitura clínica do percentil.
- 119 (posição × centralização): «Desde cero» e mapa mental mantido.
- 120 (V/F dados ordenados): seção 1.
- 121 (V/F agrupado interpola): seção 4 (glossário «interpolar»).
- 122 (P40, n = 33): seção 2 (tabela, n·k ÷ 100) e seção 4.
- 123 (3, 9 e 99 valores): seção 2, tabela e regra k − 1 cortes.
- 124 (características): seção 1, lista das condições desejáveis.

## Pendências para o gerente
1. A questão das «características» ainda traz «Deben depender de todas las observaciones» como alternativa a) correta da lista da cátedra; o texto novo ensina a lista e a nota de literatura. Convém revisar a questão em PR de questões.
2. Pacote §7.2: a amplitude do exercício das abdominales seria 9 (29 − 20), mas as questões e a tabela mantida usam c = 8 (hoja da cátedra: 47,88). Mantive o existente com aside neutro e não criei resultado novo.
3. O exercício de neuroticismo (pacote §7.4, cortado) aparece na tabela de exercícios existente com resultado 5; não toquei nela. Convém conferir.
4. Unidade «kg» no exemplo dos 120 pacientes: o pacote não a declara; pelas classes 50–100, assumi kg.
5. Não vi o site renderizado; as tabelas com glossário dentro da célula precisam de uma olhada na prévia.
