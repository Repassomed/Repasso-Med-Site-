# Farmacología II · Programa Q · Lote 3 (f2b11–f2b14) e total da matéria

- Data: 02/01/2027 · Base: `main` (8c5dd24, #1811) · Issue #1684
- Arquivo: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/farmacologia-ii.html`
- Fora do escopo, não tocados: `f2b00`, `f2b15` (banco), `f2b16`, flashcards, introduções, gabaritos, grifos.
- Blocos conferidos pelo `id` da seção. Os itens não têm `id=`: as questões são citadas pela ordem no quiz do bloco (1 = primeira). Questões de prova = etiquetas «Basada en preguntas de examen» (com «· completar»/«· desarrollo») e «Verdadero o falso · basada en examen».
- O lote 2 (#1812) ainda não está na `main`; este lote mexe em blocos diferentes (f2b12 e f2b14) e não se sobrepõe.

## Contagens do lote 3

| Seção | Assunto | Questões | De prova | Complementares | Visíveis antes → depois | Recolhidas |
|---|---|---|---|---|---|---|
| f2b11 | Tireoide (hipertireoidismo) | 15 | 10 | 5 | 5 → 5 | 0 |
| f2b12 | Antidiabéticos orais | 20 | 13 | 7 | 7 → 5 | 2 |
| f2b13 | Insulinas | 13 | 7 | 6 | 6 → 6 | 0 |
| f2b14 | Antiarrítmicos | 21 | 15 | 6 | 6 → 5 | 1 |
| **Total** | | **69** | **45** | **24** | **24 → 21** | **3** |

Conferido por script: `quiz-item` (586), `toggleAnswer` (556) e cartões de flashcard (876) iguais antes e depois; `<div>` e `<details>` abertos = fechados (+2 de cada, os dois wrappers novos). As únicas linhas novas do diff são as do wrapper; nenhuma linha de conteúdo mudou, só foi movida.

## Recolhidas (wrapper `rm-mas-complementarias`, no fim do quiz do próprio bloco, antes dos flashcards)

| Bloco | Questão | Prova que exige o mesmo conhecimento | Por que nenhum distrator pega quem só sabe a prova |
|---|---|---|---|
| f2b12 | 14 (diferença glinidas × sulfonilureias) | 5 (glinidas dependem da glucosa; inicio rápido e duração curta, explicação) | A alternativa c é a inversão que a 5 marca como falsa; a a (PPARγ) e a b (não atua na célula β) contradizem SUR1 da própria 5. |
| f2b12 | 15 (DM2 + IC: grupo a evitar) | 12 (pioglitazona: retenção de líquidos, evita-se na IC) | Nasofaringite, flatulência e «peso da metformina» não explicam evitar um grupo na IC; o aluno que sabe a 12 acerta glitazonas. |
| f2b14 | 20 (relacionar classe, alvo e efeito no ECG) | 15 (diltiazem/verapamilo = classe IV, Ca²⁺ tipo L, PR mais longo), 10 (classe III = K⁺ → QT), 5 e 3 | Os três distratores trocam o alvo de uma classe que a prova já fixa (II = β-bloqueante, III = K⁺ e QT, IB = Na⁺ e QT curto). |

## Mantidas visíveis (decisão e motivo)

**f2b11**
- 11 (Graves na gravidez): nenhuma prova trata da gravidez; o distrator b («metimazol tem menos hepatotoxicidade») pega quem só sabe a 10 (PTU: hepatite fulminante).
- 12 (Graves com oftalmopatia, intolerância): radioiodo × cirurgia não aparece na prova.
- 13 (duração de 12–18 meses): a 9 só cobre o atraso do efeito.
- 14 (asmática com tireotoxicose): a 2 só cobre o propranolol; a alternativa a (propranolol) pega quem só sabe isso.
- 15 (hipertireoidismo subclínico): sem equivalente.

**f2b12**
- 16 e 20 (hipoglicemia com acarbose + glibenclamida → glucose pura): sem equivalente na prova. **As duas cobrem o mesmo ponto** (duplicata semântica entre complementares, 8-A.1); mantive as duas visíveis e sem apagar, e deixo a decisão ao gerente.
- 17 (tiazida + glibenclamida): sem equivalente.
- 18 (ação do GLP-1 que NÃO é): a 8 cobre o DPP-4 e as incretinas, não as cinco ações do GLP-1.
- 19 (mecanismo da flatulência da acarbose): **limite.** A 4 só pede identificar a acarbose. Mantida visível, pois a prova não exige o efeito adverso.

**f2b13**
- 8 (aspart, janela flexível): a 7 só cobre a lispro; a janela «15 min antes a 20 min depois» é um detalhe a mais.
- 9 (sobrebasalização), 10 (lipodistrofia por não rotar), 12 (regra 15-15), 13 (glargina não se mistura): sem equivalente. Na 5 a lipodistrofia aparece só como distrator.
- 11 (titulação pela glicemia em jejum): a 4 só pede a dose inicial; o parâmetro de titulação fica na explicação.

**f2b14**
- 16 (flecainida pós-infarto), 17 (digoxina + hipopotassemia), 18 (neurotoxicidade da lidocaína), 21 (proarritmia comum a todas as classes): a prova cobre classe, ECG e toxicidade geral, não esses cenários.
- 19 (torsades com quinidina): **limite.** A prova só diz que a IA prolonga o QT; o nome «torsades» só aparece na explicação da 10. Mantida visível.

## Total da matéria (lotes 1 a 3)

| Lote | Blocos | Questões | De prova | Complementares | Visíveis antes → depois | Recolhidas | Situação |
|---|---|---|---|---|---|---|---|
| 1 | f2b01–f2b05 | 107 | 76 | 31 | 31 → 25 | 6 | #1811, na `main` |
| 2 | f2b06–f2b10 | 119 | 87 | 32 | 32 → 24 | 8 | #1812, aberta |
| 3 | f2b11–f2b14 | 69 | 45 | 24 | 24 → 21 | 3 | esta branch |
| **Total** | **f2b01–f2b14** | **295** | **208** | **87** | **87 → 70** | **17** | |

Nenhuma questão apagada, reformulada nem com gabarito alterado em nenhum lote.

## Pendências

1. f2b12 q16 e q20 são duplicatas entre si; decidir qual fica visível ou se uma se recolhe.
2. Não vi o site renderizado; vale olhar os dois recolhimentos novos (f2b12 e f2b14) na prévia e confirmar que o clique em «Ver respuesta» funciona dentro do `<details>` (o `toggleAnswer` é por botão, não depende de posição).
3. Flashcards não tocados (sem Supabase neste runner).
