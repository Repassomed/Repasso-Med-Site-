# Anatomía Patológica II Práctica · grande revisão (24–25/11/2026) · matriz de fontes e decisões

Executor: Claude 2 · Base: `main` `c288d1a5` · Branch `claude/ap2p-revisao-integral`.
Página: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/anatomia-patologica-ii-practica.html` (blocos `ap2pb01–ap2pb23`, banco, mazo e cierre).
Reprodutível: `python3 tools/qa/ap2p-revisao/construir.py` aplica TODA a revisão sobre o HTML original (o teste estático prova que o arquivo atual = original + script).
**Nada foi ativado, publicado, mesclado nem escrito no banco.** Consultas ao Supabase: só `SELECT` de contagem (ver §9).

## 1 · Pastas reais do Drive (confirmadas por busca e listagem)

Caminho: Site Repasso Med → Biblioteca → 6.º semestre → **«Anatopatologia II Pratica»** (id `1mMedL4e45FtXaV_woIatSTrRzLZIYUP-`; **a pasta não leva acento nem «Prática»**).
- **«Slides atualizados»** (id `1DZ-byFl-xBo4R20lyh5Akm4fRmkxK1u7`): PDFs `01–04`, `07–16` numerados e, **sem número**, `Gastrite cronica_260825…` e `Adenocarcinoma gastrico_260825…`, mais `ANP II - LAMINÁRIO P1…`, `Láminas Anatopato 6D - P1` e `- P2`.
- **«Laminas»** (id `14VOr7lZbEGU6bUhfxuB9VfOhtelOezeG`): **16 fotos JPEG** (24/11) + os **dois documentos novos** (`laminário_261110_132914.pdf` = «A», `laminário - 2_260728_225030.pdf` = «B») + PDFs antigos (`Laminas Anatopato II - Practica P1`, `Anatopato II pratica - Final`, `- P2`, `Lâminas Anatopato P1.`).

## 2 · O que foi aberto e o que NÃO foi (limites reais)

| Fonte | Estado |
|---|---|
| Slides `01, 02, 03, 04, 07, 08, 13, 14` + `Gastrite crónica` + `Adenocarcinoma gástrico` | **Texto lido hoje** (`read_file_content`: OCR de slides com anotações manuscritas). |
| Slides `09, 10, 11, 12` | **Não reabertos hoje.** Conteúdo conferido nas rodadas de 24/10 (cópia compactada que José subiu) e já refletido nos blocos 10–14; mantidos sem alteração. |
| Slides `15` (Nefroblastoma) e `16` (Pielonefritis crónica) | **Identificação e ordem confirmadas pelos NOMES dos arquivos** (`15 - Nefroblastoma…`, `16 - Pielonefritis cronica…`) e pela leitura de 19/11 (pack `…final-rim`); não reabertos hoje. |
| **Imagens dos PDFs de slides** | **NÃO abertas.** O conector só entrega arquivos < 10 MB e vários slides têm 11–18 MB (02, 04, 07, 08, 10, 11, 13, 16…); mesmo nos menores o conector devolve texto, não as páginas como imagem. Nenhuma imagem de slide foi usada nesta rodada. |
| Documento **A** (`laminário_261110`, 50 MB) | **Texto lido das págs. 1–5** (a extração terminou no início da pág. 6; **págs. 6 em diante: sem texto extraível — NÃO lidas**). **Imagens: não abertas** (50 MB). |
| Documento **B** (`laminário - 2`, 44 MB) | **Texto lido das págs. 1–7 completo.** **Imagens: não abertas.** |
| **16 fotos JPEG** | **Todas baixadas, VISTAS uma a uma** e salvas (recorte quadrado do campo circular, webp). Identificação **só pelo nome do arquivo**. |
| `Láminas Anatopato 6D - P1/P2`, `ANP II - LAMINÁRIO P1`, `Laminas … P1`, `… Final`, `… P2`, `Lâminas P1.` | **Não reabertos hoje** (já usados nas rodadas de 24/10 e 19/11; ver packs `…parcial2` e `…final-rim`). |
| **Literatura-base de anatomia patológica** | **Não disponível no projeto/Drive em tamanho legível** (Robbins, 440 MB, não baixa). Nada foi confirmado em livro; **nenhuma fonte externa foi usada**. |

## 3 · Ordem dos slides (pedido de José) e discrepância com o site

Ordem pelos **arquivos**: 01 Ca epidermoide de língua · 02 Adenoma pleomorfo de parótida · 03 Adenocarcinoma esofágico · 04 Ca epidermoide de esôfago · (**05 e 06 sem número no arquivo:** `Gastrite crónica` e `Adenocarcinoma gástrico`, identificados por conteúdo e por serem os únicos slides do estômago) · 07 Cirrose · 08 CHC · 09 Duodenite crónica · 10 Crohn · 11 Apendicite aguda · 12 Adenocarcinoma de cólon · **13 Câncer de pâncreas · 14 Pancreatite crónica** · 15 Nefroblastoma · 16 Pielonefrite crónica.

Site (`ap2pb01–18`, 18 blocos): gástrico e cólon aparecem **desdobrados em 2** (difuso/intestinal; mucinoso/não mucinoso) e, **nos blocos 15 e 16, a pancreatite crónica vem ANTES do adenocarcinoma de pâncreas — ordem INVERSA à dos slides (13 = câncer, 14 = pancreatite)**.
**Decisão:** NÃO reordenar. Os ids `ap2pb15/16` carregam âncoras, vinhetas, o tema da Nova Era (`cap = ((n−1) mod 6)+1`) e marcações potenciais de alunos; trocar a ordem mexeria nos ids ou duplicaria o conteúdo. Registrado como **pendência de decisão de José** (se quiser a ordem dos slides, é uma tarefa própria com migração de âncoras).

## 4 · Matriz por slide → bloco → o que entrou

| Slide | Tema | Bloco do site | Texto lido hoje | Mudança nesta rodada |
|---|---|---|---|---|
| 01 | Ca epidermoide de língua | 01 | ✅ | Nenhuma de conteúdo; glossário em toda a matéria |
| 02 | Adenoma pleomorfo | 02 | ✅ | **+1 foto com atlas (4 pontos)** + ficha oficial do doc B; glossário |
| 03 | Adenocarcinoma esofágico | 03 | ✅ | **+2 fotos** (1 com atlas de 3 pontos; 1 sem pontos, baixa definição) + ficha; glossário |
| 04 | Ca epidermoide de esôfago | 04 | ✅ | Glossário (sem foto nova) |
| 05* | Gastrite crónica | 05 | ✅ | **+1 foto com atlas (3)** + ficha; glossário |
| 06* | Adenocarcinoma gástrico (difuso e intestinal) | 06 e 07 | ✅ | Bloco 07: **+1 foto com atlas (3)** + ficha; glossário |
| 07 | Cirrose hepática | 08 | ✅ | Glossário |
| 08 | CHC | 09 | ✅ | **+1 foto (sem pontos)** + ficha; glossário |
| 09 | Duodenite crónica | 10 | — (conferido em 24/10) | **+1 foto com atlas (3)** + ficha; glossário |
| 10 | Crohn | 11 | — | **+1 foto com atlas (4)** + ficha; glossário |
| 11 | Apendicite aguda | 12 | — | Glossário (sem foto nova) |
| 12 | Adenocarcinoma de cólon | 13 e 14 | — | Bloco 13: **+1 foto com atlas (4)** + ficha (subtipo da foto NÃO especificado); glossário |
| 13 | Câncer de páncreas | 16 | ✅ | **Conteúdo novo:** quadro «em uma olhada», genes (KRAS, p16/CDKN2A, SMAD4, TP53, BRCA2), PanIN, localização, fatores de risco, macro/micro; **+1 foto** (sem pontos); advertência «só ficha» corrigida |
| 14 | Pancreatite crónica | 15 | ✅ | **Conteúdo novo:** causas, genes (PRSS1, SPINK1, CFTR, CPA1/CEL, IgG4), quadro achado→consequência, caso; **+1 foto** (sem pontos); advertência corrigida |
| 15 | Nefroblastoma | 17 | por nome | **+1 foto** (sem pontos) + ficha |
| 16 | Pielonefrite crónica | 18 | por nome | **+1 foto com atlas (3)** + ficha |

## 5 · Fotos da pasta «Laminas» (16): arquivo → identificação → destino → situação

Todas: foto de celular de campo circular de microscópio, sem escala nem aumento; **identificação = nome do arquivo**. Recorte quadrado em `assets/img/anatoprat2/lam-fotos-<slug>.webp` (≤ 777 px, ≤ 127 KB).

| Arquivo | Dx (pelo nome) | Destino | Situação |
|---|---|---|---|
| tumor de wilms - nefroblastoma | Nefroblastoma | bloco 17 | **Utilizada** (vista, sem pontos: 3 componentes não delimitáveis) |
| Tumor mixto de glandula salival (2) | Adenoma pleomorfo | bloco 02 | **Utilizada + atlas 4 pontos** (parótida normal, cápsula, estroma mixoide, luzes ductais) |
| Adenocarcinoma de esofago 2 | Adenocarcinoma esofágico | bloco 03 | **Utilizada + atlas 3 pontos** |
| Adenocarcinoma de esofago | Adenocarcinoma esofágico | bloco 03 | **Utilizada sem pontos** (baixa definição; não se atribuem estruturas) |
| Gastrite cronica | Gastrite crónica | bloco 05 | **Utilizada + atlas 3 pontos** |
| Carcinoma papilar de  tiroides | Ca papilar de tireoide | **bloco 20 (novo)** | **Utilizada + atlas 3 pontos**; núcleos NÃO se resolvem |
| Hepatocarcinoma | CHC | bloco 09 | **Utilizada sem pontos** (baixo detalhe) |
| Adenocarcinoma gastrico do tipo intestinal | Adenoca gástrico intestinal | bloco 07 | **Utilizada + atlas 3 pontos** |
| Duodenitis cronica | Duodenite crónica | bloco 10 | **Utilizada + atlas 3 pontos** |
| Enfermidad de cronh | Crohn | bloco 11 | **Utilizada + atlas 4 pontos** |
| Pancreatitis Cronica | Pancreatite crónica | bloco 15 | **Utilizada sem pontos** (artefato óptico nas bordas) |
| Adenocarcinoma de pancreas | Adenoca de páncreas | bloco 16 | **Utilizada sem pontos** (baixo contraste) |
| Pielonefritis cronica | Pielonefrite crónica | bloco 18 | **Utilizada + atlas 3 pontos** |
| Tiroides de Hashimoto | Tireoidite de Hashimoto | **bloco 19 (novo)** | **Utilizada + atlas 3 pontos** |
| Codiloma acuminado | Condiloma acuminado | **bloco 22 (novo)** | **Utilizada + atlas 4 pontos** (grafia do arquivo anotada) |
| Adenocarcinoma de colon | Adenoca de cólon | bloco 13 | **Utilizada + atlas 4 pontos**; **subtipo (mucinoso ou não) NÃO consta do nome**: usada como vista geral, sem ensinar mucina nem necrose |

**Atlas interativos novos: 11, com 37 pontos.** Cada ponto foi colocado olhando a imagem (coordenadas em % do recorte quadrado) e a explicação diz o que aparece **e o que não se resolve** naquele aumento. Teste de navegador: os 37 abrem legenda, explicação e zoom; nenhum par de pontos se sobrepõe. Pontos que dependem de interpretação (p. ex. «hendidura» no Crohn) estão escritos como «compatível com».
**Imagens existentes preservadas:** nenhuma removida (110 fontes de imagem antes → 126 agora; 338 → 365 tags `<img>`; as 27 novas são 16 fotos + 11 imagens de zoom do atlas).

## 6 · Documentos A e B: página a página → destino

| Doc/pág. | Láminas | Destino |
|---|---|---|
| A p.1 | Atrofia testicular · Hipertrofia cardíaca · HPB · Bocio coloide · Esôfago de Barrett | Atrofia e HPB → **bloco 23**; bocio → **bloco 19**; hipertrofia cardíaca e Barrett → **fora da sequência pedida** (AP I Práctica já os tem) |
| A p.2 | IAM · Pulmão (TB) · Pancreatite aguda · Colesterolose · Pele (melanoma) | Melanoma → **bloco 22** (com ressalva de fonte); demais → fora da sequência |
| A p.3 | Esteatose · Aterosclerose · Pneumonia em resolução · Apendicite aguda · Orquite | Orquite → **bloco 23**; apendicite → já no bloco 12; demais fora |
| A p.4 | Cirrose · Pielonefrite crónica · Hashimoto · Gastrite · Duodenite | Cirrose, pielonefrite, gastrite, duodenite → fichas oficiais nos blocos 08*/18/05/10; Hashimoto → **bloco 19** |
| A p.5 | Pancreatite crónica · Endometriose · Cervicite crónica · Mastite granulomatosa · Crohn | Pancreatite e Crohn → blocos 15/11; endometriose, cervicite, mastite → **bloco 21** |
| A p.6 em diante | — | **NÃO lidas** (sem texto extraível) |
| B p.1 | Lipoma · Leiomioma · Teratoma testicular · Teratoma ovárico · Hemangioma | Lipoma, hemangioma → **bloco 22**; leiomioma, teratoma ovárico → **bloco 21**; teratoma testicular → **bloco 23** |
| B p.2 | Adenoma pleomorfo · Adenoma folicular · Condiloma · Adenoma tubular de cólon · Cistoadenoma mucinoso | Pleomorfo → bloco 02; adenoma folicular → **bloco 19**; condiloma → **bloco 22**; adenoma tubular → **fora da sequência** (sem bloco); cistoadenoma → **bloco 21** |
| B p.3 | Ca escamoso de pele · de língua · de esôfago · Adenoca esofágico · Gástrico difuso | Pele → **bloco 22**; língua/esôfago/esofágico/gástrico → blocos 01/04/03/06 |
| B p.4 | Gástrico intestinal · CHC · Adenoca de páncreas · Colon mucosecretante · Colon não mucosecretante | Blocos 07/09/16/14/13 |
| B p.5 | Wilms · Ca papilar · Ca medular · CDIS · Ca ductal invasivo | Wilms → 17; papilar/medular → **bloco 20**; CDIS/invasivo → **bloco 21** |
| B p.6 | Ca escamoso de cérvix · Adenoca de próstata · Leiomiossarcoma · **Liposarcoma (ficha EM BRANCO)** · Seminoma | Cérvix, leiomiossarcoma → **bloco 21**; próstata, seminoma → **bloco 23**; liposarcoma → **bloco 22 como PENDENTE** (sem descrição) |
| B p.7 | Carcinoma epidermoide (sic) de células pequenas de pulmão | **Fora da sequência pedida** (pulmão): pendente de decisão de José |

**Discrepâncias de fonte encontradas e registradas na página (não escondidas):** (a) doc A p.2, pulmão: a descrição da «tuberculose» fala de miocardiócitos (texto copiado de outra lámina) → não usada; (b) doc B p.1: teratoma testicular listado entre benignas mas descrito com «alta malignidade» → pendente (bloco 23); (c) doc A p.3: orquite rotulada «aguda» com predomínio linfoplasmocitário → pendente (bloco 23); (d) doc A p.2: melanoma sem descrição de atipia → pendente (bloco 22); (e) doc B p.1: hemangioma com «epitélio plano simples» → termo pendente; (f) doc B p.5: «plegamento da membrana celular» (carcinoma papilar) → pendente; (g) doc B p.6: liposarcoma vazio.

## 7 · O que foi feito por etapa

**Etapa 2–3 (conteúdo e organização).** Cada lámina nova segue: **Área → Órgão → Processo → Descrição oficial (adaptada em bullets com negrito nos achados) → Diagnóstico → «Qué buscar» → «Lo más característico» → vistas/atlas**, com **quadro comparativo** no início do bloco. Para os 12 blocos existentes que receberam foto, a ficha oficial do documento novo entrou na mesma ordem. **Sintetizado:** nos blocos 19–23 todo o conteúdo é a descrição oficial em bullets + comparativo (nada maior que o documento). **Não reescritos nesta rodada:** o texto de ensino dos blocos 01–14, 17 e 18 (já têm «Desde cero», ficha, lámina em detalhe, casos e perguntas); a re-síntese integral desses blocos fica como **continuação** (§10), para não alterar de uma vez ensino, perguntas e âncoras.
**Blocos 15 e 16:** as advertências «só há a ficha» ficaram desatualizadas com os slides 14 e 13 e foram **corrigidas**; entram quadros «em uma olhada» e «o que a diapositiva atualizada agrega».
**Etapa 6 (depois da 16).** Novos blocos: **19 Tireoide · doenças (3 láminas)** · **20 Tireoide · cânceres (2)** · **21 Reprodutor feminino (10: cérvix, trompa, útero, ovário, mama)** · **22 Pele e partes moles (6)** · **23 Reprodutor masculino (6)** = **27 láminas**. **Sem perguntas nem flashcards inventados** (faltam os slides teóricos); cada bloco termina com «Qué falta de los próximos materiales».
**Etapa 5 (glossário).** **295 termos clicáveis** (19 que já existiam + 276 novos), **69 termos distintos**, definição curta e única por termo em toda a matéria; no máx. 2 aparições por termo e bloco, **fora** de perguntas, respostas, flashcards, títulos, legendas e atlas, sem aninhar. Incluídos os pedidos por José que aparecem no material: pérola de queratina, conteúdo/estroma mixoide, linitis plástica, intraepitelial, granuloma, granuloma não caseificante, necrose caseosa (só aparece «necrosis caseosa»), além de coilocitos, desmoplasia, metaplasia, displasia, tiroidização, psamoma, vidro esmerilado, centro germinativo, cribiforme, fila india, etc. «Coroa linfocitária» e «necrose caseificante» **não aparecem** no material, então não receberam marcação (há «halo/corona de linfocitos» e «necrosis caseosa»).

## 8 · Nova Era (integração) — registrada e testada, nada ativado

- `rm-materia-sistema.js`: `clasificarAP2P` aceita agora `ap2pb01–ap2pb23` (`cap = ((n−1) mod 6)+1`); blocos **21 e 23 sem vinheta** (`vig: null` → logotipo) porque não há foto identificada; vinhetas **`vb-19`, `vb-20`, `vb-22`** (480×480, recortes das fotos de Hashimoto, carcinoma papilar e condiloma).
- `VER` do `rm-pilot.js` e a tag do `index.html` **NÃO foram alterados** (as PRs #710 e #711 também mexeram nesse arquivo sem bump); o bump coordenado fica para o momento da ativação. **Matéria continua só em `CANDIDATAS`; quem libera é `rm_materia_rollout`.**
- `temas-ap2p.test.cjs` atualizado para 23 blocos (`esperado`, `nBlocos`, `semVig`).

## 9 · Marcações dos alunos (Supabase SOMENTE LEITURA, 24/11)

`SELECT count` em `user_highlights` (por `subject_slug` e por `block_id like 'ap2p%'`), `user_notes` e `user_ink_strokes` (por `subject_slug`): **0 linhas** em todas. Nada escrito. Como não há marcações, nenhuma âncora existente pode ser afetada; **mesmo assim** todo o conteúdo novo entrou no fim de cada bloco (antes das perguntas) e os blocos 01–18, banco e mazo foram verificados byte a byte (§11).

## 10 · Pendências e plano de continuidade

1. **Slides teóricos de tireoide, reprodutor feminino (incl. mama e ovário), pele e reprodutor masculino** (José vai enviar): cada bloco 19–23 tem a estrutura pronta e a lista «Qué falta». Plano: (a) comparar o slide com a ficha do bloco; (b) acrescentar «Desde cero», genes, clínica e tratamento curto **só do que o slide trouxer**; (c) criar perguntas e flashcards conforme a lei 8-A (o resumo ensina antes); (d) conferir os pontos do atlas quando chegarem fotos melhores.
2. **Fotos**: faltam as imagens identificadas de 24 das 27 láminas novas (só Hashimoto, papilar e condiloma têm). Os blocos dizem isso na própria lámina.
3. **Imagens dos slides 1–16**: não abertas (limite de 10 MB do conector); se José subir cópias compactadas, as vistas macroscópicas e microscópicas podem entrar.
4. **Ordem 13/14 vs 15/16** (§3) e **lámina do pulmão, adenoma tubular, apendicite/cirrose duplicadas**: decisão de José.
5. **Fichas com discrepância** (§6, a–g): confirmar com a cátedra.
6. **Literatura-base** não acessível: genes e percentuais das diapositivas 13/14 vêm só das diapositivas; o percentual «50–70 %» (TP53/BRCA2) ficou **sem cifra** por ambiguidade.
7. **Re-síntese dos blocos 01–14, 17, 18** (ensino mais curto, comparativos novos): próxima rodada, bloco a bloco, com consulta a marcações antes de cada edição.
8. **Perguntas novas** para os 5 blocos novos e para os casos clínicos dos slides 13/14 (5 MCQ do slide 14): próxima rodada de questões.

## 11 · Testes (resumo; resultados no Cartão de Merge da PR)

`tools/qa/ap2p-revisao/ap2p-revisao.test.py` (estático): reprodutibilidade do HTML, texto idêntico sem os glossários, ids preservados, perguntas e flashcards dos blocos 01–18 idênticos, banco e mazo idênticos byte a byte, glossário (sem aninhar, uma definição por termo), fotos (quadradas, ≤ 200 KB), atlas (pontos numerados, coordenadas, textos em texto plano), blocos 19–23 (estrutura, diagnósticos como no documento, discrepâncias visíveis).
`tools/qa/ap2p-revisao/ap2p-revisao-browser.cjs` (Chromium, 1440/820/390): imagens carregam, 37 pontos de atlas abrem legenda/explicação/zoom, ampliar vistas, **cada um dos 295 termos abre e fecha a nota dentro da tela**, sem erros nem escrita.
Além disso: `temas-ap2p`, `real-ap2p`, `integracao-ap2p`, `ap2p-final-b17-b18`, `quiz.test.cjs`, porta `anatomia-patologica-ii-practica`, `nao-ativacao`, Guard.

## 12 · Rodada «entrega completa» (25/11/2026) — acesso, imagens, editorial, registros

**Acesso (a→c).** Os PDFs < 10 MB foram baixados e examinados localmente (texto por página + imagens extraídas): `Anatopato II pratica - Final.pdf` (15 pág., **39 fotos**, fichas oficiais), `…P2.pdf` (41 fotos; só o adenoma tubular, pág. 4, aproveitado), slide 14 (pancreatite), laminários P1/slides 01/03/09/12/15/gastrite. Descoberta: o laminario **Final** traz fichas + fotos oficiais de tireoide, ginecologia, mama, mola, celíaca, Crohn, pâncreas. Documentos A e B: só **texto** (truncado); suas imagens e as páginas além do texto **não foram vistas**. Arquivos ≥ 10 MB (conector recusa; drive.google.com bloqueado pelo proxy): **não abertos** — José precisa fornecer PDF dividido ou imagens soltas (ver pendências).

**Imagens.** +36 vistas `lam-final-*`, +2 `lam-final-pancreatitis-s14-*`, +3 `lam-p2-adenoma-tubular-*`. Fundo neutro: o exterior preto do campo circular foi tornado transparente **somente** quando o contorno era um círculo limpo (máscara com verificação de IoU/preenchimento); nas demais fotos manteve-se o original. As 16 fotos do telefone foram reprocessadas igual; **nenhum pixel interno do tecido foi alterado**. Atlas: 11 → **19**; cada ponto conferido a olho sobre a imagem final (2 pontos reposicionados após o reprocessamento: cápsula da parótida e fundo microfolicular).
Por tema: tireoide (bocio, Hashimoto, adenoma folicular, papilar: 2–4 vistas + atlas), ginecologia (endometriose, leiomioma, condiloma→vulva, ca. escamoso de colo, **mola hidatiforme nova**), mama (CDIS, infiltrante), digestivo (**celíaca nova** no bloco 10, Crohn íleo ×3, **adenoma tubular novo** no bloco 13, pancreatite ×5 + atlas, adenocarcinoma pâncreas ×2 + atlas).

**Editorial.** Cuadro «⚡ En una mirada» (condensa os 4 renglones oficiais da «consigna resuelta») nos blocos 01–14, 17, 18 (15/16 já tinham); coluna «Descripción en el laminario Final» nas fichas; glossário reaplicado (279 novas ocorrências, definição única por termo).

**Ordem dos blocos 15/16 (slides 13→14).** O site tem pancreatite (slide 14) antes de adenocarcinoma (slide 13). **Não reordenado**: o número do bloco aparece em títulos de perguntas, tabelas do banco, mazos e é lido pela Nova Era (vinheta `vb-NN`, capítulo). Trocar exigiria renumerar tudo e mover porções do banco; risco para marcações/consistência sem ganho didático. **Decisão pendente de José/coordenação.** Os cruzamentos «Se confunde con» já remetem um ao outro.

**Pulmão e adenoma tubular.** Adenoma tubular: ficha P2 pág. 4 + doc. B pág. 2 → lâmina nova nos blocos 13/14 (colon). Pulmão: não há ficha/foto identificada no material aberto → **sem lugar atribuído, nada inventado**; pendente.

**Fichas contraditórias / «fila india».** Doc. B e laminario Final (pág. 11) associam «fila india» ao carcinoma de mama invasivo (Final: «infiltrante»; B: «ductal invasivo»); a bibliografia habitual a associa ao **lobulillar**. Registrado como fonte, **não corrigido nem ensinado como regra**: pendente. Também: Final pág. 7 diz **vulva** para o condiloma (B diz «piel»); Final pág. 12 esclarece «fusão de ilhotas»; Final pág. 13 diz adenoca de páncreas «moderadamente diferenciado». Mantidos: melanoma sem atipia, orquitis aguda×linfoplasmocitária, teratoma benigno×«alta malignidade», liposarcoma vazio.

**Marcações dos alunos.** Supabase só leitura: 0 grifos/notas/traços nesta matéria; todos os ids/âncoras existentes preservados (teste de integridade do texto compara com a versão original sem glossário); novas seções entram antes de `quiz-section`/`ap2pbanco`.

**Cache.** `VER` em `rm-pilot.js`/`index.html` **não** foi alterado (arquivos críticos). Antes de ativar: subir `VER` (módulo `rm-materia-sistema.js` mudou) junto com a ativação, senão alunos com cache antigo veem `clasificarAP2P` sem os blocos 19–23.

## 13 · Rodada 25/11 (2) — arquivos NÃO abertos (nomes exatos), síntese dos blocos antigos, ordem 15/16

**Arquivos que não consegui abrir (Drive, pasta do semestre) e como José pode fornecer:**
| Arquivo | Tamanho | O que foi lido | Forma mais simples |
|---|---|---|---|
| `laminário_261110_132914.pdf` (doc. A) | 50 776 482 B | só texto, págs. 1–5; imagens e págs. 6+ não | dividir em partes de ≤ 8 MB (ex. 5 págs. cada) **ou** exportar as páginas como JPG |
| `laminário - 2_260728_225030.pdf` (doc. B) | 44 664 245 B | só texto, págs. 1–7; imagens não | idem |
| `Anatopato II - Resumo Final.pdf` | 61 882 064 B | **nada** | dividir em partes ≤ 8 MB |
| Slides teóricos 02, 04, 07, 08, 10, 11, 13, 16 (pasta «Slides atualizados») | 11–18 MB cada | só texto OCR dos que o conector devolveu | cada slide dividido em 2–3 PDFs ou imagens por slide |
Como dividir (qualquer PDF): iLovePDF/Smallpdf «Dividir PDF» por intervalos, ou «Imprimir → PDF» por faixas de páginas; enviar para a mesma pasta do Drive.
`Apunte Prova Final Anatopato II - Dra. Chamorro.pdf` (279 KB) abriu: são apuntes de aluno (fonte não autorizada como autoridade) e só cobrem boca/esôfago/estômago/fígado/pâncreas; **não** trazem tireoide, mama nem testículo; nada foi usado como fonte.

**«Fila india» × literatura-base:** o único material disponível confirma só a associação na ficha (doc. B pág. 5 e Final pág. 11). A literatura-base (Robbins, 440 MB) **não abre**; os apuntes não cobrem mama. Não há como resolver a divergência aqui: fica **pendente**, sem corrigir nem ensinar como regra.

**Síntese dos blocos antigos (01–14, 17, 18).** Feita dentro do que é seguro sem reescrever o ensino já revisado: cada bloco recebe agora duas tabelas no topo — «⚡ En una mirada» (4 renglones oficiais) e «🔎 Cómo reconocerla y con qué no confundirla» (copiadas tal cual do texto do próprio bloco). O corpo longo (concepto, causas, clínica, patogenia) **não foi reescrito**: exige os slides 02, 04, 07, 08, 10, 11, 13, 16 por inteiro (acima) e consulta de marcações antes de cada edição; ficam para a rodada com esses arquivos.

**Ordem 15/16 — impedimento técnico real e solução.** (1) O id (`ap2pb15/16`) e o número visível («Bloque 15/16») estão em: marcador de seção, títulos «Preguntas · Bloque NN», tabelas do banco, títulos de mazos/decks, cruzamentos de texto e perguntas; (2) `rm-materia-sistema.js` deriva vinheta (`vb-NN`) e capítulo do **número** do id. Mover só a seção no DOM deixaria «Bloque 16» antes de «Bloque 15»; renumerar exige trocar ~30 rótulos e reordenar 3 porções do banco/mazo. **Solução proposta (rodada própria, ~1 PR pequena):** manter os ids; no DOM colocar `ap2pb16` antes de `ap2pb15`; trocar os rótulos visíveis 15↔16 (e «PÁNCREAS I/II») em todo o arquivo; reordenar as porções do banco/mazo; no `clasificarAP2P` mapear 15↔16 para a vinheta correta; rodar `temas-ap2p`, `real-ap2p`, `integracao-ap2p`. Não é risco para grifos (0 marcações; âncoras seguem pelo id), mas exige ordem de José por tocar o módulo Nova Era.

## 14 · Rodada 25/11 (3) — ordem dos slides 13 → 14 implementada (ids intactos)
`tools/qa/ap2p-revisao/reordenar.py` (idempotente, dentro de `construir.py`): (1) a seção `ap2pb16` (adenocarcinoma, slide 13) passa a vir ANTES de `ap2pb15` (pancreatite, slide 14) no DOM; (2) a linha e as porções do banco e do mazo seguem a mesma ordem; (3) rótulos visíveis «Bloque 15/16» e «PÁNCREAS I/II» trocados em todo o arquivo; (4) `rm-materia-sistema.js`: `AP2P_VIS` mostra na Nova Era o número visível (15↔16) e o capítulo correspondente; a **vinheta continua a do id** (conteúdo correto). **Ids, âncoras, imagens, 488 perguntas e 924 flashcards intactos** (teste compara conjuntos com o original). Marcações dos alunos: 0 (Supabase, só leitura); âncoras seguem por id, então continuariam válidas.
Testes: estático 426/426; navegador 54/54; `temas-ap2p` 51/51 (oráculo ajustado: número visível 15↔16 e vinheta por id); real 109/109; integração 119/119; b17-b18 186+8; porta 7/7 (layout 4 larguras, caneta/modos); nao-ativacao 39/39; gate 48/48.
**Lista curta de arquivos que continuam inacessíveis:** `laminário_261110_132914.pdf` (50 776 482 B) · `laminário - 2_260728_225030.pdf` (44 664 245 B) · `Anatopato II - Resumo Final.pdf` (61 882 064 B) · slides 02, 04, 07, 08, 10, 11, 13, 16 (11–18 MB). Divisão: partes ≤ 8 MB (Dividir PDF por intervalos de páginas) ou JPG por página. **Matéria NÃO está completa** até esses conteúdos serem conferidos.

## 15 · Tentativa de download completo (25/11/2026, rodada 4)
`download_file_content` (único equivalente disponível neste ambiente) foi tentado **sem exportMimeType** sobre `laminário_261110_132914.pdf` (id 15tzL3WM…) e `Anatopato II - Resumo Final.pdf` (id 1JiIt_k8…): ambos recusados — «over Google's 10 MB limit for downloads through this connector». Os slides (11–18 MB) têm o mesmo limite, já registrado nas rodadas anteriores; `drive.google.com` está bloqueado pelo proxy de saída e não se pede credencial ampla de Drive. **Parei de repetir.** Nada novo foi lido; nenhum conteúdo desses arquivos foi usado. Se a coordenação tem a cópia local, a forma mais simples é enviá-la para a pasta do Drive **dividida** em partes ≤ 8 MB (ou colocar os PDFs no repositório em `coordination/inbox/`, se José autorizar): `laminário_261110_132914.pdf`, `laminário - 2_260728_225030.pdf`, `Anatopato II - Resumo Final.pdf`, slides 02, 04, 07, 08, 10, 11, 13, 16.

## 16 · Rodada 25/11 (5) — PARTES recebidas (pasta Drive `1N48MKtMBBKCrVfiXzPZ70wmkMX0PkgHj`, 44 PDFs) — o que foi aberto e usado
**Acesso:** as 44 partes baixaram (`download_file_content`, todas < 10 MB) e abriram localmente (`pdftotext`, `pdfimages`, `pdftoppm`). Páginas renderizadas e examinadas: documento A págs. 1–6, documento B págs. 1–7 (**todas**); Resumo Final págs. 1–26 (**panorama em miniatura**, não transcrição); slides 02, 04, 07, 08, 10, 11, 13, 16 (109 páginas renderizadas; **texto OCR extraído** onde havia texto — slides 02 pág. 4–8, 04 pág. 1–7, 07 pág. 3–9, 08 pág. 4–11, 10 pág. 7–13, 13 pág. 6, 16 pág. 4–9 —; **as páginas manuscritas/escaneadas dos slides NÃO foram lidas uma a uma nesta rodada**).
Partes «imagem» (convertidas): `laminario_A_pag_003/004/005`, `laminario_B_pag_001/002`, `resumo_final_pag_013/021`, `slide_13_pag_003`, `slide_16_pag_003` — nitidez menor; usadas só para o aspecto geral.
**Documento A pág. 6:** página em branco (quadriculado); sem conteúdo.

**Incorporado:** 54 diagnósticos / **80 fotos** das fichas dos documentos A e B (recorte do campo circular do PDF; tecido não retocado; arquivos `lam-doc-<diagnóstico>-N.webp`, total ≈ 2,4 MB): seção «📎 Más vistas · documentos del semestre» nos blocos 01–23 (cada foto identificada pela ficha da sua página; sem atlas novo: a baixa resolução impede localizar estruturas com segurança) e **bloco 24 «Otras láminas del semestre»** (9 láminas sem bloco na sequência: corazón ×2, **pulmón ×3 (tuberculosis, neumonía en resolución, ca. de células pequeñas)**, aterosclerosis, esteatosis, colesterolosis, pancreatitis aguda). Origem por foto: página do documento indicada em cada lámina na página; mapa completo em `tools/qa/ap2p-revisao/docmap.json`.
**Resolvido:** a ficha «Tuberculosis» (doc. A pág. 2) traz impressa a descrição do miocardio (erro da fonte); sob ela há uma **descrição manuscrita** («granuloma caseoso compuesto por centro necrótico, células epitelioides, cél. gigantes de Langhans, halo de linfocitos y fibroblastos»), transcrita no bloco 24 e marcada como pendente de confirmação pela cátedra.
**Resumo Final (26 pág.):** apuntes manuscritos sobre **patologia do fígado** (hiperplasia nodular focal/regenerativa, hemangioma cavernoso, adenoma hepático e subtipos, tumores malignos, carcinoma hepatocelular, colangiocarcinoma; marcações «PROVA»). **Não integrado** nesta rodada: conforme a Lei de Atualização Contínua exige transcrição fiel página a página, verificação científica e fusão com os blocos 08–09; fica **pendente** (próxima rodada). Nenhum conteúdo foi copiado.
**Slides 02, 04, 07, 08, 10, 11, 13, 16:** baixados e abertos; a revisão profunda do corpo dos blocos antigos contra cada página manuscrita **não foi concluída** (ver acima). Registro honesto: estes blocos continuam com o ensino das rodadas anteriores (24/10, 19/11) + tabelas-resumo; **a matéria não está completa**.
**Pulmão:** tuberculosis, neumonía en resolución e carcinoma de células pequeñas → bloco 24 (sem teoria de pulmão no material recebido). **Adenoma tubular:** blocos 13/14 (ficha B pág. 2 + foto).

## 17 · Rodada 25/11 (6) — leitura visual dos slides, Resumo Final de fígado, o que foi e NÃO foi lido
**Resumo Final (apuntes de fígado):** `resumo_final_pag_001…026` lidas **uma a uma a 130 dpi** (p1–2 capa/título; p3–26 conteúdo). Transcrição completa e fiel em `coordination/source-packs/anatomia-patologica-ii-practica-resumo-final-figado-transcricao-2026-11-25-v1.md`. Nenhum trecho ilegível; dúvidas de leitura registradas (p12 «>10 cm», p17 40 %/60 %, p20 «porta central», p23 «VCJ»→VCI). **Integrado** ao bloco 09 («🧩 Nódulos y tumores del hígado · el mapa completo»: 6 tabelas + notas): hiperplasia nodular focal/regenerativa, hemangioma cavernoso (+ calcificação distrófica × metastásica), adenoma hepático e 3 subtipos, complemento do CHC, colangiocarcinoma (Klatskin), metástase hepática, hepatoblastoma. Comparado com blocos 08–09 (que já cobriam CHC/AFP/aflatoxina/colangiocarcinoma de passagem), com o **slide 08** (ficha + caso clínico do CHC, coerentes) e com a bibliografia habitual. **Divergências sinalizadas na página:** (1) ruptura do adenoma «gera peritonite» no apunte × hemoperitônio habitual; (2) tamanho «>10 cm» do adenoma; (3) 40 %/60 % de mutações β-catenina/p53; (4) «VCJ»→VCI. As marcas «PROVA» do apunte **não** foram expostas ao aluno. Sem lâmina/foto dessas lesões nos documentos: nada inventado.
**Slides lidos visualmente nesta rodada:** `slide_02_pag_001-003` (p1–3, **lidas**: adenoma pleomorfo; os números do slide — 60 %, ≤6 cm, recidiva 25 %/4 %, 2 %/10 % — **já estavam** no bloco 02) e `slide_02_pag_004-008` (texto OCR; p8 quase em branco); `slide_04_pag_001-007` (p1–7 **lidas**: ca. epidermoide de esôfago, caso clínico, microscopia anotada; consistentes com o bloco 04) e `slide_04_pag_008-010` (**em branco**, só moldura/marca d'água); `slide_07_pag_001-004` (**lidas**: cirrose — causas, patogenia, microscopia anotada, ficha, macro micro/macronodular; consistentes com o bloco 08).
**Slides NÃO lidos visualmente nesta rodada (apenas baixados, renderizados e, onde havia texto embutido, OCR):** `slide_07_pag_005-009` (p7 e p9 quase em branco), `slide_08_pag_001-011` (texto OCR da ficha/caso do CHC conferido; p1–3 e demais não vistos), `slide_10_pag_001-013`, `slide_11_pag_001-004`, `slide_13_pag_001-006`, `slide_16_pag_001-009`. **Pendência por arquivo/página:** ler essas páginas e conferir o corpo dos blocos 09–18 contra elas.
**Imagens dos slides:** do slide 02 pág. 3 foram extraídas 2 micrografias já rotuladas pelo próprio slide (parênquima da parótida, cápsula fibrosa, adenoma, tecido mixoide frouxo) → **2 atlas novos no bloco 02** (pontos só nas estruturas rotuladas pelo slide). Origem: `slide_02_pag_001-003.pdf`, pág. 3 (imagem incorporada; fundo escuro retirado só fora do círculo).

## 18 · Rodada 26/11 — leitura visual dos slides restantes (em miniatura/2–4 páginas por imagem; texto fino pode ter escapado)
Lidos nesta rodada (além dos da seção 17): `slide_07_pag_005-009` (caso clínico e microscopia da cirrose, perguntas/justificativas — **consistentes** com o bloco 08: bilirrubina 3,8, albumina 2,4, plaquetas 85.000, Masson, Mallory-Denk, célula estrelada/Disse), `slide_08_pag_001-004` + `005-010` (CHC: fatores de risco, macro, patrões trabecular/pseudoglandular/compacto, invasão vascular; ficha + caso clínico; **consistentes** com o bloco 09), `slide_10_pag_001-004` (Crohn: **4 itens que o bloco não destacava** → caixa «Lo que agrega el slide 10» no bloco 11: metaplasia seudopilórica e de Paneth, ausência de granuloma não descarta, Crohn metastásico, extraintestinais, ~20 % debut em FID), `slide_11_pag_001-004` (apendicite: classificação catarral/supurada/gangrenosa/perforada, infiltrado neutrofílico na muscular, ficha; **consistentes** com o bloco 12), `slide_13_pag_001-004` (adenocarcinoma de pâncreas; **resolvido:** o «50–70 %» está na linha de **TP53** e BRCA2 não tem cifra → bloco 16 atualizado), `slide_16_pag_001-004` (pielonefrite crônica: obstrutiva/refluxo, cicatrizes heterogêneas, tireoidização, glomeruloesclerose, esclerose vascular; **consistentes** com o bloco 18).
**Ainda NÃO lidos visualmente:** `slide_10_pag_005-013` (p12–13 em branco; p5–11 não vistas), `slide_13_pag_005-006`, `slide_16_pag_005-009` (p5 e p9 quase em branco; p6–8 não vistas), `slide_11_*` já lido; `slide_07_pag_008` visto, `slide_07_pag_007/009` quase em branco.
**Divergência registrada:** a mensagem do slide 07 («Tiempo de protrombina/INR 1,8») e demais valores do caso coincidem com o bloco 08; nenhuma divergência nova de ciência encontrada nas páginas lidas.

## 19 · Rodada 26/11 (2) — páginas dos slides lidas nesta rodada e o que mudou por bloco
**Lidas visualmente (miniatura/2–4 páginas por imagem):** `slide_08_pag_001-004` e `005-010` (CHC; p11 em branco) — consistentes com o bloco 09; `slide_10_pag_001-011` (Crohn: macroscopia, microscopia anotada, granulomas, fissura transmural, ficha, mnemônica ASCA(+)/ANCA(−), caso clínico, perguntas e justificativas; p12–13 em branco) → **bloco 11** recebe a caixa «Lo que agrega el slide 10» (metaplasias seudopilórica e de Paneth, ausência de granuloma não descarta, Crohn metastásico, extraintestinais, serologia, caso do slide); `slide_16_pag_001-008` (pielonefrite crônica + caso e perguntas de **glomerulonefrite crônica**; p9 quase em branco) → **bloco 18** recebe a caixa «Lo que agrega el slide 16» (contraste pielonefrite × glomerulonefrite crônica; o caso do slide é de GN crônica, a ficha é de pielonefrite: registrado); `slide_13_pag_001-004` → bloco 16: TP53 «≈50–70 %» (linha do TP53 na página original; BRCA2 sem cifra); `slide_11_pag_001-004` e `slide_07_pag_001-009` (p7 e p9 em branco) — consistentes com os blocos 12 e 08.
**Ainda não lidos página a página:** `slide_13_pag_005-006` (p6 quase em branco), `slide_16_pag_009` (quase em branco). Ilegível: nenhum trecho.
**Mudanças por bloco (esta rodada):** 02 (+2 atlas do slide 02), 09 (mapa de nódulos e tumores do fígado do Resumo Final), 11 (slide 10), 16 (TP53), 18 (slide 16), 24 (novo). Demais blocos: conferidos e sem mudança de conteúdo.
**Fotos de baixa qualidade que continuam assim:** documentos A págs. 3–5 e B págs. 1–2 (partes «imagem»); os originais só existem dentro dos PDFs de 44–50 MB que o conector não baixa inteiros; sem melhoria possível sem os originais. Fotos A/B ficam sem atlas.
**Divergências (fonte × confirmado):** «fila india» (B pág. 5, Final pág. 11 = fonte; bibliografia habitual diverge → pendente), tuberculose (descrição impressa do miocárdio × manuscrita → pendente), «epidermoide de células pequeñas» (nomenclatura do documento, não confirmada), teratoma testicular («benigno» × «alta malignidade»), orquite («aguda» × predomínio linfoplasmocitário), melanoma (processo «acumulação», sem atipia descrita): **todos mantidos como a fonte escreve e marcados pendentes de confirmação da cátedra**; nenhum apresentado como fato.
**iPad/Safari e preview:** não testados (ambiente sem WebKit/iPad); testes de navegador em Chromium 1440/820/390; a matéria só vai a preview privado por ordem de José.

## 20 · Rodada 26/11 (3) — PDFs `MELHOR_QUALIDADE_*` (250 dpi), páginas restantes e conflito com a main
**PDFs abertos e comparados:** `MELHOR_QUALIDADE_A_p3_250dpi.pdf`, `…A_p4…`, `…A_p5…`, `…B_p1…`, `…B_p2…` (cada um 1 página, imagem única 2066×2921 px a 250 dpi; antes 1653×2337 a 200 dpi). A detecção de círculos reencontrou **exatamente** as mesmas fotos e a mesma ordem fichas→fotos (A3 8, A4 9, A5 10, B1 7, B2 6 = 40), e o texto OCR das fichas coincide com o já usado. **O que melhorou:** +25 % de pixels por lado (círculos de ~360 px → ~450 px), bordas e fundo mais limpos; **nenhum detalhe microscópico novo** (o conteúdo continua sendo o mesmo raster, apenas mais definido). Substituídos os 40 arquivos `lam-doc-*` (mesmos nomes/ids, ≤ 60 KB cada); **sem atlas novo** e sem estruturas marcadas (a resolução não permite localizar com segurança).
**Fotos que continuam limitadas:** todas as de A págs. 3–5 e B págs. 1–2 (aspecto geral apenas).
**Slides — páginas que faltavam:** `slide_13_pag_005` (duodenite como achado frequente em tumor de cabeça de pâncreas + macro «câncer em cabeça de pâncreas» — **já coberto** no bloco 16), `slide_13_pag_006` (ficha do adenocarcinoma de pâncreas, coerente) e `slide_16_pag_009` (resposta 3 do caso de glomerulonefrite crônica, coerente com o bloco 18). **Todas as páginas dos slides 02, 04, 07, 08, 10, 11, 13 e 16 foram agora lidas** (algumas em miniatura; nenhum trecho ilegível; páginas em branco: 04 p8–10, 07 p7 e p9, 08 p11, 10 p12–13).
**Conflito com a main:** `docs/layout-ensaio/inventario.json` (a main atualizou outras linhas). Resolvido tomando a versão da main como base e **regenerando só a linha da AP II Práctica** (`inventario.cjs` + substituição); o resto do arquivo é o da main, byte a byte. Matéria Teórica e demais arquivos: não tocados (a PR só altera arquivos do ESCOPO).

## 21 · Auditoria das 61 linhas médicas sinalizadas pelo Guard (Lei 6), avisos de escopo, efeito do merge/deploy e validação segura (26/11/2026)
**Método:** reproduzi localmente a regra do Guard (`collect_medical_diff`: número com unidade, letra de resposta, afirmação terapêutica) sobre as linhas adicionadas ao HTML da matéria (`git diff origin/main..HEAD`, **61 linhas**; o pacote do Guard mostra só 60). Cada linha foi comparada em texto plano com a versão da `main`.
**Resultado:** **45 das 61 já existiam na `main`** — são alternativas de resposta e trechos de casos dos blocos antigos que aparecem como «adicionados» só porque (a) os blocos 15/16 mudaram de posição (ordem dos slides 13→14, banco e mazo na nova ordem) ou (b) o glossário clicável envolveu uma palavra da linha. Conferido também por teste (`ap2p-revisao.test.py`): as 488 perguntas e os 924 flashcards são **os mesmos** do original (comparação por conjunto, sem glossário). **16 linhas são realmente novas** e estão auditadas abaixo.
| # | Linha nova (resumo) | Fonte | Conferência / decisão |
|---|---|---|---|
| 3 | HNF: «mulheres de 30–50 anos (según el apunte)» | Resumo Final p4 | Bate com o apunte; atribuição já explícita. Mantida. |
| 4 | CHC: «homens > 60 anos» | Resumo Final p16 | **Corrigido:** agora «dado do apunte». |
| 5 | AFP elevada em ~50 % dos avançados | Resumo Final p20 | **Corrigido:** «cifra do apunte; a bibliografia dá faixa parecida, algo maior». |
| 6 | Mutações β-catenina ~40 % / p53 ~60 % | Resumo Final p17 | Já marcada «cifras sem confirmar»; não usada como regra. |
| 7 | Colangiocarcinoma: 50–60 % periilar (Klatskin), 20–30 % distal, ~10 % intra-hepático | Resumo Final p25 | Coincide com a bibliografia habitual. Mantida. |
| 8 | Nota de divergências (peritonite × hemoperitônio) | Resumo Final p10 × bibliografia | Divergência declarada; sem cifra. Pendente da cátedra. |
| 12–14 | Crohn: caso do slide (26 anos, fumadora, FID, fístula perianal); «~20 % debuta com dor em FID e febre»; extraintestinais | `slide_10_pag_001-004`, `005-011` | Lidos na página original; coerentes. A cifra de 20 % é **do slide** (dito na própria linha). |
| 15 | «La cátedra lo divide en dos formas según la mucina» | texto já existente (bloco 14) | Só glossário. |
| 16 | Pâncreas: KRAS > 90 %, p16/CDKN2A ≈ 95 %, SMAD4 ≈ 55 %, TP53 ≈ 50–70 %, BRCA2 sem cifra | `slide_13_pag_001` (lido na página original) | Coincide com a bibliografia habitual (KRAS > 90 %, CDKN2A ~95 %, SMAD4 ~55 %, TP53 50–75 %). |
| 17 | «Doença de idosos: 80 % entre 60–80 anos»; fatores de risco | `slide_13_pag_001` | Conferido no slide. |
| 18 | Localização: cabeça 60 %, corpo 15 %, cauda 5 %, difuso 20 % | `slide_13_pag_001` | Conferido no slide; soma 100 %. |
| 19 | Nota «TP53 50–70 %; BRCA2 sem cifra» | `slide_13_pag_001` | Resolve a ambiguidade antiga. |
| 30 | Caso da diapositiva 14 (52 anos, álcool > 15 anos, dor epigástrica com irradiação, esteatorreia) | slide 14 (leitura de 24/11) | Texto do slide; coerente. |
| 41 | GN crônica do slide 16: creatinina 5,8 mg/dL, BUN 68, TFGe 11 mL/min, proteinúria 1,8 g/24 h «não nefrótica» | `slide_16_pag_001-002`, `004-009` | Conferido linha a linha na página original; é caso de **GN crônica** (contraste), declarado na própria caixa. |
**Nenhuma dose, tratamento ou gabarito novo foi criado.** As 45 linhas de resposta continuam apontando para a mesma alternativa correta (comparação de conjunto + `gabaritos` do Guard: válidos, sem alternativa duplicada).
**Avisos de escopo (2):** (1) *«a tarefa não existe em `coordination/tasks.json`»* — a PR não está registrada no arquivo de coordenação; efeito: o Guard não consegue checar reserva de arquivos por tarefa (o ESCOPO do corpo da PR **foi verificado**: «todos os 165 arquivos alterados estão dentro do escopo declarado»). Não editei `tasks.json` (arquivo compartilhado/crítico, risco de conflito com outros agentes): registrar é decisão da coordenação. (2) *«tarefa neurologia-p0-fechamento-2026 não declara arquivos»* — aviso **pré-existente do registro** (outra tarefa), sem relação com esta PR.
**O Cartão do Coordinator na PR está desatualizado:** os comentários «REPROVADO … 1 arquivo fora do escopo» são de 25/11, sobre os HEADs `b807b0e5` e `b0b458b4`, antes de o ESCOPO listar a transcrição do Resumo Final; o Guard atual (HEAD `6b7e6ef1`, 26/11 17:29) **passou**.
**Efeito real do merge + deploy (verificado no código e em leitura no Supabase):**
- A matéria **já está no catálogo** e é servida por `get-materia` (`Cache-Control: private, no-store`) a quem tem a matéria liberada e dentro da validade (`my_active_subjects`). Não existe chave por conta para o *conteúdo* do HTML: **após o deploy, todos os alunos com acesso verão a versão nova no próximo carregamento** (hoje há 20 linhas de acesso a esta matéria em `user_subjects`, algumas podem estar vencidas). O HTML passa de 1,14 MB para 1,49 MB (gzip 247 KB → 311 KB).
- **O que eles veriam:** 6 blocos novos (19–24), tabelas-resumo no topo dos blocos 01–18, dezenas de fotos identificadas e 21 atlas, mapa de nódulos e tumores do fígado (bloco 09), aportes dos slides 10 e 16 (blocos 11 e 18), TP53 no bloco 16, definições ao toque, pâncreas na ordem dos slides (bloco 15 = adenocarcinoma, 16 = pancreatite). **Não muda:** perguntas, flashcards, banco, ids.
- **Ativação para outras contas (Nova Era/caneta/layout): nenhum risco encontrado.** (a) `rm_materia_rollout` **não tem linha** para `anatomia-patologica-ii-practica` (consulta SELECT) ⇒ `get-pilot-flags` nega layout/caneta/tema a todos; (b) `rm-pilot.js`, `index.html` e `VER` **não foram alterados**; (c) o único arquivo de site além do HTML é `rm-materia-sistema.js` (+3 linhas, 1 função específica da AP II Práctica, só executa se o servidor liberar o layout para essa matéria); (d) nenhuma imagem existente foi sobrescrita (160 arquivos **novos**, 0 substituídos) ⇒ sem problema de cache de imagem (`/assets/img/*` é `immutable`); (e) testes `nao-ativacao` 39/39 e `gate-por-materia` 48/48. **Cache:** o HTML não é cacheado; `rm-materia-sistema.js` cacheia 7 dias, mas só importa quando o layout estiver ligado — por isso o `VER` sobe **na ativação**.
**Prévia (Deploy Preview) cancelada — investigação:** os checks do Netlify desta PR (`Pages changed`, `Header rules`, `Redirect rules`, todos `neutral`, 9 s: 16:59:58→17:00:07 de 26/11) e o comentário «Deploy Preview … canceled» têm o mesmo padrão das PRs #462, #465, #470 e #473 (ver `docs/caneta-456/PREVIEW-E-PUBLICACAO.md` §2). O repositório **não** define `ignore` no `netlify.toml` ⇒ o cancelamento vem da **configuração do site no painel do Netlify** (Deploy Previews desligado ou *Ignore builds*), não de erro desta PR. Do ambiente do Claude não é possível abrir o painel nem `*.netlify.app` (proxy 403): **causa exata não verificada**.
**Como validar com segurança antes de publicar (sem ativar para outras contas):**
1. **Offline, zero escrita, zero rede** (recomendado, já usado nos testes): `git checkout claude/ap2p-revisao-integral && NODE_PATH=$(npm root -g) RM_SHOTS=/pasta/capturas node tools/qa/ap2p-revisao/ap2p-revisao-browser.cjs` — abre a matéria real num servidor local com Supabase simulado, em 1440/820/390 px, clica **cada** ponto de atlas e **cada** termo do glossário e grava capturas; `python3 tools/qa/ap2p-revisao/ap2p-revisao.test.py` confere conteúdo e preservação (541 verificações). Rodar `sh tools/qa/pre-voo/porta-da-materia.sh anatomia-patologica-ii-practica` confere layout/caneta/âncoras sem ligar nada.
2. **Preview real do Netlify (se José quiser):** Netlify ▸ `repassomed` ▸ Deploys ▸ ver o motivo do cancelamento; Site configuration ▸ Build & deploy ▸ Deploy Previews = «Any pull request…»; variáveis de ambiente com escopo *Deploy previews*; login com conta de teste. **Atenção:** o preview usa o **mesmo Supabase de produção** — não grifar/anotar/riscar com conta real (grifos gravam). Esta matéria tem 0 marcações hoje.
3. **Plano de publicação com reversão:** só por ordem de José; depois do deploy, abrir a matéria com a própria conta e conferir blocos 09, 15/16, 24, um atlas e um termo de glossário (smoke test); **reversão em 1 clique:** Netlify ▸ Deploys ▸ deploy anterior ▸ *Publish deploy* (ou `git revert -m 1`). Como as marcações atuais são 0 e nenhum dado é migrado, a reversão não deixa resíduo.


---

## 22 · ADENDO p10 (30/11/2026) · correções de contagem, correções científicas, imagens e atlas — **prevalece sobre as seções anteriores em caso de divergência**

Texto histórico acima mantido como registro; o que segue corrige e restringe afirmações da #719 (cadeia empilhada p01–p10 em substituição, **sem merge**; decisão de integração é só de José).

### 22.1 Contagens (verificadas por script no HTML da `main`)
| Item | Valor correto | Observação |
|---|---|---|
| Flashcards nos blocos 01–18 | **308** únicos (308 ocorrências; 308 por conteúdo normalizado) | |
| Flashcards no mazo | **616 ocorrências = 308 únicos × 2** | 1.ª metade do mazo (blocos 01–07 + ruleta) 310 = 155 × 2; 2.ª («Parcial 2», blocos 08–18 + ruletas Parcial 2/Final) 306 = 153 × 2; cada carta aparece **uma vez no deck do seu bloco e uma vez na «Ruleta de láminas»** (o mesmo baralho embaralhado); nenhuma carta nas duas metades |
| Flashcards, total de ocorrências no HTML | **924** (= 308 + 616) | o «462» do texto anterior era **inferência incorreta (924 ÷ 2)** e fica **retirado** |
| Perguntas | **244 únicas / 488 ocorrências** (244 nos blocos + 244 no banco geral; conjuntos idênticos) | |
| Blocos novos 19–24 | **sem perguntas novas** | nenhuma pergunta foi criada nesta revisão |
| Blocos | 24 (18 na `main`); atlas 21 (0 na `main`) | |
| Imagens | **142 novas**, 0 sobrescritas; pasta passa de 142 a 284 arquivos | «160 arquivos novos» da #719 = 142 imagens + **16 ferramentas** (`tools/qa/ap2p-revisao/`) + **2 packs**; **«143» não reconciliado** |

### 22.2 Correções científicas obrigatórias (coordenação, 30/11) — texto do site alterado na p06
| Item | Antes | Agora | Fonte acessada nesta sessão |
|---|---|---|---|
| TP53 «50–70 %» (bloco 16, slide 13) | atribuído a TP53, «BRCA2 sem cifra» | **cifra retirada**; marcado «pendente de verificação na página original» | OCR do slide 13 no Drive: «BRCA2 … Suprimido en 50-70 % ✓ TP53»: ordem ambígua; leitura visual da #719 **não refeita** |
| HNF «mulheres de 30–50 anos» | cifra do apunte | «mais em mulheres (dado do apunte, sem faixa confirmada)» | slide `Clase 7 … Nódulos` confirma só «adultos jovens ou de meia-idade» |
| CHC «homens > 60 anos»; AFP «~50 %» | cifras do apunte | sem cifra («homens adultos mais velhos»; AFP «em parte dos casos, pode ser normal») | manuscrito ilegível pelo conector |
| β-catenina/p53 «~40 %/~60 %» | cifras do apunte (sem confirmar) | **retiradas**; mantida a ideia qualitativa (β-catenina ativada e p53 inativado) | Simulado P2 (não oficial) confirma as duas mutações, sem percentuais |
| Klatskin 50–60/20–30/10 % | cifras do apunte | **retiradas**; «mais frequente perihilar» | sem fonte acessada (Robbins **não** acessado) |
| Hemangioma «se opera se der sintomas» | conduta | «a conduta depende dos sintomas e do caso» | — |
| Metástase hepática: laboratório «não sobe bilirrubina nem transaminases» | afirmação absoluta | «exames podem ser normais ou alterados…» | — |
| GN crônica: creatinina 5,8 / BUN 68 / TFGe 11 «enfermedad renal terminal (hemodiálisis)» | rótulo a partir de valores isolados | sem rótulo «terminal»; «valores isolados não bastam; estadio exige tendência e contexto»; leitura do slide pendente | slide 16 **não localizado** no Drive |
| Metástases do câncer de pâncreas (retroperitônio, pulmão, osso) | afirmado | «não confirmado no texto extraído» | ausente no OCR do slide 13 |
A transcrição integral do Resumo Final (pack `…resumo-final-figado-transcricao…`) **preserva as cifras do apunte como «NÃO VERIFICADO»**: nenhuma delas é usada no site.

### 22.3 Linhas médicas novas (regra do Guard × inspeção do diff)
- **Regra do Guard:** `main…#719` = 61 linhas; 46 já existiam na `main`; **15 novas** (10 em s1b, 5 em s2); o pacote do Guard da PR p04 lista exatamente essas 15. A coordenação contou **17** e a #719 **16**; os números **16/17 não são reproduzíveis com a regra**.
- **Por inspeção do diff** (linhas com conteúdo médico fora da regra «número com unidade»), candidatas às 1–2 faltantes: (a) «Lesão precursora: neoplasia intraepitelial biliar (graus 1 a 3; o 3 é o mais maligno)» (bloco 09) — grau 3 como maior risco **confere** com o Simulado P2 (não oficial); (b) tabela dos subtipos de adenoma (HNF1α inativado: mulheres/anticoncepcionais; β-catenina: anabolizantes, risco alto; inflamatório: esteatose) — **não verificado** (manuscrito ilegível); (c) «fatores mais frequentes do CHC (HBV/HCV, aflatoxina, álcool…)» — **não verificado**; (d) linha «Genes PRSS1/SPINK1/CFTR/CPA1/CEL, IgG4» (bloco 15) — **confere** com o OCR do slide 14. **A identificação exata das 17 depende da lista da coordenação.**
- Slide 14 (pancreatite): caso (52 anos, álcool > 15 anos, esteatorreia) **confere**. Slide 13: KRAS > 90 %, CDKN2A 95 %, SMAD4 55 %, 80 % em 60–80 anos, fatores de risco, cabeça 60 %/corpo 15 %/cauda 5 %/difuso 20 % **conferem** (OCR). Slide 10 (Crohn): ~20 % debuta com dor em FID e febre; metaplasia pseudopilórica; Crohn metastásico **conferem**; o caso de 26 anos e a lista extraintestinal **não verificados**. **Robbins e Farreras não foram acessados** em nenhum ponto.

### 22.4 Imagens (142): licença, autoria, identificação de pacientes
- **Licença/autoria: NÃO COMPROVADAS para nenhuma das 142.** Procedência por grupo: 80 `lam-doc-*` (fotos dos documentos A/B do semestre); 38 `lam-final-*` (páginas do PDF «Anatopato II pratica - Final»); 16 `lam-fotos-*` (fotos de celular, pasta «Láminas»); 3 `lam-p2-*` (PDF «P2»); 2 `lam-s02-*` (recortes do slide 02); 3 `vig/vb-19/20/22` (recortes das fotos). **Lista completa de arquivos e sha256: `docs/nova-era-temas/PROVENIENCIA-IMAGENS-AP2P.sha256`.** Enquanto a permissão não for confirmada por José/cátedra, **todas** devem ser tratadas como «não autorizadas para publicação» (ficam buscáveis por URL assim que publicadas).
- **Identificação de pacientes:** inspeção visual de todas as 142 em miniatura (8 folhas de contato): só campos de microscopia (alguns com círculos manuais); **nenhum texto, nome, número de registro ou rosto legível**. Limite: miniaturas de 256 px; não substitui revisão em tamanho real nem verificação de metadados (EXIF não analisado).

### 22.5 Atlas (21)
Folhas de contato, coordenadas e procedência: `docs/nova-era-temas/atlas-ap2p/` (`ATLAS-AP2P.md` + 4 PNG). **Não se infere diagnóstico pela imagem**: a identificação é a do arquivo/ficha. Leitura visual minha (não de patólogo): os 21 conferem (cada ponto cai sobre a estrutura do seu nome).

### 22.6 Prova de equivalência com a #719
Ver o corpo da PR p10: a árvore final difere da #719 apenas pelos arquivos acrescentados da cadeia e pelas correções científicas documentadas acima (11 linhas do HTML e 3 módulos geradores, mais os testes ajustados).


### 22.7 Correções adicionais da integração (01/12/2026) — texto do site alterado
| Item | Antes | Agora |
|---|---|---|
| Metástase hepática (apunte) | «varias masas… sin masa dominante» | «puede verse como varias masas… o, a veces, como una masa solitaria o dominante (no hay un patrón fijo)»; necrose central/«umbilicado» como «pueden» |
| Metástases do câncer de pâncreas (slide 13) | «precoces em retroperitônio; pulmão e osso — no confirmado» | **detalhe retirado**: «los sitios de metástasis… no se pudieron confirmar y no se enseñan aquí». **Transcrição preservada aqui como NÃO VERIFICADO:** «retroperitoneales, pulmones y huesos» |
| GN crônica (slide 16 não localizado) | caso com creatinina 5,8 mg/dL, BUN 68, TFGe 11 mL/min, proteinúria não nefrótica, 52 anos | **valores não reproduzidos**; «hombre adulto… cuadro de enfermedad renal crónica»; sem «terminal». **Transcrição preservada aqui como NÃO VERIFICADA:** creatinina 5,8 mg/dL, BUN 68, TFGe 11 mL/min, proteinúria 1,8 g/24 h, 52 anos |
| BRCA2 (slide 13) | «sin cifra en el slide» junto a TP53 | «gen de reparación del ADN cuya mutación hereditaria predispone… (sin porcentaje)»; TP53 segue **pendente sem percentual** |
Verificado por teste (`ap2p-revisao.test.py`, 545 asserções): o HTML não contém «creatinina 5,8», «BUN 68», «TFGe 11», «sin masa dominante», «pulmones y huesos», «estructuras retroperitoneales».

### 22.8 Imagens — lista de não autorizadas e verificação
- **Lista de imagens NÃO autorizadas: as 142** (nenhuma permissão/autoria comprovada) — `docs/nova-era-temas/PROVENIENCIA-IMAGENS-AP2P.sha256` (sha256 + caminho) e `python3 tools/qa/ap2p-revisao/excluir-imagens.py --lista` (com grupo de procedência). `--impacto` mostra que 139 são referenciadas pelo HTML e 3 pelo JS (vinhetas): **excluir só os arquivos deixa referências quebradas**; exclusão limpa exige regenerar o HTML sem as etapas de `etapas.py` que as usam. `--aplicar` exige `--si-estoy-seguro` e **não foi executado**. Testado: `excluir-imagens.test.py` 8/8.
- **A inspeção de identificadores de pacientes foi feita só em MINIATURAS (256 px)**; **NÃO foi feita em resolução original** nem em metadados (EXIF). As miniaturas não bastam para afirmar ausência de identificadores.

### 22.9 Inspeção das 142 imagens em resolução original + metadados (01/12/2026, parecer da coordenação #786) — resultado agregado
- **Integridade:** 142/142 conferem com `PROVENIENCIA-IMAGENS-AP2P.sha256` (`sha256sum -c`).
- **Metadados (todas as 142 + 4 folhas de contato):** 0 com EXIF, 0 com GPS, 0 com XMP, 0 com ICC, 0 com comentário. Formatos: 142 WEBP (+4 JPEG de contato). Tamanhos de 382×382 a 1440×964 px.
- **Texto visível (OCR Tesseract em todas as 142, na resolução original ampliada 2×):** nenhuma palavra, nome, número de registro, data ou rótulo legível; as 84 saídas não vazias são ruído de textura (sílabas aleatórias).
- **Inspeção visual:** as 142 vistas uma a uma — 88 (lado ≤ 550 px) em tamanho original nas folhas 3×3, e as 54 maiores em folhas 2×2 próximas da resolução nativa; os 5 arquivos com bordas brancas (restos do recorte circular) conferidos em tamanho original. **Resultado:** só campos de microscopia H&E; **nenhum rosto, nome, número de paciente/lâmina, interface de celular ou texto**. 7 imagens têm marcações manuais (círculos/linhas a caneta) sobre o tecido, sem texto.
- **Limite:** não é laudo de patologia; a inspeção não prova autoria nem licença.
- **Proveniência × autorização por grupo (nenhuma autorização documentada no repositório):**

| Grupo | Qtd. | Origem | Autorização registrada |
|---|---|---|---|
| `lam-doc-*` | 80 | fotos das fichas dos documentos «laminário» A e B do semestre (Drive da matéria) | **não** |
| `lam-final-*` | 38 | PDF «Anatopato II pratica - Final» (laminário da cátedra), incl. 2 do slide 14 | **não** |
| `lam-fotos-*` | 16 | fotos de celular da pasta «Láminas» (autor desconhecido; identificação só pelo nome do arquivo) | **não** |
| `lam-p2-*` | 3 | PDF «Anatopato II pratica - P2», pág. 4 | **não** |
| `lam-s02-*` | 2 | recortes do slide 02 da cátedra | **não** |
| `vig/vb-19/20/22` | 3 | recortes de `lam-fotos-*` (herdam a situação da origem) | **não** |

Conclusão: **sem identificadores de pacientes detectados; autorização de uso pendente para os 6 grupos (142)**. Decisão única pedida a José no corpo da PR.

### 22.10 Campos sugestivos × confirmados (01/12/2026, parecer da coordenação #786)
- Cada um dos 21 atlas ganhou uma marca de evidência gerada por `lib_html.evidencia()`: **11 «campo sugestivo»** (`lam-fotos-*`: identificação só pelo nome do arquivo; o nome não prova o diagnóstico), **8 «lámina confirmada por la ficha»** (`lam-final-*`), **2 «rotulado por el slide»** (`lam-s02-*`).
- **Atlas 06 (gástrico tipo intestinal):** «El tumor se ve rodeándola: así se reconoce que la infiltra» → «El tejido glandular parece rodearla: es **sugestivo** de infiltración, pero a este aumento **no se puede demostrar con seguridad**. La infiltración de la capa muscular la afirma la ficha, no esta foto.» Mesma qualificação em «Cómo leer» e «Qué muestra y qué no».
- 12 pontos de atlas de fotos identificadas só pelo nome passaram de afirmação («es…») a «**compatible con…**» (atlas 01, 04, 06, 10, 13, 15, 21).
- Seções de fotos «Láminas»: o diagnóstico da tabela vem com «(de la ficha oficial; la foto se asocia a esta lámina solo por el nombre del archivo)» e a introdução declara «campos sugestivos».
- HTML regenerado por `etapas.py --ate s7 --escrever` (reprodutível); `ATLAS-AP2P.md` sincronizado com o HTML.


---

## 23 · CIERRE DE CONTENIDO (03/12/2026) · RM-PONTE-V1 · bloques 19, 20 y 22, mapa hepático, nefroblastoma, documentos A/B, imagen de pielonefritis

Rama `claude/ap2p-fechamento-conteudo-2026-12`, sobre la `main` `101ba5b1`. **Nada de esto es publicación, ni activación, ni merge.** Lo que sigue **prevalece** sobre secciones anteriores del pack en caso de divergencia.

### 23.1 Fuentes por bloque: qué se abrió y qué no (verificado el 03/12/2026 con `read_file_content` del conector de Drive)
| Bloque | Archivo (id) | Resultado | Uso |
|---|---|---|---|
| 19 · 20 | `Clase 8 - Patologías tiroideas.pdf` (`1nNPg6LcJC3lVbQIf52n2NryFKR_A1dlk`, 18 MB) | **Texto completo** (cátedra, Dra. Chamorro; cita Robbins 9.ª cap. 24 pág. 1082) | Hashimoto, otras tiroiditis, Graves, adenoma folicular, carcinomas papilar, folicular, anaplásico y medular |
| 19 | `Tireoides Hashimoto.pdf` (`1SPU7nUepiPraYnZXu6F-he7YtjBlwwYt`, 4 MB) | **Texto completo** (diapositiva-ficha) | Hashimoto: definición, patogenia, macro/microscopía, ficha oficial |
| 20 | `Carcinoma Papilar de Tiroides.pdf` (`1WaHqK-LHCYA7C_qVzZm6zFlAOiuZOhh6`, 16 MB) | **Texto completo** | Papilar: frecuencia, núcleos, psamomas, «membrana nuclear», mnemotecnia, ficha oficial |
| 22 | `Condiloma acuminado.pdf` (`13TiewJc5G7vNGiERnBxwA3I4Q8NQ33bH`, 25 MB) | **Texto completo** | Condiloma: VPH 6/11, localización, macro/microscopía, patogenia, pronóstico, tratamiento, prevención |
| 22 | `8. Tumores de la piel (unidad 9).pdf` (`1NOqEYMwbFmuAEVNutJGdt1vNvae67X41`, 12 MB) | **Texto completo**, pero es de **Dermatología (7.º semestre, Dra. Martínez)**, no de Anatomía Patológica II | **No se usó** en el texto del sitio (solo lectura de contexto: melanoma, escamoso, lipoma, hemangioma) |
| 19 | `HIPOTIROIDISMO 2026.pdf` (`1-W8-sVk2zFWHq18T8ymsIs8WrMqnixrh`) y `_TIROTOXICOSis 2026.pdf` (`1U07aELUw9Xzdw41lYv2tc4r1xG1Zd1j7`) | **Texto completo** (Farmacología II, Dra. Vega) | **No se usaron** en el texto; solo contraste de la prevalencia de anticuerpos y del cuadro de laboratorio |
| 19 · 20 · 22 | `REPASO_EXAMEN_FINAL.pdf` (`1Yo1T8RC7m11D3imisYHrJRkKM_RMWIzk`, 21 MB) | **Texto completo**: repaso de un grupo de alumnos («6D – Grupo 3»), **no oficial** | Solo como **indicio de temas**; **ninguna pregunta se presenta como «Basada en preguntas de examen»** |
| 19 · 20 · 22 | Documentos A (`laminário_261110_132914.pdf`, `15tzL3WM4gNY6tCgU3kgzyqAxAny9s6YZ`, 50 MB) y B (`laminário - 2_260728_225030.pdf`, `1mRoZztLYyrMSEjlyl4HfywuQg6m3crk9`, 44 MB) | **Texto completo** (las fichas oficiales) | Fichas, discrepancias §23.5 |
| 09 | `Clase 7 - Patologías hepáticas - Nódulos y tumores.pptx.PDF` (`1392I-s2Bs8g0INrOBVlZnS3M0WqeO0sN`, 15 MB) | **Texto completo** (cátedra; cita Robbins 9.ª cap. 18 pág. 867) | Mapa hepático (§23.3) |
| 17 | `15 - Nefroblastoma_261015_110332 (1).pdf` (`1oD1MZ11EaV6CnFjY9FFBM1Unr8AM-2cX`, 5 MB) | **Texto completo** (cátedra: caso, preguntas y clave) | Pronóstico y anaplasia (§23.4) |
| 18 | `16 - Pielonefritis cronica_261015_104549 (1).pdf` (`1f5B9pYH6uPKtdneKZkWXBOWR1uuG9PxI`, 17 MB) | **Texto completo** (cátedra: ficha + caso de GN crónica) | Hallazgo §23.6 (**no se editó el bloque 18**) |
| todos | **Robbins 9.ª**, compactado (`1xTXL4DCMPzaMYvMUBZbsfv7xuBEcXsTF`, 84 MB) y completo (`1usY4aHJ7gboQk334voa-UXBshBLJg38A`, 440 MB) | `read_file_content` → `{"fileContent":""}` (**vacío**); descarga > 10 MB no intentada (límite del conector) | **NO CONSULTADO** |
| todos | **Harsh Mohan 6.ª**, compactado (`1pbYqAPqXKD4QyWwSW-Dn84xSv5B6OvF9`) y completo (`1V54jb4AXntob9ID6SEQ9Qu1Yl54ZQ8f4`, 147 MB) | compactado: 60 582 caracteres que son **solo marcas «Page N» y texto de marca de agua ilegible**, sin cuerpo; completo: **vacío** | **NO CONSULTADO** |
Búsqueda de texto en Drive («psamoma», «Hürthle», «coilocit»): no devolvió ningún libro, solo las fichas y los documentos. **Todo lo que dice «según Robbins» en las diapositivas es la cita de la cátedra, no lectura propia.**

### 23.2 Contenido nuevo: bloques 19, 20 y 22 (antes 0 preguntas y 0 tarjetas)
Los tres bloques decían «Todavía no hay diapositivas teóricas»; **sí las hay** (Clase 8 y las diapositivas-ficha). Se **enseñó primero** (tablas «lo que enseña la cátedra» y de diferenciales) y **después** se agregaron preguntas y tarjetas (Ley 8-A.2: el resumen enseña → la pregunta cobra → la explicación refuerza; verificado por `fechamento-conteudo.test.py`). Rótulo de todas: **«Pregunta complementaria»** (el único «examen» disponible es el repaso no oficial).
| Bloque | Preguntas | Caso/lámina · V/F · conceptual | Tarjetas | Cobertura |
|---|---|---|---|---|
| 19 · Hashimoto | 10 | 3 · 1 · 6 | 11 | lámina (centros germinativos), definición, células de Hürthle, caso clínico, anticuerpos, evolución funcional, macroscopía, fibrosis (V/F), De Quervain (caso), riesgo de linfoma |
| 20 · carcinoma papilar | 11 | 2 · 2 · 7 | 11 | lámina (papilas con tallo fibrovascular), núcleos, psamomas, diagnóstico sin papilas (V/F), caso (radiación + nódulo frío), diseminación, Graves vs papilar, frecuencia, nódulo frío (V/F), medular, folicular vs adenoma |
| 22 · condiloma | 9 | 2 · 2 · 5 | 10 | lámina, coilocito, VPH 6/11, caso perianal, benignidad (membrana basal), VPH de alto riesgo (V/F), recidiva (V/F), prevención, localización |
**Antes → después:** preguntas únicas **244 → 274** (ocurrencias **488 → 548**, bloque + banco); tarjetas únicas **308 → 340** (ocurrencias **924 → 1020**, bloque + mazo + ruleta; 11 + 11 + 10 = 32 nuevas); atlas 21 (sin cambio); imágenes 142 (sin cambio); bloques 24. El banco Final pasa de 24 a 54 preguntas y de 20 a 52 tarjetas (tablas, «ap2p-ask» y títulos actualizados). Ninguna pregunta ni tarjeta anterior cambió (verificado ítem a ítem); no se tocó ningún gabarito.
**Duplicados (8-A.1):** ningún enunciado nuevo repite uno existente (exacto) y el mayor parecido de contenido con una pregunta anterior es < 0,55 (Jaccard, ver el test). **Relacionadas pero distintas** (se insertan): «¿Qué es un coilocito?» (morfología: núcleo + halo) frente a la pregunta del bloque 01 sobre qué indican los coilocitos en un carcinoma de lengua (infección por VPH); «tipos 6 y 11» frente a la del bloque 01 sobre el tipo de VPH de cabeza y cuello (16); las de nefroblastoma y de pancreatitis no se tocaron. Un alumno que sabe que el coilocito indica VPH no necesariamente sabe describirlo, ni que 6 y 11 son los del condiloma.
**Fuera de este cierre (no hecho):** preguntas para el adenoma folicular, el bocio y las láminas del bloque 22 distintas del condiloma (sin diapositiva de Anatomía Patológica II); bloques 21, 23 y 24 siguen sin preguntas.

### 23.3 B1 · mapa hepático (bloque 09): atribuciones verificadas contra la diapositiva de la cátedra
Antes el texto se atribuía al «apunte» y a «la bibliografía habitual» (no comprobada). Ahora la fuente es la **diapositiva «Clase 7 · Nódulos y tumores»** (cita Robbins; Robbins no consultado). **Con fuente en la diapositiva (se usan):** hombres > 60 años; AFP «hasta en el 50 %» de los CHC avanzados; β-catenina 40 % y p53 60 %; Klatskin 50–60 % («prehiliares», así lo escribe), distales 20–30 %, intrahepáticos 10 %; BilIN-3; adenoma: la mayoría > 10 cm y solitaria, rotura → hemorragia intraabdominal; subtipos HNF1α / β-catenina / inflamatorio; HNF, HNR y hemangioma; metástasis «en general múltiples… por todo el hígado», FA suele subir, **«no suele» haber hiperbilirrubinemia, transaminasas «no suelen»** estar muy elevadas; hepatoblastoma. **Importante:** la diapositiva dice que la **cirrosis NO es lesión premaligna** (el texto anterior sugería «cirrosis → displasia → carcinoma»; corregido). **Solo en el apunte (marcado «sin confirmar» o retirado):** HNF más frecuente en mujeres de 30–50 años; HNR con artritis reumatoide y várices esofágicas; calcificación distrófica/metastásica; «binucleación no es atipia»; AFP en tumores de testículo/saco vitelino; «regresa si se suspenden las hormonas»; «se opera si da síntomas». La divergencia «peritonitis» (apunte) frente a «hemorragia intraabdominal» (diapositiva) queda resuelta a favor de la diapositiva. El matiz «puede verse una masa solitaria o dominante» fue pedido por la coordinación y **no figura en la diapositiva** (así está rotulado en la página).
**Esto revierte, con fuente, retiros hechos en la integración #786** (cifras de AFP, β-catenina/p53, Klatskin y edad del CHC): esas cifras **sí** están en la diapositiva de la cátedra; lo que sigue sin fuente es lo exclusivo del apunte.

### 23.4 B4 · nefroblastoma (bloque 17)
Se agregó **antes de las preguntas** la tabla «Qué pesa en el pronóstico»: patrón trifásico sin anaplasia = histología favorable; **anaplasia difusa** (nuclear y multipolar) = **factor pronóstico adverso más importante**, histología desfavorable, TP53, mayor resistencia a la quimioterapia; no son el factor principal la diferenciación estromal rabdomioblástica, la ausencia de calcificaciones ni el predominio de túbulos maduros (clave de la diapositiva); recidiva si la resección es incompleta; metástasis pulmonares o hepáticas. La pregunta de anaplasia y la tarjeta ya existían y **no se tocaron** (el resumen ahora enseña lo que esa pregunta cobra).

### 23.5 B5 · las siete discrepancias de los documentos A/B, contrastadas con el texto de las fichas (ambos documentos se leyeron completos)
| # | Discrepancia | Evidencia leída | Estado |
|---|---|---|---|
| a | Tuberculosis (pulmón) con descripción de miocardiocitos | Doc. A pág. 2: «Pulmón · necrosis caseosa · Se observa miocardiocitos y núcleos aumentados de tamaño, fibroblastos… lipofuscina perinuclear · Dx tuberculosis» (texto idéntico al de la hipertrofia cardíaca) | **Confirmada en la fuente**; sin descripción propia de TB en el material: pendiente de la cátedra |
| b | Teratoma testicular benigno con «alta malignidad» | Doc. B pág. 1: proceso «neoplasia benigna»; descripción «…alta malignidad y atrofia de los túbulos seminíferos» | **Confirmada en la fuente**; pendiente |
| c | Orquitis «aguda» con predominio linfoplasmocitario | Doc. A pág. 3: proceso «inflamación aguda»; «infiltrado inflamatorio mixto con predominio linfoplasmocitario» | **Confirmada**; pendiente |
| d | Melanoma sin atipia | Doc. A pág. 2: proceso «acumulación»; «acumulación de pigmento marrón oscuro (melanina) en la dermis · Dx melanoma» | **Confirmada**; la diapositiva de Dermatología (otra cátedra) no resuelve la ficha de AP II; pendiente |
| e | Hemangioma con «epitelio plano simple» | Doc. B pág. 2 (órgano piel): «canales vasculares revestidos por epitelio plano simples»; la diapositiva hepática dice «células endoteliales aplanadas» | Término del documento **mantenido tal cual**; probablemente endotelio, **no confirmado** para esta lámina |
| f | Carcinoma papilar: «plegamiento de la membrana celular» | Doc. B pág. 5 lo escribe así; la **diapositiva-ficha** «Carcinoma Papilar de Tiroides» dice «plegamiento de la **membrana nuclear** sobre sí» | **Resuelta** a favor de la diapositiva (la página ya lo dice; se retiró el pendiente) |
| g | Liposarcoma con ficha vacía | Doc. B pág. 6: órgano y descripción en blanco; solo «Dx: Liposarcoma» | **Confirmada**; no se inventó descripción |
Además (de la lectura, no de la lista): Final pág. 7 rotula el condiloma como **vulva**; la diapositiva-ficha y el doc. B dicen **piel**; el bloque 22 lo anota.

### 23.6 B3 · imagen de apoyo de pielonefritis y hallazgo sobre el caso de GN crónica
**Imagen** (`lam-6d-p2-pielonefritis-01.webp`, bloque 18): en el Drive existen tres archivos relacionados — `Pielonefritis Crónica .jpg` (`1hW-IAh6MIxCrWW_JrgB0tyJvgrsSurRV`, 170 075 bytes, creado en el Drive el 04/08/2026, fecha de archivo 10/06/2026, propietario repasso.med@gmail.com, visibilidad privada, carpeta `1xpFTKazF-TJceKwOFqCOU2WvssPr3YPq`), `Pielonefritis cronica.jpeg` (`1k3jXsWSH3mNVAfBNegJve9QWNHe99mqd`, 118 888 bytes, 24/11/2026, junto a los documentos del semestre) y el PDF de la diapositiva 16. **Los metadatos solo dicen quién subió el archivo, no quién lo hizo**; no hay autoría, laminario, aumento ni curso. La comparación con las figuras del PDF no se hizo (la descarga devuelve base64 que no cabe, y el PDF supera 10 MB). **Conclusión sin cambios:** sigue como «imagen de apoyo»; autoría y origen no comprobados; **no se retiró ni se reemplazó**.
**Hallazgo (sin editar):** la diapositiva 16 (texto completo leído) **sí contiene** el caso de GN crónica con creatinina 5,8 mg/dL, BUN 68, TFGe 11 mL/min/1,73 m² («enfermedad renal crónica avanzada / etapa terminal»), proteinuria 1,8 g/24 h, hipertensión de larga data, **riñones simétricamente pequeños con adelgazamiento cortical** y hemodiálisis. Es decir, los valores retirados en la integración #786 **están en la fuente y llevan contexto de cronicidad**. **No se restauraron** porque el módulo (`slides_extra.py`) está fuera de los archivos permitidos de esta tarea: queda propuesta a la coordinación (restaurar atribuyendo a la diapositiva 16 y con ese contexto).

### 23.7 B6 · candidatos a duplicado semántico en el CHC (bloque 09), Ley 8-A.1-B
- **P6** («¿qué elemento sugiere diferenciación hepatocitaria frente a un adenocarcinoma metastásico o un colangiocarcinoma? → bilis») y **P10** («¿de qué sustancia es productor este tumor y por qué sirve para el diagnóstico? → bilis; confirma diferenciación hepatocitaria»): mismo concepto, mismo razonamiento y misma conclusión → **duplicado semántico**. P6 es la versión más completa (agrega el diagnóstico diferencial). **Decisión: se mantienen las dos** (no hay autorización para excluir ni reformular); recomendación: consolidar P10 en P6 o reformular P10 hacia otra cobertura (p. ej., mucina → colangiocarcinoma) si José lo autoriza.
- **P4** (caso: rasgo arquitectural → engrosamiento trabecular > 2–3 células) y **P12** (V/F: «conserva láminas de una o dos células» → FALSO): mismo hecho invertido → **duplicado semántico parcial**; formatos distintos y P12 es una comprobación rápida. **Se mantienen.** Nota: la diapositiva dice que los cordones son más anchos que los del hígado normal, «que tienen 2 células de espesor»; la cifra «2–3» de P4 es una paráfrasis, no una cita.
- **Cobertura (8-A.2) a revisar, sin cambios hechos:** P3 usa «hipercaptación arterial y lavado venoso rápido» (imagen), que la diapositiva **no enseña**; P8 pide «aflatoxina B1» (la diapositiva dice «aflatoxina»). Quedan como pendientes de cobertura.
- Ninguna pregunta, id ni gabarito se eliminó o cambió.

### 23.8 «Las 17 patologías» y las fotos
**La lista de 17 no consta en ningún registro accesible: lagunas declaradas.** Lo comprobable: **16 fotos `lam-fotos-*`** (pasta «Láminas», identificadas solo por el nombre del archivo) y los bloques donde aparecen: CHC → 09; Crohn → 11; duodenitis → 10; esófago (adenocarcinoma 1 y 2) → 03; gastritis → 05; gástrico intestinal → 07; colon → 13; pancreatitis → 15; adenocarcinoma de páncreas → 16; parótida → 02; pielonefritis → 18; nefroblastoma (wilms) → 17; **Hashimoto → 19; carcinoma papilar de tiroides → 20; condiloma → 22**. Ningún diagnóstico se afirma por la imagen: la identificación es el nombre del archivo o la ficha de origen.

### 23.9 Imágenes (142)
La coordinación comunicó (RM-PONTE-V1, 02/12/2026) que el propietario **confirmó los derechos de las 142 imágenes**; **la confirmación no se extiende a otros materiales** y esta rama no agrega ninguna imagen. La inspección de identificadores de pacientes sigue siendo la de miniaturas (§22.8); no se hizo en resolución original.

### 23.10 Auditorías de la Ley 8-A sobre las preguntas (03/12/2026) y cómo reproducir el HTML
**8-A.6-C · pistas de longitud** (cada MCQ una vez; el banco repite las del bloque). Existentes (bloques 01–18, 208 MCQ): la correcta es la **única más larga en 100 (48 %)**, empata con la más larga en 9; claramente (≥ 10 %) más larga en 80 (38 %) y más corta en 12 (6 %). **Esa concentración ya existía** y no se tocó (preservación, 8-A.9); queda como defecto preexistente a decidir. Nuevas (bloques 19, 20 y 22, 25 MCQ): única más larga en **6 (24 %)**, empata en 1, claramente más larga en 2 y más corta en 0: se igualaron las longitudes, **sin encoger el hecho correcto ni rellenar con palabras inútiles**. Se revisaron además: enunciados y pies de figura **sin el diagnóstico** (el pie dice solo «Lámina del laminario…»), sin pistas visuales (ninguna opción lleva negrita ni cursiva antes de responder), sin pregunta que responda a otra (la de benignidad ya no nombra los tipos 6 y 11) y distractores tomados de entidades vecinas que la propia página enseña. El texto de las preguntas y explicaciones solo usa hechos de las fuentes abiertas (§23.1): se retiró lo que venía de otra cátedra o de ninguna fuente abierta (acetilcolina/miastenia como distractor, «por destrucción folicular», queratosis seborreica y «el melanoma proviene de melanocitos»).
**8-A.7 · letras** sobre las **233 MCQ únicas** de la materia (bloques 01–22): A 59, B 60, C 61, D 53; χ² = 0,67 (< 7,81); corrida máxima 2; «abcd»/«dcba»: 5 (los 5 son de las preguntas anteriores; las nuevas tienen 0). Nuevas (25): A 8, B 6, C 6, D 5; corrida máxima 1.
**8-A.6-D · funcionamiento:** navegador (1440/820/390 px) sobre los bloques 19, 20 y 22: se elige la opción correcta de cada MCQ (4 alternativas) y se confirma que la marca correcta y muestra la respuesta; se prueba un botón de cada V/F y que aparezca la respuesta; imágenes cargadas; sin desborde horizontal. Las copias del **banco** son idénticas byte a byte a las del bloque (`fechamento-conteudo.test.py`); el navegador prueba las del bloque. Las preguntas anteriores a esta tarea **no se volvieron a probar una por una**.
**Reproducir el HTML.** `construir.py` y `etapas.py --escrever` **ya no reproducen el HTML por sí solos**: el HTML es `fechamento(construir.build(HTML de la main anterior a la #786 = 97bc109f…))`. Pasos exactos: (1) obtener el HTML con `git show 97bc109ff52d9c8269515e4be1f7303f3e3bd7d3:<ruta del HTML>`; (2) `construir.build(...)` (módulo de `tools/qa/ap2p-revisao/`); (3) `python3 tools/qa/ap2p-revisao/bloques_nuevos.py --fechamento <archivo>`. Probado: aplicar el paso (3) sobre el resultado del paso (2) en una copia produce el HTML del repositorio byte a byte. Los tests (`ap2p-revisao.test.py`, `etapas.test.py`, `ativos.test.py`) usan por defecto esa base histórica; `fechamento-conteudo.test.py` usa como «antes» la main `101ba5b1`.
**Inventario:** el archivo tiene 27 líneas de materia (más 3 estructurales); las 26 líneas de otras materias y las 3 estructurales son idénticas a las de la `main`; solo cambia la de la AP II Práctica.
**Contadores declarados fuera del HTML:** no hay ningún 244/308 de esta materia en `index.html`, `rm-pilot.js`, `rm-materia-sistema.js` ni `get-materia.js` (solo el slug y subtítulos genéricos).
**`coordination/tasks.json`:** no se escribió ninguna entrada (instrucción de la coordinación); no se detectó colisión de archivos con tareas `IN-PROGRESS` (solo una tarea en `NEEDS-AUDIT` de otra materia reserva `inventario.json`; la coordinación autorizó la línea de esta materia).
**Reversión de la #786 (decisión de la coordinación):** el cierre restaura, con fuente (Clase 7), cifras que la integración #786 había retirado (AFP, β-catenina/p53, Klatskin, edad del CHC); `ap2p-revisao.test.py` dejó de exigir la ausencia de «hombres mayores de 60 años».
