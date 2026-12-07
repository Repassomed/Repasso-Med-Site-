# MAPA DE QUALIDADE · «Explicación desde cero» e matérias (varredura técnica)

**Issue #894 · etapa técnica · 07/12/2026 · só diagnóstico — nenhuma matéria foi editada.**
Leitor: José. Português simples. Próximo passo (Claude 1): conferir com a cátedra e decidir ordem com José.

---

## 0. Como esta varredura foi feita (e o que NÃO garante)

- Cobertura: as **31 matérias** de `netlify/functions/materias-privadas/*.html` (`semiologia-ii-b01-revision.html` ignorado, é inerte).
- Método: (1) script que extrai todos os blocos «Desde cero» e mede palavras, parágrafos longos, frases-fórmula repetidas e tratamento (voseo); (2) **leitura de 3 amostras por matéria** (primeiro, mais longo e um do meio dos blocos «Desde cero»), mais buscas dirigidas.
- **Limite honesto:** não li as ~3,3 milhões de caracteres inteiros. As notas valem para o **padrão que a amostra mostra**; um bloco ruim escondido pode ter passado. Onde só vi pouco, digo «confiança baixa».
- Não avaliei fidelidade científica nem distância dos slides (não tenho o Drive) → coluna **«Conferir com a cátedra»** marca onde suspeito.
- Os ids abaixo são o **id mais próximo antes do trecho** (aproximado, pelo HTML); quando não achei, cito o título da seção.
- Scripts de apoio (somente leitura): `tools/qa/mapa-qualidade/desdecero.py`, `extras.py`, `metricas.py`.
- Os «?» e «Tocá de nuevo para cerrar» que aparecem no meio do texto extraído são o **tooltip de glossário** da interface, não defeito de redação — não contei.

Escala da nota: 9–10 modelo · 7–8 bom, ajustes pontuais · 5–6 irregular, corrigir por blocos · 0–4 refazer.

---

## 1. Resumo para decidir rápido

| Grupo | Matérias |
|---|---|
| 🔴 **Muito ruim (refazer o «Desde cero»)** | anatomia-patologica-practica · imagenologia |
| 🟠 **Pode melhorar (corrigir por blocos)** | farmacologia · fisiopatologia · anatomia-patologica · medicina-familiar · semiologia · internacionalizacion-interculturalidad · fisiopatologia-ii · histologia-i-practica *(confiança baixa)* |
| 🟡 **Bom, só polimento** (7–8) | demais 21 (ver tabela §2) |
| 🧭 **Precisa do olhar de José** | 6 decisões transversais (§4) — mexem em várias matérias ao mesmo tempo |

**O que a varredura mostra em geral:** os blocos novos «Desde cero» (🌱/📌/🧭) de dermatologia, oftalmologia, anestesiologia, toxicologia, farmacologia-ii, neurologia, histologia-ii e as AP-II são **bons**: partem do básico (órgão, mecanismo) antes da clínica, como pede a G0 §13. O problema está sobretudo nas matérias do **formato antigo** («📚 Resumen explicado (desde cero)» + «🧩 Desde cero — …»), que viraram **fichas telegráficas** ou **tabelas coladas**, e em **três vícios de estilo repetidos** em quase todas (§3).

---

## 2. Nota por matéria (31)

Coluna **Cátedra?** = «conferir com a cátedra (Claude 1)». Mediana = palavras mediana dos blocos «Desde cero» (n = quantos blocos).

