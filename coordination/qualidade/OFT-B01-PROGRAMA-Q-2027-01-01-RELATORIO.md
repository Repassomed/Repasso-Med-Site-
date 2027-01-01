# Oftalmología · Bloque 01 (`ofb01`) · Programa Q · 01/01/2027

Arquivo: `materias-privadas/oftalmologia.html` (só o `ofb01`). `bancooft`, flashcards e introduções: não tocados. Base: `main` em 8cc42e2 (`git fetch origin main` feito).

## Estrutura conferida (pelas tags)
- 25 questões (ids `q-oft001…015`, `005`, `007`, `136…139`, `197`, `210…214`); 8 de prova, 17 complementares.
- Prova: q197 (conos × bastones), q210 (semanas 3–4), q211 (hoja do cristalino), q212 (20 D × 40 D), q213 (cuerpo ciliar), q214 (lagoftalmos/VII), q005 (pared medial), q007 (V/F humor acuoso).
- Nenhum `rm-mas-complementarias` antes; agora 1 (modelo `aneb07`), dentro do quiz, antes dos flashcards.

## Decisões
| id | decisão | motivo |
|---|---|---|
| q-oft003 (V/F, cristalino 40 D) | **recolhida** | q212 ensina cristalino 20 D, córnea 40 D e «única lente variable». Só há uma afirmação; quem sabe a q212 acerta. |
| q-oft004 (hoja × estrutura) | **recolhida** | A explicação da q211 lista as 4 fontes (neuroectodermo, cresta neural, ectodermo de superficie, mesodermo) e seus destinos; nenhum distrator sobrevive. |
| q-oft008 (V/F conos/bastones) | **recolhida** | q197 ensina 120 M/6 M, penumbra × luz, resposta rápida/lenta, cor e fóvea. |
| q-oft136 (caso orbicular/VII) | **recolhida** | O enunciado («no cierra el ojo», comisura parada) entrega o dado-chave da q214 (orbicular = VII, cierre) (#1745). Elevador/recto superior/Müller caem com isso. |
| q-oft138 (crepitación → pared medial) | **recolhida, limite** | A resposta é a da q005 (pared medial, lámina papirácea, aire → enfisema). Ponto de atenção: «crepitación = aire» não está escrito na q005, mas nenhuma outra alternativa menciona parede/seio. Se o Codex preferir, volta visível movendo o item. |
| q-oft001, 002, 006, 009, 010, 011, 012, 013, 014, 015, 137, 139 | **mantidas visíveis** | Sem equivalente nas 8 de prova (quiasma, nervo óptico, hendidura esfenoidal, EPR, VI par, origem dos músculos, intraconal, Moll, esfínter da pupila, V4, Horner, ectropión). |
| 8 de prova | **mantidas**, intactas | — |

Reformuladas: nenhuma (casos novos seriam decorativos ou repetiriam palavras da resposta; V/F inverteriam polaridade).

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 25 | 25 |
| Basada en preguntas de examen | 8 | 8 |
| Complementares visíveis | 17 | 12 |
| Em «➕ Más preguntas complementarias» | 0 | 5 |

## Conferido por script
- Lista de `id=` idêntica (471); `quiz-item` 450, `checkTF` 54 e flashcards 1011 iguais.
- `<div>` 4429 = `</div>` 4429. Textos dos 5 itens movidos idênticos; alternativas, letras, explicações e gabaritos: 0 mudanças. Diff restrito ao `ofb01`.
- Os ids citados pertencem todos ao bloco 01.

## Pendências
1. A introdução do quiz (17 + 8) continua verdadeira, mas não menciona o recolhimento; não mexi, por ordem.
2. Não vi o site renderizado nem testei o clique no `<details>`.
3. Flashcards e `user_highlights` de `ofb01`: não conferidos (sem Supabase).
4. `bancooft` mantém as 5 cópias `bq-oft…` visíveis, como pedido.
