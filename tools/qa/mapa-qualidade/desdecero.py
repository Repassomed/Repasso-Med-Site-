#!/usr/bin/env python3
"""Extrai blocos 'Desde cero' (h3/h4) por materia e imprime metricas + amostras. Somente leitura."""
import re, sys, os, html, json
d = sys.argv[1]
def txt(s):
    s = re.sub(r'<[^>]+>', ' ', s); return re.sub(r'\s+', ' ', html.unescape(s)).strip()
res = {}
for f in sorted(os.listdir(d)):
    if not f.endswith('.html') or 'b01-revision' in f: continue
    raw = open(os.path.join(d,f), encoding='utf-8', errors='replace').read()
    raw = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', raw, flags=re.S)
    blocks = []
    for m in re.finditer(r'<h[2-5][^>]*>(?:(?!</h[2-5]>).)*?desde cero(?:(?!</h[2-5]>).)*?</h[2-5]>', raw, flags=re.S|re.I):
        rest = raw[m.end():m.end()+9000]
        n = re.search(r'<h[2-4][ >]', rest)
        body = rest[:n.start()] if n else rest[:3000]
        t = txt(body)
        if len(t.split()) < 8: continue
        blocks.append(dict(head=txt(m.group(0))[:80], words=len(t.split()), text=t))
    res[f] = blocks
json.dump(res, open(sys.argv[2],'w'), ensure_ascii=False)
for f,b in res.items():
    w=[x['words'] for x in b]
    print(f"{f[:40]:40} n={len(b):3} med={sorted(w)[len(w)//2] if w else 0:4} max={max(w) if w else 0:4} min={min(w) if w else 0}")
