# Anestesiología · #994 · Lote 1 — primer parcial teórico (lei 8-A)

**Executor:** Claude 4 (gerente/executor temporário) · 08/12/2026 · branch `claude/anestesio-provas-994`
**Arquivo:** `netlify/functions/materias-privadas/anestesiologia.html` (único)

## Inventário das fontes (Drive `Anestesiologia (Dr francisco paiva) › Questões`, Gabriel Monteiro, 08/12 17:03 UTC)

| Foto (id Drive) | Prova | Conteúdo | Destino |
|---|---|---|---|
| `4d810b61…` (17ltLzbs…) | 1º parcial teórico (12/09/26) | Q1–11 | **Lote 1 (esta PR)** |
| `25ea4d9e…` (1A_ZuAsS…) | 1º parcial teórico | Q11(fim)–20 | **Lote 1** |
| `e2965820…` (1dLafDGQ…) | 1º parcial teórico, **resolvida** («APROBADO») | Q1–20 com respostas marcadas | **Lote 1** (gabarito conferido pela ciência) |
| `41526265…`, `772bd971…` (borrada, mesma prova) | 2º parcial teórico (02/11/26) | Q1–9 hipertermia maligna, NVPO, anafilaxia | Lote 2 |
| `775f6406…`, `8c3a3a9e…` | 2º parcial teórico | Q10–18 anafilaxia, NVPO, despertar, hipotermia, dor | Lote 2 |
| `522de9f2…`, `89cd6654…` | 2º parcial teórico | Q19–20 V/F opioides | Lote 2 |
| `04bcf006…`, `cdaeaaf7…` | outra versão do 2º parcial (HM, anafilaxia, Apfel, aprepitant, despertar, hipotermia, analgesia multimodal) | Q1–16 (sem respostas) | Lote 2 |
| `81857fcf…` | 2º parcial **prático** (04/11/2026) | ficha oral de 2 fármacos (lista de 10) | Lote 2 (avaliar como CITA/DEFINE) |

## Lote 1 · 20 itens — decisões

| # prova | Conteúdo | Gabarito | Decisão | Destino |
|---|---|---|---|---|
| 1 | Pérdida de conciencia = ? | Hipnosis | **NOVA** `q-ane263` | aneb21 (Bloque 03) + banco |
| 2 | Pérdida de motilidad voluntaria = ? | Miorrelajación | **NOVA** `q-ane264` | aneb21 + banco |
| 3 | Protección neurovegetativa = ? | Depresión de la actividad refleja | Duplicata → **relabel** `q-ane239` | aneb21 + banco |
| 4 | Objetivos fundamentales de la AG | analgesia, hipnosis, estabilidad NV, relajación | Duplicata → **relabel** `q-ane025` | aneb03 + banco |
| 5 | Anestésico ideal | Inducción y recuperación rápidas | **NOVA** `q-ane265` (distratores refeitos, plausíveis) | aneb21 + banco |
| 6 | Objetivo principal de la evaluación preanestésica | Detectar factores de riesgo | Duplicata → **relabel** `q-ane053` | aneb06 + banco |
| 7 | Objetivos: corregir alteraciones reversibles | — | Duplicata → **relabel** `q-ane063` | aneb06 + banco |
| 8 | NO investigar en anamnesis | Vida sexual | **NOVA** `q-ane266` | aneb06 + banco |
| 9 | Mujer en edad fértil | Posibilidad de embarazo | Duplicata → **relabel** `q-ane060` | aneb06 + banco |
| 10 | Antecedente respiratorio relevante | Asma y su tratamiento | **NOVA** `q-ane267` (alternativa «infección resuelta» precisada como «hace varios años» para não ficar ambígua com IVAS recente) | aneb06 + banco |
| 11 | ASA evalúa | Estado físico | Duplicata → **relabel** `q-ane065` | aneb07 + banco |
| 12 | Patología de base compensada | ASA II | Duplicata → **relabel** `q-ane072` | aneb07 + banco |
| 13 | Enf. sistémica con limitación funcional | ASA III | Duplicata → **relabel** `q-ane069` | aneb07 + banco |
| 14 | V/F ASA incorpora tipo de cirugía | Falso | Duplicata de `q-ane065` (já relabel) | — |
| 15 | V/F una única prueba identifica todas las IOT difíciles | Falso | Duplicata → **relabel** `q-ane057` | aneb06 + banco |
| 16 | V/F valoración disminuye miedo/ansiedad | Verdadero | Duplicata → **relabel** `q-ane054` | aneb06 + banco |
| 17 | V/F analgesia vs hipnosis | Verdadero | Duplicata de `q-ane263` (nova) | — |
| 18 | Describa ASA III | — | Duplicata de `q-ane069` (já relabel) | — |
| 19 | Cite pruebas complementarias básicas | hemograma, bioquímica, coagulación, ECG, Rx tórax | Duplicata → **relabel** `q-ane094` | aneb09 + banco |
| 20 | Mallampati III | paladar blando y base de la úvula | Duplicata → **relabel** `q-ane139` | aneb13 + banco |

