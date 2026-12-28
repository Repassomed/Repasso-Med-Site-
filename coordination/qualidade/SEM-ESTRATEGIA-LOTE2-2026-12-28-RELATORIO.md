# Sem estratégia de prova · lote 2 (2026-12-28)

Mesma limpeza da #1713, agora em 9 matérias (pasta `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/`). `bioestadistica.html` não foi tocado.
Conferido por script: nº de linhas, `id=` (md5 da lista) e nº de `quiz-item` + `flashcard` idênticos antes/depois em cada arquivo. Nenhuma ciência, número, alternativa ou gabarito mudou.

## Trocas (ocorrências)

| Matéria | Troca | Qtd |
|---|---|---|
| anatomia-patologica-ii-practica | «Trampa clásica» → «Error frecuente» (rótulos, flashcards) | 37 |
| | «Trampa clásica del bloque:» → «Error frecuente del bloque:» | 7 |
| anatomia-i | `<b>La trampa:</b>` → `<b>Error frecuente:</b>` (+ «del grupo», «Por qué se comete este error») | 38 |
| | «trampa clásica / más clásica / de siempre / más repetida» → «error más frecuente / de siempre / más repetido» | 11 |
| | «la cátedra construye estas preguntas…» → «las preguntas suelen dar vuelta la definición, sin inventar» | 2 |
| | CSS `content:"🪤 TRAMPA CLÁSICA"` (texto visível do `.a1-trap`) → «ERROR FRECUENTE» | 1 |
| medicina-legal | «Es la respuesta marcada en la prueba» → «de la cátedra» | 4 |
| | «que el examen mezcla a propósito» → «que suelen confundirse»; «que se preguntan juntos» → «que van juntos» | 2 |
| imagenologia | «Lo que cae en la prueba» → «Lo esencial» | 3 |
| | «Cae en el examen» → «Dato clave»; «candidato(as) a caer en el examen» (2); título «lo que cae en el examen»; «Estándar CONFIRMADO del examen»; «(90% del examen)»; «hasta el examen»; «patrón del examen real»; «para el examen de Imagenología»; «las preguntas toman comparaciones» | 11 |
| | etiqueta «IMAGEN DEL EXAMEN» → «IMAGEN DEL CUESTIONARIO» | 5 |
| anatomia-patologica-ii | «el examen busca/adora/pide», «casi todas las preguntas del parcial», «las que se preguntan» | 4 |
| | «Respuesta registrada en la prueba» / «(registrado en la prueba)» → «de la cátedra» / «(según la cátedra)» | 6 |
| farmacologia | «La trampa clásica está en el gráfico» → «El error más frecuente está…» | 1 |
| farmacologia-ii | «el examen mezcla», «Regla de oro para el examen», «Reglas que sí se preguntan», cabeçalho «Detalle de examen» → «Detalle clave», «relato de examen» → «relato» | 6 |
| histologia-i, embriologia | nenhum texto visível com estratégia | 0 |

## Deixado de propósito

- Rótulos oficiais 8-A.4 («Basada en preguntas de examen», «… basada en examen») e contadores «N de examen · M variantes» de histologia-i (descrevem a origem das questões).
- «el examen» em sentido clínico/legal (examen físico, pericial, externo, «Al examen: …»), «cae en» literal (p. ex. «el cuerpo cae en el mismo plano»), «tomar» = ingerir.
- «parcial»/«del parcial» como identificação de unidade ou escopo (AP II práctica: «siete láminas del parcial», «Parcial 2»; nota sobre origem das preguntas do Parcial 2) e «parcial» = incompleto.
- «prueba» como evidência/teste.
- Comentários HTML e CSS com «LO QUE MÁS CAE» / «pegadinha» (histologia-i, embriologia, farmacologia-ii, anatomia-patologica-ii): não são texto visível. Não alterados.
- «trampa» / «distractor» no corpo como conceito de erro ou de caso clínico (ex.: «la segunda trampa», «acalasia, distractor clínico», «(d) es la trampa» em farmacologia-ii): não são rótulo de estratégia; sugiro passada própria se José quiser eliminá-los.
- Casos de «cátedra» ligados a fonte («la diapositiva lo usa como distractor») mantidos.

## Pendências

- Não vi o site renderizado; trocas são só de texto.
- Resíduos de «trampa» no corpo (acima) e a palavra «parcial» como escopo ficam para decisão do gerente.
