# Regras do layout novo (José, 15/12/2026) — lote 1
- **Infográfico fora das vinhetas:** vinheta do título do bloco e «medalhões» da capa agora usam só a arte do Work (`window.RM_ART`, exposta por `rm-layout.js`): `bloco-NN` no título, `lateral-0N` nos medalhões; sem arte ⇒ logotipo (título) / sem medalhões (capa). Nunca recorte de infográfico.
- **Títulos do índice:** sem emojis (layout e tema) e SEM «…» (clamp removido: título e descrição completos).
- **Numeração dos blocos (Anestesiología):** o número vinha do índice da lista de menu (contava placeholder oculto e itens de repaso ⇒ 02, 07, …). Agora: número do próprio título («Bloque 03») ou ordem entre blocos reais.
- **«Vídeos»:** `details.video-collapsible.rm-mas-complementarias` é «Más preguntas complementarias» (reaproveita a classe), não vídeo ⇒ excluído da contagem em rm-layout, rm-materia-nav, rm-modes.
- **Leitura:** bloco «LO QUE MÁS CAE» (texto claro sobre fundo escuro) e conteúdo de células de tabela (p/li/div/span com 19–20px) normalizados no tema (`rm-materia-sistema.css`).
- Pendentes deste pedido: banco geral em 3 modos; títulos «iguais aos da cátedra»/abreviar (hoje mostra completo); ilustração de capa para Medicina Familiar (confirmar após teste).
