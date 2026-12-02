# AP II teórica · P1 · «Turma D» + «todas as provas da P1 chacha» · pack de rastreabilidade (v1, 2026-12-02)

Tarefa: Anatomía Patológica II (teórica) · comentários da coordenação na #786 (issuecomment-7328853728 e -7332355670). Agente: Claude 4.
Base: `main` em `aa7b3ad0` (AP II teórica = 252 únicas = 192 exame + 60 complementares, reconferido no HTML: 38/32/26/33/30/29/47/17; bloco = banco).
Matéria alterada: `anatomia-patologica-ii.html` (slug `anatomia-patologica-ii`). Não tocados: prática, órfão `anatomiapatologica-ii.html`, Netlify, SQL.

## 1. Fontes lidas

| Fonte | Drive id | Leitura |
|---|---|---|
| `P1 26.2 6 SEMESTRE CHAMORRO - TURMA D.pdf` | 1htqe1v_v2VBBwr3RNSWKouGf05q4hQtR | 3 páginas, lidas em texto E renderizadas (PNG 100 dpi) as 3 páginas (20 itens). PDF Word, sem imagens embutidas (`pdfimages`: nenhuma). **É a prova em branco: não traz gabarito.** |
| `todas as provas da P1 chacha.pdf` | 1s7o6aIoEY7U-y6ad9i6qQwVX10GnEzxM | 8 páginas (Google Docs), lidas em texto E renderizadas (PNG 100 dpi) as 8. Sem imagens embutidas. **O gabarito das múltipla-escolha vem em negrito no PDF** (só aparece na imagem, não no texto extraído) — conferido página a página. |
| Slides da cátedra (Prof.ª Eliana Chamorro) | 1pWptSVE5fVe2GnHwtnwzgXfl2rhQ1T4C (Clase 1 · cavidade oral), 1ZCow5TqjGLf2LO8hO9VChIGqdNjgOBYx (Clase 2 · esôfago), 1YbJQW9zt8P5gxDuyFfwR_p2WvW-URC1Y (Clase 3 · estômago) | lidos inteiros (texto) para conferir cada pergunta nova. Livro-base citado pelos slides: Robbins & Cotran 9.ª ed. cap. 16–17 / 10.ª ed. cap. 15 — **não aberto** (o conector não o serve); nada foi tirado de memória: cada resposta nova está nos slides e já no resumo do site. |

Itens sem número no PDF: a «chacha» tem 5 blocos: p.1 (turma **sem rótulo**, itens 1–20; 9–20 são só palavras-chave), «TURMA F» p.2–4, «TURMA H» p.4–6, «TURMA E» p.6–8 (**não existe o item 11**: a numeração salta de 10 a 12). A numeração das perguntas existentes abaixo é a da `main` (bloco.posição), antes desta PR.

## 2. Regra de classificação aplicada

Lei 8-A.1 por conhecimento/raciocínio. Uma ocorrência é **COBERTA** quando uma pergunta existente exige o mesmo fato como resposta (não apenas o tema). É **NOVA** quando o fato não é resposta de nenhuma pergunta do banco (só aparece em explicação ou alternativa errada) ou quando o caminho (caso clínico → entidade) não existe para esse fato. Nenhuma substituição nem reclassificação de origem foi necessária (as complementares b01–b03 — 6, 10, 43, 44, 45, 47, 50, 54, 56, 81, 84 — não coincidem em resposta e raciocínio com nenhum item destas provas).

## 3. Matriz por página (99 ocorrências)

Siglas: TD = Turma D; CH = chacha. Ref. = bloco.posição na `main`.

