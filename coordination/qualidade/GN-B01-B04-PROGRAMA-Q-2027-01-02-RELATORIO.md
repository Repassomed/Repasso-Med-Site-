# Guaraní · gnb01–gnb04 · Programa Q (lote 1) · 2027-01-02

Base: `origin/main` = 3678807 (conferida antes de começar). Só `guarani.html` e este relatório.
Regra de língua: uma complementar só é recolhida se a questão de prova (alternativas e explicação) já exige **a mesma palavra ou a mesma regra**, e nenhum distrator pega quem só sabe a prova (#1743). Forma verbal ou palavra diferente fica visível.

## Contagens

| Bloco | Questões | Prova | Complementares | Recolhidas | Visíveis |
|---|---|---|---|---|---|
| gnb01 | 17 | 11 | 6 | 2 | 4 |
| gnb02 | 16 | 7 | 9 | 1 | 8 |
| gnb03 | 16 | 8 | 8 | 0 | 8 |
| gnb04 | 16 | 9 | 7 | 2 | 5 |
| **Total** | 65 | 35 | 30 | **5** | 25 |

O recolhimento usa `<details class="video-collapsible rm-mas-complementarias">` antes do `</div>` do quiz, texto das questões idêntico, mesmo conteúdo e mesma ordem relativa. Não mexi em `bancognrl`, flashcards, introduções, ids, gabaritos nem grifos.

## Decisão por complementar (ordem do bloco: n.º = posição na lista)

### gnb01 (prova: 1–11)
- **12 · mba'éichapa é oral apesar de mb — RECOLHIDA.** A prova 6 exige exatamente isso (mb naso-oral não nasaliza; explicação e alternativas). Os distratores (mitã, ñandu, kuñataĩ) caem com a regra da ã e da ñ das provas 6 e 7.
- **13 · 12 vogais e 21 consoantes — RECOLHIDA.** A prova 9 (33 grafemas = 12 + 21) exige o mesmo dado; 10/23, 6/27 e 12/15 caem.
- 14 (ikatúpa): mantida; palavra nova.
- 15 (pohãnohára × mbo'ehára): mantida; palavras novas.
- 16 (Bertoni, «la sola lengua popular»): mantida; a prova 1 só pede Pigafetta, a frase de Bertoni não é exigida.
- 17 (por que oral/nasal decide a partícula): mantida; as três decisões (nde/ne, i-/ij-/iñ-, nd-/n-) não são exigidas na prova, e os distratores pegam quem só sabe a prova 2.

### gnb02 (prova: 1–7)
- **13 · como se pergunta o sobrenome (rérajoapy) — RECOLHIDA.** As provas 3 e 6 já trazem rérajoapy = sobrenome (alternativas e explicação) e réra = nome, mboy arýpa = idade. O único distrator novo («Moõpa opyta nde róga») cai sem saber a resposta.
- 8 (neko'ẽ × ndeko'ẽ), 9 (sentido literal de mba'éichapa nde pyhareve), 10 (avei), 11 (ka'aru pytũ), 12 (porã × iporã), 14 (re'úpa pohã / nahániri), 15 (asaje), 16 (oĩ porãpa): mantidas; palavra ou regra que a prova não exige.

### gnb03 (prova: 1–8)
- **Nenhuma recolhida.** 9 (ne × nde rembireko), 10 (-rã), 11 (ryvy), 12 (aiko / -pe), 13 (chero'y), 14 (-kuéra), 15 (ijarýi), 16 (che jarýi ha che taita): todas com palavra ou regra própria. A 15 toca a regra do i- que só aparece de passagem na explicação da prova 7 (hóga), e seus distratores (hijarýi, iñjarýi) pegam quem só sabe a prova.

### gnb04 (prova: 1–9)
- **10 · desarmar reguerekóta — RECOLHIDA.** Cada peça já é exigida: re- = tu (prova 3), -ta = futuro (prova 2), guereko = tener, e a ordem prefixo/sufixo (prova 1). Os distratores caem com essas provas.
- **11 · por que ha'e e ha'ekuéra compartilham a forma verbal — RECOLHIDA.** É o ponto da prova 9 (o plural vai no pronome, não no verbo).
- 12 (negação de verbo em i: -ri): mantida; o distrator «-i, como siempre» pega quem só sabe a prova 7 (ndaguatái), e -ri só aparece de passagem na explicação.
- 13 (ñande jaguatáta): mantida por critério de forma verbal. Exige o prefixo ja- e a combinação com -ta, e o ja- só é citado na explicação da prova 8.
- 14 (rapo), 15 (pe × -pe), 16 (ndeve): mantidas; palavras novas.

## Conferências (script)
- Os 418 quiz-item têm texto idêntico ao da main (comparação de conjunto); a lista de `id=` é idêntica.
- Flashcards (596) e `checkTF` (108): sem mudança.
- `<div>` e `</div>` balanceados (2927 = 2927); `<details>` 3 = 3. Única diferença estrutural: os 3 wrappers novos.
- gnb03 sem alteração.

## Pendências
1. Não vi o site renderizado; vale olhar os 3 «➕ Más preguntas complementarias» na prévia.
2. Os flashcards não foram podados (sem Supabase neste runner; conferir `user_highlights` antes).
3. As introduções dos blocos não foram tocadas, por instrução; se citarem contagem, ela continua válida (nenhuma questão foi criada ou apagada).
4. Limites de julgamento: gnb02-13 e gnb04-10 são as mais discutíveis, por depender da explicação da prova. Se preferir só alternativas, voltam a visíveis movendo o item com o mesmo texto.
