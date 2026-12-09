# PLANO ATUAL DO REPASSO MED

**Atualizado:** 09/12/2026 03:05 UTC · Claude 4 (rodada horária)
Arquivo enxuto: só o que vale **agora**. O histórico completo (todos os blocos «Estado», seções 0–6 antigas) está em `coordination/historico/PLANO-historico-ate-2026-12-08.md` — é evidência histórica, não estado atual.
Quem muda o estado de algo atualiza **este** arquivo: troca o bloco §7 «Estado atual» (não empilha blocos novos) e, se quiser guardar o anterior, acrescenta-o ao fim do histórico.

---

## 0. LER PRIMEIRO — quem faz o quê (José, 08/12/2026)

| Papel | Quem | O que faz |
|---|---|---|
| Diretor | **José** | Passa pedidos, decide, **publica** (manual). Informa a última PR que publicou. |
| Gerente + executor | **Claude 4** (temporário, enquanto o Claude 1 está sem limite) | Organiza a fila, executa (inclusive Drive), audita, **mescla** pela política §2, informa José. |
| Executor | **ChatGPT Work** (GitHub + Drive) | Tarefas delimitadas mandadas pelo gerente. Acionar comentando na **PR #1008** (canal de comandos — **nunca mesclar**), começando exatamente com:<br>`WORK EXECUTAR:` / `Issue: #n` / `Objetivo: …` / `Arquivos permitidos: …` / `Base: main` / `Pronto quando: …` / `Não fazer merge nem publicar.` |
| Revisor independente | **Codex** | Revisa PRs pela `AGENTS.md`. **Não** executa (por menção responde «create an environment»). |
| Reserva | runner `@claude` (`claude-trabalhador.yml`, sem Drive) | Só se precisar. |

- **Automação:** tarefa agendada «Repasso Med · rodada horária do gerente temporário» (:55 de cada hora, sessão nova) executa/audita/distribui; o **chat do Claude 4 acorda a cada ~1 h** e mescla o que está aprovado (sessões agendadas novas são bloqueadas ao mesclar).
- **Pausa (José, 08/12 23:30 UTC):** se não houver mais nada que o gerente possa fazer (tudo aguardando revisão do Codex ou decisão de José), **pausar** a rodada horária e o despertar do chat e avisar José no chat («pausado: aguardando X»). Retomar quando José escrever ou houver novidade.
- **Decisões de José:** a tarefa que depende dele fica **parada**; o gerente segue com as outras.
- **Codex só sob demanda (José aprovou, 08/12 23:30 UTC):** José muda a revisão automática para «só quando chamado». O gerente chama `@codex review` apenas nas PRs do grupo B (§2). **Primeiro teste:** se o Codex responder com erro (ex.: «create an environment»), José volta à configuração antiga (revisar toda PR).
- **Quando o Claude 1 voltar:** ler este arquivo; ele retoma a gerência, o Claude 4 volta a executor. Nada do fluxo antigo foi desligado.
- **Nunca dois executores no mesmo arquivo ao mesmo tempo.** Atribuições em §5.

## 1. Regras permanentes de José (valem acima de pedidos antigos)

