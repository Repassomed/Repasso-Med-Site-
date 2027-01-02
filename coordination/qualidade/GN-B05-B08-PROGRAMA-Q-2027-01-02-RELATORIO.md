# Guaraní · gnb05–gnb08 · Programa Q (lote 2) · 2027-01-02

Base: `origin/main` = 89b16cf (#1805; o lote 1, #1806, ainda não estava mesclado, então este lote não inclui o lote 1). Só `guarani.html` e este relatório.
Regra: uma complementar só é recolhida se a questão de prova do mesmo bloco (alternativas e explicação) exige **a mesma palavra ou a mesma regra**, e nenhum distrator pega quem só sabe a prova (#1743). Forma verbal ou palavra diferente fica visível.

## Contagens

| Bloco | Questões | Prova | Complementares | Recolhidas | Visíveis |
|---|---|---|---|---|---|
| gnb05 | 16 | 9 | 7 | 1 | 6 |
| gnb06 | 16 | 11 | 5 | 1 | 4 |
| gnb07 | 16 | 11 | 5 | 2 | 3 |
| gnb08 | 16 | 11 | 5 | 1 | 4 |
| **Total** | 64 | 42 | 22 | **5** | 17 |

«Prova» = questões com a etiqueta «Basada en preguntas de examen» (inclui as V/F e as que ficam na seção «Preguntas complementarias» do HTML). Recolhimento: `<details class="video-collapsible rm-mas-complementarias">` no fim do quiz, antes dos flashcards; texto das questões idêntico, só a posição muda.

## Decisão por complementar (nomes pelo enunciado)

### gnb05
- **tesa, y no resa ni hesa — RECOLHIDA.** A prova «¿Cuándo se usa la forma neutra tesa…?» tem a mesma regra e a mesma resposta; os distratores (3.ª pessoa, só com che, nasal) caem com ela.
- prefixo de 3.ª pessoa com consoante: mantida; a regra i- com consoante e o distrator hi- não são exigidos na prova.
- rasy → hasy na 3.ª pessoa: mantida; na prova só aparece de passagem (explicação do distrator), e resãi/irasy não são descartados por ela.
- cheresãi: mantida; a prova não define resãi.
- kane'õ como sustantivo: mantida; o distrator «determinante» (vem antes) pega quem só sabe a regra de posição da prova Óga porã.
- h- nas partes do corpo (triformes): mantida; a prova não diz que a maioria das partes é triforme, e hi- (vocal tónica) não é exigido.
- hi- para áva: mantida; palavra e regra novas.

### gnb06
- **Ñe'ãvevui = pulmón — RECOLHIDA.** A prova do par mal emparejado diz explicitamente ñe'ãvevui = pulmón; korasõ, pitikiri'ĩ e py'akue estão na prova com o significado.
- tyekue poguasu: mantida; a prova só diz que vem com po'i ou poguasu, sem dizer qual é «grueso».
- su cabeza = iñakã: mantida; a regra iñ- não está na prova deste bloco.
- jyvanga = codo: mantida; a prova só cita jyvanga numa lista, sem significado.
- tuguy asuka: mantida; a prova só dá tuguy = sangre.

### gnb07
- **mi cintura duele (che ku'a rasy) — RECOLHIDA.** É a regra che + rasy das provas (py'arasy, «Che resa rasy»); os distratores (hasy, ne, iku'a hasy) caem com ela. Discutível: ku'a só aparece no bloco 06.
- **a él le duele su pierna (ha'e hetyma hasy) — RECOLHIDA.** A prova «Ndépa neretyma rasy» traz hetyma hasy na explicação, e a prova da frase mal construída traz a 3.ª pessoa de triforme (hesa hasy); o distrator iñ- em triforme cai com a regra de iñ- (nasal + vogal inicial) da prova. Discutível pelo mesmo motivo (hetyma só na explicação).
- ijyva (i- + jyva): mantida; regra i- com consoante não exigida.
- tetyma ruru: mantida; palavra nova.
- karia'y: mantida; palavra nova.

### gnb08
- **mbiru'atavy — RECOLHIDA.** A prova «Mba'asypo'i nombra» traz mbiru'a = viruela, mbiru'atavy = varicela, sarapiũ, e a de listas marca uñe como micose; os distratores caem. O «forma menor» fica só na alternativa correta (#1735).
- ahy'o kerésa: mantida; só aparece em outro bloco (gnb06).
- pyti'ajopy: mantida; palavra nova.
- kanguerasy: mantida; kangue não aparece na prova deste bloco.
- ambýu (não se decompõe): mantida; tãirasy e tĩsyry só aparecem em outro bloco.

## Conferências (script)
- Os 418 quiz-item têm texto idêntico ao da main (comparação de conjunto); a lista de `id=` é idêntica.
- Flashcards (596) e `checkTF` (108): sem mudança; `bancognrl` não tocado.
- `<div>` e `</div>` balanceados (2928 = 2928); `<details>` 4 = 4 (os 4 wrappers novos). Única diferença estrutural: esses 4 wrappers.
- Introduções, gabaritos e grifos não tocados.

## Pendências
1. Não vi o site renderizado; olhar os 4 «➕ Más preguntas complementarias» na prévia.
2. Flashcards não podados (sem Supabase neste runner).
3. Quando o lote 1 for mesclado, os dois lotes editam regiões distintas de `guarani.html` (gnb01–04 e gnb05–08); conflito só se mexeram nas mesmas linhas.
4. Mais discutíveis: gnb07 «cintura» e «hetyma» (dependem da explicação da prova). Se preferir só alternativas, voltam a visíveis movendo o item com o mesmo texto.