### TD p.1
| Item | Enunciado · resposta | Classificação | Destino |
|---|---|---|---|
| 1 | 2 sintomas típicos de ERGE (aberta; sem gabarito) | COBERTA | 02.29 (pirosis, regurgitación) |
| 2 | 2 achados microscópicos gastrite autoimune (aberta) | COBERTA | 03.24 |
| 3 | fatores de risco do carcinoma epidermoide bucofaríngeo (aberta, 2 itens) | **NOVA** (reavaliada: 01.3 só pede álcool/tabaco e 01.37 só HPV; nenhuma exige as duas vias juntas) | **N8** (b01, após 01.3) |
| 4 | consequência histológica mais grave da ERGE = Barrett (completar) | COBERTA | 02.30, 02.4, 02.11 |
| 5 | risco de malignidade inverso ao tamanho; mais frequente em… (sublingual) | COBERTA | 01.10, 01.34 |
| 6 | localização das úlceras de estresse em queimados/trauma (o enunciado reproduz a definição de Curling do slide: duodeno proximal) | COBERTA | 03.17 |
| 7 | leucoplasia, macro (placa branca que não se desprende) | COBERTA | 01.1 |
| 8 | leucoplasia, micro (hiperqueratose/acantose) | COBERTA | 01.20 |
| 9 | caso: alcoólatra, hematêmese, abdome em batráquio → cirrose/varizes | COBERTA | 02.27 |
| 10 | caso: úlcera antral solitária 2 cm → «sorologia positiva para H. pylori» (opção C; sem chave) | **PENDENTE justificada**: sorologia não distingue infecção ATIVA de contato prévio, e os slides não a citam; 03.18 (teste respiratório com urease, = F9) mede infecção ativa. A fonte nova não traz versão melhor que 03.18; chave não alterada (mudar chave exigiria Lei 6) | — (03.18 mantida) |

### TD p.2
| 11 | caso: lesão eritematosa aveludada 1,5×0,7 cm com erosões → eritroplasia/displasia escamosa | **NOVA** | **N1** (b01, após 01.2) |
| 12 | granuloma piógeno em grávida: histologia = tecido de granulação | COBERTA | 01.36 |
| 13 | fator que contribui para ERGE (hérnia hiatal) | COBERTA | 02.22 |
| 14 | gastrite autoimune: achados (↑gastrina + hipocloridria) | **NOVA** | **N4** (b03, após 03.7) |
| 15 | tumefação azul translúcida no lábio: etiologia = obstrução/ruptura de ducto (slide: «bloqueo o rotura») | COBERTA | 01.12 |
| 16 | úlcera gástrica curvatura menor: o que sugere malignidade = bordas irregulares e elevadas (sem chave no documento) | COBERTA (teste 8-A.1: os 3 distratores são os critérios de benignidade que 03.4 exige como resposta; quem sabe 03.4 elimina por exclusão) | 03.4; o critério também fica na explicação de N6 |

### TD p.3
| 17 | biópsia esofágica distal: hiperplasia basal, papilas, neutrófilos/eosinófilos → ERGE | COBERTA | 02.5 |
| 18 | sepse + ITU: nome da úlcera = úlceras de estresse (sem chave no documento) | COBERTA (teste 8-A.1: as 3 alternativas são as associações que 03.3 já exige; quem acerta 03.3 resolve por exclusão) | 03.3 (inclui «estresse — shock, sepsis o traumatismos graves»), 03.17 |
| 19 | gastrite crônica com gastrina↑, B12↓: células causadoras = LT CD4+ | COBERTA | 03.7 |
| 20 | dilatação esofágica, ↓ células ganglionares: hipertonia do EEI (slide: «aumento do tono») | COBERTA | 02.1 |

