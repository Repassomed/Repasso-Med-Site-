# AP I (teórica) · rótulo das 22 questões reformuladas na primera intención e nos lotes 8-A.1-B de Inflamación aguda (25/12/2026)

**Tarefa:** PLANO §7, próxima (1) (rodada 22:55). **Grupo A**: mesma regra já aplicada na #1598 (P2 do Codex) e na #1600. Quando a 8-A.1-B troca o **conceito** cobrado, o rótulo «Basada en preguntas de examen» não passa para a nova versão. Arquivo: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/anatomia-patologica.html`.

## Conferência, uma por uma
Todas as reformulações abaixo foram feitas para trazer **ganho avaliativo real** (8-A.1): cada uma cobra um ponto que a prova original não pedia. O ponto da prova continua cobrado pela canônica, que fica intacta e com rótulo de exame. Por isso, as 22 passam a «Pregunta complementaria».

| Origem | Enunciado novo (resumido) | Conceito da prova (segue na canônica) | Conceito agora |
|---|---|---|---|
| Primera intención (rodada 02:55) | «…que cicatriza por primera intención, se espera encontrar» | incisão limpa → 1.ª intenção | achados morfológicos da 1.ª intenção |
| idem | «…herida grande e infectada… sana por» | incisão limpa → 1.ª intenção | caso inverso → 2.ª intenção |
| Lote 1 (#1571) | orden correcto de los cambios vasculares | processo mais precoce | sequência vasodilatação → permeabilidade → estase |
| idem | toracocentesis na insuficiência cardíaca | característica do exsudado | transudado por desequilíbrio de pressões |
| idem | defecto de la fucosa (LAD-2) | ausência de β2-integrina | sialil-Lewis X → rodamiento |
| idem | absceso cerebral: necrose + célula | ação dos neutrófilos | licuefactiva; neutrófilos |
| idem | enzima que inicia el estallido | H₂O₂ | NADPH oxidasa |
| idem | mediadores y efectos (alternativa correcta) | C5b-9 → lise | prostaciclina × TxA₂ |
| Lote 2 (#1573) | por qué el exudado es fibrinoso | padrão «pan con manteca» | permeabilidade alta → fibrinogênio |
| idem | aspecto ao MO do exsudado fibrinoso | padrão «pan con manteca» | rede eosinófila |
| idem | fibrina que no se elimina | padrão «pan con manteca» | organização → cicatriz, aderências |
| idem | produto da mieloperoxidasa | H₂O₂ | hipoclorito |
| idem | inibidor da COX-2: risco | redução do dor | trombose cardiovascular |
| idem | composição do pus | inflamação purulenta | pus + bactérias piógenas |
| idem | histamina preformada en… | histamina na fase imediata | origem: mastócitos |
| idem | histamina: mecanismo e duração | fase transitória imediata | contração endotelial, 15–30 min |
| Lote 3 (#1575) | 3 mecanismos da permeabilidade | 2 alterações vasculares | contração, lesão endotelial, transcitose |
| idem | dor multifatorial | 2 mediadores do dor | mediadores + pressão do edema |
| idem | por que o neutrófilo chega primeiro | 2 células inflamatórias | cinética neutrófilo → macrófago |
| idem | 5 sinais cardinais e quem agregou o quinto | sinais por vasodilatação | Celso + Virchow |
| idem | E-selectina induzida por… | moléculas do rodamiento | IL-1 e TNF |
| idem | leucotrienos sobre os brônquios | mediadores da permeabilidade | broncoespasmo |

**Conferidas e mantidas como exame:** o CASO da tricrómica (#1555) continua sendo uma questão de **datar a ferida pelo colágeno**, com as mesmas opções. Só a descrição ficou sem ambiguidade, então o rótulo fica. As outras pontes do Guard em `inflamacao` («MÁS TARDÍAMENTE», úlcera do antro, derrame pleural turbio, neumonía de 58 años, vasos da migração) vieram só do «¿» de abertura da #1596. O conceito não mudou.

## O que muda (44 cópias = 22 questões × bloco + banco)
- O rótulo passa de `<span class="quiz-tag oficial">Basada en preguntas de examen</span>` para `<span class="quiz-tag variante">Pregunta complementaria</span>`, no padrão da #1598 e da #1600.
- Ordem exame → complementar (#892): as complementares vão para o fim da sua `quiz-section`, com reordenação estável (5 grupos).
- Ficam **idênticos**: enunciados, alternativas, letras, explicações e pontes do Guard (`data-guard-previous-stem-sha1`).

## Verificação (script)
- 734 quiz-items antes e depois. O multiconjunto é idêntico se ignorarmos só o rótulo, e o texto fora dos quiz-items também é idêntico. `<div>` = `</div>`.
- Cada enunciado aparece em 2 cópias (bloco + banco), ambas «Pregunta complementaria».
- Agora: 682 «Basada en preguntas de examen» + 52 «Pregunta complementaria» (antes 726 + 8). Nenhum grupo tem questão de exame depois de complementar.
- Nenhuma explicação remete a «la pregunta anterior»: a mudança de posição não quebra referências.
- A página não declara contagens por origem, então não há nada a ajustar (8-A.10).
- Grifos: 0 em `inflamacao`, `reparacion` e no banco (§5 9i). 0 traços de caneta em AP I.
