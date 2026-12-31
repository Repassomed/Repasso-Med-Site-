# Fisiopatología II · Bloque 18 (Tiroides) · Programa Q · 2026-12-31

Arquivo: `fisiopatologia-ii.html` (**não alterado**). Branch: `claude/issue-1684-20261231-0638`.
Lições aplicadas: #1730, #1734, #1735, #1737, #1741, #1742, #1743, #1745.

## Estrutura
- Seção `fp2b18`, 24 questões `b18q01…b18q24` (bloco), com 24 cópias `-bk` em `bancofp2` (não mudam). 25 flashcards, não tocados.
- Introdução conferida contando ids e rótulos: «24 preguntas: 4 … y 20 complementarias». Correta, sem alteração.
- Questões de prova (4):
  - **q21**: causa mais frequente de hipertiroidismo primario = Graves.
  - **q22**: sinal típico do hipertiroidismo = intolerância ao calor e taquicardia.
  - **q23**: exoftalmos de Graves = acúmulo de glucosaminoglucanos na órbita.
  - **q24**: hipotiroidismo primario = doença da própria glândula.
- As 20 restantes levam «Pregunta complementaria» (17 normais e 3 V/F: q18, q19, q20).

## Contagens (antes = depois)
| | Antes | Depois |
|---|---|---|
| Questões (bloco / banco) | 24 / 24 | 24 / 24 |
| Basada en preguntas de examen | 4 | 4 |
| Complementares visíveis | 20 | 20 |
| Em «➕ Más preguntas complementarias» | 0 | 0 |

## Decisão por id (todas: mantida, sem recolher nem reformular)
| id | Decisão | Motivo |
|---|---|---|
| b18q01 | mantida | Ordem do eixo TRH → TSH → T4/T3: a q24 só pede onde está o dano, não a ordem. |
| b18q02 | mantida | Retroalimentação (T4 livre alta → TSH baixa): sem equivalente. |
| b18q03 | mantida | Efeitos da TSH sobre a tiroides: sem equivalente. |
| b18q04–q06 | mantidas | Síntese hormonal (NIS, TPO, MIT/DIT): nenhuma questão de prova toca o folículo. |
| b18q07 | mantida | T4 × T3 e conversão periférica: sem equivalente. |
| b18q08 | mantida | Por que pedir a fração livre: sem equivalente. |
| b18q09 | mantida | Causas de TBG baixa: sem equivalente. |
| b18q10 | mantida | Caso de TSH 12,5 e T4 livre 0,6. A q24 só pede «doença da glândula» e não dá o padrão laboratorial. O distrator «secundario» exige ler a TSH alta, além da prova. |
| b18q11 | mantida | Definição de mixedema: sem equivalente. |
| b18q12 | mantida | Crise de mixedema × tormenta × sepsis: além da prova (#1743). |
| b18q13 | mantida (**limite**) | Mecanismo de Graves: anticorpos que estimulam o receptor da TSH. A q21 só pede Graves como causa mais frequente, e o mecanismo aparece só na explicação da alternativa correta. Os distratores (destruição imune, excesso de iodo, tumor hipofisário) são em parte descartáveis pela q21, mas «anticorpos estimuladores» é o ponto avaliado e a prova não o exige. |
| b18q14 | mantida | A primeira metade (linfócitos T e fibroblastos) toca a q23, mas a segunda (nervo óptico e perda visual) vai além, e os distratores misturam as duas metades. |
| b18q15 | mantida | Caso de tormenta tiroidea: a q22 só cobre os sinais gerais do hipertiroidismo, e o diagnóstico diferencial (sepsis, feocromocitoma, crise de mixedema) é além. |
| b18q16 | mantida | Desencadeantes da tormenta: sem equivalente. |
| b18q17 | mantida | Compressão da veia cava superior por bocio grande: sem equivalente. |
| b18q18 | mantida | V/F «T4 é a mais ativa»: sem equivalente. |
| b18q19 | mantida | V/F hipotiroidismo congénito e desenvolvimento cerebral: sem equivalente. |
| b18q20 | mantida | V/F «oftalmopatía em todos os pacientes»: a q23 cobre a causa, não a prevalência. |

Nenhuma complementar se resolve só com o que as 4 de prova exigem.

## Reformulações
Nenhuma. As conceituais ganhariam caso decorativo ou repetiriam palavras da resposta correta (ex.: «TPO», «fracción libre», «glucosaminoglucanos»). q18, q19 e q20 são V/F, e um caso inverteria a polaridade. q10, q12, q15 e q17 já são caso clínico.

## Conferido por script
- 24 `quiz-item` no bloco (4 de prova + 20 complementares) e 24 `-bk` no banco.
- Nenhum `<details>` no bloco, antes e depois.
- Nenhuma linha do HTML alterada: `git status` limpo.

## Pendências
1. Flashcards não tocados (sem Supabase neste runner). Conferir `user_highlights` de `fp2b18` antes de podar.
2. Não vi o site renderizado.
3. Decisão do gerente: **q13** está no limite. Se preferir recolhê-la por equivalência com a q21, é só trocar o wrapper, com o mesmo id e sem mexer na introdução (ficariam 19 complementares visíveis e 1 recolhida, e a frase do recolhimento precisaria entrar). Mantida visível porque o mecanismo autoimune não é exigido por nenhuma questão de prova (#1743).
