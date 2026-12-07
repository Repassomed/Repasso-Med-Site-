/* =====================================================================
   REPASSO MED · app-core.js  (v2)
   (1) Interações: abas, revelar resposta, MCQ clicável, V/F
   (2) Camada de padronização NÃO-DESTRUTIVA:
       - normaliza TODA questão de múltipla escolha (com alternativas)
         para o formato clicável (certo/errado + explicação)
       - padroniza etiquetas OFICIAL (de prova) × VARIANTE (derivada)
       - blocos com cabeçalho numerado + índice lateral
       - vídeos com destaque (mantidos colapsáveis, junto ao conteúdo)
       - marca a "Revisão Geral" reaproveitando o banco final já existente
   ===================================================================== */

/* ============================ (1) INTERAÇÕES ============================ */
function switchTab(tab) {
  document.querySelectorAll('.main-tab').forEach(function(t){ t.classList.toggle('active', t.dataset.tab === tab); });
  document.querySelectorAll('.tab-content').forEach(function(c){ c.classList.toggle('active', c.id === 'tab-' + tab); });
  document.body.dataset.tab = tab;
  window.scrollTo({top: 0, behavior: 'smooth'});
}

function toggleAnswer(btn) {
  var answer = btn.nextElementSibling;
  var isShown = answer.classList.toggle('show');
  btn.classList.toggle('shown');
  btn.textContent = isShown ? 'Ocultar respuesta' : 'Ver respuesta';
}

function _revealAnswer(item){
  var answer = item.querySelector('.answer');
  if (!answer) return;
  setTimeout(function(){
    answer.classList.add('show');
    var rect = answer.getBoundingClientRect();
    if (rect.bottom > window.innerHeight) answer.scrollIntoView({behavior:'smooth', block:'nearest'});
  }, 650);
}

function checkAnswer(optEl) {
  var item = optEl.closest('.quiz-item');
  if (!item || item.classList.contains('answered')) return;
  item.classList.add('answered');
  var correct = (item.dataset.correct || '').toLowerCase();
  var chosen = (optEl.dataset.option || '').toLowerCase();
  var isCorrect = chosen === correct;
  item.querySelectorAll('.interactive-options li').forEach(function(li){
    var lo = (li.dataset.option || '').toLowerCase();
    if (lo === correct) li.classList.add('correct');
    if (li === optEl && !isCorrect) li.classList.add('wrong');
  });
  var feedback = document.createElement('div');
  feedback.className = 'quiz-feedback ' + (isCorrect ? 'correct' : 'wrong');
  feedback.innerHTML = isCorrect
    ? '<span class="quiz-feedback-icon">✅</span><span>¡CORRECTO!</span>'
    : '<span class="quiz-feedback-icon">❌</span><span>¡INCORRECTO! La correcta era la opción ' + correct.toUpperCase() + '.</span>';
  var ul = item.querySelector('.interactive-options');
  ul.parentNode.insertBefore(feedback, ul.nextSibling);
  _revealAnswer(item);
}

/* Qual das duas opções o botão representa. A convenção do site é
   `data-tf="V"` / `data-tf="F"`, mas Guaraní escreveu os 108 botões sem
   esse atributo. Sem ele, `dataset.tf === 'V'` é sempre falso, e carregar
   em «Verdadero» era pontuado como se tivesse escolhido «Falso» — as 54
   perguntas de V/F da matéria davam INCORRECTO à resposta certa. Quando
   o atributo falta, lê-se o rótulo do próprio botão. */
function _tfEsVerdadero(b){
  if (b.dataset && b.dataset.tf) return b.dataset.tf.toUpperCase() === 'V';
  return /^\s*v/i.test(b.textContent || '');
}

function checkTF(btn, expected) {
  var item = btn.closest('.quiz-item');
  if (!item || item.classList.contains('answered')) return;
  item.classList.add('answered');
  var chosen = _tfEsVerdadero(btn);
  var isCorrect = chosen === expected;
  item.querySelectorAll('.tf-btn').forEach(function(b){
    b.disabled = true;
    if (_tfEsVerdadero(b) === expected) b.classList.add('correct');
    if (b === btn && !isCorrect) b.classList.add('wrong');
  });
  var feedback = document.createElement('div');
  feedback.className = 'quiz-feedback ' + (isCorrect ? 'correct' : 'wrong');
  feedback.innerHTML = isCorrect
    ? '<span class="quiz-feedback-icon">✅</span><span>¡CORRECTO! Es ' + (expected ? 'VERDADERO' : 'FALSO') + '.</span>'
    : '<span class="quiz-feedback-icon">❌</span><span>¡INCORRECTO! Lo correcto es ' + (expected ? 'VERDADERO' : 'FALSO') + '.</span>';
  var tfBtns = item.querySelector('.tf-buttons');
  tfBtns.parentNode.insertBefore(feedback, tfBtns.nextSibling);
  _revealAnswer(item);
}

