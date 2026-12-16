# Ligação das ilustrações do Work ao layout novo (15/12/2026)
Fonte: PRs #1260/#1261/#1262 (issue #1254), arquivos em `assets/art/<slug>/` (capa.webp, bloco-NN.webp, lateral-NN.webp).
- `rm-layout.js`: `ART` (slug → ids das seções com arte) gera `ART_HERO` (capa.webp) e insere `figure.rm-l2-blockart` **como irmã anterior de cada seção** (fora da seção: âncoras de grifo/caneta intactas). Mapeia por id de seção (lista em `ART`; seções auxiliares sem arte). Erro de imagem remove a figura. `detach()` remove as figuras. Só roda onde o layout novo está ligado (hoje: conta preview de José).
- Matérias: semiologia-ii (10), medicina-familiar (8), anestesiologia (9). Próximas: acrescentar uma linha em `ART` quando o Work entregar.
- `hero.svg` (recorte vetorial meu) removido; capa = arte do Work.
- Laterais (lateral-NN.webp) ainda não ligadas: precisam de posição definida por José (post-its/títulos).
- Não testado em navegador autenticado (matéria privada): José deve ver Semiología II, Medicina Familiar e Anestesiología no preview.

- 15/12: laterais ligadas como «selo» circular no canto inferior da ilustração do bloco (rodízio lateral-01..03; alterna lado). José autorizou a posição à minha escolha.

- 16/12: Dermatología (#1278) e Oftalmología (#1282) ligadas ao layout (mapa ART, ids de seção do LEIA-ME). Neurología (#1279) e Ortopedia (#1291) seguem retidas até o Work refazer 3 imagens cada.
