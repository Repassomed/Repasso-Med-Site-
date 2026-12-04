#!/usr/bin/env python3
# AP II Práctica · fechamento 03/12/2026 (tarea 7364339217, B1–B6) · pruebas ESTÁTICAS de contenido (sin red, sin escritura).
# Uso (desde la raíz del repositorio): python3 tools/qa/ap2p-revisao/fechamento-conteudo.test.py
# Confere las preguntas y tarjetas nuevas de los bloques 19, 20 y 22 (Ley 8-A): enseñanza previa, rótulos, una sola respuesta,
# reparto de letras, ausencia de pistas visuales, V/F con los dos botones, paridad bloque ↔ banco ↔ mazo; y B1 (fígado) y B4 (nefroblastoma).
import os, re, sys
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import construir as C, bloques_nuevos as BN

cur = open(C.F, encoding='utf-8').read()
ok = bad = 0


def T(c, m, x=None):
    global ok, bad
    if c: ok += 1
    else: bad += 1; print('  ✗ FALHA:', m, ('→ ' + str(x)[:300]) if x is not None else '')


QRE = r'<div class="quiz-item">.*?</div>\s*</div>'
txt = lambda h: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', h)).strip().lower()
todas, letras, vf = [], [], []
for sid, n, _, deck, ens, qs, fcs, est, nom in BN.BLOQUES_F:
    a, b = C.seccion(cur, sid); s = cur[a:b]
    q = re.findall(QRE, s, re.S); todas += q
    T(len(q) == len(qs) == (9 if n == 22 else 8) and len(fcs) == 8, f'{sid}: {9 if n == 22 else 8} preguntas y 8 tarjetas', (len(q), len(fcs)))
    # enseñar antes de cobrar: la teoría (id propio) va antes de las preguntas y contiene los términos que se preguntan
    tid = {19: 'ap2pb19-hashimoto-teoria', 20: 'ap2pb20-papilar-teoria', 22: 'ap2pb22-condiloma-teoria'}[n]
    T(s.count(f'id="{tid}"') == 1 and s.index(f'id="{tid}"') < s.index('<div class="quiz-section">'), f'{sid}: teoría #{tid} antes de las preguntas')
    teoria = txt(s[:s.index('<div class="quiz-section">')])
    clave = {19: ('linfocit', 'centros germinales', 'hürthle', 'hipotiroidismo', 'anti-tpo', 'tiroglobulina'),
             20: ('papila', 'esmerilado', 'hendidura', 'psamoma', 'ganglios linfáticos', '85'),
             22: ('vph', '6', '11', 'coilocit', 'acantosis', 'papilomatosis', 'hiperqueratosis', 'membrana basal')}[n]
    for k in clave: T(k in teoria, f'{sid}: el resumen enseña «{k}» antes de preguntarlo')
    for x in q:
        T('Pregunta complementaria' in x, f'{sid}: rótulo «Pregunta complementaria» (8-A.4)')
        T('Basada en preguntas de examen' not in x and 'Pregunta oficial' not in x, f'{sid}: sin rótulo de examen ni «oficial»')
        enun = x[:x.index('</p>')]
        T('<b>' not in re.sub(r'<span class="quiz-tag[^"]*">[^<]*</span>', '', enun) and '<strong>' not in enun, f'{sid}: enunciado sin negritas (pista visual)')
        if '<ul class="options">' in x:
            ops = re.findall(r'<li>(.*?)</li>', x[x.index('<ul class="options">'):x.index('</ul>')], re.S)
            T(len(ops) == 4 and [o[:3] for o in ops] == ['a) ', 'b) ', 'c) ', 'd) '], f'{sid}: 4 alternativas a–d')
            T(not any(t in o for o in ops for t in ('<b>', '<strong>', '<i>', '<em>')), f'{sid}: alternativas sin formato (pista visual)')
            m = re.search(r'<div class="answer">\s*<p><strong>([a-d])\) (.*?)\.</strong></p>', x, re.S)
            if m:   # la correcta no se delata por ser mucho más larga que las demás
                L = [len(o) for o in ops]; k = 'abcd'.index(m.group(1)); otras = L[:k] + L[k + 1:]
                T(L[k] <= 1.25 * max(otras), f'{sid}: la alternativa correcta no es mucho más larga que las otras (pista por tamaño)', L)
            T(bool(m) and ops['abcd'.index(m.group(1))][3:] == m.group(2), f'{sid}: la respuesta repite exactamente la alternativa correcta')
            if m: letras.append(m.group(1))
            T(x.count('<button class="reveal-btn" onclick="toggleAnswer(this)">Ver respuesta</button>') == 1, f'{sid}: botón «Ver respuesta»')
        else:
            bt = re.findall(r'<button class="tf-btn" data-tf="([VF])" onclick="checkTF\(this, (true|false)\)">(VERDADERO|FALSO)</button>', x)
            T(len(bt) == 2 and {b[0] for b in bt} == {'V', 'F'} and bt[0][1] == bt[1][1], f'{sid}: V/F con los dos botones y el mismo valor esperado (8-A.6-D)')
            ans = re.search(r'<div class="answer">\s*<p><strong>(VERDADERO|FALSO)\.</strong></p>', x)
            T(bool(ans) and bt and (ans.group(1) == 'VERDADERO') == (bt[0][1] == 'true'), f'{sid}: el valor de los botones coincide con la respuesta escrita')
            if bt: vf.append(bt[0][1])
        img = re.search(r'<img src="/assets/img/anatoprat2/([^"]+)" alt="([^"]*)"', x)
        if img:
            T(os.path.exists(os.path.join(C.ROOT, 'Repasso-Med-Site--main/Atual - Copia/assets/img/anatoprat2', img.group(1))), f'{sid}: imagen de la pregunta existe ({img.group(1)})')
            T(not any(w in img.group(2).lower() for w in ('hashimoto', 'papilar', 'condiloma', 'carcinoma', 'tiroiditis')), f'{sid}: el alt de la imagen no revela el diagnóstico')

