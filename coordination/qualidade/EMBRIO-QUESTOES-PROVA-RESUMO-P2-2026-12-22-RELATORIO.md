# Embriología · «Questões de Prova» do `Resumo P2 Embriologia .pdf` (Lei 8-A)

**Data:** 22/12/2026 · Claude 4 (rodada horária)
**Fonte:** Drive `18yDAhdNb9WcjuPhvh5ZaeX8XAw0v0Mm5` (conta gabrielaulasrepaso), seção «Embriología Questões de Prova», 10 perguntas abertas com respostas do aluno. **Prova real** por decisão de Gabriel (20/12, PLANO §6).
**Arquivo:** `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/embriologia.html` (matéria sem id → reformulações com `data-guard-previous-stem-sha1`, mesma letra correta).

## Gabarito
Pela cátedra (prosa dos blocos, que segue o `Resumo P1/P2`) e pela literatura (Langman). **Não** pela resposta do aluno, que tem erros: «1 óvulo y 3 corpus polares» como resultado da fecundação; poliespermia → «mutaciones» (é triploidia). Os dois erros viraram distrator/correção na explicação.
Formato: pergunta aberta → múltipla escolha «Basada en preguntas de examen» (precedente de Dermatología #1036).

## Item → decisão → destino

| Item da prova | Questão do site antes | Decisão (8-A.1 / 8-A.1-B) | Destino | Letra |
|---|---|---|---|---|
| 1 · Fecundação: o que é, onde, resultado | «📍 La fecundación ocurre en:» (compl.) | duplicata semântica; a da prova é mais completa → **reformulada no lugar** | B07 + banco | d (=) |
| 2 · Reação acrossômica | «⚔️ La reacción acrosómica sirve para:» (compl.) | idem → **reformulada** («¿Qué es…?», liberação das enzimas + função) | B07 + banco | b (=) |
| 3 · Fases da fecundação | «🔢 El orden correcto es:» (compl.) | idem → **reformulada** (as três fases da cátedra; capacitação e respostas do ovócito na explicação) | B07 + banco | b (=) |
| 4 · Importância do bloqueio da poliespermia | (a complementar cobra o **mecanismo**, reação cortical) | relacionada mas distinta → **nova** | B07 + banco | a |
| 5 · Processos ativados na fusão | (V/F de exame só cobre a meiose II) | nova (as três respostas do ovócito) | B07 + banco | c |
| 6 · Resultado da fecundação | (V/F «46» e «sexo» isolados) | nova (o conjunto dos três resultados) | B07 + banco | d |
| 7 · Blastômeros e mórula | «🍇 La mórula se caracteriza por:» (compl.) | duplicata semântica → **reformulada** | B08 + banco | c (=) |
| 8 · Destino das massas interna e externa | «🧫 … el embrioblasto … dará origen a:» (compl.) | idem → **reformulada** (as duas massas) | B08 + banco | c (=) |
| 9 · Como se forma o blastocisto | «💧 El blastocele aparece hacia el:» (compl.) | idem → **reformulada** (mecanismo + dia 4–5) | B08 + banco | a (=) |
| 10 · Etapas do ciclo menstrual | — | nova | B06 + banco | c |

Aproveitado 10/10; 0 ilegíveis; 0 descartados.

## Cobertura (8-A.2)
Tudo já ensinado na prosa antes do quiz: B06 tabela «Las fases del ciclo uterino»; B07 «Las tres fases de la penetración», definição da reação acrosómica, «el ovocito responde con tres procesos» (inclui triploidia 69), «Tres cosas que decide la fecundación»; B08 segmentação/mórula ~16, formação do blastocele, embrioblasto → embrião / trofoblasto → placenta. Nenhuma mudança na prosa.

## Ordem e banco
- Nos blocos 06–08, as de exame passam a vir antes das complementares (#892).
- **Erro antigo corrigido (grupo A):** no banco geral, **17 questões** dos blocos 07 (6), 08 (5), 09 (2) e 12 (4) estavam por engano no fim do grupo «13» (que mostrava 25 questões com o título de 8). Agora cada uma está no seu grupo, na ordem do bloco. Nenhum texto mudou nelas.
- Contagens: banco **107 → 111**, de exame **20 → 30**, complementares **87 → 81**; grupos 06 = 6 + 1, 07 = 7 + 6, 08 = 3 + 5 (iguais ao real). `quiz-item` 214 → 222.
- Layout/caneta não estão ligados em Embriología (`rm_materia_rollout` sem linha; leitura). Grifos de alunos em emb06–08 estão só na prosa, que não mudou.

## Testes
- Bloco = banco (111 × 2, idênticos salvo espaços). Guard local: HTML equilibrado, gabaritos válidos, 12 pontes de enunciado pareadas (6 × 2). Aviso «contagens 111 × 222» é o mesmo de antes (107 × 214: o Guard soma bloco + banco).
- Correta nunca é a mais longa nas 10 (script).
- **Revisor independente:** sem P1. P2 aplicados: explicação da Q1 sem o conceito «óvulo como passo intermediário» (não ensinado); redação da Q1 uniformizada. P2 **não aplicado:** a complementar «🏗️ El trofoblasto dará origen a» ficou quase redundante com a nova Q8 → mantida (8-A.9, não apagar); candidata a «Más preguntas complementarias» se o bloco chegar a ≥ 10 de prova. Registrado também (pré-existente, fora do escopo): 8 questões dos blocos 02–05 têm a cópia do banco com texto diferente da do bloco.
