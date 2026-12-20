# Fisiopatología II · Prova final (11/12/2025) · Lote 4 — Bloque 4 (equilibrio ácido-base)

**Data:** 20/12/2026 · **Executor:** Claude 5 · **Lei:** MANUTENCAO-DIDATICA 8-A
**Fonte:** `Prova Final_251211_180649.pdf` (Drive Repasso med, `1JFHZwmcgtBNV3k_tjUpkH9KVD4VAKBNn`), Bloque 4, verdadeiro/falso 11, 12, 14, 15, 16, 17, 19, 20 (8 itens; a numeração da prova pula 13 e 18). Prova real confirmada por Gabriel (card de 20/12 02:06 UTC).
**Destino:** `fisiopatologia-ii.html` · `fp2b15` (Equilibrio ácido-base) + banco (Bloque 15, `-bk`).

## Auditoria por item

| Prova | Afirmação | Gabarito | Classificação | Decisão | Destino |
|---|---|---|---|---|---|
| 11 | Acidose metabólica por insuficiência renal | V | Nova | Inserida | `b15q13` |
| 12 | Acidose respiratória aguda: pH cai pelo CO₂ | V | Duplicata semântica de `b15q10` e `b15q03` | Não entra | — |
| 14 | Acidose metabólica «siempre» com hiperventilação compensatória | V | Nova | **Reconstruída sem «siempre»** (a compensação pode faltar num trastorno misto); objetivo avaliativo mantido. | `b15q14` |
| 15 | Compensação renal imediata na acidose respiratória crônica | F | Nova | Inserida | `b15q15` |
| 16 | Alcalose respiratória por hiperventilação | V | Duplicata semântica de `b15q04` e `b15q09` | Não entra | — |
| 17 | Na alcalose metabólica o rim aumenta a reabsorção de HCO₃⁻ | F | Nova | **Reconstruída** como «un riñón sano y con volumen normal…»: na alcalose mantida (depleção de volume, hipocloremia, hipoK, aldosterona) o rim de fato segue reabsorvendo HCO₃⁻; a versão literal ficaria cientificamente ambígua. | `b15q16` |
| 19 | Compensação renal da alcalose respiratória crônica = reter HCO₃⁻ | F | Nova | Inserida | `b15q17` |
| 20 | Vômito persistente → alcalose metabólica | V | Nova | Inserida | `b15q18` |

**Resumo:** 8 itens → 6 novos «Verdadero o falso · basada en examen» (rótulo já usado na matéria), 2 duplicatas não inseridas.

## Cobertura (8-A.2)
O bloco não ensinava compensação nem a alcalose do vômito. Novo `analysis-card` «La compensación: el otro sistema corrige, a su ritmo» antes das perguntas (literatura): pulmão compensa rápido os metabólicos (Kussmaul; hipoventilação), rim compensa lento (3–5 dias) os respiratórios, direção da compensação, compensação incompleta → pensar em trastorno misto, e por que a alcalose do vômito se mantém. Só adição.

## Contagens
- Bloco 15: «18 preguntas: 7 basadas … y 11 complementarias». Banco Bloque 15 → 17 (a cópia de `b15q12` fica na seção «añadidas»).
- Stats: 454 preguntas, 393 de opción múltiple, 55 de verdadero o falso, 6 de completar, 56 basadas en exámenes. `quiz-item` 896 → 908.

## Revisão independente (agente revisor, 20/12)
Sem P1; gabaritos (`checkTF`), cópias, contagens e HTML conferidos; duplicatas e reconstruções aprovadas. Aplicados: direção da compensação explicada sem conflitar com a regra MIRO; «ya establecida» no raciocínio de `b15q14`; «casi nunca lo normaliza del todo»; «excreta menos hidrogeniones» em `b15q17`.

## Pendências
- Resto da prova (diabetes insípida, tireoide, suprarrenal, DM1/DM2 e meningite) em lotes próximos; a DI ainda não tem perguntas no site e precisa de checagem de cobertura em `fp2b10`.

## Revisão do Codex (#1398)
Achado P1 aceito: o raciocínio de `b15q15` deduzia cronicidade só de HCO₃⁻ e PCO₂ altos. Corrigido no bloco e no banco: a distinção aguda/crônica é pela **magnitude** da subida do HCO₃⁻ (~1 mEq/L por 10 mmHg na aguda; ~3,5–4 na crônica, literatura), com alerta para alcalose metabólica associada. O quadro de compensação recebeu a mesma ressalva.
