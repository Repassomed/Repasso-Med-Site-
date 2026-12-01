#!/usr/bin/env python3
# AP II Práctica · lista reproducible de las 142 imágenes NUEVAS sin licencia/autoría comprobadas, y simulacro de su exclusión.
# NO excluye nada por defecto. Uso (desde la raíz del repositorio):
#   python3 tools/qa/ap2p-revisao/excluir-imagens.py --lista      # imprime «sha256  ruta  grupo» (142 líneas, todas «no autorizadas» hasta confirmación)
#   python3 tools/qa/ap2p-revisao/excluir-imagens.py --impacto    # qué páginas/código referencian cada imagen (excluir solo los archivos ROMPE esas referencias)
#   python3 tools/qa/ap2p-revisao/excluir-imagens.py --aplicar    # BORRA los 142 archivos del árbol (git rm); pide la confirmación --si-estoy-seguro
# Excluir solo los archivos NO basta: el HTML (139 imágenes) y el JS de vinhetas (3) las referencian. Una exclusión limpia exige regenerar el HTML sin las etapas
# que las usan (ver etapas.py: s1a, s3a/s3a2/s3b, s4, y los atlas) o dejar las páginas con imágenes rotas; el Guard («assets») lo detectaría.
import hashlib, os, re, subprocess, sys

ROOT = subprocess.check_output(['git', 'rev-parse', '--show-toplevel']).decode().strip()
BASE = 'Repasso-Med-Site--main/Atual - Copia/'
MAN = os.path.join(ROOT, 'docs/nova-era-temas/PROVENIENCIA-IMAGENS-AP2P.sha256')
HTML = os.path.join(ROOT, BASE + 'netlify/functions/materias-privadas/anatomia-patologica-ii-practica.html')
JS = os.path.join(ROOT, BASE + 'assets/rm-materia-sistema.js')
GRUPOS = (('lam-doc-', 'documentos A/B del semestre'), ('lam-final-', 'PDF laminario Final'), ('lam-fotos-', 'fotos de celular, pasta «Láminas»'), ('lam-p2-', 'PDF P2'), ('lam-s02-', 'recortes del slide 02'), ('vig/', 'viñetas (recortes)'))


def lista():
    out = []
    for l in open(MAN, encoding='utf-8'):
        l = l.rstrip('\n')
        if not l: continue
        h, p = l.split('  ', 1)
        rel = p[len('assets/img/anatoprat2/'):]
        g = next((n for pre, n in GRUPOS if rel.startswith(pre)), '?')
        out.append((h, BASE + 'assets/img/anatoprat2/' + rel, rel, g))
    return out


def impacto():
    html = open(HTML, encoding='utf-8').read(); js = open(JS, encoding='utf-8').read()
    secs = list(re.finditer(r'<section class="container" id="(ap2pb\d\d|ap2pbanco|ap2pmazo|ap2pcierre)"', html))
    res = {}
    for h, ruta, rel, g in lista():
        en_html = sorted({secs[max(i for i, m in enumerate(secs) if m.start() < k.start())].group(1) for k in re.finditer(re.escape('/assets/img/anatoprat2/' + rel), html) if any(m.start() < k.start() for m in secs)})
        en_js = rel.startswith('vig/') and ('assets/img/anatoprat2/vig/' in js)
        res[rel] = (en_html, en_js)
    return res


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--lista' in a or not a:
        for h, ruta, rel, g in lista(): print(f'{h}  {ruta}  {g}')
    elif '--impacto' in a:
        r = impacto()
        for rel, (hh, jj) in r.items(): print(f'{rel}: html={",".join(hh) or "-"} js={"sí (vinheta por convención de nombre)" if jj else "-"}')
        print(f'\n{len(r)} imágenes · {sum(1 for v in r.values() if v[0])} referenciadas por el HTML · {sum(1 for v in r.values() if v[1])} por el JS')
    elif '--aplicar' in a:
        if '--si-estoy-seguro' not in a: sys.exit('rechazado: falta --si-estoy-seguro (esto borra 142 archivos y deja referencias rotas en el HTML)')
        for h, ruta, rel, g in lista(): subprocess.check_call(['git', '-C', ROOT, 'rm', '-q', '--', ruta])
        print('142 archivos retirados del árbol (índice de git). Falta regenerar el HTML sin ellos.')
