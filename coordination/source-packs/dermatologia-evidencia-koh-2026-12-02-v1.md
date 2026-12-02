# Dermatología · evidencia de literatura para o KOH (02/12/2026) — só documentação

**Escopo:** registro de fonte. **Nenhum arquivo do site foi alterado.** O texto atual do bloco 06 já ensina «a amostra se toma do borde activo, no do centro» e as causas de KOH falso negativo; até aqui essa regra constava como «ensino clássico sem fonte atribuída» (pack `dermatologia-revisao-integral-2026-10-v1.md`, pendências (xi) e (xv)). Esta nota registra a fonte que a sustenta. Acesso: PubMed Central (`pmc.ncbi.nlm.nih.gov`), lido por mim em 02/12/2026 (§1); as fontes da §2 foram lidas pela coordenação.

## 1 · O que ficou comprovado
| Afirmação do site (bloco 06) | Fonte | Trecho lido (tradução literal mínima) | Resultado |
|---|---|---|---|
| A amostra do raspado se toma do **borde activo** da lesão | PMC9051725 · «Evaluating diagnostic utility of PAS stained skin scrape cytology smear in clinically suspected superficial cutaneous mycoses» (Métodos: técnica de obtenção do raspado) | «scrapings were taken from the active edges of lesion with the help of a scraper or edge of a slide» (após limpar com álcool) | **CONFERE** |
| Idem | PMC4965208 · «Isolation, Identification, and In Vitro Antifungal Susceptibility Testing of Dermatophytes from Clinical Samples at Sohag University Hospital» (Métodos: coleta) | escamas colhidas «from the erythematous, peripheral, actively growing margins of the lesions by scraping across the inflamed margin … into the apparently healthy tissue»; pelos arrancados com pinça (sem cortar, porque a infecção está na raiz) | **CONFERE**; também apoia «pelos rotos con pinza» |
| Técnica do KOH: raspado sobre lâmina, lamínula, 1–2 gotas de KOH 10 %, aquecimento suave e 5–10 min | PMC9051725 (mesma seção: «Technique for KOH preparation») | descrição do método | **CONFERE** (o site cita KOH 5–20 % do Atlas; 10 % está dentro da faixa) |

## 2 · Fontes complementares confirmadas pela coordenação ChatGPT (parecer 7334179501)
**Declaração de acesso:** as fontes desta seção foram **lidas pela coordenação**, não por mim. Da rede do agente, `dailymed.nlm.nih.gov`, `aafp.org` e `pubmed.ncbi.nlm.nih.gov` não respondem, e a PMC passou a pedir reCAPTCHA (inclusive PMC7375854). Registro o que a coordenação reportou e não finjo leitura.

| Ponto | Fonte | Seção / dado reportado pela coordenação | Uso |
|---|---|---|---|
| KOH: coleta na margem ativa (tinea corporis) | PMC7375854, revisão de *tinea corporis* · https://pmc.ncbi.nlm.nih.gov/articles/PMC7375854/ | revisão clínica; confirma a margem ativa como local de coleta | apoio adicional à §1 |
| KOH: amostragem insuficiente → falso negativo | AAFP 2014 · https://www.aafp.org/afp/2014/1115/p702 (seção KOH) | amostra insuficiente como causa de resultado falso-negativo | **fecha** a pendência «muestra escasa» (antes sem fonte lida) |
| Isotretinoína: prevenção de gravidez | bula oficial DailyMed · https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=28948c32-a598-4bb5-bdb5-efbd87214d98 | pelo menos **1 mês antes, durante e 1 mês depois**; programa norte-americano de prevenção, com métodos e testes segundo o protocolo | fonte **complementar oficial de segurança** |
| Acitretina: prevenção de gravidez | bula oficial DailyMed · https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=85507f6c-f802-479e-bacc-624b5136d092&type=display | pelo menos **1 mês antes, durante e pelo menos 3 anos depois** | idem |
| Acitretina: conversão a etretinato com álcool | bula oficial DailyMed · https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=993a5325-cd10-4450-b5ea-1c0a90510df6 | em presença de álcool a acitretina se converte em etretinato | idem |

Classificação: **fontes complementares oficiais de segurança (bulas norte-americanas)**. **Não** são livro-base da cátedra nem protocolo paraguaio; os prazos dependem do país/protocolo local. Não se acrescentam doses.

## 3 · Coerência do site e do banco com essas fontes (conferido em 02/12 na `main` `d00e2e29`, sem alterar nada)
| Onde | Texto atual | Resultado |
|---|---|---|
| Bloco 03, quadro «sistémicos» | «La isotretinoína exige anticoncepción desde 1 mes antes, durante todo el tratamiento y 1 mes después. La acitretina, 3 años después: en presencia de alcohol se reesterifica a etretinato…» | **COERENTE** |
| Cartão «Acitretina · la advertencia» (e resumo do bloco: «anticoncepción hasta 3 años después») | «Evitar el embarazo durante el tratamiento y hasta 3 años después…» | **COERENTE** (a fonte diz também «1 mês antes»; o cartão não nega, só omite) |
| Bloco 08 (acné) | «la isotretinoína exige anticoncepción y prueba de embarazo; nunca se asocia a tetraciclinas (hipertensión intracraneal)» | **COERENTE** com o uso seguro; esse ponto de tetraciclinas não consta nas bulas consultadas pela coordenação: segue como complemento clássico, sem alteração |
| `q-derma31` (acitretina, mulher fértil) | chave **c** «mientras la toma y durante tres años después» | **COERENTE**; chave intacta. Distratores não afirmam prazos falsos |
| `q-derma08-01` | retinoide tópico como base do acné | não depende destas fontes |
Nenhum erro real encontrado: **não há PR de correção**. Nenhuma chave foi tocada.

## 4 · Lacunas que continuam abertas (sem inventar)
- Bloco 08 (acné/rosácea): não há slide da cátedra; segue conferido só contra o Atlas e marcado como complemento.
- Doses e esquemas de isotretinoína/acitretina: não incluídos de propósito (sem fonte da cátedra; não é objetivo do bloco).
- Fluorescência «verde o amarillenta en la base del pelo», «raspar sempre o borde» como regra e outras da lista curta do pack de outubro: seguem como estavam.

## 5 · Limites
Não alterei o site, o padrão visual, o banco de questões nem a ativação. Só documentação.
