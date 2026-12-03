# Compatibilidade estrita de âncoras (traços da caneta) — verificador pré-voo

Ferramenta: `tools/qa/pre-voo/compatibilidade-ancoras-estrita.py` · testes: `tools/qa/pre-voo/compatibilidade-ancoras-estrita.test.py`.
Local, somente leitura, sem rede, sem banco, sem dados de alunos, sem executar código das versões comparadas. Não altera nenhum HTML/JS/CSS.

## 1. Por que existe
Um traço da caneta é salvo como `secId>i`, onde `i` é a posição do elemento em
`section.querySelectorAll('p,li,h2,h3,h4,h5,table,figure,blockquote')` (ordem de documento; inclui aninhados, ex. `p` dentro de `li`, e os elementos de seções aninhadas — `assets/rm-tools-v2.js`, `anchorDe`/`elDeAnchor`). Se um desses elementos é inserido/removido **antes** de um índice já desenhado, o motor não avisa: o traço passa a apontar para o vizinho (ou, se o índice sumiu, para a seção inteira).

`deslocamento-de-indice.py` compara só a sequência de tags (+48 caracteres) e lê um snapshot histórico; por isso tolera troca de elementos de mesma tag e infere «sem marca» do snapshot. Este verificador é **estrito**: compara identidade (tag + texto normalizado completo) elemento a elemento e **não usa nenhum dado vivo**.

## 2. Uso
```
python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.py --base REF --head REF [--path arq.html ...] [--json] [--completo]
python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.py --base-file A.html --head-file B.html [--json]
python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.test.py     # 33 verificações sintéticas
```
Sem `--path`, usa os `*.html` alterados entre as refs (`git diff --name-only`). As refs são só lidas (`git show REF:caminho`); validação de nomes de ref/caminho impede opções injetadas.

## 3. Saída (por seção)
| Campo | Significado |
|---|---|
| PRESERVADO (`preservados`) | mesma posição, mesma tag, mesmo texto |
| MOVIDO | (tag, texto) único existe noutra posição → o traço passaria ao vizinho |
| AMBÍGUO | (tag, texto) repetido: impossível provar qual é «o mesmo» |
| EDITADO NO LUGAR | mesma tag e posição, texto diferente (traço fica, mas sobre outro texto → revisão humana) |
| SUBSTITUÍDO / REMOVIDO | outra tag na posição / índice deixou de existir |
| inserção `fim` / `meio` / `nenhuma` | `fim` = todos os índices antigos intactos e só há elementos novos depois do último |
| texto novo NÃO ANOTÁVEL | texto novo fora de qualquer elemento do seletor (div/span soltos): não recebe traço próprio, mas **não desloca** índices |
| nível de arquivo | seção removida/adicionada, `id` de seção duplicado (o motor usa o primeiro), `data-rm-content-rev` alterado |

Veredito e exit: **0** compatível (pode haver avisos) · **1** incompatível (qualquer índice antigo não preservado, seção removida, id duplicado na versão nova) · **2** sem evidência (base sem `<section id>`, arquivo/ref ilegível ou ausente, nenhum html alterado) — *fail closed*.

`data-rm-content-rev` é só **declarado** no relatório e **nunca** conta como preservação: ele apenas orfana traços antigos (não os realoca nem os preserva).

## 4. Falsos positivos / negativos conhecidos
- Aviso «texto repetido na lista antiga» aparece em quase toda seção (parágrafos/`li` repetidos, ex. «Ver respuesta»): é informativo; só vira falha quando há movimento de elemento repetido.
- Reformular o texto de um elemento sem mexer na posição (`EDITADO NO LUGAR`) falha de propósito: o traço continua ali, mas sobre outro conteúdo; pode ser aceitável por revisão humana, nunca automática.
- Análise HTML5 aproximada (fecha `<p>`/`<li>` implícitos; ignora `script/style/template`). HTML muito malformado pode divergir do DOM real do navegador → tratar divergência como motivo de conferir no navegador.
- Texto «não anotável» pode incluir rótulos de UI estáticos legítimos; é aviso, não falha.
- Não vê alterações feitas só em JS/CSS que escondam ou criem elementos.

