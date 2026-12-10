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
| 23 | Zóster: lesão primária/secundária, configuração, distribuição, recursos auxiliares | **Nova** (itens B–C; item A = duplicata de `q-derma02-01`; item D coberto por `q-derma15`, `q-derma27`, `q-derma34`) + linha «Agrupada (herpetiforme)» na tabela de patrones | `q-derma02-14` |
| 24 | Pediculose capitis: agente/contágio, lêndea × caspa, tratamento, repetição, contatos | **Nova** (itens C–D; item B coberto pelo resumo/flashcard «Liendre vs caspa») + parágrafo novo no resumo (Bloque 02 §5: contágio, permetrina 1 %, repetição 7–10 dias, contatos e fômites) | `q-derma04-18` |
| 25 | Escabiose: gestante + esposo + criança de 13 kg | **Nova** (item B; item A coberto por `q-derma04-01`; item D por `q-derma04-06` e resumo) + parágrafo «Cómo se aplica la permetrina» no resumo | `q-derma04-19` |
| 26 | Hidradenite: dx + fatores de risco, fisiopatologia, Hurley, plano, × forunculose | **2 reformuladas no lugar** (8-A.1-B: as complementares cobriam os mesmos pontos com caso quase idêntico → canônica = versão da prova): item B → `q-derma05-04` (mecanismo, agora com IMC 34/tabaco/SOP); itens C–D → `q-derma05-07` (Hurley II + plano). Item E na explicação. Resumo: fatores de risco, medidas gerais e diferença com forunculose | `q-derma05-04`, `q-derma05-07` |
| 27 | Tiña cruris: dx/agentes, diferenciais, confirmação, tratamento | **Nova** (relacionada mas distinta de `q-derma07-01`, intertrigo submamário) + resumo (agentes, escroto respeitado, eritrasma/psoríase invertida/Candida, tratamento tópico e prevenção) | `q-derma06-09` |
| 28 | Onicomicose: tipo clínico, VIH, exames, diferenciais, tratamento | **2 novas** (itens A e B+D); resumo ganhou o parágrafo de onicomicose (antes só uma linha na tabela) | `q-derma06-10`, `q-derma06-11` |
| 29 | Dermatite de contato em trabalhadora de salão | **Nova** (itens B–C; item A coberto pela tabela irritativa × alérgica e `q-derma10-05`) + resumo (forma mista, parafenilendiamina, plano) | `q-derma10-08` |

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

