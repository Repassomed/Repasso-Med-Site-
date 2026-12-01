#!/usr/bin/env python3
# AP II Práctica · cadeia empilhada que decompõe a revisão integral (#719, mantida intacta como referência).
# Aplica, de forma pura e na ordem, as ETAPAS da revisão sobre o HTML da BASE (main) e permite provar que o HTML de cada PR
# da cadeia é exatamente «base + etapas até a PR». Os módulos de conteúdo são os da #719, byte a byte; cada um entra com a primeira etapa que o usa.
# Uso (da raiz do repositório):
#   python3 tools/qa/ap2p-revisao/etapas.py --lista                  # etapas disponíveis nesta PR
#   python3 tools/qa/ap2p-revisao/etapas.py --ate s1a --saida f.html  # grava o HTML resultante
#   python3 tools/qa/ap2p-revisao/etapas.py --ate s1a --escrever      # aplica ao arquivo do repositório (a PR da etapa já o traz aplicado)
# A base é lida de `git show <base>:<html>` (padrão origin/main), NUNCA do arquivo de trabalho.
import os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..', '..'))
REL = 'Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/anatomia-patologica-ii-practica.html'
F = os.path.join(ROOT, REL)


def seccion(t, sid):
    a = t.index(f'<section class="container" id="{sid}"'); b = t.index('</section>', a) + len('</section>')
    return a, b


def s1a(t):
    """Fotos nuevas (pasta «Láminas») con atlas verificado en 12 bloques existentes; la sección va ANTES del contenedor de preguntas."""
    import fotos_existentes as FE
    for bid in FE.B:
        n = int(bid[-2:]); marca = f'<div class="quiz-section">\n<h3>❓ Preguntas · Bloque {n:02d}</h3>'
        a, b = seccion(t, bid); s = t[a:b]
        assert s.count(marca) == 1, (bid, s.count(marca))
        t = t[:a] + s.replace(marca, FE.seccion(bid) + '\n' + marca) + t[b:]
    return t


def s1b(t):
    """Apunte de hígado (Resumen final) en el bloque 09; slide 10 (Crohn) en el bloque 11; slide 16 (pielonefritis × GN crónica) en el bloque 18."""
    import figado_resumen as FG, slides_extra as SE
    an = '\n<h3>📷 Más vistas de la lámina'
    for bid, sec in (('ap2pb09', FG.seccion), ('ap2pb11', SE.b11), ('ap2pb18', SE.b18)):
        a, b = seccion(t, bid); s = t[a:b]
        assert s.count(an) == 1, bid
        t = t[:a] + s.replace(an, sec() + an) + t[b:]
    return t


def s2(t):
    """Bloques 15 y 16 (ids actuales): diapositivas 14 (pancreatitis crónica) y 13 (adenocarcinoma), cierre y bibliografía."""
    import ampliacion_pancreas as AP
    for bid, nuevo, old, new in (('ap2pb15', AP.B15, AP.TXT15_OLD, AP.TXT15_NEW), ('ap2pb16', AP.B16, AP.TXT16_OLD, AP.TXT16_NEW)):
        a, b = seccion(t, bid); s = t[a:b]
        assert s.count(old) == 1, bid
        s = s.replace(old, new)
        anc = '<div class="ap2p-acto a1">'
        i = s.index(anc); s = s[:i] + nuevo + '\n' + s[i:]
        t = t[:a] + s + t[b:]
    assert t.count(AP.CIERRE_OLD) == 1
    t = t.replace(AP.CIERRE_OLD, AP.CIERRE_NEW)
    bib = '<li><b>Contenido de la cátedra de Anatomía Patológica II · Final.</b>'
    assert t.count(bib) == 1
    return t.replace(bib, '<li><b>Documentos «laminário» del semestre y fotos de la pasta «Láminas» (nov. 2026).</b> Fichas oficiales (órgano, proceso, descripción y diagnóstico) de las láminas del semestre, y fotos de microscopio identificadas por el nombre del archivo.</li>\n' + bib)


def _bloques(t, ids):
    import bloques_nuevos as BN
    todos = {re.search(r'id="(ap2pb\d\d)"', x).group(1): x for x in BN.todos()}
    i = t.index('<section class="container" id="ap2pbanco"')
    return t[:i] + ''.join(todos[k] for k in ids) + t[i:]


