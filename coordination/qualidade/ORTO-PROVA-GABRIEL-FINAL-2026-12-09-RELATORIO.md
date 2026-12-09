# Ortopedia · prova nova do Gabriel (`Ortopedia Final_260519_235847_260630_184859.pdf`) — relatório 8-A

**Data:** 09/12/2026 · **Executor:** Claude 4 (rodada horária) · **Arquivo alterado:** `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/ortopedia.html`
**Fonte:** Drive, pasta `7º semestre › Ortopedia › questões`, id `1WKrDbzTSnru36HkL327l8Mku8QREGGwU` (4,2 MB, Gabriel Monteiro, 09/12 16:00 UTC) → prova real (regra §1 do PLANO), rótulo «Basada en preguntas de examen».
**Leitura:** texto via `read_file_content` (OCR do conector). O PDF reúne: (A) «Evaluación prueba parcial teórica», Dr. Agustín René Torres Corrales, **duas versões** (itens 1–20, com lacunas de OCR nos itens 6–11 da versão 1 e 10–11/18–20 da versão 2); (B) prints do «Examen en línea» da Universidad Central (04/06/2025) com «Correcta!» e explicação oficial.

## Inventário item → decisão → destino

| Fonte · item | Ponto cobrado | Decisão | Destino / id que já cobria |
|---|---|---|---|
| A1 v1/v2 · 1 | Caso SC agudo (crônico = falso) | DUPLICATA SEMÂNTICA | q-orto285 |
| A1 v1/v2 · 2 | Causa intrínseca | DUPLICATA | q-orto286 |
| A1 · 3 | Valor crítico 20 / 10 mmHg = falso | DUPLICATA SEMÂNTICA | q-orto287 |
| A1 v2 · 4 | Tratamento = fasciotomia | DUPLICATA | q-orto288 |
| A1 v1 · 4 | Tratamento se já passaram **48 h** → abstenção terapêutica | **8-A.1-B: substitui no lugar** a complementar | **q-orto248** (agora «de examen», mesmo id; cópia do banco atualizada) |
| A1 · 5 | Função do LCA (inclui variante «nenhuma») | DUPLICATA SEMÂNTICA | q-orto300 |
| A2 · 4 | AO 2.2.A | DUPLICATA | q-orto453 |
| A2 · 5 | Gesso de antebraço: dorsiflexão de punho (90°/15°/45°/20°) | **PENDENTE** — resposta não determinável pelo OCR; o resumo/cátedra diz «ligera dorsiflexión» (15° e 20° seriam ambos «ligera») | — |
| A2 · 6 | Material com células + fatores de crescimento → **osteogénico** | **8-A.1-B: substitui no lugar** a complementar que pedia a definição de osteoindutor | **q-orto86** (agora «de examen», mesmo id; explicação preserva o ensino do osteoindutor) |
| A2 · 7 | Consolidação secundária **não** passa pelas 4 fases → falso | NOVA (relacionada a q-orto440, mas cobra outro ponto) | **q-orto461** (bloco 05 + banco) |
| A2 · 8 | Fator que **retrasa** a consolidação → infecções locais | NOVA (relacionada a q-orto379, polaridade e distratores diferentes: ultrassom/exercício controlado) | **q-orto462** (bloco 05 + banco) |
| A2 · 9 | Gustilo IIIB | DUPLICATA | q-orto372 |
| A · 12 | Lesão medular de **pior prognóstico funcional** → lesão completa | NOVA | **q-orto459** (bloco 11 + banco) |
| A · 13 | Sudeck | DUPLICATA | q-orto290 |
| A · 14 | Rabdomiólise | DUPLICATA | q-orto291 |
| A · 15 | **Componentes do aparelho extensor** (rótula, tendão rotuliano, tendão do quadríceps) → todos | NOVA (q-orto308 só cobre «Aquiles não faz parte») | **q-orto460** (bloco 08 + banco) |
| A · 16 | Sesamoide (v1 verdadeiro; v2 «o maior do corpo» falso) | DUPLICATA | q-orto307 / q-orto97 |
| A · 17 | Menisco em «C» / em «O» | DUPLICATA | q-orto304 / q-orto395 |
| A1 v1 · 18 | Causas **intrínsecas**, exceto → queimaduras de 2.º e 3.º grau | NOVA (o banco só tinha «extrínsecas, exceto») | **q-orto463** (bloco 06 + banco) |
| A1 v1 · 19 | Subcapital = intracapsular | DUPLICATA SEMÂNTICA | q-orto311 |
| A1 v1 · 20 | Causas extrínsecas, exceto → todas extrínsecas | DUPLICATA | q-orto297 |
| A1 v1 · 2 (caso por **esmagamento** em acidente) | Causa intrínseca × extrínseca | **NÃO APROVEITADA** — marcação do aluno ambígua e o resumo classifica aplastamiento prolongado como extrínseco; não se inventa gabarito | — |
| B · online | Pertrocantérica extracapsular · Aquiles · intracapsulares · LCA · Hennequin («24-48 días» = falso) · Colles · complicações do fêmur proximal exceto «buen llene capilar» | DUPLICATAS | q-orto310 · q-orto308 · q-orto311 · q-orto300 · q-orto312 (a armadilha já cita «24 a 48 días») · q-orto313 · q-orto309 |