### CH p.1 (turma sem rótulo)
| 1 | 2 lesões precursoras do adenocarcinoma gástrico: displasia, adenoma gástrico | COBERTA | 04.25 |
| 2 | 2 microrganismos da sialoadenite bacteriana: S. aureus, S. viridans | COBERTA | 01.18 |
| 3 | micro da gastrite autoimune: atrofia difusa, infiltrado linfocitário | COBERTA | 03.24 |
| 4 | macro do herpes: vesículas, úlceras (2 itens) | **NOVA** (reavaliada: 01.17 pede só a lesão primária «vesícula»; não exige os 2 achados) | **N9** (b01, após 01.17) |
| 5 | micro do herpes: balonização, inclusões eosinofílicas | COBERTA | 01.6, 01.22 |
| 6 | lesão precancerosa → displasia → carcinoma bucofaríngeo: eritroplasia | **NOVA** (alimenta N1; mesma resposta, caminho caso→entidade) | N1 |
| 7 | úlcera péptica: duodeno proximal | COBERTA | 03.23 |
| 8 | adenocarcinoma difuso: células em anel de sinete | COBERTA | 04.28 |
| 9–20 | **só palavras-chave, sem enunciado, alternativas nem gabarito** (9 álcool crônico; 10 úlcera antral; 11 nódulo na língua; 12 cavidade oral; 13 ERGE; 14 gastrite autoimune; 15 Borrmann I; 16 placa eritematosa; 17 úlcera gástrica maligna; 18 carcinoma epidermoide infiltrante; 19 úlcera duodeno proximal; 20 vômito/saciedade/parede rígida) | **ILEGÍVEL/INSUFICIENTE (12 ocorrências)**: nenhuma pergunta pode ser reconstruída sem inventar o objetivo. Os temas coincidem com itens de outras turmas já tratados nesta matriz (02.27, 03.18, N1, 01.36, 02.22, 03.7, 04.29, 03.4, 03.23, 04.3/04.20) | não inserida |

### CH p.2 (Turma F 1–8)
| F1 | 2 neoplasias da gastrite por H. pylori: linfoma MALT, adenocarcinoma | COBERTA | 03.25 |
| F2 | células inflamatórias da esofagite de refluxo: eosinófilos, neutrófilos intraepiteliais | COBERTA | 02.5 |
| F3 | Warthin, 2 achados micro: dupla camada epitelial, estroma linfoide denso | COBERTA | 01.25, 01.9 |
| F4 | herpes esofágico: biópsia da borda da úlcera | COBERTA | 02.23 |
| F5 | úlcera péptica por H. pylori: duodeno proximal | COBERTA | 03.23 |
| F6 | candidíase oral com indicação de biópsia: hiperplásica | COBERTA | 01.33 |
| F7 | adenoma pleomorfo, macro: massa móvel, bem delimitada, áreas mixoides/condroides azuladas translúcidas | **NOVA** | **N2** (b01, após 01.26) |
| F8 | adenoma pleomorfo, micro: componente epitelial + estroma mesenquimatoso mixoide/condroide | COBERTA | 01.26 |

### CH p.3 (F 9–17; gabarito em negrito conferido na imagem)
| F9 | úlcera antral 2 cm → prova do sopro com urease (g) | COBERTA | 03.18 |
| F10 | alcoólatra, hematêmese → ruptura de varizes (b) | COBERTA | 02.27 |
| F11 | nódulo na mucosa jugal, linha de mordida → hiperplasia fibrosa (f) | COBERTA | 01.19 |
| F12 | sialoadenite: **A** S. aureus e S. viridans (negrito); B parotidite = lesão mais frequente (falso: slide diz mucocele); C mucocele→pancreatite (falso: é a caxumba); D viral→abscesso (falso) | COBERTA (resposta = bactérias) | 01.18; caxumba 01.29 |
| F13 | fator da ERGE: **B** separação dos pilares/hérnia hiatal | COBERTA | 02.22 |
| F14 | H. pylori: **C** linfoma e adenocarcinoma intestinal | COBERTA | 03.25, 03.5 |
| F15 | Barrett micro: **D** metaplasia intestinal com caliciformes | COBERTA | 02.30 |
| F16 | massa pré-auricular, dupla fileira + estroma linfoide: **C** Warthin | COBERTA | 01.9, 01.25 |
| F17 | herpes oral histologia: **B** balonização + inclusões intranucleares | COBERTA | 01.6, 01.22 |

