# Fisiopatología II · prova final · lote 12 · Encefalitis (Bloque 22)

**Data:** 22/12/2026 · **Executor:** Claude 5 (temporário) · **Fonte:** `Prova Final_251211` (texto em `/mnt/project-files/coordenacao/fontes/fisio2_provafinal.txt`, seção «Encefalitis», 50 itens, **sem folha de respostas**). Prova real confirmada por Gabriel (20/12). Blocos novos de sistema nervoso em Fisio II: decisão delegada ao gerente e #1412 mesclada (22/12).

## Cobertura (8-A.2)
A cátedra não tem slide de encefalite. O **Bloque 22** novo ensina antes de cobrar, pela literatura (Harrison, Robbins y Cotran, Adams y Victor), com nota visível ao aluno: (1) vias de entrada — hematógena e neural, MHC-I baixo; (2) mecanismos de dano — CD8+, interferões tipo I, manguitos perivasculares, excitotoxicidade, junções estreitas, edemas, necrose hemorrágica, herniação transtentorial; (3) quadro vírus por vírus (HSV-1, VZV, CMV, enterovírus, Nilo Ocidental, encefalite japonesa, raiva, JC, sarampo/PEES, VIH, influenza); (4) sintomas por região, LCR (remete ao B21), aciclovir; (5) anti-NMDA e ADEM. Cada questão cobra um ponto ensinado no bloco.

## Auditoria de duplicatas (8-A.1)
- **Fundidas entre si (uma questão):** 2+39 (HSV via trigémino/axón sensitivo); 8+48 (Nilo Ocidental, asta anterior); 11+27 (necrose hemorrágica); 22+33 (glutamato → NMDA → Ca²⁺); 35+49 (persistência por mutação); 46+13 (PIC → herniação); 6+24+47 (anticorpos contra receptor sináptico/NMDA); 1+41 (invasão direta; a encefalite japonesa fica ensinada na tabela); 37+44 (límbico/crises focais temporais).
- **Duplicatas do Bloque 21 (não inseridas):** 4, 9 e 38 (edema vasogénico/citotóxico = `b21q10`); 5 (febre por PGE2 = pergunta da febre do B21); 12 e 26 (alteração da consciência por edema e redes = pergunta do estado mental do B21); 19 (proteínas por permeabilidade = pergunta das proteínas do B21); 34 (LCR linfocitário com glicose normal = `b21q25`); 50 (lactato = pergunta do lactato do B21, e no encefalite viral o lactato costuma ser normal).
- **Pendentes (não inseridas):** 7 (linfocitose no LCR: nenhuma alternativa é a melhor resposta pela literatura — a causa são quimiocinas induzidas por interferão que atraem linfócitos; «falta de quimiotaxia neutrofílica» e «interferões» ficam ambas defensáveis); 32 (hiperexcitabilidade da raiva por «bloqueio da inibição GABAérgica»: mecanismo não estabelecido na literatura-base).

## Itens → ids (sem gabarito na prova: resposta pela ciência)
| Item(ns) da prova | id | letra |
|---|---|---|
| 1 (y 41) | `b22q01` | d |
| 2 y 39 | `b22q02` | a |
| 18 | `b22q03` | a |
| 29 | `b22q04` | c |
| 45 | `b22q05` | c |
| 25 | `b22q06` | a |
| 3 | `b22q07` | c |
| 15 | `b22q08` | d |
| 43 | `b22q09` | b |
| 33 y 22 | `b22q10` | c |
| 14 | `b22q11` | a |
| 10 | `b22q12` | a |
| 11 y 27 | `b22q13` | b |
| 46 y 13 | `b22q14` | b |
| 36 | `b22q15` | c |
| 21 | `b22q16` | d |
| 23 | `b22q17` | d |
| 8 y 48 | `b22q18` | a |
| 16 | `b22q19` | d |
| 35 y 49 | `b22q20` | b |
| 42 | `b22q21` | c |
| 31 | `b22q22` | d |
| 37 (y 44) | `b22q23` | a |
| 40 | `b22q24` | c |
| 30 | `b22q25` | b |
| 28 | `b22q26` | b |
| 20 | `b22q27` | d |
| 6 (y 24, 47) | `b22q28` | b |
| 17 | `b22q29` | c |

Ids no banco: o mesmo id com sufixo `-bk`, conteúdo idêntico.

## Contagens
- Questões novas: **29** «Basada en preguntas de examen» (bloco 29 = banco 29).
- Banco: 543 → **572** preguntas; 482 → **511** de opção múltipla; 145 → **174** de exame; 21 → **22 blocos**.
- Flashcards: **14** novas no bloco e nas duas grades de `revisaofp2` (Mazo completo e Ruleta rusa): 762 → **776**.
- Gabarito: a 7 · b 7 · c 8 · d 7; nenhuma sequência de 3 iguais; nenhum grupo alinhado de 4 é permutação; a correta nunca é estritamente a mais longa.
- `rm-materia-sistema.js`: `fp2b22: 22` em `FP2_NUM` e `22: 1` em `FP2_SEMVIG` (logotipo).

## Revisor
Agente revisor independente (22/12): **0 P1, 1 P2, 7 P3** — veredito «corrigir o P2 e aprovar». Todos aplicados:
- **P2** `b22q24`: distrator dizia «hipotermia por falla del hipotálamo **anterior**» (o anterior dá hipertermia) → «hipotálamo **posterior**».
- **P3** pista de comprimento (a correta era a 2.ª mais longa em 62 %): 8 questões reequilibradas; agora a correta é 1.ª (empatada) em poucas, 2.ª em ~40 %, 4.ª (mais curta) em ~38 %; nunca estritamente a mais longa.
- **P3** `b22q02`: distrator inflado encurtado. `b22q16`: correta deixa de ecoar «citomegálicas» («Célula agrandada con inclusión intranuclear y halo claro»). `b22q11`: «Exceso de excitación por glutamato», com a diferença entre crise e excitotoxicidade na explicação. Tabela do VZV: «infecta la pared, incluido el endotelio». Comentário do JS: 15–22.
- Duplicatas, fusões, descartes contra o B21 e pendentes 7 e 32: **o revisor concorda com todos**. Ciência das outras 28: sem problema.

## Pendências
- Itens 7 e 32 (acima). Próximo: ACV hemorrágico/isquémico (Bloque 23), com a folha de respostas da prova.
