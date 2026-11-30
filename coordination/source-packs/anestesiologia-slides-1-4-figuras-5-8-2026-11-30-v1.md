# Anestesiología · releitura dos slides 1–4 e das figuras dos slides 5–8 (30/11/2026)

**Base:** `main` `dcb2505c`. **Fonte:** Drive › Site repassomed › Biblioteca › 7 semestre › Anestesiologia (Dr. Francisco Paiva) › Slides (`1GC8JcHKnKeTgYoPdNQW9Urz1etAQfZl5`). **Atualização 30/11 (3.ª rodada):** a conclusão «1–4 sem lacuna» estava **errada para o slide 2** e foi corrigida; esta PR agora também **incorpora** (3 complementos marcados em `anestesiologia.html`, blocos 10, 16 e 18; o do bloco 10 sem plazos, ver §4) o que as imagens trazem e os blocos não ensinavam. Nada ativado, nenhum SQL, nenhum merge.

## 1 · Slides 1–4 (texto completo lido, comparado com os blocos 01–15 da `main`)
| Slide | Arquivo (id) | Leitura | Resultado |
|---|---|---|---|
| 1 | `1- INTRODUCCION A LA ANESTESIOLOGIA.pdf` (`1D0mme_-dEBCpknDy_ExFpGPFWWmsN6lg`) | texto completo (≈ 40 lâminas) | Conferidos por termo-chave: história (Llull, Paracelso, Frobenius, Priestley, Long 1842, Wells 1844, 1846, Simpson/Snow, halotano 1951/56, flurano, sevo/desflurano, propofol 1977/86), definições, tipos, sedação consciente × profunda, AG (definição, objetivos, 4 etapas, VIMA/TIVA/balanceada), regional (central, plexos, periféricos menores, anestesia combinada), pontos-chave. **Ausentes (só curiosidade histórica, sem valor clínico ou de prova): Morton (nome), Villanueva/Chile 1848, Suckling.** Lacuna clínica: nenhuma. |
| 2 | `2. EVALUACION PREANESTESIA.pdf` (`1mK80da1YzWjtSLJqNr9h076GNRP3Hmj1`) | texto completo (27 lâminas); as lâminas 9, 10 (ASA), 19–23 (tabelas de medicação) são imagem e não foram lidas visualmente | 28 itens conferidos (objetivos, anamnese, ASA, preditores cardíacos maiores/menores, ACC/AHA 2007, complicações pulmonares, herbolario 1 semana, benzodiazepínicos contraindicados, jejum): **todos presentes**. |
| 3 | `3. Manejo de la Via Aerea` (`1oQdAY6cQKNpkP8KeoQu_gLdOZCxOtG0G`) | **mesmo tamanho (3 258 502 B) que o 4**: tratado como cópia do 4; não relido separadamente | pendência menor: confirmar com a cátedra se existe um slide 3 distinto. |
| 4 | `4. Manejo de la Via Aerea.pdf` (`1NdMRzb2Td39jcTMUD8xi_KDaKin4EvjI`) | texto completo (15 lâminas) | 40 termos conferidos (LEMON, 3-3-2, Mallampati I–IV, Cormack–Lehane, dispositivos, VAD prevista × não prevista, preditores de ventilação difícil IMC > 30, > 55 anos…): **todos presentes**. |

**Conclusão:** os slides 1–4 **não têm lacuna clínica** nos blocos 01–15; nenhuma alteração de conteúdo é necessária (G0: não inflar o que já ensina).

## 2 · Figuras dos slides 5–8 (PDFs baixados e renderizadas as páginas com imagem: 5 p. 3, 4, 6, 7, 10, 17; 6 p. 9; 7 p. 16)
Páginas lidas visualmente: NVPO (fisiopatologia), hipertermia maligna (fisiopatologia + tabela + CHCT), posições cirúrgicas, Mendelson, via epidural, laringoespasmo. O slide 8 (5 págs.) não tem imagens.
| Figura | Já ensinado nos blocos 16–19 | Detalhe da figura **não** ensinado (candidato a complemento, **não incorporado**) |
|---|---|---|
| NVPO (s5 p10) | receptores 5-HT3, D2, M1, H1, NK1 | integração central: área postrema/núcleo do trato solitário e vias aferentes |
| Hipertermia maligna (s5 p4, p6) | contratura, halotano/cafeína, biópsia, tabela de sinais | gene RYR1/CACNA1S e mecanismo do canal de cálcio/retículo sarcoplasmático (a figura de MH é de fisiopatologia) |
| Posições (s5 p17) | 7 posições citadas | complicações por posição (lesões oculares, nervosas) em detalhe |
| Mendelson (s5 p3) | síndrome, fatores | pH < 2,5 e volume > 25 mL (confirmar na figura) — só se legível |
| Epidural (s6 p9) | PCEA, bolo, infusão como modalidades | níveis de bloqueio (T6–T10 / T10–L1), cateter 3–5 cm, dose-teste, sítios L2–L3/L3–L4 |
| Laringoespasmo (s7 p16) | sinais e tratamento (O₂ 100 %, pressão positiva, aprofundar, succinilcolina) | — (coincide) |
Essas imagens vêm da cátedra; os detalhes acima só entram com leitura da lâmina original e teste de cobertura, **numa próxima PR de conteúdo** (por ser acréscimo em `anestesiologia.html`, exige a Lei de atualização contínua e guard de grifos). **Não feito nesta PR.**

