# Neurología · apresentação de questões canônicas · protótipo isolado (v0.2.1)

Tarefa RM-PONTE-V1 7366818198, **rodada de correção 7367048167** (parecer 7367042736). **Protótipo local, offline, sintético.** Nada aqui é carregado pela matéria, por `index.html` ou por script de produção; nada foi ativado, publicado ou mesclado. **Não é uma garantia de segurança de produção.**

## 1. Arquivos (só estes 4)
| Arquivo | Função |
|---|---|
| `tools/qa/neurologia-canonicas/canonicas.js` | módulo UMD (`RMCanonicas`): medir, classificar, recolher alias declarado (com botão para reabrir), resolver ids, navegar, contar, desfazer |
| `tools/qa/neurologia-canonicas/fixture.html` | página sintética (texto 100 % inventado; só os **nomes** de ids da #797) + `#fx-estado` (estado persistido sintético explícito) |
| `tools/qa/neurologia-canonicas/canonicas.test.cjs` | testes (estáticos + Chromium local), um «✓/✗» por asserção |
| `docs/nova-era-temas/NEUROLOGIA-CANONICAS-FIXTURE.md` | este documento |

Comando: `NODE_PATH=$(npm root -g) node tools/qa/neurologia-canonicas/canonicas.test.cjs` (`--estatico` roda só a parte A).

## 2. Quatro contagens, separadas (main `d1499bd8…`, leitura sem scripts)
| Medida | Valor | Significado |
|---|---|---|
| **IDs** | 317 | `q-neu…` no corpo |
| **Ocorrências** | 634 | 317 do corpo + 317 espelhos `bq-neu…` do banco (idênticos ao corpo) |
| **Texto + alternativas** | 315 | a medida da #797 (317 − 2 pares) |
| **Avaliação** (texto + alternativas + chave) | 315 | itens DEFINE sem chave contam pelo enunciado; chave MCQ/V-F entra na assinatura |

Fixture sintética: 10 ids · 20 ocorrências · 7 texto+alternativas · 8 avaliações (o par `key1/key2` tem enunciado igual e chaves diferentes).

## 3. Classes e regra de decisão (fail closed)
| Classe | Recolhe? |
|---|---|
| `IDENTICO`, `MESMA_AVALIACAO` | sim, **se declarado no mapa** |
| `DEFINE_REVISAO_HUMANA` (DEFINE com resposta diferente) | **não**, a menos que o id do alias conste em `opts.revisaoHumana` |
| `CHAVE_INVALIDA` (chave ausente, inválida, contraditória ou ambígua em MCQ/V-F, em qualquer dos dois itens) | **nunca** |
| `CHAVE_DIFERENTE`, `SEMELHANTE`, `DISTINTO` | **nunca** |

Chave MCQ: `data-correct` e a letra inicial do negrito da resposta têm de concordar e existir entre as alternativas, sem alternativas de texto repetido (compara-se **só a letra**: o negrito pode apenas resumir a alternativa). V/F: os dois botões `checkTF(this, true|false)` têm de concordar, os `data-tf` têm de ser exatamente V e F, e o texto VERDADERO/FALSO tem de coincidir.

## 4. Pares reais (em leitura) — nada alterado
- **Par 1 · `q-neu148` × `q-neu289`** (DEFINE, mesmo bloco `neub03`): **respostas diferentes → `DEFINE_REVISAO_HUMANA`**, não colapsa automaticamente. Evidência para a revisão: `q-neu289` declara-se «reconstruida… sin clave oficial»; `q-neu148` é a mais completa. Decisão: humana.
- **Par 2 · `q-neu-2509-05` × `q-neu234`** (MCQ, mesma chave **a**): `MESMA_AVALIACAO`. As **duas explicações são complementares** (852 × 781 caracteres; uma analisa distratores, a outra acrescenta mecanismo e desencadeantes) e **ambas permanecem no DOM e acessíveis**: o alias é recolhido com botão para reabri-lo. **A canônica definitiva continua PENDENTE** (decisão da coordenação/José). Nenhuma chave nem conteúdo médico foi alterado.

## 5. O que `aplicar(raiz, mapa, opts)` valida (e recusa)
`opts = {secoes:[ids de <section>], estado:{origem, itens:{id:{grifos,notas,tracos,respondido}}}, revisaoHumana:[ids]}`.
- **Mapa inteiro recusado:** raiz inválida (não-elemento, desconectada), mapa inválido, **cadeia ou ciclo** (um valor que também é chave, inclusive A→A), seções não declaradas, seção que não exista como `<section>` única dentro da raiz.
- **Por par:** mesmo id; id ausente; id duplicado **dentro** da raiz ou **fora** dela (documento todo); elemento que não é `.quiz-item`; alias/canônica fora da seção declarada ou em seções diferentes; já aplicado; classe não recolhível (incl. chave inválida e DEFINE sem aprovação).
- **Estado persistido desconhecido:** ausência de `.rm-hl` no DOM **não** prova ausência de marcas (podem não estar pintadas). Sem `opts.estado` explícito e válido para o alias, **recusa**. Com estado conhecido, recusa se o alias tiver grifo, nota, traço ou resposta persistidos, ou marca/resposta no DOM.
- Recolher = `data-rm-dup` + `aria-hidden="true"` + `<style>` do módulo; a canônica recebe `data-rm-aliases`. **Nada é movido, removido ou renomeado.**

## 6. Acessibilidade e reabertura
Antes do alias entra um `<button type="button" data-rm-ui="canon-toggle" aria-expanded aria-controls>` («Mostrar versión alternativa…»). Teclado (Enter) ou clique reabre o alias **no mesmo lugar** (mesmos vizinhos, mesma ordem, `aria-hidden` volta ao valor original). `#alias` na URL redireciona para a canônica **só enquanto recolhido**; reaberto, fica no próprio alias. O botão é `<button>` com `data-rm-ui`: o motor real o ignora no índice de texto e ele não é alvo de âncora de traço.

## 7. Âncoras e marcações — demonstradas, medidas no navegador
Motor real em leitura (`assets/rm-tools.js`: `indexar`/`resolverAncora`; `SUB_SEL` de `rm-tools-v2.js` conferido contra o arquivo). O teste mede **antes, recolhido e reaberto**:
- 10 marcações sintéticas resolvem na mesma posição/nível/texto nos três estados; o índice de texto e as listas `SUB_SEL` por seção são idênticos com o botão presente.
- **Visibilidade medida** (`Range.getClientRects`): recolhido → só as 2 marcações dentro do alias perdem retângulo; reaberto → as 10 voltam com a **mesma largura e altura** de antes. Não se afirma preservação por coincidência de índices.
- Controle negativo (históricos): remover o alias deslocaria os índices; por isso nada é removido.

## 8. `desfazer`, hash e teardown
- `desfazer(raiz)` restaura **exatamente** o que o módulo mudou **naquela raiz** (aria-hidden original, `data-rm-aliases` original, tabindex temporário, botão, `<style>` só se criado por ele). Teste: dump completo de todos os elementos/atributos igual ao anterior, incluindo atributos pré-existentes (`aria-hidden="false"`, `style`, `tabindex="0"`). Elementos **fora da raiz**, mesmo com `data-rm-dup` forjado, ficam intactos; `resolver` só confia em aliases registrados pelo módulo. Idempotente; raiz inválida → `false`.
- `instalarHash(win, raiz)` é idempotente (1 ouvinte), **hash malformado** (`%E0%A4%A`, `%`, `%FF%FE`) não lança nem redireciona; `desinstalarHash`/`destruir(win, raiz)` removem o ouvinte e desfazem; depois do teardown o hash do alias não redireciona.

## 9. Limites e riscos (declarados)
- **Fixture**: não prova a página real `neurologia.html` (carregada só em leitura, **sem scripts**), iPad/Safari, nem dados de alunos. **Nenhuma alegação de segurança de produção.**
- O estado persistido é **sintético** (`origem:"sintetico-explicito"`); a integração real precisaria de uma fonte verdadeira do estado do aluno, não examinada aqui (sem dados de alunos, sem SQL, sem rede).
- Marcas/traços já existentes num alias recolhido continuariam invisíveis; por isso o módulo **recusa** esconder alias com estado ou marca conhecidos, e o aluno sempre pode reabrir.
- Medidas «315» são por texto+alternativas / avaliação, não deduplicação semântica integral.
- Contagens declaradas na matéria (8-A.10) não foram tocadas; qualquer mudança de visualização exigirá atualizá-las em PR própria.
- Canônica do par 2 e destino do par 1: **pendentes** de decisão humana.

## 10. Plano de futura integração (não executado)
1. Decisão da coordenação/José: escopo (banco), canônicas/aprovação dos 2 pares, destino das marcas de aliases.
2. PR própria de Neurología sem remover ids; fonte real do estado persistido; aplicar após pintar marcações.
3. Ajustar contagens declaradas; teste na página real; teste em iPad só se crítico. **Só José mescla/publica.**

## 11. Isolamento
Teste estático: sem `fetch`, `XMLHttpRequest`, storage, cookies, `eval`, WebSocket, `sendBeacon`, `innerHTML`; um único global; remoções de nó só do botão e do `<style>` do próprio módulo. Navegador: 0 pedidos externos, storage/cookie vazios, `neurologia.html` idêntica ao commit (`git hash-object`). Só os 4 arquivos desta PR mudam.

### v0.2.1 · cadeias e ciclos entre chamadas (P2 do Codex, 07/12/2026)
`aplicar()` agora valida o mapa novo **combinado com os vínculos já ativos** na mesma raiz. Aplicar `{A: B}` e depois `{B: A}` (ciclo) ou `{B: C}` / `{C: A}` (cadeia distribuída) é recusado inteiro com `mapa-com-cadeia-ou-ciclo`, sem tocar no DOM. `{C: B}` (outro alias para a mesma canônica visível) continua permitido. Teste C2-C; bateria 121/121.
