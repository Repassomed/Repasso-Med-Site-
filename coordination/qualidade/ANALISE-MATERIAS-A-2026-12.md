# ANÁLISE DAS MATÉRIAS · Parte A (repositório) · 08/12/2026

**Issue #909 · só diagnóstico — nenhuma matéria foi editada.** Fonte: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/*.html` (32 arquivos), `get-materia.js` e `index.html` na `main` de 08/12/2026 (commit c076aad). Script reutilizável: `tools/qa/analise-materias/analise.py` (~10 s; o relatório abaixo é a saída dele + os comentários da §A).

**Limite honesto:** as tabelas são medições automáticas (regex sobre o HTML). Elas dizem **onde olhar**, não substituem leitura. A parte de «pistas» é heurística (a correta ser a mais longa ou a única com «siempre/nunca» é um sinal, não prova de erro). Não avaliei fidelidade científica nem comparei com a cátedra/Drive (isso é a Parte B). Notas de qualidade didática ficam no mapa #897 (`MAPA-QUALIDADE-2026-12-07.md`), que não repeti.

---

## A. O que mais importa (leitura rápida)

1. **Duas matérias existem como arquivo mas NÃO estão no catálogo** (nem em `get-materia.js` nem em `index.html`): **`bioestadistica`** (≈945 KB, 140 questões, 567 flashcards) e **`internacionalizacion-interculturalidad`** (168 KB). O aluno não consegue abrir nenhuma das duas hoje. **Além disso, `bioestadistica` aponta para 27 imagens `/assets/img/bioest/*.webp` que não existem no repositório** (a pasta `assets/img/bioest/` não existe) → se for registrada sem as imagens, 27 figuras ficam quebradas.
2. **Cópias duplicadas sem registro:** `anatomiapatologica-ii.html` e `anatomiapatologica-ii-practica.html` (sem hífen) coexistem com `anatomia-patologica-ii*.html` (as registradas) e **têm conteúdo diferente** (ex.: 425 questões / 417 «basadas en examen» na sem-hífen vs 264 / 204 na registrada; 8 vs 8 blocos mas 109 mil vs 70 mil palavras). `semiologia-ii-b01-revision.html` é arquivo inerte. Risco: alguém editar a cópia errada. Decisão para José/Claude 1: qual é a canônica (B pode ajudar com o Drive).
3. **`imagenologia` tem texto em português** no conteúdo do aluno (≈150 ocorrências de «-ção», 49 «não», 35 «-ções», «você», «conteúdo», «abdômen»…) e **1 `<div>` sem fechar** (767 abre / 768 fecha). É a única matéria com português detectado. Também só 10 questões ficam nos blocos; as outras 77 estão num bloco único «Examen de Imagenología + Variantes» (`prova-imagen`), sem flashcards, e 7 dos 10 blocos não têm questão própria. Coerente com o 🔴 do mapa #897.
4. **Pistas por tamanho nas alternativas** (a correta é a mais longa, ≥35 % maior que a 2ª): **anatomia-i 44 %**, **medicina-legal 43 %**, **internacionalizacion 43 %**, **ortopedia 41 %**; em seguida anatomiapatologica-ii (sem hífen) 25 %, anatomiapatologica-ii-practica 19 %, bioestadistica 18 %. Um aluno que escolhe «a mais longa» acerta quase metade nessas matérias — mexe com 8-A.6 (distratores). O restante fica ≤14 %.
5. **Matérias sem «Desde cero» ou com muitos blocos sem ele:** `histologia-i-practica` (13 de 13 blocos sem), `internacionalizacion-interculturalidad` (11 de 11), `anatomia-patologica-ii-practica` (6 blocos: b19–b24), `anatomia-patologica-practica` (3). Bate com o mapa #897.
6. **Questões sem explicação suficiente** (resposta MC/VF com < 25 palavras no gabarito comentado; abertas «DEFINE/CITA/COMPLETE» não entram): **anatomia-patologica 106**, **anatomia-patologica-ii-practica 112**, **histologia-i 64**, **embriologia 50**, **biologia 46**, **internacionalizacion 32**, **semiologia-ii 10**, anatomia-patologica-practica 10. As outras matérias têm 0–8.
7. **Contagens declaradas × reais (8-A.10)** — só achei em **toxicologia** (blocos 01, 03, 04, 12, 13 e subtítulos do banco dos blocos 08 e 09) e **bioestadistica** (`biob02`: declara 17, tem 16). As demais matérias que declaram contagem batem. Ver §5.
8. **Matérias sem banco geral na estrutura reconhecida:** dermatologia (120 q), internacionalizacion (88 q), semiologia-ii-b01-revision (inerte). Em medicina-familiar o banco existe, mas tem 26 questões e **só 1 coincide com as 64 dos blocos** (63 dos blocos fora do banco; 25 do banco sem par nos blocos) — divergência de cópias (8-A.3). Nas matérias farmacologia, fisiopatologia, semiologia, imagenologia o «banco» (`prova-…`) é um bloco `prova-…` com perguntas próprias, não uma réplica dos blocos (farmacologia 64 × 127 nos blocos; semiologia 145 × 75; fisiopatologia 170 × 162) — coerência a conferir com a política de 8-A.3.
9. **Sem mapas mentais, quase em todo o site:** só `fisiopatologia` (5), `anatomia-patologica-practica` (1), `farmacologia` (2), `semiologia-ii` (2) têm algo detectado como mapa mental. **Sem glossário (nenhum termo):** anatomia-i, anatomia-patologica-ii (+ cópia sem hífen), biologia, embriologia, farmacologia-ii, histologia-i, imagenologia, internacionalizacion, semiologia-ii. **Sem SVG/imagem/ilustração:** internacionalizacion. **Sem nenhuma tabela:** medicina-legal. **Sem nenhum SVG:** farmacologia, imagenologia, internacionalizacion (farmacologia e imagenologia só têm `<img>`).
10. **Sem problemas de ids duplicados, âncoras `#` mortas nem ids de questão duplicados em nenhuma matéria.** Restos de bastidor (PR #, Claude, Codex, ChatGPT, «Cartão de Merge», «8-A.n», FIXME) **não aparecem** em nenhuma. «Pregunta oficial» **não aparece** (rótulo correto «Basada en preguntas de examen» em uso). A heurística «el profesor cobra / cae en el examen» só pega 2 casos, ambos em `imagenologia`.
11. **Gabarito:** nenhuma matéria tem letra dominante ≥ 40 % entre as MC com amostra relevante (maior: semiologia a 35 %, anatomia-patologica-practica c 33 %). Apenas `anatomia-i`, bloco `a1b21`, tem ≥ 5 respostas seguidas na mesma letra (c).

**Top 3 ações de maior impacto (visão da Parte A):**
1. **Decidir o catálogo:** registrar (ou não) bioestadistica e internacionalizacion; trazer `assets/img/bioest/` (27 imagens) antes de registrar bioestadistica; escolher a canônica de AP II e aposentar as cópias sem hífen / `semiologia-ii-b01-revision`.
2. **Imagenologia:** traduzir o português restante para castelhano simples, fechar o `<div>` e distribuir as questões do bloco-prova pelos blocos que as ensinam (8-A.3).
3. **Pistas por tamanho + explicações curtas:** reordenar/equilibrar alternativas em anatomia-i, medicina-legal, ortopedia, internacionalizacion; completar a explicação nas matérias do item 6 (lei 8-A.2: a explicação reforça, mas o resumo já deve ter ensinado).

---

# Relatório gerado pelo script (`analise.py`)

Notação: **bloco** = `<section class="container">` com conteúdo (id entre crases). Em questões sem `id` no HTML, o id mostrado é `bloco#posição`. «Palavras» incluem questões e flashcards do bloco.

## 0. Catálogo × arquivos

| Item | Situação |
|---|---|
| arquivos em `materias-privadas/` | 32 |
| slugs em `get-materia.js` (FILES) | 27 |
| slugs em `index.html` (catálogo) | 27 |
| arquivo existe, **não** registrado em get-materia | anatomiapatologica-ii, anatomiapatologica-ii-practica, bioestadistica, internacionalizacion-interculturalidad, semiologia-ii-b01-revision |
| registrado em get-materia, **sem** arquivo | — |
| em `index.html`, não em get-materia | — |
| em get-materia, não em `index.html` | — |

## 1. Estrutura

| Matéria | KB | Blocos | Palavras | Mediana/bloco | Curtos | Longos | Sem «desde cero» | Sem questões | Sem flashcards |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| anatomia-i | 2578 | 33 | 167161 | 4868 | 0 | 0 | 0 | 0 | 0 |
| anatomia-patologica | 1006 | 13 | 44958 | 3860 | 3 | 0 | 1 | 1 | 3 |
| anatomia-patologica-ii | 1136 | 8 | 70143 | 7898 | 0 | 0 | 0 | 0 | 0 |
| anatomia-patologica-ii-practica | 1547 | 24 | 95580 | 3183 | 0 | 0 | 6 | 3 | 3 |
| anatomia-patologica-practica | 595 | 12 | 25843 | 2145 | 1 | 0 | 3 | 3 | 2 |
| anatomiapatologica-ii | 1756 | 8 | 108970 | 8302 | 0 | 2 | 0 | 0 | 0 |
| anatomiapatologica-ii-practica | 681 | 7 | 40383 | 5797 | 0 | 0 | 0 | 0 | 0 |
| anestesiologia | 1265 | 22 | 86888 | 4023 | 0 | 0 | 0 | 0 | 0 |
| bioestadistica | 945 | 9 | 53595 | 5884 | 0 | 0 | 0 | 0 | 0 |
| biologia | 587 | 16 | 34794 | 1822 | 0 | 1 | 0 | 0 | 0 |
| dermatologia | 596 | 13 | 52947 | 2501 | 0 | 1 | 0 | 0 | 0 |
| embriologia | 451 | 14 | 32342 | 2027 | 0 | 0 | 1 | 1 | 0 |
| farmacologia | 496 | 19 | 28759 | 1334 | 0 | 0 | 1 | 4 | 2 |
| farmacologia-ii | 2171 | 15 | 146661 | 8844 | 0 | 0 | 1 | 1 | 0 |
| fisiopatologia | 638 | 12 | 37713 | 2854 | 0 | 0 | 0 | 0 | 0 |
| fisiopatologia-ii | 3174 | 20 | 226540 | 10454 | 0 | 1 | 1 | 1 | 0 |
| guarani | 900 | 13 | 55792 | 4264 | 0 | 0 | 0 | 0 | 0 |
| histologia-i | 547 | 14 | 36267 | 2680 | 1 | 0 | 2 | 2 | 1 |
| histologia-i-practica | 796 | 13 | 32047 | 2326 | 1 | 0 | 13 | 1 | 3 |
| histologia-ii | 1242 | 13 | 76638 | 5834 | 0 | 0 | 0 | 0 | 0 |
| histologia-ii-practica | 1640 | 16 | 98766 | 6172 | 0 | 0 | 0 | 0 | 0 |
| imagenologia | 214 | 10 | 8924 | 907 | 1 | 0 | 0 | 7 | 1 |
| internacionalizacion-interculturalidad | 168 | 11 | 17185 | 1626 | 0 | 0 | 11 | 0 | 0 |
| medicina-familiar | 281 | 8 | 18647 | 2306 | 0 | 0 | 0 | 0 | 0 |
| medicina-legal | 1588 | 17 | 94770 | 4908 | 0 | 0 | 0 | 0 | 0 |
| neurologia | 1894 | 28 | 159289 | 5128 | 0 | 0 | 1 | 1 | 0 |
| oftalmologia | 1366 | 16 | 91188 | 7059 | 1 | 0 | 0 | 0 | 0 |
| ortopedia | 2510 | 17 | 163032 | 9890 | 0 | 0 | 0 | 0 | 0 |
| semiologia | 533 | 9 | 26937 | 2687 | 0 | 0 | 0 | 0 | 0 |
| semiologia-ii | 843 | 12 | 60894 | 4961 | 2 | 0 | 2 | 2 | 2 |
| semiologia-ii-b01-revision | 88 | 1 | 4839 | 4839 | 0 | 0 | 0 | 0 | 0 |
| toxicologia | 2374 | 16 | 136590 | 8164 | 0 | 0 | 0 | 0 | 0 |

Seções auxiliares (portada, mazo, cierre, bibliografia…) não entram nas colunas acima: anatomia-patologica: flashcards-anato; anatomia-patologica-ii: ap2biblio, ap2intro; anatomia-patologica-ii-practica: ap2pmazo, ap2pcierre; anatomiapatologica-ii: ap2intro; anatomiapatologica-ii-practica: ap2pportada, ap2pmazo, ap2pcierre; anestesiologia: anecierre; bioestadistica: bioportada, biocierre; biologia: bio-flashcards; dermatologia: dermcierre; farmacologia: flashcards-grales; fisiopatologia: flashcards-fisio; guarani: mazognrl; histologia-ii: h2cierre; histologia-ii-practica: h2pmazo, h2pcierre; imagenologia: flashcards-imagen; internacionalizacion-interculturalidad: iciportada; medicina-familiar: portada-medfam, flashcards-medfam, cierre-medfam; medicina-legal: bibliomedleg; oftalmologia: oftcierre; semiologia: flashcards-semio; semiologia-ii: s2-flashcards; toxicologia: toxcierre


## 2. Questões

| Matéria | Q blocos | Baseadas em exame | Complem. | V/F | Abertas | Banco geral | Q banco | Sem explicação | Gabarito (letra mais frequente, MC) | Seq. ≥5 iguais | Pista: correta = mais longa | Pista: única c/ absoluto | Contagens incoerentes |
|---|--:|--:|--:|--:|--:|:-:|--:|--:|:-:|--:|--:|--:|--:|
| anatomia-i | 459 | 0 | 459 | 43 | 0 | sim | 459 | 0 | d 27% | 1 | 183 (44%) | 9 | 0 |
| anatomia-patologica | 359 | 0 | 359 | 2 | 191 | sim | 359 | 106 | a 30% | 0 | 10 (6%) | 0 | 0 |
| anatomia-patologica-ii | 264 | 204 | 60 | 10 | 78 | sim | 264 | 0 | b 26% | 0 | 24 (14%) | 2 | 0 |
| anatomia-patologica-ii-practica | 277 | 0 | 277 | 43 | 0 | sim | 277 | 112 | b 26% | 0 | 13 (6%) | 1 | 0 |
| anatomia-patologica-practica | 76 | 0 | 76 | 0 | 4 | sim | 20 | 10 | c 33% | 0 | 4 (6%) | 0 | 0 |
| anatomiapatologica-ii | 425 | 417 | 8 | 83 | 136 | sim | 425 | 0 | a 26% | 0 | 52 (25%) | 3 | 0 |
| anatomiapatologica-ii-practica | 112 | 59 | 53 | 14 | 0 | sim | 112 | 0 | b 28% | 0 | 19 (19%) | 0 | 0 |
| anestesiologia | 261 | 0 | 261 | 0 | 133 | sim | 261 | 0 | b 26% | 0 | 4 (3%) | 1 | 0 |
| bioestadistica | 140 | 53 | 87 | 31 | 0 | sim | 140 | 0 | d 31% | 0 | 20 (18%) | 4 | 1 |
| biologia | 160 | 0 | 160 | 39 | 0 | sim | 160 | 46 | b 26% | 0 | 0 (0%) | 1 | 0 |
| dermatologia | 120 | 28 | 92 | 19 | 0 | não | 0 | 0 | b 30% | 0 | 0 (0%) | 3 | 0 |
| embriologia | 107 | 20 | 87 | 6 | 6 | sim | 107 | 50 | b 28% | 0 | 1 (1%) | 1 | 0 |
| farmacologia | 127 | 0 | 127 | 62 | 2 | sim | 64 | 1 | c 29% | 0 | 2 (3%) | 0 | 0 |
| farmacologia-ii | 252 | 150 | 102 | 16 | 33 | sim | 252 | 0 | b 28% | 0 | 8 (4%) | 2 | 0 |
| fisiopatologia | 162 | 0 | 162 | 0 | 53 | sim | 170 | 0 | a 31% | 0 | 3 (3%) | 0 | 0 |
| fisiopatologia-ii | 407 | 19 | 388 | 49 | 6 | sim | 407 | 0 | d 25% | 0 | 8 (2%) | 1 | 0 |
| guarani | 209 | 132 | 77 | 27 | 0 | sim | 209 | 0 | b 27% | 0 | 8 (4%) | 1 | 0 |
| histologia-i | 150 | 10 | 140 | 8 | 0 | sim | 150 | 64 | a 27% | 0 | 0 (0%) | 0 | 0 |
| histologia-i-practica | 106 | 0 | 106 | 0 | 0 | sim | 106 | 2 | a 25% | 0 | 15 (14%) | 0 | 0 |
| histologia-ii | 226 | 64 | 162 | 26 | 0 | sim | 226 | 0 | c 27% | 0 | 5 (2%) | 0 | 0 |
| histologia-ii-practica | 289 | 0 | 289 | 32 | 0 | sim | 289 | 0 | b 26% | 0 | 8 (3%) | 0 | 0 |
| imagenologia | 10 | 6 | 4 | 0 | 0 | sim | 77 | 7 | b 40% | 0 | 0 (0%) | 0 | 0 |
| internacionalizacion-interculturalidad | 88 | 0 | 88 | 14 | 0 | não | 0 | 32 | c 32% | 0 | 32 (43%) | 1 | 0 |
| medicina-familiar | 64 | 0 | 64 | 0 | 30 | sim | 26 | 0 | c 29% | 0 | 4 (12%) | 1 | 0 |
| medicina-legal | 245 | 144 | 101 | 35 | 0 | sim | 245 | 0 | b 30% | 0 | 90 (43%) | 2 | 0 |
| neurologia | 317 | 244 | 73 | 72 | 35 | sim | 317 | 8 | b 26% | 0 | 8 (4%) | 3 | 0 |
| oftalmologia | 225 | 31 | 194 | 24 | 15 | sim | 225 | 0 | b 26% | 0 | 2 (1%) | 1 | 0 |
| ortopedia | 457 | 183 | 274 | 76 | 124 | sim | 457 | 0 | a 27% | 0 | 105 (41%) | 1 | 0 |
| semiologia | 75 | 0 | 75 | 20 | 0 | sim | 145 | 2 | a 35% | 0 | 4 (7%) | 0 | 0 |
| semiologia-ii | 151 | 64 | 87 | 17 | 64 | sim | 151 | 10 | c 27% | 0 | 0 (0%) | 0 | 0 |
| semiologia-ii-b01-revision | 19 | 3 | 16 | 3 | 7 | não | 0 | 0 | c 33% | 0 | 0 (0%) | 0 | 0 |
| toxicologia | 362 | 101 | 261 | 36 | 0 | sim | 362 | 0 | b 25% | 0 | 27 (8%) | 2 | 8 |

## 3. Recursos

| Matéria | Flashcards | SVG | `<img>` | Ilustrações | Tabelas | Fluxos/cards | Mapa mental | Glossário (termos) | Post-its/margens |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| anatomia-i | 1646 | 26 | 121 | 26 | 140 | 0 | 0 | 0 | 33 |
| anatomia-patologica | 297 | 30 | 31 | 30 | 37 | 4 | 0 | 20 | 12 |
| anatomia-patologica-ii | 531 | 13 | 43 | 13 | 27 | 0 | 0 | 0 | 0 |
| anatomia-patologica-ii-practica | 1008 | 15 | 513 | 15 | 174 | 19 | 0 | 317 | 42 |
| anatomia-patologica-practica | 114 | 8 | 53 | 0 | 13 | 3 | 1 | 9 | 9 |
| anatomiapatologica-ii | 480 | 13 | 43 | 13 | 14 | 0 | 0 | 0 | 0 |
| anatomiapatologica-ii-practica | 465 | 15 | 253 | 15 | 11 | 8 | 0 | 20 | 20 |
| anestesiologia | 654 | 16 | 19 | 0 | 70 | 23 | 0 | 27 | 58 |
| bioestadistica | 567 | 43 | 27 | 43 | 19 | 10 | 0 | 45 | 29 |
| biologia | 410 | 1 | 39 | 1 | 17 | 0 | 0 | 0 | 15 |
| dermatologia | 482 | 6 | 58 | 6 | 58 | 13 | 0 | 15 | 37 |
| embriologia | 298 | 2 | 39 | 2 | 13 | 0 | 0 | 0 | 13 |
| farmacologia | 412 | 0 | 72 | 0 | 31 | 0 | 2 | 16 | 17 |
| farmacologia-ii | 876 | 79 | 64 | 79 | 60 | 93 | 0 | 0 | 14 |
| fisiopatologia | 260 | 15 | 39 | 15 | 35 | 27 | 5 | 26 | 12 |
| fisiopatologia-ii | 2181 | 77 | 33 | 77 | 93 | 20 | 0 | 114 | 87 |
| guarani | 596 | 26 | 38 | 26 | 17 | 13 | 0 | 51 | 55 |
| histologia-i | 396 | 3 | 36 | 3 | 22 | 0 | 0 | 0 | 12 |
| histologia-i-practica | 46 | 31 | 645 | 0 | 10 | 0 | 0 | 12 | 11 |
| histologia-ii | 906 | 40 | 47 | 40 | 13 | 14 | 0 | 54 | 27 |
| histologia-ii-practica | 1233 | 32 | 680 | 32 | 32 | 16 | 0 | 85 | 60 |
| imagenologia | 124 | 0 | 40 | 0 | 20 | 8 | 0 | 0 | 0 |
| internacionalizacion-interculturalidad | 96 | 0 | 0 | 0 | 27 | 4 | 0 | 0 | 23 |
| medicina-familiar | 177 | 38 | 21 | 6 | 17 | 0 | 0 | 11 | 8 |
| medicina-legal | 1176 | 52 | 56 | 52 | 0 | 0 | 0 | 0 | 0 |
| neurologia | 774 | 16 | 47 | 0 | 179 | 8 | 0 | 333 | 90 |
| oftalmologia | 1011 | 28 | 27 | 27 | 37 | 17 | 0 | 32 | 52 |
| ortopedia | 1296 | 61 | 47 | 51 | 89 | 17 | 0 | 72 | 104 |
| semiologia | 192 | 4 | 75 | 4 | 56 | 0 | 0 | 11 | 9 |
| semiologia-ii | 366 | 12 | 0 | 12 | 108 | 40 | 2 | 0 | 0 |
| semiologia-ii-b01-revision | 19 | 2 | 0 | 2 | 11 | 4 | 2 | 0 | 0 |
| toxicologia | 1416 | 44 | 45 | 44 | 76 | 203 | 0 | 52 | 69 |

## 4. Técnico

| Matéria | ids duplicados | ids Q duplicados | âncoras mortas | imagens ausentes | HTML desbalanceado | PT suspeito | Bastidor | Cita «cátedra/slide/docente» |
|---|--:|--:|--:|--:|---|---|---|--:|
| anatomia-i | 0 | 0 | 0 | 0 | — | — | — | 217 |
| anatomia-patologica | 0 | 0 | 0 | 0 | — | — | — | 22 |
| anatomia-patologica-ii | 0 | 0 | 0 | 0 | — | — | — | 51 |
| anatomia-patologica-ii-practica | 0 | 0 | 0 | 0 | — | — | — | 426 |
| anatomia-patologica-practica | 0 | 0 | 0 | 0 | — | — | — | 6 |
| anatomiapatologica-ii | 0 | 0 | 0 | 0 | — | — | — | 8 |
| anatomiapatologica-ii-practica | 0 | 0 | 0 | 0 | — | — | — | 182 |
| anestesiologia | 0 | 0 | 0 | 0 | — | — | — | 130 |
| bioestadistica | 0 | 0 | 0 | 27 | — | — | — | 274 |
| biologia | 0 | 0 | 0 | 0 | — | — | — | 11 |
| dermatologia | 0 | 0 | 0 | 0 | — | — | — | 38 |
| embriologia | 0 | 0 | 0 | 0 | — | — | — | 10 |
| farmacologia | 0 | 0 | 0 | 0 | — | — | — | 31 |
| farmacologia-ii | 0 | 0 | 0 | 0 | — | — | — | 288 |
| fisiopatologia | 0 | 0 | 0 | 0 | — | — | — | 14 |
| fisiopatologia-ii | 0 | 0 | 0 | 0 | — | — | — | 319 |
| guarani | 0 | 0 | 0 | 0 | — | — | — | 124 |
| histologia-i | 0 | 0 | 0 | 0 | — | — | — | 18 |
| histologia-i-practica | 0 | 0 | 0 | 0 | — | — | — | 17 |
| histologia-ii | 0 | 0 | 0 | 0 | — | — | — | 111 |
| histologia-ii-practica | 0 | 0 | 0 | 0 | — | — | — | 162 |
| imagenologia | 0 | 0 | 0 | 0 | div 767/768 | ção×149, não×49, ções×35, são×14 | alega o professor cobra/cai×2 | 3 |
| internacionalizacion-interculturalidad | 0 | 0 | 0 | 0 | — | — | — | 80 |
| medicina-familiar | 0 | 0 | 0 | 0 | — | — | — | 33 |
| medicina-legal | 0 | 0 | 0 | 0 | — | — | — | 99 |
| neurologia | 0 | 0 | 0 | 0 | — | — | — | 453 |
| oftalmologia | 0 | 0 | 0 | 0 | — | — | — | 100 |
| ortopedia | 0 | 0 | 0 | 0 | — | — | — | 1016 |
| semiologia | 0 | 0 | 0 | 0 | — | — | — | 55 |
| semiologia-ii | 0 | 0 | 0 | 0 | — | — | — | 83 |
| semiologia-ii-b01-revision | 0 | 0 | 0 | 0 | — | — | — | 1 |
| toxicologia | 0 | 0 | 0 | 0 | — | — | — | 456 |

## 5. Problemas concretos (matéria → bloco → problema)

### anatomia-i

- bloco `a1b21`: ≥5 respostas seguidas na letra c
- pista: a correta é a mais longa (≥35% maior) em 44% das MC (ex.: `a1b01#1`, `a1b02#10`, `a1b02#12`, `a1b03#11`)
- pista: só a correta contém absoluto/qualificador (9): `a1b02#3`, `a1b02#7`, `a1b08#2`, `a1b10#8`, `a1b18#6`

### anatomia-patologica

- bloco `analise-guia` «— IDEAS CLAVE»: muito curto (248 palavras; mediana 3860)
- bloco `calcificacion` «Calcificación patológica»: muito curto (686 palavras; mediana 3860)
- bloco `reparacion` «Reparación y cicatrización»: muito curto (725 palavras; mediana 3860)
- blocos sem «desde cero»: `analise-guia`
- blocos sem questões: `analise-guia`
- blocos sem flashcards: `analise-guia`, `calcificacion`, `reparacion`
- questões com explicação < 25 palavras: `introduccion#10`, `adaptacion#2`, `adaptacion#3`, `adaptacion#4`, `adaptacion#5`, `adaptacion#6`, `adaptacion#7`, `adaptacion#8`, `lesion#5`, `lesion#6`

### anatomia-patologica-ii

- pista: só a correta contém absoluto/qualificador (2): `ap2b05#3`, `ap2b08#14`

### anatomia-patologica-ii-practica

- blocos sem «desde cero»: `ap2pb19`, `ap2pb20`, `ap2pb21`, `ap2pb22`, `ap2pb23`, `ap2pb24`
- blocos sem questões: `ap2pb21`, `ap2pb23`, `ap2pb24`
- blocos sem flashcards: `ap2pb21`, `ap2pb23`, `ap2pb24`
- questões com explicação < 25 palavras: `ap2pb08#11`, `ap2pb08#12`, `ap2pb09#11`, `ap2pb09#12`, `ap2pb10#10`, `ap2pb10#11`, `ap2pb11#11`, `ap2pb11#12`, `ap2pb12#11`, `ap2pb12#12`
- pista: só a correta contém absoluto/qualificador (1): `ap2pb11#3`

### anatomia-patologica-practica

- bloco `b10` «Laminario general — todas las láminas»: muito curto (163 palavras; mediana 2145)
- blocos sem «desde cero»: `b10`, `b11`, `b12`
- blocos sem questões: `b10`, `b11`, `b12`
- blocos sem flashcards: `b10`, `b12`
- questões com explicação < 25 palavras: `b5#8`, `b6#4`, `b7#4`, `b7#6`, `b7#8`, `b8#4`, `b9#4`, `banco:sec10#16`, `banco:sec10#17`, `banco:sec10#20`
- banco geral não cobre 56 questões dos blocos (ex.: `b1#2`, `b1#3`, `b1#4`, `b1#5`)

### anatomiapatologica-ii

- bloco `ap2b04` «🩸 Tumores gástricos»: muito longo (25105 palavras; mediana 8302)
- bloco `ap2b05` «🌿 Enfermedad inflamatoria intestinal»: muito longo (26274 palavras; mediana 8302)
- pista: a correta é a mais longa (≥35% maior) em 25% das MC (ex.: `ap2b01#2`, `ap2b01#4`, `ap2b01#6`, `ap2b01#9`)
- pista: só a correta contém absoluto/qualificador (3): `ap2b04#18`, `ap2b05#3`, `ap2b08#14`

### anatomiapatologica-ii-practica

- pista: a correta é a mais longa (≥35% maior) em 19% das MC (ex.: `ap2pb01#5`, `ap2pb01#11`, `ap2pb01#16`, `ap2pb02#2`)

### anestesiologia

- pista: só a correta contém absoluto/qualificador (1): `q-ane164`

### bioestadistica

- pista: a correta é a mais longa (≥35% maior) em 18% das MC (ex.: `q-bio011`, `q-bio014`, `q-bio015`, `q-bio019`)
- pista: só a correta contém absoluto/qualificador (4): `q-bio015`, `q-bio023`, `q-bio028`, `q-bio101`
- `biob02`: total declarado 17 ≠ real 16
- imagens ausentes (27): `/assets/img/bioest/bio_a01_01_john_snow_mapa.webp`, `/assets/img/bioest/bio_a01_02_hipotesis_miasma_agua.webp`, `/assets/img/bioest/bio_a01_03_ciclo_epidemiologico.webp`, `/assets/img/bioest/bio_a02_01_descriptiva_inferencial.webp`

### biologia

- bloco `bio16` «🧬 Ciclo celular»: muito longo (5810 palavras; mediana 1822)
- questões com explicação < 25 palavras: `bio03#10`, `bio06#4`, `bio06#8`, `bio07#2`, `bio07#3`, `bio07#8`, `bio08#7`, `bio08#10`, `bio08#14`, `bio08#15`
- pista: só a correta contém absoluto/qualificador (1): `bio03#8`

### dermatologia

- bloco `dermb02` «BLOQUE 01 · PARTE 2 · EL LENGUAJE DE LAS LESIONES»: muito longo (11833 palavras; mediana 2501)
- pista: só a correta contém absoluto/qualificador (3): `q-derma33`, `q-derma10-03`, `q-derma12-01`
- sem banco geral apesar de 120 questões em blocos (decisão de produto — 8-A.3)

### embriologia

- blocos sem «desde cero»: `emb15`
- blocos sem questões: `emb15`
- questões com explicação < 25 palavras: `emb07#10`, `emb08#1`, `emb08#3`, `emb09#1`, `emb09#2`, `emb09#3`, `emb10#2`, `emb10#6`, `emb10#7`, `emb10#8`
- pista: só a correta contém absoluto/qualificador (1): `emb02#9`

### farmacologia

- blocos sem «desde cero»: `farmacos-clave`
- blocos sem questões: `sna`, `adrenergicos`, `colinergicos`, `farmacos-clave`
- blocos sem flashcards: `farmacos-clave`, `cuestionario1`
- questões com explicação < 25 palavras: `adren-agon-antag#5`
- banco geral não cobre 102 questões dos blocos (ex.: `pk#1`, `pk#2`, `pk#3`, `pk#4`)
- banco tem 39 questões sem par (mesmo enunciado) nos blocos (ex.: `banco:prova-farmaco#1`, `banco:prova-farmaco#2`, `banco:prova-farmaco#3`, `banco:prova-farmaco#4`)

### farmacologia-ii

- blocos sem «desde cero»: `f2b16`
- blocos sem questões: `f2b16`
- pista: só a correta contém absoluto/qualificador (2): `f2b14#7`, `f2b14#8`

### fisiopatologia

- banco geral não cobre 41 questões dos blocos (ex.: `choque#3`, `choque#4`, `choque#5`, `choque#6`)
- banco tem 49 questões sem par (mesmo enunciado) nos blocos (ex.: `banco:prova-fisio#15`, `banco:prova-fisio#55`, `banco:prova-fisio#56`, `banco:prova-fisio#57`)

### fisiopatologia-ii

- bloco `revisaofp2` «🃏 Mazo general y cierre»: muito longo (42343 palavras; mediana 10454)
- blocos sem «desde cero»: `revisaofp2`
- blocos sem questões: `revisaofp2`
- pista: só a correta contém absoluto/qualificador (1): `b19q10`

### guarani

- pista: só a correta contém absoluto/qualificador (1): `gnb10#14`

### histologia-i

- bloco `histo-imgnote` «📚 Bibliografía y créditos»: muito curto (314 palavras; mediana 2680)
- blocos sem «desde cero»: `histo14`, `histo-imgnote`
- blocos sem questões: `histo14`, `histo-imgnote`
- blocos sem flashcards: `histo-imgnote`
- questões com explicação < 25 palavras: `histo02#6`, `histo02#7`, `histo02#10`, `histo02#11`, `histo02#12`, `histo03#2`, `histo03#3`, `histo03#4`, `histo03#5`, `histo03#6`

### histologia-i-practica

- bloco `hp-imgnote` «📷 Sobre las micrografías»: muito curto (177 palavras; mediana 2326)
- **nenhum** «desde cero» na matéria inteira
- blocos sem questões: `hp-imgnote`
- blocos sem flashcards: `hp01`, `hp02`, `hp-imgnote`
- questões com explicação < 25 palavras: `hp11#6`, `banco:bancolam#96`

### histologia-ii

- (nada a apontar pelas heurísticas)

### histologia-ii-practica

- (nada a apontar pelas heurísticas)

### imagenologia

- bloco `casos-clinicos` «Casos Clínicos»: muito curto (204 palavras; mediana 907)
- blocos sem questões: `analise-imagen`, `ultrasom`, `abdomen-rx`, `abdomen-tc`, `fraturas`, `urinario`, `casos-clinicos`
- blocos sem flashcards: `casos-clinicos`
- questões com explicação < 25 palavras: `rxtorax#3`, `ecotorax#2`, `banco:prova-imagen#68`, `banco:prova-imagen#70`, `banco:prova-imagen#73`, `banco:prova-imagen#74`, `banco:prova-imagen#76`
- questões cuja resposta correta não foi lida pelo script (formato atípico): 1 (ex.: `banco:prova-imagen#37`)
- gabarito concentrado: letra b = 40% das MC
- banco geral não cobre 10 questões dos blocos (ex.: `rxtorax#1`, `rxtorax#2`, `rxtorax#3`, `ecotorax#1`)
- banco tem 77 questões sem par (mesmo enunciado) nos blocos (ex.: `banco:prova-imagen#1`, `banco:prova-imagen#2`, `banco:prova-imagen#3`, `banco:prova-imagen#4`)
- tags desbalanceadas (abre/fecha): div 767/768
- possíveis restos de bastidor: alega o professor cobra/cai×2
- possível português no conteúdo: ção×149, não×49, ções×35, são×14, você×9, conteúdo×4, também×4, muito×4

### internacionalizacion-interculturalidad

- **nenhum** «desde cero» na matéria inteira
- questões com explicação < 25 palavras: `q-ici003`, `q-ici011`, `q-ici014`, `q-ici016`, `q-ici017`, `q-ici018`, `q-ici019`, `q-ici020`, `q-ici021`, `q-ici022`
- pista: a correta é a mais longa (≥35% maior) em 43% das MC (ex.: `q-ici001`, `q-ici008`, `q-ici009`, `q-ici010`)
- pista: só a correta contém absoluto/qualificador (1): `q-ici023`
- sem nenhum SVG/imagem/ilustração

### medicina-familiar

- pista: só a correta contém absoluto/qualificador (1): `aps#1`
- banco geral não cobre 63 questões dos blocos (ex.: `aps#1`, `aps#2`, `aps#3`, `aps#4`)
- banco tem 25 questões sem par (mesmo enunciado) nos blocos (ex.: `banco:banco-medfam#1`, `banco:banco-medfam#2`, `banco:banco-medfam#3`, `banco:banco-medfam#4`)

### medicina-legal

- pista: a correta é a mais longa (≥35% maior) em 43% das MC (ex.: `medlegb01#4`, `medlegb01#5`, `medlegb01#7`, `medlegb01#8`)
- pista: só a correta contém absoluto/qualificador (2): `medlegdocu#6`, `medlegb07#4`
- sem nenhuma tabela

### neurologia

- blocos sem «desde cero»: `revisaoneu`
- blocos sem questões: `revisaoneu`
- questões com explicação < 25 palavras: `q-neu201`, `q-neu202`, `q-neu216`, `q-neu228`, `bq-neu201`, `bq-neu202`, `bq-neu216`, `bq-neu228`
- pista: só a correta contém absoluto/qualificador (3): `q-neu001`, `q-neu242`, `q-neu248`

### oftalmologia

- bloco `ofb16` «🐈 Bloque 16 · Toxoplasmosis»: muito curto (1660 palavras; mediana 7059)
- pista: só a correta contém absoluto/qualificador (1): `q-oft077`

### ortopedia

- questões cuja resposta correta não foi lida pelo script (formato atípico): 2 (ex.: `q-orto281`, `banco:bancoorto#297`)
- pista: a correta é a mais longa (≥35% maior) em 41% das MC (ex.: `q-orto12`, `q-orto275`, `q-orto448`, `q-orto17`)
- pista: só a correta contém absoluto/qualificador (1): `q-orto151`

### semiologia

- questões com explicação < 25 palavras: `torax-resp#3`, `banco:prova-semio#118`
- banco tem 68 questões sem par (mesmo enunciado) nos blocos (ex.: `banco:prova-semio#1`, `banco:prova-semio#2`, `banco:prova-semio#3`, `banco:prova-semio#4`)

### semiologia-ii

- bloco `s2-guia` «La física detrás del examen físico»: muito curto (357 palavras; mediana 4961)
- bloco `s2-tablas` «Compendio de tablas comparativas»: muito curto (1032 palavras; mediana 4961)
- blocos sem «desde cero»: `s2-guia`, `s2-tablas`
- blocos sem questões: `s2-guia`, `s2-tablas`
- blocos sem flashcards: `s2-guia`, `s2-tablas`
- questões com explicação < 25 palavras: `s2-b03#1`, `s2-b03#22`, `s2-b05#11`, `s2-b06#3`, `s2-b07#3`, `banco:s2-banco#35`, `banco:s2-banco#48`, `banco:s2-banco#97`, `banco:s2-banco#106`, `banco:s2-banco#113`

### semiologia-ii-b01-revision

- (nada a apontar pelas heurísticas)

### toxicologia

- pista: só a correta contém absoluto/qualificador (2): `q-b02q24`, `q-b03q02`
- `toxb01`: total declarado 25 ≠ real 26
- `toxb01`: basadas declaradas 6 ≠ reais 8
- `toxb03`: basadas declaradas 6 ≠ reais 7
- `toxb04`: total declarado 24 ≠ real 27
- `toxb12`: total declarado 22 ≠ real 23
- `toxb13`: total declarado 20 ≠ real 21
- `bancotox`: «Bloque 08 · Arañas, escorpiones y orugas» declara 28 ≠ real 25
- `bancotox`: «Bloque 09 · Metales pesados (20 pregunta» declara 20 ≠ real 23

