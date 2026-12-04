#!/usr/bin/env python3
# AP II Práctica · pruebas ESTÁTICAS de cada PR de la cadena (sin red, sin escritura). Válidas en cualquier etapa:
#   python3 tools/qa/ap2p-revisao/etapas.test.py [--base origin/main]
# 1) el HTML actual es EXACTAMENTE «base + etapas hasta la última que coincide» (reproducible; sin edición manual fuera del generador);
# 2) preservación frente a la base: ids, preguntas, tarjetas, imágenes, orden de las secciones, equilibrio de etiquetas;
# 3) todas las imágenes referenciadas existen en el repositorio; atlas bien formados; fotos fuera del contenedor de preguntas.
# La prueba completa de la #719 (`ap2p-revisao.test.py`, 541 comprobaciones) llega al final de la cadena y NO se ejecuta aquí porque verifica el estado final.
import os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import etapas as E, bloques_nuevos as BN
from PIL import Image

base = sys.argv[sys.argv.index('--base') + 1] if '--base' in sys.argv else 'origin/main'
orig = E.base_html(base)
cur = open(E.F, encoding='utf-8').read()
ok = bad = 0


def T(c, m, x=None):
    global ok, bad
    if c: ok += 1
    else: bad += 1; print('  ✗ FALHA:', m, ('→ ' + str(x)[:300]) if x is not None else '')


# 1 · reproducible: la última etapa cuyo resultado coincide con el archivo
t = orig; estados = {'base': t}
for n, f in E.ETAPAS:
    t = f(t); estados[n] = t
if 's7' in estados: estados['s8'] = BN.fechamento(estados['s7'])   # s8 · fechamento 03/12/2026 (B1–B6): paso puro posterior a s7, en bloques_nuevos.fechamento
coinciden = [k for k, v in estados.items() if v == cur]
T(bool(coinciden), 'el archivo actual = base + etapas (reproducible, sin edición manual fuera del generador)', {k: len(v) for k, v in estados.items()} | {'actual': len(cur)})
etapa = coinciden[-1] if coinciden else '?'
print(f'  · etapa detectada: {etapa} · base {len(orig)} B → actual {len(cur)} B')

# 1b · glosario clicable (s6) y orden de los slides (s7): las comparaciones de preservación se hacen sin las marcas del glosario y, en s7, contra la base con el orden 13→14
SP = re.compile(r'<span class="rmc-gl">(.*?)<b>\?</b><i><b class="rmc-gl-close">[^<]*</b>(.*?)</i></span>', re.S)
strip = lambda h: SP.sub(lambda m: m.group(1), h)
if etapa in ('s6', 's7', 's8'):
    T(not any('<span class="rmc-gl">' in m.group(1) for m in re.finditer(r'<span class="rmc-gl">(.*?)</i></span>', cur, re.S)), 'ningún glosario anidado')
    T(cur.count('<span class="rmc-gl">') == cur.count('<b class="rmc-gl-close">'), 'cada glosario tiene su botón de cierre')
    defs = {}
    for m in SP.finditer(cur):
        defs.setdefault(re.sub(r'<[^>]+>', '', m.group(1)).lower().strip(), set()).add(m.group(2))
    T(not [k for k, v in defs.items() if len(v) > 1], 'cada término tiene UNA sola definición en toda la materia', [k for k, v in defs.items() if len(v) > 1][:5])
    T(not [k for k, v in defs.items() if any(len(re.sub(r'<[^>]+>', '', d)) > 330 for d in v)], 'definiciones cortas (≤ 330 caracteres)')
    T(len(defs) >= 40, 'al menos 40 términos distintos en el glosario (%d)' % len(defs))
    T(strip(estados['s6']) == strip(estados['s5']), 'quitando los glosarios, el texto es idéntico al de la etapa anterior (ninguna palabra se perdió ni se movió)')
    import bloques_nuevos as _BN0; _o = _BN0.aplica_b01(orig, False) if etapa == 's8' else orig
    T(all(m.group(0) in cur for m in SP.finditer(_o)), 'los glosarios originales siguen intactos')
    cur = strip(cur)