| Matéria (arquivo) | Nota | Grupo | Desde cero (n · mediana) | Problema principal | Cátedra? |
|---|:-:|---|---|---|:-:|
| anatomia-patologica-practica | **4** | 🔴 refazer | 26 · 25 | «Desde cero» são **etiquetas de 10–25 palavras**, não explicação; um bloco de 254 mistura H&E, método e «De qué va este bloque» fora de ordem | sim |
| imagenologia | **4,5** | 🔴 refazer | 33 · 45 | Sem **base física** (como se forma a imagem) antes de ler; «Desde cero» são fragmentos/laudo-modelo | sim |
| farmacologia | 5 | 🟠 | 36 · 38 | Fichas de 1 linha (≈15–20 palavras) com setas; **PK/PD e mecanismo não são explicados do zero** | sim |
| medicina-familiar | 5 | 🟠 | 18 · 47 | Mistura de siglas/tabelas de marcos; bloco de 449 palavras sem fio; sigla A·P·G·A·R com letras separadas | sim |
| anatomia-patologica | 5,5 | 🟠 | 36 · 99 | Tabelas coladas sem prosa de mecanismo (hipertrofia, calcificação); estilo «anotación al margen» abrupto | sim |
| fisiopatologia | 5,5 | 🟠 | 38 · 72 | Bloco de 491 palavras («faringoamigdalitis») é **despejo de dados + tabela**; outros de 17 palavras | sim |
| semiologia | 5,5 | 🟠 | 24 · 50 | Fichas curtas; falta o *porquê fisiológico* do sinal antes da lista de achados | sim |
| internacionalizacion-interculturalidad | 5,5 | 🟠 | **0** | **Não tem nenhum «Desde cero»**; texto lê como resumo de slide (113 menções a «slide») | sim |
| histologia-i-practica | 5 *(conf. baixa)* | 🟠 | **0** | Sem «Desde cero»; seções vão direto a tabela/lâmina | sim |
| fisiopatologia-ii | 6,5 | 🟠 | 77 · 56 | Excelente quando é bloco longo, mas **77 «Anotación al margen»** de 40–110 palavras repetem o mesmo gesto; muita citação de «la cátedra/la diapositiva» (247/130) | sim |
| anatomia-patologica-ii-practica | 7 | 🟡 | 20 · 264 | Bom; 1 parágrafo de 213 palavras («Otros hallazgos…») e uma frase de estratégia de prova | sim |
| anatomia-patologica-ii | 7 | 🟡 | 11 · 185 | Bom; parágrafo de 190 palavras (candidíase, `ap2b01`) | — |
| anatomiapatologica-ii (sem hífen) | 7 | 🟡 | 8 · 172 | Mesmo texto-base de `anatomia-patologica-ii`; ver §4-F | confirmar qual está no ar |
| anatomiapatologica-ii-practica (sem hífen) | 7 | 🟡 | 8 · 377 | Idem; blocos longos (≈380) mas coesos | confirmar qual está no ar |
| anatomia-i | 7 | 🟡 | 33 · 177 | Bom didático; fórmula «Y por eso…/explica todo lo demás» em quase todo bloco; voseo forte (242) | — |
| biologia | 7 | 🟡 | 33 · 82 | Claro e curto; alguns «Desde cero» são só pílulas de emojis + 1 frase | — |
| bioestadistica | 7,5 | 🟡 | 9 · 152 | Muito bom; parágrafo de **289 palavras** («Vale la pena decirlo…») | — |
| embriologia | 7,5 | 🟡 | 13 · 87 | Bom, objetivo; blocos com índice de emojis dentro do «Desde cero» | — |
| histologia-i | 7 | 🟡 | 12 · 95 | Bom (analogia do hormigón armado); «fundamental/vale la pena» 21× | — |
| histologia-ii | 7,5 | 🟡 | 52 · 102 | Bom; alguns blocos de 266 palavras com terminologia densa seguida | — |
| histologia-ii-practica | 7 | 🟡 | 64 · 155 | Bom; muito voseo (362) e referências à cátedra (148) | sim |
| guarani | 7 | 🟡 | 13 · 141 | Muito claro; «Vale la pena…» repetido 3× em poucas páginas | — |
| semiologia-ii | **8** | 🟡 modelo | 16 · 99 | Referência. Pontos: `s2-b04` parágrafo de **305 palavras** | — |
| dermatologia | **8** | 🟡 modelo | 13 · 125 | Parte da anatomia da pele antes da lesão; correto; fórmula «lo que ordena el bloque» repetida | — |
| oftalmologia | 7,5 | 🟡 | 16 · 176 | Ótimo (olho = câmara + órgão nervoso); «el material señala/da» muito frequente (417) | sim |
| anestesiologia | 7,5 | 🟡 | 20 · 155 | Ótimo (4 funções a apagar, geometria da via aérea); «el material» 386×; `Desde cero` aparece também **dentro das respostas** das questões | — |
| farmacologia-ii | 7,5 | 🟡 | 14 · 132 | Ótimo (receptor primeiro); fórmula «el eje del bloque» 1,6/bloco; `f2b14` com parágrafo de **299 palavras** | — |
| medicina-legal | 7 | 🟡 | 17 · 180 | Bom; parágrafos de 236 e 194 palavras (livideces/rigidez); fórmulas 1,5/bloco | sim |
| neurologia | 7 | 🟡 | 94 · 73 | Mistura: abertura excelente (3 ideias) e fichas curtas; «la cátedra» 385× | sim |
| ortopedia | 7 | 🟡 | 24 · 217 | Didático; **«la cátedra» ~1.039×** e «parcial» 126× dentro do texto do aluno (ver §4-B) | sim |
| toxicologia | 7 | 🟡 | 16 · 178 | Ótimo no básico (metal ≠ tóxico metabolizável); «la cátedra» 447×; parágrafo de 233 palavras | sim |

