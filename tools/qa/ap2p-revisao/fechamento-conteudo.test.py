#!/usr/bin/env python3
# AP II Práctica · CIERRE DE CONTENIDO (03/12/2026) · pruebas ESTÁTICAS (sin red, sin escritura).
# Uso (desde la raíz):  python3 tools/qa/ap2p-revisao/fechamento-conteudo.test.py [--base <sha>]
# `--base` = la main ANTES de esta PR (por defecto 101ba5b1…, la main sobre la que se abrió). Cuenta antes/después, preservación item a item, espejo cuerpo = banco = mazo,
# rótulo, 4 alternativas y 1 clave, resumen que enseña lo que cada pregunta cobra (Ley 8-A.2), tarjetas nuevas, gabarito sin patrón previsible (8-A.7) y contadores declarados.
# Las preguntas de este archivo no tienen atributo id (la identidad es el contenido): «ids únicos» = enunciados únicos, sin repetir ninguno de los 244 existentes.
import collections, html, os, re, subprocess, sys, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import construir as C

BASE_ANTES = '101ba5b14ccf0130b56093c2dadec5bc617a0147'
base = sys.argv[sys.argv.index('--base') + 1] if '--base' in sys.argv else BASE_ANTES
rel = os.path.relpath(C.F, C.ROOT)
orig = subprocess.check_output(['git', '-C', C.ROOT, 'show', f'{base}:{rel}']).decode('utf-8')
cur = open(C.F, encoding='utf-8').read()
ok = bad = 0
def T(c, m, x=None):
    global ok, bad
    if c: ok += 1
    else: bad += 1; print('  ✗ FALHA:', m, ('→ ' + str(x)[:300]) if x is not None else '')

SP = re.compile(r'<span class="rmc-gl">(.*?)<b>\?</b><i><b class="rmc-gl-close">[^<]*</b>(.*?)</i></span>', re.S)
strip = lambda h: SP.sub(lambda m: m.group(1), h)
QI = re.compile(r'<div class="quiz-item">.*?</div>\s*</div>', re.S); FC = re.compile(r'<div class="flashcard">.*?</div></div>', re.S)
def sec(h, sid):
    a = h.index(f'<section class="container" id="{sid}"'); return h[a:h.index('</section>', a) + 10]
def norm(x):
    x = html.unescape(re.sub(r'<[^>]+>', ' ', x)); x = unicodedata.normalize('NFD', x.lower()); x = ''.join(c for c in x if unicodedata.category(c) != 'Mn')
    return re.sub(r'\s+', ' ', x).strip()
BLQ = {'ap2pb19': 'Bloque 19 · Tiroiditis de Hashimoto', 'ap2pb20': 'Bloque 20 · Carcinoma papilar de tiroides', 'ap2pb22': 'Bloque 22 · Condiloma acuminado'}
ESP_Q = {'ap2pb19': 10, 'ap2pb20': 11, 'ap2pb22': 9}; ESP_F = {'ap2pb19': 11, 'ap2pb20': 11, 'ap2pb22': 10}

# 1 · antes / después
bq0 = [q for n in range(1, 19) for q in QI.findall(sec(orig, f'ap2pb{n:02d}'))]; bf0 = [f for n in range(1, 19) for f in FC.findall(sec(orig, f'ap2pb{n:02d}'))]
T(len(bq0) == 244 and len({norm(q) for q in bq0}) == 244, 'ANTES: 244 preguntas únicas en los bloques 01–18', len(bq0))
T(len(QI.findall(orig)) == 488 and len(FC.findall(orig)) == 924 and len({norm(f) for f in bf0}) == 308, 'ANTES: 488 ocurrencias de preguntas, 308 tarjetas únicas en los bloques y 924 ocurrencias', (len(QI.findall(orig)), len(FC.findall(orig))))
nq = {sid: QI.findall(sec(cur, sid)) for sid in BLQ}; nf = {sid: FC.findall(sec(cur, sid)) for sid in BLQ}
for sid in BLQ:
    T(len(nq[sid]) == ESP_Q[sid] and len(nf[sid]) == ESP_F[sid], f'{sid}: {ESP_Q[sid]} preguntas y {ESP_F[sid]} tarjetas nuevas (antes 0/0)', (len(nq[sid]), len(nf[sid])))
