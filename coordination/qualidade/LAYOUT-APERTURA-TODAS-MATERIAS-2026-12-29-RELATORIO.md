# Página de abertura e navegação por bloco em todas as matérias · 29/12/2026

Pedido do dono (28–29/12): todas as matérias com a abertura de Semiología II (índice, card que abre subtítulos e recursos, só o bloco escolhido, botões grandes no final, volta ao índice em cima e ao lado), títulos completos e cor por bloco em degradê.

## Por que o layout tinha «mudado»
1. **Dois interruptores.** A abertura depende de `visual_stage`; em 26/12 várias matérias foram ligadas só com `layout_stage` (PLANO.md). Com `visual` desligado elas abrem como página contínua, sem índice.
2. **O card não abria nas outras matérias.** O índice só reconhecia subtítulos soltos no bloco; em matérias cujo texto está dentro de caixas o painel ficava vazio e o card ia direto ao texto (Biología, Guaraní, Medicina Legal, Oftalmología, AP II, Histología II, Fisiopatología II inteiras; outras em parte).
3. **Falha passageira (hipótese, não medida em produção).** Sessão ainda não pronta ou rede oscilando deixava a matéria 30 s sem abertura e sem nova tentativa.

## O que foi feito
Ver `SISTEMA-VISUAL-MATERIAS.md`, seção de navegação. Nenhum HTML de matéria, id, questão, SQL, função do servidor ou permissão foi alterado.
Bioestadística e Imagenología não foram tocadas e não carregam estes módulos (fora de `CANDIDATAS`; o teste confere).

## Limites
- O estado real dos interruptores na tabela `rm_materia_rollout` não foi consultado (sem acesso ao Supabase).
- Dois blocos de Histología I práctica (`hp04`, `hp09`) não têm subtítulos no conteúdo: o painel traz o botão de começar e os recursos.

## Complemento · índice ilustrado (pedido do dono, 29/12 11:34)
- Cada card de bloco leva a ilustração do bloco (miniaturas de `assets/art`). Partes sem arte própria usam a do bloco-mãe; `f2b01`, `neub19` e `fp2b21` usam uma lateral da matéria.
- Fisiopatología II: miniaturas geradas da arte da PR #1689, menos o bloco 21, que espera correção.
- Anestesiología: `aneb21` (Bloque 03) e `aneb22` (Bloque 09) não apareciam no índice nem na lateral; corrigido e coberto por teste.
- Supabase, com autorização do dono (29/12 11:42 e 11:43): `visual_stage` de `off` para `preview` em 19 matérias de `rm_materia_rollout`. Conferido depois: 26 linhas em `preview`, 0 em `all`, 1 administrador. Nenhum aluno vê a mudança. Isto confirma a causa 1.
- Arte que falta: 31 imagens e 1 correção, em `coordination/arte/PROMPT-WORK-ARTE-FALTANTES-2026-12-29.md`.
