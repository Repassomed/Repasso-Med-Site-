#!/usr/bin/env python3
"""Análise técnico-didática de cada matéria (SOMENTE LEITURA — não edita nada).

Uso:
  analise.py                      # imprime relatório Markdown (tabelas + problemas)
  analise.py --out ARQ.md         # grava o relatório
  analise.py --json ARQ.json      # grava as métricas brutas
  analise.py --only toxicologia   # uma matéria (slug do arquivo, sem .html)
Só usa a biblioteca padrão. Heurísticas: ver README.md desta pasta.
"""
import re, sys, os, glob, json, argparse, statistics, collections, html as H

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
AT = os.path.join(ROOT, 'Repasso-Med-Site--main', 'Atual - Copia')
DIR = os.path.join(AT, 'netlify', 'functions', 'materias-privadas')

NUM = {'un':1,'uno':1,'una':1,'dos':2,'tres':3,'cuatro':4,'cinco':5,'seis':6,'siete':7,'ocho':8,'nueve':9,
       'diez':10,'once':11,'doce':12,'trece':13,'catorce':14,'quince':15,'dieciséis':16,'diecisiete':17,
       'dieciocho':18,'diecinueve':19,'veinte':20,'veintiuno':21,'veintiún':21,'veintidós':22,'veintitrés':23,
       'veinticuatro':24,'veinticinco':25,'veintiséis':26,'veintisiete':27,'veintiocho':28,'veintinueve':29,
       'treinta':30,'cuarenta':40,'cincuenta':50}
TEN = {'treinta':30,'cuarenta':40,'cincuenta':50,'sesenta':60}
def num(tok):
    tok = tok.lower().strip()
    if tok.isdigit(): return int(tok)
    return NUM.get(tok)
def num_phrase(p):
    p = p.lower().strip()
    m = re.match(r'(\w+) y (\w+)$', p)
    if m and m.group(1) in TEN and num(m.group(2)): return TEN[m.group(1)] + num(m.group(2))
    return num(p)

def strip_noise(s):
    s = re.sub(r'<!--.*?-->', ' ', s, flags=re.S)
    s = re.sub(r'<(script|style)\b.*?</\1>', ' ', s, flags=re.S|re.I)
    return s
def text(s):
    s = re.sub(r'<svg\b.*?</svg>', ' ', s, flags=re.S|re.I)
    s = re.sub(r'<[^>]+>', ' ', s)
    return re.sub(r'\s+', ' ', H.unescape(s)).strip()
def words(s): return len(text(s).split())

SEC = re.compile(r'<section\b([^>]*)>', re.I)
ITEM = re.compile(r'<div class="quiz-item(?: interactive)?"(?:\s+(?:id="([^"]*)"|[a-z-]+="[^"]*"))*\s*>')
TOK = re.compile(r'<div\b|</div\s*>')
def end_div(h, start):
    d = 0
    for m in TOK.finditer(h, start):
        d += 1 if m.group().startswith('<div') else -1
        if d == 0: return m.end()
    return len(h)

ABSOL = re.compile(r'\b(siempre|nunca|todos|todas|ning[uú]n[oa]?|exclusivamente|únicamente|solamente|jam[aá]s|en todos los casos|invariablemente)\b', re.I)
PT = re.compile(r'(\b(não|você|vocês|também|então|são|está|estão|porém|mas sim|ainda|muito|tem que|fazer|aluno|matéria|conteúdo)\b|ção\b|ções\b)', re.I)
# palavras que também existem em castelhano → excluídas da heurística PT
BACK = [
 ('PR #', re.compile(r'\bPR\s*#?\d{2,}|\bpull request\b', re.I)),
 ('issue #', re.compile(r'\bissue\s*#?\d+', re.I)),
 ('Claude/Codex/ChatGPT/Anthropic', re.compile(r'\b(Claude|Codex|ChatGPT|Anthropic|GPT-?\d)\b')),
 ('8-A / Cartão de Merge / Lei G0', re.compile(r'(\b8-A\.\d|Cart[aã]o de Merge|LEI G0|\bG0 §)')),
 ('FIXME/TBD/«a conferir»', re.compile(r'\b(FIXME|TBD|PENDIENTE DE CONFERIR|A CONFERIR)\b')),
 ('alega o professor cobra/cai', re.compile(r'(el profesor (cobra|toma|suele tomar)|la cátedra (cobra|toma)|cae (siempre )?en (el )?(examen|parcial|prueba)|suele caer)', re.I)),
]
CATEDRA = re.compile(r'\b(la c[aá]tedra|la diapositiva|el slide|la docente|el docente|el profesor|la profesora)\b', re.I)