NQ = sum(len(v) for v in nq.values()); NF = sum(len(v) for v in nf.values())
T(len(QI.findall(cur)) == 488 + 2 * NQ and len(FC.findall(cur)) == 924 + 3 * NF, f'DESPUÉS: {488 + 2 * NQ} ocurrencias de preguntas ({244 + NQ} únicas × bloque y banco) y {924 + 3 * NF} de tarjetas ({308 + NF} únicas × bloque, mazo y ruleta)', (len(QI.findall(cur)), len(FC.findall(cur))))

# 2 · preservación item a item (el cierre solo agrega)
ant_q = [strip(q) for q in QI.findall(orig)]; ant_f = [strip(f) for f in FC.findall(orig)]
cur_q = [strip(q) for q in QI.findall(cur)]; cur_f = [strip(f) for f in FC.findall(cur)]
T(not (collections.Counter(ant_q) - collections.Counter(cur_q)) and not (collections.Counter(ant_f) - collections.Counter(cur_f)), 'cada pregunta y tarjeta de antes sigue, idéntica (multiconjunto, con glosario retirado)')
for sid in ('ap2pbanco', 'ap2pmazo'):
    pat = QI if sid == 'ap2pbanco' else FC
    s0 = [strip(x) for x in pat.findall(sec(orig, sid))]; s1 = [strip(x) for x in pat.findall(sec(cur, sid))]; set0 = set(s0)
    T([x for x in s1 if x in set0] == s0, f'{sid}: los {len(s0)} elementos de antes siguen en el mismo orden')
sec_ids = re.findall(r'<section class="container" id="(ap2p[a-z0-9]+)"', orig)
cambian = [s for s in sec_ids if sec(orig, s) != sec(cur, s)]
T(sorted(cambian) == sorted(['ap2pb09', 'ap2pb17', 'ap2pb19', 'ap2pb20', 'ap2pb22', 'ap2pbanco', 'ap2pmazo']), 'solo cambian las secciones del alcance (09, 17, 19, 20, 22, banco y mazo)', cambian)

# 3 · espejo: cada pregunta nueva está en el banco, idéntica y en su bloque
banco = sec(cur, 'ap2pbanco'); mazo = sec(cur, 'ap2pmazo')
for sid, tit in BLQ.items():
    i = banco.index(f'<h4>{tit}</h4>'); j = banco.find('<h4>', i + 5); trozo = banco[i:j if j > 0 else len(banco)]
    T(QI.findall(trozo) == nq[sid], f'{sid}: las {len(nq[sid])} preguntas del banco son idénticas, en el mismo orden, a las del bloque')
    T(banco.count(f'<h4>{tit}</h4>') == 1, f'{sid}: un solo apartado en el banco')
    deck = mazo[mazo.index(f'<h4>{tit}</h4>') + 5:]; deck = deck[:min(x for x in (deck.find('<h4>'), deck.find('<h3>')) if x > 0)]
    T(FC.findall(deck) == nf[sid], f'{sid}: el mazo repite exactamente las {len(nf[sid])} tarjetas del bloque')
ru = mazo[mazo.index('data-deck-title="Ruleta de láminas · Anatopatología II Práctica · Final"'):]
T(len(FC.findall(ru)) == 20 + NF and all(f in FC.findall(ru) for v in nf.values() for f in v), f'la ruleta Final tiene las 20 tarjetas de antes + las {NF} nuevas')
T(len({strip(f) for v in nf.values() for f in v}) == NF and all(cur_f.count(strip(f)) == 3 for v in nf.values() for f in v), 'cada tarjeta nueva es única y aparece 3 veces (bloque, mazo, ruleta)')

# 4 · unicidad frente a toda la materia (Ley 8-A.1): ningún enunciado nuevo repite uno existente ni otro nuevo
def stem(q): return norm(re.search(r'<p class="quiz-question">(.*?)</p>', q, re.S).group(1))
def tema(q):
    # enunciado + alternativa correcta (o el enunciado V/F), sin las etiquetas de rótulo: lo que realmente se evalúa
    c = re.search(r'<div class="answer">\s*<p><strong>[a-d]\) (.*?)\.</strong>', q, re.S)
    return (stem(q) + ' ' + (norm(c.group(1)) if c else '')).replace('pregunta complementaria', '').replace('identificacion de lamina', '').replace('caso clinico', '').replace('verdadero o falso', '')
