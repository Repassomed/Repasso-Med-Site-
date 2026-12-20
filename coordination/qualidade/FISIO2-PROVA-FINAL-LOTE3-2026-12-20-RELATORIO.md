# Fisiopatología II · Prova final (11/12/2025) · Lote 3 — Bloque 3 (potasio y sodio)

**Data:** 20/12/2026 · **Executor:** Claude 5 · **Lei:** MANUTENCAO-DIDATICA 8-A
**Fonte:** `Prova Final_251211_180649.pdf` (Drive Repasso med, `1JFHZwmcgtBNV3k_tjUpkH9KVD4VAKBNn`), Bloque 3: potássio 33–36 e sódio 11–14 (8 questões). Prova real confirmada por Gabriel (card de 20/12 02:06 UTC).
**Destino:** `fisiopatologia-ii.html` · `fp2b10` (Metabolismo hidrosalino y sodio) e `fp2b11` (Alteraciones del potasio) + banco (Bloque 13 e 14, `-bk`).

## Auditoria por questão

| Prova | Tema | Classificação | Decisão | Destino |
|---|---|---|---|---|
| K 33 | Faixa normal de K⁺ | Nova | Inserida; distratores reconstruídos com faixas próximas. | `b11q21` |
| K 34 | Perdas GI como causa de hipoK | Relacionada mas distinta de `b11q07` (causa *mais* frequente = renal) | Inserida; distratores absurdos da prova trocados por três causas de **hiper**K (IRA, acidose, hipoaldosteronismo); nenhuma alternativa de perda renal, para não competir com `b11q07`. | `b11q22` |
| K 35 | HiperK grave → arritmia/paro | Nova | Inserida; distratores = complicações da **hipo**K que o resumo ensina. | `b11q23` |
| K 36 | ECG inicial da hiperK = T picudas | Duplicata semântica de `b11q16` (limiares de T picuda e QRS) e `b11q11` | Não entra; `b11q16` é mais profunda. | — |
| Na 11 | Faixa normal de Na⁺ | Nova | Inserida com as alternativas da prova. | `b10q22` |
| Na 12 | Euvolêmica mais frequente = SIADH | Nova | Inserida; distratores reconstruídos para cobrar a classificação (tiazidas, vômitos/diarreia, IC). | `b10q23` |
| Na 13 | Mecanismo da hiponatremia hipovolêmica | Relacionada mas distinta de `b10q09` (que cobra o sódio urinário para localizar a perda) | Inserida; distratores = as outras formas da tabela da cátedra. | `b10q24` |
| Na 14 | Hipernatremia = déficit de água livre | Duplicata semântica de `b10q19` e `b10q12` | Não entra. | — |

**Resumo:** 8 da prova → 6 novas «Basada en preguntas de examen»; 2 duplicatas não inseridas. Nenhuma reformulação de questão existente.

## Cobertura (8-A.2)
O resumo já ensinava tudo, exceto que a SIADH é a causa euvolêmica **mais frequente** (a tabela só a lista). Foi acrescentado um `analysis-card` curto «La euvolémica más frecuente» antes das perguntas de `fp2b10` (literatura). Só adição.

## Gabaritos e contagens
- Letras corretas: b, c, a (sódio); b, d, a (potássio).
- Bloco 10: «24 preguntas: 3 basadas … y 21 complementarias»; bloco 11: «23: 3 … y 20». Banco Bloque 13 → 24, Bloque 14 → 23; stats 448 / 393 / 50 basadas en exámenes; `quiz-item` 884 → 896.
- Guard local: HTML equilibrado, corpo e banco espelhados (448 = 448), sem gabarito alterado.

## Pendências
- Lote 4 (ácido-base) da mesma prova.

## Revisão independente (agente revisor, 20/12)
Sem P1; gabaritos, letras, cópias `-bk` e contagens conferidas; descartes (K 36, Na 14) confirmados. Aplicados:
- P2 `b10q24`: a alternativa correta deixou de ser a única longa e com exemplos; o distrator de hipernatremia virou «osmolalidad normal o alta» (impostora, ensinada no bloco).
- P2 `b11q22`: explicação alinhada ao resumo (vômitos = perda extrarrenal com potássio urinário alto por alcalose e hiperaldosteronismo).
- P3 `b10q23`: tiazidas trocadas por déficit de glicocorticoides (euvolêmica, mas menos frequente), para não repetir as alternativas de `b10q09`.
- P3 `b11q23`: «Rabdomiólisis».
