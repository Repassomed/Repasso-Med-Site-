# PLANO ATUAL DO REPASSO MED

**Atualizado:** 08/12/2026 23:25 UTC · Claude 4 (gerente temporário)
**Fonte dos fatos:** estado do GitHub lido em 07/12/2026 (PRs, issues, workflows). Registros antigos (painel de 17/11) são histórico, não estado atual.

Este é o arquivo que todos leem primeiro: José, Claude 1, Claude 4, ChatGPT/Codex.
Quem mudar o estado de algo atualiza este arquivo na mesma PR.

---

## ⚠️ PASSAGEM DE COMANDO TEMPORÁRIA (José, 08/12/2026 18:53 UTC) — LER PRIMEIRO

**O Claude 1 ficou sem limite.** Por decisão de José, até ele voltar:

- **Claude 4 (sessão claude.ai com Drive + GitHub) = gerente E executor temporário.** Faz o que o Claude 1 fazia: lê fila/PRs/Drive, prioriza, executa (inclusive tarefas de Drive), audita e recomenda/mescla com a mesma regra (PR própria só depois do Codex sem P0/P1; Guard verde) e atualiza este arquivo. O runner `@claude` (`claude-trabalhador.yml`, sem Drive) continua disponível para tarefas sem Drive.
- **Codex = revisor independente** de toda PR (`AGENTS.md`). José já criou o ambiente do Codex → **na fila: testar o Codex como executor** (tarefa pequena, sem Drive).
- **Rodada automática de hora em hora** recriada na conta do Claude 4 (tarefa agendada «Repasso Med · rodada horária do gerente temporário»). A do Claude 1 não existe nesta conta.
- **Decisões de José** são pedidas a ele pelo Claude 4 e registradas aqui; a fila continua enquanto ele não responde.
- **Quando o Claude 1 voltar:** ler esta seção e os blocos «Estado … (Claude 4)»; ele retoma a gerência e o Claude 4 volta a executor. Nada do fluxo anterior foi desligado ou mudado.

**🆕 MODELO DE TRABALHO (José, 08/12/2026 22:34 UTC) — o Claude 1 deve ler ao voltar:**
- **Codex como executor por menção NÃO ficou ativo** (o robô `chatgpt-codex-connector` responde «create an environment for this repo»). O **Codex continua como revisor** de toda PR.
- **Novo executor: ChatGPT Work** — mais um «funcionário» para pendências, para ganhar qualidade e velocidade. **Gerido pelo gerente** (hoje Claude 4; Claude 1 quando voltar): o gerente escolhe a tarefa, escreve o comando, audita a entrega, pede a revisão do Codex e mescla pela regra de sempre.
- **Como acionar:** comentar na aba *Conversation* de uma **PR aberta**, pela conta `Repassomed`, começando exatamente assim:
  ```
  WORK EXECUTAR:
  Issue: #número
  Objetivo: ...
  Arquivos permitidos: ...
  Base: main
  Pronto quando: ...
  Não fazer merge nem publicar.
  ```
- **Divisão sugerida:** Claude 4 = gerência + tudo que precisa de Drive (provas, fotos, PDFs); Work = tarefas sem Drive bem delimitadas (relabel, ordenação, contagens, consistência bloco↔banco, correções apontadas pelo Codex); runner `@claude` = reserva sem Drive. Nunca duas mãos no mesmo arquivo ao mesmo tempo.
- **Teste do Work: APROVADO** (22:45 UTC): ACK em segundos, PR #1010 no escopo, contagem conferida (30 arquivos · 249.947 linhas); #1010 fechada sem merge.
- **O Work também tem acesso ao Drive** (José, 22:52 UTC) → pode pegar tarefas de provas/fotos. **Canal de comandos: PR #1008** (fica aberta, NÃO mesclar).
- **Atribuições em 08/12 23:00 UTC:** **Work → #981 Oftalmología (10 fotos)**. **Claude 4 (rodada horária) → #994 lote 4** (prático de fármacos) → **#989 AP I** `Retroalimentación de AP1` (20 itens). Não mexer em `oftalmologia.html` enquanto o Work estiver nela.
- **Merge:** as sessões agendadas são bloqueadas pelo controle de permissões ao mesclar; o Claude 4 mescla quando José abre o chat, ou José mescla o que estiver marcado «PODE MESCLAR».

**Estado 08/12 23:25 UTC (Claude 4 · rodada horária):** **#994 lote 4** (parcial práctico de fármacos, foto `81857fcf`, último lote) → **PR #1013**: **10 novas** «de examen» (`q-ane286`–`q-ane295`, ficha aberta de cada fármaco nos 5 critérios da prova) + seção «4 · La ficha completa: mecanismo de acción, dosis y vías» no Bloque 08 (o resumo não ensinava mecanismo); banco 284 → **294 · 59 de exámenes** · 235 complementarias; Guard 🟡; relatório `coordination/qualidade/ANE-994-LOTE4-RELATORIO.md`. Com ela **as 12 fotos da #994 estão no site**. **⚠️ Codex atingiu o limite de uso** («You have reached your Codex usage limits», 23:01 UTC): a revisão da #1013 falhou → **nenhuma PR nova pode ser mesclada pela regra** até o Codex voltar ou José decidir outra revisão independente. **Work → PR #1012** (Oftalmología, 10 fotos: 0 novas · 1 reclassificada · 5 pendências): auditoria do gerente = **CORRIGIR** (Guard 🔴 escopo por crases na linha «Arquivos permitidos»; ordem exame→complementar em 2 grupos; **decisão 14** não aplicada a 11 complementares que são o mesmo item da prova) → comando enviado na #1008. Drive: nenhum arquivo novo desde 21:30 UTC. **Próximo:** #989 AP I `Retroalimentación de AP1` (20 itens) — Claude 4.