# reparto de letras y V/F (8-A.7)
c = Counter(letras); T(len(letras) == 19 and max(c.values()) <= 6 and min(c.get(k, 0) for k in 'abcd') >= 3, 'letras correctas repartidas (ninguna domina)', dict(c))
T(all(not (letras[i] == letras[i + 1] == letras[i + 2]) for i in range(len(letras) - 2)), 'sin tres respuestas seguidas con la misma letra', letras)
T(len(vf) == 6 and 2 <= vf.count('true') <= 4, 'V/F equilibrado entre verdadero y falso', vf)
# REFUERZO · boca (leucoplasia/eritroplasia) e hígado (Clase 7): enseñar ANTES de preguntar, calidad de alternativas, letras y V/F
letrasR = []
for sid, n, _, deck, ens, qs, fcs, nom in BN.BLOQUES_R:
    a, b = C.seccion(cur, sid); s_ = cur[a:b]
    tid = {1: 'ap2pb01-leuco-eritro-teoria', 9: 'ap2pb09-clase7-teoria'}[n]
    T(s_.count(f'id="{tid}"') == 1 and s_.index(f'id="{tid}"') < s_.index(f'<h3>❓ Preguntas · Bloque {n:02d} · refuerzo</h3>'), f'{sid}: teoría #{tid} antes de las preguntas de refuerzo')
    teoria = txt(s_[s_.index(f'id="{tid}"'):s_.index(f'<h3>❓ Preguntas · Bloque {n:02d} · refuerzo</h3>')])
    claves = {1: ('5 y el 25 %', '90 %', 'displasia grave', 'carcinoma in situ', 'aterciopelada', 'no se desprende por raspado'),
              9: ('más de 10 cm', 'β-catenina', 'hemorragia intraabdominal', 'cicatriz estrellada', 'sin fibrosis', '50–60 %', 'hasta en el 50 %', 'klatskin')}[n]
    for k in claves: T(k in teoria, f'{sid}: la teoría enseña «{k}» antes de preguntarlo')
    q = re.findall(QRE, s_[s_.index(f'id="{tid}"'):], re.S)
    T(len(q) == len(qs) and len(fcs) == {1: 2, 9: 4}[n], f'{sid}: {len(qs)} preguntas y {len(fcs)} tarjetas de refuerzo', (len(q), len(fcs)))
    for x in q:
        enun = re.search(r'<p class="quiz-question">(.*?)</p>', x, re.S).group(1)
        T('<b>' not in re.sub(r'<span class="quiz-tag[^"]*">[^<]*</span>', '', enun) and '<strong>' not in enun, f'{sid}: enunciado sin negritas (pista visual)')
        if '<ul class="options">' in x:
            ops = re.findall(r'<li>(.*?)</li>', x[x.index('<ul class="options">'):x.index('</ul>')], re.S)
            T(len(ops) == 4 and [o[:3] for o in ops] == ['a) ', 'b) ', 'c) ', 'd) '], f'{sid}: 4 alternativas a–d')
            T(not any(t in o for o in ops for t in ('<b>', '<strong>', '<i>', '<em>')), f'{sid}: alternativas sin formato (pista visual)')
            m = re.search(r'<div class="answer">\s*<p><strong>([a-d])\) (.*?)\.</strong></p>', x, re.S)
            T(bool(m) and ops['abcd'.index(m.group(1))][3:] == m.group(2), f'{sid}: la respuesta repite exactamente la alternativa correcta')
            if m:
                L = [len(o) for o in ops]; k = 'abcd'.index(m.group(1)); otras = L[:k] + L[k + 1:]
                T(L[k] <= 1.25 * max(otras), f'{sid}: la alternativa correcta no es mucho más larga que las otras (pista por tamaño)', L)
                letrasR.append(m.group(1))
        else:
            bt = re.findall(r'<button class="tf-btn" data-tf="([VF])" onclick="checkTF\(this, (true|false)\)">(VERDADERO|FALSO)</button>', x)
            ans = re.search(r'<div class="answer">\s*<p><strong>(VERDADERO|FALSO)\.</strong></p>', x)
            T(len(bt) == 2 and bool(ans) and (ans.group(1) == 'VERDADERO') == (bt[0][1] == 'true'), f'{sid}: V/F con botones coherentes con la respuesta')
