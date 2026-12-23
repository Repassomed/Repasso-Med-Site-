# Farmacología I · Bloque 15 (Cefalosporinas) — revisão editorial · 23/12/2026

**Executor:** Claude 4 (rodada horária) · **Arquivo:** `farmacologia.html`, seção `#cefalosporinas` (+ 5 flashcards no mazo geral) · **Grupo B** (ensino novo).

## Fonte
Literatura-base (Katzung; Goodman & Gilman; IDSA meningitis; parâmetro de alergia AAAAI/ACAAI 2022). **Não há aula da cátedra de cefalosporinas no Drive** (busca «cefalospor»: só as 3 figuras do site, o índice do curso em `Farmaco.docx` e o `REPASO GENERAL — FARMACOLOGÍA I.pdf`). Do material da cátedra entra um ponto: o cuestionario atribui a alergia cruzada penicilina × cefalosporina de 1.ª geração ao **anillo betalactámico** común → mantido (anel explica que o risco exista; R1 determina o tamanho).

## O que mudou (fonte → bloco → decisão → destino)
| Achado | Decisão |
|---|---|
| Duas tabelas de gerações (no «Desde cero» e na prosa) com dados diferentes (2.ª «conservan gram+» × «gram− y anaerobios»; «Cefepima» × «Cefepime») | Uma tabela só: exemplos + via + espectro + uso (cefamicinas/anaerobios, cefixima oral, ceftarolina sem Pseudomonas, cefepima AmpC) |
| «Desde cero» repetia o lead e a tabela | Card só como lembrete (mecanismo = bloco 14; cadeias laterais mudam espectro) |
| Margem: «La 3.ª es la que llega al SNC» + meta-linguagem «resuelve la mayoría de las preguntas de elección» | Meta-linguagem fora; SNC dito pelo uso (ceftriaxona/cefotaxima na meningitis; a 1.ª não chega ao LCR) |
| «Ceftriaxona de elección en la meningitis» (2 key-box exam) sem matiz | Key-box exam fora; parágrafo «la ceftriaxona no va sola»: + vancomicina, + ampicilina se risco de Listeria; neonato ampicilina + cefotaxima (IDSA) |
| Farmacocinética não ensinada | Tempo-dependente; eliminação renal com ajuste; ceftriaxona biliar + renal, sem ajuste na IR isolada |
| Efeitos adversos só na figura 3 (depois do quiz) e num key-box | Tabela antes do quiz: alergia (anel × R1, exemplos de R1, reação tardia grave), disulfiram/hipoprotrombinemia (metiltiotetrazol), barro biliar, neonato (bilirrubina, cálcio IV), neurotoxicidade da cefepima, C. difficile |
| Figuras 2 e 3 dentro/depois da `quiz-section` | Movidas para antes do quiz (fig. 2 após a meningite; fig. 3 após os adversos) |
| Key-box das exceções repetia margem, legenda e tabela | Encurtado (regra orienta; exceções na tabela; três huecos) |
| «Siguen el enfoque de la materia…» | Fora |
| Flashcards: «cefepime», «Algunas cefalosporinas + alcohol», «↑generación → mejor SNC», «4.ª/5.ª», **«no del anillo en sí»** (contradizia o cuestionario da cátedra) | Corrigidos nas 2 cópias; flashcard «Cefalosporinas — generaciones» do mazo alinhado |
| Glosário da questão 1: «La 3.ª es la que penetra al SNC» | «La 3.ª (ceftriaxona, cefotaxima) es la que se usa en la meningitis» (só a explicação; matéria sem banco geral) |
| Legenda fig. 1 «la única que se une a PBP2a» | «se une a PBP2a» (ceftobiprol também; citado na tabela) |

## Verificações
- 141 quiz-items: 140 byte a byte iguais; 1 com o glosário da explicação ajustado; enunciados, alternativas e gabaritos iguais. A matéria não tem banco geral.
- 456 flashcards (mesmo número); 4 ajustados nas 2 cópias + 1 só no mazo.
- Seção: `<div>` 49/49, `<figure>` 3, `<table>` 2/2; Guard local sem falha.
- Cobertura 8-A.2: as 4 questões do bloco ensinadas antes do quiz (conferido pelo revisor).
- Supabase (só leitura): 0 grifos e 0 traços em `farmacologia` fora de pk/pd/sna.
- Revisor separado: **1 P1** (flashcard «no del anillo en sí», pré-existente) + 4 P2 + 1 P3 aplicados; P3 opcionais não aplicados (via IM de cefepima/ceftazidima; explicação da Q4).

## Achado para depois (8-A.1-B, não mexido)
V/F quase iguais: B14 «Existe reactividad cruzada de alergia entre penicilinas y cefalosporinas» × B15 «Un paciente con alergia grave a la penicilina puede presentar reacción cruzada a las cefalosporinas» → análise de duplicata numa PR própria.