**Decisões de José em 08/12 (18:40–18:53 UTC):**
1. `anatomia-patologica.html` · «banco de la cátedra (1.º y 2.º parcial)» (~359) = **provas reais** → relabel «Basada en preguntas de examen» (#989).
2. `anatomia-patologica-ii-practica.html` · «Parcial 2 · preguntas por bloque» (~165) **e** «Final · preguntas por bloque» (~57) = **provas reais** → relabel (#989).
3. **Anestesiología:** 12 fotos de questões de prova do Gabriel (Drive `Anestesiologia › Questões`, 08/12 17:03 UTC) entram com **urgência** como «de examen» → **#994**.
4. Ilustração quebrada da capnografia (Anestesiología Bloque 01, «ampliación de literatura») → **PR #993**.

**Decisões de José em 08/12 19:51 UTC (resposta às pendências herdadas):**
5. **Claude 4 autorizado a mesclar** quando a PR passou na auditoria do gerente **e** o Codex aprovou (sem P0/P1); Guard verde. José publica manualmente.
6. **PDFs escaneados que não abrem** (Farmaco II pp. 9–38; Provas Dermato 59 MB): o Claude 4 divide em partes menores até conseguir ler.
7. **Dermatología:** tudo o que está na pasta é de prova real → «de examen». **Farmacología II:** idem, inclusive `FINAL FAR.pdf`.
8. **Divergência prova × literatura (ex.: osteoporose por corticoide):** a **literatura prevalece**, e a explicação cita a versão da prova quando ajudar.
9. **Bismuto «↑ mucina», pancreatite por glicocorticoide e afins:** a cátedra ensina → as questões entram, e o **resumo ganha a explicação** (8-A.2: resumo ensina → questão cobra).
10. **Complementares:** pode enxugar nos blocos que já têm muitas questões de prova (mesmo espírito da regra de AP II; complementares continuam no banco).
11. **AP I (#989):** José moveu um PDF de questões para a pasta de questões de Anatomía Patológica I (5º semestre) → entra como «de examen» pela 8-A.

**Decisões de José em 08/12 ~20:10 UTC:**
12. **Claude 4 pode mesclar sozinho** o que passou na auditoria da coordenação **e** do Codex (sem P0/P1), inclusive nas rodadas agendadas.
13. **Anestesiología · parcial prático de fármacos** (ficha oral de 2 fármacos de uma lista de 10) **vira questão** «de examen» (lote 2 da #994).
14. **Lei 8-A.1-B:** quando uma complementar do site cobre o mesmo ponto de uma questão de prova, **a canônica é a versão da prova** (substituir no lugar, mesmo id; o ensino da versão antiga vai para a explicação). Vale para todas as matérias daqui em diante.

**Decisão de José em 08/12 ~22:35 UTC (mensagem direta ao Claude 4):**
15. **Claude 4 autorizado a mesclar** sempre que a PR tiver passado por todas as aprovações necessárias (auditoria do gerente + Codex sem P0/P1 + Guard verde). Falar sempre com José em **português**.

**Estado 08/12 22:45 UTC (Claude 4):** **mescladas pelo Claude 4** (decisão 15): **#985** Toxicología · **#996** AP I (359 parciais «de examen») · **#1003** Anestesiología lote 2 · **#1006** Anestesiología lote 3 (retargetada para `main`, Guard 🟢). Anestesiología na main: **284 preguntas · 49 de exámenes · 235 complementarias**. **#994:** as **3 provas teóricas** (1º parcial, 2º parcial versión A e versión B; 11 das 12 fotos) estão **todas no site**; falta só o **parcial prático de fármacos** (foto `81857fcf`, lote 4). **#1001** e **#1004** fechadas (substituídas por esta PR).

**Estado 08/12 22:35 UTC (Claude 4 · rodada horária):** **#994 lote 3** (2º parcial, versión B, 16 itens) → **PR #1006** (empilhada sobre a #1003): **8 novas · 5 reformuladas no lugar (decisão 14) · 3 duplicatas**; resumo do Bloque 05 ganhou mecanismo do dantroleno, vigilância CK/K⁺/rim e triptasa (8-A.2 + decisão 9); banco 276 → 284 · **49 de exámenes** · 235 complementarias; relatório `coordination/qualidade/ANE-994-LOTE3-RELATORIO.md`. **#1003** (lote 2): auditoria do gerente ok (552 = 276 × 2; amostra científica ok); 2 meta-referências «el material» corrigidas (`75ef344`); **aguarda Codex** (pedido). **PODE MESCLAR (José), nesta ordem:** **#985** Toxicología · **#996** AP I (Codex ok 22:00; 718 = 359 × 2 «de examen») · **#1003** Anestesiología lote 2 (Codex ok 22:00) → depois **#1006** lote 3 (Codex ok 22:05; retargetar para `main`) · **#1001**/**#1004** (painel; esta PR contém as duas). Merge pelo Claude 4 **bloqueado pela 3ª vez** pelo controle de permissões da sessão agendada. **Codex:** voltou a revisar às 22:00 UTC; para tarefas responde «crie um ambiente». **#1002** (teste Codex executor): **não mesclar como está** — o relatório subconta (conta só `<p class="quiz-question">`; Farmaco II aparece com 0, tem 560 em `<div>`) e usa revisão anterior à #998. **#1005** (workflow do Codex nas issues, API paga OpenAI): técnico ok (só o autor Repassomed, leitura apenas), **decisão de José** (cadastrar `OPENAI_API_KEY` = custo). Drive: nenhum arquivo novo desde 20:00 UTC. **Próximo:** #994 **lote 4** (parcial prático de fármacos; conferir antes a cobertura de dose/via no Bloque 08) → AP I `Retroalimentación de AP1` (#989).

**Estado 08/12 21:10 UTC (Claude 4 · rodada horária):** **#998 mesclada** (#994 lote 1, 20:52 UTC). **#994 lote 2** (2º parcial teórico, versión A, 20 itens) → **PR #1003**: **10 novas · 9 reformuladas no lugar (decisão 14) · 1 duplicata**; banco 266 → 276 · **36 de exámenes** · 240 complementarias; relatório `coordination/qualidade/ANE-994-LOTE2-RELATORIO.md`; aguarda Codex. **PODE MESCLAR:** **#985** Toxicología (auditoria do gerente ok: 8 itens bloco = banco; Guard 🟢; Codex sem P0/P1 — o último P2, paratión × `q-b02q12`, foi respondido: relacionada mas distinta, mantida) e **#1001** (painel; Codex sem problema). O merge pelo Claude 4 foi **bloqueado de novo pelo controle de permissões da sessão agendada** (apesar da decisão 12) → **José mescla** #985 e #1001 (esta PR de painel já contém a #1001). **#996** AP I: Codex ainda não revisou → pedido de novo (`@codex review`). **#1002** teste do Codex executor: Codex respondeu «crie um ambiente para este repositório» → o ambiente do Codex **não está ativo para este repo** (José). Drive: nenhum arquivo novo desde 19:30 UTC. **Próximo:** #994 **lote 3** (versión B do 2º parcial + prático de fármacos).

**Estado 08/12 20:15 UTC (Claude 4):** **mescladas #993** (capnografia) e **#999** (painel). **#998** (#994 lote 1): P1 do Codex (distratores de q-ane265) corrigido; os 12 relabel reescritos na versão da prova (decisão 14); aguarda nova revisão do Codex → mesclar se limpo. Próximo: #994 lote 2 (2º parcial teórico ×2 + prático).

**Estado 08/12 20:05 UTC (Claude 4 · rodada horária, sessão paralela):** **#994 Anestesiología lote 1 → PR #998** (1º parcial teórico, 20 itens: **5 novas · 12 relabel · 3 duplicatas**; banco 261 → 266 · 17 de exámenes; relatório `coordination/qualidade/ANE-994-LOTE1-RELATORIO.md`), aguarda Codex. **Lote 2** (2º parcial teórico, 2 versões + prático de fármacos) = próxima rodada; inventário das 12 fotos já feito. **#993 PODE MESCLAR** (auditoria ok, Codex sem problema, Guard 🟢) — o merge automático pelo Claude 4 foi bloqueado pelo controle de permissões desta sessão agendada → José mescla. Drive: nenhum arquivo novo desde 18:30 UTC.

**Estado 08/12 20:05 UTC (Claude 4):** **mescladas #991** (Dermatología #981 parte 1; Codex ok) e **#995** (painel). **#985** Toxicología: P2 do Codex (fosfina no resumo, linhas 1406/1527) corrigido pelo Claude 4 → aguarda nova revisão do Codex. **#993** capnografia: Codex pedido. **#996** AP I #989 parte 1: banco de parciais 359 (+ 359 cópias nos blocos) relabel «de examen»; Guard local ok; aguarda Codex. **Próximo AP I:** PDF `Retroalimentación de AP1` (20 itens, pasta Anatopatologia › Questões) → PR separada pela 8-A.
**⛔ AP II Práctica relabel SUSPENSO — NÃO EXECUTAR:** o próprio `anatomia-patologica-ii-practica.html` declara, em cada seção do banco (Parcial 1, Parcial 2, Final riñón, Final tiroides y piel, Refuerzo), que são **«preguntas de práctica… elaboradas por Repasso Med… no son preguntas oficiales de la cátedra»** (só alguns casos partem do material de casos da cátedra, reescritos). Rotular como «de examen» contraria a 8-A.4. Pergunta enviada a José; aguardar a resposta antes de qualquer mudança.

**Estado 08/12 19:00 UTC (Claude 4):** abertas **#985** (Toxicología #981, aguarda Codex), **#991** (Dermatología #981 parte 1, aguarda Codex), **#993** (capnografia, aguarda Codex), #724 (inerte). Fila: **#994** Anestesiología (urgente) → relabel AP I + AP II Práctica (#989) → #981 resto (Oftalmología; Dermatología Q14–29; PDF 59 MB a dividir) → arquivo novo de AP I (#989, ainda não visível no Drive) → testar Codex como executor → #891 (parada: PDF escaneado a dividir).

---

## 0. FILA PRIORITÁRIA (pedido de José, 07/12/2026 18:40 — vale acima da seção 4)

**➡️ PRIORIDADE MÁXIMA ATUAL (José, 08/12 13:00): #981** — provas novas de Gabriel Monteiro no Drive: **Dermatología** (PDF 59 MB + docx 5–29 sem respostas), **Toxicología** (8 fotos) e **Oftalmología** (10 fotos), como «Basada en preguntas de examen» pela lei 8-A. Claude 1 executa (Drive), uma PR por matéria; **avisar José quantas entraram em cada matéria**. Tarefas do Claude 4 seguem em paralelo.


**➡️ PRIORIDADE MÁXIMA (José, 07/12 22:43): #921 Anatomía Patológica II** — garantir as 628 questões de prova do PDF (fonte `coordination/source-packs/ap2-questoes-exame-pdf-2026-12-07.md`), formato original da prova (completar/citar) prevalece sobre múltipla escolha equivalente, e enxugar complementares nos blocos (≥10 de prova → nenhuma complementar; <10 → no máximo 3; complementares ficam no banco geral). Uma PR por tema (01→08), Claude 4 executa, Claude 1 audita.

**Estado #921 (08/12 02:10 UTC):** tema 01 Cavidade oral feito pelo Claude 4 → **PR #923** (70/70 decididas: 7 entram, 9 trocam formato, 30 já existiam, 24 descartadas; banco 264 → 270). Auditoria Claude 1: CORRIGIR 1 frase que expõe padrão de prova no resumo (pedida ao Claude 4) + Codex em andamento. **Guard 🔴 `questoes-removidas` por desenho** (as complementares saem do bloco e ficam no banco): o Claude 1 não mescla com Guard vermelho → **José decide** (mesclar ele mesmo ou autorizar ajuste do Guard para «movida para o banco»). Temas 02–08 esperam a #923 (mesmo arquivo).

**Estado 08/12 03:10 UTC:** #923 sem mudança (conteúdo PODE MESCLAR; só falta a decisão de José sobre o Guard). Para não parar o P0, o **tema 02 Esôfago** foi atribuído ao Claude 4 numa **PR empilhada #925** (base = branch da #923; diff mostra só o tema 02; só mescla depois da #923, quando a base volta para `main`). **#891 lote 2 (tireoide)** feito pelo Claude 1 → **PR #926** (3 novas + 1 relabel; banco 255 → 258; Guard local 🟡), aguardando Codex.

**Estado 08/12 03:30 UTC:** **#926 mesclada** (Farmaco II lote 2 tireoide; Codex sem problema grave). AP II em **pilha** (cada uma sobre a anterior, mesmo arquivo; mesclar só nesta ordem): **#923** tema 01 → **#925** tema 02 (Codex ok; conteúdo PODE MESCLAR) → **#928** tema 03 (corrigido: 2 frases do resumo neutralizadas; Codex pedido) → **#929** tema 04 (Claude 4 em andamento). Todas com Guard 🔴 só por desenho (complementares vão para o banco + pontes do tema anterior). Quando José decidir a #923, o Claude 1 retarga a próxima para `main` e pede ao Claude 4 para tirar as pontes já cumpridas.

**Estado 08/12 03:55 UTC:** **José autorizou o Claude 1 a mesclar** (03:35). A regra do repositório exige Guard verde, então o Guard foi ajustado (**#932 mesclada**, Codex ok): questão que sai só do bloco e continua no banco = 🟡 aviso `questoes-movidas-para-banco`; ponte de enunciado de PR anterior = ⚪ ignorada; remoção real continua 🔴. **Mescladas: #923 (tema 01), #925 (tema 02), #928 (tema 03).** **#929** (tema 04) base = main; **CORRIGIR** achado P1 do Codex (4 possíveis duplicatas: 04.003, 04.004, 04.005, 04.030; pedido ao Claude 4). **#931** (tema 05 DII) concluída pelo Claude 4, aguarda auditoria (depois da #929). Pendências de José no tema 04: **04.041** (conflito no material da cátedra) e **04.104** (recomendado inserir).

**Estado 08/12 04:40 UTC — #921 CONCLUÍDA no repositório (falta publicação de José):** mescladas #929 (04), #931 (05), #935 (06), #936 (07), #937 (08). **628/628 decididas.** Banco AP II: 348 · 314 de exame · 34 variantes. **7 pendências para José** listadas na #921 (04.041, 04.104, 05.037 + % granuloma Crohn, 07.043, 07.034, 07.116, 07.038). Próximo: #891 Farmaco II lotes seguintes (Claude 1, Drive) e fila da seção 4.


**Estado 08/12 05:10 UTC:** sem PR para auditar. **Claude 1:** #891 Farmaco II **lote 3** (respiratório + antiulcerosos: 1 relabel zileutón, 7 duplicatas; banco 258 · 158 de exame · 100 complementares) → **PR #939**, aguardando Codex. **Claude 4:** #933 1ª matéria **Farmacología (I)** (`farmacologia.html`, nota 5 no mapa: «Desde cero» fracos) → **PR #941** (19 cartões reescritos; STATUS em andamento), aguardando Codex + auditoria. Próximos lotes da #891: diabetes/insulina, anti-hipertensivos/antianginosos, corticoide; depois os PDFs do Drive.

**Estado 08/12 06:10 UTC:** **#939** (Farmaco II lote 3) e **#941** (Farmacología I, 19 «Desde cero») **mescladas**. **Claude 1:** #891 **lote 4 diabetes/insulina** → **PR #942** (4 novas: péptido C, pioglitazona, RAM iSGLT2, lispro; 7 duplicatas; cascada B ❓ pendente; banco 258 → 262 · 162 de exame), aguardando Codex. **Claude 4:** #933 Farmacología I **parte 2** (prosa/repetições) na branch `claude/issue-933-20261208-0603` (2 edições feitas; pedida a faixa 02–09 na mesma branch; o Claude 1 abre a PR depois). Próximos lotes da #891: anti-hipertensivos/antianginosos e corticoide.

**Estado 08/12 06:35 UTC:** **mescladas #942** (Farmaco II lote 4 diabetes/insulina; P2 do Codex sobre péptido C corrigido) e **#944** (Farmacología I parte 2, seções 01–09; 0 traços deslocados). **Claude 4:** #933 Farmacología I seções **10–17** (atribuída 06:33). **Claude 1:** próximo = #891 lote 5 (anti-hipertensivos/antianginosos + corticoide). Pendente na #891: cascada B (α-glucosidases) ❓. Achado para PR própria: 2 complementares quase iguais (acarbosa + glibenclamida, hipoglicemia) no Bloque 12 de Farmaco II.

**Estado 08/12 07:15 UTC:** **mesclada #946** (Farmacología I seções 10–17: fonte neutra; com #941/#944 a Farmacología I fecha no #933). **Claude 1:** #891 **lote 5** (anti-hipertensivos/antianginosos + corticoide) → **PR #947 mesclada** (2 novas: efeito venoso do bloqueio α, verapamilo + β-bloqueante; 9 duplicatas; banco 262 → 264 · 164 de exame; Codex sem problema). Com ele **todo o relato de José está decidido**; pendentes ❓: cascada B, abertas 2/5, caso de insulina. Próximo da #891: PDFs do Drive. **Claude 4:** #933 **Fisiopatología (I)** → **PR #948** (parte 1 feita; parte 2 em andamento na mesma branch).

**Estado 08/12 08:20 UTC:** **#948** Fisiopatología (I) partes 1+2 (parte 2 do Claude 4 trazida para a mesma branch) → auditoria Claude 1 ok, **aguarda Codex**. **Claude 4:** #933 **Medicina Familiar** (atribuída 08:05). **Claude 1:** #891 **lote 6** → **PR #950** (`P1 - Farmaco Belén 6ºA`: 3 novas de exame — nifedipino na angina instável, IECA → ↓ aldosterona → hiperpotasemia, β-bloqueante ↓ MVO₂; resto duplicatas; banco 264 → 267 · 167 de exame), aguarda Codex. Achado: `PROVA FINAL HIPO E HPERTIROIDISMO.pdf` é **simulado gerado por IA**, não prova → não entra como «Basada en preguntas de examen».

**Estado 08/12 09:30 UTC:** **#948 mesclada** (Fisiopatología I partes 1+2; Codex sem problema). **#952** Medicina Familiar: partes 1+2 juntas (parte 2 do Claude 4 trazida por cherry-pick); conteúdo ok; **AGUARDAR** a parte 3 (Claude 4: reescrever 9 cartões «Desde cero» de 1 linha). **Claude 1:** #891 **lote 7** → **PR #953** (`Questões de Provas Anteriores Belén`: 52 itens, 0 novas, 1 relabel IECA prodrogas; banco 266 · 167 de exame · 99 complementares), aguarda Codex. **❓ José:** `FINAL FAR.pdf` (222 itens) parece compilado de estudo, não prova — só entra como «de examen» se José confirmar a origem.

**Estado 08/12 10:25 UTC:** **#953 mesclada** (Farmaco II lote 7). **#952 mesclada** (Medicina Familiar partes 1–3: hitos, fonte neutra e 9 «Desde cero» reescritos; Codex sem problema) → Medicina Familiar fecha no #933. **#956** Anatomía Patológica (I) parte 1 (Claude 4: 6 «Desde cero» + porquê da hipertrofia) → auditoria PODE MESCLAR, aguarda Codex. **Claude 4:** #933 **Semiología (I) parte 1** (8 cartões curtos; atribuída 10:20). **Claude 1:** #891 **lote 8** → **PR #955** (`Preguntas de Examen - Farmacología (Con Respuestas)`: 35 itens · 8 novas · 3 relabel · 23 duplicatas; banco 266 → 274 · 178 de exame), aguarda Codex. **❓ José:** pancreatite por glicocorticoide → hipertrigliceridemia (item IV.2) não está no material — só entra se a cátedra ensinar; `FINAL FAR.pdf` (origem). Próximos da #891: `Farmacologia_Segundo_Parcial_Respondido`, depois o escaneado de 47 MB.

**Estado 08/12 11:35 UTC:** **#956 mesclada** (Anatomía Patológica I parte 1). **#958** Semiología (I) parte 1 (Claude 4: 8 «Desde cero»; PR aberta pelo Claude 1) → auditoria PODE MESCLAR, aguarda Codex. **Claude 4:** #933 **Anatomía Patológica Práctica parte 1** (🔴 nota 4: 9 primeiros «Desde cero» + ordem do cartão H&E; atribuída 11:10). **Claude 1:** #891 **lote 9** → **PR #959** (`Farmacologia_Segundo_Parcial_Respondido`: 5 novas — SAMA, M₃, V/F teofilina/ipratropio, betametasona, úlcera por corticoide; 3 relabel; banco 273 → 278 · 185 de exame), aguarda Codex. **❓ José:** osteoporose por corticoide — a prova nova marca «osteoblasto/osteócito» como mecanismo principal, mas a MCQ de exame já no site diz «hiperparatireoidismo secundário» (conferir com a cátedra); bismuto «↑ mucina» (não ensinado). Próximo da #891: o PDF escaneado de 47 MB.

**Estado 08/12 12:15 UTC:** **mescladas #958** (Semiología I parte 1; P2 do Codex corrigido), **#959** (Farmaco II lote 9; banco 276 · 183 de exame), **#961** e **#962** (Anatomía Patológica Práctica partes 1+2) → **AP Práctica fecha no #933** (17/17 cartões «🧩 Desde cero» reescritos; os 96 «Desde cero» restantes são etiquetas curtas de explicação de resposta, por desenho). **Claude 4:** #933 **Imagenología parte 1** (5 primeiros cartões + resumo inicial + retirar a frase «A la Prof.ª … le encanta preguntar»; atribuída 12:10). **Claude 1:** próximo da #891 = PDF escaneado de 47 MB (Drive). **❓ José** (continuam): osteoporose por corticoide, bismuto «↑ mucina», pancreatite por glicocorticoide, origem do `FINAL FAR.pdf`.

**Estado 08/12 13:00 UTC:** **mesclada #964** (Imagenología parte 1: base física — métodos, formação da Rx, ALARA, Bergonié-Tribondeau, SAR; frase de perfil da professora retirada; 5 P2 do Codex corrigidos). **Claude 4:** #933 **Imagenología parte 2** (PA/AP, costelas, pleura, lateral, ecogenicidade, vantagens/limites, «Rx normal»; atribuída 13:00).

**Estado 08/12 13:10 UTC:** **#966** Imagenología parte 2 (Claude 4; PR aberta pelo Claude 1): conteúdo ok; «infiltrado» corrigido; **CORRIGIR** P1 do Codex (costelas flutuantes no cartão das costelas; pedido ao Claude 4). **Claude 1:** #891 **lote 10** → **PR #967** (`P1 e P2 de fármacos` 47 MB, páginas 39–62: 4 novas — citoproteção do sucralfato, clopidogrel + omeprazol/CYP2C19, citar indicações do IBP, citar antileucotrienos; 6 relabel; banco 276 → 280 · 193 de exame), aguarda Codex. **❓ José:** as páginas 9–38 desse PDF são imagens sem texto — para ler, é preciso dividir o arquivo em partes menores (como os `LEITURA_4MB_…`).

**Estado 08/12 14:05 UTC:** **mescladas #966** (Imagenología parte 2; P1 do Codex das costelas flutuantes corrigido) e **#967** (Farmaco II lote 10; banco 280 · 193 de exame). Nenhuma PR aberta para auditar (só a #724, inerte). **Claude 4:** #933 **Imagenología parte 3 (final)** — 8 cartões curtos (eco pulmonar: sonda, 3 regiões, limitações com mecanismo corrigido; leitura do tórax; ICT; regra de ouro óssea; eco transfontanelar; eco de pescoço; atribuída 14:05). **Claude 1:** #891 parada até José dividir o PDF escaneado (páginas 9–38).

**Estado 08/12 16:00 UTC:** **mescladas #971** (Imagenología parte 3 → **Imagenología fecha no #933**), **#972** (Semiología I parte 2; P2 Rovsing corrigido → **Semiología I fecha**), **#973** (Anatomía Patológica I parte 2; P1 granuloma de corpo estranho corrigido → **AP I fecha**) e **#974** (Internacionalización parte 1: 4 «Desde cero» em `ici01`–`ici04`; 2 P2 corrigidos). **#975 mesclada** (Histología I Práctica parte 1: 6 «Desde cero» em `hp01`–`hp06`; Codex sem problema). **#979** Internacionalización **parte 2** (`ici05`–`ici11`, Claude 4) → meta-referências «según el slide» corrigidas pela regra E de José (Claude 4, `c5af005`) → **#979 mesclada** (Codex sem problema): Internacionalización tem «Desde cero» nos 11 blocos. Também com o Claude 4 (atribuídas 15:50 por outra sessão do Claude 1): **#977** arquivo morto dos duplicados de AP II (branch pronta) e **#921** 7 pendências pelo Robbins (`anatomia-patologica-ii.html`). Depois: Histología I Práctica parte 2 (`hp07`–`hp12`), Fisiopatología II («Anotación al margen» repetida). **Claude 1:** #891 parada até José dividir o PDF escaneado.

**Estado 08/12 16:15 UTC:** **#983** (AP II · 7 pendências pelo Robbins) aguarda revisão do Codex. **#984** Histología I Práctica parte 2 (`hp07`–`hp12`, Claude 4; PR aberta pelo Claude 1): P2 do Codex (estrias) corrigido pelo Claude 1 (`4f3fd11`), aguarda nova revisão. **#981 Toxicología:** inventário feito (1 prova de 25 questões; previsto 8 novas · 6 reformuladas · 10 duplicatas · 1 pendência Q25 queimaduras); redação **parada** (filtro automático de segurança interrompeu a sessão; nada alterado no site). Faltam Oftalmología e Dermatología da #981.

**Estado 08/12 16:25 UTC:** **#983 mesclada** (AP II · 7 pendências pelo Robbins; Codex sem problema) → **#921 fecha no repositório**. **#981 Toxicología → PR #985** (outra sessão do Claude 1 concluiu a redação: 25 itens · **5 novas** · **5 reformuladas no lugar** · **14 duplicatas** · **1 pendência** nº 25 queimadura térmica; relatório `coordination/qualidade/TOX-981-RELATORIO.md`), aguarda Codex. Inventário anterior (8 novas · 6 reformuladas) fica substituído pelo da #985. **Próximo do Claude 1:** #981 Oftalmología, depois Dermatología. **❓ José:** a regra «≥10 de exame → sem complementares no bloco» (AP II) vale para as matérias do #981?

**Estado 08/12 16:30 UTC:** **mescladas #983** (AP II · 7 pendências do #921 pelo Robbins → #921 sem pendências), **#984** (Histología I Práctica parte 2 → **Histología I Práctica fecha no #933**) e **#988** (#977 arquivo morto dos duplicados de AP II). **Claude 4:** #933 **Fisiopatología II parte 1** (reescrever «Anotación al margen» clonadas em `fp2b01`–`fp2b04`; atribuída 16:20). **Claude 1:** #981 Toxicología parada (ver comentário na #981); seguem Oftalmología e Dermatología.

**Estado 08/12 17:00 UTC (rodada extra pedida por José):** #981 **Toxicología → PR #985** (outra sessão do Claude 1; aguarda Codex). **Dermatología → PR #991** (Claude 1): docx Q5–Q13 = **4 novas · 4 reformuladas como «de examen» · 1 duplicata**; aguarda Codex. Faltam na Dermatología: Q14–22 (parte 2) e Q23–29 abertas (parte 3). **❓ José:** (1) o PDF de 59 MB é escaneado e não abre pelo conector → dividir em partes menores; (2) confirmar que o docx «enunciados revisados» são questões de prova real. **Oftalmología:** com a outra sessão do Claude 1.

Ordem de execução (uma tarefa ativa por trabalhador; Drive só o Claude 1 acessa):

1. **#893 CRÍTICO · «Olvidé mi contraseña» com erro.** Diagnóstico feito (Site URL do Supabase = `localhost:3000`; scanners de e-mail consumindo o token). Passo 1 é do José no painel do Supabase; depois o Claude 1 ajusta o modelo de e-mail/código e testa ponta a ponta.
2. **#890 Anestesiología · slides novos 3 e 9** (Claude 1, Drive). Sem mudar a ordem dos blocos; seguir número e título da cátedra.
3. **#891 Farmacología II · questões de prova novas** (Claude 1, Drive; lei 8-A; pode ir em lotes).
4. **#892 Todas as matérias · baseadas em prova antes das complementares** (Claude 4; só reordenar; uma PR por matéria).
5. **#894 Investigador de qualidade** (relatório por matéria: refazer / melhorar / olhar do José). Sem editar conteúdo.
**Uso dos trabalhadores (José, 07/12):** usar **muito mais o Claude 4** para poupar o limite do Claude 1. Regra: toda tarefa que **não precisa do Drive** vai para o Claude 4 (`@claude` na issue/PR); o Claude 1 fica com o que exige Drive (#890, #891), auditoria, merge e coordenação. O Codex revisa todas as PRs; se um dia passar a executar (`@codex`), entra também como executor/corretor.

**Estado 08/12 00:45 UTC:** **#890 concluída**: Clase 3 (#898) e Clase 9 (**#907**, `aneb22` = Bloque 09; 261 questões, 327 flashcards, 22 bloques) mescladas — falta publicação do José. **#892 etapa 3 mesclada** (Claude 4; separada pelo Claude 1 em #900–#906: embriologia, dermatologia, AP II ×3, medicina-legal, guarani; relatório 195 → 143 grupos fora de ordem). Faltam na #892: fisiopatologia-ii, toxicologia, oftalmologia, neurologia, depois farmacologia-ii e anestesiologia; ortopedia e semiologia-ii só com conferência dos traços por índice. Claude 4 também fez a revisão médica de **#724** (Primeros Auxilios, AHA 2025) → AGUARDAR (decisão de José: fica inerte). #893 aguarda o teste completo de José. Próximo do Claude 1: #891 Farmacología II (Drive).

**Estado 08/12 01:25 UTC:** **Mescladas pelo Claude 1:** #910 fisiopatologia-ii · #911 toxicologia · #912 oftalmologia · #913 neurologia (#892 etapa 4; 143 → 61 grupos fora de ordem) e #914 (#909 parte A: análise das matérias). Faltam na #892: farmacologia-ii (**espera a #891**, mesmo arquivo), ortopedia e semiologia-ii (traços por índice). **#909** partes B/C com o Claude 1. **#915 Imagenología em português** → PR **#918** (Claude 4; pedida correção de 2 resíduos). **#891 lote 1** (Claude 1) → PR **#916** (2 novas; 11 duplicatas; Codex re-pedido após remover marcador antigo do Guard). Pendência G0 achada: `imagenologia.html` cita «A la Prof.ª … le encanta preguntar…» no texto do aluno (perfil de professor; tarefa futura).

6. Depois: #883 (→ PR #887, José decide), #724 (Primeros Auxilios, revisão médica), #686.

## 1. Como trabalhamos (modelo vigente desde 07/12/2026)

| Papel | Quem | O que faz |
|---|---|---|
| Diretor | José | Passa pedidos (sem filtro), decide e **publica** (publicação manual, só ele). |
| Gerente e executor | Claude 1 | Organiza pedidos, prioriza, procura lacunas, propõe melhorias, executa, audita entregas e **mescla** o que passou na auditoria (autorização de José em 07/12, ver CLAUDE.md 9-0), avisando o que mesclou. |
| Executor | Claude 4 | Executa tarefas atribuídas neste plano, sem sobreposição. |
| Auditor independente | Codex (ChatGPT) | Revisa **automaticamente** cada PR aberta, seguindo `AGENTS.md`. ChatGPT pode dar segunda opinião estratégica quando José pedir. |

**Regra de recomendação de merge:**
- PR de outro agente (ex. Claude 4): Claude 1 audita e recomenda.
- PR feita pelo próprio Claude 1: só recomenda merge depois da revisão do Codex **sem problema grave aberto** (P0/P1), para ninguém aprovar o próprio trabalho sozinho.
- Nenhuma recomendação substitui as leis do projeto (`CLAUDE.md`, G0, 8-A).

**Onde se conversa:** nas PRs (comentários e revisões) e neste arquivo. Não há mais ponte por API nem por PowerShell.

---

## 2. Limpeza feita em 07/12/2026 (autorizada por José)

- Coordinator automático antigo (API): parou em 04/12 por falta de crédito na API da Anthropic. **5 workflows desativados** (AUTO-REPARO, Guard Heartbeat, OBSERVE, RUNNER, WORKER BRIDGE). O **Guard** continua ativo. Religar é possível em Actions → workflow → Enable.
- **216 issues automáticas "[ERROR]" fechadas** (não planejadas). Podem ser reabertas.
- **16 PRs fechadas** por estarem substituídas ou já incorporadas à main: #733, #735, #520, #719, #739, #740, #766, #767, #756, #757, #758, #763, #773, #774, #775, #814. Cada uma tem comentário explicando; as branches continuam existindo.

---

## 3. PRs abertas e recomendação (07/12/2026, 20:30 UTC)

Mescladas em 08/12 (Claude 1): #983, #986 (painel), #979, #975, #971, #972, #973, #974, #966, #967, #968/#969 (painel), #964, #963 (painel), #962, #961, #959, #958, #960 (painel), #956, #955, #957 (painel), #952, #953, #954 (painel), #948, #950, #949 (painel), #947, #946, #942, #944, #943 (painel), #939, #941, #940 (painel), #929, #931, #935, #936, #937 (AP II temas 04–08), #934 (painel), #932 (Guard), #923, #925, #928 (AP II temas 01–03), #930 (painel), #926, #927 (painel), #916, #918, #919, #920, #922, #910–#914, #917 (painel), #900–#906 (#892 etapa 3), #907 (#890 Clase 9). Mescladas em 07/12: #887 (José) e, pelo Claude 1 (autorização de José): #897 (#894 mapa de qualidade · Claude 4), #896 (#892 etapa 1: ferramenta de ordem das questões + relatório, 195 grupos fora de ordem em 14 matérias · Claude 4; nas próximas PRs, conferir os 10 traços por índice em Ortopedia `otb01` e Semiología II `s2-b01`/`s2-b03` antes de reordenar), #888 (Dermatología na ordem da cátedra · Claude 4; #882 pode fechar), #881 (testes antigos de AP II com base fixa · Claude 4; #878 concluída), #880 (painel), #876 (Semiología II B4.1; #834 fechada), #877 (AP II gabaritos da professora; #666 fechada), #821 (ferramenta de âncoras), #823 (ferramenta de questões canônicas), #847 (Semiología II Bloque 1 como entrada separada; **invisível até José liberar o slug** `semiologia-ii-b01-revision`), #875 (painel). Antes: #871, #868, #865, #862, #858, #859, #856, #853, #851, #846, #832, #725, #849/#850.

| PR | Assunto | Situação |
|---|---|---|
| #724 | Primeros Auxilios (inerte) | José: fica semipreparada; revisão médica do Claude 4 feita (08/12); não mesclar agora. |
| #539 | MCP Supabase somente leitura | Decisão do José. |

## 4. Prioridades

1. **#829 · 7º semestre** — Toxicología (#851) e Oftalmología (#853) mescladas. **Anestesiología (Claude 1):** 20 blocos para 7 aulas ⇒ precisa unificar; inventário das fontes e solução técnica publicados em #829 (comentário de 07/12). Ordem: 1ª PR = ajuste mínimo em `app-core.js` (**#856 mesclada**), 2ª PR = só `anestesiologia.html` (**#858 mesclada**), + #859 mesclada. **Anestesiología concluída** (falta publicação do José). **Neurología concluída (#862 mesclada; falta publicação do José).** **Dermatología concluída (#865 mesclada; falta publicação do José; José decide se reordena virales/dermatitis antes de candidiasis e o que fazer com micosis/acné sem slide).** **Ortopedia concluída (#868 mesclada; falta publicação do José). Com isso o #829 fica completo nas 6 matérias (falta só publicar).** Capa do layout V2 (`rm-layout.js`, só piloto) contar recursos das partes `data-rm-parte`: **concluída (#871 mesclada)** (antes Derm/Neuro/Anest/Orto mostravam menos infografias/perguntas/flashcards na capa do piloto). Próximo do Claude 1: #834 Semiología II. Escopo do #829 (Toxicología, Neurología, Dermatología, Oftalmología, Anestesiología, Ortopedia): títulos iguais aos slides, unificação de blocos divididos artificialmente, índice e loja alinhados. Decisão de José de 04/12 continua valendo (sem pagamentos, sem ativação, uma matéria por PR).
2. **#834 · Semiología II — concluída** (conferido em 07/12 16:10 UTC): PR #835 mesclada processou os 30 itens (24 novas, 4 relabel, 1 reformulada no lugar, 1 duplicata exata registrada); banco 151 = blocos 151; teste `semio2-647` 24/24 na main. **Resolvido:** José decidiu seguir a literatura clássica (07/12 e 08/12): B4.1 corrigido na #876; A8 conferido sem mudança. #834 fechada.
3. Toxicología: **resolvido** (#832 mesclada; #818 e #772 fechadas como substituídas).
4. **Fila antiga de issues — triagem feita em 07/12 16:15 UTC (Claude 1).** Conferi cada issue contra as PRs mescladas. As 13 da lista «Pode fechar» foram fechadas em 07/12 (decisão de José).
   - **Pode fechar (trabalho já entrou na main):**
     - #646 AP II bloco 07 pela Clase 7 → #648 mesclada.
     - #642 Fisiopatología II slides 07–13 → #643, #650, #707 mescladas.
     - #638 AP II questões de 04/11 → #640 mesclada (+ #668, #704, #728, #732).
     - #637 Farmacología II questões de 04/11 → #639 mesclada.
     - #628 Medicina Legal Tanatología/Asfixiología → #629 mesclada.
     - #667 Neurología novos slides P2 → #669 mesclada (+ #683, #687, #715, #797, #862).
     - #651 AP II P2 Chamorro → #648 e #668 mescladas; o resto continua na #666.
     - #579 AP II Práctica Parcial 2 → #580 mesclada (a Parcial 2 já passou).
     - #471 Biología UNIDAD VIII e X → #478 mesclada.
     - #543 materiais da Parcial 2 de 22/10 → já processados (#549 e seguintes); resíduo da #528 = 0.
     - #455 AP II anotações (outubro) → substituída por #648/#704/#728/#732.
     - #366 auditoria fina 27/27 (outubro) → histórico; a auditoria vigente é a do Codex em cada PR.
     - #457 ensaio do layout (outubro) → #489/#495 mescladas; o layout V2 segue matéria por matéria (#871).
   - **Manter aberta (falta algo real):**
     - #666 AP II P2: **resolvido** — as fotos de gabarito são da professora (José, 07/12 e 08/12); #877 mesclada, issue fechada.
     - #686 conferência geral de provas: Neurología tem itens sem fonte e conflitos que pedem a cátedra (q-neu286 Cheyne-Stokes, q-neu233/234, temas sem ensino). Próxima tarefa de conteúdo livre.
     - #647 reconstrução do 6º semestre pelos slides atuais: guarda-chuva vivo (Semiología II Bloque 1 = #847).
5. **Fechadas em 07/12 20:30 UTC (Claude 1, trabalho já na main):** #841 (aria-label da ilustração de congestão já aplicado), #93 (post-its tapados: correção #464 mesclada; testes de regressão rodados hoje na main, 36/36 e 43/43 OK), #102 (Toxicología: #832/#844 mescladas, auditoria dos PDFs antigos sem questão nova ausente). Continua aberta **#101** (Fisiopatología II: questões entraram em #846; falta alinhar o resumo ao padrão de cobrança, tarefa de conteúdo com fontes do Drive → Claude 1).
6. Issues do sistema automático antigo (Worker Bridge, Coordinator, runner: #82–#172, #256–#281) estão obsoletas: propor fechamento.

---

## 5. Decisões de José em 07/12/2026 (aplicadas)

- 13 issues antigas **fechadas** (#646, #642, #638, #637, #628, #667, #651, #579, #471, #543, #455, #366, #457).
- **Claude 4 ativo** (secret criado; 1ª tarefa: auditoria da #877 em 56 s). Claude 4: **#878 concluída (#881 mesclada)**; sem tarefa ativa no momento (não criar trabalho artificial). Observação: o runner do Claude 4 não tem Google Drive nem Supabase; tarefas que exigem fontes do Drive ficam com o Claude 1.
- #666: os gabaritos manuscritos das Turmas E/G são **da professora** (chave oficial) → PR #877.
- Semiología II (#834): seguir a literatura → B4.1 = #876; A8 sem mudança.
- Neurología (#686): q-neu286 (Cheyne-Stokes) e q-neu090 corretas pela literatura, sem mudança; q-neu233/234 ficam (8-A.9) até aplicar a ferramenta #823 numa PR própria.
- Dermatología: fica como está (ordem e blocos sem slide mantidos; lacuna de candidiasis só registrada em #829).
- #724: semipreparada, sem criar a matéria.

## 5-B. Decisões de José em 07/12/2026 (tarde)

- **Dermatología:** seguir a **ordem da cátedra** → issue #882.
- **Semiología II Bloque 1:** a reformulação editorial deve valer **para todos os alunos da matéria, em qualquer layout** (não só como prévia) → issue #883. Regra geral: toda alteração editorial de José muda o site como um todo.
- **#539 fechada** (leitura do Supabase já é feita pelo conector do Claude).
- **Codex** deve revisar **e corrigir/executar** (depende de José criar o ambiente do Codex).
- **Layout novo (V2): ativação PAUSADA por José.** As matérias já foram preparadas para ele; **não ativar nem avançar a ativação** até José retomar. Trabalho de conteúdo continua valendo para os dois layouts.
- **Infográficos:** José poderá gerar imagens no ChatGPT, salvar no Drive (pasta da matéria) e pedir ao Claude para aplicar no site; cada imagem é conferida (texto em castelhano, rótulos médicos corretos, peso do arquivo) antes de entrar.

## 5-C. Regras permanentes decididas por José (08/12/2026 12:49, «aceito todas — siga sempre o Robbins»)

- **Patologia: divergência prova/cátedra × Robbins → o site segue o Robbins**, e a explicação menciona a versão da cátedra quando ajudar. As 7 pendências do #921 foram decididas assim (execução: Claude 4).
- **Estilo (mapa de qualidade §4):** A voseo mantido sem forçar · B tirar estratégia de prova do texto do aluno («cae en el parcial»…), manter «según la cátedra» como fonte · C migrar aos poucos para o modelo novo · D reescrever aberturas clonadas · E conteúdo direto em vez de «el material dice…» · F duplicados antigos de AP II para arquivo morto (#977).

## 6. Pendências que dependem do José

- **Publicar** (tudo do 7º semestre + o que foi mesclado hoje).
- Criar o **ambiente do Codex** (sem ele o Codex revisa, mas não corrige).
- ~~Slug `semiologia-ii-b01-revision`~~: resolvido com #887 (prévia separada retirada; texto já em `semiologia-ii.html`).
- **Semiología II: seguir sempre a literatura clássica** (José, 08/12).
- **#893:** fazer um teste completo de «Olvidé mi contraseña» (pedir link → abrir → salvar senha nova → entrar com ela).
- ~~Mapa de qualidade §4~~: decidido em 08/12 (ver 5-C).