/* =================== (2) PADRONIZAÇÃO REPASSO MED =================== */
var RepassoMed = (function(){

  function pad(n){ return (n < 10 ? '0' : '') + n; }

  function leadingLetter(txt){
    var m = (txt || '').trim().match(/^([a-eA-E])\s*[\)\.\-:]/);
    return m ? m[1].toLowerCase() : null;
  }

  function normalizeOne(item){
    if (item.classList.contains('interactive') || item.dataset.correct) return;
    var ul = item.querySelector('ul.options');
    if (!ul || ul.classList.contains('interactive-options')) return;
    var ans = item.querySelector('.answer');
    if (!ans) return;

    var correct = null;
    var strongs = ans.querySelectorAll('strong');
    for (var i = 0; i < strongs.length; i++){
      var L = leadingLetter(strongs[i].textContent);
      if (L){ correct = L; break; }
    }
    if (!correct){
      var mm = ans.textContent.match(/([a-eA-E])\s*[\)\.]/);
      if (mm) correct = mm[1].toLowerCase();
    }
    if (!correct) return;

    var lis = ul.querySelectorAll(':scope > li');
    lis.forEach(function(li, idx){
      var raw = li.innerHTML.trim();
      var letter = leadingLetter(li.textContent) || String.fromCharCode(97 + idx);
      var body = raw.replace(/^\s*[a-eA-E]\s*[\)\.\-:]\s*/, '');
      li.dataset.option = letter;
      li.setAttribute('onclick', 'checkAnswer(this)');
      /* o espaço literal entre os dois spans preserva o textContent
         "A) texto" (não "A)texto") — grifos/tinta de alunos e leitores
         de tela dependem do texto renderizado, não só do espaçamento
         visual que o `gap` do flexbox já dava (#472, auditoria). */
      li.innerHTML = '<span class="opt-letter">' + letter.toUpperCase() + ')</span> <span class="opt-text">' + body + '</span>';
    });
    ul.classList.add('interactive-options');
    item.classList.add('interactive');
    item.dataset.correct = correct;

    var btn = item.querySelector('.reveal-btn');
    if (btn) btn.remove();
  }

  /* ---------------------------------------------------------------
     RESPOSTA SEM SAÍDA

     Uma questão pode ficar com a resposta inalcançável: ela tem
     <div class="answer">, mas não é de múltipla escolha (não há
     ul.options para clicar) e não tem botão para abrir. Como
     `.answer` nasce com display:none, o aluno NUNCA vê aquele texto.

     A causa não é um bug de lógica: as matérias foram escritas em duas
     convenções diferentes. Anestesiología dá botão a TODA questão;
     Neurología, Ortopedia, Toxicología e Dermatología só dão às de
     múltipla escolha — e aí as de tipo CITA, DEFINE, COMPLETÁ ou CASO
     ficam mudas. Medido no shell real: 136 respostas presas em
     Ortopedia, 68 em Toxicología, 42 em Neurología, 18 en Dermatología.

     Reescrever 25 arquivos para acrescentar um botão que o próprio
     código sabe criar seria caro e arriscado. O botão que falta é
     criado aqui, com o mesmo markup, a mesma classe e o mesmo
     comportamento dos que já existem — e só quando faltar.
     Idempotente: roda de novo sem duplicar nada.

     As de VERDADERO/FALSO também já têm saída própria, e não pela
     mesma porta: o aluno carrega num `.tf-btn`, o `checkTF` marca
     certo/errado e chama `_revealAnswer`. Dar-lhes um botão seria
     dar-lhes um segundo caminho — e um que abre a resposta antes de
     responder, que é exactamente o que a pergunta quer evitar.
     --------------------------------------------------------------- */
  function garantirSaida(item){
    if (item.classList.contains('interactive')) return false;  // MCQ: abre ao responder
    if (item.querySelector('ul.options'))       return false;  // vai virar MCQ
    /* O V/F é verificado antes do `.reveal-btn` de propósito: Guaraní dá
       às suas 54 perguntas de V/F um «Ver respuesta» além dos dois
       botões, e é justamente esse botão que aqui se tira. */
    if (item.querySelector('.tf-buttons, .tf-btn')){
      /* Mesmo caso que `normalizeOne` já resolve no MCQ: havendo saída
         própria, a porta extra abre a resposta antes de o aluno
         responder. */
      var extra = item.querySelector('.reveal-btn');
      if (extra) extra.remove();
      return false;
    }
    if (item.querySelector('.reveal-btn'))      return false;  // já tem saída
    var ans = item.querySelector('.answer');
    if (!ans || !ans.parentNode)                return false;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'reveal-btn';
    btn.textContent = 'Ver respuesta';
    /* `toggleAnswer` lê `btn.nextElementSibling`, então o botão tem de
       entrar imediatamente antes da resposta — não em qualquer lugar. */
    btn.setAttribute('onclick', 'toggleAnswer(this)');
    ans.parentNode.insertBefore(btn, ans);
    return true;
  }

  function normalizeQuizzes(scope){
    scope.querySelectorAll('.quiz-item').forEach(function(item){
      normalizeOne(item);
      garantirSaida(item);
    });
  }


  /* ---------------------------------------------------------------
     IDENTIDAD VISUAL ÚNICA (v4)
     Cada materia nació con su propio vocabulario de clases
     (ap2-postit, s2-flow, an-pill…). Acá se traduce al canónico
     rmc-* y se marca la raíz con .rm-cuaderno, que es lo que
     enciende el design system global de styles.css.
     La clase original NO se borra: si una materia tiene un ajuste
     propio, sigue existiendo; el CSS global simplemente gana por
     especificidad.
     --------------------------------------------------------------- */
  var RMC_PARTS = ['gl-close','postit','margin','detalle','biblio','scroll',
                   'photo','stub','trap','zoom','arrow','bank','exam','flow',
                   'freq','hero','hint','note','pill','cap','fig','bar','gl','ico'];
  var RMC_RE = new RegExp('^[a-z0-9]{1,8}-(' + RMC_PARTS.join('|') + ')$');

  /* Sólo las materias llevan el cuaderno. #rm-home (portada) y #rm-store
     (tienda) también son .tab-content dentro de #materias-container, pero
     tienen su propio diseño: si les aplicáramos la piel, el h2 del bloque
     final oscuro pasaría a azul marino sobre azul marino (ilegible) y
     reaparecería la barra degradada bajo cada título. Las pestañas de
     materia siempre tienen id "tab-XXXX". */
  /* ---------------------------------------------------------------
     TÍTULO DA MATÉRIA
     Todas as abas passam a abrir com o nome da matéria em destaque,
     sem depender de cada arquivo trazer o seu. O nome sai do catálogo
     do index.html (window.RM_CATALOGO) pelo id da aba; se não houver
     catálogo, cai no <h1> que a matéria já tenha; se não houver nada,
     não injeta nada — nunca inventa um nome.
     --------------------------------------------------------------- */
  function nomeDaMateria(tabEl){
    var tab = (tabEl.id || '').replace(/^tab-/, '');
    try{
      var cat = window.RM_CATALOGO || [];
      for (var i = 0; i < cat.length; i++){
        if (cat[i].tab === tab) return { titulo: cat[i].title, sub: cat[i].sub || '' };
      }
    }catch(_){}
    var h1 = tabEl.querySelector('h1');
    if (h1 && h1.textContent.trim()) return { titulo: h1.textContent.trim(), sub: '' };
    return null;
  }

  function tituloMateria(tabEl){
    if (tabEl.querySelector(':scope > .rm-subject-head')) return;   // já tem
    var d = nomeDaMateria(tabEl);
    if (!d) return;
    var head = document.createElement('header');
    head.className = 'rm-subject-head';
    head.innerHTML =
      '<h1>' + esc(d.titulo) + '</h1>' +
      (d.sub ? '<p>' + esc(d.sub) + '</p>' : '');
    tabEl.insertBefore(head, tabEl.firstChild);
  }

  function adoptCuaderno(tabEl){
    if (!/^tab-/.test(tabEl.id || '')) return;
    tabEl.classList.add('rm-cuaderno');
    if (tabEl.dataset.rmSkin) return;
    tabEl.dataset.rmSkin = '1';
    tabEl.querySelectorAll('[class]').forEach(function(el){
      var add = null;
      for (var i = 0; i < el.classList.length; i++){
        var c = el.classList[i];
        if (c.indexOf('rmc-') === 0) { add = null; break; }
        var m = RMC_RE.exec(c);
        if (m) add = 'rmc-' + m[1];
      }
      if (add) el.classList.add(add);
    });
  }
  /* ---------------------------------------------------------------
     NOMENCLATURA ESTÁNDAR (v4)
     Unifica el rótulo de las preguntas en TODAS las materias, sin
     tocar el contenido: "Pregunta de examen", "⭐ CAYÓ EN EXAMEN",
     "PRUEBA REAL"… -> "Basada en preguntas de examen".
     "Variante", "🔁 EXTRA / EXAMEN"… -> "Pregunta complementaria".
     Sólo se reescribe el TEXTO DEL RÓTULO (.quiz-tag), nunca la prosa:
     "variante folicular" y demás términos médicos quedan intactos.
     --------------------------------------------------------------- */
  var TAG_BASE = 'Basada en preguntas de examen';
  var TAG_VF   = 'Verdadero o falso · basada en examen';
  var TAG_COMP = 'Pregunta complementaria';

  function isVF(tag){
    var t = (tag.textContent || '').toLowerCase();
    if (tag.classList.contains('vf')) return true;
    if (/verdadero\s*o\s*falso|\bv\s*\/\s*f\b/.test(t)) return true;
    var item = tag.closest ? tag.closest('.quiz-item') : null;
    return !!(item && item.querySelector('.tf-buttons'));
  }

  function unifyTags(scope){
    scope.querySelectorAll('.quiz-tag').forEach(function(tag){
      if (tag.dataset.rmTag) return;
      var cls = tag.className || '';
      var txt = (tag.textContent || '').toLowerCase();

      var esBase = /\b(oficial|basada|prova-real|prueba-real|examen-real)\b/.test(cls) ||
                   /cay[óo] en examen|pregunta de examen|prueba real|examen real|pregunta oficial/.test(txt);
      var esComp = /\b(variante|complementaria|extra)\b/.test(cls) ||
                   /^\s*(🔁\s*)?(variante|extra)\b/.test(txt);

      if (!esBase && !esComp) return;              // MCQ, CASO, CITE… no se tocan

      if (esBase){
        tag.classList.add('oficial');
        tag.classList.remove('variante');
        tag.textContent = isVF(tag) ? TAG_VF : TAG_BASE;
      } else {
        tag.classList.add('variante');
        tag.classList.remove('oficial');
        tag.textContent = TAG_COMP;
      }
      tag.dataset.rmTag = '1';
    });
  }

  /* Rótulos y subtítulos: mismo criterio, aplicado SÓLO a encabezados
     y bajadas cortas (nunca al cuerpo del texto). */
  var HEAD_FIXES = [
    [/⭐\s*/g, ''],
    [/🔁\s*/g, ''],
    [/banco de preguntas oficiales?/gi, 'Banco de preguntas basadas en exámenes'],
    [/preguntas oficiales?/gi, 'preguntas basadas en exámenes'],
    [/\(\s*recordadas de la evaluaci[óo]n\s*\)/gi, ''],
    [/\s*[—-]\s*recordadas de la evaluaci[óo]n/gi, ''],
    [/cay[óo] en examen/gi, 'Basada en preguntas de examen'],
    [/\b(?:las|los)?\s*pruebas? reales?(?:\s+de la c[áa]tedra)?/gi, 'exámenes de la cátedra'],
    [/\b(?:los)?\s*ex[áa]menes reales(?:\s+de la c[áa]tedra)?/gi, 'exámenes de la cátedra'],
    [/\b(?:las)?\s*preguntas reales/gi, 'preguntas basadas en exámenes'],
    [/^(\s*)variantes\b/i, '$1Preguntas complementarias'],
    [/\bvariantes\s*\(creadas a partir del an[áa]lisis\)/gi, 'Preguntas complementarias']
  ];
  function unifyHeadings(scope){
    var sel = 'h2, h3, h4, h5, .quiz-section > p, .rm-bank-sub, [class$="-bank-sub"], .section-marker';
    scope.querySelectorAll(sel).forEach(function(el){
      if (el.dataset.rmHead) return;
      el.dataset.rmHead = '1';
      var t = el.textContent || '';
      if (!t || t.length > 160) return;            // sólo rótulos cortos
      var out = t;
      HEAD_FIXES.forEach(function(f){ out = out.replace(f[0], f[1]); });
      /* ⚠️ o «·» é separador legítimo de título («Antihipertensivos I ·
         Regulación…»): colar o texto nele comia o espaço e o título ficava
         «I· Regulación». Só se cola em vírgula e ponto; o «·» é
         normalizado para ficar sempre com um espaço de cada lado. */
      out = out.replace(/\s{2,}/g, ' ')
               .replace(/\s+([,.])/g, '$1')
               .replace(/\s*·\s*/g, ' · ')
               .replace(/^[\s·,.]+/, '')
               .trim();
      if (out !== t && el.children.length === 0) el.textContent = out;
    });
  }

  function kickerFromBlock(block){
    var m = block.querySelector('.section-marker-num');
    if (m){ var t = m.textContent.replace(/^[\s—–-]+/, '').trim(); if (t) return t.replace(/BLOCO/gi,'BLOQUE').replace(/UNIDADE/gi,'UNIDAD'); }
    return 'Tema';
  }
  function decorateBlock(block, chip){
    if (block.dataset.rmBlock) return;
    block.dataset.rmBlock = '1';
    var h2 = block.querySelector('h2');
    if (!h2) return;
    var head = document.createElement('div');
    head.className = 'rm-block-head';
    head.innerHTML = '<span class="rm-block-num">' + chip + '</span>' +
                     '<span class="rm-block-kicker">' + kickerFromBlock(block) + '</span>';
    h2.parentNode.insertBefore(head, h2);
  }

  function enhanceVideos(scope){
    scope.querySelectorAll('details.video-collapsible').forEach(function(d){
      var n = d.querySelectorAll('iframe').length;
      if (!n) return;
      var sum = d.querySelector('summary');
      if (sum && sum.dataset.rmV !== '1'){
        sum.dataset.rmV = '1';
        var extra = sum.textContent.trim().replace(/^▶️?\s*/, '');
        sum.innerHTML = '🎥 Videos de Apoyo · ' + n + (n > 1 ? ' videos' : ' video') +
                        (extra ? ' — ' + extra : '');
      }
    });
  }

  /* Emoji em qualquer faixa — inclusive as recentes, que viram quadrado
     vazio em aparelhos antigos. Some do índice; o <h2> do bloco fica como
     está, para não mexer no conteúdo das matérias. */
  var RE_EMOJI = /[\u203C-\u3299\uD83C\uD83D\uD83E][\uDC00-\uDFFF]?|[\u2190-\u21FF\u2300-\u27BF\uFE0F\u20E3]/g;

  var TOC_ICONS = {
    banco:  '<path d="M4 6h11M4 12h11M4 18h7"/><path d="M18.5 15.5 20 17l3-3.5"/>',
    mazo:   '<rect x="3.2" y="6.5" width="12.5" height="14" rx="2"/><path d="M7 3.5h11a2 2 0 0 1 2 2v11"/><path d="M6.6 11h5.7M6.6 15h3.6"/>',
    libro:  '<path d="M3.6 4.4h5.9a3 3 0 0 1 2.5 1.3 3 3 0 0 1 2.5-1.3h5.9v14.1h-5.9a3 3 0 0 0-2.5 1.3 3 3 0 0 0-2.5-1.3H3.6z"/><path d="M12 5.7v14.1"/>',
    lamina: '<rect x="6.2" y="2.8" width="11.6" height="18.4" rx="1.8"/><circle cx="12" cy="8.4" r="2.7"/><path d="M8.8 14.2h6.4M8.8 17.2h4"/>',
    diana:  '<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.2"/>',
    brujula:'<circle cx="12" cy="12" r="8.6"/><path d="M15.2 8.8l-1.9 4.5-4.5 1.9 1.9-4.5z"/>',
    video:  '<rect x="2.6" y="6" width="13" height="12" rx="2.4"/><path d="M15.6 11l5.8-3.2v8.4L15.6 13z"/>',
    buzon:  '<path d="M3 8.6 12 3l9 5.6v9.8a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 18.4z"/><path d="M3 8.8 12 14.4l9-5.6"/>'
  };
  /* Qual seção é qual: pelo id (a regra do padrão) e, em segundo lugar,
     por palavra do título. Bloco comum não entra aqui — leva o número. */
  function tocIcon(id, label){
    var s = (id + ' ' + label).toLowerCase();
    if (/^(banco|prova|simulado|revisao|cuestionario|examen)/.test(id) ||
        /banco de preguntas|banco general|simulacro/.test(s))      return TOC_ICONS.banco;
    if (/flashcard|mazo|tarjeta|ruleta/.test(s))                   return TOC_ICONS.mazo;
    if (/bibliograf|fuentes|nota sobre|imgnote/.test(s))           return TOC_ICONS.libro;
    if (/atlas|l[áa]mina|pr[áa]ctic/.test(s))                      return TOC_ICONS.lamina;
    if (/portada|c[óo]mo estudiar|presentaci[óo]n|bienvenid/.test(s)) return TOC_ICONS.brujula;
    if (/video/.test(s))                                           return TOC_ICONS.video;
    if (/repaso general|lo que m[áa]s cae/.test(s))                return TOC_ICONS.diana;
    return null;
  }
  function svgIcon(d){
    return '<svg class="rm-menu-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' +
           'fill="none" stroke="currentColor" stroke-width="1.8" ' +
           'stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  }
  function esc(t){
    return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  /* Subtítulos de um bloco: os <h3> que ele já tem.
     O id é criado só quando falta — nunca sobrescrevemos um id existente,
     porque links antigos e o mapeamento do admin dependem dele. */
  /* Todo bloco termina com «Preguntas» e «Flashcards». Marcá-los com cor
     própria deixa claro, sem ler, onde acaba a teoria e começa o treino. */
  function tipoSub(t){
    if (/pregunta|quest|banco|examen|quiz/i.test(t)) return 'quiz';
    if (/flashcard|mazo|tarjeta|ruleta/i.test(t))    return 'fc';
    return '';
  }

  /* Cabeçalhos que se repetem em TODO bloco e não ajudam a localizar
     nada — só poluem o índice. Ficam no conteúdo; saem só da lista. */
  var SUB_FORA = /organizaci[óo]n\s*[—·\-]\s*c[óo]mo|c[óo]mo lo eval[úu]a la c[áa]tedra|^c[óo]mo estudiar|^resumen explicado|^desde cero$/i;

  /* ⚠️ a classe chama-se rm-idx-sub, não rm-sub: Medicina Legal tem
     <text class="rm-sub"> dentro dos SVG dela e os dois se misturavam
     em qualquer busca por classe. */
  function subtitulos(bloco){
    var hs = Array.prototype.slice.call(bloco.querySelectorAll('h3'));
    var out = [];
    hs.forEach(function(h, i){
      var t = h.textContent.replace(RE_EMOJI, '').replace(/\s+/g, ' ').trim();
      if (!t || t.length > 90) return;               // rótulo longo demais não é subtítulo
      if (SUB_FORA.test(t)) return;                  // cabeçalho repetido: fora do índice
      if (!h.id) h.id = bloco.id + '-s' + (i + 1);
      /* marca só os que viram item do índice — é esse conjunto que ganha
         destaque de subtítulo na página, sem afetar h3 de card ou de
         caixa de questões */
      var tp = tipoSub(t);
      h.classList.add('rm-h3');
      if (tp) h.classList.add('rm-h3-' + tp);
      out.push({ id: h.id, txt: t, tipo: tp });
    });
    return out;
  }

  /* Aula dividida em várias <section> (Anestesiología, e depois Neurología
     e Dermatología, #829): só a 1ª parte tem <h2> e vira item do índice;
     as seguintes declaram `data-rm-parte="<id do bloco>"` e não têm <h2>.
     Os subtítulos dessas partes entram no MESMO item do índice, na ordem
     do documento. Opt-in explícito: seção sem o atributo segue como antes
     (portadas e outras seções sem <h2> não são afetadas). Os ids dos h3
     das partes usam o id da própria parte — nada de id repetido, e as
     âncoras de grifos/notas (`idDaSeção>índice`) não mudam. */
  function subtitulosDoBloco(bloco){
    var out = subtitulos(bloco);
    var tab = bloco.parentNode;
    if (!tab || !bloco.id) return out;
    Array.prototype.forEach.call(tab.querySelectorAll(':scope > section[data-rm-parte]'), function(p){
      if (p.getAttribute('data-rm-parte') !== bloco.id || p.querySelector('h2')) return;
      out = out.concat(subtitulos(p));
    });
    return out;
  }

  /* Número de cada seção — o MESMO no selo do bloco e no índice:
     1) o que o próprio bloco declara no marcador («BLOQUE 07», «TEMA 03»);
     2) seção especial (portada, banco, flashcards…) → o ícone dela;
     3) matéria que não numera nenhum bloco → a ordem (01, 02…); matéria
        que numera, mas não esta seção → «•» (sem inventar número).
     Antes o selo contava pela posição (a portada empurrava tudo: «02» ao
     lado de «BLOQUE 01») e o índice pela posição sem as especiais. */
  function chipsDosBlocos(blocks){
    var decl = blocks.map(function(b){
      var m = /\b(?:BLOQUE|TEMA)\s*0*(\d+)/i.exec(kickerFromBlock(b));
      return m ? Number(m[1]) : null;
    });
    var numera = decl.some(function(d){ return d !== null; }), n = 0;
    return blocks.map(function(b, i){
      if (decl[i] !== null) return { chip: pad(decl[i]), ico: null };
      var h2  = b.querySelector('h2');
      var ico = tocIcon(b.id, h2 ? h2.textContent.replace(RE_EMOJI, '').replace(/\s+/g, ' ').trim() : '');
      if (ico) return { chip: svgIcon(ico), ico: ico };
      return { chip: numera ? '•' : pad(++n), ico: null };
    });
  }

  function buildTOC(blocks, chips){
    var nav = document.createElement('nav');
    nav.className = 'rm-menu';
    var items = '';
    blocks.forEach(function(b, i){
      var h2 = b.querySelector('h2');
      if (!h2 || !b.id) return;
      var label = h2.textContent.replace(RE_EMOJI, '').replace(/\s+/g, ' ').trim();
      var ico   = chips[i].ico;
      var chip  = chips[i].chip;
      var sub   = kickerFromBlock(b).replace(RE_EMOJI, '').trim();
      var subs  = subtitulosDoBloco(b);

      var linha =
        '<a href="#' + b.id + '" data-target="' + b.id + '"' +
          (ico ? ' class="is-especial"' : '') +
          (subs.length ? ' data-subs="1" aria-expanded="false"' : '') + '>' +
          '<span class="rm-menu-num">' + chip + '</span>' +
          '<span class="rm-menu-tx"><b>' + esc(label) + '</b>' +
            (sub && sub !== 'Tema' ? '<small>' + esc(sub) + '</small>' : '') +
          '</span>' +
          (subs.length
            ? '<span class="rm-menu-caret" aria-hidden="true">▾</span>'
            : '<span class="rm-menu-go" aria-hidden="true">→</span>') +
        '</a>';

      var lista = '';
      if (subs.length){
        lista = '<div class="rm-menu-subs" hidden>' +
          '<a href="#' + b.id + '" data-target="' + b.id + '" class="rm-idx-sub is-top">' +
            '<i></i><span>Comienzo del bloque</span></a>' +
          subs.map(function(x){
            return '<a href="#' + x.id + '" data-target="' + x.id + '"' +
                   ' class="rm-idx-sub' + (x.tipo ? ' is-' + x.tipo : '') + '">' +
                   '<i></i><span>' + esc(x.txt) + '</span></a>';
          }).join('') +
        '</div>';
      }

      items += '<div class="rm-menu-item">' + linha + lista + '</div>';
    });
    nav.innerHTML =
      /* Só «Índice» no botão. «Índice de la materia» ocupava quase o dobro
         da largura sobre a leitura o tempo todo; o rótulo inteiro segue
         no aria-label, no title e no cabeçalho do próprio painel. */
      '<button class="rm-menu-btn" type="button" title="Índice de la materia" ' +
        'aria-label="Abrir el índice de la materia" aria-expanded="false">' +
        '<span class="rm-menu-bars"><i></i><i></i><i></i></span>' +
        '<span class="rm-menu-btn-text">Índice</span>' +
      '</button>' +
      '<div class="rm-menu-panel" role="menu">' +
        '<div class="rm-menu-head"><b>Índice de la materia</b>' +
          '<span>' + blocks.length + (blocks.length === 1 ? ' sección' : ' secciones') + '</span></div>' +
        '<div class="rm-menu-list">' + items + '</div>' +
      '</div>';
    return nav;
  }

  function markRevisao(scope){
    var sections = Array.prototype.slice.call(scope.querySelectorAll(':scope > section'));
    var isBank = function(s){
      if (!s.id) return false;
      if (/^(prova|simulado|revisao|cuestionario|banco)/i.test(s.id)) return true;
      var h2 = s.querySelector('h2');
      return h2 && /banco de quest|prova oficial|avalia|revis|simulado/i.test(h2.textContent);
    };
    var banks = sections.filter(isBank);
    if (!banks.length) return;

    var first = banks[0];
    var total = scope.querySelectorAll('.quiz-item').length;
    var oficial = scope.querySelectorAll('.quiz-tag.oficial, .quiz-tag.prova-real').length;
    var variante = scope.querySelectorAll('.quiz-tag.variante').length;

    var banner = document.createElement('div');
    banner.className = 'rm-revisao-banner';
    banner.id = 'revisao-geral';
    banner.innerHTML =
      '<div class="rm-revisao-kicker">🎯 Modo examen</div>' +
      '<h2>Repaso General · Simulacro</h2>' +
      '<p>Todas las preguntas de la asignatura reunidas para repaso activo. Hacé clic en las alternativas para corregir al instante.</p>' +
      '<div class="rm-revisao-stats">' +
        '<div class="rm-stat"><b>' + total + '</b><span>Preguntas</span></div>' +
        (oficial ? '<div class="rm-stat"><b>' + oficial + '</b><span>De examen</span></div>' : '') +
        (variante ? '<div class="rm-stat"><b>' + variante + '</b><span>Variantes</span></div>' : '') +
      '</div>';
    first.parentNode.insertBefore(banner, first);
    banks.forEach(function(b){ b.classList.add('rm-bank'); });
  }

  /* =================================================================
     CAIXA DE SUGESTÕES
     Card no rodapé do índice. Abre uma gaveta: à direita no desktop e
     no tablet, subindo de baixo no celular. A página continua atrás,
     sem escurecer nada — o aluno fecha e volta ao ponto onde estava.

     Envia para a tabela `feedback` do Supabase usando o cliente que o
     index.html já criou (window.RM_SB). Se a tabela ainda não existir
     ou o aluno não estiver logado, o painel diz o que houve em vez de
     falhar em silêncio.
     ================================================================= */
  var sugBox = null, sugTab = null;

  /* Atalho fixo na lateral esquerda, no topo da coluna de controles.
     É só o envelope: o texto permanente «Caja de sugerencias» roubava
     largura da leitura em toda matéria, e o acesso principal agora vive
     no cabeçalho, ao lado da Loja. Aqui fica o atalho discreto, para
     quem já está lendo e não quer subir até o topo.

     O rótulo não some — vai para `aria-label` e `title`, que é onde o
     leitor de tela e o tooltip o procuram.

     Um por matéria, criado junto com o índice, e ABERTO ANTES dele na
     ordem visual: envelope → volver arriba → índice. */
  function cardSugestoes(tabEl, nav){
    if (tabEl.querySelector(':scope > .rm-sug-fab')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'rm-sug-fab';
    b.setAttribute('aria-label', 'Abrir la caja de sugerencias');
    b.setAttribute('title', 'Caja de sugerencias');
    b.innerHTML = '<span class="ic">' + svgIcon(TOC_ICONS.buzon) + '</span>';
    b.addEventListener('click', function(){ abrirSugestoes(tabEl); });
    if (nav && nav.parentNode) nav.parentNode.insertBefore(b, nav);
    else tabEl.insertBefore(b, tabEl.firstChild);
    /* o envelope nasce depois da contagem de mensagens; repinta o número */
    pintarBadges(msgEstado.total);
  }

  function sbCliente(){
    return (typeof window !== 'undefined' && (window.RM_SB || window._sb)) || null;
  }

  function montarSugestoes(){
    if (sugBox) return sugBox;
    sugBox = document.createElement('div');
    sugBox.id = 'rm-sug';
    sugBox.setAttribute('role', 'dialog');
    sugBox.setAttribute('aria-label', 'Caja de sugerencias');
    sugBox.innerHTML =
      '<div class="rm-sug-head">' +
        '<b>Tu opinión es muy importante<br>para nuestra mejora</b>' +
        '<button type="button" class="rm-sug-x" aria-label="Cerrar">✕</button>' +
      '</div>' +
      '<div class="rm-sug-tabs" role="tablist">' +
        '<button type="button" class="rm-sug-tab on" role="tab" ' +
          'aria-selected="true" data-modo="sugerencia">Sugerencia</button>' +
        '<button type="button" class="rm-sug-tab" role="tab" ' +
          'aria-selected="false" data-modo="aporte">Aportar material</button>' +
        '<button type="button" class="rm-sug-tab" role="tab" ' +
          'aria-selected="false" data-modo="mensajes">Mis mensajes</button>' +
      '</div>' +
      '<div class="rm-sug-body" data-modo="sugerencia">' +
        '<p class="rm-sug-hint">Contanos qué te ayudó, qué falta o qué se puede mejorar. ' +
          'Leemos todos los mensajes.</p>' +
        '<textarea class="rm-sug-tx" rows="7" maxlength="4000" ' +
          'placeholder="Escribí acá tu sugerencia..."></textarea>' +
        '<div class="rm-sug-foot">' +
          '<span class="rm-sug-msg" role="status"></span>' +
          '<button type="button" class="rm-sug-send">Enviar</button>' +
        '</div>' +
      '</div>' +
      formularioAporte() +
      /* terceira metade: o que a equipe respondeu. Fica no MESMO painel
         porque é a mesma conversa — abrir outra gaveta para ler a
         resposta da sugestão que se acabou de mandar seria absurdo. */
      '<div class="rm-sug-body" data-modo="mensajes" hidden>' +
        '<p class="rm-sug-hint">Acá aparecen las respuestas del equipo a lo que nos mandaste. ' +
          'Podés seguir la conversación sin salir de la materia.</p>' +
        '<div class="rm-msg-list"></div>' +
      '</div>';
    document.body.appendChild(sugBox);

    sugBox.querySelector('.rm-sug-x').addEventListener('click', fecharSugestoes);
    sugBox.querySelector('.rm-sug-send').addEventListener('click', enviarSugestao);
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && sugBox.classList.contains('on')) fecharSugestoes();
    });

    var abas = sugBox.querySelectorAll('.rm-sug-tab');
    for (var i = 0; i < abas.length; i++){
      abas[i].addEventListener('click', function(){ trocarModo(this.dataset.modo); });
    }
    ligarAporte(sugBox);
    return sugBox;
  }

  /* Troca entre «Sugerencia» e «Aportar material». As duas metades
     existem no mesmo painel de propósito: o aluno que abriu para
     reclamar de uma figura pode mandar a figura boa sem fechar nada. */
  function trocarModo(modo){
    if (!sugBox) return;
    var abas = sugBox.querySelectorAll('.rm-sug-tab');
    for (var i = 0; i < abas.length; i++){
      var on = abas[i].dataset.modo === modo;
      abas[i].classList.toggle('on', on);
      abas[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    var corpos = sugBox.querySelectorAll('.rm-sug-body');
    for (var j = 0; j < corpos.length; j++){
      corpos[j].hidden = corpos[j].dataset.modo !== modo;
    }
    if (modo === 'aporte')   carregarMaterias();
    if (modo === 'mensajes') carregarMisMensajes();
  }

  function abrirSugestoes(tabEl, modo){
    sugTab = tabEl;
    var b = montarSugestoes();
    b.querySelector('.rm-sug-msg').textContent = '';
    b.querySelector('.rm-sug-msg').className = 'rm-sug-msg';
    b.querySelector('.rm-sug-send').disabled = false;
    b.querySelector('.rm-sug-send').textContent = 'Enviar';
    modo = modo || 'sugerencia';
    /* a gaveta é montada na primeira abertura, DEPOIS de a contagem de
       mensagens já ter rodado. Sem este repinte a aba «Mis mensajes»
       nasceria sem o número, mesmo havendo resposta por ler. */
    pintarBadges(msgEstado.total);
    trocarModo(modo);
    avisoAporte('', false);
    limparArquivos();
    var envAp = b.querySelector('.rm-ap-send');
    if (envAp){ envAp.disabled = false; envAp.textContent = '📚 Ayudá a ampliar nuestra base'; }
    b.classList.add('on');
    /* o cursor só vai para o campo de escrever quando o painel abre PARA
       escrever; abrindo em «Mis mensajes» roubaria o foco da leitura */
    if (modo === 'sugerencia'){
      setTimeout(function(){ b.querySelector('.rm-sug-tx').focus(); }, 60);
    }
  }

  function fecharSugestoes(){
    if (sugBox) sugBox.classList.remove('on');
  }

  function aviso(txt, erro){
    var m = sugBox.querySelector('.rm-sug-msg');
    m.textContent = txt;
    m.className = 'rm-sug-msg' + (erro ? ' err' : ' ok');
  }

  async function enviarSugestao(){
    var ta   = sugBox.querySelector('.rm-sug-tx');
    var btn  = sugBox.querySelector('.rm-sug-send');
    var msg  = (ta.value || '').trim();
    if (msg.length < 3){ aviso('Escribí un poquito más, por favor.', true); ta.focus(); return; }

    var sb = sbCliente();
    if (!sb){ aviso('No se pudo conectar. Recargá la página e intentá de nuevo.', true); return; }

    btn.disabled = true; btn.textContent = 'Enviando...'; aviso('', false);
    try{
      var u = await sb.auth.getUser();
      var user = u && u.data && u.data.user;
      if (!user){ aviso('Iniciá sesión para poder enviar.', true); btn.disabled = false; btn.textContent = 'Enviar'; return; }

      var nome = '';
      try{
        var p = await sb.from('profiles').select('full_name').eq('id', user.id).maybeSingle();
        nome = (p && p.data && p.data.full_name) || '';
      }catch(_){}

      var slug = '';
      try{
        var tab = (sugTab && sugTab.id || '').replace(/^tab-/, '');
        var cat = window.RM_CATALOGO || [];
        for (var i = 0; i < cat.length; i++) if (cat[i].tab === tab) { slug = cat[i].slug; break; }
      }catch(_){}

      var r = await sb.from('feedback').insert({
        user_id: user.id, nombre: nome || null, email: user.email || null,
        subject_slug: slug || null, mensaje: msg
      });
      if (r && r.error) throw r.error;

      ta.value = '';
      btn.textContent = 'Enviado ✓';
      aviso('¡Gracias! Tu mensaje llegó. Podés cerrar y seguir estudiando.', false);
    }catch(e){
      var t = (e && e.message) || '';
      aviso(/relation .*feedback|does not exist/i.test(t)
              ? 'La caja de sugerencias todavía no está habilitada.'
              : (/Demasiados/i.test(t) ? t : 'No se pudo enviar. Probá de nuevo en un momento.'), true);
      btn.disabled = false; btn.textContent = 'Enviar';
    }
  }


  /* =================================================================
     MIS MENSAJES — a volta da caixa de sugestões
     (ADMIN V2 · ETAPA B)

     Até aqui a caixa era mão-única: o aluno escrevia e o texto sumia
     dentro do painel. Agora a equipe responde, e a resposta precisa
     chegar sem atrapalhar quem está estudando.

     POR QUE NÃO EXISTE MODAL AQUI
     Um modal no meio da leitura obriga a fechar alguma coisa para
     continuar — e a pessoa estava lendo fisiopatologia, não esperando
     notificação. Então o aviso é de dois tipos, ambos ignoráveis:
       · um número vermelho no envelope e no botão do cabeçalho, que
         fica lá até ser lido;
       · um toast discreto no rodapé, uma vez por sessão, que some
         sozinho em 14 segundos e tem um ✕.
     Nada escurece a tela. Nada bloqueia o scroll.

     O QUE CONTA COMO «LIDO»
     Abrir a conversa. Só isso. Ver o número no envelope não marca
     nada, e passar o mouse também não — senão o contador zeraria sem
     ninguém ter lido. Quem grava é `mark_suggestion_read`, que toca
     apenas `read_at`, apenas das mensagens do admin, apenas dentro da
     conversa de quem chamou.

     TEXTO PURO
     Tudo que vem do banco passa por `esc()` antes de virar HTML, e o
     texto respeita quebras de linha por CSS (`white-space:pre-wrap`),
     não por marcação. Mensagem é mensagem, não documento.
     ================================================================= */
  var msgEstado = { iniciado:false, total:0, avisado:false };

  function recorte(t, n){
    t = String(t || '').replace(/\s+/g, ' ').trim();
    return t.length > n ? t.slice(0, n - 1) + '…' : t;
  }

  /* Quantas respostas do admin este aluno ainda não leu.
     Não filtra por `user_id`: o RLS já limita a leitura às linhas dele.
     `head:true` traz só a contagem — nenhuma mensagem viaja à toa. */
  function contarMensajes(){
    var sb = sbCliente();
    if (!sb) return Promise.resolve(0);
    return sb.auth.getUser().then(function(u){
      var user = u && u.data && u.data.user;
      if (!user) return 0;
      return sb.from('suggestion_messages')
        .select('id', { count:'exact', head:true })
        .eq('sender_type', 'admin')
        .is('read_at', null)
        .then(function(r){ return (r && !r.error && r.count) || 0; });
    }).catch(function(){ return 0; });
  }

  function pintarBadges(n){
    var alvos = [];
    var topo = document.getElementById('rm-sug-top');
    if (topo) alvos.push(topo);
    var fabs = document.querySelectorAll('.rm-sug-fab');
    for (var i = 0; i < fabs.length; i++) alvos.push(fabs[i]);
    if (sugBox){
      var aba = sugBox.querySelector('.rm-sug-tab[data-modo="mensajes"]');
      if (aba) alvos.push(aba);
    }
    for (var j = 0; j < alvos.length; j++){
      var el = alvos[j];
      var b  = el.querySelector('.rm-sug-badge');
      if (!n){ if (b && b.parentNode) b.parentNode.removeChild(b); continue; }
      if (!b){
        b = document.createElement('span');
        b.className = 'rm-sug-badge';
        el.appendChild(b);
      }
      b.textContent = n > 9 ? '9+' : String(n);
      b.setAttribute('aria-label', n + (n === 1 ? ' mensaje sin leer' : ' mensajes sin leer'));
    }
  }

  function refrescarBadges(){
    return contarMensajes().then(function(n){
      msgEstado.total = n;
      pintarBadges(n);
      return n;
    });
  }

  /* Toast: uma vez por sessão, sai sozinho, tem ✕, não bloqueia nada. */
  function avisarMensajes(n){
    if (msgEstado.avisado || !n) return;
    msgEstado.avisado = true;
    var t = document.createElement('div');
    t.className = 'rm-msg-toast';
    t.setAttribute('role', 'status');
    t.innerHTML =
      '<div class="tx"><b>' +
        (n === 1 ? 'Tenés una respuesta del equipo'
                 : 'Tenés ' + n + ' respuestas del equipo') +
      '</b><span>Sobre lo que nos mandaste por la caja de sugerencias.</span></div>' +
      '<button type="button" class="rm-msg-ver">Ver</button>' +
      '<button type="button" class="rm-msg-x" aria-label="Cerrar aviso">✕</button>';
    document.body.appendChild(t);
    setTimeout(function(){ t.classList.add('on'); }, 30);

    var saiu = false;
    function fechar(){
      if (saiu) return;
      saiu = true;
      t.classList.remove('on');
      setTimeout(function(){ if (t.parentNode) t.parentNode.removeChild(t); }, 280);
    }
    t.querySelector('.rm-msg-x').addEventListener('click', fechar);
    t.querySelector('.rm-msg-ver').addEventListener('click', function(){
      fechar();
      abrirCaixaSugestoes(null, 'mensajes');
    });
    setTimeout(fechar, 14000);
  }

  function iniciarMensajes(){
    if (msgEstado.iniciado) return;
    msgEstado.iniciado = true;
    contarMensajes().then(function(n){
      msgEstado.total = n;
      pintarBadges(n);
      avisarMensajes(n);
    });
  }

  function caixaMensajes(){
    return sugBox && sugBox.querySelector('.rm-sug-body[data-modo="mensajes"] .rm-msg-list');
  }

  function carregarMisMensajes(){
    var cx = caixaMensajes();
    if (!cx) return;
    var sb = sbCliente();
    if (!sb){
      cx.innerHTML = '<p class="rm-msg-vacio">No se pudo conectar. Recargá la página.</p>';
      return;
    }
    cx.innerHTML = '<p class="rm-msg-vacio">Cargando...</p>';

    sb.auth.getUser().then(function(u){
      var user = u && u.data && u.data.user;
      if (!user){
        cx.innerHTML = '<p class="rm-msg-vacio">Iniciá sesión para ver tus mensajes.</p>';
        return null;
      }
      return sb.rpc('my_suggestion_threads');
    }).then(function(r){
      if (!r) return;
      if (r.error) throw r.error;
      var hilos = r.data || [];
      if (!hilos.length){
        cx.innerHTML = '<p class="rm-msg-vacio">Todavía no mandaste ninguna sugerencia. ' +
          'Cuando mandes una, la respuesta del equipo aparece acá.</p>';
        return;
      }
      cx.innerHTML = hilos.map(function(h){
        var quando = new Date(h.created_at).toLocaleDateString('es');
        var mat    = h.subject_slug ? ' · ' + esc(h.subject_slug) : '';
        var resp   = Number(h.respuestas) || 0;
        var novas  = Number(h.sin_leer) || 0;
        return '<button type="button" class="rm-msg-hilo' + (novas ? ' nuevo' : '') +
            '" data-id="' + esc(h.suggestion_id) + '">' +
          '<span class="h1">' + esc(recorte(h.mensaje, 90)) + '</span>' +
          '<span class="h2">' + esc(quando) + mat + ' · ' +
            (resp ? (resp === 1 ? '1 mensaje' : resp + ' mensajes')
                  : 'sin respuesta todavía') + '</span>' +
          (novas ? '<span class="n">' + novas + '</span>' : '') +
        '</button>';
      }).join('');
      var bts = cx.querySelectorAll('.rm-msg-hilo');
      for (var i = 0; i < bts.length; i++){
        bts[i].addEventListener('click', function(){ abrirHilo(this.getAttribute('data-id')); });
      }
    }).catch(function(e){
      var t = (e && e.message) || '';
      cx.innerHTML = '<p class="rm-msg-vacio">' +
        (/could not find the function|does not exist|schema cache/i.test(t)
          ? 'Esta parte todavía no está habilitada.'
          : 'No se pudieron cargar tus mensajes. Probá de nuevo en un momento.') + '</p>';
    });
  }

  function abrirHilo(id){
    var cx = caixaMensajes();
    var sb = sbCliente();
    if (!cx || !sb) return;
    cx.innerHTML = '<p class="rm-msg-vacio">Cargando conversación...</p>';

    sb.from('suggestion_messages')
      .select('id,sender_type,message,created_at')
      .eq('suggestion_id', id)
      .order('created_at', { ascending:true })
      .then(function(r){
        if (r.error) throw r.error;
        var ms = r.data || [];
        cx.innerHTML =
          '<button type="button" class="rm-msg-volver">← Volver a mis mensajes</button>' +
          '<div class="rm-msg-chat">' +
            (ms.length ? ms.map(function(m){
              var meu = m.sender_type !== 'admin';
              return '<div class="rm-msg-b ' + (meu ? 'yo' : 'eq') + '">' +
                '<span class="tx">' + esc(m.message) + '</span>' +
                '<span class="w">' + (meu ? 'Vos' : 'Equipo Repasso') + ' · ' +
                  esc(new Date(m.created_at).toLocaleString('es')) + '</span></div>';
            }).join('')
            : '<p class="rm-msg-vacio">Todavía no hay respuestas en esta conversación.</p>') +
          '</div>' +
          '<div class="rm-msg-send">' +
            '<textarea class="rm-msg-tx" rows="3" maxlength="4000" ' +
              'placeholder="Escribí acá si querés agregar algo..."></textarea>' +
            '<div class="rm-msg-foot">' +
              '<span class="rm-msg-aviso" role="status"></span>' +
              '<button type="button" class="rm-msg-env">Enviar</button>' +
            '</div>' +
          '</div>';

        cx.querySelector('.rm-msg-volver').addEventListener('click', carregarMisMensajes);
        cx.querySelector('.rm-msg-env').addEventListener('click', function(){
          responderHilo(id, this);
        });
        var chat = cx.querySelector('.rm-msg-chat');
        if (chat) chat.scrollTop = chat.scrollHeight;

        /* ABRIR a conversa é o que conta como ler */
        return sb.rpc('mark_suggestion_read', { p_suggestion_id: id });
      })
      .then(function(){ refrescarBadges(); })
      .catch(function(){
        cx.innerHTML = '<p class="rm-msg-vacio">No se pudo abrir la conversación. ' +
          'Probá de nuevo en un momento.</p>';
      });
  }

  function responderHilo(id, btn){
    var corpo = sugBox && sugBox.querySelector('.rm-sug-body[data-modo="mensajes"]');
    if (!corpo) return;
    var ta = corpo.querySelector('.rm-msg-tx');
    var av = corpo.querySelector('.rm-msg-aviso');
    var txt = (ta.value || '').trim();
    av.className = 'rm-msg-aviso';
    av.textContent = '';
    if (txt.length < 2){
      av.className = 'rm-msg-aviso err';
      av.textContent = 'Escribí un poquito más, por favor.';
      ta.focus();
      return;
    }
    var sb = sbCliente();
    if (!sb) return;
    btn.disabled = true; btn.textContent = 'Enviando...';

    sb.auth.getUser().then(function(u){
      var user = u && u.data && u.data.user;
      if (!user) throw new Error('sin sesión');
      /* `sender_type` TEM de ser 'alumno': a policy do banco não aceita
         outra coisa vinda daqui, e é isso que impede alguém de se
         passar pela equipe. `user_id` é conferido pela policy e
         reescrito por um trigger com o dono real da sugestão. */
      return sb.from('suggestion_messages').insert({
        suggestion_id: id,
        user_id: user.id,
        sender_type: 'alumno',
        message: txt
      });
    }).then(function(r){
      btn.disabled = false; btn.textContent = 'Enviar';
      if (r && r.error) throw r.error;
      abrirHilo(id);
    }).catch(function(){
      btn.disabled = false; btn.textContent = 'Enviar';
      av.className = 'rm-msg-aviso err';
      av.textContent = 'No se pudo enviar. Probá de nuevo en un momento.';
    });
  }

  /* =================================================================
     APORTAR MATERIAL EXTERNO
     A segunda metade do mesmo painel. O aluno manda um resumo, uma
     prova antiga, a foto do quadro, o PDF da cátedra — e isso chega
     ao Drive da equipe e ao painel administrativo.

     POR QUE O ARQUIVO NÃO PASSA PELA FUNÇÃO NETLIFY
     Uma Netlify Function aceita 6 MB de payload; em base64 sobram uns
     4,4 MB de arquivo real, menos que um PDF de aula. Então os bytes
     vão DIRETO do navegador para o bucket privado `aportes` do
     Supabase Storage (o mesmo caminho que o painel já usa para os
     flyers), e a função só recebe o identificador do envio.

     ORDEM DAS OPERAÇÕES — e por que é esta
     1. sorteamos o id do envio ANTES de subir nada, porque ele é parte
        do caminho do arquivo no bucket;
     2. subimos os arquivos;
     3. gravamos a linha de metadados;
     4. pedimos o espelhamento no Drive.
     Se o passo 4 falhar, o material NÃO se perde: a linha existe, o
     painel mostra o envio como «pendiente» e o reenvio é um clique.
     ================================================================= */

  var APORTE_MAX_ARQ  = 10;
  var APORTE_MAX_BYTES = 50 * 1024 * 1024;   /* teto do bucket */
  var APORTE_MIMES = [
    'application/pdf',
    'image/jpeg','image/png','image/webp','image/gif','image/heic','image/heif',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/plain'
  ];
  /* MIME PELA EXTENSÃO, QUANDO O NAVEGADOR NÃO SABE
     `File.type` vem vazio com frequência em HEIC do iPhone e nos
     formatos do Office — depende do sistema, não do site. O bucket tem
     lista fixa de tipos e NÃO aceita `application/octet-stream`, então o
     antigo `f.type || 'application/octet-stream'` não era um fallback:
     era uma recusa garantida no upload.

     A extensão é o que sobra para inferir, e ela só pode abrir portas
     que a lista do bucket já abre — nada de executável, nada de tipo
     genérico servindo de passe-livre. Extensão desconhecida com tipo
     vazio é recusada aqui, com o motivo à vista, em vez de falhar
     depois com um erro de Storage que não explica nada. */
  var APORTE_EXT = {
    pdf:  'application/pdf',
    jpg:  'image/jpeg', jpeg: 'image/jpeg',
    png:  'image/png',  webp: 'image/webp', gif: 'image/gif',
    heic: 'image/heic', heif: 'image/heif',
    doc:  'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ppt:  'application/vnd.ms-powerpoint',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    xls:  'application/vnd.ms-excel',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    txt:  'text/plain'
  };

  /* O tipo com que o arquivo será enviado, ou '' se não der para saber.
     Um `File.type` que o bucket não aceita também cai aqui: a extensão
     desempata (um .docx que o sistema rotulou de `application/zip`, por
     exemplo), e só o que está na lista passa. */
  function tipoDoArquivo(f){
    var t = (f && f.type) || '';
    if (t && APORTE_MIMES.indexOf(t) >= 0) return t;
    var m = /\.([A-Za-z0-9]+)$/.exec((f && f.name) || '');
    var ext = m ? m[1].toLowerCase() : '';
    return APORTE_EXT[ext] || '';
  }

  var materias = null;        /* cache do catálogo, uma consulta por sessão */
  var materiasEmVoo = null;

  function formularioAporte(){
    return '' +
      '<div class="rm-sug-body rm-ap" data-modo="aporte" hidden>' +
        '<div class="rm-ap-hero">' +
          '<b>💙 Ayudanos a construir Repasso Med</b>' +
          '<p>Una pregunta que recuerdes del examen, una foto, un PDF, un material ' +
            'de la cátedra o incluso una anotación puede ayudar a cientos de estudiantes.</p>' +
          '<p class="rm-ap-hero-cta">Compartí lo que tengas, aunque esté incompleto. ' +
            'Nosotros nos encargamos del resto.</p>' +
        '</div>' +
        '<div class="rm-ap-campo">' +
          '<label for="rm-ap-sem">Semestre</label>' +
          '<select id="rm-ap-sem" class="rm-ap-sel"></select>' +
        '</div>' +
        '<div class="rm-ap-campo">' +
          '<label for="rm-ap-mat">Materia</label>' +
          '<select id="rm-ap-mat" class="rm-ap-sel"></select>' +
        '</div>' +
        '<div class="rm-ap-campo">' +
          '<label for="rm-ap-msg">Contanos qué es <span class="rm-ap-opt">(opcional)</span></label>' +
          '<textarea id="rm-ap-msg" class="rm-ap-tx" rows="3" maxlength="2000" ' +
            'placeholder="Ej.: resumen del bloque de shock, hecho con la clase del 12/08."></textarea>' +
        '</div>' +
        '<div class="rm-ap-campo">' +
          /* rótulo como <span>: o <label> de verdade é o botão abaixo,
             e dois <label> para o mesmo campo confundem o leitor de tela */
          '<span class="rm-ap-rot">Archivos <span class="rm-ap-opt">(opcional · hasta ' +
            APORTE_MAX_ARQ + ', 50 MB cada uno)</span></span>' +
          /* o seletor nativo escreve «Choose Files / No file chosen» em
             inglês, qualquer que seja o idioma da página: escondemos o
             campo e usamos um <label> nosso, em castelhano */
          '<input type="file" id="rm-ap-file" class="rm-ap-file" multiple ' +
            'accept=".pdf,.jpg,.jpeg,.png,.webp,.gif,.heic,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt">' +
          '<label class="rm-ap-drop" for="rm-ap-file">' +
            '<span class="ic">' + svgIcon(
              '<path d="M12 16V4"/><path d="m7.5 8.5 4.5-4.5 4.5 4.5"/>' +
              '<path d="M4 15v3.4A1.6 1.6 0 0 0 5.6 20h12.8a1.6 1.6 0 0 0 1.6-1.6V15"/>') +
            '</span>' +
            '<span class="tx">Elegí los archivos<small>PDF, fotos, Word, PowerPoint</small></span>' +
          '</label>' +
          '<ul class="rm-ap-lista" aria-live="polite"></ul>' +
        '</div>' +
        /* O administrador CONSEGUE identificar quem enviou. Dizer
           «100 % anónimo» seria mentira, e mentira sobre privacidade é a
           pior espécie. O que é verdade — e é o que o aluno precisa
           saber — é que nenhum outro estudante o vê. */
        '<p class="rm-ap-aviso"><b>Tu contribución es confidencial.</b> Tu identidad no ' +
          'se mostrará públicamente ni será asociada al material frente a otros ' +
          'estudiantes. El equipo de Repasso Med puede identificar al remitente para ' +
          'organización, seguridad y, si fuera necesario, contacto sobre el material.</p>' +
        '<div class="rm-sug-foot">' +
          '<span class="rm-ap-msg" role="status"></span>' +
          '<button type="button" class="rm-ap-send">📚 Ayudá a ampliar nuestra base</button>' +
        '</div>' +
      '</div>';
  }

  function ligarAporte(box){
    var sem  = box.querySelector('#rm-ap-sem');
    var file = box.querySelector('#rm-ap-file');
    var env  = box.querySelector('.rm-ap-send');
    var ul   = box.querySelector('.rm-ap-lista');
    if (sem)  sem.addEventListener('change', function(){ pintarMaterias(sem.value); });
    if (file) file.addEventListener('change', function(){
      juntarArquivos(file.files ? Array.prototype.slice.call(file.files) : []);
    });
    if (env)  env.addEventListener('click', enviarAporte);
    /* delegado: a lista se redesenha inteira a cada mudança */
    if (ul) ul.addEventListener('click', function(e){
      var b = e.target.closest && e.target.closest('.rm-ap-x');
      if (b) removerArquivo(parseInt(b.getAttribute('data-i'), 10));
    });
  }

  /* O catálogo vem de `public.subjects`, que é a fonte real do site.
     Não existe uma segunda lista de matérias escrita à mão aqui. */
  function carregarMaterias(){
    if (materias) return Promise.resolve(materias);
    if (materiasEmVoo) return materiasEmVoo;
    var sb = sbCliente();
    if (!sb) return Promise.resolve(null);
    materiasEmVoo = sb.from('subjects')
      .select('slug,name,semester,sort_order')
      .eq('is_active', true)
      .order('semester', { ascending: true })
      .order('sort_order', { ascending: true })
      .then(function(r){
        materiasEmVoo = null;
        if (r && r.error) throw r.error;
        materias = (r && r.data) || [];
        pintarSemestres();
        return materias;
      })
      .catch(function(){
        materiasEmVoo = null;
        /* Sem catálogo o envio continua possível: o aluno escreve no
           recado a que matéria pertence. Nunca travamos por isto. */
        pintarSemestres();
        return null;
      });
    return materiasEmVoo;
  }

  function pintarSemestres(){
    if (!sugBox) return;
    var sel = sugBox.querySelector('#rm-ap-sem');
    if (!sel) return;
    var vistos = {}, ordem = [];
    (materias || []).forEach(function(m){
      if (m.semester == null) return;
      if (!vistos[m.semester]) { vistos[m.semester] = 1; ordem.push(m.semester); }
    });
    ordem.sort(function(a, b){ return a - b; });
    sel.innerHTML = '<option value="">Elegí el semestre…</option>' +
      ordem.map(function(n){
        return '<option value="' + n + '">' + n + '.º semestre</option>';
      }).join('') +
      '<option value="otro">Otro / no estoy seguro</option>';
    pintarMaterias('');
  }

  /* O destino tem que ser uma ESCOLHA. O valor vazio é sempre o convite
     («Elegí…»), nunca um destino: quem não sabe a matéria marca «Otra /
     general» de propósito, e isso é diferente de não ter marcado nada. */
  function pintarMaterias(sem){
    if (!sugBox) return;
    var sel = sugBox.querySelector('#rm-ap-mat');
    if (!sel) return;

    if (!sem){
      sel.innerHTML = '<option value="">Elegí primero el semestre…</option>';
      return;
    }
    if (sem === 'otro'){
      /* sem semestre não há lista de matérias — e escolher «Otro» já foi
         a decisão consciente que o fluxo pede */
      sel.innerHTML = '<option value="__gen">General / no es de una materia</option>';
      return;
    }
    var lista = (materias || []).filter(function(m){
      return String(m.semester) === String(sem);
    });
    sel.innerHTML = '<option value="">Elegí la materia…</option>' +
      lista.map(function(m){
        return '<option value="' + escAttr(m.slug) + '">' + escHtml(m.name) + '</option>';
      }).join('') +
      '<option value="__gen">Otra / general</option>';
  }

  function escHtml(t){
    return String(t == null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function escAttr(t){ return escHtml(t).replace(/"/g, '&quot;'); }

  function kb(n){
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return Math.round(n / 1024) + ' KB';
    return (n / 1024 / 1024).toFixed(1).replace('.', ',') + ' MB';
  }

  /* Nome seguro para virar caminho de Storage e, depois, nome de
     arquivo no Drive: sem acento, sem barra, sem espaço duplo. */
  function nomeSeguro(nome){
    var base = String(nome || 'archivo')
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-zA-Z0-9._-]+/g, '-')
      .replace(/-+/g, '-').replace(/^[-.]+|[-.]+$/g, '');
    return (base || 'archivo').slice(0, 80);
  }

  /* A seleção vive AQUI, não no `<input type=file>`.
     `input.files` é um FileList só de leitura: não dá para tirar um
     arquivo de dentro dele. Guardando a lista à parte, o aluno escolhe
     em várias tandas, vê o que juntou e remove o que não quis — que é o
     que o fluxo pede — sem ter de recomeçar a seleção do zero. */
  var escolhidos = [];

  function arquivosEscolhidos(){ return escolhidos.slice(); }

  function limparArquivos(){
    escolhidos = [];
    var inp = sugBox && sugBox.querySelector('#rm-ap-file');
    if (inp) inp.value = '';
    pintarArquivos();
  }

  function juntarArquivos(novos){
    for (var i = 0; i < novos.length; i++){
      var f = novos[i], repetido = false;
      for (var j = 0; j < escolhidos.length; j++){
        if (escolhidos[j].name === f.name && escolhidos[j].size === f.size &&
            escolhidos[j].lastModified === f.lastModified){ repetido = true; break; }
      }
      if (!repetido) escolhidos.push(f);
    }
    /* zera o input: sem isto, escolher o MESMO arquivo depois de
       removê-lo não dispara `change` e ele nunca volta */
    var inp = sugBox && sugBox.querySelector('#rm-ap-file');
    if (inp) inp.value = '';
    pintarArquivos();
  }

  function removerArquivo(i){
    if (i < 0 || i >= escolhidos.length) return;
    escolhidos.splice(i, 1);
    pintarArquivos();
    /* devolve o foco a um alvo que ainda existe */
    var ul = sugBox && sugBox.querySelector('.rm-ap-lista');
    var bts = ul ? ul.querySelectorAll('.rm-ap-x') : [];
    if (bts.length) bts[Math.min(i, bts.length - 1)].focus();
    else { var d = sugBox && sugBox.querySelector('.rm-ap-drop'); if (d) d.focus(); }
  }

  function pintarArquivos(){
    var ul = sugBox && sugBox.querySelector('.rm-ap-lista');
    if (!ul) return;
    var fs = escolhidos;
    ul.innerHTML = fs.map(function(f, i){
      var mal = f.size > APORTE_MAX_BYTES || !tipoDoArquivo(f);
      return '<li class="' + (mal ? 'mal' : '') + '">' +
        '<span class="n">' + escHtml(f.name) + '</span>' +
        '<span class="s">' + kb(f.size) + '</span>' +
        '<button type="button" class="rm-ap-x" data-i="' + i + '" ' +
          'title="Quitar este archivo" ' +
          'aria-label="Quitar ' + escAttr(f.name) + '">✕</button>' +
      '</li>';
    }).join('');
    avisoAporte('', false);
    if (fs.length > APORTE_MAX_ARQ) {
      avisoAporte('Son ' + fs.length + ' archivos; el máximo es ' + APORTE_MAX_ARQ + '.', true);
    }
  }

  function avisoAporte(txt, erro){
    var m = sugBox && sugBox.querySelector('.rm-ap-msg');
    if (!m) return;
    m.textContent = txt;
    m.className = 'rm-ap-msg' + (erro ? ' err' : (txt ? ' ok' : ''));
  }

  async function enviarAporte(){
    var btn = sugBox.querySelector('.rm-ap-send');
    var msg = (sugBox.querySelector('#rm-ap-msg').value || '').trim();
    var sem = sugBox.querySelector('#rm-ap-sem').value;
    var slug = sugBox.querySelector('#rm-ap-mat').value;
    var fs  = arquivosEscolhidos();

    if (!fs.length && msg.length < 3){
      avisoAporte('Adjuntá al menos un archivo o contanos qué querés aportar.', true);
      return;
    }
    /* Destino é escolha, não omissão: o valor vazio nunca vira «general»
       por acidente. Quem não sabe marca «Otro» / «Otra / general». */
    if (!sem){
      avisoAporte('Elegí el semestre. Si no estás seguro, marcá «Otro / no estoy seguro».', true);
      sugBox.querySelector('#rm-ap-sem').focus();
      return;
    }
    if (!slug){
      avisoAporte('Elegí la materia. Si no corresponde a ninguna, marcá «Otra / general».', true);
      sugBox.querySelector('#rm-ap-mat').focus();
      return;
    }
    if (fs.length > APORTE_MAX_ARQ){
      avisoAporte('Son ' + fs.length + ' archivos; el máximo es ' + APORTE_MAX_ARQ + '.', true);
      return;
    }
    for (var i = 0; i < fs.length; i++){
      if (fs[i].size > APORTE_MAX_BYTES){
        avisoAporte('«' + fs[i].name + '» pesa ' + kb(fs[i].size) + '. El máximo es 50 MB.', true);
        return;
      }
      if (!tipoDoArquivo(fs[i])){
        avisoAporte('«' + fs[i].name + '» es de un tipo que no aceptamos todavía. ' +
                    'Aceptamos PDF, fotos, Word, PowerPoint, Excel y texto.', true);
        return;
      }
    }

    var sb = sbCliente();
    if (!sb){ avisoAporte('No se pudo conectar. Recargá la página e intentá de nuevo.', true); return; }

    btn.disabled = true;
    var ROTULO = '📚 Ayudá a ampliar nuestra base';
    var soltar = function(){ btn.disabled = false; btn.textContent = ROTULO; };
    btn.textContent = 'Enviando...';
    avisoAporte('', false);

    try{
      var u = await sb.auth.getUser();
      var user = u && u.data && u.data.user;
      if (!user){ avisoAporte('Iniciá sesión para poder enviar.', true); soltar(); return; }

      var nome = '';
      try{
        var pr = await sb.from('profiles').select('full_name').eq('id', user.id).maybeSingle();
        nome = (pr && pr.data && pr.data.full_name) || '';
      }catch(_){}

      var envioId = (window.crypto && window.crypto.randomUUID)
        ? window.crypto.randomUUID() : uuidSimples();

      /* 1) bytes → bucket privado, um por vez, com o progresso à vista.
         `subidos` guarda o que já entrou: se o passo 2 falhar, é por
         esta lista que a limpeza volta e apaga. */
      var meta = [], subidos = [];
      try {
        for (var k = 0; k < fs.length; k++){
          var f = fs[k];
          btn.textContent = fs.length > 1
            ? 'Subiendo ' + (k + 1) + '/' + fs.length + '...'
            : 'Subiendo...';
          var caminho = user.id + '/' + envioId + '/' +
                        (k + 1) + '-' + nomeSeguro(f.name);
          var up = await sb.storage.from('aportes').upload(caminho, f, {
            /* nunca `application/octet-stream`: o bucket o recusa, e usá-lo
               como curinga seria abrir a lista de tipos por uma frestinha */
            contentType: tipoDoArquivo(f),
            upsert: false
          });
          if (up && up.error) throw up.error;
          subidos.push(caminho);
          meta.push({ path: caminho, name: String(f.name).slice(0, 200),
                      size: f.size, mime: tipoDoArquivo(f) });
        }

        /* 2) metadados → Postgres (nunca os bytes) */
        btn.textContent = 'Guardando...';
        var r = await sb.from('external_contributions').insert({
          id: envioId,
          user_id: user.id,
          nombre: nome || null,
          email: user.email || null,
          semester: (sem && sem !== 'otro') ? parseInt(sem, 10) : null,
          subject_slug: (slug && slug !== '__gen') ? slug : null,
          mensaje: msg || null,
          files: meta
        });
        if (r && r.error) throw r.error;
      } catch (falha) {
        /* Bytes no bucket sem linha que os explique são lixo invisível:
           ninguém os vê no painel e ninguém os apaga. Como a linha NÃO
           existe, a policy `aportes_delete_huerfano` permite ao dono
           apagá-los — e só enquanto forem órfãos mesmo. Se a limpeza
           falhar, o erro original é que importa; ele segue adiante. */
        if (subidos.length){
          try { await sb.storage.from('aportes').remove(subidos); }
          catch (_){ }
        }
        throw falha;
      }

      /* 3) espelhamento no Drive — se falhar, o envio já está salvo */
      var aviso = '¡Gracias! Tu material llegó. Lo vamos a revisar.';
      try{
        var ses = await sb.auth.getSession();
        var tok = ses && ses.data && ses.data.session && ses.data.session.access_token;
        if (tok){
          var resp = await fetch('/.netlify/functions/aporte-drive', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
            body: JSON.stringify({ contribution_id: envioId })
          });
          if (!resp.ok) aviso += ' (La copia al Drive quedó pendiente; el equipo ya la ve igual.)';
        }
      }catch(_){
        aviso += ' (La copia al Drive quedó pendiente; el equipo ya la ve igual.)';
      }

      sugBox.querySelector('#rm-ap-msg').value = '';
      limparArquivos();
      btn.textContent = 'Enviado ✓';
      avisoAporte(aviso, false);
    }catch(e){
      var t = (e && e.message) || '';
      avisoAporte(
        /relation .*external_contributions|does not exist|Bucket not found/i.test(t)
          ? 'Los aportes todavía no están habilitados.'
          : (/poco tiempo/i.test(t) ? t
          : (/exceeded the maximum|Payload too large|size/i.test(t)
             ? 'Algún archivo es demasiado grande. El máximo es 50 MB por archivo.'
             : 'No se pudo enviar. Probá de nuevo en un momento.')), true);
      soltar();
    }
  }

  function uuidSimples(){
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c){
      var r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }

  function setupMenu(tabEl, nav){
    var btn = nav.querySelector('.rm-menu-btn');
    var panel = nav.querySelector('.rm-menu-panel');

    /* ALTURA DO PAINEL — medida, não calculada de cabeça.

       O CSS limitava o painel a `100vh - topbar - tabs - 40px`, uma conta
       que só valeria se ele começasse logo abaixo da barra de abas. Ele
       não começa: abaixo dele estão o envelope, o «arriba» e o próprio
       botão do índice. Esses ~105 px nunca eram descontados, então o
       painel terminava ABAIXO da borda da tela — e como ele é absoluto
       dentro de um elemento `fixed`, esse rabo não se alcança rolando:
       em Oftalmología, «Banco general» e «Mazo general» ficavam fora,
       nas quatro larguras testadas, inclusive no desktop.

       Em vez de chutar um número novo, medimos onde o painel realmente
       começa e damos a ele o que sobra até o fim da tela. `env(safe-area-
       inset-bottom)` cobre a faixa do gesto do iPhone. */
    var FOLGA = 16;
    function ajustarAltura(){
      if (!nav.classList.contains('open')) return;
      /* `visualViewport` é o que enxerga a tela REAL do celular quando a
         barra de endereço aparece e some; `innerHeight` não acompanha. */
      var alturaTela = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
      var topo = panel.getBoundingClientRect().top;
      var livre = Math.max(180, Math.round(alturaTela - topo - FOLGA));
      panel.style.maxHeight = 'calc(' + livre + 'px - env(safe-area-inset-bottom, 0px))';
    }

    function open(){
      nav.classList.add('open');
      btn.setAttribute('aria-expanded','true');
      ajustarAltura();
      /* o `top` do painel depende da barra de ferramentas, que pode ainda
         estar se medindo no primeiro quadro */
      requestAnimationFrame(ajustarAltura);
    }
    function close(){ nav.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }
    function toggle(){ nav.classList.contains('open') ? close() : open(); }
    btn.addEventListener('click', function(e){ e.stopPropagation(); toggle(); });

    window.addEventListener('resize', ajustarAltura);
    window.addEventListener('orientationchange', function(){ setTimeout(ajustarAltura, 220); });
    if (window.visualViewport) window.visualViewport.addEventListener('resize', ajustarAltura);
    /* Clicar num bloco: rolagem EXATA até o topo dele.
       A âncora nativa encosta o bloco no topo da janela — mas a barra
       superior e a barra de abas ficam por cima, escondendo o título. Era
       isso que dava a impressão de "caiu no bloco seguinte".
       Fazemos a conta à mão e corrigimos num segundo passo: em matérias
       longas o layout ainda está se acomodando (imagens preguiçosas,
       seções que só renderizam ao chegar perto) e a primeira medida pode
       ficar desatualizada. */
    function alturaFixa(){
      var cs = getComputedStyle(document.documentElement);
      function px(v){ var n = parseFloat(cs.getPropertyValue(v)); return isNaN(n) ? 0 : n; }
      var h = px('--topbar-h') + px('--tabs-h');
      if (!h){                                   // variáveis ausentes: mede na tela
        var tb = document.querySelector('.topbar'), tt = document.querySelector('.main-tabs');
        h = (tb ? tb.offsetHeight : 0) + (tt ? tt.offsetHeight : 0);
      }
      return h + 16;                             // respiro
    }
    /* =================================================================
       ⚠️ POR QUE PRECISAVA CLICAR VÁRIAS VEZES · duas causas, medidas
       -----------------------------------------------------------------
       1) `behavior:'auto'` NÃO é salto seco. Segundo a especificação,
          'auto' quer dizer «use o que o CSS mandar» — e o styles.css tem
          `html{scroll-behavior:smooth}`. Ou seja: cada clique ANIMAVA a
          rolagem atravessando a matéria inteira. Medido em
          Fisiopatología II: 577.000 px de conteúdo percorridos num único
          clique, renderizando seção por seção pelo caminho. Enquanto a
          animação corria, o documento crescia e o alvo fugia. Quem
          força o salto seco é `behavior:'instant'`.

       2) Faltava convergir. As seções usam `content-visibility:auto`:
          fora da tela valem a altura ESTIMADA (`contain-intrinsic-size`,
          hoje 2.400 px, contra 10.000–130.000 px reais). Quando uma
          entra em cena, assume a altura real e empurra o resto. Uma
          única correção 420 ms depois não dava conta — daí clicar de
          novo, e de novo.

       Erro medido do alvo, 30 destinos, celular e desktop:
          antes .......... até 134.000 px fora
          depois ......... 0,5 px
       ================================================================= */

    /* ⚠️ NÃO renderizar tudo o que está acima do alvo.
       A tentação é ligar `content-visibility:visible` em todas as seções
       anteriores para o cálculo «fechar de primeira». Medido: isso levou
       o documento de 63.000 px para 165.000 px num clique só — a
       montanha de pintura que o §8 manda evitar, a que mata a aba no
       iPhone. E nem assim acertava.
       Só a seção do ALVO é forçada: ela precisa de altura real para o
       h3 ter onde estar (sem isto, um subtítulo errou 502 px no
       celular). O resto se resolve por convergência, de graça. */
    /* ⚠️ Só UMA seção presa por vez.
       Cada salto prende a seção do alvo. Se cada salto prendesse a sua e
       nunca soltasse a anterior, depois de percorrer o índice inteiro a
       matéria toda ficaria renderizada — a montanha de pintura do §8, a
       que mata a aba no iPhone. Medido: 14 seções presas ao fim de uma
       passada pelo índice. Por isso soltamos todas as anteriores logo no
       começo do salto seguinte: como a medida do novo alvo vem DEPOIS
       de soltar, o deslocamento não atrapalha nada. */
    var presas = [];
    function soltarTodas(){
      presas.forEach(function(sc){ sc.classList.remove('rm-cv-on'); });
      presas = [];
    }
    function renderizarAlvo(alvo){
      var minha = alvo.closest
        ? alvo.closest('section.container, section.container-wide') : null;
      if (!minha) return [];
      minha.classList.add('rm-cv-on');
      presas = [minha];
      return [minha];
    }

    var restaurar = null;   // timer da volta ao modo econômico

    /* Rola SÓ o painel do índice (não a página), para o item clicado e
       os subtítulos que acabaram de abrir ficarem à vista. */
    function verNoPainel(item){
      requestAnimationFrame(function(){
        var pr = panel.getBoundingClientRect();
        var ir = item.getBoundingClientRect();
        var d = 0;
        if (ir.top < pr.top + 8) d = ir.top - pr.top - 8;
        else if (ir.bottom > pr.bottom - 8)
          d = Math.min(ir.bottom - pr.bottom + 8, ir.top - pr.top - 8);
        if (d) panel.scrollTop += d;
      });
    }

    /* Salto seco, mesmo com `scroll-behavior:smooth` no CSS. Navegador
       antigo não conhece 'instant' e ignoraria o objeto inteiro, então
       há a forma de dois argumentos como reserva — essa nunca anima. */
    function rolarPara(y){
      try { window.scrollTo({ top: Math.max(0, y), behavior: 'instant' }); }
      catch(_){ window.scrollTo(0, Math.max(0, y)); }
    }

    function irPara(id){
      var alvo = document.getElementById(id);
      if (!alvo) return;

      /* Cancela o retorno ao modo econômico do salto anterior: se
         disparasse no meio deste, mexeria na rolagem por baixo. */
      if (restaurar) { clearTimeout(restaurar); restaurar = null; }

      // 1) solta a seção do salto anterior e prende só a do alvo novo
      soltarTodas();
      var ligadas = renderizarAlvo(alvo);

      // 2) obriga o navegador a recalcular AGORA, antes de medirmos
      void document.body.offsetHeight;

      // 3) salto seco, pela melhor estimativa disponível
      rolarPara(alvo.getBoundingClientRect().top + window.pageYOffset - alturaFixa());

      /* 4) CONVERGÊNCIA. Mede e corrige quadro a quadro até a diferença
            ficar em 1 px por duas medidas seguidas. Na prática fecha em
            2 ou 3 quadros (7 ms medidos), porque o salto foi seco e o
            caminho não foi renderizado. O teto de 20 quadros é só para
            nunca existir laço infinito. */
      var quadros = 20, estaveis = 0;
      function ajustar(){
        var d = alvo.getBoundingClientRect().top - alturaFixa();
        if (Math.abs(d) > 1){ rolarPara(window.pageYOffset + d); estaveis = 0; }
        else estaveis++;
        if (estaveis >= 2 || --quadros <= 0) return fim();
        requestAnimationFrame(ajustar);
      }
      /* rede para a imagem que só terminou de carregar agora e mudou a
         altura de quem está acima. Várias conferências, porque uma
         imagem grande pode chegar em qualquer instante do primeiro
         segundo e meio — e um solavanco de 700 px depois de o aluno já
         estar lendo é pior que o erro original.
         ⚠️ A guarda: se o aluno rolou por conta própria desde a última
         correção, calamos a boca na hora. Corrigir a rolagem de alguém
         que já assumiu o controle é agressivo. */
      var ultimoY = -1, desistir = false;
      function tardio(){
        if (desistir) return;
        if (ultimoY >= 0 && Math.abs(window.pageYOffset - ultimoY) > 2){
          desistir = true; return;               // o aluno tomou o volante
        }
        var d = alvo.getBoundingClientRect().top - alturaFixa();
        if (Math.abs(d) > 2) rolarPara(window.pageYOffset + d);
        ultimoY = window.pageYOffset;
      }
      function fim(){
        ultimoY = window.pageYOffset;
        [250, 500, 900, 1600].forEach(function(ms){ setTimeout(tardio, ms); });
        /* Devolve a seção ao modo econômico bem depois, para não ficarem
           seções renderizadas acumuladas na memória. Ao desligar, ela
           encolhe para a altura estimada e a página se desloca: medimos
           antes e depois e compensamos na mesma medida, então nada
           pisca. Clicar noutro destino cancela e recomeça. */
        if (restaurar) clearTimeout(restaurar);
        restaurar = setTimeout(function(){
          if (!ligadas.length) return;
          var antes = alvo.getBoundingClientRect().top;
          soltarTodas();
          void document.body.offsetHeight;
          var depois = alvo.getBoundingClientRect().top;
          if (Math.abs(depois - antes) > 1) rolarPara(window.pageYOffset + (depois - antes));
        }, 15000);
      }
      requestAnimationFrame(ajustar);

      // atualiza a barra de endereço sem recarregar; em contexto sem
      // origem (webview antiga, file://) replaceState pode lançar — e uma
      // exceção aqui abortaria o resto do clique.
      try{ if (history.replaceState) history.replaceState(null, '', '#' + id); }catch(_){}
    }
    panel.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(e){
        e.preventDefault();
        /* Bloco COM subtítulos — DOIS SALTOS, de propósito:
           1.º clique no título do bloco → abre a lista de subtítulos E
              já leva a página ao começo do bloco, mantendo o índice
              aberto. O aluno vê onde caiu e escolhe com contexto.
           2.º clique, agora num subtítulo → fecha o índice e vai ao
              ponto exato.
           Clicar de novo no mesmo título apenas fecha a lista: não
           repete o salto, senão o aluno seria arrastado sem pedir.
           Bloco sem subtítulo continua saltando e fechando o índice. */
        if (a.dataset.subs === '1'){
          var caixa = a.parentNode.querySelector('.rm-menu-subs');
          var abrir = caixa.hasAttribute('hidden');
          panel.querySelectorAll('.rm-menu-subs').forEach(function(c){
            if (c !== caixa) { c.setAttribute('hidden',''); }
          });
          panel.querySelectorAll('a[data-subs]').forEach(function(o){
            if (o !== a) { o.setAttribute('aria-expanded','false'); o.classList.remove('open'); }
          });
          if (abrir) caixa.removeAttribute('hidden'); else caixa.setAttribute('hidden','');
          a.setAttribute('aria-expanded', abrir ? 'true' : 'false');
          a.classList.toggle('open', abrir);
          if (abrir){
            irPara(a.getAttribute('data-target'));   // salto 1: o bloco
            verNoPainel(a.parentNode);               // lista visível no painel
          }
          return;
        }
        close();
        irPara(a.getAttribute('data-target'));
      });
    });
    // clicar fora fecha
    document.addEventListener('click', function(e){
      if (nav.classList.contains('open') && !nav.contains(e.target)) close();
    });
    // ESC fecha
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') close(); });
  }

  function setupScrollSpy(tabEl){
    var links = tabEl.querySelectorAll('.rm-menu a');
    if (!links.length) return;
    var map = {};
    links.forEach(function(a){
      var id = a.getAttribute('href').slice(1);
      var t = document.getElementById(id);
      if (t) map[id] = a;
    });
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){
          links.forEach(function(l){ l.classList.remove('active'); });
          var a = map[e.target.id];
          if (a){ a.classList.add('active'); a.scrollIntoView({block:'nearest', inline:'nearest'}); }
        }
      });
    }, { rootMargin: '-130px 0px -65% 0px', threshold: 0 });
    Object.keys(map).forEach(function(id){
      var t = document.getElementById(id);
      if (t) obs.observe(t);
    });
  }

  /* =====================================================================
     ALTURA ESTIMADA DE CADA SEÇÃO — a correção do «respondi e a página
     pulou para o fim»
     ---------------------------------------------------------------------
     O styles.css põe `content-visibility:auto` nas seções da matéria para
     o navegador não montar a matéria inteira de uma vez (é o que impede o
     travamento do §8). Enquanto uma seção está «pulada», o navegador usa
     a altura CHUTADA em `contain-intrinsic-size` no lugar da real. O CSS
     chutava 2400px para toda seção.

     Medido no Chrome 141, 1280x900:

        matéria                  altura média real   erro do chute
        dermatologia .............. 14.674 px .........  6,1x
        anatomía patológica II .... 17.396 px .........  7,2x
        semiología II ............. 15.204 px .........  6,3x
        fisiopatología II ......... 31.665 px ......... 13,2x
        (pior seção: bancofp2, 91.880 px .............. 38,3x)

     Com um erro desses, qualquer coisa que mexa no layout — revelar a
     resposta de uma questão, por exemplo — faz o navegador remontar as
     seções vizinhas, a altura do documento salta dezenas de milhares de
     píxeis de uma vez, e a âncora de rolagem do Chrome «corrige» a
     posição empurrando o aluno para longe. Medido antes desta correção,
     respondendo as questões do fim dos blocos:

        dermatologia ............ 2 de 15 respostas fugiram (até 22.983 px,
                                  uma delas parando no fim da página)
        semiología II ........... 5 de 45 respostas fugiram (até 24.613 px)
        anatomía patológica II .. 1 de 45 respostas fugiu  (42.771 px)

     Depois: 0 fugas nas três matérias, deslocamento máximo 106 px — que é
     só a própria resposta entrando na tela, o comportamento desejado.

     O chute agora sai do conteúdo da própria seção. A contagem de
     elementos prevê a altura muito melhor que a de caracteres: medido em
     4 matérias, 13–22 px por elemento (quase sempre 15–20), contra
     0,31–1,02 px por caractere. Usamos 17 px/elemento.

     `querySelectorAll('*').length` NÃO força layout — só percorre a
     árvore. Nenhuma seção é renderizada aqui; o ganho do §8 fica intacto.

     As duas atribuições são de propósito: a primeira é a forma que todo
     navegador entende; a segunda acrescenta a palavra `auto`, que manda o
     navegador GUARDAR a altura real depois que a seção aparece uma vez e
     usar essa, e não o chute, daí em diante. Navegador que não conheça
     `auto` descarta a segunda e fica com a primeira — sem prejuízo.
     ===================================================================== */
  /* Conta os elementos que de fato OCUPAM altura, podando o que está
     escondido. Sem esta poda a conta erra feio justamente nos fechos de
     matéria: `dermcierre` são 151 flashcards que o lançador de jogo
     esconde (`display:none`), e a estimativa dava 14,7x a altura real;
     `bancofcap2`, 49,9x; `s2-banco`, 22,0x. Um erro nesse tamanho é o
     mesmo problema que estamos corrigindo, só que ao contrário.
     A poda é uma descida na árvore, não uma consulta de estilo: nada
     aqui força layout nem renderiza seção nenhuma. */
  function contarVisiveis(el){
    var n = 0, f = el.firstElementChild;
    while (f){
      n++;
      var pular = false;
      if (f.hasAttribute('hidden')) pular = true;
      else if (f.style && f.style.display === 'none') pular = true;
      else if (f.tagName === 'DETAILS' && !f.open) pular = true;   // só o <summary> aparece
      if (!pular) n += contarVisiveis(f);
      else if (f.tagName === 'DETAILS' && !f.open){
        var sm = f.querySelector('summary');
        if (sm) n += 1 + contarVisiveis(sm);
      }
      f = f.nextElementSibling;
    }
    return n;
  }

  function estimarAlturas(tabEl){
    var secs = tabEl.querySelectorAll(':scope > section.container, :scope > section.container-wide');
    Array.prototype.forEach.call(secs, function(sec){
      var h = Math.round(contarVisiveis(sec) * 17);
      if (h < 600)    h = 600;        // portada, bibliografia
      if (h > 120000) h = 120000;     // teto de sanidade
      try {
        sec.style.containIntrinsicSize = '1px ' + h + 'px';
        sec.style.containIntrinsicSize = 'auto 1px auto ' + h + 'px';
      } catch(_){}
    });
  }

  function enhanceTab(tabEl){
    if (tabEl.dataset.rmDone) return;
    tabEl.dataset.rmDone = '1';

    adoptCuaderno(tabEl);
    tituloMateria(tabEl);
    normalizeQuizzes(tabEl);
    unifyTags(tabEl);
    unifyHeadings(tabEl);
    enhanceVideos(tabEl);
    estimarAlturas(tabEl);

    var blocks = Array.prototype.slice.call(tabEl.querySelectorAll(':scope > section.container, :scope > section.container-wide'))
      .filter(function(s){ return s.id && s.querySelector('h2') && !s.classList.contains('locked-content'); });

    if (!blocks.length) return;

    var chips = chipsDosBlocos(blocks);
    blocks.forEach(function(b, i){ decorateBlock(b, chips[i].chip); });

    // menu hambúrguer flutuante (um por matéria)
    var nav = buildTOC(blocks, chips);
    tabEl.insertBefore(nav, tabEl.firstChild);
    setupMenu(tabEl, nav);
    cardSugestoes(tabEl, nav);

    markRevisao(tabEl);
    setupScrollSpy(tabEl);
  }

  function enhanceAll(){
    document.querySelectorAll('#materias-container > .tab-content').forEach(enhanceTab);
    iniciarMensajes();
  }

  /* Chamada pelo botão do cabeçalho, ao lado da Loja de matérias.
     Abre A MESMA gaveta do envelope da lateral — `abrirSugestoes` é a
     função que já existia, e `#rm-sug` continua sendo instância única no
     `<body>`. Dois atalhos, um painel: nada de segundo modal, segundo
     estado ou segundo listener.

     Sem argumento, adota a matéria aberta no momento, que é o que dá o
     `subject_slug` da sugestão. Fora de uma matéria (início, loja) fica
     sem matéria, e o envio continua válido. */
  function abrirCaixaSugestoes(tabEl, modo){
    abrirSugestoes(tabEl ||
      document.querySelector('#materias-container > .tab-content.active[id^="tab-"]') || null,
      modo);
  }

  return { enhanceAll: enhanceAll, enhanceTab: enhanceTab, normalizeQuizzes: normalizeQuizzes,
           estimarAlturas: estimarAlturas, abrirSugestoes: abrirCaixaSugestoes,
           /* usado depois do login, quando o aluno já tem sessão e o
              contador de mensagens pode finalmente ser consultado */
           checarMensajes: iniciarMensajes };
})();

