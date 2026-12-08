# AP II · Tema 07 Fígado — relatório 07.NNN → decisão (#921)

**Status:** TAREFA CONCLUÍDA (Claude 4), sujeita à auditoria. Base `main` (temas 01–06 mesclados).

Fonte: `coordination/source-packs/ap2-questoes-exame-pdf-2026-12-07.md`, seção «## 07 Fígado» (138 questões 07.001–07.138). Arquivo alterado: `anatomia-patologica-ii.html` (blocos `ap2b07` resumo, `ap2b07q` e `bancoap2`, «Bloque 07 · Patologías del hígado: alcohol, cirrosis y tumores»). «nº» = ordem da pergunta no bloco 07 antes desta PR (48 perguntas).

## Contagens
| | antes | depois |
|---|---|---|
| Bloco 07 (perguntas) | 48 (29 de prova + 19 complementares/V-F) | **53, todas «Basada en preguntas de examen»** (41 + 12 da revisão pedida pelo gerente) |
| Banco geral, bloco 07 («(N preguntas)») | 48 | **72** (19 complementares retiradas do bloco ficam aqui + 24 novas) |
| Total da matéria (banco, declarado) | 324 | **348** |
| Basadas en examen (declarado) | 277 | **301** (+24 novas) |
| Variantes/complementares (declarado) | 47 | **47** (inalterado: as 19 continuam no banco) |
| Verdadero/falso (declarado) | 10 | 10 (inalterado) |
| Verificação | Contado no HTML: bloco 53 (53 oficial, 0 variante); banco bloco 07 = 72 (53 oficial + 19 variante); banco total 348 = 301 oficial + 47 variante. `<div>` abertos = fechados (3294/3294). Bloco × banco: as 53 do bloco são idênticas às do banco (0 divergências); 19 só no banco. | |

Resumo das 138 (após a revisão do gerente: **24 entram**, 0 trocas, 37 já existiam, 77 descartadas; antes da revisão: 12 / 0 / 37 / 89): **12 entram** (completar/citar; ao fim do bloco + cópia idêntica no banco), **0 trocas de formato** (nenhuma MC do site que não veio da prova coincide com uma questão aberta da fonte), **37 já existiam** e **89 descartadas** (duplicata, ⚠ sem ressalva possível ou MC do site sem origem em prova).

## Complementares do bloco (decisão 6: ≥10 de prova → retirar todas)
As 29 questões de prova do bloco são ≥10, logo as **19 complementares/V-F saíram do bloco e ficam no banco geral**: nº1, nº4, nº5, nº7, nº8, nº9, nº11, nº12, nº13, nº14 (V/F), nº19, nº21, nº22 (V/F), nº23, nº24, nº25, nº27, nº28, nº29 (V/F). Nenhuma foi apagada nem alterada. O Guard acusará `questoes-removidas` só para essas 19 (decisão de José); continuam no banco.

## Ajustes de texto de aluno (decisão 5)
Uma questão do bloco (nº40 = 07.138, «Caso reconstruido de prueba… Según lo que enseña la cátedra…») foi neutralizada no bloco e na cópia do banco, sem mudar a alternativa correta: enunciado «Una mujer embarazada consulta por dolor epigástrico… ¿Qué diagnóstico se asocia a este cuadro?» e na explicação «este caso sirve para fijar la asociación hormonal». Ponte `data-guard-previous-stem-sha1="a9d76082b423e241c77171c12ec4ec54f6333e4d"` nas duas cópias. Resíduo não alterado: o texto global do cabeçalho do banco («materiales y recordaciones de la cátedra»), já apontado nos temas 04–06.

## Ensino acrescentado ao resumo (8-A.2)
Um só ajuste, sem tocar ids/âncoras/grifos/notas/traços: na tabela dos subtipos do adenoma, a célula de risco do subtipo HNF1-α, antes «—», passa a «**Muy bajo** (casi nulo)» (necessário para a 07.026). O resto do que as novas cobram (hepatoblastoma, umbilicado, FA × bilirrubina, VHB/VHC, síndrome metabólico, pulmão, citologia, desmoplasia, invasão linfovascular/perineural, HNF mal encapsulada e sem risco maligno) já estava ensinado no resumo.

