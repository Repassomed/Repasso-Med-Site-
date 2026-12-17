# Fisiopatología II · Bloque 20 novo (dor e cefaleias) — relatório

**Data:** 17/12/2026 · Claude 4 (rodada horária) · grupo B

## Fontes novas (pasta «Slides atualizados», 16/12 23:04–23:07 UTC)
| Arquivo | Drive | Leitura | Decisão |
|---|---|---|---|
| `14 - DOLOR.pdf` (Kassouf, Unidade V, 56 slides) | `1qRRZLUFnSlkVlg4tddBiZ5Vx6xImZRqq` | Só texto: 18 MB, acima do limite do conector; imagens **não vistas** | Tema ausente da matéria → **bloco novo `#fp2b20`** |
| `Cuestionario de Fisiopatología Dolor.pdf` | `14F-pTbVtID1efSwoMlzHIq3rFASad4ZG` | Clara | 20 itens (12 de opção + 8 de parear), **sem gabarito e sem origem declarada** → 20 questões «basada en material de la cátedra». Se José confirmar que é prova, trocar o rótulo |
| `13 - Unidad 5. Alteraciones de la conciencia.pptx.pdf` | `1KcBeKqRWfwNF0nS94QSMvUC9T_05l9-O` | Clara | Mesmo conteúdo do slide já integrado no Bloque 19 → nada a acrescentar |

## Questões
- Itens 1–12 → `b20q01`–`b20q12`; itens de parear 13–20 → `b20q13`–`b20q20`, como opção múltipla.
- O questionário não traz respostas: gabaritos determinados pelos slides; 14 e 20 (ausência, tônica) pelo próprio pareamento e pelo Manual MSD.
- Alternativas reordenadas (5 a, 5 b, 5 c, 5 d) e algumas reescritas para aproximar distratores e tamanhos. 0 duplicatas na matéria.

## Cátedra × literatura (cátedra mantida, nota ao lado)
- Enxaqueca: «fotofobia y/o fonofobia» × ICHD-3 (as duas).
- Hemicrania paroxística crônica: «un mes» × ICHD-3 (1 ano).
- Definição de dor: redação da aula × IASP 2020.
- «Centro del dolor» × rede cortical.

## Fora do texto, de propósito
- «2vx s» nos ataques de enxaqueca: abreviatura ilegível.
- «Adicción al dolor, en dosis controladas»: curiosidade sem valor para o bloco.

## Contagens
Matéria 407 → 427 questões (352 → 372 de opção múltipla); 20 blocos; mazo 727 → 746 (3 cópias iguais). As 814 cópias antigas ficam byte a byte iguais. Fora do bloco novo, mudam só: uma frase do Bloque 19 («último bloque de la materia»), o banco e o mazo/bibliografia. Supabase (só leitura): 0 grifos e 0 traços nessas seções.

## Código
`rm-materia-sistema.js`: `fp2b20` no mapa de numeração do layout novo. Teste `temas-fisio2`: mesmas 3 falhas de vinheta com e sem a mudança.

## Revisão
Agente separado: 0 P1, 4 P2 e P3; aplicados, menos a dor nociplástica (opcional).

Codex (17/12 02:08), 2 P1 aplicados:
- `b20q19`: o enunciado atribuía VPL e VPM ao espinotalâmico. Agora pergunta pelas vias do corpo e da cara; resumo, figura e flashcard distinguem TET → VPL e trigeminotalâmica → VPM (literatura; a aula cita os dois como destino do TET).
- `b20q05`: o locus coeruleus também tem projeções descendentes analgésicas, e o bulbo rostral ventromedial, idem → os dois saem das alternativas; nota de literatura no resumo.

Codex (17/12 02:11), 1 P1 aplicado: o resumo dizia que a inervação do plexo solar não é de dor (a aula diz «no se especializa en dolor»). Agora explica que também leva fibras de dor, poucas e de zonas amplias, e por isso a dor visceral é mal localizada.

Codex (17/12 02:14), 2 P1 aplicados: os três critérios de epilepsia da ILAE 2014; e o limite de 60 minutos da aula passa a valer para cada sintoma da aura (ICHD-3) no resumo, em `b20q11` e no flashcard.

## Limites
Imagens dos slides 9–10 (tipos de crise) e 33–45 não vistas. Se José subir uma versão ≤ 10 MB, reconferir.
