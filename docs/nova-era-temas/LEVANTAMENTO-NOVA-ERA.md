# Levantamento da Nova Era — todas as matérias

**Gerado por** `tools/qa/nova-era/levantamento-nova-era.cjs` em 2026-11-26 sobre a `main` 6860acb9. **Somente leitura do repositório**: nada ativado, nenhum SQL, nenhuma variável do Netlify tocada.
**Atualizado em 2026-11-30 sobre a `main` `cdbd64f6`** (já com a #732): desde `6860acb9` mudaram na `main` só os arquivos de Anatomía Patológica II teórica; as portas das outras 24 candidatas não dependem deles e seguem válidas, e a de `anatomia-patologica-ii` foi **refeita na versão final (7/7 ABERTA; `real-ap2` 106/106)**.

## Como ler
- **Preparada (layout + caneta)** = está em CANDIDATAS do `rm-pilot.js`, tem tema (css + js) e a **porta** (`porta-da-materia.sh`, 7 etapas) está **ABERTA** nesta `main`: inventário em dia, marcadores, âncoras (1440 e 390), ida-e-volta de grifos/traços/notas, layout em 4 larguras e uso/caneta nos modos. Isto **não liga nada**: quem liga é a linha de `rm_materia_rollout` (SQL de José, depois do deploy).
- **Ativação** é o **último registro** do painel (SELECT somente leitura de **17/11/2026**: só `medicina-familiar` tinha linha, em `preview`). **Não foi reverificada hoje** (esta rodada não executa SQL). Para conferir na hora: bloco 0 de `previa-lote.sql` (só leitura).
- Linha ausente, valor estranho ou erro = **desligada para todos**, inclusive administrador. `preview` = só administrador (hoje a conta de José). `all` = alunos que já têm a matéria.

## Resumo
- Catálogo ativo (`index.html` `CATALOGO`): **27** matérias. **Candidatas na `main`: 25** · **preparadas (porta aberta): 25** · **Neurología**: candidata só na #731 (depende da #682) · **Imagenología**: fora do plano · **Bioestadística**: arquivo órfão fora do catálogo, fora do plano. Ver «Escopo, exclusões e denominador» abaixo. Dentro do lote de prévia: **23** matérias.
- Ativas na conta de José (último registro): **medicina-familiar** (preview) e o piloto **semiologia-ii** (por UID). **Todas as demais: inativas** (sem linha).
- Ativas para alunos: **nenhuma** (último registro).

## Escopo, exclusões e denominador (reconciliação de 30/11)
| Conjunto | Matérias | Nº |
|---|---|---|
| **Catálogo ativo** (`index.html`, `CATALOGO`; confere com `FILES` de `get-materia.js` e com a reconciliação do inventário: 27 ativas) | as 25 candidatas + `neurologia` + `imagenologia` | **27** |
| **Elegíveis ao projeto da Nova Era** (catálogo − fora do plano) | catálogo sem `imagenologia` | **26** |
| **Preparadas na `main`** (candidata + tema + porta aberta) | as 25 da tabela | **25** |
| **Candidata em PR** | `neurologia` (#731, empilhada sobre a #682: tema, `CANDIDATAS`, porta 7/7, `real-neurologia` 118/118) | **1** |
| **Meta de elegíveis preparadas depois de #682 → #731** | 25 + 1 | **26 de 26 só na árvore candidata** (`main` + #682 + #731); **na `main` hoje: 25 de 26** |

**Exclusões (decisões de José, 26/11, e estado real):**
- **Imagenología** — está no catálogo, mas **fora do plano**; não é candidata nem será preparada. Por isso o denominador é 26, não 27.
- **Bioestadística** — **não está no catálogo**: é só um arquivo órfão (`bioestadistica.html` em `materias-privadas/`); fora do plano. Não entra em nenhum denominador.
- **Primeros Auxilios** e **Interculturalidad** — **fora do projeto**: as PRs #724 e #725 estão abertas e **não** serão mescladas nem ativadas; **essas matérias não existem na `main`**, não estão no catálogo e **não foram criadas** nem preparadas aqui.
- «Inventário»: a coluna «perguntas» desta tabela conta **itens** (corpo + banco). Ex.: Neurología 594 itens = **297 perguntas** distintas; AP II 504 itens = **252 perguntas**.

**Status das PRs ligadas (30/11):** **#732** (AP II teórica) **mesclada** em 28/11 (`cdbd64f6`): 252 perguntas, 192 de exame. **Toxicología (Claude 4): a #733 e a #735 foram SUBSTITUÍDAS pela sequência de 3 PRs empilhadas #738 → #739 → #740** (base `main`; ordem obrigatória; só José mescla; não mesclar #733/#735). **#736** (auditoria de Neurología, recontagem por IDs únicos) aberta. **#682** e **#731** abertas; ordem **#682 → #731**.

## Tabela

| matéria | candidata | tema | seções · perguntas · cartões | porta (7 etapas) | ativação (último registro) | no lote | testes dedicados |
|---|---|---|---|---|---|---|---|
| **semiologia-ii** | ✅ | ✅ | 14 · 254 · 366 | ✅ ABERTA | PILOTO: liberada por UID nas variáveis do Netlify (a tabela é ignorada nele) — não verificável pelo repositório | — | — |
| **medicina-familiar** | ✅ | ✅ | 12 · 90 · 177 | ✅ ABERTA | preview (layout, caneta e tema) · só administrador · desde 02/11 | — | — |
| **fisiopatologia** | ✅ | ✅ | 14 · 332 · 260 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | — |
| **farmacologia** | ✅ | ✅ | 21 · 191 · 412 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | — |
| **biologia** | ✅ | ✅ | 19 · 320 · 410 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | real-biologia |
| **embriologia** | ✅ | ✅ | 16 · 214 · 298 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | real-embriologia |
| **anatomia-patologica-practica** | ✅ | ✅ | 12 · 76 · 341 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | — |
| **histologia-i** | ✅ | ✅ | 16 · 300 · 396 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | — |
| **histologia-i-practica** | ✅ | ✅ | 17 · 212 · 286 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | — |
| **histologia-ii** | ✅ | ✅ | 17 · 452 · 906 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | — |
| **histologia-ii-practica** | ✅ | ✅ | 20 · 578 · 1233 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | — |
| **fisiopatologia-ii** | ✅ | ✅ | 22 · 810 · 2181 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | integracao-fisio2, real-fisio2, temas-fisio2 |
| **toxicologia** | ✅ | ✅ | 19 · 702 · 1416 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | real-toxicologia |
| **anestesiologia** | ✅ | ✅ | 23 · 474 · 604 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | real-anestesiologia |
| **ortopedia** | ✅ | ✅ | 20 · 914 · 1296 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | — |
| **oftalmologia** | ✅ | ✅ | 19 · 390 · 1011 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | — |
| **anatomia-i** | ✅ | ✅ | 37 · 918 · 1646 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | — |
| **anatomia-patologica** | ✅ | ✅ | 15 · 718 · 297 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | — |
| **farmacologia-ii** | ✅ | ✅ | 17 · 506 · 876 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | integracao-farmaco2, real-farmaco2, temas-farmaco2 |
| **anatomia-patologica-ii** | ✅ | ✅ | 12 · 504 · 531 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | integracao-ap2, real-ap2, temas-ap2 |
| **anatomia-patologica-ii-practica** | ✅ | ✅ | 22 · 488 · 924 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | integracao-ap2p, real-ap2p, temas-ap2p |
| **dermatologia** | ✅ | ✅ | 15 · 120 · 482 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | real-dermatologia |
| **guarani** | ✅ | ✅ | 16 · 418 · 596 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | real-guarani |
| **semiologia** | ✅ | ✅ | 11 · 220 · 192 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | real-semiologia |
| **medicina-legal** | ✅ | ✅ | 21 · 490 · 1176 | ✅ ABERTA | sem linha (= desligada para todos) | ✅ | real-medicina-legal |
| **neurologia** | ❌ | ❌ | 30 · 594 · 774 | — não rodada | — | — | — |
| **imagenologia** | ❌ | ❌ | 12 · 87 · 124 | — não rodada | — | — | — |
| **bioestadistica** | ❌ | ❌ | — · — · — | — não rodada | — | — | — |

## O que falta para a prévia privada (por matéria)
- **semiologia-ii** — preparada: porta aberta; mas o piloto é liberado por UID nas variáveis do Netlify, não pela tabela; fora do lote: piloto: decidido por UID nas variáveis do Netlify, não pela tabela; José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **medicina-familiar** — preparada: a porta genérica estava FECHADA (20 falhas = 5 conferências de «infografias» × 4 larguras) por defeito do ORÁCULO do ensaio/inventário, que não contava os 21 infográficos `.med-image.mf-info` da matéria (a regra do site, rm-modes.js #631, conta); oráculo corrigido e porta reaberta 7/7 em 24/11; já está em preview desde 02/11, por isso fica fora do lote; fora do lote: já em preview desde 02/11 (o lote nunca reduz nem mexe); José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **fisiopatologia** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **farmacologia** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **biologia** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **embriologia** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **anatomia-patologica-practica** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **histologia-i** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **histologia-i-practica** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **histologia-ii** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **histologia-ii-practica** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **fisiopatologia-ii** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **toxicologia** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **anestesiologia** — preparada: #710 (conteúdo: blocos 16–20) aberta — refazer a porta depois do merge dela; José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **ortopedia** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **oftalmologia** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **anatomia-i** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **anatomia-patologica** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **farmacologia-ii** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **anatomia-patologica-ii** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **anatomia-patologica-ii-practica** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **dermatologia** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **guarani** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **semiologia** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **medicina-legal** — preparada: José: rodar o bloco 0 (leitura), o bloco 1 (liga) e conferir layout + caneta no iPad.
- **neurologia** — NÃO preparada: não está em CANDIDATAS (1.ª fechadura ausente); porta já aberta em 30/10, mas a matéria está em reconstrução (#687/#682).
- **imagenologia** — NÃO preparada: fora da Nova Era por decisão de José (será refeita).
- **bioestadistica** — NÃO preparada: fora da Nova Era por decisão de José (será refeita).

## Limites
- «Preparada» é prova de **código + ensaio em navegador com Supabase simulado**, não de que José já viu a matéria no iPad: o roteiro físico de 3 min segue sendo dele.
- O inventário de perguntas/cartões vem de `docs/layout-ensaio/inventario.json` (gerado pela ferramenta; conferido pela etapa 0 da porta).
- Variáveis do Netlify (piloto) e a tabela real não são lidas aqui.
