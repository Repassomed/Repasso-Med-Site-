# Nova Era · prévia privada do 7.º semestre: lote, smoke integrado e rollback por matéria

Preparado por Claude 4 depois do merge da PR #805, atendendo ao cartão final daquela PR
(«após deploy Published desta correção e smoke real …, lote privado das cinco outras matérias do 7.º semestre,
layout/visual preview e pen off» · «após merge conferir código main/cache, executar smoke integrado das seis em
fixture incluindo troca, tema, off/aluno, documentar resultado e apoiar rollback por matéria se falha»).

**Nada foi ativado, nada foi publicado e nenhum SQL foi executado.** Os arquivos `.sql` são material de análise;
quem executa é José, no Supabase, matéria por matéria e sob autorização específica.

## 1 · As seis matérias

Decisão de José de 26/11/2026 (Imagenología, Bioestadística, Primeros Auxilios e Interculturalidad fora do plano):

| Matéria | slug | aba | tema próprio |
|---|---|---|---|
| Toxicología | `toxicologia` | `toxico` | sim |
| Anestesiología | `anestesiologia` | `ane` | sim |
| Dermatología | `dermatologia` | `derma` | sim |
| Oftalmología | `oftalmologia` | `oftalmo` | sim |
| Ortopedia y Traumatología | `ortopedia` | `orto` | sim |
| Neurología | `neurologia` | `neuro` | sim |

Semiología II (piloto) e Medicina Familiar (1.ª implantação) **não entram no lote** e ficam exatamente como estão.

## 2 · Código em `main` depois da #805

- `assets/rm-pilot.js`: além de desativar quando o servidor nega (`!f.layout ⇒ desativar()`), desativa **na hora**
  quando a aba ligada muda, antes de perguntar ao servidor pela matéria nova.
- Cache: `VER = '2026120201'` em `rm-pilot.js` **igual** à tag `assets/rm-pilot.js?v=2026120201` do `index.html`
  (linha 901). Sem divergência de versão; os módulos sobem junto com o `rm-pilot.js`.
- Baseline reproduzido nesta sessão na `main` (`15f53fd`): `troca-materia-negada` **152/152**.

## 3 · Arquivos novos

| Arquivo | O que é |
|---|---|
| `docs/nova-era-temas/previa-7semestre.sql` | o lote: layout e visual `off → preview`, **pen nunca tocado**; marcador próprio `[previa-7sem:…]` |
| `docs/nova-era-temas/previa-7semestre-volta.sql` | volta de todo o lote (bloco 3) **e rollback de uma matéria só** (bloco 4) |
| `tools/qa/nova-era/previa-7semestre.test.cjs` | propriedades do SQL em Postgres local (PGlite) |
| `tools/qa/nova-era/previa-7semestre-acesso.test.cjs` | o SQL real alimentando a função `get-pilot-flags` real, por persona e por matéria |
| `tools/qa/nova-era/lote-7semestre.test.cjs` | smoke integrado no navegador: troca, tema, off, aluno |

O lote de 24/11 (`previa-lote.sql`, 23 matérias, com a caneta) continua intacto e usa outro marcador
(`[previa-lote:…]`), de modo que as voltas dos dois lotes não se atravessam — isso é testado.

## 4 · Rollback por matéria

Se **uma** das seis apresentar defeito na prévia, não é preciso derrubar o lote inteiro:
rodar o **bloco 4** de `previa-7semestre-volta.sql` trocando o slug. Ele devolve a `off` apenas as colunas que
este lote promoveu e que ainda estão em `preview`; não toca em `all`, não toca em `pen_stage`, não toca na nota
que José já tinha escrito, e as outras cinco matérias seguem em prévia. É idempotente.

Para voltar tudo de uma vez, bloco 3 do mesmo arquivo.

## 5 · Testes executados nesta sessão

Ambiente: container Linux, Chromium do sandbox, Postgres local (PGlite). Sem rede externa, sem Supabase,
sem escrita, sem API paga.

