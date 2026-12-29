# QA · pendências do QA das 27 matérias (29/12/2026)

Origem: pendências do `QA-PADRAO-27-2026-12-29-RELATORIO.md` (#1716). Base: `main` (4f2575b).
Método: harness `tools/qa/browser-qa/layout/serve.cjs`, `get-pilot-flags` simulada `{layout:true, visual:true}`, slug em `RM_CATALOGO`; Chromium do sistema + `playwright-core` e `ffmpeg-static` em `/tmp` (fora do repositório).

## Item 1 · Rótulo «UNIDAD ·» vazio

Só `assets/rm-materia-sistema.css`. Medi o DOM (`.rm-sis-ulab`, visível ou não) antes e depois, a 1280 e 390 px.

| Matéria | Achado | Correção |
|---|---|---|
| internacionalizacion-interculturalidad | **Pior do que no QA:** no menu lateral o grupo REPASO (portada «R») vem **antes** do grupo único de blocos. A regra existente `.rm-l2-tree-tools + .rm-sis-ulab--side` escondia justamente o rótulo REPASO e deixava o «UNIDAD» visível. | Troquei a regra por `.rm-sis-ulab--side ~ .rm-sis-ulab--side { display:none }` (esconde o 2.º rótulo da lateral, o «UNIDAD»; o REPASO fica). |
| embriologia | Lateral e índice já estavam certos (rótulo escondido). Faltava a regra das telas de modo (Infografías · Preguntas · Flashcards), que Guaraní, Medicina Legal etc. já têm. | Acrescentei `.rm-nav-modeidx .rm-nav-mh + .rm-sis-idx-g > .rm-sis-ulab { display:none }`. Não capturei a tela de modo; a regra é a mesma das outras matérias. |

Resultado medido (lateral, 1280 e 390 px): embriologia — «UNIDAD» oculto, REPASO visível (igual ao antes); INTER — antes «UNIDAD» visível e REPASO oculto, depois REPASO visível e «UNIDAD» oculto. Índice: «UNIDAD ·» oculto nas duas, antes e depois.
Capturas: `QA-PENDENCIAS-2026-12-29/antes-*` e `depois-*` (capa, 1280 e 390).

## Item 2 · Ativação intermitente do tema (só relatório)

Cada matéria, 20 cargas novas (contexto novo, 1280 px), contando as sem `data-rm-tema` quando o harness sinaliza «pronto». O `p.html` espera um tempo fixo (`wait`) e só depois marca `__ready`.

| Matéria | espera 2500 ms | espera 300 ms |
|---|---|---|
| internacionalizacion-interculturalidad | 0/20 | 1/20 (ativou depois) |
| medicina-familiar | 0/20 | 0/20 |
| dermatologia | 0/20 | 0/20 |
| anatomia-patologica-practica | 0/20 | 0/20 |
| histologia-i | 0/20 | 0/20 |

**Conclusão:** com espera controlada a taxa é 0/100; com espera curta a falha aparece e some sozinha. Isso aponta para **corrida do harness** (o QA anterior capturou com muitas cargas e a CPU compartilhada, e o tema atrasou). Não reproduzi nenhum caso em que o tema nunca ativa. A ativação é assíncrona (`avaliar` → `pedir` → `carregar` → `carregarSistema` → `attach`) e leva algumas centenas de ms.

**Risco real, não provado (código, só descrição):** em `assets/rm-pilot.js`
- `pedir()` (linhas ~66-96): se `token()` vem nulo (sessão ainda não pronta) ou o `fetch` falha, grava `st.lastFail` e devolve `{layout:false}`; durante `COOLDOWN_MS` (30 s) toda nova avaliação cai nesse retorno sem perguntar ao servidor. A matéria fica sem tema até a próxima troca de aba depois do cooldown.
- `carregar()` / `carregarSistema()` (linhas ~152-178): erro de rede em qualquer dos scripts grava `{layout:false}` por slug (`carregar`) e não repete.

Correção proposta (não aplicada, fora do escopo): em `avaliar`, quando `pedir` falhar por token nulo, reagendar uma nova avaliação depois do cooldown (ou ao receber `onAuthStateChange`), em vez de esperar a próxima troca de aba. Hoje o alvo seria `rm-pilot.js` ~linha 73 (`if (!t) {…}`) e a linha ~95 (`.catch`). Precisa de teste com sessão real, que este runner não tem.

## Testes
- `sistema.test.cjs`: 124/124 OK.
- `nav-sistema.test.cjs`: 216 OK, 0 falhas.
(Rodei com `executablePath` do Chromium do sistema por parâmetro temporário; os arquivos de teste ficaram sem alteração.)

## Limites
- Item 1: a tela de modo de embriologia não foi capturada.
- Item 2: sem sessão/Supabase reais; taxa medida só no harness.
