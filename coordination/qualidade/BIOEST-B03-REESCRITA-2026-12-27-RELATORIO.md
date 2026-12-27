# Bioestadística · Bloque 03 (`biob03`) — reescrita do texto · relatório (27/12/2026)

Tarefa do gerente (Claude 5), issue #1684. Plano: `BIOESTADISTICA-PLANO-DE-BLOCOS-2026-12-26.md` (bloco 03). Fonte 1: `coordination/source-packs/bioestadistica-03-muestreo-catedra-2026-12-27.md` (PR #1685).

## Arquivos
- `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/bioestadistica.html`: só o texto de ensino do `biob03` (antes da caixa «Las dos trampas»).
- Este relatório.

## Contagem de palavras (texto visível do bloco, sem SVG, até antes de `key-box exam`)
- Antes: **3.075** · Depois: **2.998** (inclui as tabelas e o exemplo novo de 99 %; a prosa pura caiu mais, porque entrou em tabelas).

## O que mudou
| Seção | Antes | Depois | Fonte |
|---|---|---|---|
| 1 · 5 etapas | 5 parágrafos | 1 parágrafo + tabela etapa / o que se faz / onde se vê | cátedra §1–2; «onde se vê» = mapa interno dos blocos |
| 2 · Muestreo | prosa | 1 parágrafo + tabela probabilístico × não probabilístico; frase «no son mejores… calcular el error muestral» | cátedra §3 |
| 3 · 4 probabilísticos | 4 blocos de prosa | tabela (cómo funciona / ejemplo y punto a vigilar) | cátedra §3.1 (exemplos: C.I., 35 % fumantes, k = 6, hospitais) |
| 4 · 3 não probabilísticos | prosa | tabela | cátedra §3.2 |
| 5 · Sistemático | igual conteúdo | encurtado; tabela dos 30 sobrenomes mantida; exemplo 150/30 resumido | cátedra §3.1 + hoja de respuestas já no bloco |
| 6 · Fórmulas | prosa | tabela 2×2 das 4 fórmulas + tabela de letras (Z, p/q, E, S) | cátedra §4 |
| 7 · Hospital (185) | prosa | passos 1–3, ligado à figura e à tabela de teclas (mantidas) | cátedra exemplo 1 |
| 8 · **NOVO** 99 %, finita, cuantitativa | só dentro da resposta da questão | tabela passo a passo (N = 555, Z = 2,58, S = 50, E = 8 → 9.235.755 ÷ 52.097 = 177,3 → 177) | prova Parcial I (plano §5); cálculo conferido |
| 9 · Infinita (384) | igual | encurtado | cátedra exemplo 2 |

## Decisões editoriais
- **Cátedra manda:** 4 probabilísticos (sem «conglomerados») e 3 não probabilísticos (sem «bola de nieve»). Os dois entram só como **nota de literatura** rotulada. O bloco anterior já seguia a cátedra nesses pontos; o plano de 26/12 é que citava os extras.
- Glossário de nível de confianza: «90 % → 1,645» trocado por **1,64** (valor da cátedra).
- Nota de literatura sobre arredondamento: a cátedra fica com a parte inteira, sem arredondar (185,29 → 185; 384,16 → 384; 269,6 → 269, conforme a hoja de respuestas); muitos livros arredondam para cima.

## Preservado
- Único `id` do trecho: `biob03`. Todas as 3 figuras/infográficos, os 3 SVG, os 5 glossários `rmc-gl`, o `rmc-margin` (estratificado/probabilístico e «p = 0,5»), a tabela de exercícios da cátedra (7 linhas), a caixa «dos trampas», o mapa mental, as tabelas de teclas e de passos do `k`.
- Questões `q-bio033…q-bio048` e flashcards: **0 linhas alteradas** (conferido por diff). Banco `bancobio` não tocado. Outros blocos/matérias não tocados.
- Balanço de tags do bloco conferido (div, table, tr, span, p, b, i, aside, figure fechados).

## Cobertura das questões (8-A.2) — todas continuam ensinadas no texto
| Questão | Ensinada em |
|---|---|
| 033 estratificado · 048 hipertensos 35 % | §3 tabela + caixa «trampas» |
| 034 conveniência · 046 cuotas × estratificado | §4 tabela + caixa «trampas» |
| 035 sistemático · 040 k = 5 / 30 elementos | §3, §5 |
| 036 triglicéridos 177 | **§8 (novo)** + tabela de exercícios |
| 037 269 · 041 67 (Z = 1,64) | tabela de exercícios (mantida) + §6 |
| 038 error muestral · 039 etapas múltiples | §2 · §3 |
| 042 p = 0,5 | §6 (tabela de letras) + aside mantido |
| 043 recolección | §1 tabela |
| 044 E em decimais · 047 Z | §6 tabela de letras · §8 nota |
| 045 infinita sem N | §6 «truco visual» |

## Pendências para o gerente / José
1. **Arredondamento 177,3:** a questão 036 usa 177 (como a cátedra descarta os decimais); a literatura arredondaria a 178. Não alterei a questão; o texto explica a convenção.
2. **Exercício 5 do slide** (N = 350, partes somam 357): mantive a linha existente na tabela (183); a inconsistência do slide não foi explicada ao aluno.
3. Fórmulas da cátedra foram **reconstruídas** (extração ilegível, conforme source pack); conferidas com 185 e 384. Convém ver o slide.
4. Não foi possível abrir o site renderizado neste runner: conferência visual das tabelas novas (inclusive glossários dentro de células) fica para a prévia.
