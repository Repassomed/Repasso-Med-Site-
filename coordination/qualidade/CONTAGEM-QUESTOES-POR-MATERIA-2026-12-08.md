# Contagem de questões por matéria — 08/12/2026

Fonte: os 30 arquivos `.html` em `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/`, na `main` do commit `109813f4065f1dad41e0a89a6e2f9d27d041ac7c`.

A issue #1000 solicita a contagem literal de `<p class="quiz-question">`: as quatro colunas `p` abaixo atendem a esse pedido. Como outras matérias usam `<div class="quiz-question">`, incluí as quatro colunas `div` para que arquivos como `farmacologia-ii.html` não apareçam falsamente sem questões. Cada categoria é detectada no conteúdo do elemento correspondente; “sem rótulo” significa apenas que nenhum dos **dois marcadores pedidos** foi encontrado.

A unidade é a **ocorrência no HTML**, não a questão única. Uma cópia no bloco e outra no banco geral entram duas vezes. Arquivos de revisão que estão nessa pasta também entram no inventário. Este relatório não altera o site.

| Arquivo | p total | p exame | p compl. | p sem rótulo | div total | div exame | div compl. | div sem rótulo | total p+div |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `anatomia-i.html` | 0 | 0 | 0 | 0 | 918 | 0 | 244 | 674 | 918 |
| `anatomia-patologica-ii-practica.html` | 554 | 0 | 554 | 0 | 0 | 0 | 0 | 0 | 554 |
| `anatomia-patologica-ii.html` | 676 | 636 | 26 | 14 | 0 | 0 | 0 | 0 | 676 |
| `anatomia-patologica-practica.html` | 96 | 0 | 96 | 0 | 0 | 0 | 0 | 0 | 96 |
| `anatomia-patologica.html` | 718 | 0 | 488 | 230 | 0 | 0 | 0 | 0 | 718 |
| `anestesiologia.html` | 532 | 34 | 498 | 0 | 0 | 0 | 0 | 0 | 532 |
| `bioestadistica.html` | 280 | 74 | 144 | 62 | 0 | 0 | 0 | 0 | 280 |
| `biologia.html` | 320 | 0 | 320 | 0 | 0 | 0 | 0 | 0 | 320 |
| `dermatologia.html` | 124 | 32 | 88 | 4 | 0 | 0 | 0 | 0 | 124 |
| `embriologia.html` | 0 | 0 | 0 | 0 | 214 | 36 | 166 | 12 | 214 |
| `farmacologia-ii.html` | 0 | 0 | 0 | 0 | 560 | 356 | 174 | 30 | 560 |
| `farmacologia.html` | 191 | 0 | 191 | 0 | 0 | 0 | 0 | 0 | 191 |
| `fisiopatologia-ii.html` | 814 | 32 | 750 | 32 | 0 | 0 | 0 | 0 | 814 |
| `fisiopatologia.html` | 332 | 0 | 230 | 102 | 0 | 0 | 0 | 0 | 332 |
| `guarani.html` | 418 | 210 | 154 | 54 | 0 | 0 | 0 | 0 | 418 |
| `histologia-i-practica.html` | 0 | 0 | 0 | 0 | 212 | 0 | 212 | 0 | 212 |
| `histologia-i.html` | 0 | 0 | 0 | 0 | 300 | 20 | 0 | 280 | 300 |
| `histologia-ii-practica.html` | 578 | 0 | 514 | 64 | 0 | 0 | 0 | 0 | 578 |
| `histologia-ii.html` | 452 | 128 | 324 | 0 | 0 | 0 | 0 | 0 | 452 |
| `imagenologia.html` | 87 | 0 | 30 | 57 | 0 | 0 | 0 | 0 | 87 |
| `internacionalizacion-interculturalidad.html` | 88 | 0 | 88 | 0 | 0 | 0 | 0 | 0 | 88 |
| `medicina-familiar.html` | 90 | 0 | 17 | 73 | 0 | 0 | 0 | 0 | 90 |
| `medicina-legal.html` | 490 | 230 | 198 | 62 | 0 | 0 | 0 | 0 | 490 |
| `neurologia.html` | 634 | 382 | 108 | 144 | 0 | 0 | 0 | 0 | 634 |
| `oftalmologia.html` | 450 | 46 | 388 | 16 | 0 | 0 | 0 | 0 | 450 |
| `ortopedia.html` | 914 | 352 | 548 | 14 | 0 | 0 | 0 | 0 | 914 |
| `semiologia-ii-b01-revision.html` | 19 | 0 | 16 | 3 | 0 | 0 | 0 | 0 | 19 |
| `semiologia-ii.html` | 302 | 0 | 174 | 128 | 0 | 0 | 0 | 0 | 302 |
| `semiologia.html` | 220 | 0 | 156 | 64 | 0 | 0 | 0 | 0 | 220 |
| `toxicologia.html` | 724 | 192 | 522 | 10 | 0 | 0 | 0 | 0 | 724 |
| **Total (30 arquivos)** | 10103 | 2348 | 6622 | 1133 | 2204 | 412 | 796 | 996 | 12307 |