def s3a(t):
    """Bloques 19–21 (tiroides, cánceres de tiroides, reproductor femenino), antes del banco general; CSS de la ficha oficial (palabras largas no ensanchan la tabla en el celular)."""
    t = _bloques(t, ('ap2pb19', 'ap2pb20', 'ap2pb21'))
    css_anc = '#tab-anatoprat2 .ap2p-tab tr:last-child td{border-bottom:0}'
    assert t.count(css_anc) == 1
    return t.replace(css_anc, css_anc + '\n#tab-anatoprat2 .ap2p-ficha td{overflow-wrap:anywhere}\n#tab-anatoprat2 .ap2p-ficha td:first-child{width:7.6rem}\n#tab-anatoprat2 .ap2p-ficha ul{margin:.1rem 0;padding-left:1.1rem}\n#materias-container #tab-anatoprat2 .ap2p-ficha .rmc-scroll table{min-width:0}')


def s3a2(t):
    """Bloques 22–23 (piel, reproductor masculino), antes del banco general."""
    return _bloques(t, ('ap2pb22', 'ap2pb23'))


def s3b(t):
    """Bloque 24 (pulmón y otras láminas), antes del banco general."""
    import bloque24 as B24
    i = t.index('<section class="container" id="ap2pbanco"')
    return t[:i] + B24.todos() + t[i:]


def s4(t):
    """«Más vistas · documentos del semestre»: las 80 fotos de los documentos A/B (54 diagnósticos) en 22+ bloques, antes de las preguntas (bloques 01–18) o de «Qué falta» (19–24)."""
    import docs_vistas as DV
    for bid in DV.POR_BLOQUE:
        a, b = seccion(t, bid); sec = t[a:b]; n = int(bid[-2:]); extra = DV.seccion(bid)
        ancla = f'<div class="quiz-section">\n<h3>❓ Preguntas · Bloque {n:02d}</h3>' if n <= 18 else '<div class="rmc-note"><b>🧭 Qué falta de los próximos materiales:</b>'
        assert sec.count(ancla) == 1, (bid, sec.count(ancla))
        t = t[:a] + sec.replace(ancla, extra + '\n' + ancla) + t[b:]
    return t


def s5(t):
    """Cuadros «⚡ En una mirada» (bloques 01–14, 17, 18) y «🔎 Cómo reconocerla y con qué no confundirla»: condensan lo que el bloque ya trae, sin contenido médico nuevo."""
    import enmirada as EM
    return EM.aplicar(t)[0]


MARCA = '<!-- ap2p-rev:24-11 -->'


def s6(t):
    """Glosario clicable (bloques 01–24): el mapa de términos se construye UNA vez a partir del estado anterior y se aplica sección por sección."""
    import glosario as GL
    mapa = GL.construir_mapa(t)
    for m in list(re.finditer(r'<section class="container" id="(ap2pb\d\d)"', t))[::-1]:
        a, b = seccion(t, m.group(1))
        s_, _ = GL.aplicar(t[a:b], mapa, {})
        t = t[:a] + s_ + t[b:]
    return t


def s7(t):
    """Orden de los slides 13→14 (ids intactos; rótulos visibles 15↔16; banco y mazo en el mismo orden) y marcador de la revisión."""
    import reordenar as RO
    t = RO.aplicar(t)
    return t.replace('<section id="ap2pportada" hidden aria-hidden="true"></section>', '<section id="ap2pportada" hidden aria-hidden="true"></section>\n' + MARCA, 1)


ETAPAS = [('s1a', s1a), ('s1b', s1b), ('s2', s2), ('s3a', s3a), ('s3a2', s3a2), ('s3b', s3b), ('s4', s4), ('s5', s5), ('s6', s6), ('s7', s7)]


def base_html(base='origin/main'):
    return subprocess.check_output(['git', '-C', ROOT, 'show', f'{base}:{REL}']).decode('utf-8')


def aplicar(t, ate=None):
    """aplica as etapas de ETAPAS até `ate` (inclusive); sem `ate`, todas as desta PR"""
    nomes = [n for n, _ in ETAPAS]
    fin = len(ETAPAS) if ate is None else nomes.index(ate) + 1
    for _, f in ETAPAS[:fin]:
        t = f(t)
    return t


if __name__ == '__main__':
    a = sys.argv
    if '--lista' in a:
        print(' '.join(n for n, _ in ETAPAS)); sys.exit(0)
    base = a[a.index('--base') + 1] if '--base' in a else 'origin/main'
    ate = a[a.index('--ate') + 1] if '--ate' in a else None
    out = aplicar(base_html(base), ate)
    if '--saida' in a:
        open(a[a.index('--saida') + 1], 'w', encoding='utf-8').write(out)
    elif '--escrever' in a:
        open(F, 'w', encoding='utf-8').write(out)
    print('ok · etapas até', ate or ETAPAS[-1][0], '· bytes', len(out))
