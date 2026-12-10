# Farmacología II · revisão editorial · Bloque 01 (piloto) — 10/12/2026

**Pedido de José (10/12):** enxugar o excesso, «Desde cero» só como lembrete, tirar repetição/contradição, manter tabelas, sem perder o que cai em prova. Base: cátedra → literatura; questões de prova como direcionamento.

## O que li
Bloque 01 inteiro (seções 1–9, caixas «Desde cero», vocabulário, figuras, cuadro de memorización, puntos a dominar). Os 15 «Desde cero» da matéria têm 105–200 palavras cada: **já são curtos** e organizam o bloco; não os toquei. A repetição está em outro lugar.

## Cortes desta PR (só texto repetido; nenhuma questão, id, âncora, grifo ou figura tocados)
| Onde | O quê | Por quê |
|---|---|---|
| Caixa «lo esencial en cinco líneas» (α e β) | removida | repete 6.1, 7.1–7.4, a caixa «5 cosas de los β» (7.6) e o Cuadro de memorización |
| «Formulación, indicación y dosis» + tabela de 11 fármacos | tabela e parágrafo viram 1 parágrafo curto | 9 das 11 linhas diziam só «Depende de la indicación»; formulação e usos estão no Cuadro; as regras que se perguntam (1.ª dose baixa, ICC sobe devagar, tartrato × succinato) ficam |
| Vocabulário mínimo: bullet «Nn y M» | removido | já explicado nos globos de ajuda e no pé da figura do mapa do SNA |

Resultado: −38 linhas, ≈ −490 palavras; 590 quiz-items iguais; div 6189/6188 (mesmo +1 de `main`).

## Achado estrutural (precisa de decisão de José)
As seções **6.3 e 7.3 («Los fármacos, uno por uno», ≈ 500–900 palavras)** e o **Cuadro de memorización (§9, ≈ 1 900 palavras)** descrevem os **mesmos 14 fármacos** com quase os mesmos dados (classe, mecanismo, uso, cuidado). Manter os dois é a maior repetição do bloco. Proposta: manter o Cuadro (é a tabela) e reduzir as cartas 6.3/7.3 ao que o Cuadro não diz (liposolubilidade/CYP, o erro labetalol × celiprolol, farmacocinética). Isso se repete nos 17 blocos; não apliquei sem a decisão.

## Segurança de traços, grifos e notas (conferido no Supabase, só leitura, 10/12)
- **Traços da caneta** (`user_ink_strokes`, ancoram por `seção>índice`): em `farmacologia-ii` existe **1** traço, ancorado em `f2b00` (não no Bloque 01). A caneta está `off` nesta matéria; só será ligada (preview) **depois** da limpeza editorial, então nenhum traço futuro nasce sobre a estrutura antiga. Nada é deslocado.
- **Grifos** (`user_highlights`, ancoram por texto): 543 na matéria; conferi os do `f2b01` contra o texto removido (caixa «cinco líneas», tabela/parágrafo de dose, bullet Nn/M) — **nenhum** cai no trecho removido (os grifos de «5 cosas» são de outras caixas, mantidas).
- **Notas** (`user_notes`): 0 em Farmacología II.
