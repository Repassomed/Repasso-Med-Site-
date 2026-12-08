# AP II · Tema 02 Esôfago — relatório 02.NNN → decisão (#921)

**Status:** TAREFA CONCLUÍDA (Claude 4), sujeita à auditoria. PR empilhada sobre a #923 (tema 01, mesmo arquivo).

Fonte: `coordination/source-packs/ap2-questoes-exame-pdf-2026-12-07.md`, seção «## 02 Esôfago» (67 questões 02.001–02.067). Arquivo alterado: `anatomia-patologica-ii.html` (blocos `ap2b02q` e `bancoap2`, «Bloque 02 · Esófago»). «nº» = ordem da pergunta no bloco 02 antes desta PR (33 perguntas).

## Contagens
| | antes | depois |
|---|---|---|
| Bloco 02 (perguntas) | 33 (25 de prova + 8 complementares/variantes) | **37, todas «Basada en preguntas de examen»** |
| Banco geral, bloco 02 («(N preguntas)») | 33 | **39** (as 2 complementares retiradas do bloco ficam aqui) |
| Total da matéria (banco) | 270 | **276** |
| Basadas en examen (declarado) | 211 | **223** (+6 novas +6 reclassificadas) |
| Variantes/complementares (declarado) | 59 | **53** |
| Verdadero/falso (declarado) | 10 | 10 (a V/F do Barrett fica só no banco) |
| `quiz-item` no arquivo | 538 | **548** |

Resumo das 67: **6 entram** (ao fim do bloco, + cópia no banco), **9 trocam o formato** no mesmo lugar (MC → completar/citar/resposta curta, com ponte `data-guard-previous-stem-sha1`), **21 já existiam** (6 delas eram «complementares» e passam a rótulo de prova) e **31 descartadas** por duplicata ou MC equivalente.

## Complementares do bloco (decisão 3: bloco com ≥10 de prova → retirar todas)
- Retiradas do bloco, **mantidas no banco geral**: nº18 «Variante: síntoma más precoz benigno × maligno» e nº19 V/F «Barrett = carcinoma in situ».
- As outras 6 «complementares» (nº6, 7, 8, 10, 13, 17) são as 02.061, .062, .063, .065, .066, .067 da fonte: deixam de ser complementares e passam a «Basada en preguntas de examen» (mesmo precedente da 01.069).

## Ensino acrescentado ao resumo do bloco (8-A.2), sem tocar ids/âncoras
- Barrett: a biópsia se toma no esôfago distal, por cima da unión gastroesofágica, com confirmação de células caliciformes (02.011).
- Epidermoide: HPV com papel não esclarecido no esôfago, citado em regiões de alto risco; HPV-16 pesa mais no orofaríngeo (02.019 ⚠).
- Os demais pontos cobrados já estavam no resumo (acalasia/Chagas, herpes × CMV, ERGE, Barrett, adeno × epidermoide, imuno-histoquímica, cirrose → várices).

