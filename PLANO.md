# PLANO ATUAL DO REPASSO MED

**Atualizado:** 09/12/2026 16:15 UTC · Claude 4 (chat)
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

- **Na dúvida, em QUALQUER matéria, segue-se a literatura** (José, 09/12 16:07 UTC). **Literatura prevalece** sobre prova/cátedra em divergência (Patologia: Robbins; Semiología II: literatura clássica); a explicação pode citar a versão da prova.
- **Verificação pós-merge obrigatória** (José, 09/12): depois de cada merge de questões, conferir na `main` que cada enunciado novo/reformulado está no arquivo — no bloco **e** no banco quando a matéria tem banco (Dermatología não tem) — e que as contagens declaradas batem. Registrar «✔ verificado na main» na linha da PR em §3. (Conferido em 09/12 16:10: #1013, #1018, #1020, #1022–#1057 — todas presentes.) O site publicado não é conferível daqui (conteúdo atrás de login); por isso José informa a última PR publicada.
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

José informa a última PR publicada; o gerente limpa esta lista até ela.
**Última publicação informada:** **#1030** (José, 09/12 03:46 UTC) — tudo o que foi mesclado até a #1030 já está no ar.

- **#1013** Anestesiología · #994 lote 4: parcial prático de fármacos — 10 fichas «de examen» + tabela 3-B no Bloque 08 (mesclada 03:56).
- **#1018** AP I · #989 Retroalimentación de AP1 — 8 novas «de examen» + exemplos de Grocott no resumo (mesclada 04:56).
- **#1020** Farmacología II · osteoporose pela literatura + bismuto e pancreatite «de examen» + resumo (mesclada 05:02).
- **#1032** Ortopedia · 22 complementares repetidas recolhidas em «Más preguntas complementarias» (ids preservados, banco inalterado) (mesclada 05:03).
- **#1022** Dermatología · #981 parte 2 (Q14–22): 6 novas + 3 reformuladas «de examen» + resumo (níquel, reacción id, tiña negra, *M. canis*, Leser-Trélat, Breslow) (mesclada 05:07; Codex limpo em `6941213` após corrigir 1 P1).
- **#1036** Dermatología · #981 parte 3 (Q23–29 abertas): 7 novas + 2 reformuladas «de examen» + resumo (pediculose, escabiose na gestante/< 15 kg, hidradenite, tiña cruris, onicomicose, dermatite por tinturas/PPD) (mesclada 06:11; agente separado + Codex limpo em `8b9aadf` após corrigir 1 P1).
- **#1038** Dermatología · #981 parte 4 lote 1 (`Provas Dermato` pp. 01–04): 11 novas + 1 reformulada «de examen» + resumo (acné por escalones e fármacos, tiña tópica × oral, tacrolimus 0,03 %) (mesclada 07:13; agente separado + Codex limpo em `0ad6309` após corrigir 2 P1).

- **#1040** Dermatología · #981 parte 4 lote 2: seção «Verrugas: el VPH» no Bloque 04 + 2 «de examen» (`q-derma09-06`, `q-derma09-07`) (mesclada 09/12 ~09:00 pela rodada; agente separado + Codex limpo em `75d6e7e`).

- **#1043** Dermatología · #981 parte 4 lote 3 (pp. 05–08): 3 novas + 4 reformuladas «de examen» no Bloque 01, 2 V/F no Bloque 03 + resumo (fisura, pústula × cicatriz, impetigo, foliculite) (mesclada 09/12 09:56 pela rodada; agente separado + Codex limpo em `ecf1ead`).

- **#1046** Dermatología · #981 lotes 4–5 (pp. 09–15): 13 novas + 1 reformulada «de examen» (Bloques 04/06/07) + resumo (onicomicose leve → amorolfina, tiña capitis sempre sistêmica, piedras, *C. albicans* e pH, CMC, nistatina, parvovírus B19) (mesclada 09/12 ~10:55 pela rodada; agente separado + Codex limpo em `160a499`).

- **#1050** Dermatología · #981 lote 7a (`pag_22-55`): 5 novas + 2 reformuladas «de examen» + resumo (quiste, piolho, *Tunga*, febre maculosa/doxiciclina em qualquer idade, escara do carbunco, ectima) (mesclada 09/12 ~12:56 pela rodada; agente separado + Codex limpo em `171492c`).
- **#1052** Dermatología · #981 lote 7b («Turma D»): 8 novas + 2 reformuladas «de examen» + resumo (imunidade inata, gêneros de dermatófitos e origem, fatores, dermatite de contato, acne conglobata, isotretinoína, luz de Wood) (mesclada 09/12 13:08 pela rodada; agente separado + Codex limpo em `8272ddf`).
- **#1055** Dermatología · #981 lote 7c («Semestre anterior»): 7 novas + 1 reformulada «de examen» + resumo (estratos, queratinócito, petéquias, tungíase, reinfestação na escabiose, *S. pyogenes* na erisipela, tratamento do furúnculo, LCL) (mesclada 09/12 14:56 pela rodada; agente separado + Codex limpo em `2623ece`).
- **#1057** Dermatología · #981 lote 8a (`pag_57` + `pag_58-71` A–C): 2 novas + 1 reformulada «de examen» + resumo (tiña da barba, querión não se drena, tiña não toma mucosas) (mesclada 09/12 ~15:10 pela rodada; agente separado + Codex limpo em `08292ff`).

- **#1060** Dermatología · #981 lote 8b (`pag_58-71` D, seção I): 9 novas + 1 reformulada «de examen» + resumo (PCR no herpes, pródromo do sarampo, DA, causas da DCI, onicomicose branca superficial, CVV na gestante, fluconazol no VIH, lipoma, critérios de benignidade, impétigo ampolloso) (mesclada 09/12 ~16:20 pela rodada; agente separado + Codex limpo em `9e6f960`).

### ✅ PODE MESCLAR
- (nada pendente)

## 4. Fila do Codex (Codex só sob demanda: `@codex review`, uma por vez)

1. **#1012** Oftalmología (Work) — **só depois** que o Work aplicar as correções do gerente (comando na #1008).
2. **#1028** Farmacología II · FINAL FAR (chat; rascunho, retarguetada para `main` após a #1020) — quando o chat marcar pronta.

## 5. Fila de tarefas e atribuições

| # | Tarefa | Quem | Situação |
|---|---|---|---|
| 1 | #989 AP I · PDF «Retroalimentación de AP1» (20 itens) | Claude 4 | **mesclada (#1018)** |
| 2 | #989 AP II Práctica · relabel Parcial 2 + Final + notas de origem (decisão 16) | Work | comando na #1008 (Work sem limite até ~03:25 UTC) |
| 3 | #981 Oftalmología · correções da #1012 | Work | idem |
| 4 | #981 Dermatología · docx Q14–22 | Claude 4 | **mesclada** (#1022, 05:07) |
| 4b | #981 Dermatología · Q23–29 (abertas) | Claude 4 | **mesclada (#1036)**, 06:11 — 7 novas + 2 reformuladas + resumo. Formato pelo precedente (pergunta aberta → MCQ «de examen»); José pode vetar. |
| 5 | #891 Farmacología II · `FINAL FAR.pdf` (prova real, decisão 7; 222 itens, em lotes) | **Claude 4 (chat)** — a rodada horária NÃO pega | osteoporose + bismuto + pancreatite (decisões 8 e 9) → **#1020** pronta para o Codex; FINAL FAR → **#1028 (rascunho, chat)**, empilhada sobre a #1020: FF-1/FF-2 feitos (2 novas), faltam FF-3…FF-6 |
| 5b | PDFs grandes escaneados divididos pelo Work (09/12 03:40, partes `LEITURA_4MB_…` ≤ 4 MB): Farmaco `P1P2` pp. 14–62 e `DERMATO_PROVAS` pp. 01–71 | Farmaco → chat; Dermato → Claude 4 (rodada) | **legíveis agora** (OCR do conector funciona). Dermato parte 4: lotes 1–5 mesclados (#1038, #1040, #1043, #1046); lote 6 (`pag_16-21`) = 31/31 duplicatas; lote 7a mesclado (#1050); lote 7b mesclado (#1052); lote 7c mesclado (#1055); lote 8a mesclado (#1057); **lote 8b mesclado (#1060)**; **próximo: lote 8c** = (D) seções II (10 abertas) + III (10 casos), depois **8d** = (E) (25 itens piodermites/parasitoses) — mapa e candidatos no relatório. Item 16 do lote 3 (flora) pendente de slide da cátedra. Farmaco P1P2: com o chat (dono de Farmaco II) |
| 6 | Enxugar complementares (§1), uma matéria por PR | Claude 4 / Work | AP II: nada. Neurología **#1026** e Ortopedia **#1032** mescladas (opção 2: recolhidas, ids preservados). Próxima: escolher a matéria seguinte com blocos ≥ 10 de prova |
| 6b | Ortopedia · achados de conteúdo do enxugamento: q-orto276 × q-orto449 duplicadas entre si (8-A.1-B); pistas nas alternativas de q-orto172 e q-orto155 (8-A.6-C) | Claude 4 (rodada) | fila (grupo B) — detalhes em `coordination/qualidade/ORTO-ENXUGAR-COMPLEMENTARES-RELATORIO.md` |
| 6c | **AP II (teórica) · Chamorro · «Patologias orais» partes 1–3** (3 PDFs que José subiu na pasta `Chamorro`, 09/12 04:16) — **issue #1035** | **Work** | Work bloqueou às 05:05 (a #989 não cobria AP II teórica) → criada a **#1035** e comando reenviado na #1008 (06:00 UTC); entrega = PR em `anatomia-patologica-ii.html` (grupo B) |
| 7 | #892 Ordem exame→complementar nas matérias que faltam | Work | fila (grupo A) |
| 8 | #894 Relatório de qualidade por matéria | Work | fila |
| — | Matérias com 0 questões de prova (Biología, Farmacología I, Semiología I/II, Fisiopatología I, Histología II Práctica, Medicina Familiar…) | José | pedir provas a alunos |

### Decisões de José 09/12 16:07 UTC
- AP I (#1018) «Chagas × sobrecarga de volume»: **segue a literatura** (como está). AP II Práctica 1.º parcial (112) e «Refuerzo»: **ficam complementares** (definitivo).
- **Work sem resposta desde 05:56 UTC → o Claude 4 ASSUME as tarefas do Work** (rodada horária executa, uma por rodada, nesta ordem):
  1. **Ortopedia · prova nova do Gabriel** `Ortopedia Final_260519_235847_260630_184859.pdf` (4,2 MB, id `1WKrDbzTSnru36HkL327l8Mku8QREGGwU`, pasta `7º semestre › Ortopedia › questões`, 09/12 16:00 UTC) → «de examen» pela 8-A. **Prioridade.**
  2. **#1035** AP II teórica (Chamorro, 3 PDFs) — comando que estava com o Work.
  3. **#1012** Oftalmología — aplicar as correções pedidas ao Work na própria branch (ou refazer a partir da `main` se a branch estiver quebrada; Guard 🔴).
  4. **#1028** FINAL FAR (Farmaco II) lotes FF-3…FF-6.
  5. PDF de 47 MB de Farmaco II (pp. 9–38): conector não baixa → se ninguém conseguir dividir, **pedir a José** que divida em partes ≤ 4 MB.
- Se o Work voltar, recebe só tarefas novas (nada do que já foi assumido acima).

## 6. Pendências que dependem de José

- **#893 «Olvidé mi contraseña»:** passo no painel do Supabase + teste completo (pedir link → abrir → salvar senha → entrar).
- Publicar (§3) e informar a última PR publicada.

## 7. Estado atual

**09/12 16:10 UTC (Claude 4 · rodada horária):** **#1060** (Derma lote 8b: seção I da prova (D) de `pag_58-71` — 9 novas + 1 reformulada `q-derma05-08` + resumo nos Bloques 04/05/06/07/09; agente separado sem P0, 2 P1 aplicados; Codex limpo em `9e6f960`; Guard 🟡 só com os avisos estruturais de sempre) **mesclada pela rodada** → §3 Para publicar. Drive: sem arquivos novos desde 14:30 UTC. Work: sem resposta na #1008 desde 05:56 (#1035 AP II Chamorro e correções da #1012 pendentes; sem novo comando). Próximo da rodada: **Derma lote 8c** (D, seções II/III), depois 8d (E); alternativa em outro arquivo: **6b Ortopedia**.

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
