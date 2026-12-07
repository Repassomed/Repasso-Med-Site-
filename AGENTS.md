# AGENTS.md — Repasso Med

Leia primeiro `CLAUDE.md` (manual central) e `PLANO.md` (estado e prioridades atuais).
O site real fica em `Repasso-Med-Site--main/Atual - Copia/`.
O conteúdo para os alunos é escrito em castelhano simples; relatórios e comentários de PR, em português.

## Code Review Rules

Revise cada PR como auditor independente do José (dono do site). Aponte só problemas reais.

### Ciência e didática (conteúdo médico)
- Informação médica errada, perigosa ou desatualizada é sempre problema grave. Doses, condutas, valores de referência e antídotos precisam estar corretos.
- Cada questão nova precisa cobrar algo que o resumo da mesma matéria **já ensina antes** (resumo ensina → questão cobra → explicação reforça).
- Questão com mais de uma alternativa defensável, gabarito errado ou alternativa que entrega a resposta é problema grave.
- Questão nova que repete o raciocínio de outra já existente na matéria (duplicata semântica) deve ser apontada.
- Questão de prova só pode levar o rótulo «Basada en preguntas de examen»; rotular como oficial sem comprovação é erro (lei 8-A.4 de `MANUTENCAO-DIDATICA-REPASSO-MED.md`).
- Contagens declaradas no texto (número de questões, flashcards, banco geral) devem bater com o conteúdo.
- Conteúdo existente não deve desaparecer sem justificativa na descrição da PR.

### Preservação técnica
- IDs de seções, questões e blocos (`id="..."`) não podem mudar nem sumir: as marcações dos alunos (grifos, notas, traços) dependem deles.
- Uma PR de uma matéria não deve alterar outras matérias.

### Áreas críticas (qualquer mudança aqui exige atenção máxima)
- `index.html`, `admin.html`, `app-core.js`, `styles.css`, `netlify.toml`, Netlify Functions, autenticação, Supabase, pagamentos (InfinitePay, checkout), permissões e liberação de matérias.
- Mudança nessas áreas sem pedido explícito na descrição da PR é problema grave.
- Chaves, tokens ou dados de alunos no código são problema grave.

### Fora do escopo da revisão
- Estilo de redação, preferências de formatação e sugestões cosméticas não são problemas.
