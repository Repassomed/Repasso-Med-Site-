# Arte · 6 matérias: recortes corrigidos e ligação ao layout (27/12/2026, Claude 4 · issue #1254)

Entregas do Work: Histología II #1666, Farmacología I #1667, Anatomía I #1668, AP práctica #1677, AP II #1678, Semiología #1679. Arquivos novos trazidos de cada PR (`git fetch origin pull/N/head`); nada mais das PRs foi trazido.

## Método (igual ao da #1664)

Detecção das costuras (faixa de outro painel / moldura creme) por salto de linha/coluna nas bordas; recorte do maior retângulo limpo com a proporção original, centrado, e reescala (LANCZOS) ao tamanho do LEIA-ME. Sem distorção; conteúdo igual. WEBP q90. Reconferência: nenhuma costura >35 nos 40 px de borda dos arquivos corrigidos; revisão visual em folha de contato.

## Imagens corrigidas (antes → área limpa recortada → depois)

| Arquivo (assets/art/…) | Antes | Área recortada | Depois |
|---|---|---|---|
| histologia-ii/bloco-01.webp | 1200×800 | 1102×735 | 1200×800 |
| histologia-ii/bloco-02.webp | 1200×800 | 1156×770 | 1200×800 |
| histologia-ii/bloco-03.webp | 1200×800 | 1165×777 | 1200×800 |
| histologia-ii/bloco-04.webp | 1200×800 | 1167×778 | 1200×800 |
| histologia-ii/lateral-01.webp | 600×600 | 567×567 | 600×600 |
| histologia-ii/lateral-02.webp | 600×600 | 580×580 | 600×600 |
| histologia-ii/lateral-03.webp | 600×600 | 450×450 | 600×600 |
| farmacologia/bloco-01.webp | 1200×800 | 1115×743 | 1200×800 |
| farmacologia/bloco-02.webp | 1200×800 | 1137×758 | 1200×800 |
| farmacologia/bloco-13.webp | 1200×800 | 1130×753 | 1200×800 |
| farmacologia/bloco-14.webp | 1200×800 | 1128×752 | 1200×800 |
| farmacologia/bloco-16.webp | 1200×800 | 1161×774 | 1200×800 |
| farmacologia/lateral-01.webp | 600×600 | 569×568 | 600×600 |
| farmacologia/lateral-02.webp | 600×600 | 572×572 | 600×600 |
| farmacologia/lateral-03.webp | 600×600 | 450×450 | 600×600 |
| anatomia-patologica-practica/lateral-01.webp | 600×600 | 519×519 | 600×600 |
| anatomia-patologica-practica/lateral-02.webp | 600×600 | 547×547 | 600×600 |
| anatomia-patologica-ii/lateral-01.webp | 600×600 | 535×535 | 600×600 |
| anatomia-patologica-ii/lateral-02.webp | 600×600 | 536×536 | 600×600 |
| anatomia-i/bloco-09.webp | 1200×800 | 1108×739 | 1200×800 |
| anatomia-i/bloco-10.webp | 1200×800 | 1107×738 | 1200×800 |
| anatomia-i/bloco-17.webp | 1200×800 | 1076×717 | 1200×800 |
| anatomia-i/bloco-18.webp | 1200×800 | 1075×717 | 1200×800 |
| anatomia-i/bloco-19.webp | 1200×800 | 1160×774 | 1200×800 |
| anatomia-i/bloco-20.webp | 1200×800 | 1161×774 | 1200×800 |
| anatomia-i/bloco-21.webp | 1200×800 | 1074×716 | 1200×800 |
| anatomia-i/bloco-22.webp | 1200×800 | 1074×716 | 1200×800 |
| anatomia-i/bloco-29.webp | 1200×800 | 1080×720 | 1200×800 |
| anatomia-i/bloco-30.webp | 1200×800 | 1078×719 | 1200×800 |
| anatomia-i/lateral-01.webp | 600×600 | 552×551 | 600×600 |
| anatomia-i/lateral-02.webp | 600×600 | 552×552 | 600×600 |
| anatomia-i/lateral-03.webp | 600×600 | 552×552 | 600×600 |
| semiologia/lateral-01.webp | 600×600 | 561×561 | 600×600 |
| semiologia/lateral-02.webp | 600×600 | 561×561 | 600×600 |
| semiologia/lateral-03.webp | 600×600 | 561×561 | 600×600 |
| anatomia-patologica-practica/lateral-03.webp | 600×600 | 565×565 | 600×600 |
| anatomia-patologica-ii/lateral-03.webp | 600×600 | 568×568 | 600×600 |

Laterais de Anatomía I (3), Semiología (3), AP práctica `lateral-03` e AP II `lateral-03` tinham moldura creme: retirada junto (mesmo caso da #1673).

## Ligado ao layout (`ART` em `assets/rm-layout.js`)

ids conferidos um a um contra `id="…"` no HTML de cada matéria e contra o LEIA-ME: `histologia-ii` (13: h2b01–h2b13), `farmacologia` (17: pk … aminoglucosidos), `anatomia-i` (33: a1b01–a1b33), `anatomia-patologica-practica` (9: b1–b9), `anatomia-patologica-ii` (8: ap2b01–ap2b08), `semiologia` (9: introduccion-semio … cabeza-cuello). `VER` 2026122607 → 2026122701 em `assets/rm-pilot.js` e `index.html` (só o cache-buster).

## Observações

- Blocos não listados na tarefa têm uma moldura creme fina (~8–10 px) em Histología II, igual às matérias anteriores; não mexi (fora do escopo).
- Semiología: nenhum recorte de bloco; só ligada (e laterais sem moldura).
- Capas não alteradas. Teste local: sintaxe de `rm-layout.js` OK; Guard roda no CI.
- Não tocei em matéria, pagamento, auth ou Supabase. Sem merge/publicação.