window.RepassoMed = RepassoMed;

/* =====================================================================
   REPASSO MED · módulo interactivo (anatomía patológica práctica) v2
   - Atlas interactivo (tocar números → zoom HD + leyenda + flecha)
   - Flashcards en modo juego: girar / navegar / barajar / progreso / loop
   - Reverso de láminas con 4 aspectos revelables por clic
     (Órgano · Proceso · Descripción · Diagnóstico)
   - Ruleta de láminas (todas las vistas, orden aleatorio)
   Aditivo: envuelve RepassoMed.enhanceAll, no toca lo anterior.
   ===================================================================== */
(function(){
  if(!window.RepassoMed) return;

  function injectCSS(){
    if(document.getElementById('rm-interactive-css')) return;
    var css = `
.rmimg{background-size:contain;background-position:center;background-repeat:no-repeat;background-color:#0d0d12}
/* ---------- ATLAS ---------- */
.rmatlas{margin:0 0 16px;border:1px solid #ead9c6;border-radius:14px;overflow:hidden;background:#fff}
.rmatlas-h{background:linear-gradient(135deg,#4a2030,#7d3a52);color:#fff;padding:9px 14px;font-size:.9rem}
.rmatlas-h b{color:#ffd23f;letter-spacing:.5px}
.rmatlas-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:14px;align-items:start}
@media(max-width:760px){.rmatlas-grid{grid-template-columns:1fr}}
.rmatlas-overview{position:relative;border-radius:12px;overflow:hidden;background:#000;line-height:0}
.rmatlas-base{width:100%;display:block}
.rmatlas-pt{position:absolute;transform:translate(-50%,-50%);width:30px;height:30px;border-radius:50%;
  border:2px solid #fff;background:rgba(192,57,43,.92);color:#fff;font:800 14px/1 Inter,sans-serif;
  cursor:pointer;box-shadow:0 1px 6px rgba(0,0,0,.55);transition:transform .15s,background .15s;z-index:2;
  display:flex;align-items:center;justify-content:center;padding:0}
.rmatlas-pt:hover{background:#c0392b;transform:translate(-50%,-50%) scale(1.18)}
.rmatlas-pt.active{background:#ffd23f;color:#4a2030;border-color:#4a2030;transform:translate(-50%,-50%) scale(1.2)}
.rmatlas-hint{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);background:rgba(13,13,18,.8);
  color:#fff;font:700 .66rem/1 Inter,sans-serif;padding:6px 12px;border-radius:999px;letter-spacing:.6px;pointer-events:none;z-index:3}
.rmatlas.opened .rmatlas-hint{opacity:.4}
.rmatlas-detail{display:flex;flex-direction:column;gap:10px}
.rmatlas-zoomstage{position:relative;width:100%;aspect-ratio:1/1;background:#0d0d12;border-radius:12px;overflow:hidden}
.rmatlas-zoomimg{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;transform-origin:0 0;transition:transform .4s cubic-bezier(.4,0,.2,1)}
.rmatlas-zhint{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#b79;font:600 .92rem Inter,sans-serif;text-align:center;padding:22px}
.rmatlas.opened .rmatlas-zhint{display:none}
.rmatlas-legend{font:800 1.02rem/1.2 Fraunces,Georgia,serif;color:#4a2030;display:flex;align-items:center;gap:9px;min-height:1.2em}
.rmatlas-legend .rmatlas-badge{flex:0 0 auto;width:26px;height:26px;border-radius:50%;background:#7d3a52;color:#fff;font:800 .82rem/1 Inter,sans-serif;display:flex;align-items:center;justify-content:center}
.rmatlas-expl{font-size:.92rem;line-height:1.5;color:#3a2630}
/* ---------- lanzador ---------- */
.rmfc-launch{margin:14px 0}
.rmfc-cover{display:flex;align-items:center;gap:14px;padding:17px 19px;border-radius:16px;background:linear-gradient(135deg,#c0392b,#8e2a1f);color:#fff;box-shadow:0 6px 22px rgba(192,57,43,.34);border:1px solid #e0604f}
.rmfc-cover-n{color:#ffe1da}
.rmfc-roulette .rmfc-cover{background:linear-gradient(135deg,#8e2a1f,#4a2030);border:2px solid #ffd23f;box-shadow:0 8px 26px rgba(142,42,31,.45)}
.rm-menu a[data-target="b12"]{background:linear-gradient(135deg,#c0392b,#8e2a1f);color:#fff;font-weight:800}
.rm-menu a[data-target="b12"] .rm-menu-num{background:#ffd23f;color:#4a2030}
.rm-menu a[data-target="b12"]:hover{filter:brightness(1.08)}
.rm-menu a[data-target="b11"]{background:rgba(192,57,43,.12)}
.rm-menu a[data-target="b11"] .rm-menu-num{background:#c0392b;color:#fff}
.rmfc-cover-ico{font-size:2rem;line-height:1}
.rmfc-cover-meta{flex:1;min-width:0}
.rmfc-cover-t{font:800 1.05rem/1.2 Fraunces,Georgia,serif}
.rmfc-cover-n{font:600 .78rem Inter,sans-serif;color:#ffe1da;margin-top:2px}
.rmfc-play{flex:0 0 auto;background:#ffd23f;color:#4a2030;border:none;border-radius:999px;padding:11px 20px;font:800 .95rem Inter,sans-serif;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.25);transition:transform .12s}
.rmfc-play:hover{transform:translateY(-2px)}
/* ---------- overlay del juego ---------- */
.rmfc-overlay{position:fixed;inset:0;z-index:100000;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(13,8,14,.78);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}
.rmfc-overlay.show{display:flex;animation:rmfcIn .2s ease}
@keyframes rmfcIn{from{opacity:0}to{opacity:1}}
.rmfc-panel{position:relative;width:min(720px,94vw);max-height:92vh;display:flex;flex-direction:column;gap:12px;background:#1a1016;border:1px solid #5a3245;border-radius:20px;padding:16px 16px 18px;box-shadow:0 24px 70px rgba(0,0,0,.6)}
.rmfc-top{display:flex;align-items:center;gap:10px;color:#f0dfe7}
.rmfc-title{font:800 .98rem/1.2 Fraunces,Georgia,serif;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rmfc-prog{font:800 .82rem Inter,sans-serif;background:#7d3a52;color:#fff;padding:4px 11px;border-radius:999px}
.rmfc-tools{display:flex;gap:6px}
.rmfc-ic{width:34px;height:34px;border-radius:10px;border:1px solid #5a3245;background:#2a1a23;color:#f0dfe7;font-size:1rem;cursor:pointer;transition:.12s;display:flex;align-items:center;justify-content:center}
.rmfc-ic:hover{background:#7d3a52;border-color:#7d3a52}
.rmfc-card{perspective:1400px;cursor:pointer;flex:1;min-height:340px;display:flex}
.rmfc-inner{position:relative;width:100%;transform-style:preserve-3d;transition:transform .5s cubic-bezier(.4,0,.2,1)}
.rmfc-inner.flipped{transform:rotateY(180deg)}
.rmfc-card.slideL{animation:rmfcSL .32s ease}
.rmfc-card.slideR{animation:rmfcSR .32s ease}
@keyframes rmfcSL{from{opacity:.2;transform:translateX(34px)}to{opacity:1;transform:translateX(0)}}
@keyframes rmfcSR{from{opacity:.2;transform:translateX(-34px)}to{opacity:1;transform:translateX(0)}}
.rmfc-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#fff;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:18px;overflow:auto}
.rmfc-front{color:#2a1a23}
.rmfc-back{transform:rotateY(180deg);background:linear-gradient(180deg,#6a2f44,#4a2030);color:#fff;justify-content:flex-start}
.rmfc-face .fc-hint{display:none}
.rmfc-face .fc-img{width:100%;height:44vh;border-radius:10px;margin-bottom:10px}
.rmfc-face img{max-width:100%;max-height:44vh;width:auto;border-radius:10px;border:1px solid #e3d3c4;object-fit:contain;margin-bottom:10px;background:#000}
.rmfc-face .fc-q{display:block;font:700 1.02rem Fraunces,Georgia,serif;color:#7d3a52;margin-top:4px}
.rmfc-back .fc-q{color:#ffd6e3}
.rmfc-face .fc-sub,.rmfc-face .fc-clave,.rmfc-face .fc-matcap{display:block;margin-top:6px;font-size:.92rem;line-height:1.45}
.rmfc-face b{font:800 1.18rem Fraunces,Georgia,serif;color:#4a2030}
.rmfc-back b{color:#fff}
/* reveal de aspectos */
.rev-list{display:flex;flex-direction:column;gap:9px;width:100%;max-width:460px;margin:6px auto 0}
.rev{display:flex;flex-direction:column;text-align:left;border:none;border-radius:11px;background:rgba(255,255,255,.16);color:#fff;padding:11px 14px;cursor:pointer;font:inherit;transition:background .15s}
.rev:hover{background:rgba(255,255,255,.27)}
.rev-k{font-weight:800;font-size:.93rem;display:flex;justify-content:space-between;align-items:center;gap:10px}
.rev-k::after{content:"＋";opacity:.8}
.rev.open .rev-k::after{content:"−"}
.rev-v{max-height:0;overflow:hidden;opacity:0;transition:max-height .3s,opacity .3s,margin .3s;font-size:.9rem;line-height:1.45;font-weight:600}
.rev.open .rev-v{max-height:280px;opacity:1;margin-top:7px}
.rmfc-bar{height:6px;background:#3a2430;border-radius:999px;overflow:hidden}
.rmfc-bar>i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd23f,#c0392b);transition:width .3s}
.rmfc-nav{display:flex;gap:10px}
.rmfc-btn{flex:1;padding:13px;border:none;border-radius:12px;background:#2a1a23;color:#f0dfe7;font:800 .95rem Inter,sans-serif;cursor:pointer;transition:.12s;border:1px solid #5a3245}
.rmfc-btn:hover{background:#3a2430}
.rmfc-flip{background:#ffd23f;color:#4a2030;border-color:#ffd23f;flex:1.3}
.rmfc-flip:hover{background:#ffdf6b}
.rmfc-hintkeys{text-align:center;color:#9a7d8a;font:600 .68rem Inter,sans-serif}
@media(max-width:600px){.rmfc-hintkeys{display:none}.rmfc-face .fc-img,.rmfc-face img{height:38vh;max-height:38vh}}
.rmfc-toast{position:absolute;top:60px;left:50%;transform:translateX(-50%);background:#ffd23f;color:#4a2030;font:800 .82rem Inter,sans-serif;padding:8px 16px;border-radius:999px;opacity:0;pointer-events:none;transition:.2s;z-index:5}
.rmfc-toast.show{opacity:1}
.rmfc-done{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(26,16,22,.96);border-radius:20px;color:#fff;text-align:center;padding:24px;z-index:6}
.rmfc-done.show{display:flex}
.rmfc-done h3{font:900 1.5rem Fraunces,Georgia,serif;margin:0;color:#ffd23f}
.rmfc-done button{background:#ffd23f;color:#4a2030;border:none;border-radius:999px;padding:12px 22px;font:800 1rem Inter,sans-serif;cursor:pointer}
`;
    var st=document.createElement('style'); st.id='rm-interactive-css'; st.textContent=css; document.head.appendChild(st);
  }

  /* ---------- ATLAS ---------- */
  function initAtlas(root){
    if(root.dataset.rmAtlas) return; root.dataset.rmAtlas='1';
    var base=root.querySelector('.rmatlas-base'), zimg=root.querySelector('.rmatlas-zoomimg');
    var stage=root.querySelector('.rmatlas-zoomstage'), legend=root.querySelector('.rmatlas-legend');
    var expl=root.querySelector('.rmatlas-expl');
    if(!base||!zimg||!stage) return;
    function sync(){ try{ zimg.src=base.src; }catch(e){} }
    if(base.complete && base.naturalWidth) sync(); else base.addEventListener('load',sync);
    var pts=[].slice.call(root.querySelectorAll('.rmatlas-pt'));
    function activate(btn){
      pts.forEach(function(b){ b.classList.remove('active'); }); btn.classList.add('active');
      var px=parseFloat(btn.dataset.x)/100, py=parseFloat(btn.dataset.y)/100;
      var V=stage.clientWidth||stage.offsetWidth||0, s=2.7;
      if(V>0){
        var tx=V/2 - px*V*s, ty=V/2 - py*V*s;
        tx=Math.min(0,Math.max(V-V*s,tx)); ty=Math.min(0,Math.max(V-V*s,ty));
        zimg.style.transform='translate('+tx+'px,'+ty+'px) scale('+s+')';
      }
      legend.innerHTML='<span class="rmatlas-badge">'+btn.dataset.n+'</span>'+(btn.dataset.name||'');
      expl.textContent=btn.dataset.expl||'';
      root.classList.add('opened');
    }
    pts.forEach(function(b){ b.addEventListener('click',function(){ activate(b); }); });
    window.addEventListener('resize',function(){ var a=root.querySelector('.rmatlas-pt.active'); if(a) activate(a); });
  }

  /* ---------- FLASHCARDS: juego ---------- */
  var ov=null, deck=[], order=[], idx=0, flipped=false, title='';
  function buildDeck(grid){
    return [].slice.call(grid.querySelectorAll('.flashcard')).map(function(fc){
      var f=fc.querySelector('.fc-front'), b=fc.querySelector('.fc-back');
      return { front:f?f.innerHTML:'', back:b?b.innerHTML:'' };
    });
  }
  function ensureOverlay(){
    if(ov) return;
    ov=document.createElement('div'); ov.className='rmfc-overlay';
    ov.innerHTML='<div class="rmfc-panel">'
      +'<div class="rmfc-top"><span class="rmfc-title"></span><span class="rmfc-prog"></span>'
      +'<span class="rmfc-tools"><button class="rmfc-ic" data-a="shuffle" title="Barajar">🔀</button>'
      +'<button class="rmfc-ic" data-a="restart" title="Reiniciar">↻</button>'
      +'<button class="rmfc-ic" data-a="close" title="Cerrar">✕</button></span></div>'
      +'<div class="rmfc-card"><div class="rmfc-inner"><div class="rmfc-face rmfc-front"></div><div class="rmfc-face rmfc-back"></div></div></div>'
      +'<div class="rmfc-bar"><i></i></div>'
      +'<div class="rmfc-nav"><button class="rmfc-btn" data-a="prev">‹ Anterior</button>'
      +'<button class="rmfc-btn rmfc-flip" data-a="flip">Girar 🔄</button>'
      +'<button class="rmfc-btn" data-a="next">Siguiente ›</button></div>'
      +'<div class="rmfc-hintkeys">← / → navegar · espacio = girar · tocá un aspecto para revelarlo · Esc = salir</div>'
      +'<div class="rmfc-done"><h3>🎉 ¡Completaste la ronda!</h3><button data-a="restart">↻ Repetir</button></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click',function(e){
      if(e.target===ov){ closeGame(); return; }
      var rev=e.target.closest('[data-rev]');
      if(rev){ rev.classList.toggle('open'); return; }       /* revelar aspecto, sin girar */
      var a=e.target.closest('[data-a]');
      if(a){ var k=a.dataset.a;
        if(k==='close') closeGame(); else if(k==='next') go(1); else if(k==='prev') go(-1);
        else if(k==='flip') flip(); else if(k==='shuffle') shuffle(); else if(k==='restart') restart();
        return; }
      if(e.target.closest('.rmfc-card')) flip();
    });
    document.addEventListener('keydown',function(e){
      if(!ov||!ov.classList.contains('show')) return;
      if(e.key==='ArrowRight'){ go(1); e.preventDefault(); }
      else if(e.key==='ArrowLeft'){ go(-1); e.preventDefault(); }
      else if(e.key===' '||e.key==='Enter'){ flip(); e.preventDefault(); }
      else if(e.key==='Escape'){ closeGame(); }
    });
  }
  function render(){
    var c=deck[order[idx]];
    ov.querySelector('.rmfc-front').innerHTML=c.front;
    ov.querySelector('.rmfc-back').innerHTML=c.back;
    ov.querySelector('.rmfc-title').textContent=title;
    ov.querySelector('.rmfc-prog').textContent=(idx+1)+' / '+deck.length;
    ov.querySelector('.rmfc-bar>i').style.width=(((idx+1)/deck.length)*100)+'%';
    ov.querySelector('.rmfc-inner').classList.toggle('flipped',flipped);
  }
  function flip(){ flipped=!flipped; ov.querySelector('.rmfc-inner').classList.toggle('flipped',flipped); }
  function go(dir){
    flipped=false; var n=deck.length, prev=idx; idx=(idx+dir+n)%n;
    var card=ov.querySelector('.rmfc-card'); card.classList.remove('slideL','slideR'); void card.offsetWidth;
    card.classList.add(dir>0?'slideL':'slideR'); render();
    if(dir>0 && idx===0 && prev===n-1){ ov.querySelector('.rmfc-done').classList.add('show'); }
  }
  function shuffle(){ for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=order[i];order[i]=order[j];order[j]=t;} idx=0;flipped=false;ov.querySelector('.rmfc-done').classList.remove('show');render();toast('🔀 Barajado'); }
  function restart(){ order=deck.map(function(_,i){return i;});idx=0;flipped=false;ov.querySelector('.rmfc-done').classList.remove('show');render();toast('↻ Reiniciado'); }
  function closeGame(){ ov.classList.remove('show'); document.body.style.overflow=''; }
  function toast(m){ var t=ov.querySelector('.rmfc-toast'); if(!t){t=document.createElement('div');t.className='rmfc-toast';ov.querySelector('.rmfc-panel').appendChild(t);} t.textContent=m;t.classList.add('show');clearTimeout(t._tm);t._tm=setTimeout(function(){t.classList.remove('show');},950); }
  function openGame(grid,t){
    deck=buildDeck(grid); if(!deck.length) return;
    title=t||'Flashcards'; order=deck.map(function(_,i){return i;});
    if(grid.dataset && grid.dataset.shuffle){ for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=order[i];order[i]=order[j];order[j]=x;} }
    idx=0; flipped=false; ensureOverlay(); ov.querySelector('.rmfc-done').classList.remove('show');
    ov.classList.add('show'); document.body.style.overflow='hidden'; render();
  }
  RepassoMed.playDeck=function(g){ if(g && !g.classList.contains('fc-grid')){var w=g.closest('.rmfc-launch');g=w?w.querySelector('.fc-grid'):null;} if(g) openGame(g, g.dataset.deckTitle||'Flashcards'); };

  function setupDecks(scope){
    scope.querySelectorAll('.fc-grid').forEach(function(grid){
      if(grid.dataset.rmDeck) return; grid.dataset.rmDeck='1';
      var n=grid.querySelectorAll('.flashcard').length; if(!n) return;
      var t='Flashcards', el=grid.previousElementSibling;
      while(el){ if(/^H[1-6]$/.test(el.tagName)||el.tagName==='SUMMARY'){ t=el.textContent.replace(/^[^0-9A-Za-zÁÉÍÓÚÑáéíóúñ¿]+/, '').replace(/\s*\(\d+\)\s*$/, '').trim()||t; break; } el=el.previousElementSibling; }
      grid.dataset.deckTitle=t;
      var ico=grid.dataset.shuffle?'🎲':'🎴';
      var sub=grid.dataset.shuffle?(n+' vistas · orden aleatorio · la cuenta sigue'):(n+' cartas · girar · navegar · barajar');
      var wrap=document.createElement('div'); wrap.className='rmfc-launch'+(grid.dataset.shuffle?' rmfc-roulette':'');
      wrap.innerHTML='<div class="rmfc-cover"><div class="rmfc-cover-ico">'+ico+'</div>'
        +'<div class="rmfc-cover-meta"><div class="rmfc-cover-t">'+t+'</div><div class="rmfc-cover-n">'+sub+'</div></div>'
        +'<button class="rmfc-play" type="button">▶ Jugar</button></div>';
      grid.style.display='none'; grid.parentNode.insertBefore(wrap, grid);
      wrap.querySelector('.rmfc-play').addEventListener('click',function(){ openGame(grid,t); });
    });
  }

  var _orig=RepassoMed.enhanceAll;
  RepassoMed.enhanceAll=function(){
    if(_orig) try{ _orig(); }catch(e){ console.error(e); }
    injectCSS();
    try{ setupDecks(document); }catch(e){ console.error('decks',e); }
    try{ document.querySelectorAll('.rmatlas').forEach(initAtlas); }catch(e){ console.error('atlas',e); }
    /* Reestima DEPOIS dos decks: é aqui que as `.fc-grid` viram
       `display:none` e a seção fica muito mais baixa do que a contagem
       feita no enhanceTab supunha. */
    try{
      if (RepassoMed.estimarAlturas)
        document.querySelectorAll('#materias-container > .tab-content')
          .forEach(RepassoMed.estimarAlturas);
    }catch(e){ console.error('alturas',e); }
  };
  RepassoMed.initAtlas=initAtlas;
})();
/* =====================================================================
   GLOSARIO · NOTA LATERAL v3   (reemplaza el "portal" modal anterior)
   - NO oscurece la página · NO centra · NO bloquea el scroll
   - Se abre pegado al término, como una nota al margen
   - Siempre por encima de todo (z-index máximo), nunca recortada
   - Se cierra al tocar de nuevo el término, al tocar fuera o con Esc
   ===================================================================== */
