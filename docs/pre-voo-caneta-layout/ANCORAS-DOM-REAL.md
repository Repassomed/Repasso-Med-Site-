# Âncoras no DOM HTML5 real — prova reproduzível em Chromium offline

Ferramenta: `tools/qa/pre-voo/ancoras-dom-real.cjs` · testes: `tools/qa/pre-voo/ancoras-dom-real.test.cjs` (Node + Playwright/Chromium já presentes no ambiente de QA; nada a instalar).
Substitui a necessidade de «adivinhar» o HTML5 com um parser aproximado: aqui **quem decide a lista de âncoras é o próprio analisador HTML5 do Chromium**. Não reutiliza nem depende da #821.

## 1. Como a prova é feita (e por que é inerte)
1. Os dois blobs (`git SHA:caminho` ou arquivos) são lidos **só como texto**: refs validadas separadamente (`rev-parse --verify <ref>^{commit}`), ausência de arquivo só «comprovada» por `ls-tree` vazio, erro de git e **UTF-8 inválido** (decodificação `fatal`) são ramos distintos.
2. O texto é entregue como *string* a um Chromium headless descartável: contexto novo sem persistência/credenciais, `serviceWorkers` bloqueados, `offline`, **toda requisição abortada e contada** (`requisicoes_externas_tentadas`), página parada em `about:blank`.
3. A análise usa `new DOMParser().parseFromString(html,'text/html')`: HTML5 real, **scripting desligado** — nenhum `<script>`/handler da matéria executa, nenhum recurso é pedido (teste com HTML hostil confirma).
4. Sobre esse DOM reproduz o motor (`assets/rm-tools-v2.js`): `ANCHOR_SEL='section[id]'`, `SUB_SEL='p,li,h2,h3,h4,h5,table,figure,blockquote'`, `anchor_id = secId + '>' + índice em sec.querySelectorAll(SUB_SEL)`; o motor acha a seção por `tab.querySelector('#id')`, por isso **qualquer** elemento com o id de uma seção conta como duplicata.

Identidade de elemento = tag + **todos** os atributos exceto `class/style/hidden` com valores literais (sem normalizar `id`, `href`, `src`), + descendentes (tag e atributos) + texto com espaços colapsados. `class/style/hidden` formam a assinatura de **apresentação**, separada.

## 2. Uso
```
node tools/qa/pre-voo/ancoras-dom-real.cjs --base REF --head REF [--path arq.html ...] [--repo DIR] [--json] [--completo] [--proposta] [--medir]
node tools/qa/pre-voo/ancoras-dom-real.cjs --base-file A.html --head-file B.html [--json] [--proposta]
node tools/qa/pre-voo/ancoras-dom-real.test.cjs      # 78 verificações, [PASS]/[FAIL] por linha
```
`--proposta`: constrói **em memória**, no DOM real, uma variante do head em que os elementos **novos** vão para `<section id="SEC-apendice">` irmã (conteúdo anotável, paridade conferida) e re-compara com a base. Nada é gravado; o HTML das PRs não é modificado. `--medir`: mede altura/visibilidade só se o HTML for fixture sem script/recurso externo; caso contrário `NAO_MEDIDO`.

## 3. Estados e exit
| Exit | Significado |
|---|---|
| 0 | estruturalmente compatível (todo índice antigo → mesmo elemento; sem ambiguidade; sem mudança de `data-rm-content-rev`; sem texto novo fora do seletor; apresentação sem mudança) · `ARQUIVO_NOVO` se a ausência na base foi comprovada |
| 1 | incompatível: MOVIDO / AMBÍGUO (cópia idêntica inserida/removida; repetido deslocado) / EDITADO NO LUGAR (texto ou atributos/figuras) / SUBSTITUÍDO / REMOVIDO; seção removida/reaninhada; id duplicado (base ou head, qualquer elemento); `data-rm-content-rev` adicionado/alterado/removido (nunca é preservação) |
| 2 | indeterminado/sem evidência: ref/arquivo/UTF-8/git; base sem `<section id>`; **navegador indisponível** (bloqueio declarado, sem parser aproximado); o parser ignorou/criou elementos no head em relação à base (fonte×DOM); `<noscript>` ou `<template>` com blocos novos (o navegador real com scripts os trata diferente do DOM inerte / o motor não os vê); alinhamento grande demais |
| 3 | não aprovado: texto novo fora do seletor, ou class/style/hidden alterados em elemento preservado (altura/visibilidade não medidas) |

