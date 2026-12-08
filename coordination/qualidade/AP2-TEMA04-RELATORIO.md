# AP II · Tema 04 Tumores gástricos — relatório 04.NNN → decisão (#921)

**Status:** TAREFA CONCLUÍDA (Claude 4), sujeita à auditoria. PR empilhada sobre a #928 (tema 03) ← #925 (tema 02) ← #923 (tema 01); mesmo arquivo.

Fonte: `coordination/source-packs/ap2-questoes-exame-pdf-2026-12-07.md`, seção «## 04 Tumores gástricos» (105 questões 04.001–04.105). Arquivo alterado: `anatomia-patologica-ii.html` (blocos `ap2b04q` e `bancoap2`, «Bloque 04 · Tumores gástricos»). «nº» = ordem da pergunta no bloco 04 antes desta PR (34 perguntas).

## Correção pós-auditoria (#929, achado P1 do Codex)
Quatro questões que entraram foram retiradas por serem duplicatas semânticas de questões já existentes no bloco (8-A.1/8-A.1-B): 04.003, 04.004, 04.005 e 04.030 (bloco e banco; as existentes ficam como canônicas, sem alteração). Contagens abaixo já corrigidas (29→25 novas).

## 2ª correção pós-auditoria (#929, 2º achado P1 do Codex)
Retiradas do bloco e do banco (8-A.1/8-A.1-B; as existentes ficam como canônicas): **04.031** (Lauren: duplicata das abertas nº24 e nº21), **04.021** (E-cadherina: nº2), **04.024** (lesiones linfoepiteliales: nº5) e **04.056** (precursoras: nº25 + nº8).

Revisão das outras novas, mantidas por acrescentarem conhecimento que nenhuma existente exige: 04.033 (inclui «>90%», ausente no bloco; as outras lacunas repetem fatos mas a questão é a única que pede «>90%»), 04.035 (EBV), 04.039 (posição do núcleo), 04.040 ⚠ (IHQ de E-cadherina: técnica diagnóstica), 04.042 ⚠, 04.043, 04.044 ⚠, 04.046 (localização do carcinoide), 04.047 (láminas/rosetas além de nidos/trabéculas), 04.049 (camada muscular propia), 04.050 (metástases do GIST), 04.054 ⚠ (cor das vacuolas) e as 9 MC descritivas (04.085, 04.086, 04.091, 04.092, 04.094, 04.095, 04.099, 04.101, 04.105: cada uma cobra um dado não exigido por outra questão).

Contagens após esta correção: bloco 04 = **54**; banco, bloco 04 = **55**; banco geral = **307**; basadas en examen = **257**; variantes = 50; `quiz-item` no arquivo = **607**. Resumo das 105: **21 entram, 32 já existiam, 52 descartadas**. Pendências 04.041 e 04.104 seguem com José.

## Contagens (valores da 1ª correção; ver a seção acima para os atuais)
| | antes | depois |
|---|---|---|
| Bloco 04 (perguntas) | 34 (31 de prova + 3 complementares) | **58, todas «Basada en preguntas de examen»** |
| Banco geral, bloco 04 («(N preguntas)») | 34 | **59** (a complementar retirada do bloco fica aqui) |
| Total da matéria (banco, declarado) | 286 | **311** |
| Basadas en examen (declarado) | 234 | **261** (+25 novas +2 reclassificadas) |
| Variantes/complementares (declarado) | 52 | **50** |
| Verdadero/falso (declarado) | 10 | 10 |
| `quiz-item` no arquivo | 566 | **615** (+25 bloco, +25 banco, −1 retirada do bloco) |

Resumo das 105: **25 entram** (16 completar/citar/resposta curta + 9 MC; ao fim do bloco + cópia idêntica no banco), **0 trocas de formato** (as MC do site já são MC de prova na fonte; nenhuma MC do site foi substituída), **32 já existiam** (2 eram «complementares» e passam a rótulo de prova) e **48 descartadas** por duplicata (2 delas, 04.041 e 04.104, por ambiguidade científica; ver pontos).