**Resumo:** 5 novas (q-orto459–463) + 2 reformuladas no lugar (q-orto86, q-orto248) · 1 pendente (dorsiflexão do gesso) · 1 não aproveitada (caso por esmagamento) · restante duplicatas.

## 8-A.2 — o resumo ensina antes de cobrar
- **Bloco 05:** nova tabela «Retrasan / Favorecen la consolidación» (má vascularização, infecção local, mobilidade excessiva, interposição/separação × boa vascularização, imobilização correta, tensões controladas, campos eletromagnéticos/LIPUS), antes de «Retardo de consolidación». As 4 fases e o osteogénico já eram ensinados.
- **Bloco 11:** parágrafo sobre **prognóstico funcional** (completa = pior; entre incompletos, anterior pior; Brown-Séquard e central recuperam melhor) — literatura (Rockwood/Campbell), coerente com a cátedra («la lesión completa es la más grave»).
- Bloco 06 (queimaduras = extrínsecas, mordeduras = intrínsecas) e bloco 07 (aparelho extensor = quadríceps, rótula, tendão rotuliano) já ensinavam.

## Contagens (8-A.10)
Bloco 05: 25 → 27 (15 compl. + 12 exame) · Bloco 06: 35 → 36 (15 + 21) · Bloco 08: 18 → 19 (16 + 3) · Bloco 11: 32 → 33 (16 + 17) · Estatística do banco (barras recalculadas sobre o máximo 52) · Nota final: 457 → **462** perguntas, 274 → **272** complementares, 183 → **190** de exame.
Verificado por script: blocos 462 = banco 462; cada pergunta com id tem cópia idêntica (sem id) no banco; ids únicos (462); tags HTML balanceadas.

## Gabarito (8-A.7)
Letras corretas das novas/reformuladas: q-orto459 c · q-orto460 d · q-orto461 F · q-orto462 b · q-orto463 c · q-orto86 a · q-orto248 a (mantida em a para a ponte `data-guard-previous-stem-sha1` do Guard nas cópias do banco).

## Observação fora do escopo (não alterada)
A nota final diz que as perguntas de exame estão nos blocos «01 … 14 y 16», mas a contagem por script acha exame no bloco 15 (11) e 0 nos blocos 14 e 16 — frase pré-existente, a conferir numa PR mecânica.

## Revisão por agente separado (09/12 ~17:20 UTC)
Sem P0. 3 P1 aplicados: (1) armadilha da q-orto459 dizia «la que menos urge operar» — trocada (AO Spine 2017/STASCIS sugerem descompressão precoce também na completa); (2) parágrafo novo do bloco 11 colidia com «Los cuatro cuadros incompletos» → «la lesión completa y los tres síndromes clásicos»; (3) q-orto462: LIPUS «ayuda» → cátedra cita como favorecedor, evidência atual (TRUST 2016) dá pouco benefício, mas não retarda. P2 aplicados: frase-ponte da tabela do bloco 05, «ASIA A» retirado do resumo antes de a escala ser apresentada, nota de «abstención ≠ não cuidar» na q-orto248, alternativa c) da q-orto248 alongada (pista de comprimento), nuance do síndrome central (mão/idoso).
**Pendente fora do diff (literatura × cátedra):** o resumo do bloco 11 (pré-existente) diz «cuanto peor es la lesión medular, menos urge operar» / «en la lesión completa la intervención inmediata no mejora el pronóstico». A literatura atual (AO Spine 2017) sugere descompressão precoce (< 24 h) em toda lesão medular aguda → merece nota de literatura numa PR própria (regra §1: literatura prevalece).
