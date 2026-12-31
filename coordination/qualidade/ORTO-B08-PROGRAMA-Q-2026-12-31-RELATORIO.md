# Ortopedia · `otb08` (rótulo «Bloque 07» · Lesiones traumáticas en rodilla) · Programa Q · 31/12/2026

**Executor:** Claude (runner `@claude`) · **Arquivo:** `ortopedia.html` (seção `otb08`) · **`bancoorto` e `bancofcorto`:** não tocados · **Introdução:** não tocada.

Regra aplicada (#1771): conta o que a alternativa **e a explicação** da questão de prova ensinam; lição #1743: se um distrator pega quem só sabe o nome sem o conceito, a complementar fica visível.

## Contagem por id
- 37 quiz-items. **21 de prova:** q-orto300–306, 389–395, 470–475, 484. **16 complementares:** q-orto257–272.
- O bloco já tinha `rm-mas-complementarias` com q-orto264 e q-orto266. Mantidas; acrescentei em ordem de id e o resumo passou a «4 preguntas de repaso».

## Decisão por complementar
| id | Ponto | Onde a prova já ensina | Decisão |
|---|---|---|---|
| q-orto264, 266 | função do LCA; fratura de Segond | — | Já recolhidas (mantidas) |
| q-orto257 | hemartros agudo → LCA primeiro | nenhuma questão liga hemartros a LCA; o distrator b exige saber que zona branca não sangra | Visível |
| q-orto258 | vascularização do menisco (1/3 externo) | nenhuma | Visível |
| q-orto259 | por que o menisco interno se lesiona mais | q303 (expl.: adherido a cápsula e LLI, sem mobilidade, «no puede escaparse»), q304 (expl.) e q302. Distratores: a (delgado/menos sangue), c (carga dupla), d (forma de O = externo, q305/q395) caem com a adesão | **Recolhida** |
| q-orto260 | mecanismo do menisco interno | nenhuma (q-orto306 só dá valgo + rotação externa na tríada) | Visível |
| q-orto261 | Steinmann I | nenhuma | Visível |
| q-orto262 | Apley, fase de distração | nenhuma | Visível |
| q-orto263 | rotura que cicatriza | nenhuma | Visível |
| q-orto265 | teste mais sensível do LCA | q393 (resposta e expl.: Lachmann = mais sensível, pivot = mais específico), q474 (pivot-shift). Distratores pivot, cajón anterior e Apley caem com isso. Os 25° só estão na alternativa correta | **Recolhida** (limite: pendência 1) |
| q-orto267 | injertos do LCA | nenhuma | Visível |
| q-orto268 | tendinitis rotuliana, signo de Puddu | nenhuma | Visível |
| q-orto269 | V/F derrame meniscal | nenhuma | Visível |
| q-orto270 | V/F maniobras meniscais | nenhuma | Visível |
| q-orto271 | V/F rotura rotuliana crónica | nenhuma | Visível |
| q-orto272 | V/F 350 % | nenhuma | Visível |

**Recolhidas agora: 2 (q-orto259, q-orto265). Reformuladas: 0.** Nas visíveis, um caso novo seria decorativo ou repetiria palavras da resposta; as V/F inverteriam a polaridade.

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 37 | 37 |
| Basada en preguntas de examen | 21 | 21 (intactas) |
| Complementares visíveis | 14 | 12 |
| Em «➕ Más preguntas complementarias» | 2 | 4 |

## Conferências
- `bancoorto` e `bancofcorto`: 0 linhas alteradas.
- Arquivo inteiro: 968 quiz-items, 328 `checkTF`, 12 `<details>`/`</details>`, `<div>` 6641 = 6641, lista de `id=` idêntica.
- Comparação de linhas: só mudam o resumo («2» → «4 preguntas de repaso») e uma linha em branco de separação; enunciados, alternativas, letras, explicações e gabaritos intactos. Os itens movidos mantêm o botão «Ver respuesta», que atua por item.

## Pendências
1. q-orto265 está no limite: «25° de flexión» e a sensibilidade < 50 % do cajón anterior só aparecem na alternativa correta e na explicação dela. Recolhi porque quem sabe q393 elimina todos os distratores. Se preferir visível, é só mover de volta, com o mesmo id.
2. q-orto259: o distrator a («más delgado») é verdadeiro para o menisco interno (q394) e só a segunda metade é falsa. Também no limite.
3. Flashcards não tocados. Conferir `user_highlights` de `otb08` no Supabase antes de podar (sem acesso neste runner).
4. Não vi o site renderizado nem testei o clique em navegador.

## Ajuste na auditoria do gerente

As referências da q-orto265 e da q-orto259 apontavam ids errados (q311 e q318 são de fêmur proximal e de lesão medular; q313 e q314 não são do bloco). Foram corrigidas para as questões de prova certas do `otb08`: q393 (Lachmann, o mais sensível, e pivot, o mais específico), q474 (pivot-shift) , q394 (menisco interno, mais delgado) e q395 (menisco externo). As decisões não mudam.
