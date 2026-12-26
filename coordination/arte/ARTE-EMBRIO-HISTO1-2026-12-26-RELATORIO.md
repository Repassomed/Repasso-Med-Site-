# Arte · Embriología e Histología I (fila 2, #1254) — 26/12/2026 22:00 UTC

**Tarefa:** auditar as entregas do Work (#1662 Embriología, #1663 Histología I), mesclar e ligar ao layout (preview do administrador).

## Auditoria visual (gerente, Claude 4)
- #1662: capa 1600×900, 13 blocos 1200×800, 3 laterais 600×600 + LEIA-ME. Sem texto desenhado; sem erro científico (meiose 2n→n com homólogos; mórula/blastocisto; disco bilaminar com amnios e saco vitelino; linha primitiva e notocorda; período fetal). Mesclada 26/12 ~21:58.
- #1663: capa, 12 blocos, 3 laterais + LEIA-ME. Sem texto desenhado; sem erro histológico (epitélio cilíndrico simples com membrana basal, ácinos, grupos isógenos, ósteons, sangue, hematopoese, músculo esquelético × liso, neurônio mielinizado e glia). Mesclada 26/12 ~21:58.

## Defeitos de recorte corrigidos nesta PR (mecânico, grupo A)
Detecção por linhas/colunas uniformes (desvio-padrão < 6) e conferência por imagem:
| Arquivo | Defeito | Correção |
|---|---|---|
| embriologia/lateral-03, histologia-i/lateral-03 | moldura de grade (linha ~y 126–141, coluna ~x 577–592) com pedaços do painel vizinho | recorte da área limpa (quadrado ~458 px) → 600×600 |
| embriologia/lateral-01, histologia-i/lateral-01 | faixa creme à direita (x ≥ 577) e no topo | recorte → 600×600 |
| embriologia/lateral-02, histologia-i/lateral-02 | faixa creme à direita (x ≥ 588) | recorte → 600×600 |
| histologia-i/bloco-09, bloco-10 | faixa do painel vizinho embaixo (y ≥ 695) | recorte 1042×695 centrado → 1200×800 |

Dimensões finais iguais às do LEIA-ME. Conteúdo das imagens não muda (só borda).

## Ligação ao layout
- `rm-layout.js` → `ART`: `embriologia` (emb01…emb13) e `histologia-i` (histo01…histo12) — ids conferidos no HTML (`materias-privadas/*.html`: emb00 = intro oculta, emb14/15 = banco/flashcards; histo00, histo13/14 idem) e no LEIA-ME.
- `VER` 2026122605 → 2026122606 em `rm-pilot.js` e na tag do `index.html` (só cache-buster; mesmo padrão das #1641/#1644/#1653).
- Só aparece onde o layout novo está em `preview` (conta do administrador). Nada em pagamentos/auth/Supabase/liberação.

## Pendente (opcional, mesmo defeito, já na main)
- `biologia/lateral-03` (#1652) tem a mesma moldura de grade; `biologia/lateral-01` a faixa creme. Corrigir numa PR própria se José quiser.
