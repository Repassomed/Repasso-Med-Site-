# Fisiopatología II · Bloque 10 (Injuria renal aguda) — revisão editorial

**Data:** 17/12/2026 · Claude 4 (rodada horária) · grupo B
**Arquivo:** `netlify/functions/materias-privadas/fisiopatologia-ii.html` (prosa e 5 SVG de `#fp2b07`, 5 explicações no bloco e no banco, 5 flashcards nas 3 cópias)
**Fonte da cátedra:** `Clase 7 - Injuria renal aguda.pptx` (Chamorro, Drive `19PCInmdnZOUFnuJtRbPQT6Ada9HCcBjC`, 33 slides), texto inteiro e slides **vistos em imagem**. Seis slides (5, 9, 17, 19, 27 e 31) têm tabelas que só existem como imagem; foi nelas que apareceu a maior parte dos achados.
**Literatura aberta:** Manual MSD (lesão renal aguda: critérios KDIGO, índices urinários, indicações de diálise) e PMC3817898 (eosinofiluria na nefrite intersticial). O resto da ampliação (AEIOU, dopamina, fases da NTA, cálcio na rabdomiólise, fibrose sistêmica nefrogênica) é conhecimento de livro-texto, sem abrir a fonte.

## Erros corrigidos
| Trecho | Antes | Agora |
|---|---|---|
| Critérios diagnósticos (prosa, mapa SVG e flashcard) | o terceiro critério era «necesidad de terapia sustitutiva renal» | diurese < 0,5 mL/kg/h por 6 h (slide 5); a diálise coloca o paciente em AKIN 3 ou RIFLE F |
| Diurese por peso | «no es dato de los slides de la cátedra» (3 lugares) | está na tabela AKIN/RIFLE do slide 5 |
| Quando os índices enganam | idosos, IRC prévia, insuficiência suprarrenal e diuréticos dariam «prerrenal» falso | é o contrário: uma prerrenal que **parece intrínseca** (slide 26); a explicação de `b07q14` já dizia isso |
| Urina prerrenal (flashcard) | «pobre en electrolitos, urea y creatinina» × «rica en urea y creatinina» na prosa | pobre em sódio, rica em ureia e creatinina; a prosa explica por que o texto do slide 26 não bate com a tabela do slide 27 |
| SVG das três categorias | a faixa «parénquima dañado» cobria também a posrenal | três faixas; posrenal «sano al inicio» |
| Sedimento | «todo lo que aparece viene del parénquima», e o microscópio «separa las tres categorías» | sangue ou pus sem cilindros podem vir da via; sedimento normal não descarta lesão intrínseca nem separa prerrenal de posrenal |
| `b07q14` | síndrome hepatorrenal e obstrução chamadas de «cuadros intrínsecos» | «sin ser una prerrenal simple» |
| Piso da autorregulação (Codex, P1) | «presión arterial sistólica < 80» como se fosse a pressão de perfusão (prosa, SVG e flashcard) | 80 mm Hg de perfusão, que segue a pressão média; a cifra sistólica da nota do slide 11 (Harrison) fica explicada à parte |
| Anuria | «tres de las seis son emergencias» | todas pedem causa em horas |

## Da cátedra, faltava
Tabela AKIN e RIFLE; os nove índices urinários com os cortes; fórmulas da fração de excreção de sódio e do índice de falha renal (com um exemplo feito para o resumo, identificado como tal); listas de causas prerrenais, intrínsecas e posrenais; mioglobina, hemoglobina e ácido úrico como nefrotoxinas endógenas; fórmula e valor normal do hiato aniónico.

## Enxugado
«Desde cero» 3 → 1; a definição aparecia cinco vezes; mapa, notas e frases de memorização repetidas. Prosa de ~6700 para ~4900 palavras, mesmo com as tabelas novas. As caixas deste bloco deixam de usar a classe que mostra o selo «CAE EN EXAMEN».

## Antes / depois (G0 §13)
1. **Mecanismo · feedback tubuloglomerular na NTA:** eram sete parágrafos curtos; agora três itens (tapa, retrodifunde, sensor contra) e a caixa com os dois sentidos. Conservados: cilindros, basal desnuda, mais NaCl na mácula densa, constrição aferente.
2. **Comparação · índices urinários:** só se dizia «bajo/alto»; agora a tabela da cátedra com números, as fórmulas e um cálculo resolvido.
3. **Quando os índices enganam:** lista única e invertida; agora dois sentidos separados, com o motivo.

## Conferências
- 854 quiz-items: enunciados, opções e gabaritos iguais. Explicações mudadas em `b07q01`, `04`, `05`, `14`, `18` e nas cópias `-bk`, idênticas. 20 perguntas declaradas = 20.
- 2238 flashcards com as mesmas frentes; 5 versos alterados nas 3 cópias. 958 ids e todas as imagens iguais. Nada muda antes do bloco.
- Tags balanceadas; 390 e 1000 px sem rolagem lateral da página.
- Supabase (só leitura): 0 grifos, 0 notas e 0 traços em `fp2b07`.
- Agente separado: 1 P1 (faixa do SVG) e 5 P2 aplicados; P3 aplicados, menos um que não procedia (o `alt` da figura 3 já diz «seis»).

## Não alterado / pendente
- O selo «CAE EN EXAMEN» vem do CSS e continua em 33 caixas de outros blocos desta matéria: precisa de decisão de José, porque vale para todo o site.
- `Prova Final_251211_180649.pdf` (Drive `1JFHZwmcgtBNV3k_tjUpkH9KVD4VAKBNn`): tem 10 itens deste tema, com comentários em português que citam «os slides». Parece simulado; nada foi incorporado até José dizer se é prova real.
