# Farmacología I · Bloque 05 (Receptores adrenérgicos) — revisão editorial (16/12/2026)

**Executor:** Claude 4 (rodada horária) · **Arquivo:** `farmacologia.html` (seção `#adrenergicos` + 2 flashcards no mazo geral) · **Grupo:** B.
**Fonte da cátedra:** as 5 diapositivas originais já no bloco (`farmaco-012` a `farmaco-016`, abertas uma a uma) e `1 - SNC..pdf` §05 (Drive `1r-wanjCbEuxNcYXLgVpV92OkPvf8bVx6`). **Não há no Drive um PDF próprio da aula de adrenérgicos** (a pasta tem as aulas 1, 2 e 4). **Literatura:** Goodman & Gilman, Katzung, Guyton (de memória, sem abrir os textos).

## Achados e decisões
| # | Achado | Decisão |
|---|---|---|
| 1 | **Duas diapositivas com título e legenda errados.** `farmaco-012` dizia «Receptores adrenérgicos y localizaciones», mas mostra as sinapses do simpático e do parassimpático. `farmaco-015` dizia «relajación del músculo liso / MLCK», mas mostra a **glucogenólise hepática por β2**. | Título, alt e legenda refeitos pelo que a imagem mostra. |
| 2 | O quadro dos 5 receptores aparecia 3 vezes (tabela «Desde cero», 5 cartões, tabela de localizações), mais uma lista. | Uma só tabela: via, onde, efeito e fármaco. As mnemotecnias ficam na margem. |
| 3 | A inibição da MLCK (cobrada no item do salbutamol/AMPc) só estava na legenda errada. | Ensinada na prosa, em tabela «o que a PKA faz em cada tecido» (8-A.2). |
| 4 | Faltavam pontos da cátedra: glucogenólise (β2), fosfodiesterase, α2 no músculo liso vascular, mecanismo completo da clonidina (AMPc → PKA → canais de Ca²⁺ fechados; neurônio do centro vasomotor → pré-ganglionar). | Incluídos. |
| 5 | «Dosis baja β / dosis alta α» só estava em flashcard. | Uma frase na prosa. |
| 6 | Estratégia de prova: «(pregunta "e" V/F)», «(pregunta G: …)», «Memorizá…». | Retirada. |
| 7 | Figura 1 dentro da caixa de pontos-chave; figura da clonidina depois dos vídeos. | Cada figura ao lado do texto que ilustra. Arquivos e `onclick` iguais. |
| 8 | 2 flashcards novos (bloco = mazo geral): mesmo AMPc, efeito distinto; adrenalina no fígado. | 416 → 420 cópias. Nenhum retirado. |

## Divergências cátedra × literatura (cátedra mantida, literatura rotulada)
- A cátedra diz que a noradrenalina tem maior afinidade por α que a adrenalina; nos textos a potência α é parecida e a diferença vem do β2.
- A diapositiva 015 desenha o β2 sobre Gq/fosfolipase C/IP₃; essa via é do α1, e o β2 usa Gs/AMPc (a própria diapositiva 014 o diz dos β).
- Clonidina: os textos acrescentam α2 pós-sinápticos e a ação direta das subunidades βγ sobre os canais de Ca²⁺.

## Antes / depois (G0 §13)
1. **Mecanismo.** Antes: «inhiben la liberación de noradrenalina y reducen el tono simpático central». Depois: quatro passos, do α2 do bulbo aos canais de Ca²⁺ fechados e à queda da pressão; o autorreceptor explicado pela própria noradrenalina.
2. **Comparação.** Antes: três quadros iguais. Depois: uma tabela por receptor e outra por tecido, que responde por que o mesmo AMPc contrai o coração e relaxa o brônquio.
3. **Integração.** α1 e β2 chegam à mesma enzima (MLCK) com ordens contrárias.

## Verificações
- 191 `quiz-item` antes e depois, byte a byte iguais (o bloco não tem perguntas próprias). Tags balanceadas.
- Supabase (só leitura): 0 grifos, 0 notas e 0 traços em `adrenergicos`.
- Render local em 1000 e 390 px: sem rolagem horizontal da página, 8 imagens carregam (sem o CSS do app, que é externo ao arquivo).

## Revisão por agente separado
Sem P1. **P2 aplicados (2):** estratégia de prova residual; autorreceptor/retroalimentação negativa. **P3 aplicados (6 de 7):** definição, nota da clonidina, «entra menos Ca²⁺», conclusão da pressão, confusão × regra, «selectivos». O 7.º (tabelas 2 e 3 no celular) foi medido: cabem em 390 px.

## A conferir nos próximos blocos
Títulos das diapositivas `farmaco-017` a `farmaco-020` (Bloque 06) contra a imagem.
