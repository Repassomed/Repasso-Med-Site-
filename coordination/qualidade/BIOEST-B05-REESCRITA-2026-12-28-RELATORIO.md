# Bioestadística · Bloque 05 (`biob05`, centralización) — reescrita do texto de ensino · 28/12/2026

Fonte: `coordination/source-packs/bioestadistica-05-centralizacion-catedra-2026-12-28.md` (PR #1697). Plano: `BIOESTADISTICA-PLANO-DE-BLOCOS-2026-12-26.md`. Arquivo: `.../materias-privadas/bioestadistica.html` (só o `biob05`).

## Palavras (texto visível, sem SVG)
| | Antes | Depois |
|---|---|---|
| Só o ensino (até as questões) | 2.821 | 2.853 |
| Bloco inteiro | 6.239 | 6.271 |

Tabelas: de 3 para 14. Prosa virou tabela; entrou o exemplo resolvido passo a passo.

## Antes/depois e fonte por trecho
| Seção | Mudança | Fonte |
|---|---|---|
| «Desde cero» | encurtado a lembrete | cátedra §2 |
| 1 · Sem agrupar | tabela das 3 medidas (definição, cálculo, notação x̄/μ); tabela amodal/uni/bi/multimodal com os 3 exemplos; exemplo resolvido (3,4,1,6,… → x̄ 4,73 · Me 4 · Mo 4) e n par (4,5,8,12,13,17 → 10) | cátedra §3 |
| 2 · Vantagens | tabela média/mediana/moda (vantagens × inconveniente); tabela MH × MG (definição, condição, uso). Moda = única para qualitativa; mediana = mais representativa para ordinal | cátedra §4 e §3. Usos da MH e exemplos 2–4 / 2–8: **nota de literatura**, rotulada |
| 3 · Conceitos | tabela límites / amplitude / marca de clase com exemplo 10–19 | cátedra §1 |
| 4 · Cinco passos | tabela passo × o que fazer × 50 pacientes; Sturges = **6,61** | cátedra §6 |
| 5 · Agrupados | tabela do significado de x, f, n, Li, fac, c, D₁, D₂; tabela de fórmulas e fila; **exemplo resolvido** (x̄ 40,78 · Me 38,8 com classe 37–46 · Mo 25 com classe 19–28) | cátedra §5–6 (contas conferidas). Média real 39,82 / mediana 37,5 com dados brutos: **nota de literatura** |
| 6 · Interpretação | tabela medida × resultado × interpretação × ideia-chave; sem «en el examen» | cátedra §6 |

## Erros da cátedra (§7 do pacote)
- «Media armónica = recíproca de la media aritmética»: o bloco atual repetia (glossário, texto e SVG do formulário). Corrigido para «recíproca da média dos inversos».
- Sturges 6,64: o bloco atual usava 6,64 no texto, no SVG dos 5 passos e numa key-box. Agora 6,61 (3,3 · log 50); a key-box ganhou nota de literatura: com 3,322 dá 6,64, e os dois → 7.
- **Não corrigido (fora de escopo, questões intocadas):** `q-bio069` ainda diz «= 6,64» na explicação. Recomendo corrigir em PR de questões.

## Estratégia de prova retirada
«Lo que el examen busca» (4 glossários), «lo que se pregunta textual», «el cuestionario de la cátedra pregunta…», «en el examen se piden las dos cosas», «el examen usa para armar distractores», «contesta la mitad de las preguntas», «LO QUE RESUELVE LA PREGUNTA» (2 SVG) e o aria-label «pregunta de examen». Mantidos `PARCIAL 2 · ARCHIVO V` (identifica a unidade) e a classe CSS `key-box exam`. Restam «Trampa clásica» dentro das questões (não tocadas).

## Questões conferidas (16, 0 linhas alteradas)
064 (média/mediana/moda de 7 dados) e 065 (n par): seção 1 · 066 (mediana de 13 notas, «mayor que»): seção 1 + tabela de exercícios mantida · 067 (interpretação da mediana) e 076 (assimetria): seções 5–6 · 068 (média ponderada): aside e tabela de exercícios mantidos · 069 (Sturges, ln × log, arredondar para cima): seção 4 + key-box · 070 (classe da mediana) e 071 (moda): seção 5 · 072 (média e extremos) e 073 (moda qualitativa): seção 2 · 074 (MG positiva): seção 2 · 075 (límite superior): seção 3 · 077 (marca de clase): seção 3 · 078 (bimodal): seção 1 · 079 (o que responde cada medida): seção 6.

## Verificações
Cabeçalho do arquivo, trecho das questões+flashcards até o fim e todo o resto: idênticos ao HEAD (comparação de texto). `id=` iguais; 3 imagens e 5 SVG mantidos (só textos de SVG ajustados); pares de tags fecham. Não vi a renderização; tabelas com glossário em célula merecem olhada na prévia. O flashcard «Media armónica» ainda diz «Recíproca de la aritmética» e a «Regla de Sturges»/«Trampa» seguem como estão (flashcards intocados).