---

## 3. Problemas por matéria, com exemplos

> Formato: **id/seção** — «trecho curto». Só listo exemplos concretos; matérias 7+ têm 2 exemplos, as demais 3–4.

### 🔴 Muito ruim (refazer)

**anatomia-patologica-practica — 4/10.** Problema: os «Desde cero» não ensinam, apenas etiquetam; e um bloco mistura assuntos fora de ordem.
- `b5` («Desde cero — esteatosis»): «Vacuolas CLARAS y redondas que desplazan el núcleo… La grasa se disuelve al procesar → queda el “hueco”.» (22 palavras; não explica por que a gordura some nem por que o núcleo se desloca.)
- Seção «Desde cero — la tinción H&E» (254 palavras): começa com a coloração, passa ao método em 4 passos e termina com «📌 De qué va este bloque… estímulo (falta de oxígeno, toxinas…)» — a pergunta geral vem **depois** do detalhe (ordem invertida).
- Mediana de 25 palavras em 26 blocos «Desde cero»: títulos de cartão virando «explicação».

**imagenologia — 4,5/10.** Problema: não há base (física da imagem, o que é radiotransparência, como o ultrassom forma imagem) antes de ensinar a ler — G0 §13 pede o pré-requisito.
- `rxtorax` («Desde cero — cómo se describe una Rx normal»): «Campos pulmonares de radiotransparencia homogénea; no se observan infiltrados…» — é um **laudo-modelo para decorar**, sem explicar o que cada termo significa para quem nunca viu uma Rx.
- «Resumen explicado (desde cero)»: «La imagenología obtiene imágenes del cuerpo para diagnosticar. Lo primero es entender cómo se forma y cómo se lee cada imagen.» (21 palavras) — promete explicar a formação da imagem e não o faz.
- «Desde cero — sonda y técnica»: «Sonda lineal de alta frecuencia (5–10 MHz)…» — lista de parâmetros sem dizer por que alta frequência = superficial.

### 🟠 Pode melhorar (corrigir por blocos)

**farmacologia — 5/10.** Problema: fichas de uma linha com seta (→), sem mecanismo explicado.
- «Resumen explicado — Farmacocinética»: «Farmacocinética = “lo que el CUERPO le hace al fármaco”. Resumido en LADME…» (19 palavras) — define a sigla mas não ensina cada letra.
- «Desde cero — AINEs»: «Los AINEs inhiben la enzima COX → menos prostaglandinas → menos dolor, fiebre e inflamación.» (15 palavras) — não diz por que isso causa gastrite/lesão renal.
- «Desde cero — qué cambia entre generaciones» (292 palavras): bom conteúdo, mas **a regra e as exceções vêm em um parágrafo só** (ceftazidima, cefepima, ceftarolina); pedir tabela.
- Vocabulário: maior proporção de palavras longas do site (≈9%), em boa parte nomes de fármaco — normal, mas as frases ao redor podem ser mais simples.

