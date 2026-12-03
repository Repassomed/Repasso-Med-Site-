#!/usr/bin/env python3
# AP II Práctica · conferência dos ATIVOS (imagens) da revisão integral — só leitura, sem rede.
# Uso (da raiz do repositório):  python3 tools/qa/ap2p-revisao/ativos.test.py [--base <sha>]  (por defecto, la main ANTERIOR a la integración #786)
# Confere: (1) cada imagem do manifesto sha256 existe e tem o hash declarado; (2) nenhuma delas existia na base (zero sobrescrita);
# (3) os arquivos preexistentes da pasta são idênticos (blob) aos da base; (4) todas são WebP válidos; (5) sem colisão de nomes por maiúsculas/minúsculas.
import hashlib, os, subprocess, sys
from PIL import Image

ROOT = subprocess.check_output(['git', 'rev-parse', '--show-toplevel']).decode().strip()
BASE_HISTORICA = '97bc109ff52d9c8269515e4be1f7303f3e3bd7d3'   # main antes de la #786: las 142 imágenes aún no existían
base = sys.argv[sys.argv.index('--base') + 1] if '--base' in sys.argv else BASE_HISTORICA
D = 'Repasso-Med-Site--main/Atual - Copia/assets/img/anatoprat2'
MAN = os.path.join(ROOT, 'docs/nova-era-temas/PROVENIENCIA-IMAGENS-AP2P.sha256')
ok = bad = 0


def T(c, m, x=None):
    global ok, bad
    if c:
        ok += 1
    else:
        bad += 1
        print('  ✗ FALHA:', m, ('→ ' + str(x)[:300]) if x is not None else '')


man = {}
for l in open(MAN, encoding='utf-8'):
    l = l.rstrip('\n')
    if l:
        h, p = l.split('  ', 1)
        man[p] = h
T(len(man) == 142, 'manifesto com 142 imagens novas', len(man))
na_base = set(subprocess.check_output(['git', '-C', ROOT, 'ls-tree', '-r', '--name-only', base, '--', D]).decode().splitlines())
for p, h in sorted(man.items()):
    rel = D + '/' + p[len('assets/img/anatoprat2/'):]
    f = os.path.join(ROOT, rel)
    T(os.path.exists(f), f'existe: {p}')
    if not os.path.exists(f):
        continue
    T(hashlib.sha256(open(f, 'rb').read()).hexdigest() == h, f'sha256 confere: {p}')
    T(rel not in na_base, f'não existia na base (zero sobrescrita): {p}')
    try:
        im = Image.open(f); im.verify(); T(Image.open(f).format == 'WEBP', f'WebP válido: {p}')
    except Exception as e:
        T(False, f'imagem ilegível: {p}', e)
# preexistentes intactos
pre = 0
for rel in sorted(na_base):
    f = os.path.join(ROOT, rel)
    T(os.path.exists(f), f'preexistente continua: {rel}')
    if os.path.exists(f):
        blob = subprocess.check_output(['git', '-C', ROOT, 'rev-parse', f'{base}:{rel}']).decode().strip()
        T(subprocess.check_output(['git', '-C', ROOT, 'hash-object', f]).decode().strip() == blob, f'preexistente idêntico à base: {rel}')
        pre += 1
T(pre == 142, '142 arquivos preexistentes conferidos contra a base', pre)
todos = [os.path.relpath(os.path.join(r, f), os.path.join(ROOT, D)) for r, _, fs in os.walk(os.path.join(ROOT, D)) for f in fs]
T(len(todos) == 284, '284 arquivos na pasta (142 preexistentes + 142 novos)', len(todos))
T(len({t.lower() for t in todos}) == len(todos), 'sem colisão de nomes por maiúsculas/minúsculas')
print(f'\nap2p ativos: {ok}/{ok + bad} OK' + (f' — {bad} FALHAS' if bad else ''))
sys.exit(1 if bad else 0)
