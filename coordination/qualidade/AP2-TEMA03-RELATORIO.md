# AP II · Tema 03 Estômago I — relatório 03.NNN → decisão (#921)

**Status:** TAREFA CONCLUÍDA (Claude 4), sujeita à auditoria. PR empilhada sobre a #925 (tema 02), que está sobre a #923 (tema 01); mesmo arquivo.

Fonte: `coordination/source-packs/ap2-questoes-exame-pdf-2026-12-07.md`, seção «## 03 Estômago I» (65 questões 03.001–03.065). Arquivo alterado: `anatomia-patologica-ii.html` (blocos `ap2b03q` e `bancoap2`, «Bloque 03 · Estómago I»). «nº» = ordem da pergunta no bloco 03 antes desta PR (29 perguntas).

## Contagens
| | antes | depois |
|---|---|---|
| Bloco 03 (perguntas) | 29 (26 de prova + 3 complementares) | **37, todas «Basada en preguntas de examen»** |
| Banco geral, bloco 03 («(N preguntas)») | 29 | **39** (as 2 complementares retiradas do bloco ficam aqui) |
| Total da matéria (banco, declarado) | 276 | **286** |
| Basadas en examen (declarado) | 223 | **234** (+10 novas +1 reclassificada) |
| Variantes/complementares (declarado) | 53 | **52** |
| Verdadero/falso (declarado) | 10 | 10 (a V/F «erosão × úlcera» fica só no banco) |
| `quiz-item` no arquivo | 548 | **566** (+10 bloco, +10 banco, −2 retiradas do bloco) |

Resumo das 65: **10 entram** (ao fim do bloco + cópia idêntica no banco), **6 trocam o formato** no mesmo lugar (MC → completar/citar/resposta curta, com ponte `data-guard-previous-stem-sha1`), **19 já existiam** (1 era «complementar» e passa a rótulo de prova) e **30 descartadas** por duplicata ou MC equivalente.

## Complementares do bloco (decisão 3: ≥10 de prova → retirar todas)
- Retiradas do bloco, **mantidas no banco geral**: nº16 «Variante: Zollinger-Ellison × Ménétrier» e nº17 V/F «erosão × úlcera».
- nº14 «H. pylori antral → úlcera duodenal/hipersecreção ácida» é a 03.063 da fonte: deixa de ser complementar e passa a «Basada en preguntas de examen» (mesmo precedente da 01.069).

## Ajustes de texto de aluno
- **Sem expor padrão de prova (8-A.2-B):** o nº5 (biopsia de toda úlcera gástrica; 03.047) dizia «según la cátedra» no enunciado, na alternativa e na explicação; reescrito sem isso, **mesma alternativa correta**, com ponte `data-guard-previous-stem-sha1`. O nº21 (tinciones), que também citava «la cátedra», foi substituído pela 03.009 sem essa menção.
- **Ensino acrescentado ao resumo (8-A.2):** só uma frase na seção 3 (tinciones de H. pylori): «(Robbins cita además Giemsa, la plata de Warthin-Starry y la inmunohistoquímica)», para amparar a ressalva da 03.009. Todos os outros pontos cobrados já estavam no resumo (regiões da gastrite autoimune, neoplasias, doenças autoimunes associadas, complicações da EUP, aguda × crônica, úlcera de Cushing, base da úlcera, 80% de anticorpos, atrofia multifocal). Nenhum id, âncora, grifo, nota ou traço foi tocado.
- Resíduo pré-existente, **não alterado** (fora do escopo): no resumo do bloco há duas frases genéricas «La regla de examen está…» e «El examen cuenta con que las confundas». Sugiro à auditoria decidir se se neutralizam em outra PR.

