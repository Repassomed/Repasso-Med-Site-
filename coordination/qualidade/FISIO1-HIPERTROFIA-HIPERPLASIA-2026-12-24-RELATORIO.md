# Fisiopatología I · Introducción — hipertrofia e hiperplasia pela cátedra (24/12/2026)

**Tarefa:** fila editorial de Fisio I (item «hipertrofia», PLANO §7). Grupo B (ensino novo).
**Arquivo:** `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/fisiopatologia.html` (seção `introduccion-fisio`, «1) Adaptaciones celulares»).
**Fonte da cátedra:** `Compilado de slides - Fisiopatología I.pdf` (Dra. Evelyn Fretez, Unidad 1; Drive `1FxzZmzv1Cg9LiSCN71Tn6_IuG-Lv7bkK`), slides 6–10.

## O que foi encontrado
Duas questões complementares do próprio bloco cobravam o que o resumo não ensinava antes do quiz (8-A.2):
- útero grávido = hipertrofia **e** hiperplasia (o resumo só citava mama/fígado para hiperplasia e deportista/HTA para hipertrofia; a palavra «útero» aparecia 0× antes do quiz);
- mecanismos moleculares da hipertrofia do VI (angiotensina II, IGF-1/PI3K-Akt, genes embrionários/ANF): 0× antes do quiz.
Os slides 8–9 da cátedra ensinam exatamente isso; o slide 10 traz a origem das células na hiperplasia.

## O que mudou (só acréscimo)
Uma caixa nova `key-box` («Hipertrofia e hiperplasia, más de cerca (según la cátedra)») logo depois da grade das 4 adaptações, antes da «Perla» do Barrett:
1. Hipertrofia fisiológica (carga de trabalho; útero na gravidez) × patológica (VI na HTA ou estenose aórtica) — slide 8.
2. Como cresce a célula: sensores mecânicos, IGF-1/PI3K-Akt, angiotensina II/endotelina-1 → actina/miosina + genes embrionários (ANF) — slide 9.
3. As duas costumam ir juntas onde a célula pode se dividir (útero grávido); nas permanentes a hipertrofia é a adaptação principal — slides 7, 8 e 10.
4. Origem das células novas na hiperplasia: células maduras + células-tronco do tecido — slide 10.

Usada a caixa neutra `key-box`, não a `key-box robbins` (que no Fisio mostra o selo «PORTH/GUYTON», errado para conteúdo da cátedra).

## Revisor separado
0 P1. P2 aplicado: a legenda da figura logo abaixo repetia «el miocardio y el músculo esquelético sólo pueden hipertrofiarse» → legenda encurtada (a ideia fica na caixa, que vem antes). P3 aplicados: útero no item 1 «que además suma hiperplasia»; item 3 «estímulo hormonal (estrógenos)», igual à explicação da questão. P3 não aplicado: exemplos do card «Hipertrofia» repetidos na caixa (o card tem grifo de aluno → não mexer).

## Checagens
- Único texto existente alterado: a legenda da figura `fp_b01_02` (sem grifo); 0 questões, ids, alternativas, gabaritos ou flashcards mudados.
- Grifos (`user_highlights`, só leitura): 30 no `introduccion-fisio`. Os 27 que resolviam antes continuam com o contexto (prefixo e/ou sufixo) intacto; o da Metaplasia perde só o sufixo e segue com o prefixo exato, candidato único → continua ancorado. Os 3 «Muy preguntado…» já estavam órfãos antes desta PR (texto trocado em PR anterior) — pré-existente.
- Traços de caneta: 0 em `fisiopatologia`.
- Atrofia: a definição do site já coincide com a da cátedra (slide 12) → sem mudança.

## Pendente / fora do escopo
- Tabela da necrose (l. ~194) diz «Se degrada en 3 pasos», a prosa abaixo diz «suelen seguir este orden» (Robbins: três padrões). Coerência menor, opcional.
- «pH» da fila antiga: o equilíbrio ácido-base já é ensinado antes do quiz (tabela das 3 linhas de defesa) → nada a fazer.