## Justificativa das que ENTRAM
Critério: quem acerta uma questão já existente do bloco (aberta ou MC) **não** acerta necessariamente estas; cada uma exige um dado novo. Respostas conferidas com o Robbins (9ª ed., ✔ na fonte; todas as 12 são ✔). Enunciados reescritos em castelhano simples, conteúdo avaliativo idêntico ao da fonte. Todas abertas (sem letra): gabarito sem padrão (8-A.7) não se aplica a alternativas novas.
- **07.026** nº16/nº42 cobram o subtipo de maior risco e o inflamatório, mas não qual é o de melhor pronóstico (HNF1-α).
- **07.027 / 07.029** nº3 e nº13 cobram cicatriz e septos; a falta de cápsula verdadeira e a ausência de risco maligno da HNF nunca eram exigidas.
- **07.051** hepatoblastoma não era exigido por nenhuma questão.
- **07.055 / 07.057** a morfologia (umbilicado) e o laboratório (FA sim, bilirrubina não) das metástasis não eram cobrados (nº11 cobre só frequência e origem).
- **07.060 / 07.062** fatores de risco do CHC: nº5 cobra cirrose; vírus e síndrome metabólico não.
- **07.070** disseminação extra-hepática do CHC (pulmão) não era cobrada.
- **07.072** citologia do CHC não era cobrada.
- **07.075 / 07.076** desmoplasia e invasões linfovascular/perineural do colangiocarcinoma: nº8–nº10 cobram fator de risco, localização e precursor.

