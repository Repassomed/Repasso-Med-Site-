# Ortopedia · Blocos `otb15` e `otb17` · Programa Q · 01/01/2027

**Matéria:** Ortopedia (`ortopedia.html`).
**Resultado:** o HTML **não foi alterado**. Só este relatório entra na branch. `bancoorto`, `bancofcorto` e as introduções também ficaram como estavam.

## Contagem (por script, por id, dentro de cada `<section>`)

| | `otb15` | `otb17` |
|---|---|---|
| Questões (`quiz-item`) | 16 | 16 |
| «Basada en preguntas de examen» (texto) | **0** | **0** |
| «Pregunta complementaria» (`quiz-tag variante`) | 16 | 16 |
| `<details class="rm-mas-complementarias">` existentes | 0 | 0 |

Confirma a contagem do gerente: nenhum dos dois blocos tem questão de prova.

**Nota de rótulo:** o ID da seção e o título visível não coincidem. `otb15` mostra «BLOQUE 14 · Tuberculosis ósea» e `otb17` mostra «BLOQUE 16 · Lumbalgia y lumbociatalgia». Não alterei nada; só registro para evitar confusão.

**Nota sobre «examen» em `otb17`:** a única ocorrência é o nome de arquivo de imagem `ortho_u16_02_raices_y_examen.webp` (exame físico). Não é questão nem texto de prova. O `otb15` não tem nenhuma.

## Ids

- `otb15` (16): q-orto193, q-orto194, q-orto195, q-orto196, q-orto197, q-orto198, q-orto199, q-orto200, q-orto201, q-orto202, q-orto203, q-orto204, q-orto205, q-orto206, q-orto207, q-orto208
- `otb17` (16): q-orto225, q-orto226, q-orto227, q-orto228, q-orto229, q-orto230, q-orto231, q-orto232, q-orto233, q-orto234, q-orto235, q-orto236, q-orto237, q-orto238, q-orto239, q-orto240

## Decisão

- **Recolhidas: 0** nos dois blocos. Sem questão de prova não há equivalente, e nenhuma complementar repete ponto de prova.
- **Reformuladas: 0.** Não há padrão de prova do bloco a seguir, e um caso novo seria decorativo ou repetiria palavras da resposta correta. Condutas atribuídas à cátedra mantêm a atribuição.
- Os 32 ids ficam **mantidos** e visíveis, com alternativas, letras, explicações e gabaritos intactos.

## Pendências

1. Os dois blocos só chegam ao padrão Q com questões de prova reconstruídas (8-A.5). Não inventei nenhuma; decisão do gerente, como no Fisio II B09 e B19.
2. Flashcards não tocados (sem Supabase neste runner). Conferir `user_highlights` de `otb15` e `otb17` antes de qualquer poda.
3. Não vi o site renderizado.