exist = [stem(q) for q in bq0]; nuevos = [(sid, q) for sid, v in nq.items() for q in v]
st = [stem(q) for _, q in nuevos]
T(len(set(st)) == len(st) and not (set(st) & set(exist)), 'ningún enunciado nuevo repite uno existente ni otro nuevo (exacto)')
def jac(a, b):
    A, B = set(w for w in re.findall(r'\w+', a) if len(w) > 3), set(w for w in re.findall(r'\w+', b) if len(w) > 3); return len(A & B) / max(1, len(A | B))
tn = [tema(q) for _, q in nuevos]; te = [tema(q) for q in bq0]
mx = max(((jac(a, b), a[:50], b[:50]) for a in tn for b in te), key=lambda x: x[0])
T(mx[0] < 0.55, f'ninguna pregunta nueva es casi igual (Jaccard < 0,55) a una existente: máximo {mx[0]:.2f}', mx)
mx2 = max(((jac(a, b), a[:40], b[:40]) for i, a in enumerate(tn) for b in tn[i + 1:]), key=lambda x: x[0])
T(mx2[0] < 0.55, f'ni entre las nuevas (máximo {mx2[0]:.2f})', mx2)

# 5 · rótulo, alternativas y clave
claves = collections.defaultdict(list)
for sid, q in nuevos:
    T('Pregunta complementaria' in q and 'Basada en preguntas de examen' not in q and 'Pregunta oficial' not in q, f'{sid}: rótulo «Pregunta complementaria» (nunca «Basada en…» ni «oficial»)')
    if 'class="options"' in q:
        ops = re.findall(r'<li>([a-d])\) (.*?)</li>', q, re.S)
        T([o[0] for o in ops] == list('abcd'), f'{sid}: 4 alternativas a–d', [o[0] for o in ops])
        ans = re.search(r'<div class="answer">\s*<p><strong>([a-d])\) (.*?)\.</strong>', q, re.S)
        T(ans is not None and dict(ops).get(ans.group(1)) == ans.group(2), f'{sid}: la clave existe, es una sola y coincide con su alternativa', ans.group(1) if ans else None)
        T(len({norm(o[1]) for o in ops}) == 4, f'{sid}: alternativas distintas entre sí')
        claves[sid].append(ans.group(1) if ans else '?')
        T(q.count('<strong>') == 1, f'{sid}: una sola respuesta')
    else:
        t = re.findall(r'checkTF\(this, (true|false)\)', q); resp = re.search(r'<strong>(VERDADERO|FALSO)\.</strong>', q)
        T(len(t) == 2 and t[0] == t[1] and resp is not None and (resp.group(1) == 'VERDADERO') == (t[0] == 'true'), f'{sid}: V/F con botones y clave coherentes', (t, resp.group(1) if resp else None))
        claves[sid].append('V' if resp and resp.group(1) == 'VERDADERO' else 'F')
        claves['vf'].append(resp.group(1) if resp else '?')
# 6 · gabarito sin patrón previsible (8-A.7)
mc = [c for sid in BLQ for c in claves[sid] if c in 'abcd']
cnt = collections.Counter(mc)
T(max(cnt.values()) / len(mc) <= 0.40 and len(cnt) == 4, f'distribución de claves a–d sin letra dominante: {dict(sorted(cnt.items()))}')
for sid in BLQ:
    seq = [c for c in claves[sid] if c in 'abcd']
    T(not any(seq[i] == seq[i + 1] == seq[i + 2] for i in range(len(seq) - 2)), f'{sid}: ninguna letra se repite 3 veces seguidas ({"".join(seq)})')
    T(len(set(seq)) >= 3, f'{sid}: al menos 3 letras distintas como clave ({"".join(seq)})')
