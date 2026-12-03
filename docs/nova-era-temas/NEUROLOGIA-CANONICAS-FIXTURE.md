# Neurología · apresentação de questões canônicas · protótipo isolado

Tarefa RM-PONTE-V1 7366818198 (implementação do pré-requisito concreto registrado na #797). **Protótipo local, offline, sintético.** Nada aqui é carregado pela matéria, por `index.html` ou por qualquer script de produção; nada foi ativado, publicado ou mesclado.

## 1. Arquivos (só novos)
| Arquivo | Função |
|---|---|
| `tools/qa/neurologia-canonicas/canonicas.js` | módulo UMD (`RMCanonicas`): medir, classificar, esconder alias declarado, resolver ids, navegar, contar, desfazer |
| `tools/qa/neurologia-canonicas/fixture.html` | página sintética (texto 100 % inventado; ids reproduzem só os **nomes** da #797) com o `app-core.js` real em leitura |
| `tools/qa/neurologia-canonicas/canonicas.test.cjs` | testes (estáticos + Chromium local) |
| `docs/nova-era-temas/NEUROLOGIA-CANONICAS-FIXTURE.md` | este documento |

Comando: `NODE_PATH=$(npm root -g) node tools/qa/neurologia-canonicas/canonicas.test.cjs` (`--estatico` roda só a parte A).

## 2. Critério 8-A aplicado e contagens distintas
Duplicata é decidida por **conteúdo avaliativo** (enunciado + conjunto de alternativas + chave), não por identidade literal. O módulo separa quatro classes:

| Classe | Definição | Pode colapsar? |
|---|---|---|
| `IDENTICO` | item inteiro igual (ignorando o id) | sim, **se declarado** |
| `MESMA_AVALIACAO` | enunciado + alternativas + chave iguais, **explicação diferente** (os «pares exatos» da #797) | sim, **se declarado** |
| `CHAVE_DIFERENTE` | enunciado + alternativas iguais, gabarito diferente | **nunca** (alterar gabarito exige decisão específica) |
| `SEMELHANTE` | mesmo enunciado, alternativas diferentes, texto muito parecido | **nunca** (só sinal) |

Contagens medidas **em leitura** na `main` `d1499bd8…` (todos os `<script>` removidos antes de entrar no navegador; nenhum código da página real executa):
- **317 ids** (`q-neu…`), **634 ocorrências** (317 no corpo + 317 espelhos `bq-neu…` do banco); os 317 espelhos são **idênticos** aos itens do corpo (comparação completa).
- **315 perguntas distintas** por enunciado + alternativas (a medida da #797) = 317 − 2 pares.
- Grupos repetidos: **exatamente 2**, ambos `MESMA_AVALIACAO`: `q-neu148 = q-neu289` (corpo: **mesmo bloco `neub03`**) e `q-neu-2509-05 = q-neu234` (`neub05` e `neub09`). Nenhum `CHAVE_DIFERENTE`, nenhum `SEMELHANTE` no banco real.
- **Nenhum dos pares é byte-idêntico**: as explicações diferem. «Exato» = mesma avaliação, não mesmo texto.

## 3. Comparação dos pares (em leitura) e canônicas
- **Par 1 · `q-neu148` × `q-neu289`** (DEFINE, «Citá cuatro características de la facies parkinsoniana»). `q-neu289` declara na própria explicação ser «reconstruida a partir de preguntas del compilado (sin clave oficial…)»; `q-neu148` traz a resposta completa com as quatro características explicadas. **Comparação sustenta `q-neu148` como canônica.**
- **Par 2 · `q-neu-2509-05` × `q-neu234`** (MCQ, neuralgia do trigémino; **mesma chave: alternativa a**). A comparação é **mista**: `q-neu-2509-05` analisa cada distrator (852 caracteres); `q-neu234` acrescenta o mecanismo (compressão vascular da raiz, desmielinização focal) e desencadeantes (781 caracteres). Mantida **`q-neu-2509-05` como canônica por determinação da coordenação, sem alterar nada**: o conteúdo exclusivo de `q-neu234` **não se perde** porque `q-neu234` continua no bloco `neub09` (e o alias no banco só fica escondido, com o texto no DOM). Se a coordenação preferir fundir os dois textos, é **decisão específica** fora deste protótipo.
- Nenhum gabarito, nenhum id e nenhum texto foi alterado.

## 4. O que o protótipo faz (e o que recusa)
- `aplicar(raiz, mapa, {secoes})`: esconde **somente** o alias **declarado**, **somente** dentro das seções indicadas (aqui: o banco), e **só** depois de reconferir em runtime que a classe é `IDENTICO`/`MESMA_AVALIACAO`. Esconder = atributo `data-rm-dup="<canônica>"` + regra `[data-rm-dup]{display:none!important}` + `aria-hidden`; a canônica recebe `data-rm-aliases`.
- Recusas testadas: chave diferente, semelhante, item do corpo (fora do escopo), cadeia alias→canônica→outra, id inexistente/igual, perguntas distintas, **alias com marcação (`.rm-hl`)**, **alias já respondido**, **gabarito alterado em runtime**.
- `resolver`/`irPara`/`instalarHash`: `#bq-neu289` → `#bq-neu148` (foco e visível); `#bq-neu234` → `#bq-neu-2509-05`; no corpo `#q-neu289` e `#q-neu234` continuam nos próprios itens.
- `contar`: banco 10 → 8 visíveis na fixture (ids e ocorrências no DOM inalterados); corpo intocado (paridade corpo/banco: visíveis + ocultas = itens do corpo).
- `desfazer`: DOM idêntico ao original (comparado por serialização).

## 5. Âncoras, marcações e caneta — compatibilidade **demonstrada**, não presumida
Dois contratos de produção (somente leitura):
1. **Marcação de texto** (`assets/rm-tools.js`): `indexar` percorre os nós de texto da seção com `TreeWalker` e a lista `SKIP`; **não consulta CSS**. Logo, esconder por atributo mantém o índice normalizado, as posições e as `occurrence`.
2. **Traço de caneta** (`assets/rm-tools-v2.js`): âncora `idDaSeção>índice` entre `SUB_SEL = p,li,h2,h3,h4,h5,table,figure,blockquote`. Esconder mantém todos os elementos e a ordem; os índices não mudam.

O teste usa o **motor real** (`RMTools.resolverAncora`, `indexar`) carregado do repositório em leitura:
- 10 marcações sintéticas (inclusive no texto do alias escondido e em texto repetido, `occurrence` 0/1) resolvem **antes e depois na mesma posição, nível 1 e texto idêntico**.
- A lista de alvos `SUB_SEL` por seção (tags em ordem) é **idêntica** antes/depois; a constante replicada é conferida contra o `rm-tools-v2.js` real.
- **Controle negativo:** *remover* o alias desloca os índices e a marcação do texto do alias deixa de resolver no nível 1 → o método destrutivo é **rejeitado** e o teste detecta.
- Esconder por `display:none` **não foi tratado como seguro por definição**: foi medido; `alias`, `hidden` simples ou desativar a caneta não foram usados como argumento.

**Preservação da autorização de #682:** as 4 perdas de âncora autorizadas pelo proprietário na #682 ficam como estão; este protótipo **não cria nenhuma perda nova** e não estende a autorização a outros elementos.

## 6. Limites e riscos (declarados)
- É uma **fixture**: não prova comportamento na página real `neurologia.html` (não executada), em iPad/Safari, nem com dados de alunos. Sem simulação de prova de produção.
- **Marcas feitas no alias do banco ficam invisíveis** enquanto o alias estiver escondido (permanecem no banco de dados do aluno; `aplicar` recusa esconder alias que já tenha `.rm-hl` no DOM, mas **não consegue ver marcas ainda não pintadas**). Risco real para a integração: decidir a ordem (pintar marcas → aplicar) e se marcas de alias migram à canônica (não foi decidido nem implementado).
- **Traço novo sobre o alias escondido é impossível** (altura 0). Traços antigos sobre ele ficam preservados mas não aparecem.
- **Estado «respondido»/progresso** por id (se existir em Supabase) não foi examinado: sem acesso a dados reais, por regra da tarefa.
- A medição «315 distintas» é por **texto + alternativas**, não deduplicação semântica integral.
- Contagens exibidas na matéria (cabeçalho/capa/flashcards; a #797 menciona capa 316 = 317 − 1 front repetido) **não foram tocadas**; mudar a visualização exige atualizar as contagens declaradas (8-A.10).
- A canônica do par 2 foi mantida por determinação; a comparação não é unilateral (seção 3).

## 7. Plano de futura integração (não executado)
1. Decisão da coordenação/José sobre: escopo (apenas banco, como na fixture), canônicas dos 2 pares, e o destino das marcas/traços feitos em `bq-neu289` e `bq-neu234`.
2. PR própria de Neurología (HTML) que **não remove nem renomeia** nenhum id: adiciona o carregamento do módulo (ou o equivalente inline) e o mapa `{bq-neu289: bq-neu148, bq-neu234: bq-neu-2509-05}`; aplicar **depois** de pintadas as marcações e **antes** da contagem exibida.
3. Ajustar as contagens declaradas (banco: 317 itens, 315 visíveis) e os testes de contagem existentes; nunca afrouxar.
4. Teste na página real (navegador local), seguido do teste físico em iPad apenas se crítico.
5. Só então liberação pelo fluxo normal; **só José mescla/publica**.

## 8. Provas de isolamento
- Teste estático: `canonicas.js` sem `fetch`, `XMLHttpRequest`, `localStorage`, `sessionStorage`, `indexedDB`, cookies, `eval`, WebSocket, `sendBeacon`, nem nome de serviço de dados; único global `RMCanonicas`; fixture sem URL externa e sem conteúdo médico real.
- Teste de navegador: **0 pedidos de rede externa**; storage e cookie vazios; a `neurologia.html` real entra **sem scripts**; o checkout dela é idêntico ao commit (`git hash-object`).
- Só os 4 arquivos desta PR foram criados; HTML da matéria, inventário, scripts de produção, Guard, flags, `tasks.json` e demais arquivos compartilhados **não foram tocados**.
