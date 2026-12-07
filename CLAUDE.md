# REPASSO MED — MANUAL CENTRAL PARA CLAUDE

## 1. PROJETO

Este repositório contém o site oficial REPASSO MED.

A branch principal e atual é:

main

A versão REAL e ATUAL do site está dentro de:

Repasso-Med-Site--main/Atual - Copia/

NÃO utilizar versões antigas, cópias ou outros diretórios como referência principal.

Sempre trabalhar a partir da versão mais recente existente no GitHub.


## 2. REGRA PRINCIPAL

Antes de iniciar QUALQUER tarefa:

1. Verificar a versão mais recente da branch main.
2. Ler este arquivo CLAUDE.md.
3. Identificar exatamente qual matéria, página ou função será alterada.
4. Analisar o conteúdo atual antes de modificar.
5. Não modificar partes do site que não estejam relacionadas à tarefa.


## 2-A. LEI G0 — ALMA DO REPASSO MED

A lei editorial/didática de maior precedência do projeto está em:

`LEI-G0-ALMA-REPASSO-MED.md`

Ela é leitura **obrigatória** antes de criar, corrigir, reorganizar, ampliar ou auditar qualquer matéria, página acadêmica, resumo, questão explicada, glossário, infográfico educativo ou outro conteúdo voltado ao aluno.

A G0 determina que o Repasso Med não pode ficar genérico, frio ou com prosa mecânica de IA. O conteúdo deve preservar:
- voz humana, natural e sutilmente próxima;
- castelhano simples sem perda de terminologia médica;
- profundidade e raciocínio;
- identidade própria de cada disciplina;
- essência da cátedra e da literatura-base;
- prioridade didática silenciosa derivada de provas quando houver evidência;
- bons trechos e personalidade já existentes.

**A G0 não autoriza informalidade forçada nem simplificação científica.** Ela atua junto das demais leis e nunca supera ciência, segurança ou fonte oficial.

Quando houver duas soluções igualmente corretas, preferir a que ensina melhor, preserva melhor a identidade da matéria e soa mais humana sem parecer artificial.

O especialista didático via Anthropic deve fiscalizar explicitamente a G0 nas tarefas de conteúdo. Guard verde, sozinho, não aprova a G0.

Na revisão editorial de cada matéria, aplicar também a **G0 §13** (ensinar do zero com profundidade e evidência antes/depois) e **8-A.6-A/B/C** de `MANUTENCAO-DIDATICA-REPASSO-MED.md` (perfil comprovado de prova por matéria/docente, dificuldade sem provas e auditoria de pistas nas alternativas). Esses critérios são internos: não publicar estratégias editoriais ou perfis de professor na página do aluno.

## 2-B. LEI DE ATUALIZAÇÃO CONTÍNUA

Sempre que entrarem **novas anotações de aula, novos materiais da cátedra, slides, correções ou fontes complementares** para uma matéria já existente, ler e obedecer:

`LEI-ATUALIZACAO-CONTINUA-REPASSO-MED.md`

Esta lei exige, antes de editar:
- comparar a nova fonte com o **resumo atual**;
- tratar anotações como **complemento de alta relevância**, não como substituição do resumo nem como fonte soberana;
- manter **G0, ciência, literatura-base e material oficial da cátedra** como referências de maior precedência;
- verificar cientificamente toda informação da anotação antes de incorporá-la;
- integrar somente o que agrega, fundindo duplicatas e evitando crescimento desnecessário de densidade;
- preferir tabela, cards, fluxo ou outra estrutura quando ensinar melhor que prosa;
- preservar IDs, âncoras, highlights, notas, traços e contratos técnicos;
- registrar rastreabilidade fonte → bloco → decisão → destino.

Quando José disser que adicionou novas anotações à pasta de uma matéria, isso deve ser interpretado como gatilho para aplicar esta lei completa.

## 3. VÁRIOS CLAUDES TRABALHAM NESTE PROJETO

Este projeto pode ser trabalhado simultaneamente por diferentes contas do Claude.

Portanto:

- Nunca assumir que a versão vista anteriormente ainda é a mais atual.
- Sempre consultar novamente o GitHub antes de começar.
- Sempre trabalhar a partir da main atualizada.
- Não substituir alterações recentes feitas por outro agente.
- Evitar alterações desnecessárias em arquivos globais.
- Se detectar mudança recente feita por outro Claude, preservá-la.


## 4. SITE ACADÊMICO

O REPASSO MED é um site educacional voltado principalmente para estudantes de Medicina.

O objetivo NÃO é diminuir a profundidade do conteúdo.

O conteúdo deve ser:

