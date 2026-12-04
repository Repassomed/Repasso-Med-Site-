# Ponte mínima — piloto público, ainda inativo

O repositório continuará público por decisão de José. Esta configuração não concede autorização de merge, ativação ou publicação. Nenhum workflow anterior, Guard ou Nova Era foi alterado.

## Uma vez, somente após aprovação da PR

1. José decide o merge da infraestrutura. O workflow manual precisa estar na `main`. Não alterar a visibilidade nem as flags antigas. Manter proteção da main e auto-merge desligado.
2. [Settings → Environments](https://github.com/Repassomed/Repasso-Med-Site-/settings/environments): criar `rm-ponte-claude`, restringir a branch de deployment a `main`, exigir aprovação de José se disponível e impedir bypass quando possível. Criar **somente nesse ambiente** a variável `RM_PONTE_ENV_READY=true` após conferir proteção e um único secret: `RM_PONTE_CLAUDE_OAUTH` (preferência, assinatura elegível; gerar via `claude setup-token` em ambiente confiável) ou `RM_PONTE_ANTHROPIC_KEY` (API de workspace dedicado, teto de gastos e recarga automática desligada). Nunca colar segredo no chat/issue/log; não usar secret de repositório com esses nomes. Elegibilidade OAuth não verificada. Não comprar créditos nem instalar app agora.
3. [Actions Settings](https://github.com/Repassomed/Repasso-Med-Site-/settings/actions): conferir autorização do GITHUB_TOKEN para criar PRs. [Variables](https://github.com/Repassomed/Repasso-Med-Site-/settings/variables/actions): `RM_PONTE_AUTH=oauth` ou `api`; `RM_PONTE_PUBLIC_ACK=true` (repositório público, conteúdo estritamente público) e `RM_PONTE_MINIMA_ENABLED=true` **somente após autorização específica**. Sem fallback automático; 1 invocação, 3 turnos, 20 min, limite CLI de US$2 não garante teto de faturamento. Flags antigas devem permanecer desligadas.
4. Dot lê CLAUDE.md, G0, manutenção/8-A, atualização contínua e central #67, verifica reservas/conflitos e segurança das anotações. Não criar a tarefa se houver fonte privada ou dúvida sobre grifos. José aprova o despacho.

## Escopo explícito do único piloto

- Arquivo de matéria permitido: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/semiologia-ii.html` (o nome da pasta não torna privado o blob de um repositório público).
- Aba `tab-semio2`, seção `s2-b07` (Insuficiencia Cardíaca), atributo `aria-label` do SVG de congestão (`div.illustration > svg[role=img]`), exatamente um valor literal único. Fonte: o próprio rótulo público existente. Sem slides privados, Drive, dados de alunos ou material externo. Uma melhoria para leitores de tela, sem tocar texto selecionável, geometria, IDs ou estrutura. Não se aplica a outras matérias ou blocos. Para ampliar o piloto, nova revisão de escopo pelo proprietário.
- Dot registra a tarefa abaixo **somente após aprovação e reserva na #67**. ID numérico único; todos os outros valores são fixos para este piloto. O Claude decide se a substituição pré-delimitada é aceitável; não recebe checkout do site, ferramenta de leitura/escrita/rede, token GitHub com escrita nem prompt livre. O código determinístico aplica o trecho aprovado. Se faltar evidência de annotation-safety, não despachar. Nenhum texto livre gerado pelo modelo é publicado; relatórios têm campos fixos. A própria issue é pública: o proprietário/Dot deve evitar inserir qualquer dado privado desde a criação (a ponte não consegue desfazer exposição já ocorrida).

```json
{
  "id": "RM-PUBLICO-1",
  "materia": "semiologia-ii",
  "bloco": "s2-b07",
  "arquivos": ["Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/semiologia-ii.html"],
  "objetivo": "Melhorar a acessibilidade da ilustração sem mudar seu significado.",
  "fontes": [{"arquivo": "Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/semiologia-ii.html", "referencia": "s2-b07; rótulo acessível público da ilustração"}],
  "preservar": "Texto visível, estrutura HTML/SVG, IDs, âncoras, conteúdo clínico, banco, grifos, notas e traços.",
  "aceite": "Alterar apenas o valor de aria-label do SVG autorizado, sem mudar estrutura ou conceito.",
  "trecho_antes": "Hacia dónde se congestiona la sangre: la insuficiencia izquierda congestiona el pulmón (disnea, ortopnea, disnea paroxística nocturna, estertores, edema agudo de pulmón) y la derecha congestiona el cuerpo (edema de miembros inferiores, ingurgitación yugular, hepatomegalia, reflujo hepatoyugular)",
  "trecho_depois": "Congestión en la insuficiencia cardíaca. Izquierda: congestión pulmonar con disnea, ortopnea, disnea paroxística nocturna, estertores y edema agudo de pulmón. Derecha: congestión sistémica con edema de miembros inferiores, ingurgitación yugular, hepatomegalia y reflujo hepatoyugular.",
  "publico": true,
  "reserva_central_67": true
}
```

Colar na issue própria (tarefa nova) ou em comentário de PR existente de escopo compatível (correção), precedido exatamente por `<!-- RM-PONTE-TAREFA -->` e quebra de linha, **sem cercas Markdown**. Autor `Repassomed` (ID 309948376, User). Não é despacho; nenhum comentário aciona a ponte. José: [Actions](https://github.com/Repassomed/Repasso-Med-Site-/actions) → Repasso Med - Ponte minima (Claude) → Run workflow → main → número da issue/PR → Run workflow. O conector do Dot identifica Repassomed mas o disparo por comentário não está comprovado.

## Entrega e limites

Claim atômico `rm-ponte-claim/ID` após preparação positiva; não liberar/repetir em falha, cancelamento ou resultado incerto. O Dot reconcilia run/ref/PR e preserva uma única entrega. Preparação consulta somente o HTML permitido, checa blob, aba, bloco, nó e unicidade. A entrega revalida, constrói commit por API Git em branch nova ou continua a PR compatível sem force-push. O token de escrita é separado do job de IA (escopo do token GitHub não é granular por arquivo; a lista de permissão é imposta pelo código). Nenhuma escrita na main, merge, deploy, SQL, alteração de pagamento ou ativação.

Dot acompanha PR nova ou comentário `RM-PONTE-ENTREGA`, valida SHA, diff, fontes, Guard, annotation-safety, G0/8-A e parecer. Se não houver evento, consulta diretamente a PR/run; GitHub pode suprimir eventos de GITHUB_TOKEN. [Guard manual](https://github.com/Repassomed/Repasso-Med-Site-/actions/workflows/guard.yml) somente se necessário após autorização. Inscrição automática do Dot não configurada; comentário é handoff, não comprovação de recepção. Só José faz merge/publicação.

Validação local sem IA: `cd tools/ponte-minima && python3 -m unittest -v test_ponte`. Testes com API simulada e recorte fiel do HTML. Conferir separadamente no arquivo de main a aba, o bloco e o atributo autorizado. Não se alegam teste de Actions, proteção de ambiente, elegibilidade OAuth ou auditoria semântica ponta a ponta. O piloto não alterou HTML. A inscrição do Dot e a primeira execução real continuam pendentes.