## 5. Limites (o que este verificador NÃO prova)
- **Compatível ≠ seguro em produção.** Só prova que, no HTML estático, os índices antigos apontam para os mesmos elementos.
- **Grifos, notas e traços são coisas distintas:** grifos usam bloco/texto, notas usam `anchor_id`, traços usam índice. Aqui só se avalia o índice (traços e notas ancoradas por índice).
- Regra de altura mínima `SUB_MIN_H=36` e UI do Layout V2 (`[data-rm-ui]`) existem só em tempo de execução → não verificáveis estaticamente.
- Não conhece traços reais salvos, nem ausência deles; não lê Supabase nem snapshot.
- Escopo por aba/seção: elementos de seções aninhadas entram na lista de todas as seções abertas (como `querySelectorAll`).

## 6. Critérios para preservar a função da caneta
1. Todo índice antigo `PRESERVADO` (ou seção inteira `COMPATIVEL`); nenhum `MOVIDO`, `AMBÍGUO`, `SUBSTITUÍDO`, `REMOVIDO`.
2. Material novo entra **no fim** da seção (depois do último índice antigo) ou em contêiner não anotável (div/span) — nunca no meio de uma lista de `p/li/h*/table/figure/blockquote`.
3. Não reordenar, não trocar tag (ex. `p`→`h4`) e não fundir/dividir elementos existentes.
4. Reformulações de texto existente: caso a caso, com revisão humana, mantendo posição e tag.
5. `data-rm-content-rev` não é desculpa: usá-lo orfana traços de alunos.
6. Sem evidência (exit 2) = não liberar.

## 7. Comparação somente leitura dos HEADs congelados
Feita com `--base`/`--head` por SHA (nenhum código das PRs executado, branches intocados). Resultado: **ambas INCOMPATÍVEIS (exit 1)** — não é declaração de segurança nem de insegurança em produção, só do estático.

**#818 · toxicologia (`a4913293` × base `d1499bd8`)** — 13 seções; só `toxb04` incompatível:
- 9 elementos novos inseridos nos índices 289–297, **antes** do último elemento antigo (h3 «🎴 Flashcards del bloque 04», 289→298): esse h3 é MOVIDO.
- Índice 92 `p` EDITADO NO LUGAR («Veinticuatro»→«Veinticinco preguntas…», similaridade 0,97).
- Demais seções (`toxb01–03,05,08,10,11,13–16`, `bancotox`) preservadas; `bancotox` cresce só no fim (`fim`).
- Opção local sem perda: mover os 9 elementos novos para **depois** do h3 de flashcards (ou para o fim da seção), tornando a inserção `fim`; o índice 92 permanece como decisão editorial/humana (manter a contagem antiga no `p` e dizer o novo número em contêiner não anotável, ou aceitar a edição conscientemente).

**#814 · anatomia-patologica-ii-practica (`2df1968c` × base `101ba5b1`)** — incompatíveis `ap2pb17, ap2pb19, ap2pb20, ap2pb22, ap2pmazo, ap2pcierre`; demais preservadas:
- `ap2pb17`: 3 inserções em 24–26 (antes de uma `table`); 103 MOVIDOS. Opção: levar os 3 novos para depois do índice 126 (fim).
- `ap2pb19/20/22`: reescrita extensa (≈62 elementos novos desde o índice 3; `p` 3 editado; 35/20/34 movidos). Opção: manter a estrutura antiga intacta e acrescentar o material novo no fim da seção, ou mover o miolo reorganizado para uma seção nova (id novo), sem tocar nas antigas.
- `ap2pmazo`: `p` 19 substituído por `h4` (muda tag); 5 inserções; opção: manter o `p` e acrescentar blocos no fim.
- `ap2pcierre`: 1 inserção no índice 25 (antes das referências); opção: mover para depois da última referência (`li` 27).
- `ap2pbanco`: cresce só no fim (compatível).

Reproduzir: `python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.py --base <base> --head <sha> --completo` após `git fetch origin pull/<n>/head`.
