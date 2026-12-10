# PLANO ATUAL DO REPASSO MED

**Atualizado:** 10/12/2026 03:05 UTC · Claude 4 (rodada horária)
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

> **⛔ WORK SUSPENSO (José, 09/12 20:03 UTC):** não enviar comandos `WORK EXECUTAR` nem esperar entregas do ChatGPT Work. **O Claude 4 assume todas as tarefas dele** (Oftalmología #1012/#1074, AP II, PDFs, enxugar complementares, etc.). A PR #1008 continua aberta só como registro (não mesclar). Só retomar o Work por nova decisão de José.

> **🆕 REGRA DEFINITIVA DE GABARITO E CONTEÚDO (José, 09/12 20:44 UTC): SEMPRE a cátedra primeiro, depois a literatura.** Nem toda resposta marcada em prova está certa: o gabarito segue **1º os materiais da cátedra** (slides, aulas, provas oficiais da cátedra) e **2º a literatura-base** — a literatura completa o que a cátedra não diz (ex.: gesso de antebraço «ligera dorsiflexión» → 20°) e, em divergência, entra **na explicação**, sem trocar a resposta da cátedra. **Substitui** a regra anterior «literatura prevalece» (decisões de 08/12 e 09/12 16:07).
> **Ortopedia · gesso de antebraço (pendência da #1067):** cátedra (Dr. Torres, «UNIDAD IV – Inmovilizaciones», slide «Yeso completo de antebrazo»): «muñeca en **ligera dorsiflexión**», sem número; literatura (posição funcional do punho no gesso antebraquial ≈ 20°) → gabarito **d) 20°**. Entra como «de examen» (opções 90 / 15° / 45° / 20° / ninguna), explicando que a cátedra diz «ligera» e a literatura a quantifica em ~20°. Tarefa da rodada (grupo B).

## 1. Regras permanentes de José (valem acima de pedidos antigos)

- ~~Na dúvida, segue-se a literatura~~ → **substituída em 09/12 20:44: cátedra 1º, literatura 2º** (ver aviso no topo). A prova marcada pelo aluno nunca é gabarito automático (Patologia: Robbins; Semiología II: literatura clássica); a explicação pode citar a versão da prova.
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
**Última publicação informada:** **#1069** (José, 09/12 18:25 UTC) — tudo o que foi mesclado até a #1069 já está no ar.

- **#1071** Ortopedia 6b — 3 complementares (q-orto276 → osteofitos; distratores de q-orto155/q-orto172). Mesclada 09/12 19:56 UTC (pela rodada horária). **✔ verificado na main** (as 3 no bloco e no banco; 462 ids únicos; 924 quiz-items; contagens inalteradas).
- **#1074** Oftalmología · decisão 14 — 11 questões passaram à versão da prova do Gabriel (mesmo id; 0 novas); 42 de exame / 183 complementares. Mesclada 09/12 20:13 UTC (Codex limpo no head `0aceaea`, agente separado sem P0). **✔ verificado na main** (os 11 enunciados 2× cada — bloco + banco —, todos «de examen»; intros dos blocos, nota e selo do banco batem com as tags). #1012 fechada como substituída.

- **#1081** AP II Práctica · relabel Parcial 2 + Final (decisão 16, grupo A) — 157 questões → «Basada en preguntas de examen» no bloco **e** no banco (314 etiquetas) + 3 notas de origem reescritas; 0 enunciados alterados. Mesclada 09/12 21:05 UTC (Guard 🟢). **✔ verificado na main** (314 `oficial`, 0 etiquetas antigas nos blocos 08–22 e nas 3 seções do banco; banco espelhado 277 = 277; contagens inalteradas).

- **#1080** Ortopedia · 3.ª prova do Gabriel (12 novas q-orto464–475). Mesclada 09/12 21:08 UTC. **✔ verificado na main** (rodada 22:00: os 12 enunciados no bloco e no banco, item do banco idêntico ao do bloco; 474 ids; 202 exame / 272 complementares). Faltavam contagens → **#1084**.
- **#1084** Ortopedia · contagens após a #1080 (grupo A): intros Unidad VI (42 = 15 + 27) e VII (36 = 16 + 20), «Las otras **202**», blocos com prova «01…13 y 15». Mesclada 09/12 21:59 UTC (Guard 🟢). **✔ verificado na main.**

- **#1085** AP II teórica · Bloque 08 Tiroides (atualização pela Clase 8; 0 questões, ensino novo). Codex limpo no head `c743a79` + agente separado; Guard 🟡 só com avisos antigos da matéria. Mesclada 09/12 22:05 UTC. **✔ verificado na main** (trechos novos presentes; flashcards nas 3 cópias).

- **#1089** AP II Práctica · Bloques 19–20 Tiroides — teoria da Clase 8 (adenoma folicular, clínica de Hashimoto, papilar, medular, quadro dos 4 carcinomas); 0 questões. Agente separado (P1 corrigidos) + **Codex limpo** no head `3e7eb96` + Guard 🟡 (só aviso antigo do `tasks.json`). Mesclada 09/12 ~23:25 UTC. **✔ verificado na main** (recuadros e tabelas novos presentes; explicação do psamoma 2× bloco+banco; flashcards 3×; 554 questões, banco 277 = 277).

- **#1091** Ortopedia · prova final 04/12 (fotos do Gabriel) — 10 novas q-orto476–485. Mesclada 09/12 23:49 UTC. **✔ verificado na main** (rodada 00:10: os 10 enunciados 2× — bloco + banco; 484 ids; 212 exame = soma das intros dos 15 blocos com prova; tags por bloco = intros).
- **#1093** Ortopedia 6d · bloco 11: cátedra confirmada no slide (fica); 2 notas «📚 Ampliación de literatura» (caídas em idosos; AO Spine 2024 ≤ 24 h) + explicações de q-orto145/q-orto319; «gradúa»; DSR → «del sistema nervioso». Agente separado + **Codex limpo** no head `d7213e9`. Mesclada 10/12 ~00:10 UTC. **✔ verificado na main** (explicações 2× bloco+banco; 0 «graduóa»; 484 ids; 0 questões novas).

- **#1095** AP I · «remodelación ventricular por sobrecarga de volumen» pela regra «cátedra 1º»: resposta inclui a enfermedad de Chagas (retroalimentação da cátedra), explicação/resumo com o mecanismo e o Robbins. 0 questões novas. Agente separado 0 P0/P1 + **Codex limpo** no head `dc34326` + Guard 🟢. Mesclada 10/12 ~01:02 UTC. **✔ verificado na main** (questão 2× bloco+banco com Chagas; nota do resumo 1×; frase antiga «no por sobrecarga de volumen» 0×; banco espelhado 367 = 367).

- **#1098** Toxicología · enxugar complementares (grupo A, opção 2): 4 recolhidas em «➕ Más preguntas complementarias» (q-b02q03, q-b02q05, q-b02q09, q-b04q14), mesmo bloco, mesmo id; banco inalterado; 0 enunciados alterados. Guard 🟡 (só avisos de escopo/`tasks.json`). Mesclada 10/12 ~02:05 UTC. **✔ verificado na main** (2 `<details>`; os 4 ids presentes 1×; 732 quiz-items, como antes).
- **#1100** Anestesiología · enxugar complementares (grupo A, opção 2): bloco 08 (fichas de fármacos) — 11 complementares recolhidas em «➕ Más preguntas complementarias» (q-ane227–230, q-ane232–238: cada uma pergunta um campo já escrito na ficha de prova); q-ane231 fica visível; bloco 05 (aneb16): 0 recolhidas. Banco idêntico; 0 enunciados alterados. Guard 🟡 (só avisos antigos: espelho bq-/q- do banco, escopo, `tasks.json`). Mesclada 10/12 ~03:00 UTC. **✔ verificado na main** (1 `<details>`; os 12 ids presentes 1×; 588 quiz-items, como antes). Relatório `coordination/qualidade/ANE-ENXUGAR-COMPLEMENTARES-RELATORIO.md`.

### ✅ PODE MESCLAR
- (nada pendente — painéis #1086/#1087 já mesclados)

## 4. Fila do Codex (Codex só sob demanda: `@codex review`, uma por vez)

1. (vazia — #1095 mesclada 01:02)
2. **#1028** Farmacología II · FINAL FAR (chat; rascunho, retarguetada para `main` após a #1020) — quando o chat marcar pronta.

## 5. Fila de tarefas e atribuições

| # | Tarefa | Quem | Situação |
|---|---|---|---|
| 1 | #989 AP I · PDF «Retroalimentación de AP1» (20 itens) | Claude 4 | **mesclada (#1018)** |
| 2 | #989 AP II Práctica · relabel Parcial 2 + Final + notas de origem (decisão 16) | Claude 4 | **mesclada (#1081)**, ✔ verificada na main. Com isso o #989 fica concluído |
| 2b | **AP II · Clase 8 Tiroides** — parte 1 (teórica) = **#1085 mesclada e verificada**; parte 2 = **#1089** (Práctica Bloques 19–20: nódulo/adenoma folicular, clínica de Hashimoto, papilar, medular, quadro dos 4 carcinomas) — **mesclada e ✔ verificada na main**. Bocio coloide segue sem diapositiva própria. — 2 PDFs novos de José (Drive «Slides - outras versões», 09/12 20:27): `FINAL Clase 8 - Patologías tiroideas.pdf` (26 MB, id `13axMZ6YM8ezNoYdovAT4FNGCOW5QcztQ`) e `Anatomia_Patologica_II_Clase_8_Tiroides_TRANSCRIPCION_COMPLETA.pdf` (11 MB, id `1YRTUgjXq4ZK3x1EUv9CTpGOhxVGuby98`) | Claude 4 (rodada) | fila — **lei de atualização contínua**: o bloco 19 da AP II Práctica diz que **bocio e adenoma folicular ainda não têm diapositiva** → conferir e completar; conferir também a AP II teórica (tireoide). Grupo B |
| 3 | #981 Oftalmología · correções da #1012 | Claude 4 (assumida) | **PR #1074** (refeita a partir da `main`): 11 complementares → versão da prova, mesmo id, bloco = banco; 0 novas; 5 PEND mantidas; contagens 42 exame / 183 complementares. **Mesclada 20:13, ✔ verificada na main**; #1012 fechada. Achado para PR futura (grupo A): no banco de Oftalmo a seção do bloco 08 não fecha antes do 09 (aninhamento de `<div>`) — cuidado com o `ordem.py` nesse arquivo |
| 4 | #981 Dermatología · docx Q14–22 | Claude 4 | **mesclada** (#1022, 05:07) |
| 4b | #981 Dermatología · Q23–29 (abertas) | Claude 4 | **mesclada (#1036)**, 06:11 — 7 novas + 2 reformuladas + resumo. Formato pelo precedente (pergunta aberta → MCQ «de examen»); José pode vetar. |
| 5 | #891 Farmacología II · `FINAL FAR.pdf` (prova real, decisão 7; 222 itens, em lotes) | **Claude 4 (chat)** — a rodada horária NÃO pega | osteoporose + bismuto + pancreatite (decisões 8 e 9) → **#1020** pronta para o Codex; FINAL FAR → **#1028 (rascunho, chat)**, empilhada sobre a #1020: FF-1/FF-2 feitos (2 novas), faltam FF-3…FF-6 |
| 5b | PDFs grandes escaneados divididos pelo Work (09/12 03:40, partes `LEITURA_4MB_…` ≤ 4 MB): Farmaco `P1P2` pp. 14–62 e `DERMATO_PROVAS` pp. 01–71 | Farmaco → chat; Dermato → Claude 4 (rodada) | **legíveis agora** (OCR do conector funciona). Dermato parte 4: lotes 1–5 mesclados (#1038, #1040, #1043, #1046); lote 6 (`pag_16-21`) = 31/31 duplicatas; lote 7a mesclado (#1050); lote 7b mesclado (#1052); lote 7c mesclado (#1055); lote 8a mesclado (#1057); **lote 8b mesclado (#1060)**; **próximo: lote 8c** = (D) seções II (10 abertas) + III (10 casos), depois **8d** = (E) (25 itens piodermites/parasitoses) — mapa e candidatos no relatório. Item 16 do lote 3 (flora) pendente de slide da cátedra. Farmaco P1P2: com o chat (dono de Farmaco II) |
| 6 | Enxugar complementares (§1), uma matéria por PR | Claude 4 | AP II: nada. Neurología **#1026**, Ortopedia **#1032**, **Toxicología #1098** e **Anestesiología #1100** mescladas (opção 2: recolhidas, ids preservados). Candidatas restantes (blocos ≥ 10 de prova, com id): **Dermatología** (b02/b04/b05/b06/b08 — esperar o lote 8c/8d da parte 4?), **Bioestadística** (b01), **Ortopedia 2.ª passada** (otb06 ficou elegível com a #1080). Farmaco II fica com o chat. Matérias sem id (Medicina Legal, Guaraní, Histología II, Embriología) quase não têm complementares nos blocos elegíveis |
| 6b | Ortopedia · achados de conteúdo do enxugamento: q-orto276 × q-orto449 duplicadas entre si (8-A.1-B); pistas nas alternativas de q-orto172 e q-orto155 (8-A.6-C) | Claude 4 (rodada) | **mesclada (#1071)**, ✔ verificada na main (relatório `coordination/qualidade/ORTO-6B-DUPLICATA-PISTAS-RELATORIO.md`) |
| 6d | Ortopedia · **nota de literatura do bloco 11**: «la intervención inmediata no mejora el pronóstico» × AO Spine 2017 **e** «origen más frecuente = tráfico» (resumo l. ~14011 + q-orto319) × GBD 2016 (caídas lideram no mundo/idosos). Mais: «graduóa» (4×, grupo A); P2 «distrofia simpática refleja» em «del nervio» (bloco 12) | Claude 4 (rodada) | **mesclada (#1093)**, ✔ verificada na main — slide da cátedra (Unidad 11, slides 3 e 12) confirma «tráfico» e «no mejora pronóstico» → **ficam**; literatura só como ampliação (caídas em idosos; AO Spine 2024). Na fila do Codex |
| 6c | **AP II (teórica) · Chamorro · «Patologias orais» partes 1–3** — **issue #1035** | Claude 4 (assumida do Work) | **CONCLUÍDA 18:30:** 64 itens (33 de prova + 31 cópias do site) → **todos já estão no Bloque 01 e no banco** como «de examen»; **0 novas**, nada muda no site. Relatório `coordination/qualidade/AP2-1035-CHAMORRO-PATOLOGIAS-ORAIS-RELATORIO.md`. Fechar #1035 após o merge do painel |
| 7 | #892 Ordem exame→complementar nas matérias que faltam | Work | fila (grupo A) |
| 8 | #894 Relatório de qualidade por matéria | Work | fila |
| — | Matérias com 0 questões de prova (Biología, Farmacología I, Semiología I/II, Fisiopatología I, Histología II Práctica, Medicina Familiar…) | José | pedir provas a alunos |

### 🎯 LISTA PARA ZERAR (José, 09/12 20:44 UTC) — ordem de execução
1. ✅ **Ortopedia · prova nova do Gabriel — MESCLADA (#1080, 09/12 21:08 UTC)**: 12 questões novas q-orto464–475 (bloco + banco; 474 no total), 9 quadros de ensino; 5 itens pendentes por OCR ilegível (relatório `ORTO-PROVA-GABRIEL-3-2026-12-09-RELATORIO.md`). **Para publicar: #1080 (depois da #1074).**
   - ✅ **Ortopedia · 3 fotos da prova final de 04/12 — MESCLADA (#1091, 09/12 23:55 UTC)**: 10 questões novas q-orto476–485 (banco 484; 212 «de examen» / 272 complementares), 2 quadros, contagens dos blocos corrigidas (inclui bloco 06 da #1080). Resolve o gesso de antebraço. **Para publicar: #1091.** **Pendência com o Gabriel:** páginas 1–3 e 7+ dessa prova (itens 1–15 e 35+).
2. **Ortopedia · gesso de antebraço = 20°** (pendência da #1067) — **PARADA: pergunta a José (§6)**. O próprio site (Bloque 12, «Metacarpianos», segundo a cátedra) ensina «férula dorsal o yeso antebraquial: muñeca en posición funcional, **30-40°** de extensión» (prosa, figura, questão e flashcard). Com as opções 90/15°/45°/20°/ninguna, «20°» contradiz esse trecho e «ninguna» fica defensável → duas respostas possíveis (8-A.6).
3. **Revisão pela regra nova (cátedra 1º):** Ortopedia 6d → **#1093 mesclada** (cátedra confirmada e mantida). AP I «Chagas» → **#1095 mesclada e verificada** (retroalimentação da cátedra aceita Chagas; slides de AP I não estão no Drive; Robbins na explicação). Falta: Farmaco II osteoporose (com o chat, dono de Farmaco II) — (#1020; atenção: a própria prova oficial da cátedra marcou «diferenciación osteoblástica», e o material lista o hiperparatireoidismo → conferir os slides), AP I «Chagas × sobrecarga de volume» (#1018; conferir os slides de AP I), Ortopedia 6d (bloco 11: conferir o slide antes de mexer).
4. ~~**AP II Práctica** · relabel Parcial 2 + Final~~ → **#1081 mesclada e verificada**.
5. **Farmaco II** · FINAL FAR FF-3…FF-6 (#1028, 142 itens).
6. **Farmaco II** · questões das 2 provas reais do PDF comprimido (source-pack #1065, parte B).
7. **Farmaco II** · revisão geral do resumo (tabelas mantidas; «Desde cero» enxuto; anotações parte A).
8. **Enxugar complementares** nas matérias restantes com blocos ≥ 10 de prova (opção 2: recolher, ids preservados). ✅ Toxicología (#1098). ✅ Anestesiología (#1100). Próximas: Bioestadística → Ortopedia otb06 → Dermatología.
9. **#892** ordem exame → complementar nas matérias que faltam (grupo A).
10. **Oftalmología** · seção do bloco 08 no banco que não fecha (achado da #1074, grupo A).
11. **#894** relatório de qualidade por matéria.
- **José:** #893 teste do «Olvidé mi contraseña».

### Prioridades de José 09/12 16:22 UTC (substituem a ordem anterior)
1. **PRIORIDADE MÁXIMA — AP II teórica (Chamorro, #1035 — concluída 18:30, 0 novas)** e **Ortopedia · prova nova do Gabriel (#1067 mesclada)** (`Ortopedia Final…pdf`, id `1WKrDbzTSnru36HkL327l8Mku8QREGGwU`). Uma rodada cada, alternando.
2. **Farmacología II:** FINAL FAR (#1028, lotes FF-3…FF-6) e PDF de 47 MB (pp. 9–38).
   - **PDF de 47 MB — RESOLVIDO (09/12 17:05 UTC):** José enviou a versão comprimida; o Claude 4 transcreveu as pp. 9–38 em `coordination/source-packs/farmacologia-ii-pdf47-pp09-38-2026-12-09.md` (#1065). **Parte A** (pp. 9–30, resumo ilustrado) = **anotação** para a revisão geral do resumo; **Parte B** (pp. 31–38, fotos de 2 provas reais: corticoides, broncodilatadores, antidiabéticos, tireoide, IBP) = **questões pela 8-A** → tarefa da rodada (Farmaco II, depois de AP II e Ortopedia; mesmo arquivo do FINAL FAR #1028 → empilhar ou fazer depois).
3. **Oftalmología (#1012).**
4. **NOVA TAREFA — Farmacología II: revisão geral do resumo** (pedido de José): o conteúdo tem **excesso de informação**. **Manter as tabelas (melhoradas)**, **enxugar as explicações «Desde cero»**, deixar tudo **mais objetivo**, com linguagem **simples, clara e direta**; as anotações (parte «resumo» do PDF grande) orientam o que importa. Regras: G0, preservar ids/âncoras/grifos/notas, não tirar conteúdo cobrado em prova (8-A.2-B), uma PR por bloco (grupo B → agente separado + Codex). Começar **depois** do FINAL FAR para não haver duas mãos no mesmo arquivo.

### Decisões de José 09/12 16:07 UTC
- AP I (#1018) «Chagas × sobrecarga de volume»: **segue a literatura** (como está). AP II Práctica 1.º parcial (112) e «Refuerzo»: **ficam complementares** (definitivo).
- **Work sem resposta desde 05:56 UTC → o Claude 4 ASSUME as tarefas do Work** (rodada horária executa, uma por rodada, nesta ordem):
  1. ~~Ortopedia · prova nova do Gabriel~~ → **#1067 mesclada e verificada** (5 novas + 2 reformuladas). Pendências: dorsiflexão do gesso de antebraço (sem gabarito legível); nota de literatura no bloco 11 («la intervención inmediata no mejora el pronóstico» × AO Spine 2017) → PR própria (grupo B), depois da #1067.
  2. ~~**#1035** AP II teórica (Chamorro)~~ → **concluída 18:30** (tudo já estava no site; relatório no painel).
  3. ~~**#1012** Oftalmología~~ → refeita na **#1074**, mesclada e verificada.
  4. **#1028** FINAL FAR (Farmaco II) lotes FF-3…FF-6.
  5. PDF de 47 MB de Farmaco II (pp. 9–38): conector não baixa → se ninguém conseguir dividir, **pedir a José** que divida em partes ≤ 4 MB.
- Se o Work voltar, recebe só tarefas novas (nada do que já foi assumido acima).

## 6. Pendências que dependem de José

- **#893 «Olvidé mi contraseña»:** passo no painel do Supabase + teste completo (pedir link → abrir → salvar senha → entrar).
- Publicar (§3) e informar a última PR publicada.
- **Gesso de antebraço (Ortopedia):** a cátedra diz «ligera dorsiflexión» (Unidad IV) **e** «30-40° de extensión» (Bloque 12, yeso antebraquial em fratura de metacarpo). Opções da prova: 90 / 15° / 45° / 20° / ninguna. Manter **20°** (e explicar que os 30-40° são a posição da mão nas fraturas de metacarpo), aceitar «ninguna», ou deixar a questão de fora?

## 7. Estado atual

**10/12 03:05 UTC (Claude 4 · rodada horária):** Drive: nada novo desde 02:10. PRs abertas: #1028 (chat), #1008/#724 (não mexer); issues sem novidade. Executado o item 8 da Lista (enxugar complementares) em **Anestesiología**: blocos elegíveis aneb16 (0 recolhidas) e aneb20 (11 recolhidas — complementares que repetem um campo da ficha de prova) → **#1100 mesclada e ✔ verificada na main**. **Gesso 20°** segue parado (§6). **Próximo:** item 8 em Bioestadística (b01) ou item 10 (Oftalmo, bloco 08 do banco, grupo A).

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
