/* Neurología · apresentação de questões canônicas · PROTÓTIPO ISOLADO (não é carregado por nenhuma matéria nem por index.html).
   Fonte do pré-requisito: #797 (317 ids / 634 ocorrências; pares exatos q-neu148 = q-neu289 e q-neu-2509-05 = q-neu234).

   O QUE FAZ
   · `varrer(raiz)`   — mede ids, ocorrências e perguntas distintas (enunciado + conjunto de alternativas) e classifica cada grupo repetido.
   · `aplicar(raiz, mapa)` — para cada par DECLARADO em `mapa` (decisão humana explícita: alias → canônica), esconde o alias SOMENTE se a
                              comparação de runtime confirmar mesma avaliação (enunciado + alternativas + chave). Nunca decide sozinho.
   · `resolver(id)` / `irPara(id)` / `instalarHash()` — os dois ids antigos continuam acessíveis; o alias leva à canônica.
   · `contar(raiz)`   — ids, ocorrências, visíveis, ocultas e distintas.
   · `desfazer(raiz)` — devolve o DOM EXATAMENTE ao que era (teste byte a byte).

   O QUE NÃO FAZ (garantias testadas em canonicas.test.cjs)
   · não remove, renomeia, move nem reordena NENHUM elemento; não reescreve texto; não toca ids, gabaritos, botões nem respostas;
   · não esconde um alias que já tenha marcação (`.rm-hl`) ou que já tenha sido respondido;
   · não colapsa itens com chave diferente, nem «semelhantes» (só sinaliza);
   · não lê nem escreve rede, cookies, localStorage, Supabase, nem dados de alunos.

   POR QUE «esconder» e não «remover»: o motor de marcações indexa os nós de texto da seção sem olhar CSS (`indexar` em assets/rm-tools.js usa
   TreeWalker + lista SKIP), e a âncora de traço é «idDaSeção>índice» entre `p,li,h2..h5,table,figure,blockquote` (assets/rm-tools-v2.js, SUB_SEL).
   Remover ou mover o alias deslocaria os índices e o texto do bloco; esconder por atributo mantém os dois contratos. O teste demonstra isso com
   o motor real (e mostra que a remoção QUEBRARIA) — a compatibilidade não é presumida. Limites e riscos: docs/nova-era-temas/NEUROLOGIA-CANONICAS-FIXTURE.md. */
