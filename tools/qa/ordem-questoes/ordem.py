#!/usr/bin/env python3
"""Ordem das questões: «Basada en preguntas de examen» antes das complementares.

Uso:
  ordem.py relatorio [--out ARQ.md]   # gera relatório de todas as matérias
  ordem.py corrigir MATERIA.html      # reordena (estável) cada quiz-section
  ordem.py verificar ANTES.html DEPOIS.html  # prova: só a ordem mudou
Só move quiz-items inteiros dentro do mesmo quiz-section; nada mais é tocado.
"""
import re, sys, glob, os, collections
DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..',
    'Repasso-Med-Site--main', 'Atual - Copia', 'netlify', 'functions', 'materias-privadas')
TOK = re.compile(r'<div\b|</div\s*>')
SEC = re.compile(r'<div class="quiz-section">')
ITEM = re.compile(r'<div class="quiz-item"(?: [^>]*)?>')
TAG = re.compile(r'<span class="quiz-tag ([^"]*)">([^<]*)</span>')

def end_of(html, start):
    """índice logo após o </div> que fecha o <div> em start."""
    d = 0
    for m in TOK.finditer(html, start):
        d += 1 if m.group().startswith('<div') else -1
        if d == 0:
            return m.end()
    raise ValueError('div desbalanceado em %d' % start)

def is_exam(item):
    for cls, txt in TAG.findall(item):
        t = txt.lower()
        if 'oficial' in cls.split() or 'basada' in cls.split() or 'basada en' in t:
            return True
    return False

def sections(html):
    """[(ini, fim, [(ini,fim),...])] — itens de topo de cada quiz-section."""
    out, pos = [], 0
    while True:
        m = SEC.search(html, pos)
        if not m: break
        e = end_of(html, m.start())
        items, p = [], m.end()
        while True:
            im = ITEM.search(html, p, e)
            if not im: break
            ie = end_of(html, im.start())
            items.append((im.start(), ie)); p = ie
        out.append((m.start(), e, items)); pos = e
    return out

def bank_ranges(html):
    return [(m.start(), end_of_section(html, m.start())) for m in re.finditer(r'<section class="container" id="banco(?!fc)[^"]*"', html)]

def end_of_section(html, s):
    i = html.find('</section>', s)
    return i if i >= 0 else len(html)

def analyze(html):
    banks = bank_ranges(html)
    res = []
    for ini, fim, items in sections(html):
        flags = [is_exam(html[a:b]) for a, b in items]
        bad = any((not flags[i]) and any(flags[i+1:]) for i in range(len(flags)))
        inbank = any(a <= ini < b for a, b in banks)
        res.append(dict(ini=ini, n=len(items), exam=sum(flags), bad=bad, bank=inbank, flags=flags, items=items))
    return res

def fix(html):
    res = analyze(html)
    parts, last, moved = [], 0, 0
    for s in res:
        if not s['bad']: continue
        its = [html[a:b] for a, b in s['items']]
        order = [i for i, f in enumerate(s['flags']) if f] + [i for i, f in enumerate(s['flags']) if not f]
        for slot, src in zip(s['items'], order):
            parts.append(html[last:slot[0]]); parts.append(its[src]); last = slot[1]
        moved += 1
    parts.append(html[last:])
    return ''.join(parts), moved

def ids(html):
    return collections.Counter(re.findall(r'<div class="quiz-item"(?: [^>]*)?>', html))

def item_multiset(html):
    return collections.Counter(html[a:b] for _, _, its in sections(html) for a, b in its)

def verificar(antes, depois):
    ok = True
    def chk(c, m):
        nonlocal ok
        print(('OK   ' if c else 'FALHA'), m); ok = ok and c
    sa, sd = sections(antes), sections(depois)
    chk(len(sa) == len(sd), 'mesmo número de quiz-section (%d)' % len(sa))
    chk(item_multiset(antes) == item_multiset(depois), 'multiconjunto de quiz-items (HTML completo) idêntico (%d itens)' % sum(item_multiset(antes).values()))
    # cada seção mantém o mesmo conjunto de itens (bloco e banco coerentes, nada migrou entre grupos)
    chk(all(collections.Counter(antes[a:b] for a, b in x[2]) == collections.Counter(depois[a:b] for a, b in y[2]) for x, y in zip(sa, sd)), 'cada grupo mantém exatamente os mesmos itens')
    chk(len(antes) == len(depois), 'tamanho total do arquivo idêntico')
    # texto fora dos itens idêntico
    def skel(h, ss):
        out, last = [], 0
        for _, _, its in ss:
            for a, b in its: out.append(h[last:a]); last = b
        out.append(h[last:]); return out
    chk(skel(antes, sa) == skel(depois, sd), 'tudo fora dos quiz-items byte a byte idêntico')
    chk(not any(s['bad'] for s in analyze(depois)), 'nenhum grupo fora de ordem depois')
    return ok

def relatorio(out):
    rows, tb, tg = [], 0, 0
    for f in sorted(glob.glob(os.path.join(DIR, '*.html'))):
        html = open(f, encoding='utf-8').read()
        r = analyze(html)
        bb = sum(1 for s in r if s['bad'] and not s['bank']); bk = sum(1 for s in r if s['bad'] and s['bank'])
        rows.append((os.path.basename(f), len(r), sum(s['n'] for s in r), sum(s['exam'] for s in r), bb, bk))
    L = ['# Ordem das questões — relatório (#892)', '',
         'Critério: dentro de cada `quiz-section` (bloco ou grupo do banco geral), um item **sem** rótulo de prova vem antes de um item **com** rótulo de prova (`oficial`/`basada`/«Basada en…»). Gerado por `tools/qa/ordem-questoes/ordem.py relatorio`.', '',
         '| Matéria | Grupos | Questões | Baseadas em prova | Grupos fora de ordem (blocos) | Grupos fora de ordem (banco) | Total |', '|---|--:|--:|--:|--:|--:|--:|']
    for n, g, q, e, bb, bk in sorted(rows, key=lambda r: r[4] + r[5]):
        L.append('| %s | %d | %d | %d | %d | %d | %d |' % (n, g, q, e, bb, bk, bb + bk))
    L.append('| **TOTAL** | %d | %d | %d | %d | %d | %d |' % tuple([sum(r[i] for r in rows) for i in (1, 2, 3, 4, 5)] + [sum(r[4] + r[5] for r in rows)]))
    open(out, 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    print('\n'.join(L))

if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['relatorio']:
        out = a[a.index('--out') + 1] if '--out' in a else 'ORDEM-QUESTOES-RELATORIO.md'
        relatorio(out)
    elif a[:1] == ['corrigir']:
        p = a[1] if os.path.exists(a[1]) else os.path.join(DIR, a[1])
        h = open(p, encoding='utf-8', newline='').read(); n, m = fix(h)
        open(p, 'w', encoding='utf-8', newline='').write(n); print('grupos reordenados:', m)
    elif a[:1] == ['verificar']:
        sys.exit(0 if verificar(open(a[1], encoding='utf-8', newline='').read(), open(a[2], encoding='utf-8', newline='').read()) else 1)
    else:
        print(__doc__)
