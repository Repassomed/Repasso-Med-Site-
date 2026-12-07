#!/usr/bin/env python3
"""Metricas de apoio ao MAPA-QUALIDADE (somente leitura). Uso: metricas.py <pasta-materias> [saida.json]"""
import re, sys, json, os, html, collections
d = sys.argv[1]
AI = ["es fundamental","cabe destacar","juega un papel","en resumen","es importante destacar","desempeña un papel","en el contexto de","a su vez","es crucial","vale la pena","no solo","hay que tener en cuenta","en conclusión","de manera significativa","amplio espectro","multifactorial","complejo entramado"]
def txt(s):
    s = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', s, flags=re.S)
    s = re.sub(r'<!--.*?-->', ' ', s, flags=re.S)
    s = re.sub(r'<[^>]+>', ' ', s)
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()
out = {}
for f in sorted(os.listdir(d)):
    if not f.endswith('.html') or 'b01-revision' in f: continue
    raw = open(os.path.join(d, f), encoding='utf-8', errors='replace').read()
    raw = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', raw, flags=re.S)
    parts = re.split(r'(?=<h3[ >])', raw)
    blocks = []
    for p in parts:
        m = re.match(r'<h3[^>]*>(.*?)</h3>', p, flags=re.S)
        if not m: continue
        title = txt(m.group(1))[:90]
        if re.search(r'Pregunta|Flashcard|Quiz|Banco', title, re.I): continue
        paras = [txt(x) for x in re.findall(r'<p[ >].*?</p>', p, flags=re.S)]
        paras = [x for x in paras if len(x.split()) > 8]
        words = sum(len(x.split()) for x in paras)
        sents = [s for x in paras for s in re.split(r'(?<=[.!?])\s+', x) if len(s.split()) > 2]
        asl = sum(len(s.split()) for s in sents)/max(1,len(sents))
        longp = max([len(x.split()) for x in paras] or [0])
        blocks.append(dict(title=title, words=words, asl=round(asl,1), longp=longp, npar=len(paras)))
    # desde cero
    dz = []
    for m in re.finditer(r'<h[34][^>]*>[^<]*(?:<[^>]+>[^<]*)*?Desde cero.*?</h[34]>(.*?)(?=<h[34][ >]|</section>|$)', raw, flags=re.S|re.I):
        t = txt(m.group(1))[:2500]
        if len(t.split()) > 10: dz.append(t)
    alltxt = txt(raw)
    ai = {k: len(re.findall(re.escape(k), alltxt, re.I)) for k in AI}
    ai = {k: v for k, v in ai.items() if v}
    sents = [s.strip() for s in re.split(r'(?<=[.!?])\s+', alltxt) if len(s) > 90]
    c = collections.Counter(sents); dups = sum(v-1 for v in c.values() if v > 1)
    wl = re.findall(r"[A-Za-zÁÉÍÓÚáéíóúñü]{4,}", alltxt)
    out[f] = dict(words=len(alltxt.split()), nblocks=len(blocks), blocks=blocks, nzero=len(dz),
        zero_words=[len(x.split()) for x in dz], zero_sample=dz[:3], ai=ai, dup_long_sentences=dups,
        longword_ratio=round(sum(1 for w in wl if len(w) >= 13)/max(1,len(wl)),4),
        nq=len(re.findall(r'class="[^"]*\bq(?:uestion|-card)?\b', raw)))
json.dump(out, open(sys.argv[2] if len(sys.argv) > 2 else '/dev/stdout', 'w'), ensure_ascii=False, indent=1)
