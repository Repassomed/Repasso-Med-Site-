# analise-materias

Análise técnico-didática **somente leitura** das matérias (`netlify/functions/materias-privadas/*.html`).

```
python3 tools/qa/analise-materias/analise.py                 # relatório Markdown no stdout
python3 tools/qa/analise-materias/analise.py --out R.md      # grava
python3 tools/qa/analise-materias/analise.py --json R.json   # métricas brutas
python3 tools/qa/analise-materias/analise.py --only toxicologia
```
Só biblioteca padrão; ~10 s para as 32 matérias. Não edita nenhum arquivo.

**Heurísticas (limites):** blocos = `<section class="container">` com h2/questões/flashcards, exceto auxiliares (portada, mazo, cierre, biblio, intro) e bancos (`banco`, `prova-`, «banco general/de preguntas»). «Curto/longo» = <0,25× ou >3× a mediana de palavras da matéria (as palavras incluem questões e flashcards do bloco). «Pista longa» = correta ≥35 % maior que a 2ª maior alternativa e >60 caracteres. «Pista absoluta» = só a correta contém siempre/nunca/todos/exclusivamente… Português = ção/ções/não/você… fora de `<script>`/`<svg>`. Banco × blocos compara o enunciado normalizado (não o id). Contagens declaradas só são lidas quando o parágrafo sob «Preguntas del bloque» fala em «preguntas». Tudo isso aponta **onde olhar**; não substitui leitura humana.
