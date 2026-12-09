# Dermatología · #981 · relatório de integração (lei 8-A)

**Executor:** Claude 1 (rodada extra, 08/12/2026). **Arquivo do site:** `netlify/functions/materias-privadas/dermatologia.html` (sem banco geral: as questões entram só no bloco).

## Fontes

| Arquivo (Drive) | Estado | Observação |
|---|---|---|
| `Questoes_Dermatologia_5_a_29_sem_respostas.docx` (1hl_0twBBfSa6tNeIcxb-P7U2T5BhtD0y) | lido inteiro | 25 questões (nº 5–29), em português, «enunciados revisados e organizados», **sem gabarito**. Q5–Q22 de múltipla escolha; Q23–Q29 abertas, com vários itens. Gabarito determinado pelo resumo do site e pela literatura (8-A.5). Enunciados traduzidos ao castelhano; o raciocínio avaliativo foi mantido. |
| `Provas Dermato _260304_153346 (1).pdf` (11a1XF_Ag0-s1RwUgV9WpVTPLMcRPAsZJ, 59 MB) | **não lido** | PDF escaneado, sem camada de texto; grande demais para abrir inteiro pelo conector. **Pendente:** dividir em partes menores (como os `LEITURA_4MB_…`). |

## Decisão por questão (docx)

| Nº | Tema | Decisão | Destino |
|---|---|---|---|
| 5 | Escabiose: surco + raspado | **Reformulada no lugar** (complementar → versão da prova, mesmo id) | `q-derma04-10` |
| 6 | Sarna costrosa: esquema | **Duplicata** de questão de exame já existente | `q-derma04-07` (mantida; mesmo raciocínio: ivermectina repetida + permetrina) |
| 7 | Larva migrans: agente + tratamento | **Reformulada no lugar** | `q-derma04-16` |
| 8 | Miíase furunculoide | **Reformulada no lugar** | `q-derma04-15` |
| 9 | Leishmaniose mucocutânea: forma + espécie | **Nova** | `q-derma04-17` |
| 10 | Impétigo não bolhoso: dx + mupirocina | **Nova** | `q-derma05-13` |
| 11 | GNPE após impetigo | **Reformulada no lugar** | `q-derma05-02` |
| 12 | Erisipela + porta de entrada | **Nova** (resumo já ensina «se trata también la puerta de entrada (pie de atleta…)») | `q-derma05-14` |
| 13 | Forúnculo centrofacial → seio cavernoso | **Nova** + complemento no resumo (linha «Forúnculo» da tabela) | `q-derma05-15` |
| 14 | Tiña capitis por *M. canis* + griseofulvina | **Nova** + complemento no resumo (origem em gatos/cães, griseofulvina 6–8 semanas; dose pela literatura, versão da prova citada) | `q-derma06-06` |
| 15 | Reação id (dermatofítide) | **Nova** + parágrafo novo no resumo (Bloque 06 §2) | `q-derma06-07` |
| 16 | Tiña negra | **Nova** + parágrafo no resumo (antes só na legenda da figura; diferencial com melanoma acral) | `q-derma06-08` |
| 17 | Dermatite de contato por níquel + patch test | **Reformulada no lugar** (complementar do colar → versão da prova) | `q-derma10-01` |
| 18 | Dermatite atópica do lactente: hidrocortisona 1 % | **Nova** (relacionada mas distinta de `q-derma10-02`/`-03`) + exemplo «hidrocortisona al 1 %» e alerta do clobetasol no resumo | `q-derma10-06` |
| 19 | Eczema numular | **Nova** (resumo já ensina) | `q-derma10-07` |
| 20 | Basocelular na asa nasal + Mohs | **Reformulada no lugar** `q-derma29` (Bloque 01, mesma técnica/local; a versão da prova exige também reconhecer o diagnóstico, que o Bloque 01 já ensina: «telangiectasias sobre pápula perlada = basocelular»). `q-derma12-01` mantida (cobra comportamento local, raciocínio distinto) | `q-derma29` |
| 21 | Breslow 2,5 mm | **Nova** (distinta da V/F `q-derma13-05`, que só cobra qual é o fator) + «riesgo intermedio a alto» na faixa 2,01–4 mm do resumo | `q-derma13-06` |
| 22 | Leser-Trélat | **Reformulada no lugar** `q-derma11-02` + «adenocarcinoma gástrico» no resumo | `q-derma11-02` |
| 23–29 | Questões abertas | **Parte 3**; ❓ formato (resposta aberta × múltipla escolha) | — |

### Parte 1 (esta PR) — Bloques 02 e 03
- Resumo: 2 complementos curtos para que o resumo ensine antes de a questão cobrar (lei de cobertura): espécie da larva migrans (*Ancylostoma braziliense*) na tabela das «tres parasitosis» e *Leishmania braziliensis* na linha da forma mucocutânea. Só texto dentro de `<td>` já existentes.
- Ordem: as 4 entram logo depois das questões de exame que já existiam (regra #892: exame antes de complementar).
- Bloque 03: complemento no resumo — forúnculo centrofacial não se espreme (risco de trombose do seio cavernoso), dentro do `<td>` da linha «Forúnculo».
- Contagens: `quiz-item` 120 → 124; «Basada en preguntas de examen» 24 → 32; ids: nenhum removido (+4: `q-derma04-17`, `q-derma05-13`, `q-derma05-14`, `q-derma05-15`). Dermatología não declara contagens no texto.

### Parte 2 (PR desta rodada, Claude 4, 09/12/2026) — Bloques 01, 05, 06 e 09
- Gabarito: a fonte não tem respostas; cada um determinado pelo resumo do site + literatura (Fitzpatrick), com uma única melhor resposta. Letras: Q14 c · Q15 b · Q16 d · Q17 b · Q18 d · Q19 a · Q20 c · Q21 b · Q22 d.
- Divergência prova × literatura (decisão 8): Q14, dose de griseofulvina — a prova diz 10–20 mg/kg/dia; a literatura atual dá 20–25 mg/kg/dia (microcristalina). A alternativa correta cita só a duração (6–8 semanas); resumo e explicação dão a dose da literatura e citam a da prova.
- Resumo (8-A.2): níquel como alérgeno mais frequente; leitura do patch test 48/96 h; hidrocortisona 1 % na face e clobetasol proibido na face; reação id; tiña negra; *M. canis* + griseofulvina; Leser-Trélat → adenocarcinoma gástrico; Breslow 2,01–4 mm «riesgo intermedio a alto».
- Ordem: exame antes de complementar em todos os grupos (`ordem.py corrigir` moveu `q-derma29` para o topo do grupo do Bloque 01; `verificar` OK).
- Contagens: `quiz-item` 124 → 130; «Basada en preguntas de examen» 32 → 41 (+6 novas, +3 reformuladas); ids: nenhum removido (+6: `q-derma06-06`, `q-derma06-07`, `q-derma06-08`, `q-derma10-06`, `q-derma10-07`, `q-derma13-06`). Flashcards inalteradas.

### Pendências
- Parte 3 (Q23–Q29, questões abertas com vários itens): ❓ formato — decidir se viram múltipla escolha (um item por questão) ou outro formato.
- `Provas Dermato _260304_153346 (1).pdf` (59 MB): continua não lido (precisa ser dividido — §5 linha 5b do PLANO).
