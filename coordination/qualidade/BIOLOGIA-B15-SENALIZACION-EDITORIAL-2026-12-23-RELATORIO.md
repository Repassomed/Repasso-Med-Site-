# Biología · Bloque 15 (Comunicación intercelular y señalización celular) — revisão editorial

**Data:** 23/12/2026 · **Executor:** Claude 4 (rodada horária) · **Arquivo:** `netlify/functions/materias-privadas/biologia.html` (seção `bio15` + 1 flashcard no mazo + 1 enunciado no banco)
**Fonte da cátedra:** `UNIDAD VIII COMUNICACIÓN INTERCELULAR Y SEÑALIZACIÓN CELULAR-1.pptx.pdf` (Lic. Biól. Dayssy Franco; Drive `1_-OLDAt9wiIF5eu-m_4j0WBMvSXNnhPY`). Literatura: Alberts, Lodish (rotulada).
**Grifos/traços:** Supabase (só leitura): 0 grifos em `bio15` (os da Biología estão só em bio10–bio12); 0 traços de caneta na matéria.

## Achados e decisões (fonte → bloco → decisão)

| # | Achado | Fonte | Decisão |
|---|---|---|---|
| 1 | **Erro:** «Sus proteínas desensibilizantes son las quinasas (la inhiben) y las arrestinas (la bloquean)» — o texto fazia a proteína G ser o alvo | Slide «Pasos de la activación de la proteína G», item 6: atuam **sobre os receptores** | Corrigido: quinasas e arrestinas atuam **sobre o receptor** (prosa + key-box) |
| 2 | **Cátedra tratada como «simplificación frecuente (incluso en algunos materiales de cátedra)»** no esquema dos receptores citosólicos | Slide dos 4 domínios + hsp90 | Esquema da cátedra apresentado primeiro; literatura (glucocorticoides × tiroideos/retinoico/vit. D já nucleares; exceção dos estrógenos 1×) como «Ampliación de literatura». Caixa ⚠️ com crítica retirada |
| 3 | **G12/G13 → Rho** como linha da tabela, «aunque algunos materiales las agrupan» | Slide «Vía PI3-K»: «variedad **G13 o Gi**» | Tabela pela cátedra (Gi o G13 → PI3-K → PIP3; interrupção → morte celular). Nota de literatura: Gi inibe a AC; βγ ativa a PI3-K; G12/13 → RhoGEF → Rho |
| 4 | PI3-K: a cátedra a liga à **muerte celular**; o site dizia só «supervivencia» com a frase «es la interrupción…» repetida 4× | Slides da tirosina quinasa e da via PI3-K | Uma explicação: cátedra (interrupção → morte) + literatura (PIP3 recruta Akt → sobrevivência). Repetições fundidas |
| 5 | Lacunas da cátedra | Slides | TGF-β: 4 subunidades, Smad + Smad, genes que **inibem o crescimento** / diferenciação / indução embrionária; fatores de crescimento parácrinos; RAS regulada por **GEF/GAP**; ERK fosforila quinasas ou entra no núcleo; PLC-γ se une ao receptor (literatura: IP3 + DAG); NO de macrófagos, endotélio e neurônios; vitamina D na sangre / ácido retinoico no desenvolvimento; JAK de 2–3 subunidades, **fosforilação recíproca** (o site dizia «a sí misma»), respostas da via; proteína G: α GTPase, inativa-se quando o inductor se solta (α hidroliza GTP), **amplifica** sinais |
| 6 | «Desde cero» 2 → 1 parágrafo (com a definição da cátedra) | — | Enxuto |
| 7 | Key-box encurtada e coerente com 1–4 | — | — |

## Questões e flashcards

- 8 questões complementares no bloco (8 no banco, idênticas). **1 enunciado reformulado** (bloco + banco, ponte `data-guard-previous-stem-sha1`): «**Según la literatura (Alberts, Lodish),** ¿qué distingue al receptor de las hormonas tiroideas…» — sem isso, a alternativa c) («ambos en el citosol con hsp90») coincidia com o esquema da cátedra. Alternativas e gabarito iguais; a explicação abre dizendo que a clase agrupa e a literatura distingue (2 cópias).
- Cobertura 8-A.2: as 8 questões estão ensinadas antes do quiz (conferido pelo revisor).
- Flashcard «Proteína G» (2 cópias, bloco + mazo): Gi o G13 → PI3-K; literatura: Gi inibe a AC; G12/13 → Rho.
- Contagens: 350 quiz-items, 428 flashcards (iguais à base); banco 175 = corpo 175.

## Revisão

- **Revisor separado:** 0 erros científicos nas frases novas; 1 P1 (alternativa c × esquema da cátedra → enunciado «Según la literatura») + 3 P2 (sujeito «receptor de glucocorticoides»; inativação da G pela GTPase da α; parêntese de literatura dentro da linha da cátedra) + P3 (cascada MAP, Akt recrutada pelo PIP3, «quinasa» uniforme) — **todos aplicados**. Não aplicado (P3, pré-existente): restringir o modelo de repressor sem ligante a TR/RAR.
- **Guard local:** 🟡 só avisos esperados (enunciado renomeado com ponte, escopo/execução local).