T({'VERDADERO', 'FALSO'} <= set(claves['vf']), 'hay V/F con respuesta verdadera y con respuesta falsa', claves['vf'])
T(not all(mc[i + 1] == chr(ord(mc[i]) + 1) for i in range(len(mc) - 1)), 'las claves no siguen una escalera a-b-c-d')

# 6b · Ley 8-A.6-C (pistas de longitud) y 8-A.7 (letras) sobre las MCQ nuevas y sobre TODAS las de la materia (cada pregunta una vez; el banco repite las del bloque)
def mcq_info(q):
    ops = [norm(o) for o in re.findall(r'<li>[a-d]\) (.*?)</li>', q, re.S)]
    a = re.search(r'<div class="answer">\s*<p><strong>([a-d])\)', q, re.S)
    return ('abcd'.index(a.group(1)), ops) if a and len(ops) == 4 else None
nuevas_mc = [mcq_info(q) for _, q in nuevos if 'class="options"' in q]
def long_stats(ms, m=0.10):
    unico = sum(1 for k, ops in ms if len(ops[k]) == max(len(o) for o in ops) and [len(o) for o in ops].count(len(ops[k])) == 1)
    larga = sum(1 for k, ops in ms if len(ops[k]) >= max(len(o) for i, o in enumerate(ops) if i != k) * (1 + m))
    corta = sum(1 for k, ops in ms if len(ops[k]) <= min(len(o) for i, o in enumerate(ops) if i != k) * (1 - m))
    return unico, larga, corta
u, lg, ct = long_stats(nuevas_mc); N = len(nuevas_mc)
T(u / N <= 0.25 and lg / N <= 0.25 and ct / N <= 0.25, f'pistas de longitud (8-A.6-C), MCQ nuevas: la correcta es la única más larga en {u}/{N}; claramente (≥ 10 %) más larga en {lg}, más corta en {ct}')
todas_mc = [mcq_info(q) for n in range(1, 23) for q in QI.findall(sec(cur, f'ap2pb{n:02d}')) if 'class="options"' in q]
seq = ''.join('abcd'[k] for k, _ in todas_mc if True)
c = collections.Counter(seq); esp = len(seq) / 4; chi = sum((c[x] - esp) ** 2 / esp for x in 'abcd')
corrida = max(len(m.group(0)) for m in re.finditer(r'(.)\1*', seq))
T(chi < 7.81 and corrida <= 4 and seq.count('abcd') + seq.count('dcba') <= 8, f'letras (8-A.7) sobre las {len(seq)} MCQ únicas de la materia: {dict(sorted(c.items()))}, χ² = {chi:.2f} (< 7,81 = p 0,05 con 3 g.l.), corrida máxima {corrida}, «abcd»/«dcba»: {seq.count("abcd") + seq.count("dcba")}')

# 7 · Ley 8-A.2: el resumen del bloque ENSEÑA lo que cada pregunta cobra (antes de las preguntas)
for sid in BLQ:
    s = sec(cur, sid); ens = norm(s[:s.index('<div class="quiz-section">')]); items = nq[sid]
    for k, q in enumerate(items, 1):
        if 'class="options"' in q:
            ans = re.search(r'<div class="answer">\s*<p><strong>[a-d]\) (.*?)\.</strong>', q, re.S).group(1)
        else:
            # V/F: la afirmación puede ser falsa; lo que se enseña es lo que explica la respuesta
            ans = re.search(r'<div class="answer">.*?</strong></p>\s*<p>(.*?)</p>', q, re.S).group(1)
        pal = {w for w in re.findall(r'\w+', norm(ans)) if len(w) >= 6}
        cub = sum(1 for w in pal if w[:6] in ens) / max(1, len(pal))
        T(cub >= 0.6, f'{sid} pregunta {k}: el resumen del bloque enseña lo que se cobra (cobertura {cub:.0%})', (sorted(pal)[:8], ans[:80]))
    # y la explicación posterior no introduce hechos que el resumen no tenga: el resumen debe contener los términos clave de la respuesta (arriba) y la fuente declarada
    T('Fuente:' in s[:s.index('<div class="quiz-section">')] and 'no se pudieron consultar' in s[:s.index('<div class="quiz-section">')], f'{sid}: el resumen declara su fuente y que Robbins/Harsh Mohan no se consultaron')

