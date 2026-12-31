# Ortopedia · Bloque 03 (`otb03`) · Programa Q · 31/12/2026

**Executor:** Claude (runner `@claude`) · **Arquivo:** `ortopedia.html` (seção `otb03`) · **Banco `bancoorto` e flashcards `bancofcorto`:** não tocados.

## Contagem por id
- 53 quiz-items, ids únicos. **37 de prova:** q-orto403–436, 441, 442, 477. **16 complementares:** q-orto33–48.
- Introdução («53 preguntas… 16 complementarias y 37 basadas en preguntas de examen») confere e não muda (convenção de Ortopedia: contagem total).
- O `rm-mas-complementarias` do enxugamento anterior (q-orto33, 36, 42, 45) foi **mantido**; as novas entraram no mesmo `<details>`, em ordem de id. O resumo passou de «4» para «8 preguntas de repaso».
- As questões de prova 403–436 são abertas (sem alternativas): o que elas ensinam está na resposta e na explicação.

## Decisão por complementar visível
| id | Ponto | Prova | Decisão |
|---|---|---|---|
| q-orto34 | duas funções do ligamento | q404 (estabilizar e distribuir forças), q403 (tendón une músculo-hueso) | **Recolhida.** A propriedade «propiocepción» só está na alternativa correta; os distratores (movimento/compressão, nutrição do cartílago, função do tendão) caem com q403/q404 (#1735) |
| q-orto40 | radiografia de estresse por grau | q408 | **Recolhida.** A explicação da q408 já ensina a escala completa («ausente en el I, dudoso en el II, franco en el III»); nenhum distrator pega quem a sabe (regra do #1767) |
| q-orto41 | finalidade da RX simples no esguince | q429 (RX simples confirma luxação e descarta fraturas), q408 (a de estresse é a que gradua) | **Recolhida (caso de limite).** A resposta («descartar fractura o luxación») se acha com a q429; os distratores (cuantificar inestabilidad, ver el ligamento, cartílago/líquido) não pegam quem sabe a q429 e a q408 |
| q-orto44 | tratamento inicial do esguince | q410 (RICE e elevação acima do coração), q411 | **Recolhida.** A alternativa correta (elevação acima do nível do coração) está na explicação da q410; reposo opcional e hielo «sólo cicatrización» caem com o RICE (#1735) |
| q-orto35 | caso: criança de 9 anos, fisis | — | Visível. A tríada da idade não está nas questões de prova |
| q-orto48 | V/F: rigidez do ligamento infantil | — | Visível. Mesma tríada |
| q-orto37 | descrição do grau I | — | Visível. Nenhuma questão de prova cobre o grau I |
| q-orto46 | V/F: instabilidade no grau I | — | Visível. Idem |
| q-orto38 | o que separa grau II de III | q408 só dá o bostezo | Visível. Dor, edema e equimose como distratores não estão na prova |
| q-orto39 | afirmação sobre o grau III | q408 | Visível. O distrator b (grau II: continuidade mantida) exige distinguir II de III, e a energia do trauma não está na prova |
| q-orto43 | caso: equimose ausente às 2 h | — | Visível. A ordem temporal dos achados não está na prova |
| q-orto47 | V/F: RNM é o estudo de referência | q409 só cobre ecografia | Visível. A RNM não aparece nas questões de prova |

**Recolhidas agora: 4 (q-orto34, 40, 41, 44). Já recolhidas e mantidas: 4 (q-orto33, 36, 42, 45). Reformuladas: 0.** Um caso novo seria decorativo ou repetiria palavras da resposta correta; as V/F inverteriam a polaridade.

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 53 | 53 |
| Basada en preguntas de examen | 37 | 37 (intactas) |
| Complementares visíveis | 12 | 8 |
| Em «➕ Más preguntas complementarias» | 4 | 8 |

## Conferências (script)
- Lista de `id=` do arquivo idêntica (525); 968 quiz-items e 328 `checkTF(` antes e depois.
- `<div>` 6640 = `</div>` 6640; `<details>` 11 = `</details>` 11.
- Os itens movidos têm texto idêntico ao original (alternativas, letras, explicações, `rmc-trap`); só mudou a posição, com handlers inline (`toggleAnswer`/`checkTF`) por item.
- `bancoorto` e `bancofcorto` fora do diff. Não testei em navegador.

## Pendências
1. Flashcards não tocados. Antes de podar, conferir `user_highlights` de `otb03` no Supabase (sem acesso neste runner).
2. Não vi o site renderizado; olhar o recolhimento do bloco 03 na prévia.
3. **Decisão sua:** q-orto41 é o caso mais no limite (a RX simples aparece na prova só no contexto da luxação). Recolhida pela regra prática do #1767; se preferir mantê-la visível, basta movê-la de volta, mesmo id.
