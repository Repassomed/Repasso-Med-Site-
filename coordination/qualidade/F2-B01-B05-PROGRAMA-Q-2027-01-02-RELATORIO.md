# Farmacología II · Programa Q · Lote 1 (f2b01–f2b05)

- Data: 02/01/2027 · Base: `main` (9ce10c6, #1809) · Issue #1684
- Arquivo: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/farmacologia-ii.html`
- Fora do escopo, não tocados: `f2b00` (portada), `f2b15` (banco geral), flashcards, introduções, gabaritos, grifos.
- Estrutura: em cada bloco há duas seções de quiz («Preguntas basadas en exámenes» e «Preguntas complementarias»). Os itens não têm `id=`; por isso as questões abaixo são citadas por ordem dentro do bloco (1 = primeira do quiz do bloco). Em f2b01 e f2b05 há itens de prova dentro da seção complementar (B01: 26–28; B05: 24).
- Questões de prova contadas pelas duas etiquetas: «Basada en preguntas de examen» (inclui «· completar» e «· desarrollo») e «Verdadero o falso · basada en examen».

## Contagens

| Bloco | Questões | De prova | Complementares | Complementares visíveis antes → depois | Recolhidas |
|---|---|---|---|---|---|
| f2b01 | 28 | 20 | 8 | 8 → 8 | 0 |
| f2b02 | 17 | 12 | 5 | 5 → 5 | 0 |
| f2b03 | 24 | 19 | 5 | 5 → 3 | 2 |
| f2b04 | 12 | 7 | 5 | 5 → 3 | 2 |
| f2b05 | 26 | 18 | 8 | 8 → 6 | 2 |
| **Total** | **107** | **76** | **31** | **31 → 25** | **6** |

Total de `quiz-item` no arquivo: 590 antes e 590 depois.

## Recolhidas (wrapper `rm-mas-complementarias`, no fim do quiz do próprio bloco, antes dos flashcards)

| Bloco | Questão | Questão de prova que exige o mesmo conhecimento | Por que nenhum distrator pega quem só sabe a prova |
|---|---|---|---|
| f2b03 | Embarazada 32 sem., 168/108 (hidralazina/labetalol + α-metildopa) | 15 (completar: 3 anti-hipertensivos na gravidez e grupo proibido) + 3 (IECA contraindicado na gravidez) + 8(d) | Os três distratores (enalapril, losartán, aliskireno) são bloqueio do SRAA, proibido na gravidez. A hidralazina para a preeclampsia está na resposta da 15. |
| f2b03 | HTA + FA rápida + estreñimiento (verapamilo) | 6 (verapamilo atua no nodo sinusal/AV; explicação: PR e estreñimiento) | Os distratores dizem que amlodipino/dihidropiridinas controlam a frequência ou que os calcioantagonistas não atuam no AV; a 6 ensina o contrário. O estreñimiento só está na alternativa correta (#1735). |
| f2b04 | AAS 100 mg, cirurgia em 48 h (7–10 dias) | 6 (V/F: AAS bloqueia a COX de forma reversível → FALSO; explicação: irreversível, plaqueta sem núcleo, 7–10 dias) | Os distratores (24 h, 3–4 dias «reversível», 48 h «regenera») contradizem a irreversibilidade e a plaqueta sem núcleo. Limite: o número 7–10 dias está só na explicação da 6. |
| f2b04 | Metabolizador lento de clopidogrel (CYP2C19) | 4 (pergunta o dado farmacológico que separa clopidogrel e ticagrelor: profármaco CYP2C19 × ação direta) | Todos os distratores falham com «CYP2C19» e «profármaco» (CYP2D6, CYP3A4, «não é profármaco»). O omeprazol do distrator a só piora a situação. |
| f2b05 | Fator de APORTE de O₂ (duração da diástole) | 17 (β-bloqueante: determinantes do MVO₂ = FC, contratilidade, tensão da parede; diástole mais longa eleva o aporte) | Os três distratores são exatamente os determinantes da demanda que a 17 ensina. |
| f2b05 | Propranolol na angina vasoespástica | 5 (Prinzmetal: alternativa b e explicação: β-bloqueantes contraindicados porque deixam a vasoconstrição α sem oposição) | O distrator «propranolol é de eleição» contradiz a 5; «robo coronario» e «reduz pré-carga» pertencem a outros fármacos (16 e 17). |

Mantidas na mesma seção, sem mudar texto, ids (não há), ordem relativa nem gabarito.

## Mantidas visíveis (decisão e motivo)

**f2b01**
- 18 (feocromocitoma, α antes de β), 19 (propranolol e hipoglicemia), 21 (eliminação da NA, 50–80 %), 25 (neurotransmissão: adrenal 80/20, exceções): sem equivalente na prova.
- 20 (HBP, normotenso): a 11 de prova pede o caso hipertenso (doxazosina). O distrator «doxazosina, dose única» pega quem só sabe a 11.
- 22 (prazosina incorreta): o distrator c (perfil lipídico) testa algo que a prova não cobre.
- 23 (hipersensibilidade por denervação): **limite**. A 1 de prova só nomeia o princípio na explicação e o cenário é outro (denervação cirúrgica). Mantida visível; dá para recolher se preferir.
- 24 (esmolol): o conhecimento vem de várias questões de prova (9, 14, 26, 8) e nenhuma exige sozinha o mesmo ponto.

**f2b02**
- 12 (FG < 30 → alça): a 1 só traz isso numa alternativa, não na resposta.
- 13 (ginecomastia → eplerenona), 14 (efeito crônico da tiazida por RVP), 15 (clortalidona: gota + diabetes), 16 (segmento–transportador): sem equivalente. A 2 de prova trata de alça, não de tiazida.

**f2b03**
- 20 (creatinina +22 %, manter IECA), 21 (ARA-II incorreta: hiperpotassemia), 24 (ação deletéria da angiotensina II): sem equivalente na prova.

**f2b04**
- 10 (fármaco–alvo incorreto): dipiridamol não aparece na prova.
- 11 (sequência da hemostasia primária): sem equivalente.
- 12 (dispneia com AAS + ticagrelor): a 4 cita a dispneia só numa nota da explicação e a questão exige diferenciar trombose de stent, alergia e anemia. Mantida visível.

**f2b05**
- 18 (tolerância: intervalo livre): o distrator «dobrar a dose» pega quem só sabe que o uso contínuo causa tolerância (alternativa b da 3).
- 19 (nitrato oral na cirrose), 22 (por que nitroglicerina sublingual): a 1 só exige o fármaco; o motivo (primeira passagem) fica na explicação.
- 23 (roubo coronário): **limite**. A 16 o cita na explicação como motivo secundário. Mantida visível.
- 25 (angina típica), 26 (contraindicações absolutas dos β-bloqueantes): sem equivalente.

## Conferido

- `quiz-item`: 590 antes e depois; `<details>`: 9 → 12 (um por bloco alterado: f2b03, f2b04, f2b05, 2 itens em cada).
- Comparação de linhas (sem espaços) entre `main` e a branch: nenhuma linha removida; só foram acrescentadas as 5 linhas de cada wrapper (`<details>`, `<summary>`, `<div class="video-collapsible-body">`, `</div>`, `</details>`).
- Alternativas, letras, explicações, gabaritos, introduções, flashcards, f2b00 e f2b15: 0 mudanças. Nenhuma questão nova, apagada ou reformulada.
- O `<details class="video-collapsible rm-mas-complementarias">` é excluído dos módulos de vídeos (`rm-layout.js`, `rm-materia-nav.js`, `rm-modes.js`, seletor `:not(.rm-mas-complementarias)`). O clique nas alternativas é tratado por `.quiz-item`, não depende de posição. Não testei em navegador.

## Pendências

1. As introduções (`<p class="small">` das seções) não mencionam contagens, então nada a corrigir. O texto «Preguntas complementarias · Bloque NN» continua como título da seção, e o resumo «N preguntas de repaso» mostra o que está recolhido.
2. Não vi o site renderizado. Vale olhar o recolhimento de f2b03, f2b04 e f2b05 na prévia.
3. Decisão do gerente: f2b01-23 e f2b05-23 estão no limite e ficaram visíveis; f2b04-8 foi recolhida no limite (7–10 dias só na explicação da 6).
4. Flashcards não tocados (sem Supabase neste runner). Conferir `user_highlights` de `f2b01…f2b05` antes de podar.