**Resultado:** 20 itens · **5 novas** · **12 relabel** «Basada en preguntas de examen» (bloco + banco) · **3 duplicatas** de itens já cobertos nesta mesma prova · 0 pendências.
Cobertura 8-A.2: as 5 novas são ensinadas no resumo antes (tabela dos componentes e «anestésico ideal» em aneb21; lista da anamnesis em aneb06).
Gabaritos das novas: c, b, a, d, b. Ordem «examen antes de complementarias» aplicada com `tools/qa/ordem-questoes/ordem.py` (10 grupos). Banco = corpo (266 = 266, mesma ordem).

**Contagens:** 261 → **266** preguntas · **17 de exámenes · 249 complementarias** (cabeçalho do banco, chips, nota final, intros dos tramos afetados). Frases «la cátedra no puso a disposición un banco de exámenes» retiradas (deixaram de ser verdade).

## Atualização 08/12 ~20:15 UTC — decisão de José (lei 8-A.1-B)

José decidiu: quando uma complementar do site cobre o mesmo ponto de uma questão de prova, **a canônica é a versão da prova**. Por isso os **12 relabel viraram reformulações no lugar** (mesmo id, bloco + banco): enunciado e formato da prova (MCQ, V/F com justificativa, CITA, DEFINE), gabarito da prova, explicação «Desde cero» reaproveitada e ajustada às novas alternativas.

| id | Questão da prova | Formato | Gabarito | Notas |
|---|---|---|---|---|
| q-ane025 | Q4 objetivos fundamentales de la AG | MCQ | c | distratores «mantener hipertenso» e «evitar IV» trocados por equívocos plausíveis (só hipnose, só bloqueante, agente único) |
| q-ane053 | Q6 objetivo principal de la evaluación | MCQ | c | alternativas da prova, reordenadas |
| q-ane054 | Q16 V/F miedo/ansiedad | V/F | V | — |
| q-ane057 | Q15 V/F única prueba de vía aérea | V/F | F (justificada) | — |
| q-ane060 | Q9 mujer en edad fértil | MCQ | a | «ciclo menstrual» (ambígua: FUM serve para avaliar gravidez) → «edad de la menarca»; «grupo étnico» → «número de hijos previos» |
| q-ane063 | Q7 objetivos de la evaluación | MCQ | c | a foto tem 3 alternativas; **d reconstruída** («normalizar por completo la enfermedad de base») |
| q-ane065 | Q11 ASA evalúa | MCQ | d | alternativas da prova, reordenadas |
| q-ane069 | Q13 enfermedad sistémica con limitación → ASA III | MCQ | b | «ASA I» trocada por «ASA II» (distrator próximo) |
| q-ane072 | Q12 patología de base compensada → ASA II | MCQ | b | enunciado «paciente sano con patologías» precisado como «con patologías de base compensadas, sin limitación funcional» |
| q-ane094 | Q19 pruebas complementarias básicas | CITA 5 | — | «otras pruebas útiles» passa para a explicação |
| q-ane139 | Q20 Mallampati III | DEFINE | — | todas as classes mantidas na explicação |
| q-ane239 | Q3 protección neurovegetativa | MCQ | d | «aumento de la motilidad» → «pérdida de la sensibilidad al dolor» |

Nada do ensino foi perdido: o conteúdo das versões antigas (outras listas, classes, «otras pruebas útiles», diferença ASA III × IV) ficou na explicação.

### Correções após revisão do Codex (0e4879d)
- **V/F q-ane054/057 (+ bq-):** `checkTF` recebe o gabarito da questão nos dois botões (true/false), não «este botão é certo». Corrigido.
- **q-ane072 (+ bq-):** o enunciado da prova («paciente sano con patologías de base compensada») generaliza demais — compensada ≠ leve (ESRD em diálise e obesidade mórbida são ASA III, ASA 2020). **Ciência prevalece sobre a redação da prova:** enunciado restrito a «enfermedad sistémica leve y bien controlada»; explicação + «Para no confundir» compensada × leve.