## Complementares do bloco (decisão 3: ≥10 de prova → retirar todas)
- nº12 «Variante: lesiones linfoepiteliales + t(11;18) por FISH»: **retirada do bloco, mantida no banco geral**.
- nº9 (t(11;18), = 04.076) e nº11 (DOG1, = 04.077) deixam de ser complementares: são questões da fonte e passam a «Basada en preguntas de examen» (mesmo precedente da 03.063), no mesmo lugar e com a mesma alternativa correta.

## Ajustes de texto de aluno
- **Sem expor padrão de prova (8-A.2-B):** no resumo, «Según el material de la cátedra, las metástasis suelen…» → «Las metástasis suelen…»; no quadro «El error más frecuente…», «porque los distractores los intercambian» → «porque se parecen en la clínica y es fácil intercambiarlos»; na explicação da nº16 (GIST), «el origen que indica la cátedra» → «el origen correcto» (bloco e banco). Nenhuma alternativa correta mudou. Não havia frases tipo «La regla de examen…» no bloco 04.
- **Ensino acrescentado ao resumo (8-A.2),** sem tocar ids/âncoras/grifos/notas/traços: (1) carcinoide: cor amarillo/pardo, cuerpo y fondo, nidos/trabéculas/cordones/láminas, >40% no intestino delgado; (2) GIST: muscular propia, até ~30 cm, pico ~60 anos, metástasis a hígado y peritoneo; (3) MALT: linfomas ≈5% dos malignos gástricos e estômago = sítio extraganglionar mais frequente; (4) complemento após o de Lauren: antro/curvatura menor, úlcera maligna 2–4 cm (o tamanho sozinho não distingue), virus de Epstein-Barr (~10%, proximal, infiltrado linfocitário), pérdida de E-cadherina na IHQ e cor das vacuolas de mucina; (5) complemento de invasão local após o quadro dos epónimos.
- Resíduo pré-existente, **não alterado**: o texto geral do cabeçalho do banco diz «reconstruidas a partir de materiales y recordaciones de la cátedra»; é texto global do banco (fora do bloco 04). Sugiro à auditoria decidir.

