/* =====================================================================
   REPASSO MED · rm-tools.js
   Ferramentas globais de estudo. Aditivo: não altera nada do que já
   existe — envolve RepassoMed.enhanceAll (mesmo padrão do módulo
   interativo) e injeta o próprio CSS.

     (1) Voltar ao topo
     (2) Marca-texto persistente (4 cores) + Borracha
     (3) Continuar de onde paraste
     (4) Zoom global dos infográficos (pinch + pan)

   Regras de ouro deste arquivo:
     · nunca reescreve o HTML da matéria no servidor — as marcações são
       uma camada de apresentação, montada e desmontada no cliente;
     · nunca grava no Supabase durante o scroll;
     · se o Supabase falhar, a matéria continua funcionando.
   ===================================================================== */
(function () {
  'use strict';

  if (window.RMTools) return;            // idempotente

  /* ---------------------------------------------------------------- */
  /* 0 · utilidades                                                     */
  /* ---------------------------------------------------------------- */

  var TABS_SEL = '#materias-container > .tab-content[id^="tab-"]';

  function sb() {
    return (window.RM_SB || window._sb) || null;
  }

  function catalogo() {
    return window.RM_CATALOGO || [];
  }

  function slugDoTab(tabEl) {
    if (!tabEl || !tabEl.id) return '';
    var tab = tabEl.id.replace(/^tab-/, '');
    var cat = catalogo();
    for (var i = 0; i < cat.length; i++) if (cat[i].tab === tab) return cat[i].slug;
    return '';
  }

  function tituloDoSlug(slug) {
    var cat = catalogo();
    for (var i = 0; i < cat.length; i++) if (cat[i].slug === slug) return cat[i].title;
    return slug;
  }

  function tabDoSlug(slug) {
    var cat = catalogo();
    for (var i = 0; i < cat.length; i++) if (cat[i].slug === slug) return cat[i].tab;
    return '';
  }

  function abaAtiva() {
    return document.querySelector('#materias-container > .tab-content.active[id^="tab-"]');
  }

  function debounce(fn, ms) {
    var t = null, ultimo = null;
    function envolto() {
      var a = arguments, self = this;
      ultimo = function () { fn.apply(self, a); };
      clearTimeout(t);
      t = setTimeout(function () { t = null; var f = ultimo; ultimo = null; if (f) f(); }, ms);
    }
    envolto.flush = function () {
      if (!t) return;
      clearTimeout(t); t = null;
      var f = ultimo; ultimo = null; if (f) f();
    };
    return envolto;
  }

  /* aviso discreto, canto inferior — nunca alert(). Sempre efêmero (2.2s);
     para avisos que o aluno precisa poder achar de novo mais tarde (ex.
     marcas pendentes), ver badgePendentes() — esse é persistente, não um
     toast. */
  var toastEl = null, toastT = null;
  function toast(msg, erro) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'rm-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.toggle('err', !!erro);
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 2200);
  }

  /* ---------------------------------------------------------------- */
  /* 1 · CSS                                                            */
  /* ---------------------------------------------------------------- */

  function injectCSS() {
    if (document.getElementById('rm-tools-css')) return;
    var st = document.createElement('style');
    st.id = 'rm-tools-css';
    st.textContent = `
/* ---------- as duas colunas de controles ----------------------------

   ESQUERDA — o que serve para NAVEGAR, empilhado nesta ordem:
       [ ✉ envelope ]  →  [ ↑ volver arriba ]  →  [ ☰ índice ]

   DIREITA — o que serve para MARCAR, e por isso fica do lado da mão que
   seleciona, longe do índice:
       [ marcador ]
       [ goma ]

   Antes, marcador e goma dividiam a coluna esquerda com o «volver
   arriba» e empurravam o índice para baixo; com a paleta aberta, o
   conjunto descia sobre a área de leitura. Separar as duas colunas
   devolve o meio da tela para a matéria.

   O empilhamento da esquerda é uma soma de alturas conhecidas:
     --rm-sug-slot  envelope + folga  (fixo, em styles.css)
     --rm-tools-h   altura real da barra, medida por medirBarra()
   -------------------------------------------------------------------- */
:root{ --rm-tools-h: 0px; --rm-rail-top: calc(var(--topbar-h) + var(--tabs-h) + 14px); }

#materias-container .rm-tools,
#materias-container .rm-tools-r{
  position:fixed; z-index:361;
  display:flex; flex-direction:column; gap:6px;
  font-family:var(--font-ui, Inter, system-ui, sans-serif);
}
#materias-container .rm-tools{
  left:14px; align-items:flex-start;
  top:calc(var(--rm-rail-top) + var(--rm-sug-slot));
}
#materias-container .rm-tools-r{
  right:14px; align-items:flex-end;
  top:var(--rm-rail-top);
}
.tab-content:not(.active) .rm-tools,
.tab-content:not(.active) .rm-tools-r{ display:none; }

/* o índice desce o envelope + a barra */
#materias-container .rm-menu{
  top:calc(var(--rm-rail-top) + var(--rm-sug-slot) + var(--rm-tools-h));
}

.rm-tools-btn{
  display:flex; align-items:center; gap:.5rem;
  padding:.5rem .78rem; border:none; border-radius:12px; cursor:pointer;
  background:#fff; color:#10243D;
  font-family:inherit; font-weight:800; font-size:.79rem; letter-spacing:.01em;
  box-shadow:0 4px 14px rgba(8,23,38,.20); border:1px solid rgba(8,23,38,.10);
  transition:transform .14s ease, box-shadow .14s ease, background .14s ease;
}
.rm-tools-btn:hover{ transform:translateY(-1px); box-shadow:0 7px 18px rgba(8,23,38,.26); }
.rm-tools-btn:focus-visible{ outline:3px solid #FFC233; outline-offset:2px; }
.rm-tools-btn svg{ width:15px; height:15px; flex:0 0 auto; }
.rm-tools-btn.on{ background:linear-gradient(120deg,#10243D,#1d3f68); color:#fff; }
.rm-tools-btn.on svg{ stroke:#FFC233; }

/* A linha do marcador: a paleta cresce PARA DENTRO DA TELA, à esquerda
   do botão, porque o botão está encostado na borda direita. Assim ela
   nunca sai do viewport e nunca cobre a goma, que está na linha de
   baixo. */
.rm-tools-slot{ display:flex; align-items:center; gap:8px; }

/* paleta de cores */
.rm-pal{
  display:none; gap:6px; padding:7px 8px; border-radius:12px; background:#fff;
  box-shadow:0 6px 18px rgba(8,23,38,.22); border:1px solid rgba(8,23,38,.10);
}
.rm-pal.on{ display:flex; }
.rm-pal button{
  width:24px; height:24px; border-radius:50%; cursor:pointer;
  border:2px solid rgba(8,23,38,.22); padding:0;
}
.rm-pal button:focus-visible{ outline:3px solid #10243D; outline-offset:2px; }
.rm-pal button[aria-checked="true"]{ border-color:#10243D; transform:scale(1.14); }
.rm-pal .c-red{ background:#ffc9c9; } .rm-pal .c-blue{ background:#c3e0ff; }
.rm-pal .c-green{ background:#c6f0d2; } .rm-pal .c-pink{ background:#ffd0ea; }

/* ---------- as marcações ---------- */
#materias-container .rm-hl{
  border-radius:3px; padding:.04em 0;
  box-decoration-break:clone; -webkit-box-decoration-break:clone;
}
#materias-container .rm-hl.c-red{ background:rgba(255,120,120,.38); }
#materias-container .rm-hl.c-blue{ background:rgba(90,170,255,.34); }
#materias-container .rm-hl.c-green{ background:rgba(80,210,130,.34); }
#materias-container .rm-hl.c-pink{ background:rgba(255,130,205,.32); }
/* modo borracha: as marcações ficam clicáveis e evidentes */
body.rm-erasing #materias-container .rm-hl{
  cursor:pointer; outline:2px dashed rgba(8,23,38,.45); outline-offset:1px;
}
body.rm-marking #materias-container{ cursor:text; }

/* ---------- aviso discreto ---------- */
.rm-toast{
  position:fixed; left:50%; bottom:26px; transform:translate(-50%,14px);
  z-index:99992; pointer-events:none; opacity:0;
  background:#10243D; color:#fff; border-radius:999px;
  padding:.55rem 1rem; font:700 .82rem/1 var(--font-ui, Inter, sans-serif);
  box-shadow:0 10px 30px rgba(8,23,38,.35);
  transition:opacity .18s ease, transform .18s ease;
}
.rm-toast.on{ opacity:1; transform:translate(-50%,0); }
.rm-toast.err{ background:#a3271c; }

/* caminho de revisão PERSISTENTE para marca(s) pendente(s) — nunca some
   sozinho (diferente do .rm-toast acima); só quando a aba trocar para
   uma sem pendências ou tudo for resolvido. Canto inferior ESQUERDO:
   .rm-resume (retomar matéria) usa o direito, .rm2-box (caneta) usa a
   borda direita no meio — sem colisão. Ver badgePendentes() em
   rm-tools.js. */
.rm-pendentes-badge{
  position:fixed; left:14px; bottom:18px; z-index:99989;
  display:none; align-items:center; gap:.4rem; border:none; cursor:pointer;
  background:#8a5a12; color:#fff; border-radius:999px;
  padding:.55rem 1rem; font:700 .78rem/1.15 var(--font-ui, Inter, sans-serif);
  max-width:min(320px, calc(100vw - 28px)); text-align:left;
  box-shadow:0 10px 26px rgba(8,23,38,.28);
}
.rm-pendentes-badge.on{ display:block; }
.rm-pendentes-badge:hover{ filter:brightness(1.1); }
.rm-pendentes-badge:focus-visible{ outline:3px solid #FFC233; outline-offset:2px; }

/* breve realce ao rolar até o bloco de uma marca pendente — nunca pinta
   nada permanente, só chama a atenção por alguns segundos */
@keyframes rm-flash-revisao{
  0%,100%{ outline-color:transparent; background-color:transparent; }
  20%,60%{ outline-color:rgba(230,126,34,.85); background-color:rgba(230,126,34,.08); }
}
.rm-flash-revisao{
  outline:3px solid transparent; outline-offset:4px; border-radius:6px;
  animation:rm-flash-revisao 1.3s ease-in-out 2;
}

/* ---------- card «continuar de onde paraste» ---------- */
.rm-resume{
  position:fixed; right:18px; bottom:18px; z-index:99990;   /* abaixo dos avisos do site (99998/99999) */
  width:min(330px, calc(100vw - 36px));
  background:#fff; border-radius:18px; overflow:hidden;
  box-shadow:0 18px 50px rgba(8,23,38,.30); border:1px solid rgba(8,23,38,.10);
  font-family:var(--font-ui, Inter, sans-serif);
  transform:translateY(16px); opacity:0; transition:.24s ease;
}
.rm-resume.on{ transform:translateY(0); opacity:1; }
.rm-resume-h{ background:linear-gradient(120deg,#10243D,#1d3f68); color:#fff; padding:.7rem .9rem;
  font-weight:800; font-size:.86rem; display:flex; align-items:center; gap:.5rem; }
.rm-resume-b{ padding:.8rem .9rem; }
.rm-resume-b .lbl{ font-size:.68rem; text-transform:uppercase; letter-spacing:.08em; color:#6b7b8c; font-weight:800; }
.rm-resume-b .val{ font-size:.95rem; font-weight:800; color:#10243D; margin:.1rem 0 .6rem; line-height:1.25; }
.rm-resume-f{ display:flex; gap:.5rem; padding:0 .9rem .9rem; }
.rm-resume-f button{ flex:1; border:none; border-radius:11px; cursor:pointer; padding:.6rem .5rem;
  font-family:inherit; font-weight:800; font-size:.82rem; }
.rm-resume-go{ background:linear-gradient(120deg,#0A7D72,#12C2B0); color:#fff; }
.rm-resume-no{ background:#eef2f6; color:#33475b; }
.rm-resume-f button:focus-visible{ outline:3px solid #FFC233; outline-offset:2px; }

/* ---------- visor de imagens (zoom global) ---------- */
.rm-lb{
  position:fixed; inset:0; z-index:100030; display:none;
  background:rgba(6,14,22,.94); touch-action:none; overscroll-behavior:contain;
}
.rm-lb.on{ display:block; }
.rm-lb-stage{ position:absolute; inset:0; overflow:hidden; }
.rm-lb-img{
  position:absolute; top:0; left:0; transform-origin:0 0;
  max-width:none; max-height:none; user-select:none; -webkit-user-drag:none;
  will-change:transform;
}
.rm-lb-bar{
  position:absolute; top:0; left:0; right:0; display:flex; align-items:center; gap:.5rem;
  padding:10px 12px; color:#eaf2f8;
  background:linear-gradient(180deg, rgba(6,14,22,.85), rgba(6,14,22,0));
  font:600 .8rem var(--font-ui, Inter, sans-serif);
}
.rm-lb-cap{ flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; opacity:.85; }
.rm-lb-bar button{
  flex:0 0 auto; width:34px; height:34px; border-radius:10px; cursor:pointer;
  border:1px solid rgba(255,255,255,.22); background:rgba(255,255,255,.12); color:#fff;
  font:800 1rem/1 var(--font-ui, Inter, sans-serif);
}
.rm-lb-bar button:focus-visible{ outline:3px solid #FFC233; outline-offset:2px; }
.rm-lb-hint{
  position:absolute; left:50%; bottom:16px; transform:translateX(-50%);
  color:#cfe0ec; font:600 .74rem var(--font-ui, Inter, sans-serif);
  background:rgba(6,14,22,.6); padding:.4rem .8rem; border-radius:999px; pointer-events:none;
}
body.rm-lb-open{ overflow:hidden; }
/* enquanto o visor global está ativo, a lightbox CSS antiga não abre */
body.rm-lb-ready .hp-zoom > input:checked ~ .hp-lb{ display:none !important; }
#materias-container img.rm-zoomable{ cursor:zoom-in; }

/* ---------- tablet e celular: a paleta fica EM PÉ ----------
   Deitada ela é uma caixa branca de ~130 px atravessada sobre o texto.
   Em telas largas isso cai na margem e não custa nada; de 1100 px para
   baixo cai em cima da leitura. Em pé, logo abaixo da coluna, ela ocupa
   a mesma faixa que os dois botões já ocupam — nenhuma largura nova de
   leitura — e continua sem sair do viewport, sem cobrir a goma (abre
   depois dela) e sem chegar perto do índice, que está do outro lado. */
@media (max-width:1100px){
  .rm-pal{ flex-direction:column; padding:6px; gap:5px;
    position:absolute; top:calc(100% + 6px); right:0; }
  .rm-pal button{ width:24px; height:24px; }
}

/* ---------- telas pequenas ----------
   Os botões viram círculos só de ícone (o rótulo sobrevive em
   aria-label e title), e as duas colunas sobem 6 px para devolver
   altura de leitura. Nada volta para cima do texto. */
@media (max-width:700px){
  :root{ --rm-rail-top: calc(var(--topbar-h) + var(--tabs-h) + 8px); }
  #materias-container .rm-tools{ left:10px; }
  #materias-container .rm-tools-r{ right:10px; }
  #materias-container .rm-menu{ left:10px; }
  .rm-tools-btn{ padding:.5rem; border-radius:50%; }
  .rm-tools-btn .tx{ display:none; }
  .rm-tools-slot{ gap:6px; }
}
@media (prefers-reduced-motion: reduce){
  .rm-tools-btn, .rm-resume, .rm-toast{ transition:none; }
}
`;
    document.head.appendChild(st);
    document.body.classList.add('rm-lb-ready');
  }

  /* ---------------------------------------------------------------- */
  /* 2 · marca-texto — índice de texto e ancoragem                      */
  /* ---------------------------------------------------------------- */

  /* Onde NÃO se marca: controles, navegação e widgets interativos.
     A ferramenta é para conteúdo didático (§9).

     `[data-rm-ui]` é o contrato da UI DERIVADA (Layout V2: cartões, cabeçalhos
     de modo, separadores, player…): tudo o que uma camada de interface
     injeta dentro de um bloco e que NÃO é conteúdo didático leva esse
     atributo e, por estar aqui, fica fora do índice de texto — logo fora de
     `indexar`, de `prefix`/`suffix`/`occurrence`, de `resolverAncora` e da
     pintura. O nó continua no DOM, visível e interactivo; só não conta como
     texto do bloco. É o ÚNICO sítio que sabe disto: quem precisa da mesma
     exclusão chama `podeMarcar`/`dentroDoSkip`. */
  var SKIP = 'button,input,select,textarea,option,svg,canvas,video,audio,iframe,a,label,' +
    '.rm-tools,.rm-tools-r,.rm-pal,.rm-menu,.rm-sug-fab,#rm-sug,.rm-lb,.rm-resume,.rm-toast,' +
    '.rmfc-overlay,.rmfc-launch,.rmatlas,.flashcard,.fc-grid,.rmc-gl,' +
    '.reveal-btn,.tf-buttons,[data-option],[onclick],[data-rm-ui]';

  /* Um TERMO de glossário é `<span class="…-gl" onclick="…">palabra…`, e o
     `[onclick]` do SKIP tira-o do índice. Visualmente, porém, a palavra é
     prosa: quem lê vê-a no meio da frase e marca-a com o resto. Daí a
     projecção alternativa (ver `resolverAncora`) — esta função reconhece
     o termo; a DEFINIÇÃO, que vive em `.…-gl-close`, fica sempre de fora,
     porque essa não está visível no texto corrido. */
  function ehTermoGlossario(el) {
    if (!el || !el.classList) return false;
    for (var i = 0; i < el.classList.length; i++) {
      if (/(^|-)gl$/.test(el.classList[i])) return true;
    }
    return false;
  }

  /* `comGlos` é opcional e NUNCA é passado pelos caminhos de criação nem
     de pintura: chamada com um argumento só, esta função responde hoje
     exactamente o que respondia antes. É essa a garantia de que nenhuma
     marcação já existente muda de sítio por causa desta alteração. */
  function podeMarcar(node, comGlos) {
    var p = node.parentElement;
    if (!p) return false;
    var mau = p.closest(SKIP);
    if (!mau) return true;
    if (!comGlos) return false;
    if (!ehTermoGlossario(mau)) return false;
    if (p.closest('[class*="-gl-close"]')) return false;
    /* o termo pode estar dentro de um widget que continua excluído */
    var fora = mau.parentElement && mau.parentElement.closest(SKIP);
    return !fora;
  }

  /* Mesma lista de exclusão, mas para um ELEMENTO (não um nó de texto) —
     é o que um gesto de ponteiro tem em `e.target` antes de sequer existir
     um Range. Usado pela V2 para decidir se um pointerdown começa um
     gesto de marcador, sem duplicar a lista de controlos/widgets aqui. */
  function dentroDoSkip(el) {
    return !!(el && el.closest && el.closest(SKIP));
  }

  /* Índice normalizado do bloco: espaços colapsados, com mapa de volta
     para (nó de texto, offset). É o que permite achar de novo a mesma
     frase mesmo que o HTML ao redor tenha mudado. */
  function indexar(root, comGlos) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !n.nodeValue.length) return NodeFilter.FILTER_REJECT;
        return podeMarcar(n, comGlos) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var norm = [], map = [], n, prevSpace = true;
    while ((n = walker.nextNode())) {
      var s = n.nodeValue;
      for (var i = 0; i < s.length; i++) {
        var ch = s.charCodeAt(i), isSp = (ch === 32 || ch === 9 || ch === 10 || ch === 13 || ch === 160);
        if (isSp) {
          if (prevSpace) continue;
          norm.push(' '); map.push({ node: n, off: i }); prevSpace = true;
        } else {
          norm.push(s[i]); map.push({ node: n, off: i }); prevSpace = false;
        }
      }
    }
    return { norm: norm.join(''), map: map };
  }

  function normalizar(t) {
    return String(t == null ? '' : t).replace(/[\s ]+/g, ' ').trim();
  }

  /* Converte um Range em [início, fim) dentro do texto normalizado.
     Aceita extremos que sejam ELEMENTOS (é o que o navegador devolve
     quando o aluno seleciona um parágrafo inteiro com três cliques ou
     com «seleccionar todo»), não só nós de texto. */
  function faixaNoIndice(idx, range) {
    var sc = range.startContainer, so = range.startOffset;
    var ec = range.endContainer, eo = range.endOffset;
    var cache = new Map(), ini = -1, fim = -1;
    function noRange(n) {
      if (!cache.has(n)) {
        var v = false;
        try { v = range.intersectsNode(n); } catch (e) { v = false; }
        cache.set(n, v);
      }
      return cache.get(n);
    }
    for (var i = 0; i < idx.map.length; i++) {
      var m = idx.map[i], dentro;
      if (m.node === sc && m.node === ec) dentro = (m.off >= so && m.off < eo);
      else if (m.node === sc) dentro = (m.off >= so);
      else if (m.node === ec) dentro = (m.off < eo);
      else dentro = noRange(m.node);
      if (dentro) { if (ini < 0) ini = i; fim = i + 1; }
    }
    return [ini, fim];
  }

  function rangeDe(idx, ini, fim) {
    if (ini < 0 || fim <= ini || fim > idx.map.length) return null;
    var a = idx.map[ini], b = idx.map[fim - 1];
    var r = document.createRange();
    try {
      r.setStart(a.node, a.off);
      r.setEnd(b.node, b.off + 1);
    } catch (e) { return null; }
    return r;
  }

  /* Todas as ocorrências de `exact` no texto normalizado */
  function ocorrencias(norm, exact) {
    var out = [], i = 0;
    if (!exact) return out;
    while ((i = norm.indexOf(exact, i)) !== -1) { out.push(i); i += 1; }
    return out;
  }

  /* Pontua um candidato pelo contexto gravado: 2 se prefixo/sufixo bate
     à letra, 1 se bate só nos últimos/primeiros 12 caracteres, 0 se não
     bate nada. Só soma o lado que o registo tem — um registo sem
     `suffix`, por exemplo, nunca é penalizado por isso. */
  function notaDeContexto(norm, i, h) {
    var pre = norm.slice(Math.max(0, i - (h.prefix || '').length), i);
    var suf = norm.slice(i + h.exact_text.length, i + h.exact_text.length + (h.suffix || '').length);
    var nota = 0;
    if (h.prefix) nota += (pre === h.prefix) ? 2 : (pre.slice(-12) === h.prefix.slice(-12) ? 1 : 0);
    if (h.suffix) nota += (suf === h.suffix) ? 2 : (suf.slice(0, 12) === h.suffix.slice(0, 12) ? 1 : 0);
    return nota;
  }

  /* Escolhe a ocorrência certa usando o contexto. Na dúvida devolve -1:
     nunca marcar texto errado (§17). */
  function escolher(norm, h) {
    var cands = ocorrencias(norm, h.exact_text);
    if (!cands.length) return -1;

    if (cands.length === 1) {
      /* Um candidato só não dispensa o contexto. Antes, um candidato
         único era sempre aceito às cegas — e esse é exatamente o
         buraco que faz uma marcação reaparecer na frase ERRADA: se a
         frase original foi reescrita e uma cópia idêntica e nunca
         tocada do mesmo trecho sobrevive em outro lugar do bloco (um
         texto de template repetido, por exemplo), ela vira a única
         ocorrência literal — e nada impedia que fosse aceita sem olhar
         se o que está ao redor dela tem QUALQUER relação com o que foi
         gravado.

         Um registo SEM prefix/suffix gravado (alvo colado no início ou
         no fim do bloco) não é um caso especial que dispensa a checagem
         — é o caso em que a checagem NUNCA pode confirmar nada: a
         "unicidade" de um candidato só prova que ele é o único hoje,
         nunca que ele sempre foi. Exactamente a mesma incerteza do
         candidato de uma frase reescrita cuja cópia intacta sobrou em
         outro lugar — sem como distinguir "sempre foi único" de "virou
         único porque o vizinho mudou". Por isso devolve -1 (pendente)
         também aqui: sem contexto para confirmar, a posição não é
         segura, e a marcação fica no banco sem ser pintada em vez de
         arriscar. Com contexto gravado, exige pelo menos um lado
         batendo — o mesmo padrão que o nível 2/3 (`contextoSolto`) já
         aplica mesmo a candidato único desde b0c4a73d.

         Uma exceção, estreita e comprovável (não uma reabertura do
         buraco acima): quando o próprio texto marcado é o bloco INTEIRO
         (começa em 0 e tem o mesmo tamanho de `norm`), `prefix`/`suffix`
         saem vazios não por falta de dado, mas porque não EXISTE nada
         antes nem depois a gravar — e aí a "cópia idêntica sobrevivendo
         em outro lugar do bloco" é matematicamente impossível: uma
         segunda ocorrência do bloco inteiro dentro do próprio bloco
         exigiria `norm` conter uma cópia de si mesmo mais uma sobra, o
         que nenhum texto pode fazer. `ocorrencias` já garante
         `cands.length === 1` aqui; sobra só confirmar que não há como
         esse candidato ser outra coisa senão o bloco todo. Sem essa
         exceção, qualquer grifo que cubra um bloco curto por completo
         (um parágrafo inteiro marcado, por exemplo) fica pendente para
         sempre, mesmo que o texto nunca mude — confirmado com os 1.910
         grifos reais das 25 matérias elegíveis (nenhum bate neste caso
         hoje) e com um caso sintético isolado. */
      if (h.exact_text.length === norm.length) return cands[0];
      return notaDeContexto(norm, cands[0], h) > 0 ? cands[0] : -1;
    }

    var melhor = -1, melhorNota = -1, empate = false;
    for (var k = 0; k < cands.length; k++) {
      var i = cands[k];
      var nota = notaDeContexto(norm, i, h);
      if (nota > melhorNota) { melhorNota = nota; melhor = i; empate = false; }
      else if (nota === melhorNota) { empate = true; }
    }
    if (empate) {
      /* O contexto não separou os candidatos. Aceitar o índice gravado às
         cegas era o buraco antigo: com prefixo e sufixo a bater mal, o
         `occurrence` de outra versão do texto aponta para a frase errada
         e a marca aparece noutro sítio sem ninguém dar por isso.

         Agora só se aceita quando TUDO o que podia bater bateu — prefixo
         e sufixo exactos, nos dois lados que o registo tem. Aí o empate é
         duplicação verdadeira (a mesma frase repetida com a mesma
         vizinhança) e `occurrence` é o único dado que os distingue, e
         continua a ser válido. Fora disso, não se escolhe. */
      var maxNota = (h.prefix ? 2 : 0) + (h.suffix ? 2 : 0);
      if (maxNota > 0 && melhorNota === maxNota &&
          h.occurrence != null && cands[h.occurrence] != null) return cands[h.occurrence];
      return -1;
    }
    /* Com mais de um candidato literal, havia ambiguidade real — e é
       exactamente aí que uma pontuação fraca (nota 1: só os últimos/
       primeiros 12 caracteres bateram, por coincidência) não é prova
       suficiente para decidir sozinha. Dois parágrafos sobre assuntos
       diferentes podem partilhar uma vírgula e uma palavra comum nesses
       12 caracteres sem teren nada a ver um com o outro — e foi
       exactamente isso que o teste adversarial (ver
       tools/qa/browser-qa/grifos-reforma/) apanhou: um candidato ganhava
       por ser "o menos pior" entre dois maus, e a marca reaparecia na
       frase errada. Por isso, quando há ambiguidade de verdade, só se
       aceita um vencedor com nota >= 2 — pelo menos um lado batendo à
       LETRA. Sem ambiguidade (um candidato só, tratado acima) a certeza
       de ser a única ocorrência literal já é prova suficiente por si,
       e nota > 0 continua a bastar ali. */
    if (melhorNota < 2) return -1;
    return melhor;
  }

  /* ------------------------------------------------------------------
     RECUPERAÇÃO DE MARCAÇÕES QUANDO O TEXTO MUDA
     ------------------------------------------------------------------

     O problema real: uma revisão editorial pequena faz uma marcação
     desaparecer. `escolher` acima procura o `exact_text` À LETRA, e
     bastava trocar uma vírgula por um travessão, dividir o parágrafo ou
     transformar uma palavra em termo de glossário para o texto guardado
     deixar de existir — sem candidato nenhum, a marca não era desenhada.

     A regra que manda aqui: é melhor NÃO restaurar uma marcação ambígua
     do que restaurá-la no sítio errado. Por isso nada disto procura fora
     do `block_id`, nada aceita um palpite, e qualquer dúvida devolve
     null — a linha fica no banco, apenas não é pintada.

     Três níveis, do mais estrito para o menos:

       1 · texto exacto dentro do bloco (o caminho de sempre, intacto);
       2 · o mesmo texto ignorando o que uma revisão mexe sem mudar o
           sentido — pontuação, travessões, espaços (inclui o </p><p> sem
           espaço), maiúsculas e acentos — exigindo correspondência ÚNICA
           e contexto a favor;
       3 · o mesmo, numa projecção onde o TERMO de glossário conta como
           prosa, para as marcações feitas antes de a palavra ganhar
           glossário.

     O que continua a NÃO acontecer: procurar noutro bloco, aceitar
     semelhança parcial, ou desempatar por proximidade. */

  var SOLTO_MIN = 12;        /* nada abaixo disto entra no nível 2 */
  var SOLTO_CTX = 12;        /* quanto de prefixo/sufixo tem de bater */

  var dobraCache = Object.create(null);

  /* Um carácter reduzido ao que uma revisão não costuma mudar: letra ou
     dígito, minúscula, sem acento. Tudo o resto — espaços, pontuação,
     travessões, aspas — desaparece. */
  function dobrarChar(ch) {
    var v = dobraCache[ch];
    if (v !== undefined) return v;
    var s = ch;
    try { s = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    s = s.toLowerCase();
    v = '';
    for (var i = 0; i < s.length; i++) {
      if (s[i] >= 'a' && s[i] <= 'z') { v = s[i]; break; }
      if (s[i] >= '0' && s[i] <= '9') { v = s[i]; break; }
    }
    dobraCache[ch] = v;
    return v;
  }

  /* Projecção «solta» de um texto, com o mapa de volta para os índices do
     original. O mapa é o que permite construir o Range final sobre o
     texto REAL: a projecção serve só para encontrar, nunca para pintar. */
  function projectarSolto(t) {
    var txt = [], map = [], s = String(t == null ? '' : t);
    for (var i = 0; i < s.length; i++) {
      var c = dobrarChar(s[i]);
      if (!c) continue;
      txt.push(c); map.push(i);
    }
    return { txt: txt.join(''), map: map };
  }

  /* Pelo menos um dos lados do contexto guardado tem de bater. Isto vale
     inclusive quando o registo não tem prefix nem suffix: sem nenhuma
     evidência de contexto, o nível tolerante (2/3) NUNCA recupera — só o
     nível 1 (texto exacto) pode aceitar um registo assim, porque aí o
     próprio literal ainda existe e não precisa de mais prova nenhuma.
     Recusar aqui não apaga nada: a marcação continua no banco, só não é
     pintada — é a mesma regra de "nunca adivinhar" que rege todo o
     nível 2/3. */
  function contextoSolto(txt, i, n, h) {
    var pre = projectarSolto(h.prefix || '').txt;
    var suf = projectarSolto(h.suffix || '').txt;
    if (!pre && !suf) return false;               // sem contexto: nível tolerante recusa
    var antes = txt.slice(Math.max(0, i - pre.length), i);
    var depois = txt.slice(i + n, i + n + suf.length);
    var okPre = !!pre && antes.slice(-SOLTO_CTX) === pre.slice(-SOLTO_CTX);
    var okSuf = !!suf && depois.slice(0, SOLTO_CTX) === suf.slice(0, SOLTO_CTX);
    return okPre || okSuf;
  }

  /* Desempate no espaço solto. Sem rede: ou há um vencedor claro pelo
     contexto, ou devolve -1. Aqui NÃO se usa `occurrence` — as posições
     mudaram, e um índice gravado noutra versão do texto não é prova. */
  function desempatarSolto(txt, cands, n, h) {
    var pre = projectarSolto(h.prefix || '').txt;
    var suf = projectarSolto(h.suffix || '').txt;
    if (!pre && !suf) return -1;
    var melhor = -1, melhorNota = -1, empate = false;
    for (var k = 0; k < cands.length; k++) {
      var i = cands[k];
      var antes = txt.slice(Math.max(0, i - pre.length), i);
      var depois = txt.slice(i + n, i + n + suf.length);
      var nota = 0;
      if (pre) nota += (antes === pre) ? 2 : (antes.slice(-SOLTO_CTX) === pre.slice(-SOLTO_CTX) ? 1 : 0);
      if (suf) nota += (depois === suf) ? 2 : (depois.slice(0, SOLTO_CTX) === suf.slice(0, SOLTO_CTX) ? 1 : 0);
      if (nota > melhorNota) { melhorNota = nota; melhor = i; empate = false; }
      else if (nota === melhorNota) { empate = true; }
    }
    if (empate || melhorNota <= 0) return -1;
    return melhor;
  }

  /* A projecção solta deita fora os espaços, e sem espaços «glaucoma»
     passa a existir dentro de «glaucomatoso». Esta guarda devolve a
     fronteira de palavra ao texto REAL: se a marcação começava e acabava
     em palavra inteira, a correspondência também tem de começar e acabar.
     Sem isto, o nível 2 aceitaria pedaços de palavras maiores. */
  function alnum(ch) { return ch != null && dobrarChar(ch) !== ''; }

  /* Quem diz se a marcação começava em palavra inteira não é o
     `exact_text` — é o que estava COLADO a ele, e isso está guardado: o
     último carácter do prefixo e o primeiro do sufixo.

     Se ali havia um espaço ou um sinal, a marcação começava (ou acabava)
     em palavra inteira, e a correspondência nova tem de começar (acabar)
     também — é o que impede «glaucoma» de casar dentro de
     «glaucomatoso» agora que a projecção solta deitou fora os espaços.
     Se ali havia uma letra, o aluno marcou mesmo a meio de uma palavra e
     não se exige fronteira nenhuma. */
  function fronteiraOk(norm, a, b, h) {
    var pre = h.prefix || '', suf = h.suffix || '';
    var coladoAntes = pre ? pre.charAt(pre.length - 1) : null;
    var coladoDepois = suf ? suf.charAt(0) : null;
    if (coladoAntes !== null && !alnum(coladoAntes) && alnum(norm.charAt(a - 1))) return false;
    if (coladoDepois !== null && !alnum(coladoDepois) && alnum(norm.charAt(b))) return false;
    return true;
  }

  /* Devolve [ini, fim) em `idx.norm`, ou null. */
  function acharSolto(idx, h) {
    var alvo = projectarSolto(h.exact_text).txt;
    if (alvo.length < SOLTO_MIN) return null;        // curto demais: não arrisca
    if (!idx.solto) idx.solto = projectarSolto(idx.norm);
    var P = idx.solto;
    var brutos = ocorrencias(P.txt, alvo);
    if (!brutos.length) return null;

    /* fica só com os que respeitam fronteira de palavra no texto real */
    var cands = [];
    for (var k = 0; k < brutos.length; k++) {
      var a = P.map[brutos[k]], b = P.map[brutos[k] + alvo.length - 1] + 1;
      if (fronteiraOk(idx.norm, a, b, h)) cands.push(brutos[k]);
    }
    if (!cands.length) return null;

    var i;
    if (cands.length === 1) i = cands[0];
    else { i = desempatarSolto(P.txt, cands, alvo.length, h); if (i < 0) return null; }

    if (!contextoSolto(P.txt, i, alvo.length, h)) return null;
    return [P.map[i], P.map[i + alvo.length - 1] + 1];
  }

  /* O resolvedor. Devolve { idx, ini, fim, nivel } ou null.
     `idx` vem junto de propósito: o nível 3 resolve numa projecção
     diferente, e o Range tem de ser construído sobre o mapa DESSA
     projecção, não sobre outro qualquer. */
  function resolverAncora(bloco, h) {
    if (!bloco || !h || !h.exact_text) return null;

    var idx = indexar(bloco);
    var i = escolher(idx.norm, h);
    if (i >= 0) return { idx: idx, ini: i, fim: i + h.exact_text.length, nivel: 1 };

    var r = acharSolto(idx, h);
    if (r) return { idx: idx, ini: r[0], fim: r[1], nivel: 2 };

    /* Nível 3 só se o bloco tiver mesmo glossário — não se paga o preço
       de reindexar um bloco onde não há nada a recuperar. */
    if (bloco.querySelector && bloco.querySelector('[onclick]')) {
      var idxG = indexar(bloco, true);
      if (idxG.norm !== idx.norm) {
        var j = escolher(idxG.norm, h);
        if (j >= 0) return { idx: idxG, ini: j, fim: j + h.exact_text.length, nivel: 3 };
        var rg = acharSolto(idxG, h);
        if (rg) return { idx: idxG, ini: rg[0], fim: rg[1], nivel: 3 };
      }
    }
    return null;
  }

  /* Envolve um Range em <span class="rm-hl">, atravessando elementos.
     Não move nem reescreve nada: só divide nós de texto. */
  /* `comGlos` só é passado pela restauração de nível 3, onde a Range foi
     resolvida numa projecção que conta o termo de glossário como prosa.
     Sem ele — que é como todos os outros caminhos chamam — pintar-se-ia
     à volta do termo e a marca ficaria com um buraco exactamente na
     palavra que o aluno marcou. Dividir o nó de texto dentro do
     `<span class="…-gl">` não mexe no `onclick` nem na definição. */
  function pintar(range, cor, id, comGlos) {
    var alvos = [];
    var walker = document.createTreeWalker(
      range.commonAncestorContainer.nodeType === 1
        ? range.commonAncestorContainer
        : range.commonAncestorContainer.parentNode,
      NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      if (!range.intersectsNode(n)) continue;
      if (!podeMarcar(n, comGlos)) continue;
      var ini = (n === range.startContainer) ? range.startOffset : 0;
      var fim = (n === range.endContainer) ? range.endOffset : n.nodeValue.length;
      if (fim > ini) alvos.push({ node: n, ini: ini, fim: fim });
    }
    if (!alvos.length) return 0;

    var feitos = 0;
    for (var i = alvos.length - 1; i >= 0; i--) {
      var a = alvos[i], t = a.node;
      try {
        if (a.fim < t.nodeValue.length) t.splitText(a.fim);
        var alvo = (a.ini > 0) ? t.splitText(a.ini) : t;
        var sp = document.createElement('span');
        sp.className = 'rm-hl c-' + cor;
        sp.setAttribute('data-hl', id);
        alvo.parentNode.insertBefore(sp, alvo);
        sp.appendChild(alvo);
        feitos++;
      } catch (e) { /* nó já alterado: ignora em silêncio */ }
    }
    return feitos;
  }

  function despintar(id, scope) {
    var alvo = scope || document;
    alvo.querySelectorAll('.rm-hl[data-hl="' + CSS.escape(String(id)) + '"]').forEach(function (sp) {
      var pai = sp.parentNode;
      while (sp.firstChild) pai.insertBefore(sp.firstChild, sp);
      pai.removeChild(sp);
      pai.normalize();
    });
  }

  /* ---------------------------------------------------------------- */
  /* 3 · estado + Supabase                                              */
  /* ---------------------------------------------------------------- */

  var estado = {
    marcando: false,
    apagando: false,
    cor: 'red',
    userId: null,
    porSlug: {},          // slug -> array de highlights já carregados
    carregado: {}         // slug -> true
  };

  async function userId() {
    if (estado.userId) return estado.userId;
    var s = sb(); if (!s) return null;
    try {
      var r = await s.auth.getUser();
      estado.userId = (r && r.data && r.data.user && r.data.user.id) || null;
    } catch (e) { estado.userId = null; }
    return estado.userId;
  }

  /* Carrega as marcações de UMA matéria. Uma requisição por matéria,
     por sessão (§21). */
  var emVoo = {};                       // evita duas consultas para a mesma matéria

  function carregarHighlights(slug) {
    if (estado.carregado[slug]) return Promise.resolve(estado.porSlug[slug] || []);
    if (emVoo[slug]) return emVoo[slug];
    emVoo[slug] = (async function () {
      try { return await buscarHighlights(slug); }
      finally { delete emVoo[slug]; }
    })();
    return emVoo[slug];
  }

  async function buscarHighlights(slug) {
    var s = sb(), uid = await userId();
    if (!s || !uid) return [];
    try {
      var r = await s.from('user_highlights')
        .select('id,block_id,exact_text,prefix,suffix,occurrence,color')
        .eq('user_id', uid).eq('subject_slug', slug);
      if (r.error) throw r.error;
      estado.porSlug[slug] = r.data || [];
      estado.carregado[slug] = true;
      return estado.porSlug[slug];
    } catch (e) {
      console.warn('[rm-tools] highlights indisponíveis', e && e.message);
      return [];
    }
  }

  /* Desenha no DOM as marcações de uma aba já carregada (§22) */
  function aplicarHighlights(tabEl, lista) {
    if (!tabEl || !lista || !lista.length) return { ok: 0, perdidas: 0, blocosPerdidos: [] };
    var porBloco = {};
    lista.forEach(function (h) { (porBloco[h.block_id] = porBloco[h.block_id] || []).push(h); });

    var ok = 0, perdidas = 0, porNivel = { 1: 0, 2: 0, 3: 0 };
    var blocosPerdidos = [], vistoPerdido = {};
    function marcarPerdido(bid) { if (!vistoPerdido[bid]) { vistoPerdido[bid] = true; blocosPerdidos.push(bid); } }
    Object.keys(porBloco).forEach(function (bid) {
      var bloco = tabEl.querySelector('#' + (window.CSS && CSS.escape ? CSS.escape(bid) : bid));
      /* o bloco deixou de existir: não se vai procurar noutro sítio */
      if (!bloco) { perdidas += porBloco[bid].length; marcarPerdido(bid); return; }
      porBloco[bid].forEach(function (h) {
        if (tabEl.querySelector('.rm-hl[data-hl="' + CSS.escape(String(h.id)) + '"]')) { ok++; return; }
        /* reindexa a cada marca: o DOM muda ao pintar a anterior */
        var a = resolverAncora(bloco, h);
        if (!a) { perdidas++; marcarPerdido(bid); return; }
        var r = rangeDe(a.idx, a.ini, a.fim);
        if (!r) { perdidas++; marcarPerdido(bid); return; }
        if (pintar(r, h.color, h.id, a.nivel === 3)) { ok++; porNivel[a.nivel]++; } else { perdidas++; marcarPerdido(bid); }
      });
    });
    return { ok: ok, perdidas: perdidas, porNivel: porNivel, blocosPerdidos: blocosPerdidos };
  }

  /* breve destaque visual (sem pintar nada permanente) para guiar o
     olhar do aluno até o bloco de uma marca pendente, quando ele toca
     no caminho de revisão — ver badgePendentes() */
  function flashBloco(bloco) {
    if (!bloco) return;
    /* nunca mais de um bloco realçado ao mesmo tempo — evita que um
       toque rápido no botão deixe o realce anterior ainda visível
       enquanto o novo já apareceu */
    document.querySelectorAll('.rm-flash-revisao').forEach(function (el) { el.classList.remove('rm-flash-revisao'); });
    bloco.classList.add('rm-flash-revisao');
    setTimeout(function () { bloco.classList.remove('rm-flash-revisao'); }, 2600);
  }

  /* Caminho de revisão (rodada 6, endurecido na rodada 7): quando uma ou
     mais marcas ficam pendentes — o texto do bloco mudou demais para
     resolverAncora confirmar a posição com segurança — o aluno precisa
     de um jeito de achar isso de novo sempre que quiser, não só no
     instante do carregamento, e de passar por TODOS os blocos afetados,
     não só o primeiro. Por isso é um elemento PERSISTENTE (nunca some
     sozinho; só quando a aba trocar para uma sem pendências, ou quando
     tudo for resolvido), não um toast que desaparece em segundos — e
     cada toque avança para o próximo bloco pendente, voltando ao
     primeiro depois do último (cíclico). Nada é escrito no banco aqui:
     a marca pendente já estava lá antes, e continua lá, intacta,
     independentemente de o aluno tocar ou não. */
  var elBadgePendentes = null;
  var estadoBadgePendentes = { tabEl: null, blocos: [], cursor: 0, totalMarcas: 0 };

  function badgePendentes() {
    if (!elBadgePendentes) {
      elBadgePendentes = document.createElement('button');
      elBadgePendentes.type = 'button';
      elBadgePendentes.className = 'rm-pendentes-badge';
      elBadgePendentes.setAttribute('aria-live', 'polite');
      elBadgePendentes.addEventListener('click', function () {
        var est = estadoBadgePendentes;
        if (!est.tabEl || !est.blocos.length) return;
        var bid = est.blocos[est.cursor % est.blocos.length];
        var bloco = est.tabEl.querySelector('#' + (window.CSS && CSS.escape ? CSS.escape(bid) : bid));
        if (bloco) { bloco.scrollIntoView({ behavior: 'smooth', block: 'center' }); flashBloco(bloco); }
        est.cursor = (est.cursor + 1) % est.blocos.length;
        atualizarTextoBadge();
      });
      document.body.appendChild(elBadgePendentes);
    }
    return elBadgePendentes;
  }

  /* `est.totalMarcas` (quantas MARCAS de verdade, de `r.perdidas`) nunca
     pode ser confundido com `est.blocos.length` (quantos BLOCOS
     distintos têm pelo menos uma) — um bloco pode ter mais de uma marca
     pendente (confirmado com dados reais: `f2b02` de Farmacología II tem
     2). O título sempre conta MARCAS (a palavra que ele usa); o "x/y" do
     toque conta BLOCOS, porque é por bloco que se navega — visitar um
     bloco com 2 marcas pendentes mostra as 2, não preciso de um
     navegador por marca individual dentro do bloco. */
  function atualizarTextoBadge() {
    var est = estadoBadgePendentes, nMarcas = est.totalMarcas, nBlocos = est.blocos.length;
    if (!nMarcas || !nBlocos) return;
    var rotulo = nMarcas === 1 ? 'marca pendiente' : 'marcas pendientes';
    var pos = nBlocos > 1 ? ' · tocá para ver bloque ' + (est.cursor + 1) + '/' + nBlocos : ' · tocá para revisar';
    badgePendentes().textContent = '📌 ' + nMarcas + ' ' + rotulo + pos;
  }

  /* Chamada a cada sincronização de aba (carregamento inicial e cada
     troca de matéria — ver `window.switchTab` mais abaixo). `r` pode
     faltar (matéria sem grifo nenhum): nesse caso o badge só é
     escondido, nunca criado à toa. */
  function atualizarBadgePendentes(tabEl, r) {
    /* `prepararTodas()` sincroniza TODAS as abas no carregamento, cada
       uma de forma assíncrona (carregarHighlights é `async`) — sem este
       guard, a aba que resolvesse por último "ganharia" o badge global,
       mesmo que não fosse a aba que o aluno está vendo. O badge só pode
       refletir a aba ATIVA agora; a sincronização das outras continua
       normalmente (pinta o que resolve), só não atualiza este aviso. */
    if (tabEl !== abaAtiva()) return;
    var blocos = (r && r.blocosPerdidos) || [];
    if (!blocos.length) {
      if (elBadgePendentes) elBadgePendentes.classList.remove('on');
      estadoBadgePendentes = { tabEl: null, blocos: [], cursor: 0, totalMarcas: 0 };
      return;
    }
    estadoBadgePendentes = { tabEl: tabEl, blocos: blocos, cursor: 0, totalMarcas: r.perdidas };
    atualizarTextoBadge();
    badgePendentes().classList.add('on');
  }

  /* Caminho de revisão para o DESFAZER (§ rodada 8): `restaurarHighlight`
     da V2 (undo de um apagar) já reinsere o registro no banco e tenta
     repintar com `resolverAncora`; quando não consegue, até aqui só
     existia um toast avulso ("pendiente de ubicar") — que desaparece e
     não deixa como reencontrar o bloco depois. Chamado por essa mesma
     função quando a pintura falha, para ACRESCENTAR (nunca substituir —
     outras marcas da mesma aba já podem estar pendentes) a marca ao
     mesmo badge persistente que o carregamento usa. */
  function adicionarPendente(tabEl, blockId) {
    if (tabEl !== abaAtiva()) return;
    var est = estadoBadgePendentes;
    if (est.tabEl !== tabEl) est = estadoBadgePendentes = { tabEl: tabEl, blocos: [], cursor: 0, totalMarcas: 0 };
    if (est.blocos.indexOf(blockId) === -1) est.blocos.push(blockId);
    est.totalMarcas++;
    atualizarTextoBadge();
    badgePendentes().classList.add('on');
  }

  async function sincronizarAba(tabEl) {
    var slug = slugDoTab(tabEl);
    if (!slug) return;
    var lista = await carregarHighlights(slug);
    if (!lista.length) { atualizarBadgePendentes(tabEl, null); return; }
    var r = aplicarHighlights(tabEl, lista);
    if (r.perdidas) console.info('[rm-tools] ' + r.perdidas + ' marcação(ões) não localizada(s) com segurança em ' + slug + ' — mantidas no banco, não desenhadas.');
    atualizarBadgePendentes(tabEl, r);
  }

  /* ---------------------------------------------------------------- */
  /* 4 · criar / apagar marcação                                        */
  /* ---------------------------------------------------------------- */

  function blocoDe(node) {
    var el = (node && node.nodeType === 1) ? node : (node && node.parentElement);
    if (!el) return null;
    var sec = el.closest('#materias-container > .tab-content > section[id], #materias-container section[id]');
    return (sec && sec.id) ? sec : null;
  }

  var ultimaSel = null;

  function guardarSelecao() {
    var s = window.getSelection();
    if (s && s.rangeCount && !s.isCollapsed) {
      var r = s.getRangeAt(0);
      var tab = abaAtiva();
      if (tab && tab.contains(r.commonAncestorContainer)) ultimaSel = r.cloneRange();
    }
  }

  /* Faz a marcação a partir de um Range JÁ RESOLVIDO — não olha para
     `window.getSelection()`. É o que permite à V2 (rm-tools-v2.js)
     construir a sua própria Range por gesto (pointerdown→pointermove→
     pointerup com caretRangeFromPoint/caretPositionFromPoint) sem depender
     de o browser ter produzido sozinho uma selecção nativa — a ancoragem
     por TextQuoteSelector, o pintar/despintar e o Supabase continuam
     exactamente os mesmos, só muda COMO a Range chega até aqui.
     Devolve true/false: se marcou (ou recoloriu) com sucesso. */
  async function marcarRange(range, cor, tabParam) {
    var tab = tabParam || abaAtiva(); if (!tab) return false;
    if (!range || range.collapsed) return false;
    if (!tab.contains(range.commonAncestorContainer)) return false;

    var texto = normalizar(range.toString());
    if (texto.length < 2) return false;
    if (texto.length > 2000) { toast('Selección demasiado larga.', true); return false; }

    /* §18 — nunca aninhar spans: se toca uma marcação existente, troca a cor */
    var tocadas = [];
    tab.querySelectorAll('.rm-hl').forEach(function (sp) {
      if (range.intersectsNode(sp)) {
        var id = sp.getAttribute('data-hl');
        if (id && tocadas.indexOf(id) === -1) tocadas.push(id);
      }
    });
    if (tocadas.length) {
      await recolorir(tocadas, cor, tab);
      limparSelecao();
      return true;
    }

    var bloco = blocoDe(range.startContainer);
    if (!bloco) { toast('Ese texto no se puede marcar.', true); return false; }

    var idx = indexar(bloco);
    var faixa = faixaNoIndice(idx, range);
    var ini = faixa[0], fim = faixa[1];
    if (ini < 0 || fim <= ini) { toast('Ese texto no se puede marcar.', true); return false; }

    var exact = idx.norm.slice(ini, fim).trim();
    if (exact.length < 2) return false;
    var real = idx.norm.indexOf(exact, Math.max(0, ini - 2));
    if (real < 0) real = ini;

    var prefix = idx.norm.slice(Math.max(0, real - 40), real);
    var suffix = idx.norm.slice(real + exact.length, real + exact.length + 40);
    var occ = ocorrencias(idx.norm, exact).indexOf(real);

    var slug = slugDoTab(tab);
    var tmpId = 'tmp-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
    var r2 = rangeDe(idx, real, real + exact.length) || range;
    if (!pintar(r2, cor, tmpId)) { toast('No se pudo marcar.', true); return false; }
    limparSelecao();

    var s = sb(), uid = await userId();
    if (!s || !uid) { toast('Marcado (sin sincronizar)', true); return true; }
    try {
      var ins = await s.from('user_highlights').insert({
        user_id: uid, subject_slug: slug, block_id: bloco.id,
        exact_text: exact, prefix: prefix, suffix: suffix,
        occurrence: occ < 0 ? 0 : occ, color: cor
      }).select('id').single();
      if (ins.error) throw ins.error;
      tab.querySelectorAll('.rm-hl[data-hl="' + tmpId + '"]').forEach(function (sp) {
        sp.setAttribute('data-hl', ins.data.id);
      });
      (estado.porSlug[slug] = estado.porSlug[slug] || []).push({
        id: ins.data.id, block_id: bloco.id, exact_text: exact,
        prefix: prefix, suffix: suffix, occurrence: occ < 0 ? 0 : occ, color: cor
      });
      toast('Marcado ✓');
      return true;
    } catch (e) {
      despintar(tmpId, tab);
      toast('No se pudo guardar la marca.', true);
      console.warn('[rm-tools] insert', e && e.message);
      return false;
    }
  }

  /* Fluxo antigo: resolve a Range a partir da selecção nativa do browser
     (ou da última guardada por `guardarSelecao`) e delega em marcarRange.
     Continua a ser o único caminho para quem ainda depende da selecção
     nativa — a barra legada (rm-tools.js sozinho) e o fallback de toque
     da V2, que usa o long-press nativo em vez de um gesto próprio. */
  async function marcarSelecao() {
    var tab = abaAtiva(); if (!tab) return;
    var sel = window.getSelection();
    var range = null;
    if (sel && sel.rangeCount && !sel.isCollapsed &&
        tab.contains(sel.getRangeAt(0).commonAncestorContainer)) {
      range = sel.getRangeAt(0);
    } else if (ultimaSel && tab.contains(ultimaSel.commonAncestorContainer)) {
      range = ultimaSel;
    }
    if (!range || range.collapsed) return;
    await marcarRange(range, estado.cor, tab);
  }

  async function recolorir(ids, cor, tab) {
    ids.forEach(function (id) {
      tab.querySelectorAll('.rm-hl[data-hl="' + CSS.escape(id) + '"]').forEach(function (sp) {
        sp.className = 'rm-hl c-' + cor;
      });
    });
    var s = sb(), uid = await userId();
    if (!s || !uid) return;
    try {
      var reais = ids.filter(function (i) { return i.indexOf('tmp-') !== 0; });
      if (!reais.length) return;
      var r = await s.from('user_highlights')
        .update({ color: cor, updated_at: new Date().toISOString() })
        .eq('user_id', uid).in('id', reais);
      if (r.error) throw r.error;
      var slug = slugDoTab(tab);
      (estado.porSlug[slug] || []).forEach(function (h) {
        if (reais.indexOf(String(h.id)) !== -1) h.color = cor;
      });
      toast('Color actualizado ✓');
    } catch (e) { toast('No se pudo cambiar el color.', true); }
  }

  async function apagar(sp) {
    var tab = abaAtiva(); if (!tab) return;
    var id = sp.getAttribute('data-hl'); if (!id) return;
    despintar(id, tab);
    var slug = slugDoTab(tab);
    estado.porSlug[slug] = (estado.porSlug[slug] || []).filter(function (h) { return String(h.id) !== String(id); });
    if (String(id).indexOf('tmp-') === 0) { toast('Marca eliminada ✓'); return; }
    var s = sb(), uid = await userId();
    if (!s || !uid) return;
    try {
      var r = await s.from('user_highlights').delete().eq('user_id', uid).eq('id', id);
      if (r.error) throw r.error;
      toast('Marca eliminada ✓');
    } catch (e) { toast('No se pudo eliminar en el servidor.', true); }
  }

  function limparSelecao() {
    ultimaSel = null;
    var s = window.getSelection();
    if (s && s.removeAllRanges) { try { s.removeAllRanges(); } catch (e) {} }
  }

  /* ---------------------------------------------------------------- */
  /* 5 · barra de ferramentas                                           */
  /* ---------------------------------------------------------------- */

  function ico(d, extra) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + (extra || '') + '</svg>';
  }

  /* Duas colunas, os MESMOS handlers de sempre: nada aqui é uma segunda
     implementação das ferramentas — só mudou onde cada botão mora.

       .rm-tools    (esquerda)  volver arriba
       .rm-tools-r  (direita)   marcador em cima, goma embaixo, paleta
                                abrindo para dentro da tela            */
  /* A V2 (assets/rm-tools-v2.js) assume marcador, goma e paleta dentro da
     própria Toolbox. Quando ela está activa para este utilizador, a coluna
     direita legada não se monta — o «Volver arriba» da esquerda fica como
     está, para toda a gente. Sem a V2, nada aqui muda. */
  function v2Ativa() { return window.RM_STUDY_V2_ACTIVE === true; }

  function montarBarra(tabEl) {
    if (tabEl.querySelector(':scope > .rm-tools')) return;

    var box = document.createElement('div');
    box.className = 'rm-tools';
    box.innerHTML =
      /* Só «Arriba» no rótulo visível: «Volver arriba» custava quase o
         dobro da largura sobre a leitura, e a seta já diz o resto. O
         rótulo inteiro continua no title e no aria-label. */
      '<button type="button" class="rm-tools-btn rm-top" title="Volver arriba" ' +
        'aria-label="Volver arriba, al inicio de la materia">' +
        ico('<path d="M12 19V5"/><path d="M5 12l7-7 7 7"/>') +
        '<span class="tx">Arriba</span></button>';

    var dir = document.createElement('div');
    dir.className = 'rm-tools-r';
    dir.innerHTML =
      '<div class="rm-tools-slot">' +
        '<div class="rm-pal" role="radiogroup" aria-label="Color del marcador">' +
          '<button type="button" class="c-red"   data-c="red"   role="radio" aria-checked="true"  title="Rojo claro"  aria-label="Rojo claro"></button>' +
          '<button type="button" class="c-blue"  data-c="blue"  role="radio" aria-checked="false" title="Azul claro"  aria-label="Azul claro"></button>' +
          '<button type="button" class="c-green" data-c="green" role="radio" aria-checked="false" title="Verde claro" aria-label="Verde claro"></button>' +
          '<button type="button" class="c-pink"  data-c="pink"  role="radio" aria-checked="false" title="Rosa claro"  aria-label="Rosa claro"></button>' +
        '</div>' +
        '<button type="button" class="rm-tools-btn rm-mark" title="Marcador de texto" ' +
          'aria-label="Marcador de texto" aria-pressed="false">' +
          ico('<path d="M4 20h4l10-10a2.8 2.8 0 0 0-4-4L4 16v4Z"/><path d="M13.5 6.5l4 4"/>') +
          '<span class="tx">Marcador</span></button>' +
      '</div>' +
      '<button type="button" class="rm-tools-btn rm-erase" title="Goma de borrar marcas" ' +
        'aria-label="Goma: borrar marcas" aria-pressed="false">' +
        ico('<path d="M8 20H5l-2-2 9-9 6 6-5 5Z"/><path d="M14 6l4 4"/><path d="M9 20h11"/>') +
        '<span class="tx">Goma</span></button>';

    tabEl.insertBefore(box, tabEl.firstChild);
    if (!v2Ativa()) tabEl.insertBefore(dir, box.nextSibling);

    var bTop = box.querySelector('.rm-top');

    bTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    if (v2Ativa()) { medirBarra(); return; }

    var bMark = dir.querySelector('.rm-mark');
    var bErase = dir.querySelector('.rm-erase');
    var pal = dir.querySelector('.rm-pal');

    bMark.addEventListener('click', function () {
      estado.marcando = !estado.marcando;
      if (estado.marcando) estado.apagando = false;
      refletir();
      if (estado.marcando) toast('Marcador activo · seleccioná el texto');
    });

    bErase.addEventListener('click', function () {
      estado.apagando = !estado.apagando;
      if (estado.apagando) estado.marcando = false;
      refletir();
      if (estado.apagando) toast('Goma activa · tocá una marca');
    });

    pal.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]'); if (!b) return;
      estado.cor = b.getAttribute('data-c');
      pal.querySelectorAll('button').forEach(function (x) {
        x.setAttribute('aria-checked', String(x === b));
      });
      /* fluxo «seleccionar y después tocar el color» */
      if (ultimaSel || (window.getSelection() && !window.getSelection().isCollapsed)) marcarSelecao();
    });

    medirBarra();
  }

  function refletir() {
    document.body.classList.toggle('rm-marking', estado.marcando);
    document.body.classList.toggle('rm-erasing', estado.apagando);
    /* marcador, goma e paleta vivem na coluna DIREITA desde a
       reorganização do layout; o «volver arriba» continua na esquerda e
       não tem estado para refletir */
    document.querySelectorAll('.rm-tools-r').forEach(function (b) {
      var m = b.querySelector('.rm-mark'), e = b.querySelector('.rm-erase'), p = b.querySelector('.rm-pal');
      if (!m || !e || !p) return;
      m.classList.toggle('on', estado.marcando); m.setAttribute('aria-pressed', String(estado.marcando));
      e.classList.toggle('on', estado.apagando); e.setAttribute('aria-pressed', String(estado.apagando));
      p.classList.toggle('on', estado.marcando);
    });
    medirBarra();
  }

  /* A barra da esquerda empurra o índice para baixo. Agora ela tem um
     botão só, e a paleta saiu daqui para a coluna direita — então não há
     mais o caso de a paleta aberta tapar o botão do índice. */
  function medirBarra() {
    var b = document.querySelector('#materias-container > .tab-content.active > .rm-tools');
    if (!b) { document.documentElement.style.setProperty('--rm-tools-h', '0px'); return; }
    var h = Math.round(b.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--rm-tools-h', (h ? h + 8 : 0) + 'px');
  }

  /* ---------------------------------------------------------------- */
  /* 6 · escutas de seleção / borracha                                  */
  /* ---------------------------------------------------------------- */

  function ligarEscutas() {
    document.addEventListener('selectionchange', function () {
      if (estado.marcando) guardarSelecao();
    });

    /* desktop e touch: ao soltar, se o marcador estiver ligado, aplica */
    ['mouseup', 'touchend'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        if (!estado.marcando || v2Ativa()) return;
        if (e.target && e.target.closest && e.target.closest('.rm-tools,.rm-tools-r,.rm-pal')) return;
        setTimeout(function () {
          var s = window.getSelection();
          if (s && s.rangeCount && !s.isCollapsed) marcarSelecao();
        }, 30);
      }, { passive: true });
    });

    /* borracha */
    document.addEventListener('click', function (e) {
      if (!estado.apagando || v2Ativa()) return;
      var sp = e.target && e.target.closest && e.target.closest('.rm-hl');
      if (!sp) return;
      e.preventDefault(); e.stopPropagation();
      apagar(sp);
    }, true);

    window.addEventListener('resize', debounce(medirBarra, 150));
  }

  /* ---------------------------------------------------------------- */
  /* 7 · progresso                                                      */
  /* ---------------------------------------------------------------- */

  var prog = { slug: '', blockId: '', label: '', ratio: 0, sujo: false, io: null, mexeu: false };

  /* Só gravamos depois de o aluno realmente PERCORRER a matéria: abrir a
     aba e ficar no topo não pode sobrescrever o ponto onde ele parou,
     senão o card de retomada perde o lugar antes de ser usado.

     O sinal é o GESTO de percorrer, não a posição nem o clique. Fechar um
     aviso, responder a uma questão ou revelar uma resposta são cliques que
     mudam a altura da página e mexem no scrollY sem que o aluno tenha saído
     do sítio — contá-los gravava o primeiro bloco por cima do ponto certo.
     Por isso ouvimos a roda, o arrasto com o dedo e as teclas de navegação,
     mais o clique no índice, que é uma ida deliberada a outro bloco. */
  var TECLAS_ROLAR = { PageDown: 1, PageUp: 1, Home: 1, End: 1, ' ': 1,
                       ArrowDown: 1, ArrowUp: 1, Spacebar: 1 };
  function marcarInteracao() { prog.mexeu = true; }
  window.addEventListener('wheel', marcarInteracao, { passive: true });
  window.addEventListener('touchmove', marcarInteracao, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (TECLAS_ROLAR[e.key]) marcarInteracao();
  }, { passive: true });
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('.rm-menu a[data-target]');
    if (a) marcarInteracao();
  }, true);

  var salvarProgresso = debounce(async function () {
    if (!prog.sujo || !prog.slug || !prog.blockId) return;
    if (!prog.mexeu) return;                       // nada de gravar sem interação real
    var s = sb(), uid = await userId();
    if (!s || !uid) return;
    prog.sujo = false;
    try {
      var r = await s.from('user_study_progress').upsert({
        user_id: uid, subject_slug: prog.slug, block_id: prog.blockId,
        block_label: prog.label ? prog.label.slice(0, 160) : null,
        progress_ratio: Math.max(0, Math.min(1, prog.ratio)),
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,subject_slug' });
      if (r.error) throw r.error;
    } catch (e) {
      prog.sujo = true;
      console.warn('[rm-tools] progresso', e && e.message);
    }
  }, 4000);

  function observarProgresso(tabEl) {
    if (prog.io) { prog.io.disconnect(); prog.io = null; }
    var slug = slugDoTab(tabEl); if (!slug) return;
    if (slug !== prog.slug) { prog.mexeu = false; prog.blockId = ''; prog.sujo = false; }
    prog.slug = slug;

    var secs = tabEl.querySelectorAll(':scope > section[id]');
    if (!secs.length) return;
    var total = secs.length, ordem = {};
    Array.prototype.forEach.call(secs, function (s, i) { ordem[s.id] = i; });

    prog.io = new IntersectionObserver(function (entries) {
      var melhor = null;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        if (!melhor || en.intersectionRatio > melhor.intersectionRatio) melhor = en;
      });
      if (!melhor) return;
      var sec = melhor.target;
      if (sec.id === prog.blockId) return;
      prog.blockId = sec.id;
      var h2 = sec.querySelector('h2');
      /* Parte de uma aula dividida (`data-rm-parte`, #829): sem <h2> próprio;
         o rótulo vem do bloco-mãe + o <h3> da parte, nunca o id cru. */
      var mae = !h2 && sec.getAttribute('data-rm-parte') ? tabEl.querySelector(':scope > section#' + sec.getAttribute('data-rm-parte')) : null;
      var h2m = mae && mae.querySelector('h2'), h3p = mae && sec.querySelector('h3');
      prog.label = h2 ? normalizar(h2.textContent).slice(0, 160)
                 : h2m ? normalizar(h2m.textContent + (h3p ? ' · ' + h3p.textContent : '')).slice(0, 160)
                 : sec.id;
      prog.ratio = total > 1 ? (ordem[sec.id] / (total - 1)) : 0;
      prog.sujo = true;
      salvarProgresso();               // debounce de 4 s: scroll não grava
    }, { rootMargin: '-25% 0px -55% 0px', threshold: [0, .25, .5] });

    Array.prototype.forEach.call(secs, function (s) { prog.io.observe(s); });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden' && prog.sujo) salvarProgresso.flush();
  });

  /* ---------------------------------------------------------------- */
  /* 8 · card «continuar de onde paraste»                               */
  /* ---------------------------------------------------------------- */

  /* Os recados do site têm prioridade absoluta. São três, todos modais de
     ecrã inteiro criados e removidos do DOM pelo index.html:
       #rm-ad         anúncio/flyer        (showAnnouncement / closeAnnouncement)
       #rm-thanks     obrigado pós-compra  (showThanks / closeThanks)
       #rm-phone-ask  pedido de telefone   (removido ao guardar/saltar)
     Enquanto existir um deles no DOM, o card de retomada não aparece. */
  var AVISOS = '#rm-ad, #rm-thanks, #rm-phone-ask';

  function avisoAberto() { return !!document.querySelector(AVISOS); }

  async function ofrecerRetomar() {
    var s = sb(), uid = await userId();
    if (!s || !uid) return;
    if (avisoAberto()) return;                              // recado primeiro (§27)
    if (document.querySelector('.rm-resume')) return;

    var row = null;
    try {
      var r = await s.from('user_study_progress')
        .select('subject_slug,block_id,block_label,updated_at')
        .eq('user_id', uid).order('updated_at', { ascending: false }).limit(1);
      if (r.error) throw r.error;
      row = (r.data && r.data[0]) || null;
    } catch (e) { return; }
    if (!row || !row.subject_slug || !row.block_id) return;

    /* §29/§30 — o progresso nunca dá acesso: a matéria tem de continuar liberada */
    var tab = tabDoSlug(row.subject_slug);
    if (!tab) return;
    if (!document.querySelector('.main-tab[data-tab="' + tab + '"]')) return;
    try {
      var a = await s.from('my_active_subjects').select('subject_slug').eq('subject_slug', row.subject_slug).limit(1);
      if (a.error || !a.data || !a.data.length) return;
    } catch (e) { return; }

    var card = document.createElement('div');
    card.className = 'rm-resume';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', 'Continuar donde paraste');
    card.innerHTML =
      '<div class="rm-resume-h">📖 ¿Querés continuar donde paraste?</div>' +
      '<div class="rm-resume-b">' +
        '<div class="lbl">Materia</div><div class="val">' + esc(tituloDoSlug(row.subject_slug)) + '</div>' +
        '<div class="lbl">Bloque</div><div class="val">' + esc(row.block_label || row.block_id) + '</div>' +
      '</div>' +
      '<div class="rm-resume-f">' +
        '<button type="button" class="rm-resume-go">Continuar</button>' +
        '<button type="button" class="rm-resume-no">Ahora no</button>' +
      '</div>';
    document.body.appendChild(card);
    requestAnimationFrame(function () { card.classList.add('on'); });

    function fechar() { card.classList.remove('on'); setTimeout(function () { card.remove(); }, 240); }
    card.querySelector('.rm-resume-no').addEventListener('click', fechar);   // não apaga o progresso (§28)
    card.querySelector('.rm-resume-go').addEventListener('click', async function () {
      fechar();
      try {
        if (typeof window.openTab === 'function') await window.openTab(tab);
        await esperar(function () {
          var t = document.getElementById('tab-' + tab);
          return t && t.classList.contains('active') && t.querySelector('#' + CSS.escape(row.block_id));
        }, 8000);
        await irAoBloco(tab, row.block_id);
      } catch (e) { /* silencioso: nunca travar o site */ }
    });
  }

  /* `switchTab()` manda o topo com `behavior:'smooth'`. Se a matéria já
     estava aberta, `openTab()` volta na hora e nós navegaríamos para o
     bloco COM ESSA ANIMAÇÃO AINDA A CORRER — e a correção tardia do
     app-core, que desiste quando parece que o aluno rolou sozinho,
     interpreta a animação como isso mesmo e larga o bloco longe.
     Por isso esperamos a rolagem estabilizar antes de navegar. */
  function esperarRolagemAssentar(maxMs) {
    return new Promise(function (res) {
      var t0 = Date.now(), ult = -1, estaveis = 0;
      (function tick() {
        var y = Math.round(window.pageYOffset);
        if (y === ult) estaveis++; else { estaveis = 0; ult = y; }
        if (estaveis >= 3 || Date.now() - t0 > (maxMs || 2500)) return res();
        requestAnimationFrame(function () { setTimeout(tick, 32); });
      })();
    });
  }

  function alturaFixaTopo() {
    try {
      var cs = getComputedStyle(document.documentElement);
      return (parseFloat(cs.getPropertyValue('--topbar-h')) || 0) +
             (parseFloat(cs.getPropertyValue('--tabs-h')) || 0) + 16;
    } catch (e) { return 0; }
  }

  /* Convergência própria: mede e corrige até o bloco parar debaixo da
     barra fixa. É o que garante o pouso mesmo com `content-visibility`
     a mudar as alturas por baixo enquanto rolamos. */
  async function convergir(alvo) {
    var topo = alturaFixaTopo();
    for (var i = 0; i < 16; i++) {
      var d = alvo.getBoundingClientRect().top - topo;
      if (Math.abs(d) <= 2) break;
      try { window.scrollTo({ top: Math.max(0, window.pageYOffset + d), behavior: 'instant' }); }
      catch (e) { window.scrollTo(0, Math.max(0, window.pageYOffset + d)); }
      await new Promise(function (r) { requestAnimationFrame(function () { setTimeout(r, 40); }); });
    }
    return Math.abs(alvo.getBoundingClientRect().top - topo);
  }

  async function irAoBloco(tab, blockId) {
    await esperarRolagemAssentar(2500);
    var alvo = document.querySelector('#tab-' + tab + ' #' + CSS.escape(blockId));
    if (!alvo) return;

    /* Primeiro pelo índice: é a navegação do app-core, que já sabe soltar
       o `content-visibility` do destino. Mas o resultado depende do estado
       do menu, por isso NUNCA confiamos nele às cegas — conferimos e,
       se não pousou, convergimos à mão. */
    var link = document.querySelector(
      '#tab-' + tab + ' .rm-menu a[data-target="' + blockId + '"]');
    if (link) {
      link.click();
      await new Promise(function (r) { setTimeout(r, 700); });
      if (Math.abs(alvo.getBoundingClientRect().top - alturaFixaTopo()) <= 300) return;
    }
    await convergir(alvo);
  }

  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }

  function esperar(cond, ms) {
    return new Promise(function (res, rej) {
      var t0 = Date.now();
      (function tick() {
        try { if (cond()) return res(true); } catch (e) {}
        if (Date.now() - t0 > ms) return rej(new Error('timeout'));
        setTimeout(tick, 120);
      })();
    });
  }

  /* ---------------------------------------------------------------- */
  /* 9 · visor de imagens (zoom global)                                 */
  /* ---------------------------------------------------------------- */

  var lb = null, lbState = null;

  /* §34 — critério: só imagem didática de dentro de uma matéria.
     Fora: ícones, logos, avatares, decoração, atlas (tem interação
     própria) e a imagem que já está dentro de um visor. */
  function ehDidatica(img) {
    if (!img || img.tagName !== 'IMG') return false;
    if (!img.closest(TABS_SEL)) return false;                       // home/loja/topbar fora
    if (img.closest('.rmatlas, .rm-lb, .rmfc-overlay, .rm-menu, .rm-tools, .rm-tools-r')) return false;
    if (img.classList.contains('rmatlas-base') || img.classList.contains('rmatlas-zoomimg')) return false;
    if (img.classList.contains('hp-lb-img')) return false;          // já é a cópia ampliada
    /* nunca roubar o clique de um widget interativo: flashcard vira,
       alternativa de quiz corrige, botão/link navega (§49/§52) */
    if (img.closest('.flashcard, .fc-grid, .fc-front, .fc-back, .rmfc-launch')) return false;
    if (img.closest('[data-option], .quiz-opt, .reveal-btn, .tf-buttons, button, a')) return false;
    var clic = img.closest('[onclick]');
    if (clic && !img.closest('label.hp-zoom, .hp-zoom')) return false;
    var w = img.naturalWidth || img.width || 0;
    var h = img.naturalHeight || img.height || 0;
    if (w && w < 320 && h && h < 320) return false;                 // ícones e selos
    return true;
  }

  function legenda(img) {
    var f = img.closest('figure');
    var cap = f && f.querySelector('figcaption');
    var t = cap ? normalizar(cap.textContent) : (img.getAttribute('alt') || '');
    return t.slice(0, 180);
  }

  function montarLB() {
    if (lb) return lb;
    lb = document.createElement('div');
    lb.className = 'rm-lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Vista ampliada');
    lb.innerHTML =
      '<div class="rm-lb-stage"><img class="rm-lb-img" alt=""></div>' +
      '<div class="rm-lb-bar">' +
        '<button type="button" class="rm-lb-out" aria-label="Alejar">−</button>' +
        '<button type="button" class="rm-lb-in" aria-label="Acercar">+</button>' +
        '<span class="rm-lb-cap"></span>' +
        '<button type="button" class="rm-lb-x" aria-label="Cerrar">✕</button>' +
      '</div>' +
      '<div class="rm-lb-hint"></div>';
    document.body.appendChild(lb);

    lb.querySelector('.rm-lb-x').addEventListener('click', fecharLB);
    lb.querySelector('.rm-lb-in').addEventListener('click', function () { zoomPasso(1.4); });
    lb.querySelector('.rm-lb-out').addEventListener('click', function () { zoomPasso(1 / 1.4); });
    lb.addEventListener('click', function (e) { if (e.target === lb) fecharLB(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('on')) return;
      if (e.key === 'Escape') { e.preventDefault(); fecharLB(); }
    });
    ligarGestos();
    return lb;
  }

  function aplicarT() {
    var im = lb.querySelector('.rm-lb-img');
    im.style.transform = 'translate(' + lbState.x + 'px,' + lbState.y + 'px) scale(' + lbState.s + ')';
  }

  function limites() {
    var st = lb.querySelector('.rm-lb-stage').getBoundingClientRect();
    var w = lbState.w * lbState.s, h = lbState.h * lbState.s;
    var maxX = Math.max(0, (w - st.width) / 2), maxY = Math.max(0, (h - st.height) / 2);
    var cx = (st.width - w) / 2, cy = (st.height - h) / 2;
    lbState.x = Math.min(cx + maxX, Math.max(cx - maxX, lbState.x));
    lbState.y = Math.min(cy + maxY, Math.max(cy - maxY, lbState.y));
  }

  function zoomPasso(f, px, py) {
    var st = lb.querySelector('.rm-lb-stage').getBoundingClientRect();
    var cx = px == null ? st.width / 2 : px, cy = py == null ? st.height / 2 : py;
    var novo = Math.max(lbState.base, Math.min(lbState.base * 8, lbState.s * f));
    var k = novo / lbState.s;
    lbState.x = cx - k * (cx - lbState.x);
    lbState.y = cy - k * (cy - lbState.y);
    lbState.s = novo;
    limites(); aplicarT();
  }

  function ligarGestos() {
    var stage = lb.querySelector('.rm-lb-stage');
    var pts = new Map(), d0 = 0, s0 = 1, mid = null, arrastando = false, last = null, tLast = 0;

    stage.addEventListener('pointerdown', function (e) {
      stage.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 1) {
        arrastando = true; last = { x: e.clientX, y: e.clientY };
        var agora = Date.now();
        if (agora - tLast < 300) {                      // duplo toque / duplo clique
          var r = stage.getBoundingClientRect();
          zoomPasso(lbState.s > lbState.base * 1.2 ? lbState.base / lbState.s : 2.2,
                    e.clientX - r.left, e.clientY - r.top);
        }
        tLast = agora;
      } else if (pts.size === 2) {
        arrastando = false;
        var a = Array.from(pts.values());
        d0 = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1;
        s0 = lbState.s;
        var r2 = stage.getBoundingClientRect();
        mid = { x: (a[0].x + a[1].x) / 2 - r2.left, y: (a[0].y + a[1].y) / 2 - r2.top };
      }
    });

    stage.addEventListener('pointermove', function (e) {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) {
        var a = Array.from(pts.values());
        var d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1;
        var novo = Math.max(lbState.base, Math.min(lbState.base * 8, s0 * (d / d0)));
        var k = novo / lbState.s;
        lbState.x = mid.x - k * (mid.x - lbState.x);
        lbState.y = mid.y - k * (mid.y - lbState.y);
        lbState.s = novo;
        limites(); aplicarT();
      } else if (arrastando && last) {
        lbState.x += e.clientX - last.x;
        lbState.y += e.clientY - last.y;
        last = { x: e.clientX, y: e.clientY };
        limites(); aplicarT();
      }
    });

    function up(e) {
      pts.delete(e.pointerId);
      if (pts.size < 2) { d0 = 0; mid = null; }
      if (pts.size === 0) { arrastando = false; last = null; }
    }
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);

    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      var r = stage.getBoundingClientRect();
      zoomPasso(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
  }

  var scrollSalvo = 0;

  function abrirLB(img) {
    montarLB();
    var im = lb.querySelector('.rm-lb-img');
    var cap = legenda(img);
    lb.querySelector('.rm-lb-cap').textContent = cap;
    im.alt = img.getAttribute('alt') || '';
    lb.querySelector('.rm-lb-hint').textContent =
      ('ontouchstart' in window) ? 'Pellizcá para acercar · arrastrá para mover' : 'Rueda o + / − para acercar · arrastrá para mover · ESC cierra';

    scrollSalvo = window.scrollY || window.pageYOffset || 0;
    document.body.classList.add('rm-lb-open');
    lb.classList.add('on');

    im.onload = function () {
      var st = lb.querySelector('.rm-lb-stage').getBoundingClientRect();
      var w = im.naturalWidth || img.naturalWidth || st.width;
      var h = im.naturalHeight || img.naturalHeight || st.height;
      var base = Math.min(st.width / w, st.height / h);          // «contain», sem deformar (§35)
      im.style.width = w + 'px'; im.style.height = h + 'px';
      lbState = { s: base, base: base, w: w, h: h,
                  x: (st.width - w * base) / 2, y: (st.height - h * base) / 2 };
      aplicarT();
    };
    /* usa sempre o arquivo original, na melhor resolução existente (§35) */
    im.src = img.currentSrc || img.src;
    if (im.complete && im.naturalWidth) im.onload();
    lb.querySelector('.rm-lb-x').focus();
  }

  function fecharLB() {
    if (!lb) return;
    lb.classList.remove('on');
    document.body.classList.remove('rm-lb-open');
    window.scrollTo({ top: scrollSalvo, behavior: 'auto' });     // volta ao ponto exato (§36)
  }

  function ligarZoom() {
    document.addEventListener('click', function (e) {
      /* a borracha só intercepta o clique numa marcação; tocar numa
         figura continua a ampliar, mesmo com a ferramenta ligada */
      if (e.target && e.target.closest && e.target.closest('.rm-hl')) return;
      var img = e.target && e.target.closest && e.target.closest('img');
      if (!img || !ehDidatica(img)) return;
      /* a lightbox antiga de histología práctica é um <label> com
         checkbox: impedir o toggle evita dois visores concorrentes */
      var lbl = img.closest('label.hp-zoom, .hp-zoom');
      if (lbl) e.preventDefault();
      e.stopPropagation();
      abrirLB(img);
    }, true);
  }

  function marcarZoomaveis(tabEl) {
    tabEl.querySelectorAll('img').forEach(function (img) {
      if (ehDidatica(img)) img.classList.add('rm-zoomable');
    });
  }

  /* ---------------------------------------------------------------- */
  /* 10 · arranque                                                      */
  /* ---------------------------------------------------------------- */

  var ganchosAba = [];

  function prepararAba(tabEl) {
    if (!tabEl || !tabEl.id || tabEl.id.indexOf('tab-') !== 0) return;
    montarBarra(tabEl);
    marcarZoomaveis(tabEl);
    sincronizarAba(tabEl);
    if (tabEl.classList.contains('active')) observarProgresso(tabEl);
    for (var i = 0; i < ganchosAba.length; i++) {
      try { ganchosAba[i](tabEl); } catch (e) { console.warn('[rm-tools] gancho', e); }
    }
  }

  function prepararTodas() {
    document.querySelectorAll(TABS_SEL).forEach(prepararAba);
    medirBarra();
  }

  function iniciar() {
    injectCSS();
    ligarEscutas();
    ligarZoom();

    /* envolve enhanceAll: toda matéria nova passa por aqui (§22) */
    if (window.RepassoMed && RepassoMed.enhanceAll) {
      var orig = RepassoMed.enhanceAll;
      RepassoMed.enhanceAll = function () {
        var r = orig.apply(this, arguments);
        try { prepararTodas(); } catch (e) { console.warn('[rm-tools]', e); }
        return r;
      };
    }

    /* troca de aba: reobserva o progresso e garante a barra */
    if (typeof window.switchTab === 'function') {
      var st = window.switchTab;
      window.switchTab = function (tab) {
        var r = st.apply(this, arguments);
        try {
          var el = document.getElementById('tab-' + tab);
          if (el) { prepararAba(el); observarProgresso(el); }
          medirBarra();
        } catch (e) {}
        return r;
      };
    }

    prepararTodas();

    /* o card de retomada só entra depois de o aluno fechar o recado (§27).
       Espera até 3 min; passado isso desiste em silêncio, para nunca
       ficar um temporizador vivo para sempre. */
    var esperou = 0;
    setTimeout(function tentar() {
      if (avisoAberto()) {
        esperou += 1200;
        if (esperou > 180000) return;
        setTimeout(tentar, 1200);
        return;
      }
      ofrecerRetomar();
    }, 2500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();

  window.RMTools = {
    estado: estado,
    prepararTodas: prepararTodas,
    abrirLB: abrirLB,
    ehDidatica: ehDidatica,
    indexar: indexar,
    escolher: escolher,

    /* --- superfície usada pela V2 (assets/rm-tools-v2.js) ---------------
       Expor é deliberado: a V2 EVOLUI este motor, não o reimplementa. A
       ancoragem por TextQuoteSelector, o pintar/despintar e o acesso ao
       Supabase continuam a viver aqui, num sítio só. */
    sb: sb,
    userId: userId,
    toast: toast,
    abaAtiva: abaAtiva,
    slugDoTab: slugDoTab,
    blocoDe: blocoDe,
    normalizar: normalizar,
    ocorrencias: ocorrencias,
    rangeDe: rangeDe,
    /* resolvedor em níveis (exacto → tolerante → glossário). Usado por
       `aplicarHighlights` aqui mesmo e pelo `repintar` da V2 (undo de
       apagar uma marcação) — ver assets/rm-tools-v2.js. */
    resolverAncora: resolverAncora,
    projectarSolto: projectarSolto,
    faixaNoIndice: faixaNoIndice,
    pintar: pintar,
    despintar: despintar,
    marcarSelecao: marcarSelecao,
    marcarRange: marcarRange,
    dentroDoSkip: dentroDoSkip,
    apagarHighlight: apagar,
    carregarHighlights: carregarHighlights,
    /* exposto para teste real (QA) e para a V2, que pode querer o mesmo
       caminho de revisão em algum fluxo próprio no futuro — ver
       atualizarBadgePendentes() e `blocosPerdidos` no retorno. */
    aplicarHighlights: aplicarHighlights,
    atualizarBadgePendentes: atualizarBadgePendentes,
    adicionarPendente: adicionarPendente,
    medirBarra: medirBarra,
    fecharLB: fecharLB,
    /* a classe de aberto é 'on' (ver abrirLB/fecharLB); aceita-se também
       'rm-lb-open' para o caso de o nome voltar a mudar */
    lbAberto: function () {
      return !!(lb && (lb.classList.contains('on') || lb.classList.contains('rm-lb-open')));
    },
    onAbaPronta: function (fn) { if (typeof fn === 'function') ganchosAba.push(fn); }
  };
})();
