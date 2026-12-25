# AP I (teórica) · Aterosclerosis — revisão editorial (25/12/2026)

**Executor:** Claude 4 (rodada horária) · **Arquivo:** `netlify/functions/materias-privadas/anatomia-patologica.html`, seção `#aterosclerosis` + 2 explicações espelhadas no banco (`#banco-oficiales-anato`).
**Fonte:** literatura (Robbins). Não há slide da cátedra de AP I teórica no Drive (como nos blocos anteriores, #1545–#1558).
**Grifos/notas/traços:** `user_highlights` com `block_id = aterosclerosis` = 0; `user_notes` e `user_ink_strokes` de `anatomia-patologica` = 0 (Supabase, só leitura, 25/12 05:10 UTC).

## Encontrado
- Resumo curto que **não ensinava** antes do quiz vários pontos cobrados por questões «de examen» (8-A.2): colesterol e ésteres no núcleo; hendiduras de colesterol; linfócitos T e os 4 tipos celulares; músculo liso também como célula espumosa; traços da placa estável (músculo liso/colágeno abundantes, inflamação escassa); cambios agudos (fisura, erosão/ulceração, hemorragia intraplaca); síndrome metabólico como fator modificável; transporte reverso da HDL.
- Explicação do aneurisma (bloco + banco): «las placas se forman en la íntima/media → destruyen la capa elástica media» — a placa é da **íntima**; ela comprime e adelgaça a média.
- Lista de complicações (bloco + banco): «Rotura de la placa → hemorragia» (a rotura leva a trombose; a hemorragia é intraplaca).
- Explicação do perfil lipídico (bloco + banco): «la fórmula de riesgo cardiovascular usa LDL/HDL + colesterol total + triglicéridos» (impreciso).
- Nota na margem: «una del 40 % vulnerable da infarto hoy» (exagerado).

## Alterado
- `rm-detalle` reescrito: definição (íntima, artérias grandes e médias, inflamação crônica pela literatura); formação em 5 passos (monócito → macrófago, receptores scavenger, estria gordurosa, citocinas de macrófagos/T/plaquetas, músculo liso média → íntima); «Qué tiene la placa» (cápsula × núcleo, colesterol e ésteres, cor amarela pela LDL oxidada, hendiduras, calcificação distrófica); tabela estável × vulnerável com 5 linhas; complicações (cambios agudos → trombo na rotura/erosão; hemorragia intraplaca agranda/rompe; estenose; aneurisma por compressão e isquemia da média); tabela de fatores de risco; LDL × HDL. Key-box resumida. Nota da margem matizada.
- 3 frases de explicação corrigidas, **iguais no bloco e no banco** (2 cópias cada).
- **Nenhum enunciado, alternativa ou gabarito mudou** (734 quiz-items; enunciados byte a byte iguais). Flashcards intactos.

## Verificação
- Script: 734 enunciados iguais ao `main`; HTML da seção balanceado; textos antigos 0×, novos 2× (explicações).
- Guard local: 🟡 só avisos de escopo/origem (normais fora do workflow).
- Revisor separado (agente): 0 P1; 1 P2 (trombo só na rotura/erosão) e 4 P3 aplicados; P3 opcionais não aplicados: «rotura» × «ruptura» (ambos corretos), vulnerabilidade citada na margem, tabela e key-box (a key-box é recapitulação).

## Pendências
- Nenhuma nova. Pequenos já listados no PLANO seguem (¿ faltando em enunciados de AP I, tags MCQ × OPCIÓN MÚLTIPLE — exigem a ponte do Guard).
