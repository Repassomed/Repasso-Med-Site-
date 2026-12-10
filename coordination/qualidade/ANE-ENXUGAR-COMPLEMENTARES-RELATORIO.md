# Anestesiología · enxugar complementares (decisão 20 de José, 08/12/2026)

**Executor:** Claude 4 (rodada horária, 10/12/2026 ~03:00 UTC) · **Base:** main `e4ac7aa6` · **Grupo A** (§2 do PLANO: mecânico, já decidido) · modelo da #1098 (Toxicología), #1026 (Neurología) e #1032 (Ortopedia).

## Regra aplicada
Em bloco com **≥ 10 questões de prova**, a complementar que repete um ponto já cobrado por uma questão de prova **do mesmo bloco** é recolhida. Critério 8-A.1: um aluno que acertou a de prova pode errar a complementar por não saber algo a mais? Se não → recolhida. Na dúvida, **fica visível**.

**Como (opção 2):** nada sai da página. As recolhidas ficam **no mesmo bloco, com o mesmo id**, dentro de `<details class="video-collapsible rm-mas-complementarias">` «➕ Más preguntas complementarias · 11 preguntas de repaso», fechado por padrão, no fim da lista de perguntas do bloco. **Banco geral inalterado** (conferido: tudo a partir de `#bancoane` idêntico byte a byte).

## Blocos elegíveis
| Seção | Prova | Complementares | Recolhidas | Visíveis depois |
|---|---|---|---|---|
| aneb16 (Bloque 05 · complicaciones) | 20 | 5 | 0 | 5 |
| aneb20 (Bloque 08 · fichas de fármacos) | 10 | 12 | 11 | 1 |
| **Total** | | **17** | **11** | **6** |

Os demais blocos têm < 10 de prova (máx. 7 em aneb06).

### aneb16 — nada recolhido
As 5 complementares cobrem pontos que nenhuma questão de prova do bloco cobra: conduta inicial da HM (q-ane179), os 4 passos do tratamento (q-ane183), anafiláctica × anafilactoide (q-ane185), diagnóstico clínico → estudos alergológicos (q-ane187), por que a profilaxia de NVPO combina classes (q-ane190; a q-ane189 é resgate com outra classe — ponto diferente).

### aneb20 — 11 recolhidas
As 10 questões de prova do bloco são as **fichas completas** (nome/classe, mecanismo, indicações, dose e vias, efeitos adversos e contraindicações) de dexametasona, morfina, manitol, amiodarona, fentanilo, propofol, paracetamol, atropina, adrenalina e midazolam. Cada complementar abaixo pergunta **um campo** que está escrito na resposta da ficha (conferido por script, termo a termo):

| id | Ponto | Já cobrado por (ficha de prova) |
|---|---|---|
| q-ane227 | antídoto dos opioides = naloxona | q-ane287 (morfina), q-ane290 (fentanilo) |
| q-ane228 | antídoto do midazolam = flumazenil | q-ane295 |
| q-ane229 | antídoto do paracetamol = NAC (NAPQI/glutatião) | q-ane292 |
| q-ane230 | contraindicação «huevo, soya» = propofol | q-ane291 |
| q-ane232 | adrenalina na anafilaxia 0,3 mg IM | q-ane294 |
| q-ane233 | amiodarona FV/TV sem pulso 300 mg bolo | q-ane289 |
| q-ane234 | atropina 0,5–1 mg na bradicardia; glaucoma, miastenia, próstata | q-ane293 |
| q-ane235 | usos do manitol (HIC, edema cerebral, PIO) | q-ane288 |
| q-ane236 | contraindicações da amiodarona | q-ane289 |
| q-ane237 | dose oral de dexametasona não se extrapola à parenteral | q-ane286 |
| q-ane238 | paracetamol máx. 3 g/24 h VO e 4 g/24 h IV | q-ane292 |

**Mantida visível:** q-ane231 (caso midazolam + fentanilo: os dois antídotos **e** a prioridade da via aérea — raciocínio que junta duas fichas e acrescenta conduta).

## Conferências
- Script: os 11 quiz-items movidos inteiros, sem alteração de texto; ids da página idênticos antes/depois (588 quiz-items); `<div>` balanceado (diferença 0); `<details>` 1 aberto = 1 fechado; banco idêntico.
- Cabeçalhos e contagens declaradas **mantidos** (as recolhidas continuam contadas, como na #1026/#1032/#1098).
- Diff: só o bloco aneb20 (q-ane231 sobe para antes do `<details>`; 11 itens dentro dele).
