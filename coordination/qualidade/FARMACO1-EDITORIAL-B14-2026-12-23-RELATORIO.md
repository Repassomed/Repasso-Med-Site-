# Farmacología I · Bloque 14 (Antibióticos · Penicilinas) — revisão editorial · 23/12/2026

**Executor:** Claude 4 (rodada horária) · **Arquivo:** `farmacologia.html`, seção `#penicilinas` (+ 1 flashcard no mazo geral) · **Grupo B** (ensino novo).

## Fonte
Literatura-base (Katzung; Goodman & Gilman). **Não há aula da cátedra de antibióticos no Drive** (busca por «penicilina/antibiótico/betalactámico»). Do material da cátedra (`Compilado de Farmacología I`, Drive `1KvPNQnC0NaqjFVmoTk1aOacgfYpLmZD-`) só entram dois dados da farmacocinética: secreção tubular ativa + probenecid e a BHE que só deixa passar a penicilina com as meninges inflamadas.

## O que mudou (fonte → bloco → decisão → destino)
| Achado | Decisão |
|---|---|
| β-lactamase/inibidores explicados 5× (margem, tabela do «Desde cero», key-box exam, key-box danger, legenda) e alergia cruzada 3× | Uma tabela de resistência na prosa (com a 4.ª linha, eflujo, coerente com a figura 2); key-box exam fora; key-box danger só para a alergia |
| «Desde cero» com o mecanismo e a tabela de resistência (não era lembrete) + parágrafo que repetia o lead | Card só com o lembrete da pared (gram+ × gram−, porinas, toxicidade seletiva); mecanismo na prosa |
| **Lacunas 8-A.2:** ampicilina IM/IV, penicilina G procaína só IM, espectro gram+ — só em flashcard/«Fármacos clave», depois do quiz | Tabela «Las cuatro familias» (vias, depósitos, espectro) antes do quiz |
| Bactericida × bacteriostático como regra absoluta | Frase: depende de concentração/germe (macrólido em dose alta; SMX + TMP); β-lactámicos só matam bactéria em crescimento |
| Farmacocinética | Cátedra (secreção tubular, probenecid, BHE) + literatura (vida media curta, ajuste renal salvo nafcilina (biliar) e oxacilina (em geral sem ajuste) — P1 do Codex aplicado) |
| Alergia | Reação inmediata IgE, cruzada baixa por R1, exantema na mononucleose, outros adversos (diarreia, convulsões em dose alta/IR), depósitos nunca IV |
| Figura 3 (familias) dentro da `quiz-section` | Movida para antes do quiz (fim do passo das penicilinas) |
| Meta-linguagem «Siguen el enfoque de la materia…» | Fora |
| Flashcard «Penicilinas de depósito: niveles por días» (benzatínica dura semanas) | «alrededor de un día (procaína) o semanas (benzatínica)» — 2 cópias (bloco + mazo) |

## Verificações
- 141 quiz-items byte a byte iguais à `main` (nenhuma questão alterada; a matéria não tem banco geral).
- 456 flashcards (mesmo número); 1 ajustado nas 2 cópias.
- Fora da seção, a única mudança é a cópia desse flashcard no mazo; seção com `<div>` 71/71, `<figure>` 3/3, `<table>` 3/3; Guard local sem falha.
- Cobertura 8-A.2: as 9 questões do bloco ensinadas antes do quiz (conferido pelo revisor).
- Supabase (só leitura): 0 grifos e 0 traços de caneta em `farmacologia` fora de pk/pd/sna.
- Revisor separado: **0 P1**; 3 P2 + 5 P3 aplicados (P3 «exantema 2×» encurtado no key-box). Fora do diff, não mexido: flashcard «Tiempo vs concentración» põe quinolonas só em pico (literatura: AUC/CIM e pico/CIM).