- didático;
- organizado;
- profundo;
- fácil de compreender;
- visualmente agradável;
- coerente;
- coeso.

Quando o conteúdo estiver em castelhano:

Utilizar castelhano simples, natural e de fácil compreensão para estudantes brasileiros que estudam Medicina em espanhol.

Evitar linguagem desnecessariamente rebuscada.


## 5. MATÉRIAS

Antes de alterar uma matéria:

- analisar a matéria atual;
- identificar incoerências;
- identificar repetições;
- identificar problemas de organização;
- identificar problemas didáticos;
- identificar informações importantes ausentes;
- identificar textos excessivamente confusos.

Melhorar sem reduzir indevidamente a profundidade.

Preservar conteúdos importantes.


## 5-A. QUESTÕES · BANCO GERAL · QUESTÕES BASEADAS EM EXAME

Se a tarefa envolver **adicionar questões**, **atualizar o banco de questões**,
**incorporar questões de prova**, **corrigir gabaritos** ou **reconciliar
questões do Drive com o site**, o protocolo completo e obrigatório está em:

MANUTENCAO-DIDATICA-REPASSO-MED.md → seção **8-A · LEI DE INTEGRAÇÃO E
ATUALIZAÇÃO DE QUESTÕES**

Ler essa seção ANTES de inserir qualquer questão. Em resumo, ela exige:

- **Auditoria de duplicatas antes de tudo** (8-A.1): comparar cada questão
  recebida com TODAS as já existentes na matéria, olhando conceito central,
  conhecimento necessário, mecanismo/raciocínio, conclusão científica,
  contexto clínico relevante e objetivo pedagógico. Classificar em DUPLICATA
  EXATA e DUPLICATA SEMÂNTICA (não inserir) ou RELACIONADA MAS DISTINTA e
  NOVA (pode inserir). **Uma questão só entra se acrescentar valor
  avaliativo real.** Registrar cada descarte com o id da questão que já
  cobria o ponto.
  **A duplicação é determinada principalmente pelo conteúdo e pelo raciocínio
  avaliativo, e não pela identidade literal do enunciado ou das
  alternativas.** Trocar alternativas, ordem, letra correta, pequenas
  palavras, contexto superficial ou prova de origem NÃO torna uma questão
  repetida em questão nova. Na dúvida: um aluno que acertou a primeira pode
  errar a segunda por não saber algo a mais? Se não, é duplicata.
- **Lei da questão canônica mais completa** (8-A.1-B): classificar como
  duplicata encerra a pergunta «entra como questão nova?», mas **não**
  encerra a análise. **Uma questão semanticamente semelhante não deve ser
  descartada automaticamente apenas porque o tema já existe no banco.**
  Antes de decidir, identificar qual das duas versões é mais completa,
  cientificamente correta, fiel à cátedra e fiel à forma real de cobrança.
  **Quando duas questões forem redundantes, o banco conserva como canônica
  a melhor versão, e não necessariamente a mais antiga.** Questões
  reconstruídas de prova têm preferência sobre versões genéricas quando
  representam melhor a profundidade e o raciocínio efetivamente cobrados,
  sem perder correção científica e clareza. **Mais completa não significa
  mais longa** — nem mais alternativas, nem explicação maior. Hierarquia de
  decisão: ciência correta → fidelidade à cátedra → fidelidade à forma real
  de cobrança → profundidade e raciocínio. Quatro decisões: manter a do
  site, substituir/reformular a existente (preservando o id sempre que
  seguro, e atualizando também a cópia do banco), manter as duas (só com
  ganho avaliativo real) ou descartar a recebida. Não confundir completude
  com sobrecarga, e não inventar detalhe para deixar a pergunta mais
  difícil.
- **Lei absoluta de cobertura** (8-A.2): nenhuma questão cobra o que o resumo
  não ensinou antes. **RESUMO ENSINA → QUESTÃO COBRA → EXPLICAÇÃO REFORÇA.**
  A explicação depois da resposta não substitui o ensino prévio.
- **Onde a questão entra** (8-A.3): no fim do bloco que ensina o assunto e,
  **nas matérias que já têm banco geral**, também no banco, sem divergência
  entre as cópias. Matéria sem banco geral não precisa ganhar um por isso.
- **Rótulo correto** (8-A.4): «Basada en preguntas de examen», nunca
  «Pregunta oficial» sem comprovação.
- **Recuperação máxima** (8-A.5): o enunciado vale mais do que recuperar as
  alternativas originais; é permitido reconstruir alternativas, mas nunca
  inventar a resposta correta — se não for determinável, vira pendência.
