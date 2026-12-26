# Arte · Farmacología II e Fisiopatología I ligadas ao layout (26/12/2026)

**Tarefa:** issue #1254 — ligar ao Layout V2 (preview do administrador) as ilustrações do Work mescladas em #1639 (Farmacología II) e #1640 (Fisiopatología I).

## Auditoria das ilustrações (#1639, #1640 — mescladas pela rodada 26/12 12:55)
- Só arquivos novos em `assets/art/farmacologia-ii/` (18) e `assets/art/fisiopatologia/` (17); Guard 🟢 (avisos só de escopo declarado).
- Dimensões: capa 1600×900, blocos 1200×800, laterais 600×600 (conferidas com PIL).
- Auditoria visual (folha de contato + recortes ampliados): sem texto desenhado; sem erro anatômico visível (asma × enfisema no `asma-epoc`; órgãos do corpo na capa de Fisio I na posição de vista anterior; tireoide anterior à traqueia). Estilo igual às matérias anteriores.
- Tamanhos dos arquivos iguais aos do Drive (pastas `1dRa91Gi-iAldqw6AUKOyxfAJfI9DJx7Z` e `1bWj4xWaoQnqnn_Af05EhODNfrdUq0Pf2`).

## Mudança desta PR
- `assets/rm-layout.js`: 2 entradas novas em `ART` (ordem = LEIA-ME do Work; os 25 ids conferidos no HTML, 1× cada).
  - `farmacologia-ii`: f2b02, f2b03, f2b04, f2b05, f2b07, f2b06, f2b08 … f2b14 (bloco-05 = Corticoides `f2b07`, bloco-06 = AINEs `f2b06`, na ordem do HTML).
  - `fisiopatologia`: introduccion-fisio, inflamacion, hemorragia, cicatrizacion, edema, choque, anemias, globulos-brancos, coagulacao, asma-epoc, infecciones-respiratorias, infecciones-pulmonares.
- `assets/rm-pilot.js` VER 2026122602 → 2026122603 e a tag em `index.html` (cache-buster; nenhum outro trecho muda).
- Precedente: #1614 (Toxicología).

## Efeito
Só aparece onde o Layout V2 está em `preview` (conta do administrador). Nada muda para alunos. Nenhum conteúdo, questão, grifo ou âncora é tocado (as figuras entram como irmã anterior da seção).

## Testes
- `node` compila `rm-layout.js` e `rm-pilot.js` sem erro.
- Diff: +2 linhas em `rm-layout.js`, 1 linha cada em `rm-pilot.js` e `index.html`.

## Pendente
- Work ainda deve a arte de AP I (matéria 3 de 3).

## Adendo 13:10 — Anatomía Patológica I (#1642 → PR seguinte)
- #1642 (Work): 17 arquivos novos em `assets/art/anatomia-patologica/` (capa, 12 blocos, 3 laterais, LEIA-ME); dimensões conferidas; auditoria visual sem texto desenhado nem erro anatômico (adaptações, lesão, necrose, apoptose, acúmulos, calcificação, ateroma, inflamação aguda/crônica, reparação, neoplasia); Guard 🟢 → mesclada 26/12 ~13:08.
- `ART` + `anatomia-patologica` (12 ids na ordem do HTML e do LEIA-ME, 1× cada); VER 2026122603 → 2026122604 (`rm-pilot.js` + `index.html`).
- Com isso as 3 matérias restantes do prompt do Work (#1254: Farmaco II, Fisio I, AP I) estão entregues e ligadas (preview).
