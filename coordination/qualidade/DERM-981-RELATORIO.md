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
| 14–22 | Bloques 05, 06, 09 | **Parte 2** (próxima PR) | — |
| 23–29 | Questões abertas | **Parte 3**; ❓ formato (resposta aberta × múltipla escolha) | — |

### Parte 1 (esta PR) — Bloques 02 e 03
- Resumo: 2 complementos curtos para que o resumo ensine antes de a questão cobrar (lei de cobertura): espécie da larva migrans (*Ancylostoma braziliense*) na tabela das «tres parasitosis» e *Leishmania braziliensis* na linha da forma mucocutânea. Só texto dentro de `<td>` já existentes.
- Ordem: as 4 entram logo depois das questões de exame que já existiam (regra #892: exame antes de complementar).
- Bloque 03: complemento no resumo — forúnculo centrofacial não se espreme (risco de trombose do seio cavernoso), dentro do `<td>` da linha «Forúnculo».
- Contagens: `quiz-item` 120 → 124; «Basada en preguntas de examen» 24 → 32; ids: nenhum removido (+4: `q-derma04-17`, `q-derma05-13`, `q-derma05-14`, `q-derma05-15`). Dermatología não declara contagens no texto.

### Prévia da parte 2 (a conferir na próxima PR)
| Nº | Provável decisão |
|---|---|
| 14 tiña capitis por *M. canis* | nova; resumo precisa ensinar griseofulvina (dose/duração) |
| 15 reação id (dermatofítide) | nova; resumo não ensina → complemento |
| 16 tiña negra | nova (resumo ensina *Hortaea werneckii*) |
| 17 dermatite de contato por níquel + patch test | reformular `q-derma10-01` |
| 18 dermatite atópica do lactente | nova (hidrocortisona 1 % na face) |
| 19 eczema numular | nova; conferir cobertura |
| 20 basocelular na asa nasal + Mohs | reformular `q-derma12-01` |
| 21 Breslow 2,5 mm | nova; resumo precisa dos cortes de espessura |
| 22 Leser-Trélat | reformular `q-derma11-02` |
