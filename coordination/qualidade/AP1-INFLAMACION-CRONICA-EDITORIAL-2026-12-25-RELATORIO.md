# AP I (teórica) · Inflamación crónica — revisão editorial (25/12/2026)

**Executor:** Claude 4 (rodada horária 06:55) · **Arquivo:** `netlify/functions/materias-privadas/anatomia-patologica.html`, prosa da seção `#inflamacion-cronica` (Bloque 08) + 1 explicação espelhada (bloco + banco).
**Fonte:** literatura (Robbins). Não há slide da cátedra de AP I teórica no Drive (como nos blocos anteriores, #1545–#1567).
**Grifos/notas/traços:** `user_highlights` com `block_id` de crônica/granuloma = 0 (Supabase, só leitura, 25/12 ~07:05 UTC); 0 traços em AP I.

## Encontrado
- **Repetições:** introdução 2× (rm-detalle + parágrafo seguinte); dois cartões «Desde cero» sobre o granuloma; tabela caseoso × no caseoso 2× (mini-tabela + tabela da seção) além da tabela de doenças.
- **Lacuna 8-A.2:** a MCQ «de examen» de característica da crônica tem como resposta «proliferación de pequeños vasos (angiogénesis)» — a prosa só dizia «intentos de reparación (fibrosis)»; a angiogênese aparecia só na legenda/SVG.
- **Erros/imprecisões:** linfócitos «predominan en la inflamación granulomatosa» (contradiz granuloma = coleção de macrófagos; Robbins: dominam nas autoimunes/hipersensibilidade); caseoso «histoplasma, criptococo» sem matiz; lepra sem distinguir tuberculoide × lepromatosa; explicação «NO necrosantes» (bloco + banco) com frase quebrada («porque el agente (o no hay…»).
- **Meta-linguagem:** key-box «CITA 2 enfermedades…».
- **HTML:** `quiz-section` aninhada (repaso del bloque).

## Alterado
- Introdução única (dura semanas–anos, mas não se define só pelo tempo; pode seguir a aguda ou começar insidiosa) + parágrafo dos 3 processos com angiogénesis e fibrosis.
- «Desde cero» 2 → 1 (fica o que explica o granuloma inmunitario × de cuerpo extraño); o conteúdo do cartão «capa por capa» passou para a lista «Inflamación granulomatosa» (corona de linfocitos, fibrose, necrose caseosa); mini-tabela repetida fora.
- Causas: *Treponema*, vírus e parasitas; agentes exógenos não degradáveis; lípidos do plasma → aterosclerose.
- Células: macrófago vem do monócito, ativação M1 (microbios + IFN-γ) × M2 (IL-4/IL-13 → reparação); linfócitos corrigidos + B → plasmócitos; eosinófilos com proteína básica maior; neutrófilos persistentes (osteomielite crônica).
- Tabelas: caseoso «algunas micosis (histoplasmosis)»; lepra tuberculoide × lepromatosa; goma da sífilis terciária (Robbins); linha nova «Micosis profundas» (flashcard já citava); key-box sem «CITA», com necrosantes × não necrosantes coerente com os dois gabaritos.
- Explicação de «Cita enfermedades granulomatosas NO necrosantes» reescrita (2 cópias idênticas, bloco + banco).
- `quiz-section` desaninhada (só um `<div>` e um `</div>` a menos; mesmos itens e ordem).
- **Nenhum enunciado, alternativa ou gabarito mudou.**

## Verificação
- Script: 734 enunciados e alternativas iguais à `main`; 734 quiz-items; banco 367; seção com `<div>` 104/104 e tags de tabela/lista balanceadas; explicação nova 2×, antiga 0×.
- Revisor separado (agente): **0 P1**; 2 P2 (pronome sem antecedente; explicação do Crohn) e 3 P3 (latinismo «caseum»; T na persistência de neutrófilos; tempo × definição) — todos aplicados.

## Pendências
- 8-A.1/8-A.1-B no quiz de Inflamación aguda (fila do painel).
- Opcional: na seção crônica, tinta china/mucicarmín só aparecem na resposta do Cryptococcus (a metenamina de plata está ensinada em Acumulaciones e agora na tabela).
