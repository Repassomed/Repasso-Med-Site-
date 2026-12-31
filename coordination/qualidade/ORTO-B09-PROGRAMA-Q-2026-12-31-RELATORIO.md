# Ortopedia · `otb09` (rótulo «Bloque 08» · Fracturas de fémur distal y de la rótula) · Programa Q · 31/12/2026

**Executor:** Claude (runner `@claude`) · **Arquivo:** `ortopedia.html` (seção `otb09`) · **`bancoorto` e `bancofcorto`:** não tocados · **Introdução:** não tocada.

Regra (#1771, #1743): conta o que a alternativa **e a explicação** da questão de prova ensinam; se um distrator pega quem só sabe o nome sem o conceito, a complementar fica visível. Ids conferidos pela posição dentro da seção `otb09` (extraídos do próprio bloco, não de memória).

## Contagem por id
- 20 quiz-items no bloco. **4 de prova:** q-orto307 (V/F sesamoideo), q-orto308 (V/F aparelho extensor; Aquiles fora), q-orto460 (componentes do aparelho extensor; expl.: rótula = fulcro, aumenta o momento do quadríceps), q-orto485 (fêmur distal com pé frio e pulso fraco → estudo vascular; expl.: artéria poplítea fixa).
- **16 complementares:** q-orto97–112. O bloco não tinha `rm-mas-complementarias`.

## Decisão por complementar
| id | Ponto | Onde a prova já ensina | Decisão |
|---|---|---|---|
| q-orto97 | definição de sesamoideo | q307 (resposta e expl.: osso pequeno, arredondado, incrustado em tendão sob compressão/tração; rótula é o maior) e q460 (expl.). Os 3 distratores (osifica de cartilagem acessória e some; osso curto com cápsula própria; núcleo esponjoso com cartilagem em toda a superfície) caem sabendo «incrustado em tendão» | **Recolhida** |
| q-orto98 | função da rótula (fulcro) | q460 (expl.: rótula faz de fulcro entre os dois tendões e aumenta o momento do quadríceps). Distratores (amortecedor, inserção dos cruzados, limite da hiperextensão) caem com «fulcro»; os 30 % só estão na alternativa correta | **Recolhida** |
| q-orto99 | mecanismo direto × indireto e retináculo | nenhuma | Visível |
| q-orto100 | extensão ativa com rótula fraturada | q460 só diz «salvo se os retináculos seguem íntegros»; distratores b (tendão rotuliano supre) e c (polo inferior) exigem o conceito de via paralela | Visível |
| q-orto101 | fratura desplazada (2 mm / 3 mm) | nenhuma | Visível |
| q-orto102 | projeção axial | nenhuma | Visível |
| q-orto103 | critérios de RAFI (intruso: idade) | nenhuma | Visível |
| q-orto104 | imobilização conservadora | nenhuma | Visível |
| q-orto105 | lesões associadas (painel) | nenhuma | Visível |
| q-orto106 | AO diafisário | nenhuma | Visível |
| q-orto107 | região do fêmur distal | q485 (expl.) só dá poplítea fixa e importância vascular; distratores c (60 %) e d (só jovens) não caem | Visível |
| q-orto108 | papel do tratamento ortopédico | nenhuma | Visível |
| q-orto109 | V/F lesão indireta × retináculo | nenhuma | Visível |
| q-orto110 | V/F RMN de rotina | nenhuma | Visível |
| q-orto111 | V/F carga no conservador | nenhuma | Visível |
| q-orto112 | V/F riscos da cirurgia | q485 não cobre riscos cirúrgicos | Visível |

**Recolhidas: 2 (q-orto97, q-orto98). Reformuladas: 0.** Nas visíveis, um caso novo seria decorativo ou repetiria palavras da resposta; as V/F inverteriam a polaridade.

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 20 | 20 |
| Basada en preguntas de examen | 4 | 4 (intactas) |
| Complementares visíveis | 16 | 14 |
| Em «➕ Más preguntas complementarias» | 0 | 2 |

## Conferências
- Criado `<details class="video-collapsible rm-mas-complementarias">` («2 preguntas de repaso») depois do último item e antes do `</div><!-- /quiz-section -->` e do `<h3>🎴 Flashcards del bloque 08`.
- `bancoorto` e `bancofcorto`: 0 linhas alteradas.
- Arquivo: 968 quiz-items, 328 `checkTF`, lista de `id=` idêntica, `<div>` 6641 → 6642 = `</div>` (o novo wrapper), `<details>` 12 → 13 = `</details>`.
- Comparação de linhas ordenadas (antes × depois): só as linhas novas do wrapper mudam; enunciados, alternativas, letras, explicações e gabaritos dos itens movidos idênticos. O botão «Ver respuesta» atua por item.

## Pendências
1. q-orto98 está no limite: depende de a explicação da q460 contar como ensino do fulcro. Se preferir visível, mover de volta, mesmo id.
2. Flashcards não tocados. Conferir `user_highlights` de `otb09` no Supabase antes de podar (sem acesso neste runner).
3. Não vi o site renderizado nem testei o clique em navegador.