## Tabela 07.NNN → decisão
| Fonte | Decisão / destino |
|---|---|
| 07.001 | já existia — nº32 |
| 07.002 | já existia — nº33 |
| 07.003 | já existia — nº24 (⚠ Robbins não destaca; nº24 já ensina o patrão) |
| 07.004 | descartada — duplicata de nº4 (HNR: nódulos difusos sem fibrose) |
| 07.005 | descartada — duplicata de nº13 (adenoma sem tríadas portales) |
| 07.006 | descartada — duplicata de nº9 (Klatskin = unión de los conductos hepáticos) |
| 07.007 | já existia — nº41 |
| 07.008 | já existia — nº20 |
| 07.009 | já existia — nº38 |
| 07.010 | descartada — duplicata de nº39 (TGF-β, citocina fibrogénica) |
| 07.011 | descartada — duplicata de nº2, nº40 e nº41 (adenoma hepático) |
| 07.012 | já existia — nº30 |
| 07.013 | descartada — duplicata de nº31 e nº43 (célula estrellada) |
| 07.014 | já existia — nº44 |
| 07.015 | descartada — duplicata de nº2, nº41 e nº40 (anticonceptivos → adenoma) |
| 07.016 | já existia — nº43 |
| 07.017 | já existia — nº47 |
| 07.018 | já existia — nº45 |
| 07.019 | descartada — duplicata de nº6 (AFP no CHC) |
| 07.020 | já existia — nº26 (⚠ Robbins não detalha; o resumo e nº26 já dão os 5 parâmetros) |
| 07.021 | descartada — duplicata de nº17 (colágeno I) |
| 07.022 | descartada — duplicata de nº44 e nº35 (displasia como precursor) |
| 07.023 | já existia — nº15 |
| 07.024 | descartada — duplicata de nº10 (BilIN-3) |
| 07.025 | descartada — duplicata de nº2, nº41 e nº40 (anticonceptivos → adenoma) |
| 07.026 | ENTROU — completar — HNF1-α, subtipo de mejor pronóstico (nº16/nº42 só cobram o de mayor e o inflamatorio); resumo: célula «Muy bajo (casi nulo)» acrescentada; ao fim do bloco + cópia idêntica no banco |
| 07.027 | ENTROU — completar — «mal encapsulada»; dado novo (nº3 cobra cicatriz/septos, não a cápsula); ao fim do bloco + cópia idêntica no banco |
| 07.028 | descartada — duplicata de nº3 e nº4 (HNF e HNR são os nódulos do hígado no cirrótico) |
| 07.029 | ENTROU — completar — HNF sin riesgo de transformación maligna; nº3 diagnostica, mas não cobra o risco; ao fim do bloco + cópia idêntica no banco |
| 07.030 | ENTROU (revisão do gerente) — citar — tipos de leucócitos do infiltrado septal da HNF; não contradiz o Robbins (que cita linfócitos) e o resumo já ensina «com algunos neutrófilos o eosinófilos»; nº3 só diagnostica a lesão; ao fim do bloco + cópia idêntica no banco |
| 07.031 | ENTROU (revisão do gerente) — completar — glucógeno variável nos hepatocitos da HNF; não contradiz o Robbins (hepatocitos de aspecto normal); resumo ensina; nenhuma questão do bloco cobra a citologia da HNF |
| 07.032 | ENTROU (revisão do gerente) — citar — localização periductal do infiltrado linfocítico da HNF; compatível com o Robbins (infiltrado nos tabiques, conductillos proliferados); o resumo diz «más frecuentes alrededor de los conductos biliares»; dado distinto da 07.030 (tipo de célula × localização) |
| 07.033 | descartada — duplicata de nº4 (a resposta correcta de nº4 já inclui hipertensión portal sin fibrosis) |
| 07.034 | descartada — ⚠ PENDÊNCIA JOSÉ: a fonte pede VIH e LES; Robbins cita trasplante, vasculitis e VIH. O resumo atual diz «VIH y LES»; conferir gabarito antes de cobrar |
| 07.035 | ENTROU (revisão do gerente) — completar — hemangioma habitualmente solitário (pode ser múltiplo); sem contradição com o Robbins; resumo ensina; as nº15/17/19 não cobram o número de lesões |
| 07.036 | descartada — duplicata de nº34 (subcapsular) |
| 07.037 | descartada — duplicata de nº34 (subcapsular) |
| 07.038 | descartada — ⚠ PENDÊNCIA JOSÉ: «TC con contraste = estudio de elección» é discutível (a RM com contraste é considerada igual ou superior, a ecografia costuma ser o primeiro exame); o resumo só diz «en la TC con contraste se ve una masa hipodensa» e não ensina o relleno centrípeto. Não entra enquanto o gabarito possa ter duas respostas defensáveis |
| 07.039 | descartada — duplicata de nº34 (canales cavernosos con tabiques) |
| 07.040 | descartada — duplicata de nº36 e nº38 (esclerosis, hialinización, calcificación; trombos organizados na explicação de nº36) |
| 07.041 | descartada — duplicata de nº41 (esteroides anabolizantes) |
| 07.042 | descartada — duplicata de nº2 (rotura con hemorragia intraabdominal) |
| 07.043 | descartada — ✖ PENDÊNCIA JOSÉ: a fonte responde «inflamatorio» como subtipo de menor riesgo, mas Robbins diz HNF1-α (casi nulo) e o inflamatorio tem riesgo bajo pero existente; contradiz 07.026/07.081/07.088. Não entra |
| 07.044 | descartada — duplicata de nº16 e nº42 (os três subtipos) |
| 07.045 | descartada — cor pálida do adenoma: não diferencia (a HNF também é clara) e já está no resumo |
| 07.046 | ENTROU (revisão do gerente) — citar — mecanismo da necrosis hemorrágica do adenoma (crece más que su irrigación); sem contradição com o Robbins (rotura/hemorragia); resumo ensina; nº1 e nº21 pedem o diagnóstico, não o mecanismo |
| 07.047 | ENTROU (revisão do gerente) — completar — relação núcleo-citoplasma normal no adenoma; sem contradição com o Robbins; resumo ensina; a explicação traz a nuance (atipia focal possível, sobretudo no subtipo β-catenina) |
| 07.048 | ENTROU (revisão do gerente) — citar — mitoses muito raras no adenoma convencional; sem contradição com o Robbins; o resumo ensina; a explicação recorda que a baixa atividade mitótica não elimina o risco de rotura/malignização |
| 07.049 | descartada — duplicata semântica da 07.047 (a resposta da 07.047 já inclui «mínimas variações de tamaño celular y nuclear»); além disso «variabilidad mínima» choca em parte com a «atipia focal» do resumo e do Robbins |
| 07.050 | ENTROU (revisão do gerente) — citar — citoplasma eosinófilo ou claro no adenoma; sem contradição com o Robbins; resumo ensina; não duplica a citologia do CHC (nº39) |
| 07.051 | ENTROU — completar — hepatoblastoma, tumor maligno da primeira infância; nenhuma questão do bloco o cobrava; ao fim do bloco + cópia idêntica no banco |
| 07.052 | descartada — duplicata de nº11 (primarios × metástasis; metástasis más frecuentes) |
| 07.053 | descartada — metástasis múltiples: ensinado no resumo 7.1; a nova 07.055 cobre a morfologia diferencial |
| 07.054 | descartada — hepatomegalia por metástasis: ensinado no resumo 7.1; baixo valor discriminativo |
| 07.055 | ENTROU — completar — metástasis subcapsulares com depresión central = umbilicado (necrosis central); ao fim do bloco + cópia idêntica no banco |
| 07.056 | descartada — duplicata de a nova 07.055 (necrosis central → umbilicado) |
| 07.057 | ENTROU — completar — metástasis: FA sobe, sin hiperbilirrubinemia; ao fim do bloco + cópia idêntica no banco |
| 07.058 | ENTROU (revisão do gerente) — citar — transaminasas no muy elevadas en metástasis; sem contradição com o Robbins (função hepática preservada); a nº35 pergunta FA × bilirrubina e só cita as transaminasas na explicação, por isso a nova cobra uma variável distinta |
| 07.059 | descartada — duplicata de nº44 (cirrosis no es lesión premaligna; a explicação de nº44 já o diz) |
| 07.060 | ENTROU — citar — VHB e VHC como fatores de risco do CHC (nº5 cobra cirrose; nº6/nº37 só usam o VHB como contexto); ao fim do bloco + cópia idêntica no banco |
| 07.061 | descartada — Wilson «en menor grado»: dato menor; fatores principais cobertos pelas novas 07.060 e 07.062 |
| 07.062 | ENTROU — citar — obesidad, diabetes y esteatosis no alcohólica (síndrome metabólico); nenhuma questão do bloco o cobrava; ao fim do bloco + cópia idêntica no banco |
| 07.063 | ENTROU (revisão do gerente) — completar — IL-6 como mediador dos ciclos de muerte-regeneración; a nº18 pede o mecanismo (ciclos → mutaciones) e traz IL-6 apenas dentro da alternativa correta; o resumo ensina IL-6; sem contradição com a literatura |
| 07.064 | descartada — duplicata de nº37 (mutaciones en hepatocitos que se regeneran) |
| 07.065 | descartada — duplicata de nº16 (β-catenina = mayor riesgo / precursor del CHC) |
| 07.066 | descartada — duplicata de nº44 e nº35 (nódulo displásico de alto grado) |
| 07.067 | ENTROU (revisão do gerente) — completar — CHC blanco por estroma fibroso/desmoplásico; o resumo ensina «blanco con abundante estroma»; a explicação usa «suele» e lembra amarillo/verde, sem alegar que o estroma abundante seja regra do CHC clássico (no Robbins é típico do fibrolamelar) |
| 07.068 | ENTROU (revisão do gerente) — citar — CHC amarillo por cambio graso; o resumo ensina; Robbins descreve o CHC como pálido/abigarrado, sem contradição; não duplica a 07.067 (outra cor, outro mecanismo) |
| 07.069 | descartada — nódulos satélite: ensinado no resumo e citado na explicação da nova 07.070 |
| 07.070 | ENTROU — citar — pulmón, sítio mais frecuente de metástasis a distancia del CHC; ao fim do bloco + cópia idêntica no banco |
| 07.071 | descartada — padrão pseudoglandular: detalhe de arquitetura; coberto pelo resumo e pela citologia da nova 07.072 |
| 07.072 | ENTROU — citar — 3 hallazgos citológicos do CHC (núcleos agrandados, nucléolos, citoplasma eosinófilo); ao fim do bloco + cópia idêntica no banco |
| 07.073 | descartada — duplicata de nº10 (BilIN-3) |
| 07.074 | descartada — duplicata de nº9 (localización de Klatskin) |
| 07.075 | ENTROU — completar — desmoplasia no colangiocarcinoma (nº8/nº9/nº10 não a cobram); ao fim do bloco + cópia idêntica no banco |
| 07.076 | ENTROU — citar — invasión linfovascular y perineural no colangiocarcinoma; ao fim do bloco + cópia idêntica no banco |
| 07.077 | já existia — nº31 |
| 07.078 | já existia — nº34 |
| 07.079 | já existia — nº35 |
| 07.080 | já existia — nº39 |
| 07.081 | já existia — nº42 |
| 07.082 | descartada — duplicata de nº31, nº43 e nº17 (célula estrellada → colágeno) |
| 07.083 | descartada — duplicata de nº26 e nº27 (Child-Pugh) |
| 07.084 | descartada — duplicata de nº37 (inflamación crónica → regeneración → mutaciones) |
| 07.085 | já existia — nº48 |
| 07.086 | descartada — duplicata de nº2 e nº41 (anticonceptivos orales → adenoma) |
| 07.087 | descartada — duplicata de nº3 (HNF: cicatriz central, sin anticonceptivos) |
| 07.088 | descartada — duplicata de nº42 (adenoma inflamatorio y esteatosis no alcohólica) |
| 07.089 | já existia — nº20 |
| 07.090 | descartada — duplicata de nº16 (β-catenina = mayor riesgo) |
| 07.091 | já existia — nº46 |
| 07.092 | descartada — duplicata de nº6 (AFP en CHC con HBsAg) |
| 07.093 | descartada — duplicata de nº26 e nº27 (Child-Pugh: protrombina) |
| 07.094 | descartada — duplicata de nº18 (cirrosis: puentes fibrosos + nódulos) |
| 07.095 | descartada — duplicata de nº3 (HNF) |
| 07.096 | já existia — nº2 |
| 07.097 | já existia — nº1 (complementar do site; sai do bloco, fica no banco) |
| 07.098 | descartada — duplicata de nº3 (HNF: cicatriz central) |
| 07.099 | já existia — nº4 (complementar; sai do bloco, fica no banco) |
| 07.100 | já existia — nº5 (complementar; sai do bloco, fica no banco) |
| 07.101 | descartada — duplicata de nº6 (AFP: apoya, pero normal no excluye) |
| 07.102 | já existia — nº7 (complementar; sai do bloco, fica no banco) |
| 07.103 | já existia — nº8 (complementar; sai do bloco, fica no banco) |
| 07.104 | já existia — nº9 (complementar; sai do bloco, fica no banco) |
| 07.105 | já existia — nº11 (complementar; sai do bloco, fica no banco) |
| 07.106 | já existia — nº12 (complementar; sai do bloco, fica no banco) |
| 07.107 | descartada — duplicata de nº3 e nº4 (mecanismo de flujo vascular de HNF e HNR; explicação na tabela do resumo) |
| 07.108 | descartada — duplicata de nº3 (HNF: cicatriz estrellada) |
| 07.109 | descartada — duplicata de a nova 07.029 (HNF benigna, mitosis rarísimas) |
| 07.110 | descartada — duplicata de nº4 (HNR: nódulos sin fibrosis) |
| 07.111 | descartada — duplicata de nº1 (hemangioma, tumor benigno más frecuente) |
| 07.112 | descartada — MC do site (sem origem em prova); ensinado no resumo (tabela e síntese: se confunde con metástasis); sem questão própria |
| 07.113 | descartada — duplicata de nº36 e nº38 (esclerosis del hemangioma) |
| 07.114 | descartada — duplicata de nº2 e nº41 (anticonceptivos orales) |
| 07.115 | descartada — duplicata de nº16 (β-catenina) |
| 07.116 | descartada — ⚠ PENDÊNCIA JOSÉ: «mayoría >10 cm» contradiz as próprias 07.011/07.086 (adenomas de 6–7 cm) e o resumo traz a mesma afirmação; conferir com o Robbins antes de cobrar |
| 07.117 | descartada — duplicata de nº13 (adenoma sin tríadas portales ni patrón lobulillar) |
| 07.118 | descartada — MC do site sem origem em prova; pigmentos do adenoma ensinados no resumo; baixo valor |
| 07.119 | descartada — duplicata de nº5 e nº11 (hepatocito = origen del CHC) |
| 07.120 | descartada — duplicata de nº11 (metástasis más frecuentes que los primarios) |
| 07.121 | descartada — duplicata de a nova 07.055 (umbilicado) |
| 07.122 | descartada — duplicata de a nova 07.057 (fosfatasa alcalina × bilirrubina) |
| 07.123 | descartada — MC do site sem origem em prova; demografia do CHC ensinada no resumo (nº6 cobre o quadro típico) |
| 07.124 | descartada — MC do site sem origem em prova; aflatoxina ensinada no resumo 8.1 e na explicação de nº5 |
| 07.125 | descartada — duplicata de nº15 (p53 e β-catenina) |
| 07.126 | descartada — duplicata de nº35 (nódulos displásicos de alto grado) |
| 07.127 | descartada — MC do site sem origem em prova; padrões macroscópicos ensinados no resumo 8.3 |
| 07.128 | descartada — duplicata de nº6 (AFP en el CHC avanzado) |
| 07.129 | descartada — MC do site sem origem em prova; trabéculas engrossadas ensinadas no resumo 8.3 |
| 07.130 | descartada — duplicata de nº8 (Clonorchis/Opisthorchis entre los parásitos) |
| 07.131 | descartada — duplicata de nº9 (Klatskin, localización perihiliar; 50–60 % está en el resumo) |
| 07.132 | já existia — nº6 |
| 07.133 | já existia — nº10 |
| 07.134 | já existia — nº17 |
| 07.135 | já existia — nº18 |
| 07.136 | já existia — nº36 |
| 07.137 | já existia — nº37 |
| 07.138 | já existia — nº40 (enunciado neutralizado: sem «prueba/cátedra»; ponte `data-guard-previous-stem-sha1`) |

