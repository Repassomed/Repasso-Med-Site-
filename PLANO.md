# PLANO ATUAL DO REPASSO MED

**Atualizado:** 07/12/2026 · Claude 1 (gerente)
**Fonte dos fatos:** estado do GitHub lido em 07/12/2026 (PRs, issues, workflows). Registros antigos (painel de 17/11) são histórico, não estado atual.

Este é o arquivo que todos leem primeiro: José, Claude 1, Claude 4, ChatGPT/Codex.
Quem mudar o estado de algo atualiza este arquivo na mesma PR.

---

## 1. Como trabalhamos (modelo vigente desde 07/12/2026)

| Papel | Quem | O que faz |
|---|---|---|
| Diretor | José | Passa pedidos (sem filtro), decide e **publica** (publicação manual, só ele). |
| Gerente e executor | Claude 1 | Organiza pedidos, prioriza, procura lacunas, propõe melhorias, executa, audita entregas e **mescla** o que passou na auditoria (autorização de José em 07/12), avisando o que mesclou. |
| Executor | Claude 4 | Executa tarefas atribuídas neste plano, sem sobreposição. |
| Auditor independente | Codex (ChatGPT) | Revisa **automaticamente** cada PR aberta, seguindo `AGENTS.md`. ChatGPT pode dar segunda opinião estratégica quando José pedir. |

**Regra de merge (Claude 1 mescla, José publica):**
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

## 3. PRs abertas e recomendação (07/12/2026)

| PR | Assunto | Recomendação |
|---|---|---|
| #846 | Fisiopatología II · 2 questões abertas de relato de prova | **Pode mesclar** (auditada por Claude 1 em 07/12: ciência correta, conteúdo ensinado no resumo, contagens coerentes, Guard verde, sem conflito). |
| #832 | Toxicología · cierre definitivo | Aguardar auditoria do Claude 1 (próximo passo). |
| #818 | Toxicología · lacunas (anterior à #832) | Provavelmente substituída pela #832 + #827; confirmar junto com a #832. |
| #772 | AP II Práctica · p06 correções científicas | Conferir se as correções ainda faltam depois da #830; se não, fechar. |
| #847 | Semiología II · Bloque 1 como entrada separada (rascunho) | Aguardar decisão do José (exige liberar o slug para aparecer). |
| #724, #725 | Primeros Auxilios e Interculturalidad (matérias novas, inertes) | Decisão do José: publicar ou não. Auditar antes. |
| #821, #823 | Ferramentas de teste (âncoras, Neurología) | Baixa prioridade. |
| #539 | Conexão MCP Supabase somente leitura | Decisão do José. |

---

## 4. Prioridades

1. **#829 · 7º semestre** (Toxicología, Neurología, Dermatología, Oftalmología, Anestesiología, Ortopedia): títulos iguais aos slides, unificação de blocos divididos artificialmente, índice e loja alinhados. Decisão de José de 04/12 continua valendo (sem pagamentos, sem ativação, uma matéria por PR).
2. **#834 · Semiología II**: questões da prova de 03/12 (PR #835 já mesclada; conferir o que falta).
3. Fechar as PRs de Toxicología pendentes (#832/#818) antes de mexer de novo em Toxicología.
4. Revisar a fila antiga de issues de tarefa (#686, #666, #667, #651, #647, #646, #642, #638, #637, #628, #579, #543, #471, #457, #455, #366) e dizer ao José quais fechar, atualizar ou executar.
5. Issues do sistema automático antigo (Worker Bridge, Coordinator, runner: #82–#172, #256–#281) estão obsoletas: propor fechamento.

---

## 5. Pendências que dependem do José

- Ativar a revisão automática do Codex no repositório (passo a passo enviado no chat).
- Decidir #847, #724/#725 e #539.
- Liberação de matérias para alunos e qualquer SQL de escrita continuam só com José.