Vários arquivos: 1 > 2 > 3 > 0. O relatório separa **três dimensões**: `estrutural` (decide o exit), `apresentacao` (`NAO_MEDIDA`/`ALTERADA_NAO_MEDIDA`/`MEDIDO_EM_FIXTURE`/`NAO_MEDIDO`) e `grifos_notas_tracos` (`NAO_AVALIADO`). `aprovacao_producao` é **sempre** `NAO_DECLARADA`: estado desconhecido nunca vira aprovação.

Para cada seção listam-se os **índices antigos afetados** (faixas), os índices novos no head e o tipo de cada afetado.

## 4. Fixtures sintéticas (todas no teste, Chromium real)
`select/section` (o resultado segue o DOM real da versão do navegador: o Chromium 153 **mantém** a `<section>` dentro de `<select>`; navegadores antigos a ignoravam — por isso se pergunta ao navegador, não a um parser), `<template>` com seção (inerte, invisível ao motor), `<svg>` com `<p>` (o DOM real o tira do SVG e desloca índices), `<svg><text><span>` (padrão do glossário real: igual nos dois lados → 0), foster parenting em `<table>` (o `<p>` vai para antes da tabela), `</p>` órfão (o parser cria `<p>` vazio), `<noscript>`, `id`/`href` com espaços (1→2 espaços e `%20` detectados: sem normalizar), inserção no meio / reordenação / remoção / cópia repetida / troca de imagem (src, alt), class/style/hidden, alturas renderizadas em fixture controlada (60px→10px e `hidden` mudam a âncora para o nível da seção), `data-rm-content-rev`, ids duplicados, HTML hostil inerte (nenhum script/handler, 0 requisições), e git temporário (ref ruim, `..`, `-x`, ausente, arquivo novo, removido, latin-1).

**Preservação no navegador:** positivo (apêndice no fim → 0, inserção `fim`) e negativo (inserção da mesma tag no meio → 1, B e C movidos 1→2 e 2→3).

## 5. Limites (o que a prova NÃO diz)
- **DOM inerte ≠ layout real completo:** CSS externo, fontes, JavaScript da matéria, Layout V2 (`[data-rm-ui]`), `elementsFromPoint` e a regra `SUB_MIN_H=36` (precisa de `getBoundingClientRect` real) não rodam. Altura/visibilidade só são medidas em fixtures; para blobs reais é `NAO_MEDIDO`.
- **DOM criado/alterado por JS** não é visto. `<noscript>`/`<template>` tratados como indeterminados quando mudam.
- A checagem fonte×DOM é heurística de texto (regex sobre o fonte sem comentários/script/style/textarea/title/xmp/noscript) e usa o **delta head−base** para não acusar ruído já existente.
- **Grifos, notas e traços são mecanismos distintos:** grifos por texto/bloco, notas por `anchor_id`, traços por índice. Aqui só se avalia a identidade posicional; não há dados de alunos, nem marcas, nem Supabase.
- A cópia idêntica é bloqueada conservadoramente (pode barrar cópias inócuas; resolver dando `id` distinto ao elemento novo).
- Compatibilidade estrutural ≠ preservação real ≠ segurança em produção.

## 6. Resultado sobre #814 e #818 (leitura somente, SHAs congelados; Chromium 153.0.8010.12; 0 requisições externas)
**#818 · toxicologia** `a4913293185246b3579ccd794277d5a525bc422e` × `d1499bd861d1609b17be2fd6fe0af1571bb735ce` → **exit 1**
- `toxb04`: índices antigos afetados **92 e 289**. 9 elementos novos nos índices 289–297 (antes do h3 «Flashcards del bloque 04», 289→298, MOVIDO); `p` 92 EDITADO NO LUGAR (texto, «Veinticuatro»→«Veinticinco»); 58 blocos de texto fora do seletor.
- `toxb10` (6) e `bancotox` (3; cresce só no fim, índices novos 3069–3078) → exit-3 por texto fora do seletor.
- **Solução local (fixture em memória, paridade true):** os 9 novos de `toxb04` e os 10 de `bancotox` vão para `<section id="toxb04-apendice">` / `<section id="bancotox-apendice">`, todos anotáveis (9 e 10). Pós-relocação `toxb04` deixa de ter movidos/ambíguos; **restam** o `p` 92 (decisão humana: manter a contagem antiga no `p` ou aceitar a edição, sabendo que traços ali ficam sobre outro texto) e o texto fora do seletor (toxb04 58, toxb10 6, bancotox 3).

