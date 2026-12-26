# Imagenología · plano de blocos para José aprovar (26/12/2026)

Estratégia de 26/12 (`coordination/ESTRATEGIA-2026-12-26-PARA-ZERAR-PENDENCIAS.md` §4, P1 item 6). Responsável: Claude 4. Mesmo formato do plano de Bioestadística (`BIOESTADISTICA-PLANO-DE-BLOCOS-2026-12-26.md`). **Isto é só levantamento e proposta: nada muda no site até José aprovar.**

## 1. O que existe hoje (conferido em 26/12 17:55 UTC, `main` a11b94bd)
- Arquivo `netlify/functions/materias-privadas/imagenologia.html` (241 KB, ~20 700 palavras): **9 blocos de conteúdo**, depois `casos-clinicos`, os flashcards gerais e o banco `prova-imagen`.
- **Questões: 87** (58 «Basada en preguntas de examen» e 29 complementares). **Quase todas estão só no banco** (77). Nos blocos há apenas 10, em rxtorax (3), ecotorax (4) e craneo (3). Os outros 6 blocos não têm nenhuma questão, o que vai contra a 8-A.3 (a questão entra no fim do bloco que ensina o tema).
- Flashcards: 124 (75 nos blocos, 49 gerais). Imagens: 40 (`assets/img/imagen/imagen-001…040.jpg`).
- **Grifos de alunos: 0. Traços de caneta: 0** (Supabase, `user_highlights` e `user_ink_strokes`, só leitura). Os ids e o texto podem ser reescritos sem risco de apagar marcações.
- O problema aqui é o contrário do da Bioestadística: **os blocos são curtos** e não ensinam do zero (G0 §13).

| Bloco atual (id) | Palavras | Questões no bloco | Questões do banco sobre o tema (contagem aproximada por palavra-chave; de prova) |
|---|---|---|---|
| `analise-imagen` (generalidades + «lo que cae en el examen») | 1 430 | 0 | 2 (2) |
| `rxtorax` | 1 719 | 3 | 7 (6) |
| `ultrasom` | 1 315 | 0 | 4 (2) |
| `ecotorax` | 1 721 | 4 | 13 (8) |
| `abdomen-rx` | 1 354 | 0 | 25 entre os dois blocos de abdome (17) |
| `abdomen-tc` | 867 | 0 | (incluídas acima) |
| `fraturas` | 847 | 0 | 5 (3) |
| `urinario` | 496 | 0 | 14 (8) |
| `craneo` (Rx, TCE, craneosinostosis, eco de cuello/tiroides) | 1 089 | 3 | 5 (3) |
| `casos-clinicos` | 206 | 0 | — |

Outros problemas encontrados:
- O título do primeiro bloco, «El estándar de la cátedra — lo que cae en el examen», e a legenda do banco («pregunta IDÉNTICA a la de tu evaluación») mostram estratégia de prova ao aluno, o que o §1 proíbe. Também não dá para afirmar «idéntica» sem conferir a fonte (8-A.4).
- A origem das 58 questões de prova («20 del cuestionario + 10 del cuestionario de repaso» e outras) não está rastreada no repositório. Na reescrita, conferir cada uma contra a fonte do Drive (8-A.5-B).

## 2. Material no Drive (pasta «Imagem», `10D_Z2Xwv4_PBtGxIObsyMlOAxhJ8VZ9r`)
| Tipo | Arquivo | Uso |
|---|---|---|
| Slides da cátedra (Dra. Dalsi Tapari, UCP, 5.º semestre) | `Compilado de slides - Imagenología.pdf` (127 págs., pasta «Slides atualizados», `1xZ9Z3OUUdwHeProe-qfkRqOyXmx9Kmcd`) | É a fonte principal, mas **só cobre as Unidades 1 a 3**: Generalidades (págs. 1–76), Radiología del tórax (77–93) e Ultrasonografía (94–120). Nas págs. 121–127 está a «Revisión de temas para el primer parcial»: 11 temas e **cerca de 16 questões de múltipla escolha das exposições dos grupos 01 a 09** (história, densidades, proyección PA, ALARA, efeitos estocásticos e determinísticos, cesio-137 em Goiânia, médula ósea, vômito e dose, polonio-210, azul de Prusia) |
| Resumos visuais por aula (anotação) | Pasta «Resumos camila» (`1oWZ2ITUFOqbh1R6nqdHgS3LeXegCj9Hu`): `CLASE_01 Generalidades`, `02 Radiología del tórax`, `03 Ultrasonografía`, `04 Imágenes del tórax (ecografía)`, `05 Imágenes del abdomen`, `6. Fracturas y luxaciones`, `07 Sistema urinario`, `08 Repaso imágenes` (casos com pista clínica → achado), `9. Cráneo + ecografía de cuello` | Mostram a ordem das aulas da cátedra (01 a 09). São anotação, não fonte soberana (lei de atualização contínua) |
| Outra coleção de aulas | Pasta «Infográficos» (`1MV5PM66R-RlNL2Am2NFAoVWG9MU4aS-e`): `1 Introduccion.pptx`, `2 … 21 Imagenes.pdf` («Medicina en Imágenes I») | Autoria e cátedra a confirmar. Serve de literatura de apoio |
| Literatura | `Tomo 1` e `Tomo 2 Radiologia esencial.pdf` (SERAM, ~900 MB cada; o conector não baixa) | Literatura-base, consultada por tema |
| Instruções antigas de José | `INSTRUÇÕES.docx` (pasta «Resumos e anotações») | Pede: ordem numerada Generalidades → Rx tórax → US → Eco tórax → Abdomen → Fracturas → Urinario; preguntas oficiales ao fim de cada tema; variantes; casos clínicos; banco geral |
| Provas | Pasta «Questões» (`1aSaKT94cB3Pb2EcBJfCRoc1YJh4lyxF5`) **vazia** | — |

