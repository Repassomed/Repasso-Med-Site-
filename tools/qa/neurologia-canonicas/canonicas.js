/* Neurología · apresentação de questões canônicas · PROTÓTIPO ISOLADO (não é carregado por nenhuma matéria nem por index.html).
   Fonte do pré-requisito: #797 (317 ids / 634 ocorrências; pares q-neu148 = q-neu289 e q-neu-2509-05 = q-neu234 com a MESMA avaliação).
   Rodada de correção 7367048167 (parecer 7367042736): tudo aqui FALHA FECHADO.

   O QUE FAZ
   · `varrer(raiz)`       — recontagem SEPARADA: ids, ocorrências, texto+alternativas, avaliação (texto+alternativas+chave); lista chaves inválidas.
   · `aplicar(raiz, mapa, opts)` — recolhe (não remove) o alias DECLARADO. Exige: raiz válida; itens `.quiz-item` com id único; mesma seção do banco
                              declarada em `opts.secoes`; mapa sem cadeias/ciclos; chave MCQ/VF válida e igual; estado persistido CONHECIDO (`opts.estado`)
                              e sem grifo/nota/traço/resposta no alias; DEFINE com resposta diferente só com `opts.revisaoHumana` explícito.
   · O alias recolhido continua no mesmo lugar do DOM e pode ser reaberto por um botão acessível (aria-expanded/aria-controls), com a explicação
     histórica intacta. Nada é movido, removido nem renomeado.
   · `resolver` / `irPara` / `instalarHash` / `desinstalarHash`; `contar`; `desfazer(raiz)` (restaura EXATAMENTE atributos anteriores, só dentro da raiz).

   O QUE NÃO FAZ (testado em canonicas.test.cjs): não lê nem escreve rede, cookies, storage, Supabase nem dados de alunos; não decide canônica sozinho;
   não altera gabarito, id, texto ou ordem; não afirma segurança em produção — é protótipo sobre fixture. Limites e riscos:
   docs/nova-era-temas/NEUROLOGIA-CANONICAS-FIXTURE.md. */
