# Neurología · Programa Q · Lote 1 (neub04, 05, 06, 17, 18, 19)

Data: 02/01/2027 · base: `main` em `7f92ea4` · arquivo: `neurologia.html` (só os 6 blocos; `neuportada`, `banconeu`, `revisaoneu` não tocados).

## Contagens

| Bloco | Questões | De prova | Compl. antes (visíveis) | Compl. depois (visíveis) | Em «➕ Más preguntas complementarias» |
|---|---|---|---|---|---|
| neub04 | 15 | 13 | 2 | 1 | 0 → 1 |
| neub05 | 21 | 18 | 3 (1 já recolhida) | 3 (1 recolhida) | 1 → 1 (sem mudança) |
| neub06 | 105* | — | 1 | 1 | 0 |
| neub17 | 15 | 10 | 5 | 3 | 0 → 2 |
| neub18 | 20 | 15 | 5 | 2 | 0 → 3 |
| neub19 | 14 | 13 | 1 | 1 | 0 |

\* A seção neub06 (IX–XII) contém só 1 complementar (q157); o intervalo de linhas até o neub17 inclui os blocos neub07–16, só de prova.
Para neub05 a coluna «visíveis» conta q086 e q155 (visíveis) + q026 (já recolhida).

## Decisões por id

### neub04
- **q-neu084 · RECOLHIDA.** IV par sai pela cara posterior e decussa. A explicação da q150 já ensina que é o único par que sai pela cara posterior e que inerva o oblicuo superior; os três distratores (III, VI, XII) saem pela frente/costado. Nenhum distrator pega quem sabe só a prova.
- q-neu085 · mantida. Origem aparente de III (fossa interpeduncular) e VI (sulco bulboprotuberancial): nenhuma questão de prova cobra pontos de saída do III/VI.

### neub05
- q-neu026 · já estava no wrapper existente. Mantido, sem mudança, número do `<summary>` continua 1.
- q-neu086 · mantida. Origem real do VIII (gânglios de Corti e Scarpa): a q300 só cobre a origem aparente do VII e a q109 a origem real do V.
- q-neu155 · mantida. DEFINE de 3 provas auditivas incl. Schwabach (> 18 s) e a lateralização do Weber na neurossensorial; a q152 só cobre Weber + Rinne na condução.

### neub06
- q-neu157 · mantida. DEFINE «3 alterações do IX» (neuralgia, reflexo nauseoso, cortina de Vernet, hipogeusia, sequedad): a q112 só cobre a neuralgia; q111 e q027 cobrem origem e barorreceptores.

### neub17
- **q-neu089 · RECOLHIDA.** Proceso S. Os três distratores (SCN/luz, 24 h/temperatura/cortisol, melatonina) são atributos do proceso C, e a q278 ensina C (SCN, luz) × S (adenosina, necessidade de dormir). «Descarga com N3» só está na alternativa correta.
- **q-neu093 · RECOLHIDA.** Primeira linha do insomnio crónico. A explicação da q254 já ensina que no crónico a primeira linha é TCC-I e não fármaco; os distratores são fármacos (benzo de curta duração do agudo, modafinilo, oxibato).
- q-neu092 · mantida (núcleos do SRAA × neurotransmissor; a q278 só cobre a função do SRAA).
- q-neu094 · mantida (V/F: a deuda de sueño se descarga com N3 e não com REM; nenhuma prova cobra esse ponto).
- q-neu095 · mantida (V/F: causa mais comum de SDE = privação crónica; a q167 cobre narcolepsia tipo 1, não a prevalência).

### neub18
- **q-neu101 · RECOLHIDA.** Midriasis unilateral arreactiva → herniación uncal. q171 (explicação), q286 (distrator b) e q169 (pupilas medias = tegmento ventral) ensinam todos os pares; os distratores (pupilas medias, puntiformes, simétricas/reactivas) caem com isso.
- **q-neu102 · RECOLHIDA.** Locked-in. A q236 ensina locked-in × estado vegetativo × mutismo acinético (mover os ojos en vertical, obedecer); muerte cerebral cai pelas q100/q237. «Lesión pontina ventral» só está na alternativa correta.
- **q-neu104 · RECOLHIDA.** V/F hipoglucemia: a q170 (explicação) diz «hipoglucemia, la causa tratable más frecuente… glucemia primero», o mesmo conhecimento.
- q-neu103 · mantida (suficiência unilateral × bilateral × SRAA para o coma; nenhuma prova cobra).
- q-neu172 · mantida (DEFINE de 3 causas estruturais; a q277 só cobre HSA com rigidez de nuca).

### neub19
- q-neu130 · mantida. Migraña × racimos pela conducta (quieto × inquieto): a q128 só ensina que o migrañoso fica quieto e a duração; o distrator b (lateralidade) pegaria quem sabe só a prova.

## Conferências
- Lista de `id=` idêntica (multiconjunto), 634 `quiz-item`, 288 `checkTF` e 774 flashcards iguais à `main`; `<div>` abertos = fechados; `<details>` 8 = 8.
- Os 6 itens recolhidos têm texto idêntico ao original; ordem relativa preservada; o wrapper fica no fim do quiz do próprio bloco (antes do `</div>` que fecha o quiz). O neub05 não recebeu novo wrapper.
- Flashcards, introduções, gabaritos, grifos, `neuportada`, `banconeu`, `revisaoneu`: 0 mudanças.

## Pendências
1. As introduções dos quizzes (não tocadas por ordem) continuam sem mencionar os recolhimentos nos neub04, 17 e 18.
2. Não vi o site renderizado; olhar os 3 recolhimentos novos na prévia.
3. Não testei o clique em navegador; a correção das alternativas trabalha por `.quiz-item`, sem depender de posição.