# 8 · contadores declarados
def tabla(tit):
    m = re.search(r'<tr><th>' + re.escape(tit) + r'</th><td>(\d+)</td><td>(\d+)</td><td>(\d+)</td><td><b>(\d+)</b></td><td>(\d+)</td></tr>', banco); return tuple(int(x) for x in m.groups()) if m else None
tot = [6, 4, 14, 24, 20]
for sid, tit in BLQ.items():
    items = nq[sid]; cl = sum(1 for q in items if 'ap2p-caso' in q or 'ap2p-idlam' in q); vf = sum(1 for q in items if 'quiz-tag variante vf' in q); co = len(items) - cl - vf
    T(tabla(tit) == (cl, vf, co, len(items), len(nf[sid])), f'tabla del banco: {tit} = {(cl, vf, co, len(items), len(nf[sid]))}', tabla(tit))
    tot = [tot[0] + cl, tot[1] + vf, tot[2] + co, tot[3] + len(items), tot[4] + len(nf[sid])]
m = re.search(r'<tr><th><b>TOTAL FINAL</b></th><td><b>(\d+)</b></td><td><b>(\d+)</b></td><td><b>(\d+)</b></td><td><b>(\d+)</b></td><td><b>(\d+)</b></td></tr>', banco)
T(m is not None and [int(x) for x in m.groups()] == tot, f'TOTAL FINAL del banco = {tot}', m.groups() if m else None)
T(f'<span>{tot[3]} preguntas en el Final</span>' in banco and f'<span>{tot[4]} flashcards</span>' in banco, 'línea declarada del Final actualizada')
T(banco.count(f'<span>{244 + NQ} preguntas en el banco completo</span>') == 2 and banco.count(f'<span class="t">{308 + NF} flashcards (155 + 133 + {tot[4]})</span>') == 2, f'líneas globales: {244 + NQ} preguntas y {308 + NF} flashcards (155 + 133 + {tot[4]})')
T('244 preguntas en el banco completo' not in banco and '308 flashcards (155 + 133 + 20)' not in banco, 'no quedan contadores viejos en el banco')
T('Las láminas del Final (riñón, tiroides y condiloma)' in mazo and 'Las dos láminas del Final' not in mazo, 'introducción de la ruleta Final actualizada')
T('Final · riñón, tiroides y condiloma' in banco, 'subtítulo del banco Final actualizado')

# 9 · B1 (mapa hepático) y B4 (nefroblastoma)
s9 = sec(cur, 'ap2pb09')
T('Robbins y Harsh Mohan no se pudieron consultar' in s9 and 'bibliografía habitual' not in s9 and 'según Robbins' not in s9, 'bloque 09: la fuente es la diapositiva de la cátedra; Robbins/Harsh Mohan declarados como no consultados; sin «bibliografía habitual» no comprobada')
T(all(x in s9 for x in ('40 %', '60 %', 'hasta en el 50 %', '50–60 %', '20–30 %', 'mayores de 60 años', 'hemoperitoneo')) and s9.count('apunte, sin confirmar') >= 1, 'bloque 09: cifras con fuente (diapositiva) y lo exclusivo del apunte marcado «sin confirmar»')
T('mujeres de 30–50' not in s9 and 'artritis reumatoide' not in s9 and 'várices esofágicas' not in s9, 'bloque 09: sin lo que solo figuraba en el apunte (30–50 años, artritis reumatoide, várices)')
s17 = sec(cur, 'ap2pb17')
T('anaplasia difusa' in s17 and 'factor pronóstico adverso más importante' in s17 and 'histología desfavorable' in s17 and 'TP53' in s17, 'bloque 17: enseña explícitamente el pronóstico y la anaplasia difusa (antes de la pregunta)')
T(s17.index('anaplasia difusa') < s17.index('<div class="quiz-section">'), 'bloque 17: la anaplasia se enseña antes del contenedor de preguntas')
print(f'\nap2p fechamento-conteudo: {ok}/{ok + bad} OK' + (f' — {bad} FALHAS' if bad else ''))
sys.exit(1 if bad else 0)
