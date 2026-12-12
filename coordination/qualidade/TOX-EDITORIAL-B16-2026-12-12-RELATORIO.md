# Toxicología · Bloque 16 (Hipnóticos y sedantes) — revisão editorial

**Data:** 12/12/2026 · Claude 4 (rodada horária) · grupo B
**Arquivo:** `netlify/functions/materias-privadas/toxicologia.html` (só a seção `#toxb16`)
**Fonte da cátedra:** `07 FINAL - Toxicología….pdf` (Drive `1DAKsjCkgVVr9W4j7kcM-ZLwc7zzIMQZt`, seção «HIPNÓTICOS y SEDANTES»). Literatura: EXTRIP 2014 (barbitúricos; Mactier et al., AJKD).

## O que mudou
| Trecho | Antes | Depois | Por quê |
|---|---|---|---|
| «Desde cero» | 2 parágrafos longos; dizia que o barbitúrico «es la única de este bloque que puede matar por sí sola» | 2 parágrafos curtos (mesmos 2 `<p>`, âncoras preservadas); sem essa frase | Contradizia a cátedra («la muerte suele ser por complicaciones, rara vez por ingesta aislada»), que o próprio bloco cita; o 2.º parágrafo repetia a seção 2 |
| Passo 03 do barbitúrico (lavado) | «Forma parte del esquema» | + condição do bloco 02: com depressão do SNC, só com paciente intubado | Coerência com as contraindicações da cátedra (B02) |
| Passo 05 (casos graves) | «La depuración renal no es opción» | mantido + ampliação de literatura (EXTRIP 2014: alcalinização urinária acelera pouco; preferir carvão em doses múltiplas e hemodiálise) | Afirmação sem fonte da cátedra; matiz rotulado |
| Meta-linguagem | «se resuelve con una sola pregunta», «la frase que hay que retener textual», «conviene tener de memoria», «así conviene recordarla», «El hueco también es respuesta», «Conviene memorizarlo en esos tres renglones…», «es lo que hay que responder», «la que más se confunde / exige memorizar números» | frases de conteúdo | G0 / regra de estilo de José |

## Conferências
- 732 quiz-items **byte a byte iguais** (nenhuma questão, explicação ou flashcard alterado); 19 ids `q-b16q…` = declarado.
- Âncoras da caneta (`SUB_SEL` de `rm-tools-v2.js`): `#toxb16` com 243 elementos ancoráveis antes e depois, mesmo tipo e tema em cada índice (o «Desde cero» mantém 2 `<p>`; a nota EXTRIP é `div` sem `<p>`). Contexto: `pen_stage` off em Toxicología e 0 traços `tox%` (conferido na #1179).
- Grifos: 0 em `toxicologia` (Supabase, só leitura, conferido no levantamento).
- Caixa «Puntos a dominar» (barras `rmc-freq`) **mantida** — depende da decisão de José (§6).

## Revisão por agente separado
Sem P1. Aplicados: P2 ano EXTRIP (2014, Mactier et al., AJKD), P2 nota movida para `rmc-note` «Ampliación de literatura» (padrão do arquivo) e reescrita para não contradizer «la depuración renal no es opción», P3 legenda, condição completa do B02 (vía aérea **o** SNC), postit «Los tres que hay que saber» → «Los tres antídotos de los depresores».
Não aplicados aqui (PR própria, grupo B, bloco + banco/3 cópias): meta-linguagem que restou em q-b16q05/q16/q18 (inclui «el hueco también es respuesta» na explicação da q18) e no flashcard «Los tres antídotos que hay que saber»; `aria-label` «diferencias que más se confunden» (padrão repetido em 11 figuras do arquivo).

## Fora do escopo (PR própria)
- Aconitina «bloqueo de canales de Na⁺» nas explicações de B11, B12, B14, B16 (bloco + banco) e nota no B10.
- Tooltip/flashcard «Por qué la depuración renal no sirve acá» (3 cópias): ok para BZD; sem mudança.
