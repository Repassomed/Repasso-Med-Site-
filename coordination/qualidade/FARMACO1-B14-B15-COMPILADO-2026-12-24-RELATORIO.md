# Farmacología I · B14 (penicilinas) e B15 (cefalosporinas) reconferidos com a cátedra — 24/12/2026

**Executor:** Claude 4 (rodada horária). **Grupo B** (ensino novo, divergência cátedra × literatura).

## Fonte
`Compilado de Farmacología I - resúmenes, slides y cuestionario.pdf` (Drive `1KvPNQnC0NaqjFVmoTk1aOacgfYpLmZD-`, 229 págs.):
- págs. 158–179: introdução aos antibióticos, penicilinas, inibidores de β-lactamase, carbapenémicos;
- págs. 180–182: vancomicina, bacitracina;
- págs. 183–193: cefalosporinas (núcleo cefem, gerações, RAM, orais, meningite, eliminação).

Os B14 e B15 tinham sido revisados (#1472, #1479) só pela literatura, porque a aula não tinha sido achada. Literatura de apoio: Goodman & Gilman; Mandell; AAAAI/ACAAI Drug Allergy Practice Parameter 2022 (reatividade cruzada).

## O que mudou (fonte → bloco → decisão)
| Cátedra | Destino | Decisão |
|---|---|---|
| Anel β-lactâmico + tiazolidínico = ácido 6-aminopenicilânico; radicais → semissintéticas (pág. 166) | B14, parágrafo novo «Cómo están hechas» | lacuna fechada; ensina também o distrator «tiazolidínico» da questão do Cuestionario 1 |
| Penicilina G: C. diphtheriae, Clostridium, T. pallidum, Borrelia; não enterococo; resistência em pneumococo/gonococo/meningococo (pág. 172) | B14, tabela das famílias | acrescentado |
| Procaína IM c/12 h; benzatínica 29–30 dias (pág. 173) | B14, tabela | «alrededor de un día / varias semanas» → cifras da cátedra (literatura: 12–24 h) |
| Distribuição: todos os tecidos salvo SN, próstata, humor aquoso; eliminação 90 % secreção tubular / 10 % FG sem biotransformação (pág. 173) | B14, «En el cuerpo» | acrescentado |
| Meticilina (tóxica, não se usa), oxacilina, cloxacilina, dicloxacilina, nafcilina; menos ativas no que a G cobre (pág. 174) | B14, tabela | acrescentado |
| Aminopenicilinas: H. influenzae, E. coli, meningococo, P. mirabilis, gonococo, enterococo (pág. 175) | B14, tabela | acrescentado |
| Carbenicilina, ticarcilina, piperacilina «carboxipenicilinas»; Proteus; Klebsiella (pág. 176) | B14, tabela | acrescentado + nota (piperacilina = ureidopenicilina na literatura) |
| Carbapenémicos, imipenem/cilastatina, vancomicina, bacitracina (págs. 178–182) | B14, subseção nova «Otros antibióticos que actúan sobre la pared» | lacuna fechada (o flashcard da vancomicina não tinha ensino antes). Mecanismo da vancomicina pela literatura (D-Ala-D-Ala), porque o slide fala em «síntesis de fosfolípidos de la membrana», o que a literatura não sustenta |
| Núcleo cefem = β-lactâmico + dihidrotiazínico (pág. 184) | B15, «Desde cero» | acrescentado |
| Gerações e nomes (cefalotina, cefradina, cefaclor, cefamandol, cefonicid, cefmetazol, cefoperazona, cefpiroma) (págs. 186–189) | B15, tabela | acrescentados |
| «1.ª gen no tiene actividad contra S. aureus productor de β-lactamasa» (pág. 186) | B15, nota de literatura | **divergência declarada**: a cefazolina resiste à penicilinase estafilocócica e cobre SAMS |
| Alergia cruzada pelo anel β-lactâmico, **10–20 %** (pág. 190) | B14 key-box, B15 tabela, explicação da V/F do B15, «Errores frecuentes» do Cuestionario 1 | **divergência não declarada resolvida**: cátedra 1º (anel, 10–20 %), literatura depois (≈1–2 %, cadeia R1). Gabaritos iguais |
| Orais que se absorvem bem (pág. 191); meningite: tratamento inicial em adultos, > 3 meses, imunodeprimidos até a cultura (pág. 192); eliminação renal salvo ceftriaxona e cefoperazona = biliar (pág. 193) | B15, «Meningitis» e «En el cuerpo» | acrescentados |

## Verificações
- 191 enunciados (`quiz-question`) byte a byte iguais; alternativas, `data-correct` e `checkTF` iguais; flashcards iguais.
- Tags equilibradas no delta (`div`, `table`, `tr`, `td`, `p`, `strong`, `i`, `em`).
- Supabase (só leitura): 0 grifos, notas ou traços em `penicilinas`, `cefalosporinas`, `cuestionario1` (os grifos de `farmacologia` estão só em `pk`, `pd`, `sna`).
- Fora do escopo (fica para PR própria): análise 8-A.1-B das V/F quase iguais de alergia cruzada (B14 × B15) e do B12.

## Revisor separado (24/12)
0 erro de atribuição à cátedra (todas as frases «según la cátedra» conferidas com o PDF). Aplicados: **1 P1** — 3.ª geração «muy poca actividad sobre grampositivos» rotulada como cátedra + nota (vale para a ceftazidima; ceftriaxona/cefotaxima seguem ativas contra estreptococos e pneumococo); **P2** — cifra atual ≈1–2 % também no B14 e no Cuestionario 1, frase da cátedra sobre o mecanismo da vancomicina mantida com a literatura ao lado, ertapenem sem *Pseudomonas*, enterococo «poco activas» (não «no cubren»), resistência de meningococo atribuída à cátedra, cefepima só «algunos» bacilos resistentes (AmpC; não BLEE/carbapenemasas); **P3** — sujeito da frase da meningite, redação da linha antiestafilocócica, *S. aureus* «productor de penicilinasa». Codex (24/12 00:06): 1 P1 aplicado — nefrotoxicidade da vancomicina e monitorização (função renal e níveis), como nota de literatura. Não aplicados (opcionais): biodisponibilidade das orais, nome atual do «hombre rojo», efeito inóculo da cefazolina.
