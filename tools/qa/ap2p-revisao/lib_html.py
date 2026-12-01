# AP II Práctica · helpers de HTML (vistas con foto, atlas interactivo, fichas). Todo en castellano simple, voseo del sitio.
import html, re
IMG = '/assets/img/anatoprat2/'
def esc(s): return html.escape(s, quote=True)
def src(slug):
    """slug corto = foto del teléfono (lam-fotos-<slug>); stem completo 'lam-...' = laminario de la cátedra"""
    return IMG + (slug if slug.startswith('lam-') else 'lam-fotos-' + slug) + '.webp'

def view(slug, titulo, alt, extra=''):
    return ('    <figure class="ap2p-view" onclick="this.classList.toggle(\'ap2p-big\')">\n'
            f'      <img src="{src(slug)}" alt="{esc(alt)}" loading="lazy" decoding="async">\n'
            f'      <figcaption><b>{titulo}</b>{extra}</figcaption>\n    </figure>\n')

def plano(s):
    """el atlas del sitio escribe la leyenda con textContent: nada de HTML en nombre ni explicación"""
    return re.sub(r'<[^>]+>', '', s)

def evidencia(slug):
    """Campo SUGESTIVO × CONFIRMADO (parecer da coordenação, #786, 01/12): o nome do arquivo nunca é prova de diagnóstico.
    - foto do telefone (pasta «Láminas»): identificação = só o nome do arquivo → campo sugestivo;
    - laminario «Final» / P2 da cátedra: identificação = ficha da página → lámina confirmada pela ficha;
    - recorte de slide: estruturas rotuladas pelo próprio slide."""
    if not slug.startswith('lam-') or slug.startswith('lam-fotos-'):
        return ('  <div class="ap2p-nc ap2p-evid" data-evid="sugestivo"><b>⚠️ Campo sugestivo:</b> esta foto se identifica <b>solo por el nombre del archivo</b>, '
                'y el nombre no prueba el diagnóstico. Los puntos marcan lo que se ve; lo que dice «compatible» no se puede confirmar en este campo. No es un informe de patología.</div>\n')
    if slug.startswith('lam-s'):
        return ('  <div class="ap2p-nc ap2p-evid" data-evid="slide"><b>✅ Rotulado por el slide:</b> la lámina y las estructuras señaladas son las que rotula el propio slide de la cátedra.</div>\n')
    return ('  <div class="ap2p-nc ap2p-evid" data-evid="ficha"><b>✅ Lámina confirmada por la ficha</b> del laminario de la cátedra. Los puntos son una lectura visual de apoyo, '
            'no un informe de patología: lo que el aumento no resuelve se dice en cada punto.</div>\n')

def atlas(slug, alt_base, puntos, hint='👆 TOCÁ LOS NÚMEROS · detalles a mayor aumento'):
    """puntos = [(x%, y%, nombre, explicación)] ; coordenadas sobre la imagen cuadrada recortada."""
    pts = ''.join(
        f'<button class="rmatlas-pt" type="button" style="left:{x}%;top:{y}%" data-n="{i}" data-x="{x}" data-y="{y}" data-name="{esc(plano(n))}" data-expl="{esc(plano(e))}">{i}</button>'
        for i, (x, y, n, e) in enumerate(puntos, 1))
    nombres = '; '.join(plano(p[2]).lower() for p in puntos)
    alt = esc(f'{alt_base} Lleva puntos numerados que señalan: {nombres}.')
    return (evidencia(slug) + '  <div class="rmatlas"><div class="rmatlas-h">🗺️ Atlas interactivo · <b>TOCÁ LOS NÚMEROS</b></div><div class="rmatlas-grid"><div class="rmatlas-overview">'
            f'<img class="rmatlas-base" src="{src(slug)}" alt="{alt}" loading="lazy" decoding="async">{pts}'
            f'<div class="rmatlas-hint">{hint}</div></div>'
            '<div class="rmatlas-detail"><div class="rmatlas-zoomstage"><img class="rmatlas-zoomimg" alt="" aria-hidden="true"><div class="rmatlas-zhint">Tocá un número para ampliar la región</div></div>'
            '<div class="rmatlas-legend"></div><div class="rmatlas-expl"></div></div></div></div>\n')

def fichas_tabla(filas):
    """filas = [(campo, valor_html)]"""
    return ('<div class="ap2p-tab ap2p-ficha">\n<div class="ap2p-tab-h">🧾 Ficha oficial de la lámina</div>\n<div class="rmc-scroll"><table>\n<tbody>\n' +
            ''.join(f'<tr><td><b>{c}</b></td><td>{v}</td></tr>\n' for c, v in filas) + '</tbody>\n</table></div>\n</div>\n')