## Tabela 03.NNN → decisão
| Fonte | Decisão / destino |
|---|---|
| 03.001 | descartada: duplicata de nº18 (citar 2 hallazgos micro de H. pylori: neutrófilos intraepiteliales + plasmocitos) |
| 03.002 | ENTROU (citar: cuerpo/fondo × antro na autoimune) |
| 03.003 | já existia (nº29, citar 2 cambios do epitelio na autoimune) |
| 03.004 | descartada: duplicata de 03.029 (T CD4+ contra H⁺/K⁺-ATPasa); o mesmo caso clínico segue na 03.016 |
| 03.005 | já existia (nº22, citar autoanticuerpos) |
| 03.006 | ENTROU (citar: adenocarcinoma + carcinoide na autoimune) |
| 03.007 | substitui formato → completar «neutrófilos intraepiteliales» (substitui MC nº2) |
| 03.008 | substitui formato → resposta curta «úlceras de Curling» (substitui MC nº19, localização de Curling) |
| 03.009 | substitui formato ⚠ → citar 2 tinciones (substitui MC nº21); resposta registrada «azul de metileno + plata», ressalva de Robbins explicada na resposta |
| 03.010 | descartada: duplicata de nº27/03.012 (linfoma MALT como neoplasia de H. pylori); o vínculo folículos → MALT está no resumo |
| 03.011 | descartada: duplicata de nº28/03.022 (atrofia + metaplasia → displasia → adenocarcinoma) e nº24 |
| 03.012 | já existia (nº27) |
| 03.013 | descartada: duplicata de 03.029 (T CD4+ vs. bomba de prótons) |
| 03.014 | já existia (nº22) |
| 03.015 | já existia (nº26) |
| 03.016 | substitui formato → resposta curta «hipoclorhidria/aclorhidria» (substitui MC nº9, mesmo caso clínico) |
| 03.017 | já existia (nº25, completar localização da úlcera péptica) |
| 03.018 | descartada: duplicata de 03.019 (úlcera por H. pylori → teste do aliento/ureasa positivo) |
| 03.019 | substitui formato → resposta curta «teste do aliento com urea positivo» (substitui MC nº20) |
| 03.020 | ENTROU ⚠ (citar macro benigna; ressalva de Robbins: o tamanho não distingue por si só) |
| 03.021 | descartada: duplicata de nº3 (úlceras de estrés ↔ shock/sepsis/trauma grave, tabela do resumo). Reconferida na correção da auditoria: a nº3 é MC «Basada en preguntas de examen» que a própria fonte traz como MC de prova (asociación INCORRECTA, 03.051 no pack); logo não se aplica a troca de formato e a decisão se mantém |
| 03.022 | já existia (nº28) |
| 03.023 | ENTROU (citar 2 diferenças úlcera aguda × crônica: sem cicatriz/vasos; reepitelização) |
| 03.024 | ENTROU (citar 2 doenças autoimunes associadas) |
| 03.025 | já existia (nº18) |
| 03.026 | ENTROU (citar 2 complicações da EUP além da hemorragia: perfuração, obstrução) |
| 03.027 | descartada: duplicata de 03.028 (atrofia multifocal + metaplasia como consequências da pangastrite) e nº24 |
| 03.028 | ENTROU (completar: atrofia multifocal · hipoclorhidria · células caliciformes · adenocarcinoma) |
| 03.029 | ENTROU (completar: T CD4+ · H⁺/K⁺-ATPasa · 80%) |
| 03.030 | ENTROU (completar: úlcera de Cushing → intracraniana · esôfago/estômago/duodeno · perfuração) |
| 03.031 | ENTROU (completar: base fibrosa, vasos engrossados e trombosados) |
| 03.032 | substitui formato → completar «displasia» (substitui MC nº11) |
| 03.033 | descartada: duplicata de nº7 e nº8 (anemia megaloblástica/perniciosa da autoimune) |
| 03.034 | já existia (nº23, MC prostaglandinas/AINE) |
| 03.035 | descartada: MC equivalente de 03.008 (queimados → duodeno proximal) |
| 03.036 | descartada: MC equivalente de 03.008 |
| 03.037 | descartada: MC equivalente de 03.008 |
| 03.038 | descartada: MC equivalente de 03.030 (Cushing) e nº15 (mecanismo vagal) |
| 03.039 | descartada: duplicata de nº6 (neutrófilos intraepiteliales + plasmocitos) |
| 03.040 | descartada: duplicata de nº27 (MALT + adenocarcinoma intestinal) |
| 03.041 | descartada: duplicata de nº27 (MALT ↔ H. pylori) |
| 03.042 | descartada: duplicata de nº27 |
| 03.043 | já existia (nº24, sequência de progressão) |
| 03.044 | descartada: duplicata de nº29/03.003 (atrofia difusa + metaplasia intestinal na autoimune) |
| 03.045 | descartada: duplicata de 03.002, 03.006 e nº7 (hipergastrinemia/carcinoide; cuerpo-fondo) |
| 03.046 | descartada: duplicata de nº4/03.020 (critérios de benignidade) |
| 03.047 | já existia (nº5; enunciado reescrito sem «según la cátedra», ponte de enunciado, mesma correta) |
| 03.048 | descartada: MC equivalente de 03.019 |
| 03.049 | já existia (nº1) |
| 03.050 | descartada: MC equivalente de 03.007 (nº2 substituída) |
| 03.051 | já existia (nº3) |
| 03.052 | já existia (nº4) |
| 03.053 | já existia (nº6) |
| 03.054 | já existia (nº7) |
| 03.055 | já existia (nº10) |
| 03.056 | descartada: MC equivalente de 03.032 (nº11 substituída) |
| 03.057 | já existia (nº12) |
| 03.058 | já existia (nº13) |
| 03.059 | já existia (nº15) |
| 03.060 | descartada: MC equivalente de 03.008 (nº19 substituída) |
| 03.061 | descartada: MC equivalente de 03.019 (nº20 substituída) |
| 03.062 | descartada: MC equivalente de 03.009 (nº21 substituída) |
| 03.063 | já existia como «complementar» (nº14): reclassificada como prova |
| 03.064 | já existia (nº8) |
| 03.065 | descartada: duplicata de nº24/03.028 (atrofia multifocal × difusa) e nº7 |

