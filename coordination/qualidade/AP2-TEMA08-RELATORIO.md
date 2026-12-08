# AP II · tema 08 Tireoide — relatório 08.NNN → decisão (#921)

**Status:** TAREFA CONCLUÍDA (Claude 4), sujeita à auditoria. Base `main` (temas 01–07 mesclados).

Fonte: `coordination/source-packs/ap2-questoes-exame-pdf-2026-12-07.md`, seção «## 08 Tireoide» (13 questões 08.001–08.013, todas múltipla escolha, sem «RESPOSTA REGISTRADA/Robbins»). Arquivo alterado: `anatomia-patologica-ii.html` (blocos `ap2b08q` e `bancoap2`, «Bloque 08 · Patologías tiroideas»). «nº» = ordem da pergunta no bloco 08 antes desta PR (17 perguntas).

## Contagens
| | antes | depois |
|---|---|---|
| Bloco 08 (perguntas) | 17 (0 de prova + 17 complementares/V-F) | **13, todas «Basada en preguntas de examen»** |
| Banco geral, bloco 08 («(N preguntas)») | 17 | **17** (13 de prova + 4 complementares retiradas do bloco) |
| Total da matéria (banco, declarado) | 348 | **348** |
| Basadas en examen (declarado) | 301 | **314** (+13 reclassificadas) |
| Variantes/complementares (declarado) | 47 | **34** |
| Verdadero/falso (declarado) | 10 | 10 (inalterado; a V/F do bloco 08 continua no banco) |
| Verificação | Contado no HTML: bloco 13 (13 oficial, 0 variante); banco bloco 08 = 17 (13 oficial + 4 variante); banco total 348 = 314 oficial + 34 variante. `<div>` abertos = fechados (3285/3285). Bloco × banco: as 13 do bloco são idênticas às do banco. | |

## Resumo
**0 entram · 0 trocas de formato · 13 já existiam · 0 descartadas.** A fonte do tema 08 só tem MC e cada uma é exatamente nº1–nº13 do bloco (mesmo conceito, mesma resposta; só mudam a ordem das alternativas e pequenas palavras). Nenhuma exige dado ou raciocínio novo: quem acerta a existente acerta a da fonte (duplicata semântica, 8-A.1).

## Reclassificação (mesmo precedente de 01.069 e 02.061–02.067)
As 13 constavam como «Pregunta complementaria». Como a fonte PDF («Questões baseadas em exame») as lista, passam a «Basada en preguntas de examen», no mesmo lugar, sem alterar enunciado, alternativas nem explicação (ids/ordem preservados; sem necessidade de ponte de hash). ⚠ Limite: a fonte não traz «RESPOSTA REGISTRADA» nem conferência do Robbins para este tema; a origem em prova de cada uma é a atribuída pelo PDF, não comprovada por documento da prova.

## Complementares do bloco (decisão 6: ≥10 de prova → retirar todas)
Com 13 de prova, as 4 complementares saíram do bloco e **ficam no banco**, sem alteração: nº14 (nódulo «caliente» em bocio multinodular), nº15 V/F (papilar exige papilas), nº16 (dato clínico que sugere neoplasia), nº17 (adenoma tóxico: TSHR/GNAS). O Guard acusará `questoes-removidas` só para essas 4 (decisão de José).

## Ajustes de texto de aluno (decisão 5)
Nenhuma frase tipo «la cátedra pide…», «el examen…», «en el parcial…» no resumo, bloco ou banco 08. Resíduo global não alterado: o cabeçalho do banco («materiales y recordaciones de la cátedra»), já apontado nos temas anteriores.

## Cobertura (8-A.2)
Nada acrescentado ao resumo: tudo que as 13 cobram já estava ensinado no bloco (Graves, Hashimoto, De Quervain, Riedel, adenoma × carcinoma folicular, PAAF, núcleos do papilar, vias de disseminação, medular/RET, anaplásico). Ids, âncoras, grifos, notas e traços intactos.

## Tabela 08.NNN → decisão
| Fonte | Decisão / destino |
|---|---|
| 08.001 | já existia — nº1 (mecanismo de Graves / perfil hormonal (TRAb, T3/T4 ↑, TSH ↓)); reclassificada como prova; permanece no bloco e no banco |
| 08.002 | já existia — nº2 (pliegues sin eje fibrovascular × papilas verdaderas); reclassificada como prova; permanece no bloco e no banco |
| 08.003 | já existia — nº3 (Hashimoto + linfoma MALT); reclassificada como prova; permanece no bloco e no banco |
| 08.004 | já existia — nº4 (De Quervain); reclassificada como prova; permanece no bloco e no banco |
| 08.005 | já existia — nº5 (Riedel); reclassificada como prova; permanece no bloco e no banco |
| 08.006 | já existia — nº6 (adenoma × carcinoma folicular); reclassificada como prova; permanece no bloco e no banco |
| 08.007 | já existia — nº7 (limitación de la PAAF); reclassificada como prova; permanece no bloco e no banco |
| 08.008 | já existia — nº8 (papilar: más frecuente, diagnóstico nuclear); reclassificada como prova; permanece no bloco e no banco |
| 08.009 | já existia — nº9 (núcleos clásicos del papilar); reclassificada como prova; permanece no bloco e no banco |
| 08.010 | já existia — nº10 (diseminación papilar × folicular); reclassificada como prova; permanece no bloco e no banco |
| 08.011 | já existia — nº11 (medular: amiloide, calcitonina/CEA); reclassificada como prova; permanece no bloco e no banco |
| 08.012 | já existia — nº12 (medular bilateral/multifocal → RET/MEN 2); reclassificada como prova; permanece no bloco e no banco |
| 08.013 | já existia — nº13 (anaplásico); reclassificada como prova; permanece no bloco e no banco |

## Pendências e ressalvas para José
- Nenhuma contradição com o Robbins ou entre questões. Nenhuma pendência de gabarito.
- ⚠ A fonte do tema 08 não traz conferência «SEGUNDO O ROBBINS»; as respostas das 13 foram conferidas por mim contra o próprio resumo do bloco (que segue o Robbins). Se José preferir manter as 13 como complementares até haver prova documental, basta reverter o rótulo (e as 4 complementares podem voltar ao bloco).
- Não executei testes de navegador neste ambiente; verifiquei por contagem/script (itens, `<div>`, bloco × banco).