### Parte 3 (PR desta rodada, Claude 4, 09/12/2026 ~06:00 UTC) — Q23–Q29 abertas
- Formato pelo precedente (decisão 13 e #1018): pergunta aberta de prova vira MCQ «de examen» com alternativas reconstruídas; cada item aberto foi convertido só quando acrescenta valor avaliativo (8-A.1), e os itens já cobertos ficaram registrados acima com o id que os cobre.
- Gabarito: a fonte não tem respostas; determinado pelo resumo + literatura (Fitzpatrick; CDC/AAP para pediculose e escabiose). Letras: Q23 a · Q24 c · Q25 b · Q26 d (05-04) e a (05-07) · Q27 d · Q28 b e a · Q29 c.
- Resumo (8-A.2): patrón agrupado/herpetiforme; aplicação da permetrina na escabiose (inclui gestante e < 15 kg); pediculose capitis (contágio, permetrina 1 %, repetição, contatos); hidradenite (fatores de risco, medidas gerais, × forunculose); tiña cruris (agentes, escroto, diferenciais, tratamento); onicomicose (tipos, VIH, PAS, terbinafina 12 semanas, controle hepático); dermatite de contato por tinturas (PPD, forma mista, plano).
- Reconstrução (8-A.5-B): os enunciados foram traduzidos e adaptados, não transcritos. Na Q29 a fonte diz «trabalha ao ar livre» e «lava o cabelo com xampu muitas vezes ao dia»; o caso foi reconstruído como trabalhadora de peluquería que lava as mãos com xampu — o raciocínio avaliativo (irritativa de base + alérgica à PPD das tinturas, confirmada por parche) foi preservado.
- Revisão por agente separado (09/12 ~06:15 UTC): sem erro científico nem gabarito ambíguo; 1 P1 (contagem do bloco 02: 27/12 → 28/13) e P2 (pistas de comprimento em 02-14, 04-18, 05-07, 06-11; frase sobre VIH em 06-10; regra geral da permetrina; liendre > 1 cm) — todos corrigidos.
- Ordem: `ordem.py corrigir` subiu `q-derma05-04` e `q-derma05-07` para o grupo de exame do Bloque 03; `verificar` OK.
- Contagens: `quiz-item` 130 → 137; «Basada en preguntas de examen» 41 → 50 (+7 novas, +2 reformuladas); ids: nenhum removido (+7: `q-derma02-14`, `q-derma04-18`, `q-derma04-19`, `q-derma06-09`, `q-derma06-10`, `q-derma06-11`, `q-derma10-08`). Flashcards inalteradas. Dermatología não declara contagens no texto.

### Parte 4 · lote 1 (Claude 4, rodada 09/12/2026 ~07:00 UTC) — `Provas Dermato` pp. 01–04 (1.ª prova parcial teórica, Dra. Janna Martínez)

Fonte: `LEITURA_4MB_DERMATO_PROVAS_pag_01-01` … `pag_04-04` (partes do PDF de 59 MB divididas pelo Work), lidas por OCR do conector. Prova parcial teórica de 20 itens (1–15 múltipla escolha; 16–20 verdadeiro/falso) com as respostas marcadas pelo aluno. Prova real (decisão 7 + regra Gabriel). Gabarito: a marca do aluno conferida com a literatura (Fitzpatrick; AAD 2024 para acne); onde a fonte não marcou (item 20), pela literatura.

| Nº | Tema | Decisão | Destino |
|---|---|---|---|
| 1 | Acne leve: tópico de eleição | **Nova** | `q-derma08-08` |
| 2 | Acne moderada com risco de cicatriz: doxiciclina | **Nova** (alternativa correta reconstruída: doxiciclina **junto** ao retinoide e ao peróxido) | `q-derma08-09` |
| 3 | Fármaco contraindicado < 8 anos | **Nova** | `q-derma08-10` |
| 4 | Antiandrógeno na acne com SOP | **Nova**; distrator «espironolactona» da prova **trocado** (também é antiandrógeno → duas defensáveis, 8-A.6) ; distratores finais = progestágenos não antiandrogênicos (levonorgestrel, noretisterona, medroxiprogesterona de depósito) | `q-derma08-11` |
| 5 | Efeito adverso principal da isotretinoína | **Nova** (`q-derma08-03` cobra contraindicação, não efeito adverso) | `q-derma08-12` |
| 6 | Tiña cruris recorrente, *T. rubrum*: terbinafina oral | **Nova** (`q-derma06-09` cobra diagnóstico/diferencial). Duração: prova «4 semanas»; alternativa e resumo «1 a 4 semanas segundo a extensão» (literatura: Fitzpatrick) | `q-derma06-13` |
| 7 | Criança 8 anos, eczema flexural: emolientes + tacrolimus 0,03 % | **Duplicata** do item 14 (mesma prova) — fica a versão mais completa (14) | `q-derma10-09` |
| 8 | Transmissão do HPV | **Pendente (lote 2)**: o resumo não ensina HPV/verrugas (Bloque 04) → precisa de seção nova antes (8-A.2) | — |
| 9 | Zóster = reativação do vírus latente | **Reformulada no lugar** (8-A.1-B; decisão 14): a complementar `q-derma09-03` cobria o mesmo ponto; o caso clínico e o ensino do dermatoma foram para a explicação | `q-derma09-03` |
| 10 | Vírus que causa câncer cutâneo (HPV) | **Pendente (lote 2)**, como o item 8 | — |
| 11 | Griseofulvina: eleição na tiña capitis infantil | **Duplicata semântica** | `q-derma06-06` |
| 12 | Tiña capitis por *M. canis*, Wood verde, griseofulvina | **Duplicata exata** | `q-derma06-06` |
| 13 | Dermatite de contato alérgica ao níquel (brincos) | **Duplicata** (só uma alternativa traz o diagnóstico certo; não exige saber mais que `q-derma10-01`) | `q-derma10-01` |
| 14 | Dermatite atópica escolar: tirar irritantes, emolientes, tacrolimus 0,03 % nas dobras | **Nova** | `q-derma10-09` |
| 15 | Tiña corporis: KOH + terbinafina tópica | **Nova** | `q-derma06-12` |
| 16 | V/F: acne = doença inflamatória crônica do folículo pilossebáceo | **Duplicata** | `q-derma08-07` |
| 17 | V/F: *C. acnes* tem papel na patogenia (V) | **Nova** | `q-derma08-13` |
| 18 | V/F: 5-alfa redutase ↑ diminui o sebo (F) | **Nova** | `q-derma08-14` |
| 19 | V/F: isotretinoína é inicial na acne leve (F) | **Duplicata** do item 1 (mesmo raciocínio: escalão da acne leve) | `q-derma08-08` |
| 20 | V/F: peróxido + antibiótico tópico reduz resistência (V; não marcado na fonte → literatura) | **Nova** | `q-derma08-15` |

- Resumo (8-A.2): Bloque 08 — 5-alfa redutase tipo I/DHT no «Desde cero»; lista «Cada fármaco, con su detalle» (peróxido e resistência; doxiciclina no moderado; tetraciclinas < 8 anos/gestação → macrolídeo; ciproterona/drospirenona no hiperandrogenismo/SOP; isotretinoína: xerose cutâneo-mucosa, lípidos/transaminases). Bloque 05 — tacrolimus 0,03 % na criança (célula da tabela). Bloque 06 — parágrafo «Tiña corporis y cruris: cuándo tópico y cuándo oral».
- Revisão por agente separado (09/12 ~07:20 UTC): sem P0. P1 corrigidos: (1) coerência «cicatriz incipiente → antibiótico oral» × «cicatrizes estabelecidas → isotretinoína» (tabela, lista e trap da 08-08); (2) distratores fracos da 08-11 trocados por progestágenos androgênicos/neutros. P2 corrigidos: pistas de comprimento (10-09, 06-12, 06-13, 08-12), «tópico» no enunciado da 08-08, distrator hematógeno devolvido à 09-03, idade × acne na 08-10 (vira infecção cutânea com antibiótico prolongado), durações das tiñas (terbinafina tópica 1–2 sem.; oral 1–4 sem.).
- Codex (09/12 07:06–07:11 UTC): 2 P1 corrigidos — (1) o esquema de terbinafina oral 1–4 semanas ficou restrito à tiña da pele (pelo/unha com durações próprias); (2) explicação da `q-derma08-11` e resumo distinguem progestágeno isolado × anticoncepcional combinado. Revisão final limpa em `0ad6309`; mesclada (#1038).
- Ordem: `ordem.py corrigir` subiu `q-derma09-03` (agora de exame) para o topo do Bloque 04; `verificar` OK.
- Correção à parte (pré-existente): o texto do grupo «Confirmar y tratar» dizia «10 preguntas construidas…», mas o grupo tem 1 de exame (`q-derma29`, desde a parte 2) → «9 construidas … y 1 basada en preguntas de examen».
- Contagens: `quiz-item` 137 → 148; «Basada en preguntas de examen» 50 → 59 (+8 novas, +1 reformulada); V/F «basada en examen» 4 → 7; ids: nenhum removido (+11: `q-derma06-12`, `q-derma06-13`, `q-derma08-08` … `q-derma08-15`, `q-derma10-09`). Flashcards inalteradas. Os grupos alterados não declaram contagem.

### Parte 4 · lote 2 (Claude 4, rodada 09/12/2026 ~08:00 UTC) — itens 8 e 10 da mesma prova (VPH)

Fonte: `LEITURA_4MB_DERMATO_PROVAS_pag_02-02` (id `1v6MBHuAkSux6JSqXbWK4rSNA0d8MAuEZ`), itens 8 e 10, com a resposta marcada pelo aluno (8: contato direto com pele ou mucosas; 10: papilomavírus humano), conferida com a literatura (Fitzpatrick; Robbins para E6/E7).

| Nº | Tema | Decisão | Destino |
|---|---|---|---|
| 8 | Transmissão do VPH | **Nova** (nenhuma questão do site cobria VPH). Enunciado reconstruído com caso curto (irmãos com verrugas); alternativas da prova mantidas, só redigidas | `q-derma09-06` |
| 10 | Vírus que causa câncer cutâneo | **Nova**. Distrator «Herpesvirus» da prova **trocado** por «Virus del molusco contagioso»: o HHV-8 (herpesvírus) causa sarcoma de Kaposi → duas alternativas defensáveis (8-A.6). O HHV-8 ficou no resumo (nota à margem) e no raciocínio clínico | `q-derma09-07` |

- Resumo (8-A.2): Bloque 04 ganhou a seção **«5 · Verrugas: el virus del papiloma humano (VPH)»** — epitélio-tropismo, transmissão por contato direto/microlesões/autoinoculação/sexual, tabela vulgar (2 e 4) · plantar (1) · plana (3 e 10) · condiloma (6 e 11), verruga plantar × calo, oncogênese (16/18, E6→p53, E7→Rb; colo, ânus, pênis, vulva, orofaringe; CEC do imunodeprimido, epidermodisplasia verruciforme 5/8, Bowen/16), vacina, tratamento (involução espontânea; ácido salicílico, crioterapia) — e uma nota à margem «Virus y cáncer de piel» (HHV-8/Kaposi; poliomavírus de Merkel; os que não causam câncer, incluindo o molusco). «Puntos a dominar»: +1 linha (VPH). Inserida depois da figura 34 e antes da figura 35, que já mostrava as verrugas por papilomavírus.
- Ordem: as duas novas logo após `q-derma09-03` (exame primeiro); `ordem.py relatorio`: nenhum grupo fora de ordem.
- Contagens: `quiz-item` 148 → 150; «Basada en preguntas de examen» 59 → 61 (+2 novas); ids: nenhum removido (+2: `q-derma09-06`, `q-derma09-07`). Flashcards inalteradas (o mazo geral repete as do bloco; não criar divergência). Bloque 04 não declara contagem.
- Gabarito do bloco 04: c · b · a (exame) · c · c · d · V.
- Revisão por agente separado (09/12 ~08:10 UTC): sem P0. P1 corrigidos: arquivo acidental `ORDEM-QUESTOES-RELATORIO.md` na raiz retirado; «todos carcinomas espinocelulares» → «en su gran mayoría» (+ adenocarcinoma de colo/VPH 18). P2 corrigidos: «el principal virus», cobertura da vacina por formulação, «entra por la capa basal», «toallas» (fômite) tirado do caso da 09-06, frase truncada da explicação da 09-07.
- Codex (09/12 08:02 UTC): 1 P1 corrigido — separar a oncogênese dos VPH mucosos de alto risco (16/18: E6/E7 → p53/Rb; colo, ânus, pênis, vulva, orofaringe, Bowen) da dos VPH beta cutâneos (5/8: cofatores da UV na pele fotoexposta do imunodeprimido e na epidermodisplasia verruciforme), no resumo, na explicação e no raciocínio clínico da `q-derma09-07`.

### Parte 4 · lote 3 (Claude 4, rodada 09/12/2026 ~09:00 UTC) — `Provas Dermato` pp. 05–08 (outra prova parcial teórica: lesões elementares, zooparasitoses, piodermites)

Fonte: `LEITURA_4MB_DERMATO_PROVAS_pag_05-05` (id `1SdlU3hgHB8_y4NB3cMDgf7C1BKCkpjNo`), `pag_06-06` (`1vS8Q3tiNQs0V0ViJz43fKjNq1FclHx-U`), `pag_07-07` (`1W70XhDkfvUFmojZyY_kkoD_oub-DdGow`), `pag_08-08` (`1OHuNkt-93yOQbStgzSr1K7aRYrdAN8QC`), lidas por OCR do conector. Prova parcial teórica de 20 itens (1–15 múltipla escolha; 16–20 V/F) com as respostas marcadas pelo aluno. Prova real (decisão 7 + regra Gabriel). Gabarito: marca do aluno conferida com o resumo e a literatura (Fitzpatrick).

| Nº | Tema | Decisão | Destino |
|---|---|---|---|
| 1 | Pápula × placa | **Reformulada no lugar** (8-A.1-B; decisão 14): a complementar `q-derma12` cobria o mesmo ponto; ensino do nódulo («iceberg») preservado na explicação | `q-derma12` |
| 2 | Fisura (grieta lineal dolorosa) | **Nova** | `q-derma02-15` |
| 3 | Cavidade com líquido > 0,5 cm = ampolla | **Duplicata semântica** (mesmo corte de 0,5 cm) | `q-derma02-01` |
| 4 | Lesão plana púrpura de 2 cm que não blanqueia = equimose | **Reformulada no lugar** (8-A.1-B): `q-derma02-08` (petéquia × equimose); ensino de petéquia/diascopia na explicação | `q-derma02-08` |
| 5 | Liquenificação por coçadura crônica | **Duplicata exata** | `q-derma02-03` |
| 6 | Lesão com pus que cura sem cicatriz = pústula | **Nova** | `q-derma02-16` |
| 7 | Definição de cicatriz | **Nova** | `q-derma02-17` |
| 8 | Mácula (< 1 cm, plana, só cor) | **Reformulada no lugar** (8-A.1-B): `q-derma02-06` (mancha de 3 cm); mancha ensinada na explicação | `q-derma02-06` |
| 9 | Roncha/habón (evanescente, horas) | **Reformulada no lugar** (8-A.1-B): `q-derma14`; caso clínico e urticária vasculítica na explicação | `q-derma14` |
| 10 | Galería (túnel do parasito) | **Duplicata exata** | `q-derma22` |
| 11 | Escabiose em família (criança, prurido noturno) | **Duplicata** | `q-derma04-10` |
| 12 | Leishmaniose cutânea → antimoniais pentavalentes | **Duplicata** | `q-derma04-11` |
| 13 | Pediculose capitis → permetrina 1 % | **Duplicata** | `q-derma04-18` |
| 14 | Larva migrans → ivermectina oral | **Duplicata semântica** (diagnóstico + 1.ª linha; o resumo já ensina albendazol **ou** ivermectina na tabela) | `q-derma04-16` |
| 15 | Gestante com escabiose → permetrina 5 % | **Duplicata** | `q-derma04-19` |
| 16 | V/F: «a flora patógena da pele inclui *Proteus* e *Pseudomonas*» (aluno: F) | **Pendente** — o resumo não ensina a classificação da flora (residente/transitória/patógena) da cátedra, e a afirmação é ambígua na literatura (*Pseudomonas* é patógeno cutâneo reconhecido). Não inventar gabarito; precisa do slide da cátedra | — |
| 17 | V/F: piodermite = infecção bacteriana com pus, inflamação e destruição tecidual (V) | **Não inserida**: a definição já é ensinada no «Desde cero» do Bloque 03, e a afirmação generaliza «destruição tecidual» a toda piodermite (o impetigo não destrói tecido) — inseri-la ensinaria algo impreciso (hierarquia: ciência primeiro) | — |
| 18 | V/F: *S. aureus* é a principal causa do impetigo costroso (V) | **Nova** (`q-derma05-12` cobra «S. pyogenes y/o S. aureus», não qual predomina) | `q-derma05-17` |
| 19 | V/F: mupirocina 2 % **oral** na foliculite leve (F; é tópica) | **Nova** | `q-derma05-16` |
| 20 | V/F: furúnculo superficial × foliculite profunda (F) | **Duplicata** | `q-derma05-06` |

- Resumo (8-A.2): Bloque 01 — fisura como grieta que pode chegar à derme (tabela de secundárias); pústula superficial cura sem cicatriz × furúnculo/abscesso podem deixá-la. Bloque 03 — tabela do impetigo: *S. aureus* hoje o mais frequente; parágrafo novo «Cómo se trata la foliculitis» (medidas locais, mupirocina/ácido fusídico **tópicos**, mupirocina não existe por via oral; oral antiestafilocócico se extensa/recorrente; jacuzzi sem antibiótico no sadio).
- Ordem: `ordem.py corrigir` subiu `q-derma12`, `q-derma14`, `q-derma02-06`, `q-derma02-08` (agora de exame) para o grupo de exame do Bloque 01; `verificar` OK. As V/F novas entraram depois das MCQ de exame do Bloque 03, antes das complementares.
- Gabaritos das novas/reformuladas: 02-15 a · 02-16 c · 02-17 b · 12 c · 14 b · 02-06 b · 02-08 d · 05-16 F · 05-17 V.
- Revisão por agente separado (09/12 ~09:10 UTC): sem P0, gabaritos confirmados. P1 corrigido: explicação da `q-derma05-12` («la respuesta no es una sola bacteria») harmonizada com a nova `q-derma05-17` (hoje o mais isolado é o *S. aureus*); `q-derma05-13` com a mesma ordem de germes. P2 corrigidos: alternativas da `q-derma02-06` reduzidas ao nome (pista de repetição do enunciado) e tamanho 0,6 → 0,4 cm (fora da zona entre os cortes 0,5/1 cm); «Roncha (habón)» → «Roncha» na `q-derma14`. Mantido o distrator «Queloide» da `q-derma02-17` (é o da prova; a explicação separa o tipo da definição geral). Registro: «mancha ≥ 1 cm» e «petéquia × equimose» agora são cobradas só nas explicações das reformuladas — candidata a uma complementar futura.
- Contagens: `quiz-item` 150 → 155; «Basada en preguntas de examen» 61 → 68 (+3 novas, +4 reformuladas); V/F «basada en examen» 7 → 9; Bloque 01 declarado «28: 15 + 13» → «31: 11 + 20». Ids: nenhum removido (+5: `q-derma02-15`, `q-derma02-16`, `q-derma02-17`, `q-derma05-16`, `q-derma05-17`). Flashcards inalteradas.

### Parte 4 · lote 4 (Claude 4, rodada 09/12/2026 ~10:00 UTC) — `Provas Dermato` pp. 09–12 (1.ª prova parcial teórica, Dra. Janna Martínez, sección B)

Fonte: `LEITURA_4MB_DERMATO_PROVAS_pag_09-09` (id `1sFHMeh-GzUzpPqTtn-IeV9t6wUMTyw0J`), `pag_10-10` (`1Bn60HF6IKG-_N9apK9D_PPsBBP0zRS4D`), `pag_11-11` (`1eGgfHRoBTaJnZjjOkwYMBoM-8K9eLaiv`), `pag_12-12` (`18o2zxT83806zBmaowjheAB3OYNSB6yJO`), OCR do conector. Prova de 20 itens com as respostas marcadas e anotações do aluno.

**Resultado: 20/20 duplicatas — nada a inserir.** É a mesma prova que já entrou pelo docx (partes 1–2): 1 → `q-derma12`; 2 → `q-derma02-02`; 3 → `q-derma02-13`; 4 → `q-derma02-04`; 5 → `q-derma20`; 6 → `q-derma22`; 7 → `q-derma02-03`; 8 → `q-derma02-01`; 9 → `q-derma05-06`; 10 → `q-derma02-05`; 11 → `q-derma04-07`; 12 → `q-derma04-11`; 13 → `q-derma04-06`; 14 → `q-derma05-10`; 15 → `q-derma05-11`; 16 → `q-derma09`; 17 → `q-derma05`; 18 → `q-derma01-01`; 19 → `q-derma01` (avascular, MCQ); 20 → `q-derma03`. Gabaritos marcados pelo aluno coincidem com os do site.

### Parte 4 · lote 5 (Claude 4, rodada 09/12/2026 ~10:00 UTC) — `Provas Dermato` pp. 13–15 (outra prova parcial teórica: dermatitis de contacto, micosis, candidiasis, exantemas)

Fonte: `LEITURA_4MB_DERMATO_PROVAS_pag_13-13` (id `1Yc3Gois0WsDcUsYw5MM3VOauAKp3sOO_`), `pag_14-14` (`1U12l1Aj28u8pS1PIrVwYQl4MlOW40usG`), `pag_15-15` (`18iS9lO4VEMlEC6Bp4wbgSJy5TDohx07G`), OCR do conector. 20 itens (1–15 MCQ; 16–20 V/F). Prova real (decisão 7 + regra Gabriel). Gabarito: MCQ pela marca do aluno conferida com a literatura; nas V/F a marca não é legível no OCR (as palavras «Verdadero/Falso» impressas se misturam) → gabarito **pela literatura** (§1: literatura prevalece).

| Nº | Tema | Decisão | Destino |
|---|---|---|---|
| 1 | DCA = hipersensibilidade tipo IV | **Duplicata semântica** (a `q-derma10-01` cobra tipo IV + níquel + parche) | `q-derma10-01` |
| 2 | Níquel como causa comum de DCA | **Duplicata semântica** | `q-derma10-01` |
| 3 | Agente mais comum da tinea pedis = *T. rubrum* | **Nova** | `q-derma06-14` (b) |
| 4 | Tiña do couro cabeludo = capitis | **Duplicata semântica** (pressuposto de `q-derma06-06`/`06-01`) | — |
| 5 | KOH mostra hifas septadas | **Duplicata semântica** | `q-derma06-12`, `q-derma07-04` |
| 6 | Onicomicose leve → laca de amorolfina | **Nova** + resumo (8-A.2: o resumo dizia «tratamiento oral» para toda onicomicose) | `q-derma06-15` (c) |
| 7 | Tiña que requer **sempre** tratamento sistêmico = capitis | **Reformulada no lugar** (8-A.1-B; decisão 14): a complementar `q-derma06-01` cobria o mesmo ponto; o ensino antigo («el hongo invade el tallo, la crema no llega») foi para a explicação | `q-derma06-01` (d) |
| 8 | Forma mais comum de candidíase oral = pseudomembranosa | **Nova** | `q-derma07-06` (a) |
| 9 | Raspar o muguet → base eritematosa | **Nova** | `q-derma07-07` (c) |
| 10 | Candidíase oral leve → nistatina suspensão | **Nova** + resumo (nistatina em suspensão ou azol tópico — no IDSA 2016 a 1.ª linha do leve é clotrimazol/miconazol e a nistatina é alternativa; nenhum azol tópico está nas alternativas, então a única defensável segue sendo a nistatina; fluconazol na moderada–grave) | `q-derma07-08` (b) |
| 11 | Vulvovaginite: maioria por *C. albicans* | **Nova** + resumo | `q-derma07-09` (d) |
| 12 | pH vaginal na candidíase | **Nova** + resumo. Alternativas **reconstruídas** (8-A.5): a prova tinha «4.5» e «<4.5» lado a lado (aluno marcou «<4.5»), o que deixava duas defensáveis; a versão do site usa «Normal, en 4,5 o menos» × «por encima de 4,5» (CDC 2021: pH normal ≤ 4,5 na VVC) | `q-derma07-10` (a) |
| 13 | Koplik patognomônica do sarampo | **Nova** (a complementar `q-derma09-05` cobra o **momento** — antes do exantema —, não a associação; mantidas as duas) | `q-derma09-08` (c) |
| 14 | Agente do eritema infeccioso = parvovírus B19 | **Nova** + resumo (o resumo não nomeava o agente) | `q-derma09-09` (a) |
| 15 | Sinal típico = «mejillas abofeteadas» | **Nova** (sinal ≠ agente: quem sabe um pode errar o outro) | `q-derma09-10` (b) |
| 16 | V/F: KOH sempre positivo na reação id (F) | **Duplicata semântica** | `q-derma06-07` |
| 17 | V/F: *T. rubrum* agente mais frequente da tinea pedis (V) | **Duplicata** do item 3 deste lote | `q-derma06-14` |
| 18 | V/F: piedra negra mais comum em zonas tropicais (V) | **Nova** + resumo (parágrafo «Las piedras»: *Piedraia hortae* × *Trichosporon*) | `q-derma06-16` (V) |
| 19 | V/F: candidíase mucocutânea crônica associada a imunodeficiências (V) | **Nova** + resumo (IL-17, APECED, VIH) | `q-derma07-11` (V) |
| 20 | V/F: exantema da rubéola começa nas extremidades (F) | **Nova** (o resumo já ensina «cefalocaudal») | `q-derma09-11` (F) |

- Resumo (8-A.2): Bloque 06 — tabela das tiñas: *T. rubrum* agente mais frequente da pedis; onicomicose: laca (amorolfina 5 % / ciclopirox 8 %) na forma leve sem matriz, oral quando há matriz/> 50 %/várias unhas (e o parágrafo do tratamento geral ajustado); tiña capitis «siempre sistémico»; key-box da regla com a exceção; parágrafo novo «Las piedras». Bloque 07 — muguet «la más frecuente»; vulvovaginite: *C. albicans* × *C. glabrata*, pH normal ≤ 4,5 × VB/trico > 4,5; parágrafo novo «Candidiasis mucocutánea crónica»; tabela do tratamento: nistatina em suspensão no muguet leve. Bloque 04 — tabela dos exantemas: «Eritema infeccioso (*parvovirus B19*)»; Koplik «patognomónicas»; flashcard do eritema infeccioso com o agente.
- Ordem: exame antes de complementares nos três blocos (`ordem.py corrigir`: 0 grupos fora de ordem; `verificar` OK); V/F de exame depois das MCQ de exame.
- Gabaritos das novas/reformuladas: 06-14 b · 06-15 c · 06-01 d · 06-16 V · 07-06 a · 07-07 c · 07-08 b · 07-09 d · 07-10 a · 07-11 V · 09-08 c · 09-09 a · 09-10 b · 09-11 F.
- Revisão por agente separado (09/12 ~10:20 UTC): sem P0; gabaritos, `checkTF` e HTML confirmados. P1 corrigido: «la única tiña en la que el tópico nunca alcanza» exagerava (tiña da barba e granuloma de Majocchi também pedem sistêmico) → resumo e raciocínio da `q-derma06-01` ajustados. P2 corrigidos: alternativas da `q-derma07-10` sem a pista «Normal» e com um distrator baixo («Menor de 3,5»); tabela da candidíase oral separa atrófica aguda (pós-antibiótico) × crônica (prótese); explicação da `q-derma09-10` cita a síndrome «en guante y calcetín» do B19; relatório corrigido sobre o IDSA 2016. Registro consciente: a `q-derma06-01` deixa de cobrar o «por quê» como item; o mecanismo segue na explicação.
- Contagens: `quiz-item` 155 → 168; marcas de exame (MCQ + V/F) 77 → 91 (+13 novas, +1 reformulada); V/F «basada en examen» 9 → 12. Os blocos 04, 06 e 07 não declaram contagem no texto. Ids: nenhum removido (+13). Flashcards: 1 alterada (eritema infeccioso), nenhuma nova.

### Parte 4 · lote 6 (Claude 4, rodada 09/12/2026 ~11:00 UTC) — `Provas Dermato` pp. 16–21

Fonte: `LEITURA_4MB_DERMATO_PROVAS_pag_16-21` (id `1_J6cVwK5Hvo_NlDlRMf2IHvquAz2_Rw-`), OCR do conector. Contém três trechos de provas **já integradas**:

- itens 12–20 da prova do lote 5 (pH vaginal → `q-derma07-10`; Koplik → `q-derma09-08`; parvovírus B19 → `q-derma09-09`; mejillas abofeteadas → `q-derma09-10`; V/F reação id → `q-derma06-07`; *T. rubrum* → `q-derma06-14`; piedra negra → `q-derma06-16`; CMC → `q-derma07-11`; rubéola → `q-derma09-11`);
- outra cópia completa da 1.ª prova parcial da Dra. Janna Martínez, sección B (a mesma do docx e do lote 4: itens 1–20 → `q-derma12`, `q-derma02-02`, `q-derma02-13`, `q-derma02-04`, `q-derma20`, `q-derma22`, `q-derma02-03`, `q-derma02-01`, `q-derma05-06`, `q-derma02-05`, `q-derma04-07`, `q-derma04-11`, `q-derma04-06`, `q-derma05-10`, `q-derma05-11`, `q-derma09`, `q-derma05`, `q-derma01-01`, `q-derma01`, `q-derma03`);
- itens 1–2 da prova do lote 3 (pápula × placa → `q-derma12`; fisura → `q-derma02-15`).

**Resultado: 31/31 duplicatas — nada a inserir, site inalterado.** As respostas marcadas coincidem com os gabaritos do site (nas V/F ilegíveis pelo OCR vale o gabarito da literatura já registrado no lote 5).

### Inventário prévio de `pag_22-55` (para o lote 7)

`LEITURA_4MB_DERMATO_PROVAS_pag_22-55` (id `1c5dc2OmMslYWLrsYsLqNfWdyPA-BR1Ol`, ~68 mil caracteres no OCR). A maior parte são **cópias/gabaritos comentados** das provas já integradas (lotes 1, 3, 4, 5). Trechos **ainda não processados** (candidatos):
- prova com «¿Una pápula se define como…», urticária → habón, poiquilodermia, lesão em diana → eritema multiforme, quiste, transmissão dos piolhos, *Tunga penetrans* (plantas/interdigitais), febre maculosa → doxiciclina, carbúnculo/ántrax (não remover a escara), ectima × impetigo, V/F 15–20 (epiderme, vesícula × pústula, liquenificação, diascopia, pápula, melanócitos);
- «Turma D»: *Epidermophyton* (pele e unhas, não cabelo), dermatófitos zoofílicos/geofílicos mais inflamatórios, cultivo micológico, imunidade inata, andrógenos na acne, corticoide oral na dermatite de contato grave, e outros;
- gabarito comentado com «agente da erisipela = *S. pyogenes*» e forúnculo (mupirocina/cefalexina).
Cada item precisa da auditoria 8-A.1 contra o site antes de entrar (vários já devem estar cobertos).

### Parte 4 · lote 7a (Claude 4, rodada 09/12/2026 ~12:00 UTC) — `pag_22-55`: prova com «diana / *Tunga* / *Rickettsia* / ectima»

Fonte: `LEITURA_4MB_DERMATO_PROVAS_pag_22-55` (id `1c5dc2OmMslYWLrsYsLqNfWdyPA-BR1Ol`), OCR do conector, **lido inteiro** (68 358 caracteres). Mapa do arquivo:
- cópias de provas **já integradas**: itens 3–20 da prova do lote 3; itens 12–20 da prova do lote 5; prova do lote 1 inteira (acne/tiñas/VPH, duas cópias); «Turma A P1 02/2025» comentada (= lote 3); «Turma B P1 02/2025» comentada e «1º PARCIAL DERMATOLOGIA TURMA B» com gabarito (= lote 4) → **duplicatas, nada a inserir**. Divergências de gabarito registradas (a literatura prevalece, §1, e o site já segue a literatura): ántrax cutâneo «amoxicilina» no gabarito da Turma B × ciprofloxacino no site (`q-derma05-11`); V/F 16 (colágeno I), 18 (melanócitos) e 20 (Odland) marcadas «F según gabarito» com o próprio comentário dizendo que são verdadeiras → o site mantém V (`q-derma09`, `q-derma01-01`) e a localização de Odland em `q-derma03`;
- **prova nova** (sem cabeçalho de turma; itens 1–5, 7–9, 13–20 legíveis) → **este lote**;
- «SEMESTRE ANTERIOR» (18 itens abertos com resposta comentada) e «Turma D» (micoses/imunidade/dermatite de contato/acne, itens 1–12, continua em `pag_56`) → **lote 7b**.

| Nº | Tema | Decisão | Destino |
|---|---|---|---|
| 1 | Pápula = sólida, sobreelevada, < 1 cm | **Duplicata semântica** | `q-derma12` |
| 2 | Lesão da urticária = habón | **Duplicata** | `q-derma14` |
| 3 | Poiquilodermia | **Duplicata** | `q-derma20` |
| 4 | Lesão em diana → eritema multiforme | **Reformulada no lugar** (8-A.1-B; decisão 14): a complementar `q-derma25` cobria o mesmo ponto; o caso do herpes labial, as outras formas e a diana atípica foram para a explicação. Distrator «queratosis atípica» (OCR) → «queratosis actínica» | `q-derma25` (b) |
| 5 | Lesão encapsulada com material líquido/semissólido = quiste | **Nova** (nenhuma questão cobrava o quiste como resposta) | `q-derma02-18` (d) |
| 6, 10–12 | — | **Não legíveis** no OCR (o texto salta do 5 ao 7 e do 9 ao 13) — pendentes; procurar em `pag_56`–`58-71` | — |
| 7 | Principal transmissão do piolho da cabeça | **Nova**. A prova marcava «compartir peines o gorras»; a literatura (CDC/AAP) e o resumo dão **contato direto cabeça com cabeça** como principal → alternativa correta reconstruída (8-A.5) e a da prova mantida como distrator, com a explicação citando a versão da prova (§1: literatura prevalece) | `q-derma04-20` (c) |
| 8 | Localização da *Tunga penetrans* | **Nova** (`q-derma04-14` cobra a complicação, não o sítio) | `q-derma04-21` (a) |
| 9 | Antibiótico da febre maculosa por *R. rickettsii* = doxiciclina | **Reformulada no lugar** (8-A.1-B): a complementar `q-derma04-12` (febre botonosa → doxiciclina) cobria o mesmo ponto; o caso da botonosa foi para a explicação | `q-derma04-12` (d) |
| 13 | Por que não retirar a escara do carbunco | **Nova** (`q-derma05-11` cobra o antibiótico; a razão não era cobrada). A prova dizia «diseminar esporas»; a alternativa diz «diseminar la infección» e a explicação cita a versão da prova | `q-derma05-18` (b) |
| 14 | Ectima × impétigo (idosa com insuficiência venosa) | **Nova** | `q-derma05-19` (a) |
| V/F 15 | Epiderme é a camada mais profunda e tem vasos (F) | **Duplicata semântica** | `q-derma01` |
| V/F 16 | Vesículas têm pus e deixam cicatriz (F) | **Duplicata semântica** | `q-derma02-01`, `q-derma02-16` |
| V/F 17 | Liquenificação (V) | **Duplicata** | `q-derma02-03` |
| V/F 18 | Diascopia = pressionar com objeto transparente (V) | **Duplicata semântica** (a de exame `q-derma02-08` exige usar a diascopia; `q-derma15` cobra o fundamento) | `q-derma02-08`, `q-derma15` |
| V/F 19 | Pápula (V) | **Duplicata** | `q-derma12` |
| V/F 20 | Melanócitos na basal produzem melanina (V) | **Duplicata** | `q-derma01-01` |

- Resumo (8-A.2): Bloque 01 — quiste «con contenido líquido o semisólido» na lista das lesões elementares. Bloque 02 — parágrafo das rickettsioses: febre maculosa por *R. rickettsii* (a mais grave; escara costuma faltar; exantema começa em punhos e tornozelos) e **correção científica**: a doxiciclina na suspeita de rickettsiose se dá **em qualquer idade** (CDC/AAP; curso curto não mancha os dentes), saindo a frase «las excepciones clásicas son la embarazada y el niño menor de 8 años»; a contraindicação das tetraciclinas < 8 anos no uso prolongado (Bloque 08, acne) segue igual. Tabela das três parasitoses: tungíase «plantas, espacios interdigitales y zona periungueal». Bloque 03 — carbunco: a escara não se retira porque manipular não acelera a cura e pode disseminar a infecção.
- Revisão por agente separado (09/12 ~12:20 UTC): sem P0 nem P1; gabaritos, coerência com o Bloque 08 e `q-derma08-10`, contagem 32 = 10 + 22, HTML e ids das duplicatas confirmados. P2 aplicados: tiradas da página do aluno as menções à «versión de la prueba» (`q-derma04-20`, `q-derma05-18`; ficam só neste relatório); «el carbunco se trata siempre con antibiótico»; salto da tunga «unos 20 cm como mucho»; diana atípica plana × elevada na `q-derma25`; contatos de cama na pediculose.
- Ordem: `ordem.py corrigir` subiu `q-derma25` e `q-derma04-12` (agora de exame) para os grupos de exame; `verificar` OK (só a ordem mudou).
- Contagens: `quiz-item` 168 → 173; «Basada en preguntas de examen» (tag `oficial`, inclui V/F) 91 → 98 (+5 novas, +2 reformuladas). Grupo «El lenguaje de las lesiones» declarado «31: 11 + 20» → «32: 10 + 22» (conferido por script). Os blocos 02 e 03 não declaram contagem. Ids: nenhum removido (+5: `q-derma02-18`, `q-derma04-20`, `q-derma04-21`, `q-derma05-18`, `q-derma05-19`). Flashcards inalteradas.

### Parte 4 · lote 7b (Claude 4, rodada 09/12/2026 ~13:00 UTC) — «Turma D» (`pag_22-55` fim + `pag_56`)

Fontes: `LEITURA_4MB_DERMATO_PROVAS_pag_22-55` (id `1c5dc2OmMslYWLrsYsLqNfWdyPA-BR1Ol`, itens 1–12 da «Turma D», com justificativas) e `LEITURA_4MB_DERMATO_PROVAS_pag_56-56` (id `1OGA-i9R10FuWQxxBijMLmThUS9QQQXal`, justificativa do 12 e itens 13–17), OCR do conector, **lidos inteiros**. Gabaritos determináveis pelas justificativas do próprio documento; todos conferidos com a literatura (sem divergência).

| Nº | Tema | Decisão | Destino |
|---|---|---|---|
| 1 | Gênero que afeta pele e unhas, não pelo = *Epidermophyton* | **Nova** | `q-derma06-17` (c) |
| 2 | Maior inflamação = zoofílicos (e geofílicos) | **Nova**; alternativas reconstruídas (8-A.5) | `q-derma06-18` (d) |
| 3 | Para que serve o KOH (ver hifas) | **Duplicata semântica** | `q-derma06-02`, `q-derma33`, `q-derma06-11` |
| 4 | Tiña do couro cabeludo = tinea capitis | **Duplicata** (trivial; coberta por `q-derma06-06`, `q-derma06-01`) | — |
| 5 | Fatores ambientais das dermatofitoses | **Nova** (reordenada: correta em a) | `q-derma06-19` (a) |
| 6 | Para que serve o cultivo (identificar a espécie) | **Duplicata semântica** (`q-derma06-11` confirma com KOH + cultivo; `q-derma06-13` usa o cultivo que identifica *T. rubrum*) | — |
| 7 | Imunidade inata: rápida, sem exposição prévia | **Nova** + resumo (8-A.2: o resumo não ensinava inata × adaptativa) | `q-derma01-02` (c) |
| 8 | Barreira física da inata = pele e mucosas | **Nova** (reordenada: correta em a) | `q-derma01-03` (a) |
| 9 | DCA = hipersensibilidade tipo IV | **Duplicata semântica** | `q-derma10-01` |
| 10 | DCI = dano direto, sem sensibilização | **Reformulada no lugar** (8-A.1-B; decisão 14): a complementar V/F `q-derma10-05` cobria o mesmo ponto → vira a MCQ da prova; alternativa d) («vesículas e prurido», que não é mecanismo) trocada por IgE/tipo I | `q-derma10-05` (a) |
| 11 | Medida-chave na dermatite de contato = retirar o agente | **Nova** + resumo (pilar geral, corticoide oral só em quadro extenso/grave, sem dose); distrator «laca de ciclopirox» trocado por «corticoide oral em todos os casos» | `q-derma10-10` (c) |
| 12 | Andrógenos no acne | **Duplicata semântica** (`q-derma08-14` 5-alfa-redutase → sebo; `q-derma08-11` antiandrógeno) | — |
| 13 | Acne leve → tópico (peróxido ± retinoide) | **Duplicata** | `q-derma08-08` |
| 14 | Acne conglobata | **Nova** + resumo (nódulos/quistes/abscessos por fístulas, cicatrizes) | `q-derma08-16` (d) |
| 15 | Indicação da isotretinoína | **Nova** + resumo (conglobata e fulminans; fulminans começa com corticoide oral); distrator «profilaxia de pediculose» trocado por «acne comedoniano leve» | `q-derma08-17` (a) |
| 16 | Efeito adverso mais frequente da isotretinoína = xerose | **Duplicata exata** | `q-derma08-12` |
| V/F 17 | Luz de Wood serve para todas as tiñas (F) | **Reformulada no lugar** (8-A.1-B): a complementar `q-derma33` (Wood negativo → KOH) cobria o mesmo ponto → vira a V/F da prova; o caso e a tiña incógnito ficam na explicação | `q-derma33` (F) |

- Resumo (8-A.2): Bloque 01 — parágrafo «La piel también es un órgano de defensa» (inata × adaptativa, barreiras físicas, defensinas, neutrófilos/macrófagos, Langerhans como ponte). Bloque 06 — novo quadro «Los tres géneros: qué invade cada uno y de dónde viene» (piel/pelo/unha por gênero; antropofílico × zoofílico × geofílico; fatores que favorecem). Bloque 05 — pilar comum do tratamento da dermatite de contato (identificar e retirar o agente). Bloque 08 — conglobata detalhado + indicação da isotretinoína nas formas graves.
- Revisão por agente separado (09/12 ~13:15 UTC): sem P0; 2 P1 de pista por comprimento (8-A.6-C) aplicados — alternativas de `q-derma06-19` e `q-derma08-17` equilibradas; P2 aplicados: Wood «sobre todo» *Microsporum*, linha de *Trichophyton* no quadro, sequências de letras quebradas (`q-derma06-18` → d, `q-derma10-05` → a), distrator absoluto de `q-derma10-10` suavizado.
- Ordem: `ordem.py corrigir` subiu `q-derma10-05` e `q-derma33` (agora de exame); `verificar` OK (só a ordem mudou).
- Contagens: `quiz-item` 173 → 181; tag `oficial` 98 → 108 (+8 novas, +2 reformuladas). Declaradas: «La piel por dentro» 12 (7 + 5) → 14 (7 + 7); «Confirmar y tratar» 10 (9 + 1) → 10 (8 + 2) — conferido por script. Ids: nenhum removido (+8). Flashcards inalteradas.
- «SEMESTRE ANTERIOR» (18 itens abertos de `pag_22-55`) → **lote 7c** (inventário prévio: a maioria são duplicatas — hidradenite, LCL, vesícula, piolho, *Sarcoptes*, larva migrans, escabiose, erisipela/celulite, leishmaniose mucocutânea; candidatos: ordem dos estratos, queratinócito como célula mais abundante, tungíase pelo ponto negro, reinfestação/fômites na escabiose, agente da erisipela, tratamento do furúnculo, petéquias; `q-derma04-04` pode virar a canônica de exame do diagnóstico da LCL).

### Parte 4 · lote 7c (Claude 4, rodada 09/12/2026 ~14:00 UTC) — «SEMESTRE ANTERIOR» (`pag_22-55`)

Fonte: `LEITURA_4MB_DERMATO_PROVAS_pag_22-55` (id `1c5dc2OmMslYWLrsYsLqNfWdyPA-BR1Ol`), OCR do conector, trecho «SEMESTRE ANTERIOR» **lido inteiro** (18 itens abertos com resposta comentada). Prova real (decisão 7 + regra Gabriel). Itens abertos → MCQ/V/F «de examen» pelo precedente da #1036; alternativas reconstruídas (8-A.5), resposta = a da prova conferida com a literatura.

| Nº | Tema | Decisão | Destino |
|---|---|---|---|
| 1 | Nódulos axilares + cicatriz → hidradenite | **Duplicata semântica** | `q-derma05-04`, `q-derma05-07` |
| 2 | Pápula → úlcera após picadas em zona de bosque → LCL | **Reformulada no lugar** (8-A.1-B; decisão 14): a complementar `q-derma04-04` cobria o mesmo ponto → vira a versão da prova (correta a → c) + resumo (8-A.2: pápula → úlcera em «volcán» na tabela) | `q-derma04-04` (c) |
| 3 | Ordem dos estratos da epiderme | **Nova** | `q-derma01-04` (b) |
| 4 | Vesícula ≤ 0,5 cm | **Duplicata** | `q-derma02-01` |
| 5 | Pontos vermelhos por extravasamento de hemácias (rickettsiose) = petéquias | **Nova** (`q-derma02-08` cobra equimose; `q-derma17` púrpura palpável) + resumo «(1 a 2 mm)» | `q-derma02-19` (c) |
| 6 | Célula mais abundante = queratinócito | **Nova** | `q-derma01-05` (d) |
| 7 | Agente da pediculose | **Duplicata semântica** (trivial; `q-derma04-18`, `q-derma04-20`) | — |
| 8 | Onde age o *Sarcoptes* (estrato córneo) | **Duplicata semântica** | `q-derma22` (+ explicação de `q-derma04-01`) |
| 9, 11 | Lesão serpiginosa pruriginosa (pós-praia) = larva migrans | **Duplicata** | `q-derma04-16` |
| 10 | Prurido noturno + colega de quarto = escabiose | **Duplicata** | `q-derma04-10` |
| 12 | Corte na perna, febre, dor sem abscesso → celulite ou erisipela | **Duplicata** (a própria prova diz «necesita más datos») | `q-derma05-14`, `q-derma05-01` |
| 13 | Pápula/nódulo com ponto negro central = tungíase | **Nova** (`q-derma04-21` cobra o sítio, não o diagnóstico) | `q-derma04-22` (b) |
| 14 | Ivermectina 1.ª linha na escabiose (F) | **Duplicata semântica** | `q-derma04-19` |
| 15 | Evitar reinfestação (fômites) | **Nova** | `q-derma04-23` (d) |
| 16 | Leishmaniose mucocutânea | **Duplicata** | `q-derma04-17` |
| 17 | Agente da erisipela = *S. pyogenes* | **Nova** (só aparecia em explicações/tabela) | `q-derma05-20` (c) |
| 18 | Furúnculo: ivermectina 1.ª linha (F) | **Nova** V/F + resumo (8-A.2: parágrafo «Cómo se trata el forúnculo», IDSA 2014). Divergência: o comentário da prova dá mupirocina tópica como 1.ª linha do furúnculo leve; a literatura (IDSA) dá calor local/drenagem ± antibiótico oral → **literatura prevalece** (§1); o site diz que a mupirocina «como único tratamiento» não alcança | `q-derma05-21` (F) |

- Revisão por agente separado (09/12 ~14:10 UTC): sem P0; 2 P1 aplicados — resumo da LCL ganhou pápula → úlcera em «volcán» (8-A.2), e tirado do parágrafo do furúnculo o aparte «no con antiparasitarios» (pista da V/F). P2 aplicados: distrator b de `q-derma04-23` alongado (pista de comprimento), dica de prova trocada por conteúdo em `q-derma01-05`, «(1 a 2 mm)» nas petéquias, mupirocina suavizada para «como único tratamiento». Pendente de conferência: se o slide da cátedra lista mupirocina no furúnculo leve.
- Ordem: `ordem.py corrigir` subiu `q-derma04-04` (agora de exame); `verificar` OK.
- Contagens: `quiz-item` 181 → 188; tag `oficial` 108 → 116 (+7 novas, +1 reformulada). Declaradas: «La piel por dentro» 14 (7 + 7) → 16 (7 + 9); «El lenguaje de las lesiones» 32 (10 + 22) → 33 (10 + 23) — conferido por script. Ids: nenhum removido (+7). Flashcards inalteradas.

### Parte 4 · lote 8a (Claude 4, rodada 09/12/2026 ~15:00 UTC) — `pag_57` + `pag_58-71` (primeira metade)

Fontes: `LEITURA_4MB_DERMATO_PROVAS_pag_57-57` (id `1IgjlPJ9Rmr2qMKo5DoJ2i42EfxQxLlUy`) e `LEITURA_4MB_DERMATO_PROVAS_pag_58-71` (id `1dhIo63Bo2IdVkrzoLLrRT5fIh2ED7vYX`), OCR do conector, **lidos inteiros**. Prova real (decisão 7 + regra Gabriel). Gabaritos pelas justificativas do próprio documento, conferidos com a literatura (Fitzpatrick; sem divergência).

Mapa de `pag_58-71`: (A) «Semestre passado» 1–10 com justificativas (começa no fim de `pag_57`); (B) «Casos clínicos dados no repasse» 01–06; (C) a prova de 20 itens do lote 5, **duas cópias**; (D) prova de 30 MCQ + 10 abertas + 10 casos clínicos; (E) prova de 25 itens de piodermites/parasitoses. **Este lote: `pag_57` + (A) + (B) + (C).** (D) e (E) → lote 8b/8c.

| Fonte / Nº | Tema | Decisão | Destino |
|---|---|---|---|
| Turma D 18 (V/F) | Onicomicose só tópica (F) | **Duplicata semântica** | `q-derma06-15` (+ resumo: leve → laca, matriz → oral) |
| Turma D 19 (V/F) | Cultivo micológico para diagnóstico (V) | **Duplicata semântica** (= item 6 da Turma D, lote 7b) | `q-derma06-11`, `q-derma06-13` |
| Turma D 20 (V/F) | Itraconazol em casos extensos (V) | **Duplicata semântica** (regra «extensa/recorrente → oral», `q-derma06-13`; resumo já ensina itraconazol como alternativa) | `q-derma06-13` |
| Turma D 21 (V/F) | Tiña corporis afeta mucosa (F) | **Nova** + resumo (cláusula: a tiña não toma as mucosas) | `q-derma06-21` (F) |
| (A) 1–7, (A) 8–10 V/F | DCA tipo IV, níquel, *T. rubrum*, capitis, KOH, amorolfina, capitis sistêmica, reação id, *T. rubrum*, piedra negra | **Duplicatas** (mesma prova do lote 5) | `q-derma10-01`, `q-derma06-14`, `q-derma06-06`, `q-derma06-12`, `q-derma06-15`, `q-derma06-01`, `q-derma06-07`, `q-derma06-16` |
| (B) Caso 01 | Rinofima (rosácea fimatosa, varão) | **Duplicata** | `q-derma08-06` |
| (B) Caso 02 | DCA por tintura de cabelo | **Duplicata** (lote parte 3, PPD) | `q-derma10-01` e a de tinturas da parte 3 |
| (B) Caso 03 | Querión (criança, supura, alopecia, falha do antibiótico tópico) | **Reformulada no lugar** (8-A.1-B; decisão 14): a complementar `q-derma06-03` (não drenar) cobria o mesmo raciocínio → vira o caso da prova; o «não drenar» fica na explicação e no resumo | `q-derma06-03` (b) |
| (B) Caso 04 | Tiña da barba inflamatória (agricultor, gado) | **Nova** + resumo (8-A.2: parágrafo «La tiña de la barba»; antes só havia menção de passagem) | `q-derma06-20` (c) |
| (B) Caso 05 | Onicomicose DLSO em diabético, falha de ciclopirox → oral | **Duplicata semântica** | `q-derma06-11`, `q-derma06-15` |
| (B) Caso 06 | Eczema numular | **Duplicata** | `q-derma10-07` |
| (C) 2 × 20 itens | Prova do lote 5 | **Duplicatas** (40/40) | ver tabela do lote 5 |

- Resumo (8-A.2), Bloque 06: «Desde cero» ganha «la tiña no toma las mucosas»; tiña capitis ganha «el querión no se drena ni se incide»; parágrafo novo «La tiña de la barba» (zoofílicos do gado, forma inflamatória, sicose como diferencial, KOH/cultivo do pelo, tratamento oral).
- Revisão por agente separado (09/12 ~15:15 UTC): sem P0; gabaritos, `checkTF` e HTML confirmados. 3 P1 aplicados: «não drenar» ensinado no resumo; pistas nas alternativas (8-A.6-C) — opções de `q-derma06-03` e `q-derma06-20` igualadas em comprimento, sem «sin drenar» nem «zoofílico» na correta; «mucosas sem capa córnea» corrigido (gengiva/palato são queratinizados). P2 aplicados: localizações com nome próprio, «el pelo se arranca con facilidad», SAMR na explicação da b, «sobre todo» em vez de «casi siempre».
- Ordem: `ordem.py corrigir` subiu `q-derma06-03` (agora de exame); `verificar` OK.
- Contagens: `quiz-item` 188 → 190; tag `oficial` 116 → 119 (+2 novas, +1 reformulada). Bloque 06 não declara contagem no texto. Ids: nenhum removido (+2). Flashcards inalteradas.

### Parte 4 · lote 8b (Claude 4, rodada 09/12/2026 ~16:00 UTC) — `pag_58-71` parte (D), seção I (30 MCQ)

Fonte: `LEITURA_4MB_DERMATO_PROVAS_pag_58-71` (id `1dhIo63Bo2IdVkrzoLLrRT5fIh2ED7vYX`), OCR do conector, **lido inteiro**. Prova real (decisão 7 + regra Gabriel). A seção I da prova (D) não traz gabarito: resposta determinada pela literatura (Fitzpatrick; IDSA 2016 candidíase; CDC 2021 CVV) e, quando existe, pelas respostas das seções II/III da mesma prova. **Escopo deste lote: só a seção I (30 MCQ)**; as seções II (10 abertas) e III (10 casos) ficam para o lote 8c, para não inchar o lote.

| Nº (D-I) | Tema | Decisão | Destino |
|---|---|---|---|
| 1 | Agente da escabiose | **Duplicata semântica** (trivial) | `q-derma04-10`, `q-derma22` |
| 2 | DCA = tipo IV | **Duplicata** | `q-derma10-01`, `q-derma10-05` |
| 3 | Candidíase oral leve → nistatina | **Duplicata** | `q-derma07-08` |
| 4 | Leser-Trélat → adenocarcinoma visceral | **Duplicata** | `q-derma11-02` |
| 5 | NÃO é critério de benignidade (invasão) | **Nova** + resumo (8-A.2: «Qué hace benigno a un tumor», Bloque 09) | `q-derma11-07` (c) |
| 6 | DLSO → *T. rubrum* | **Duplicata semântica** | `q-derma06-10`, `q-derma06-14` |
| 7 | Impetigo = epiderme | **Duplicata semântica** | `q-derma05-19` + resumo |
| 8 | Prova mais sensível p/ herpes = PCR (+ caso III-9, herpes labial) | **Nova** + resumo (diagnóstico do herpes: PCR, Tzanck, cultivo viral; aciclovir/valaciclovir) | `q-derma09-12` (b) |
| 9 | Imunidade inata primeiro | **Duplicata** | `q-derma01-02` |
| 10 | Koplik | **Duplicata** | `q-derma09-08` |
| 11 | Lesão da tiña corporis | **Duplicata** | `q-derma06-12` |
| 12, 13, 28 | Sarna costrosa: mais contagiosa, ivermectina + permetrina, caso | **Duplicatas** | `q-derma04-02`, `q-derma04-07`, `q-derma04-13` |
| 14 | DA: prurido intenso + xerose | **Nova** (nenhuma questão cobrava; resumo já ensina) | `q-derma10-11` (c) |
| 15 | Patch test confirma DCA | **Duplicata** | `q-derma10-01`, `q-derma10-08` |
| 16 + 27 | Lipoma: tumor mesenquimal; caso nódulo mole e móvel | **Nova** (uma questão para os dois itens) + resumo («tumor mesenquimal» na tabela) | `q-derma11-06` (b) |
| 17 | NÃO típico do sarampo (hiperqueratose) | **Nova** + resumo (pródromo com tos, coriza, conjuntivite; isolamento, notificação, vitamina A) | `q-derma09-13` (d) |
| 18 | Onicomicose branca superficial → superfície da lâmina | **Nova** + resumo | `q-derma06-22` (c) |
| 19 | Causa mais frequente de DCI (detergentes, solventes) | **Nova** + resumo | `q-derma10-12` (b) |
| 20 | Impetigo bolhoso: bolhas flácidas + toxinas esfoliativas | **Reformulada no lugar** (8-A.1-B; decisão 14): a complementar `q-derma05-08` cobria o mesmo ponto → vira a versão da prova; o caso do lactente fica na explicação | `q-derma05-08` (b) |
| 21, 23 | Impetigo não bolhoso; tiña corporis por *T. rubrum* | **Duplicatas** | `q-derma05-13`; `q-derma06-12`, `q-derma06-14` |
| 22 | Escabiose (casal, prurido noturno) | **Duplicata** | `q-derma04-01`, `q-derma04-10` |
| 24 | Queratose seborreica | **Duplicata semântica** | `q-derma11-02` + resumo |
| 25 | Candidíase pseudomembranosa | **Duplicata** | `q-derma07-06`, `q-derma07-07` |
| 26 | Tiña capitis por *Microsporum* (gato) | **Duplicata** | `q-derma06-06` |
| 29 | CVV na gestante → clotrimazol vaginal | **Nova** + resumo (azol tópico vaginal 7 dias; evitar fluconazol oral) | `q-derma07-12` (b) |
| 30 | VIH + placas + ardor ao engolir → fluconazol oral | **Nova** + resumo («esofágicas (14 a 21 días)») | `q-derma07-13` (a) |

- Revisão por agente separado (09/12 ~16:10 UTC): sem P0. 2 P1 aplicados — `q-derma09-12`: o enunciado dizia «detectar el virus» e os distratores eram ferramentas de fungo (eliminação trivial) → enunciado neutro e distratores de virologia (Tzanck, cultivo viral, KOH); `q-derma10-12`: distratores se autoexcluíam («tras una sensibilización») → alternativas curtas e paralelas, correta passa a b (quebra também o padrão c-a-c-a). P2 aplicados: `q-derma06-22` sem eco «superficie», `q-derma10-11` distrator d → psoríase e «la filagrina suele faltar o funcionar mal», `q-derma07-13` sem absoluto e duração 14–21 d na tabela do resumo, valaciclovir na explicação, lipoma «tumor mesenquimal» na alternativa, ectima tirado da explicação de `q-derma05-08`. Gerente: letras de `q-derma11-06`, `q-derma11-07` e `q-derma07-13` reordenadas (8-A.7) para quebrar «d-a-d-a» e «c-c-c».
- Ordem: `ordem.py corrigir` subiu `q-derma05-08` (agora de exame); `verificar` OK.
- Contagens: `quiz-item` 190 → 199; tag `oficial` 119 → 129 (+9 novas, +1 reformulada). Blocos 03–09 não declaram contagem no texto. Ids: nenhum removido (+9). Flashcards inalteradas. Dermatología não tem banco geral de questões.

### Parte 4 · lote 8c (Claude 4, rodada 10/12/2026 ~11:00 UTC) — `pag_58-71` parte (D), seções II (10 abertas) e III (10 casos)

Fonte: `LEITURA_4MB_DERMATO_PROVAS_pag_58-71` (id `1dhIo63Bo2IdVkrzoLLrRT5fIh2ED7vYX`), OCR do conector, **lido inteiro**. Prova real (decisão 7 + regra Gabriel). Itens abertos com a resposta da própria prova → MCQ «de examen» pelo precedente da #1036; alternativas reconstruídas (8-A.5), resposta = a da prova conferida com a literatura (Fitzpatrick/Bolognia; IDSA 2016; OMS/CDC sarampo; AAD). Sem divergência cátedra × literatura.

| Nº (D) | Tema | Decisão | Destino |
|---|---|---|---|
| II-1 | Diferenças DCI × DCA | **Duplicata semântica** | `q-derma10-05`, `q-derma10-01`, `q-derma10-12` |
| II-2 | Mecanismo da permetrina (canais de sódio, neurotóxico) | **Nova** + resumo (8-A.2: «Cómo mata al ácaro», Bloque 02) | `q-derma04-24` (a) |
| II-3 | Reação id: o que é e como se trata | **Duplicata** | `q-derma06-07` |
| II-4 | Fases da DA (aguda/subaguda/crônica-liquenificação) | **Duplicata semântica** (resumo já ensina na tabela por idade) | `q-derma10-06`, `q-derma02-03`, `q-derma10-02` |
| II-5 | Papel do patch test | **Duplicata** | `q-derma10-01`, `q-derma10-08` |
| II-6 | Dermatoscopia do nevo displásico | **Nova** + resumo (parágrafo de dermatoscopia nevo comum × displásico). A prova cita «zonas de regresión»; o resumo usa «áreas claras sin pigmento» (estruturas de regressão sugerem mais melanoma) | `q-derma11-08` (a) |
| II-7 | Classificação dos nevos melanocíticos | **Reformulada no lugar** (8-A.1-B; decisão 14): a complementar `q-derma11-04` (nevo plano = de unión) cobria o mesmo ponto → vira a versão da prova; o raciocínio antigo fica no 🩺 | `q-derma11-04` (d) |
| II-8 | Patogenia do impetigo não bolhoso | **Duplicata semântica** | `q-derma05-12`, `q-derma05-13`, `q-derma05-17` |
| II-9 | Diagnóstico da onicomicose | **Duplicata** | `q-derma06-11` |
| II-10 | Prevenção das micoses cutâneas | **Duplicata semântica** (fatores ambientais) | `q-derma06-19` |
| III-1 | Impetigo não bolhoso: dx + mupirocina | **Duplicata** | `q-derma05-13` |
| III-2 | Tiña corporis por *T. rubrum* | **Duplicata** | `q-derma06-12` |
| III-3 | Sarna costrosa: ivermectina + permetrina | **Duplicata** | `q-derma04-07` |
| III-4 | Sarampo: medidas (isolamento, vitamina A, evitar aspirina) | **Nova** + resumo (isolamento até 4 dias após o exantema; paracetamol, sem aspirina — Reye) | `q-derma09-14` (c) |
| III-5 | Múltiplos nevos + mãe com melanoma: ABCDE + dermatoscopia + controle | **Nova** (nenhuma questão cobrava as letras do ABCDE) + resumo (seguimento do paciente de alto risco, 6–12 meses) | `q-derma13-07` (c) |
| III-6 | Candidíase oral recorrente: fatores e tratamento | **Nova** (`q-derma07-02` cobra o adulto sem causa) + resumo (higiene da prótese na tabela) | `q-derma07-14` (d) |
| III-7 | Furúnculos recorrentes axilares | **Duplicata semântica** | `q-derma05-10` |
| III-8 | Tiña capitis por *M. canis* | **Duplicata** | `q-derma06-06` |
| III-9 | Herpes labial: PCR, aciclovir | **Duplicata** | `q-derma09-12` |
| III-10 | DCA ao níquel + patch test | **Duplicata** | `q-derma10-01` |

- Codex (#1119, 10/12 12:05): 1 P1 aplicado — `q-derma09-14` ganhou distratores concorrentes (b: tudo certo menos aspirina; d: vitamina A só no desnutrido); resumo: «vitamina A a todo niño».
- Revisão por agente separado (10/12 ~11:10 UTC): sem P0. 2 P1 aplicados — `q-derma07-14`: o enunciado não dizia a gravidade (fluconazol ficava defensável) → «pocas placas… sin dolor al tragar», «sin enjuagarse la boca», «duerme con la prótesis»; `q-derma11-04` e **resumo** (erro antigo): «los nevos suben» estava invertido → «los nidos bajan hacia la dermis mientras la lesión se eleva». P2 aplicados: permetrina «desde los 2 meses», «canales de cloro dependientes de glutamato» no resumo, distrator d → acetilcolinesterasa (organofosforados), 🩺 sem «una sola noche»; sarampo «¿Qué conducta corresponde?»; `q-derma11-04` sem convergência de alternativas (só d diz «elevada… clara» com nidos certos; b/c com aspecto plausível e nidos errados); `q-derma13-07` distrator b mais próximo (extirpação preventiva).
- Ordem: `ordem.py corrigir` subiu `q-derma11-04` (agora de exame); `verificar` OK; relatório: 0 fora de ordem.
- Contagens: `quiz-item` 199 → 204; tag `oficial` 129 → 135 (+5 novas, +1 reformulada). Blocos 02–09 não declaram contagem no texto (as declaradas são do Bloque 01, inalteradas). Ids: nenhum removido (+5). Flashcards inalteradas. Dermatología não tem banco geral. Todas as questões dentro de `quiz-section` (0 fora). HTML balanceado.

### Parte 4 · lote 8d (Claude 4, rodada 10/12/2026 ~13:00 UTC) — `pag_58-71` parte (E): prova de 25 itens (piodermites/parasitoses)

Fonte: `LEITURA_4MB_DERMATO_PROVAS_pag_58-71` (id `1dhIo63Bo2IdVkrzoLLrRT5fIh2ED7vYX`), OCR do conector, **lido inteiro**. Prova real (decisão 7 + regra Gabriel). A prova (E) não traz gabarito, exceto os V/F 16–20 marcados; resposta determinada pela cátedra quando o resumo a ensina e pela literatura (IDSA 2014 SSTI; Fitzpatrick/Bolognia; CDC tungíase). Sem divergência cátedra × literatura.

| Nº (E) | Tema | Decisão | Destino |
|---|---|---|---|
| 1 | Agente da foliculite superficial = *S. aureus* | **Nova** (resumo já ensina: «el germen habitual de los tres escalones») | `q-derma05-22` (d) |
| 2 | Celulite não complicada → cefalexina/clindamicina | **Nova**; alternativas reconstruídas (8-A.5/8-A.6; as da prova eram triviais: aciclovir, miconazol, cetoconazol) | `q-derma05-23` (a) |
| 3, 12 | Hidradenite: abscessos profundos em áreas apócrinas; axilas e virilhas | **Duplicata semântica** | `q-derma05-04`, `q-derma05-07`, flashcard «Dónde aparece la hidradenitis» |
| 4 | Caso de celulite (panturrilha, sem flutuação, afebril) | **Reformulada no lugar** (8-A.1-B; decisão 14): a complementar `q-derma05-01` (erisipela × celulite pelo borde) cobria o mesmo ponto → vira a versão da prova. **A resposta muda de erisipela para celulite** (o raciocínio — borde e profundidade — é o mesmo; o caso de erisipela continua cobrado por `q-derma05-14`). «Bordes difusos» acrescentado ao enunciado (o OCR não traz o borde; objetivo avaliativo determinável). Distrator TVP no lugar de ectima | `q-derma05-01` (a) |
| 5 | Erisipela: febre alta + bordes nítidos | **Duplicata** | `q-derma05-14`, `q-derma05-20` |
| 6 | «Ántrax (carbúnculo)» → placa dolorosa com vários orifícios | **Nova**; enunciado desambiguado («ántrax estafilocócico»), escara negra do carbunco como distrator | `q-derma05-24` (c) |
| 7 | Complicação sistêmica da celulite grave = sepse | **Nova** + resumo (8-A.2: bacteriemia/sepse, abscesso, fasciíte necrotizante) | `q-derma05-25` (b) |
| 8, 14 | Larva migrans: *A. braziliense*; lesão linear serpiginosa | **Duplicatas** | `q-derma04-16` |
| 9 | Permetrina 5 % = 1.ª linha tópica | **Duplicata** | `q-derma04-19`, `q-derma04-23` |
| 10, 21 | Caso de tungíase (planta, calcanhar) | **Duplicatas** | `q-derma04-22` |
| 11, 22, 25 | Miíase furunculoide / *Dermatobia hominis* | **Duplicatas** | `q-derma04-15` |
| 13 | Escabiose: prurido noturno | **Duplicata** | `q-derma04-10`, `q-derma04-01` |
| 15 + V/F 20 | Foliculite do jacuzzi → *Pseudomonas*; águas contaminadas | **Reformulada no lugar** (8-A.1-B): a complementar `q-derma05-09` vira a versão da prova (mulher, coxas, jacuzzi público) | `q-derma05-09` (c) |
| V/F 16 + 24 | Tunga é pulga, não ácaro (F); tratamento da tungíase subungueal | **Nova** (uma questão para os dois itens; `q-derma04-22` cobra o diagnóstico, `q-derma04-14` a complicação) | `q-derma04-25` (c) |
| V/F 17 | Sarna crostosa no imunocomprometido (V) | **Duplicata** | `q-derma04-07`, `q-derma04-13` |
| V/F 18 | Carbunco: úlcera com escara negra indolor (V) | **Duplicata** | `q-derma05-05`, `q-derma05-11`, `q-derma05-18` |
| V/F 19 | Celulite só na epiderme (F) | **Duplicata semântica** | `q-derma05-01` (reformulada) + flashcard «profundidad» |
| 23 | Impetigo crostoso perioral | **Duplicata** | `q-derma05-13` |

- Itens 6 e 10–12 da prova do lote 7a: **não estão em (E)** (é outra prova) → continuam pendentes por OCR ilegível.
- Revisão por agente separado (10/12 ~13:10 UTC): sem P0. 2 P1 aplicados — `q-derma05-24`: o enunciado definia ántrax como «varios folículos vecinos» (entregava a c) → enunciado neutro «ántrax estafilocócico (por *S. aureus*)»; `q-derma05-23`: alternativa correta mais longa e eco do resumo + «sin pus ni colección» eliminava o drenagem → alternativas curtas e paralelas, enunciado «sin fluctuación ni pus». P2 aplicados: TVP como distrator em `q-derma05-01`; em `q-derma05-09` a c deixou de ecoar «agua» («bacilo gramnegativo»); «muslos» no resumo do jacuzzi; explicação do ántrax sem expor a terminologia da cátedra. P2 **não** aplicado (fora do escopo, anterior): resumo diz 7–10 dias de antibiótico na celulite; IDSA 2014 recomenda 5 dias, prolongando se não melhora → anotado para a revisão geral.
- Codex (#1122, 10/12 ~13:20): 1 P1 aplicado — explicação da alternativa d de `q-derma05-01` dizia que a TVP «no da una placa roja y caliente» (critério de exclusão incorreto: a TVP pode dar eritema e calor) → agora explica probabilidade clínica + Doppler. Guard: aviso «gabarito-alterado» em `q-derma05-01` (b→a) = reformulação pela decisão 14 de José (8-A.1-B), mesmo precedente da #1050.
- Ordem: `ordem.py corrigir` subiu `q-derma05-01` e `q-derma05-09` (agora de exame); `verificar` OK; relatório: 0 fora de ordem.
- Contagens: `quiz-item` 204 → 209; tag `oficial` 135 → 142 (+5 novas, +2 reformuladas). Blocos 02–03 não declaram contagem no texto. Ids: nenhum removido (+5: `q-derma05-22`…`25`, `q-derma04-25`). Flashcards inalteradas. Dermatología não tem banco geral. 0 questões fora de `quiz-section`; HTML balanceado.

### Pendências
- **Parte 4 concluída** (lotes 1–8d; `pag_01-71` inteiro). Próximo em Dermatología: enxugar complementares (b02/b04/b05/b06/b08).
- Itens 6 e 10–12 da prova do lote 7a: ilegíveis no OCR, não reaparecem em outra cópia.
- Celulite: duração do antibiótico (7–10 d no resumo × 5 d IDSA 2014) — revisar com o slide da cátedra.

<!-- pendências anteriores -->
### Pendências (até o lote 8c)
- **Parte 4 · lotes 8b e 8c feitos (prova D completa).** Próximo: lote 8d = (E) prova de 25 itens (piodermites/parasitoses). Itens 6 e 10–12 da prova do lote 7a: não apareceram em (A)–(D-I) — conferir em (E).
- **Lote 3, item 16 (flora *Proteus*/*Pseudomonas*):** pendente até haver o slide da cátedra sobre flora cutânea.
