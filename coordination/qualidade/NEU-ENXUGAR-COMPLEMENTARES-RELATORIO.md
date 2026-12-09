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

## Contagens
- Cabeçalhos dos blocos atualizados: Bloque 02 21→**20** (18 + 2), Bloque 10 19→**17** (10 + 7), Bloque 15 19→**18** (11 + 7).
- Banco geral **inalterado**: 317 perguntas, 210 MCQ, 72 V/F; subtítulos do banco (21/19/19) continuam certos porque o banco mantém as 4.
- Corpo: 317 → 313 questões. Hero «317 preguntas» = total da matéria (banco) → mantido.

## Testes
- `tools/qa/neu-8a1b/neu-8a1b.test.cjs` atualizado: conjunto `MOVED` (as 4 ids), total pelo banco, «movida para o banco» conferida, preservação de enunciado/alternativas das movidas conferida na cópia do banco, MCQ/V-F declarados contados no banco. Resultado: 3947/3949; as **2 falhas já existiam na main** («sem 3 iguais seguidas: 3» e «subtítulo do banco 08») — não introduzidas aqui.
- Guard local: 🔴 `ids-removidos` + `questoes-removidas` (ver «Bloqueio» abaixo); avisos esperados de corpo ≠ banco.

## Fora do escopo / observação
- **AP II (`anatomia-patologica-ii.html`)**: conferido — os 8 blocos já só têm questões de prova; as 34 complementares/variantes estão só no banco. **Nada a enxugar.**
- Próxima matéria da fila: Ortopedia (548 complementares; análise maior, em PR própria).

## ⚠️ Bloqueio: Guard 🔴 `ids-removidos` (Lei 1 e Lei 7)
Neurología usa **ids** nas questões (`q-neu…` no bloco, `bq-neu…` no banco). A lógica «movida para o banco» do Guard (#921) só reconhece a mudança em matérias **sem id** (chave = enunciado). Aqui, tirar a questão do bloco **apaga o id `q-neu…`**, e grifos/notas de aluno ancorados nele se perderiam. Por isso esta PR fica **em rascunho, aguardando José**:
1. **Aceitar** a perda dos 4 ids (o Guard continuará 🔴; José mescla consciente), ou
2. **Não apagar:** manter as 4 no bloco, mas recolhidas num `<details>` «Más preguntas complementarias (también en el banco)» — ids e marcações preservados, bloco mais curto visualmente (padrão novo, local à matéria), ou
3. **Só enxugar matérias sem id** (onde o Guard já aceita), deixando as com id como estão.