| Teste | Resultado |
|---|---|
| `tools/qa/browser-qa/layout/troca-materia-negada.test.cjs` (baseline da #805 na `main`) | **152/152** |
| `tools/qa/nova-era/previa-7semestre.test.cjs` | **30/30** |
| `tools/qa/nova-era/previa-7semestre-acesso.test.cjs` | **24/24** |
| `tools/qa/nova-era/lote-7semestre.test.cjs` (seis matérias, 1440×900 e 390×844) | **330/330** |

### O que o smoke integrado cobre

Cadeia real em teste: função `get-pilot-flags.js` **real** (Supabase simulado por `lib-servidor.cjs`) →
`rm-pilot.js` real (as `CANDIDATAS` do repositório) → `rm-layout` → `rm-materia-sistema` (tema) → `rm-materia-nav`.
Só o Supabase e o transporte HTTP da função são simulados.

- **A** — abre cada uma das seis: shell na aba certa, faixa com o título certo, tema da própria matéria,
  conteúdo visível, caneta off.
- **B** — troca encadeada pelas seis e volta: em nenhum passo sobra shell, tema ou navegação da anterior.
- **C** — Medicina Legal (candidata, fora do lote) e Imagenología (fora das `CANDIDATAS`) intercaladas:
  nenhuma monta nada, e Imagenología nem pergunta ao servidor.
- **D** — trocas rápidas sem esperar, com resposta atrasada: o estado final é o da matéria em que se parou.
- **E** — conta de aluno: logout limpa tudo; a entrada de outra conta recarrega a página; e, numa página nascida
  como aluno **com** acesso à matéria, `preview` nega as seis.
- **F** — rastreabilidade: só `GET` na cadeia do servidor; Medicina Familiar e Semiología II nunca entram na tabela.

### Resultado do smoke

`lote-7semestre`: **330/330 verificações OK**, em 1440×900 e 390×844, **0 erro de JavaScript**,
nenhuma chamada diferente de `GET` na cadeia do servidor. Execução completa (sem `--rapido`).

Nenhuma das seis deixou shell, faixa, tema ou navegação em outra matéria em nenhum passo de troca;
Imagenología não chegou a perguntar ao servidor; `preview` negou as seis para a conta de aluno,
inclusive com acesso à matéria.

## 6 · Limites desta entrega (o que NÃO foi verificado)

- Tudo é **fixture em Chromium do container**: não é Safari, não é iPad real, não é o deploy publicado.
- A tabela `rm_materia_rollout` é simulada; **nenhum SQL foi executado** no Supabase real.
- O **smoke real** em produção (deploy publicado, conta de José, troca Semio→Derma→off→volta) continua pendente
  e é de José; este smoke em fixture não substitui essa conferência.
- Conferência agregada de acesso (1 administrador, nenhuma linha em `all`) não foi feita aqui: exige o banco real
  e está no roteiro `ATIVACAO-SO-JOSE-7-SEMESTRE.md`.
- Conteúdo/didática das seis matérias (lacunas de Dermatología, duplicatas de Neurología, slides de Anestesiología,
  etc.) não foi tocado: é frente de outro agente e segue pendente conforme o painel.

## 7 · Ordem sugerida a José

1. Confirmar que o deploy da `main` com a #805 está **Published**.
2. Smoke real na conta dele: Semiología II → Dermatología → matéria em `off` → voltar. Sem defeito ⇒ seguir.
3. Conferência agregada de acesso do roteiro `ATIVACAO-SO-JOSE-7-SEMESTRE.md`.
4. `previa-7semestre.sql` bloco 0 (só leitura) → bloco 1 (ligar) → bloco 2 (ver).
5. Passar pelas seis matérias na conta dele. Se **uma** falhar: bloco 4 da volta com o slug dela; as outras seguem.
6. Terminada a prévia, bloco 3 da volta.
