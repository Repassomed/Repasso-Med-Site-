# Padronização visual · Anatomía Patológica II × Semiología II / Medicina Familiar (28/12/2026)

Tarefa do gerente (issue #1684). Escopo: só `anatomia-patologica-ii`. Nenhum HTML, id, âncora, questão, flashcard ou texto de matéria foi alterado.

## Método
Harness `tools/qa/browser-qa/layout/serve.cjs`, `get-pilot-flags` simulada com `layout:true, visual:true`, AP II incluída em `window.RM_CATALOGO` antes do `openMateria`. Chromium do sistema, 1280 e 390 px. Capturas em `PADRAO-AP2-2026-12-28/` (`antes-*` e `depois-*`, capa com menu lateral).
Comparação de estilos computados dos rótulos do menu lateral (`#rm-l2-side .lbl`) entre Semiología II e AP II, e varredura de todo texto em itálico dentro da UI derivada (`[data-rm-ui]`, `[data-rm-sis]`).

## Diferenças achadas e corrigidas
1. **Itálico no menu lateral (corrigido).** A própria matéria declara `.lbl{font:italic 10.5px 'Plus Jakarta Sans',sans-serif;...}` sem escopo (legendas de SVG, 3 vezes em `anatomia-patologica-ii.html`). A regra vazava para os 6 rótulos do menu (Índice general, Infografías, Preguntas, Flashcards, Volver arriba, Sugerencias): itálico, 10,5 px e peso 400, contra 12,5–13,4 px e peso 600–700 em Semiología II. Correção no CSS do tema, escopo `html.rm-sis[data-rm-tema="anatomia-patologica-ii"]` (`#rm-l2-side .lbl` e `[data-rm-ui] .lbl` → `font: inherit`). Depois: estilos computados idênticos aos de Semiología II; zero itálico indevido na UI.
2. **Capa sem `sub` e `miga` (corrigido).** Acrescentados no descritor: `sub: 'Tubo digestivo · Hígado · Tiroides'` (blocos 01–08: boca, esófago, estómago, intestino, hígado, tiroides) e `miga: ['Guía de estudio', 'Anatomía Patológica II']`. Antes a capa mostrava o subtítulo do catálogo (formato, «Flashcards · Resumen . Cuestiones»).
3. **Rótulos dos medalhões (conferidos; 1 ajustado).** vb-03 = H. pylori no estómago → «ESTÓMAGO» ok. vb-07 = corte de fígado + histologia (comparação adenoma/hemangioma) → «HÍGADO» ok. vb-05 = infografia com a etiqueta «CROHN» e lesões salteadas: «INTESTINO» era vago e o bloco é de EII; trocado por «CROHN» (igual ao que a própria imagem diz). `cap` (cor) segue a regra do módulo, `((n−1)%6)+1`, e confere nos três.

## Observações (sem mudança)
- O subtítulo da capa em itálico serifado é o desenho do tema (também em Semiología II), não vazamento.
- Os medalhões e a lateral ficaram iguais aos de Semiología II (capturas).
- Não mexi em `rm-pilot.js` nem `index.html`: nenhum módulo carregado por eles mudou (só CSS e descritor do próprio `rm-materia-sistema.*`). Se o gerente quiser invalidar cache, falta subir a tag de versão desses dois arquivos de módulo, fora do que foi permitido aqui.
- Não comparei tabelas, perguntas e notas internas do conteúdo em profundidade além da varredura de itálico/estilos da UI derivada; vale uma olhada visual do gerente nessas partes.

## Arquivos
`assets/rm-materia-sistema.css` (bloco AP II), `assets/rm-materia-sistema.js` (entrada `anatomia-patologica-ii`), capturas e este relatório.

## Testes
- `sistema.test.cjs`: 124/124 verificações OK.
- `nav-sistema.test.cjs`: 216 verificações OK · 0 falhas.
Ambiente: runner sem Playwright/ffmpeg próprios; usei `playwright-core` com o Chromium do sistema e `ffmpeg-static` (apenas fora do repositório, em `/tmp`).
