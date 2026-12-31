# Ortopedia · `otb10` (rótulo «Bloque 09» · Fracturas de la extremidad proximal) · Programa Q · 31/12/2026

**Executor:** Claude (runner `@claude`) · **Arquivo:** `ortopedia.html` (seção `otb10`) · **`bancoorto` e `bancofcorto`:** não tocados · **Introdução:** não tocada.

Regra (#1771, #1743): conta o que a alternativa **e a explicação** da questão de prova ensinam; se um distrator pega quem só sabe o nome sem o conceito, a complementar fica visível. Ids conferidos pela posição dentro da seção `otb10` (linhas ~11953–13257).

## Contagem por id
- 21 quiz-items no bloco. **5 de prova:** q-orto309 (complicações do fêmur proximal; todas), q-orto310 (extracapsular = pertrocantérica; expl.: cápsula se insere na base do colo, basicervical agrupa com as trocantéreas), q-orto311 (intracapsulares = subcapital, cefálica, transcervical; expl.: o que fica acima da inserção está dentro; risco de necrose avascular), q-orto312 (V/F Hennequin 24–48 **horas**; expl.: sinal das fraturas de úmero proximal, estende-se a antebraço, tórax e mamas), q-orto396 (intracapsular do colo → necrose avascular; expl.: vasos da cabeça sobem pelo colo).
- **16 complementares:** q-orto113–128. O bloco não tinha `rm-mas-complementarias`.

## Decisão por complementar
| id | Ponto | Onde a prova já ensina | Decisão |
|---|---|---|---|
| q-orto113 | classificação mais importante = intra × extracapsular | q310 e q311 (resposta e expl.: inserção capsular na base do colo, o que fica dentro/fora). Os distratores (AO por código, Tronzo por conminução, Pauwels por ângulo) caem com saber só essa divisão; a razão vascular está na q396 | **Recolhida** |
| q-orto114 | Pauwels | nenhuma | Visível |
| q-orto115 | Garden I | nenhuma | Visível |
| q-orto116 | AO A/B/C no fêmur | nenhuma | Visível |
| q-orto117 | Pipkin 1 × 2 | nenhuma (distrator c toca intra/extra, mas o resto não) | Visível |
| q-orto118 | profilaxia antitrombótica | q309 só cita tromboembolismo como complicação, não a pauta | Visível |
| q-orto119 | nervio axilar | nenhuma | Visível |
| q-orto120 | hematoma de Hennequin e extensão | q312 (expl.: 24–48 h, úmero proximal, antebraço/tórax/mamas). Os distratores (hemartros com punção, imediato proporcional à energia, só fraturas abertas) caem com isso; o «planos fasciales» só está na alternativa correta (#1735) | **Recolhida** |
| q-orto121 | Colles × Smith | nenhuma | Visível |
| q-orto122 | projeção axilar do ombro | nenhuma | Visível |
| q-orto123 | fatores predisponentes | nenhuma | Visível |
| q-orto124 | tratamento conservador do úmero | nenhuma | Visível |
| q-orto125 | V/F definição dos 5 cm | nenhuma | Visível |
| q-orto126 | V/F mortalidade 20–30 % | q309 não traz cifras | Visível |
| q-orto127 | V/F tratamento extracapsular | nenhuma | Visível |
| q-orto128 | V/F NAV e pseudoartrose «extracapsulares» | q311/q396 (expl.): NAV é risco de dentro da cápsula. O V/F se resolve ao ver que a NAV foi atribuída ao lado errado; a divisão vascular × mecânica só está na explicação (#1735) | **Recolhida** |

**Recolhidas: 3 (q-orto113, q-orto120, q-orto128). Reformuladas: 0.** Nas visíveis, um caso novo seria decorativo ou repetiria palavras da resposta; as V/F inverteriam a polaridade.

## Contagens
| | Antes | Depois |
|---|---|---|
| Questões no bloco | 21 | 21 |
| Basada en preguntas de examen | 5 | 5 (intactas) |
| Complementares visíveis | 16 | 13 |
| Em «➕ Más preguntas complementarias» | 0 | 3 |

## Conferências
- Criado `<details class="video-collapsible rm-mas-complementarias">` («3 preguntas de repaso») depois do último item e antes do `</div><!-- /quiz-section -->` e do `<h3>🎴 Flashcards del bloque 09`.
- `bancoorto` e `bancofcorto`: 0 linhas alteradas.
- Arquivo: 968 quiz-items, 328 `checkTF`, lista de `id=` idêntica (525), `<div>` 6642 → 6643 = `</div>` (o novo wrapper), `<details>` 13 → 14 = `</details>`.
- Comparação multiconjunto de linhas (antes × depois): só entram as 6 linhas novas do wrapper e uma linha em branco; nenhuma linha removida. Enunciados, alternativas, letras, explicações e gabaritos dos itens movidos idênticos.

## Pendências
1. q-orto128 e q-orto113 estão no limite: dependem de as explicações da q311/q396/q310 contarem como ensino. Se preferir visíveis, mover de volta, mesmo id.
2. Flashcards não tocados. Conferir `user_highlights` de `otb10` no Supabase antes de podar (sem acesso neste runner).
3. Não vi o site renderizado nem testei o clique em navegador (o botão «Ver respuesta» atua por item).
