#!/usr/bin/env python3
# Prueba del simulacro de exclusión de las 142 imágenes (NO excluye nada): lista reproducible, hashes, impacto y rechazo sin confirmación.
import hashlib, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import importlib.util
spec = importlib.util.spec_from_file_location('ex', os.path.join(HERE, 'excluir-imagens.py')); ex = importlib.util.module_from_spec(spec); spec.loader.exec_module(ex)
ok = bad = 0
def T(c, m, x=None):
    global ok, bad
    if c: ok += 1
    else: bad += 1; print('  ✗ FALHA:', m, x if x is not None else '')
L = ex.lista()
T(len(L) == 142, '142 imágenes en la lista', len(L))
T(all(os.path.exists(os.path.join(ex.ROOT, r)) for _, r, _, _ in L), 'todas existen en el árbol (nada fue excluido)')
T(all(hashlib.sha256(open(os.path.join(ex.ROOT, r), 'rb').read()).hexdigest() == h for h, r, _, _ in L), 'sha256 de cada archivo = manifiesto')
T(L == ex.lista(), 'la lista es reproducible (misma salida dos veces)')
T(all(g != '?' for *_, g in L), 'todas tienen grupo de procedencia')
I = ex.impacto()
nh = sum(1 for v in I.values() if v[0]); nj = sum(1 for v in I.values() if v[1])
T(nh == 139 and nj == 3, '139 referenciadas por el HTML y 3 (viñetas) por el JS', (nh, nj))
p = subprocess.run([sys.executable, os.path.join(HERE, 'excluir-imagens.py'), '--aplicar'], capture_output=True, text=True)
T(p.returncode != 0 and 'rechazado' in (p.stderr + p.stdout), '--aplicar sin confirmación es rechazado')
T(all(os.path.exists(os.path.join(ex.ROOT, r)) for _, r, _, _ in L), 'tras el intento, ningún archivo fue borrado')
print(f'\nap2p excluir-imagens (simulacro): {ok}/{ok + bad} OK' + (f' — {bad} FALHAS' if bad else ''))
sys.exit(1 if bad else 0)
