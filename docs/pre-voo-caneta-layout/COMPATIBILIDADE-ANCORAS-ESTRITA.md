# Compatibilidade estrita de âncoras (traços da caneta) — verificador pré-voo

Ferramenta: `tools/qa/pre-voo/compatibilidade-ancoras-estrita.py` · testes: `tools/qa/pre-voo/compatibilidade-ancoras-estrita.test.py`.
Local, somente leitura (`git rev-parse / ls-tree / cat-file / diff`), sem rede, sem banco, sem dados de alunos, sem executar código das versões comparadas. Não altera HTML/JS/CSS.

## 1. Por que existe
Um traço da caneta é salvo como `secId>i`, onde `i` é a posição do elemento em
`section.querySelectorAll('p,li,h2,h3,h4,h5,table,figure,blockquote')` (ordem de documento; inclui aninhados, ex. `p` dentro de `li`, e os elementos de seções aninhadas — `assets/rm-tools-v2.js`, `anchorDe`/`elDeAnchor`). Se um desses elementos é inserido/removido **antes** de um índice já desenhado, o motor não avisa: o traço passa a apontar para o vizinho (ou, se o índice sumiu, para a seção inteira).

`deslocamento-de-indice.py` compara só tag + 48 caracteres e lê um snapshot histórico. Este verificador é **estrito**: identidade = tag + texto normalizado completo + atributos semânticos (todos, menos `class`/`style`) do elemento **e de todos os descendentes** (`src`, `alt`, `href`, `id`, `data-*`, `aria-*`…) **+ a posição de cada trecho de texto na subárvore** (texto que muda de célula conta como edição); e **não usa nenhum dado vivo**.

