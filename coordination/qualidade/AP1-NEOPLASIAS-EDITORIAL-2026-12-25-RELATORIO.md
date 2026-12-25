# AP I (teórica) · Neoplasias — revisão editorial (25/12/2026)

**Executor:** Claude 4 (rodada horária 13:55) · **Arquivo:** `netlify/functions/materias-privadas/anatomia-patologica.html`, prosa da seção `#neoplasias` (Bloque 09).
**Fonte:** literatura (Robbins, *Patología humana*, cap. Neoplasias). Não há slide da cátedra de AP I teórica no Drive (como nos blocos anteriores, #1545–#1581).
**Grifos/notas/traços:** `user_highlights` com `subject_slug = anatomia-patologica` só em `introduccion` (32), `adaptacion` (27), `acumulacoes` (4) e `lesion` (1) → **0 em `neoplasias`** (Supabase, só leitura, 25/12 ~14:05 UTC); 0 traços de caneta em AP I.

## Encontrado
- **Contradição:** a anotação ao margem dizia que «el criterio que define malignidad es la invasión de la membrana basal», enquanto o próprio bloco (glossário, tabela, «Cómo leer», explicação de uma questão) diz que a **metástasis** é o critério definitivo e a invasão local o segundo (Robbins).
- **Erro:** TNM «T0 in situ» — o in situ é **Tis**; T0 = não se encontra o tumor primário.
- **Generalização:** «Casi todos los benignos se encapsulan, EXCEPTO el hemangioma» — Robbins: não todos (leiomioma uterino delimitado sem cápsula verdadeira; alguns hemangiomas sem cápsula nem limite). A AP I Práctica já foi corrigida no mesmo ponto (#1366).
- **Incoerência:** título «Las 3 características de las neoplasias» × «Cómo leer» da figura logo acima («Cuatro criterios»: inclui velocidade de crescimento).
- **Contradição interna:** «Desde cero» da carcinogênese dizia que «necesitás que falle el acelerador, el freno, el mecánico y el sistema de autodestrucción **a la vez**» e, na mesma frase, que «no todas las fallas tienen que estar presentes».
- **Lacuna 8-A.2:** a COMPLETAR «de examen» «La vía de diseminación metastásica típica de un tumor pulmonar (y de los sarcomas) es la ______» (resposta: hematógena) — a prosa só ensinava «carcinoma → linfática»; nada dizia que o carcinoma de pulmão (e renal, hepatocarcinoma, folicular de tiroides) também se dissemina por sangue.
- **Repetições:** o «Resumen explicado» tinha 3 cartões «Desde cero» + mini-tabela benigno × maligno + cartão de displasia/in situ, tudo repetido logo abaixo (definição, tabela completa, sequência metaplasia → invasor); **duas tabelas de vias de disseminação** (seção «3. Metástasis» e fim do bloco) + key-box «Regla clásica» repetindo as duas; frase do IHQ repetida («cuando un tumor es tan indiferenciado…» 2×).
- **HTML:** `quiz-section` aninhada no «repaso del bloque» (mesmo padrão já corrigido na Inflamación crónica).

## Alterado
- Anotação ao margem: metástasis = critério mais seguro; invasión local = o seguinte (nos carcinomas começa ao atravessar a membrana basal); tamanho e velocidade só orientam.
- «Resumen explicado»: «Desde cero» 3 → 1 (fica «cómo se nombran»); mini-tabela e cartão de displasia fora (o conteúdo está nas seções abaixo); a frase da angiogénesis (~1–2 mm, difusão) passou para o parágrafo da definição; «Excepciones traicioneras» → «Excepciones».
- Encapsulamento matizado (leiomioma uterino; hemangiomas).
- Título → «Lo que separa benigno de maligno» + uma frase sobre a velocidade de crescimento (orienta, não define).
- Uma só tabela de vias (seção 3), com o que a segunda tinha: ganglio regional / centinela (mama, melanoma), hematógena sobretudo por veias, também osso e cérebro, siembra também em pleura/pericárdio; **carcinomas que também viajam por sangue: pulmão, renal (veia renal), hepatocarcinoma (veia porta), folicular de tiroides** (Robbins) → cobre a COMPLETAR do tumor pulmonar. Segunda tabela e key-box «Regla clásica» fora (a figura e o seu «Cómo leer» ficam). A menção «Krukenberg en ovario» saiu com a tabela repetida (via discutida na literatura; nenhuma questão nem flashcard a cita).
- TNM: Tis = in situ; T1–T4 por tamanho e extensão local; T0 = sem primário encontrado.
- Carcinogênese: «cuatro sistemas que pueden fallar» (sem «a la vez»).
- IHQ: frase repetida → «Los marcadores más usados:».
- `quiz-section` desaninhada (um `<div class="quiz-section">` e um `</div>` a menos; mesmos itens e ordem).
- **Nenhum enunciado, alternativa, resposta, explicação ou flashcard mudou.**

## Verificação
- Script contra a `main`: 734 quiz-items; enunciados, alternativas, respostas/explicações e 297 flashcards byte a byte iguais; na seção, `<div>` 196/196, `table`, `ul`, `p` balanceados; 0 `quiz-section` aninhada.
- Guard local: 🟡 só avisos de execução local/escopo; banco 367 = 367, gabaritos e HTML ok.
- Revisor separado (agente): **0 P1**. 1 P2 aplicado (o termo «transcelómica», distrator em 2 questões do bloco, tinha saído com a tabela repetida → volta na tabela da seção 3). P3 aplicados: «la mayoría se encapsula» na prosa da invasão local e «suele encapsularse» no SVG; «Cada sistema»; centinela «sobre todo» em mama e melanoma. **Lacuna 8-A.2 pré-existente fechada:** a DEFINIR do grau do carcinoma epidermoide (queratinização / perlas córneas) agora é ensinada na seção «Gradación y estadificación».

## Pendências (fora do escopo)
- **Questões fora do tema no quiz de Neoplasias** (só posição, grupo A, PR própria): MCQ «células de la médula ósea … lábiles» (tema de Reparación) e CASO «ampolla … patrón morfológico» (Inflamación aguda, «práctica adicional»). Conferir antes se não são duplicatas das que já estão nesses blocos (8-A.1).
- O mesmo `quiz-section` aninhado do «repaso del bloque» existe em 7 seções de AP I teórica (introducción → inflamación aguda) → PR mecânica (grupo A).
- COMPLETAR «tumor pulmonar … hematógena» (exame): a prosa agora diz que o carcinoma de pulmão **também** usa a via hematógena (em geral vai primeiro a gânglios hilares/mediastinais); a explicação «Desde cero» da questão diz que os sarcomas «carecen de linfáticos abundantes» (razão fraca) → ajuste da explicação, bloco + banco (grupo B).
- Flashcard «Benigno vs maligno … encapsulado» (2 cópias) pode ganhar «suele» para casar com o matiz novo (grupo B pequeno).
