# AP II · Tema 06 Pólipos/CCR — relatório 06.NNN → decisão (#921)

**Status:** TAREFA CONCLUÍDA (Claude 4), sujeita à auditoria. Base `main` (temas 01–05 mesclados).

Fonte: `coordination/source-packs/ap2-questoes-exame-pdf-2026-12-07.md`, seção «## 06 Pólipos/CCR» (50 questões 06.001–06.050). Arquivo alterado: `anatomia-patologica-ii.html` (blocos `ap2b06` resumo, `ap2b06q` e `bancoap2`, «Bloque 06 · Pólipos y adenocarcinoma colorrectal»). «nº» = ordem da pergunta no bloco 06 antes desta PR (30 perguntas).

## Contagens
| | antes | depois |
|---|---|---|
| Bloco 06 (perguntas) | 30 (27 de prova + 3 complementares) | **31, todas «Basada en preguntas de examen»** |
| Banco geral, bloco 06 («(N preguntas)») | 30 | **33** (as 2 complementares retiradas do bloco ficam aqui) |
| Total da matéria (banco, declarado) | 321 | **324** |
| Basadas en examen (declarado) | 273 | **277** (+3 novas +1 reclassificada) |
| Variantes/complementares (declarado) | 48 | **47** |
| Verdadero/falso (declarado) | 10 | 10 (inalterado) |
| Verificação | Contado no HTML: bloco 31 (31 oficial, 0 variante); banco bloco 06 = 33; banco total = 324 com 277 oficial e 47 variante. `<div>` abertos = fechados (3239/3239). Bloco × banco: as 3 novas são idênticas nos dois; nº14 e nº15 só no banco. | |

Resumo das 50: **3 entram** (todas completar/citar; ao fim do bloco + cópia idêntica no banco), **0 trocas de formato**, **31 já existiam** (a 06.049 = nº12, antes «complementar», passa a «Basada en preguntas de examen») e **16 descartadas** por duplicata (1 delas com ressalva, ver pontos).

## Complementares do bloco (decisão 6: ≥10 de prova → retirar todas)
- nº14 «Variante: adenoma con displasia de alto grado sin invasión» e nº15 «V/F: KRAS primer evento»: **retiradas do bloco, mantidas no banco geral**.
- nº12 (desmoplasia = 06.049) deixa de ser complementar e passa a «Basada en preguntas de examen», no mesmo lugar e com a mesma alternativa correta (precedente 03.063, 04.076, 05.085).
- Reordenação no bloco 06 do banco: apenas a ordem dos itens (variantes antes das de prova, regra de `ordem.py`); conferido com `ordem.py verificar` (fora dos quiz-items byte a byte idêntico). Ao rodar a ferramenta no arquivo inteiro ela também moveu grupos pré-existentes dos blocos 01 e 05 do banco: **desfeito**, fora do escopo.

## Ajustes de texto de aluno (decisão 5)
Frases tipo «cátedra» neutralizadas no bloco e na cópia do banco, sem mudar nenhuma alternativa correta:
- tabela do resumo: «(formulación de la cátedra, válida para…)» → «(válido para…)»;
- explicação «Citá el riesgo… hiperplásico»: «es la formulación de la cátedra… la propia cátedra pide diferenciarlo» → «vale para el hiperplásico típico… hay que diferenciarlo»;
- explicação da dieta: «Según el material de la cátedra» → «Según la epidemiología del cáncer de colon»;
- explicação Peutz-Jeghers (edad media): «el dato que informa el material de la cátedra» → «La edad media de presentación es de 11 años»;
- «no hay displasia en el enunciado» → «en el caso».
Resíduo não alterado: marcador estrutural «PARCIAL 2» no cabeçalho do bloco e o texto global do cabeçalho do banco («reconstruidas a partir de materiales y recordaciones de la cátedra», já apontado nos temas 04 e 05).

## Ensino acrescentado ao resumo (8-A.2)
Um só ajuste, sem tocar ids/âncoras/grifos/notas/traços: na lista de adenomas, «Tubular — … es el adenoma **más frecuente** y suele ser pequeño y pediculado» (necessário para a 06.013). PAF ≥100 pólipos/100%/<30 años (06.021) e receptor tipo II do TGF-β (06.022) já estavam ensinados no resumo.

## Justificativa das que ENTRAM
- **06.013** — o resumo e as questões existentes nunca exigiam saber qual adenoma é o mais frequente (nº16 cobra «menor risco», nº27 «velloso»): dado novo.
- **06.021** — nº4 cobra diagnóstico/gene/colectomía em MC, mas nenhuma exige os números (≥100 pólipos, 100%, antes dos 30 anos): quem acerta nº4 pode errar estes.
- **06.022** — receptor tipo II do TGF-β só aparecia na explicação de nº6/nº13, nunca como o que se cobra. (A 2ª lacuna, estratificação, já é coberta por nº23; fica como parte da mesma questão da prova.)
Respostas conferidas com o Robbins (9ª ed., ✔ na fonte). Enunciados 06.021 e 06.022 reescritos em castelhano simples a partir da fonte com lacunas truncadas («especificar…»): redação **reconstruída**, conteúdo avaliativo idêntico.