if etapa in ('s7', 's8'):
    import reordenar as RO
    orig = RO.aplicar(orig)
    if etapa == 's8':
        import bloques_nuevos as _BN; orig = _BN.aplica_b01(orig, False)   # corrección 04/12 del bloque 01 (misma sustitución en la base de comparación)
    labs = lambda h: re.findall(r'section-marker-num">— (BLOQUE \d\d) · PARCIAL 2 · (PÁNCREAS I+)', h)
    T(labs(cur) == [('BLOQUE 15', 'PÁNCREAS I'), ('BLOQUE 16', 'PÁNCREAS II')], 'marcadores visibles: Bloque 15 = Páncreas I, Bloque 16 = Páncreas II', labs(cur))
    a, b = E.seccion(cur, 'ap2pb16'); T('Adenocarcinoma de páncreas' in cur[a:a + 600] and 'BLOQUE 15' in cur[a:a + 300], 'ap2pb16 (adenocarcinoma, slide 13) se muestra como Bloque 15')
    a, b = E.seccion(cur, 'ap2pb15'); T('Pancreatitis crónica' in cur[a:a + 600] and 'BLOQUE 16' in cur[a:a + 300], 'ap2pb15 (pancreatitis, slide 14) se muestra como Bloque 16')
    ht = lambda h: [x for x in re.findall(r'<h4>(Bloque \d\d) ·', h) if x in ('Bloque 15', 'Bloque 16')]
    T(ht(cur) == ['Bloque 15', 'Bloque 16'] * 2, 'banco y mazo en el orden nuevo (15 antes de 16)', ht(cur))
    T(cur.count('<!-- ap2p-rev:24-11 -->') == 1, 'marcador de la revisión presente 1×')
# 2 · preservación
ids_o = re.findall(r'\bid="([^"]+)"', orig); ids_c = re.findall(r'\bid="([^"]+)"', cur)
T(set(ids_o) <= set(ids_c), 'todos los ids originales siguen existiendo', sorted(set(ids_o) - set(ids_c))[:5])
dup_o = {i for i in set(ids_o) if ids_o.count(i) > 1}; dup_c = {i for i in set(ids_c) if ids_c.count(i) > 1}
T(dup_c <= dup_o, 'no se introdujeron ids duplicados', sorted(dup_c - dup_o)[:5])
sec = lambda h: re.findall(r'<section[^>]*\bid="([^"]+)"', h)
T(sec(orig) == [s for s in sec(cur) if s in set(sec(orig))], 'las secciones originales siguen en el mismo orden')
cnt = lambda h, p: len(re.findall(p, h))
if etapa == 's8':   # acréscimos intencionales: 24 preguntas (bloque + banco) y 24 tarjetas (bloque + baraja + ruleta) de los bloques 19, 20 y 22
    T(cnt(orig, r'class="quiz-item"') == 488 and cnt(cur, r'class="quiz-item"') == 488 + 2 * 33, 'preguntas: 488 originales + 66 nuevas (33 × bloque + banco)', (cnt(orig, r'class="quiz-item"'), cnt(cur, r'class="quiz-item"')))
    T(cnt(orig, r'class="flashcard"') == 924 and cnt(cur, r'class="flashcard"') == 924 + 3 * 24 + 2 * 6, 'tarjetas: 924 originales + 84 nuevas (24 × bloque + baraja + ruleta; 6 × bloque + baraja)', (cnt(orig, r'class="flashcard"'), cnt(cur, r'class="flashcard"')))
else:
    T(cnt(orig, r'class="quiz-item"') == cnt(cur, r'class="quiz-item"') == 488, 'preguntas: 488 ocurrencias (244 únicas × bloque + banco), sin cambios', (cnt(orig, r'class="quiz-item"'), cnt(cur, r'class="quiz-item"')))
    T(cnt(orig, r'class="flashcard"') == cnt(cur, r'class="flashcard"') == 924, 'tarjetas: 924 ocurrencias (308 en los bloques + 616 en el mazo), sin cambios', (cnt(orig, r'class="flashcard"'), cnt(cur, r'class="flashcard"')))
