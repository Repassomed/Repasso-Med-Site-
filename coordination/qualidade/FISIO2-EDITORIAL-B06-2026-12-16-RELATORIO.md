# Fisiopatología II · Bloque 06 (Ictericia) — revisão editorial

**Data:** 16/12/2026 · Claude 4 (rodada horária) · grupo B
**Arquivo:** `netlify/functions/materias-privadas/fisiopatologia-ii.html` (prosa de `#fp2b13` antes do quiz + 3 explicações no bloco e no banco + 2 flashcards nas 3 cópias)
**Fonte da cátedra:** `ICTERICIA.pdf` (Kassouf, Drive `1jAJepSKHfOFVxDlPxPDxkSYjfy6IW9Je`), lida em texto; o texto extraído termina cortado na última pergunta do caso 2 e as imagens não foram lidas. A anotação `6 Ictericia.pdf` (21/09) não traz nada além do bloco.
**Literatura:** aberta nesta rodada: Manual MSD (icterícia: fezes claras também na colestase intra-hepática; padrão das enzimas) e AAFP 2023 (albumina < 3 g/dL como fator de risco neurotóxico; kernícterus). O resto (Gilbert/UGT1A1, Rotor × Dubin-Johnson, origem óssea e placentária da FA, icterícia fisiológica) é conhecimento de livro-texto, sem página aberta nesta rodada.

## Correções de conteúdo
| Trecho | Antes | Agora |
|---|---|---|
| Flashcard e quadro: fezes claras | «= obstrucción, siempre» | orientam a colestase, sobretudo obstrutiva (a intra-hepática intensa também pode) |
| Intra-hepática | flashcard citava Gilbert e dizia «suben las dos»; orina oscura sem exceção | exceção de Gilbert e Crigler-Najjar (só a não conjugada, urina clara) em prosa, tabela, figura, flashcard e questão |
| Fosfatase alcalina na intra-hepática | dado da cátedra trocado sem rótulo | cátedra primeiro; transaminases como nota de literatura |
| Gilbert | «no tiene la capacidad de captar» | «capta mal» + nota: o defeito principal é a enzima |
| Por que a não conjugada não vai à urina (glossário) | «por ser liposoluble» | por ir unida a uma proteína grande |
| Explicação de `b13q16` | o rim «sólo» elimina urobilinogênio | também a bilirrubina conjugada, se elevada |

## Acrescentado
Caso 2 da aula (cálculos + vias dilatadas), «mal flujo sanguíneo» (cátedra), tabela dos três valores, tabela das três icterícias com urobilinogênio (rotulado como literatura), kernícterus × encefalopatía hepática, notas de literatura (albumina baixa, recém-nascido, Rotor/Dubin-Johnson, origem da FA).

## Enxugado
«Desde cero» 3 → 1; legendas das 3 figuras; definição repetida; meta-linguagem («conviene retener», «poder recitar», «memorizar»).

## Conferências
- 814 quiz-items, enunciados e opções iguais; ids iguais; flashcards em mesmo número.
- 0 grifos e 0 traços no bloco (Supabase, só leitura).
- Tags balanceadas; render em 390 e 1000 px sem rolagem lateral.
- Agente separado: sem P1; 4 P2 aplicados e a maioria dos P3.
- `tools/qa/fisio2-647` não roda: compara com um ramo antigo que não existe mais (não é deste PR).

## Observação
O slide chama de «encefalopatía hepática» o dano neurológico do recém-nascido por bilirrubina; o site usa encefalopatía por bilirrubina (kernícterus) e explica a diferença.

## Pendente
Barras `rmc-freq` (decisão de José, PLANO §6).
