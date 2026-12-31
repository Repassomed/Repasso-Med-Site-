# Ortopedia · `otb11` (rótulo «Bloque 10» · Lesiones fisarias, Salter-Harris, supracondílea y maltrato infantil) · Programa Q · 31/12/2026

**Executor:** Claude (runner `@claude`) · **Arquivo:** `ortopedia.html` (seção `otb11`) · **`bancoorto` e `bancofcorto`:** não tocados · **Introdução:** não tocada.

Regra (#1771, #1743): conta o que a alternativa **e a explicação** da questão de prova ensinam; se um distrator pega quem só sabe o nome sem o conceito, a complementar fica visível. Ids conferidos pela posição dentro da seção `otb11`.

## Contagem por id
- 22 quiz-items. **6 de prova:** q-orto281 (SH visíveis na radiografia; expl.: I, II e III são vistos, só o V não), q-orto282 (Thurston-Holland = tipo II; expl.: fragmento metafisário triangular, tipo II mais frequente), q-orto283 (extraarticulares = I e II; expl.: III e IV entram na articulação), q-orto284 (V não se vê; expl.: compressão axial sem traço), q-orto397 (IV = epífise, fisis e metáfise, intraarticular), q-orto443 (supracondílea: mediano/interósseo anterior e radial).
- **16 complementares:** q-orto129–144.

## Decisão por complementar
| id | Ponto | Onde a prova já ensina | Decisão |
|---|---|---|---|
| q-orto129 | camada hipertrófica da fisis | nenhuma | Visível |
| q-orto130 | traço do tipo II = fisis + metáfise | q282 (resp. e expl.): fragmento metafisário. Distratores (III, I, IV) caem com q283/q284/q397 | **Recolhida** |
| q-orto131 | intraarticulares = III e IV | q283 (expl.: III intraarticular «igual que o IV»; I e II extraarticulares); V = compressão sem traço (q282/q284) | **Recolhida** |
| q-orto132 | tornillos transfisarios | nenhuma | Visível |
| q-orto133 | idade e prognóstico | nenhuma | Visível |
| q-orto134 | fisis de maior crescimento | nenhuma | Visível |
| q-orto135 | localizações de abuso | nenhuma | Visível |
| q-orto136 | imagem no abuso | nenhuma | Visível |
| q-orto137 | Gartland II | q443 só cobre os nervios, não o grau nem o tratamento | Visível |
| q-orto138 | classificação do maltrato | nenhuma | Visível |
| q-orto139 | abuso não diagnosticado | nenhuma | Visível |
| q-orto140 | definição de Thurston-Holland | q282 (resp. e expl.): fragmento metafisário triangular do tipo II. O distrator d (ponte óssea) não é fragmento e a (V) e b (I) caem com q281/q284 | **Recolhida** |
| q-orto141 | V/F suspeitar abuso em bebê | nenhuma | Visível |
| q-orto142 | V/F tratamento I e II, 20° | q283 só dá extraarticular, não o tratamento | Visível |
| q-orto143 | V/F tipo V fácil de ver | q284 (resp. e expl.): V não se vê | **Recolhida** |
| q-orto144 | V/F maniobras bruscas | nenhuma | Visível |

**Recolhidas: 4 (q-orto130, 131, 140, 143). Reformuladas: 0.** Nas visíveis, um caso novo seria decorativo ou repetiria palavras da resposta; as V/F inverteriam a polaridade.

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 22 | 22 |
| Basada en preguntas de examen | 6 | 6 (intactas) |
| Complementares visíveis | 16 | 12 |
| Em «➕ Más preguntas complementarias» | 0 | 4 |

## Conferências
- Criado `<details class="video-collapsible rm-mas-complementarias">` («4 preguntas de repaso») depois do último item e antes do `</div><!-- /quiz-section -->` e do `<h3>🎴 Flashcards del bloque 10`. Introdução não alterada.
- `bancoorto` e `bancofcorto`: 0 linhas alteradas.
- Arquivo: 968 quiz-items e 328 `checkTF` iguais; lista de `id=` idêntica; `<div>` 6643 → 6644 = `</div>`; `<details>` 14 → 15 = `</details>`.
- Comparação multiconjunto de linhas: só entram as 5 linhas do wrapper; nenhuma removida. Enunciados, alternativas, letras, explicações e gabaritos dos itens movidos idênticos.

## Pendências
1. q-orto131 e q-orto140 estão no limite: dependem de a explicação da q283/q282 contar como ensino. Se preferir visíveis, mover de volta, mesmo id.
2. Flashcards não tocados. Conferir `user_highlights` de `otb11` no Supabase antes de podar (sem acesso neste runner).
3. Não vi o site renderizado nem testei o clique em navegador.
