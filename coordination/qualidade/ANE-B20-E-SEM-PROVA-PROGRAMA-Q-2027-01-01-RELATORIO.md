# Anestesiología · Programa Q · aneb20 e blocos sem prova (2027-01-01)

Arquivo alterado: `anestesiologia.html` (só o `aneb20`). `bancoane`, flashcards e introduções: não tocados.

## 1. aneb20 (22 questões: 10 de prova + 12 complementares)

As 10 de prova (q-ane286…295) são fichas completas por fármaco (classificação, mecanismo, indicações, doses, efeitos adversos, contraindicações, antídoto): dexametasona, morfina, manitol, amiodarona, fentanilo, propofol, paracetamol, atropina, adrenalina, midazolam.

### 1.1 As 11 já recolhidas: cada uma tem ficha de prova que ensina o ponto

| id | Ficha de prova que cobre o ponto | Decisão |
|---|---|---|
| q-ane227 (antídoto de opioides) | q-ane287, q-ane290: «Antídoto: naloxona» | mantida recolhida |
| q-ane228 (antídoto do midazolam) | q-ane295: «Antídoto: flumazenil» | mantida |
| q-ane229 (antídoto do paracetamol) | q-ane292: «Antídoto: N-acetilcisteína», NAPQI/glutatión | mantida |
| q-ane230 (propofol «huevo, soya») | q-ane291 | mantida |
| q-ane232 (adrenalina 0,3 mg IM) | q-ane294 | mantida |
| q-ane233 (amiodarona 300 mg) | q-ane289 | mantida |
| q-ane234 (atropina 0,5–1 mg; contraindicações) | q-ane293 | mantida |
| q-ane235 (uso do manitol) | q-ane288 | mantida |
| q-ane236 (contraindicações da amiodarona) | q-ane289 | mantida |
| q-ane237 (dose oral de dexametasona não se extrapola) | q-ane286 | mantida |
| q-ane238 (paracetamol 3 g VO / 4 g IV) | q-ane292 | mantida |

Nenhuma ficou sem ficha de prova que a ensine; nada a decidir.

### 1.2 A complementar visível: recolhida

- **q-ane231** (caso: midazolam + fentanilo com FR 6/min; antídotos e prioridade). Naloxona (q-ane287/290) e flumazenil (q-ane295) estão nas fichas de prova, e a potenciação opioide + benzodiacepina está nas explicações de q-ane287/295. Os distratores (só atropina, só manitol, NAC para ambos) não pegam quem só sabe o que a prova exige (#1743). «Priorizando la vía aérea» só aparece na alternativa correta (#1735). → **movida para o `rm-mas-complementarias`**, mesmo id, entre q-ane230 e q-ane232 (ordem dos ids). Texto, alternativas, letra e explicação idênticos (diff = só mudança de posição).
- O `summary` do details passou de «11» para «12 preguntas de repaso» (contagem do próprio details, não é a introdução).

### Contagens aneb20

| | Antes | Depois |
|---|---|---|
| Questões (bloco) | 22 | 22 |
| Basada en preguntas de examen | 10 | 10 |
| Complementares visíveis | 1 | 0 |
| No «➕ Más preguntas complementarias» | 11 | 12 |

Ponto de atenção: a introdução diz «doce complementarias» e continua correta (12 no total); não foi alterada, como pedido. Com 0 complementares visíveis, o bloco mostra só as 10 fichas de prova antes do details.

## 2. Blocos sem questão de prova (HTML não alterado)

Contagem feita sobre `anestesiologia.html` (questões do bloco; cópias `bq-` do banco não contadas).

| Bloco | Questões | Complementares | Prova | Nota |
|---|---|---|---|---|
| aneb01 | 10 | 10 | 0 | sem questão de prova; nada a recolher; pendente material de prova |
| aneb02 | 10 | 10 | 0 | idem |
| aneb04 | 12 | 12 | 0 | idem |
| aneb05 | 10 | 10 | 0 | idem |
| aneb08 | 12 | 12 | 0 | idem |
| aneb10 | 12 | 12 | 0 | idem |
| aneb11 | 12 | 12 | 0 | idem |
| aneb12 | 11 | 11 | 0 | idem |
| aneb14 | 14 | 14 | 0 | idem |
| aneb15 | 14 | 14 | 0 | idem |
| aneb19 | 12 | 12 | 0 | idem |

Total: 129 complementares em 11 blocos, todas visíveis.

## 3. Conferências e limites

- Diff de `anestesiologia.html`: 1 bloco movido + 1 número no `summary`; nenhum id, alternativa, letra, explicação ou gabarito mudou. `bq-ane231` (banco) intacto.
- Não testei o clique nas alternativas em navegador (o tratamento é por `.quiz-item`, independente de posição, como nos blocos anteriores).
- Não vi o site renderizado.
- Ramo criado a partir de `origin/main` (2d86eb2); a #1786 (aneb16) não está incluída.
