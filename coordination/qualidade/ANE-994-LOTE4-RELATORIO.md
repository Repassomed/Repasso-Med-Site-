# Anestesiología · #994 · Lote 4: parcial práctico de fármacos (lei 8-A, decisão 13)

**Executor:** Claude 4 (gerente/executor temporário, rodada horária) · 08/12/2026 ~23:15 UTC · branch `claude/anestesio-provas-994-lote4`
**Arquivo do site:** `netlify/functions/materias-privadas/anestesiologia.html` (único)
**Regras aplicadas:** 8-A.1 (duplicatas), 8-A.1-B + decisão 14, 8-A.2 (cobertura: resumo ensina → questão cobra; decisão 9), 8-A.4 (rótulo), 8-A.5 (forma real de cobrança), 8-A.9 (preservação), 8-A.10 (contagens), decisão 8 (literatura prevalece), decisão 13 de José (o parcial prático vira questão «de examen»).

## Fonte

| Foto (id Drive) | Conteúdo | Uso |
|---|---|---|
| `81857fcf…` (`1GB2pseF0wIDj1Cw7e16Lx2BfPin7Ee9f`) | UCP · Anestesiología · 7.º semestre · **segunda parcial práctica**, 04/11/2026 · Dra. Gabriela González. «El estudiante deberá describir **dos fármacos** relacionados con la anestesiología», sorteados de uma lista de **10**: dexametasona, morfina, manitol, amiodarona, fentanilo, propofol, paracetamol, atropina, adrenalina, midazolam. **Critérios (1 p cada):** 1. nombre y clasificación farmacológica · 2. mecanismo de acción · 3. indicaciones clínicas · 4. dosis y vías de administración · 5. efectos adversos y contraindicaciones | Lida integralmente (imagem). Sem gabarito (prova oral/escrita aberta). |
| `8. Fármacos_P2.pdf` (`1YWFZEXMAVEn56q1KH_Ku5kye83HkbROt`) | Ficha da cátedra dos mesmos 10 fármacos | Releitura completa para o gabarito (classificação, indicações, posologia, contraindicações, RAM). |

## Decisões (10 itens = 10 fármacos da lista)

Forma real de cobrança (8-A.5): **pergunta aberta** «Describí el fármaco X: [5 critérios]», resposta organizada nos 5 critérios. Cada aluno recebeu 2 dos 10 por sorteio → cada fármaco é um item de prova.

| Fármaco | Auditoria de duplicatas (8-A.1) | Decisão | id · destino |
|---|---|---|---|
| Dexametasona | `q-ane237` cobra só a não extrapolação da dose oral → relacionada mas distinta | **NOVA** | `q-ane286` · aneb20 + banco |
| Morfina | `q-ane227`/`q-ane231` (antídoto), `q-ane208` Bloque 06 (efeitos dos opioides) → cobram pontos isolados; ninguém cobra mecanismo nem a ficha integrada | **NOVA** | `q-ane287` |
| Manitol | `q-ane235` (indicações) → distinta | **NOVA** | `q-ane288` |
| Amiodarona | `q-ane233` (dose), `q-ane236` (CI) → distintas | **NOVA** | `q-ane289` |
| Fentanilo | `q-ane227`, `q-ane231` → distintas | **NOVA** | `q-ane290` |
| Propofol | `q-ane230` (CI «huevo, soya») → distinta | **NOVA** | `q-ane291` |
| Paracetamol | `q-ane229` (antídoto), `q-ane238` (dose máx.), Bloque 06 → distintas | **NOVA** | `q-ane292` |
| Atropina | `q-ane234` (caso bradicardia + CI) → distinta | **NOVA** | `q-ane293` |
| Adrenalina | `q-ane232` (dose anafilaxia) → distinta | **NOVA** | `q-ane294` |
| Midazolam | `q-ane228` (antídoto), `q-ane231` → distintas | **NOVA** | `q-ane295` |

Teste da 8-A.1 («um aluno que acertou a existente pode errar a nova?»): sim em todos — nenhuma questão do site cobra **mecanismo de ação**, e nenhuma cobra a ficha integrada. **Decisão 14 não se aplica:** nenhuma complementar cobre o mesmo objeto avaliativo (as complementares cobram pontos isolados e continuam úteis como treino fino); nada foi substituído nem apagado (8-A.9).

