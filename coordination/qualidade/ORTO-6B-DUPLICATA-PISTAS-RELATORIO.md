# Ortopedia · tarefa 6b — duplicata q-orto276 × q-orto449 e pistas em q-orto155 / q-orto172

**Data:** 09/12/2026 · Claude 4 (rodada horária) · grupo B (questões reformuladas)
**Origem:** achados do enxugamento (`ORTO-ENXUGAR-COMPLEMENTARES-RELATORIO.md`, §«Achados de conteúdo»).
**Arquivo:** `netlify/functions/materias-privadas/ortopedia.html` — cada questão alterada no **bloco** e na cópia idêntica do **banco** (`#bancoorto`).

| id | Bloco | Problema | Decisão (8-A.1-B / 8-A.6-C) |
|---|---|---|---|
| q-orto276 | otb01 | Duplicata exata de q-orto449 (mesma pergunta «pinzamiento», ambas complementares) | Canônica = **q-orto449** (mais completa, mantida intacta). q-orto276 **reformulada no lugar, mesmo id**, para um ponto ensinado e não cobrado: o que representam os **osteofitos** (resumo bloco 01, «los cuatro signos»). Gabarito b). |
| q-orto155 | otb11 | Só a correta começava por «tráfico» → a ordem nunca era testada; enunciado sem âncora | Distratores reconstruídos (3 começam por tráfico; d) testa caídas × tráfico); sem convergência de posições. Enunciado ancorado: «Según la cátedra». Nota de literatura na explicação (GBD 2016/registros: caídas lideram no mundo e em idosos; violência > deporte em alguns países). Gabarito mantido em a). |
| q-orto172 | otb12 | Correta era a única com «túnel carpiano» e a mais longa | Lista de 6 em todas as alternativas; cada distrator troca 2 itens por complicações de **outra** fratura (NAV do polo proximal do escafoides, paralisia radial com mão caída, embolia grasa), em arranjo 2–2 por posição (sem «maioria» que denuncie a correta). Todos os conceitos ensinados antes. Gabarito mantido em b). |

**Contagens:** nenhuma muda (mesmo número de questões, mesmos rótulos; 462 ids `q-orto`, únicos; 924 quiz-items; `<div>` 6679/6679).

**Verificação:**
- Autoauditoria: bloco = banco (byte a byte, salvo o id); letra da resposta = texto da alternativa; diff restrito às 3 questões × 2 cópias.
- Revisão por agente separado: 1.ª passada achou P1 em q-orto172 (pista «odd one out»: só a correta sem «necrosis avascular») → corrigido; 2.ª passada achou P1 em q-orto155 (ordem contestada pela literatura sem âncora na cátedra) → corrigido com «Según la cátedra» + nota. Restam só P2.

**Pendências registradas (fora do escopo desta PR):**
- Bloco 11: o resumo (l. ~14011) e a questão de prova q-orto319 afirmam «causa más frecuente: tráfico» sem a ressalva da literatura → incluir na **PR da nota de literatura do bloco 11** (junto com «la intervención inmediata no mejora el pronóstico» × AO Spine 2017).
- Erro de digitação «graduóa» (4 ocorrências, bloco 01 e banco) → correção mecânica (grupo A).
- P2: «distrofia simpática refleja» agrupada em «del nervio» no resumo do radio distal (SDRC tipo I não tem lesão nervosa) → revisar na próxima passagem do bloco 12.

**Guard:** as cópias do banco não têm id; cada uma recebeu `data-guard-previous-stem-sha1` (ponte auditável para o enunciado anterior), e os gabaritos originais foram mantidos (q-orto155 = a, q-orto172 = b, q-orto276 = b) para a ponte valer. Guard local: 🟡 (só avisos habituais de Ortopedia).