## 2. Uso
```
python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.py --base REF --head REF [--path arq.html ...] [--repo DIR] [--json] [--completo]
python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.py --base-file A.html --head-file B.html [--json]
python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.test.py     # 83 verificações, uma linha [PASS]/[FAIL] cada
```
Sem `--path`, usa os `*.html` alterados entre as refs (`git diff --name-only --no-renames`). `--base` e `--head` são resolvidos **separadamente** para SHA de commit; ref inexistente/ inválida em qualquer lado ⇒ exit 2 (nunca vira «arquivo novo»). Nome de ref só aceita `[0-9A-Za-z][0-9A-Za-z._/-]*` sem `..`; caminho não pode começar com `-`, `/`, `:`, nem ter `..`/`\`.

## 3. Estados e exit codes (só 0 é verde)
| Exit | Estado | Quando |
|---|---|---|
| 0 | `COMPATIVEL` / `ARQUIVO_NOVO` | todo índice antigo aponta para o mesmo elemento; sem ambiguidade; sem mudança de `data-rm-content-rev`; sem texto novo fora do seletor. `ARQUIVO_NOVO` só se a ausência na base foi **comprovada** (`ls-tree` ok e vazio) e o head é analisável e sem ids duplicados |
| 1 | `INCOMPATIVEL` | índice MOVIDO / AMBÍGUO / EDITADO NO LUGAR (texto **ou** atributos/figuras) / SUBSTITUÍDO / REMOVIDO; seção removida; arquivo removido no head; **id de seção duplicado na base OU no head** (inclusive outro elemento — `div`, `p`… — com o mesmo `id` de uma seção, porque `elDeAnchor` usa `querySelector('#id')` sem exigir `<section>`); **seção que mudou de aba** (saiu do `.tab-content[id^="tab-"]` original ou foi para outra aba — `elDeAnchor` só procura dentro de `abaAtiva()`); `data-rm-content-rev` adicionado/alterado/removido (incompatibilidade **potencial**: o motor orfana traços anteriores à data; nunca aceito como preservação) |
| 2 | `INDETERMINADO` / `SEM_EVIDENCIA` | ref/commit inexistente (base e head separadas), erro de git (`ls-tree`/`cat-file`), caminho que não é arquivo, **não UTF-8 (decodificação estrita)**, base sem `<section id>`, caminho ausente nas duas refs, nenhum `.html` alterado, ou marcação cujo DOM HTML5 não sabemos reproduzir (ver §4) |
| 3 | `NAO_APROVADO_PARA_INTEGRACAO` | índices intactos, mas há **texto novo fora do seletor** (div/span soltos): não recebe traço próprio; exige decisão humana. Não é «verde» |

Vários arquivos: vale o pior na ordem 1 > 2 > 3 > 0. Ausência comprovada ≠ erro de git ≠ arquivo ilegível: são três ramos distintos (`ausente` / `erro` / `ok`).

Por seção, o relatório lista: PRESERVADO, MOVIDO (tag+texto+atributos únicos em outra posição), AMBÍGUO, EDITADO NO LUGAR (`causa`: texto ou atributos/estrutura interna), SUBSTITUÍDO, REMOVIDO; inserção `fim` (todos os antigos intactos e só novos depois do último) × `meio`; texto novo fora do seletor; e a mudança de `data-rm-content-rev` com o valor antigo e o novo.

### Ambiguidade (elementos iguais)
Sem identificador estável, o verificador não prova qual cópia é «a original». Logo:
- elemento **repetido** que sai da posição antiga ⇒ AMBÍGUO;
- **cópia idêntica inserida ou removida** (multiplicidade do mesmo elemento muda) ⇒ AMBÍGUO e INCOMPATÍVEL, mesmo que as posições antigas coincidam e mesmo no fim da seção;
- repetidos que ficam exatamente onde estavam, com a mesma multiplicidade ⇒ sem problema;
- dar `id` distinto ao elemento novo o torna outro elemento (o `id` entra na identidade) e remove a ambiguidade.

## 4. Marcação não suportada ⇒ INDETERMINADO (sem inventar equivalência HTML5)
O analisador implementa só: fechamento implícito de `p`, `li`, `dd/dt`, `td/th/tr/tbody…`, `h*` por `h*`, `option/optgroup`, elementos void e raw-text de `script/style`. Qualquer outra coisa vira exit 2 com o motivo:
- `</p>` sem `<p>` aberto (o HTML5 cria `<p>` vazio, que desloca índices); `</br>`;
- elemento não fechado no fim do arquivo; fechamento com elemento aberto no meio (aninhamento torto, *adoption agency*, ex. `<b><p></b>`); fechamento sem abertura;
- qualquer tag direta dentro de `<table>` fora da estrutura de tabela, ou texto direto (*foster parenting*);
- tags HTML (`span`, `b`, `i`, `p`…) dentro de `<svg>`/`<math>` — o navegador **sai** do conteúdo estrangeiro; sem DOM real não sabemos o resultado;
- tags dentro de `textarea/title/xmp/noembed/noframes/iframe/plaintext/noscript`, e blocos dentro de `<select>`.
Indeterminado em qualquer lado interrompe a comparação: **não** se tenta adivinhar incompatibilidades. A conferência desses casos exige DOM real (navegador), fora do escopo desta ferramenta.

## 5. Falsos positivos / negativos conhecidos
- Cópia idêntica no fim da seção (ex. outro `<p>Verdadero</p>`) é bloqueada de propósito; resolver com `id` distinto ou texto distinto. Em seções grandes com muitos rótulos repetidos isso pode bloquear mais do que o estritamente necessário (falso positivo conservador).
- `EDITADO NO LUGAR` (texto reformulado sem mudar posição) falha de propósito: o traço continua ali, mas sobre outro conteúdo; só revisão humana pode aceitar.
- Texto novo fora do seletor (exit 3) inclui contadores e rótulos legítimos («357 preguntas»); é um **portão de decisão humana**, não prova de dano aos traços.
- `class`/`style` são ignorados (não há CSS aqui): uma mudança só de classe passa como compatível.
- Texto novo dentro de seções novas inteiras não é avaliado como «fora do seletor».
- Falso negativo possível: HTML que o navegador reinterpreta de modo que o analisador aceitou como suportado (os casos conhecidos acima são bloqueados, mas não há prova de cobertura total).

## 6. Limites (o que este verificador NÃO prova)
- **Compatibilidade estrutural estática ≠ preservação real ≠ segurança em produção.**
- **Grifos, notas e traços são distintos:** grifos usam bloco/texto, notas usam `anchor_id`, traços usam índice. Aqui só se avalia a identidade posicional dos elementos (relevante a traços e a notas ancoradas por índice).
- **CSS/altura:** regra `SUB_MIN_H=36` e qualquer efeito de CSS só existem em execução; **DOM real:** elementos criados/removidos por JS, Layout V2 (`[data-rm-ui]`) e o HTML5 completo não são reproduzidos.
- **Marcas:** não conhece traços salvos nem a ausência deles; não lê Supabase, snapshot, flags nem alunos.
- Seções aninhadas: elementos entram na lista de todas as seções abertas (como `querySelectorAll`).

## 7. Critérios para preservar a função da caneta
1. Todo índice antigo `PRESERVADO` (exit 0) — nenhum MOVIDO, AMBÍGUO, EDITADO, SUBSTITUÍDO, REMOVIDO.
2. Material novo **depois do último elemento anotável** da seção (ou em seção nova com id novo), com `id` próprio quando for igual a elemento existente; nunca no meio de `p/li/h2–h5/table/figure/blockquote`.
3. Não reordenar, não trocar tag, não trocar `src/alt/href/id` de elementos existentes, não fundir/dividir.
4. Texto novo fora do seletor (exit 3): decisão humana explícita antes de integrar.
5. `data-rm-content-rev` não é desculpa: usá-lo orfana traços de alunos.
6. Exit 2 = não liberar (sem evidência).

## 8. Comparação somente leitura dos HEADs congelados (refs por SHA; nenhum código executado; branches intocados)
**#818 · toxicologia (`a4913293185246b3579ccd794277d5a525bc422e` × base `d1499bd861d1609b17be2fd6fe0af1571bb735ce`) → exit 1 INCOMPATÍVEL**
- `toxb04`: 9 elementos novos nos índices 289–297 **antes** do h3 «Flashcards del bloque 04» (289→298, MOVIDO); `p` 92 EDITADO NO LUGAR (causa: texto, «Veinticuatro»→«Veinticinco»); 58 blocos de texto fora do seletor.
- `toxb10` (6 blocos) e `bancotox` (3 blocos; cresce só no fim) → `NAO_APROVADO_TEXTO_FORA_DO_SELETOR`; demais seções compatíveis.
- Opção local sem perda: colocar os 9 elementos novos depois do h3 de flashcards (fim da seção) e decidir à mão o `p` 92 e os textos fora do seletor.

**#814 · anatomia-patologica-ii-practica (`2df1968c963024c9d3f3e5049954b64bf5dbe2e0` × base `101ba5b14ccf0130b56093c2dadec5bc617a0147`) → exit 2 INDETERMINADO**
- Base **e** head contêm `<span>`, `<b>`, `<i>` dentro de `<svg><text>` (ex.: glossário clicável `rmc-gl` no mapa «gastritis crónica»). Em HTML5 isso faz o navegador sair do SVG; sem DOM real não se pode afirmar a lista de âncoras. O verificador **não** emite compatibilidade nem incompatibilidade para esse arquivo.
- Obstáculo concreto: antes de qualquer decisão sobre inserções, é preciso confirmar o DOM real desses SVG (navegador) ou reescrever o glossário sem HTML dentro de `<text>`. A execução anterior (menos estrita) já indicava inserções no meio em `ap2pb17/19/20/22`, `ap2pmazo`, `ap2pcierre`; **isso não é mais afirmado** por esta versão. Opção local: material novo no fim da seção ou em seção nova com id novo, mantendo tags e ordem antigas.

Reproduzir: `git fetch origin pull/<n>/head` e rodar a ferramenta com `--base <base> --head <sha>`.
