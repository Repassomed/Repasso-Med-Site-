# Ortopedia · Bloque 02 (`otb02`) · Programa Q · 31/12/2026

**Executor:** Claude (runner `@claude`) · **Arquivo:** `ortopedia.html` (linhas ~1346–2417) · **Banco `bancoorto` e flashcards `bancofcorto`:** não tocados.

## Contagem por id
- 17 quiz-items, ids únicos. **1 de prova:** q-orto438 (DOMS, caso). **16 complementares:** q-orto17–32.
- Introdução («17 preguntas… 16 complementarias y 1 basada en preguntas de examen») confere. Pela convenção de Ortopedia, a contagem total não muda.
- Antes não havia `rm-mas-complementarias` no otb02 (ORTO-ENXUGAR-COMPLEMENTARES: bloco não elegível, < 10 de prova). Nenhuma decisão anterior foi desfeita.

## Decisão por complementar
| id | Ponto | Prova | Decisão |
|---|---|---|---|
| q-orto25 | DOMS: 24–48 h, esforço não habitual, some em 5–7 dias sem tratamento | q438 | **Recolhida.** Os distratores (impacto direto/contusão, durante o exercício/calambre, equimosis e defeito palpável/distensão) são os mesmos papéis que as alternativas a, b e c da q438 já pedem para descartar. O «5–7 dias» só está na alternativa correta e na explicação, então o aluno resolve sem ele (#1735, e lição do #1766) |
| q-orto22 | calambres: fatores e tratamento imediato | q438 (calambre só como distrator) | Visível. A q438 não pede os fatores (deshidratación, posición acortada); estes aparecem na alternativa correta da q22 e a distinguem |
| q-orto23 | caso: distensión grado II | q438 (grado II só como distrator) | Visível. Exige distinguir grau I, II e III, o que a q438 não pede |
| q-orto24 | desinserción | — | Sem equivalente |
| q-orto17, 18, 19, 20, 21, 26, 27, 28, 29, 30, 31, 32 | regeneração/fibrose, direta × indireta, laceração, contusão, hernia muscular, tendão, tendinosis | — | Sem equivalente na prova; visíveis |

**Recolhidas: 1 (q-orto25). Reformuladas: 0.** Um caso novo seria decorativo ou repetiria palavras da resposta correta; as V/F (q29–q32) inverteriam a polaridade.

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 17 | 17 |
| Basada en preguntas de examen | 1 | 1 (intacta) |
| Complementares visíveis | 16 | 15 |
| Em «➕ Más preguntas complementarias» | 0 | 1 |

## Conferências (script)
- Lista de `id=` do arquivo idêntica; 968 quiz-items e 328 `checkTF(` antes e depois.
- `<div>` e `</div>` equilibrados (+1/+1 pelo novo wrapper); `<details>` 10 → 11 (o novo), todos fechados.
- O quiz-item da q-orto25 foi movido inteiro, texto idêntico (alternativas, letra c, explicação, `rmc-trap`). O `<details>` fica antes do `</div>` que fecha o quiz e do `<h3>🎴 Flashcards del bloque 02`.
- O clique usa handlers inline (`toggleAnswer`) por item, sem depender de posição. Não testei em navegador.

## Pendências
1. Flashcards não tocados. Antes de podar, conferir `user_highlights` de `otb02` no Supabase (este runner não tem acesso).
2. Não vi o site renderizado.
3. Decisão sua: q-orto22 está no limite (o calambre aparece como distrator da q438). Mantive visível.
