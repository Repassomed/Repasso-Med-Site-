# QA visual · 27 matérias com tema (29/12/2026) — só relatório

Base: `main` com #1707, #1708 e #1711. Nenhum código nem matéria foi alterado.

## Método
- Harness `tools/qa/browser-qa/layout/serve.cjs`, `get-pilot-flags` simulada `{layout:true, visual:true}`, slug em `RM_CATALOGO`; Chromium do sistema + `playwright-core` instalado em `/tmp` (fora do repo).
- Para cada slug de `TEMAS` (27), em 1280 e 390 px: (1) capa com lateral, (2) primeiro bloco com tabela rolado até a tabela, (3) tela «Preguntas». 162 capturas; folhas de contato em `QA-PADRAO-27-2026-12-29/` (`<largura>-<tela>-<capa|tabla|preguntas>-<a|b>.jpg`; «a» = 14 primeiras matérias, «b» = 13 restantes).
- Medidas automáticas: família/tamanho do h1 e do corpo, estilo computado de células, itálico em `#rm-l2-side`, `[data-rm-ui]`, `[data-rm-sis]` e índice, nº de links do índice, imagens dos medalhões (`naturalWidth`), imagens quebradas, tabelas dentro de contêiner com rolagem horizontal.
- Limites: as fontes do Google não carregam no sandbox (a família declarada é conferida, o desenho não); o título da capa mostra o slug porque o catálogo do harness usa o slug; só avaliei capa, primeira tabela e «Preguntas», não todo o conteúdo.

## Resultado em uma linha
As 27 matérias ativam o tema, têm índice geral, Fraunces nos títulos, Spectral no corpo, Plus Jakarta nas células, 0 itálico indevido na UI, 0 medalhão sem imagem (20 matérias com 3 medalhões; 7 sem medalhões por declaração em `TEMAS`/falta de arte: medicina-familiar, medicina-legal, semiologia, dermatologia, internacionalizacion-interculturalidad, neurologia e fisiopatologia-ii) e a tela «Preguntas» no padrão. **Um problema real e amplo: tabelas em 390 px.**

## Problemas

| # | Matéria(s) | Problema | Onde (provável) | Gravidade |
|---|---|---|---|---|
| 1 | embriologia, guarani, anatomia-patologica-ii-practica (87 de 177 tabelas), anatomia-patologica-ii, dermatologia, internacionalizacion-interculturalidad, neurologia, farmacologia-ii, anatomia-i, histologia-i, histologia-i-practica, histologia-ii, histologia-ii-practica, toxicologia, anestesiologia, ortopedia, oftalmologia (17) | Em 390 px a tabela é empilhada em «cartões», mas fica dentro de um contêiner `.rmc-scroll` (ou `.ap2-scroll`, `.f2-scroll`, `.a1-scroll`, `.hi-scroll`, `.hp-scroll`) com rolagem horizontal: scrollWidth 520 / clientWidth 337. O texto das células fica cortado na borda direita («…la sangr», «…alcoh…») e a faixa do título de linha mostra um bloco branco à direita. Em Semiología II, Medicina Familiar, fisiopatologia, farmacologia, semiologia, anatomia-patologica e anatomia-patologica-practica (wrapper sem `rmc-scroll` ou sem rolagem) o texto quebra normalmente. | `assets/styles.css:1108` (`.rm-cuaderno .rmc-scroll table{min-width:520px}`, igual em `design-system-repasso.css:251` para `.{{PFX}}-scroll`) não é anulado pela regra de empilhamento de `assets/rm-materia-sistema.css:986` (`table:not(.s2-scroll *){display:block}` só exclui o wrapper de Semiología II). Correção provável: no `@media (max-width:699.98px)` do tema, `min-width:0; width:100%` na tabela empilhada (e `overflow-x:visible` no wrapper). | **Alta** |
| 2 | embriologia, internacionalizacion-interculturalidad | Rótulo «UNIDAD ·» vazio no índice e nas telas de modo (matéria sem unidades). Nas capturas aparece também em Preguntas. ICI já foi apontada na #1711. | `rm-materia-sistema.js` (`unidades: {}`) + CSS que gera o rótulo «UNIDAD ·» | Baixa |
| 3 | internacionalizacion-interculturalidad (e, mais raro, medicina-familiar, dermatologia, anatomia-patologica-practica, histologia-i) | Intermitente: em ~5 de 54 cargas o tema **não ativou** (`data-rm-tema` ausente → tela sem tema, tabelas sem empilhar, sem índice) mesmo esperando 2,5 s. Com 5 s ou nova tentativa, ativou sempre. Parece corrida entre `get-pilot-flags`/`openMateria` e o módulo; pode ser só do harness (não reproduzido em produção). | `rm-pilot.js` (ativação) / harness `p.html` | Média (a confirmar; se for real, o aluno vê a matéria sem tema na 1ª carga) |
| 4 | medicina-legal | Sem nenhuma `<table>` no conteúdo: a captura «tabla» mostra só a capa. Não é defeito de tema. | conteúdo | Informativa |
| 5 | histologia-ii-practica | 14 `<img class="rmatlas-zoomimg">` sem `src` (placeholders do lightbox, `src` é posto ao abrir). Falso positivo de «imagem quebrada»: nenhuma imagem realmente quebrada em nenhuma matéria. | conteúdo (por desenho) | Nenhuma |
| 6 | todas | Subtítulo da capa em itálico serifado (`.rm-l2-cover-sub`) é o desenho do tema, igual a Semiología II; não conta como vazamento. | — | Nenhuma |
| 7 | semiologia-ii | É a única entrada de `TEMAS` sem `sub`/`miga` (usa o `sub` do catálogo). As outras 26 têm. | `rm-materia-sistema.js` | Baixa |

