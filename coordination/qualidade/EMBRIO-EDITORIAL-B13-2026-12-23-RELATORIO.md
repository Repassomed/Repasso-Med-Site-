# Embriología · Bloque 13 (de la novena semana al nacimiento) — revisão editorial

**Data:** 23/12/2026 · Claude 4 (rodada horária 04:55) · grupo B (prosa médica)
**Arquivo:** `netlify/functions/materias-privadas/embriologia.html` (só a seção `#emb13`, + 1 explicação e 1 flashcard repetidos no banco/mazo)
**Fontes:** resumo da cátedra (`Resumo P2 Embriologia .pdf`, Drive `18yDAhdNb9WcjuPhvh5ZaeX8XAw0v0Mm5`: 6.º mês «le cuesta mucho sobrevivir», 7.º mês ≈ 90 %) + literatura (Langman, *Embriología médica*, cap. «Período fetal»; Moore, *The Developing Human*; ACOG — definição de termo 37+0 a 41+6).

## Achados e decisões

| # | Trecho | Problema | Decisão |
|---|---|---|---|
| 1 | Tabela, 3.º mês: «La cabeza pasa de ser ½ del cuerpo a ⅓» | Langman: ½ do CRL no início do 3.º mês, ≈ ⅓ no início do **5.º** mês, ¼ ao nascer. A frase punha ⅓ no 3.º mês | Corrigido com a progressão ½ → ⅓ (5.º mês) → ¼ |
| 2 | Tabela, 6.º mês + key-box: «Viabilidad ≈ semana 24» | A tabela conta semanas **desde a fecundação**; o Ejemplo 4 diz que 24 semanas **gestacionais** (= 22 reais) já é o limite → dois relógios misturados | Cabeçalho da tabela diz «semanas desde la fecundación»; limite descrito como ≈ 22–24 semanas de idade **gestacional** (literatura, cuidados intensivos), cátedra citada primeiro. O Ejemplo 4 (grifado por aluno) fica igual e agora é coerente |
| 3 | «Pretérmino < 37; postérmino > 42»; explicação da questão «A término: 37–42» (bloco + banco); flashcard «<37 · 37–42 · >42» (bloco + mazo) | Faixa 37–42 ambígua e contradiz a nota da figura (37+0 a 41+6; ≥ 42+0) | Alinhado em todas as cópias: 37+0 a 41+6; postérmino ≥ 42+0. Gabarito igual |
| 4 | «FUM = fecundación + 2 semanas. **Siempre** 14 días» | Falso para ciclo irregular (a própria nota da figura avisa) | «≈ 14 días si el ciclo es regular, de 28 días» |
| 5 | «Desde cero» com 2 parágrafos | Programa editorial: só lembrete | 2 → 1 parágrafo |
| 6 | Tabela com classe `em-simple` | O selo «En cristiano» cobre o cabeçalho | Classe retirada (como na #1440) |
| 7 | Meta-linguagem: «Los números que hay que saber», «la frase que hay que llevarse», «confundirlos es el error clásico», «leé el pie con atención porque es el matiz conceptual del bloque» | Estratégia/meta-linguagem | Reescrito neutro |

## Preservado
- **Grifo de aluno** no `emb13` (Supabase, só leitura): cobre toda a caixa «Ejemplos resueltos» → caixa e o post-it anterior (prefixo do grifo) **intocados**. 0 traços de caneta no `emb13`.
- Questões: 222 quiz-items; enunciados, alternativas e gabaritos byte a byte iguais (só 1 explicação mudou, nas 2 cópias). 298 flashcards (1 verso ajustado nas 2 cópias).
- Revisor separado: 0 P1; P2-a («término» × duração média), P2-b (flashcard da viabilidade, 2 cópias), P3-a e P3-d aplicados; P3-b e P3-c (fórmula FUM; «~semana 24» do surfactante) ficam como opcionais.
- Pendente, não feito: «~200 g/semana» no 9.º mês (literatura varia; não alterado).