- **Recuperação máxima + rastreabilidade da fonte** (8-A.5 e 8-A.5-B):
  aceitar Word, PDF, PDF escaneado, fotos e transcrições auxiliares; extrair o
  máximo possível, inclusive de fonte parcialmente legível. Reconstrução de
  trecho/enunciado só é permitida quando o objetivo avaliativo for
  determinável pelas evidências; nunca alegar transcrição literal quando
  houve reconstrução. Cada questão precisa manter rastro arquivo →
  página/imagem → decisão → destino, e o relatório pré-merge deve dizer por
  fonte o que foi aproveitado, duplicado, reconstruído e não aproveitado.
- **Prioridade didática silenciosa** (8-A.2-B): conteúdo comprovadamente
  cobrado em prova vira núcleo didático do resumo. Deve ficar mais claro,
  destacado e protegido contra futuras reduções de densidade, sem dizer ao
  aluno “o professor cobra isto” e sem expor estratégia editorial.
- **Distratores plausíveis e cientificamente defensáveis** (8-A.6): uma única
  melhor resposta, sem ambiguidade. Aproximar os distratores é desejável,
  nunca ao ponto de tornar duas alternativas defensáveis.
- **Gabarito sem padrão previsível** (8-A.7); corrigir apenas por
  REORDENAÇÃO das alternativas, nunca alterando a resposta científica.
- **Preservação** (8-A.9): não apagar questões antigas nem substituí-las
  para melhorar métrica ou variar a redação. A reformulação de 8-A.1-B não
  é exceção: ela mantém a questão no lugar, com o mesmo id, e só é
  permitida quando a versão nova é demonstravelmente melhor pelos critérios
  daquela seção — e sempre registrada no relatório.
- **Atualizar as contagens declaradas** no texto do site (8-A.10).

## 6. PADRÃO VISUAL

Quando necessário, consultar:

Repasso-Med-Site--main/Atual - Copia/PADRAO-VISUAL-v4.md

Também consultar quando pertinente:

Repasso-Med-Site--main/Atual - Copia/PROMPT-RETROFIT-materias.md

Não alterar o padrão visual global sem necessidade.


## 7. ÁREAS CRÍTICAS

Ter MUITO CUIDADO com:

- index.html
- admin.html
- app-core.js
- styles.css
- netlify.toml
- Netlify Functions
- autenticação
- Supabase
- pagamentos
- InfinitePay
- checkout
- permissões dos alunos
- liberação de matérias

Não alterar sistemas de pagamento, autenticação, segurança ou banco de dados salvo quando a tarefa solicitar explicitamente.


## 8. ALTERAÇÕES

Fazer alterações focadas.

Exemplo:

Se a tarefa é:

"Melhorar Dermatologia"

não modificar Ortopedia, Toxicologia ou outras matérias sem necessidade.

Se for necessário alterar um arquivo compartilhado, verificar cuidadosamente o impacto nas outras páginas.


## 9. ANTES DE FINALIZAR

Sempre:

1. revisar as alterações realizadas;
2. revisar o diff;
3. procurar alterações acidentais;
4. verificar se nenhum conteúdo importante desapareceu;
5. verificar erros de HTML, CSS ou JavaScript;
6. verificar caminhos de arquivos;
7. verificar funcionamento das partes alteradas;
8. preservar funcionalidades existentes.


## 9-0. MODELO DE GESTÃO VIGENTE (DECISÃO DE JOSÉ, 07/12/2026)

Esta seção prevalece sobre o que 9-A e 9-B dizem a respeito de **quem** coordena e audita.

- **Leitura obrigatória ao começar:** este manual, depois `PLANO.md` (estado e prioridades), depois o estado atual do GitHub.
- **Gerente:** Claude 1. Organiza pedidos, prioriza, procura lacunas, distribui tarefas sem sobreposição, audita entregas e **recomenda ao José: mesclar, corrigir ou aguardar**.
- **Auditor independente:** Codex (ChatGPT), revisando automaticamente cada PR segundo `AGENTS.md`. ChatGPT dá segunda opinião estratégica quando José pedir.
- **PR do próprio Claude 1:** só recebe recomendação de merge depois da revisão do Codex sem problema grave aberto.
- **Merge (autorização de José em 07/12/2026):** o Claude 1 **pode mesclar** uma PR quando a auditoria estiver concluída, sem correção pendente, Guard verde e sem conflito, e avisa José do que foi mesclado. Para PR de conteúdo feita pelo próprio Claude 1, exige-se também a revisão do Codex sem problema grave. Na dúvida, não mescla e pergunta.
- **Publicação:** é **manual e só do José**. Mesclar não publica.
- **José:** passa pedidos, decide e publica.
- Onde 9-A e 9-B dizem «coordenador ChatGPT», ler «Claude 1 (gerente)», com o Codex como auditoria independente. Onde dizem que só José mescla, vale a autorização de merge acima.
- O antigo Coordinator automático por API está desativado desde 07/12/2026; não religar sem decisão de José.

