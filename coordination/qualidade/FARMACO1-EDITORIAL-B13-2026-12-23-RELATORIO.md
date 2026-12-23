# Farmacología I · Bloque 13 (Anestésicos) — revisão editorial · 23/12/2026

**Executor:** Claude 4 (rodada horária) · **Arquivo:** `farmacologia.html`, seção `#anestesicos` · **Grupo B** (ensino novo).

## Fonte
Literatura-base (Katzung; Goodman & Gilman; orientação ASRA sobre LAST). **Não há aula da cátedra deste tema no Drive** (pasta Farmacologia: `Compilado de Farmacología I` só cita o tiopental na farmacocinética e o droperidol/fentanil nos opioides; `Farmaco.docx` é instrução, não fonte).

## O que mudou (fonte → bloco → decisão → destino)
| Achado | Decisão |
|---|---|
| Nota de margem sobre tecido inflamado (anestésico **local**) estava no passo dos anestésicos **gerais** | Movida para o passo do mecanismo dos locais |
| Tecido ácido explicado 5× (margem, legenda, «Desde cero», «Detalles», flashcards) | Uma explicação na prosa + margem; legenda remete «explicado arriba»; item repetido de «Detalles» fora; flashcards intocados |
| «Desde cero» com 3 itens de farmacologia (não lembrete) e frase que repetia o lead | Card só com o lembrete do potencial de ação; bases débiles, uso-dependência e ordem de bloqueio passam à prosa (parágrafos «Cómo llega al canal» e «Qué fibras caen primero») |
| Uso-dependência só na figura | Ensinada na prosa |
| Truque «dos íes» com negrito errado (lid**o**ca**í**na) | Corrigido (l**i**doca**í**na, bup**i**vaca**í**na) e explicado |
| Metabolismo éster × amida só na legenda «Ojo» | Linha nova na tabela (PABA «varios, como la procaína») |
| IV: etomidato só na figura; mecanismos (GABA-A, NMDA) e broncodilatação da ketamina só em legenda/flashcard | Na prosa; tiopental com redistribuição |
| Cocaína éster sem a particularidade | Nota: vasoconstrição própria (bloqueio da recaptação de NA) |
| Duração (bupivacaína longa) só no flashcard; LAST só na figura dentro da `quiz-section` | «Detalles» ganha duração e toxicidade sistémica; figura LAST sai da `quiz-section` e fecha «Detalles» (ensino antes do quiz) |
| Adrenalina: Desde cero × Detalles repetidos | Fundido em «Detalles» (absorção lenta, duração, sangrado, toxicidade) |
| Flashcard «toxicidade cardíaca … es la de la bupivacaína» (absoluto) | «más temida con la bupivacaína» (2 cópias: bloco + mazo) |
| Explicação V/F adrenalina citava «criterio clásico de la cátedra» sem material da cátedra | «según el criterio clásico» (gabarito igual) |
| Meta-linguagem «Siguen el enfoque de la materia…» | Fora |

## Verificações
- 141 quiz-items: enunciados, alternativas e gabaritos byte a byte iguais à `main`; 1 explicação ajustada (V/F adrenalina; a matéria não tem banco geral).
- 456 flashcards (mesmo número); 1 ajustado nas 2 cópias.
- Tudo antes e depois da seção byte a byte igual; seção com `<div>` 72/72 e `<figure>` 3/3; Guard local sem falha.
- Cobertura 8-A.2: as 6 questões do bloco ensinadas antes do quiz.
- Supabase (só leitura): 0 grifos de alunos em `anestesicos` (grifos de `farmacologia` só em pk/pd/sna); 0 traços de caneta; sem linha em `rm_materia_rollout`.
- Legendas conferidas com as 3 figuras.
- Revisor separado: **0 P1**; 4 P2 + 4 P3 aplicados (1 P3 opcional — key-box repetindo a adrenalina — mantido).
