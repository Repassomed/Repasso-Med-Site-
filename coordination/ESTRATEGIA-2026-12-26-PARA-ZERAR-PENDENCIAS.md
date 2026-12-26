# Estratégia para zerar as pendências · 26/12/2026

Gerente: Claude 4. Fonte das decisões: José (26/12 12:13). Auditoria: Codex. Só José mescla/publica fora das regras já delegadas.
Regra geral: **ninguém fica parado**; cada agente tem uma fila própria, sem sobreposição de arquivos; PRs pequenas, uma por bloco/matéria.

## Prioridades (José aprovou a estratégia em 26/12 12:38; organizar por prioridade da demanda)
**P0 · destrava ou protege o que José já vê (fazer primeiro, sempre)**
1. Testes de José (layout/caneta, §6) e **correção imediata** do que ele reportar (ou desligar a matéria).
2. Work sem ficar parado: fila de arte (§3) em andamento; Claude 5 ativado (§0 e `coordination/CLAUDE5-COMO-ACIONAR.md`).
3. Arte entregue → conferida por imagem → ligada ao layout (`ART`, `VER`) → Codex.

**P1 · define o padrão que todo o resto vai seguir (poucas decisões, grande efeito)**
4. Piloto «complementares no padrão de exame + enxugar» em Toxicología → José aprova o critério.
5. José monta o padrão de infográficos no Drive → prompt do Work + inventário por matéria.
6. Plano de blocos de Bioestadística (e Imagenología) para José aprovar.

**P2 · produção em escala (depois de P1; as filas A/B rodam em paralelo)**
7. Passada editorial em todas as matérias com a regra de §1 (grupos A e B).
8. Infográficos padronizados, uma matéria por PR (Work).
9. Bioestadística e Imagenología do zero.
10. Resumos pendentes (Histología I osificación/hematopoyético, Biología transporte/GAG), prova final de Fisiopatología II, títulos do índice = cátedra.
11. Audiolibros por matéria (depende dos áudios de José).

**P3 · acabamento e higiene**
12. Layout em Semiología II; liberação em ondas; selo de novidades/progresso/revisão de erros; limpeza e consolidação do PLANO.

Regra de desempate: o que **desbloqueia outro agente** vem antes; o que **José já vê** vem antes do que é novo; mudança de padrão vem **antes** da produção em escala.

## 0. Quem faz o quê (sem sobreposição)
| Agente | Fila |
|---|---|
| **Claude 4 (gerente + rodadas horárias)** | coordenação; ligar arte ao layout; caneta/layout; editorial das matérias do grupo A abaixo; reescrita de Bioestadística e Imagenología (do zero); áudio (manifesto) |
| **Claude 5 (executor, quando José acionar)** | editorial das matérias do grupo B abaixo (passada de «complementares no padrão de exame») — uma PR por bloco, `@codex review` |
| **Work (ChatGPT)** | arte: Farmaco II, Fisio I, AP I (em curso) → fila de arte das matérias sem arte → **infográficos padronizados** (depois do padrão de José) |
| **Codex** | revisão independente de toda PR (recibo na versão final) |
| **José** | testes de layout/caneta (ordem em §6), padrão de infográfico no Drive, áudios, aprovação final |

Grupo A (Claude 4): fisiopatologia-ii, farmacologia, biologia, embriologia, histologia-i, histologia-ii, anatomia-patologica (I), fisiopatologia (I), anatomia-patologica-practica, histologia-i/ii-practica.
Grupo B (Claude 5): farmacologia-ii, neurologia, ortopedia, oftalmologia, dermatologia, anestesiologia, toxicologia, medicina-legal, medicina-familiar, semiologia, anatomia-i, guarani, anatomia-patologica-ii (+practica), internacionalizacion-interculturalidad.
(Se o Claude 5 não for acionado, o grupo B volta às rodadas do Claude 4, na ordem listada.)

## 1. Passada editorial em TODAS as matérias (nova regra de José)
Ao passar por cada matéria, **além** das leis G0/8-A:
1. **Complementares no padrão das «Basadas en examen»** do banco: mesmo tipo de raciocínio (caso/mecanismo/conduta), enunciado direto, 4–5 alternativas com distratores plausíveis, uma só melhor resposta, explicação curta que reforça (não ensina pela primeira vez).
2. **Enxugar complementares e flashcards** pelo que é central do resumo: manter o que acrescenta valor avaliativo real (8-A.1/8-A.1-B); descartar redundância e detalhe periférico; flashcards = o essencial do bloco, não cópia do resumo.
3. **Usar esse corte para focar o resumo** no que é principal (G0; densidade; prioridade didática silenciosa derivada das provas), sem perder profundidade nem destaques/notas/traços/ids.
4. **Piloto antes do lote:** fazer a passada completa em UMA matéria (proposta: Toxicología, que já tem layout+arte+provas) e **José aprova o critério** (quantos complementares/flashcards por bloco) antes de aplicar nas outras. Contagens declaradas no site são atualizadas (8-A.10). Cada PR registra antes/depois.
Nunca apagar questões «Basadas en examen»; nunca mudar gabarito científico; reformular preservando id (8-A.1-B).

