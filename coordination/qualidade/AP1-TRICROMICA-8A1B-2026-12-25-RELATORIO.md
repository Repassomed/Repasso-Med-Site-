# AP I (teórica) · 8-A.1-B · questão da tricrómica (apendicectomia) — relatório

**Data:** 25/12/2026 · **Executor:** Claude 4 (rodada horária) · **Arquivo:** `netlify/functions/materias-privadas/anatomia-patologica.html`

## Achado
Duas questões «Basada en preguntas de examen» cobravam o mesmo ponto com gabaritos opostos para o mesmo dado («colágeno abundante teñido de azul»):

| Versão | Onde | Opções | Gabarito |
|---|---|---|---|
| MCQ do banco da cátedra (1.º/2.º parcial) | `#reparacion` + banco ⭐ Reparación | 6 h / 4-5 días o más / primer día / 2 h | 4-5 días o más |
| CASO (3 opções) | quiz do `#inflamacao` + banco 🔁 Reparación | 1 día / 4–5 días / 1 mes | 1 mes |

Com o enunciado igual, «4–5 días» e «1 mes» ficavam ambos defensáveis no CASO (8-A.6): no dia 5 o colágeno já une os bordes (Robbins).

## Decisão (8-A.1-B: ciência → cátedra → forma real → profundidade)
- **MCQ da cátedra = canônica**, enunciado e opções intactos; só a explicação ficou precisa (dia 5: fibrilas mais abundantes unem os bordes; horas/1.º dia: coágulo e, no máximo, neutrófilos).
- **CASO mantido com ganho avaliativo real** (8-A.1-B, «manter as duas»): o enunciado agora descreve a **cicatriz madura** («abundante y ordenado … con pocos vasos y sin inflamación») → só «1 mes» cabe. Testa outra coisa: distinguir colágeno que já une os bordes (≥ 4–5 dias) de cicatriz madura (≈ 1 mês). Mesmo gabarito (c), mesmas opções. Explicação reescrita («todavía poco colágeno» no dia 4–5 contradizia a prosa).
- Tabela «Los tiempos…», dia 5: «las fibrillas de colágeno se vuelven más abundantes y empiezan a unir los dos bordes» (Robbins), o que liga a palavra «abundante» da MCQ ao ensino.
- Bloco = banco: as duas cópias de cada questão idênticas. Ponte do Guard (`data-guard-previous-stem-sha1`) nas 2 cópias do CASO.

## Pendente (PR seguinte, grupo A)
A cópia do CASO no bloco está no quiz do `#inflamacao`, **antes** do ensino dos tempos (`#reparacion`) → 8-A.2. Mover para o quiz do `#reparacion` logo depois da MCQ. Não cabe nesta PR: o Guard só pareia a ponte de enunciado dentro da mesma seção.

## Verificação
734 quiz-items = base; banco 367 = 367; HTML equilibrado; Guard sem 🔴. 0 grifos de alunos em `inflamacao`, `reparacion` e banco (Supabase, só leitura). Revisor separado: 0 P1; 1 P2 («sin vasos» × «pocos vasos») e 3 P3 aplicados.

## Rastreabilidade
banco da cátedra (MCQ) e CASO já existentes no site → decisão acima → destino: mesmos lugares (bloco + banco); mudança de posição do CASO = próxima PR.