**Resultado:** 10 itens · **10 novas** · 0 reformuladas · 0 duplicatas · 0 pendências.

## Resumo (8-A.2 + decisão 9)
O Bloque 08 ensinava família, indicações, riscos, antídotos e as doses de 5 fármacos, mas **não ensinava mecanismo de ação** de nenhum e não trazia dose/via de morfina, fentanilo, propofol, midazolam e paracetamol VO/IV completos. Acrescentada a seção **«4 · La ficha completa: mecanismo de acción, dosis y vías»** (tabela dos 10 + «Para no confundir» propofol × midazolam e morfina × fentanilo), antes de «Puntos a dominar». Texto neutro: descreve os 5 critérios como estrutura de estudo, sem mencionar prova nem professora (G0 / 8-A.2-B).

## Fontes do gabarito e pontos para o Codex conferir
- **Classificação, indicações, posologia, contraindicações, RAM:** ficha da cátedra (transcrição fiel).
- **Mecanismo de ação** (a ficha não traz): farmacologia clássica consensual — μ/Gi (Ca²⁺ pré, K⁺ pós), GABA-A (propofol: potencia; BZD: ↑ frequência de abertura), paracetamol central + via serotoninérgica (mecanismo «no aclarado del todo»), antagonismo muscarínico competitivo, α1/β1/β2, bloqueio de K⁺ + Na⁺/Ca²⁺/antiadrenérgico, osmótico (BHE íntegra), receptor de glicocorticoide/transcrição.
- **Doses de literatura onde a ficha não dá cifra** (rotuladas «como referencia» no site): fentanilo 1–2 µg/kg IV analgésico na indução; propofol 1,5–2,5 mg/kg IV indução. Valores-padrão de manual.
- **Midazolam:** a ficha diz «1 mg cada 30 s» para sedação consciente. Pela decisão 8 (literatura prevalece) o site ensina **doses de 1 mg IV administradas lentamente, escaladas com precaución, esperando o efeito antes de repetir**, e cita a frase da ficha entre aspas — não se ensina repetir 1 mg a cada 30 s.
- **Adrenalina:** contraindicações da ficha mantidas; acrescentado que no paro/anafilaxia com risco de vida o benefício supera esses riscos (consenso).
- **Dexametasona:** acrescentada a profilaxia de NVPO, já ensinada no Bloque 05 (aneb16).

## Contagens (8-A.10)
284 → **294** · **59 de exámenes · 235 complementarias** (comentário do topo, título e chips do banco, parágrafo do banco «primer y segundo parcial teórico y parcial práctico de fármacos», nota final, intro do quiz do Bloque 08 [22: 10 exame], subtítulo do Bloque 08 no banco [22]). Ordem «examen antes de complementarias»: as 10 entraram no topo do quiz do bloco e do tramo do banco (`ordem.py corrigir` → 0 grupos a reordenar). Banco = corpo (294 = 294, mesma ordem, cópias idênticas, ids únicos). HTML equilibrado. Flashcards inalterados (327).

## Cartão de Merge
- **Tarefa:** #994 lote 4 (último lote; com ele as 12 fotos do Gabriel estão todas no site).
- **Arquivos:** `anestesiologia.html`, este relatório.
- **Testes:** contagem corpo × banco, cópias idênticas, ids únicos, ordem, HTML equilibrado, Guard local.
- **Riscos:** conteúdo de literatura sem página citável (o projeto não tem literatura de anestesiologia); conferir os pontos acima.
- **Pode mesclar quando:** Codex sem P0/P1 e Guard 🟢/🟡.

## Revisão por agente separado (política de revisão §2-B, 08/12 23:45 UTC)
Sem P0/P1. Mecanismos e doses de referência confirmados; bloco = banco. P2 aplicados: amiodarona ganhou hipotensão (IV rápida) e toxicidade pulmonar/hepática; paracetamol — o NAPQI se forma sempre e o glutatião o neutraliza (esgota-se na sobredosis); «Para no confundir» — propofol e midazolam atuam em sítios diferentes do GABA-A (por isso o flumazenil não reverte o propofol). P2 opcionais não aplicados: midazolam (ressalva já resolvida), adrenalina acra (texto da ficha), propofol × ovo (já atribuído à ficha, sem generalizar).