### CH p.4 (F 18–20; H 1–8)
| F18 | displasia no Barrett associada a: **D** segmento longo | COBERTA | 02.9 |
| F19 | queimaduras 70%, hipotensão, úlceras no duodeno proximal: **B** Curling | COBERTA | 03.17 |
| F20 | úlcera dolorosa na borda da língua antes das provas: **A** úlcera aftosa | COBERTA | 01.35 |
| H1 | leucoplasia, 2 achados micro: hiperqueratose, acantose | COBERTA | 01.20 |
| H2 | 2 complicações da ERGE: úlceras, Barrett | COBERTA | 02.20 |
| H3 | 2 colorações para hifas de Candida: PAS, metenamina de prata | COBERTA | 02.24 |
| H4 | 2 autoanticorpos da gastrite autoimune: células parietais, fator intrínseco | COBERTA | 03.20 |
| H5 | lesões elementares do herpes: vesículas | COBERTA | 01.17 |
| H6 | carcinoma epidermoide esofágico começa como: displasia escamosa | COBERTA | 02.15 |
| H7 | candidíase com ardor/antibióticos: eritematosa | COBERTA | 01.16 |
| H8 | indica inflamação ativa: neutrófilos intraepiteliais | COBERTA | 03.2 |

### CH p.5 (H 9A–14; alternativa D do quadro «não recuperada integralmente»)
| H9A | disfagia + zona irregular ulcerada acima da JGE → ERGE crônico (F) | COBERTA | 02.11, 02.12 |
| H9B | primigesta, nódulo gengival pediculado → tecido de granulação (G) | COBERTA | 01.36 |
| H9C | atrofia gástrica, Hb 9,5, gastrina↑, B12↓ → hipocloridria/acloridria (A) | **NOVA** (com TD14) | **N4** |
| H10 | hematêmese em cirrótico: **B** varizes | COBERTA | 02.27 |
| H11 | fator da ERGE: **C** ↓ tônus do EEI | COBERTA | 02.4 (relaxamentos transitórios do EEI), 02.22 |
| H12 | úlceras gástricas crônicas: **A** todas devem ser biopsiadas (B/C/D são falsas; D «bordas elevadas e irregulares habitualmente» é falsa para a cátedra) | **NOVA** | **N6** (b03, após 03.4) |
| H13 | MALT gástrico: **D** infecção por H. pylori | COBERTA | 04.5, 03.25 |
| H14 | placas que se destacam, base granular eritematosa: **A** candidíase pseudomembranosa | COBERTA | 01.7, 01.15, 01.1 |

### CH p.6 (H 15–18; E 1–5; H16 alt. C e H17 alt. D «não recuperadas»)
| H15 | parotidectomia, abscessos, litíase, atrofia acinar: **C** S. aureus | COBERTA | 01.18, 01.31 |
| H16 | lábio azulado flutuante: **D** ruptura de ducto salivar menor | COBERTA | 01.12 |
| H17 | queimaduras 70%, melena: **B** duodeno proximal | COBERTA | 03.17 |
| H18 | Chagas, megaesôfago: **A** ↓ células ganglionares do plexo mioentérico | COBERTA | 02.1, 02.2 |
| E1 | complicações histopatológicas da gastrite crônica: metaplasia intestinal, displasia (2 itens) | **NOVA** (reavaliada: 04.8/03.22 pedem a sequência inteira e 04.25 «displasia e adenomas»; nenhuma pede estes 2 como complicações) | **N10** (b03, após 03.25) |
| E2 | células inflamatórias na esofagite: eosinófilos, neutrófilos intraepiteliais | COBERTA | 02.5 |
| E3 | Warthin, 2 achados: dupla camada epitelial, estroma linfoide | COBERTA | 01.25, 01.9 |
| E4 | CMV esofágico: biópsia da base da úlcera | COBERTA | 02.26 |
| E5 | leucoplasia = placa branca que não se desprende; fator de risco | COBERTA | 01.1, 01.38 |

