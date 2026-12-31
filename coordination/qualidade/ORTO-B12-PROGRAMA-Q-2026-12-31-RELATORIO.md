# Ortopedia · Bloque `otb12` (Unidad XI, lesión raquimedular) · Programa Q

Data: 31/12/2026 · Só `ortopedia.html` e este relatório. `bancoorto` e `bancofcorto` intocados. Flashcards intocados.

## Contagens

| | Antes | Depois |
|---|---|---|
| Questões do bloco | 33 | 33 |
| «Basada en preguntas de examen» | 17 | 17, intactas |
| Complementares visíveis | 13 | 10 |
| Em «➕ Más preguntas complementarias» | 3 | 6 (`<summary>` atualizado para «6 preguntas de repaso») |

Introdução não alterada (já dizia 16 complementares e 17 de prova).

## Questões de prova (17, todos os ids pertencem ao `otb12`)

q-orto314 shock medular · 315 neurogénico · 316 central · 317 Brown-Séquard · 318 anterior · 319 causa frecuente (explicação: ordem tráfico, caídas, deportes, violencia) · 320 manejo inicial · 321 AIS A (explicação: na completa a cirurgia imediata não muda o prognóstico) · 322 bulbocavernoso · 323 C3–C5 · 324 torácica media · 325 posterior · 326 RM · 327 cervical baja · 328 incompleta · 398 Denis, columna posterior · 459 peor pronóstico.

## Decisão por id (complementares)

| id | Decisão | Motivo |
|---|---|---|
| q-orto145 | **recolhida** | Mesmo conhecimento da q321 (explicação): na lesão completa a intervenção imediata não melhora o prognóstico. Os distratores (6 h, 3–4 dias, nunca operar) caem com isso. «Diferida permite rehabilitación» só está na alternativa correta (#1735). |
| q-orto146 | já recolhida | Repete a q317. Mantida. |
| q-orto147 | já recolhida | Repete a q316. Mantida. |
| q-orto148 | visível | Pergunta a columna media. A q398 só ensina a posterior; os distratores (anterior) pegam quem só sabe o nome (#1743). |
| q-orto149 | visível | Cuña e limiar de 40 %: sem equivalente na prova. |
| q-orto150 | visível | Critérios cirúrgicos: sem equivalente. |
| q-orto151 | já recolhida | Repete a q320. Mantida. |
| q-orto152 | visível | Unión dorsolumbar. O distrator «cervical» pega quem só sabe a q327. |
| q-orto153 | visível | ASIA × Daniels: a q321 só cita AIS A. |
| q-orto154 | visível | Quatro mecanismos de Denis: sem equivalente. |
| q-orto155 | **recolhida** | A explicação da q319 já ensina a ordem tráfico, caídas, deportes, violencia. Os distratores só trocam a ordem ou põem as caídas primeiro, o que a q319 resolve. As percentagens só aparecem na explicação da própria q155. |
| q-orto156 | visível | Flexión-distracción (cinturón de seguridad): sem equivalente. |
| q-orto157 | visível | V/F do cenário evolutivo (6 h): a prova só cobre a completa. |
| q-orto158 | **recolhida** | V/F cujo enunciado é exatamente o que a explicação da q318 ensina (parálisis bilateral, pérdida termoalgésica, propiocepción conservada). |
| q-orto159 | visível | Cono e cauda equina: a q328 só os cita como incompletos; a flacidez e a disfunção esfinteriana não são cobradas na prova. |
| q-orto160 | visível | V/F do estallido × cuña: sem equivalente. |

## Reformulações

Nenhuma. Um caso clínico novo seria decorativo ou repetiria palavras da resposta correta. As V/F (q157, q158, q159, q160) inverteriam a polaridade.

## Conferido por script

- Lista de `id=` idêntica; 968 `quiz-item` antes e depois.
- `<div>` abertos = fechados (6644); `<details>` 15 = 15.
- Cada item movido tem texto idêntico ao original. Alternativas, letras, explicações e gabaritos: 0 mudanças.
- Dentro do recolhimento, a ordem é por id: 145, 146, 147, 151, 155, 158.
- O clique nas alternativas (`toggleAnswer`, `checkTF`) é inline por item, então não depende da posição. Não testei em navegador.

## Pendências

1. Não vi o site renderizado; olhar o recolhimento do otb12 na prévia.
2. Flashcards não tocados (sem Supabase neste runner).
3. Limite: q-orto148 e q-orto159 ficam visíveis por distratores que a prova não cobre; podem ser revistas se o gerente preferir recolhê-las.
