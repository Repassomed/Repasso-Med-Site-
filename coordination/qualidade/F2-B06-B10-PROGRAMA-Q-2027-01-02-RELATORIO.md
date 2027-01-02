# Farmacología II · Programa Q · Lote 2 (f2b06–f2b10)

- Data: 02/01/2027 · Base: `main` (ac17b0f, #1810) · Issue #1684. O lote 1 (#1811) ainda não está na `main`; os dois lotes mexem em blocos diferentes do mesmo arquivo e não se sobrepõem.
- Arquivo: `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/farmacologia-ii.html`
- Fora do escopo, não tocados: `f2b00`, `f2b15` (banco), flashcards, introduções, gabaritos, grifos.
- Blocos conferidos **pelo `id` da seção**, não pela ordem no arquivo. Atenção: o título «Bloque NN» dentro da seção não bate com o id em dois casos. A seção `id="f2b07"` (corticoides, linha ~7354) vem antes e traz o título «Bloque 06»; a seção `id="f2b06"` (AINE, linha ~8676) vem depois e traz «Bloque 07». Segui o id, como pedido. O texto «Preguntas … · Bloque NN» é título da seção e não foi alterado.
- Os itens não têm `id=`: as questões abaixo são citadas pela ordem dentro do quiz do bloco (1 = primeira). Questões de prova = etiquetas «Basada en preguntas de examen» (com «· completar»/«· desarrollo») e «Verdadero o falso · basada en examen».

## Contagens

| Seção (id) | Assunto | Questões | De prova | Complementares | Visíveis antes → depois | Recolhidas |
|---|---|---|---|---|---|---|
| f2b06 | AINE | 11 | 4 | 7 | 7 → 7 | 0 |
| f2b07 | Corticoides | 27 | 21 | 6 | 6 → 4 | 2 |
| f2b08 | Asma/EPOC | 39 | 31 | 8 | 8 → 5 | 3 |
| f2b09 | Gastro (antiulcerosos) | 29 | 22 | 7 | 7 → 5 | 2 |
| f2b10 | Tireoide | 13 | 9 | 4 | 4 → 3 | 1 |
| **Total** | | **119** | **87** | **32** | **32 → 24** | **8** |

`quiz-item` no arquivo: 590 antes e 590 depois.

## Recolhidas (wrapper `rm-mas-complementarias`, no fim do quiz do próprio bloco, antes dos flashcards)

| Bloco | Questão | Prova que exige o mesmo conhecimento | Por que nenhum distrator pega quem só sabe a prova |
|---|---|---|---|
| f2b07 | 20 (prednisona 30 mg, suspende sozinha; insuf. suprarrenal aguda, baixar gradualmente) | 10 (resposta b: supressão do eixo; retirada brusca → insuficiência suprarrenal; dose «em escada»), 9 e 14 | Recaída da AR, alergia e «Cushing de rebote» caem com o que a 10 ensina; o quadro (hipotensão, hipoglicemia) é o Addison da 14. O ritmo de 2,5 mg só está na explicação (#1735). |
| f2b07 | 22 (terapia alternante: com qual preparado NÃO; dexametasona) | 12 (preparados de ação intermédia e «os que se usam na terapia alternante»; dexametasona e betametasona de ação longa) | Os três distratores são exatamente os intermediários da 12. O intruso é o que a 12 e a 16 já dizem. |
| f2b08 | 32 (salmeterol sem corticoide; associar corticoide inalado) | 2 (LABA nunca sozinhos: não tratam a inflamação; associar glicocorticoide, fluticasona + salmeterol) | Duplicar a dose, trocar por teofilina e suspender o tratamento de base contradizem a 2. |
| f2b08 | 35 (associação fármaco–grupo incorreta; tiotropio) | 18 (classificação dos broncodilatadores: anticolinérgico = tiotropio; xantinas = relaxantes diretos) | As três alternativas «corretas» (omalizumab, roflumilast, nedocromilo) não precisam ser dominadas: o intruso se acha só sabendo a 18 (#1737). |
| f2b08 | 37 (teofilina tóxica, arritmias: PDE3 + A₁) | 5 (b: bloqueio A₁ → arritmias e convulsões; PDE 3, 4, 5), 19 e 20 (arritmias por PDE3 e A₁) | M₃, 5-LOX e CysLT₁ são de outros fármacos e caem com a 5. |
| f2b09 | 23 (stent em dupla antiagregação; pantoprazol) | 19 (clopidogrel perde efeito: omeprazol inibe CYP2C19; com AAS + clopidogrel se prefere pantoprazol) | Omeprazol, «IBP contraindicados» e esomeprazol caem com a 19. |
| f2b09 | 28 (ação do subcitrato de bismuto no H. pylori) | 21 e 22 (bismuto: bactericida frente a H. pylori, barreira sobre a úlcera, não neutraliza o ácido) | IBP irreversível (2), neutralizar o ácido (21/22) e bloqueio H₂ (6) contradizem a prova. |
| f2b10 | 13 (anticorpo de maior rendimento na tireoidite de Hashimoto; anti-TPO) | 3 (anti-TPO > 800 = autoimune, Hashimoto) | TRAb é do Graves (a 3 diz que Graves é hipertireoidismo); anti-Tg e antinucleares não atraem quem sabe que anti-TPO = Hashimoto. Os percentuais só estão na explicação. |

Mantidas na mesma seção, sem mudar texto, ordem relativa das restantes nem gabarito.

## Mantidas visíveis (decisão e motivo)

**f2b06 (AINE): nenhuma recolhida**
- 5 (misoprostol V/F): a prova não pede o mecanismo de reposição de PGE₂.
- 6 (triple whammy), 7 (tríade de Samter), 8 (coxibs e prostaciclina), 9 (paracetamol), 11 (Reye): sem equivalente nas 4 de prova (indometacina, PLA₂, AAS, três famílias).
- 10 (ductus): a 1 só cita o fechamento do ductus como risco. O distrator c («ambos o fecham») pega quem só sabe isso; a 10 exige saber que a PGE₁ o mantém aberto (#1743).

**f2b07 (corticoides)**
- 21 (dose matinal): o ritmo circadiano não está na prova, e o distrator c (t½ de 90 min) testa algo a mais.
- 23 (rifampicina), 26 (corticoide inalado, biodisponibilidade 1–13 %): sem equivalente.
- 27 (qual corticoide retém mais sódio): **limite**. Dá para resolver combinando 11, 12 e 16, mas nenhuma pergunta isolada exige o mesmo ponto, e a explicação da 15 remete a esta questão. Mantida visível; dá para recolher se preferir.

**f2b08 (asma/EPOC)**
- 33 (titulação da teofilina), 36 (etilendiamina da aminofilina): sem equivalente.
- 34 (Samter e antileucotrienos): a 23 só cobre o papel complementar; os distratores exigem o fundamento da tríade.
- 38 (tiotropio somado a CI + LABA no asma): **limite**. A prova só o cita na explicação da 9, e roflumilast (distrator d) exige saber que é de EPOC. Mantida visível.
- 39 (montelukast na broncoconstrição por exercício): a 23 cobre o papel complementar, mas o exercício é um dado a mais e o omalizumab (distrator d) pega quem só sabe «complementar».

**f2b09 (antiulcerosos)**
- 24 (insuf. renal e antiácido com Mg), 27 (IBP crônico: hipoMg e B₁₂), 29 (estreñimiento do sucralfato): sem equivalente.
- 25 (fezes pretas com bismuto): a 7 só o cita em nota. O distrator b (hemorragia) exige discriminar.
- 26 (cimetidina com delírio em idoso): **limite**. A 10 traz o delírio só na explicação e a cimetidina como pior aparece na 11, sobre outro ponto.

**f2b10 (tireoide)**
- 10 (levotiroxina com omeprazol, ferro e café; TSH alta): **limite**. Resolve-se com a 5 (V/F de interações). Mantida visível porque o distrator a («aumentar a dose») testa algo a mais: não compensar a má absorção aumentando a dose.
- 11 (subclínico sem critérios, IMC 27): a 9 ensina um critério para tratar; esta exige saber que não há critério e que a levotiroxina não emagrece (distrator b).
- 12 (T4L baixa com TSH normal = central): a 3 só o cita na explicação.

## Reformuladas

Nenhuma. Um caso novo ficaria decorativo ou repetiria palavras da alternativa correta, e as V/F em caso inverteriam a polaridade. Nenhum texto de pergunta, alternativa ou explicação foi alterado.

## Conferido

- `quiz-item`: 590 antes e depois. `<details>`: 9 → 13 (um por bloco alterado: f2b07, f2b08, f2b09, f2b10). `<div>` com saldo igual ao original. `id=` idênticos e na mesma ordem.
- Comparação de linhas (sem espaços) entre `main` e a branch: **0 linhas removidas**; só as linhas de wrapper foram acrescentadas (4 × `<details>`, `<summary>`, `<div class="video-collapsible-body">`, `</div>`, `</details>`). `checkTF` 68, flashcards 878 e `reveal-btn` 556, iguais.
- Conferido por texto que os 8 itens dentro dos wrappers são exatamente os listados acima.
- Alternativas, letras, explicações, gabaritos, introduções, flashcards, `f2b00` e `f2b15`: 0 mudanças.
- O `<details class="video-collapsible rm-mas-complementarias">` é o mesmo do lote 1 (e da Toxicología), já excluído dos módulos de vídeo; o clique nas alternativas é tratado por `.quiz-item`, sem depender de posição. Não testei em navegador.

## Pendências

1. As introduções das seções não citam contagens, então não havia o que corrigir.
2. Não vi o site renderizado. Vale olhar o recolhimento de f2b07 a f2b10 na prévia.
3. Decisão do gerente: f2b07-27, f2b08-38, f2b09-26 e f2b10-10 estão no limite e ficaram visíveis.
4. Flashcards não tocados (sem Supabase neste runner). Conferir `user_highlights` de `f2b06…f2b10` antes de qualquer poda.
5. A numeração de títulos «Bloque NN» não coincide com o id em f2b06/f2b07 (ver acima); não alterei.