def analyse(path):
    slug = os.path.basename(path)[:-5]
    raw = open(path, encoding='utf8', errors='replace').read()
    h = strip_noise(raw)
    R = {'slug': slug, 'kb': round(len(raw)/1024)}
    # ---- seções
    ms = list(SEC.finditer(h))
    secs = []
    for i, m in enumerate(ms):
        end = ms[i+1].start() if i+1 < len(ms) else len(h)
        attrs = m.group(1)
        sid = (re.search(r'id="([^"]*)"', attrs) or [None, ''])[1]
        body = h[m.end():end]
        h2 = re.search(r'<h2[^>]*>(.*?)</h2>', body, re.S)
        title = text(h2.group(1)) if h2 else ''
        if not title:
            mk = re.search(r'section-marker-num">(.*?)</span>', body, re.S)
            title = text(mk.group(1)) if mk else ''
        sid = sid or ('sec%d' % (i + 1))
        secs.append(dict(id=sid, hidden=' hidden' in attrs, title=title, body=body,
                         cls=(re.search(r'class="([^"]*)"', attrs) or [None, ''])[1]))
    bank = [s for s in secs if 'rmc-bank-head' in s['body'] or re.search(r'banco|^prova-', s['id'] or '', re.I) or re.search(r'banco (general|de preguntas)', s['title'], re.I)]
    AUX = re.compile(r'flashcard|mazo|cierre|portada|biblio|intro$|ap2intro|glosar|cheat|resumen-final', re.I)
    allb = [s for s in secs if s not in bank and not s['hidden'] and s['cls'] != 'hero' and 'container' in s['cls']
              and (s['title'] or 'quiz-item' in s['body'] or 'flashcard' in s['body'])]
    blocks = [b for b in allb if not AUX.search(b['id'] or '')]
    R_aux = [(b['id'], b['title'][:50]) for b in allb if AUX.search(b['id'] or '')]
    R['auxiliares'] = R_aux; R['n_secoes'] = len(secs); R['n_blocos'] = len(blocks); R['tem_banco'] = bool(bank)
    wc = [words(b['body']) for b in blocks]
    R['palavras_total'] = sum(wc)
    med = statistics.median(wc) if wc else 0
    R['mediana_palavras_bloco'] = int(med)
    curt = [(b['id'], b['title'][:60], w) for b, w in zip(blocks, wc) if med and w < 0.25*med]
    longos = [(b['id'], b['title'][:60], w) for b, w in zip(blocks, wc) if med and w > 3*med]
    R['blocos_curtos'] = curt; R['blocos_longos'] = longos
    sem_dc, sem_q, sem_fc = [], [], []
    for b in blocks:
        bl = b['body'].lower()
        # «desde cero» em qualquer h3/h4/h5/strong/summary ou texto de cartão
        if not re.search(r'desde cero|desde el cero', bl): sem_dc.append((b['id'], b['title'][:60]))
        if 'quiz-item' not in bl: sem_q.append((b['id'], b['title'][:60]))
        if 'class="flashcard"' not in bl: sem_fc.append((b['id'], b['title'][:60]))
    R['blocos_sem_desde_cero'] = sem_dc; R['blocos_sem_questoes'] = sem_q; R['blocos_sem_flashcards'] = sem_fc
    R['n_desde_cero'] = len(re.findall(r'desde cero', h, re.I))
    R['titulos'] = [(b['id'], b['title'][:80]) for b in blocks]
    # ---- questões
    def items_of(body, prefix=''):
        out = []
        for n, m in enumerate(ITEM.finditer(body), 1):
            e = end_div(body, m.start())
            out.append((m.group(1) or '%s#%d' % (prefix, n), body[m.start():e]))
        return out
    def qinfo(qid, it):
        tags = re.findall(r'<span class="quiz-tag ([^"]*)">([^<]*)</span>', it)
        exam = any(('oficial' in c.split()) or ('basada' in c.split()) or ('prova-real' in c.split()) or
                   ('basada en preguntas de examen' in t.lower()) or ('cayó en examen' in t.lower()) for c, t in tags)
        dc = re.match(r'<div class="quiz-item[^>]*data-correct="([a-eA-E])"', it)
        tf = 'tf-buttons' in it
        opts = [re.sub(r'^[A-Ea-e]\)\s*', '', text(x)) for x in re.findall(r'<li[^>]*>(.*?)</li>', it.split('class="answer"')[0], re.S)]
        ans_html = it.split('class="answer"', 1)[1] if 'class="answer"' in it else ''
        strong = re.search(r'<strong>(.*?)</strong>', ans_html, re.S)
        letter = None
        if tf:
            t = text(strong.group(1)).upper() if strong else ''
            letter = 'V' if t.startswith('VERDAD') else 'F' if t.startswith('FALS') else None
        elif dc:
            letter = dc.group(1).lower()
        elif strong:
            mm = re.match(r'\s*([a-eA-E])[\)\.]', text(strong.group(1)))
            letter = mm.group(1).lower() if mm else None
        expl = words(ans_html)
        clue_long = clue_abs = False
        if not tf and letter and len(opts) >= 3:
            idx = ord(letter) - 97
            lens = [len(o) for o in opts]
            if idx < len(opts):
                srt = sorted(lens, reverse=True)
                clue_long = lens[idx] == srt[0] and srt[0] > 1.35 * srt[1] and srt[0] > 60
                ab = [bool(ABSOL.search(o)) for o in opts]
                clue_abs = ab[idx] and sum(ab) == 1
        qtxt = re.search(r'class="quiz-question"[^>]*>(.*?)</p>', it, re.S)
        key = re.sub(r'[^a-z0-9áéíóúñ]+', '', re.sub(r'^(pregunta complementaria|basada en preguntas de examen|verdadero o falso|opci[oó]n m[uú]ltiple|mcq|v/f)[ ·]*', '', text(qtxt.group(1)).lower()))[:120] if qtxt else ''
        return dict(key=key, id=qid, exam=exam, tf=tf, open=(not tf and len(opts) == 0), nopts=len(opts), letter=letter, expl=expl,
                    clue_long=clue_long, clue_abs=clue_abs, has_btn=('reveal-btn' in it or tf))
    blk_q, bank_q = [], []
    per_block = collections.OrderedDict()
    for b in blocks:
        its = [qinfo(i, t) for i, t in items_of(b['body'], b['id'])]
        per_block[b['id']] = its; blk_q += its
    for b in bank:
        bank_q += [qinfo(i, t) for i, t in items_of(b['body'], 'banco:' + str(b['id']))]
    # itens fora de qualquer seção reconhecida
    all_items = [m.group(1) or '' for m in ITEM.finditer(h)]
    R['q_total_arquivo'] = len(all_items)
    R['q_blocos'] = len(blk_q); R['q_banco'] = len(bank_q)
    R['q_exame_blocos'] = sum(q['exam'] for q in blk_q); R['q_compl_blocos'] = len(blk_q) - R['q_exame_blocos']
    R['q_exame_banco'] = sum(q['exam'] for q in bank_q)
    R['q_vf_blocos'] = sum(q['tf'] for q in blk_q)
    R['q_abertas_blocos'] = sum(q['open'] for q in blk_q)
    R['q_sem_resposta_parseada'] = [q['id'] for q in blk_q + bank_q if q['letter'] is None and not q['open']]
    R['q_sem_explicacao'] = [q['id'] for q in blk_q + bank_q if q['expl'] < 25 and not q['open']]
    R['q_sem_botao'] = [q['id'] for q in blk_q + bank_q if not q['has_btn']]
    nopt = collections.Counter(q['nopts'] for q in blk_q if not q['tf']); R['n_alternativas'] = dict(nopt)
    def dist(qs, kind):
        c = collections.Counter(q['letter'] for q in qs if q['letter'] and (q['tf'] == (kind == 'tf')))
        return dict(c)
    R['gabarito_mc_blocos'] = dist(blk_q, 'mc'); R['gabarito_vf_blocos'] = dist(blk_q, 'tf')
    mc = [q for q in blk_q if not q['tf'] and not q['open'] and q['letter']]
    if mc:
        top, n = collections.Counter(q['letter'] for q in mc).most_common(1)[0]
        R['gabarito_top'] = (top, round(100*n/len(mc)))
    else: R['gabarito_top'] = None
    # sequências longas da mesma letra (≥5 seguidas) por bloco
    seqs = []
    for bid, its in per_block.items():
        run, prev = 0, None
        for q in its:
            if q['letter'] and q['letter'] == prev and not q['tf']: run += 1
            else: run = 1
            prev = q['letter'] if not q['tf'] else None
            if run == 5: seqs.append((bid, prev))
    R['sequencias_mesma_letra'] = seqs
    R['pista_longa'] = [q['id'] for q in blk_q if q['clue_long']]
    R['pista_absoluto'] = [q['id'] for q in blk_q if q['clue_abs']]
    mcn = max(1, len(mc))
    R['pct_pista_longa'] = round(100*len(R['pista_longa'])/mcn)
    # ids duplicados de questão
    cq = collections.Counter(all_items); R['ids_questao_duplicados'] = [k for k, v in cq.items() if v > 1 and k]
    # contagens declaradas
    decl = []
    for bid, its in per_block.items():
        b = next(x for x in blocks if x['id'] == bid)
        m = re.search(r'<div class="quiz-section">\s*<h3>.*?</h3>\s*<p>(.*?)</p>', b['body'], re.S)
        if not m or not its: continue
        p = text(m.group(1))
        if not re.search(r'pregunta|cuesti', p, re.I) or re.match(r'\s*[a-e]\)', p): continue
        tm = re.match(r'([\wáéíóú ]+?) (?:preguntas|cuestiones)', p, re.I)
        t = num_phrase(tm.group(1)) if tm else None
        em = re.search(r'([\wáéíóú]+) basadas? en ex', p, re.I)
        e = num(em.group(1)) if em else None
        real_t = len(its); real_e = sum(q['exam'] for q in its)
        if t is not None and t != real_t: decl.append((bid, 'total declarado %d ≠ real %d' % (t, real_t)))
        if e is not None and e != real_e: decl.append((bid, 'basadas declaradas %d ≠ reais %d' % (e, real_e)))
    for b in bank:
        stats = re.search(r'rmc-bank-stats">(.*?)</div>', b['body'], re.S)
        if stats:
            n = re.search(r'(\d+)\s+preguntas', text(stats.group(1)))
            if n and int(n.group(1)) != len(bank_q): decl.append((b['id'], 'banco declara %s ≠ real %d' % (n.group(1), len(bank_q))))
        # subtítulos «(N preguntas)»
        subs = re.findall(r'rmc-bank-sub">(.*?)</h3>', b['body'], re.S)
        parts = re.split(r'<h3 class="rmc-bank-sub">', b['body'])[1:]
        for sub, part in zip(subs, parts):
            n = re.search(r'\((\d+) preguntas?\)', text(sub))
            real = len(ITEM.findall(part))
            if n and int(n.group(1)) != real: decl.append((b['id'], '«%s» declara %s ≠ real %d' % (text(sub)[:40], n.group(1), real)))
    R['contagens_incoerentes'] = decl
    # banco × blocos
    if bank:
        bk = collections.Counter(q['key'] for q in bank_q if q['key'])
        bl = collections.Counter(q['key'] for q in blk_q if q['key'])
        R['n_bloco_fora_do_banco'] = sum(1 for q in blk_q if q['key'] and q['key'] not in bk)
        R['bloco_fora_do_banco'] = [q['id'] for q in blk_q if q['key'] and q['key'] not in bk][:6]
        R['n_banco_sem_bloco'] = sum(1 for q in bank_q if q['key'] and q['key'] not in bl)
        R['banco_sem_origem_bloco'] = [q['id'] for q in bank_q if q['key'] and q['key'] not in bl][:6]
    # ---- recursos
    R['flashcards'] = len(re.findall(r'class="flashcard"', h))
    R['svg'] = len(re.findall(r'<svg\b', h)); R['img'] = len(re.findall(r'<img\b', h))
    R['tabelas'] = len(re.findall(r'<table\b', h))
    R['fluxos_cards'] = len(re.findall(r'class="(?:rmc-flow|pattern-card)', h))
    R['mapa_mental'] = len(re.findall(r'(mindmap|mapa-mental|mapa_mental|mm-node|mapamental)', h, re.I))
    R['glossario'] = len(re.findall(r'class="rmc-gl"', h)); R['glosario_tit'] = bool(re.search(r'<h[23][^>]*>[^<]*glosario', h, re.I))
    R['ilustracoes'] = len(re.findall(r'class="illustration"', h))
    R['postits_margens'] = len(re.findall(r'class="rmc-(?:postit|margin)', h))
    # ---- técnico
    ids = re.findall(r'\sid="([^"]+)"', h)
    cnt = collections.Counter(ids); R['ids_duplicados'] = sorted(k for k, v in cnt.items() if v > 1)
    idset = set(ids)
    hrefs = re.findall(r'href="#([^"]+)"', h)
    R['ancoras_mortas'] = sorted(set(x for x in hrefs if x not in idset))
    imgs = re.findall(r'<img\b[^>]*\ssrc="([^"]+)"', h)
    miss = []
    for s in imgs:
        if s.startswith(('data:', 'http', '//', '{')): continue
        cands = [os.path.join(AT, s.lstrip('/')), os.path.join(DIR, s), os.path.join(AT, 'assets', s)]
        if not any(os.path.exists(c) for c in cands): miss.append(s)
    R['imagens_ausentes'] = sorted(set(miss))[:20]; R['n_imagens_ausentes'] = len(set(miss))
    opened = lambda t: len(re.findall(r'<%s\b' % t, re.sub(r'<svg\b.*?</svg>', '', h, flags=re.S)))
    closed = lambda t: len(re.findall(r'</%s\s*>' % t, re.sub(r'<svg\b.*?</svg>', '', h, flags=re.S)))
    bal = {t: (opened(t), closed(t)) for t in ('div', 'section', 'ul', 'table', 'p', 'button')}
    R['desbalanceio_html'] = {t: v for t, v in bal.items() if v[0] != v[1]}
    vis = re.sub(r'<svg\b.*?</svg>', ' ', h, flags=re.S)
    vis = re.sub(r'<[^>]+>', ' \n', vis); vis = H.unescape(vis)
    pt = collections.Counter(m.group(0).lower() for m in PT.finditer(vis))
    # «mas sim»,«está»,«fazer» etc. podem ser falsos positivos: ção/ções + não/você são os fortes
    forte = {k: v for k, v in pt.items() if k in ('não', 'você', 'vocês', 'também', 'então', 'são', 'estão', 'porém', 'ção', 'ções', 'aluno', 'matéria', 'conteúdo', 'fazer', 'ainda', 'muito')}
    R['portugues_suspeito'] = dict(sorted(forte.items(), key=lambda x: -x[1])[:8])
    bk = {}
    for nome, rx in BACK:
        n = len(rx.findall(vis))
        if n: bk[nome] = n
    R['bastidor'] = bk
    R['cita_catedra'] = len(CATEDRA.findall(vis))
    R['basada_em_exame_tag'] = len(re.findall(r'Basada en preguntas de examen', vis))
    R['pregunta_oficial'] = len(re.findall(r'Pregunta oficial', vis))
    return R

