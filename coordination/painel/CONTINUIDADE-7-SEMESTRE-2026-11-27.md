# Continuidade do 7.º semestre · 27/11/2026 · Claude 1 (atualizado em 1/12; o restante é histórico datado)

> ## ESTADO ATUAL (1/12/2026, `main` `aa7b3ad0`) — leia primeiro; o que vem abaixo é **histórico datado**
> - **Mescladas na `main`:** #682 (Neurología: 13 infográficos + correção clínica de PL/HSA/EM; **4 âncoras de grifo sem referência autorizadas pelo proprietário, registros preservados**; 6 de 10 ancoram), #726 (Oftalmología), #729 (Ortopedia), #742 (Anestesiología), #788 (Toxicología, integração final), #786 (AP II Práctica) e **#731 (Nova Era de Neurología)**.
> - **Nova Era:** `CANDIDATAS` em `rm-pilot.js` na `main` = **26 de 26** matérias elegíveis (Neurología incluída; versão `2026112601` alinhada com o `index.html`). **Nada ativado:** prévia só do proprietário, matéria por matéria, sob autorização específica; antes de qualquer autorização, repetir a conferência agregada de acesso (1 administrador, nenhuma linha em `all`).
> - **Toxicología:** a sequência #738 → #739 → #740 e as PRs #733/#735 estão **superadas/encerradas pela #788**.
> - **Pendências reais:** duplicatas de Neurología (plano de deduplicação sem reuso de IDs, em preparação); Dermatología (KOH «borda/amostra escassa», segurança de retinoides, bloco 08 sem slide); NIHSS, 4.ª forma da EM e coma no TEC sem fonte verificada; livro-base de anestesiologia ausente.

Fatos verificados em 27/11 no GitHub: `main` `6860acb9`; PRs abertas relevantes #682, #726, #729, #730, #731, #732 (Claude 1) e **#733 → substituída por #738→#739→#740 (Claude 4: Toxicología, 19 fotos de prova)**. Registros são evidência histórica, não prova de estado atual: conferir o GitHub antes de agir. **Só José mescla e publica; nada é ativado sem ele; Nova Era só na conta de José, uma matéria por vez.**

## Quem faz o quê (sem sobreposição)
| Frente | Dono | Estado |
|---|---|---|
| Layout, caneta, flags de ativação, QA em navegador/iPad | **Claude 4** | não tocar; Claude 1 só entrega portas e roteiros |
| Toxicología: fotos de prova (19), pendências 5 itens, «anticoagulante × procoagulante» | **Claude 4 (#733)** | em andamento; Claude 1 **não** abre PR de Toxicología até a #733 fechar |
| Conteúdo/questões de Ortopedia, Oftalmología, Neurología, Anestesiología, Dermatología | **Claude 1** | ver abaixo |
| AP II teórica (6.º sem.) | Claude 1 | #732 **mesclada** (28/11, `cdbd64f6`): 252 perguntas, 192 de exame; restam 8 pontes `data-guard-previous-stem-sha1` a remover numa PR futura |

## Próximos passos de Claude 1 (ordem sugerida, uma PR por matéria)
1. **Anestesiología** — slides 1–4 ainda não relidos por conteúdo + figuras dos slides 5–8 (a #710 já mesclada cobre 5–8 como texto). Maior conteúdo não conferido do semestre. *Não depende de José.*
2. **Oftalmología (#726 aberta)** — páginas da prova além da 3.ª; item 6 (artéria central da retina) e corte 1300 g × 1500 g (ROP) precisam de decisão/fonte. *Depende de fotos/decisão de José.*
3. **Neurología** — **depois** de #682 → #731 mescladas: duplicatas na `main` (`q-neu234`/`q-neu-2509-05`, `q-neu148`/`q-neu289`) pela Lei 8-A.1-B; NIHSS, 4.ª forma da EM, coma no TEC (precisam de livro-base). *Depende da ordem de merge.*
4. **Ortopedia (#729 aberta)** — conferir com José os slides impressos que faltam no PDF da U6 (39–41, 55–57, 87, 109–111, 118, 124–125) e «EMG en 6 s.». *Depende de José enviar os slides.*
5. **Dermatología** — bloco 06 e versicolor conferidos; resta só a lacuna descrita abaixo (não bloqueia).

## O que impede o teste privado (inalterado)
Só Neurología: **#682 → #731**. As outras 5 já têm porta 7/7 aberta na `main` (levantamento #730). Antes do primeiro SQL: deploy da `main` publicado + conferência de acesso (roteiro `docs/nova-era-temas/ATIVACAO-SO-JOSE-7-SEMESTRE.md`, não executado).

## Lei de Questões aplicada a toda PR de questões do semestre (lições da #732)
- Duplicata = mesma resposta/raciocínio, não o mesmo tema; cada «já coberto» precisa de pergunta cubridora que exija a mesma resposta.
- Reclassificar rótulo só com ítem equivalente de prova (turma/número registrados no pack).
- Retirada de pergunta: o Guard dá `questoes-removidas` (HARD_FAIL); caminho seguro = substituição com `data-guard-previous-stem-sha1` ou decisão expressa de José em PR à parte; conferir grifos com o motor real antes × depois.
- Grifos reais ficam no Supabase (só leitura, só contagens); conferir `subject_slug` da matéria antes de inserir perguntas no meio do banco.

## Pendências que dependem de José
Merge #682 → #731 (Neurología); decisão sobre retirada de complementares e sobre F11 (AP II, #732); slides faltantes de Ortopedia; fotos/decisão de Oftalmología; fonte do bloco 06 de Dermatología; leitura de Robbins cap. 18 para F11.


## Atualização 30/11
Base `main` `cdbd64f6`. **Toxicología (Claude 4): a #733 e a #735 foram SUBSTITUÍDAS pela sequência de 3 PRs empilhadas #738 → #739 → #740** (base `main`; ordem obrigatória; só José mescla; não mesclar #733/#735). #736 (Neurología, recontagem) **mesclada**; #742 (Anestesiología: slides 1–4 e figuras 5–8, registro) aberta; sequência #682 → #731 inalterada; ativação só de José. Nenhum SQL de escrita, nenhuma ativação.

## Atualização 30/11 (noite)
- **Grifos do bloco 20 (#682), motor real, 10 grifos:** histórico (HEAD `72d4e260`): 5 ancoram, 5 perdidos, 2 movidos — **corrige o «2 grifos em risco» anterior**; atual (HEAD `4a94dcbc`): 6 ancoram, 4 perdidos (inevitáveis: frases cientificamente incorretas), 1 movido. Perdas inevitáveis **não** autorizadas por José.
- **Nova Era:** **25 de 26 preparadas na `main`**; **26 de 26 na árvore candidata** (`main` + #682 + #731). Na `main` Neurología ainda não é candidata.
- **Dermatología bloco 06 (corrigido em 1/12):** conferido contra o recorte do Fitzpatrick (pp. 644–664) **e** a pitiriasis versicolor contra o slide `7. Candidiasis`; **a lacuna não é a versicolor**: restam o KOH «borda/amostra escassa», tempos/doses de antifúngicos orais, bloco 08 e retinoides/anágeno (sem fonte legível).
- **1/12:** #682 mesclada (grifos: 6 ancoram, 4 sem âncora autorizados pelo proprietário, registros preservados); #731 reapontada para a `main`; #726, #729 e #742 mescladas.
