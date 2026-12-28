# Bioestadística · Bloque 02 (`biob02`) · reescrita do texto de ensino · 28/12/2026

Tarefa: issue #1684 (gerente Claude 5). Plano: `BIOESTADISTICA-PLANO-DE-BLOCOS-2026-12-26.md` (linha 02). Fonte 1: `coordination/source-packs/bioestadistica-02-conceptos-catedra-2026-12-27.md`. Só o texto de ensino do `biob02`; **0 linhas alteradas** nas questões `q-bio017…032`, nos flashcards e no `bancobio` (verificado por comparação byte a byte do trecho a partir de `<div class="quiz-section">` e do resto do arquivo).

## Palavras (texto visível, sem SVG)
| | Antes | Depois |
|---|---|---|
| Só texto de ensino (até as questões) | 2.786 | 2.958 |
| Bloco inteiro (com questões e flashcards) | 6.048 | 6.220 |

Nota: o ensino cresceu ~6 % porque a tabela de classificação ganhou 8 linhas (necessárias para as questões 018, 022, 024, 031) e entrou o exemplo resolvido; a prosa foi cortada e passou a tabelas (1 → 11 tabelas). Questões e flashcards não mudaram.

## O que mudou
- Prosa curta; tabelas para: verbos × etapas do método, campos de aplicação, descritiva × inferencial, quatro casos da atividade, finita × infinita, muestra × censo, individuo/unidad/variable/estadígrafo/parámetro, exemplos população–amostra–indivíduo, os 4 tipos de variável com exemplo clínico, ficha de paciente resolvida e lista da cátedra.
- «Desde cero» reduzido a um lembrete.
- **Exemplo resolvido novo (seção 6):** ficha de paciente com duas perguntas por dado; a escala de dor leve/moderada/severa = **ordinal** explicada passo a passo; edad agrupada vira ordinal.
- **Sem estratégia de prova no texto do aluno:** removidos «el examen busca» (glossários), «parcial», «se preguntan textualmente», «el examen usa para armar distractores», «En el examen, continua», aria-label «pregunta de examen». O cartão «La trampa clásica de este bloque» virou «El error más frecuente al clasificar» (mesmo conteúdo, sem referência a prova). Ficaram só o rótulo do cabeçalho (`PARCIAL 1 · ARCHIVO II`, identifica a unidade) e o texto das questões, que não foi tocado.
- Estadígrafo × parámetro: cátedra usa «parámetro» sem desenvolver; o par e a notação x̄/μ ficam como **nota de literatura** rotulada.
- Nota de literatura nova: escalas de dor com pontuação (0–10) costumam ser tratadas como ordinais.

## Fonte por trecho
| Trecho | Fonte |
|---|---|
| Definição, objetivo (Moore, Pérez), bioestadística, campos | Pack §2–3 |
| Descritiva × inferencial | Pack §4; casos = atividade 1 (§6), classificação já presente no bloco |
| Finita/infinita, muestra/censo, unidad, individuo, variable | Pack §5 |
| Tipos de variable e exemplos | Pack §5; atividades 2 e 4 (§6) |
| Ficha de paciente, dor ordinal | Pack §7 (exemplo clínico de escala ordinal), exemplo construído |
| Tabela de classificação | Pack §6 + hoja de respuestas já citada no bloco; filas «presidentes», «tiempo de vuelo», «longitud», «triglicéridos» deduzidas pelo árbol (q-bio031) |
| Verbos × etapas | Bloco 03 (cinco etapas) e q-bio030 |

## Questões do bloco conferidas como ainda cobertas
017 dor ordinal (seção 5 e 6) · 018 pH contínua (tabela 5 e lista) · 019 inferencial (seção 2) · 020 descritiva não projeta (seção 2) · 021 parámetro (seção 4) · 022 manzanas discreta (tabela 5 e lista) · 023 fábrica de medicamentos (exemplo da seção 4: população indeterminada, 1 de cada 100, qualidade cualitativa) · 024 calificación profesional/tiempo de graduado (lista) · 025 população infinita (seção 3) · 026 jeringas (seção 4) · 027 hogar (seção 4) · 028 censo (seção 3) · 029 edad categorizada (seção 6) · 030 verbos = etapas (seção 1) · 031 presidentes discreta (lista) · 032 latidos descritiva (seção 2).

## Preservado
`id="biob02"`, as 3 figuras `rmc-fig` e os 4 SVG (só 1 rótulo e 2 legendas ajustados, sem apagar nada), os dois asides (1 reescrito), glossários (5, sem «lo que el examen busca»), 3 imagens. Pares de tags conferidos (div/table/span/aside/figure/svg/b/i/p fecham).

## Pendências / limites
1. Não foi possível ver o site renderizado neste runner; as tabelas com glossário dentro de célula precisam de olhar na prévia.
2. O glossário «estadígrafo» foi substituído pela linha de tabela; o termo «unidad de muestreo» passou a glossário em «el diseño del estudio».
3. Filas da tabela sem nível na hoja da cátedra ficaram com o nível entre parênteses (deduzido).
