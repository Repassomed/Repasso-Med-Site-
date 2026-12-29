"""Miniaturas (480x320, webp) das ilustrações por bloco para os cards do índice geral: assets/art/<slug>/mini/.
Uso: python3 tools/art-minis.py [slug ...]   (só gera o que falta; precisa de Pillow)"""
import sys, glob, os
from PIL import Image, ImageOps
ART = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'Repasso-Med-Site--main', 'Atual - Copia', 'assets', 'art')
CONGELADAS = {'bioestadistica', 'imagenologia'}   # sem alterações até nova ordem do dono
def gerar(src, dst):
    if os.path.exists(dst): return 0
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    ImageOps.fit(Image.open(src).convert('RGB'), (480, 320), Image.LANCZOS).save(dst, 'WEBP', quality=74, method=6)
    return 1
if __name__ == '__main__':
    n = 0
    for slug in sys.argv[1:] or sorted(os.listdir(ART)):
        if slug in CONGELADAS: continue
        for f in sorted(glob.glob(os.path.join(ART, slug, 'bloco-*.webp')) + glob.glob(os.path.join(ART, slug, 'lateral-*.webp'))):
            n += gerar(f, os.path.join(ART, slug, 'mini', os.path.basename(f)))
    print(n, 'miniaturas')
