# Farmacología I · Bloque 16 (Macrólidos y Tetraciclinas) — revisão editorial · 23/12/2026

**Executor:** Claude 4 (rodada horária) · **Arquivo:** `farmacologia.html`, seção `#macrolidos` (+ 1 flashcard nas 2 cópias) · **Grupo B** (ensino novo).

## Fonte
**Material da cátedra encontrado:** `Compilado de Farmacología I - resúmenes, slides y cuestionario.pdf` (Drive `1KvPNQnC0NaqjFVmoTk1aOacgfYpLmZD-`, 229 págs.), **págs. 194–207** = slides «Antibióticos: macrólidos y tetraciclinas» (todas conferidas como imagem; o texto é legível). Literatura-base para o que a cátedra não traz (Katzung; Goodman & Gilman; CDC/AAP para doxiciclina em crianças).

> **Achado importante para o programa:** as rodadas dos B11–B15 registraram «sem aula da cátedra no Drive», mas esse compilado tem os slides da cátedra pelo menos de **cefalosporinas** (págs. ~185–193; ex.: alergia cruzada «10–20 %» pela cátedra × «riesgo real bajo» no site, sem a divergência declarada), **aminoglucósidos e sulfonamidas** (págs. 208+). Proposta: reconferir B14/B15 com ele numa PR própria e usá-lo no B17.

## O que mudou (fonte → bloco → decisão → destino)
| Achado | Decisão |
|---|---|
| Lead: macrólidos só «bacteriostáticos» | Cátedra (pág. 198): bacteriostático/**bactericida conforme a concentração** → lead e flashcard «Macrólidos» (2 cópias) |
| Grupo e origem do nome ausentes | Anel de lactona macrocíclico; eritromicina, **roxitromicina**, azitromicina, claritromicina (págs. 195–196) |
| Mecanismo genérico | Translocação do peptidil-ARNt do sítio A ao P (pág. 197); margem: não associar com clindamicina/cloranfenicol (mesmo sítio) |
| Espectro só «atípicos» | Gram+ (estreptococos A/B/C, pneumococo, viridans; enterococo ~50 % resistente), atípicos, *Campylobacter*; vias respiratórias altas (págs. 198–199) |
| Diferenças entre os macrólidos só numa legenda de figura | Tabela por fármaco: espectro extra (claritro: *H. pylori*; azitro: *H. influenzae*, gonococo), cinética (eritro não entra no SNC, hígado→bilis, não teratogênica; azitro t½ > 40 h; claritro/azitro mais estáveis em ácido e mais intracelulares), CYP3A4/QT (literatura) |
| Cátedra: absorção ↓ 50 % com alimentos (azitro e claritro) | Mantida como da cátedra + **nota de literatura** (depende do fármaco/presentação) |
| Adversos dos macrólidos só no `pk-mini`/figura | Parágrafo rotulado (motilina, estolato → hepatite colestásica, QT, CYP3A4) |
| Tetraciclinas: espectro e membros incompletos | Cátedra: gram+/gram−, aeróbios e anaeróbios; rickettsias, *Coxiella*, *Borrelia*, *Brucella*, *Mycoplasma*, clamídias, *Legionella*, *Ureaplasma*; demeclociclina; doxi/mino mais lipófilas (págs. 203–205) |
| Farmacocinética das tetraciclinas não ensinada | Tabela da cátedra (absorção 60–80 / 95 / 100 %; t½ 6–12 × 16–18 h; eliminação renal, biliar sobretudo minociclina); quelação explicada; nota de literatura: doxiciclina não renal → usável na IR (coerente com o flashcard «segura en insuficiencia renal») |
| Adversos das tetraciclinas: a cátedra dá GI e disbacteriose; o site só tinha dentes/fotossensibilidade | Cátedra 1º + tabela de literatura (dentes/osso, fotossensibilidade, esofagite, hepatotoxicidade, Fanconi com vencida, minociclina vestibular) |
| Contraindicação «embarazo/<8 años» repetida 7× (margem, flow, tabela «Desde cero», key-box exam, key-box danger, key-box exceção, legenda) | Um só key-box com regra + exceção (rickettsiose grave; CDC; AAP aceita cursos ≤ 21 dias); key-box exam e «y así hay que responderla» fora; legenda «la única excepción» → «la excepción más importante» |
| «Desde cero» com tabela que repetia a prosa | Só lembrete (70S × 80S) |
| Figura 3 dentro da `quiz-section`; figura 2 no meio das tetraciclinas | Fig. 2 no passo dos macrólidos; fig. 3 antes do quiz |
| «Siguen el enfoque de la materia…» | Fora |

## Verificações
- 191 quiz-items **byte a byte iguais** (nenhuma questão alterada; a cópia do banco também). Cobertura 8-A.2 das 5 questões: ensinadas antes do quiz.
- 456 flashcards (mesmo número); 1 ajustado nas 2 cópias.
- Seção: `<div>` 56/56, `<table>` 3/3, 3 figuras, 0 depois do início da `quiz-section`.
- Supabase (só leitura): grifos de `farmacologia` só em `pk`/`pd`/`sna`; 0 traços → nada no bloco.
- Revisor separado: **0 P1**; 5 P2 aplicados (eliminação da doxiciclina como nota de divergência logo abaixo da tabela da cátedra; claritromicina também renal — literatura; CYP3A4/QT sem repetir a tabela; «embarazo/<8 años» sem repetir na tabela e na legenda; flashcard «Macrólidos — adversos» sem contradizer a azitromicina, 2 cópias) + P3 aplicados (estolato na legenda da fig. 2; t½ da azitromicina na coluna certa; motivo da regra da AAP; castelhano). P3 não aplicados (opcionais): pseudotumor cerebri, t½ da claritromicina do slide (cortada no PDF), nota do enterococo, posição da figura 1, fusão de 2 flashcards quase iguais das tetraciclinas + lácteos.
- Guard local: HTML equilibrado, gabaritos válidos, assets existem.