def registry():
    gm = open(os.path.join(AT, 'netlify', 'functions', 'get-materia.js'), encoding='utf8').read()
    files = set(re.findall(r"'[a-z0-9-]+':\s*'([a-z0-9-]+)\.html'", gm))
    idx = open(os.path.join(AT, 'index.html'), encoding='utf8').read()
    idx_slugs = set(re.findall(r"slug:\s*'([a-z0-9-]+)'", idx))
    slugs = set(re.findall(r"^\s*'([a-z0-9-]+)':\s*'[a-z0-9-]+\.html'", gm, re.M))
    return slugs, files, idx_slugs

def md(results, only=None):
    L = []
    slugs, files, idx_slugs = registry()
    present = {r['slug'] for r in results}
    L.append('## 0. Catálogo × arquivos\n')
    L.append('| Item | Situação |\n|---|---|')
    L.append('| arquivos em `materias-privadas/` | %d |' % len(present))
    L.append('| slugs em `get-materia.js` (FILES) | %d |' % len(slugs))
    L.append('| slugs em `index.html` (catálogo) | %d |' % len(idx_slugs))
    L.append('| arquivo existe, **não** registrado em get-materia | %s |' % (', '.join(sorted(present - slugs)) or '—'))
    L.append('| registrado em get-materia, **sem** arquivo | %s |' % (', '.join(sorted(slugs - present)) or '—'))
    L.append('| em `index.html`, não em get-materia | %s |' % (', '.join(sorted(idx_slugs - slugs)) or '—'))
    L.append('| em get-materia, não em `index.html` | %s |' % (', '.join(sorted(slugs - idx_slugs)) or '—'))
    L.append('')
    R = sorted(results, key=lambda r: r['slug'])
    L.append('## 1. Estrutura\n')
    L.append('| Matéria | KB | Blocos | Palavras | Mediana/bloco | Curtos | Longos | Sem «desde cero» | Sem questões | Sem flashcards |\n|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|')
    for r in R:
        L.append('| %s | %d | %d | %d | %d | %d | %d | %d | %d | %d |' % (r['slug'], r['kb'], r['n_blocos'], r['palavras_total'], r['mediana_palavras_bloco'],
            len(r['blocos_curtos']), len(r['blocos_longos']), len(r['blocos_sem_desde_cero']), len(r['blocos_sem_questoes']), len(r['blocos_sem_flashcards'])))
    L.append('\nSeções auxiliares (portada, mazo, cierre, bibliografia…) não entram nas colunas acima: ' + '; '.join('%s: %s' % (r['slug'], ', '.join(i for i, _ in r['auxiliares'])) for r in R if r['auxiliares']) + '\n')
    L.append('\n## 2. Questões\n')
    L.append('| Matéria | Q blocos | Baseadas em exame | Complem. | V/F | Abertas | Banco geral | Q banco | Sem explicação | Gabarito (letra mais frequente, MC) | Seq. ≥5 iguais | Pista: correta = mais longa | Pista: única c/ absoluto | Contagens incoerentes |\n|---|--:|--:|--:|--:|--:|:-:|--:|--:|:-:|--:|--:|--:|--:|')
    for r in R:
        g = r['gabarito_top']
        L.append('| %s | %d | %d | %d | %d | %d | %s | %d | %d | %s | %d | %d (%d%%) | %d | %d |' % (r['slug'], r['q_blocos'], r['q_exame_blocos'], r['q_compl_blocos'], r['q_vf_blocos'], r['q_abertas_blocos'],
            'sim' if r['tem_banco'] else 'não', r['q_banco'], len(r['q_sem_explicacao']), ('%s %d%%' % g) if g else '—',
            len(r['sequencias_mesma_letra']), len(r['pista_longa']), r['pct_pista_longa'], len(r['pista_absoluto']), len(r['contagens_incoerentes'])))
    L.append('\n## 3. Recursos\n')
    L.append('| Matéria | Flashcards | SVG | `<img>` | Ilustrações | Tabelas | Fluxos/cards | Mapa mental | Glossário (termos) | Post-its/margens |\n|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|')
    for r in R:
        L.append('| %s | %d | %d | %d | %d | %d | %d | %d | %d | %d |' % (r['slug'], r['flashcards'], r['svg'], r['img'], r['ilustracoes'], r['tabelas'], r['fluxos_cards'], r['mapa_mental'], r['glossario'], r['postits_margens']))
    L.append('\n## 4. Técnico\n')
    L.append('| Matéria | ids duplicados | ids Q duplicados | âncoras mortas | imagens ausentes | HTML desbalanceado | PT suspeito | Bastidor | Cita «cátedra/slide/docente» |\n|---|--:|--:|--:|--:|---|---|---|--:|')
    for r in R:
        L.append('| %s | %d | %d | %d | %d | %s | %s | %s | %d |' % (r['slug'], len(r['ids_duplicados']), len(r['ids_questao_duplicados']), len(r['ancoras_mortas']), r['n_imagens_ausentes'],
            ', '.join('%s %d/%d' % (k, *v) for k, v in r['desbalanceio_html'].items()) or '—',
            ', '.join('%s×%d' % kv for kv in list(r['portugues_suspeito'].items())[:4]) or '—',
            ', '.join('%s×%d' % kv for kv in r['bastidor'].items()) or '—', r['cita_catedra']))
    L.append('\n## 5. Problemas concretos (matéria → bloco → problema)\n')
    for r in R:
        P = []
        for bid, t, w in r['blocos_curtos']: P.append('bloco `%s` «%s»: muito curto (%d palavras; mediana %d)' % (bid, t, w, r['mediana_palavras_bloco']))
        for bid, t, w in r['blocos_longos']: P.append('bloco `%s` «%s»: muito longo (%d palavras; mediana %d)' % (bid, t, w, r['mediana_palavras_bloco']))
        if r['n_desde_cero'] and r['blocos_sem_desde_cero']:
            P.append('blocos sem «desde cero»: ' + ', '.join('`%s`' % b for b, _ in r['blocos_sem_desde_cero'][:12]) + (' …' if len(r['blocos_sem_desde_cero']) > 12 else ''))
        elif not r['n_desde_cero']: P.append('**nenhum** «desde cero» na matéria inteira')
        if r['blocos_sem_questoes']: P.append('blocos sem questões: ' + ', '.join('`%s`' % b for b, _ in r['blocos_sem_questoes'][:12]))
        if r['blocos_sem_flashcards']: P.append('blocos sem flashcards: ' + ', '.join('`%s`' % b for b, _ in r['blocos_sem_flashcards'][:12]))
        if r['q_sem_explicacao']: P.append('questões com explicação < 25 palavras: ' + ', '.join('`%s`' % q for q in r['q_sem_explicacao'][:10]))
        if r['q_sem_resposta_parseada']: P.append('questões cuja resposta correta não foi lida pelo script (formato atípico): %d (ex.: %s)' % (len(r['q_sem_resposta_parseada']), ', '.join('`%s`' % q for q in r['q_sem_resposta_parseada'][:5])))
        if r['gabarito_top'] and r['gabarito_top'][1] >= 40: P.append('gabarito concentrado: letra %s = %d%% das MC' % r['gabarito_top'])
        for bid, l in r['sequencias_mesma_letra'][:6]: P.append('bloco `%s`: ≥5 respostas seguidas na letra %s' % (bid, l))
        if r['pct_pista_longa'] >= 15: P.append('pista: a correta é a mais longa (≥35%% maior) em %d%% das MC (ex.: %s)' % (r['pct_pista_longa'], ', '.join('`%s`' % q for q in r['pista_longa'][:4])))
        if r['pista_absoluto']: P.append('pista: só a correta contém absoluto/qualificador (%d): %s' % (len(r['pista_absoluto']), ', '.join('`%s`' % q for q in r['pista_absoluto'][:5])))
        for bid, msg in r['contagens_incoerentes'][:8]: P.append('`%s`: %s' % (bid, msg))
        if r['tem_banco'] and r.get('n_bloco_fora_do_banco'): P.append('banco geral não cobre %d questões dos blocos (ex.: %s)' % (r['n_bloco_fora_do_banco'], ', '.join('`%s`' % q for q in r['bloco_fora_do_banco'][:4])))
        if r['tem_banco'] and r.get('n_banco_sem_bloco'): P.append('banco tem %d questões sem par (mesmo enunciado) nos blocos (ex.: %s)' % (r['n_banco_sem_bloco'], ', '.join('`%s`' % q for q in r['banco_sem_origem_bloco'][:4])))
        if not r['tem_banco'] and r['q_blocos'] >= 100: P.append('sem banco geral apesar de %d questões em blocos (decisão de produto — 8-A.3)' % r['q_blocos'])
        if r['ids_duplicados']: P.append('ids duplicados (%d): %s' % (len(r['ids_duplicados']), ', '.join('`%s`' % i for i in r['ids_duplicados'][:6])))
        if r['ids_questao_duplicados']: P.append('ids de questão duplicados: ' + ', '.join('`%s`' % i for i in r['ids_questao_duplicados'][:6]))
        if r['ancoras_mortas']: P.append('âncoras internas mortas (%d): %s' % (len(r['ancoras_mortas']), ', '.join('`#%s`' % i for i in r['ancoras_mortas'][:6])))
        if r['n_imagens_ausentes']: P.append('imagens ausentes (%d): %s' % (r['n_imagens_ausentes'], ', '.join('`%s`' % i for i in r['imagens_ausentes'][:4])))
        if r['desbalanceio_html']: P.append('tags desbalanceadas (abre/fecha): ' + ', '.join('%s %d/%d' % (k, *v) for k, v in r['desbalanceio_html'].items()))
        if r['bastidor']: P.append('possíveis restos de bastidor: ' + ', '.join('%s×%d' % kv for kv in r['bastidor'].items()))
        if sum(v for k, v in r['portugues_suspeito'].items() if k in ('não', 'você', 'vocês', 'também', 'então', 'ção', 'ções')) >= 3:
            P.append('possível português no conteúdo: ' + ', '.join('%s×%d' % kv for kv in r['portugues_suspeito'].items()))
        if r['pregunta_oficial']: P.append('rótulo «Pregunta oficial» ×%d (8-A.4 exige comprovação)' % r['pregunta_oficial'])
        if r['flashcards'] == 0: P.append('**sem flashcards**')
        if r['svg'] + r['img'] + r['ilustracoes'] == 0: P.append('sem nenhum SVG/imagem/ilustração')
        if r['tabelas'] == 0: P.append('sem nenhuma tabela')
        L.append('### %s\n' % r['slug'])
        L.extend('- ' + p for p in P) if P else L.append('- (nada a apontar pelas heurísticas)')
        L.append('')
    return '\n'.join(L)

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--out'); ap.add_argument('--json'); ap.add_argument('--only')
    a = ap.parse_args()
    paths = sorted(glob.glob(os.path.join(DIR, '*.html')))
    if a.only: paths = [p for p in paths if os.path.basename(p)[:-5] == a.only]
    res = [analyse(p) for p in paths]
    if a.json: json.dump(res, open(a.json, 'w'), ensure_ascii=False, indent=1)
    out = md(res)
    if a.out: open(a.out, 'w', encoding='utf8').write(out)
    else: print(out)
if __name__ == '__main__': main()
