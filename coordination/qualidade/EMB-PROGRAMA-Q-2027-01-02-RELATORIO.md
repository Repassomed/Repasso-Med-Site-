# Embriología · Programa Q (emb01 a emb08) · 02/01/2027

Arquivo: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/embriologia.html`. Base: `origin/main` (68e4065).
Não tocados: `emb00`, `emb09`–`emb13`, `emb14` (banco geral), `emb15`, flashcards, introduções, gabaritos, grifos, texto e ordem relativa.
Os quiz-items de Embriología não têm `id`; cada item é identificado por bloco + posição entre as perguntas do bloco (linha na `main` entre parênteses).

## Método
Cada complementar (42 no total) foi comparada com as questões de prova do mesmo bloco, contando alternativas e explicação. Foi recolhida só quando a prova exige o mesmo conhecimento e nenhum distrator pega quem sabe apenas a prova. Nenhuma das 20 recolhidas depende de imagem. O wrapper `<details class="video-collapsible rm-mas-complementarias">` foi posto no fim do quiz do próprio bloco, antes dos flashcards. Os itens movidos têm texto idêntico e mantêm a ordem relativa.

## Contagens (prova / complementares visíveis antes → depois / recolhidas)
| Bloco | Prova | Complementares antes → depois | Recolhidas |
|---|---|---|---|
| emb01 | 3 | 6 → 6 | 0 |
| emb02 | 2 | 7 → 5 | 2 |
| emb03 | 3 | 7 → 4 | 3 |
| emb04 | 2 | 5 → 3 | 2 |
| emb05 | 4 | 5 → 1 | 4 |
| emb06 | 6 | 1 → 0 | 1 |
| emb07 | 7 | 6 → 0 | 6 |
| emb08 | 3 | 5 → 3 | 2 |
| **Total** | 30 | 42 → 22 | **20** |

(O total de quiz-items no arquivo segue 222, igual ao de antes.)

## Decisão por item
**emb01** · nenhuma recolhida. Desarrollo «3 características» e «gametogénesis», haploides, cigoto diploide, teratógenos e «ecuacional» não têm equivalente nas 3 de prova (somática 22+1, diferença funcional, XX).

**emb02** · prova: anafase (cromátidas), interfase (G1/S/G2).
- Recolhida: «fase S» (duplicação do ADN). A explicação da prova da interfase já diz «S replica el ADN».
- Recolhida: «telofase: reaparece a envoltura». A prova da anafase diz que a telofase reconstrói os núcleos.
- Visíveis: subfases (desarrollo), mitosis (desarrollo), prometafase (a prova só diz que a envoltura está intacta na profase), resultado da mitose, checkpoint do huso.

**emb03** · prova: paquiteno = crossing-over, V/F anafase II, meiosis × mitosis.
- Recolhida: tétrada se forma no cigonema. A explicação da prova diz «cigoteno: sinapsis y tétrada».
- Recolhida: anafase I separa homólogos. O V/F da prova já o ensina.
- Recolhida: crossing-over entre cromátidas não-irmãs. A explicação do paquiteno o diz.
- Visíveis: desarrollo meiosis e mitosis × meiosis (pedem mais atributos que a prova), interfase sem S, duas fontes de variabilidade (a prova só cobre o crossing-over).

**emb04** · prova: resultado da meiose I no homem, espermiogénesis.
- Recolhida: resultado da espermatogénesis (4 espermatozoides). A prova dá meiose II → 4 espermátidas e espermiogénesis → espermatozoide.
- Recolhida: última célula diploide (espermatocito 1º). A prova dá 2n para o 1º e n para o 2º.
- Visíveis: Leydig, origem do acrosoma (Golgi), cronologia da espermatogénesis (início na puberdade, contínua).

**emb05** · prova: ovogénesis, início fetal, meiose I, segunda pausa.
- Recolhida: ovocito primário detido em profase I (idêntico à alternativa correta da prova).
- Recolhida: meiose II só se completa com fecundação (explicações da prova: segunda pausa e «meiosis II del secundario»).
- Recolhida: de um ovocito 1º sai 1 óvulo. A prova diz «1 óvulo funcional y 3 cuerpos polares».
- Recolhida: diferença ovogénesis × espermatogénesis (1 × 4). Cada distrator cai com o que as provas do bloco ensinam (início fetal, cíclica, meiose nas duas).
- Visível: onde há mais ovócitos (5.º mês fetal), pois não tem equivalente.

**emb06** · prova: ovulação, progesterona, LH, incorreta sobre LH/placenta, corpo lúteo, fases uterinas.
- Recolhida: função da FSH. A prova já traz «FSH madura el folículo» e «el folículo secreta estrógeno, no FSH».

**emb07** · prova: meiose II e fecundação, fecundação (onde e resultado), reação acrossómica, 3 fases, poliespermia, 3 respostas do ovócito, resultados.
- Recolhidas: célula ovulada (ovocito 2º), bloqueio da poliespermia (reação cortical, nas explicações da prova), sexo determinado pelo espermatozoide, ovócito vive ~24 h (explicação do V/F), capacitação na via feminina (explicação da reação acrossómica), V/F «fecundação restabelece 46».
- Visíveis: nenhuma.
- **Pontos de atenção**: a de 24 h e a de capacitação dependem de dado que a prova só traz na explicação. Se preferir, podem voltar a ficar visíveis.

**emb08** · prova: blastómeros e mórula, massa interna/externa, blastocisto.
- Recolhida: o embrião mantém o tamanho na segmentação («el embrión no crece durante la segmentación», explicação da prova).
- Recolhida: trofoblasto → placenta (idêntica à prova da massa externa).
- Visíveis: implantação normal (a prova não pergunta a localização), eclosão/hatching (a prova só cita o termo de passagem), V/F implantação na 1.ª semana.

## Conferido por script
- 222 `quiz-item` antes e depois; 0 linhas removidas do arquivo (só as linhas do wrapper foram acrescentadas).
- `<div>` 1974 = 1974 e `<details>` 10 = 10 na versão final.
- Texto de cada item movido: idêntico. Banco (`emb14`) e flashcards: 0 mudanças.
- O wrapper usa a mesma classe das outras matérias. A exclusão nos módulos `rm-layout.js` e `rm-modes.js` é global por `:not(.rm-mas-complementarias)`.

## Pendências
1. Não vi o site renderizado nem testei o clique/«Ver respuesta» dentro do `<details>` no navegador. O botão usa `toggleAnswer(this)` relativo ao item, sem depender de posição.
2. O banco geral (`emb14`) não recolhe, como nas outras matérias.
3. Decisão sua: as de 24 h e capacitação (emb07) e a de ovocito 1º → 1 óvulo (emb05) são as mais discutíveis.
4. Os blocos emb09–emb13 não têm prova, então nada foi feito.