## Pontos para auditoria
- **Guard local contra a base da #925** (`origin/claude/ap2-tema02`): HARD_FAIL `questoes-removidas` (2 chaves) = exatamente as 2 complementares retiradas do bloco (decisão 3 de José; seguem no banco). Também aparece `rename-enunciado-invalido` para 3 pontes **do tema 01** («Completá el cuadro… VHS», «Una mujer de 55 años… nódulo», «Citá los hallazgos… leucoplasia»): artefato da pilha, pois a base já contém a troca; nenhuma ponte do tema 03 é apontada. **Contra `origin/main`:** só `questoes-removidas` (6 = 2 complementares dos blocos 01, 02 e 03) e o aviso informativo `enunciado-renomeado`. HTML equilibrado (3096 `<div>` = 3096 `</div>`), 43 assets ok.
- **⚠ 03.009** (tinciones): resposta registrada «azul de metileno + plata»; a explicação traz a ressalva (Robbins: Giemsa, plata de Warthin-Starry, IHQ; não menciona azul de metileno).
- **⚠ 03.020** (benignidade): resposta registrada inclui «tamaño pequeño»; a explicação traz a ressalva (Robbins: o tamanho não distingue; mais firmes são borda nítida, base limpa, pregas radiantes; toda úlcera gástrica se biopsia).
- **Reconstrução de enunciados:** em 03.028–03.032 a extração do PDF desordenou a posição das lacunas; reconstruí as lacunas a partir da **resposta registrada** (nenhuma resposta alterada). Nenhuma questão com «[no recuperada]» foi inserida (03.035, única com alternativa D não recuperada, foi descartada). As 10 novas e as 6 trocas são de formato curto/completar/citar (sem alternativas), logo não há gabarito de MC a variar (8-A.7); as MC existentes mantiveram letra e ordem.
- Não rodei teste em navegador; só validação estrutural, comparação bloco × banco (idênticos exceto as 2 complementares só do banco) e Guard.
- Decisões de julgamento que o auditor pode rever: 03.021 (descartada por nº3), 03.010/03.011/03.027 (descartadas por nº27/nº28/03.028), 03.031 (entrou apesar da proximidade com 03.023: cobra vasos engrossados/trombosados e cicatriz da úlcera ativa), 03.050/03.056 (MC de prova trocadas por completar 03.007/03.032, como no tema 02).


## Correção da auditoria do Claude 1
- Duas frases do resumo do bloco 03 reescritas sem mencionar «examen» (G0 / 8-A.2-B): «La regla que las separa está en la última columna: …» e «Es fácil confundirlas.». Ids e âncoras intactos.
- 03.021: nº3 é MC de prova no mesmo formato (veio como MC na fonte, 03.051); decisão mantida. Contagens inalteradas (nenhuma questão criada ou removida).
