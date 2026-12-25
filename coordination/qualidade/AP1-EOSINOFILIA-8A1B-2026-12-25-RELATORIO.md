# AP I teórica · 8-A.1-B da duplicata «necrosis coagulativa × apoptosis» (25/12/2026)

**Tarefa:** PLANO §7, próxima (1). Grupo B. Arquivo: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/anatomia-patologica.html`.

## Achado
No quiz do bloco `#necrosis` (e no banco) havia duas MCQ com o mesmo ponto:
- **A** (l. ~1657 bloco / ~5602 banco): «Qué cambios se ven en la necrosis coagulativa y<em>no</em>en la apoptosis?» — resposta: ruptura da membrana lisosomal.
- **B** (l. ~1882 bloco / ~5729 banco): «¿Qué cambios se ven en la necrosis coagulativa y no en la apoptosis?» — mesma resposta.

Classificação 8-A.1: **duplicata semântica** (mesmo conceito, mesma conclusão; só mudam os distratores). Quem acerta uma acerta a outra.

## Decisão 8-A.1-B
- **Canônica = B** (ortografia certa, explicação correta e enxuta; distratores picnosis/cariorrexis/eosinofilia = os três achados comuns às duas mortes). Fica intacta.
- **A reformulada no lugar** (8-A.9: nada é apagado; mesma posição, bloco + banco, ponte do Guard `data-guard-previous-stem-sha1="dff51ee3…"` nas 2 cópias). A versão antiga também tinha uma frase confusa na explicação («La condensación de la cromatina es típica de la apoptosis pero la picnosis también la presenta»).
- **Ponto novo, distinto e já ensinado antes do quiz:** por que o citoplasma necrótico fica mais eosinofílico. Ensinado em «Morfología de la necrosis → En el citoplasma» («pérdida del ARN citoplasmático … + las proteínas desnaturalizadas captan más eosina»), no «Cómo leer» da figura de morfologia e no flashcard «¿Por qué el citoplasma se ve más rosado?». Nenhuma questão do quiz cobria esse mecanismo (8-A.2 ok: RESUMO ENSINA → QUESTÃO COBRA).
- Literatura: Robbins & Cotran, *Patología estructural y funcional*, cap. 2 (necrose: eosinofilia aumentada por perda do RNA citoplasmático, que liga hematoxilina, e por proteínas desnaturalizadas, que ligam eosina). Distratores: glicogênio e lipídios se dissolvem no processamento e deixam o citoplasma claro; sais de cálcio são basófilos na H-E; a entrada de água (tumefação) dilui e empalidece o citoplasma.

### Versão anterior (registro 8-A.9)
Enunciado: «Qué cambios se ven en la necrosis coagulativa y<em>no</em>en la apoptosis?» · opções (bloco) a) Ruptura de la membrana lisosomal ✓ b) Fragmentación nuclear c) Retracción celular con citoplasma eosinofílico d) Condensación de la cromatina · (banco) mesmas opções, resposta c).

### Versão nova (mesmo enunciado, opções e explicação no bloco e no banco)
«¿Por qué el citoplasma de una célula con necrosis coagulativa se ve más eosinofílico (más rosado) con hematoxilina-eosina?» · resposta: pierde el ARN citoplasmático y sus proteínas se desnaturalizan · distratores: acumula glucógeno y gotas de lípidos; sales de calcio dentro de las mitocondrias dañadas; entra agua y se concentran sus proteínas. Letra correta mantida em cada cópia (bloco **a**, banco **c**), como na versão anterior — exigência da ponte do Guard.

## Contagens
Quiz-items iguais em número (734); banco 367; nenhuma questão nova ou retirada. Contagens declaradas não mudam. Grifos: 0 conhecidos em `necrosis` (§5 9i). Nada de pagamentos/auth/Supabase.

## Revisor separado
0 P1, 0 P2. 2 P3: (1) pista de comprimento — a correta era a mais longa → distratores reescritos com comprimento parecido e explicação ajustada (aplicado); (2) rótulo — mantido «Basada en preguntas de examen» porque os 734 itens da página usam esse rótulo (banco de parciais da cátedra = provas reais, decisão de José 08/12); não há prova específica para o mecanismo da eosinofilia, a questão ocupa o lugar da duplicata reformulada (precedente #1581/#1590).

## Codex (commit 9bc25a6)
1 P2: o conceito cobrado mudou, então o rótulo «Basada en preguntas de examen» não se transfere → **aplicado**: a questão passa a «Pregunta complementaria» (`quiz-tag variante`, padrão do site) nas 2 cópias. A página não declara contagens por origem (nada a ajustar): agora 733 «de examen» + 1 complementar.

**Pendência registrada (fora desta PR):** as reformulações da #1581 (mitocôndria → sítio extracelular da nucleação) e da #1590 (fígado/armazón; líquido seroso) também mudaram o conceito e mantiveram o rótulo de exame → conferir e relabelar numa PR própria.

**Ordem (#892):** como agora é complementar, a questão foi para o **fim do seu grupo** (bloco: fim da `quiz-section` «Preguntas derivadas y de práctica»; banco: fim do grupo «🔁 Necrosis»), depois das de exame. Só posição; texto idêntico.
