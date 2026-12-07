#!/usr/bin/env python3
"""Extras de apoio: Desde cero duplicados, formulas repetidas, paragrafos longos com id. Somente leitura."""
import re, sys, os, html, json, collections
d = sys.argv[1]; dz = json.load(open(sys.argv[2]))
FORM = ["organiza","ordena el bloque","eje del bloque","Eso es lo que","de ahí sale","se deduce","Y por eso","toda la materia","todo lo demás"]
VOS = r"\b(fijate|imaginá|tocá|pensalo|guardá|compará|usá|aprendés|tenés|vos|decidí|mirá|recordá)\b"
def txt(s): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',s))).strip()
for f in sorted(dz):
    b = dz[f]
    c = collections.Counter(x['text'][:200] for x in b)
    dup = sum(v-1 for v in c.values() if v>1)
    form = sum(len(re.findall(p, x['text'], re.I)) for x in b for p in FORM)
    nb = max(1,len(b))
    raw = open(os.path.join(d,f),encoding='utf-8',errors='replace').read()
    raw = re.sub(r'<(script|style)[^>]*>.*?</\1>',' ',raw,flags=re.S)
    voseo = len(re.findall(VOS, txt(raw), re.I))
    longs=[]
    for m in re.finditer(r'<p[ >].*?</p>', raw, flags=re.S):
        w = len(txt(m.group(0)).split())
        if w>=170:
            ids = re.findall(r'id="([^"]+)"', raw[max(0,m.start()-6000):m.start()])
            longs.append((w, ids[-1] if ids else '?', txt(m.group(0))[:70]))
    longs.sort(reverse=True)
    print(f"{f[:36]:36} dzdup={dup:2} formulas/bloque={form/nb:.1f} voseo={voseo:4} p>=170pal={len(longs)} top={longs[:2]}")
