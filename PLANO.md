# PLANO ATUAL DO REPASSO MED

**Atualizado:** 07/12/2026 17:15 UTC · Claude 1 (gerente)
**Fonte dos fatos:** estado do GitHub lido em 07/12/2026 (PRs, issues, workflows). Registros antigos (painel de 17/11) são histórico, não estado atual.

Este é o arquivo que todos leem primeiro: José, Claude 1, Claude 4, ChatGPT/Codex.
Quem mudar o estado de algo atualiza este arquivo na mesma PR.

---

## 1. Como trabalhamos (modelo vigente desde 07/12/2026)

| Papel | Quem | O que faz |
|---|---|---|
| Diretor | José | Passa pedidos (sem filtro), decide, dá merge e publica. Único que mescla e publica. |
| Gerente e executor | Claude 1 | Organiza pedidos, prioriza, procura lacunas, propõe melhorias, executa, audita entregas e **recomenda ao José: mesclar, corrigir ou aguardar**. |
| Executor | Claude 4 | Executa tarefas atribuídas neste plano, sem sobreposição. |
| Auditor independente | Codex (ChatGPT) | Revisa **automaticamente** cada PR aberta, seguindo `AGENTS.md`. ChatGPT pode dar segunda opinião estratégica quando José pedir. |

**Regra de recomendação de merge:**
- PR de outro agente (ex. Claude 4): Claude 1 audita e recomenda.
- PR feita pelo próprio Claude 1: só recomenda merge depois da revisão do Codex **sem problema grave aberto** (P0/P1), para ninguém aprovar o próprio trabalho sozinho.
- Nenhuma recomendação substitui as leis do projeto (`CLAUDE.md`, G0, 8-A).

**Onde se conversa:** nas PRs (comentários e revisões) e neste arquivo. Não há mais ponte por API nem por PowerShell.

---

## 2. Limpeza feita em 07/12/2026 (autorizada por José)

- Coordinator automático antigo (API): parou em 04/12 por falta de crédito na API da Anthropic. **5 workflows desativados** (AUTO-REPARO, Guard Heartbeat, OBSERVE, RUNNER, WORKER BRIDGE). O **Guard** continua ativo. Religar é possível em Actions → workflow → Enable.
- **216 issues automáticas "[ERROR]" fechadas** (não planejadas). Podem ser reabertas.
- **16 PRs fechadas** por estarem substituídas ou já incorporadas à main: #733, #735, #520, #719, #739, #740, #766, #767, #756, #757, #758, #763, #773, #774, #775, #814. Cada uma tem comentário explicando; as branches continuam existindo.

---

## 3. PRs abertas e recomendação (07/12/2026, 14:40 UTC)

Já mescladas hoje: #871 (Layout V2 piloto: capa conta as partes `data-rm-parte`), #868 (Ortopedia: 17 seções → 16 blocos = 16 unidades; Unidad II = otb02 + otb03; IDs/âncoras preservados), #865 (Dermatología: 13 seções → 9 blocos = aulas; IDs/âncoras preservados), #862 (Neurología: 27 seções → 15 blocos = 16 aulas; IDs/âncoras preservados), #858 (Anestesiología: 20 seções → 7 blocos = 7 aulas), #859 (rótulo do «Continuar» nas partes), #856 (motor do índice: partes de uma aula num só item), #853 (Oftalmología, títulos = aulas), #851 (Toxicología, títulos = aulas), #846 (Fisiopatología II), #832 (Toxicología cierre), #725 (Interculturalidad, inerte), #849/#850 (gestão). Fechadas como substituídas: #818, #772.

| PR | Assunto | Situação |
|---|---|---|
| #724 | Primeros Auxilios (matéria nova, inerte) | AGUARDAR: precisa de revisão médica completa contra AHA 2025 + slides (engasgo, cânula orofaríngea). |
| #847 | Semiología II · Bloque 1 como entrada separada (rascunho) | AGUARDAR José; antes, corrigir ID duplicado `s2-b01` (Codex P2). |
| #821 | Ferramenta: âncoras estrita | Claude 1 corrigiu os 2 P2 (16:07) e o 3º P2 do Codex (seção que muda de aba, 17:10; testes 90/90). AGUARDAR nova revisão do Codex; sem problema grave → mesclar. |
| #823 | Ferramenta: questões canônicas Neurología | Claude 1 corrigiu o P2 do Codex (desfazer com dois aliases → mesma canônica, 17:12; testes 118/118). AGUARDAR nova revisão do Codex; sem problema grave → mesclar. |
| #539 | Conexão MCP Supabase somente leitura | Decisão do José. |

---

## 4. Prioridades

