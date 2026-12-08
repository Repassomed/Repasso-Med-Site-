# Contagem de questões por matéria (08/12/2026)

Os 30 arquivos HTML de `materias-privadas/` foram analisados na revisão `358a356018b7227030c8aedac42a3b8f325c22ab` da branch `teste-codex-executor`.

A unidade de contagem é cada ocorrência de `<p class="quiz-question">`. Se uma questão aparece em um bloco e também no banco geral, cada ocorrência entra no total. A coluna “Sem rótulo” indica a ausência dos dois marcadores pedidos dentro do parágrafo. O valor zero indica que nenhum parágrafo com esse marcador foi encontrado no arquivo.

| Arquivo | Total | Basada en preguntas de examen | Pregunta complementaria | Sem rótulo |
| --- | ---: | ---: | ---: | ---: |
| `anatomia-i.html` | 0 | 0 | 0 | 0 |
| `anatomia-patologica-ii-practica.html` | 554 | 0 | 554 | 0 |
| `anatomia-patologica-ii.html` | 676 | 636 | 26 | 14 |
| `anatomia-patologica-practica.html` | 96 | 0 | 96 | 0 |
| `anatomia-patologica.html` | 718 | 0 | 488 | 230 |
| `anestesiologia.html` | 522 | 0 | 522 | 0 |
| `bioestadistica.html` | 280 | 74 | 144 | 62 |
| `biologia.html` | 320 | 0 | 320 | 0 |
| `dermatologia.html` | 124 | 32 | 88 | 4 |
| `embriologia.html` | 0 | 0 | 0 | 0 |
| `farmacologia-ii.html` | 0 | 0 | 0 | 0 |
| `farmacologia.html` | 191 | 0 | 191 | 0 |
| `fisiopatologia-ii.html` | 814 | 32 | 750 | 32 |
| `fisiopatologia.html` | 332 | 0 | 230 | 102 |
| `guarani.html` | 418 | 210 | 154 | 54 |
| `histologia-i-practica.html` | 0 | 0 | 0 | 0 |
| `histologia-i.html` | 0 | 0 | 0 | 0 |
| `histologia-ii-practica.html` | 578 | 0 | 514 | 64 |
| `histologia-ii.html` | 452 | 128 | 324 | 0 |
| `imagenologia.html` | 87 | 0 | 30 | 57 |
| `internacionalizacion-interculturalidad.html` | 88 | 0 | 88 | 0 |
| `medicina-familiar.html` | 90 | 0 | 17 | 73 |
| `medicina-legal.html` | 490 | 230 | 198 | 62 |
| `neurologia.html` | 634 | 382 | 108 | 144 |
| `oftalmologia.html` | 450 | 46 | 388 | 16 |
| `ortopedia.html` | 914 | 352 | 548 | 14 |
| `semiologia-ii-b01-revision.html` | 19 | 0 | 16 | 3 |
| `semiologia-ii.html` | 302 | 0 | 174 | 128 |
| `semiologia.html` | 220 | 0 | 156 | 64 |
| `toxicologia.html` | 724 | 192 | 522 | 10 |
| **Total (30 arquivos)** | 10093 | 2314 | 6646 | 1133 |

## Script de contagem

Execute com Python 3 a partir da raiz do repositório.

```python
from pathlib import Path
import re

directory = Path(
    "Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas"
)
opening = '<p class="quiz-question">'
official = 'quiz-tag oficial">Basada en preguntas de examen'
complementary = "Pregunta complementaria"
paragraph = re.compile(re.escape(opening) + r"((?:(?!<p\b|</p>).)*)</p>", re.S)

totals = [0, 0, 0, 0]
files = sorted(directory.glob("*.html"))
assert files, "Nenhum HTML encontrado"

for path in files:
    html = path.read_text(encoding="utf-8")
    questions = paragraph.findall(html)
    assert len(questions) == html.count(opening), path.name

    exam = sum(official in question for question in questions)
    extra = sum(complementary in question for question in questions)
    unlabeled = sum(
        official not in question and complementary not in question
        for question in questions
    )
    counts = [len(questions), exam, extra, unlabeled]
    assert sum(counts[1:]) == counts[0], path.name
    totals = [total + count for total, count in zip(totals, counts)]
    print(f"| `{path.name}` | {' | '.join(map(str, counts))} |")

print(f"| **Total ({len(files)} arquivos)** | {' | '.join(map(str, totals))} |")
```
