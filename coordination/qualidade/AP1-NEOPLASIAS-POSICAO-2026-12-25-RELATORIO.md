# AP I (teórica) · 2 questões fora do tema no quiz de Neoplasias → blocos certos (25/12/2026)

**Tarefa:** PLANO §7 (rodada 14:15), próxima (1). Grupo A (só posição), precedentes #1556 e #1579.

## Conferência 8-A.1 antes de mover
| Questão (no quiz de Neoplasias) | Tema | Já existe no bloco de destino? | Decisão |
|---|---|---|---|
| MCQ «Según su capacidad de proliferación, las células de la médula ósea se clasifican como:» (C Lábiles) | Capacidad de proliferación (ensinada em `adaptacion`; usada em `reparacion`) | Sim: COMPLETAR «…médula ósea (hematopoyéticas) se clasifican como ______» no «repaso del bloque» de Reparación (mesmo raciocínio) | **Movida** para logo depois da COMPLETAR, no quiz de Reparación. Par 8-A.1-B registrado como pendência |
| CASO «Hombre de 32 años con quemadura de 2.º grado… ampolla… patrón morfológico» (c Serosa) | Patrones morfológicos (Inflamación aguda) | Sim: MCQ «Mujer de 25 años con quemadura en la mano y aparición posterior de ampollas…» (B) no quiz de Inflamación | **Movida** para logo depois dessa MCQ, no quiz de Inflamación. Par 8-A.1-B registrado como pendência |

Nenhuma questão apagada (8-A.9); nenhum texto mudou. Cobertura 8-A.2: as duas continuam depois do bloco que ensina o tema (lábiles/estables/permanentes em Adaptación; patrones serosos em Inflamación aguda).

## O que mudou
- MCQ da médula ósea: saiu do quiz «Preguntas de examen» de Neoplasias e entrou no fim do «repaso del bloque» de Reparación.
- CASO da ampolla: saiu do `quiz-section` «Preguntas de examen · práctica adicional» de Neoplasias (que ficou vazio e foi retirado: um `<div>` e um `</div>` a menos) e entrou no quiz de Inflamación aguda.
- Banco geral intocado (as cópias do banco já estavam nas seções temáticas).

## Verificação (script contra a `main`)
- 734 `quiz-item` antes e depois; multiconjunto dos `quiz-item` **byte a byte igual**.
- Por seção: `inflamacao` 68 → 69, `reparacion` 11 → 12, `neoplasias` 34 → 32.
- `<div` 2694 = `</div>` 2694 (antes 2695 = 2695).
- Itens fora de `quiz-section`: 159 → 159 (são os do banco, sem efeito, §5 item 12); `quiz-section` aninhadas: 7 → 7 (tarefa seguinte da fila, grupo A).

## Pendências (grupo B, PR futura)
- **8-A.1-B · médula ósea:** COMPLETAR × MCQ, mesmo raciocínio, agora lado a lado em Reparación (e juntas também no banco). Decidir a canônica e reformular a outra no lugar (bloco + banco).
- **8-A.1-B · ampolla de quemadura:** MCQ «Mujer de 25 años» × CASO «Hombre de 32 años», mesmo raciocínio, agora lado a lado em Inflamación (no banco estão em grupos diferentes). Mesma decisão.