**Lacuna de fonte:** não há slides da cátedra das aulas 04 a 09 (eco de tórax, abdome, fraturas, urinário, crânio, repaso). Só existem os resumos visuais.

## 3. Proposta: 9 blocos na ordem das aulas, cada um reescrito
| Bloco | Aula | O que ensinar (cátedra primeiro, literatura depois) | A conferir |
|---|---|---|---|
| 01 | Generalidades | métodos (Rx, US, TC, RM, medicina nuclear) com o quadro comparativo da cátedra (nitidez, disponibilidad, costo, radiación); produção dos raios X; 5 propriedades; as 5 densidades e a nomenclatura de cada método (radiolúcido/opaco, eco, densidade, intensidade); proyecciones; **radioprotección (ALARA; tiempo, distancia y blindaje), efeitos estocásticos × determinísticos, síndrome agudo por radiación** | as questões dos grupos 01–09 (págs. 123–127) cobram radioprotección e lesões por radiação, e o texto atual só toca nisso numa caixa |
| 02 | Rx de tórax | os 5 fatores técnicos (penetración, inspiración com 10 costillas posteriores, rotación, magnificación, angulación); anatomia PA e lateral; sistema de leitura; pleura; descrição modelo; índice cardiotorácico | — |
| 03 | Ultrasonografía | princípio físico, transductor, ecogenicidade, tipos de ecografia, planos (axial, sagital, coronal), vantagens | — |
| 04 | Ecografía de tórax | os 6 sinais do pulmão (líneas A/B, deslizamiento, playa/código de barras, derrame…) | só há resumo visual |
| 05 | Abdomen (Rx + TC) | juntar `abdomen-rx` e `abdomen-tc` num bloco (a cátedra dá numa aula só), ou manter os dois se ficar longo: obstrução, neumoperitoneo, colecistitis, apendicitis, pancreatitis × pseudoquiste | é o tema com mais questões de prova (cerca de 17) |
| 06 | Fracturas y luxaciones | leitura sistemática, tipos de traço, desplazamiento, luxación | — |
| 07 | Sistema urinario | Rx simples, urografía, eco renal (hidronefrosis, litiasis), TC | bloco mais curto (496 palavras) e com cerca de 8 questões de prova |
| 08 | Cráneo y cuello | Rx de crânio, TCE (epidural × subdural), craneosinostosis, eco de cuello/tiroides | — |
| 09 | Repaso: casos clínicos | casos «pista clínica → hallazgo» da aula 08 | hoje tem 206 palavras e nenhuma questão |

**Em cada bloco:** prosa curta e humana que ensina do zero a ler a imagem (o que olhar, o normal, o patológico); tabela no lugar de lista; as questões de prova do banco **voltam também para o fim do bloco** (cópia idêntica no banco, 8-A.3); todas as 58 questões de prova ficam (8-A.9) e só são revisadas; complementares no padrão de exame, apenas as que acrescentam (8-A.1); flashcards com o essencial; título e legenda sem estratégia de prova; contagens atualizadas; as 40 imagens ficam e cada uma é conferida com o texto novo. Uma PR por bloco (grupo B: agente separado + Codex).

**Ordem sugerida:** 05 → 07 → 04 → 02 → 01 → 08 → 06 → 03 → 09, começando pelos temas com mais questões de prova e pelos blocos mais finos.

## 4. Decisões de José
1. **Você aprova os 9 blocos na ordem das aulas da cátedra** (abdome num bloco só; casos clínicos como bloco 09)?
2. **As cerca de 16 questões das exposições dos grupos 01 a 09** («Revisión de temas para el primer parcial», págs. 123–127 do compilado) entram como «Basada en preguntas de examen» ou como «basada en material de la cátedra»? Elas foram feitas pelos grupos de alunos e não são prova.
3. **Você tem os slides da cátedra das aulas 04 a 09** (eco de tórax, abdome, fraturas, urinário, crânio, repaso)? No Drive só há o compilado das Unidades 1 a 3. Sem eles, essas partes seguem os resumos visuais e a literatura (Radiología esencial), com o rótulo de literatura.
4. Quem faz: a estratégia diz que o Claude 5 pode assumir Imagenología. **Fica com o Claude 4, depois da Bioestadística, ou passa para o Claude 5?**
