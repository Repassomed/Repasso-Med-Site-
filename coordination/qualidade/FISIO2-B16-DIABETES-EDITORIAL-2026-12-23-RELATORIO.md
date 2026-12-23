# Fisiopatología II · Bloque 16 (Diabetes mellitus, `fp2b16`) — revisão editorial

**Data:** 23/12/2026 · Claude 4 (rodada horária 18:55)
**Arquivo:** `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/fisiopatologia-ii.html` (só a parte do resumo antes do quiz da seção `fp2b16`; nenhuma questão nem flashcard alterado)
**Fonte da cátedra:** `10 - Diabetes.pdf` (Dra. Sandrina Kassouf, Unidad III; Drive `13cYveCzhTj0KfN7OXjywuW9oSo1QZWhu`, texto conferido slide a slide). As seções 1–7 do bloco seguem os slides quase literalmente (metabolismo, islote, classificação, síndrome metabólico, diagnóstico, prediabetes, tamizaje, metas, insulinas, esquemas, ADO, algoritmo). Os quadros «Diabetes tipo 1 por dentro», «Resistencia a la insulina» e «Diabetes tipo 2» vieram dos lotes 8–10 da prova final (literatura) e não foram mexidos.
**Literatura:** ADA Standards of Care (2022–2025), FDA (metformina, 2016), Harrison/Porth.
**Grifos/traços de alunos (Supabase, só leitura):** 0 em `fp2b16`.

## O que mudou

| Ponto | Antes | Depois | Fonte |
|---|---|---|---|
| «Desde cero» | 3 cartões (o 2.º repetia a tabela da seção 1; o 3.º, a tabela tipo 1 × tipo 2) | 1 cartão («comer y ayunar») | edição |
| Transição | «Hasta acá la fisiopatología renal e hídrica» (o B15 é ácido-base) | «renal, hídrica y ácido-base» | edição |
| **Complicações do tipo 1 (erro)** | célula «—» na tabela, como se o tipo 1 não tivesse complicações | aguda típica = cetoacidose; com os anos, as mesmas complicações crônicas micro e macrovasculares (literatura; a cátedra só as enumera no tipo 2) | literatura (DCCT/ADA) |
| Perfil do tipo 1 | «antes de los 30 años, delgado» | + «es el perfil típico; puede aparecer a cualquier edad» (literatura) | literatura |
| Apresentação do tipo 2 | «se descubre por las complicaciones» | «muchas veces … (o en un tamizaje)» | literatura |
| Tamizaje | só «a partir de los 45 años» | nota de literatura: ADA desde 2022 → 35 anos; a cátedra usa 45 | ADA |
| Metformina | nota genérica «no son una regla clínica general» | nota: critério da cátedra (creatinina > 1,5) × literatura atual por filtrado (< 30 contraindicada; 30–45 não iniciar); IC estável permitida, evitada na descompensada | FDA 2016 / ADA |
| Sulfonilureias | «Cuándo no usarlo: insuficiencia renal» | + «se acumulan y causan hipoglucemia» (texto do slide 36) | cátedra |
| Glitazonas | «Reduce» | «Reducen» | ortografia |
| **Amanecer × Somogyi (repetição)** | explicado na seção 6 e de novo, em tabela, no fim da seção 8 | tabela movida para a seção 6 (um só lugar) + nota de literatura: mecanismo do amanecer (GH/cortisol de madrugada), Somogyi raro no monitoramento contínuo (a cátedra o deixa com «?»), glicemia das 3 h para distinguir e conduta com a NPH da noite | cátedra + literatura |

## Questões
Nenhuma alterada: 1278 quiz-items do arquivo byte a byte iguais à `main`; a seção de questões do `fp2b16` e todo o arquivo fora do `fp2b16` idênticos. As explicações existentes seguem coerentes (a complementar do Somogyi mantém a frase da cátedra «mañana desprotegida» como distrator do amanecer; a do tamizaje aos 38 anos segue certa com a nota da ADA).

## Revisão
- Autoauditoria: diff, contagens, HTML.
- Revisor separado: 0 P1; 1 P2 aplicado (complicações do tipo 1: «sobre todo de los años de hiperglucemia»); P3 aplicados (3 de la madrugada; conduta da NPH nos dois casos; rótulo de literatura; metformina na insuficiência cardíaca estável). Não aplicado: encurtar «Hipoglucemia. Eliminación renal» (segue o slide).

## Pendentes pequenos (questões, grupo B, fora desta PR)
- Explicações das complementares do bloco usam «el slide» / «el slide propone» (meta-linguagem) → trocar por «la cátedra» (bloco + banco).
- Complementar da metformina: «el corte de creatinina mayor de 1,5 es el criterio de ese material» → pode citar o filtrado como na nota nova.
