# Como acionar o Claude 5 pelo GitHub (executor automático)

O repositório já tem o workflow `.github/workflows/claude-trabalhador.yml`: quando alguém com permissão de escrita (José ou qualquer agente, que publicam como `Repassomed`) escreve **`@claude`** numa issue, PR ou comentário de PR, o Claude Code roda no GitHub Actions, lê `CLAUDE.md`/`PLANO.md`, edita e abre PR. Ele usa o token da **assinatura** de uma conta (secret `CLAUDE_CODE_OAUTH_TOKEN`) — por isso, para ser o **Claude 5**, o token precisa ser o da conta do Claude 5.

## Passo a passo (José, uma vez)
1. **Gerar o token na conta do Claude 5:** num computador com o Claude Code instalado, entrar com a conta do Claude 5 (`claude` → login) e rodar `claude setup-token`. Copiar o token (aparece uma vez).
2. **Colocar no GitHub:** repositório `Repassomed/Repasso-Med-Site-` → *Settings* → *Secrets and variables* → *Actions* → *New repository secret* → nome **`CLAUDE_CODE_OAUTH_TOKEN`**, valor = o token. (Se já existir, edite: ele passa a usar a conta do Claude 5.)
3. **App do Claude no repositório:** instalar/autorizar o GitHub App «Claude» (github.com/apps/claude) para este repositório, se ainda não estiver (na pasta do repositório: `/install-github-app` no Claude Code faz os passos 2 e 3 juntos).
4. **Teste:** me avisar. Eu posto um comentário de teste com `@claude` numa issue e confiro se a execução roda (aba *Actions*).

## Como o gerente aciona (depois de pronto)
Comentário numa issue/PR: `@claude` + a tarefa completa (escopo, arquivos, critério de pronto, «abra uma PR e peça @codex review, não mescle»). Uma tarefa por issue/PR. Eu confiro o resultado e o Codex revisa.

## Limites a respeitar
- O runner **não tem Drive** (só o repositório): tarefas que exigem Drive ficam com o Claude 4 ou com você.
- Não mexe em pagamentos, autenticação, Supabase, Netlify nem segredos; PRs pequenas; Codex em toda PR; só José publica.
- Cada execução consome o limite da conta do Claude 5.
