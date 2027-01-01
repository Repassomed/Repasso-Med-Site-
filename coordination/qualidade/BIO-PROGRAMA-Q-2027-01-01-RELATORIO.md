# Biología · Programa Q (PLANO §5-A, G4) · 01/01/2027

Arquivo: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/biologia.html` (partiu da `main` atual, `da7b966`).
**O HTML não foi alterado.** Só este relatório entra na branch. Nenhum `<details>` criado; `bancobio`, flashcards e introduções intactos.

## Contagem por bloco (conferida por script, com as duas etiquetas)

| Bloco | Questões | De prova | Complementares | Recolhidas | Reformuladas |
|---|---|---|---|---|---|
| bio08 | 32 | 31 | 1 | 0 | 0 |
| bio11 | 9 | 1 | 8 | 0 | 0 |
| bio12 | 19 | 18 | 1 | 0 | 0 |
| bio13 | 8 | 4 | 4 | 0 | 0 |

Bate com o levantamento do gerente. **Sem questão de prova (fora do programa):** bio01, bio02, bio03, bio04, bio05, bio06, bio07, bio09, bio10, bio14, bio15, bio16 (12 blocos; bio00 é contêiner vazio).

## Decisões por questão (P = posição na seção do bloco, contando as duas seções do quiz)

### bio08 (31 de prova)
- **P32** «unidade molecular do colágeno = tropocolágeno»: **mantida visível**. Nenhuma de prova pergunta a unidade molecular; P5, P6 e P16 cobrem só o tipo de colágeno por tecido. Conhecimento próprio.

### bio11 (1 de prova: P1 caveolas)
- **P2–P9**: **mantidas visíveis**. A única questão de prova cobre caveolas × clatrina × coatómero. Nenhuma das 8 (transporte passivo, difusão simples, permeasas, Na⁺/K⁺, fagocitosis, bomba K⁺/H⁺, activo secundario, osmosis) exige esse conhecimento.

### bio12 (18 de prova)
- **P19** V/F «peroxisoma tem doble membrana»: **mantida visível**. P11 (enzimas do peroxisoma) e P17 (o peroxisoma fica fora das endomembranas) não cobrem o número de membranas; a explicação de P17 só o nomeia de passagem, e a explicação não substitui o ensino.

### bio13 (4 de prova: P1 matriz, P2 fosforilación oxidativa, P3 incorrecto, P4 SDH)
- **P5** V/F cardiolipina: visível. Nenhuma de prova cobre cardiolipina.
- **P6** «pliegues = crestas»: visível. P2 só cita «crestas» na explicação; nenhuma alternativa de prova testa o nome.
- **P7** «porinas na membrana externa»: visível. Só aparece na explicação de P2; nenhum distrator de prova testa isso, e os distratores da P7 (cardiolipina, ATP sintasa) pegam quem só sabe a prova.
- **P8** V/F herança do ADNmt materna: visível. Sem equivalente.

## Por que zero recolhimentos
Em bio08 e bio12 a única complementar cobre um ponto que nenhuma de prova exige. Em bio11 e bio13 o que a prova cobre (caveolas; localização das vias e da cadeia respiratória na mitocôndria) não coincide com o que as complementares avaliam. Lâminas/imagens: nenhuma decisão tomada sobre elas. Nada reformulado, sem contexto decorativo.

## Conferência
`git diff` só contém este arquivo. Nenhum id, gabarito, grifo ou traço tocado.

## Pendências
1. Não vi o site renderizado.
2. Flashcards não conferidos (sem Supabase neste runner).
3. Se quiser recolher P6 (crestas) ou P7 (porinas) por afinidade com P2, é decisão sua; mantive visíveis pelos critérios acima.

## Revisão do gerente (Claude 5, 01/01/2027)
- **bio13 P7 (porinas) recolhida.** Pela lição da #1771, a explicação da questão de prova conta: a explicação da P2 diz «La membrana externa es la permeable (por las porinas)», que é exatamente a resposta da P7. Os distratores (cardiolipina, crestas, ATP sintasa) não pegam quem sabe a P2: crestas e ATP sintasa aparecem na P2 como próprias da membrana interna. Texto idêntico, movido para `rm-mas-complementarias` no fim do quiz do bio13.
- **bio13 P6 (crestas) continua visível.** A P2 só diz que a cadeia fica «en las crestas»; a definição (pliegues que aumentam a superfície da MMI) é um dado a mais.
- Banco (somente leitura): 0 traços e 0 notas em bio13; os grifos são ancorados por texto. A reordenação (P8 sobe uma posição) não desloca nenhuma marcação salva.
- A branch do executor partiu de uma base anterior à #1799; aplicado só o relatório sobre a main atual.
