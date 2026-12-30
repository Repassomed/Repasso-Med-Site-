# Fisiopatología II · Bloque 04 (Páncreas, `fp2b04`) · Programa Q · 30/12/2026

Só `fisiopatologia-ii.html` e este relatório. Ids `b04q01…b04q31` (31 questões), cópias `b04qNN-bk` no `bancofp2` (não mudam: o banco não recolhe). O bloco aparece como «bloque 04» nos flashcards.

Questões de prova: **q29** (evento inicial da pancreatitis aguda: ativação intrapancreática de proenzimas/tripsina) e **q31** (fator exógeno: alcohol). q27 e q28 são «material de la cátedra», não «Basada en preguntas de examen».

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões (bloco / banco) | 31 / 31 | 31 / 31 |
| Basada en preguntas de examen | 2 | 2, intactas |
| Complementares visíveis | 29 | 27 |
| Em «➕ Más preguntas complementarias» | 0 | 2 |

## Decisão por id
**Recolhidas (mesmo id, texto idêntico):**
- **b04q17** (por que o páncreas secreta enzimas inativas): quem sabe, pela q29, que a doença é a ativação inapropriada das proenzimas resolve «evitar a autodigestão»; os distratores (pH alcalino, bilis, ácido gástrico) não testam nada a mais.
- **b04q02** (as duas causas de ~80 %: via biliar e alcohol): nenhum distrator contém alcohol; quem sabe pela q31 que o álcool é fator exógeno a resolve. A cifra de 35–60 % e a razão por sexo só estão na explicação (#1735).

**Mantidas visíveis (todas as demais), com o motivo:**
- q01: «NO protege» exige saber que o pH intraluminal é alcalino, além da q29.
- q03, q21: lipase e necrose grasa precoce; q04, q20: calcio e tripsina; q05: tripsina e cascadas; q09: hipocalcemia; q19: três mecanismos da cátedra. Nenhuma tem equivalente na prova.
- q06–q08, q10, q11, q18, q22, q24: formas morfológicas, signos, enzimas, critérios, seudoquiste, gravidade: sem equivalente.
- q12 (causa mais comum de crónica: alcohol): o distrator d (litiasis biliar) pega quem sabe só a pancreatitis aguda da q31.
- q13–q16, q23, q25, q26, q30: pancreatitis crónica, diabetes, esteatorrea, caso clínico: sem equivalente.
- q27, q28: material da cátedra, não de prova.

**Reformulações: nenhuma.** Muitas já são caso; as conceituais ganhariam contexto decorativo ou com palavras da resposta certa; as V/F (q05, q15, q23) em caso inverteriam a polaridade.

## Introdução
Acrescentada: «Dos de las complementarias, que repasan puntos ya cubiertos, están recogidas al final del bloque, en «Más preguntas complementarias».» (2 + 29 = 31 confere.)

## Conferido por script
- Lista de `id=` idêntica; 1278 `quiz-item` iguais; nº de linhas do arquivo igual (3838); `<div>` abertos = fechados; `<details>` 4 = 4 (+1).
- Os itens movidos são idênticos aos originais; alternativas, letras, explicações, gabaritos, flashcards e `-bk`: 0 mudanças.
- Mesma estrutura dos B01–B03: `<details>` antes do `</div><h3>🎴 Flashcards del bloque 04</h3>`. O clique usa `normalizeOne` em `assets/app-core.js` por `.quiz-item`, sem depender de posição. Não testei em navegador.

## Pendências
1. Flashcards não tocados (sem Supabase): conferir `user_highlights` de `fp2b04` antes de podar.
2. Não vi o site renderizado.
3. Decisão do gerente: q12 está no limite; mantida visível pelo distrator «litiasis biliar».
