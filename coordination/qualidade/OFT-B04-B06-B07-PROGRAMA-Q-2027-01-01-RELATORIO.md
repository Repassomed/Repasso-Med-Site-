# Oftalmología · Blocos 04, 06 e 07 · Programa Q · 01/01/2027

Arquivo: `materias-privadas/oftalmologia.html` (só `ofb06`). `bancooft`, flashcards e introduções: não tocados. Base: `origin/main` em f5c7e2d (#1788 no histórico; #1789 ainda não mesclada, então não está na base). Ramo criado a partir desse commit.

## Questões de prova
- `ofb04` (16): q217 (V/F, sem corticoide no ojo rojo antes de descartar compromiso corneal).
- `ofb06` (16): q218 (definição de glaucoma: neuropatía óptica, campo visual, PIO como fator de risco) e q076 (hipertensión ocular: sem neuropatía não é glaucoma).
- `ofb07` (15): q093 (complicação exclusiva da proliferativa: desprendimiento traccional) e q100 (retina central só tem conos).

## Decisões
| id | decisão | motivo |
|---|---|---|
| q-oft087 (4 fatores antes de diagnosticar glaucoma) | **recolhida** | A q218 e a q076 exigem PIO, estudo do nervio, campo visual e gonioscopia. Os distratores (paquimetría/biometría…; AV, reflejo rojo, motilidad; antecedentes/edad/raza) caem com isso. «Ángulo iridocorneal» só traz detalhe na alternativa correta (#1735). Ponto de atenção: o distrator a cita paquimetría, que é exame do glaucoma; o aluno que sabe só a prova ainda o descarta porque não tem nervio nem campo. |
| q-oft050 (anestésico e corticoide na conjuntivitis) | mantida | Só as alternativas a e b caem com a q217; c («anestésico só se viral») testa a proibição do anestésico, que a prova não cobre. |
| q-oft053, 057 (corticoide como distrator) | mantidas | A resposta é outra (hongo; hemorragia subconjuntival). |
| q-oft077, 078, 079, 080 | mantidas | Assintomático, determinantes da PIO, critérios de excavação e mecanismo do GPAA: sem equivalente na q218/q076. |
| q-oft103 (PDR de alto risco), 099 (IRMA × neovasos), 091, 092, 094, 104 | mantidas | Vão além de «traccional» (q093) e de «central só conos» (q100). |
| demais complementares dos três blocos | mantidas | Sem equivalente nas questões de prova. |
| 5 questões de prova | mantidas, intactas | — |

Reformuladas: **nenhuma**. As conceituais («según el material…») ganhariam contexto decorativo ou palavras da resposta correta; as V/F inverteriam a polaridade.

## Contagens
| | Bloco | Antes | Depois |
|---|---|---|---|
| Questões | 04 / 06 / 07 | 16 / 16 / 15 | 16 / 16 / 15 |
| Basada en preguntas de examen | 04 / 06 / 07 | 1 / 2 / 2 | 1 / 2 / 2 |
| Complementares visíveis | 04 / 06 / 07 | 15 / 14 / 13 | 15 / 13 / 13 |
| Em «➕ Más preguntas complementarias» | 04 / 06 / 07 | 0 / 0 / 0 | 0 / 1 / 0 |

## Conferido por script
- Lista de `id=` idêntica; `quiz-item` 450, flashcards 1011 iguais.
- `<div>` 4429 → 4430 = `</div>` 4430 (só o wrapper novo); `<details>` 1 → 2, fechados.
- O item movido tem texto idêntico ao original. Diff restrito ao `ofb06`.

## Pendências
1. Introdução do `ofb06` diz «14 complementarias» e não menciona o recolhimento; não alterada, por ordem.
2. Não vi o site renderizado nem testei o clique dentro do `<details>`.
3. Flashcards e `user_highlights`: não conferidos (sem Supabase).