## Tabela 02.NNN → decisão
| Fonte | Decisão / destino |
|---|---|
| 02.001 | ENTROU (resposta curta, Chagas → perda de células ganglionares); não substitui nº1 (acalasia primária) nem nº2 (distinção clínico-epidemiológica) |
| 02.002 | substitui formato → resposta curta «rotura de várices» (substitui MC nº27, hemorragia por várices) |
| 02.003 | descartada: duplicata de nº26 (CMV, MC já cobre agente + biópsia da base da úlcera); 02.057 |
| 02.004 | já existia (nº24, citar duas tinciones para Candida) |
| 02.005 | ENTROU (resposta curta: inclusões intranucleares eosinófilas; direção inversa à nº23, que dá a histologia e pergunta o agente) |
| 02.006 | descartada: duplicata de nº5 (eosinófilos e neutrófilos na esofagitis por reflujo) e da tríade ensinada no resumo |
| 02.007 | já existia (nº20, complicaciones da ERGE) |
| 02.008 | já existia (nº29, manifestaciones clínicas da ERGE) |
| 02.009 | substitui formato → completar «metaplasia intestinal» (substitui MC nº30, micro de Barrett) |
| 02.010 | substitui formato → citar macro+micro de Barrett (substitui MC nº31, macro de Barrett) |
| 02.011 | ENTROU (completar: biópsia no tercio distal, por encima de la UGE); ensino acrescentado ao resumo |
| 02.012 | ENTROU (citar 2 hallazgos micro do adenocarcinoma: glándulas + mucina) |
| 02.013 | já existia (nº15, completar «displasia» escamosa) |
| 02.014 | descartada: duplicata de nº12 (epidermoide: alcohol/tabaco, tercio medio) e nº11 |
| 02.015 | descartada: duplicata de nº11 (adenocarcinoma distal sobre Barrett/reflujo) e nº12 |
| 02.016 | descartada: duplicata de nº12 (epidermoide = tercio medio) |
| 02.017 | descartada: duplicata de nº11/nº12 (adenocarcinoma = tercio distal) |
| 02.018 | descartada: duplicata de 02.025 (perlas de queratina entram como resposta de 02.025, que substitui a MC nº14) |
| 02.019 | ENTROU ⚠ (resposta registrada: VPH; ressalva Robbins explicada na resposta); ensino acrescentado ao resumo (HPV com papel não aclarado no esôfago) |
| 02.020 | substitui formato → resposta curta «hernia hiatal» (substitui MC nº22) |
| 02.021 | substitui formato → resposta curta «vómitos/arcadas» (substitui MC nº28, Mallory-Weiss) |
| 02.022 | ENTROU (resposta curta: cirrosis/hipertensión portal → várices) |
| 02.023 | substitui formato → citar clasificación do Barrett por longitud (substitui MC nº21) |
| 02.024 | substitui formato → citar 2 hallazgos macro do epidermoide (substitui MC nº25) |
| 02.025 | substitui formato → citar 2 hallazgos micro do epidermoide (substitui MC nº14, diferenciação) |
| 02.026 | substitui formato → resposta curta «inmunohistoquímica» (substitui MC nº33) |
| 02.027 | descartada: duplicata de nº1 / 02.001 (Chagas → perda de células ganglionares) |
| 02.028 | descartada: duplicata de nº1 (acalasia → pérdida de ganglionares) |
| 02.029 | descartada: MC equivalente de 02.002 (nº27 substituída) e nº7 |
| 02.030 | descartada: MC equivalente de 02.002 (era a nº27, substituída; mesmo caso clínico) |
| 02.031 | descartada: duplicata de nº28 (agora 02.021) e 02.032; mesmo caso clínico (localização = unión gastroesofágica já ensinada) |
| 02.032 | descartada: MC equivalente de 02.021 (era a nº28, substituída) |
| 02.033 | descartada: MC equivalente de 02.021 (Mallory-Weiss ↔ vómitos) |
| 02.034 | descartada: duplicata de nº4 (mecanismos da ERGE) e nº22/02.020 |
| 02.035 | descartada: duplicata de nº4 (relaxações do EEI, mecanismo da ERGE) |
| 02.036 | descartada: MC equivalente de 02.020 (hernia hiatal) |
| 02.037 | descartada: duplicata de nº5 (biópsia de refluxo: hiperplasia basal, papilas, neutrófilos/eosinófilos) |
| 02.038 | descartada: duplicata de nº5 |
| 02.039 | descartada: MC equivalente de 02.009/02.010 (micro de Barrett; nº30 substituída) |
| 02.040 | descartada: duplicata de nº9 (fatores associados a displasia no Barrett, segmento largo) |
| 02.041 | descartada: duplicata de nº32 (metástasis ganglionares = mau prognóstico) |
| 02.042 | descartada: duplicata de nº32 |
| 02.043 | já existia (nº1, mecanismo da acalasia; alternativas levemente diferentes, mesma correta) |
| 02.044 | já existia (nº2) |
| 02.045 | já existia (nº3) |
| 02.046 | já existia (nº4) |
| 02.047 | já existia (nº5) |
| 02.048 | já existia (nº9) |
| 02.049 | já existia (nº11) |
| 02.050 | já existia (nº12) |
| 02.051 | descartada: MC equivalente de 02.025 (nº14 substituída) |
| 02.052 | já existia (nº16, ganglios mediastínicos) |
| 02.053 | descartada: MC equivalente de 02.023 (nº21 substituída) |
| 02.054 | descartada: MC equivalente de 02.020 (nº22 substituída) |
| 02.055 | já existia (nº23, VHS por biópsia do borde) |
| 02.056 | descartada: MC equivalente de 02.024 (nº25 substituída) |
| 02.057 | já existia (nº26, CMV / base da úlcera) |
| 02.058 | descartada: MC equivalente de 02.009 (nº30 substituída) |
| 02.059 | descartada: MC equivalente de 02.010 (nº31 substituída) |
| 02.060 | descartada: MC equivalente de 02.026 (nº33 substituída) |
| 02.061 | já existia como «complementar» (nº6): reclassificada como prova |
| 02.062 | já existia como «complementar» (nº7): reclassificada como prova |
| 02.063 | já existia como «complementar» (nº8): reclassificada como prova |
| 02.064 | descartada: duplicata de nº9 (fatores de displasia/progressão no Barrett) e nº10 |
| 02.065 | já existia como «complementar» (nº10): reclassificada como prova |
| 02.066 | já existia como «complementar» (nº13): reclassificada como prova |
| 02.067 | já existia como «complementar» (nº17): reclassificada como prova |

## Pontos para auditoria
- **Guard local** (base = branch da #923): ver resultado no comentário da PR.
- **⚠ 02.019** (VPH): resposta registrada = VPH; a explicação traz a ressalva de Robbins (papel não aclarado no esôfago; alcohol/tabaco são os fatores principais).
- Nenhuma questão com alternativa «[no recuperada]» foi inserida; não houve reconstrução de alternativas. As 6 novas são de formato curto/completar/citar (sem alternativas).
- Não rodei teste em navegador; só validação estrutural (divs/tags equilibrados, contagens) e o Guard local.
- Nenhuma menção a padrão de prova no texto do aluno (8-A.2-B).
- Decisões de julgamento que o auditor pode querer rever: 02.003 (descartada: a MC nº26 cobre agente + local da biópsia) e 02.014–02.017 (descartadas como duplicatas do quadro comparativo nº11/nº12).
