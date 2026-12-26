# Bioestadística · plano de blocos para José aprovar (26/12/2026)

Estratégia de 26/12 (`coordination/ESTRATEGIA-2026-12-26-PARA-ZERAR-PENDENCIAS.md` §4, P1 item 6). Responsável: Claude 4. **Só levantamento e proposta — nada muda no site até José aprovar.**

## 1. O que existe hoje (conferido 26/12 16:55 UTC, `main` 8094ef8e)
- Arquivo `netlify/functions/materias-privadas/bioestadistica.html` (975 KB): **9 blocos** `biob01…biob09` + banco geral `bancobio` + mazo.
- Questões: **140 no banco** (37 «Basada en preguntas de examen»); 15–16 por bloco, 0–5 de prova por bloco. Flashcards: ~19–23 por bloco. Cada bloco tem ~5 600–7 500 palavras (denso demais para 2.º semestre).
- 27 infográficos do Work (agosto) em `/assets/img/bioest/` (`bio_a01_01 … bio_a09_03`), já no site.
- **Grifos de alunos: 0 · traços de caneta: 0** (Supabase, só leitura) → ids e texto podem ser reescritos sem risco de perder marcações.
- Mapa de qualidade (07/12): nota 7,5; parágrafos de até 289 palavras; listas em linha; fórmula repetida de abertura/fechamento (G0).

## 2. Material no Drive (pasta «Bioestatistica», `1oiAvl6msrAS2vHQWzsmRYydQrNLFDh77`)
| Tipo | Arquivos |
|---|---|
| Slides da cátedra (atualizados 04/12) | `01 Historia de la epidemiología y John Snow` · `02 Conceptos básicos` · `03 Método estadístico y muestreo` · `04 Distribuciones de frecuencias y gráficos` · `05 Medidas de centralización` · `06 Medidas de posición` · `07 Medidas de dispersión` · `08 Distribución binomial` (inclui Poisson) · `09 Distribución normal` · `Tabla Z` |
| Versões antigas | `Archivo II, III, V, VI, VII` («Slides - outras versões») |
| Provas / questões (pasta «Questões») | `Prueba BioEstatistica Parcial I.pdf` (5 MCQ + exercício de tamanho de amostra, população finita, 99 %) · `Questionário - prova final.pdf` = `teoria bioestatistica final.pdf` (mesmo texto: perguntas abertas por Archivo II–IX) · `Exercicos_250709…pdf`, `resolução de exercicios.pdf`, `Notes_240702…pdf`, `Bio final.pdf` (manuscritos, OCR ruim) · 4 fotos de 21/09/2024 |
| Infográficos | `manifesto_bioestatistica_imagens.txt` (27 imagens; nota: no Archivo VII a variância certa é 218,65, não 218,93) |

**Os 9 slides = os 9 blocos atuais = o questionário final (Archivo I–IX).** Não falta tema da cátedra; nada indica intervalos de confiança, testes de hipótese nem correlação no programa.

## 3. Proposta: manter os 9 blocos (um por slide), reescrever cada um
| Bloco | Slide | Núcleo a ensinar (cátedra 1º, literatura 2º) | Pontos a conferir |
|---|---|---|---|
| 01 | 01 John Snow | epidemiologia, miasma × água, raciocínio causal, ciclo | não inflar a história |
| 02 | 02 Conceptos | estatística descritiva × inferencial, população (finita/infinita), amostra, censo, indivíduo, variável e tipos (qualitativa nominal/ordinal; quantitativa discreta/contínua) | Parcial I: dor leve/moderada/severa = ordinal; pH = contínua |
| 03 | 03 Muestreo | 5 etapas do método; probabilístico (aleatório simples, sistemático `k = N/n`, estratificado, conglomerados) × não probabilístico (conveniência, juicio, cuota, bola de nieve); **4 fórmulas de tamanho de amostra** | exercício do Parcial I (N = 555, Z = 2,58, S = 50, E = 8): conferir fórmula e cálculo com o slide |
| 04 | 04 Frecuencias | formas de apresentação, tipos de gráfico, frequências absoluta/relativa/acumulada, tabela agrupada (Sturges) | — |
| 05 | 05 Centralización | média, mediana, moda (dados soltos e agrupados), vantagens/desvantagens | — |
| 06 | 06 Posición | quartis, decis, percentis (não agrupados e agrupados) | — |
| 07 | 07 Dispersión | rango, desvio médio, variância, desvio padrão, CV | número do exemplo: 218,65 (não 218,93) |
| 08 | 08 Binomial | experimento binomial (condições), «al menos», Poisson e suas condições | — |
| 09 | 09 Normal | propriedades da curva, escore Z, uso da Tabla Z, exemplo clínico | lista em linha → tabela |

**Em cada bloco:** prosa curta e humana (G0 §13: ensinar do zero, com exemplo resolvido passo a passo nos blocos de cálculo), tabelas no lugar de listas em linha, «Desde cero» só como lembrete; **todas as 37 questões de prova ficam** (8-A.9), complementares no padrão de exame e só as que acrescentam (8-A.1), flashcards = o essencial; contagens declaradas atualizadas; os 27 infográficos ficam (conferir cada um com o texto novo). Uma PR por bloco (grupo B: agente separado + Codex). Meta de tamanho: ~2 500–3 500 palavras por bloco (≈ metade).

**Ordem sugerida:** 03 → 02 → 07 → 09 → 05 → 06 → 04 → 08 → 01 (primeiro os blocos com cálculo e com questões de prova).

## 4. Decisões de José
1. **Aprova manter os 9 blocos (um por slide) e reescrever o texto**, em vez de mudar a estrutura? (Recomendação: sim; a estrutura já bate com a cátedra.)
2. **«Do zero» inclui as questões?** Recomendação: as 37 de prova ficam (só revisadas); as complementares passam pelo critério do piloto de Toxicología — começo só depois que você aprovar esse critério, ou já posso começar pelo texto do Bloque 03?
3. Os manuscritos (`Exercicos…`, `Notes…`, `Bio final`, fotos de 2024) são **prova real** ou anotação de aluno? Se forem prova, entram pela 8-A.
