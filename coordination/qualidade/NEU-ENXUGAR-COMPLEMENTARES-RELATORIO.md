# Neurología · enxugar complementares (decisão 20 de José, 08/12/2026)

**Executor:** Claude 4 (rodada horária, 09/12/2026 ~02:00 UTC) · **Base:** main `c55f06ee` · **Grupo A** (§2 do PLANO: mecânico, já decidido).

## Regra aplicada
Em bloco com **≥ 10 questões de prova**, sai **do bloco** a complementar que repete um ponto já cobrado por uma questão de prova **do mesmo bloco**; ela **continua no banco geral** (reversível). Critério de duplicata = 8-A.1: um aluno que acertou a de prova pode errar a complementar por não saber algo a mais? Se não → sai do bloco. Na dúvida, **fica**.

## Blocos elegíveis (≥ 10 de prova e com complementares)
| Seção | Bloque visível | Prova | Complementares antes | Retiradas | Depois |
|---|---|---|---|---|---|
| neub04 | 01 (pares I–VI) | 13 | 2 | 0 | 2 |
| neub05 | 02 (V, VII, VIII) | 18 | 3 | 1 | 2 |
| neub17 | 07 (sueño) | 10 | 5 | 0 | 5 |
| neub18 | 08 (coma) | 15 | 5 | 0 | 5 |
| neub19 | 09 (examen final) | 13 | 1 | 0 | 1 |
| neub21 | 10 (ACV) | 10 | 9 | 2 | 7 |
| neub27 | 15 (TEC) | 11 | 8 | 1 | 7 |

## Retiradas do bloco (continuam no banco: `bq-…` intacto)
| id | Ponto | Já cobrado por (prova) |
|---|---|---|
| q-neu026 | Rinne compara via aérea × óssea (condução × percepção) | q-neu152 (Weber + Rinne negativo → hipoacusia de condução; exige o mesmo conceito) |
| q-neu186 | HSA: causa mais frequente = rotura de aneurisma | q-neu242 («casi siempre por rotura de un aneurisma») |
| q-neu188 | ACV isquêmico às 2 h sem sangue na TC → trombólise IV | q-neu297 (janela 0–4,5 h; mesmos distratores conceituais) |
| q-neu231 | TEC grave: corticoide não recomendado | q-neu317 (corticoides contraindicados, CRASH; mesmas alternativas) |

## Mantidas (relacionadas mas distintas — exemplos da análise)
q-neu084/085 (origem aparente IV, III, VI), q-neu086 (origem real VIII), q-neu155 (Schwabach além de Weber/Rinne), q-neu089/092/093/094/095 (processo S, núcleos do SRAA, TCC-I, dívida de sono, causa de sonolência), q-neu101 e q-neu102 (só citadas como **uma opção** em perguntas DEFINE «citá tres…» q-neu171/q-neu236 — o aluno pode acertar estas sem saber aquelas), q-neu103/104/172, q-neu130, q-neu182/183/184/185/187/189/190, q-neu225–230, q-neu232.

## Aplicação final — opção 2 (decisão do gerente, 09/12 02:25 UTC, comentário na PR)
`CLAUDE.md` §9-B e a Lei de Atualização Contínua mandam **preservar IDs, grifos, notas e traços**. Por isso as 4 complementares **não saem da página**: continuam no **mesmo bloco, com o mesmo id** (`q-neu026/186/188/231`), recolhidas num `<details class="video-collapsible rm-mas-complementarias">` «➕ Más preguntas complementarias · N pregunta(s) de repaso», fechado por padrão, no fim da lista de perguntas do bloco. Reaproveita o estilo já existente dos vídeos recolhíveis (sem CSS novo; `enhanceVideos` ignora porque não há iframe). Banco geral **inalterado**.

## Contagens
- Nenhuma questão some do bloco: cabeçalhos dos blocos **mantidos** (Bloque 02: 21 = 18 + 3; Bloque 10: 19 = 10 + 9; Bloque 15: 19 = 11 + 8) — as complementares recolhidas continuam contadas.
- Banco geral inalterado: 317 perguntas, 210 MCQ, 72 V/F. Corpo = 317, banco = 317.

## Testes
- `tools/qa/neu-8a1b/neu-8a1b.test.cjs` **sem mudança** (igual à main; ids todos preservados): 3974/3976; as **2 falhas já existem na main** («sem 3 iguais seguidas: 3» e «subtítulo do banco 08»).
- Espelho bloco = banco conferido para as 4 (texto idêntico, só mudou de posição dentro do bloco).

## Histórico do rascunho
A 1.ª versão (02:00 UTC) tirava as 4 do bloco e apagava os ids (Guard 🔴 `ids-removidos`). Substituída pela opção 2 acima.

## Fora do escopo / observação
- **AP II (`anatomia-patologica-ii.html`)**: conferido — os 8 blocos já só têm questões de prova; as 34 complementares/variantes estão só no banco. **Nada a enxugar.**
- Próxima matéria da fila: Ortopedia (548 complementares; análise maior, em PR própria).
