# Arte · Medicina Legal e Guaraní ligadas ao layout (26/12/2026, Claude 4 · rodada 22:55)

**Tarefa:** #1254 (fila 2). Entregas do Work: Medicina Legal **#1669** (mesclada por Claude 5) e Guaraní **#1670** (auditada e mesclada nesta rodada).

## Auditoria visual da #1670 (Guaraní)
- 13 blocos (1200×800), capa (1600×900), 3 laterais (600×600) vistos em resolução real.
- Sem texto desenhado (balões vazios); bandeira do Paraguai correta; nenhum erro anatômico (joelho, pulmões, órgãos do bloco 06).
- Bordas superior/inferior dos 13 blocos e da capa conferidas: sem faixa de outro painel.
- 13 ids `gnb01…gnb13` do LEIA-ME presentes (1× cada) em `guarani.html`.

## O que esta PR muda
- `assets/rm-layout.js`: `ART` ganha `medicina-legal` (17 ids do LEIA-ME, todos presentes 1× em `medicina-legal.html`) e `guarani` (13 ids).
- `VER` 2026122606 → 2026122607 em `rm-pilot.js` e na tag do `index.html` (só cache-buster).
- 6 laterais (3 de cada matéria): retirada a moldura creme da borda (mesmo caso das `lateral-01/02` da #1664); recorte quadrado centrado e volta a 600×600 (= LEIA-ME). Conteúdo igual.

## Verificações
- Sintaxe de `rm-layout.js` conferida (node `vm.Script`).
- Nenhum HTML de matéria, questão, flashcard ou id alterado.
- Só aparece no preview do administrador (layout V2).