## 9-A. AUDITORIA DE CADA ENTREGA (DECISÃO DE JOSÉ)

A partir de 01/11/2026, a revisão obrigatória tem **duas partes**, nesta ordem:

1. **Autoauditoria do agente executor:** antes de declarar a PR pronta, ele mesmo revisa o diff final, escopo, fontes permitidas, ciência, didática/G0, duplicatas, ids, questões/flashcards, contagens, grifos/notas/traços, regressões e testes pertinentes. Registra no Cartão de Merge o que verificou, os resultados, limites e pendências reais. Não apresenta PR parcial como pronta.
2. **Auditoria independente do coordenador ChatGPT:** lê a entrega e as evidências, confere os pontos de risco e dá a recomendação clara ao José: mesclar, corrigir ou aguardar. O coordenador não substitui testes do executor nem afirma ter verificado algo que não conseguiu acessar.

**Não exigir parecer rotineiro de outro Claude.** Outro agente só revisa se José pedir expressamente; a responsabilidade pela auditoria independente permanece com o coordenador ChatGPT. José é o único que faz merge e publicação. Pedir teste manual ao José apenas quando for realmente crítico e depois de os testes do executor estarem concluídos; preferir uma conferência final do pacote completo, não pequenas liberações sucessivas.

## 9-B. COORDENAÇÃO E CONTINUIDADE (DECISÃO DE JOSÉ)

O coordenador assume a estratégia e identifica lacunas, dependências, riscos
e oportunidades de avanço. Ao receber uma entrega, consulta o estado atual
das PRs, o diff, o Guard da versão final, os testes, as fontes e o Cartão de
Merge; faz sua auditoria independente conforme 9-A. Não afirma ter conferido
fontes, site, banco, implantação ou testes que não conseguiu acessar.

Prioriza o que traz resultado para os alunos e distribui tarefas completas,
sem trabalho duplicado ou conflito entre agentes. Não mantém agentes ocupados
artificialmente; não espera tarefas de detalhe sem relação com uma entrega
urgente. Quando o risco permitir uma entrega independente e útil, recomenda
o caminho e explica o que ainda fica pendente.

Cada PR deve registrar tarefa, arquivos, fontes, versões, o que entrou ou foi
corrigido, contagens e destino, testes executados, resultados e limitações,
proteção de dados dos alunos, dependências e Cartão de Merge simples.
Incentivar STATUS: TAREFA CONCLUÍDA ou EM ANDAMENTO, com o que falta; não
inferir que um agente parou apenas por ausência de mensagem.

Ao incorporar questões e anotações, aplicar as leis existentes. Inventariar
cada fonte, conferir cada questão pelo raciocínio, comparar a versão existente,
registrar decisão e destino; arquivo ilegível é pendente, não concluído.
Conferir pistas visuais e interação de questões conforme 8-A.6-D.

Informar José em português simples e em checklist: feito, em andamento e
pendente. Identificar cada PR por número e dizer claramente: pode mesclar,
aguardar ou corrigir; quando relevante, a ordem. Só José mescla e publica.
Pedir teste a José somente quando for crítico e depois dos testes do executor.

Manter um registro de continuidade no painel com data e fonte dos fatos,
PRs e estado verificado, prioridades, atribuições sem sobreposição, decisões
e pendências, incluindo materiais de prova, anotações, Nova Era e áudios.
Atualizar o registro quando houver mudança, sem afirmar conclusões não
verificadas. Diferenciar código mesclado, deploy publicado, prévia privada
e liberação para alunos. Nova conversa deve ler este manual, o painel e o
estado atual do GitHub antes de orientar; registros são evidência histórica,
não prova de situação atual.

Não remover imagens existentes sem o critério expressamente decidido por
José; preservar grifos, notas, traços e IDs. Conteúdo médico deve seguir os
slides atuais da cátedra e a literatura-base permitida por José. Não executar
SQL de escrita nem ativar/publicar sem a autorização aplicável.

## 10. RELATÓRIO FINAL

Ao terminar uma tarefa informar:

- o que foi encontrado;
- o que foi alterado;
- quais arquivos foram modificados;
- se algum problema adicional foi identificado;
- se existe algo que precisa de revisão humana.


## REGRA FINAL

A prioridade é:

QUALIDADE > VELOCIDADE.

Não modificar grandes quantidades de conteúdo automaticamente se isso reduzir a qualidade.

Quando a tarefa for grande, dividir o trabalho em etapas coerentes.