(function(){
  /* «rmc-gl» é o nome CANÔNICO do v4: qualquer matéria nova só precisa usar
     essa classe para ganhar o glossário, sem tocar aqui. Os prefixos antigos
     seguem na lista porque as matérias já publicadas usam os deles — e
     adoptCuaderno() de todo modo acrescenta rmc-gl a todos eles. */
  var GL='[class~="rmc-gl"],[class~="em-gl"],[class~="f2-gl"],[class~="s2-gl"],'
        +'[class~="sm-gl"],[class~="hi-gl"]';
  var note=null, anchor=null;

  function css(){
    if(document.getElementById('rm-gl-note-css')) return;
    var s=document.createElement('style'); s.id='rm-gl-note-css';
    s.textContent=
      /* ⚠️ position:FIXED, não absolute.
         O «responsive pack» aplica html,body{overflow-x:hidden}, o que
         transforma o body num contexto de recorte: um filho absoluto
         era cortado ou ficava atrás do conteúdo. Fixo em coordenadas de
         viewport, o post-it não depende mais disso.
         E, quando o navegador suporta, ele vai para a TOP LAYER via
         popover — aí nenhum z-index de card consegue passar na frente,
         sem escurecer nada e continuando a ver a página por trás. */
      '#rm-gl-note{position:fixed;z-index:2147483000;display:none;'
      +'inset:auto;right:auto;bottom:auto;margin:0;'
      +'width:min(320px,calc(100vw - 24px));max-height:60vh;overflow:auto;'
      +'background:linear-gradient(175deg,#fff8c9,#ffeea0);color:#4a3c10;'
      +'border:1px solid #e8d77a;border-radius:13px;padding:.95rem 1rem .8rem;'
      +'font:400 .9rem/1.55 var(--font-body,-apple-system,system-ui,sans-serif);'
      +'box-shadow:0 12px 32px rgba(19,49,79,.22);animation:rmGlIn .14s ease-out}'
      +'#rm-gl-note.on{display:block}'
      +'#rm-gl-note:popover-open{display:block}'
      +'#rm-gl-note::backdrop{background:transparent}'
      +'#rm-gl-note b:first-child{display:block;font-family:var(--font-display,inherit);'
      +'font-size:.97rem;font-weight:800;color:#6b5310;margin:0 0 .35rem}'
      +'#rm-gl-note b{color:#5c4a12}#rm-gl-note em{font-style:italic;color:#7a6420}'
      +'#rm-gl-note .rmc-gl-close,#rm-gl-note .em-gl-close,#rm-gl-note .f2-gl-close,'
      +'#rm-gl-note .s2-gl-close,'
      +'#rm-gl-note .sm-gl-close,#rm-gl-note .hi-gl-close{display:block;margin-top:.6rem;'
      +'font-family:var(--font-mono,monospace);font-size:.56rem;letter-spacing:.07em;'
      +'text-transform:uppercase;color:#8a7420;text-align:right}'
      +'@keyframes rmGlIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}'
      +'[class~="rmc-gl"].on,[class~="em-gl"].on,[class~="f2-gl"].on,[class~="s2-gl"].on,'
      +'[class~="sm-gl"].on,'
      +'[class~="hi-gl"].on{background:#ffe9a8;border-radius:4px}';
    document.head.appendChild(s);
    var h=document.createElement('style'); h.id='rm-gl-hideinflow';
    h.textContent='[class~="rmc-gl"]>i,[class~="em-gl"]>i,[class~="f2-gl"]>i,'
      +'[class~="s2-gl"]>i,'
      +'[class~="sm-gl"]>i,[class~="hi-gl"]>i{display:none!important}';
    document.head.appendChild(h);
  }

  function build(){
    if(note) return;
    css();
    note=document.createElement('div'); note.id='rm-gl-note';
    note.setAttribute('role','note');
    // popover «manual»: nós controlamos abrir/fechar; o navegador só
    // garante que ele seja desenhado acima de tudo (top layer).
    if(typeof note.showPopover==='function'){
      try{ note.setAttribute('popover','manual'); }catch(_){}
    }
    document.body.appendChild(note);
    note.addEventListener('click',function(e){ e.stopPropagation(); });
  }

  function place(){
    if(!note||!anchor||!note.classList.contains('on')) return;
    var r=anchor.getBoundingClientRect();
    var vw=document.documentElement.clientWidth;
    var vh=document.documentElement.clientHeight;
    var nw=note.offsetWidth, nh=note.offsetHeight, gap=10, m=12;
    // coordenadas de VIEWPORT (position:fixed) — sem pageXOffset
    var left, top;
    if(r.right+gap+nw <= vw-m){ left=r.right+gap; top=r.top-6; }        // à direita
    else if(r.left-gap-nw >= m){ left=r.left-gap-nw; top=r.top-6; }      // à esquerda
    else { left=Math.min(Math.max(m, r.left), vw-nw-m); top=r.bottom+gap; }
    if(top+nh > vh-m) top=Math.max(m, vh-nh-m);
    if(top < m) top=m;
    note.style.left=left+'px'; note.style.top=top+'px';
    // se o termo saiu da tela na rolagem, o post-it acompanha fechando
    if(r.bottom < 0 || r.top > vh) close();
  }

  function open(gl){
    build();
    var i=gl.querySelector(':scope > i');
    note.innerHTML = i ? i.innerHTML : '';
    anchor=gl; note.classList.add('on');
    note.style.left='-9999px'; note.style.top='0';
    if(note.hasAttribute('popover')){
      try{ if(!note.matches(':popover-open')) note.showPopover(); }catch(_){}
    }
    place();
  }
  function close(){
    if(note){
      note.classList.remove('on');
      if(note.hasAttribute('popover')){
        try{ if(note.matches(':popover-open')) note.hidePopover(); }catch(_){}
      }
    }
    anchor=null;
    document.querySelectorAll(GL).forEach(function(g){ g.classList.remove('on'); });
  }

  css();

  document.addEventListener('click',function(e){
    if(note && e.target.closest && e.target.closest('#rm-gl-note')) return;
    var gl=e.target.closest && e.target.closest(GL);
    if(!gl){ close(); return; }
    // Las materias antiguas traen onclick="this.classList.toggle('on')" en el
    // propio término. Las nuevas usan sólo <span class="rmc-gl"> — sin JS en
    // el fragmento, como manda el padrão v4. Si no hay handler inline, la
    // alternancia la hacemos acá; si lo hay, no tocamos nada para no
    // alternar dos veces y anular el efecto.
    if(!gl.getAttribute('onclick')) gl.classList.toggle('on');
    setTimeout(function(){
      if(gl.classList.contains('on')) open(gl); else close();
    },0);
  },false);

  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  window.addEventListener('scroll',place,true);
  window.addEventListener('resize',place);
})();