T(len(letrasR) == 7 and max(Counter(letrasR).values()) <= 3 and all(not (letrasR[i] == letrasR[i + 1] == letrasR[i + 2]) for i in range(len(letrasR) - 2)), 'refuerzo: letras correctas repartidas', letrasR)
a, b = C.seccion(cur, 'ap2pb09'); s9r = cur[a:b]
for k in ('hasta el 50 %', '40 %', 'hombres mayores de 60 años', '50–60 %'): T(k in s9r, f'hígado: cifra confirmada por la diapositiva presente («{k}»)')
for k in ('sin cifra confirmada', 'no se pudieron confirmar: no se usan', 'no se pudo confirmar: no se usa'): T(k not in s9r, f'hígado: ya no dice «{k}» de cifras que la diapositiva confirma')
# condiloma · vacuna: la pregunta y la enseñanza previa
a, b = C.seccion(cur, 'ap2pb22'); s22v = cur[a:b]
T('control y tratamiento de la pareja' in txt(s22v[:s22v.index('<div class="quiz-section">')]) and 'vacuna contra el vph' in txt(s22v[:s22v.index('<div class="quiz-section">')]), 'condiloma: control de la pareja y vacuna contra el VPH se enseñan antes de la pregunta de prevención')
# ids y paridad
ids = re.findall(r'\bid="([^"]+)"', cur); T(len(ids) == len(set(ids)), 'ids únicos en la materia', [i for i, k in Counter(ids).items() if k > 1][:5])
a, b = C.seccion(cur, 'ap2pbanco'); T(re.findall(QRE, cur[a:b][cur[a:b].index('id="ap2pbanco-final2"'):cur[a:b].index('id="ap2pbanco-refuerzo"')], re.S) == todas, 'banco: copias idénticas a las de los bloques (paridad)')
T(not any('id=' in x for x in todas), 'preguntas sin id propio (como las existentes: el espejo no duplica ids)')
# pendientes y fuente
for sid in ('ap2pb19', 'ap2pb20', 'ap2pb22'):
    a, b = C.seccion(cur, sid); T('Todavía no hay diapositivas teóricas' not in cur[a:b], f'{sid}: ya no dice que faltan las diapositivas')
a, b = C.seccion(cur, 'ap2pb22'); T('dermis' in cur[a:b] and 'engrosamiento epitelial' in cur[a:b], 'bloque 22: el error de la diapositiva (acantosis = «dermis») queda señalado y corregido')
# B1 · fígado
a, b = C.seccion(cur, 'ap2pb09'); s9 = cur[a:b]; mapa = s9[s9.index('Nódulos y tumores del hígado'):s9.index('Más vistas de la lámina')]
T('bibliografía' not in txt(mapa) and 'no se contrastó con un libro de texto' in txt(mapa), 'B1: el mapa del hígado no atribuye contenido a «la bibliografía» y declara que no se usó libro de texto')
T('hemoperitoneo' in mapa and 'sin respaldo' in mapa, 'B1: rotura del adenoma enseñada como hemoperitoneo; «peritonitis» del apunte queda sin respaldo en la diapositiva')
# B4 · nefroblastoma
a, b = C.seccion(cur, 'ap2pb17'); s17 = cur[a:b]
T(s17.count('id="ap2pb17-pronostico"') == 1, 'B4: caja de pronóstico del nefroblastoma presente')
p17 = txt(s17[s17.index('id="ap2pb17-pronostico"'):])[:2500]
for k in ('anaplasia', 'difusa', 'favorable', 'desfavorable', 'mitosis', 'tp53'):
    T(k in p17, f'B4: el pronóstico enseña «{k}»')
