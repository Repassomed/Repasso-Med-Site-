/* =====================================================================
   REPASSO MED · rm-materia-sistema.js
   Sistema visual de matérias (1 esqueleto + 8 componentes + 1 tema por matéria)

   Só é carregado por rm-pilot.js, e só quando o servidor responde
   `visual: true` (get-pilot-flags, por UID autenticado) E o Layout V2 já
   anexou na matéria do piloto (hoje: semiologia-ii). Para todo o resto do
   mundo este arquivo nunca chega a ser baixado.

   O QUE FAZ (e só isso)
     · Pinta a matéria com o tema aprovado (piloto de Semiología II):
       classe `rm-sis` no <html>, `data-rm-tema` + `rm-sis-s` na aba.
       TODA a aparência vive em rm-materia-sistema.css, lida a partir de
       variáveis `--rm-*`; este arquivo só decide QUEM recebe QUE classe.
     · Lê os DADOS REAIS do DOM (títulos, unidades, contagens de
       preguntas/tarjetas/infografías/tablas/sonidos): nada é digitado aqui.
     · Monta a UI DERIVADA (sempre com [data-rm-ui], fora do índice de
       marca-texto e das âncoras da tinta): vinheta + etiqueta + meta do bloco
       (C-03), etiqueta «TABLA» (C-05), capa T1 + medalhões, rótulos do índice
       lateral (L1-COLOR) e da faixa, grade «Índice de la materia».

   O QUE NÃO FAZ
     · Não move, clona, reescreve nem apaga nenhum nó didático. Texto,
       ids, âncoras, quiz-item, flashcard, audio, tabelas: intactos.
       Em conteúdo só acrescenta atributos data-rm-* (removidos no detach).
     · Não toca no motor de marcação/caneta, no Supabase, no áudio, nem em
       pagamentos/autenticação. Não grava nada em lugar nenhum.
     · Não inventa progresso, notas nem contagens.
     · Qualquer erro em attach() ⇒ detach() completo e o Layout V2 segue
       como estava (rm-pilot.js).

   COMO ADICIONAR OUTRA MATÉRIA (depois, em PR própria)
     1. tema em rm-materia-sistema.css (bloco [data-rm-tema="slug"]: 6 cores
        de capítulo + tons derivados, superfície, lateral, marcador);
     2. entrada em TEMAS abaixo (slug, unidades, medalhões, vinhetas);
     3. liberar o slug em rm-pilot.js / get-pilot-flags.js.
     Nenhum componente muda: eles só leem as variáveis do tema.
   ===================================================================== */
