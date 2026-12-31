# Ortopedia · `otb07` (rótulo «Bloque 06» · Complicaciones generales) · Programa Q · 31/12/2026

**Executor:** Claude (runner `@claude`) · **Arquivo:** `ortopedia.html` (seção `otb07`) · **`bancoorto` e `bancofcorto`:** não tocados · **Introdução:** não tocada («44 preguntas… 15 complementarias y 29 basadas en preguntas de examen» confere).

Regra aplicada (#1771): conta o que a alternativa **e a explicação** da questão de prova ensinam; lição #1743: se um distrator pega quem só sabe o nome sem o conceito, a complementar fica visível.

## Contagem por id
- 44 quiz-items, ids únicos. **29 de prova:** q-orto248, 285–299, 385–388, 463–469, 482, 483. **15 complementares:** q-orto241–247, 249–256.
- O bloco já tinha `rm-mas-complementarias` com q-orto253 e q-orto256. Mantidas; acrescentei em ordem de id e o resumo passou a «9 preguntas de repaso».

## Decisão por complementar
| id | Ponto | Onde a prova (alternativa + explicação) já ensina | Decisão |
|---|---|---|---|
| q-orto253, 256 | pulso não descarta; walleriana na neuropraxia | — | Já recolhidas (mantidas) |
| q-orto241 | definição do síndrome compartimental | q289 (expl.: «es la definición misma del cuadro», pressão intersticial, compartimento osteofascial, perfusão capilar). Distratores (necrose por impacto, obstrução arterial, fascite) caem com a definição | **Recolhida** |
| q-orto242 | sinal mais precoce = tensão | q285/q295 dão a tensão, mas nenhuma explica que o déficit motor (c) é tardio | Visível |
| q-orto243 | quando se alteram relleno capilar e pulsos | q295 e q285 (expl.): pulso/palidez só quando a pressão supera a sistólica, presentes nas fases iniciais. Resposta b é literal | **Recolhida** |
| q-orto244 | dor que some = possível necrose | nenhuma | Visível |
| q-orto245 | classificação intrínseca × extrínseca | q286, q289, q297–299, q463 (fraturas/hematoma/mordedura intrínsecas; vendajes, yesos, aplastamento, queimaduras extrínsecas). a e c caem pelas listas; b é a única consistente. «Cierre a tensión» só aparece na alternativa correta | **Recolhida** (limite: ver pendência 1) |
| q-orto246 | indicação de medir a pressão | q296 (expl.): «cuando la exploración no es fiable —inconsciente o en coma— o hay dudas». Resposta d é literal | **Recolhida** |
| q-orto247 | limiar de 40 mmHg | q287 (resposta) e q296 (expl.): > 40 mmHg indica fasciotomia de urgência. Os 15/25 do crônico só estão nos distratores | **Recolhida** |
| q-orto249 | postura da contratura de Volkmann | q385–387 dão garra e flexor profundo, não a postura articular | Visível |
| q-orto250 | síndrome compartimental crônico | nenhuma | Visível |
| q-orto251 | tratamento do Sudeck (usar o membro) | q290/q292 só definem o Sudeck | Visível |
| q-orto252 | axonotmesis | q293 (expl.: ruptura do axón, walleriana distal, Schwann e tubos conservados) e q469 (expl.). Distratores a, c = neuropraxia (q294), d = neurotmesis (q294/q469) | **Recolhida** |
| q-orto254 | V/F: fasciotomia subcutânea no agudo | q248 (expl. do distrator b): é a que a cátedra manda evitar no agudo | **Recolhida** |
| q-orto255 | V/F: não há prova específica para o Sudeck | nenhuma | Visível |

**Recolhidas agora: 7 (q-orto241, 243, 245, 246, 247, 252, 254). Reformuladas: 0.** Nas visíveis, um caso novo seria decorativo ou repetiria palavras da resposta (ex.: «necrosis» na q244, «uso» na q251). q255 é V/F e um caso inverteria a polaridade.

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 44 | 44 |
| Basada en preguntas de examen | 29 | 29 (intactas) |
| Complementares visíveis | 13 | 6 |
| Em «➕ Más preguntas complementarias» | 2 | 9 |

## Conferências
- `bancoorto` e `bancofcorto`: 0 linhas alteradas (as cópias do banco não recolhem).
- Arquivo inteiro: 968 quiz-items, 328 `checkTF`, 12 `<details>`/`</details>`, `<div>` abertos = fechados (6641), lista de `id=` idêntica.
- Comparação por contagem de linhas: a única linha de texto alterada é o resumo («2» → «9 preguntas de repaso»); o resto é movimento dos 7 blocos, sem editar enunciado, alternativas, letras, explicações nem gabarito (mais 7 linhas em branco de separação).
- Os itens recolhidos mantêm `onclick="checkTF…"` e `Ver respuesta`, que atuam por item, sem depender de posição. Não testei em navegador.

## Pendências
1. q-orto245 está no limite: o distrator d (tração/reperfusão) e «cierre a tensión» testam a regra «contenido × continente» além das listas da prova. Recolhi porque quem sabe as listas de q289/q463 chega à b por eliminação. Se preferir visível, é só mover de volta, com o mesmo id.
2. q-orto242 também é limite (só o distrator c, déficit motor, a mantém visível).
3. Flashcards não tocados. Conferir `user_highlights` de `otb07` no Supabase antes de podar (sem acesso neste runner).
4. Não vi o site renderizado.
