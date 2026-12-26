# Farmacología I · banco · «El neostigmine» → «La neostigmina» (26/12/2026)

**Tarefa:** pendente pequeno do PLANO §5 9d (B06): ortografia do enunciado do banco.
**Arquivo:** `Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/farmacologia.html` (seção `#prova-farmaco`, grupo «06 · Receptores Colinérgicos», «Del cuestionario de repaso y de práctica»).

## O que muda
- Enunciado: «El neostigmine es un medicamento…» → «La neostigmina es un medicamento utilizado contra la miastenia gravis por causar:» (o fármaco em espanhol é femenino e se escreve «neostigmina», como no resto do arquivo).
- Ponte do Guard no `quiz-item`: `data-guard-previous-stem-sha1="31e5c3ae7bab6db73327b623076af1bc6e43cabd"` (matéria sem id).
- Alternativas, gabarito (A, bloqueio da acetilcolinesterasa), explicações e rótulo: iguais. A questão só existe no banco (não há cópia em bloco).

## Achado para tarefa futura (grupo B, 8-A.1-B — não feito aqui)
No mesmo grupo há três questões quase iguais: «El mestinón es un medicamento utilizado contra la miastenia gravis por causar:» (cuestionario), esta da neostigmina (cuestionario) e a complementar «La neostigmina, igual que el mestinón, mejora la miastenia gravis porque:» (mesmo raciocínio, mesma resposta). A complementar parece duplicata semântica das duas do cuestionario → análise 8-A.1-B numa PR própria.

## Verificação
- Guard local contra `origin/main`; contagem de quiz-items igual (191); texto antigo 0×, novo 1×.
- Grifos: trecho do banco (cuestionario), fora dos blocos com grifos conhecidos (`pk`, `pd`, `sna`).
