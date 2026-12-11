# PLANO ATUAL DO REPASSO MED

**Atualizado:** 11/12/2026 13:00 UTC · Claude 4 (rodada horária)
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
> **Ortopedia · gesso de antebraço — DECIDIDO (José, 10/12 03:15 UTC): «se não der para ir pela cátedra, deixar a questão de fora».** A cátedra só diz «ligera dorsiflexión», sem número, e nenhuma opção da versão 90/15°/45°/20° é determinável por ela → **a questão fica de fora** (não está no site; nada a mudar). A versão da prova de 04/12 com «ligera dorsiflexión» (#1091) continua. Registro antigo: ~~ cátedra (Dr. Torres, «UNIDAD IV – Inmovilizaciones», slide «Yeso completo de antebrazo»): «muñeca en **ligera dorsiflexión**», sem número; literatura (posição funcional do punho no gesso antebraquial ≈ 20°) → gabarito **d) 20°**. Entra como «de examen» (opções 90 / 15° / 45° / 20° / ninguna), explicando que a cátedra diz «ligera» e a literatura a quantifica em ~20°. Tarefa da rodada (grupo B).~~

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
**Última publicação informada:** **#1101** (José, 10/12 ~03:15 UTC) — tudo o que foi mesclado até a #1101 já está no ar (inclui #1071–#1100, todas ✔ verificadas na main).

- **#1103** Ortopedia · enxugar complementares otb06 (3 recolhidas, mesmo id) + correção de HTML: questões de prova novas (#1080/#1091) estavam fora da `quiz-section` e 3 do banco aninhadas — mesclada 04:08, ✔ verificada na main (0 itens fora, ids presentes)
- **#1105** Farmacología II · FINAL FAR 82–222 + PDF parte B: 13 questões novas «de examen» (inclui FF-2), 4 notas de ensino, contagens 295 / 208 / 87 — mesclada 04:40 (chat), **✔ verificada na main** (05:00: 590 quiz-items = 295 × 2, cada enunciado 1× no bloco e 1× no banco, 208 exame / 87 complementares = declarado)
- **#1106** painel (Farmaco lote 3) — mesclada 05:00
- **#1107** Oftalmología · banco: `quiz-section` do Bloque 08 fechada antes do 09 (+1/−1 linha, grupo A) — mesclada 05:05, ✔ verificada na main (450 quiz-items, 0 fora, 0 aninhadas)
- **#1109** Embriología · 23 questões de prova (Bloques 04, 05, 07, 08, 09, 12) voltam para dentro da `quiz-section` (só o `</div>` movido; texto/ordem idênticos; grupo A) — mesclada 06:00, ✔ verificada na main (214 quiz-items, 0 fora)
- **#1111** Fisiopatología I · 23 «Preguntas del tema» de 8 blocos voltam para dentro da `quiz-section` (só o `</div>` movido; texto/ordem idênticos; grupo A) — mesclada 06:55, ✔ verificada na main (332 quiz-items, 0 fora; banco 170 = declarado)
- **#1113** Farmacología I · 20 questões do «Cuestionario 1» (seção `#cuestionario1`, sem nenhuma `quiz-section` → no modo «Preguntas» o contador dizia 20 e nada aparecia) envolvidas numa `quiz-section` (+4/−1, texto idêntico; grupo A) — mesclada 08:00, ✔ verificada na main (191 quiz-items, 0 fora)
- **#1115** Medicina Legal · 14 questões do Bloque 07 voltam para dentro da `quiz-section` `#medlegb07q` (um `</div>` sobrando no fim da 11.ª questão movido para antes dos flashcards; texto/ordem idênticos; grupo A) — mesclada 09:00, ✔ verificada na main (490 quiz-items, 0 fora, 0 aninhadas)
- **#1117** Histología II · 2 «Preguntas complementarias» do Bloque 12 (conductos eferentes; recorrido do espermatozoide) voltam para dentro da `quiz-section` (só o `</div>` movido; texto/ordem idênticos; grupo A) — mesclada 10:05, ✔ verificada na main (452 quiz-items, 0 fora, 0 aninhadas)
- **#1119** Dermatología · lote 8c (prova D, seções II–III): **5 questões novas «de examen»** (permetrina, sarampo, candidíase oral recorrente, ABCDE + seguimento, dermatoscopia do nevo displásico) + `q-derma11-04` reformulada (classificação dos nevos), resumo ampliado e erro antigo corrigido («los nidos bajan») — agente separado + Codex (1 P1 aplicado, depois 👍), mesclada 12:10, **✔ verificada na main** (204 quiz-items, 135 «de examen», 0 fora; Dermatología não tem banco)

- **#1122** Dermatología · lote 8d (prova E, piodermites/parasitoses): **5 questões novas «de examen»** (agente da foliculite, tratamento da celulite, ántrax estafilocócico, sepse na celulite grave, tratamento da tungíase) + `q-derma05-01` (agora caso de celulite) e `q-derma05-09` (jacuzzi) reformuladas para a versão da prova; resumo: sepse como complicação da celulite — agente separado (2 P1) + Codex (1 P1 aplicado, depois sem achados), mesclada 13:40, **✔ verificada na main** (209 quiz-items, 142 «de examen», 0 fora, 0 fora de ordem; Dermatología não tem banco)
- **#1125** Dermatología · enxugar complementares: 3 recolhidas em «➕ Más preguntas complementarias» (q-derma16, q-derma05-03, q-derma05-05; ids preservados; grupo A) — mesclada 14:57, **✔ verificada na main** (209 quiz-items, 3 ids presentes, 2 `<details>`)
- **#1127** Embriología · #892: questões de prova antes das complementares nos Bloques 04 e 05 (só reordenação; grupo A) — mesclada 15:00, **✔ verificada na main** (`teste.sh`: 214 itens idênticos, 0 grupos fora de ordem)
- **#1129** Ortopedia · #892: questões de prova antes das complementares (15 blocos + 15 grupos do banco; só reordenação; grupo A) — mesclada 16:05, **✔ verificada na main** (`teste.sh`: 968 itens idênticos, fora dos quiz-items byte a byte igual, 0 grupos fora de ordem; 9 caixas «Más preguntas complementarias» com os mesmos ids)

- **#1134** Farmacología II · Bloque 01: piloto editorial (chat; agente + Codex sem achados) — mesclada 18:13 (sem questões alteradas: 590 quiz-items iguais)

- **#1135** Toxicología · Bloque 01: revisão editorial (repetições fora; «siete mil millones» corrigido) — agente separado + Codex sem achados, mesclada 19:08, **✔ verificada na main** (732 quiz-items iguais; nenhuma questão alterada)
- **#1138** Toxicología · Bloque 02: revisão editorial (fósforo branco: «reacciona con el agua» corrigido + nota de literatura; cátedra e gabarito mantidos) — agente separado + Codex sem achados, mesclada 20:03, **✔ verificada na main** (732 quiz-items; explicação de q-b02q02 igual no bloco e no banco; 3 flashcards iguais)
- **#1143 / #1147** Fisiopatología I · enxugar «Desde cero» (Coagulación; Beck, falciforme, policitemia) e **#1144 / #1146** AP I (lepra ≠ caseosa; 3 «Desde cero» de necrosis/inflamación) — mescladas 21:11–21:40 por outra sessão (chat); só texto, sem questões novas
- **#1141** Toxicología · Bloque 03: revisão editorial (4 critérios da cátedra para dose repetida agora ensinados — cobertura de `q-b03q04`; nota de literatura no lavado intestinal, cátedra mantida) — agente separado + Codex sem achados, mesclada 21:03, **✔ verificada na main** (732 quiz-items iguais; parágrafo novo e nota presentes; frase antiga ausente)

- **#1148** Toxicología · Bloque 04: revisão editorial (pila botón: umbral píloro→cardias; carvão só para iodo, não para metais; SVG sobreposto corrigido; nota ESPGHAN/NASPGHAN com deglutição segura, >12 h e ímã) — agente separado (1 P1) + Codex (2 P1 aplicados, depois sem achados), mesclada 22:07, **✔ verificada na main** (732 quiz-items; q-b04q05 bloco = banco, explicação nova presente)

- **#1151** Anatomía Patológica I · enxugar 3 «Desde cero» (fibrinoide, calcio, p53) — mesclada 22:09 por outra sessão (chat); só texto, sem questões novas
- **#1152** Toxicología · Bloque 05: revisão editorial (tempo da neuropatía retardada atribuído corretamente — os slides trazem as duas cifras: início 1–3 semanas e 6–18 meses no slide do tratamento; tabela, nota e 3 cópias do flashcard coerentes; «Desde cero» enxuto; repetição dos rodenticidas retirada) — agente separado (2 P1 aplicados) + Codex sem achados, mesclada 23:20, **✔ verificada na main** (732 quiz-items; enunciados, explicações e ids byte a byte iguais; 3 cópias do flashcard idênticas)

- **#1157** Toxicología · Bloque 06 (AINEs): revisão editorial (oxicams 45 h = cifra da cátedra, sem «promedio» inventado + nota de literatura; padrão ácido-base misto não exclusivo do salicilato; glossário da NAC; «Desde cero» 2→1; estratégia de prova fora) — agente separado sem P1 + Codex sem achados, mesclada 01:01, **✔ verificada na main** (732 quiz-items iguais; 4 frases novas presentes, 3 antigas ausentes)

- **#1160** Toxicología · Bloque 07 (Accidente ofídico): revisão editorial («cóctel de enzimas» corrigido; polivalente botrópico-crotálico não cobre a coral; tratamento do elapídico/neostigmina agora ensinado — cobertura de q-b07q16; CK no crotálico; meta-linguagem e título «cuatro/siete» corrigidos) — agente separado sem P1 (3 P2 aplicados) + Codex sem achados, mesclada 02:02, **✔ verificada na main** (732 quiz-items iguais; 6 frases novas presentes, 4 antigas ausentes)

- **#1163** Toxicología · Bloque 08 (Otros accidentes con animales): revisão editorial (foneutrismo: o texto dizia que a cátedra «casi no dice qué hacer» — falso, conduta da cátedra agora ensinada e literatura rotulada; soro antilatrodéctico ensinado — indicações + esquema da cátedra × dose por produto/protocolo; compresa do escorpião pela cátedra 1º, PCDT como nota; repetição do soro antiescorpiônico da cátedra × máximo de 6 frascos do PCDT; SVG «TIBIA marrón» corrigido; estratégia de prova fora) — agente separado (3 P1) + Codex (2 P1 aplicados, depois 👍), mesclada 03:18, **✔ verificada na main** (732 quiz-items iguais; 5 frases novas presentes, 4 antigas ausentes)

- **#1165** Toxicología · Bloque 09 (Metales pesados): revisão editorial («Desde cero» 2→1 parágrafos; **duas lacunas 8-A.2 fechadas** — as seis características químicas do metal pesado (q-b09q01) e a toxicodinámica com os cinco mecanismos da cátedra, cromo hexavalente incluído (q-b09q16), ambas só ensinadas em flashcard depois do quiz; fontes dos sete metais; sensibilização cutânea/autoimune do mercúrio crónico; fala/audição/visão também pelo vapor) — agente separado (3 P1 aplicados + 5 P2) + Codex sem achados, mesclada 04:08, **✔ verificada na main** (732 quiz-items iguais; 9 frases novas presentes, 3 antigas ausentes)

- **#1167** Toxicología · Bloque 10 (Plantas tóxicas): revisão editorial (**erro de fonte corrigido** — o site dizia que a cátedra só nomeia teixo e eléboro e que as linhas vinham da literatura; a Clase 10 desenvolve os dois → linhas reescritas pela cátedra, morte súbita do teixo incluída, literatura em nota rotulada; convallaria: cefalea/mareos/confusión; **3 lacunas 8-A.2 fechadas** — Fab antidigoxina (q-b10q12), 4 medidas preventivas (q-b10q16), «flores» (q-b10q10/q-b10q17); «Desde cero» 2→1) — agente separado sem P1 (2 P2 aplicados) + Codex sem achados, mesclada 05:05, **✔ verificada na main** (732 quiz-items iguais; 6 frases novas presentes, 3 antigas ausentes)

- **#1169** Toxicología · Bloque 11 (Gases): revisão editorial («Desde cero» 2→1; **clínica do CO e critérios do oxigênio hiperbárico** agora na prosa — antes só na lâmina/flashcard (q-b11q15, q-b11q06); legenda do cianuro sem o critério inventado «con dos de ellos ya se trata» e com o rótulo da lâmina «el oxígeno no llega a la célula» esclarecido; nota de literatura do cloro (solubilidade intermediária) restrita aos solúveis. **Limite:** o PDF da Clase 11 é só imagem e passa de 10 MB → conferido nas 3 lâminas da aula já no bloco) — agente separado (1 P1 aplicado: ATP ≠ complexo IV) + Codex (1 P1 aplicado, depois 👍), mesclada 06:12, **✔ verificada na main** (732 quiz-items iguais; 5 frases novas presentes, 3 antigas ausentes)

- **#1171** Toxicología · `q-b10q11`: a nota «Para no confundir» remetia a «la misma lógica del bloque 09 con la digital», mas o bloco 09 é Metales pesados e a digital é do próprio bloco 10 → a frase passa a enunciar a lógica direto («con los glucósidos cardíacos —digital, adelfa, convallaria—»), nas duas cópias (bloco e banco). Codex sem achados, mesclada 07:05, **✔ verificada na main** (732 quiz-items iguais; 2 cópias da frase nova, 0 da antiga; nenhuma questão alterada)

- **#1174** Toxicología · Bloque 12 (drogas estimulantes): revisão editorial («Desde cero» 2 → 1 parágrafo; **lacuna 8-A.2 fechada** — apresentações, vias e tempo de ação da cocaína (`q-b12q14`) só eram ensinados em flashcard depois do quiz, agora estão na seção 4 pela cátedra, slides 22–26; contagem declarada «Veintidós» → «Veintitrés»; meta-linguagem fora) — agente separado sem P1 + Codex sem achados, mesclada 08:56, **✔ verificada na main** (732 quiz-items iguais; 23 ids do B12 com cópia no banco; 3 frases novas presentes, 3 antigas ausentes; nenhuma questão alterada)

### ✅ PODE MESCLAR
- (nada pendente)

## 4. Fila do Codex (Codex só sob demanda: `@codex review`, uma por vez)

1. **#1179** Toxicología · Bloque 13 (depresores y alucinógenos) — revisão editorial; agente separado sem P1 (2 P2 aplicados); `@codex review` pedido 10:00 → **Codex sem limite** («usage limits», 10:00) → `@codex review` pedido de novo às 10:57, 11:56 e **12:56** → **ainda sem limite** (12:56) → repetir na próxima rodada (§2.C)
2. **#1183** AP I Práctica · Bloque 01 (Introducción) — revisão editorial pela cátedra (slides Chilavert); agente separado sem P1 (2 P2 + 4 P3 aplicados); 96 quiz-items iguais → `@codex review` **depois** da #1179

## 5. Fila de tarefas e atribuições

| # | Tarefa | Quem | Situação |
|---|---|---|---|
| 1 | #989 AP I · PDF «Retroalimentación de AP1» (20 itens) | Claude 4 | **mesclada (#1018)** |
| 2 | #989 AP II Práctica · relabel Parcial 2 + Final + notas de origem (decisão 16) | Claude 4 | **mesclada (#1081)**, ✔ verificada na main. Com isso o #989 fica concluído |
| 2b | **AP II · Clase 8 Tiroides** — parte 1 (teórica) = **#1085 mesclada e verificada**; parte 2 = **#1089** (Práctica Bloques 19–20: nódulo/adenoma folicular, clínica de Hashimoto, papilar, medular, quadro dos 4 carcinomas) — **mesclada e ✔ verificada na main**. Bocio coloide segue sem diapositiva própria. — 2 PDFs novos de José (Drive «Slides - outras versões», 09/12 20:27): `FINAL Clase 8 - Patologías tiroideas.pdf` (26 MB, id `13axMZ6YM8ezNoYdovAT4FNGCOW5QcztQ`) e `Anatomia_Patologica_II_Clase_8_Tiroides_TRANSCRIPCION_COMPLETA.pdf` (11 MB, id `1YRTUgjXq4ZK3x1EUv9CTpGOhxVGuby98`) | Claude 4 (rodada) | **concluída** (#1085 + #1089). Reconferido 10/12 17:00: o bocio coloide **não tem diapositiva** nos slides da Clase 8 (tiroiditis + neoplasias; a transcrição confirma o alcance) → o bloco 19 fica como está (só a ficha da lámina) |
| 3 | #981 Oftalmología · correções da #1012 | Claude 4 (assumida) | **PR #1074** (refeita a partir da `main`): 11 complementares → versão da prova, mesmo id, bloco = banco; 0 novas; 5 PEND mantidas; contagens 42 exame / 183 complementares. **Mesclada 20:13, ✔ verificada na main**; #1012 fechada. Achado para PR futura (grupo A): no banco de Oftalmo a seção do bloco 08 não fecha antes do 09 (aninhamento de `<div>`) — cuidado com o `ordem.py` nesse arquivo |
| 4 | #981 Dermatología · docx Q14–22 | Claude 4 | **mesclada** (#1022, 05:07) |
| 4b | #981 Dermatología · Q23–29 (abertas) | Claude 4 | **mesclada (#1036)**, 06:11 — 7 novas + 2 reformuladas + resumo. Formato pelo precedente (pergunta aberta → MCQ «de examen»); José pode vetar. |
| 5 | #891 Farmacología II · `FINAL FAR.pdf` (prova real, decisão 7; 222 itens, em lotes) | **Claude 4 (chat)** — a rodada horária NÃO pega | osteoporose + bismuto + pancreatite (decisões 8 e 9) → **#1020** pronta para o Codex; FINAL FAR + PDF parte B → **#1105 mesclada (10/12)**: 13 novas «de examen» (inclui FF-2; #1028 fechada), 4 notas de ensino, banco real 295 / 208 de examen / 87 complementares. Pendentes opcionais: 138a/138c, 221 MIT/DIT, 140 (critério AHA/ACC da cátedra), critérios diagnósticos de DM (não ensinados) |
| 5b | PDFs grandes escaneados divididos pelo Work (09/12 03:40, partes `LEITURA_4MB_…` ≤ 4 MB): Farmaco `P1P2` pp. 14–62 e `DERMATO_PROVAS` pp. 01–71 | Farmaco → chat; Dermato → Claude 4 (rodada) | **legíveis agora** (OCR do conector funciona). Dermato parte 4: lotes 1–5 mesclados (#1038, #1040, #1043, #1046); lote 6 (`pag_16-21`) = 31/31 duplicatas; lote 7a mesclado (#1050); lote 7b mesclado (#1052); lote 7c mesclado (#1055); lote 8a mesclado (#1057); **lote 8b mesclado (#1060)**; **lote 8c mesclado (#1119)**; **lote 8d mesclado (#1122)** → com ele o PDF de provas fica **inteiro processado**. Itens 6 e 10–12 do lote 7a seguem ilegíveis. Item 16 do lote 3 (flora) pendente de slide da cátedra. Farmaco P1P2: com o chat (dono de Farmaco II) |
| 6 | Enxugar complementares (§1), uma matéria por PR | Claude 4 | AP II: nada. Neurología **#1026**, Ortopedia **#1032**, **Toxicología #1098**, **Anestesiología #1100** e **Ortopedia otb06 #1103** mescladas (opção 2: recolhidas, ids preservados). **Bioestadística: 0 a recolher** (relatório `BIO-ENXUGAR-COMPLEMENTARES-RELATORIO.md`). **Dermatología → #1125** (3 recolhidas; PODE MESCLAR). Com ela, **nenhuma matéria restante** com bloco ≥ 10 de prova por enxugar. Farmaco II fica com o chat. Matérias sem id (Medicina Legal, Guaraní, Histología II, Embriología) quase não têm complementares nos blocos elegíveis |
| 6b | Ortopedia · achados de conteúdo do enxugamento: q-orto276 × q-orto449 duplicadas entre si (8-A.1-B); pistas nas alternativas de q-orto172 e q-orto155 (8-A.6-C) | Claude 4 (rodada) | **mesclada (#1071)**, ✔ verificada na main (relatório `coordination/qualidade/ORTO-6B-DUPLICATA-PISTAS-RELATORIO.md`) |
| 6d | Ortopedia · **nota de literatura do bloco 11**: «la intervención inmediata no mejora el pronóstico» × AO Spine 2017 **e** «origen más frecuente = tráfico» (resumo l. ~14011 + q-orto319) × GBD 2016 (caídas lideram no mundo/idosos). Mais: «graduóa» (4×, grupo A); P2 «distrofia simpática refleja» em «del nervio» (bloco 12) | Claude 4 (rodada) | **mesclada (#1093)**, ✔ verificada na main — slide da cátedra (Unidad 11, slides 3 e 12) confirma «tráfico» e «no mejora pronóstico» → **ficam**; literatura só como ampliação (caídas em idosos; AO Spine 2024). Na fila do Codex |
| 6c | **AP II (teórica) · Chamorro · «Patologias orais» partes 1–3** — **issue #1035** | Claude 4 (assumida do Work) | **CONCLUÍDA 18:30:** 64 itens (33 de prova + 31 cópias do site) → **todos já estão no Bloque 01 e no banco** como «de examen»; **0 novas**, nada muda no site. Relatório `coordination/qualidade/AP2-1035-CHAMORRO-PATOLOGIAS-ORAIS-RELATORIO.md`. Fechar #1035 após o merge do painel |
| 7 | #892 Ordem exame→complementar nas matérias que faltam | Claude 4 | ✅ Embriología (#1127), ✅ Ortopedia (#1129). **Semiología II: parada — pergunta a José (§6)**. Farmaco II: chat |
| 8 | #894 Relatório de qualidade por matéria | Claude 4 | **entregue** — `coordination/qualidade/MAPA-QUALIDADE-2026-12-07.md` (31 matérias, notas, grupos, ordem sugerida no §5 do mapa). **Aguarda José escolher a ordem das reformulações (§6)** |
| 2c | **Áudio novo de José** «tireóide» (Drive, pasta **Chamorro** = AP II teórica, 10/12 05:49 UTC, m4a 100 MB, id `1o7IZWB7X9sL8dDrNseFR2Fny1NvkvJwI`) | Claude 4 | **anotação** pela lei de atualização contínua (mesmo tema da Clase 8 Tiroides, já com transcrição em PDF). Áudio não é transcrevível daqui (sem modelo de voz na nuvem) → ver pergunta a José em §6 |
| 9 | **Programa editorial (José 10/12)** — Farmacología II por blocos | chat | B01 mesclado (#1134); B02+ com o chat |
| 9b | **Programa editorial** — Toxicología por blocos | Claude 4 (rodada) | **B01 → #1135 mesclada e verificada**; **B02 → #1138 mesclada e verificada**; **B03 → #1141 mesclada e verificada**; **B04 → #1148 mesclada e verificada**; **B05 → #1152 mesclada e verificada**; **B06 → #1157 mesclada e verificada**; **B07 → #1160 mesclada e verificada**; **B08 → #1163 mesclada e verificada**; **B09 → #1165 mesclada e verificada**; **B10 → #1167 mesclada e verificada**; **B11 → #1169 mesclada e verificada**; **achado de referência de bloco do B10 → #1171 mesclada e verificada**; **B12 → #1174 mesclada e verificada** ( «Desde cero» 2→1, lacuna 8-A.2 de q-b12q14 fechada pela cátedra, contagem 22→23); **B13 → PR #1179** (no Codex, 10:03): «Desde cero» 2→1, 3 lacunas 8-A.2 fechadas (efeitos do opioide q-b13q06; fatores de risco/diagnóstico do mal viaje q-b13q11; comestível/criança q-b13q17), tabela disociativos rotulada como literatura, meta-linguagem da ginecomastia fora, contagem 20→21; próximo: **B14** (metanol) — **levantamento feito 11:00**; **B15** (etanol) — **levantamento feito 12:00** (ver §7; PRs só depois do merge da #1179, mesmo arquivo). Achados do B13 (slides `Clase 13 … PARTE 2.pptx`, Drive `1y0Jb6L4zGSYumHd2Y4EBAr2z_1iUDdre`): contagem declarada «Veinte preguntas» mas o bloco tem **21** (q-b13q01–q21; banco igual, 42 ids); «Desde cero» com 2 parágrafos; tabela alucinógenos × disociativos vem da literatura (a cátedra só nomeia ketamina e fenciclidina) → rotular; prosa/key-box da ginecomastia com meta-linguagem de prova («Que se pregunte…», «la respuesta esperada es») → tirar; parágrafo «sintético × semisintético» com «así hay que responderla» → enxugar; diagnóstico da cátedra (antecedente de consumo + clínica/laboratorio) ausente; fatores de risco do mal viaje e depressão do SNC em crianças (q-b13q17) só aparecem depois do quiz/na lâmina → levar para a prosa (8-A.2). Para PR própria (B12, grupo B): «el bloqueo de canales de Na⁺ **potencia** el efecto ino/crono +» é literal do slide da cátedra; a literatura diz que o bloqueio de Na⁺ é inotrópico negativo → nota de literatura (sem trocar a cátedra). Pendência de fonte do B11: o PDF da Clase 11 (`1GQyCvP8wea0o6PJFwxJeRaKZrZo0MR98`, 27 MB, só imagem) não abre pelo conector — se José subir uma versão ≤ 10 MB, reconferir o bloco contra os slides que não estão nas 3 lâminas. Para PR própria (flashcards 3 cópias + questões, grupo B) — B08: compresa do escorpião «fría según la cátedra; PCDT: tibia» nos flashcards «Escorpión: tratamiento»/«Error frecuente · Bloque 08» e nas explicações das questões do escorpião e de q-b08q21; flashcard «Loxosceles: conducta práctica» (a lista de conduta da cátedra diz tibia); q-b08q21 «de elección» = literatura → atribuir. Para PR própria (flashcard, 3 cópias): tirar «el material no menciona un suero antilaquético» do flashcard do laquético. Para PR própria (questão, grupo B): explicação do meloxicam «del orden de 45 horas» (literatura ~15–20 h; atribuir as 45 h ao grupo, pela cátedra); conferir se as barras `rmc-freq` e o flashcard «Error frecuente · Bloque 06» expõem estratégia de prova. Achado do B03 para PR própria: hemoperfusão × EXTRIP (carbamazepina/teofilina/fenobarbital → hemodiálise preferida), valproato na lista da HD. Achados para PRs próprias: pele do sedante-hipnótico; nota tóxico × veneno; sonda de Faucher «7 mm — 32 Fr» e volume 5 ml/kg × 300 ml (conferir slide) |
| 9c | **Programa editorial** — Anatomía Patológica I **Práctica** por blocos (enquanto a #1179 trava a Toxicología) | Claude 4 (rodada) | **B01 → PR #1183** (no Codex depois da #1179). Fonte: `Compilado de slides - Anatomía Patológica I.pdf` (Drive `1rYYI7M3yCmxqdD_8IwTjy5MzpFR-d9oq`; cobre Introducción, Adaptaciones I e II). 0 grifos de alunos na matéria. Próximo: **B02** (hipertrofia/atrofia) — PR só depois do merge da #1183 (mesmo arquivo); pode-se fazer o levantamento antes |
| — | Matérias com 0 questões de prova (Biología, Farmacología I, Semiología I/II, Fisiopatología I, Histología II Práctica, Medicina Familiar…) | José | pedir provas a alunos |

### 🎯 LISTA PARA ZERAR (José, 09/12 20:44 UTC) — ordem de execução
1. ✅ **Ortopedia · prova nova do Gabriel — MESCLADA (#1080, 09/12 21:08 UTC)**: 12 questões novas q-orto464–475 (bloco + banco; 474 no total), 9 quadros de ensino; 5 itens pendentes por OCR ilegível (relatório `ORTO-PROVA-GABRIEL-3-2026-12-09-RELATORIO.md`). **Para publicar: #1080 (depois da #1074).**
   - ✅ **Ortopedia · 3 fotos da prova final de 04/12 — MESCLADA (#1091, 09/12 23:55 UTC)**: 10 questões novas q-orto476–485 (banco 484; 212 «de examen» / 272 complementares), 2 quadros, contagens dos blocos corrigidas (inclui bloco 06 da #1080). Resolve o gesso de antebraço. **Para publicar: #1091.** **Pendência com o Gabriel:** páginas 1–3 e 7+ dessa prova (itens 1–15 e 35+).
2. ✅ **Ortopedia · gesso de antebraço** — **fora** (José, 10/12 03:15: sem resposta pela cátedra → não entra). Registro anterior: O próprio site (Bloque 12, «Metacarpianos», segundo a cátedra) ensina «férula dorsal o yeso antebraquial: muñeca en posición funcional, **30-40°** de extensión» (prosa, figura, questão e flashcard). Com as opções 90/15°/45°/20°/ninguna, «20°» contradiz esse trecho e «ninguna» fica defensável → duas respostas possíveis (8-A.6).
3. **Revisão pela regra nova (cátedra 1º):** Ortopedia 6d → **#1093 mesclada** (cátedra confirmada e mantida). AP I «Chagas» → **#1095 mesclada e verificada** (retroalimentação da cátedra aceita Chagas; slides de AP I não estão no Drive; Robbins na explicação). Falta: Farmaco II osteoporose (com o chat, dono de Farmaco II) — (#1020; atenção: a própria prova oficial da cátedra marcou «diferenciación osteoblástica», e o material lista o hiperparatireoidismo → conferir os slides), AP I «Chagas × sobrecarga de volume» (#1018; conferir os slides de AP I), Ortopedia 6d (bloco 11: conferir o slide antes de mexer).
4. ~~**AP II Práctica** · relabel Parcial 2 + Final~~ → **#1081 mesclada e verificada**.
5. ~~**Farmaco II** · FINAL FAR FF-3…FF-6~~ → **#1105 mesclada e verificada** (#1028 fechada). Candidatos opcionais para lote futuro: V/F 138a/138c, 221 MIT/DIT (exigem uma frase nova de ensino cada).
6. ~~**Farmaco II** · PDF comprimido parte B~~ → **incluída na #1105**.
7. **Farmaco II** · revisão geral do resumo (tabelas mantidas; «Desde cero» enxuto; anotações parte A).
8. **Enxugar complementares** nas matérias restantes com blocos ≥ 10 de prova (opção 2: recolher, ids preservados). ✅ Toxicología (#1098). ✅ Anestesiología (#1100). ✅ Bioestadística (0 a recolher). ✅ Ortopedia otb06 (#1103). ✅ Dermatología (#1125, mesclada). **Item 8 concluído.**
9. **#892** ordem exame → complementar: ✅ Embriología (#1127). ✅ **Ortopedia (#1129)**. Conferido 16:00: **grifos** ancoram por texto (não dependem da posição); **traços da caneta V2** ancoram por `seção>índice` → reordenar pode deslocar um traço **dentro do mesmo bloco** (não apaga). Ortopedia: caneta só com liberação por matéria → feito. **Semiología II** (22 grupos) é a matéria do **piloto da caneta do José** → **parada, pergunta em §6**. Farmacología II 9 (dono: chat).
10. ~~**Oftalmología** · seção do bloco 08 no banco~~ → **#1107 mesclada e verificada**.
11. ~~**#894** relatório de qualidade por matéria~~ → **mapa já entregue** (`MAPA-QUALIDADE-2026-12-07.md`); a reformulação depende da ordem que José escolher (§6).
12. **(grupo A)** quiz-items fora da `quiz-section`. **Reconferido 10/12 06:00:** os de AP I (159), AP II (105), Fisiopato II (53) e AP II Práctica (12) estão **todos no banco geral** — o banco não é isolado pela navegação → **sem efeito, nada a corrigir**. Nos blocos: ✅ **Embriología 23 → #1109 mesclada**. ✅ **Fisiopatología I 23 → #1111 mesclada**. ✅ **Farmacología I 20 → #1113 mesclada**. ✅ **Medicina Legal 14 → #1115 mesclada**. ✅ **Histología II 2 (h2b12) → #1117 mesclada.** **Item 12 concluído.** Nos blocos da Embriología as questões de prova vêm depois das complementares → #892.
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

- **Toxicología B08 · soro anti-Lonomia (SALon):** o slide da cátedra (Clase 8) traz **leve 5 · moderada 10 · grave 20 ampolas**; o site segue a bula do Butantan / MS do Brasil (**leve sem soro · moderado 5 · grave 10**) e diz ao aluno que a escala do slide «no debe usarse como conducta». Pela regra «cátedra 1º», o site deveria ensinar a escala da cátedra — mas é dose. **Manter a bula como conduta (com a escala da cátedra citada como nota) ou ensinar a da cátedra?**
- **#893 «Olvidé mi contraseña»:** José testa no tempo dele (aparentemente já funcionava). Não cobrar.
- **Publicar** (§3): José publica a última mesclada e avisa o número.
- **Aprovação final:** só depois de o layout novo + caneta estarem ativos em TODAS as matérias na conta do administrador, José confere uma por uma; só então a liberação para todos os alunos (tarefa final, precisa da aprovação dele).
- ~~Gesso de antebraço~~ → fora (10/12 03:15). ~~Gabriel: páginas 1–3/7+ da prova de 04/12~~ → **não existe pendência** (José, 10/12 17:59 UTC: o que havia ele já enviou). ~~Áudio «tireóide»~~ → **não fazer nada** (José, 17:59 UTC). ~~Critérios diagnósticos de DM (Farmaco II)~~ → **decidido:** segue a cátedra e, se a cátedra não tiver, a literatura médica. ~~#894 ordem~~ e ~~Semiología II #892~~ → substituídos pelo **programa editorial** abaixo.

### 📍 Andamento do programa (10/12 23:10 UTC)
- **Editorial:** mescladas #1134 (Farmaco II B01), #1143 (Fisio I Coagulación), #1144 (AP I: lepra não é caseosa — erro corrigido), #1146 e #1151 (AP I), #1147 (Fisio I). Auditorias de leitura feitas (Fisio I, AP I, Farmaco I + Biología); fila: AP I (L2829 cátedra×literatura, TBC×sífilis, mielina, febre), Fisio I (pH, ác. araquidónico, asma×EPOC, hipertrofia), Biología/Farmaco I. **Regra de segurança:** antes de cortar, conferir `user_highlights` no Supabase (só leitura) — José tem 543 grifos em Farmaco II (blocos 01, 02, 05, 07, 08, 09), 1607 em Neurología, 858 em Oftalmología, 808 em AP II, 260 em Medicina Legal: nesses textos NÃO cortar sem checar.
- **Layout + caneta, `preview` (só admin):** ligados em 10/12 em `farmacologia-ii`, `fisiopatologia`, `anatomia-patologica` (escrita em `rm_materia_rollout`, autorizada por José). Já estavam em preview o layout de anestesiologia, dermatologia, medicina-familiar, neurologia, oftalmologia, ortopedia, toxicologia (caneta só em medicina-familiar). **Faltam:** as demais, à medida que o enxugamento terminar; `internacionalizacion-interculturalidad` exige PR de código (slug em `CANDIDATAS`, `assets/rm-pilot.js`). **Fora (José refará do zero):** bioestadistica, imagenologia. `visual` (tema) segue `off`: exige descritor aprovado.
- **Ilustrações colagem (Work):** ainda não pedidas.
- **Achado:** Farmaco II tem 14 «Desde cero» curtos; o excesso está nas explicações das questões (Anestesiología 588, AP I e Fisio I centenas, Biología, Farmaco I). Cartas por fármaco (6.3/7.3) × Cuadro de memorización repetem os mesmos 14 fármacos no Bloque 01, mas José grifou as cartas → mantidas.

### 🎯 PROGRAMA EDITORIAL + LAYOUT NOVO (José, 10/12 17:59 UTC) — ordem de execução
1. **Revisão editorial de qualidade, começando por Farmacología II e depois TODAS as matérias** (uma PR por bloco/matéria, grupo B): resumo = **material da cátedra + literatura-base + direcionamento pelas questões de prova**. Enxugar excesso; **«Desde cero» só como lembrete** de fisiologia/básicas já vistas (hoje massivo e repetitivo, sobretudo 6.º/7.º semestre e 1.º/2.º); tirar palavras complicadas, **repetição da mesma informação**, contradições; manter/melhorar tabelas; **não perder conteúdo cobrado em prova** (G0, §2-A/2-B). Em cada matéria também caçar **erros** e melhorias. Preservar ids, âncoras, grifos, notas, traços.
2. **Estratégia:** primeiro a manutenção editorial (enxugar, sobretudo «Desde cero»), **depois** ativar o layout (o layout herda um texto já limpo). Avaliar por matéria o que fica melhor.
3. **Layout novo + caneta em TODAS as matérias, só na conta do administrador (`preview`)** — **exceto Bioestadística e Imagenología** (José as refará do zero; registrar «nada a fazer»). A caneta que funcionou em Semiología II vai junto. Ativação = linha em `rm_materia_rollout` (`layout_stage`/`pen_stage` = `preview`; escrita só pelo painel SQL, ver `get-pilot-flags.js`). **Antes de ligar cada uma, conferir as tabelas** (as últimas ativadas — Medicina Legal/Familiar — tinham erro no formato das tabelas). Ir avisando José **uma a uma** («matéria X ativa no preview, pode testar»).
4. **Ilustrações estilo colagem (Vox)** para cada matéria no layout novo (capa da matéria, uma por bloco na página principal, laterais/ao lado de títulos, subtítulos e post-its; Semiología II ganha as dos demais blocos) → **pedir ao Work** produzi-las e salvar numa pasta nova do Drive (sem tocar nas existentes); depois integrar no layout.
5. **Última etapa (precisa de aprovação de José):** liberar para todos os alunos, depois de José revisar cada matéria.

## 7. Estado atual

**11/12 13:00 UTC (Claude 4 · rodada horária):** Drive: **nada novo** desde 11:50. PRs abertas: **#1179** (Toxicología B13), **#1183** (AP I Práctica B01, nova), **#1008** (registro do Work — nunca mesclar) e **#724** (parada por José). Nenhuma issue nova.

**Programa editorial, item 1 — EM ANDAMENTO:** Toxicología **B01–B12** mescladas e verificadas. **B13 → #1179**: Codex sem limite às 10:00, 10:57, 11:56 e **12:56** → aguarda; repetir `@codex review` na próxima rodada. Se limpo → PODE MESCLAR (chat). B14 e B15 só abrem PR **depois** do merge da #1179 (mesmo arquivo; levantamentos prontos abaixo).

**Nova frente (para não parar enquanto o Codex está sem limite):** **AP I Práctica · B01 → PR #1183** — «Desde cero» 2 → 1 lembrete; conteúdo da cátedra que faltava (5 funções do epitélio, exemplos por localização, urotélio, HEV, divisões, **tabela do microscópio**); flashcard dos 4 passos alinhado; 96 quiz-items iguais; agente separado sem P1. Vai ao Codex **depois** da #1179.

**Levantamento do B15 (alcohol etílico), feito 12:00:**
- **Fonte:** `Clase 15 Intoxicación por Alcohol Etílico (1).pptx` (Drive `1OJbrCChqU84IC-qv5lEoU1zURDFcZZsM`, 8,5 MB). Texto extraível: só os slides de delirium tremens / delirio / alucinosis; o resto é imagem → conferir contra as lâminas `bloco-15-01/02…webp` já no bloco. **Limite registrado** (como B11/B14).
- **Contagem:** «Diecinueve preguntas» = 19 ids `q-b15q…`, bloco 19 = banco 19 → **ok**.
- **Lacuna 8-A.2 (complementar «criterios diagnósticos del delirium tremens»):** a resposta cobra **fiebre > 38,5 °C sin foco**, zoopsias e os desencadeantes da cátedra (**só em consumo crónico, sobretudo se no come; detonado por traumatismo craneal, infección o enfermedad**) — nada disso está na prosa (só na explicação e na «Anotación al margen») → uma frase no item 3, pelo slide da cátedra.
- **Alucinosis — modalidade:** o slide da cátedra (texto extraído) diz «principalmente **auditivas**»; o «resumen del final» diz visuais/táteis; a literatura (DSM-5-TR, alucinose alcoólica) também dá **auditivas** → manter as duas citações, mas dizer qual é a da clase **e** da literatura (cátedra 1º), em vez de «no apoyar el diagnóstico en ese dato».
- **Intoxicación × abstinencia: «bradicardia»** (mapa mental, complementar 14 e flashcard): conferir na lâmina; a literatura descreve **taquicardia** por vasodilatação na intoxicação leve-moderada e bradicardia/hipotensão no coma → se for da cátedra, nota de literatura rotulada (sem trocar a resposta); se não for, corrigir (grupo B).
- **Delirio × delirium tremens:** o slide distingue o delirio (confusão aguda de muitas causas) do DT → uma linha opcional no glossário.
- **Enxugar:** «Desde cero» 2 → 1 parágrafo; 4 parágrafos «Cómo leer la figura/lámina» longos (repetem a prosa) → encurtar; a lâmina 2 remete a «el recuadro final — abstinencia contra intoxicación aguda» → conferir se existe na imagem.
- Resto das 19 questões coberto pela prosa/tabelas antes do quiz.

**Levantamento do B14 (metanol), feito 11:00 — pronto para a PR depois da #1179:**
- **Fonte:** `Clase 14 intoxicação por Metanol.pptx` (Drive `1iyhiwgvAEO5dJj3Fsma8MrVMNpT_mPg8`, 20 MB). O texto extraível é só a questão do caso (bebida clandestina, pH 7,12, AG 28, GO 30 → fomepizol + bicarbonato), que já é a 1.ª «de examen» do bloco; o resto dos slides é imagem e o arquivo passa do limite do conector → conferir contra as 3 lâminas do bloco (`bloco-14-01/02/03…webp`) e as citações literais já no site. **Limite registrado** (como no B11).
- **Contagem:** «Veinte preguntas» = 20 ids `q-b14q…`, cada um 1× no bloco e 1× no banco → **ok**.
- **Erro de termo (corrigir, 2 cópias: bloco l. ~11656 e banco l. ~17775):** «Es un caso de **letalidad sintética**» → o conceito é **«síntesis letal»** (lethal synthesis, Peters); «letalidad sintética» é outro conceito (genética).
- **Duas «tríadas» diferentes** no mesmo bloco: key-box «La tríada que hace el diagnóstico» (bebida + visual + acidosis con gaps) × flashcard «La tríada clásica de la cátedra» (gastrointestinal + neurológica + visual) → dar nomes distintos ou unificar, sem perder nenhuma das duas.
- **Órganos diana «dos» × «tres»:** prosa, tarjeta «LOS DOS ÓRGANOS» e a complementar dos órgãos dizem dois (nervio óptico + ganglios basales); o flashcard «El tercer órgano diana» diz que a cátedra lista um terceiro (riñón y páncreas: falla renal aguda, pancreatitis) → a prosa deve ensinar os três como a cátedra (8-A.2/coerência); a questão dos «dos órganos» pede o par clássico de lesão por hipóxia histotóxica — revisar o enunciado só se ficar ambíguo (grupo B).
- **Objetivo do bicarbonato:** tabela diz «el resumen de la cátedra fija pH > 7,35; la infografía, > 7,25» — duas cifras da própria cátedra lado a lado, sem dizer qual usar; o resto do bloco (passo 03, questão, flashcards) usa > 7,25 → explicar numa linha (cátedra 1º) em vez de deixar a contradição solta.
- **Literatura (só nota rotulada, sem trocar a cátedra):** limiar de hemodiálise da cátedra «metanol > 20–25 mg/dL» × EXTRIP 2015 (metanol > 50–70 mg/dL conforme o bloqueio da ADH, AG > 24, sintomas visuais, coma/convulsões); dose do ácido fólico da cátedra 15 mg × literatura (fólico ~50 mg IV c/4–6 h; folínico 1 mg/kg até 50 mg); dose do fomepizol (15 mg/kg + 10 mg/kg c/12 h) ausente — opcional.
- **Enxugar:** «Desde cero» 2 → 1 parágrafo; quatro parágrafos «Cómo leer la figura/lámina» longos (a do quadro metanol × etilenglicol tem conteúdo útil — fórmico × oxálico; as outras repetem a prosa) → encurtar.
- **Coberturas 8-A.2:** distractor «cristales de oxalato = etilenglicol» (complementar 1) não é ensinado na prosa (o quadro só diz «predominio cardiopulmonar y renal») → uma frase no item 5; o resto das 20 questões está coberto pela prosa/tabelas antes do quiz.

**Achado do B12 para PR própria (grupo B):** «el bloqueo de canales de Na⁺ **potencia** el efecto ino/crono +» é literal do slide 22 da cátedra; a literatura diz que o bloqueio de Na⁺ é inotrópico negativo → nota de literatura, sem trocar a cátedra.

**Pergunta a José (§6):** SALon (Lonomia) — cátedra 5/10/20 ampolas × bula Butantan/MS sem soro/5/10.

**Para publicar:** #1103 … #1129 (lista §3) + #1134 + #1135 + #1138 + #1141 + #1143/#1144/#1146/#1147 + #1148 + #1151 + #1152 + #1157 + #1160 + #1163 + #1165 + #1167 + #1169 + #1171 + #1174.

Layout (item 3) e ilustrações (item 4) seguem aguardando José (SQL de escrita / Work suspenso).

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
