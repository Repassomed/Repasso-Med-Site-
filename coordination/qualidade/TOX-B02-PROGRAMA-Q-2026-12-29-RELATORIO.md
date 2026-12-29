# Toxicología · Bloque 02 · Programa Q — 29/12/2026

Runner `@claude` · issue #1684 · arquivo único: `.../materias-privadas/toxicologia.html` (bloco `toxb02` + banco `bancotox`, bloco 02).
Modelo: as 10 questões «Basada en preguntas de examen» (q-b02q20–q28 e q-b02q01). Regras: PLANO §5-A (G4), 8-A e a lição da #1728: o contexto novo **não repete palavras da alternativa correta** e **não é decorativo** (o caso tem de exigir o raciocínio).

## Contagens antes → depois

| | Antes | Depois |
|---|---|---|
| Questões do bloco 02 (bloco / banco) | 28 / 28 | 28 / 28 |
| «de examen» | 10 | 10 (intactas) |
| Complementares visíveis no bloco | 15 | 14 |
| Em «➕ Más preguntas complementarias» | 3 (q03, q05, q09, de rodada anterior) | 4 (+ q06) |
| Introdução | «dieciocho complementarias» | idem + «cuatro … recogidas al final» |
| `id=` (803), quiz-item (732), checkTF (144), flashcards (1416), `<div>` abertos/fechados | — | idênticos (script) |

## Cada id

| id | Decisão | Antes → depois | Motivo / resposta |
|---|---|---|---|
| q-b02q20–q28, q01 | mantido | sem alteração | questões de prova |
| q-b02q03, q05, q09 | mantido (já recolhido) | sem alteração | repetem q25, q23 e q20 |
| q-b02q06 | **recolhido** | fundamento do decúbito lateral esquerdo | repete q21 (posição): a explicação da q21 e o resumo já ensinam curvatura maior/píloro. Bloco: movido para o recolhimento; banco: igual |
| q-b02q07 | reformulado | «volume por ciclo no adulto…» → adulto de 70 kg, lúcido, via aérea protegida, 40 min após ingestão de alta toxicidade | resposta b) (250–300 ml, ≤ 5 ml/kg) igual; o enunciado não traz os números da resposta |
| q-b02q08 | reformulado | «utilidade além das 2 h… até 12 h» → paciente lúcido que chega 6 h depois | resposta a) (concreciones/anticolinérgicos) igual; sai o dado «2 h/12 h» que ditava o raciocínio |
| q-b02q12 | reformulado | «Los organofosforados producen su efecto porque:» → fumigador com miosis, sialorrea, broncorrea, bradicardia e fasciculações | resposta d) (inibe colinesterase) igual; o caso exige ligar a síndrome ao mecanismo, sem citar «colinesterasa» nem «acetilcolina» |
| q-b02q15 (V/F) | reformulado | princípio II antes do suporte → paciente sonolento e hipotenso, médico lava primeiro e estabiliza depois | FALSO igual |
| q-b02q02, q17, q18 | mantido | já em caso clínico | — |
| q-b02q04, q10, q11, q13, q14, q16, q19 | mantido | afirmações conceituais com ponto próprio; qualquer contexto novo seria decorativo ou repetiria palavras da resposta (ex.: q13 «agua… años», q19 polaridade V) | decisão deliberada pela lição da #1728 |

Alternativas, letras, explicações e ids: sem mudança em nenhuma das 28. Só enunciado de 4 questões, nas duas cópias (bloco e banco). Nenhum gabarito inventado ou alterado.

## Resumo e flashcards

- **Resumo:** já cobre posição, 250–300 ml e 5 ml/kg, efeitos indesejados da ipecacuana, 15 min de lavado ocular, exceção do sódio/fósforo/CaO e fosfina. Nada a acrescentar sem inflar (G0).
- **Flashcards:** não alterados. Sem acesso ao Supabase neste runner (grupos/notas de `toxb02` não conferidos).

## Pendências

1. Conferir `user_highlights` do `toxb02` antes de podar flashcards.
2. Não vi o site renderizado; olhar o recolhimento do bloco 02 na prévia.
3. Revisar na prévia se «Ese orden es el correcto» (q15) lê bem como V/F.
