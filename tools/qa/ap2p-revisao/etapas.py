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


ETAPAS = [('s1a', s1a)]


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
