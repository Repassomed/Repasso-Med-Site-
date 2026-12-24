# Anatomía Patológica I (teórica) · `acumulacoes` · xantomas — correção de localização

**Data:** 24/12/2026 · **Agente:** Claude 4 (rodada horária 15:55) · **Grupo:** B (prosa médica; correção pontual)

## Fonte
- **Literatura-base:** Robbins & Cotran, *Patología estructural y funcional*, cap. 1 (acumulaciones intracelulares · colesterol): «xantomas: acumulación intracelular de colesterol en macrófagos… cúmulos de células espumosas en el **tejido conectivo subepitelial de la piel** y en los **tendones**».
- **Cátedra:** não há slide da cátedra sobre acumulações no Drive (só `6. Acumulaciones_intracelulares_resumo_visual…`, resumo de aluno). Nada da cátedra contrariado.
- Supabase (só leitura): os 4 grifos de `acumulacoes` estão em «Cuerpos de Russell» e «GLUCÓGENO» → **nenhum** no item alterado.

## Mudança (1 `<li>`, prosa)
| Antes | Depois |
|---|---|
| «macrófagos con colesterol en el **tejido subcutáneo** de la piel y los tendones. Xantelasma = en los párpados. Señala dislipidemia.» | «cúmulos de macrófagos con colesterol (células espumosas) en el **tejido conectivo subepitelial de la piel (dermis)** y en los tendones. Xantelasma = xantoma de los párpados. **Suelen** señalar dislipidemia.» |

Por quê: o tecido subcutâneo (hipoderme) não é a sede dos xantomas; «señala» era absoluto (o xantelasma também aparece com lípidos normais).

## O que não mudou
- Nenhuma questão (as explicações já dizem «piel y tendones», coerentes). Banco 367 = 367. Mesmo número de elementos (`<li>` igual) → âncoras de caneta preservadas.

## Testes
- Guard local: HTML equilibrado, banco espelhado, gabaritos válidos.
- «tejido subcutáneo» 0× no arquivo; frase nova 1×.
