/* =====================================================================
   REPASSO MED · rm-opinion.js
   Opinión del alumno: 5 botones no meio do resumo de cada bloco e no meio
   das questões «Basada en preguntas de examen».

   · UMA resposta por aluno e lugar (o servidor garante); dá para mudar.
   · «No me sirvió» / «No me gustó» abre a caixa de sugestão, que chega ao
     administrador (aba Opiniones e «Sugerencias de los alumnos»).
   · SÓ aparece depois que o servidor responde `mis_opiniones`. Sem sessão,
     sem a migration 20261229_01 ou com erro de rede: nada é desenhado.
   · Tudo é UI derivada: um <div data-rm-ui> que não move nem altera nenhum nó
     do conteúdo. [data-rm-ui] fica fora do índice de grifos e da caneta, e por
     isso aqui não se cria p/li/h1–h5/table/figure dentro da seção.
   ===================================================================== */
(function () {
  'use strict';
  if (window.RMOpinion) return;

  /* Matérias congeladas por pedido do Gabriel (29/12/2026), «até segunda ordem»:
     nelas este arquivo não faz nada. Para incluí-las, basta tirar daqui. */
  var CONGELADAS = ['bioestadistica', 'imagenologia'];

  var OPCIONES = [
    { v: 1, t: 'No me sirvió', e: '😞' },
    { v: 2, t: 'No me gustó',  e: '😕' },
    { v: 3, t: 'Regular',      e: '😐' },
    { v: 4, t: 'Bueno',        e: '🙂' },
    { v: 5, t: 'Muy bueno',    e: '🤩' }
  ];
  /* 4 redações por lugar, para a pergunta não ficar repetida ao longo da matéria.
     A escala é a mesma, então as respostas são comparáveis entre si. */
  var PREGUNTAS = {
    resumen: [
      '¿Este contenido te está siendo útil?',
      '¿Cómo te está resultando este resumen?',
      '¿Qué te parece la forma en que está explicado este tema?',
      '¿Qué te parece este bloque hasta acá?'
    ],
    examen: [
      '¿Estas preguntas te están siendo útiles?',
      '¿Qué te parecen estas preguntas de examen?',
      '¿Cómo te está resultando practicar con estas preguntas?',
      '¿Qué te parece esta práctica basada en exámenes?'
    ]
  };
  /* seções que reúnem material dos blocos (banco, flashcards gerais, glossário…): não são um bloco */
  var AUXILIAR = /banco|flashcard|glosario|cuestionario|prova|simulad|simulacro|revis|repaso|mazo|cierre|guia|tablas|biblio|imgnote|a1notas|portada/i;
  var MIN_TEXTO = 1200;          // seção com menos que isto é abertura/placeholder, não resumo

  var apagado = false;           // o servidor não tem a função: não insistir nesta página
  var estado = new WeakMap();    // aba → 'cargando' | 'listo'

  function sb() { return window.RM_SB || window._sb || null; }
  function limpio(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function qa(r, s) { return Array.prototype.slice.call(r.querySelectorAll(s)); }

  function slugDe(tab) {
    var t = String(tab.id || '').replace(/^tab-/, ''), c = window.RM_CATALOGO || [];
    for (var i = 0; i < c.length; i++) if (c[i].tab === t) return c[i].slug;
    return '';
  }

  /* ------------------------------ onde entra ------------------------------ */
  function esExamen(item) {
    return qa(item, '.quiz-tag').some(function (t) {
      return /(^|\s)(oficial|basada|prova-real)(\s|$)/.test(t.className) || /basada en (preguntas de )?examen/i.test(t.textContent);
    });
  }
  function esQuiz(n) { return n.matches('.quiz-section, .quiz-item, .fc-grid, .rmfc-launch') || !!n.querySelector('.quiz-item, .flashcard'); }

  /* bloco = seção com <h2> + as partes que declaram data-rm-parte */
  function bloques(tab) {
    var secs = qa(tab, ':scope > section[id]'), out = [];
    secs.forEach(function (s) {
      if (s.hidden || s.hasAttribute('data-rm-parte') || s.hasAttribute('data-rm-agrega') || AUXILIAR.test(s.id)) return;
      var h = s.querySelector('h2');
      if (!h) return;
      var partes = secs.filter(function (p) { return p !== s && !p.hidden && p.getAttribute('data-rm-parte') === s.id; });
      out.push({ id: s.id, titulo: limpio(h.textContent).slice(0, 160), secs: [s].concat(partes) });
    });
    return out;
  }

  /* Ponto do meio do resumo: a fronteira entre dois filhos diretos mais perto da metade do TEXTO
     (questões e flashcards não contam). Prefere cair logo antes de um subtítulo; nunca separa um
     título do que ele apresenta. */
  function medioResumen(secs) {
    var nodos = [], total = 0;
    secs.forEach(function (s) {
      var lista = Array.prototype.slice.call(s.children);
      var util = lista.filter(function (n) { return !/^(STYLE|SCRIPT|H2)$/.test(n.tagName) && !/section-marker|rm-block-head/.test(n.className || '') && !n.hasAttribute('data-rm-ui') && !esQuiz(n); });
      if (util.length === 1 && util[0].tagName === 'DIV' && util[0].children.length > 3) lista = Array.prototype.slice.call(util[0].children);
      lista.forEach(function (n) {
        if (/^(STYLE|SCRIPT)$/.test(n.tagName) || esQuiz(n)) return;
        nodos.push({ n: n, antes: total });
        total += limpio(n.textContent).length;
      });
    });
    if (total < MIN_TEXTO) return null;
    var titulo = function (n) { return /^H[1-6]$/.test(n.tagName) || /section-marker|rm-block-head/.test(n.className || ''); };
    function mejor(soloSub) {
      var m = null, d = Infinity;
      for (var i = 1; i < nodos.length; i++) {
        var x = nodos[i];
        if (x.n.parentNode !== nodos[i - 1].n.parentNode || titulo(nodos[i - 1].n)) continue;
        if (soloSub && !/^H[34]$/.test(x.n.tagName)) continue;
        var dd = Math.abs(x.antes / total - 0.5);
        if (dd < d) { d = dd; m = x.n; }
      }
      return m && { n: m, d: d };
    }
    var a = mejor(true), b = mejor(false);
    if (a && a.d <= 0.2) return a.n;
    return b && b.d <= 0.45 ? b.n : null;
  }

  function lugares(tab) {
    var out = [];
    bloques(tab).forEach(function (b) {
      var antes = medioResumen(b.secs);
      if (antes) out.push({ b: b, lugar: 'resumen', poner: function (c) { antes.parentNode.insertBefore(c, antes); } });
      var ex = [];
      b.secs.forEach(function (s) { ex = ex.concat(qa(s, '.quiz-item').filter(esExamen)); });
      if (ex.length) {
        var it = ex[Math.ceil(ex.length / 2) - 1];
        out.push({ b: b, lugar: 'examen', poner: function (c) { it.parentNode.insertBefore(c, it.nextSibling); } });
      }
    });
    return out;
  }

  /* -------------------------------- cartão -------------------------------- */
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }
  function boton(cls, txt) { var b = el('button', cls, txt); b.type = 'button'; return b; }
  /* a altura do bloco mudou: a tinta da caneta se realinha (API pública da V2) */
  function reajustar() {
    try { if (window.RMToolsV2 && typeof window.RMToolsV2.reposicionar === 'function') window.RMToolsV2.reposicionar(); } catch (e) {}
  }
  function mensajeError(e) {
    var t = (e && e.message) || '';
    if (/sin sesi|cuenta no activa|sin acceso/i.test(t)) return 'No pudimos guardar tu opinión con esta cuenta.';
    return 'No se pudo guardar. Probá de nuevo en un momento.';
  }

  function tarjeta(slug, l, previa, variante) {
    var preg = PREGUNTAS[l.lugar][variante - 1];
    var c = el('div', 'rm-op');
    c.setAttribute('data-rm-ui', '');
    c.setAttribute('data-rm-op', l.lugar);
    c.setAttribute('role', 'group');
    c.setAttribute('aria-label', preg);
    c.appendChild(el('div', 'rm-op-k', 'Tu opinión'));
    c.appendChild(el('div', 'rm-op-q', preg));
    var fila = el('div', 'rm-op-f'), botones = [];
    c.appendChild(fila);
    var msg = el('div', 'rm-op-m'); msg.setAttribute('role', 'status');
    c.appendChild(msg);
    var caja = null, valor = previa ? previa.valor : 0;
    /* nota e sugestão gravam a MESMA linha: um envio por vez, senão o mais lento pisa a última escolha */
    var ocupado = false, ESPERA = 'Esperá un segundo, estamos guardando...';

    function avisar(t, mal) { msg.textContent = t; msg.classList.toggle('mal', !!mal); }
    function pintar() {
      botones.forEach(function (b, i) { b.setAttribute('aria-pressed', String(OPCIONES[i].v === valor)); });
      c.classList.toggle('hecho', !!valor);
    }
    function enviar(v, comentario) {
      var s = sb();
      if (!s) return Promise.reject(new Error('sin cliente'));
      return s.rpc('opinar', {
        p_slug: slug, p_bloque: l.b.id, p_titulo: l.b.titulo, p_lugar: l.lugar,
        p_valor: v, p_variante: variante, p_comentario: comentario || null
      }).then(function (r) { if (r && r.error) throw r.error; });
    }
    function abrirCaja(abrir) {
      if (!abrir) { if (caja) { caja.remove(); caja = null; reajustar(); } return; }
      if (caja) return;
      caja = el('div', 'rm-op-c');
      var et = el('label', 'rm-op-l', '¿Qué podemos mejorar? Tu sugerencia llega directo al equipo.');
      var ta = el('textarea', 'rm-op-t');
      ta.id = 'rm-op-' + l.b.id + '-' + l.lugar; et.htmlFor = ta.id;
      ta.rows = 4; ta.maxLength = 2000; ta.placeholder = 'Escribí acá tu sugerencia...';
      var env = boton('rm-op-s', 'Enviar sugerencia');
      env.addEventListener('click', function () {
        var t = ta.value.trim();
        if (t.length < 3) { avisar('Escribí un poquito más, por favor.', true); ta.focus(); return; }
        if (ocupado) { avisar(ESPERA); return; }
        ocupado = true; env.disabled = true; env.textContent = 'Enviando...';
        enviar(valor, t).then(function () {
          abrirCaja(false);
          avisar('¡Gracias! Tu sugerencia llegó. Si te respondemos, lo vas a ver en «Mis mensajes».');
        }).catch(function (e) {
          env.disabled = false; env.textContent = 'Enviar sugerencia';
          avisar(mensajeError(e), true);
        }).then(function () { ocupado = false; });
      });
      caja.appendChild(et); caja.appendChild(ta); caja.appendChild(env);
      c.appendChild(caja);
      reajustar();
    }

    OPCIONES.forEach(function (o) {
      var b = boton('rm-op-b v' + o.v);
      var e = el('span', 'rm-op-e', o.e); e.setAttribute('aria-hidden', 'true');
      b.appendChild(e); b.appendChild(el('span', '', o.t));
      b.addEventListener('click', function () {
        if (ocupado) { avisar(ESPERA); return; }
        var antes = valor;
        ocupado = true; valor = o.v; pintar(); avisar('Guardando...');
        enviar(o.v).then(function () {
          avisar(o.v <= 2 ? 'Gracias por decirlo.' : '¡Gracias! Podés cambiar tu respuesta cuando quieras.');
          abrirCaja(o.v <= 2);
        }).catch(function (err) { valor = antes; pintar(); avisar(mensajeError(err), true); })
          .then(function () { ocupado = false; });
      });
      botones.push(b); fila.appendChild(b);
    });
    pintar();
    if (valor) avisar('Ya nos diste tu opinión. Podés cambiarla cuando quieras.');
    return c;
  }

  /* -------------------------------- montagem ------------------------------- */
  function montar(tab) {
    if (apagado || estado.get(tab)) return;
    var slug = slugDe(tab), s = sb();
    if (!slug || !s || CONGELADAS.indexOf(slug) !== -1) return;
    estado.set(tab, 'cargando');
    s.rpc('mis_opiniones', { p_slug: slug }).then(function (r) {
      if (r && r.error) {
        if (/could not find the function|does not exist|schema cache/i.test(r.error.message || '')) apagado = true;
        throw r.error;
      }
      var mias = {};
      (r.data || []).forEach(function (o) { mias[o.bloque + '|' + o.lugar] = o; });
      lugares(tab).forEach(function (l, i) {
        l.poner(tarjeta(slug, l, mias[l.b.id + '|' + l.lugar], (i + Math.floor(i / 4)) % 4 + 1));
      });
      estado.set(tab, 'listo');
      reajustar();
    }).then(null, function () { if (estado.get(tab) !== 'listo') estado.delete(tab); });   // tenta de novo na próxima abertura
  }
  function montarTodas() { qa(document, '#materias-container > .tab-content[id^="tab-"]').forEach(montar); }

  function css() {
    var s = document.createElement('style');
    s.textContent =
      '.rm-op{margin:30px 0;padding:20px 18px;border:2px solid #d8a32a;border-radius:16px;background:#fffaf0;color:#13314f;box-shadow:0 6px 18px rgba(19,49,79,.10);text-align:center;clear:both;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;}' +
      '.rm-op *{box-sizing:border-box;}' +
      '.rm-op-k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#8a6414;}' +
      '.rm-op-q{margin:4px 0 14px;font-size:19px;line-height:1.35;font-weight:800;color:#13314f;}' +
      '.rm-op-f{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;}' +
      '.rm-op .rm-op-b{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:74px;margin:0;padding:10px 6px;border:2px solid var(--c);border-radius:12px;background:#fff;color:#13314f;font-family:inherit;font-weight:700;font-size:14px;line-height:1.2;cursor:pointer;touch-action:manipulation;transition:background .15s;}' +
      '.rm-op .rm-op-e{font-size:24px;line-height:1;}' +
      '.rm-op .v1{--c:#c0392b;--s:#fbe3e0;}.rm-op .v2{--c:#d9776b;--s:#fcece9;}.rm-op .v3{--c:#9a9488;--s:#efece5;}.rm-op .v4{--c:#5f94cf;--s:#e6eff9;}.rm-op .v5{--c:#2463a8;--s:#d8e6f6;}' +
      '.rm-op .rm-op-b:hover{background:var(--s);}' +
      '.rm-op .rm-op-b[aria-pressed="true"]{background:var(--s);box-shadow:0 0 0 3px var(--c);}' +
      '.rm-op .rm-op-b:focus-visible,.rm-op .rm-op-s:focus-visible,.rm-op .rm-op-t:focus-visible{outline:3px solid #13314f;outline-offset:3px;}' +
      '.rm-op-m{margin-top:10px;font-size:14px;color:#1d6b46;}.rm-op-m.mal{color:#b03024;}' +
      '.rm-op-m:empty{margin:0;}' +
      '.rm-op-c{margin-top:8px;text-align:left;}' +
      '.rm-op .rm-op-l{display:block;margin:0 0 6px;font-size:15px;font-weight:700;color:#13314f;}' +
      '.rm-op .rm-op-t{display:block;width:100%;min-height:96px;padding:11px 12px;border:1px solid #b9ae95;border-radius:10px;background:#fff;color:#13314f;font-family:inherit;font-weight:400;font-size:16px;line-height:1.5;resize:vertical;}' +
      '.rm-op .rm-op-s{display:block;min-height:44px;margin:10px 0 0 auto;padding:10px 20px;border:0;border-radius:10px;background:#13314f;color:#fff;font-family:inherit;font-weight:700;font-size:15px;line-height:1.2;cursor:pointer;}' +
      '.rm-op .rm-op-s:disabled{opacity:.6;cursor:default;}' +
      '@media(max-width:620px){.rm-op{padding:16px 12px;}.rm-op-f{grid-template-columns:1fr;}.rm-op .rm-op-b{flex-direction:row;min-height:48px;gap:10px;font-size:15px;}.rm-op .rm-op-e{font-size:21px;}.rm-op .rm-op-s{margin:10px auto 0 0;}}' +
      '@media print{.rm-op{display:none;}}';
    document.head.appendChild(s);
  }

  function iniciar() {
    css();
    if (window.RepassoMed && typeof window.RepassoMed.enhanceAll === 'function') {
      var orig = window.RepassoMed.enhanceAll;
      window.RepassoMed.enhanceAll = function () {
        var r = orig.apply(this, arguments);
        try { montarTodas(); } catch (e) { console.warn('[rm-opinion]', e); }
        return r;
      };
    }
    if (typeof window.switchTab === 'function') {
      var sw = window.switchTab;
      window.switchTab = function () {
        var r = sw.apply(this, arguments);
        try { montarTodas(); } catch (e) { console.warn('[rm-opinion]', e); }
        return r;
      };
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();

  window.RMOpinion = { _test: { lugares: lugares, bloques: bloques, esExamen: esExamen } };
})();
