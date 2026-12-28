# Bioestadística · Bloque 04 (`biob04`) · reescrita do texto de ensino · 28/12/2026

- Tarefa: issue #1684, grupo B. Escopo: só o texto de ensino do `biob04` em `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/bioestadistica.html`.
- Fonte 1 (cátedra): `coordination/source-packs/bioestadistica-04-frecuencias-catedra-2026-12-28.md` (PR #1700). Literatura só como nota rotulada.

## Palavras (texto visível, sem SVG)
| | Antes | Depois |
|---|---|---|
| Só o ensino (até as questões) | 2.395 | 2.422 |
| Bloco inteiro | 5.089 | 5.116 |

Tabelas no bloco: de 1 para 11.

## Antes → depois, por seção
| Seção | Antes | Depois | Fonte |
|---|---|---|---|
| Desde cero | 2 parágrafos longos | lembrete curto | Pacote §1, §3 |
| 1 Formas / partes | 6 parágrafos | tabela das 3 formas + tabela das 6 partes (com exemplo das 50 famílias) | Pacote §1 |
| 2 Gráficos | prosa | tabela dos 6 gráficos + tabela «para que serve visualizar» (antes só no flashcard) | Pacote §2, §7.1–7.3 |
| 3 Frequências | prosa | tabela f · fr · fp · Fac (cálculo, propriedade, pergunta) + tabela dos 3 chequeos; relativa acumulada = Fac ÷ n | Pacote §3 |
| 4 Exemplo | só enunciado | 7 passos em tabela, tabela completa e 3 perguntas lidas na coluna certa (27 · 36 · 16 %) | Pacote §4 |
| 5 Ponte | prosa | tabela blocos 05/06/07 | Pacote §6 |

## Erros do slide (pacote §7)
- Polígono: o texto agora diz histograma se os dados estão agrupados, diagrama de barras se não (a ordem do slide estava trocada). Corrigido também no SVG.
- Barras: «discretas e também qualitativas» (texto, tabela, SVG e mapa mental).
- Histograma de amplitudes diferentes: só como nota de literatura rotulada.
- Exercícios 3, 4 e 5 (N incompleto): não usados.

## Estratégia de prova removida do texto do aluno
«Se preguntan textualmente», «lo que el examen busca» (2 glossários), «pregunta de examen», «el examen pregunta de las dos maneras», «el parcial da por sabidos», «distractores», «CÓMO SE USA ESTO EN EL EXAMEN», «EL PAR QUE SE PREGUNTA», 2× «LO QUE RESUELVE LA PREGUNTA», «La trampa clásica» (agora «El error más frecuente»). O rótulo `BLOQUE 04 · PARCIAL 1 · ARCHIVO IV` ficou, porque só identifica a unidade.

## Preservado
- Questões `q-bio049…063`, flashcards e `bancobio`: 0 linhas alteradas (trecho do início das questões até o fim do bloco idêntico; resto do arquivo idêntico).
- `id=` idênticos; 5 SVG, 3 figuras e imagens mantidos (só textos de SVG ajustados). Pares de tags fecham.

## Questões conferidas como ainda cobertas
049 e 050: seções 1 e 3 · 051: seção 2 (polígono) · 052: seção 2 (ojiva) · 053 e 055 e 057: seção 3 · 054, 056, 059: seção 4 · 058: seção 1 · 060: seção 3 · 061: seção 2 · 062: seção 2 · 063: seção 2 (circular/barra 100 %), lineal na tabela.

## Pendências
1. `q-bio051` e o flashcard do polígono repetem «diagrama de barras o del histograma» sem a ordem (a alternativa c continua correta); vale revisar em PR de questões.
2. A imagem `bio_a04_03` (tabela sem fila de totais) e o texto da figura não foram tocados.
3. Não vi o site renderizado; as tabelas com glossário em célula precisam de olhada na prévia.
4. A tabela «as seis partes» preenche a coluna «em las 50 familias» (fuente = encuesta; nota = redondeo) como ilustração, não vem literal da cátedra.