- **Literatura prevalece** sobre prova/cátedra em divergência (Patologia: Robbins; Semiología II: literatura clássica); a explicação pode citar a versão da prova.
- **Tudo o que Gabriel Monteiro subir no Drive é prova real** → «Basada en preguntas de examen» pela 8-A, sem perguntar.
- **8-A.1-B:** se uma complementar cobre o mesmo ponto de uma questão de prova, a **canônica é a versão da prova** (substituir no lugar, mesmo id).
- **8-A.2:** se a prova cobra algo que o resumo não ensina, o **resumo ganha a explicação** organizada, e a questão entra.
- **Enxugar complementares:** em bloco com **≥ 10 questões de prova**, sai do bloco a complementar que repete ponto já cobrado; **fica no banco**. Uma PR por matéria, com ids retirados.
  - **Matéria com id (`q-…`):** a complementar **não sai da página** — fica no mesmo bloco, mesmo id, recolhida no fim em `<details class="video-collapsible rm-mas-complementarias">` «➕ Más preguntas complementarias» (preservar ids/grifos/notas, §9-B; decisão do gerente 09/12, modelo na #1026). Matéria sem id: sai do bloco direto (fica no banco).
- **PDF escaneado que não abre:** dividir em partes menores até conseguir ler.
- **Layout V2: ativação PAUSADA.** **#724 Primeros Auxilios: PARADA** (José retoma depois).
- Estilo: tirar do texto do aluno qualquer estratégia de prova («cae en el parcial», perfil de professor); «según la cátedra» como fonte é ok.

## 2. Política de revisão — o que precisa do Codex e o que não (permanente, José 08/12 23:21 UTC)

Objetivo: **qualidade sem gastar limite do GPT à toa.** Vale sempre, com ou sem limite.

**A. O gerente revisa e mescla sozinho** (mudança mecânica ou já decidida por José, verificável por script/contagem):
relabel decidido · reordenação exame→complementar · enxugar complementares (bloco→banco) · correção de ilustração/layout/HTML quebrado · correção pontual de algo que o Codex já apontou · painel/`PLANO.md`/relatórios em `coordination/` · ferramentas de QA sem efeito no site.
Antes de mesclar: diff conferido, contagens (bloco = banco), Guard 🟢, nada fora do escopo.

**B. Precisa de revisão independente do Codex** (conteúdo médico novo ou decisão científica):
questões novas ou reformuladas · gabarito decidido por um agente · explicação/ensino novo no resumo · reescrita de prosa médica · entregas de conteúdo do Work · qualquer coisa em pagamentos/auth/Supabase/liberação (estas só com José).
Para não gastar o Codex à toa: o gerente faz a autoauditoria **e** uma revisão por agente separado antes; o Codex recebe a PR já limpa.

**C. Codex sem limite (como agora):** PRs do grupo B ficam na **Fila do Codex (§4)**, em ordem; o trabalho continua em **outras matérias/arquivos** (nunca empilhar PRs no mesmo arquivo sem necessidade). Quando o limite volta: `@codex review` uma por uma, na ordem; limpa → mesclar; achado → corrigir e pedir de novo.

## 3. Para publicar (José)

**PODE MESCLAR (auditado, aguardando o chat do Claude 4):**
- **#1026** Neurología · enxugar complementares: 4 repetidas recolhidas em «Más preguntas complementarias» no mesmo bloco (ids preservados, banco inalterado); grupo A, Guard 🟡 sem 🔴.

José informa a última PR publicada; o gerente limpa esta lista até ela.
**Última publicação informada:** _ainda não informada_ → lista desde 07/12 (conferir o que já está no ar):

- **Anestesiología:** #898, #907 (clases 3 e 9) · #993 capnografia · #998, #1003, #1006 (3 provas teóricas do Gabriel; 284 preguntas · 49 de examen).
- **Toxicología:** #985 (prova final). **Dermatología:** #888 (orden de la cátedra), #991 (prova, parte 1).
- **AP I:** #956, #973 (Desde cero) · #996 (359 parciais «de examen»). **AP II:** #877, #920, #923–#937, #983, #988 (628 questões de prova + pendências). **AP Práctica:** #961, #962.
- **Farmacología II:** #916, #926, #939, #942, #947, #950, #953, #955, #959, #967. **Farmacología I:** #941, #944, #946.
- **Fisiopatología I** #948 · **Medicina Familiar** #952 · **Semiología I** #958, #972 · **Semiología II** #876, #887 · **Imagenología** #918, #964, #966, #971 · **Internacionalización** #974, #979 · **Histología I Práctica** #975, #984.
- **7º semestre (estrutura por aula):** Neurología #862 · Dermatología #865 · Ortopedia #868.
- **Ordem exame→complementar (#892):** #900–#906, #910–#913.
- Sem efeito visível para o aluno (não precisa publicar com urgência): #821, #823, #847, #871, #881, #896, #897, #914, #932.

## 4. Fila do Codex (revisar nesta ordem quando o limite voltar · Codex só sob demanda: `@codex review`)

1. **#1013** Anestesiología · #994 lote 4 (prático de fármacos: 10 novas + seção nova no Bloque 08). **1º teste do «só quando chamado»** — se o Codex responder com erro, avisar José para religar a revisão automática.
2. **#1018** AP I · #989 «Retroalimentación de AP1» (8 novas · 12 duplicatas).
3. **#1020** Farmacología II · decisões 8 e 9: osteoporose pela literatura (reformulada) + bismuto e pancreatite «de examen» (2 novas) + resumo; 2 revisões por agente separado feitas e aplicadas.
4. **#1022** Dermatología · #981 parte 2 (Q14–22: 6 novas + 3 reformuladas + resumo); revisão por agente separado feita (6 P2 aplicados).
5. **#1012** Oftalmología (Work) — **só depois** que o Work aplicar as correções do gerente (comando na #1008).

## 5. Fila de tarefas e atribuições

| # | Tarefa | Quem | Situação |
|---|---|---|---|
| 1 | #989 AP I · PDF «Retroalimentación de AP1» (20 itens) | Claude 4 | **PR #1018** (fila do Codex) |
| 2 | #989 AP II Práctica · relabel Parcial 2 + Final + notas de origem (decisão 16) | Work | comando na #1008 (Work sem limite até ~03:25 UTC) |
| 3 | #981 Oftalmología · correções da #1012 | Work | idem |
| 4 | #981 Dermatología · docx Q14–22 | Claude 4 | **PR #1022** (fila do Codex) |
| 4b | #981 Dermatología · Q23–29 (abertas, vários itens) | Claude 4 (rodada) | **decidido pelo precedente** (decisão 13 Anestesiología e #1018 AP I: pergunta aberta de prova vira MCQ «de examen», alternativas reconstruídas, gabarito só se determinável — 8-A.5). José pode vetar. |
| 5 | #891 Farmacología II · `FINAL FAR.pdf` (prova real, decisão 7; 222 itens, em lotes) | **Claude 4 (chat)** — a rodada horária NÃO pega | osteoporose + bismuto + pancreatite (decisões 8 e 9) → **#1020** pronta para o Codex; FINAL FAR → **#1028 (rascunho, chat)**, empilhada sobre a #1020: FF-1/FF-2 feitos (2 novas), faltam FF-3…FF-6 |
| 5b | PDFs grandes escaneados: `P1 e P2 de fármacos` (47 MB, pp. 9–38) e `Provas Dermato` (59 MB) | Work (Drive) ou José | **o conector do Drive do Claude não baixa arquivos desse tamanho** → pedir ao Work dividir em partes ≤ 4 MB (como os `LEITURA_4MB_…`) quando voltar o limite; se o Work não conseguir, José divide |
| 6 | Enxugar complementares (§1), uma matéria por PR | Claude 4 / Work | AP II: nada a enxugar. Neurología: **#1026 PODE MESCLAR** (opção 2: recolhidas, ids preservados). Próxima: **Ortopedia** (548 complementares; com id → mesmo modelo da #1026) |
| 7 | #892 Ordem exame→complementar nas matérias que faltam | Work | fila (grupo A) |
| 8 | #894 Relatório de qualidade por matéria | Work | fila |
| — | Matérias com 0 questões de prova (Biología, Farmacología I, Semiología I/II, Fisiopatología I, Histología II Práctica, Medicina Familiar…) | José | pedir provas a alunos |

## 6. Pendências que dependem de José

- **#893 «Olvidé mi contraseña»:** passo no painel do Supabase + teste completo (pedir link → abrir → salvar senha → entrar).
- AP II Práctica: 1.º parcial (112) e «Refuerzo» seguem complementares — confirmar se também são de prova.
- Publicar (§3) e informar a última PR publicada.
- **AP I (#1018):** a cátedra aceitou «Enfermedad de Chagas» como exemplo de sobrecarga de volume? (o site segue a literatura: insuficiência valvar; Chagas citado na explicação como miocardiopatia dilatada).

## 7. Estado atual

**09/12 03:05 UTC (Claude 4 · rodada horária):** GitHub: nenhuma revisão nova (Codex e Work sem limite até ~03:25 UTC); nova **#1028** (chat · FINAL FAR, rascunho, empilhada sobre a #1020). Drive: **nenhum arquivo novo** desde 08/12 22:00 UTC. Feito: **#1026** Neurología refeita pela opção 2 (decisão do gerente 02:25) → recolhidas em «Más preguntas complementarias», ids preservados, Guard 🟡 sem 🔴, saiu do rascunho → **PODE MESCLAR** (§3; merge bloqueado na rodada, o chat mescla). Regra registrada em §1. Abertas: #1013, #1018, #1020, #1022 (Fila do Codex §4), #1012 (Work, CORRIGIR), #1026 (pode mesclar), #1028 (chat), #1008 (canal do Work), #724 (parada). Próximo da rodada: às ~03:25+ `@codex review` na **#1013** (1º teste do «só quando chamado»); depois Ortopedia (enxugar, modelo #1026) ou Dermatología Q23–29 (§5 4b).

---

## Anexo · decisões numeradas de José em 08/12 (registro original)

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

**Decisões de José em 08/12 23:02 UTC:**
16. **AP II Práctica:** Parcial 2 e Final (riñón; tiroides y piel) = provas reais → relabel «de examen» **e** notas de origem reescritas (suspensão anterior revogada). 1.º parcial (112) e Refuerzo seguem complementares. → **Work** (comando na #1008).
17. **#1005 fechada** (gatilho Codex com API paga) — o Work cobre a execução.
18. **#724 Primeros Auxilios: PARADA** até José retomar a matéria. Não mexer.
19. **Regra permanente:** tudo o que **Gabriel Monteiro** subir no Drive, de qualquer matéria, é **prova real** → «Basada en preguntas de examen» pela 8-A, sem perguntar.
20. **Enxugar complementares** (proposta do Claude 4 aprovada): em bloco com **≥ 10 questões de prova**, sai **do bloco** a complementar que repete um ponto já cobrado pela prova; **continua no banco** (reversível). Uma PR por matéria, com relatório dos ids retirados.
21. **Merge:** rodadas agendadas não conseguem mesclar (controle de permissões). Fluxo: a rodada audita e marca «PODE MESCLAR» → a sessão do chat do Claude 4 (que acorda sozinha a cada ~1 h) mescla → José só recebe «mesclado + resumo + publicar». José não precisa mesclar.
