# Bioestadística · Bloque 09 (`biob09`, distribución normal) — reescrita do texto de ensino · 28/12/2026

Issue #1684. Fonte 1: `coordination/source-packs/bioestadistica-09-normal-catedra-2026-12-28.md` (PR #1695). Arquivo alterado: `.../materias-privadas/bioestadistica.html`, só `biob09`. Sem merge nem publicação.

## Palavras (texto visível, sem SVG)
| | Antes | Depois |
|---|---|---|
| Só o ensino (até `quiz-section`) | 2.461 | 2.800 |
| Bloco inteiro | 5.674 | 6.013 |

O ensino cresceu ~14 %: 5 tabelas novas de ensino (características, normal × estándar, tipos de tabela e casos de leitura, 2 exemplos resolvidos, regla empírica) e a linha «0,5 + tabla» (ver pendência 2). Tabelas no bloco: de 1 para 10.

## Antes → depois, por trecho
| Trecho | Mudança | Fonte |
|---|---|---|
| «Desde cero» | encurtado a lembrete de 2 parágrafos | cátedra §1 |
| Seção 1 | lista em linha das 6 características → tabela (4 colunas); tabela N(μ,σ) × N(0,1); glossários mantidos, sem «lo que el examen busca» | cátedra §1–3 |
| Seção 2 | Z com tabela de 3 leituras; erro de unidades (varianza → raíz) mantido | cátedra §3 |
| Seção 3 | tabela acumulada × 0–z; tabela de casos (direto, cola, 0,5 + tabla, soma, diferença) | cátedra §3 |
| Seção 4 | exemplo da glicose, **cola (z = −0,75 → 0,2266) e intervalo do mesmo lado (0,3944 − 0,0987 = 0,2957)** passo a passo em tabela; figura e tabela «tecla por tecla» mantidas | cátedra §4 |
| Seção 5 | problema inverso em tabela com **os dois exemplos** (QI 134,95 e gestação 241,75 → 242 dias) | cátedra §4 |
| Seção 6 | tabela hierro (≈ 278) e temperatura (13 dias); regla empírica em tabela; 15,87 % por cola; nota de literatura | cátedra §2, §4 |

## Erros do slide (cátedra §6)
- «≈ 276»: o bloco repetia a frase «La hoja de la cátedra anota 276». **Removida** do texto de ensino; fica 277,6 ≈ 278. (A q-bio130 ainda a cita na explicação; não toquei.)
- N(μ,σ) × N(0,1): o texto já separava; agora há tabela explícita (toda normal é N(μ,σ); a estándar é o caso N(0,1)).
- «binomial/Poisson son aproximaciones normales»: não estava no bloco; incluída a forma correta como **nota de literatura** rotulada.
- Sinal da glicose a): usa-se (86 − 80)/4 = 1,5.
- Também na figura/legenda: o aviso sobre o quadro «acumulada» da imagem foi mantido.

## Estratégia de prova removida do texto do aluno
5 «Lo que el examen busca» dos glossários; «se preguntan casi textualmente»; «las seis características que se preguntan» (SVG); «se pregunta como definición»; «el ejercicio del hierro sérico los pide de memoria»; «los pares que el examen usa para armar distractores»; «LO QUE RESUELVE LA PREGUNTA» e aria-label «pregunta de examen» (SVG mapa mental); título «Las tres trampas clásicas» → «Los tres errores más frecuentes». Resta o rótulo `PARCIAL 2 · ARCHIVO IX` (identifica a unidade). Correção extra: o glossário de «asintótica» dizia «probabilidad nunca exactamente cero»; reescrito como «siempre queda área más allá».

## Preservado / verificado
- `id="biob09"`, todos os `id=` do ensino, 5 SVG, 3 figuras/imagens, aside, key-box (classe mantida).
- Questões `q-bio126…140`, flashcards e `bancobio`: **0 linhas alteradas** (comparado o texto do `quiz-section` até o fim do arquivo; o que vem antes do `biob09` também é idêntico).
- Pares de tags (div, table, span, aside, figure, svg, i, tr, td, th) fecham.

## Questões ainda cobertas
126 (0,4332; tabela 0–z): seções 3–4 · 127 (cola 0,2266): seção 4 · 128 (cola 0,0179): seção 3 · 129 (cola −1,40 → 0,0808): seção 3 · 130 (≈ 278): seção 6 · 131 (σ = √varianza): seção 2 · 132 (soma, lados opuestos): seção 3 · 133 (0,5 − 0,01): seção 5 · 134 (95,45 % = [50;150]): seção 6 · 135 (13 días): seção 6 · 136 (asintótica): seção 1 · 137 (media = mediana = moda): seção 1 · 138 (N(0,1), área 1 × 0,5): seção 1 · 139 (15,87 % → 13 días): seção 6 · 140 (mesmo Z = 1,25, 0,1056): seções 2 e 3 (Z sem unidades).

## Pendências para o gerente
1. Não vi o site renderizado; as tabelas com glossário em célula precisam de olhada na prévia.
2. A linha «0,5 + tabla(|z|)» (P(Z ≤ 1,5) = 0,9332) não está no pacote da cátedra; é leitura correta da mesma tabela e explica a alternativa b da q-bio126. Retirar se preferir só o que a cátedra mostra.
3. A figura 2 (imagem) ainda descreve a tabla como acumulada; mantido o aviso no texto, a imagem não foi tocada.
4. Fórmulas conferidas por recálculo: 0,4332, 0,3289, 0,2266, 0,2957, 0,0179, 0,0808, 134,95, 241,75, 0,5551, 277,6, 0,4435.