## Pendências e ressalvas para José
- ✖ **07.043**: a fonte responde «adenoma inflamatorio» como o de menor risco de malignização; contradiz o Robbins (HNF1-α, casi nulo) e as próprias 07.026/07.081/07.088. **Não entrou**; gabarito a decidir só se José quiser cobrá-la.
- ⚠ **07.034** (HNR associada a VIH e LES × Robbins: trasplante, vasculitis e VIH): o resumo atual diz «VIH y LES»; conferir a literatura antes de cobrar.
- ⚠ **07.116** («la mayoría de los adenomas mide >10 cm»): contradiz as 07.011/07.086 (6–7 cm); o resumo atual traz a mesma afirmação («la mayoría son solitarias y de más de 10 cm»). Sugiro José conferir com o Robbins.
- ⚠ 07.003, 07.020, 07.022 (já existentes) e 07.030–07.032, 07.035, 07.038, 07.046–07.050, 07.058, 07.063, 07.067, 07.068 (dados da cátedra sem apoio no Robbins) estão explicados na tabela; nenhuma entrou.
- 98 das 138 questões da fonte são MC do site (sem origem em prova); as não duplicadas não entram como «Basada en preguntas de examen» para não rotular como prova o que não é.
- Não executei testes de navegador neste ambiente; verifiquei por contagem/script (itens, `<div>`, bloco × banco, `ordem.py verificar`) e pelo Guard local (ver comentário da PR).

## Revisão pedida pelo gerente (Claude 1) — dados «da cátedra» sem apoio explícito no Robbins

Critério aplicado (8-A.1-B: ciência → fidelidade à cátedra → forma de cobrança): «não consta no Robbins» não basta para descartar quando o dado não contradiz a literatura. As 14 questões foram reavaliadas: **12 entraram** (07.030, 031, 032, 035, 046, 047, 048, 050, 058, 063, 067, 068) e **2 ficaram fora** (07.049 duplicata da 07.047; 07.038 pendência). O resumo já ensinava todos os dados que entraram, então não houve alteração de resumo nesta rodada. Gabarito: todas abertas (completar/citar), sem padrão de letra a corrigir.

Contagens após a revisão: bloco 07 = 53 (todas de prova); banco bloco 07 = 72; banco total 348 (301 basadas + 47 variantes); `<div>` 3294/3294.

⚠ **Nova pendência para José — 07.038:** «TC com contraste como estudo de escolha do hemangioma». Convém decidir se a pergunta pode ser cobrada como «TC ou RM com contraste (realce nodular periférico com preenchimento centrípeto)».
