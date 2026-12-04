# Ponte mínima Repasso Med — proposta inativa

**José autorizou apenas a abertura da PR pública; não autorizou merge, ativação, publicação ou mudança de visibilidade.** O fluxo permanece bloqueado em repositório público. A #805 consultada é da Nova Era, já mesclada; nenhuma ponte ou workflow anterior foi modificado.

## Depois da aprovação, uma única configuração

1. [Settings → General](https://github.com/Repassomed/Repasso-Med-Site-/settings): decidir visibilidade antes de ativar. O MVP exige repositório privado; não mudar sem avaliar impacto no site/Netlify e autorização específica. Manter ruleset da main sem bypass e sem auto-merge; revisar proteção contra merge por atores automatizados. O workflow precisa estar na main para aparecer no botão Run workflow.
2. [Environments](https://github.com/Repassomed/Repasso-Med-Site-/settings/environments): criar ambiente `rm-ponte-claude`, permitir somente main; exigir aprovação de José se disponível. Preferir OAuth da assinatura Claude se elegível: gerar via `claude setup-token` em ambiente confiável, guardar somente como secret `RM_PONTE_CLAUDE_OAUTH`. Alternativa: secret `RM_PONTE_ANTHROPIC_KEY` de workspace dedicado, limite de gastos e recarga automática desligada. Não enviar segredo no chat. Não há fallback automático. Não comprar créditos. A Action oficial base foi fixada ao commit da tag v1 e seu contrato de entradas/saídas foi consultado. A elegibilidade da conta não foi comprovada.
3. [Actions General](https://github.com/Repassomed/Repasso-Med-Site-/settings/actions): conferir permissão do GITHUB_TOKEN para criar PRs. [Variables](https://github.com/Repassomed/Repasso-Med-Site-/settings/variables/actions): definir RM_PONTE_AUTH=oauth ou api; RM_PONTE_MINIMA_ENABLED=true **só após autorização**. Não alterar flags antigas. A ponte recusa execução enquanto REPASSO_COORDINATOR_ENABLED, REPASSO_WORKER_BRIDGE_ENABLED ou REPASSO_RUNNER_ENABLED forem true. Limites: uma invocação da Action, 12 turnos, 20 min, max-budget-usd 2 (limite CLI não é garantia de faturamento); conferir limites do workspace/assinatura.

## Cada tarefa

Dot verifica conflitos e registra RESERVA na [central #67](https://github.com/Repassomed/Repasso-Med-Site-/issues/67). Nova tarefa: issue própria; correção: comentário na PR existente. Autor deve ser Repassomed, tipo User. Registro começa exatamente pelo marcador abaixo. Exemplo é molde, não tarefa.

```
<!-- RM-PONTE-TAREFA -->
{
  "id": "RM-IDENTIFICADOR-UNICO",
  "materia": "semiologia-ii",
  "objetivo": "Correção delimitada, motivo, confirmação da reserva na central #67",
  "arquivos": ["Repasso-Med-Site--main/Atual - Copia/index.html"],
  "fontes": [{"arquivo": "caminho existente no checkout", "referencia": "edição/página ou slide"}],
  "preservar": "IDs, âncoras, HTML, banco, notas, grifos, traços e conteúdo correto",
  "aceite": "Critério objetivo de correção e preservação",
  "trecho_antes": "Trecho textual exato, único, sem tags ou entidades"
}
```

[Actions](https://github.com/Repassomed/Repasso-Med-Site-/actions) → Repasso Med - Ponte minima (Claude) → Run workflow → main → número da issue/PR → Run workflow. Somente Repassomed. O conector retornou login Repassomed, mas não comprovou o tipo de token de comentário nem o disparo por issue_comment. Por isso comentários registram tarefa, não disparam; não usar menções ao Claude.

O ID é reservado atomicamente em tag rm-ponte-claim/ID antes da IA. Um único executor; não há retry automático e re-run é bloqueado. Falha, timeout, cancelamento ou entrega incerta não liberam a tag. Não apagar tag nem mudar ID para repetir cegamente: Dot reconcilia run, ref, branch e PR. Se houver branch sem PR, recuperar a PR correspondente manualmente. A reserva global desta ponte não impede conflitos com outros executores; Dot confere central antes de despachar.

## Entrega

MVP conservador: uma correção textual literal em aba do 6º semestre, somente index.html. O Claude lê fontes no checkout e leis confiáveis e retorna substituição e relatório estruturados; não recebe credencial GitHub de escrita e não usa ferramentas de shell/edição. Etapa determinística separada valida trecho único, aba, escopo, git diff --check; cria branch + PR draft para issue ou avança exclusivamente branch da PR existente, sem force-push. Bloqueia se faltar fonte ou se não couber no escopo. Não tem acesso automático ao Drive. Não executa merge, deploy, SQL, pagamento, ativação ou mudança de Guard/Nova Era. A segurança semântica e annotation-safety ainda dependem da auditoria.

Dot acompanha PR criada ou comentário RM-PONTE-ENTREGA na PR existente (pull_request opened/synchronize ou issue_comment created), confirma origem, SHA, diff, fontes, Guard, testes e Cartão de Merge. GITHUB_TOKEN pode suprimir eventos de Actions ou exigir aprovação de checks; fallback é consultar PR/run diretamente. Se Guard não rodar, usar [Guard manual](https://github.com/Repassomed/Repasso-Med-Site-/actions/workflows/guard.yml) com o número da PR, sem modificar o workflow. Dot também reconcilia falhas sem PR. **Inscrição automática do Dot não configurada.** Parecer: MESCLAR/CORRIGIR/AGUARDAR; só José mescla/publica.

## Validação e limites

Proposta de infraestrutura em draft, sem chamada a modelos nem disparo manual. Revisão estática, sem prova ponta a ponta. O parser e slugs precisam ser conferidos no trecho real antes da primeira execução, que será pequena e real do 6º semestre com fonte acessível. Não incluir fontes privadas ou credenciais em registro público. Não usar APIs OpenAI nem sessões antigas. Referências oficiais: https://github.com/anthropics/claude-code-action/tree/55f40d5a5f8e26ab89392273c9ba4aa91db07a19/base-action e https://github.com/anthropics/claude-code-action/blob/main/docs/setup.md.
