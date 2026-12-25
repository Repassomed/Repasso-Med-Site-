# AP I (teórica) · «¿» que faltava + rótulo «MCQ» → «OPCIÓN MÚLTIPLE» — 25/12/2026

Arquivo: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/anatomia-patologica.html` (único arquivo do site alterado).
Grupo A (§2 do PLANO: correção mecânica de ortografia/rótulo; nenhum conteúdo médico, alternativa, resposta ou explicação muda).

## O que mudou
1. **Sinal de abertura «¿»**: 35 enunciados (× 2 cópias: bloco + banco = 70 quiz-items) terminavam em «?» sem «¿». O «¿» entrou no início da oração interrogativa (depois da descrição do caso quando há caso; ex.: «…a término. ¿Qué proceso celular…?»; «…en sus células?» etc.). Três ficaram com o sinal depois do complemento inicial, como pede a norma: «En la lesión de membrana, ¿qué ion…?», «Sobre los depósitos de material amiloide, ¿qué afirmación…?», «En la respuesta inflamatoria, ¿cuál de estos eventos…?».
2. **Fica para a próxima PR (grupo B):** «¿Qué cambios se ven en la necrosis coagulativa y<em>no</em>en la apoptosis?» (sem espaços) só ganhou o «¿». Com os espaços, o enunciado fica **idêntico** a outra questão de prova do mesmo quiz de Necrosis («…y no en la apoptosis?», resposta «Rotura de la membrana lisosomal»; a primeira tem a mesma resposta com outros distratores) → é uma duplicata 8-A.1-B, que se resolve junto com os espaços numa PR própria.
3. **Rótulo do tipo de questão**: 110 `quiz-tag mcq` diziam «MCQ» e 138 «OPCIÓN MÚLTIPLE» → todos «OPCIÓN MÚLTIPLE» (mesma classe CSS; o rótulo não faz parte do enunciado para o Guard).

## Contrato técnico
- A matéria não tem id `q-…` → cada um dos 70 quiz-items com enunciado alterado leva `data-guard-previous-stem-sha1` = SHA-1 do enunciado anterior (calculado com `tools/qa/guard/materia.py`). Nos 16 itens que já tinham a ponte de uma reformulação antiga, a ponte foi atualizada para o enunciado atual da `main`.
- Grifos: `user_highlights` (Supabase, só leitura) não tem nenhum grifo de AP I em enunciado de questão (os únicos com «?» estão na prosa de `introduccion`/`adaptacion`, intocada).
- Conferência por script: 734 quiz-items antes e depois; alternativas, respostas e explicações byte a byte iguais; 0 enunciados com «?» sem «¿»; 0 rótulos «MCQ».