## Tabela 06.NNN → decisão
| Fonte | Decisão / destino |
|---|---|
| 06.001 | já existia — nº22 (tipos de pólipos não neoplásicos) |
| 06.002 | descartada — duplicata de nº8 (tamanho = característica que mais se correlaciona; quem acerta a MC sabe o completar) |
| 06.003 | já existia — nº21 (dieta) |
| 06.004 | já existia — nº24 (idade média 11 anos e intestino delgado) |
| 06.005 | já existia — nº25 (arborização de músculo liso) |
| 06.006 | já existia — nº26 (glândulas císticas com mucina no juvenil) |
| 06.007 | já existia — nº27 (⚠ da fonte: o 75% é critério OMS, não Robbins; o texto de nº27 já o diz como critério) |
| 06.008 | descartada — duplicata de nº4 e nº6 (gene APC na PAF) |
| 06.009 | já existia — nº17 (critérios de Peutz-Jeghers) |
| 06.010 | já existia — nº27 (velloso) |
| 06.011 | já existia — nº18 (hiperplásico: risco e localização) |
| 06.012 | já existia — nº19 (aspecto serrado do hiperplásico) |
| 06.013 | ENTROU — citar: adenoma tubular, o mais frequente; ensino mínimo no resumo |
| 06.014 | já existia — nº7 (fatores prognósticos) |
| 06.015 | descartada — duplicata de nº26 e nº1 (pólipo juvenil/glândulas císticas). ⚠ a fonte mistura a resposta da 06.014 no texto |
| 06.016 | já existia — nº23 (hallazgos do adenoma) |
| 06.017 | já existia — nº28 (genes de reparação) |
| 06.018 | descartada — duplicata de nº25, nº26 e nº2 (PJ × juvenil já exigidos separadamente) |
| 06.019 | descartada — duplicata de nº6 (APC/β-catenina) e nº13 (MSI/reparação) |
| 06.020 | descartada — duplicata de nº3, nº10 e nº29 (hiperplásico × sésil serrado) |
| 06.021 | ENTROU — completar: 100 pólipos · 100% · 30 años |
| 06.022 | ENTROU — completar: TGF-β · estratificación |
| 06.023 | descartada — duplicata de nº9 (quem sabe que o reto drena para a cava sabe que o resto vai à porta) |
| 06.024 | descartada — duplicata de nº4 e nº6 (APC) |
| 06.025 | descartada — duplicata de nº28 e nº13 (SSA → falha de reparação) |
| 06.026 | descartada — duplicata de nº1 e nº26 (pólipo juvenil) |
| 06.027 | descartada — duplicata de nº29 (= 06.048, sésil serrado de maior risco) |
| 06.028 | descartada ⚠ — duplicata de nº11 + nº6 + nº13. Ligar «anular de colon izquierdo» a «APC» é associação de frequência, não regra (o próprio resumo diz que a localização orienta mas não define); inserir ensinaria uma regra rígida. Distratores da fonte (HPV 16, KIT) também fracos |
| 06.029 | descartada — duplicata de nº25 e nº2 (arborização = Peutz-Jeghers) |
| 06.030 | já existia — nº30 |
| 06.031 | descartada — duplicata de nº4 (centenas de adenomas → APC) |
| 06.032 | descartada — duplicata de nº21 (dieta) |
| 06.033 | já existia — nº1 |
| 06.034 | já existia — nº2 |
| 06.035 | já existia — nº3 |
| 06.036 | já existia — nº4 |
| 06.037 | já existia — nº5 |
| 06.038 | já existia — nº6 |
| 06.039 | já existia — nº7 |
| 06.040 | já existia — nº8 |
| 06.041 | já existia — nº9 |
| 06.042 | já existia — nº10 |
| 06.043 | já existia — nº11 |
| 06.044 | já existia — nº13 |
| 06.045 | já existia — nº16 |
| 06.046 | já existia — nº20 |
| 06.047 | já existia — nº21 |
| 06.048 | já existia — nº29 |
| 06.049 | já existia — nº12 (desmoplasia; era «complementar», passa a «Basada en preguntas de examen») |
| 06.050 | descartada — duplicata de nº4 (>100 adenomas → APC) |

## Pendências e ressalvas para José
- Nenhuma pendência de gabarito: nenhuma questão da fonte contradiz outra ou o Robbins sem ressalva.
- ⚠ 06.007 (75% é critério OMS), 06.015 (resposta misturada na fonte) e 06.028 (descartada) estão explicadas acima.
- Gabarito sem padrão (8-A.7): as 3 novas são abertas (sem letra); nenhuma alternativa de MC foi criada ou alterada.
- Não executei o Guard nem testes de navegador neste ambiente; verifiquei por contagem/script (itens, `<div>`, bloco × banco, `ordem.py verificar`).
