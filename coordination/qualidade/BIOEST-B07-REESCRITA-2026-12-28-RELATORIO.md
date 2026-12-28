# Bioestadística · Bloque 07 (`biob07`, dispersión) — reescrita do texto de ensino · 28/12/2026

Fonte: `coordination/source-packs/bioestadistica-07-dispersion-catedra-2026-12-27.md`. Plano: `BIOESTADISTICA-PLANO-DE-BLOCOS-2026-12-26.md`. Arquivo: `.../materias-privadas/bioestadistica.html` (só o `biob07`).

## Palavras (texto visível, sem SVG)
| | Antes | Depois |
|---|---|---|
| Só o ensino (até as questões) | 2.648 | 2.754 |
| Bloco inteiro | 6.105 | 6.211 |

Cresceu ~4 % por causa do exemplo resolvido de σ² (tabela de 42 pacientes + 6 passos), da tabela-resumo das 6 medidas e da tabela das 4 propriedades. Tabelas passaram de 1 a 13.

## Antes/depois e fonte por trecho
| Seção | Mudança | Fonte |
|---|---|---|
| Post-it «Desde cero» | encurtado a lembrete | cátedra §1 |
| 1 · Farmácia | lista em linha → tabela (total, média, mediana); nova tabela-resumo: o que mede, fórmula, vantagem e limite de rango, DM, σ², σ, CV, RIC | cátedra §1–6; coluna «limite» do CV e do RIC marcada como **nota de literatura** |
| 2 · Rango | prosa → tabela das duas séries (R = 16 nas duas) | cátedra §2 |
| 3 · DM | tabela sem agrupar × agrupados; exemplo DM sem agrupar passo a passo (= 1,8) | cátedra §3 |
| 4 · Varianza/σ | tabela σ² × σ; **exemplo resolvido dos 42 pacientes** (σ² = 218,65, σ = 14,79, CV ≈ 34,1 %); 4 propriedades em tabela com exemplo de pesos | cátedra §4–5 (contas recalculadas) |
| 5 · Cálculo completo | prosa → tabela de ordem de dependência; glossário do CV com limiar 30 % como **nota de literatura** | cátedra §5; menarca (SVG mantido) |
| 6 · CV | prosa → tabela pergunta/resposta | cátedra §5 |
| 7 · RIC | prosa → tabela | cátedra §6 |

## Erros da cátedra (§7 do pacote)
- 218,93: removido do texto de ensino (aside, legenda, texto). Fica a nota de redondeo sem citar o número. **Não removido** (fora do escopo, questões/flashcards intocados): `q-bio104` (resposta d usa 218,93 e 34,13 %) e o flashcard «El ejemplo de los 42 pacientes» (218,93 / 34,13 %). Recomendo corrigir em PR própria de questões.
- DM agrupada (100 pacientes): não reproduzida; só a fórmula.
- Frases imprecisas sobre σ («parámetro de ubicación central», «desviación media de la variable»): não reproduzidas; σ explicada como raiz da variância.
- O bloco atual repetia 218,93 (aside e figcaption): corrigido.

## Estratégia de prova retirada
«Lo que el examen busca» (4 glossários), «Un detalle que se pregunta», «En el examen suelen pedir…», «lo que el examen busca» (legenda), «examen usa para armar distractores», «LO QUE RESUELVE LA PREGUNTA» e o aria-label «pregunta de examen» nos SVG do mapa mental. Cabeçalho `PARCIAL 2 · ARCHIVO VII` mantido (identifica a unidade).

## Questões conferidas (16, 0 linhas alteradas)
095 CV (tabela e fórmula, seções 4/6) · 096 σ² de Σx, Σx² (exemplo seção 4) · 097 estatura × peso (seção 6) · 098 ordem (seção 5) · 099 e 108 propriedades (seção 4) · 100 rango (seção 2) · 101 valor absoluto (seção 3 + aside) · 102 σ × σ² (seção 4) · 103 σx × sx (key-box e tabela da calculadora mantidos) · 104 redondeo da média (nota da seção 6) · 105/106 CV (seção 6) · 107 RIC (seção 7) · 109 CV (fórmula) · 110 incerteza (seção 4).

## Verificações
Trecho das questões+flashcards até o fim do bloco e todo o resto do arquivo: idênticos ao HEAD (comparação de texto). `id=` preservados; pares de tags fecham; SVGs e 3 imagens mantidos (só 3 textos de SVG sem estratégia de prova). Não consegui ver a renderização; tabelas com glossário em célula merecem olhada na prévia.