### CH p.7 (E 6–10, 12–16)
| E6 | agregados linfoides com centros germinativos → linfoma MALT | COBERTA | 04.5, 04.26 |
| E7 | quadro do Barrett: macro (línguas de mucosa vermelha aveludada), localização (esôfago distal acima da JGE), micro (metaplasia intestinal com caliciformes) | **NOVA** (macro/localização); micro COBERTA 02.30 | **N3** (b02, após 02.30) |
| E8 | quimioterapia, úlceras 0,5–0,8 cm, redondas: esofagite herpética (HSV) | COBERTA | 02.23 |
| E9 | Chagas: destruição do plexo mioentérico de Auerbach, acalasia | COBERTA | 02.1, 02.2 |
| E10 | queimaduras 70%, múltiplas ulcerações «da mucosa gástrica»: Curling | COBERTA 03.17 — **DIVERGÊNCIA registrada**: o slide põe Curling no duodeno proximal; a chave diz «mucosa gástrica». Nenhuma pergunta foi escrita com a localização gástrica. |
| E12 | tumor maligno salivar mais frequente: **C** mistura de células epidermoides/intermediárias e mucosas (mucoepidermoide) | COBERTA | 01.8, 01.24 |
| E13 | gastrite por H. pylori: **D** neutrófilos intraepiteliais + plasmócitos/linfócitos | COBERTA | 03.5 |
| E14 | sequência de Correa: o PDF destaca em negrito **A** («atrofia difusa … adenocarcinoma tipo difuso») | **DIVERGÊNCIA — NÃO incorporada**: A contradiz a cátedra e a pergunta existente 03.22 (atrofia **multifocal** → metaplasia intestinal → displasia → adenocarcinoma **tipo intestinal**, = alternativa C do PDF). A pergunta 03.22 já cobre a sequência correta; nada alterado. | — |
| E15 | cirrose alcoólica com hemorragia: varizes esofágicas | COBERTA | 02.27 |
| E16 | massa salivar 3–4 cm, células epiteliais/mioepiteliais em estroma mixoide/condromixoide: adenoma pleomorfo | COBERTA | 01.26 |

### CH p.8 (E 17–20; alt. D do E20 «não recuperada»)
| E17 | biópsia com hiperplasia basal, papilas alongadas, eosinófilos/neutrófilos: ERGE | COBERTA | 02.5 |
| E18 | álcool, vômitos, lacerações longitudinais: Mallory-Weiss | COBERTA | 02.28 |
| E19 | carcinoma epidermoide oral em fumante: HPV | COBERTA | 01.37 |
| E20 | erosões gástricas: **B** ↓ síntese de prostaglandinas | COBERTA | 03.21 |

### Totais da matriz (99 ocorrências, sem dupla contagem)
- COBERTA (inclui E10 com divergência, TD16 e TD18): **75**; NOVA: **10** ocorrências (TD3, TD11, TD14, CH-s/r 4, CH-s/r 6, F7, H9C, H12, E7, E1) → **8 perguntas** (N1 ← TD11 + CH-s/r 6; N8 ← TD3; N9 ← CH-s/r 4; N2 ← F7; N3 ← E7; N6 ← H12; N4 ← TD14 + H9C; N10 ← E1).
- Reavaliação de completude (pedido da coordenação): conferi as demais perguntas abertas/«completa» que cobram 2 itens; ficam COBERTAS por uma pergunta que exige os dois juntos: TD1 (02.29), TD2/CH-s/r 3 (03.24), TD8/H1 (01.20), CH-s/r 1 (04.25), CH-s/r 2 (01.18), CH-s/r 5 (01.6 e 01.22 pedem balonização e inclusões na mesma resposta), F1 (03.25), F2/E2 (02.5), F3/E3 (01.25), H2 (02.20), H3 (02.24), H4 (03.20), F8 (01.26).
- ILEGÍVEL/INSUFICIENTE: **12** (CH p.1 itens 9–20, só palavras-chave). DIVERGÊNCIA não incorporada: **1** (E14). Substituídas: 0. Reclassificadas: 0. Retiradas: 0.
- 75 + 10 + 12 + 1 (E14) + 1 (TD10 pendente) = 99.