**#814 · anatomia-patologica-ii-practica** `2df1968c963024c9d3f3e5049954b64bf5dbe2e0` × `101ba5b14ccf0130b56093c2dadec5bc617a0147` → **exit 1** (DOM real determinou o que o parser aproximado não podia: os `<span>/<b>/<i>` dentro de `<svg><text>` existem nos dois lados e não alteram o delta)
- `ap2pb17`: 3 novos em 24–26; índices antigos **24–126** afetados (103 movidos). `ap2pb19/20/22`: 62 novos desde o índice 3; afetados 36/21/35; `p` 3 editado; 35/20/34 movidos. `ap2pbanco`: 171 novos ao fim, mas **FALSO./VERDADERO.** com cópias 18→21 (ambiguidade) e índices antigos 107,111,234,238… afetados (36). `ap2pmazo`: `p` 19 substituído por `h4` e h3 18→22. `ap2pcierre`: 1 novo em 25, `li` 25–27 deslocados.
- **Solução local (paridade true, apêndice anotável):** `ap2pb17` (3), `ap2pb19/20/22` (61 cada), `ap2pbanco` (171), `ap2pmazo` (4), `ap2pcierre` (1) em `<section id="…-apendice">`. Pós-relocação `ap2pb17`, `ap2pbanco` e `ap2pcierre` ficam estruturalmente limpos (restando só texto fora do seletor). **Restam bloqueios que relocar não resolve:** `p` 3 editado em `ap2pb19/20/22`; `p` 19→`h4` em `ap2pmazo` (movido+removido remanescentes); e o texto fora do seletor em várias seções (ex.: 76/66/81 blocos nos blocos 19/20/22, 314 em `ap2pmazo`, 44 em `ap2pbanco`).

## 7. Proposta mínima de integração futura (não executada; decisão de José/coordenação)
1. **Ordem:** (a) #818 (1 arquivo, 1 seção estrutural: `toxb04`) antes de #814 (muitas seções); (b) decisões humanas pendentes (p 92 de `toxb04`; p 3 dos blocos 19/20/22 e p 19 de `ap2pmazo`) **antes** de qualquer relocação; (c) só então aplicar apêndices.
2. **Arquivos:** cada matéria em PR própria sobre `main` atual (`toxicologia.html`; `anatomia-patologica-ii-practica.html`); nenhuma dependência de código novo — esta ferramenta é só verificação.
3. **Método por seção:** conteúdo novo em `<section id="<sec>-apendice">` irmã, com `id` distinto para elementos idênticos a existentes; elementos antigos intactos (mesma tag/ordem/atributos); texto novo sempre dentro de `p/li/h*/table/figure/blockquote`; nunca `data-rm-content-rev` como solução. Re-rodar `ancoras-dom-real.cjs` (exit 0, estados separados) e um teste real em navegador com Layout V2 e caneta antes de pedir merge.
4. **Limites científicos já bloqueados (não reavaliados aqui):** #818 — F07 Q17 enunciado, fonte das compresas, coerência de espécie em `q-b08q14`, texto histórico de potássio; #814 — conteúdos da prática com leitura de apunte manuscrito conforme bloqueios do coordenador. Nenhum conteúdo médico foi alterado ou reauditado nesta tarefa.
5. **Inventário sequencial:** #818 traz +1 questão, +2 itens, +1 MC no estágio sequencial; o apêndice não muda contagens, mas o inventário/contagens declaradas devem ser conferidos depois da relocação (fora do escopo desta ferramenta; inventário não foi tocado).
6. **Aprovação:** exit 0 desta ferramenta + Guard + auditoria independente + teste manual de caneta. Nada aqui declara segurança em produção.
