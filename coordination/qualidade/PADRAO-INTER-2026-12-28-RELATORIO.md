# Padronização visual · lote 3 · Internacionalización e Interculturalidad · 28/12/2026

Tarefa do gerente (issue #1684). Base: `main` (já com #1707 e #1708). Arquivos tocados: `assets/rm-materia-sistema.js` (função `clasificarIC` + entrada nova em `TEMAS`), `assets/rm-materia-sistema.css` (bloco novo escopado) e este relatório + capturas. Nenhum HTML de matéria, id, questão, flashcard, texto, `rm-pilot.js`, `index.html`, teste, pagamento, auth ou Supabase foi alterado. `internacionalizacion-interculturalidad` já estava em `CANDIDATAS` de `rm-pilot.js`; faltava só o descritor e o CSS.

## O que entrou
| Item | Decisão |
|---|---|
| Classificação | `ici01…ici11` = blocos 01–11 (cap = cor 1–6 em rodízio); `iciportada` (capa/abertura com conteúdo próprio) = repaso «R», como a portada de Neurología. |
| Unidades | Nenhuma: o conteúdo não tem «UNIDAD X» (`unidades: {}`). Rótulo único «UNIDAD ·» escondido no índice e nas telas de modo, como em Dermatología/Neurología. |
| `sub` | «Cultura · Derecho a la salud · Migración · Medicina guaraní · Sistema de salud del Paraguay» (títulos reais dos blocos 01, 03, 04, 08 e 11). |
| `miga` | `['Guía de estudio', 'Internacionalización e Interculturalidad']`. |
| Cores | Oliva-ouro: acento `#6B6410`, escuro `#4F4A0B`, superfície `#ECEBD0`, lateral `#F6F5E4`. Não repete nenhum acento das outras matérias. Contraste do acento sobre a superfície 5,02:1 e sobre a lateral 5,53:1 (AA). A paleta dos capítulos (1–6) é a padrão do sistema. |
| Vinhetas | `vigDir: null`: cada bloco usa o logo oficial (sem inventar imagem). |

## Medalhões
`assets/art/internacionalizacion-interculturalidad/` só tem `bloco-01…11.webp` (ver `LEIA-ME.txt`); **não existe `lateral-01..03`**, que é o que a capa usa por posição. Solução mais simples, sem criar imagem: `medallones: []` (capa sem medalhões), igual a Medicina Familiar, Dermatología, Neurología e Fisiopatología II. Quando houver `lateral-01..03` aprovadas, basta preencher a lista (rótulos `t` conferidos contra a imagem, como no lote 2).

## Varredura de itálico/fonte
Com o tema ativo, nenhum elemento de `#rm-l2-side`, `[data-rm-ui]`, `[data-rm-sis]` ou `.rm-sis-idx` sai em itálico (0 achados); o itálico serifado do subtítulo da capa é o desenho do tema. Não precisou de regra extra.

## Testes
- `sistema.test.cjs`: 124/124 OK.
- `nav-sistema.test.cjs`: 216 OK, 0 falhas.
- Este runner não tem Playwright nem ffmpeg: usei `playwright-core` com o Chromium do sistema e `ffmpeg-static`, instalados só em `/tmp` (fora do repositório).
- Capturas `antes-`/`depois-` em 1280 e 390 px em `PADRAO-INTER-2026-12-28/`. O «antes» é a matéria sem tema (`rm-sis` inativo); o «depois» tem `data-rm-tema="internacionalizacion-interculturalidad"`. Fontes do Google não carregam no sandbox (caem nas do sistema); o título grande vem do catálogo simulado.

## Para o gerente conferir
1. Na lateral, o rótulo «UNIDAD» do grupo de blocos continua visível quando a portada «R» vem antes dele (o CSS só esconde o rótulo colado às ferramentas). É o mesmo comportamento de Neurología, que também tem portada; esconder exigiria mudar o JS do módulo, fora do escopo.
2. A conferência cobre capa, índice e lateral a 1280 e 390 px; não comparei tabelas, perguntas e notas dentro do conteúdo. Vale uma olhada na prévia.
3. Não mexi em `rm-pilot.js` nem `index.html`; se a tag de versão precisar subir para invalidar cache, fica fora desta tarefa.
