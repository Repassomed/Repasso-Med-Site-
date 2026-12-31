# Ortopedia · Bloque 01 (`otb01`) · Programa Q · 31/12/2026

**Executor:** Claude (runner `@claude`) · **Arquivo:** `ortopedia.html` · **HTML alterado: não** (só este relatório).

## Contagem por id (otb01, linhas 46–1340)
- 30 quiz-items, cada id único no arquivo.
- **12 de prova** (`oficial`): q-orto273, 274, 275, 277, 278, 368, 369, 448, 450, 451, 452, 476.
- **18 complementares** (`variante`): q-orto01–16, 276, 449.
- Introdução («30 preguntas… 18 complementarias y 12 basadas en preguntas de examen») confere. Não precisou de ajuste.
- Antes desta rodada não havia `rm-mas-complementarias` no otb01 (ORTO-ENXUGAR-COMPLEMENTARES-RELATORIO: 11 de prova, 0 recolhidas). Hoje são 12 de prova (q-orto476 entrou depois), e a revisão do Codex no #1766 levou ao recolhimento da q-orto12.
- Banco (`bancoorto`) e flashcards (`bancofcorto`) não foram tocados.

## Decisão por complementar (todas ficam visíveis)
| id | Ponto | Prova que toca o tema | Por que fica visível |
|---|---|---|---|
| q-orto01 | ordem do diagnóstico (historia → exploración → estudios → investigaciones) | q476 (mirar → palpar → movilizar) | a q476 pede um passo, não a ordem dos 4 passos |
| q-orto02 | 3 condições da boa exploração | q476 (o caso as menciona, não as pergunta) | ponto próprio |
| q-orto03 | equimosis × hematoma | q476 (só cita o hematoma) | ponto próprio |
| q-orto04 | equimosis de Hennequin | — | sem equivalente |
| q-orto05 | posição característica (fêmur proximal) | q476 (o enunciado já dá o achado e pergunta o passo) | a q476 não exige saber a patologia |
| q-orto06, 07, 08, 09 | vocabulário e densidades radiológicas, 2 projeções, espaço articular | — | sem equivalente |
| q-orto10, 11 | ecografia: anecoico, vantagens | — | sem equivalente |
| q-orto12 | caso: manguito + labrum → RM | q273 (RM para ligamento) | **recolhida** (revisão do Codex, #1766). Os distratores são radiografias e TC, os mesmos da q273, e ecografia não é alternativa. Quem sabe a q273 (RM para tecido mole, radiografia para descartar fratura, TC para osso) resolve a q12 |
| q-orto13 | V/F: quantificar a mobilidade | q369 (Daniels) | a q369 só pede o grau 3 |
| q-orto14, 15, 16 | radiografias comparativas em crianças, passiva × ativa, ecogenicidade comparativa | — | sem equivalente |
| q-orto276 | osteofitos = osso novo marginal | q277, q451 | a q277 não oferece osteofitos; a q451 só nomeia a escala |
| q-orto449 | pinzamiento = perda de espessura do cartílago | q274, q278, q450, q277 | nenhuma exige o sinal direto de perda de cartílago |

**Recolhidas: 1 (q-orto12). Reformuladas: 0.** A q-orto12 foi para «➕ Más preguntas complementarias» antes dos flashcards do bloco, com o mesmo id e o texto intacto. As demais exigem um detalhe que nenhuma das 12 de prova exige (lições #1730, #1741, #1743). Reformular em caso seria decorativo ou repetiria palavras da resposta correta (#1728). As V/F (q13–q16) inverteriam a polaridade.

## Contagens (antes = depois)
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 30 | 30 |
| Basada en preguntas de examen | 12 | 12 |
| Complementares visíveis | 18 | 17 |
| Em «➕ Más preguntas complementarias» | 0 | 1 |

## Pendências
1. **q-orto276 × q-orto449** são parecidas entre si (ambas complementares, sobre sinais radiológicos da artrosis). Já listadas no relatório anterior como candidatas à 8-A.1-B. Decisão de conteúdo, fora deste programa.
2. Flashcards não tocados. Antes de podar, conferir `user_highlights` de `otb01` no Supabase (este runner não tem acesso).
3. Não vi o site renderizado.

## Correção após a revisão do Codex (#1766)

O Codex observou que a q-orto12 não exige distinguir ecografia de RM, porque ecografia não é alternativa: os distratores são duas radiografias e uma TC, e a q-orto273 já ensina o papel de cada estudo. A crítica procede. A q-orto12 foi recolhida (mesmo id, texto intacto). Na matéria são 968 quiz-items antes e depois, `<div>` equilibrado, e 10 `rm-mas-complementarias` (antes 9). O banco `bancoorto` e os flashcards não mudaram. A frase de introdução não muda, pela convenção de Ortopedia (os blocos já recolhidos mantêm a contagem total na introdução).