(function (global, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else global.RMCanonicas = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var VERSAO = '0.1.0-prototipo';
  var ATTR_DUP = 'data-rm-dup';          // no alias: id da canônica
  var ATTR_ALIAS = 'data-rm-aliases';    // na canônica: ids dos aliases escondidos (separados por espaço)
  var STYLE_ID = 'rm-canon-style';

  function norm(s) { return String(s == null ? '' : s).normalize('NFC').replace(/[​-‍﻿]/g, '').replace(/[\s ]+/g, ' ').trim().toLowerCase(); }

  function textoSemTags(el) {
    // texto do elemento sem os rótulos .quiz-tag (a etiqueta «Basada en…/MCQ/DEFINE» não faz parte da pergunta)
    var out = [];
    (function walk(n) {
      for (var c = n.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) out.push(c.nodeValue);
        else if (c.nodeType === 1 && !(c.classList && c.classList.contains('quiz-tag'))) walk(c);
      }
    })(el);
    return out.join(' ');
  }

  function semLetra(t) { return norm(t).replace(/^[a-e]\s*[\).\-:]\s*/, ''); }

  function assinatura(item) {
    var q = item.querySelector('.quiz-question');
    var pergunta = norm(q ? textoSemTags(q) : '');
    var lis = item.querySelectorAll('ul.options > li, ul.interactive-options > li');
    var opcoes = [], letras = [];
    for (var i = 0; i < lis.length; i++) { opcoes.push(semLetra(lis[i].textContent)); letras.push(norm(lis[i].textContent).charAt(0)); }
    var tipo = item.querySelector('.tf-buttons') ? 'VF' : (opcoes.length ? 'MCQ' : 'DEFINE');
    var chave = null;
    var ans = item.querySelector('.answer');
    if (tipo === 'MCQ') {
      var L = (item.getAttribute('data-correct') || '').toLowerCase();
      if (!L && ans) { var st = ans.querySelector('strong'); var m = st && norm(st.textContent).match(/^([a-e])\s*[\).\-:]/); L = m ? m[1] : ''; }
      var k = letras.indexOf(L); chave = k >= 0 ? opcoes[k] : null;                       // a chave é o TEXTO da alternativa certa, não a letra
    } else if (tipo === 'VF') {
      var b = item.querySelector('.tf-btn[onclick]'); var m2 = b && b.getAttribute('onclick').match(/checkTF\(this,\s*(true|false)\)/);
      if (m2) chave = m2[1] === 'true' ? 'V' : 'F';
      else if (ans) chave = /^\s*verdadero/i.test(ans.textContent) ? 'V' : (/^\s*falso/i.test(ans.textContent) ? 'F' : null);
    }
    var explicacao = ans ? norm(ans.textContent) : '';
    var opcoesOrd = opcoes.slice().sort();
    return {
      tipo: tipo, pergunta: pergunta, opcoes: opcoesOrd, chave: chave, explicacao: explicacao,
      sigPergunta: tipo + '|' + pergunta + '|' + opcoesOrd.join('¦'),            // «texto + alternativas» (medida da #797)
      sigAvaliacao: tipo + '|' + pergunta + '|' + opcoesOrd.join('¦') + '|' + (chave == null ? '-' : chave),
      sigCompleta: tipo + '|' + pergunta + '|' + opcoesOrd.join('¦') + '|' + (chave == null ? '-' : chave) + '|' + explicacao
    };
  }

  function tokens(s) { var o = Object.create(null); (s.match(/[a-záéíóúñü0-9]{3,}/g) || []).forEach(function (t) { o[t] = 1; }); return o; }
  function jaccard(a, b) { var ka = Object.keys(a), kb = Object.keys(b); if (!ka.length || !kb.length) return 0; var n = 0; ka.forEach(function (k) { if (b[k]) n++; }); return n / (ka.length + kb.length - n); }

  // Classes: IDENTICO · MESMA_AVALIACAO (enunciado + alternativas + chave iguais, explicação diferente = os «pares exatos» da #797)
  //          · CHAVE_DIFERENTE (enunciado + alternativas iguais, gabarito diferente: NUNCA colapsar) · SEMELHANTE (só sinalizar) · DISTINTO
  function classificar(a, b) {
    if (a.sigCompleta === b.sigCompleta) return 'IDENTICO';
    if (a.sigAvaliacao === b.sigAvaliacao) return 'MESMA_AVALIACAO';
    if (a.sigPergunta === b.sigPergunta) return 'CHAVE_DIFERENTE';
    if (a.tipo === b.tipo && jaccard(tokens(a.pergunta + ' ' + a.opcoes.join(' ')), tokens(b.pergunta + ' ' + b.opcoes.join(' '))) >= 0.8) return 'SEMELHANTE';
    return 'DISTINTO';
  }

  function itens(raiz) { return Array.prototype.slice.call(raiz.querySelectorAll('.quiz-item[id]')); }
  function idBase(id) { return String(id).replace(/^bq-/, 'q-'); }              // espelho do banco: bq-… ↔ q-…
  function secaoDe(el) { var s = el.closest('section[id]'); return s ? s.id : null; }

  /* Mede e classifica. `opts.secoes` (ids) limita a varredura; padrão: toda a raiz. */
  function varrer(raiz, opts) {
    opts = opts || {};
    var lista = itens(raiz).filter(function (el) { return !opts.secoes || opts.secoes.indexOf(secaoDe(el)) >= 0; });
    var ids = Object.create(null), porSig = Object.create(null), sigs = [];
    lista.forEach(function (el) {
      ids[idBase(el.id)] = 1;
      var a = assinatura(el); el.__sig = a;
      (porSig[a.sigPergunta] = porSig[a.sigPergunta] || []).push(el);
    });
    var grupos = [];
    Object.keys(porSig).forEach(function (k) {
      // grupo = ids-base distintos que compartem a mesma pergunta+alternativas
      var bases = Object.create(null); porSig[k].forEach(function (el) { bases[idBase(el.id)] = el; });
      var bs = Object.keys(bases);
      if (bs.length > 1) {
        var cls = []; for (var i = 1; i < bs.length; i++) cls.push(classificar(bases[bs[0]].__sig, bases[bs[i]].__sig));
        grupos.push({ ids: bs, classes: cls });
      }
    });
    // «semelhantes»: mesmo tipo e enunciado, alternativas diferentes, mas muito parecidas — só se sinaliza, nunca se colapsa
    var porEnun = Object.create(null), semelhantes = [];
    Object.keys(porSig).forEach(function (k) { var a = porSig[k][0].__sig; (porEnun[a.tipo + '|' + a.pergunta] = porEnun[a.tipo + '|' + a.pergunta] || []).push(porSig[k][0]); });
    Object.keys(porEnun).forEach(function (k) { var L = porEnun[k]; for (var i = 1; i < L.length; i++) if (classificar(L[0].__sig, L[i].__sig) === 'SEMELHANTE') semelhantes.push([idBase(L[0].id), idBase(L[i].id)]); });
    return {
      ocorrencias: lista.length,
      ids: Object.keys(ids).length,
      distintas: Object.keys(porSig).length,        // texto + alternativas (a medida da #797)
      grupos: grupos,
      semelhantes: semelhantes
    };
  }

  function injetarEstilo(doc) {
    if (doc.getElementById(STYLE_ID)) return;
    var st = doc.createElement('style'); st.id = STYLE_ID;
    st.textContent = '[' + ATTR_DUP + ']{display:none !important}';              // `!important`: o CSS do site pode dar display ao .quiz-item
    doc.head.appendChild(st);
  }

  /* `mapa`: { aliasId: canonicaId } por ID DE ELEMENTO (ex.: {'bq-neu289':'bq-neu148'}). `espelhar(mapaBase,'bq-')` gera o par do banco.
     Só age dentro de `opts.secoes` (ids de seção; padrão: nenhuma = nada acontece). Devolve o relatório. */
  function aplicar(raiz, mapa, opts) {
    opts = opts || {}; var doc = raiz.ownerDocument || raiz;
    var rel = { aplicados: [], recusados: [] };
    var secoes = opts.secoes || [];
    Object.keys(mapa).forEach(function (aliasId) {
      var canonId = mapa[aliasId];
      var alias = doc.getElementById(aliasId), canon = doc.getElementById(canonId);
      function recusa(motivo) { rel.recusados.push({ alias: aliasId, canonica: canonId, motivo: motivo }); }
      if (!alias || !canon) return recusa('id-ausente');
      if (aliasId === canonId) return recusa('mesmo-id');
      if (mapa[canonId]) return recusa('canonica-e-alias');                      // sem cadeias
      if (secoes.indexOf(secaoDe(alias)) < 0) return recusa('fora-do-escopo');
      if (secoes.indexOf(secaoDe(canon)) < 0) return recusa('canonica-fora-do-escopo');
      if (alias.hasAttribute(ATTR_DUP)) return recusa('ja-aplicado');
      if (alias.querySelector('.rm-hl')) return recusa('alias-com-marcacao');
      if (alias.classList.contains('answered')) return recusa('alias-ja-respondido');
      var cls = classificar(assinatura(alias), assinatura(canon));
      if (cls !== 'IDENTICO' && cls !== 'MESMA_AVALIACAO') return recusa('classe-' + cls);
      injetarEstilo(doc);
      alias.setAttribute(ATTR_DUP, canonId); alias.setAttribute('aria-hidden', 'true');
      var jaTem = (canon.getAttribute(ATTR_ALIAS) || '').split(' ').filter(Boolean); jaTem.push(aliasId); canon.setAttribute(ATTR_ALIAS, jaTem.join(' '));
      rel.aplicados.push({ alias: aliasId, canonica: canonId, classe: cls });
    });
    return rel;
  }

  function espelhar(mapaBase, prefixo) { var o = {}; Object.keys(mapaBase).forEach(function (k) { o[prefixo + k.replace(/^q-/, '')] = prefixo + mapaBase[k].replace(/^q-/, ''); }); return o; }

  /* Os dois ids antigos continuam acessíveis: o alias aponta para a canônica; todo o resto aponta para si mesmo. */
  function resolver(doc, id) {
    var el = doc.getElementById(id);
    if (!el) return { id: id, destino: null, alias: false, oculto: false };
    var canon = el.getAttribute(ATTR_DUP);
    if (canon) return { id: id, destino: canon, alias: true, oculto: true };
    return { id: id, destino: id, alias: false, oculto: false };
  }

  function irPara(doc, id, opts) {
    var r = resolver(doc, id); if (!r.destino) return r;
    var el = doc.getElementById(r.destino);
    if (el) { if (!el.hasAttribute('tabindex')) { el.setAttribute('tabindex', '-1'); el.setAttribute('data-rm-tabindex-tmp', '1'); } if (!(opts && opts.semScroll) && el.scrollIntoView) el.scrollIntoView({ block: 'center' }); if (el.focus) el.focus({ preventScroll: true }); }
    return r;
  }

  /* #hash apontando para um alias escondido → vai para a canônica (e reescreve o hash sem recarregar). */
  function instalarHash(win) {
    function tratar() {
      var h = decodeURIComponent((win.location.hash || '').slice(1)); if (!h) return;
      var r = resolver(win.document, h);
      if (r.alias) { if (win.history && win.history.replaceState) win.history.replaceState(null, '', '#' + r.destino); irPara(win.document, r.destino); }
    }
    win.addEventListener('hashchange', tratar); tratar();
    return tratar;
  }

  function contar(raiz, opts) {
    var v = varrer(raiz, opts); var lista = itens(raiz).filter(function (el) { return !opts || !opts.secoes || opts.secoes.indexOf(secaoDe(el)) >= 0; });
    var ocultas = lista.filter(function (el) { return el.hasAttribute(ATTR_DUP); }).length;
    return { ids: v.ids, ocorrencias: v.ocorrencias, ocultas: ocultas, visiveis: v.ocorrencias - ocultas, distintas: v.distintas };
  }

  function desfazer(raiz) {
    var doc = raiz.ownerDocument || raiz;
    Array.prototype.forEach.call(raiz.querySelectorAll('[' + ATTR_DUP + ']'), function (el) { var c = el.getAttribute(ATTR_DUP); el.removeAttribute(ATTR_DUP); el.removeAttribute('aria-hidden'); if (c) { var cEl = doc.getElementById(c); if (cEl) cEl.removeAttribute(ATTR_ALIAS); } });
    Array.prototype.forEach.call(raiz.querySelectorAll('[data-rm-tabindex-tmp]'), function (el) { el.removeAttribute('tabindex'); el.removeAttribute('data-rm-tabindex-tmp'); });
    var st = doc.getElementById(STYLE_ID); if (st) st.parentNode.removeChild(st);
  }

  return { VERSAO: VERSAO, ATTR_DUP: ATTR_DUP, ATTR_ALIAS: ATTR_ALIAS, assinatura: assinatura, classificar: classificar, varrer: varrer, aplicar: aplicar, espelhar: espelhar, resolver: resolver, irPara: irPara, instalarHash: instalarHash, contar: contar, desfazer: desfazer };
});
