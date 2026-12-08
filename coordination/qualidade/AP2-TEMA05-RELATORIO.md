# AP II · Tema 05 Enfermedad inflamatoria intestinal — relatório 05.NNN → decisão (#921)

**Status:** TAREFA CONCLUÍDA (Claude 4), sujeita à auditoria. Base `main` (a #929 e as anteriores já mescladas); `origin/main` mesclada nesta branch em 08/12/2026, tema 04 mantido exatamente como na main. Após a mesclagem, 2ª passada de duplicatas (critério do Codex no tema 04): 5 das 19 novas saíram.

Fonte: `coordination/source-packs/ap2-questoes-exame-pdf-2026-12-07.md`, seção «## 05 DII» (120 questões 05.001–05.120). Arquivo alterado: `anatomia-patologica-ii.html` (blocos `ap2b05` resumo, `ap2b05q` e `bancoap2`, «Bloque 05 · Enfermedad inflamatoria intestinal»). «nº» = ordem da pergunta no bloco 05 antes desta PR (31 perguntas).

## Contagens
| | antes | depois |
|---|---|---|
| Bloco 05 (perguntas) | 31 (27 de prova, incluindo 1 V/F, + 4 complementares) | **43, todas «Basada en preguntas de examen»** |
| Banco geral, bloco 05 («(N preguntas)») | 31 | **45** (as 2 complementares retiradas do bloco ficam aqui) |
| Total da matéria (banco, declarado) | 307 (main após #929) | **321** |
| Basadas en examen (declarado) | 257 (main após #929) | **273** (+14 novas +2 reclassificadas) |
| Variantes/complementares (declarado) | 50 (main após #929) | **48** |
| Verdadero/falso (declarado) | 10 | 10 |
| Cálculo | 307+14 novas = 321 no banco; 257+14+2 = 273 de exame; 50−2 = 48 variantes. Verificado por contagem: bloco 43, banco do bloco 05 = 45, banco total = 321. | |

Resumo das 120: **14 entram** (19 na 1ª passada; 5 saíram, ver abaixo) (14 citar/completar/resposta curta + 5 MC; ao fim do bloco + cópia idêntica no banco), **0 trocas de formato** (as MC do site já são MC de prova na fonte; nenhuma MC foi substituída), **29 já existiam** (nº8 e nº11, que eram «complementares», passam a «Basada en preguntas de examen») e **72 descartadas** por duplicata (4 delas com pendência para José: ver pontos).

## Complementares do bloco (decisão 3: ≥10 de prova → retirar todas)
- nº13 «Variante: UC de 12 anos, pancolitis, vigilancia» e nº19 «Pregunta complementaria: Crohn con afectación extensa del delgado»: **retiradas do bloco, mantidas no banco geral**.
- nº8 (= 05.085, recidiva en la anastomosis) e nº11 (= 05.086, mecanismo común) deixam de ser complementares: são questões da fonte e passam a «Basada en preguntas de examen» (mesmo precedente da 03.063 e da 04.076), no mesmo lugar e com a mesma alternativa correta.

## Ajustes de texto de aluno
- **Sem expor padrão de prova (8-A.2-B):** no ap2-trap da questão «Citá tres hallazgos histopatológicos…», «y la cátedra describe las fisuras junto con la morfología macroscópica de la lesión, de modo que también se aceptan los hallazgos de las criptas» → «y las fisuras forman parte de la morfología de la lesión, pero también son hallazgos válidos los de las criptas (abscesos crípticos y distorsión)»; no trap «Si el enunciado menciona fístula…» → «Si el caso menciona…». Bloco e banco. Nenhuma alternativa correta mudou. Não havia frases tipo «La regla de examen…» no bloco 05 (só o marcador estrutural «PARCIAL 2» no cabeçalho do bloco, que não alterei).
- **Ensino acrescentado ao resumo (8-A.2),** sem tocar ids/âncoras/grifos/notas/traços: (1) proctitis / **proctosigmoiditis** / colitis izquierda (ángulo esplénico) / pancolitis; (2) seudopólipos: **puentes mucosos** por fusão das porções superiores; (3) composição do granuloma (macrófagos epitelioides, células gigantes multinucleadas, linfocitos); (4) fístulas **internas × externas** (enterocutáneas e perianales) e fisura anal como complicação local mais frequente; (5) secuencia displasia → carcinoma, risco maior na CU e menor no Crohn com afectación colónica, vigilancia colonoscópica; (6) dolor abdominal na clínica da CU.
- Resíduo pré-existente, **não alterado:** o cabeçalho do banco diz «reconstruidas a partir de materiales y recordaciones de la cátedra» (texto global, fora do bloco 05; já apontado no tema 04).

## Tabela 05.NNN → decisão
| Fonte | Decisão / destino |
|---|---|
| 05.001 | já existia — nº21 (fístulas e fisuras) |
| 05.002 | descartada — duplicata de nº10 (íleon terminal = A) |
| 05.003 | já existia — nº24 (tabaquismo) |
| 05.004 | já existia — nº10 (íleon terminal e úlceras aftosas) |
| 05.005 | já existia — nº23 (absceso críptico) |
| 05.006 | já existia — nº27 (distribución continua + mucosa/submucosa) |
| 05.007 | já existia — nº28 (p-ANCA) |
| 05.008 | já existia — nº17 (seudopólipos e úlceras de base ancha) |
| 05.009 | descartada — duplicata de nº30 (granuloma não caseoso) e nº5 |
| 05.010 | descartada — duplicata de nº30 (mesmo caso) |
| 05.011 | já existia — nº20 (metaplasias seudopilórica e de Paneth) |
| 05.012 | descartada — duplicata de nº6 e nº10 (aftosas/serpiginosas; a 05.033 saiu na 2ª passada) |
| 05.013 | descartada — duplicata de nº29 (mesmo caso; inclui CEP) |
| 05.014 | já existia — nº15 (manifestaciones extraintestinales) |
| 05.015 | descartada — duplicata de 05.034 (entrou) e nº12 |
| 05.016 | já existia — nº22 (hallazgos histopatológicos de Crohn) |
| 05.017 | descartada — duplicata de nº26 e nº18 (manifestações clínicas e anemia megaloblástica já cobertas); ⚠ da fonte: resposta mistura clínica e complicação |
| 05.018 | descartada — duplicata de nº29 e nº4 (megacolon tóxico) |
| 05.019 | já existia — nº16 (distribución salteada + pared engrosada) |
| 05.020 | descartada — duplicata de nº4 e 05.036 (entrou) |
| 05.021 | já existia — nº25 (CEP e pericolangitis) |
| 05.022 | descartada — duplicata de nº30 (Crohn: complicações) |
| 05.023 | já existia — nº18 (complicaciones del Crohn) |
| 05.024 | já existia — nº23 (absceso críptico) |
| 05.025 | já existia — nº26 (manifestaciones clínicas) |
| 05.026 | já existia — nº29 (caso de colitis ulcerosa) |
| 05.027 | já existia — nº30 (caso de Crohn) |
| 05.028 | descartada — duplicata de nº16 + nº17 (macro de cada doença) e nº1 |
| 05.029 | descartada (2ª passada) — duplicata de nº7 (abscesos crípticos + distorsión na CU) e nº20/nº21 (absceso críptico no Crohn); a nova só repetia o dado sob o ângulo «comuns» |
| 05.030 | descartada — duplicata de 05.045 (entrou; mesmo tema, 3 estímulos) |
| 05.031 | ENTROU — citar: hipoalbuminemia + malabsorción (B12/sales biliares). A MC complementar nº19 que cobria o ponto sai do bloco e fica no banco |
| 05.032 | descartada — duplicata de nº27 + nº22 + nº7 (profundidade, granulomas e histologia da CU) |
| 05.033 | descartada (2ª passada) — duplicata de nº6 (úlcera aftosa → serpiginosas → empedrado) e nº10 (aftosas = lesão inicial); quem acerta a MC acerta o completar |
| 05.034 | ENTROU — completar: seudopólipos inflamatorios · puentes mucosos |
| 05.035 | ENTROU — completar 4 lacunas (transmural · submucosa · muscular propia · estenosis); enunciado reconstruído |
| 05.036 | ENTROU — completar 4 lacunas (muscular propia · neuromuscular · megacolon tóxico · perforación); enunciado reconstruído |
| 05.037 | descartada ⚠ NÃO inserida: a resposta registrada («colon izquierdo») é marcada ✖ pela fonte (Robbins: o risco depende da duração e da EXTENSÃO, maior na pancolitis). Não dá para explicar com uma ressalva; o ponto (adenocarcinoma/CEP) fica coberto por 05.060 (entrou) e pelo resumo. **Pendência para José** |
| 05.038 | descartada — duplicata de nº11 e nº1 (pressuposto: nomes das duas doenças) |
| 05.039 | descartada ⚠ — duplicata semântica de nº11 (mecanismo comum: genética + microbiota + barrera + resposta imune). A fonte marca ⚠ porque Robbins enumera os componentes de outra forma; inserir ensinaria dois enunciados parecidos |
| 05.040 | descartada — duplicata de nº1 e nº2 (lesões salteadas); termo ensinado no resumo |
| 05.041 | descartada — duplicata de nº6 (empedrado na sequência) e 05.088 (entrou) |
| 05.042 | descartada — duplicata de nº21 (fístulas, abscesos e perforación) |
| 05.043 | descartada — duplicata de nº20 (Paneth no colon izquierdo) |
| 05.044 | descartada ⚠ — duplicata de 05.061 (entrou; tipos celulares do granuloma). A fonte avisa que Robbins não usa «tipo Langhans»; a 05.061 evita o problema |
| 05.045 | ENTROU — citar 3 estímulos externos (estrés, tabaquismo, dieta) |
| 05.046 | ENTROU — citar 2 fístulas externas (enterocutánea, perianal); ensino mínimo no resumo |
| 05.047 | descartada — duplicata de nº15 (manifestaciones extraintestinales) |
| 05.048 | ENTROU — citar: proctosigmoiditis; ensino mínimo no resumo |
| 05.049 | descartada — duplicata de 05.034 (entrou: puentes mucosos) |
| 05.050 | descartada (2ª passada) — duplicata de nº25 e nº7 (inflamação limitada à mucosa/submucosa): serosa normal é consequência direta e já está na explicação de nº25 |
| 05.051 | descartada (2ª passada) — duplicata de nº7 (abscesos crípticos, distorsión, sin granulomas) + nº25 (limitada a mucosa/submucosa); os 4 achados já eram exigidos por essas duas |
| 05.052 | ENTROU — citar: tenesmo |
| 05.053 | descartada — duplicata de nº3 e 05.077 (CU limitada ao colon, desde o recto); ⚠ da fonte (ileítis por reflujo) já está no resumo |
| 05.054 | descartada — duplicata de nº27 (CU) e nº1 (Crohn transmural) |
| 05.055 | descartada — duplicata de nº6 e nº10 |
| 05.056 | descartada — duplicata de nº27 e nº25: fibrose leve/ausente é consequência de a inflamação não ser transmural |
| 05.057 | descartada — duplicata de nº25 e nº1 (serosa/pared sem alteração; a 05.050 saiu na 2ª passada) |
| 05.058 | descartada — duplicata de nº21 e nº18 (fístulas do Crohn) |
| 05.059 | descartada — duplicata de nº21 (enfermedad perianal do Crohn) |
| 05.060 | ENTROU — citar: potencial maligno em ambas (adenocarcinoma) |
| 05.061 | ENTROU — citar: tipos celulares do granuloma |
| 05.062 | descartada — duplicata de nº15 (eritema nudoso aceito) |
| 05.063 | descartada — duplicata de nº4 + nº27 + nº17 (afirmações I-II-III: megacolon, mucosa/submucosa, úlceras e seudopólipos) |
| 05.064 | descartada — duplicata de nº30 (caso de Crohn: estenosis/fístulas) e nº2 |
| 05.065 | descartada — duplicata de nº1 (inflamação transmural e úlceras profundas) |
| 05.066 | descartada — duplicata de nº11 (mecanismo imune/T); o caso (sacroileítis, seudopólipos) está coberto por nº15 e nº17 |
| 05.067 | descartada — duplicata de nº3 e nº9 (recto siempre; CEP) |
| 05.068 | descartada — duplicata de nº30 (caso de Crohn; fístula perirrectal = complicação aceita) |
| 05.069 | já existia — nº31 (caso CU → CEP) |
| 05.070 | descartada — duplicata de nº17 + nº27 (versão em português do mesmo raciocínio) |
| 05.071 | descartada — duplicata de nº1 + nº16 + nº18 (pared engrosada e estenosis); enunciado confuso (fístula + resección ileal) |
| 05.072 | descartada — duplicata de nº1 e nº3 (contínua × segmentar) |
| 05.073 | descartada — duplicata de nº9 (CEP mais frequente na CU) |
| 05.074 | descartada — duplicata de nº2 (inflamação parcheada + granuloma → Crohn) |
| 05.075 | já existia — nº1 |
| 05.076 | já existia — nº2 |
| 05.077 | já existia — nº3 |
| 05.078 | já existia — nº4 |
| 05.079 | já existia — nº5 |
| 05.080 | já existia — nº6 |
| 05.081 | já existia — nº7 |
| 05.082 | já existia — nº9 (CEP) |
| 05.083 | já existia — nº12 (seudopólipos) |
| 05.084 | descartada — duplicata de nº5 (granuloma não constante). **Percentual 40–60% NÃO inserido:** conflita com 05.116 (~35%) e com o Robbins da própria fonte (05.009/05.010: ~35%). Pendência para José |
| 05.085 | já existia — nº8 (recidiva na anastomosis; era «complementar» e passa a «Basada en preguntas de examen») |
| 05.086 | já existia — nº11 (mecanismo patogénico; era «complementar» e passa a «Basada en preguntas de examen») |
| 05.087 | descartada — duplicata de nº1 e nº3 (CU: colon/recto, mucosa/submucosa; Crohn transmural) |
| 05.088 | ENTROU — MC: aspecto en empedrado (letra b) |
| 05.089 | descartada — duplicata de nº2 (caso de Crohn) |
| 05.090 | descartada — duplicata de nº1 e nº3 (engrosamiento/fístulas no son de la CU) |
| 05.091 | descartada — duplicata de nº3 (CU siempre en recto, continua, sin engrosamiento) |
| 05.092 | descartada — duplicata de nº4 e nº29 (megacolon tóxico em CU) |
| 05.093 | descartada — duplicata de nº20 (metaplasia de Paneth em colon izquierdo) |
| 05.094 | descartada — duplicata de nº5. **Percentual 40–60% NÃO inserido** (mesma inconsistência de 05.084/05.116). Pendência para José |
| 05.095 | ENTROU — MC: fisura anal = complicação local mais frequente (letra c) |
| 05.096 | descartada — duplicata de nº11 (definição/mecanismo da EII) |
| 05.097 | ENTROU — MC: ligero predominio femenino no Crohn (letra a) |
| 05.098 | descartada — duplicata de nº10 (íleon terminal) |
| 05.099 | descartada — duplicata de nº10 (úlceras aftosas) e nº6 |
| 05.100 | descartada — duplicata de 05.035 (entrou: pared engrosada) |
| 05.101 | descartada — duplicata de nº23 (absceso críptico) |
| 05.102 | descartada — duplicata de nº30 e nº5 (granulomas no caseificantes). **Percentual 40–60% NÃO inserido** (inconsistência 35% × 40–60%). Pendência para José |
| 05.103 | descartada — duplicata de nº26 (diarrea intermitente do Crohn; o resumo diz «con o sin sangre», a MC afirma «habitualmente sin sangre»: evitada a afirmação mais rígida) |
| 05.104 | descartada — duplicata de 05.031 (entrou) e nº18 (malabsorción de B12 por afetação ileal) |
| 05.105 | descartada — duplicata de nº9 e nº25 (CEP) |
| 05.106 | descartada — duplicata de nº3 (CU limitada ao colon e recto) |
| 05.107 | descartada — duplicata de nº12 (seudopólipos inflamatorios) |
| 05.108 | descartada — duplicata de nº4 (megacolon → perforación) |
| 05.109 | descartada — duplicata de nº27 (profundidad de la CU) |
| 05.110 | descartada (2ª passada) — duplicata de nº27 e nº29 (casos de CU com diarreia mucosanguinolenta, dolor e urgência); distratores triviais, sem ganho avaliativo |
| 05.111 | descartada — duplicata de nº3 (siempre recto) e 05.077 |
| 05.112 | descartada — duplicata de nº22 (agregados linfoides em Crohn) |
| 05.113 | descartada — duplicata de nº3 e nº27 (continua desde el recto) |
| 05.114 | descartada — duplicata de nº1 e nº18 (estenosis do Crohn) |
| 05.115 | descartada — duplicata de nº25 |
| 05.116 | descartada — duplicata de nº5. **Percentual (~35%) NÃO inserido** por conflitar com 05.084/05.094/05.102 (40–60%). Pendência para José |
| 05.117 | descartada — duplicata de 05.031 (entrou) e nº18 |
| 05.118 | descartada — duplicata de nº4 e nº29 (megacolon tóxico = CU) |
| 05.119 | descartada — duplicata de 05.060 (entrou: potencial maligno) e nº13 (vigilância colonoscópica, no banco) |
| 05.120 | ENTROU — MC: colectomía cura a CU (letra b) |

## Pontos para auditoria
- **Guard local** (`PYTHONPATH=. python3 -m tools.qa.guard`): contra `origin/claude/ap2-tema04` e contra `origin/main` aparece HARD_FAIL `questoes-removidas` = exatamente as 2 complementares retiradas do bloco 05 (nº13 e nº19; **seguem no banco**, conferido por busca no arquivo), mesmo padrão aprovado no tema 03; contra a base da #929 aparece também `rename-enunciado-invalido` para as 3 pontes **do tema 01** (artefato da pilha, nenhuma ponte do tema 05 foi criada). Avisos: `gabarito-alterado` (2 grupos, as mesmas 2 complementares retiradas do bloco, alternativa correta inalterada), `contagens` (o Guard não compara 334/286/48), escopo não declarado, origem do Guard desconhecida em execução local, e registro de tarefas alheio. HTML equilibrado (3284 `<div>` = 3284 `</div>`), 43 assets ok. Comparação bloco × banco: idênticos, exceto as 2 complementares só no banco.
- **Pendências para José (resposta registrada inconsistente, NÃO inseridas):** (a) **05.037** (completar: adenocarcinoma de colon / «izquierdo» / pericolangitis): a fonte marca ✖, pois o risco depende de duração e extensão (maior na pancolitis); (b) **percentual do granuloma não caseoso:** 05.084, 05.094 e 05.102 registram 40–60%, 05.116 registra ~35% e 05.009/05.010 (Robbins da fonte) dizem ~35%. Mantive só a versão qualitativa (nº5: «no es constante»). Se José decidir o valor, entra como MC.
- **⚠ descartadas por duplicata:** 05.017, 05.039, 05.044, 05.053 (as ressalvas da fonte ficam resolvidas pelas questões que cobrem o ponto).
- **Reconstrução de enunciado:** em 05.035 e 05.036 (e 05.033, depois retirada) a extração do PDF desordenou as lacunas; reconstruí as lacunas a partir da **resposta registrada** (nenhuma resposta alterada). Nenhuma questão com «[no recuperada]» foi inserida.
- **Gabarito das 4 MC novas (8-A.7), após a 2ª passada:** letras b, c, a, b (na ordem 05.088, .095, .097, .120); 05.110 saiu. 05.095 e 05.097 são fatos descritivos já presentes no resumo, não conferidos em Robbins.
- **Decisões de julgamento a rever:** descartes de MC «I-II-III» (05.063, 05.067, 05.070) e de casos clínicos MC (05.064, 05.068, 05.089, 05.092) por equivalência com nº4/nº27/nº30/nº2; 05.066 (mecanismo T/Th17) por nº11; 05.119 por 05.060 + nº13; 05.002/05.098 por nº10; 05.038 e 05.096 por serem pressuposto de nº1/nº11.
- Não rodei teste em navegador; só validação estrutural, comparação bloco × banco e Guard.

## 2ª passada de duplicatas após a mesclagem com a main (pedido do Claude 1)
Critério (8-A.1/8-A.1-B, igual ao do Codex no tema 04): se quem acerta uma questão **já existente** no bloco 05 (aberta ou MC) acerta também a nova, a nova sai. Das 19 novas, **5 saíram** (do bloco e do banco) e **14 ficam**, porque exigem um dado que nenhuma existente exige:

| Saiu | Já coberta por |
|---|---|
| 05.029 (abscesos crípticos + distorsión, comuns) | nº7 (CU: abscesos + distorsión) e nº20/nº21 (absceso críptico no Crohn) |
| 05.033 (completar aftosas · serpiginosas · eje largo) | nº6 (sequência aftosa → serpiginosas → empedrado) e nº10 (aftosas) |
| 05.050 (serosa normal na CU) | nº25 e nº7 (limitada a mucosa/submucosa; a serosa normal é consequência) |
| 05.051 (4 achados microscópicos da CU) | nº7 + nº25 |
| 05.110 (tríada clínica da CU) | nº27 e nº29 (casos de CU); distratores triviais |

**Ficam (dado novo):** 05.031 (hipoalbuminemia), 05.034 (puentes mucosos), 05.035 (mecanismo da pared engrosada no Crohn), 05.036 (mecanismo do megacolon tóxico), 05.045 (estrés e dieta além do tabaquismo), 05.046 (fístulas externas), 05.048 (proctosigmoiditis), 05.052 (tenesmo), 05.060 (potencial maligno), 05.061 (células do granuloma), 05.088 (mecanismo do empedrado), 05.095 (fisura anal mais frequente), 05.097 (predominio femenino), 05.120 (colectomía cura a CU). Gabarito das 4 MC novas: b, c, a, b.

Decisões de julgamento a rever pelo Codex: 05.035/05.036/05.088 (ficaram por exigirem o mecanismo, não só o nome) e 05.045 (a nº22 só pede o tabaquismo).