(function (global, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else global.RMCanonicas = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var VERSAO = '0.2.1-prototipo';
  var ATTR_DUP = 'data-rm-dup';            // no alias: id da canônica
  var ATTR_ABERTO = 'data-rm-abierto';     // no alias reaberto pelo aluno
  var ATTR_ALIAS = 'data-rm-aliases';      // na canônica: ids dos aliases
  var ATTR_TMP = 'data-rm-tabindex-tmp';
  var STYLE_ID = 'rm-canon-style';
  var estados = new WeakMap();             // raiz -> estado (só o que ESTE módulo fez nela)
  var hashes = new WeakMap();              // window -> { handler, raiz }

  function norm(s) { return String(s == null ? '' : s).normalize('NFC').replace(/[\u200b-\u200d\ufeff]/g, '').replace(/[\s\u00a0]+/g, ' ').trim().toLowerCase(); }
  function ehEl(x) { return !!x && x.nodeType === 1 && typeof x.querySelectorAll === 'function'; }

  function textoSemTags(el) {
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

  /* Chave com fail-closed. Estados: ok · nao-aplicavel (DEFINE) · ausente · invalida · contraditoria · ambigua */
  function lerChave(item, tipo, opcoes, letras) {
    var ans = item.querySelector('.answer');
    if (tipo === 'DEFINE') return { chave: null, estado: 'nao-aplicavel' };
    if (tipo === 'MCQ') {
      var dc = (item.getAttribute('data-correct') || '').trim().toLowerCase();
      var strongs = ans ? ans.querySelectorAll('strong') : [];
      var viaStrong = null;
      if (strongs.length) { var m = norm(strongs[0].textContent).match(/^([a-e])\s*[\).\-:]/); viaStrong = m ? m[1] : ''; }
      if (!dc && viaStrong === null) return { chave: null, estado: 'ausente' };
      if (viaStrong === '') return { chave: null, estado: 'invalida' };
      if (dc && viaStrong && dc !== viaStrong) return { chave: null, estado: 'contraditoria' };
      var L = dc || viaStrong;
      if (letras.indexOf(L) < 0) return { chave: null, estado: 'invalida' };
      var vistos = Object.create(null), dup = false; opcoes.forEach(function (o) { if (vistos[o]) dup = true; vistos[o] = 1; });
      if (dup || letras.length !== opcoes.length) return { chave: null, estado: 'ambigua' };
      var tx = opcoes[letras.indexOf(L)];
      // (o negrito da resposta pode ser um RESUMO da alternativa — como em q-neu166 da main —, por isso só a LETRA é comparada, não o texto)
      return { chave: tx, estado: 'ok' };
    }
    // VF
    var btns = item.querySelectorAll('.tf-btn[onclick]'), vals = [];
    Array.prototype.forEach.call(btns, function (b) { var m2 = b.getAttribute('onclick').match(/^\s*checkTF\(this,\s*(true|false)\)\s*;?\s*$/); vals.push(m2 ? m2[1] : null); });
    if (!btns.length) return { chave: null, estado: 'ausente' };
    if (btns.length !== 2 || vals.some(function (v) { return v === null; })) return { chave: null, estado: 'invalida' };
    if (vals[0] !== vals[1]) return { chave: null, estado: 'ambigua' };           // os dois botões têm de apontar para o mesmo valor esperado
    var rot = Array.prototype.map.call(item.querySelectorAll('.tf-btn'), function (b) { return (b.getAttribute('data-tf') || '').toUpperCase(); }).sort().join('');
    if (rot !== 'FV') return { chave: null, estado: 'invalida' };
    var esperado = vals[0] === 'true' ? 'V' : 'F';
    if (ans) { var t = norm(ans.textContent); var viaTxt = /^verdadero/.test(t) ? 'V' : (/^falso/.test(t) ? 'F' : null); if (viaTxt === null) return { chave: null, estado: 'ausente' }; if (viaTxt !== esperado) return { chave: null, estado: 'contraditoria' }; }
    else return { chave: null, estado: 'ausente' };
    return { chave: esperado, estado: 'ok' };
  }

  function assinatura(item) {
    var q = item.querySelector('.quiz-question');
    var pergunta = norm(q ? textoSemTags(q) : '');
    var lis = item.querySelectorAll('ul.options > li, ul.interactive-options > li');
    var opcoes = [], letras = [];
    for (var i = 0; i < lis.length; i++) { opcoes.push(semLetra(lis[i].textContent)); letras.push(norm(lis[i].textContent).charAt(0)); }
    var tipo = item.querySelector('.tf-buttons') ? 'VF' : (opcoes.length ? 'MCQ' : 'DEFINE');
    var k = lerChave(item, tipo, opcoes, letras);
    var ans = item.querySelector('.answer');
    var explicacao = ans ? norm(ans.textContent) : '';
    var oo = opcoes.slice().sort();
    var sigP = tipo + '|' + pergunta + '|' + oo.join('¦');
    var chaveTxt = k.estado === 'ok' ? k.chave : (k.estado === 'nao-aplicavel' ? '-' : 'INVALIDA:' + k.estado + ':' + idBase(item.id || ''));   // chave inválida nunca coincide com outra
    return { tipo: tipo, pergunta: pergunta, opcoes: oo, chave: k.chave, chaveEstado: k.estado, explicacao: explicacao,
      sigPergunta: sigP, sigAvaliacao: sigP + '|' + chaveTxt, sigCompleta: sigP + '|' + chaveTxt + '|' + explicacao };
  }

  function tokens(s) { var o = Object.create(null); (s.match(/[a-záéíóúñü0-9]{3,}/g) || []).forEach(function (t) { o[t] = 1; }); return o; }
  function jaccard(a, b) { var ka = Object.keys(a), kb = Object.keys(b); if (!ka.length || !kb.length) return 0; var n = 0; ka.forEach(function (k) { if (b[k]) n++; }); return n / (ka.length + kb.length - n); }

  /* Classes: IDENTICO · MESMA_AVALIACAO (MCQ/VF: enunciado+alternativas+chave iguais, explicação diferente)
     · DEFINE_REVISAO_HUMANA (DEFINE com resposta diferente: NUNCA automático) · CHAVE_INVALIDA (ausente/inválida/contraditória/ambígua em qualquer lado)
     · CHAVE_DIFERENTE · SEMELHANTE · DISTINTO */
  function classificar(a, b) {
    if (a.chaveEstado !== 'ok' && a.chaveEstado !== 'nao-aplicavel') return 'CHAVE_INVALIDA';
    if (b.chaveEstado !== 'ok' && b.chaveEstado !== 'nao-aplicavel') return 'CHAVE_INVALIDA';
    if (a.sigCompleta === b.sigCompleta) return 'IDENTICO';
    if (a.sigPergunta === b.sigPergunta) {
      if (a.tipo === 'DEFINE') return 'DEFINE_REVISAO_HUMANA';
      return a.sigAvaliacao === b.sigAvaliacao ? 'MESMA_AVALIACAO' : 'CHAVE_DIFERENTE';
    }
    if (a.tipo === b.tipo && jaccard(tokens(a.pergunta + ' ' + a.opcoes.join(' ')), tokens(b.pergunta + ' ' + b.opcoes.join(' '))) >= 0.8) return 'SEMELHANTE';
    return 'DISTINTO';
  }

  function itens(raiz) { return Array.prototype.slice.call(raiz.querySelectorAll('.quiz-item[id]')); }
  function idBase(id) { return String(id).replace(/^bq-/, 'q-'); }
  function secaoDe(el) { var s = el.closest('section[id]'); return s ? s.id : null; }
  function porId(raiz, id) { return Array.prototype.slice.call(raiz.querySelectorAll('[id="' + String(id).replace(/["\\]/g, '\\$&') + '"]')); }

  /* Recontagem SEPARADA (nunca misturar as quatro medidas). */
  function varrer(raiz, opts) {
    opts = opts || {};
    if (!ehEl(raiz)) return { erro: 'raiz-invalida' };
    var lista = itens(raiz).filter(function (el) { return !opts.secoes || opts.secoes.indexOf(secaoDe(el)) >= 0; });
    var ids = Object.create(null), porSig = Object.create(null), porAval = Object.create(null), invalidas = [];
    lista.forEach(function (el) {
      ids[idBase(el.id)] = 1;
      var a = assinatura(el); el.__sig = a;
      (porSig[a.sigPergunta] = porSig[a.sigPergunta] || []).push(el);
      porAval[a.sigAvaliacao] = 1;
      if (a.chaveEstado !== 'ok' && a.chaveEstado !== 'nao-aplicavel') invalidas.push({ id: el.id, estado: a.chaveEstado });
    });
    var grupos = [], porEnun = Object.create(null), semelhantes = [];
    Object.keys(porSig).forEach(function (k) {
      var bases = Object.create(null); porSig[k].forEach(function (el) { bases[idBase(el.id)] = el; });
      var bs = Object.keys(bases);
      if (bs.length > 1) { var cls = []; for (var i = 1; i < bs.length; i++) cls.push(classificar(bases[bs[0]].__sig, bases[bs[i]].__sig)); grupos.push({ ids: bs, classes: cls }); }
      var a0 = porSig[k][0].__sig; (porEnun[a0.tipo + '|' + a0.pergunta] = porEnun[a0.tipo + '|' + a0.pergunta] || []).push(porSig[k][0]);
    });
    Object.keys(porEnun).forEach(function (k) { var L = porEnun[k]; for (var i = 1; i < L.length; i++) if (classificar(L[0].__sig, L[i].__sig) === 'SEMELHANTE') semelhantes.push([idBase(L[0].id), idBase(L[i].id)]); });
    return { ids: Object.keys(ids).length, ocorrencias: lista.length, textoAlternativas: Object.keys(porSig).length, avaliacoes: Object.keys(porAval).length,
      grupos: grupos, semelhantes: semelhantes, chavesInvalidas: invalidas };
  }

  function injetarEstilo(doc, est) {
    if (doc.getElementById(STYLE_ID)) return;
    var st = doc.createElement('style'); st.id = STYLE_ID;
    st.textContent = '[' + ATTR_DUP + ']:not([' + ATTR_ABERTO + ']){display:none !important}' +
      '.rm-canon-toggle{display:block;margin:4px 0;padding:4px 10px;font:inherit;font-size:.85em;cursor:pointer}';
    doc.head.appendChild(st); est.styleCriado = true;
  }

  function estadoValido(e) {
    if (!e || typeof e !== 'object' || Array.isArray(e)) return false;
    return ['grifos', 'notas', 'tracos'].every(function (k) { return Number.isInteger(e[k]) && e[k] >= 0; }) && typeof e.respondido === 'boolean';
  }

  /* `mapa`: { aliasId: canonicaId } (ids de ELEMENTO). `opts`: { secoes:[ids da seção do banco], estado:{ origem, itens:{id:{grifos,notas,tracos,respondido}} },
     revisaoHumana:[aliasIds aprovados por pessoa para DEFINE], rotulo:{mostrar,ocultar} }. */
  function aplicar(raiz, mapa, opts) {
    opts = opts || {};
    var rel = { aplicados: [], recusados: [], erro: null };
    function tudo(motivo) { rel.erro = motivo; Object.keys(mapa && typeof mapa === 'object' ? mapa : {}).forEach(function (a) { rel.recusados.push({ alias: a, canonica: mapa[a], motivo: motivo }); }); return rel; }
    if (!ehEl(raiz) || !raiz.isConnected || !raiz.ownerDocument) { rel.erro = 'raiz-invalida'; return rel; }
    if (!mapa || typeof mapa !== 'object' || Array.isArray(mapa)) { rel.erro = 'mapa-invalido'; return rel; }
    var chaves = Object.keys(mapa);
    if (chaves.some(function (k) { return typeof mapa[k] !== 'string' || !mapa[k] || !k; })) return tudo('mapa-invalido');
    // cadeias e ciclos: nenhum valor pode ser também chave (cobre A→B→C, A→B→A e A→A); recusa o mapa INTEIRO
    if (chaves.some(function (k) { return Object.prototype.hasOwnProperty.call(mapa, mapa[k]); })) return tudo('mapa-com-cadeia-ou-ciclo');
    // cadeias e ciclos ENTRE CHAMADAS: valida o mapa novo combinado com os vínculos já ativos nesta raiz (ex.: {A:B} e depois {B:A})
    var ativo = estados.get(raiz), combinado = Object.create(null);
    if (ativo) Object.keys(ativo.itens).forEach(function (k) { combinado[k] = ativo.itens[k].canonId; });
    chaves.forEach(function (k) { if (!(k in combinado)) combinado[k] = mapa[k]; });   // alias já ativo é recusado adiante como 'ja-aplicado'
    if (Object.keys(combinado).some(function (k) { return combinado[combinado[k]] !== undefined; })) return tudo('mapa-com-cadeia-ou-ciclo');
    var doc = raiz.ownerDocument;
    var secoes = Array.isArray(opts.secoes) ? opts.secoes : [];
    if (!secoes.length) return tudo('secoes-nao-declaradas');
    for (var s = 0; s < secoes.length; s++) { var sc = porId(raiz, secoes[s]); if (sc.length !== 1 || sc[0].tagName !== 'SECTION') return tudo('secao-do-banco-invalida'); }
    var est = estados.get(raiz); if (!est) { est = { itens: Object.create(null), styleCriado: false, canon: new Map() }; estados.set(raiz, est); }
    var estadoDado = opts.estado && typeof opts.estado === 'object' && opts.estado.itens && typeof opts.estado.itens === 'object' ? opts.estado : null;

    chaves.forEach(function (aliasId) {
      var canonId = mapa[aliasId];
      function recusa(m) { rel.recusados.push({ alias: aliasId, canonica: canonId, motivo: m }); }
      if (aliasId === canonId) return recusa('mesmo-id');
      var A = porId(raiz, aliasId), C = porId(raiz, canonId);
      if (!A.length || !C.length) return recusa('id-ausente');
      if (A.length > 1 || C.length > 1) return recusa('id-duplicado-na-raiz');
      var fora = function (id) { return doc.querySelectorAll('[id="' + String(id).replace(/["\\]/g, '\\$&') + '"]').length !== 1; };
      if (fora(aliasId) || fora(canonId)) return recusa('id-duplicado-fora-da-raiz');
      var alias = A[0], canon = C[0];
      if (!alias.classList.contains('quiz-item') || !canon.classList.contains('quiz-item')) return recusa('nao-quiz-item');
      var sa = secaoDe(alias), sb = secaoDe(canon);
      if (secoes.indexOf(sa) < 0) return recusa('fora-do-escopo');
      if (secoes.indexOf(sb) < 0) return recusa('canonica-fora-do-escopo');
      if (sa !== sb) return recusa('secoes-diferentes');
      if (alias.hasAttribute(ATTR_DUP)) return recusa('ja-aplicado');
      // ESTADO PERSISTIDO: ausência de .rm-hl no DOM NÃO prova ausência de marcas (grifo ainda não pintado, nota, traço, resposta salva)
      if (!estadoDado) return recusa('estado-persistido-desconhecido');
      var ea = estadoDado.itens[aliasId];
      if (ea === undefined) return recusa('estado-do-alias-desconhecido');
      if (!estadoValido(ea)) return recusa('estado-invalido');
      if (ea.grifos > 0 || ea.notas > 0 || ea.tracos > 0 || ea.respondido) return recusa('alias-com-estado-persistido');
      if (alias.querySelector('.rm-hl,[data-rm-nota],[data-rm-traco]') || alias.classList.contains('answered')) return recusa('alias-com-marcacao-no-dom');
      var sigA = assinatura(alias), sigC = assinatura(canon), cls = classificar(sigA, sigC);
      if (cls === 'DEFINE_REVISAO_HUMANA') { if (!Array.isArray(opts.revisaoHumana) || opts.revisaoHumana.indexOf(aliasId) < 0) return recusa('define-exige-revisao-humana'); }
      else if (cls !== 'IDENTICO' && cls !== 'MESMA_AVALIACAO') return recusa('classe-' + cls);
      injetarEstilo(doc, est);
      var orig = { ariaHidden: alias.getAttribute('aria-hidden'), canonAliases: canon.getAttribute(ATTR_ALIAS) };
      alias.setAttribute(ATTR_DUP, canonId); alias.setAttribute('aria-hidden', 'true');
      var lista = (canon.getAttribute(ATTR_ALIAS) || '').split(' ').filter(Boolean); lista.push(aliasId); canon.setAttribute(ATTR_ALIAS, lista.join(' '));
      // botão acessível para reabrir o alias NO MESMO LUGAR (não está em SUB_SEL e o motor de marcações ignora `button` e `[data-rm-ui]`)
      var rot = opts.rotulo || {}; var tMostrar = rot.mostrar || 'Mostrar versión alternativa', tOcultar = rot.ocultar || 'Ocultar versión alternativa';
      var btn = doc.createElement('button'); btn.type = 'button'; btn.className = 'rm-canon-toggle'; btn.id = 'rm-canon-toggle-' + aliasId;
      btn.setAttribute('data-rm-ui', 'canon-toggle'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', aliasId);
      btn.textContent = tMostrar + ' (' + aliasId + ')';
      btn.addEventListener('click', function () { alternar(raiz, aliasId, tMostrar, tOcultar); });
      alias.parentNode.insertBefore(btn, alias);
      est.itens[aliasId] = { alias: alias, canon: canon, canonId: canonId, orig: orig, toggle: btn, cls: cls };
      rel.aplicados.push({ alias: aliasId, canonica: canonId, classe: cls });
    });
    return rel;
  }

  function alternar(raiz, aliasId, tMostrar, tOcultar) {
    var est = estados.get(raiz); var it = est && est.itens[aliasId]; if (!it) return false;
    var abrir = !it.alias.hasAttribute(ATTR_ABERTO);
    if (abrir) { it.alias.setAttribute(ATTR_ABERTO, '1'); if (it.orig.ariaHidden === null) it.alias.removeAttribute('aria-hidden'); else it.alias.setAttribute('aria-hidden', it.orig.ariaHidden); }
    else { it.alias.removeAttribute(ATTR_ABERTO); it.alias.setAttribute('aria-hidden', 'true'); }
    it.toggle.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    it.toggle.textContent = (abrir ? (tOcultar || 'Ocultar versión alternativa') : (tMostrar || 'Mostrar versión alternativa')) + ' (' + aliasId + ')';
    return abrir;
  }

  function espelhar(mapaBase, prefixo) { var o = {}; Object.keys(mapaBase).forEach(function (k) { o[prefixo + k.replace(/^q-/, '')] = prefixo + mapaBase[k].replace(/^q-/, ''); }); return o; }

  /* Só aliases REGISTRADOS por este módulo nesta raiz contam; um atributo forjado em outro lugar é ignorado. */
  function resolver(raiz, id) {
    if (!ehEl(raiz)) return { id: id, destino: null, alias: false, oculto: false };
    var el = porId(raiz, id); if (el.length !== 1) return { id: id, destino: el.length ? null : null, alias: false, oculto: false };
    var est = estados.get(raiz), it = est && est.itens[id];
    if (it && it.alias === el[0]) { var aberto = it.alias.hasAttribute(ATTR_ABERTO); return { id: id, destino: aberto ? id : it.canonId, alias: true, oculto: !aberto, canonica: it.canonId }; }
    return { id: id, destino: id, alias: false, oculto: false };
  }

  function irPara(raiz, id, opts) {
    var r = resolver(raiz, id); if (!r.destino) return r;
    var el = porId(raiz, r.destino)[0];
    if (el) { if (!el.hasAttribute('tabindex')) { el.setAttribute('tabindex', '-1'); el.setAttribute(ATTR_TMP, '1'); var est = estados.get(raiz); if (est) est.canon.set(el, true); } if (!(opts && opts.semScroll) && el.scrollIntoView) el.scrollIntoView({ block: 'center' }); if (el.focus) el.focus({ preventScroll: true }); }
    return r;
  }

  /* #hash apontando para um alias recolhido → canônica. Hash malformado é ignorado (sem exceção). Instalação repetida não duplica ouvintes. */
  function instalarHash(win, raiz) {
    var atual = hashes.get(win); if (atual) { atual.raiz = raiz; return atual.handler; }
    var reg = { raiz: raiz, handler: null };
    reg.handler = function () {
      var h; try { h = decodeURIComponent((win.location.hash || '').slice(1)); } catch (e) { return; }
      if (!h) return;
      var r = resolver(reg.raiz, h);
      if (r.alias && r.oculto) { if (win.history && win.history.replaceState) win.history.replaceState(null, '', '#' + encodeURIComponent(r.destino)); irPara(reg.raiz, r.destino); }
    };
    win.addEventListener('hashchange', reg.handler); hashes.set(win, reg); reg.handler();
    return reg.handler;
  }
  function desinstalarHash(win) { var reg = hashes.get(win); if (!reg) return false; win.removeEventListener('hashchange', reg.handler); hashes.delete(win); return true; }

  function contar(raiz, opts) {
    var v = varrer(raiz, opts); if (v.erro) return v;
    var lista = itens(raiz).filter(function (el) { return !opts || !opts.secoes || opts.secoes.indexOf(secaoDe(el)) >= 0; });
    var ocultas = lista.filter(function (el) { return el.hasAttribute(ATTR_DUP) && !el.hasAttribute(ATTR_ABERTO); }).length;
    return { ids: v.ids, ocorrencias: v.ocorrencias, textoAlternativas: v.textoAlternativas, avaliacoes: v.avaliacoes, ocultas: ocultas, visiveis: v.ocorrencias - ocultas };
  }

  /* Restaura EXATAMENTE o que ESTE módulo alterou nesta raiz (atributos anteriores, botões, <style>) e nada fora dela. */
  function desfazer(raiz) {
    var est = ehEl(raiz) ? estados.get(raiz) : null; if (!est) return false;
    function restaura(el, nome, valor) { if (valor === null || valor === undefined) el.removeAttribute(nome); else el.setAttribute(nome, valor); }
    // vários aliases → mesma canônica: cada um guardou um instantâneo intermediário; vale só o PRIMEIRO (o original), restaurado uma vez
    var origCanon = new Map();
    Object.keys(est.itens).forEach(function (id) { var it = est.itens[id]; if (!origCanon.has(it.canon)) origCanon.set(it.canon, it.orig.canonAliases); });
    Object.keys(est.itens).forEach(function (id) {
      var it = est.itens[id];
      it.alias.removeAttribute(ATTR_DUP); it.alias.removeAttribute(ATTR_ABERTO); restaura(it.alias, 'aria-hidden', it.orig.ariaHidden);
      if (it.toggle && it.toggle.parentNode) it.toggle.parentNode.removeChild(it.toggle);
    });
    origCanon.forEach(function (valor, el) { restaura(el, ATTR_ALIAS, valor); });
    est.canon.forEach(function (_, el) { if (el.hasAttribute(ATTR_TMP)) { el.removeAttribute(ATTR_TMP); el.removeAttribute('tabindex'); } });
    if (est.styleCriado) { var st = raiz.ownerDocument.getElementById(STYLE_ID); if (st && st.parentNode) st.parentNode.removeChild(st); }
    estados.delete(raiz); return true;
  }

  /* Encerramento completo: desfaz a raiz e remove o ouvinte de hash. */
  function destruir(win, raiz) { desinstalarHash(win); return desfazer(raiz); }

  return { VERSAO: VERSAO, ATTR_DUP: ATTR_DUP, ATTR_ABERTO: ATTR_ABERTO, ATTR_ALIAS: ATTR_ALIAS, assinatura: assinatura, classificar: classificar, varrer: varrer, aplicar: aplicar,
    alternar: alternar, espelhar: espelhar, resolver: resolver, irPara: irPara, instalarHash: instalarHash, desinstalarHash: desinstalarHash, contar: contar, desfazer: desfazer, destruir: destruir };
});