QI = r'<div class="quiz-item">.*?</div>\s*</div>'; FC = r'<div class="flashcard">.*?</div></div>'
for n in range(1, 19):
    bid = f'ap2pb{n:02d}'
    a0, b0 = E.seccion(orig, bid); a1, b1 = E.seccion(cur, bid)
    qo, qc = re.findall(QI, orig[a0:b0], re.S), re.findall(QI, cur[a1:b1], re.S); fo, fc = re.findall(FC, orig[a0:b0], re.S), re.findall(FC, cur[a1:b1], re.S)
    if etapa == 's8' and bid in ('ap2pb01', 'ap2pb09'): qc, fc = qc[:len(qo)], fc[:len(fo)]   # refuerzo al final
    T(qo == qc, f'{bid}: preguntas byte a byte')
    T(fo == fc, f'{bid}: tarjetas byte a byte')
for sid in ('ap2pbanco', 'ap2pmazo', 'ap2pcierre'):
    a0, b0 = E.seccion(orig, sid); a1, b1 = E.seccion(cur, sid)
    # banco y mazo no cambian hasta la etapa s2 inclusive; el cierre cambia en s2 (línea de fuentes de páncreas)
    if etapa in ('base', 's1a', 's1b') or (etapa == 's2' and sid != 'ap2pcierre'): T(orig[a0:b0] == cur[a1:b1], f'{sid}: sección idéntica byte a byte')
T(cnt(cur, r'<img ') >= cnt(orig, r'<img '), 'las imágenes originales siguen (<img> antes %d, ahora %d)' % (cnt(orig, r'<img '), cnt(cur, r'<img ')))
# imágenes originales: el conjunto de <img src> de la base es subconjunto del actual
src = lambda h: set(re.findall(r'<img [^>]*?src="([^"]+)"', h))
T(src(orig) <= src(cur), 'ninguna imagen original fue retirada', sorted(src(orig) - src(cur))[:3])
# equilibrio de etiquetas: lo agregado no abre sin cerrar (balance neto igual al de la base)
for tag in ('div', 'section', 'table', 'tr', 'td', 'th', 'thead', 'tbody', 'ul', 'ol', 'li', 'p', 'figure', 'figcaption', 'span', 'h3', 'h4', 'b', 'i', 'button', 'details', 'summary', 'a'):
    net = lambda h: len(re.findall(r'<%s[\s>/]' % tag, h)) - len(re.findall(r'</%s>' % tag, h))
    T(net(orig) == net(cur), f'equilibrio de <{tag}> igual al de la base', (net(orig), net(cur)))
T('PROVA' not in cur, 'no se expone la estrategia editorial («PROVA») al alumno')

# 3 · imágenes y atlas
d_img = os.path.join(E.ROOT, 'Repasso-Med-Site--main/Atual - Copia/assets/img/anatoprat2/')
refs = sorted(set(re.findall(r'/assets/img/anatoprat2/([A-Za-z0-9_./-]+\.webp)', cur)))
faltan = [r for r in refs if not os.path.exists(d_img + r)]
T(not faltan, f'las {len(refs)} imágenes referenciadas existen en el repositorio', faltan[:3])
nuevas = sorted(set(refs) - set(re.findall(r'/assets/img/anatoprat2/([A-Za-z0-9_./-]+\.webp)', orig)))
print(f'  · imágenes referenciadas: {len(refs)} (nuevas respecto de la base: {len(nuevas)})')
for f in nuevas:
    if os.path.exists(d_img + f):
        w, h = Image.open(d_img + f).size; T(w > 100 and h > 100 and os.path.getsize(d_img + f) <= 200 * 1024, f'{f}: tamaño razonable ({w}×{h}, {os.path.getsize(d_img + f)//1024} KB)')
