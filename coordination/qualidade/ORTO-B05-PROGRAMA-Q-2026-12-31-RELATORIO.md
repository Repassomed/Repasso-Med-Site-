# Ortopedia · Bloque 05 (`otb05`, rótulo «Bloque 04» · Inmovilizaciones) · Programa Q · 31/12/2026

**Executor:** Claude (runner `@claude`) · **Arquivo:** `ortopedia.html` (seção `otb05`) · **`bancoorto` e `bancofcorto`:** não tocados.

## Contagem por id
- 23 quiz-items, ids únicos. **7 de prova:** q-orto454–458, 478, 479. **16 complementares:** q-orto65–80.
- Introdução («23 preguntas… 16 complementarias y 7 basadas en preguntas de examen») confere e fica como estava. O executor tinha acrescentado uma frase sobre a recolhida, e o gerente a retirou, para seguir a convenção de Ortopedia (B01 a B04 mantêm só a contagem total).
- `ORTO-ENXUGAR-COMPLEMENTARES-RELATORIO.md` lista otb05 como não elegível (< 10 de prova). Nenhuma decisão anterior foi desfeita; o bloco não tinha `rm-mas-complementarias`.

## Decisão por complementar
| id | Ponto | Prova | Decisão |
|---|---|---|---|
| q-orto74 | posição do cotovelo e antebraço no yeso de braço | q454 (cotovelo a 90°), q479 (explicação: yeso de braço = cotovelo em ângulo recto, pronosupinação neutra) | **Recolhida (limite).** A resposta sai das duas explicações; a, b e d caem com «cotovelo a 90°» |
| q-orto65 | fatores para escolher o tratamento | — | Visível |
| q-orto66, 67, 80 | repartição × proteção de cargas | — | Visíveis. Nenhuma prova cobre |
| q-orto68, 69 | materiais (gesso, fibra, poliéster) | — | Visíveis |
| q-orto70 | três partes do tratamento | q457 só toca a rigidez | Visível |
| q-orto71 | sentido do vendaje | — | Visível |
| q-orto72 | normas do yeso | q478 (duas articulações) | Visível. O distrator d («mais articulações possível») pega quem só sabe a q478 (#1743) |
| q-orto73, 75, 76 | férula em U, calza de Böhler, suro-pédico | — | Visíveis |
| q-orto77 | sinais de alarme (V/F) | q458 cobre dor e parestesias, não cor nem edema | Visível |
| q-orto78, 79 | prurido e 48 h (V/F) | — | Visíveis |

**Recolhidas agora: 1 (q-orto74). Reformuladas: 0** (um caso novo seria decorativo ou repetiria palavras da resposta; as V/F inverteriam a polaridade).

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 23 | 23 |
| Basada en preguntas de examen | 7 | 7 (intactas) |
| Complementares visíveis | 16 | 15 |
| Em «➕ Más preguntas complementarias» | 0 | 1 |

## Conferências (script)
- Lista de `id=` idêntica; 968 quiz-items e 328 `checkTF(` antes e depois.
- `<div>` 6640 → 6641 e `</div>` 6640 → 6641 (o novo wrapper); `<details>` 11 → 12 = `</details>` 12.
- O item movido tem texto idêntico. `bancoorto` e `bancofcorto` fora do diff. Não testei em navegador.

## Pendências
1. Flashcards não tocados. Conferir `user_highlights` de `otb05` no Supabase antes de podar (sem acesso neste runner).
2. Não vi o site renderizado; olhar o recolhimento na prévia.
3. **Decisão sua:** q-orto74 está no limite. Se preferir visível, mover de volta, mesmo id.

## Ajuste na auditoria do gerente

A frase acrescentada à introdução foi retirada, pela convenção de Ortopedia. A q-orto74 não é caso de limite: a alternativa b da q-orto479 é literalmente a resposta dela («Codo en ángulo recto y pronosupinación neutra»).