(function () {
  'use strict';
  if (window.RMSistema) return;

  var ROOT = document.documentElement;
  var FONTES = 'https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400..800;1,7..72,400..800&display=swap';

  /* ------------------------------ temas ------------------------------ */
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* Classificação padrão dos ids de seção: `<slug>-bNN` (bloque), `-guia`, `-tablas`, `-banco`, `-flashcards`.
     cap = índice (1..6) na paleta de capítulos do tema (cíclico) · 'g' guia · 'r' repaso. */
  function clasificar(id) {
    var m = /-b(\d+)$/.exec(id);
    if (m) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: 'vb-' + pad(n) }; }
    if (/-guia$/.test(id))       return { tipo: 'guia',   n: '00', num: 0, cap: 'g', vig: 'vb-00' };
    if (/-tablas$/.test(id))     return { tipo: 'repaso', n: 'T',  num: -1, cap: 'r', vig: null };
    if (/-banco$/.test(id))      return { tipo: 'repaso', n: 'B',  num: -1, cap: 'r', vig: null };
    if (/-flashcards$/.test(id)) return { tipo: 'repaso', n: 'F',  num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Medicina Familiar (Nova Era): ids de seção sem o padrão `<slug>-bNN`. Os 8 temas são blocos numerados na ORDEM do conteúdo (01–08); o marcador do conteúdo repete «TEMA 06»
     em Crecimiento e Desarrollo, por isso a numeração do sistema vem da ordem real, não do texto do marcador. Cada Unidad compartilha uma família de cor (cap):
     I azul/petróleo · II ámbar/ocre/ciruela · III verde. O resto (confusiones, banco, flashcards, cierre) é «repaso». */
  var MF_ORDEM = ['aps', 'principios', 'familiograma', 'apgar', 'crisis', 'crecimiento', 'desarrollo', 'educacion'];
  var MF_CAP   = { aps: 1, principios: 2, familiograma: 3, apgar: 4, crisis: 5, crecimiento: 6, desarrollo: 6, educacion: 6 };
  var MF_REPASO = { 'portada-medfam': 'R', 'banco-medfam': 'B', 'flashcards-medfam': 'F', 'cierre-medfam': 'C' };
  function clasificarMF(id) {
    var i = MF_ORDEM.indexOf(id);
    if (i >= 0) return { tipo: 'bloque', n: pad(i + 1), num: i + 1, cap: MF_CAP[id], vig: null };
    if (MF_REPASO[id]) return { tipo: 'repaso', n: MF_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Biología (Nova Era): ids `bio01…bio16`; a numeração é a do id (= «BLOQUE NN» do conteúdo). Cada Unidad do marcador ganha uma família de cor (cap): I 1 · II 2 · VI 3 · IV–V 4 · III 5 · VII 6 · IX 1 · VIII 2 · X 3.
     Bloques 14–16 não têm figuras ⇒ viñeta = logo. Banco e flashcards gerais = repaso. */
  var BI_CAP = { 1: 1, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2, 7: 2, 8: 3, 9: 4, 10: 5, 11: 5, 12: 6, 13: 6, 14: 1, 15: 2, 16: 3 };
  var BI_REPASO = { bancobio: 'B', 'bio-flashcards': 'F' };
  function clasificarBI(id) {
    var m = /^bio(\d{2})$/.exec(id);
    if (m && BI_CAP[+m[1]]) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: BI_CAP[n], vig: n <= 13 ? 'vb-' + pad(n) : null }; }
    if (Object.prototype.hasOwnProperty.call(BI_REPASO, id)) return { tipo: 'repaso', n: BI_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Dermatología (Nova Era): ids `dermb01…dermb13` (a numeração é a do id = «Bloque NN» do conteúdo) + `dermcierre` (mazo general y ruleta = repaso). `dermportada` é a capa/abertura do conteúdo
     (não é um bloco). O conteúdo não tem «UNIDAD X»: nenhuma unidade é criada. Sem ilustrações aprovadas ainda ⇒ cada bloco usa o logotipo (vig: null). Cada bloco ganha uma das 6 cores (cap). */
  var DE_REPASO = { dermcierre: 'F' };
  function clasificarDE(id) {
    var m = /^dermb(\d{2})$/.exec(id);
    if (m && +m[1] >= 1 && +m[1] <= 13) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: null }; }
    if (Object.prototype.hasOwnProperty.call(DE_REPASO, id)) return { tipo: 'repaso', n: DE_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Neurología (Nova Era): ids `neub01…neub27` (a numeração é a do id = «BLOQUE NN» do conteúdo) + `banconeu` (banco general) e `revisaoneu` (mazo general) = repaso. `neuportada` (capa/abertura com conteúdo próprio, não é um bloco) entra como repaso «R» para ter card no índice, como a portada de Medicina Familiar.
     O marcador traz «UNIDAD I…XV» mas com repetições e saltos (UNIDAD VIII aparece em dois blocos; 19 é «COMPLEMENTO»): nenhuma unidade é criada, os 27 blocos entram numa lista única.
     Sem ilustrações aprovadas para vinhetas ainda (os 13 infográficos novos são figuras do próprio bloco, não recortes limpos) ⇒ cada bloco usa o logotipo (vig: null). Cada bloco ganha uma das 6 cores (cap). */
  var NE_REPASO = { neuportada: 'R', banconeu: 'B', revisaoneu: 'F' };
  function clasificarNE(id) {
    var m = /^neub(\d{2})$/.exec(id);
    if (m && +m[1] >= 1 && +m[1] <= 27) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: null }; }
    if (Object.prototype.hasOwnProperty.call(NE_REPASO, id)) return { tipo: 'repaso', n: NE_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Internacionalización e Interculturalidad (Nova Era): ids `ici01…ici11` (a numeração é a do id = «Bloque NN» do conteúdo) + `iciportada` (capa/abertura com conteúdo próprio, não é um bloco) = repaso «R».
     Sem «UNIDAD X» no conteúdo: nenhuma unidade é criada. A matéria só tem `art/…/bloco-NN` (sem `lateral-*`) e nenhuma viñeta aprovada ⇒ sem medalhões; cada bloco usa o logotipo (vig: null). Cada bloco ganha uma das 6 cores (cap). */
  var IC_REPASO = { iciportada: 'R' };
  function clasificarIC(id) {
    var m = /^ici(\d{2})$/.exec(id);
    if (m && +m[1] >= 1 && +m[1] <= 11) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: null }; }
    if (Object.prototype.hasOwnProperty.call(IC_REPASO, id)) return { tipo: 'repaso', n: IC_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Embriología (Nova Era): ids `emb01…emb13`; a numeração é a do id (= «BLOQUE NN»). Sem Unidades no conteúdo (o marcador é «BLOQUE NN · <tema>», Parcial 2 a partir do 08):
     cada tema de estudo compartilha uma família de cor (cap). emb14 = banco geral, emb15 = flashcards gerais (repaso). */
  var EM_CAP = { 1: 1, 2: 1, 3: 1, 4: 2, 5: 2, 6: 3, 7: 4, 8: 5, 9: 5, 10: 5, 11: 6, 12: 2, 13: 2 };
  var EM_REPASO = { emb14: 'B', emb15: 'F' };
  function clasificarEM(id) {
    var m = /^emb(\d{2})$/.exec(id);
    if (m && EM_CAP[+m[1]]) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: EM_CAP[n], vig: 'vb-' + pad(n) }; }
    if (Object.prototype.hasOwnProperty.call(EM_REPASO, id)) return { tipo: 'repaso', n: EM_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Fisiopatología I (Nova Era): ids sem o padrão `<slug>-bNN`; a numeração é a ORDEM real dos blocos do conteúdo (01–12). Unidad I = 11 blocos, Unidad II = anemias
     (rótulo vem do marcador «UNIDAD X» do conteúdo). Banco e flashcards gerais = repaso. */
  var FI_ORDEM = ['introduccion-fisio', 'inflamacion', 'hemorragia', 'cicatrizacion', 'edema', 'choque', 'anemias',
                  'globulos-brancos', 'coagulacao', 'asma-epoc', 'infecciones-respiratorias', 'infecciones-pulmonares'];
  var FI_REPASO = { 'prova-fisio': 'B', 'flashcards-fisio': 'F' };
  function clasificarFI(id) {
    var i = FI_ORDEM.indexOf(id);
    if (i >= 0) return { tipo: 'bloque', n: pad(i + 1), num: i + 1, cap: (i % 6) + 1, vig: 'vb-' + pad(i + 1) };
    if (FI_REPASO[id]) return { tipo: 'repaso', n: FI_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Farmacología I (Nova Era): ids sem número; a numeração é a dos TÍTULOS do conteúdo (01–17). As 3 seções «BASE» (SNA, adrenérgicos, colinérgicos) são ensino de base
     com título numerado e funcionam como bloco. Sem unidades no conteúdo. Tabla, cuestionario, banco e flashcards = repaso. */
  var FA_NUM = { pk: 1, pd: 2, sna: 3, 'placa-motora': 4, adrenergicos: 5, colinergicos: 6, 'adren-agon-antag': 7, 'beta-adrenergicos': 8, aines: 9,
                 opioides: 10, corticoides: 11, antihistaminicos: 12, anestesicos: 13, penicilinas: 14, cefalosporinas: 15, macrolidos: 16, aminoglucosidos: 17 };
  var FA_REPASO = { 'farmacos-clave': 'T', cuestionario1: 'P', 'prova-farmaco': 'B', 'flashcards-grales': 'F' };
  function clasificarFA(id) {
    if (Object.prototype.hasOwnProperty.call(FA_NUM, id)) { var n = FA_NUM[id]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: 'vb-' + pad(n) }; }
    if (Object.prototype.hasOwnProperty.call(FA_REPASO, id)) return { tipo: 'repaso', n: FA_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Medicina Legal (Nova Era): os ids NÃO seguem a numeração (`medlegb07` é o BLOQUE 05, `medlegdocu` o 03, `medlegninez` o 04…): o número do bloco vem do marcador «BLOQUE NN» do conteúdo (mapa abaixo), não do id.
     `medlegb00` é âncora oculta; `bancomedleg` (banco general) e `bancofcmedleg` (mazo general) = repaso (B, F); `bibliomedleg` (bibliografía y nota sobre las imágenes) = repaso (C, para ter card no índice); `medlegb00` (âncora oculta) = outro. O conteúdo mistura «PARCIAL 1/2» fora de ordem: nenhuma unidade é criada.
     Sem ilustrações aprovadas ainda ⇒ cada bloco usa o logotipo (vig: null). */
  var ML_NUM = { medlegb01: 1, medlegb02: 2, medlegdocu: 3, medlegninez: 4, medlegb07: 5, medlegb08: 6, medlegb09: 7, medlegb03: 8, medlegb04: 9, medlegb10: 10, medlegb05: 11, medlegb06: 12, medlegb11: 13, medlegb12: 14, medlegb13: 15, medlegb14: 16, medlegb15: 17 };
  var ML_REPASO = { bancomedleg: 'B', bancofcmedleg: 'F', bibliomedleg: 'C' };
  function clasificarML(id) {
    if (Object.prototype.hasOwnProperty.call(ML_NUM, id)) { var n = ML_NUM[id]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: null }; }
    if (Object.prototype.hasOwnProperty.call(ML_REPASO, id)) return { tipo: 'repaso', n: ML_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Semiología I (Nova Era): os ids NÃO seguem numeração (`introduccion-semio`, `signos-vitales`, …): a ordem dos 9 blocos é a do conteúdo (mapa abaixo). `prova-semio` (banco de preguntas) e
     `flashcards-semio` (flashcards generales) = repaso (B, F). O conteúdo mistura «UNIDAD I/IV/V» e «CLASE/BLOQUE» num marcador só: nenhuma unidade é criada. Sem ilustrações aprovadas ainda ⇒ cada bloco usa o logotipo (vig: null). */
  var SE_NUM = { 'introduccion-semio': 1, 'signos-vitales': 2, 'historia-clinica': 3, 'ectoscopia': 4, 'torax-resp': 5, 'torax-cv': 6, 'abdome': 7, 'manobras': 8, 'cabeza-cuello': 9 };
  var SE_REPASO = { 'prova-semio': 'B', 'flashcards-semio': 'F' };
  function clasificarSE(id) {
    if (Object.prototype.hasOwnProperty.call(SE_NUM, id)) { var n = SE_NUM[id]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: null }; }
    if (Object.prototype.hasOwnProperty.call(SE_REPASO, id)) return { tipo: 'repaso', n: SE_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Guaraní (Nova Era): ids `gnb01…gnb13` (numeração do id = «BLOQUE NN»); `gn00` é âncora vazia (hidden). O conteúdo não tem «UNIDAD» (o marcador traz «PARCIAL 1/2»):
     nenhuma unidade é criada. Banco e mazo geral = repaso. */
  var GN_REPASO = { bancognrl: 'B', mazognrl: 'F' };
  var GN_VIG = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 7: 1, 8: 1, 9: 1, 10: 1, 12: 1, 13: 1 };   // blocos com viñeta limpa (sem texto); 06 e 11 usam o logotipo
  function clasificarGN(id) {
    var m = /^gnb(\d{2})$/.exec(id);
    if (m && +m[1] >= 1 && +m[1] <= 13) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: GN_VIG[n] ? 'vb-' + pad(n) : null }; }
    if (Object.prototype.hasOwnProperty.call(GN_REPASO, id)) return { tipo: 'repaso', n: GN_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Anatomía Patológica II Práctica (Nova Era): 18 blocos `ap2pb01–ap2pb18` na ordem do conteúdo («BLOQUE NN · PARCIAL 1/2/FINAL · TEMA», sem «UNIDAD X»: nenhuma unidade é criada).
     `ap2pbanco` (banco geral de láminas), `ap2pmazo` (mazo + ruleta) e `ap2pcierre` (tabela integradora, bibliografía e créditos) = repaso (B, F, C). Vinhetas: 18 recortes das láminas
     (fotos de microscópio) do próprio conteúdo. */
  var AP2P_REPASO = { ap2pbanco: 'B', ap2pmazo: 'F', ap2pcierre: 'C' };
  var AP2P_VIS = { 15: 16, 16: 15 };   // ordem dos slides: pâncreas — adenocarcinoma (slide 13, id ap2pb16) antes de pancreatite (slide 14, id ap2pb15); ids intactos
  var AP2P_SEMVIG = { 21: 1, 23: 1, 24: 1 };   // blocos 21 (reprodutor feminino) e 23 (masculino): ainda sem foto identificada para a vinheta ⇒ logotipo (vig: null)
  function clasificarAP2P(id) {
    var m = /^ap2pb(\d\d)$/.exec(id);
    if (m) { var n = +m[1]; if (n >= 1 && n <= 24) { var v = AP2P_VIS[n] || n; /* número VISIBLE (slides 13→14: o id ap2pb16 = adenocarcinoma aparece como «Bloque 15»); a vinheta segue o id (o conteúdo) */ return { tipo: 'bloque', n: pad(v), num: v, cap: ((v - 1) % 6) + 1, vig: AP2P_SEMVIG[n] ? null : 'vb-' + pad(n) }; } }
    if (Object.prototype.hasOwnProperty.call(AP2P_REPASO, id)) return { tipo: 'repaso', n: AP2P_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Anatomía Patológica II (Nova Era): ids `ap2bNN` na ordem do conteúdo; o marcador é «BLOQUE NN · PARCIAL 1/2/FINAL · TEMA» (sem «UNIDAD X»: nenhuma unidade é criada).
     Banco geral (`bancoap2`) e mazo geral (`bancofcap2`) = repaso. `ap2biblio` (bibliografia) e `ap2intro` (guarda os grifos da antiga introdução, sem título próprio) NÃO são blocos, mas o módulo monta todas as `section.container`: entram no grupo REPASO (R = bibliografía, S = subrayados anteriores) em vez de um grupo «otro» solto. */
  var AP2_REPASO = { bancoap2: 'B', bancofcap2: 'F', ap2biblio: 'R', ap2intro: 'S' };
  function clasificarAP2(id) {
    var m = /^ap2b(\d\d)$/.exec(id);
    if (m) { var n = +m[1]; if (n >= 1 && n <= 8) return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: 'vb-' + pad(n) }; }
    if (Object.prototype.hasOwnProperty.call(AP2_REPASO, id)) return { tipo: 'repaso', n: AP2_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Farmacología II (Nova Era): ids `f2bNN` que NÃO seguem a ordem do conteúdo (f2b07 = «BLOQUE 06» corticoides, f2b06 = «BLOQUE 07» AINE; f2b14 = «BLOQUE 14» fecha a lista).
     A numeração é a do MARCADOR («— BLOQUE NN · PARCIAL …»), e a ordem do DOM já a respeita. Sem «UNIDAD X» no conteúdo: nenhuma unidade é criada.
     `f2b00` (introdução oculta) é «otro». Banco geral e mazo geral = repaso. Vinhetas: 12 recortes de infografías do próprio conteúdo; os blocos 12 e 14 não têm
     trecho limpo (só texto/diagramas) e usam o logotipo (vig: null). */
  var FA2_NUM = { f2b01: 1, f2b02: 2, f2b03: 3, f2b04: 4, f2b05: 5, f2b07: 6, f2b06: 7, f2b08: 8, f2b09: 9, f2b10: 10, f2b11: 11, f2b12: 12, f2b13: 13, f2b14: 14 };
  var FA2_SEMVIG = { 12: 1, 14: 1 };
  var FA2_REPASO = { f2b15: 'B', f2b16: 'F' };
  function clasificarFA2(id) {
    if (Object.prototype.hasOwnProperty.call(FA2_NUM, id)) { var n = FA2_NUM[id]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: FA2_SEMVIG[n] ? null : 'vb-' + pad(n) }; }
    if (Object.prototype.hasOwnProperty.call(FA2_REPASO, id)) return { tipo: 'repaso', n: FA2_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Anatomía I (Nova Era): 33 blocos `a1b01`–`a1b33` num grupo só (o conteúdo não tem unidades); o número é o do marcador «BLOQUE NN». Cor de capítulo por REGIÃO:
     1 generalidades (01–04) · 2 parede e diafragma do tórax (05–08) · 3 coração (09–11) · 4 vasos e vísceras do tórax (12–17) · 5 membro superior (18–28) · 6 pescoço (29–33).
     `bancoa1` = banco (B), `bancofca1` = cartões (F), `a1notas` = notas das ilustrações (N). `a1b00` (abertura vazia e oculta) e `a1bXX` ficam como «otro». */
  function clasificarA1(id) {
    var m = /^a1b(\d\d)$/.exec(id);
    if (m) {
      var n = +m[1];
      if (n >= 1 && n <= 33) return { tipo: 'bloque', n: pad(n), num: n, cap: n <= 4 ? 1 : n <= 8 ? 2 : n <= 11 ? 3 : n <= 17 ? 4 : n <= 28 ? 5 : 6, vig: 'vb-' + pad(n) };
    }
    if (id === 'bancoa1')   return { tipo: 'repaso', n: 'B', num: -1, cap: 'r', vig: null };
    if (id === 'bancofca1') return { tipo: 'repaso', n: 'F', num: -1, cap: 'r', vig: null };
    if (id === 'a1notas')   return { tipo: 'repaso', n: 'N', num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Anatomía Patológica I (Nova Era): a ORDEM do conteúdo (12 blocos). As 3 seções que o conteúdo deixa sem número nem unidade levam o número da seção anterior + letra
     (06A Calcificación, 06B Aterosclerosis, 08A Reparación) e a etiqueta «BLOQUE». `analise-guia` = guia («Ideas clave», 00). Banco e flashcards gerais = repaso. */
  var AP_ORDEM = [['introduccion', '01'], ['adaptacion', '02'], ['lesion', '03'], ['necrosis', '04'], ['apoptose', '05'], ['acumulacoes', '06'], ['calcificacion', '06A'], ['aterosclerosis', '06B'],
                  ['inflamacao', '07'], ['inflamacion-cronica', '08'], ['reparacion', '08A'], ['neoplasias', '09']];
  var AP_REPASO = { 'banco-oficiales-anato': 'B', 'flashcards-anato': 'F' };
  var AP_UN = { calcificacion: 'I', aterosclerosis: 'I', reparacion: 'II' };   // seções sem marcador de unidade: AGRUPAM com o bloco anterior (a etiqueta delas segue «BLOQUE»)
  function clasificarAP(id) {
    for (var i = 0; i < AP_ORDEM.length; i++) if (AP_ORDEM[i][0] === id) return { tipo: 'bloque', n: AP_ORDEM[i][1], num: i + 1, cap: (i % 6) + 1, vig: 'vb-' + AP_ORDEM[i][1].toLowerCase(), un: AP_UN[id] || null };
    if (id === 'analise-guia') return { tipo: 'guia', n: '00', num: 0, cap: 'g', vig: null };
    if (Object.prototype.hasOwnProperty.call(AP_REPASO, id)) return { tipo: 'repaso', n: AP_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Fisiopatología II (Nova Era): ids `fp2bNN` FORA da ordem do conteúdo (fp2b12 = «BLOQUE 03» EII, fp2b04 = «BLOQUE 04», fp2b03 = «BLOQUE 05», fp2b13 = «BLOQUE 06», fp2b14 = «BLOQUE 07»).
     A numeração é a do MARCADOR («BLOQUE NN · ÁREA · TEMA») e a ordem do DOM já a respeita. Sem «UNIDAD X» no conteúdo (o marcador traz a ÁREA: digestivo, hígado, riñón…):
     nenhuma unidade é criada. `fp2portada` (oculta, vazia) não é montada pelo módulo. Banco geral e mazo geral = repaso. Vinhetas: 9 recortes de infografías do próprio
     conteúdo; os blocos sem região de ilustração limpa (03, 04, 06, 07, 12) e os 15–24 (sem região de ilustração limpa) usam o logotipo (vig: null). Blocos 21 (fp2b21 · meningitis) , 22 (fp2b22 · encefalitis) , 23 (fp2b23 · ACV hemorrágico) e 24 (fp2b24 · ACV isquémico) entraram pela prova final do sistema nervoso.
     Blocos 18 (fp2b18 · tiroides) e 19 (fp2b19 · SNA/conciencia) vêm das PRs de conteúdo #643/#650: o mapa os reconhece desde já; sem esses ids no HTML o módulo simplesmente não os encontra. */
  var FP2_NUM = { fp2b01: 1, fp2b02: 2, fp2b12: 3, fp2b04: 4, fp2b03: 5, fp2b13: 6, fp2b14: 7, fp2b05: 8, fp2b06: 9, fp2b07: 10, fp2b08: 11, fp2b09: 12, fp2b10: 13, fp2b11: 14, fp2b15: 15, fp2b16: 16, fp2b17: 17, fp2b18: 18, fp2b19: 19, fp2b20: 20, fp2b21: 21, fp2b22: 22, fp2b23: 23, fp2b24: 24 };
  var FP2_SEMVIG = { 3: 1, 4: 1, 6: 1, 7: 1, 12: 1, 15: 1, 16: 1, 17: 1, 18: 1, 19: 1, 20: 1, 21: 1, 22: 1, 23: 1, 24: 1 };
  var FP2_REPASO = { bancofp2: 'B', revisaofp2: 'F' };
  function clasificarFP2(id) {
    if (Object.prototype.hasOwnProperty.call(FP2_NUM, id)) { var n = FP2_NUM[id]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: FP2_SEMVIG[n] ? null : 'vb-' + pad(n) }; }
    if (Object.prototype.hasOwnProperty.call(FP2_REPASO, id)) return { tipo: 'repaso', n: FP2_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* AP I Práctica (Nova Era): ids `b1…b12` (b1–b9 = TEMA 01–09). Vinheta só em b2–b9 (b1 = logo). b10 laminario, b11 flashcards, b12 ruleta = repaso.
     Sem «UNIDAD X» no conteúdo (rótulo único oculto por CSS). */
  var AP1P_REPASO = { b10: 'L', b11: 'F', b12: 'R' };
  function clasificarAP1P(id) {
    var m = /^b(\d+)$/.exec(id);
    if (m) {
      var n = +m[1];
      if (n >= 1 && n <= 9) return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: n >= 2 ? 'vb-' + pad(n) : null };
      if (Object.prototype.hasOwnProperty.call(AP1P_REPASO, id)) return { tipo: 'repaso', n: AP1P_REPASO[id], num: -1, cap: 'r', vig: null };
    }
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Histología I (Nova Era): histo01…histo12 = BLOQUE 01–12 (Parcial 1: 01–05 · Parcial 2: 06–12); histo13 banco general, histo14 flashcards, histo-imgnote bibliografía = repaso;
     histo00 = âncora vazia (otro). */
  function clasificarH1(id) {
    var m = /^histo(\d+)$/.exec(id);
    if (m) {
      var n = +m[1];
      if (n >= 1 && n <= 12) return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: 'vb-' + pad(n) };
      if (n === 13) return { tipo: 'repaso', n: 'B', num: -1, cap: 'r', vig: null };
      if (n === 14) return { tipo: 'repaso', n: 'F', num: -1, cap: 'r', vig: null };
    }
    if (id === 'histo-imgnote') return { tipo: 'repaso', n: 'C', num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Histología I Práctica (Nova Era): hp01…hp12 = BLOQUE 01–12 (hp09 sem viñeta: não há micrografia própria ⇒ logo); bancolam = banco de identificação, bancofc = flashcards generales,
     bancoruleta = ruleta de láminas, hp-imgnote = nota sobre as micrografias (repaso); hp00 = âncora vazia. Sem «UNIDAD X» (rótulo único oculto por CSS). */
  var HP_REPASO = { bancolam: 'B', bancofc: 'F', bancoruleta: 'R', 'hp-imgnote': 'C' };
  function clasificarHP(id) {
    var m = /^hp(\d\d)$/.exec(id);
    if (m && +m[1] >= 1 && +m[1] <= 12) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: n === 9 ? null : 'vb-' + pad(n) }; }
    if (Object.prototype.hasOwnProperty.call(HP_REPASO, id)) return { tipo: 'repaso', n: HP_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Histología II (Nova Era): h2b01…h2b13 = BLOQUE 01–13 (Parcial 1: 01–05 · Parcial 2: 06–11 · Final: 12–13); bancoh2 = banco, bancofch2 = mazo y ruleta, h2cierre = bibliografía (repaso); h2portada = âncora vazia. */
  var H2_REPASO = { bancoh2: 'B', bancofch2: 'F', h2cierre: 'C' };
  function clasificarH2(id) {
    var m = /^h2b(\d\d)$/.exec(id);
    if (m && +m[1] >= 1 && +m[1] <= 13) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: 'vb-' + pad(n) }; }
    if (Object.prototype.hasOwnProperty.call(H2_REPASO, id)) return { tipo: 'repaso', n: H2_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Histología II Práctica (Nova Era): h2pb01…h2pb16 = BLOQUE 01–16; h2pbanco = banco, h2pmazo = mazo y ruleta de láminas, h2pcierre = bibliografía (repaso); h2pportada = âncora vazia. */
  var H2P_REPASO = { h2pbanco: 'B', h2pmazo: 'F', h2pcierre: 'C' };
  function clasificarH2P(id) {
    var m = /^h2pb(\d\d)$/.exec(id);
    if (m && +m[1] >= 1 && +m[1] <= 16) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: 'vb-' + pad(n) }; }
    if (Object.prototype.hasOwnProperty.call(H2P_REPASO, id)) return { tipo: 'repaso', n: H2P_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Toxicología (Nova Era): toxb01…toxb16 = BLOQUE 01–16 (toxb16 sem figuras ⇒ viñeta = logo); bancotox = banco general, toxcierre = mazo general + ruleta + bibliografía (repaso); toxportada = âncora vazia.
     O marcador do conteúdo é «UNIDAD 1…4» (algarismos arábicos): o leitor de unidades do módulo só entende romanos, então o grupo único é rotulado «UNIDAD ·» e esse rótulo é ocultado por CSS (limitação registrada). */
  var TX_REPASO = { bancotox: 'B', toxcierre: 'F' };
  function clasificarTX(id) {
    var m = /^toxb(\d\d)$/.exec(id);
    if (m && +m[1] >= 1 && +m[1] <= 16) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: n <= 3 ? 1 : n <= 6 ? 2 : n <= 13 ? 3 : 4, vig: n === 16 ? null : 'vb-' + pad(n) }; }
    if (Object.prototype.hasOwnProperty.call(TX_REPASO, id)) return { tipo: 'repaso', n: TX_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Anestesiología (Nova Era): aneb01…aneb22 (21 = BLOQUE 03 fármacos e 22 = BLOQUE 09 alta: faltavam no índice até 29/12/2026) (Unidad I = 01–11, Unidad II = 12–15, 16–17 e 19–20 = Unidad II, 18 = dolor posoperatorio; 16–20 sem viñeta/figura, do marcador real); bancoane = banco general, anecierre = cierre/mazo (repaso); aneportada = âncora vazia. */
  var AN_REPASO = { bancoane: 'B', anecierre: 'F' };
  function clasificarAN(id) {
    var m = /^aneb(\d\d)$/.exec(id);
    if (m && +m[1] >= 1 && +m[1] <= 22) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: n <= 11 ? ((n - 1) % 6) + 1 : ((n - 12) % 3) + 4, vig: n <= 15 ? 'vb-' + pad(n) : null }; }
    if (Object.prototype.hasOwnProperty.call(AN_REPASO, id)) return { tipo: 'repaso', n: AN_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Ortopedia (Nova Era): otb01…otb17 = BLOQUE 01–17 (16 unidades romanas I–XVI do marcador real; viñeta só onde há figura: 01–06 e 12–17); bancoorto = banco general, bancofcorto = mazo general + ruleta + bibliografía (repaso); otportada = âncora vazia. */
  var OR_VIG = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 12: 1, 13: 1, 14: 1, 15: 1, 16: 1, 17: 1 };
  var OR_REPASO = { bancoorto: 'B', bancofcorto: 'F' };
  function clasificarOR(id) {
    var m = /^otb(\d\d)$/.exec(id);
    if (m && +m[1] >= 1 && +m[1] <= 17) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: OR_VIG[n] ? 'vb-' + pad(n) : null }; }
    if (Object.prototype.hasOwnProperty.call(OR_REPASO, id)) return { tipo: 'repaso', n: OR_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  /* Oftalmología (Nova Era): ofb01…ofb16 = BLOQUE 01–16 (Unidades I–V = 01–09, Unidades VI–IX = 10–16 do marcador real; ofb09 e ofb10–16 sem figura ⇒ logo); bancooft = banco general, oftcierre = mazo general + ruleta + bibliografía (repaso); ofportada = âncora vazia. */
  var OF_REPASO = { bancooft: 'B', oftcierre: 'F' };
  function clasificarOF(id) {
    var m = /^ofb(\d\d)$/.exec(id);
    if (m && +m[1] >= 1 && +m[1] <= 16) { var n = +m[1]; return { tipo: 'bloque', n: pad(n), num: n, cap: ((n - 1) % 6) + 1, vig: n >= 9 ? null : 'vb-' + pad(n) }; }
    if (Object.prototype.hasOwnProperty.call(OF_REPASO, id)) return { tipo: 'repaso', n: OF_REPASO[id], num: -1, cap: 'r', vig: null };
    return { tipo: 'otro', n: '·', num: -1, cap: 'g', vig: null };
  }

  var TEMAS = {
    'semiologia-ii': {
      vigDir: 'assets/img/semio2/vig/',
      logo: 'assets/repasso-med-logo.png',
      /* agrupamento aprovado: Unidad I · II · III (rótulo vem do marcador real «UNIDAD I»; o nome da unidade, daqui) */
      unidades: {
        I:   { nombre: 'Respiratorio',   color: '#4F7FA3' },
        II:  { nombre: 'Cardiovascular', color: '#B5604F' },
        III: { nombre: 'Digestivo',      color: '#A8842F' }
      },
      /* medalhões da capa (recortes de infografías aprovadas; ver BRIEF-ILUSTRACIONES: HERO pendente) */
      medallones: [
        { vig: 'vb-01', t: 'RESPIRATORIO',   cap: 1, tam: 178, ml: 0,   mt: 0,  rot: -3, z: 3 },
        { vig: 'vb-07', t: 'CARDIOVASCULAR', cap: 6, tam: 150, ml: -26, mt: 60, rot: 2,  z: 2 },
        { vig: 'vb-10', t: 'DIGESTIVO',      cap: 3, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      /* microcopy dos cartões de recursos (C3); o NÚMERO vem sempre do DOM */
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Repaso activo por bloques',
        aud:  'Escucha e identifica hallazgos'
      },
      clasificar: clasificar
    },
    'medicina-familiar': {
      vigDir: null,                                       // sem viñetas ilustradas: cada bloque usa o logo oficial (rm-sis-vig--logo), em quadrado arredondado
      logo: 'assets/repasso-med-logo.png',
      sub: 'Atención primaria · Familia · Niño',          // subtítulo da capa (o do catálogo, «Flashcards · Resumen . Cuestiones», descreve o formato, não a matéria)
      miga: ['Guía de estudio', 'Medicina Familiar'],
      unidades: {
        I:   { nombre: 'Atención primaria', color: '#2F6AA3' },
        II:  { nombre: 'Familia',           color: '#C98A1B' },
        III: { nombre: 'Niño y salud',      color: '#3F8F4F' }
      },
      medallones: [],                                     // sem ilustrações aprovadas ainda: a capa não leva medalhões
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Repaso activo por bloques',
        aud:  'Escucha e identifica hallazgos'
      },
      clasificar: clasificarMF
    },
    'biologia': {
      vigDir: 'assets/img/bio/vig/',                      // 13 viñetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-BIOLOGIA.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Biomoléculas · Célula · Organelos',
      miga: ['Guía de estudio', 'Biología'],
      unidades: {                                         // as do conteúdo (marcador «UNIDAD X»); o nome vem dos títulos dos blocos
        I:   { nombre: 'Introducción',               color: '#3F7FB5' },
        II:  { nombre: 'Biomoléculas',               color: '#5D8A2E' },
        III: { nombre: 'Membrana y transporte',      color: '#2A8C8C' },
        IV:  { nombre: 'Citosol y citoesqueleto',    color: '#8A5FB5' },
        VI:  { nombre: 'Matriz y uniones',           color: '#C48A1C' },
        VII: { nombre: 'Organelos',                  color: '#C2553F' },
        VIII:{ nombre: 'Comunicación celular',       color: '#5D8A2E' },
        IX:  { nombre: 'Núcleo',                     color: '#3F7FB5' },
        X:   { nombre: 'Ciclo celular',              color: '#C48A1C' }
      },
      medallones: [
        { vig: 'vb-01', t: 'CÉLULA',        cap: 1, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-10', t: 'ADN',      cap: 5, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-13', t: 'MEMBRANA',   cap: 6, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Esquemas y figuras por bloque',
        quiz: 'Preguntas de práctica por bloque',
        fc:   'Repaso activo por bloque'
      },
      clasificar: clasificarBI

    },
    'embriologia': {
      vigDir: 'assets/img/embrio/vig/',                   // 13 viñetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-EMBRIOLOGIA.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Del gameto al nacimiento',
      miga: ['Guía de estudio', 'Embriología'],
      unidades: {},                                       // o conteúdo não tem unidades: nenhuma é criada
      medallones: [
        { vig: 'vb-04', t: 'GAMETOS',       cap: 2, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-09', t: 'SEMANA DEL 2',  cap: 5, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-12', t: 'BOCA',          cap: 2, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Esquemas y figuras por bloque',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Repaso activo por bloque'
      },
      clasificar: clasificarEM

    },
    'guarani': {
      vigDir: 'assets/img/guarani/vig/',                  // 11 viñetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-GUARANI.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'La lengua del paciente',
      miga: ['Guía de estudio', 'Guaraní'],
      unidades: {},                                       // o conteúdo não tem unidades (marcador «PARCIAL 1/2»): nenhuma é criada
      medallones: [
        { vig: 'vb-02', t: 'SALUDOS',   cap: 2, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-01', t: 'CONSULTA',  cap: 1, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-13', t: 'FAMILIA',  cap: 1, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Infografías por bloque',
        quiz: 'Preguntas por bloque y banco general',
        fc:   'Repaso activo por bloque'
      },
      clasificar: clasificarGN
    },
    'anatomia-patologica-ii-practica': {
      vigDir: 'assets/img/anatoprat2/vig/',               // 18 vinhetas recortadas das láminas do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-AP2P.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Láminas · Tubo digestivo · Hígado · Tiroides',    // subtítulo da capa (blocos: lengua, esófago, estómago, hígado, intestino, páncreas, riñón, tiroides y otras láminas)
      miga: ['Guía de estudio', 'AP II Práctica'],
      unidades: {},                                       // o conteúdo não tem «UNIDAD X» (traz PARCIAL 1/2 no marcador): nenhuma unidade é criada
      medallones: [
        { vig: 'vb-05', t: 'TIROIDES',   cap: 5, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-08', t: 'RIÑÓN',    cap: 2, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-11', t: 'HÍGADO',       cap: 5, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Láminas por bloque',
        quiz: 'Preguntas de práctica por bloque',
        fc:   'Repaso activo por bloque'
      },
      clasificar: clasificarAP2P
    },
    'anatomia-patologica-ii': {
      vigDir: 'assets/img/anato2/vig/',                   // 8 vinhetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-AP2.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Tubo digestivo · Hígado · Tiroides',          // subtítulo da capa (blocos: boca, esófago, estómago, intestino, hígado, tiroides)
      miga: ['Guía de estudio', 'Anatomía Patológica II'],
      unidades: {},                                       // o conteúdo não tem «UNIDAD X» (traz PARCIAL 1/2/FINAL no marcador): nenhuma unidade é criada
      medallones: [
        { vig: 'vb-03', t: 'ESTÓMAGO',  cap: 3, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-05', t: 'CROHN',     cap: 5, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-07', t: 'HÍGADO',    cap: 1, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Infografías por bloque',
        quiz: 'Preguntas de práctica por bloque',
        fc:   'Repaso activo por bloque'
      },
      clasificar: clasificarAP2
    },
    'fisiopatologia': {
      vigDir: 'assets/img/fisio/vig/',                    // 12 vinhetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-FISIO1-FARMACO1.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Lesión celular · Inflamación · Sangre · Pulmón',  // subtítulo da capa (blocos: lesión celular, inflamación, hemorragia, shock, anemias, coagulación, asma/EPOC e infecciones respiratorias)
      miga: ['Guía de estudio', 'Fisiopatología'],
      unidades: {                                         // as do conteúdo: 11 blocos «UNIDAD I» e anemias «UNIDAD II»
        I:  { nombre: 'Unidad I',  color: '#B5604F' },
        II: { nombre: 'Unidad II', color: '#4F7FA3' }
      },
      medallones: [
        { vig: 'vb-01', t: 'LESIÓN CELULAR', cap: 1, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-07', t: 'PULMÓN',        cap: 6, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-12', t: 'ANEMIAS',         cap: 3, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Preguntas de práctica por bloques',
        fc:   'Repaso activo por bloques'
      },
      clasificar: clasificarFI
    },
    'farmacologia': {
      vigDir: 'assets/img/farmaco/vig/',                  // 17 vinhetas recortadas de infografías do próprio conteúdo
      logo: 'assets/repasso-med-logo.png',
      sub: 'Farmacocinética · Receptores · Antibióticos',     // subtítulo da capa (blocos: farmacocinética, SNA, receptores, AINEs, opioides, anestésicos y antibióticos)
      miga: ['Guía de estudio', 'Farmacología'],
      unidades: {},                                       // o conteúdo não tem unidades («BLOQUE NN» / «BASE»): nenhuma é criada
      medallones: [
        { vig: 'vb-01', t: 'FARMACOCINÉTICA', cap: 1, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-05', t: 'SNA',      cap: 5, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-13', t: 'PLACA MOTORA',     cap: 1, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Preguntas de práctica por bloques',
        fc:   'Repaso activo por bloques'
      },
      clasificar: clasificarFA
    },
    'medicina-legal': {
      vigDir: null,                                       // sem viñetas ilustradas: cada bloque usa o logo oficial (rm-sis-vig--logo)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Peritaje · Lesiones · Tanatología · Asfixias',
      miga: ['Guía de estudio', 'Medicina Legal'],
      unidades: {},                                       // o conteúdo não tem «UNIDAD X»: nenhuma unidade é criada
      medallones: [],                                     // sem ilustrações aprovadas ainda: a capa não leva medalhões
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Preguntas de práctica por bloques',
        fc:   'Repaso activo por bloques'
      },
      clasificar: clasificarML
    },
    'semiologia': {
      vigDir: null,                                       // sem viñetas ilustradas: cada bloque usa o logo oficial (rm-sis-vig--logo)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Tórax · Abdome · Maniobras',
      miga: ['Guía de estudio', 'Semiología I'],
      unidades: {},                                       // marcador misto («UNIDAD»/«CLASE»/«BLOQUE»): nenhuma unidade é criada
      medallones: [],                                     // sem ilustrações aprovadas ainda: a capa não leva medalhões
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Preguntas de práctica por bloques',
        fc:   'Repaso activo por bloques'
      },
      clasificar: clasificarSE
    },
    'dermatologia': {
      vigDir: null,                                       // sem viñetas ilustradas: cada bloque usa o logo oficial (rm-sis-vig--logo)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Piel · Lesiones · Infecciones · Tumores',
      miga: ['Guía de estudio', 'Dermatología'],
      unidades: {},                                       // o conteúdo não tem «UNIDAD X»: nenhuma unidade é criada
      medallones: [],                                     // sem ilustrações aprovadas ainda: a capa não leva medalhões
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Preguntas de práctica por bloques',
        fc:   'Repaso activo por bloques'
      },
      clasificar: clasificarDE
    },
    'internacionalizacion-interculturalidad': {
      vigDir: null,                                       // sem viñetas ilustradas: cada bloque usa o logo oficial (rm-sis-vig--logo)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Cultura · Derecho a la salud · Migración · Medicina guaraní · Sistema de salud del Paraguay',
      miga: ['Guía de estudio', 'Internacionalización e Interculturalidad'],
      unidades: {},                                       // o conteúdo não tem «UNIDAD X»: nenhuma unidade é criada
      medallones: [],                                     // a matéria não tem `lateral-01..03` (só `bloco-NN`) e nenhuma viñeta aprovada: a capa não leva medalhões
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Preguntas de práctica por bloques',
        fc:   'Repaso activo por bloques'
      },
      clasificar: clasificarIC
    },
    'neurologia': {
      vigDir: null,                                       // sem viñetas ilustradas: cada bloque usa o logo oficial (rm-sis-vig--logo)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Semiología · Síndromes · Enfermedades neurológicas',
      miga: ['Guía de estudio', 'Neurología'],
      unidades: {},                                       // o marcador «UNIDAD X» repete e salta números: nenhuma unidade é criada
      medallones: [],                                     // sem ilustrações aprovadas ainda: a capa não leva medalhões
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Preguntas de práctica por bloques',
        fc:   'Repaso activo por bloques'
      },
      clasificar: clasificarNE
    },
    'farmacologia-ii': {
      vigDir: 'assets/img/farmaco2/vig/',                 // 12 vinhetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-FARMACO2.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Cardiovascular · Respiratorio · Endocrino',       // subtítulo da capa (blocos: SNA, antihipertensivos, antianginosos, respiratorio, digestivo, endocrino y antiarrítmicos)
      miga: ['Guía de estudio', 'Farmacología II'],
      unidades: {},                                       // o conteúdo não tem «UNIDAD X» (só «PARCIAL 1 · 2 · FINAL» no marcador): nenhuma unidade é criada
      medallones: [
        { vig: 'vb-01', t: 'FÁRMACOS', cap: 1, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-08', t: 'CORAZÓN Y PULMÓN',     cap: 2, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-11', t: 'ENDOCRINO',         cap: 5, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Repaso activo por bloques'
      },
      clasificar: clasificarFA2
    },
    'anatomia-i': {
      vigDir: 'assets/img/anato1/vig/',                   // 33 vinhetas 480×480 recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-ANATO1-AP1.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Tórax · Miembro superior · Cuello',               // subtítulo da capa (blocos: generalidades, tórax, miembro superior y cuello)
      miga: ['Guía de estudio', 'Anatomía I'],
      unidades: {},                                       // o conteúdo não tem unidades («BLOQUE NN · PARCIAL N»): nenhuma é criada
      medallones: [
        { vig: 'vb-05', t: 'TÓRAX',           cap: 2, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-19', t: 'MIEMBRO SUPERIOR', cap: 5, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-29', t: 'PULMONES',           cap: 6, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Preguntas de práctica por bloques',
        fc:   'Repaso activo por bloques'
      },
      clasificar: clasificarA1
    },
    'anatomia-patologica': {
      vigDir: 'assets/img/anato/vig/',                    // 12 vinhetas 480×480 recortadas de infografías do próprio conteúdo
      logo: 'assets/repasso-med-logo.png',
      sub: 'Célula · Inflamación · Neoplasias',               // subtítulo da capa (blocos: lesión celular, necrosis, inflamación, reparación y neoplasias)
      miga: ['Guía de estudio', 'Anatomía Patológica I'],
      unidades: {                                         // as do marcador real «UNIDAD I · II · IV» (nomes propostos: decisão de José)
        I:  { nombre: 'Célula y lesión',          color: '#8C3D7A' },
        II: { nombre: 'Inflamación y reparación', color: '#B5604F' },
        IV: { nombre: 'Neoplasias',               color: '#4F7FA3' }
      },
      medallones: [
        { vig: 'vb-04', t: 'HISTOPATOLOGÍA',     cap: 4, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-07', t: 'CÉLULA',  cap: 3, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-09', t: 'INFLAMACIÓN',   cap: 3, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Repaso activo por bloques'
      },
      clasificar: clasificarAP
    },
    'fisiopatologia-ii': {
      vigDir: 'assets/img/fisio2/vig/',                   // 9 vinhetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-FISIO2.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Digestivo · Renal · Endocrino · Neuro',           // subtítulo da capa (blocos: esófago a hígado, riñón y electrolitos, endocrino y sistema nervioso)
      miga: ['Guía de estudio', 'Fisiopatología II'],
      unidades: {},                                       // o conteúdo não tem «UNIDAD X»: nenhuma unidade é criada
      medallones: [
        { vig: 'vb-01', t: 'ESÓFAGO', cap: 1, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-08', t: 'RIÑÓN',   cap: 2, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-05', t: 'HÍGADO',  cap: 5, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Revisión visual por bloques',
        quiz: 'Preguntas de práctica por bloques',
        fc:   'Repaso activo por bloques'
      },
      clasificar: clasificarFP2
    },
    'anatomia-patologica-practica': {
      vigDir: 'assets/img/anatoprat/vig/',                // 8 viñetas (b2–b9) recortadas de láminas do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-AP1P-HISTO1.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Láminas · Cortes · Reconocimiento',
      miga: ['Guía de estudio', 'AP I Práctica'],
      unidades: {},                                       // o conteúdo não tem «UNIDAD X»
      medallones: [
        { vig: 'vb-04', t: 'EPITELIO',     cap: 3, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-06', t: 'ARTERIA',  cap: 5, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-08', t: 'MÚSCULO',    cap: 1, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Cortes y láminas por tema',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Reconocer la lámina de un vistazo'
      },
      clasificar: clasificarAP1P
    },
    'histologia-i': {
      vigDir: 'assets/img/histo1/vig/',                   // 12 viñetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-AP1P-HISTO1.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Los tejidos del cuerpo',
      miga: ['Guía de estudio', 'Histología I'],
      unidades: {},                                       // o marcador é «BLOQUE NN · PARCIAL N», não «UNIDAD X»
      medallones: [
        { vig: 'vb-02', t: 'HISTOLOGÍA',  cap: 2, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-07', t: 'EPITELIO',     cap: 1, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-12', t: 'HUESO',   cap: 6, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Infografías por tejido',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Reconocer el tejido y su función'
      },
      clasificar: clasificarH1

    },
    'histologia-i-practica': {
      vigDir: 'assets/img/histo1p/vig/',                       // viñetas recortadas de imagens do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-HISTOLOGIAS.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Láminas · Microscopio · Reconocimiento',
      miga: ['Guía de estudio', 'Histología I Práctica'],
      unidades: {},                                       // o marcador é «BLOQUE NN · PARCIAL N», não «UNIDAD X»
      medallones: [
        { vig: 'vb-02', t: 'HUESO', cap: 2, tam: 178, ml: 0, mt: 0, rot: -3, z: 3 },
        { vig: 'vb-06', t: 'GLÁNDULA', cap: 1, tam: 150, ml: -26, mt: 60, rot: 2, z: 2 },
        { vig: 'vb-11', t: 'NEURONA', cap: 5, tam: 128, ml: -6, mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Láminas e infografías por bloque',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Reconocer la lámina de un vistazo'
      },
      clasificar: clasificarHP
    },
    'histologia-ii': {
      vigDir: 'assets/img/histo2/vig/',                       // viñetas recortadas de imagens do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-HISTOLOGIAS.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Los sistemas del cuerpo al microscopio',
      miga: ['Guía de estudio', 'Histología II'],
      unidades: {},                                       // o marcador é «BLOQUE NN · PARCIAL N», não «UNIDAD X»
      medallones: [
        { vig: 'vb-01', t: 'CORAZÓN', cap: 1, tam: 178, ml: 0, mt: 0, rot: -3, z: 3 },
        { vig: 'vb-09', t: 'PULMÓN', cap: 3, tam: 150, ml: -26, mt: 60, rot: 2, z: 2 },
        { vig: 'vb-11', t: 'HÍGADO', cap: 5, tam: 128, ml: -6, mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Infografías por sistema',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Reconocer el tejido y su función'
      },
      clasificar: clasificarH2
    },
    'histologia-ii-practica': {
      vigDir: 'assets/img/histo2p/vig/',                       // viñetas recortadas de imagens do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-HISTOLOGIAS.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Láminas de los sistemas · Reconocimiento',
      miga: ['Guía de estudio', 'Histología II Práctica'],
      unidades: {},                                       // o marcador é «BLOQUE NN · PARCIAL N», não «UNIDAD X»
      medallones: [
        { vig: 'vb-01', t: 'CORAZÓN', cap: 1, tam: 178, ml: 0, mt: 0, rot: -3, z: 3 },
        { vig: 'vb-13', t: 'PULMÓN', cap: 3, tam: 150, ml: -26, mt: 60, rot: 2, z: 2 },
        { vig: 'vb-15', t: 'INTESTINO', cap: 5, tam: 128, ml: -6, mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Láminas e infografías por bloque',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Reconocer la lámina de un vistazo'
      },
      clasificar: clasificarH2P

    },
    'toxicologia': {
      vigDir: 'assets/img/tox/vig/',                      // 15 viñetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-TOXICOLOGIA.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Toxidromes · Antídotos · Conducta',
      miga: ['Guía de estudio', 'Toxicología'],
      unidades: {},                                       // marcador «UNIDAD 1…4» (arábicos): não lido pelo módulo; grupo único sem rótulo (CSS)
      medallones: [
        { vig: 'vb-01', t: 'TOXICOLOGÍA', cap: 1, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-07', t: 'DOSIS',    cap: 3, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-14', t: 'METANOL',     cap: 4, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Infografías por bloque',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Repaso activo por bloque'
      },
      clasificar: clasificarTX
    },
    'anestesiologia': {
      vigDir: 'assets/img/ane/vig/',                      // 15 viñetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-ANESTESIOLOGIA.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Evaluación · Vía aérea · Conducta',
      miga: ['Guía de estudio', 'Anestesiología'],
      unidades: {                                         // as do conteúdo (marcador «UNIDAD I/II»)
        I:  { nombre: 'Fundamentos y evaluación', color: '#2F7FA6' },
        II: { nombre: 'Vía aérea',                color: '#C0526B' }
      },
      medallones: [
        { vig: 'vb-01', t: 'VÍA AÉREA',  cap: 1, tam: 178, ml: 0,   mt: 0,   rot: -3, z: 3 },
        { vig: 'vb-05', t: 'ANESTESIA',  cap: 5, tam: 150, ml: -26, mt: 60,  rot: 2,  z: 2 },
        { vig: 'vb-13', t: 'MONITOREO',  cap: 2, tam: 128, ml: -6,  mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Infografías por bloque',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Repaso activo por bloque'
      },
      clasificar: clasificarAN
    },
    'ortopedia': {
      vigDir: 'assets/img/orto/vig/',                       // viñetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-ORTO-OFT.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'Diagnóstico · Lesiones · Conducta',
      miga: ['Guía de estudio', 'Ortopedia'],
      unidades: {                                         // as do conteúdo (marcador «UNIDAD X»)
        I: { nombre: 'Métodos de diagnóstico', color: '#3F7FB5' },
        II: { nombre: 'Lesiones musculares y ligamentarias', color: '#5D8A2E' },
        III: { nombre: 'Fracturas', color: '#C48A1C' },
        IV: { nombre: 'Inmovilizaciones', color: '#8A5FB5' },
        V: { nombre: 'Consolidación', color: '#2A8C8C' },
        VI: { nombre: 'Complicaciones generales', color: '#C2553F' },
        VII: { nombre: 'Rodilla y deporte', color: '#3F7FB5' },
        VIII: { nombre: 'Fémur distal y rótula', color: '#5D8A2E' },
        IX: { nombre: 'Tercera edad', color: '#C48A1C' },
        X: { nombre: 'Infante', color: '#8A5FB5' },
        XI: { nombre: 'Columna y médula', color: '#2A8C8C' },
        XII: { nombre: 'Muñeca y mano', color: '#C2553F' },
        XIII: { nombre: 'Infecciones', color: '#3F7FB5' },
        XIV: { nombre: 'Tuberculosis', color: '#5D8A2E' },
        XV: { nombre: 'Deformidades de columna', color: '#C48A1C' },
        XVI: { nombre: 'Lumbalgia', color: '#8A5FB5' }
      },
      medallones: [
        { vig: 'vb-01', t: 'DIAGNÓSTICO', cap: 1, tam: 178, ml: 0, mt: 0, rot: -3, z: 3 },
        { vig: 'vb-04', t: 'FRACTURAS', cap: 3, tam: 150, ml: -26, mt: 60, rot: 2, z: 2 },
        { vig: 'vb-12', t: 'COLUMNA', cap: 5, tam: 128, ml: -6, mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Infografías por bloque',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Repaso activo por bloque'
      },
      clasificar: clasificarOR
    },
    'oftalmologia': {
      vigDir: 'assets/img/oft/vig/',                       // viñetas recortadas de infografías do próprio conteúdo (docs/nova-era-temas/PROVENIENCIA-IMAGENS-ORTO-OFT.md)
      logo: 'assets/repasso-med-logo.png',
      sub: 'El ojo · Examen · Patología',
      miga: ['Guía de estudio', 'Oftalmología'],
      unidades: {                                         // as do conteúdo (marcador «UNIDAD X»)
        I: { nombre: 'Anatomía y fisiología', color: '#3F7FB5' },
        II: { nombre: 'Examen del ojo', color: '#5D8A2E' },
        III: { nombre: 'Ojo rojo y catarata', color: '#C48A1C' },
        IV: { nombre: 'Glaucoma', color: '#8A5FB5' },
        V: { nombre: 'Retina', color: '#2A8C8C' }
      },
      medallones: [
        { vig: 'vb-01', t: 'VÍA VISUAL', cap: 1, tam: 178, ml: 0, mt: 0, rot: -3, z: 3 },
        { vig: 'vb-04', t: 'EXAMEN', cap: 3, tam: 150, ml: -26, mt: 60, rot: 2, z: 2 },
        { vig: 'vb-07', t: 'RETINA', cap: 5, tam: 128, ml: -6, mt: -40, rot: -2, z: 1 }
      ],
      recursos: {
        fig:  'Infografías por bloque',
        quiz: 'Basadas en examen + complementarias',
        fc:   'Repaso activo por bloque'
      },
      clasificar: clasificarOF
    }
  };

  var S = null;                    // instância ativa
  var NODOS = [], ATRS = [], TEXTOS = [];

  /* --------------------------- utilidades DOM --------------------------- */
  function el(tag, cls, attrs) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (attrs) for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) e.setAttribute(k, attrs[k]);
    return e;
  }
  function ui(tag, cls, attrs) {                      // UI derivada: [data-rm-ui] + rastreada para o detach
    var e = el(tag, cls, attrs);
    e.setAttribute('data-rm-ui', ''); e.setAttribute('data-rm-sis', '');
    NODOS.push(e);
    return e;
  }
  function txt(e, s) { e.appendChild(document.createTextNode(s)); return e; }
  function sa(e, k, v) {                              // atributo posto por nós (desfeito no detach)
    if (!e) return;
    if (!e.hasAttribute(k)) ATRS.push({ e: e, k: k });
    e.setAttribute(k, v);
  }
  function st(e, s) {                                 // texto de UI do shell trocado por nós (restaurado no detach)
    if (!e || e.textContent === s) return;
    TEXTOS.push({ e: e, t: e.textContent });
    e.textContent = s;
  }
  function q1(r, sel) { return r.querySelector(sel); }
  function qa(r, sel) { return Array.prototype.slice.call(r.querySelectorAll(sel)); }
  function limpo(s) { return String(s || '').replace(/[\u200d\ufe0f]/g, '').replace(/[\u{1F000}-\u{1FAFF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/gu, '').replace(/\s+/g, ' ').trim(); }   // sem emojis nos títulos (decisão de José 15/12)
  function curto(t) {                                  // título COMPLETO sem o número, que já está na insígnia («09 · AINEs», «Bloque 03 · …», «Parte 2 · …»); o parêntese fica: faz parte do nome
    var c = limpo(t).replace(/^\d{1,2}(?:\u20e3\s*|\s*[·.:–-]\s+)/, '');
    return c.replace(/^(?:bloque|tema)\s+\d{1,2}\s*[·.:–-]\s*/i, '').replace(/^parte\s+\d{1,2}\s*[·.:–-]\s*/i, '') || c;
  }
  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }

  function fonte() {
    if (document.querySelector('link[data-rm-sis-font]')) return;
    var l = el('link', '', { rel: 'stylesheet', href: FONTES, 'data-rm-sis-font': '' });
    document.head.appendChild(l);
  }

  /* ------------------------------ dados reais ------------------------------ */
  /* Infografía = <figure> com legenda e imagem; radiografias/diapositivas e fotos soltas NÃO contam (mesma regra do Layout V2,
     para que a capa e o bloco nunca discordem). */
  function figuras(raiz) {
    return window.RMModes && window.RMModes.infografias ? Array.prototype.slice.call(window.RMModes.infografias(raiz)) : [];   // regra única (#631)
  }

  /* Conteúdo original solto FORA de section[id] (só atributos, desfeitos no detach; o CSS «15» decide o que aparece em cada vista):
     abertura = antes da 1.ª seção · fecho = depois da última · anexo = entre seções, logo antes de uma (data-rm-anexo-de = id dela) ·
     conteudo = qualquer um que traga questão, flashcard, figura, tabela, áudio, vídeo ou iframe (nunca escondido no índice geral).
     Ferramentas, sugestões e o menu antigo do app-core ficam de fora: já têm regras próprias. */
  var SOLTO_IGNORA = /^(FOOTER|STYLE|SCRIPT|LINK|TEMPLATE)$/;
  function classificarSoltos(tab) {
    var kids = Array.prototype.slice.call(tab.children), out = [];
    var ehSec = function (e) { return e.tagName === 'SECTION' && !!e.id; };
    var idx = kids.map(function (e, i) { return ehSec(e) ? i : -1; }).filter(function (i) { return i >= 0; });
    if (!idx.length) return out;
    var ini = idx[0], fim = idx[idx.length - 1];
    kids.forEach(function (e, i) {
      if (ehSec(e) || SOLTO_IGNORA.test(e.tagName) || e.hasAttribute('data-rm-ui')) return;
      if (e.matches && e.matches('.rm-tools, .rm-sug-fab, .rm-menu')) return;
      var tipo, de = null;
      if (q1(e, '.quiz-item, .flashcard, figure, table, audio, video, iframe')) tipo = 'conteudo';
      else if (i < ini) tipo = 'abertura';
      else if (i > fim) tipo = 'fecho';
      else {
        var n = e.nextElementSibling; while (n && !ehSec(n) && !(n.tagName === 'SECTION')) n = n.nextElementSibling;
        if (n && ehSec(n)) { tipo = 'anexo'; de = n.id; } else tipo = 'conteudo';
      }
      sa(e, 'data-rm-solto', tipo); if (de) sa(e, 'data-rm-anexo-de', de);
      out.push({ e: e, tipo: tipo, de: de });
    });
    return out;
  }
  /* o anexo acompanha o seu bloco: visível quando aquele bloco é o atual (bloco ou modo+bloco) */
  function refletirAnexos() {
    if (!S || !S.soltos) return;
    S.soltos.forEach(function (x) {
      if (x.tipo !== 'anexo') return;
      var sec = document.getElementById(x.de), cur = !!(sec && sec.hasAttribute('data-rm-nav-cur'));
      if (cur) x.e.setAttribute('data-rm-anexo-cur', ''); else x.e.removeAttribute('data-rm-anexo-cur');   // muda a cada navegação: limpo no detach
    });
  }

  /* C9 (pré-voo 24/10) · PLACEHOLDER DE ÂNCORA: `<section id="…" hidden></section>` vazio que as revisões de conteúdo deixam no lugar de uma abertura removida, só para o id continuar
     existindo (os grifos, notas e traços já gravados apontam para ele). Não é conteúdo: não vira bloco, cartão de índice, item da lateral nem passo do Anterior/Próximo. FICA NO DOM
     (a âncora é justamente o motivo de existir) — a regra aqui só impede que a navegação o liste. */
  function ehPlaceholder(sec) {
    return !!(sec && sec.hasAttribute && sec.hasAttribute('hidden') && !(sec.textContent || '').trim() && !sec.querySelector('img,svg,table,figure,video,audio,iframe,.quiz-item,.flashcard'));
  }

  function lerSecoes(tab, tema) {
    var out = [];
    qa(tab, ':scope > section[id]').forEach(function (sec) {
      if (ehPlaceholder(sec)) return;
      var id = sec.id, c = tema.clasificar(id);
      var h2 = q1(sec, ':scope > h2'), mk = q1(sec, ':scope > .section-marker');
      var marcador = limpo(mk && mk.textContent).replace(/^[—\-–\s]+/, '');
      var u = /UNIDAD(?:ES)?\s+([IVX]+)/i.exec(marcador);      /* «UNIDADES IV–V» (Biología, bloque 09) conta como a primeira */
      out.push({
        /* título de reserva: seção sem <h2> direto (p.ex. guia com o título em <div class="rm-guide-h2">) ficava sem título e a
           navegação escondia o vizinho no Anterior/Próximo (cadeia quebrada). Usa o 1.º cabeçalho visual da seção, depois o marcador. */
        id: id, el: sec, c: c, titulo: limpo(h2 && h2.textContent) || limpo((q1(sec, ':scope > [class$="-h2"], :scope > h3, :scope > .analysis-card > h3') || {}).textContent) || marcador, h2: h2, mk: mk,
        marcador: marcador, unidad: u ? u[1].toUpperCase() : '', grupo: (u ? u[1].toUpperCase() : '') || c.un || '',   // `grupo` = onde a seção AGRUPA (unidade do marcador, ou a que o descritor manda via `un` para seção sem marcador); o rótulo continua só com a unidade do marcador
        n: { q: qa(sec, '.quiz-item').length, fc: qa(sec, '.flashcard').length, fig: figuras(sec).length,
             tb: qa(sec, 'table').length, au: qa(sec, 'audio').length }
      });
    });
    numerar(out); agrupar(out, tema); colorear(out);
    return out;
  }

  /* NÚMERO = o do conteúdo («BLOQUE 03», «BLOQUE 01 · PARTE 2»). Nas matérias com aula dividida em partes a contagem de seções dava à insígnia um número diferente do título.
     Só atua onde os dois divergem; bloco sem número próprio nessas matérias («COMPLEMENTO») leva «+». */
  function numerar(secs) {
    var bl = secs.filter(function (s) { return s.c.tipo === 'bloque'; }), lido = [], difere = false;
    bl.forEach(function (s, i) {
      var m = /^BLOQUE\s+0*(\d{1,2})\b(?:\s*·\s*PARTE\s+(\d{1,2}))?/i.exec(s.marcador); lido[i] = m;
      if (m && pad(+m[1]) !== s.c.n) difere = true;
    });
    if (!difere) return;
    bl.forEach(function (s, i) { var m = lido[i]; s.c.n = m ? pad(+m[1]) : '+'; s.parte = (m && m[2]) || ''; });
  }
  /* UNIDADES: só separam o índice quando têm nome próprio, são contínuas na ordem do conteúdo e reúnem blocos. Senão os blocos ficam numa lista única, em ordem
     (antes, unidade repetida ou ausente no marcador tirava blocos da sequência). `sinUnidad` = lista única. */
  function agrupar(secs, tema) {
    var bl = secs.filter(function (s) { return s.c.tipo === 'bloque'; }), vistas = [], ult = null, ok = true;
    bl.forEach(function (s) {
      var u = s.grupo, d = tema.unidades[u];
      if (!u || !d || /^unidad\b/i.test(d.nombre)) ok = false;
      if (u !== ult) { if (vistas.indexOf(u) >= 0) ok = false; vistas.push(u); ult = u; }
    });
    if (ok && vistas.length > 1 && bl.length / vistas.length >= 1.5) return;
    bl.forEach(function (s) { s.grupo = '·'; s.sinUnidad = true; });
  }

  /* COR: uma por bloco, em degradê pela matéria (azul → verde → ocre → coral → violeta). Blocos vizinhos têm tons próximos mas distintos; as partes do mesmo bloco e
     todos os seus subtítulos compartilham a cor; entre unidades o salto é maior. Tons de texto calculados para contraste ≥ 4,5 (apertura-todas.test.cjs). */
  function hex(L, C, h) {
    var r = h * Math.PI / 180, out;
    for (var c = C; ; c -= .004) {                       // OKLCH → sRGB, reduzindo o croma até caber
      var a = Math.max(c, 0) * Math.cos(r), b = Math.max(c, 0) * Math.sin(r);
      var l = Math.pow(L + .3963377774 * a + .2158037573 * b, 3), m = Math.pow(L - .1055613458 * a - .0638541728 * b, 3), n = Math.pow(L - .0894841775 * a - 1.291485548 * b, 3);
      out = [4.0767416621 * l - 3.3077115913 * m + .2309699292 * n, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * n, -.0041960863 * l - .7034186147 * m + 1.707614701 * n];
      if (c <= 0 || out.every(function (x) { return x >= -.0005 && x <= 1.0005; })) break;
    }
    return '#' + out.map(function (x) {
      x = Math.min(1, Math.max(0, x)); x = x <= .0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - .055;
      return ('0' + Math.round(x * 255).toString(16)).slice(-2);
    }).join('');
  }
  function tonos(h) {
    return { '': hex(.52, .125, h), '-head': hex(.43, .095, h), '-hfg': '#fff', '-first': hex(.945, .025, h), '-ffg': hex(.33, .07, h), '-zebra': hex(.98, .009, h),
             '-edge': hex(.85, .055, h), '-line': hex(.92, .028, h), '-strong': hex(.4, .09, h), '-tint': hex(.96, .02, h), '-tag': '#fff' };
  }
  function colorear(secs) {
    var bl = secs.filter(function (s) { return s.c.tipo === 'bloque'; }), saltos = 0, n = 0, antes = null;
    bl.forEach(function (s) {                             // k = posição do BLOCO (partes contam uma vez); j = quantas unidades já passaram
      if (!antes || !s.parte || s.c.n !== antes.c.n) n++;
      if (antes && antes.grupo !== s.grupo) saltos++;
      s.k = n; s.j = saltos; antes = s;
    });
    var paso = Math.max(22, Math.min(34, (310 - saltos * 14) / Math.max(1, n - 1)));
    S.grad = {};
    bl.forEach(function (s) { s.c.cap = 'b' + s.k; S.grad[s.c.cap] = tonos((((250 - (s.k - 1) * paso - s.j * 14) % 360) + 360) % 360); });
  }
  function hojaDegrade() {                               // as variáveis --cap-* de cada bloco (mesmo contrato do mapa [data-rm-cap] do CSS)
    var e = ui('style', '');
    e.textContent = Object.keys(S.grad).map(function (k) {
      return 'html.rm-sis [data-rm-cap="' + k + '"]{' + Object.keys(S.grad[k]).map(function (t) { return '--cap' + t + ':' + S.grad[k][t]; }).join(';') + '}';
    }).join('\n');
    document.head.appendChild(e);
  }
  function corUnidad(u) { for (var i = 0; i < S.secs.length; i++) if (S.secs[i].c.tipo === 'bloque' && S.secs[i].grupo === u) return S.grad[S.secs[i].c.cap]['']; return ''; }

  function metaTexto(n) {
    var a = [];
    if (n.q)   a.push(plural(n.q, 'pregunta', 'preguntas'));
    if (n.fc)  a.push(plural(n.fc, 'tarjeta', 'tarjetas'));
    if (n.fig) a.push(plural(n.fig, 'infografía', 'infografías'));
    if (n.tb)  a.push(plural(n.tb, 'tabla', 'tablas'));
    if (n.au)  a.push(plural(n.au, 'sonido', 'sonidos'));
    return a.join(' · ');
  }
  /* o mesmo, em itens [número, rótulo] (chips do cartão do índice geral) */
  function metaItens(n) {
    var a = [];
    if (n.q)   a.push([n.q, n.q === 1 ? 'pregunta' : 'preguntas']);
    if (n.fc)  a.push([n.fc, n.fc === 1 ? 'tarjeta' : 'tarjetas']);
    if (n.fig) a.push([n.fig, n.fig === 1 ? 'infografía' : 'infografías']);
    if (n.tb)  a.push([n.tb, n.tb === 1 ? 'tabla' : 'tablas']);
    if (n.au)  a.push([n.au, n.au === 1 ? 'sonido' : 'sonidos']);
    return a;
  }
  /* «Bloque 03 · Parte 2»: a mesma etiqueta no índice, na faixa e nos botões */
  function rotuloBloque(s) { return s.c.n === '+' ? 'Complemento' : 'Bloque ' + s.c.n + (s.parte ? ' · Parte ' + s.parte : ''); }
  /* tema REAL do marcador («… · SALUDOS Y PRIMER CONTACTO») quando o título do bloco não o diz com nenhuma palavra em comum */
  function temaMarcador(s) {
    if (s.c.tipo !== 'bloque') return '';
    var p = s.marcador.split('·').map(limpo), t = p.length > 1 ? p[p.length - 1] : '';
    if (!t || /^(BLOQUE|UNIDAD(ES)?|PARCIAL|TEMA|CLASE|PARTE|FINAL|COMPLEMENTO)\b/i.test(t) || t.length < 6) return '';
    var raiz = function (x) { return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z]+/).filter(function (w) { return w.length > 3; }).map(function (w) { return w.slice(0, 5); }); };
    var tt = raiz(s.titulo); if (raiz(t).some(function (w) { return tt.indexOf(w) >= 0; })) return '';
    return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase();
  }
  /* rótulo da etiqueta do bloco (C-03): «UNIDAD I» nos blocos; o resto do marcador real nos demais */
  function rotuloTag(s) {
    if (s.c.tipo === 'bloque') return (s.unidad && !s.sinUnidad ? 'UNIDAD ' + s.unidad : 'BLOQUE') + (s.parte ? ' · PARTE ' + s.parte : '');
    var m = s.marcador.split('·'); return limpo(m[m.length - 1] || s.marcador).toUpperCase();
  }

  /* --------------------------- capítulo × seções --------------------------- */
  function marcarCapitulos(tema) {
    S.secs.forEach(function (s) {
      sa(s.el, 'data-rm-cap', String(s.c.cap));
      sa(s.el, 'data-rm-tipo', s.c.tipo);
    });
  }

  /* ------------------------- C-03 · título do bloco ------------------------- */
  /* vinheta (float à esquerda) + etiqueta (faixa com o número) ANTES do marcador; meta + clear DEPOIS do <h2>.
     O <h2>, o marcador e o .rm-block-head do app-core continuam no DOM (o CSS oculta os dois últimos, que a etiqueta substitui). */
  function arteBloco(id) {
    var A = window.RM_ART && window.RM_ART[S.slug]; if (!A) return null;
    var i = A.ids.indexOf(id); return i < 0 ? null : '/assets/art/' + S.slug + '/bloco-' + (i < 9 ? '0' : '') + (i + 1) + '.webp';
  }
  /* CARD DO ÍNDICE: miniatura da arte do bloco (assets/art/<slug>/mini, tools/art-minis.py). Parte sem arte própria usa a do seu bloco; bloco sem arte usa uma lateral da matéria.
     Devolve a lista de tentativas: se uma imagem falhar, vai para a próxima; se todas falharem, o card fica sem ilustração. */
  function miniaturas(s, k) {
    var A = (window.RM_ART_MINI && window.RM_ART_MINI[S.slug]) || (window.RM_ART && window.RM_ART[S.slug]); if (!A) return [];
    var base = '/assets/art/' + S.slug + '/mini/', nome = function (id) { var i = A.ids.indexOf(id); return i < 0 ? '' : base + 'bloco-' + (i < 9 ? '0' : '') + (i + 1) + '.webp'; };
    var irma = S.secs.filter(function (x) { return x.c.tipo === 'bloque' && x.c.n === s.c.n && x.c.n !== '+' && nome(x.el.id); })[0];
    return [nome(s.el.id), irma ? nome(irma.el.id) : '', base + 'lateral-0' + (k % 3 + 1) + '.webp'].filter(function (x, i, l) { return x && l.indexOf(x) === i; });
  }
  function arteCard(s, k) {
    var l = miniaturas(s, k); if (!l.length) return null;
    var w = el('span', 'rm-sis-card-art', { 'aria-hidden': 'true' }), im = el('img', '', { alt: '', width: '480', height: '320', loading: 'lazy', decoding: 'async' });
    im.addEventListener('error', function () { l.shift(); if (l.length) im.src = l[0]; else if (w.parentNode) { w.parentNode.classList.remove('has-art'); w.parentNode.removeChild(w); } });
    im.src = l[0]; w.appendChild(im); return w;
  }
  /* no card o título vai em duas linhas: nome («Corazón I») + detalhe («generalidades, configuración externa»), para ler de relance sem perder o nome completo */
  function tituloCard(t) {
    var c = curto(t), m = /^(.{4,}?)\s*\(([^()]{3,})\)\s*$/.exec(c) || /^(.{4,}?)\s+·\s+(.{3,})$/.exec(c);
    return m ? [m[1], m[2].charAt(0).toUpperCase() + m[2].slice(1)] : [c, ''];
  }
  function tituloBloco(tema) {
    S.secs.forEach(function (s) {
      if (!s.h2) return;
      var antes = s.mk || s.h2;
      var arteSrc = arteBloco(s.el.id);   // arte do Work (bloco-NN.webp); sem ela ⇒ logotipo. Nunca recorte de infográfico (decisão de José 15/12)
      if (arteSrc) {
        var v = ui('div', 'rm-sis-vig');
        var im = el('img', '', { src: arteSrc, alt: '', width: '124', height: '124', loading: 'lazy', decoding: 'async' });
        im.addEventListener('error', function () { if (v.parentNode) { v.parentNode.removeChild(v); } });
        v.appendChild(im);
        s.el.insertBefore(v, antes);
      } else {
        var v2 = ui('div', 'rm-sis-vig rm-sis-vig--logo');
        v2.appendChild(el('img', '', { src: tema.logo, alt: '', width: '60', height: '75', loading: 'lazy', decoding: 'async' }));
        s.el.insertBefore(v2, antes);
      }
      var tag = ui('div', 'rm-sis-tag');
      var b = el('b'); b.textContent = s.c.n; tag.appendChild(b);
      var sp = el('span'); sp.textContent = rotuloTag(s); tag.appendChild(sp);
      s.el.insertBefore(tag, antes);
      var meta = ui('div', 'rm-sis-meta'); meta.textContent = metaTexto(s.n);
      var fim = ui('div', 'rm-sis-bend');
      s.h2.parentNode.insertBefore(meta, s.h2.nextSibling);
      meta.parentNode.insertBefore(fim, meta.nextSibling);
    });
  }

  /* ----------------------------- C-05 · tabelas ----------------------------- */
  function tablas(tema) {
    S.secs.forEach(function (s) {
      qa(s.el, 'table').forEach(function (t) {
        if (t.closest('[data-rm-ui]')) return;
        var heads = qa(t, 'thead th');
        if (!heads.length) heads = qa(t, 'tr:first-child th');
        var rot = heads.map(function (h) { return limpo(h.textContent); });
        /* tabela comparativa: 2–3 colunas, todas com cabeçalho em CAIXA ALTA → um tom por categoria */
        var cmp = rot.length >= 2 && rot.length <= 3 && rot.every(function (h) { return h && (h === h.toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(h) || /[A-ZÁÉÍÓÚÑ]{4,}/.test(h)); });
        if (cmp) {
          sa(t, 'data-rm-cmp', '1');
          heads.forEach(function (h, k) { sa(h, 'data-rm-cc', String((((typeof s.c.num === 'number' && s.c.num > 0 ? s.c.num - 1 : 0) + k * 3) % 6) + 1)); });
        }
        /* rótulos para o empilhamento no celular (a primeira coluna vira o título da linha) */
        qa(t, 'tbody tr').forEach(function (tr) {
          Array.prototype.forEach.call(tr.children, function (td, k) { if (k > 0 && rot[k]) sa(td, 'data-rm-label', rot[k]); });
        });
        var tg = ui('div', 'rm-sis-tabtag');
        var b = el('b'); b.textContent = s.c.n; tg.appendChild(b); tg.appendChild(document.createTextNode('TABLA'));
        var alvo = t.closest('.s2-scroll') || t;
        alvo.parentNode.insertBefore(tg, alvo);
      });
    });
  }

  /* ----------------- C-06 · preguntas: contagem real no resumo ----------------- */
  /* O selo da <summary> do cartão de preguntas é texto escrito à mão («tocar para ver», «17 preguntas»): a contagem REAL vai em
     data-rm-n e o CSS a mostra no lugar do selo. O texto do conteúdo não é tocado. */
  function preguntas() {
    qa(S.tab, '.s2-quiz-card').forEach(function (d) {
      var n = qa(d, '.quiz-item').length;
      if (n) sa(d, 'data-rm-n', plural(n, 'pregunta', 'preguntas'));
    });
  }

  /* -------------------------- capa (T1) + medalhões -------------------------- */
  function dadosCapa() {
    var h1 = q1(S.tab, '.s2-hero h1'), ov = q1(S.tab, '.s2-hero .ov');
    var em = h1 && q1(h1, 'em');
    var titulo = h1 ? limpo(Array.prototype.filter.call(h1.childNodes, function (n) { return n.nodeType === 3; }).map(function (n) { return n.textContent; }).join(' ')) : '';
    var tm = (S && S.tema) || {};
    return {
      titulo: titulo || (window.RM_CATALOGO && S.cat && S.cat.title) || '',
      sub: em ? limpo(em.textContent).replace(/\.$/, '') : (tm.sub || ''),              // matéria sem hero próprio (.s2-hero): o descritor do tema fornece subtítulo e migalhas
      miga: ov ? limpo(ov.textContent).split('·').map(limpo).filter(Boolean) : (tm.miga || [])
    };
  }

  function portada(tema) {
    var cp = S.capa; if (!cp) return;
    var d = S.datos;
    var body = q1(cp, '.rm-l2-cover-body');
    var eb = q1(cp, '.rm-l2-eyebrow'), h1 = q1(cp, '.rm-l2-cover-title'), sb = q1(cp, '.rm-l2-cover-sub'), mt = q1(cp, '.rm-l2-cover-meta');
    /* migalhas «Guía de estudio / 6.º semestre / Hospital Universitario» (texto real do hero do conteúdo) */
    if (eb && d.miga.length) {
      TEXTOS.push({ e: eb, t: eb.textContent });
      eb.textContent = '';
      d.miga.forEach(function (m, i) {
        if (i) { var sl = el('i'); sl.textContent = '/'; eb.appendChild(sl); }
        var s = el('span'); s.textContent = m; eb.appendChild(s);
      });
      sa(eb, 'data-rm-miga', '1');
    }
    if (h1 && d.titulo) st(h1, d.titulo);
    if (sb) { if (d.sub) st(sb, d.sub); }
    /* legenda das unidades (cores do tema) no lugar do «14 bloques» */
    if (mt) {
      TEXTOS.push({ e: mt, t: mt.textContent }); mt.textContent = '';
      sa(mt, 'data-rm-leyenda', '1');
      unidadesUsadas().forEach(function (u) {
        var sp = el('span'); var dot = el('i'); dot.style.background = u.color;
        sp.appendChild(dot); sp.appendChild(document.createTextNode(u.nombre)); mt.appendChild(sp);
      });
    }
    /* rótulo «MODOS DE ESTUDIO» antes dos cartões de recursos */
    var res = q1(cp, '.rm-l2-res');
    if (res) {
      var lb = ui('div', 'rm-sis-label'); var b = el('b'); b.textContent = 'Modos de estudio'; lb.appendChild(b); lb.appendChild(el('i'));
      cp.insertBefore(lb, res);
      qa(res, '.rm-l2-rescard').forEach(function (c, i) {
        var r = S.recursos[i]; if (!r) return;
        var m = /^\s*(\d+)/.exec(r.sub || '');
        if (m) sa(c, 'data-rm-n', m[1]);
        var s = q1(c, '.rm-l2-rescard-s'), desc = tema.recursos && tema.recursos[r.k];
        if (s && desc) st(s, desc);
      });
    }
    /* medalhões */
    var arteMed = !!(window.RM_ART && window.RM_ART[S.slug]);
    var medList = arteMed ? (tema.medallones || []).map(function (m, k) { var o = {}; for (var p in m) o[p] = m[p]; o.arte = '/assets/art/' + S.slug + '/lateral-0' + (k % 3 + 1) + '.webp'; return o; }) : [];   // só arte do Work; sem ela ⇒ sem medalhões
    if (!medList.length) sa(cp, 'data-rm-sin-meds', '1');       // tema sem medalhões (ainda sem ilustrações aprovadas): a capa usa a largura toda
    var me = ui('div', 'rm-sis-meds', { 'aria-hidden': 'true' });
    medList.forEach(function (m) {
      var w = ui('div', 'rm-sis-med');
      w.style.cssText = '--med:' + m.tam + 'px;margin-left:' + m.ml + 'px;margin-top:' + m.mt + 'px;transform:rotate(' + m.rot + 'deg);z-index:' + m.z;
      sa(w, 'data-rm-cap', String(m.cap));
      w.appendChild(el('img', '', { src: m.arte, alt: '', width: '178', height: '178', decoding: 'async', fetchpriority: 'high' }));
      var t = el('span'); t.textContent = m.t; w.appendChild(t);
      me.appendChild(w);
    });
    if (me.childNodes.length) cp.insertBefore(me, body ? body.nextSibling : cp.firstChild);

    indice(tema);
  }

  function unidadesUsadas() {
    var vistas = {}, out = [];
    S.secs.forEach(function (s) {
      var d = S.tema.unidades[s.grupo]; if (d && !vistas[s.grupo]) { vistas[s.grupo] = 1; out.push({ nombre: d.nombre, color: corUnidad(s.grupo) }); }
    });
    return out;
  }

  function cuentaBloques(l) { var v = {}; l.forEach(function (s) { v[s.c.cap] = 1; }); return Object.keys(v).length; }   // as partes de um bloco contam uma vez

  /* «Índice de la materia»: grade de cartões (número + título + meta real), por unidade */
  function indice(tema) {
    var cp = S.capa, bloques = S.secs.filter(function (s) { return s.c.tipo === 'bloque'; });
    var unidades = {}, ordem = [];
    bloques.forEach(function (s) { var u = s.grupo || s.unidad || '·'; if (!unidades[u]) { unidades[u] = []; ordem.push(u); } unidades[u].push(s); });
    var guia = S.secs.filter(function (s) { return s.c.tipo === 'guia'; });
    var repaso = S.secs.filter(function (s) { return s.c.tipo === 'repaso'; });

    var box = ui('section', 'rm-sis-idx', { 'aria-label': 'Índice de la materia' });
    var cab = el('div', 'rm-sis-idx-h');
    var t = el('b'); t.textContent = 'Índice de la materia'; cab.appendChild(t);
    var sub = el('span');
    sub.textContent = plural(cuentaBloques(bloques), 'bloque', 'bloques') + (ordem.length > 1 ? ' · ' + plural(ordem.length, 'unidad', 'unidades') : '') +
      ((guia.length || repaso.length) ? ' · más punto de partida, compendio y banco' : '');
    cab.appendChild(sub); box.appendChild(cab);

    var kArte = 0;
    function grupo(rot, nombre, lista, cor) {
      if (!lista.length) return;
      var g = el('div', 'rm-sis-idx-g');
      var l = el('div', 'rm-sis-ulab'); var b = el('b'); b.textContent = rot; l.appendChild(b);
      if (nombre) { var s = el('span'); s.textContent = nombre; l.appendChild(s); }
      l.appendChild(el('i'));
      var qn = el('em'); qn.textContent = lista[0].c.tipo === 'bloque' ? plural(cuentaBloques(lista), 'bloque', 'bloques') : plural(lista.length, 'sección', 'secciones'); l.appendChild(qn);
      if (cor) l.style.setProperty('--ulab', cor);
      g.appendChild(l);
      var grid = el('div', 'rm-sis-idx-grid');
      lista.forEach(function (s) {
        var a = el('a', 'rm-sis-card', { href: '#' + s.id, 'data-rm-go': s.id, 'data-rm-cap': String(s.c.cap) });
        if (s.c.tipo === 'bloque') { var ar = arteCard(s, kArte++); if (ar) { a.appendChild(ar); a.classList.add('has-art'); } }
        var n = el('span', 'rm-sis-card-n'); n.textContent = s.c.n; a.appendChild(n);
        var tx = el('span', 'rm-sis-card-t');
        if (s.c.tipo === 'bloque') { var kk = el('small', 'rm-sis-card-kk'); kk.textContent = rotuloBloque(s); tx.appendChild(kk); }
        var tc = tituloCard(s.titulo), tt = el('b'); tt.textContent = tc[0]; tx.appendChild(tt);
        var ds = tc[1] || temaMarcador(s); if (ds) { var dd = el('span', 'rm-sis-card-d'); dd.textContent = ds; tx.appendChild(dd); }
        var itens = metaItens(s.n);
        if (itens.length) {
          var mm = el('span', 'rm-sis-card-m');
          itens.forEach(function (it) { var k = el('span', 'rm-sis-card-k'); var nb = el('b'); nb.textContent = String(it[0]); k.appendChild(nb); k.appendChild(document.createTextNode(' ' + it[1])); mm.appendChild(k); });
          tx.appendChild(mm);
        }
        a.appendChild(tx); grid.appendChild(a);
      });
      g.appendChild(grid); box.appendChild(g);
    }
    grupo('PUNTO DE PARTIDA', '', guia);
    ordem.forEach(function (u) { var d = tema.unidades[u]; grupo(u === '·' ? 'BLOQUES' : 'UNIDAD ' + u, d ? d.nombre : '', unidades[u], corUnidad(u)); });
    grupo('REPASO', 'Compendio y banco', repaso);
    cp.appendChild(box);
  }

  /* ------------------------------ faixa (header) ------------------------------ */
  function banda() {
    var band = S.band; if (!band) return;
    var logo = q1(band, '.rm-l2-logo'), nome = q1(band, '.rm-l2-name');
    var d = S.datos;
    var marca = ui('b', 'rm-sis-brand'); marca.textContent = 'Repasso Med';
    var sep = ui('span', 'rm-sis-sep');
    if (logo) { logo.parentNode.insertBefore(marca, logo.nextSibling); marca.parentNode.insertBefore(sep, marca.nextSibling); }
    if (nome) {
      var b = q1(nome, 'b'), sm = q1(nome, 'small');
      if (b && d.titulo) st(b, d.titulo);
      S.pos = sm; S.posOrig = sm ? sm.textContent : '';
      etiquetaPosicion();
    }
    /* pílulas de modo: atalhos para a 1.ª ocorrência na Página completa (mesmo caminho dos cartões da capa).
       Os modos isolados (B3) seguem como estão na lateral. */
    var chip = q1(band, '.rm-l2-chip');
    var pills = ui('nav', 'rm-sis-modes', { 'aria-label': 'Ir a' });
    S.recursos.forEach(function (r, i) {
      var p = ui('button', 'rm-sis-pill', { type: 'button', 'data-rm-res': String(i), 'data-rm-k': r.k });
      p.textContent = r.t; pills.appendChild(p);
    });
    band.insertBefore(pills, chip || q1(band, '.rm-l2-mat'));
    S.pills = pills;
    /* «Sair»: o botão flutuante do site (#logout-fab, canto inferior direito) cobria a leitura no celular. No piloto ele fica oculto (CSS) e o MESMO
       controle passa a viver na faixa fixa: este botão só delega o clique ao original (o handler de logout do site não muda). */
    var fab = document.getElementById('logout-fab');
    if (fab) {
      var out = ui('button', 'rm-sis-out', { type: 'button', 'aria-label': 'Salir de la cuenta', title: 'Salir' });
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('width', '18'); svg.setAttribute('height', '18'); svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '1.9'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); svg.setAttribute('aria-hidden', 'true');
      var pth = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pth.setAttribute('d', 'M10 5H5v14h5M15 8l4 4-4 4M19 12H9'); svg.appendChild(pth);
      var lb = el('span'); lb.textContent = (fab.textContent || 'Sair').trim();
      out.appendChild(svg); out.appendChild(lb);
      band.appendChild(out);
    }
    refletir();
  }

  /* Ferramentas de estudio (lápis/marcador/goma): no celular o botão-maleta flutuante e o trilho vertical da V2 ficavam SOBRE tabelas e notas.
     Só no piloto e só < 768 px (CSS): o botão da maleta vira um botão da faixa fixa (este) que DELEGA o clique ao #rm2-fab original, e a toolbox
     abre como uma barra horizontal encostada embaixo (dock) com espaço reservado (--rm-dock-h) — o motor da caneta (traço, goma, gravação,
     âncoras, estado armado) não é tocado: só posição/forma por CSS e este espelho de estado (aria-expanded / «armado»). */
  var ICO_TOOLS = 'M4 8h16v11H4zM9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16';
  function ferramentas() {
    function ligar() {
      if (!S) return true;
      if (S.tools) return true;
      var fab = document.getElementById('rm2-fab'), box = fab && fab.closest('.rm2-box');
      if (!fab || !box) return false;
      var b = ui('button', 'rm-sis-tools', { type: 'button', 'aria-label': 'Herramientas de estudio: lápiz, marcador y goma', title: 'Herramientas de estudio', 'aria-expanded': 'false', 'aria-controls': 'rm2-panel' });
      var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      sv.setAttribute('viewBox', '0 0 24 24'); sv.setAttribute('width', '20'); sv.setAttribute('height', '20'); sv.setAttribute('fill', 'none'); sv.setAttribute('stroke', 'currentColor');
      sv.setAttribute('stroke-width', '1.9'); sv.setAttribute('stroke-linecap', 'round'); sv.setAttribute('stroke-linejoin', 'round'); sv.setAttribute('aria-hidden', 'true');
      var pt = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pt.setAttribute('d', ICO_TOOLS); sv.appendChild(pt); b.appendChild(sv);
      var out = q1(S.band, '.rm-sis-out'); S.band.insertBefore(b, out || null);
      S.tools = b;
      /* O espelho da toolbox NÃO pode forçar layout enquanto o aluno escreve. A V2 chama `refletir()` (que reescreve `aria-expanded`/classes do FAB mesmo com o valor igual)
         a cada traço — e o MutationObserver dispara a cada reescrita. Antes, cada disparo lia `getComputedStyle(box).display` + `getBoundingClientRect()` com o documento «sujo»
         (traço novo + classes do corpo) = estilo + layout síncronos de ~16 mil nós no pointerup (medido: ~80 ms a 4× de CPU; #456). Agora: (1) só reage quando o ESTADO
         (aberta/armada) realmente mudou; (2) a altura do dock (`--rm-dock-h`) só é lida quando a caixa muda de tamanho (ResizeObserver: o layout já está pronto) ou na janela
         (resize) — nunca por reescrita de atributo igual. */
      var GEO = {};
      var sync = function (rec) {
        if (!S) return;
        var open = box.classList.contains('open'), armed = fab.classList.contains('armed');
        var geo = rec === GEO;                                              // ResizeObserver/resize chamam com a geometria como pedido explícito
        var mudou = open !== S.tOpen || armed !== S.tArmed;
        if (!mudou && !geo && S.tOpen !== undefined) return;                 // reescrita do mesmo valor: nada a fazer, nada a medir
        S.tOpen = open; S.tArmed = armed;
        b.setAttribute('aria-expanded', String(open)); b.classList.toggle('is-open', open); b.classList.toggle('is-armed', armed);
        /* `--rm-dock-h` é variável da RAIZ (herdada): cada MUDANÇA de valor reaplica o estilo da árvore inteira (medido na #456: ~120 ms a 4× de CPU, 1 600 elementos). Por isso:
           (1) só existe dock < 768 px (o CSS só usa a variável lá): em tablet/desktop não se escreve nada; (2) toolbox ABERTA mas oculta pela VISTA (modo isolado, lightbox: display:none)
           mantém a última altura em vez de ir a 0 e voltar — antes, TODA ida e volta a um modo com a toolbox aberta custava duas recalculações completas e a «travada» do aluno;
           (3) só escreve quando o valor muda. */
        var estreito = false; try { estreito = !!(window.matchMedia && window.matchMedia('(max-width: 767.98px)').matches); } catch (e) {}
        var h;
        if (!estreito || !open) h = 0;
        else if (getComputedStyle(box).display !== 'none') h = Math.round(box.getBoundingClientRect().height);
        else h = S.dockH || 0;
        S.dockH = h;
        if (h !== S.dockEscrito) { ROOT.style.setProperty('--rm-dock-h', h + 'px'); S.dockEscrito = h; }
        if (open) ROOT.setAttribute('data-rm-tools', 'open'); else ROOT.removeAttribute('data-rm-tools');      // o player recolhe enquanto a toolbox está aberta
        if (S.pl && S.pl.sync) S.pl.sync();
      };
      S.toolsSync = sync;
      try { S.toolsMO = new MutationObserver(sync); S.toolsMO.observe(box, { attributes: true, attributeFilter: ['class'] }); S.toolsMO.observe(fab, { attributes: true, attributeFilter: ['class', 'aria-expanded'] }); } catch (e) {}
      try { if (window.ResizeObserver) { S.toolsRO = new ResizeObserver(function () { sync(GEO); }); S.toolsRO.observe(box); } } catch (e) {}
      S.toolsGeo = function () { sync(GEO); }; window.addEventListener('resize', S.toolsGeo);
      /* A V2 minimiza a toolbox em qualquer pointerdown FORA dela e depois o clique reabriria (o botão da faixa não está dentro de .rm2-box):
         com o dedo, tocar para FECHAR fecharia e reabriria. Este botão é o próprio FAB espelhado, então o pointerdown dele não conta como «fora». */
      S.toolsPtr = function (e) { var t = e.target; if (t && t.closest && t.closest('.rm-sis-tools')) e.stopPropagation(); };
      window.addEventListener('pointerdown', S.toolsPtr, true);
      sync();
      return true;
    }
    if (ligar()) return;
    try {                                            // a toolbox da V2 é montada depois da aba: espera ela aparecer
      S.toolsWait = new MutationObserver(function () { if (ligar()) { try { S.toolsWait.disconnect(); } catch (e) {} } });
      S.toolsWait.observe(document.body, { childList: true });
    } catch (e) {}
  }

  /* ------------------------------- player do audiobook (só apresentação) -------------------------------
     O motor (rm-audio.js), o boot, o manifesto, as URLs assinadas e a mídia NÃO são tocados. O que existe aqui:
       1. pede ao layout que hospede o player numa CARD dentro da lateral docked (`data-rm-dock-force="side"`; o motor entra em «lateral»
          e publica --rm-player-h = 0, então nada atravessa a folha de leitura) — fora da lateral docked vale a decisão original (barra embaixo);
       2. espelha estado do motor em atributos do <html>/slot (aberto, card na lateral, altura do rodapé da lateral, progresso 0–100 %) só para o CSS;
       3. no celular estreito, um botão «ampliar/reduzir» (UI derivada, filho do slot) alterna barra de 1 linha ↔ card completo; com a caneta
          armada (chip) ou a toolbox aberta, o player fica recolhido e a altura é re-medida pelo próprio motor (refreshLayout, API pública).
     Tudo é desfeito no detach; sem o tema nada disto existe. */
  var ICO_CHEV = 'M6 14l6-6 6 6';
  var COL_MIN = 1430;               // largura a partir da qual a coluna direita (216 px) cabe sem estreitar o texto (780 px) — medido: 264 lateral + 12 respiro + 88 (padding da folha) + 780 + 67 toolbox + 216
  var ALT_CARD = 540;               // abaixo disto (px de altura) a lateral não comporta o card + o índice: o player volta à barra compacta embaixo
  function refrescarPlayer() {
    var p = S && S.pl; if (!p || p.rf) return;
    p.rf = requestAnimationFrame(function () {
      p.rf = 0;
      try { var e = window.RMAudioBoot && window.RMAudioBoot._engine && window.RMAudioBoot._engine(); if (e && e.refreshLayout) e.refreshLayout(); } catch (x) {}
    });
  }
  function player() {
    var slot = document.getElementById('rm-l2-player'); if (!slot) return;
    var P = S.pl = { slot: slot, x: false, eff: false, col: false, open: false, rf: 0, force: (window.innerHeight || 0) >= ALT_CARD, narrow: window.matchMedia ? window.matchMedia('(max-width: 639.98px)') : null };
    if (P.force) ROOT.setAttribute('data-rm-dock-force', 'side');
    var b = ui('button', 'rm-sis-aud-x', { type: 'button', 'aria-expanded': 'false', 'aria-controls': 'rm-l2-player', 'aria-label': 'Ampliar el reproductor: posición y velocidad', title: 'Ampliar el reproductor' });
    var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sv.setAttribute('viewBox', '0 0 24 24'); sv.setAttribute('width', '22'); sv.setAttribute('height', '22'); sv.setAttribute('fill', 'none'); sv.setAttribute('stroke', 'currentColor');
    sv.setAttribute('stroke-width', '2.4'); sv.setAttribute('stroke-linecap', 'round'); sv.setAttribute('stroke-linejoin', 'round'); sv.setAttribute('aria-hidden', 'true');
    var pt = document.createElementNS('http://www.w3.org/2000/svg', 'path'); pt.setAttribute('d', ICO_CHEV); sv.appendChild(pt); b.appendChild(sv);
    slot.appendChild(b); P.btn = b;
    P.sync = function () {
      if (!S || S.pl !== P) return;
      var open = slot.getAttribute('data-rm-audio') === 'open', pen = slot.hasAttribute('data-rm-pen'), aud = q1(slot, '.rm-audio');
      var modo = aud && aud.getAttribute('data-mode'), estado = aud ? (aud.getAttribute('data-state') || '') : '';
      if (open) ROOT.setAttribute('data-rm-aud', 'open'); else ROOT.removeAttribute('data-rm-aud');
      if (open && estado) ROOT.setAttribute('data-rm-aud-state', estado); else ROOT.removeAttribute('data-rm-aud-state');
      var lateral = open && modo === 'lateral' && ROOT.getAttribute('data-rm-lmode') === 'docked';
      var sk = q1(slot, '.rm-audio__seek'), mx = sk ? +sk.max : 0, pc = mx > 0 ? Math.max(0, Math.min(100, (+sk.value / mx) * 100)) : 0;
      slot.style.setProperty('--rm-sis-prog', pc.toFixed(1) + '%');
      var quer = (window.innerHeight || 0) >= ALT_CARD;                // janela baixíssima: sem card no alto à direita (o layout reavalia o dock com o resize)
      if (quer !== P.force) { P.force = quer; if (quer) ROOT.setAttribute('data-rm-dock-force', 'side'); else ROOT.removeAttribute('data-rm-dock-force'); remedir(); }
      /* abre já EXPANDIDO onde a coluna direita cabe sem estreitar a folha (A); senão fica no quadrado pequeno (B) e o aluno expande */
      if (open && !P.open) { P.open = true; if (lateral && (document.documentElement.clientWidth || window.innerWidth) >= COL_MIN) P.x = true; }
      if (!open) { P.open = false; P.x = false; }
      var eff = !!(open && P.x && ((P.narrow && P.narrow.matches && modo === 'bottom' && !pen && !ROOT.hasAttribute('data-rm-tools')) || lateral));
      var col = !!(eff && lateral);                                     // coluna reservada à direita só com o card expandido no desktop
      if (col !== P.col) {
        P.col = col;
        if (col) ROOT.setAttribute('data-rm-aud-col', ''); else ROOT.removeAttribute('data-rm-aud-col');
        try { if (window.RMLayout && window.RMLayout.pedirReposicao) window.RMLayout.pedirReposicao(); } catch (x) {}   // a folha se deslocou: a tinta acompanha (API pública, coalescida)
      }
      if (eff !== P.eff) {
        P.eff = eff;
        if (eff) slot.setAttribute('data-rm-sis-x', ''); else slot.removeAttribute('data-rm-sis-x');
        refrescarPlayer();                                // a altura mudou: o motor re-mede e republica --rm-player-h
      }
      var tit = (q1(slot, '.rm-audio__title') || {}).textContent || '', est = { playing: 'reproduciendo', paused: 'en pausa', loading: 'cargando', error: 'sin conexión' }[estado] || '';
      var rotulo = lateral ? (eff ? 'Reducir el reproductor' : 'Abrir el reproductor: ' + tit + (est ? ' · ' + est : '')) : (eff ? 'Reducir el reproductor' : 'Ampliar el reproductor: posición y velocidad');
      b.setAttribute('aria-expanded', String(eff)); b.setAttribute('aria-label', rotulo); b.title = rotulo;
    };
    P.inp = function (e) { if (e.target && e.target.classList && e.target.classList.contains('rm-audio__seek')) P.sync(); };
    slot.addEventListener('input', P.inp, true);
    try {
      P.mo = new MutationObserver(P.sync);
      P.mo.observe(slot, { attributes: true, subtree: true, childList: true, attributeFilter: ['data-rm-audio', 'data-rm-pen', 'data-mode', 'data-state', 'aria-valuetext'] });
    } catch (e) {}
    if (P.narrow && P.narrow.addEventListener) P.narrow.addEventListener('change', P.sync);
    window.addEventListener('resize', P.sync);
    P.sync();
    refrescarPlayer();                                     // se o motor já montou antes do tema, re-mede com o CSS do tema
  }
  function soltarPlayer(P) {
    try { if (P.mo) P.mo.disconnect(); if (P.rf) cancelAnimationFrame(P.rf); } catch (e) {}
    try { P.slot.removeEventListener('input', P.inp, true); window.removeEventListener('resize', P.sync); if (P.narrow && P.narrow.removeEventListener) P.narrow.removeEventListener('change', P.sync); } catch (e) {}
    try { P.slot.removeAttribute('data-rm-sis-x'); P.slot.style.removeProperty('--rm-sis-prog'); } catch (e) {}
    ['data-rm-dock-force', 'data-rm-aud', 'data-rm-aud-card', 'data-rm-aud-col', 'data-rm-aud-state'].forEach(function (a) { ROOT.removeAttribute(a); });
    ROOT.style.removeProperty('--rm-sis-foot-h');
  }

  /* «Inicio · índice de la materia» · «Bloque 04 · Síndrome Parenquimatoso» · «Modo · Preguntas» */
  function etiquetaPosicion() {
    if (!S || !S.pos) return;
    if (window.RMNav && window.RMNav.ativo && window.RMNav.ativo()) { var en = window.RMNav.etiqueta(); if (en) { S.pos.textContent = en; return; } }
    var v = window.RMModes && window.RMModes.view, m = v && v !== 'full' ? window.RMModes.porId(v) : null;
    var s = '';
    if (m) s = 'Modo · ' + m.label;
    else {
      var cur = q1(S.lateral || document, '.rm-l2-block-link[aria-current="location"]');
      var id = cur && cur.getAttribute('data-target'), sec = id && S.secs.filter(function (x) { return x.id === id; })[0];
      s = sec ? ((sec.c.tipo === 'bloque' ? rotuloBloque(sec) + ' · ' : '') + curto(sec.titulo)) : 'Inicio · índice de la materia';
    }
    S.pos.textContent = s;
  }
  var VISTA_K = { infografias: 'fig', preguntas: 'quiz', flashcards: 'fc', auscultacion: 'aud' };
  function refletir() {
    refletirAnexos();
    if (!S || !S.pills) return;
    var v = window.RMModes && window.RMModes.view, k = v === 'full' ? 'res' : VISTA_K[v];
    if (window.RMNav && window.RMNav.ativo && window.RMNav.ativo() && v === 'audiobooks') k = 'ab';
    qa(S.pills, '.rm-sis-pill').forEach(function (p) {
      var on = !!k && p.getAttribute('data-rm-k') === k;
      p.classList.toggle('is-on', on);
      if (on) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current');
    });
    etiquetaPosicion();
  }

  /* ------------------------------- lateral (L1) ------------------------------- */
  function lateral() {
    var side = S.lateral = document.getElementById('rm-l2-side'); if (!side) return;
    var sc = q1(side, '.rm-l2-side-scroll'), tree = q1(side, '.rm-l2-tree');
    if (!sc || !tree) return;
    /* cartão «Mi cuaderno» (identidade da matéria, com marcadores) */
    var card = ui('div', 'rm-sis-nb');
    var k = el('span', 'rm-sis-nb-k'); k.textContent = S.datos.titulo.toUpperCase(); card.appendChild(k);
    var b = el('b'); b.textContent = 'Mi cuaderno'; card.appendChild(b);
    card.appendChild(el('i', 'rm-sis-nb-m'));
    card.appendChild(el('i', 'rm-sis-nb-r1')); card.appendChild(el('i', 'rm-sis-nb-r2'));
    sc.insertBefore(card, sc.firstChild);

    /* número, cor e rótulos de unidade nas linhas do índice (a numeração é a do CONTEÚDO: «BLOQUE 04» = s2-b04, guia = 00) */
    var grupoAtual = null;
    S.secs.forEach(function (s) {
      var row = q1(tree, '.rm-l2-block[data-block="' + s.id + '"]'); if (!row) return;
      sa(row, 'data-rm-cap', String(s.c.cap));
      var i = q1(row, '.rm-l2-block-link i'); if (i) st(i, s.c.n);
      var lb = q1(row, '.rm-l2-block-link span'); if (lb) { var lt = curto(lb.textContent); if (lt) st(lb, lt); }   // o número do título já está na insígnia
      var g = s.c.tipo === 'bloque' ? 'U' + (s.grupo || s.unidad) : (s.c.tipo === 'repaso' ? 'R' : 'G');
      if (g !== grupoAtual && s.c.tipo !== 'guia') {
        var lab = ui('div', 'rm-sis-ulab rm-sis-ulab--side');
        var bb = el('b'); var ss = el('span');
        if (g === 'R') { bb.textContent = 'REPASO'; ss.textContent = 'Compendio y banco'; }
        else { var gu = s.grupo || s.unidad; var u = S.tema.unidades[gu]; bb.textContent = gu === '·' ? 'BLOQUES' : 'UNIDAD ' + gu; ss.textContent = u ? u.nombre : ''; }
        lab.appendChild(bb); lab.appendChild(ss); lab.appendChild(el('i'));
        tree.insertBefore(lab, row);
      }
      grupoAtual = g;
    });
  }

  /* ------------------------------ eventos ------------------------------ */
  function ir(alvo) {
    if (!alvo || !window.RMLayout || typeof window.RMLayout.irPara !== 'function') return;
    if (window.RMNav && window.RMNav.ativo && window.RMNav.ativo()) { window.RMNav.irParaAlvo(alvo); return; }   // navegação por bloco: abre SÓ o bloco do alvo
    if (window.RMModes && window.RMModes.view !== 'full') {
      window.RMModes.requestView('full', { restaurar: false, depois: function () { window.RMLayout.irPara(alvo); } });
    } else window.RMLayout.irPara(alvo);
  }
  function aoClicar(e) {
    var t = e.target; if (!t || !t.closest) return;
    var go = t.closest('[data-rm-go]');
    if (go) {
      e.preventDefault();
      var id = go.getAttribute('data-rm-go'), sec = S.secs.filter(function (x) { return x.id === id; })[0];
      if (sec) ir(sec.el);
      return;
    }
    var ax = t.closest('.rm-sis-aud-x');
    if (ax) { if (S.pl) { S.pl.x = !S.pl.x; S.pl.sync(); } return; }
    var st2 = t.closest('.rm-sis-tools');
    if (st2) { var fb = document.getElementById('rm2-fab'); if (fb) fb.click(); return; }
    var so = t.closest('.rm-sis-out');
    if (so) { var f = document.getElementById('logout-fab'); if (f) f.click(); return; }
    var p = t.closest('.rm-sis-pill');
    if (p) {
      if (window.RMNav && window.RMNav.ativo && window.RMNav.ativo()) {            // navegação por bloco: a pílula abre o modo / o índice geral
        var kk = p.getAttribute('data-rm-k');
        if (kk === 'res') window.RMNav.abrirIndice(); else window.RMNav.abrirModo(kk);
        return;
      }
      var r = S.recursos[+p.getAttribute('data-rm-res')];
      if (r && r.alvo && r.alvo.isConnected !== false) ir(r.alvo);
    }
  }

  /* ------------------------------- attach/detach ------------------------------- */
  function attach(tab, slug) {
    if (S && S.tab === tab) return;
    if (S) detach();
    var tema = TEMAS[slug || 'semiologia-ii'];
    if (!tema) throw new Error('sin tema');
    if (!window.RMLayout || !window.RMModes || typeof window.RMLayout.irPara !== 'function') throw new Error('sin layout');
    var capa = q1(document, '.rm-l2-cover'), band = document.getElementById('rm-l2-band');
    if (!capa || !band) throw new Error('sin shell');

    S = { tab: tab, tema: tema, slug: slug || 'semiologia-ii', capa: capa, band: band, atual: null, h: {} };
    S.cat = (window.RM_CATALOGO || []).filter(function (c) { return c.slug === S.slug; })[0] || {};
    S.secs = lerSecoes(tab, tema);
    S.soltos = classificarSoltos(tab);
    if (!S.secs.length) throw new Error('sin secciones');
    S.recursos = (window.RMLayout.recursos && window.RMLayout.recursos()) || [];
    S.datos = dadosCapa();

    fonte();
    ROOT.classList.add('rm-sis');
    ROOT.setAttribute('data-rm-tema', S.slug);
    tab.classList.add('rm-sis-s'); sa(tab, 'data-rm-tema', S.slug);
    hojaDegrade();
    marcarCapitulos(tema);
    tituloBloco(tema);
    tablas(tema);
    preguntas();
    portada(tema);
    banda();
    lateral();

    S.h.click = aoClicar;
    document.addEventListener('click', S.h.click);
    /* faixa grudada no topo? (o cabeçalho global já saiu da tela) → só então ela mostra a marca */
    S.h.stuck = function () {
      if (!S || S.stuckPend) return;
      S.stuckPend = true;
      requestAnimationFrame(function () {
        if (!S) return; S.stuckPend = false;
        var g = S.band.getBoundingClientRect().top <= 1;
        if (g) ROOT.setAttribute('data-rm-stuck', ''); else ROOT.removeAttribute('data-rm-stuck');
      });
    };
    window.addEventListener('scroll', S.h.stuck, { passive: true });
    window.addEventListener('resize', S.h.stuck);
    S.h.stuck();
    window.RMModes.onChange(function () { refletir(); });
    /* posição atual (scroll-spy do próprio layout marca aria-current na lateral): só observa */
    try {
      S.mo = new MutationObserver(function () {
        var c = q1(S.lateral || document, '.rm-l2-block-link[aria-current="location"]');
        S.atual = c ? c.getAttribute('data-target') : null;
        var row = c && c.closest('.rm-l2-block');
        if (S.aqui && S.aqui !== row) S.aqui.removeAttribute('data-rm-here');      // linha do bloco em leitura (sem :has(): navegadores antigos)
        if (row) sa(row, 'data-rm-here', '1');
        S.aqui = row || null;
        refletir();
      });
      if (S.lateral) S.mo.observe(S.lateral, { attributes: true, subtree: true, attributeFilter: ['aria-current'] });
    } catch (e) {}
    ferramentas();
    player();
    refletir();
    if (window.RMLayout.pedirReposicao) window.RMLayout.pedirReposicao();    // as alturas mudaram: a tinta acompanha (API pública, coalescida)
    remedir();
  }

  /* as alturas do cabeçalho mudaram (compacto): pede ao layout que meça a faixa de novo (o handler de resize dele só mede) */
  function remedir() {
    requestAnimationFrame(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) {} });
  }

  function detach() {
    try { if (window.RMNav && window.RMNav.ativo && window.RMNav.ativo()) window.RMNav.detach(); } catch (e) {}   // a navegação por bloco depende do tema: sai antes
    if (!S) { try { ROOT.classList.remove('rm-sis'); ROOT.removeAttribute('data-rm-tema'); } catch (e) {} return; }
    var tab = S.tab;
    try { (S.soltos || []).forEach(function (x) { x.e.removeAttribute('data-rm-anexo-cur'); }); } catch (e) {}
    try { document.removeEventListener('click', S.h.click); } catch (e) {}
    try { window.removeEventListener('scroll', S.h.stuck); window.removeEventListener('resize', S.h.stuck); } catch (e) {}
    ROOT.removeAttribute('data-rm-stuck');
    try { if (S.mo) S.mo.disconnect(); } catch (e) {}
    try { if (S.toolsMO) S.toolsMO.disconnect(); if (S.toolsRO) S.toolsRO.disconnect(); if (S.toolsWait) S.toolsWait.disconnect(); window.removeEventListener('resize', S.toolsGeo); if (S.toolsPtr) window.removeEventListener('pointerdown', S.toolsPtr, true); } catch (e) {}
    ROOT.style.removeProperty('--rm-dock-h'); ROOT.removeAttribute('data-rm-tools');
    try { if (S.pl) soltarPlayer(S.pl); } catch (e) {}
    NODOS.forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); });
    ATRS.forEach(function (a) { try { a.e.removeAttribute(a.k); } catch (e) {} });
    TEXTOS.slice().reverse().forEach(function (x) { try { x.e.textContent = x.t; } catch (e) {} });
    NODOS = []; ATRS = []; TEXTOS = [];
    try { tab.classList.remove('rm-sis-s'); } catch (e) {}
    ROOT.classList.remove('rm-sis'); ROOT.removeAttribute('data-rm-tema');
    S = null;
    try { if (window.RMLayout && window.RMLayout.pedirReposicao) window.RMLayout.pedirReposicao(); } catch (e) {}
    remedir();
  }

  window.RMSistema = {
    attach: attach,
    detach: function () { detach(); },
    TEMAS: TEMAS,
    /* registra o descritor de UMA matéria (unidades, numeração, classificação das seções). Não liga nada: o layout só monta numa matéria
       quando o rm-pilot.js (servidor) manda. Não sobrescreve um tema existente (o do piloto é aprovado) e recusa descritor sem clasificar(). */
    registrarTema: function (slug, tema) {
      if (typeof slug !== 'string' || !/^[a-z0-9][a-z0-9-]{0,60}$/.test(slug) || TEMAS[slug]) return false;
      if (!tema || typeof tema.clasificar !== 'function') return false;
      TEMAS[slug] = tema; return true;
    },
    secciones: function () { return S ? S.secs.slice() : []; },          // só leitura (a navegação por bloco lê as seções classificadas)
    soltos: function () { return S && S.soltos ? S.soltos.map(function (x) { return { tipo: x.tipo, de: x.de, tag: x.e.tagName, cls: String(x.e.className || '').split(' ')[0] }; }) : []; },   // só leitura (testes/diagnóstico)
    refletir: function () { refletir(); },
    _estado: function () { return S ? { slug: S.slug, secciones: S.secs.length, recursos: S.recursos.length } : null; }
  };
})();