## Verificações sem problema
- Título (h1) em Fraunces e corpo em Spectral nas 27, nas duas larguras.
- Células de tabela: Plus Jakarta Sans 14,5 px, `font-style: normal` em todas.
- Índice geral: 10–35 links por matéria, de acordo com os blocos (ex.: anatomia-i 35, anatomia-patologica-ii 11, fisiopatologia-ii 26).
- Medalhões: rótulos conferidos contra a arte na #1708 (não refiz a conferência rótulo × arte aqui, só vi nas folhas); os 3 `<img>` de cada capa carregam (largura natural 600).
- Sem transbordo horizontal da página (`documentElement.scrollWidth`) em nenhuma matéria nem tela, nas duas larguras.
- 0 erros JS de página.
- Contraste: a análise automática dos pares de variáveis CSS não foi conclusiva (confundia fundos com fundos); avaliei por inspeção das folhas e não vi texto ilegível. Não afirmo conformidade AA.
- Rótulos repetidos: nenhum além do item 2.

## Pendente / não coberto
- Conteúdo interno além da primeira tabela, flashcards, infografias, áudio.
- Fontes reais (Google Fonts), contraste medido, 768 px.

## Correção — tabelas cortadas no celular (achado ALTO)

**Causa confirmada.** Em 390 px a tabela empilhava em cartões, mas `styles.css` (`.rmc-scroll table{min-width:520px}`) e a rolagem horizontal do contêiner continuavam valendo: texto cortado à direita e faixa branca. Medido antes: tabela com 520 px de largura numa tela de 390 px, nas 17 matérias. Na conferência apareceu um **segundo defeito** do mesmo achado: nas tabelas sem `<thead>` (embriologia, anatomia-i, farmacologia-ii, histologia-i-practica, entre outras) a linha de cabeçalho é `<th>` dentro do `tbody`, não empilhava e ficava como faixa horizontal cortada; os `<th>` usados como título de linha também ficavam fora do cartão.

**Regra adicionada** (só `assets/rm-materia-sistema.css`, dentro do `@media (max-width: 699.98px)` que já empilha, escopo `html.rm-sis … table:not(.s2-scroll *)`; não afeta desktop nem matérias sem tema):

1. `width:100%; min-width:0; max-width:100%; box-sizing:border-box` na tabela empilhada.
2. `.rmc-scroll { overflow-x: visible }` (o contêiner já não precisa rolar).
3. `tbody tr:first-child:not(:has(td)) { display:none }`: a linha de cabeçalho só com `<th>` some como o `thead`; o nome da coluna já vem em `data-rm-label`.
4. `tbody tr:has(td) > th { display:block … }`: o `<th>` de título de linha vira o título do cartão, no mesmo estilo de `td:first-child`.

**Resultado a 390 px (primeira tabela de cada matéria):** as 17 passam de 520 px para 356 px (a largura visível), sem transbordo e sem faixa branca. Semiología II e fisiopatologia (já corretas) ficam em 358 px, iguais. Capturas: `fix-tabelas-390-a.jpg` e `fix-tabelas-390-b.jpg` (cada matéria, ANTES e DEPOIS lado a lado; as 17 + semiologia-ii + fisiopatologia).

**Desktop (1280 px):** neurologia, histologia-ii e semiologia-ii, antes e depois, sem diferença visível (`fix-tabelas-1280.jpg`).

**Testes:** `sistema.test.cjs` 124/124 OK; `nav-sistema.test.cjs` 216 OK, 0 falhas.

**Limites:** conferi a primeira tabela de cada matéria, não todas. Tabelas dentro de `.s2-scroll` (Semiología II) seguem excluídas, como antes. A regra `:has()` exige navegador moderno; em navegador sem `:has()` o cabeçalho `<th>` apareceria como antes (sem piorar). Não alterei `styles.css`, `design-system-repasso.css`, HTML, `rm-pilot.js` nem `index.html`.