atl = re.findall(r'<div class="rmatlas">.*?</div></div></div></div>', cur, re.S)
print(f'  · atlas interactivos: {len(atl)} (base: {cnt(orig, chr(34) + "rmatlas" + chr(34))})')
for a in atl:
    bs = re.search(r'class="rmatlas-base" src="([^"]+)"', a).group(1); nm = os.path.basename(bs)
    pts = re.findall(r'<button class="rmatlas-pt" type="button" style="left:([\d.]+)%;top:([\d.]+)%" data-n="(\d+)" data-x="([\d.]+)" data-y="([\d.]+)" data-name="([^"]+)" data-expl="([^"]+)">(\d+)</button>', a)
    T(len(pts) >= 3, f'{nm}: ≥3 puntos', len(pts))
    T([int(p[2]) for p in pts] == list(range(1, len(pts) + 1)) and all(p[2] == p[7] for p in pts), f'{nm}: puntos numerados 1..n')
    T(all(0 < float(p[0]) < 100 and 0 < float(p[1]) < 100 and p[0] == p[3] and p[1] == p[4] for p in pts), f'{nm}: coordenadas dentro de la imagen y style = data-x/y')
    T(len({p[5] for p in pts}) == len(pts), f'{nm}: nombres de punto distintos')
    T(all(len(p[6]) > 40 for p in pts), f'{nm}: cada punto explica el hallazgo')
    T(all('<' not in p[5] and '<' not in p[6] and '&lt;' not in p[5] + p[6] for p in pts), f'{nm}: nombre y explicación en texto plano (textContent)')
    T(os.path.exists(d_img + nm), f'{nm}: imagen del atlas existe')
alts = re.findall(r'<img src="/assets/img/anatoprat2/lam-fotos-[^"]+" alt="([^"]*)"', cur)
T(all(len(a) > 60 for a in alts), 'todas las fotos nuevas (lam-fotos) con alt descriptivo', [a for a in alts if len(a) <= 60][:2])
# secciones de fotos fuera del contenedor de preguntas (si no, el modo «preguntas» las mostraría)
for bid in ('ap2pb02', 'ap2pb03', 'ap2pb05', 'ap2pb07', 'ap2pb09', 'ap2pb10', 'ap2pb11', 'ap2pb13', 'ap2pb15', 'ap2pb16', 'ap2pb17', 'ap2pb18'):
    a, b = E.seccion(cur, bid); s = cur[a:b]
    if 'Más vistas de la lámina' in s and 'Más vistas de la lámina' not in orig[E.seccion(orig, bid)[0]:E.seccion(orig, bid)[1]]:
        T(s.index('Más vistas de la lámina') < s.index('<div class="quiz-section">'), f'{bid}: la sección de fotos va antes del contenedor de preguntas')