# B3 · imagen de apoyo de pielonefritis: no se retiró
T('no se pudieron examinar (el archivo de 17 MB' not in cur and '<b>ninguna coincide</b>' in cur, 'B3: resultado de la comparación con la diapositiva 16 registrado en el cierre')
# FECHAMENTO DEFINITIVO · correcciones de contenido (condiloma, fuentes, laboratorio del slide 16)
a, b = C.seccion(cur, 'ap2pb22'); s22 = cur[a:b]; t22 = txt(s22)
nuevo22 = txt(s22[s22.index('id="ap2pb22-condiloma-teoria"'):])
T('sin displasia' not in nuevo22 and 'no se pregunta' in nuevo22 and 'membrana basal <b>intacta</b>' in s22, 'condiloma: ya no se dice «sin atipia» a secas en la teoría, las preguntas ni las tarjetas')
T('gradúa la displasia' in t22 and 'cambio citopático típico del vph' in t22 and 'membrana basal intacta' in t22, 'condiloma: la teoría distingue efecto citopático viral, displasia, carcinoma in situ e invasión')
T('<b>grande y con citoplasma rosado y granular</b> (rico en mitocondrias)' not in cur and 'rosado y granular</b> (rico en mitocondrias)' in cur and 'y granular</b> (rico' in cur and 'redondas, en capas, violetas' not in cur and 'cuerpos redondos, en capas' not in cur and 'una o varias capas de células cúbicas' not in cur, 'detalles sin respaldo en la diapositiva retirados (mitocondrias, forma/color de psamomas, capas de células cúbicas)')
a, b = C.seccion(cur, 'ap2pb18'); s18 = txt(cur[a:b])
T(all(k in s18 for k in ('creatinina 5,8 mg/dl', 'bun 68 mg/dl', 'tfge 11 ml/min/1,73 m²', '1,8 g/24 h', 'etapa terminal')) and 'no se pudieron confirmar' not in s18, 'pielonefritis (slide 16): laboratorio completo del slide incorporado')
# CORRECCIÓN 04/12: displasia/VPH sin absolutos, carcinoma in situ ≠ invasor, sospecha ≠ diagnóstico, pareja = evaluación clínica
a, b = C.seccion(cur, 'ap2pb22'); n22 = txt(cur[a:b][cur[a:b].index('id="ap2pb22-condiloma-teoria"'):])
T('sobre todo' in n22 and 'no es absoluta' in n22 and 'carcinoma in situ ya es maligno' in n22 and 'lesiones intraepiteliales' in n22, 'condiloma: displasia/in situ asociados «sobre todo» a alto riesgo (no absoluto) y el in situ se declara maligno no invasor')
T('lo que separa lo benigno de lo maligno' not in n22 and 'no suelen estar en el condiloma' not in n22 and 'no suelen estar' not in n22, 'condiloma: ya no se enseña que la invasión separa benigno de maligno ni que alto riesgo «no suele estar»')
T('evaluación clínica de la pareja' in n22 and 'sin examinarlos' in n22 and 'tratamiento de todas las parejas' not in n22, 'condiloma: pareja = evaluación clínica, no tratamiento indiscriminado')
a, b = C.seccion(cur, 'ap2pb01'); n01 = txt(cur[a:b][cur[a:b].index('id="ap2pb01-leuco-eritro-teoria"'):])
T('sospecha no es diagnóstico' in n01 and 'malignas hasta demostrar' not in n01 and 'sospechosas de malignidad' in n01, 'leucoplasia: sospecha de malignidad ≠ diagnóstico confirmado')
a, b = C.seccion(cur, 'ap2pb01'); s01 = txt(cur[a:b])
T('carcinoma invasor' in s01 and 'carcinoma in situ' in s01 and 'el carcinoma exige' not in s01 and 'sin invasión no es carcinoma.' not in s01 and 'único criterio' not in s01 and 'sin ella, lo anterior sería una leucoplasia' not in s01, 'bloque 01: ya no enseña que sin invasión no hay carcinoma (in situ ≠ invasor); sin absolutos antiguos')
print(f'\nap2p fechamento-conteudo: {ok}/{ok + bad} OK' + (f' — {bad} FALHAS' if bad else ''))
sys.exit(1 if bad else 0)