## 4. As 8 perguntas novas (bloco + banco; rótulo «Basada en preguntas de examen»; resumo não alterado)

Os quiz-items do arquivo não têm atributo id (arquitetura existente: «semId»). Referência estável = sha1 curto do enunciado (sem espaços, minúsculas; o mesmo cálculo do Guard) + espelho bloco = banco. Os rótulos N1…N10 são só desta PR, não são IDs HTML.

| Ref. (sha1) | Rót. | Bloco · lugar | Fonte | Resposta | Onde o resumo/slide ensina |
|---|---|---|---|---|---|
| 86b77494 | N1 | 01 · após «¿Por qué la eritroplasia…» (01.2) | TD11, CH-s/r 6 | d · eritroplasia; displasia grave/CIS «en la mayoría» (o ≈90% do slide aparece só na explicação, qualificado: inclui carcinoma mínimamente invasivo; orientadora, não constante) | resumo b01; Clase 1 (eritroplasia) |
| e934c22c | N8 | 01 · após 01.3 | TD3 | aberta: álcool + tabaco; VPH de alto risco | resumo b01 (duas vias patogênicas); Clase 1 |
| 635a9ec8 | N9 | 01 · após 01.17 | CH-s/r 4 | aberta: vesículas e úlceras | resumo b01; Clase 1 |
| c53fa1f1 | N2 | 01 · após 01.26 | F7 | a · adenoma pleomorfo; estroma mixoide/condroide | resumo b01; Clase 1 (morfologia) |
| ce485bea | N3 | 02 · após 02.30 | E7 | c · línguas de mucosa vermelha aveludada desde a JGE | resumo b02; Clase 2 |
| 892d3a21 | N6 | 03 · após 03.4 | H12 | b · «según la cátedra, toda úlcera gástrica debe biopsiarse». **Atribuída à regra docente**; a explicação diz que, na prática, o momento e a indicação se individualizam (p. ex. sangramento ou risco do procedimento). As 2 referências indicadas pela coordenação (fg.bmj.com…flgastro-2025-103316 e cghjournal.org…S1542-3565(24)00005-3) **não foram abertas** (hosts fora da rede da sessão: ENOTFOUND) | resumo b03; Clase 3 |
| ed4e90f7 | N4 | 03 · após 03.7 | TD14, H9C | b · hipoclorhidria; gastrina ↑ por falta de ácido (antro preservado) | resumo b03; Clase 3 |
| df50001f | N10 | 03 · após 03.25 | E1 | aberta: atrofia/metaplasia intestinal e displasia | resumo b03; Clase 3 |

Nota de chave: a Turma D é a prova em branco. TD11, TD14 e TD3 entram junto de ocorrências com chave expressa ou de resposta que a cátedra define sem ambiguidade; N6 tem chave em negrito (H12); N2, N3, N9 e N10 vêm de respostas escritas nas provas. TD16 e TD18 (sem outra chave) foram tratadas como cobertas (teste 8-A.1 com 03.4 e 03.3). TD10 (sorologia) ficou pendente.

## 5. Manutenção do Guard
- Retirados os 8 `data-guard-previous-stem-sha1` herdados da #732 (4 substituídas × bloco e banco). Eram a ponte de renome daquela PR; com a base já atual, o Guard os rejeitava (`rename-enunciado-invalido`). Só o atributo sai; o texto das 8 cópias não muda.

## 6. Não feito / limites
- Robbins não aberto; só slides da cátedra e resumo do site.
- Itens CH p.1 9–20 ficam como pendência (sem enunciado).
- Nenhum SQL, nenhuma ativação, nada em Netlify. Marcações/grifos: nenhuma pergunta existente nem texto de resumo foi alterado (diff = só as 8 perguntas × 2 cópias + 4 cifras declaradas + o atributo das 8 pontes, item 5); 504 cópias antigas idênticas byte a byte (teste).
