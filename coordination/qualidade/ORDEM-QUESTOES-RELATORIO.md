# Ordem das questões — relatório (#892)

Critério: dentro de cada `quiz-section` (bloco ou grupo do banco geral), um item **sem** rótulo de prova vem antes de um item **com** rótulo de prova (`oficial`/`basada`/«Basada en…»). Gerado por `tools/qa/ordem-questoes/ordem.py relatorio`.

| Matéria | Grupos | Questões | Baseadas em prova | Grupos fora de ordem (blocos) | Grupos fora de ordem (banco) | Total |
|---|--:|--:|--:|--:|--:|--:|
| anatomia-i.html | 66 | 918 | 0 | 0 | 0 | 0 |
| anatomia-patologica-ii-practica.html | 28 | 542 | 0 | 0 | 0 | 0 |
| anatomia-patologica-practica.html | 16 | 96 | 0 | 0 | 0 | 0 |
| anatomia-patologica.html | 33 | 390 | 0 | 0 | 0 | 0 |
| anestesiologia.html | 40 | 474 | 0 | 0 | 0 | 0 |
| bioestadistica.html | 11 | 280 | 106 | 0 | 0 | 0 |
| biologia.html | 47 | 320 | 0 | 0 | 0 | 0 |
| farmacologia.html | 31 | 4 | 0 | 0 | 0 | 0 |
| fisiopatologia.html | 34 | 309 | 0 | 0 | 0 | 0 |
| histologia-i-practica.html | 24 | 212 | 0 | 0 | 0 | 0 |
| histologia-i.html | 24 | 300 | 20 | 0 | 0 | 0 |
| histologia-ii-practica.html | 19 | 578 | 0 | 0 | 0 | 0 |
| histologia-ii.html | 26 | 450 | 128 | 0 | 0 | 0 |
| imagenologia.html | 10 | 87 | 0 | 0 | 0 | 0 |
| internacionalizacion-interculturalidad.html | 11 | 88 | 0 | 0 | 0 | 0 |
| medicina-familiar.html | 10 | 72 | 0 | 0 | 0 | 0 |
| semiologia.html | 12 | 0 | 0 | 0 | 0 | 0 |
| semiologia-ii-b01-revision.html | 2 | 19 | 3 | 1 | 0 | 1 |
| embriologia.html | 29 | 191 | 34 | 2 | 0 | 2 |
| anatomia-patologica-ii.html | 8 | 205 | 145 | 0 | 7 | 7 |
| anatomiapatologica-ii-practica.html | 9 | 224 | 118 | 7 | 0 | 7 |
| dermatologia.html | 13 | 120 | 28 | 7 | 0 | 7 |
| anatomiapatologica-ii.html | 13 | 730 | 722 | 0 | 8 | 8 |
| medicina-legal.html | 19 | 273 | 146 | 0 | 9 | 9 |
| farmacologia-ii.html | 40 | 506 | 302 | 10 | 0 | 10 |
| guarani.html | 28 | 418 | 264 | 11 | 0 | 11 |
| fisiopatologia-ii.html | 39 | 761 | 50 | 10 | 4 | 14 |
| toxicologia.html | 34 | 718 | 200 | 10 | 10 | 20 |
| oftalmologia.html | 31 | 450 | 62 | 11 | 11 | 22 |
| semiologia-ii.html | 30 | 295 | 123 | 22 | 0 | 22 |
| neurologia.html | 54 | 634 | 488 | 13 | 13 | 26 |
| ortopedia.html | 34 | 903 | 356 | 15 | 14 | 29 |
| **TOTAL** | 825 | 11567 | 3295 | 119 | 76 | 195 |

## Notas e limites

- Grupo = `<div class="quiz-section">` (bloco ou grupo do banco geral, este dentro de `section#banco…`). A coluna «banco» conta grupos dentro dessas seções.
- «Baseada em prova» = rótulo com classe `oficial`/`basada` ou texto «Basada en…». Todo o resto conta como complementar.
- **Limite:** matérias com contagem 0 de «baseadas em prova» (ex.: anatomia-i, biologia, anestesiologia) não têm esse rótulo, portanto nada a reordenar. `semiologia.html` (0 questões) e `farmacologia.html` (4) usam outra marcação de quiz e **não foram analisadas por este critério**; conferir manualmente na PR da matéria.
- Estado após o piloto: `semiologia-ii-b01-revision.html` corrigida (1 → 0). Total restante: 194 grupos em 14 matérias com ordem a corrigir.
- Reordenação estável: baseadas em prova primeiro, complementares depois, mantendo a ordem relativa original em cada grupo; ocupam os mesmos «slots» do grupo, sem tocar em mais nada.
- Teste: `tools/qa/ordem-questoes/teste.sh MATERIA.html` (compara com `origin/main`).
- **Embriología (etapa 2) — NÃO reordenada, aguarda verificação de traços.** Os 2 grupos fora de ordem estão ambos em `section#emb14`. O traço do aluno é ancorado como `idDaSeccao>índice` (`assets/rm-tools-v2.js`, `anchorDe`, `SUB_SEL = p,li,h2..h5,table,figure,blockquote`, índice = posição dentro da `section[id]`), e os `quiz-item` contêm `li`/`p`. Reordenar desloca esses índices em `emb14` (o traço continuaria no bloco, mas cairia em outro parágrafo). Foi testado que a reordenação em si é segura (191 itens, HTML idêntico, 0 fora de ordem), mas não foi possível consultar a tabela de traços (sem acesso ao Supabase). Pendente: confirmar que não há traços `emb14>N` de alunos nesses grupos; se não houver, aplicar `ordem.py corrigir embriologia.html` (2 → 0).