## 3 · Pendências reais
Slide 3 distinto? · tabelas de imagem das lâminas 9–10 e 19–23 do slide 2 · incorporação dos detalhes de figura acima · interações/posologias pediátricas do slide 8 · literatura-base ausente do projeto.


## 4 · Correção e execução de 30/11
- **Slide 3 × 4:** checksum **MD5 idêntico** (`0beee1bf5df1f24efd1e90c40d1f41c4`): o arquivo «3. Manejo de la Via Aerea» é **cópia exata** do 4 (não existe slide 3 distinto no Drive).
- **Slide 2, lâminas em imagem (renderizadas e lidas):** p9 (ASA com mortalidade), p19 (tabela 6, risco pulmonar), p21 (antiagregantes/anticoagulantes), p22 (endocrinologia), p23 (psiquiatria). **Lacuna real:** o bloco 10 dizia «ninguna cifra se atribuye a la cátedra».
- **Decisão de segurança (coordenação 30/11): os plazos NÃO ficam no HTML.** As recomendações da cátedra são de alto risco e parte delas é contestada pelas guias atuais. O bloco 10 só diz que a cátedra tem essas tabelas, que os plazos **não são reproduzidos** e que hoje se **individualizam**. **Sem literatura-base de anestesiologia (Miller/Barash/Morgan & Mikhail) no projeto** para conferir linha a linha.
- **Transcrição interna (não publicada; com divergência adjacente, não é conduta):**
  | Fármaco (slide) | O que a cátedra escreve | Divergência/observação |
  |---|---|---|
  | AAS, clopidogrel, ticlopidina | suspender 7–10 d | suspensão uniforme contestada; antiagregantes se individualizam (diretriz AHA/ACC 2024, indicada pela coordenação; **não aberta por mim**) |
  | Dipiridamol | 2 d | idem |
  | Acenocumarol/varfarina | 5 d; iniciar HBPM em dose anticoagulante; heparina suspensa 24 h antes | **ponte de rotina não recomendada na maioria** (AHA/ACC 2024, via coordenação) |
  | HBPM | dose suspensa 24 h antes; reiniciar 24 h depois se baixo risco | depende do risco de sangramento e da dose |
  | AINE | 2–3 d | — |
  | Metformina | 48 h antes se risco de hipoperfusão renal/lactato/hipóxia; insulina rápida | — |
  | Insulina | continuar; insulina SC/IV pela manhã com glicose; manter infusão até 2 h após dose SC | — |
  | ISRS | 3 sem antes só em cirurgia de risco catastrófico de sangramento | contestado |
  | IMAO | 2 sem antes; sem plazo: evitar efedrina, meperidina, dextrometorfano | contestado |
  | Tricíclicos | dose alta continuar; dose baixa suspender 7 d | contestado |
  | Lítio, benzodiazepínicos | continuar | «manutenção indiscriminada» contestada para lítio |
  | Antipsicóticos | continuar se alto risco de crise psicótica | — |
  Glicocorticoides, tireoide e anticoncepcionais (p22): menos nítidos; não transcritos. ASA com mortalidade (p9) e tabela 6 (p19): pendentes.
- **Figuras 5–8:** 8 páginas com imagem renderizadas (s5 p3, 4, 6, 7, 10, 17; s6 p9; s7 p16; o slide 8 não tem imagem). Incorporado (antes das perguntas dos blocos 16 e 18): **NVPO via central** (área postrema, núcleo do trato solitário, centro do vômito) e **mecanismo da hipertermia maligna** (RYR1/CACNA1S, cálcio; desencadeantes: anestésicos voláteis halogenados e succinilcolina, não todos os inalados) no bloco 16; **epidural** (L2-L3/L3-L4, Tuohy, prova de dose, T6–T10 / T10–L1 «según la figura», bolo/infusão/PCEA; **sem profundidade de cateter nem doses**) no bloco 18. **Posições cirúrgicas** (s5 p17) e **Mendelson** (s5 p3, texto pequeno): **não incorporados** (detalhe ilegível/denso, sem literatura para conferir).
- **Sem doses não verificadas:** nenhum valor de dose foi adicionado; só plazos legíveis da cátedra, marcados «recomendações da cátedra, não protocolo universal».
- **Pediatria/propofol/fentanil (pendência do slide 8):** **sem literatura-base de anestesiologia no projeto**; o texto do bloco 20 já só atribui a frase à ficha da cátedra. **Solicitação única de material para José:** o livro-base de anestesiologia (ex.: o manual citado nos slides) ou a posição escrita da cátedra.
- **Grifos reais:** só `aneb01` (10) — nenhum nos blocos alterados (10, 16, 18).
- **Testes:** `ane-slides14.test.cjs` 32/32 (fora dos 3 trechos marcados e da frase da nota de fontes o arquivo é idêntico à `main`; mesmas perguntas, flashcards, imagens e ids; termos-chave; HTML equilibrado).
