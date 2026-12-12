# Biología · Bloque 01 (Introducción) — revisão editorial · 11/12/2026

**Executor:** Claude 4 (rodada horária) · **Grupo:** B (prosa didática; nenhuma questão alterada)
**Arquivo:** `netlify/functions/materias-privadas/biologia.html` (só o Bloque 01, `#bio01`)

## Fontes
- Cátedra: `UNIDAD II BIOLOGÍA PARTE 1.pptx.pdf` (Lic. Dayssy Franco; Drive `1UkahqQ9kG5ynEwYzGc3ZXjOqD7WJviGF`), slides 3–4: inorgânicos × orgânicos; 75–85 % água, 2–3 % sais; «compuestos orgánicos … lípidos y moléculas de gran tamaño denominadas polímeros (ácidos nucleicos, carbohidratos y proteínas)»; nucleótidos; monosacáridos; 20 aminoácidos.
- Ordem da Unidad I (medidas → níveis → procariota/eucariota): `Resumen P1.pdf` (anotações de aluno, Drive `1chTSTKOYMWz2KYhMg1zVcwQ4ZW2oQeSI`) — confirma a sequência do bloco. Não há slides da Unidad I no Drive.
- Literatura-base (Alberts / Karp): lipídios não são polímeros; procariotas em geral menores; ATP majoritariamente mitocondrial.

## Alterações
| # | Trecho | Antes | Depois | Motivo |
|---|---|---|---|---|
| 1 | «Desde cero» | 2 parágrafos (o 2.º repetia as pílulas do mapa) | 1 parágrafo-lembrete | Programa editorial (Desde cero só como lembrete) |
| 2 | Glossário «organelo» | «la mitocondria fabrica energía» | «produce casi todo el ATP (la energía que usa la célula)» | Precisão (energia não se fabrica) |
| 3 | Item 4 (composição) | — | 1 parágrafo: 3 famílias são polímeros (nucleótidos, monosacáridos, 20 aminoácidos); lipídios não | Conteúdo do slide 4 da cátedra que faltava; ponte para os blocos 03–07 |
| 4 | Nota procariota × eucariota | «…y por eso es mucho más chica» | «…y suele ser bastante más chica» | Relação causal inventada |
| 5 | Nota da composição | 2 frases dizendo «aprendé por función» | 1 frase | Repetição |

## Conferências
- 320 quiz-items antes = depois, conteúdo byte a byte igual (enunciados, opções, explicações); banco intacto.
- `<div>` 2446 = 2446 (equilibrado); `<p>` 1381 = 1381.
- Grifos de alunos (`user_highlights`, só leitura): nenhum no `bio01` → nada afetado. Ids, âncoras e flashcards intactos.
- Fora do escopo (registrado no PLANO): caixa «🎯 DÓNDE CONCENTRAR EL ESTUDIO» com barras de frequência (13 blocos de Biología, 12 matérias) — Biología não tem questão de prova, então as barras não têm base em prova → pergunta a José.

## Revisão por agente separado
Sem P1. 2 P2 aplicados (o parágrafo novo diz «forman polímeros … polisacáridos» em vez de «las familias son polímeros», e recupera «cuatro tipos» de nucleótido e a glucose da cátedra; a frase de transição para o próximo bloco volta para o fim). 3 P3 aplicados (ponto em vez de dois-pontos; «(micrómetros y nanómetros)» de volta no lembrete; redação da nota da composição). Cobertura das 5 questões e 7 flashcards conferida pelo agente: tudo ensinado antes do quiz.

## Achado do Codex (P1, 12/12) — âncoras dos traços da caneta
`rm-tools-v2.js` ancora traços por `seção>índice` (`p,li,h2–h5,table,figure,blockquote`). A 1.ª versão fundia parágrafos e criava um novo → índices deslocados. **Corrigido:** o «Desde cero» e a nota da composição voltam a ter 2 `<p>` cada, e a frase dos polímeros entra **dentro** do parágrafo existente. Conferido por script: o `bio01` tem **67 elementos ancoráveis antes e depois**, cada índice com o mesmo tipo e o mesmo tema (só 3 mudam de redação: índices 3, 30, 35). Contexto: `user_ink_strokes` tem **0 traços** em Biología e a matéria não tem linha em `rm_materia_rollout` (caneta desligada) — nenhum traço real seria afetado, mas a estrutura fica compatível de qualquer forma.