## Tabela 04.NNN → decisão
| Fonte | Decisão / destino |
|---|---|
| 04.001 | descartada — duplicata de nº25 e nº8 (lesão precursora = displasia) |
| 04.002 | descartada — duplicata de nº1/04.079 (caso de adenocarcinoma intestinal, mesmo raciocínio) |
| 04.003 | descartada (auditoria #929/Codex P1) — duplicata semântica da nº «Citá dos características microscópicas…» (cromatina «sal y pimienta» + cromogranina/sinaptofisina já aceitas); quem acerta uma acerta a outra; a existente é a canônica (mais ampla, mesma forma de prova) |
| 04.004 | descartada (auditoria #929/Codex P1) — duplicata semântica da MC do GIST «características diagnósticas y pronósticas» (a opção correta já exige mutação de KIT) |
| 04.005 | descartada (auditoria #929/Codex P1) — duplicata semântica da mesma MC do GIST (marcador c-KIT) e da MC «marcador… KIT-negativos» |
| 04.006 | já existia — nº25 (citar 2 lesiones precursoras) |
| 04.007 | já existia — nº29 (Borrmann I) |
| 04.008 | descartada — duplicata de nº10 e nº15 (carcinoide ↔ gastritis atrófica autoinmunitaria) |
| 04.009 | já existia — nº27 (indicadores pronósticos) |
| 04.010 | já existia — nº28 (anillo de sello → difuso) |
| 04.011 | descartada — duplicata de nº32 (caso MALT; célula de origem) e nº26 |
| 04.012 | já existia — nº18 (factor pronóstico do carcinoide) |
| 04.013 | já existia — nº20 (linitis macro) |
| 04.014 | já existia — nº21 (linitis micro) |
| 04.015 | descartada — duplicata de nº32 (o mesmo caso inclui o fator de risco H. pylori) e nº5 |
| 04.016 | já existia — nº31 (Borrmann III) |
| 04.017 | descartada — duplicata de nº21 (micro do difuso: anillo de sello + desmoplasia) |
| 04.018 | já existia — nº19 (micro do carcinoide) |
| 04.019 | já existia — nº33 (GIST morfologia + célula de Cajal) |
| 04.020 | já existia — nº30 (Borrmann II) |
| 04.021 | descartada (2ª correção #929) — duplicata de nº2 (MC: perda de CDH1/E-cadherina no difuso); a E-cadherina volta a ser pedida em 04.033 e a IHQ em 04.040 |
| 04.022 | já existia — nº17 (MC célula neuroendocrina) |
| 04.023 | já existia — nº15 (patologias associadas ao carcinoide) |
| 04.024 | descartada (2ª correção #929) — duplicata de nº5 (MC MALT: lesiones linfoepiteliales como achado diagnóstico) |
| 04.025 | já existia — nº22 (patrões do GIST) |
| 04.026 | já existia — nº23 (fatores prognósticos do GIST) |
| 04.027 | já existia — nº24 (características do intestinal) |
| 04.028 | já existia — nº26 (MALT ← linfocito B zona marginal) |
| 04.029 | já existia — nº32 (caso MALT: dx + célula + fator de risco) |
| 04.030 | descartada (auditoria #929/Codex P1) — duplicata semântica da nº4 (Virchow/irlandés/Krukenberg/Blumer com localização; o nódulo da irmã Maria José aparece como distrator e na explicação) |
| 04.031 | descartada (2ª correção #929, P1 Codex) — duplicata de nº24 (abertas: intestinal = glândulas/crescimento expansivo) e nº21 (difuso = anillo de sello/sem glândulas); quem acerta as duas acerta a comparação |
| 04.032 | descartada — duplicata de nº22 (GIST: fusiformes e epitelioides) |
| 04.033 | ENTROU — completar (7 lacunas; enunciado reconstruído: ver pontos) |
| 04.034 | descartada — duplicata da nº4 (ganglio irlandés = axilar izquierdo) |
| 04.035 | ENTROU — citar: virus de Epstein-Barr |
| 04.036 | descartada — duplicata de nº24 e nº28 (os dois tipos de Lauren) |
| 04.037 | descartada — duplicata de nº24 e nº29 (macro do intestinal/Borrmann I) |
| 04.038 | descartada — duplicata de nº8 (sequência) e nº25 |
| 04.039 | ENTROU — resposta curta: núcleo periférico |
| 04.040 | ENTROU — ⚠ citar: perda de E-cadherina na IHQ |
| 04.041 | descartada ⚠ NÃO inserida: a resposta registrada («intestinal sobretudo linfática; difuso siembra peritoneal») contradiz o resumo do bloco (intestinal sobretudo hemática; difuso linfática/peritoneal), as MC 04.059/04.061 (que dão «linfática» como errada para o intestinal) e não consta em Robbins. Ver pontos para auditoria |
| 04.042 | ENTROU — ⚠ citar 3 órgãos invadidos |
| 04.043 | ENTROU — citar: linfomas extraganglionares → estômago |
| 04.044 | ENTROU — ⚠ citar: cuerpos de Russell |
| 04.045 | descartada — duplicata de nº15 (patologias associadas; a hiperplasia de células ECL já está no resumo) |
| 04.046 | ENTROU — citar: cuerpo y fondo |
| 04.047 | ENTROU — citar 3 patrões do carcinoide |
| 04.048 | descartada — duplicata de nº18 e resumo (carcinoides de yeyuno/íleon agressivos) |
| 04.049 | ENTROU — resposta curta: muscular propia |
| 04.050 | ENTROU — citar: GIST hígado y peritoneo |
| 04.051 | descartada — duplicata de nº22 |
| 04.052 | descartada — duplicata de nº23 (tamaño, índice mitótico e localización) |
| 04.053 | descartada — duplicata da nº4 |
| 04.054 | ENTROU — ⚠ citar: cor das vacuolas de mucina |
| 04.055 | descartada — duplicata de nº15 e nº10 (Zollinger-Ellison) |
| 04.056 | descartada (2ª correção #929) — duplicata de nº25 (precursoras: displasia/adenomas/metaplasia) e nº8 (cascata de Correa) |
| 04.057 | descartada — duplicata de nº25 e nº8 |
| 04.058 | já existia — nº34 (Lauren, difuso: úlcera infiltrante) |
| 04.059 | descartada — duplicata de nº24 (intestinal forma glándulas) |
| 04.060 | descartada — duplicata de nº16 |
| 04.061 | descartada — duplicata de nº24 e nº29 (massas fungoides = Borrmann I) |
| 04.062 | descartada — duplicata de nº21 (anillo de sello + desmoplasia) e nº20 |
| 04.063 | descartada — duplicata de nº24 (masas exofíticas ulceradas) |
| 04.064 | descartada — duplicata de nº2 e nº21 (linitis ↔ anillo de sello) |
| 04.065 | descartada — duplicata de nº32 |
| 04.066 | descartada — duplicata de nº16 (célula fusiforme CD117 → Cajal) e nº22 |
| 04.067 | descartada — duplicata de nº21/nº28 |
| 04.068 | já existia — nº3 (Borrmann INCORRECTA) |
| 04.069 | já existia — nº5 (MALT CORRECTA) |
| 04.070 | já existia — nº6 (GIST) |
| 04.071 | já existia — nº7 (carcinoide apêndice) |
| 04.072 | já existia — nº8 (sequência) |
| 04.073 | já existia — nº10 (carcinoide tipo I) |
| 04.074 | já existia — nº16 (célula de Cajal) |
| 04.075 | já existia — nº17 (célula neuroendocrina) |
| 04.076 | já existia — nº9 (t(11;18)); era «complementar» e passa a «Basada en preguntas de examen» |
| 04.077 | já existia — nº11 (DOG1); era «complementar» e passa a «Basada en preguntas de examen» |
| 04.078 | descartada — duplicata de nº27 (profundidade de invasão + metástasis) |
| 04.079 | já existia — nº1 (caso intestinal) |
| 04.080 | já existia — nº2 (linitis + CDH1) |
| 04.081 | já existia — nº4 (Virchow e outros) |
| 04.082 | descartada — duplicata de 04.033 (entrou: >90%) |
| 04.083 | descartada — duplicata da nº4 |
| 04.084 | descartada — duplicata de nº2 (CDH1/E-cadherina) |
| 04.085 | ENTROU — MC: antro y curvatura menor (letra c) |
| 04.086 | ENTROU — ⚠ MC: úlcera maligna 2–4 cm (letra b) |
| 04.087 | descartada — duplicata de nº28 (anillo de sello → difuso) |
| 04.088 | descartada — duplicata de nº20 (linitis: rigidez por desmoplasia) e nº21 |
| 04.089 | descartada — duplicata de nº29 (Borrmann I) |
| 04.090 | descartada — duplicata de nº27 |
| 04.091 | ENTROU — MC: sem lesão precursora = difuso (letra a) |
| 04.092 | ENTROU — MC: linfomas ≈5% (letra b) |
| 04.093 | descartada — duplicata de nº5 (lesiones linfoepiteliales) |
| 04.094 | ENTROU — MC: carcinoides >40% intestino delgado (letra d) |
| 04.095 | ENTROU — MC: carcinoide amarillo/pardo (letra a) |
| 04.096 | descartada — duplicata de nº17 e nº19 (sal y pimienta = neuroendocrina) |
| 04.097 | descartada — duplicata de nº18 |
| 04.098 | descartada — duplicata da MC do GIST (KIT) |
| 04.099 | ENTROU — MC: GIST até 30 cm (letra c) |
| 04.100 | descartada — duplicata da MC do GIST (c-KIT) |
| 04.101 | ENTROU — MC: GIST pico 60 anos (letra d) |
| 04.102 | descartada — duplicata da nº4 |
| 04.103 | descartada — duplicata de nº2 (CDH1/E-cadherina) |
| 04.104 | descartada ⚠ NÃO inserida: ambígua. «Tabiques fibrosos densos y desmoplasia» é a marca do tipo difuso (ensinada no bloco) e, em Robbins, a desmoplasia nos carcinoides é do intestino médio; a alternativa registrada (carcinoide) só se sustenta por exclusão. Ver pontos para auditoria |
| 04.105 | ENTROU — MC: sexo no difuso similar (letra b) |

## Pontos para auditoria
- **Guard local contra `origin/claude/ap2-tema03`:** PASSOU COM AVISOS (escopo não declarado no Guard local, origem do código do Guard desconhecida em execução local, e um aviso do registro de tarefas alheio a esta PR). Sem HARD_FAIL: nenhuma questão do banco foi removida (a complementar retirada do bloco segue no banco). HTML equilibrado (3212 `<div>` = 3212 `</div>`). Banco: 315 questões = 265 de prova + 50 variantes (os 10 V/F estão contados entre elas conforme o cabeçalho existente).
- **⚠ Ressalvas explicadas ao aluno (resposta registrada mantida):** 04.040 (IHQ perda de E-cadherina: correlato do CDH1 em Robbins), 04.042 (órgãos invadidos: Robbins cita duodeno, páncreas e retroperitoneo; vizinhança anatómica também aceita), 04.044 (cuerpos de Russell/Dutcher: nome não consta em Robbins), 04.054 (cor das vacuolas: Robbins diz «claras»), 04.086 (úlcera maligna 2–4 cm: dado descritivo; o tamanho não distingue benigna de maligna, coerente com 03.020).
- **Não inseridas por julgamento científico (auditor pode rever):** **04.041** (via de disseminação por tipo de Lauren): a resposta registrada contradiz o próprio resumo do bloco e as MC 04.059/04.061 e não consta em Robbins (⚠ da fonte); inserir ensinaria o aluno dois critérios opostos. **04.104** («tabiques fibrosos densos y desmoplasia» → carcinoide): a desmoplasia é a marca do tipo difuso ensinada no bloco; a resposta só se sustenta por exclusão e poderia confundir. Se José quiser, ambas podem entrar como MC com a resposta registrada e a ressalva.
- **Reconstrução de enunciado:** em 04.033 e 04.056 a extração do PDF desordenou as lacunas; reconstruí as lacunas a partir da resposta registrada (nenhuma resposta alterada). Em 04.033 troquei «complicación del cáncer difuso» por «forma macroscópica del cáncer difuso» (a linitis plástica é um aspecto macroscópico, não uma complicação). Em 04.005 mantive «del abdomen» como na fonte. Nenhuma questão com «[no recuperada]» foi inserida.
- **Gabarito das 9 MC novas (8-A.7):** letras c, b, a, b, d, a, c, d, b (na ordem 04.085, .086, .091, .092, .094, .095, .099, .101, .105), com alternativas reordenadas nas não numéricas; as numéricas (.086, .092, .099, .101) seguem a ordem natural da fonte. As MC não têm distratores que apontem para a resposta pela forma. As MC 04.094/04.095/04.099/04.101 são fatos descritivos de prova que não consegui conferir em Robbins nesta rodada (a fonte só marca ✔/⚠ nas questões abertas).
- **Decisões de julgamento a rever:** descartes por MC equivalente (04.058–04.081, todas já no bloco), 04.030/04.034/04.053/04.083/04.102 (epónimos, cobertos pela nº4), 04.001/04.057/04.038 (cobertas por 04.056 + nº25 + nº8), 04.002 (mesmo raciocínio da nº1).
- Não rodei teste em navegador; só validação estrutural, comparação bloco × banco (idênticos exceto a complementar nº12, só no banco, e a ordem interna do banco, que já era diferente) e Guard.