# 4 · bloques 19–24 (cuando la etapa los trae): ficha oficial, láminas, sin preguntas inventadas, lo que falta registrado
presentes = [n for n in range(19, 25) if f'id="ap2pb{n:02d}"' in cur]
if presentes:
    print(f'  · bloques nuevos presentes: {presentes}')
    for n in presentes:
        bid = f'ap2pb{n:02d}'; a, b = E.seccion(cur, bid); s = cur[a:b]
        T(f'— BLOQUE {n:02d} · FINAL ·' in s, f'{bid}: marcador de sección')
        T(s.count('class="ap2p-lam"') >= 2, f'{bid}: tiene láminas ({s.count(chr(34) + "ap2p-lam" + chr(34))})')
        if etapa == 's8' and n in (19, 20, 22):
            T(s.count('class="quiz-item"') == (9 if bid == 'ap2pb22' else 8) and s.count('class="flashcard"') == 8 and '-teoria"' in s, f'{bid}: teoría de la diapositiva + preguntas + 8 tarjetas')
        else:
            T('quiz-item' not in s and 'class="flashcard"' not in s, f'{bid}: sin preguntas ni tarjetas inventadas (faltan materiales teóricos)')
        T('Qué falta de los próximos materiales' in s, f'{bid}: registra lo que falta de José')
        T(all(k in s for k in ('<b>Órgano</b>', '<b>Proceso</b>', '<b>Diagnóstico</b>', '<b>Descripción oficial</b>')), f'{bid}: cada lámina con órgano, proceso, descripción y diagnóstico')
    T('.ap2p-ficha td{overflow-wrap:anywhere}' in cur, 'CSS de la ficha oficial presente')
    orden = [m.group(1) for m in re.finditer(r'<section class="container" id="(ap2p[a-z0-9]+)"', cur)]
    T(orden[-(3 + len(presentes)):] == [f'ap2pb{n:02d}' for n in presentes] + ['ap2pbanco', 'ap2pmazo', 'ap2pcierre'], 'los bloques nuevos van justo antes del banco, mazo y cierre', orden[-8:])
    if all(n in presentes for n in range(19, 24)):
        DX = ('Bocio coloide multinodular', 'Tiroiditis de Hashimoto', 'Adenoma folicular de tiroides', 'Carcinoma papilar de tiroides', 'Carcinoma medular de tiroides', 'Endometriosis', 'Cervicitis crónica', 'Carcinoma escamoso de cuello uterino', 'Leiomioma', 'Leiomiosarcoma', 'Teratoma ovárico', 'Cistoadenoma mucinoso de ovario', 'Mastitis granulomatosa', 'Carcinoma ductal de mama in situ', 'Carcinoma ductal de mama invasivo', 'Condiloma acuminado', 'Carcinoma escamoso de piel', 'Melanoma', 'Lipoma', 'Hemangioma cavernoso', 'Liposarcoma', 'Atrofia testicular', 'Hiperplasia prostática benigna', 'Orquitis', 'Teratoma testicular', 'Seminoma', 'Adenocarcinoma de próstata')
        for dx in DX: T(f'<b>{dx}</b>' in cur, f'diagnóstico del documento presente: {dx}')
        for frag in ('ficha vacía', 'alta malignidad', 'no describe atipia celular'):
            T(frag in cur, f'discrepancia de fuente registrada en la página: «{frag}»')

# 5 · vistas de los documentos A/B y cuadros «En una mirada» (cuando la etapa los trae)
import json as _j
if 'Más vistas · documentos del semestre' in cur:
    mp = _j.load(open(os.path.join(HERE, 'docmap.json'), encoding='utf-8'))
    T(len(mp) == 54 and sum(len(v['files']) for v in mp.values()) == 80, '54 diagnósticos y 80 fotos de los documentos A/B', (len(mp), sum(len(v['files']) for v in mp.values())))
    T(all(f'lam-doc-{k}-' in cur or f'id="lam-doc-{k}"' in cur for k in mp), 'cada diagnóstico de los documentos A/B tiene sus vistas en la materia', [k for k in mp if f'id="lam-doc-{k}"' not in cur][:5])
    T(all(f in cur for v in mp.values() for f in v['files']), 'las 80 fotos A/B están referenciadas', [f for v in mp.values() for f in v['files'] if f not in cur][:3])
    T(cur.count('Más vistas · documentos del semestre') >= 22, 'sección «Más vistas · documentos del semestre» en 22+ bloques', cur.count('Más vistas · documentos del semestre'))
if '⚡ En una mirada' in cur:
    for bid in [f'ap2pb{n:02d}' for n in list(range(1, 15)) + [17, 18]]:
        a, b = E.seccion(cur, bid); T('⚡ En una mirada' in cur[a:b] and cur[a:b].index('⚡ En una mirada') < cur[a:b].index('Desde cero'), f'{bid}: cuadro «En una mirada» antes de «Desde cero»')
    T(cur.count('Cómo reconocerla y con qué no confundirla') == 16, 'tabla «Cómo reconocerla» en los 16 bloques antiguos', cur.count('Cómo reconocerla y con qué no confundirla'))
print(f'\nap2p etapas ({etapa}): {ok}/{ok + bad} OK' + (f' — {bad} FALHAS' if bad else ''))
sys.exit(1 if bad else 0)