1. **#829 · 7º semestre** — Toxicología (#851) e Oftalmología (#853) mescladas. **Anestesiología (Claude 1):** 20 blocos para 7 aulas ⇒ precisa unificar; inventário das fontes e solução técnica publicados em #829 (comentário de 07/12). Ordem: 1ª PR = ajuste mínimo em `app-core.js` (**#856 mesclada**), 2ª PR = só `anestesiologia.html` (**#858 mesclada**), + #859 mesclada. **Anestesiología concluída** (falta publicação do José). **Neurología concluída (#862 mesclada; falta publicação do José).** **Dermatología concluída (#865 mesclada; falta publicação do José; José decide se reordena virales/dermatitis antes de candidiasis e o que fazer com micosis/acné sem slide).** **Ortopedia concluída (#868 mesclada; falta publicação do José). Com isso o #829 fica completo nas 6 matérias (falta só publicar).** Capa do layout V2 (`rm-layout.js`, só piloto) contar recursos das partes `data-rm-parte`: **concluída (#871 mesclada)** (antes Derm/Neuro/Anest/Orto mostravam menos infografias/perguntas/flashcards na capa do piloto). Próximo do Claude 1: #834 Semiología II. Escopo do #829 (Toxicología, Neurología, Dermatología, Oftalmología, Anestesiología, Ortopedia): títulos iguais aos slides, unificação de blocos divididos artificialmente, índice e loja alinhados. Decisão de José de 04/12 continua valendo (sem pagamentos, sem ativação, uma matéria por PR).
2. **#834 · Semiología II — concluída** (conferido em 07/12 16:10 UTC): PR #835 mesclada processou os 30 itens (24 novas, 4 relabel, 1 reformulada no lugar, 1 duplicata exata registrada); banco 151 = blocos 151; teste `semio2-647` 24/24 na main. Só falta **José confirmar com a cátedra 2 pontos**: B4.1 (desencadeantes da EPOC × fatores de exacerbação) e A8 (V2: localização × território). Recomendação: fechar a issue depois dessa confirmação.
3. Toxicología: **resolvido** (#832 mesclada; #818 e #772 fechadas como substituídas).
4. **Fila antiga de issues — triagem feita em 07/12 16:15 UTC (Claude 1).** Conferi cada issue contra as PRs mescladas. Nenhuma foi fechada ainda; José decide.
   - **Pode fechar (trabalho já entrou na main):**
     - #646 AP II bloco 07 pela Clase 7 → #648 mesclada.
     - #642 Fisiopatología II slides 07–13 → #643, #650, #707 mescladas.
     - #638 AP II questões de 04/11 → #640 mesclada (+ #668, #704, #728, #732).
     - #637 Farmacología II questões de 04/11 → #639 mesclada.
     - #628 Medicina Legal Tanatología/Asfixiología → #629 mesclada.
     - #667 Neurología novos slides P2 → #669 mesclada (+ #683, #687, #715, #797, #862).
     - #651 AP II P2 Chamorro → #648 e #668 mescladas; o resto continua na #666.
     - #579 AP II Práctica Parcial 2 → #580 mesclada (a Parcial 2 já passou).
     - #471 Biología UNIDAD VIII e X → #478 mesclada.
     - #543 materiais da Parcial 2 de 22/10 → já processados (#549 e seguintes); resíduo da #528 = 0.
     - #455 AP II anotações (outubro) → substituída por #648/#704/#728/#732.
     - #366 auditoria fina 27/27 (outubro) → histórico; a auditoria vigente é a do Codex em cada PR.
     - #457 ensaio do layout (outubro) → #489/#495 mescladas; o layout V2 segue matéria por matéria (#871).
   - **Manter aberta (falta algo real):**
     - #666 AP II P2: 5 gabaritos (E17, F17, C12, E13, F15) dependem de **José confirmar quem escreveu as fotos de gabarito** (comentário do Claude 4 de 07/12).
     - #686 conferência geral de provas: Neurología tem itens sem fonte e conflitos que pedem a cátedra (q-neu286 Cheyne-Stokes, q-neu233/234, temas sem ensino). Próxima tarefa de conteúdo livre.
     - #647 reconstrução do 6º semestre pelos slides atuais: guarda-chuva vivo (Semiología II Bloque 1 = #847).
5. Issues do sistema automático antigo (Worker Bridge, Coordinator, runner: #82–#172, #256–#281) estão obsoletas: propor fechamento.

---

## 5. Pendências que dependem do José

- Ativar a revisão automática do Codex no repositório e **criar o ambiente do Codex** (sem ele o Codex revisa, mas não corrige).
- **Claude 4 não funciona ainda:** falta o secret `CLAUDE_CODE_OAUTH_TOKEN` (Settings → Secrets and variables → Actions). Teste de 07/12 falhou por isso.
- Decidir #847, #724 e #539.
- Dizer se posso **fechar as 13 issues antigas já concluídas** (lista na seção 4, item 4).
- #666: confirmar quem escreveu as fotos de gabarito manuscrito (Turmas E e G).
- #834: confirmar com a cátedra B4.1 (desencadeantes × exacerbação da EPOC) e A8 (V2).
- Liberação de matérias para alunos e qualquer SQL de escrita continuam só com José.
