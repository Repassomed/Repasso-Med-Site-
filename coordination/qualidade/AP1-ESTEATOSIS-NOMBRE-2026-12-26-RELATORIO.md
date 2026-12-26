# AP I · esteatose metabólica: um só nome no arquivo (26/12/2026)

**Tarefa:** P3 do revisor da #1608 — o arquivo usava três nomes para a mesma doença («hígado graso no alcohólico», EHGNA, NASH sem a nomenclatura atual) e ainda dizia «Alcohol — causa #1 mundial» e «causa principal el ALCOHOL», contra o que a #1608 já corrigiu (Robbins: álcool e esteatose metabólica são as **duas** causas mais frequentes).
**Arquivo:** `netlify/functions/materias-privadas/anatomia-patologica.html` (só ele).
**Fontes:** Robbins (causas da esteatose); consenso Delphi AASLD/EASL/ALEH 2023 (NAFLD → MASLD; NASH → MASH).

| Onde | Antes | Depois | Cópias |
|---|---|---|---|
| `#lesion`, prosa | «el hígado graso no alcohólico» | «la esteatosis metabólica o EHGNA (…; desde 2023 se la denomina MASLD)» | 1 |
| `#acumulacoes`, prosa | «la EHGNA (esteatosis metabólica…)» | + «desde 2023 se la denomina MASLD» | 1 |
| Explicação da questão «¿Cuál … más asociada a la esteatosis hepática?» | «Alcohol — causa #1 mundial (las toxinas…)» | «una de las dos causas más frecuentes, junto con la esteatosis metabólica (EHGNA); sus metabolitos alteran el metabolismo lipídico» | 2 (bloco + banco) |
| Mesma explicação | «esteatohepatitis (NASH)» | «(NASH, hoy también llamada MASH)» | 2 (bloco + banco) |
| Flashcard «Esteatosis hepática» | «causa principal el ALCOHOL» | «causas más frecuentes: ALCOHOL y esteatosis metabólica (EHGNA)» | 2 (acumulacoes + mazo) |

**Não muda:** nenhum enunciado, alternativa ou gabarito (437 `class="quiz-item"` antes e depois). A questão «Hombre de 73 años… alcoholismo crónico» continua com a resposta «Consumo de alcohol».
**Grifos (Supabase, só leitura):** `lesion` 1 (o «📚» do título) e `acumulacoes` 4 (títulos «Cuerpos de Russell», «GLUCÓGENO») — nenhum nos trechos alterados; banco e mazo sem grifos.
**Revisão:** agente separado — 0 P1, 0 P2; 3 P3: (1) apresentar MASLD já na primeira menção → aplicado; (3) «también se la llama» → «se la denomina» (MASLD não é sinônimo exato) → aplicado; (2) unificar «antes llamada «no alcohólica»» das linhas 966/5564 → não aplicado (correto como está).
**Grupo B** (redação de explicação médica) → Codex.