**medicina-familiar — 5/10.** Problema: material de slides copiado (tabelas de marcos, siglas), pouca explicação.
- «Desde cero — áreas e hitos» (449 palavras): «Motor grueso (sostén cefálico 3 m, se sienta con apoyo 6 m…» e logo uma tabela «Edad / Hitos / Crecimiento» — o mesmo conteúdo duas vezes (prosa e tabela).
- «Desde cero — las 5 áreas» (APGAR familiar): «A daptación · P articipación · G radiente de crecimiento…» — a sigla aparece com letras soltas (provável problema de formatação do destaque da inicial).
- Resumen explicado (APS): o tooltip de «APS» e o texto ao lado repetem quase a mesma ideia («puerta de entrada», «primer contacto») — redundância pequena a enxugar.

**anatomia-patologica — 5,5/10.** Problema: tabelas sem prosa de mecanismo; estilo de «anotación al margen» seco.
- `adaptacion` («Desde cero — hipertrofia concéntrica vs excéntrica», 464 palavras): tabela «Estímulo / Ejemplos / Disposición de los sarcómeros…» — boa tabela, mas **falta explicar por que sarcômeros em paralelo engrossam e em série alongam** (só a frase mnemônica).
- «Calcificación distrófica vs metastásica — La gran trampa»: tabela + «⚠️ Error frecuente…» — correto, mas sem dizer o *mecanismo* (por que o cálcio precipita em tecido necrótico).
- «Anotación al margen»: «Toda la materia se ordena con una sola pregunta: ¿la célula se adaptó, se lesionó o se murió?» — boa; o mesmo gesto se repete em fisiopatologia (ver §4-C).

**fisiopatologia — 5,5/10.** Problema: blocos-gaveta com muitos dados.
- «Desde cero — faringoamigdalitis» (491 palavras): «La mayoría virales. La estreptocócica (S. pyogenes) importa porque puede dar fiebre reumática; se orienta con los criterios de Centor…» + tabela resfriado/gripe + Oseltamivir — **faringite, resfriado, gripe e conduta num único cartão**.
- «Desde cero — linfoma de Hodgkin vs no Hodgkin» (17 palavras): «Hodgkin: se reconoce por la célula de Reed-Sternberg. No Hodgkin: sin Reed-Sternberg, más frecuentes.» — não explica o que é a célula nem por que importa.
- «Resumen explicado»: «La frontera entre reversible e irreversible es el daño de la membrana y la entrada masiva de calcio.» — afirma, mas o mecanismo fica para depois.

**semiologia — 5,5/10.** Problema: lista de achados antes do *porquê*.
- «Desde cero — ruidos agregados» (29 palavras): «Crepitantes (líquido en alvéolos…) · sibilancias · roncus (secreciones).» — sem explicar como o ar produz cada ruído.
- `introduccion-semio`: define síntoma/signo bem, mas a mesma distinção aparece no tooltip e de novo no texto logo ao lado («lo cuenta el paciente; signo lo encuentra el examinador») — redundância pequena.
- Contraste: `semiologia-ii` (nota 8) faz o mesmo tema com mecanismo («el aire amortigua el sonido…»). Modelo já existe no site.

**internacionalizacion-interculturalidad — 5,5/10.** Problema: sem «Desde cero» e texto de slide.
- `ici01`: «Un criterio que se repite. Se respetan las prácticas tradicionales siempre que no representen un riesgo…» — fórmula pronta, sem exemplo concreto do dia a dia do médico.
- Seção «3 · Cultura, diversidade y cooperación»: definição de cultura em lista longa («valores, creencias, conocimientos, costumbres, tradiciones, normas…») sem explicar por que isso muda a consulta.
- Tom diferente do resto do site (frases médias de 26 palavras — as mais longas do site).

**fisiopatologia-ii — 6,5/10.** Problema: matéria enorme (311 mil palavras, 181 blocos) com repetição de gestos.
- `b07q20` («Desde cero — la frase que hay que aprender»): «Un paciente puede tener injuria renal aguda sin lesión del parénquima renal. La definición habla de función, no de tejido.» — ótimo, mas curto demais para sustentar o conceito.
- Seção «7 · Cómo se estudia la acalasia…»: «Vale la pena volver sobre la acalasia con el vocabulario ya montado, porque la cátedra la desarma en tres preguntas.» — **«Vale la pena…» abre vários parágrafos** (ex.: «Vale la pena poner números a todo esto, porque la cátedra los da»; «El mecanismo vale la pena entenderlo…»).
- 77 «Anotación al margen» com mesmo molde: «La única pregunta del esófago es…», «Todo el bloque se ordena con dos preguntas…».

**histologia-i-practica — 5/10 (confiança baixa).** Sem «Desde cero» no HTML; seções iniciam em «🗺️ Lámina en detalle · tocá los números» (`hp01`). Provavelmente depende da teoria `histologia-i`; confirmar se o aluno precisa de explicação própria aqui.

### 🟡 Bom, só polimento (exemplos)

- **dermatologia (8)** — `dermb10`: «La barrera de la piel se rompe → la piel pierde agua → … → el rascado rompe más barrera. Por eso el emoliente no es un cosmético: es el fármaco que corta el círculo» (modelo de clareza). Ajuste: repete «Y lo que ordena el bloque…» em todo bloco.
- **semiologia-ii (8)** — `s2-b04`: parágrafo de 305 palavras («El aire amortigua el sonido; un tejido lleno de líquido…») deveria virar fluxo/tabela.
- **oftalmologia (7,5)** — `ofb03`: parágrafo de 170 palavras de valores de referência; `ofb02`: «El material da uno solo: el anillo de Kayser-Fleischer» (fala «el material» em vez de ensinar direto).
- **anestesiologia (7,5)** — `q-ane001`: «La definición del material dice que la especialidad produce analgesia…»; `q-ane081`: bloco «Desde cero» de 226 palavras *dentro da resposta* de questão (cópia no banco `bq-ane081`).
- **farmacologia-ii (7,5)** — `f2b14`: «El corazón como orquesta. 🎻 El nodo sinusal es el director…» — analogia boa, mas 299 palavras em um parágrafo.
- **bioestadistica (7,5)** — `biob09`: lista numerada em linha («1. Es una distribución simétrica. 2. Es asintótica…») de 232 palavras; deveria ser lista/tabela.
- **toxicologia (7)** — `toxb09`: «Con un elemento químico eso es imposible: el plomo es plomo…» (excelente); `q-b08q03`: «es una divergencia registrada, por eso esta pregunta ya no depende…» — cuidado: nota editorial interna visível ao aluno.
- **ortopedia (7)** — `otb03`: «La cátedra define la articulación con una frase corta y muy cargada…» e `q-orto03`: «La cátedra define la equimosis como…» — cita a cátedra em vez de simplesmente definir.
- **neurologia (7)** — `neuportada`: parágrafo de 216 palavras («Cuatro unidades, y cada una se apoya en la anterior…»); `neub11`: boa «Anotación al margen» («Nada de este bloque se memoriza como lista»).
- **medicina-legal (7)** — parágrafos longos em «Livideces — lo que importa» (236 palavras) e «Rigidez — lo que importa» (194).
- **anatomia-i (7)** — `a1b03`: «Fijate en la palabra unen…» (voseo) e «El material lo resume en una frase que vale la pena retener».
- **anatomia-patologica-ii / -ii-practica (7)** — `ap2b01`: candidíase em 190 palavras; `ap2pb07`: 175 palavras; `ap2pb04`: «la comparación más rentable del parcial» (frase de estratégia de prova).
- **embriologia (7,5), biologia (7), histologia-i/ii (7–7,5), guarani (7)** — sem defeito grave; padrões de §3.

### Padrões gerais (todas as matérias)

1. **Fórmula repetida de abertura/fechamento.** «Eso es lo que organiza todo el bloque», «Y lo que ordena el bloque es…», «de ahí sale todo lo demás», «Y por eso…». Média de **1,0–1,6 por bloco** em farmacologia-ii, anatomia-i, ortopedia, bioestadistica, toxicologia, medicina-legal. Isso é o sinal mais claro de **molde mecânico (G0)**: cada «Desde cero» tem a mesma curva (definição → «eso organiza el bloque» → consequência).
2. **«Vale la pena / es fundamental / cabe destacar / juega un papel»** — frases de preenchimento. Mais frequentes: fisiopatologia-ii (65 ocorrências no conjunto de frases-IA), guarani (63), farmacologia-ii (32), ortopedia/anatomia-patologica-ii/neurologia (~27). Baixo em imagenologia, semiologia-ii, anatomia-patologica-practica (0).
3. **Parágrafos de 170–305 palavras** (lista no §3). Pontos de maior risco: `s2-b04` (305), `f2b14` (299), bioestadistica (289), medicina-legal (236/194), `q-ane081` (226), `neuportada` (216), toxicologia (233/205).

---

## 4. Precisa do olhar de José (decisões que valem para várias matérias)

**A. Voseo (Fijate, Imaginá, Tocá, Compará, Guardá, vos).** Muito frequente em anatomia-patologica-ii-practica (≈461), histologia-ii-practica (362), farmacologia-ii (272), anatomia-i (242), histologia-i-practica (228); quase inexistente em semiologia-ii (1) e imagenologia (2). É voseo paraguaio, pode ser intencional (G0: «voz natural e sutilmente próxima»), mas é **registro misturado** entre matérias. Decidir: manter, uniformizar ou limitar à interface («tocá»).

**B. Citar a cátedra / a prova dentro do texto do aluno.** Contagem bruta de «cátedra»: ortopedia ≈1.039, toxicologia 447, neurologia 385, bioestadistica 291, anatomia-patologica-ii-practica 265, farmacologia-ii 257; «parcial / cae en la prueba»: ortopedia 126, anatomia-patologica-ii-practica 63, farmacologia-ii 57. G0 §13 (último item) e 8-A.2-B dizem que **estratégia de prova e perfil de professor ficam nos documentos internos**, não na página. Parte das citações («según la cátedra…» como fonte de definição) pode ficar; frases como «la comparación más rentable del parcial» (`ap2pb04`) ou «casi todas las preguntas del parcial giran alrededor de…» (anatomia-patologica-ii, bloco «¿qué estudia este bloque?», próximo de `ap2b01`) vazam estratégia. **Precisa de regra: o que fica, o que sai.** *(Contagens são brutas — incluem texto de perguntas/explicações; a revisão por bloco tem de separar.)*

**C. Dois formatos convivem.** (i) «Desde cero» novo (🌱📌🧭, prosa que parte do básico) e (ii) antigo «Resumen explicado + Anotación al margen + 🧩 Desde cero — …» (fichas). As matérias mais antigas (farmacologia, fisiopatologia, anatomia-patologica, semiologia, medicina-familiar, imagenologia) estão no (ii). Decidir se o objetivo é **migrar todas para o modelo de Semiología II / Dermatologia** ou manter fichas como complemento.

**D. «Anotación al margen» em fisiopatologia-ii (77), fisiopatologia (12), anatomia-patologica (12), anatomia-i (33).** Mesma pergunta-molde («Toda la materia se ordena con una sola pregunta…») repetida entre matérias diferentes — ex.: fisiopatologia e anatomia-patologica abrem **com a mesma frase** («¿la célula se adaptó, se lesionó o se murió?»). Cuidado: pode ser coerência intencional de patologia, ou clone.

**E. Meta-referências a fontes** («el material», «la ficha oficial», «la diapositiva», «según la diapositiva»): oftalmologia (417), anestesiologia (386), guarani (201), fisiopatologia-ii (130 «diapositiva»), internacionalizacion (113 «slide»). Decidir se o aluno deve ler «el material dice…» ou o conteúdo direto.

**F. Arquivos duplicados por grafia.** Existem `anatomia-patologica-ii(.html / -practica)` **e** `anatomiapatologica-ii(.html / -practica)` com a **mesma abertura** («La boca es una mucosa… ¿qué estudia este bloque?») mas tamanhos diferentes (1,19 MB vs 1,83 MB). Não verifiquei qual está servido ao aluno nem se ambos estão ativos. **Conferir antes de qualquer reformulação**, para não trabalhar no arquivo errado.

---

## 5. Ordem sugerida (para José decidir; é só sugestão)

1. **Refazer só o «Desde cero»:** anatomia-patologica-practica, imagenologia (pior nota; menos texto = menor risco).
2. **Corrigir por blocos (formato antigo → modelo novo):** farmacologia, fisiopatologia, medicina-familiar, semiologia, anatomia-patologica, internacionalizacion.
3. **Polimento transversal (baixo risco):** quebrar os parágrafos ≥170 palavras listados no §3; reduzir fórmulas repetidas (padrões 1–2); decidir §4-A/B/E.
4. **Antes de tudo:** resolver §4-F (arquivos duplicados).

## 6. Limitações e pendências

- Notas baseadas em amostra + métricas; **confiança baixa** em histologia-i-practica e nas matérias do meio da tabela (7) onde li só 3 blocos.
- Não validei ciência (vem da cátedra/literatura). Nenhum erro científico foi afirmado aqui.
- Contagens de «cátedra/parcial/material» são brutas (incluem perguntas e explicações).
- Nenhum arquivo de matéria, `index.html`, `app-core.js`, pagamento, autenticação ou Supabase foi alterado. Mudanças desta PR: este relatório + 3 scripts em `tools/qa/mapa-qualidade/`.