## 2. Infográficos (padronizar quase todas as matérias)
- José monta no Drive a **pasta-padrão** («Repasso Med – Padrão de Infográficos»): estrutura desejada + alguns exemplos reaproveitáveis.
- Claude 4: com o padrão, escreve o **prompt do Work** e o **inventário por matéria** (quais infográficos existem, onde estão, o que refazer) e define o contrato técnico (formato, tamanho, alt text, posição no bloco, como o modo «Infografías» do layout os conta).
- Work: refaz aos poucos, **uma PR por matéria**, começando pelas de maior uso; cada PR com conferência de ciência (conteúdo vem do resumo atual, nunca inventado).
- Enquanto o padrão não chega, o Work segue a fila de arte de §3.

## 3. Arte editorial (capas/blocos)
Entregues e ligadas (26/12): Farmacología II, Fisiopatología I, AP I. Já ligadas antes: Semio II, Medicina Familiar, Anestesiología, Dermatología, Oftalmología, Neurología, Ortopedia, Toxicología.
Fila seguinte (**ordem aprovada por José em 26/12 12:38**; prompt em `coordination/arte/PROMPT-WORK-ARTE-FILA-2-2026-12-26.md`): Biología, Embriología, Histología I, Histología II, Farmacología I, Anatomía I, Medicina Legal, Guaraní, AP práctica, AP II, Semiología I, Internacionalización. **Bioestadística e Imagenología só depois de refeitas** (§4).
Por entrega: conferir cada imagem (anatomia), ligar ao `ART` em `rm-layout.js`, subir `VER` (rm-pilot.js + index.html), Codex.

## 4. Bioestadística e Imagenología (refazer do zero)
1. Levantar o material da cátedra no Drive (slides, provas) e a literatura-base permitida.
2. Plano de blocos + lacunas → aprovação de José (resumo de uma página por matéria).
3. Escrever bloco a bloco (G0 §13: ensinar do zero), banco de questões novo no padrão de exame, flashcards enxutos.
4. Só então: layout, caneta, arte.
Responsável: Claude 4 (começa por Bioestadística); Claude 5 pode assumir Imagenología.

## 5. Audiolibros
- Já funciona no beta (Semiología II): motor `rm-audio*`, manifesto `get-audio-manifest`, bucket Supabase privado + URLs assinadas, liberação por `RM_AUDIO_SLUGS` e `RM_PILOT_AUDIO_UIDS` (variáveis do Netlify, **só José mexe**).
- Para cada matéria: José fornece os áudios (m4a, um por bloco); Claude 4 prepara a convenção de nomes/manifesto e a PR (sem tocar segredos); José sobe ao bucket e libera o slug. Ordem sugerida: as matérias já testadas por José.
- Sugestão: não liberar para alunos antes de testar o player em celular.

## 6. Ordem de testes do layout/caneta (José) — das mais maduras às mais densas
1 Medicina Familiar · 2 Toxicología · 3 Oftalmología · 4 Dermatología · 5 Anestesiología · 6 Ortopedia (tem traços ancorados) · 7 Biología · 8 Embriología · 9 Histología I · 10 Histología II · 11 Fisiopatología II · 12 AP I · 13 Farmacología II · 14 Neurología (a maior) · 15 Fisiopatología I · 16 AP práctica · 17 Semiología I · 18 Anatomía I · 19 Farmacología I · 20 AP II e AP II práctica · 21 Guaraní · 22 Medicina Legal · 23 Histología I/II práctica · 24 Internacionalización.
Em cada uma: abrir 2 blocos com tabelas, o índice, o modo «Preguntas» (Todas/Examen/Complementarias), desenhar um traço com a caneta, e reportar «matéria + bloco + o que viu». Se algo estiver ruim, a matéria é desligada na hora.

## 7. Limpeza e organização
- Fechar PRs paradas já decididas (#1386 depois da entrega do Work; #1008 e #724 seguem paradas por decisão).
- Arquivar relatórios antigos de `coordination/qualidade` e `coordination/arte` num índice (sem apagar).
- Consolidar o PLANO: mover o que está concluído para o histórico e manter só o que está aberto.
- Remover duplicatas de scripts/relatórios só com listagem prévia e aprovação.

## 8. Sugestões de produto (para o site ficar profissional, simples e leve)
1. Liberação em ondas (3–4 matérias por vez).
2. Selo/nota de «novidades» por matéria.
3. Progresso por matéria (blocos vistos, questões respondidas).
4. Tela de revisão com as questões erradas (revisão espaçada).
5. Versão para imprimir/PDF de cada bloco.
6. Busca global entre as matérias.
7. Menos é mais: um único «caminho de estudo» sugerido por bloco (ler → questões → flashcards), sem poluir.

## 9. Checklist mestre (atualizar a cada rodada)
- [x] Work: arte Farmaco II / Fisio I / AP I (#1639, #1640, #1642; ligadas)
- [ ] Work: 12 matérias sem arte
- [ ] José: padrão de infográficos no Drive
- [ ] Work: infográficos padronizados (por matéria)
- [ ] Piloto da passada «complementares no padrão de exame» (Toxicología) + OK de José
- [ ] Passada editorial em todas as matérias (grupos A e B)
- [ ] Bioestadística do zero · Imagenología do zero
- [ ] Resumos Histología I (osificación, hematopoyético) e Biología (transporte, GAG)
- [ ] Prova final restante de Fisiopatología II
- [ ] Títulos do índice = cátedra
- [ ] Layout V2 em Semiología II
- [ ] José: testes (ordem de §6) → caneta → aprovação final → liberação em ondas
- [ ] Audiolibros por matéria
- [ ] Limpeza e consolidação do PLANO
