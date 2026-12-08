# Teste Work — linhas por arquivo HTML (08/12/2026)

Fonte: `main` em `109813f4065f1dad41e0a89a6e2f9d27d041ac7c`, pasta `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/`. A contagem considera cada linha de texto, inclusive a última quando não termina em quebra de linha. Há 11 arquivos sem quebra final, por isso `wc -l` isolado somaria 249.936, enquanto a contagem de linhas abaixo soma 249.947.

| Arquivo | Linhas |
| --- | ---: |
| `anatomia-i.html` | 27444 |
| `anatomia-patologica-ii-practica.html` | 15083 |
| `anatomia-patologica-ii.html` | 9362 |
| `anatomia-patologica-practica.html` | 1550 |
| `anatomia-patologica.html` | 6524 |
| `anestesiologia.html` | 8923 |
| `bioestadistica.html` | 3857 |
| `biologia.html` | 4355 |
| `dermatologia.html` | 5247 |
| `embriologia.html` | 4405 |
| `farmacologia-ii.html` | 23113 |
| `farmacologia.html` | 3687 |
| `fisiopatologia-ii.html` | 4429 |
| `fisiopatologia.html` | 4898 |
| `guarani.html` | 9386 |
| `histologia-i-practica.html` | 242 |
| `histologia-i.html` | 4930 |
| `histologia-ii-practica.html` | 14116 |
| `histologia-ii.html` | 10975 |
| `imagenologia.html` | 1996 |
| `internacionalizacion-interculturalidad.html` | 1285 |
| `medicina-familiar.html` | 1852 |
| `medicina-legal.html` | 2276 |
| `neurologia.html` | 12475 |
| `oftalmologia.html` | 7148 |
| `ortopedia.html` | 26924 |
| `semiologia-ii-b01-revision.html` | 1067 |
| `semiologia-ii.html` | 7806 |
| `semiologia.html` | 5158 |
| `toxicologia.html` | 19434 |
| **Total (30 arquivos)** | **249947** |

## Comando utilizado

Execute a partir da raiz do repositório:

```sh
python3 - <<'PY'
from pathlib import Path
pasta = Path('Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas')
arquivos = sorted(pasta.glob('*.html'), key=lambda p: p.name)
assert len(arquivos) == 30, f'Esperados 30 HTML, encontrados {len(arquivos)}'
print('| Arquivo | Linhas |')
print('| --- | ---: |')
total = 0
for arquivo in arquivos:
    linhas = len(arquivo.read_bytes().splitlines())
    total += linhas
    print(f'| `{arquivo.name}` | {linhas} |')
print(f'| **Total ({len(arquivos)} arquivos)** | **{total}** |')
PY
```