## Totais e conferência

- Marcador `<p>`: **10.103** ocorrências = **2.348** de exame + **6.622** complementares + **1.133** sem esses marcadores.
- Marcador `<div>`: **2.204** ocorrências = **412** de exame + **796** complementares + **996** sem esses marcadores.
- Ambos: **12.307** ocorrências = **2.760** de exame + **7.418** complementares + **2.129** sem esses marcadores.
- O script verifica por arquivo que todos os marcadores de abertura literais foram analisados, que os elementos fecham e que as categorias somam o total.

## Script de contagem

Execute com Python 3 a partir da raiz do repositório. O script abaixo imprime a tabela acima.

```python
from html.parser import HTMLParser
from pathlib import Path

DIRECTORY = Path("Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas")
OFFICIAL = 'quiz-tag oficial">Basada en preguntas de examen'
COMPLEMENTARY = "Pregunta complementaria"


class Questions(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.active = None
        self.found = {"p": [], "div": []}

    def handle_starttag(self, tag, attrs):
        opening = self.get_starttag_text()
        if self.active is not None:
            self.active["parts"].append(opening)
            if tag == self.active["tag"]:
                self.active["depth"] += 1
            return
        if tag in self.found and opening == f'<{tag} class="quiz-question">':
            self.active = {"tag": tag, "parts": [], "depth": 1}

    def handle_startendtag(self, tag, attrs):
        if self.active is not None:
            self.active["parts"].append(self.get_starttag_text())

    def handle_data(self, data):
        if self.active is not None:
            self.active["parts"].append(data)

    def handle_entityref(self, name):
        self.handle_data(f"&{name};")

    def handle_charref(self, name):
        self.handle_data(f"&#{name};")

    def handle_endtag(self, tag):
        if self.active is None:
            return
        if tag == self.active["tag"]:
            self.active["depth"] -= 1
            if self.active["depth"] == 0:
                self.found[tag].append("".join(self.active["parts"]))
                self.active = None

    def handle_comment(self, data):
        if self.active is not None:
            self.active["parts"].append(f"<!--{data}-->")


def counts(questions):
    official = sum(OFFICIAL in question for question in questions)
    complementary = sum(COMPLEMENTARY in question for question in questions)
    unlabeled = sum(
        OFFICIAL not in question and COMPLEMENTARY not in question
        for question in questions
    )
    assert len(questions) == official + complementary + unlabeled, "Rótulos sobrepostos"
    return (len(questions), official, complementary, unlabeled)


def main():
    files = sorted(DIRECTORY.glob("*.html"))
    assert files, "Nenhum arquivo HTML encontrado"
    sums = [0] * 8
    print("| Arquivo | p total | p exame | p compl. | p sem rótulo | div total | div exame | div compl. | div sem rótulo | total p+div |")
    print("| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |")
    for path in files:
        html = path.read_text(encoding="utf-8")
        parser = Questions()
        parser.feed(html)
        parser.close()
        assert parser.active is None, f"Questão sem fechamento: {path.name}"
        for tag in ("p", "div"):
            assert len(parser.found[tag]) == html.count(f'<{tag} class="quiz-question">'), path.name
        row = counts(parser.found["p"]) + counts(parser.found["div"])
        assert row[0] + row[4] == sum(row[i] for i in (1, 2, 3, 5, 6, 7))
        sums = [a + b for a, b in zip(sums, row)]
        print(f"| `{path.name}` | {' | '.join(map(str, row))} | {row[0] + row[4]} |")
    print(f"| **Total ({len(files)} arquivos)** | {' | '.join(map(str, sums))} | {sums[0] + sums[4]} |")


if __name__ == "__main__":
    main()
```
