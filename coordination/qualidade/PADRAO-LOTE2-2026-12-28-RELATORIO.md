# Padronização visual · lote 2 · 28/12/2026

Tarefa do gerente (issue #1684). Base: `claude/project-thread-wnwe5o` (PR #1707 de AP II ainda não mesclada). Arquivos tocados: `assets/rm-materia-sistema.js` (só descritores `TEMAS`) e este relatório + capturas. Nenhum HTML de matéria, id, questão, flashcard, texto, `rm-pilot.js`, `index.html` ou CSS foi alterado.

## Descoberta que muda o item 1, 2 e 4(b)
Os medalhões da capa **não usam** `vb-NN`. O código (`rm-materia-sistema.js`, «medalhões») monta a imagem como `/assets/art/<slug>/lateral-01|02|03.webp` **por posição** (1º, 2º, 3º medalhão). O campo `vig` do descritor não entra na capa. Por isso:
- `histologia-ii-practica` vb-15 (rim, glomérulos) e `anatomia-i` vb-29 (pescoço) estão **corretas como vinheta**; mas essas vinhetas não aparecem na capa. O que aparecia era `lateral-03` de cada matéria. «CUELLO» sobre pulmões era real (lateral-03 de `anatomia-i`); «RIÑÓN» em `histologia-ii-practica` estava sobre vilosidades intestinais.
- A conferência foi refeita comparando cada `t` com a imagem `lateral-0N` correspondente (folha de contato + ampliações).

## Medalhões corrigidos (só o rótulo `t`; `cap`/cor, posição e imagens iguais)
| Matéria | Antes (1º · 2º · 3º) | Depois | Imagem |
|---|---|---|---|
| biologia | CÉLULA · MEMBRANA · MITOCONDRIA | CÉLULA · ADN · MEMBRANA | dupla hélice; canal na membrana |
| embriologia | GAMETOS · SEMANA DEL 2 · FETO | … · BOCA | cavidade oral com dentes |
| guarani | SALUDOS · CONSULTA · ANIMALES | … · FAMILIA | árvore familiar |
| anatomia-patologica-ii-practica | GASTRITIS · CIRROSIS · CROHN | TIROIDES · RIÑÓN · HÍGADO | folículos/papilas; rim; lóbulo hepático |
| fisiopatologia | LESIÓN CELULAR · ANEMIAS · PULMÓN | … · PULMÓN · ANEMIAS | 2ª é pulmão, 3ª é vaso com hemácias (estavam trocados) |
| farmacologia | FARMACOCINÉTICA · RECEPTORES · ANESTÉSICOS | … · SNA · PLACA MOTORA | neurônio→coração/pulmão/intestino; junção muscular |
| farmacologia-ii | SISTEMA NERVIOSO · RESPIRATORIO · TIROIDES | FÁRMACOS · CORAZÓN Y PULMÓN · ENDOCRINO | comprimidos e pilão; coração+pulmão; tireoide+pâncreas |
| anatomia-i | TÓRAX · MIEMBRO SUPERIOR · CUELLO | … · PULMONES | pulmões e diafragma |
| anatomia-patologica | NECROSIS · INFLAMACIÓN · NEOPLASIAS | HISTOPATOLOGÍA · CÉLULA · INFLAMACIÓN | microscópio+lâmina; células e organelas; vaso com leucócitos |
| anatomia-patologica-practica | NECROSIS · INFLAMACIÓN · NEOPLASIA | EPITELIO · ARTERIA · MÚSCULO | epitélio; artéria com placa; fibras musculares |
| histologia-i | EPITELIO · HUESO · NEURONA | HISTOLOGÍA · EPITELIO · HUESO | microscópio; epitélio colunar; ósteon |
| histologia-i-practica | GLÁNDULA · HUESO · NEURONA | HUESO · GLÁNDULA · NEURONA | ósteon; ácinos; neurônios (1º e 2º estavam trocados) |
| histologia-ii | CORAZÓN · HÍGADO · RIÑÓN | CORAZÓN · PULMÓN · HÍGADO | músculo cardíaco; alvéolos; cordões hepáticos com veia central |
| histologia-ii-practica | CORAZÓN · HÍGADO · RIÑÓN | CORAZÓN · PULMÓN · INTESTINO | alvéolos; vilosidades |
| toxicologia | … · OFIDISMO · … | … · DOSIS · … | plantas, frasco e balança |
| anestesiologia | ANESTESIA · MONITOREO · VÍA AÉREA | VÍA AÉREA · ANESTESIA · MONITOREO | máscara e tubo; paciente com seringa; monitor |
| oftalmologia | … · OJO ROJO · … | … · EXAMEN · … | lâmpada de fenda |

Conferidos e sem mudança: semiologia-ii, anatomia-patologica-ii, ortopedia. `fisiopatologia-ii` não tem `assets/art/` (imagens quebram): na produção a capa fica sem medalhões se `RM_ART` não existir; não alterado.
Os rótulos novos descrevem o que a arte mostra; parte da arte é genérica (ex.: microscópio) e o rótulo é por isso mais geral. Se o gerente preferir trocar a arte em vez do rótulo, é por Work/`assets/art`, fora deste escopo.

## Capas com `sub` e `miga` (item 3)
`miga: ['Guía de estudio', <Nome>]` e `sub` conforme os títulos reais dos blocos no HTML:
- anatomia-patologica-ii-practica: «Láminas · Tubo digestivo · Hígado · Tiroides»
- fisiopatologia: «Lesión celular · Inflamación · Sangre · Pulmón»
- farmacologia: «Farmacocinética · Receptores · Antibióticos»
- farmacologia-ii: «Cardiovascular · Respiratorio · Endocrino»
- anatomia-i: «Tórax · Miembro superior · Cuello»
- anatomia-patologica: «Célula · Inflamación · Neoplasias»
- fisiopatologia-ii: «Digestivo · Renal · Endocrino · Neuro»
Sem linguagem de prova.

## Varredura de itálico/fonte vazando (item 4a)
Método: harness `serve.cjs`, `get-pilot-flags` `{layout:true, visual:true}`, slug em `RM_CATALOGO`, Chromium 1280 px. Para cada uma das 26 matérias com tema, comparei o estilo computado (font-style, tamanho, peso, família) de todo elemento dentro de `#rm-l2-side`, `[data-rm-ui]`, `[data-rm-sis]` com o de Semiología II, por tag+classe.
- Resultado: **0 diferenças e 0 itálico novo** nas 26 matérias (com a correção de AP II da PR #1707 incluída).
- Validação do detector: rodando com o CSS da `main` (sem a correção), ele acusa o `.lbl` de AP II (itálico, 10,5 px, peso 400). Então o 0 é confiável para o que a varredura cobre.
- Limite: cobre só a UI derivada na capa/lateral em 1280 px; não compara tabelas, perguntas e notas do conteúdo. Nenhuma regra CSS nova foi necessária.

## Testes
- `sistema.test.cjs`: 124/124 OK.
- `nav-sistema.test.cjs`: 216 OK · 0 falhas.
Ambiente: `playwright-core` + Chromium do sistema + `ffmpeg-static`, só em `/tmp`, fora do repositório.

## Capturas
`PADRAO-LOTE2-2026-12-28/antes-*` e `depois-*` (1280 px, capa com lateral) das 18 matérias alteradas. «Antes» = descritores da branch `project-thread-wnwe5o`. O título grande da capa mostra o slug porque o harness usa o slug como título de catálogo.

## Para o gerente
- Decisão de rótulo vs arte (acima) é editorial; confirmar com José.
- `rm-pilot.js`/`index.html` não tocados (tag de versão do `rm-materia-sistema.js`, se necessário para invalidar cache, fica fora deste escopo).