/* =====================================================================
   RESPONSIVE PACK  ·  tablet (prioridad) y móvil
   Aditivo: no reescribe styles.css, sólo corrige lo que se rompió con
   el diseño de cuaderno/post-its/cards en pantallas chicas.
   ===================================================================== */
(function(){
  if(document.getElementById('rm-responsive-pack')) return;
  var s=document.createElement('style'); s.id='rm-responsive-pack';
  s.textContent=
  /* nunca scroll horizontal en toda la app */
  'html,body{max-width:100%;overflow-x:hidden}'
  +'img,svg,video,canvas{max-width:100%;height:auto}'
  /* las tablas siempre pueden deslizarse en vez de romper el layout */
  +'.em-scroll,.hi-scroll,.f2-scroll,.s2-scroll{width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}'
  +'.em-scroll>table,.hi-scroll>table,.f2-scroll>table,.s2-scroll>table{min-width:520px}'
  /* ---------- TABLET ---------- */
  +'@media (max-width:1024px){'
  +' .container{padding-left:1.15rem;padding-right:1.15rem}'
  +' .fc-grid{grid-template-columns:repeat(auto-fit,minmax(215px,1fr))}'
  +' .em-simple,.hi-simple,.em-flow,.hi-flow{grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}'
  +'}'
  /* ---------- MÓVIL ---------- */
  +'@media (max-width:680px){'
  +' .container{padding-left:.95rem;padding-right:.95rem;border-radius:14px}'
  +' h1{font-size:1.5rem;line-height:1.25}'
  +' h2{font-size:1.24rem;line-height:1.3}'
  +' h3{font-size:1.05rem}'
  +' body{font-size:.96rem}'
  /* pilas de una columna: se leen mejor que cajas apretadas */
  +' .fc-grid{grid-template-columns:1fr}'
  +' .em-simple,.hi-simple,.em-flow,.hi-flow,.f2-simple{display:grid;grid-template-columns:1fr;gap:.6rem}'
  +' .em-step,.hi-step{width:auto}'
  /* las flechas del flujo miran hacia abajo en vertical */
  +' .em-flow .em-step:not(:last-child):after,.hi-flow .hi-step:not(:last-child):after{'
  +'  content:"↓";display:block;text-align:center;margin:.3rem 0 -.2rem;opacity:.5}'
  +' .em-bankstats,.hi-bankstats{grid-template-columns:repeat(2,1fr);gap:.5rem}'
  +' .illustration{padding:.6rem}'
  +' .quiz-item,.key-box,.em-postit,.hi-postit{padding:.9rem}'
  +' .options li{padding:.55rem .7rem}'
  +' .reveal-btn{width:100%}'
  +' #rm-gl-note{width:calc(100vw - 20px);max-height:52vh}'
  +'}';
  document.head.appendChild(s);
})();