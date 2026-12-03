# AP II Práctica · bloques 19–23 (después de la lámina 16 / pielonefritis): tiroides, cánceres de tiroides, reproductor femenino, piel y partes blandas, reproductor masculino.
# FUENTES: SOLO los dos documentos nuevos («laminário_261110…» = A, «laminário - 2…» = B) y las 3 fotos de la pasta «Láminas» (Hashimoto, carcinoma papilar, condiloma).
# NO hay diapositivas teóricas de estos temas: no se inventa teoría; cada bloque dice qué falta de los próximos materiales de José.
from lib_html import atlas, fichas_tabla, view, esc

AP1P = 'Esta lámina ya tiene ficha y atlas en <b>Anatomía Patológica I Práctica</b> (misma descripción en el documento del semestre); acá se resume para seguir la secuencia de la materia.'

def lam(l):
    """l = dict(slug, titulo, area, organo, proceso, desc[list], dx, clave, buscar, fuente, nota=None, foto=None, atlas=None, cruz=False)"""
    o = [f'<div class="ap2p-lam" id="lam-{l["slug"]}">\n  <div class="ap2p-lam-h"><b>{l["organo"]} · {l["dx"]}</b><span>{l["proceso"]}</span></div>\n']
    atl = [l['atlas']] if l.get('atlas') else []
    if l.get('atlas2'): atl.append(l['atlas2'])
    con_atlas = {x[0] for x in atl}
    vs = ([l['foto']] if l.get('foto') else []) + list(l.get('vistas', []))
    vs = [v for v in vs if v[0] not in con_atlas]      # la foto que ya está en un atlas no se repite como vista
    if vs:
        o.append('  <div class="ap2p-views">\n' + ''.join(view(sv, t, alt) for sv, t, alt in vs) + '  </div>\n')
    for sa, ab, pts in atl: o.append(atlas(sa, ab, pts))
    o.append('  <div class="ap2p-body">\n')
    desc = '<ul class="lam-find">' + ''.join(f'<li>{x}</li>' for x in l['desc']) + '</ul>'
    filas = [('Área', l['area']), ('Órgano', l['organo']), ('Proceso', l['proceso']), ('Descripción oficial', desc), ('Diagnóstico', f'<b>{l["dx"]}</b>')]
    if l.get('ficha_final'):
        pg, bl = l['ficha_final']; filas.append(('Descripción en el laminario Final', '<ul class="lam-find">' + ''.join(f'<li>{x}</li>' for x in bl) + '</ul>'))
        l = dict(l, fuente=l['fuente'] + f'; laminario «Final», pág. {pg}')
    o.append(fichas_tabla(filas + [('Fuente', l['fuente'])]))
    o.append(f'    <div class="ap2p-look"><b>👁️ Qué buscar:</b> {l["buscar"]}</div>\n')
    o.append(f'    <div class="ap2p-look"><b>⭐ Lo más característico:</b> {l["clave"]}</div>\n')
    if l.get('nota'): o.append(f'    <div class="ap2p-nc"><b>⚠️ Fuente:</b> {l["nota"]}</div>\n')
    if l.get('cruz'): o.append(f'    <div class="ap2p-nc"><b>🔗</b> {AP1P}</div>\n')
    if not (l.get('foto') or l.get('vistas') or l.get('atlas')): o.append('    <div class="ap2p-nc"><b>🖼️ Imagen:</b> todavía no hay foto identificada de esta lámina en el material recibido; se agregará cuando lleguen.</div>\n')
    o.append('  </div>\n</div>\n')
    return ''.join(o)

def comparativo(titulo, cab, filas):
    h = ''.join(f'<th>{c}</th>' for c in cab)
    r = ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in f) + '</tr>\n' for f in filas)
    return f'<div class="ap2p-tab">\n<div class="ap2p-tab-h">{titulo}</div>\n<div class="rmc-scroll"><table>\n<thead><tr>{h}</tr></thead>\n<tbody>\n{r}</tbody>\n</table></div>\n</div>\n'

def bloque(n, marcador, emoji_h2, h2, cap, resumen, comp, laminas, pendiente, post=''):
    o = [f'<section class="container" id="ap2pb{n:02d}">\n<div class="section-marker"><span class="section-marker-num">— BLOQUE {n:02d} · FINAL · {marcador}</span></div>\n<h2>{emoji_h2} {h2}</h2>\n']
    o.append(f'<p class="rmc-cap">{cap}</p>\n')
    o.append(f'<div class="rmc-postit"><h4><span>📌</span>Cómo está armado este bloque</h4>\n{resumen}\n</div>\n')
    o.append(comp)
    o.append('<h3>🗺️ Láminas del bloque</h3>\n')
    for l in laminas: o.append(lam(l))
    o.append(f'<div class="rmc-note"><b>🧭 Qué falta de los próximos materiales:</b> {pendiente}</div>\n')
    o.append(post)
    o.append('</section>\n')
    return ''.join(o)

ESTADO = ('<p>Este bloque nace <b>de las láminas</b>: el documento del semestre trae, para cada una, <b>órgano, proceso, descripción y diagnóstico</b>. '
          '<b>Todavía no hay diapositivas teóricas</b> de este tema, así que acá <b>no</b> se explican causas, genes, clínica ni tratamiento: eso entra cuando lleguen. '
          'La estructura queda lista para recibirlos.</p>')

# ---------------------------------------------------------------- 19 · tiroides (enfermedades)
L19 = [
 dict(slug='bocio', area='Glándulas endocrinas · tiroides', organo='Glándula tiroides', proceso='Adaptación · hiperplasia e hipertrofia', dx='Bocio coloide multinodular',
      desc=['<b>Hiperplasia</b> y <b>aplanamiento</b> del epitelio folicular', '<b>Coloide abundante</b>', 'Ausencia de cápsula prominente'],
      clave='<b>mucho coloide</b> dentro de folículos con epitelio <b>aplanado</b>, sin cápsula marcada.', buscar='folículos <b>grandes y llenos de coloide rosado</b>, con un epitelio muy fino.',
      fuente='documento «laminário_261110», pág. 1'),
 dict(slug='hashimoto', area='Glándulas endocrinas · tiroides', organo='Glándula tiroides', proceso='Inflamación crónica', dx='Tiroiditis de Hashimoto',
      desc=['Folículos tiroideos <b>atróficos</b>', '<b>Nódulos linfoides con centros germinativos</b>', '<b>Fibrosis</b>', '<b>Células de Hürthle</b>'],
      clave='<b>folículos linfoides con centro claro</b> en medio de un infiltrado de linfocitos que ocupa el lugar del tejido folicular.', buscar='<b>nódulos redondos de linfocitos con el centro más pálido</b> y poco tejido tiroideo entre ellos.',
      fuente='documento «laminário_261110», pág. 4',
      foto=('hashimoto', 'Vista · folículos linfoides', 'Foto de microscopio en campo circular claro: infiltrado denso de linfocitos azul violáceo con varios nódulos redondos de centro pálido, una banda rosada fibrosa en el borde superior y un espacio blanco debajo.'),
      atlas=('hashimoto', 'Foto de microscopio de tiroides con varios folículos linfoides de centro claro dentro de un infiltrado denso de linfocitos.', [
        (31, 37, 'Folículo linfoide con centro claro', 'Nódulo redondo de linfocitos con el centro más pálido: <b>compatible</b> con el <b>centro germinativo</b> de la descripción oficial.'),
        (53, 65, 'Otro folículo linfoide', 'Segundo nódulo con centro claro, en la parte baja: los folículos son <b>varios</b>, no uno solo.'),
        (28, 17, 'Banda fibrosa del borde', 'Banda rosada en el borde superior. A este aumento <b>no</b> se resuelven los folículos tiroideos atróficos ni las células de Hürthle.')])),
 dict(slug='adenoma-folicular', area='Glándulas endocrinas · tiroides', organo='Glándula tiroides', proceso='Neoplasia benigna', dx='Adenoma folicular de tiroides',
      desc=['Proliferación neoplásica <b>benigna</b>', 'Aspecto <b>normofolicular</b> y <b>microfolicular</b>'],
      clave='una <b>neoplasia benigna</b> hecha de folículos bien formados, de tamaño normal o pequeño.', buscar='folículos <b>normales o pequeños</b> agrupados en una proliferación bien delimitada.',
      fuente='documento «laminário - 2», pág. 2'),
]
COMP19 = comparativo('⚖️ Tres láminas de tiroides, lado a lado', ['Lámina', 'Proceso', 'Qué domina', 'Palabra clave'], [
    ['<b>Bocio coloide multinodular</b>', 'Adaptación (hiperplasia/hipertrofia)', 'Folículos con mucho coloide y epitelio aplanado', '<b>Coloide abundante</b>'],
    ['<b>Tiroiditis de Hashimoto</b>', 'Inflamación crónica', 'Linfocitos con centros germinativos, folículos atróficos, fibrosis', '<b>Centros germinativos</b>'],
    ['<b>Adenoma folicular</b>', 'Neoplasia benigna', 'Folículos normo/microfoliculares en una proliferación benigna', '<b>Microfolicular</b>']])
PEND19 = ('causas, genes, clínica y tratamiento de bocio, Hashimoto y adenoma folicular; criterios para separar adenoma de carcinoma; <b>fotos</b> del bocio y del adenoma folicular.')

# ---------------------------------------------------------------- 20 · cánceres de tiroides
L20 = [
 dict(slug='ca-papilar', area='Glándulas endocrinas · tiroides', organo='Glándula tiroides', proceso='Neoplasia maligna', dx='Carcinoma papilar de tiroides',
      desc=['<b>Papilas</b> con eje fibrovascular, cubiertas por células atípicas', '<b>Cuerpos de psamoma</b>', 'Núcleos en <b>vidrio esmerilado</b>', 'Plegamiento de la <b>membrana nuclear</b> sobre sí (la diapositiva-ficha dice «membrana nuclear»; el documento B escribe «membrana celular») e <b>hendiduras nucleares</b>', 'Líneas hipercromáticas en el eje nuclear: aspecto de <b>«grano de café»</b>'],
      clave='<b>papilas con eje fibrovascular</b> y, a mayor aumento, <b>núcleos en vidrio esmerilado con hendiduras</b>.', buscar='primero las <b>papilas</b> (dedos con un eje de vasos); los núcleos se miran después, a mayor aumento.',
      fuente='documento «laminário - 2», pág. 5',
      nota='el documento B escribe «plegamiento de la <b>membrana celular</b>»; la diapositiva-ficha de la cátedra dice <b>membrana nuclear</b> (discrepancia resuelta a favor de la diapositiva). En la foto los núcleos <b>no</b> se resuelven (ni el vidrio esmerilado ni los psamomas).',
      foto=('tiroides-papilar', 'Vista · papilas y espacios císticos', 'Foto de microscopio en campo circular: proyecciones papilares con eje de tejido conectivo hacia espacios claros, a la derecha un espacio amplio con papilas libres, a la izquierda un estroma rosado con un vaso congestivo y, arriba, un óvalo rosado homogéneo.'),
      atlas=('tiroides-papilar', 'Foto de microscopio de tiroides con proyecciones papilares hacia espacios claros.', [
        (43, 56, 'Papilas con eje fibrovascular', 'Proyecciones en forma de dedo con un eje de tejido conectivo y vasos: es el patrón <b>papilar</b>.'),
        (76, 43, 'Más papilas', 'Frondes papilares del lado derecho: el patrón se repite, no es un hallazgo aislado.'),
        (80, 19, 'Espacio con papilas libres', 'Cavidad clara con papilas que se proyectan hacia su interior.')])),
 dict(slug='ca-medular', area='Glándulas endocrinas · tiroides', organo='Glándula tiroides', proceso='Neoplasia maligna', dx='Carcinoma medular de tiroides',
      desc=['Células <b>pleomórficas</b>', '<b>Depósito de amiloide</b> en el estroma'],
      clave='células <b>pleomórficas</b> con <b>amiloide</b> en el estroma.', buscar='un estroma <b>rosado, amorfo</b> (amiloide) entre células de tamaño variable.',
      fuente='documento «laminário - 2», pág. 5'),
]
COMP20 = comparativo('⚖️ Dos cánceres de tiroides en el documento', ['Lámina', 'Qué se describe', 'Palabra clave'], [
    ['<b>Carcinoma papilar</b>', 'Papilas con eje fibrovascular, psamomas, núcleos en vidrio esmerilado con hendiduras y «grano de café»', '<b>Papilas + vidrio esmerilado</b>'],
    ['<b>Carcinoma medular</b>', 'Células pleomórficas y depósito de amiloide en el estroma', '<b>Amiloide</b>']])
PEND20 = ('origen celular, genes (p. ej. los que asocia el material), clínica, pronóstico y tratamiento; <b>otros</b> cánceres de tiroides si la cátedra los incluye; <b>foto</b> del carcinoma medular; confirmación de la frase sobre la «membrana».')

# ---------------------------------------------------------------- 21 · reproductor femenino
L21 = [
 dict(slug='endometriosis', area='Sistema reproductor femenino · trompa uterina', organo='Trompa uterina', proceso='Inflamación crónica', dx='Endometriosis',
      desc=['<b>Glándulas endometriales benignas</b> con <b>estroma denso</b> dentro de la trompa uterina'], clave='<b>glándulas y estroma de tipo endometrial</b> en un lugar donde no corresponden.', buscar='glándulas benignas rodeadas de un estroma denso y celular.', fuente='documento «laminário_261110», pág. 5'),
 dict(slug='cervicitis', area='Sistema reproductor femenino · cérvix', organo='Cérvix', proceso='Inflamación crónica', dx='Cervicitis crónica',
      desc=['Mucosa endocervical con <b>metaplasia escamosa</b>', '<b>Coilocitos</b>', 'Infiltrado <b>linfocitario</b>', 'Eritrocitos extravasados, vasos dilatados y edema'], clave='<b>metaplasia escamosa + coilocitos + linfocitos</b> en la mucosa del cuello.', buscar='mucosa endocervical con cambio a epitelio escamoso y células con halo claro (coilocitos).', fuente='documento «laminário_261110», pág. 5'),
 dict(slug='ca-escamoso-cervix', area='Sistema reproductor femenino · cérvix', organo='Útero / cérvix', proceso='Neoplasia maligna', dx='Carcinoma escamoso de cuello uterino',
      desc=['Proliferación <b>infiltrativa</b> de <b>nidos y cordones</b> de células escamosas', 'Células <b>pleomórficas</b>, núcleos hipercromáticos', '<b>Mitosis frecuentes</b>'], clave='<b>nidos y cordones</b> de células escamosas que <b>infiltran</b>.', buscar='nidos y cordones de células atípicas dentro del estroma del cuello uterino.', fuente='documento «laminário - 2», pág. 6'),
 dict(slug='leiomioma', area='Sistema reproductor femenino · útero', organo='Útero', proceso='Neoplasia benigna', dx='Leiomioma',
      desc=['Proliferación <b>benigna</b> de músculo liso en el <b>miometrio</b>', 'Células <b>fusiformes</b> sin atipias', 'Patrón <b>arremolinado</b>'], clave='<b>células fusiformes en remolino</b>, sin atipias.', buscar='haces de células alargadas que se cruzan en remolino.', fuente='documento «laminário - 2», pág. 1', cruz=True),
 dict(slug='leiomiosarcoma', area='Sistema reproductor femenino · útero', organo='Útero', proceso='Neoplasia maligna', dx='Leiomiosarcoma',
      desc=['Proliferación de <b>células musculares lisas</b> con atipias y <b>pleomorfismo</b>', '<b>Ausencia de polaridad</b>, anisonucleosis', '<b>Mitosis atípica</b>'], clave='la misma estirpe muscular del leiomioma, pero con <b>atipias, pleomorfismo y mitosis atípica</b>.', buscar='células musculares con núcleos de tamaño muy desigual y mitosis anormales.', fuente='documento «laminário - 2», pág. 6'),
 dict(slug='teratoma-ovarico', area='Sistema reproductor femenino · ovario', organo='Ovario', proceso='Neoplasia benigna', dx='Teratoma ovárico',
      desc=['Proliferación <b>benigna</b> con tejido epitelial', '<b>Glándulas sebáceas, folículos pilosos y glándulas sudoríparas</b>', 'Tejido <b>muscular liso, adiposo y cartilaginoso</b>'], clave='<b>varios tejidos maduros mezclados</b> (piel y anexos, músculo, grasa y cartílago).', buscar='estructuras de piel (folículos, glándulas) junto con grasa, músculo y cartílago.', fuente='documento «laminário - 2», pág. 1', cruz=True),
 dict(slug='cistoadenoma-mucinoso', area='Sistema reproductor femenino · ovario', organo='Ovario', proceso='Neoplasia benigna', dx='Cistoadenoma mucinoso de ovario',
      desc=['<b>Quiste</b> en el estroma ovárico', 'Revestido por epitelio <b>cilíndrico mucosecretor</b>', 'Contenido homogéneo (<b>mucina</b>) en la cavidad, <b>sin atipias</b>'], clave='un <b>quiste</b> revestido por epitelio que <b>secreta mucina</b>.', buscar='una cavidad con pared de epitelio alto y contenido rosado homogéneo.', fuente='documento «laminário - 2», pág. 2'),
 dict(slug='mastitis-granulomatosa', area='Sistema reproductor femenino · mama', organo='Mama', proceso='Inflamación crónica granulomatosa no caseificante', dx='Mastitis granulomatosa',
      desc=['<b>Células epitelioides</b> y <b>células gigantes de Langhans</b>', 'Fibroblastos y <b>halo de linfocitos</b>', 'Áreas de <b>abscesos</b>'], clave='<b>granulomas sin necrosis caseosa</b> (epitelioides + gigantes de Langhans) en la mama.', buscar='nódulos de células rosadas «en empedrado», con gigantes y un borde de linfocitos.', fuente='documento «laminário_261110», pág. 5'),
 dict(slug='cdis', area='Sistema reproductor femenino · mama', organo='Mama', proceso='Neoplasia maligna (in situ)', dx='Carcinoma ductal de mama in situ',
      desc=['Proliferación neoplásica maligna <b>ductal in situ</b>', 'Patrón <b>sólido</b> y <b>cribiforme</b>'], clave='<b>dentro del conducto</b>: células malignas que lo llenan (patrón sólido) o dejan espacios redondos como agujeros (patrón cribiforme).', buscar='conductos ocupados por células atípicas, sin salir de su pared.', fuente='documento «laminário - 2», pág. 5'),
 dict(slug='ca-ductal-invasivo', area='Sistema reproductor femenino · mama', organo='Mama', proceso='Neoplasia maligna (invasiva)', dx='Carcinoma ductal de mama invasivo',
      desc=['Células atípicas que <b>infiltran el estroma</b> en <b>fila india</b>', '<b>Desmoplasia</b>'], clave='células en <b>fila india</b> que <b>salen del conducto</b> e infiltran un estroma fibroso.', buscar='hileras de una sola célula de ancho dentro de un estroma denso.', fuente='documento «laminário - 2», pág. 5',
      nota='<b>Fila india:</b> el documento del semestre y el laminario Final (pág. 11) asocian esta descripción con el diagnóstico de carcinoma de mama invasivo; así está <b>registrado en la fuente</b>. Pero en la bibliografía habitual la «fila india» se asocia sobre todo al carcinoma <b>lobulillar</b> invasivo, no al ductal. <b>No se enseña como regla ni se corrige</b> hasta confirmarlo con la cátedra: queda pendiente de José.'),
]
COMP21 = comparativo('⚖️ Útero, ovario y mama: pares que se parecen', ['Par', 'Benigno / reactivo', 'Maligno', 'Qué cambia'], [
    ['<b>Útero</b> (músculo liso)', 'Leiomioma: fusiformes en remolino, <b>sin atipias</b>', 'Leiomiosarcoma: <b>atipias, pleomorfismo, mitosis atípica</b>', 'Mismo tejido; cambia la <b>atipia</b>'],
    ['<b>Ovario</b>', 'Teratoma (tejidos maduros mezclados) · cistoadenoma mucinoso (quiste con mucina, sin atipias)', '— (no hay lámina maligna de ovario en el documento)', 'Un tumor es <b>de varios tejidos</b>, el otro <b>de un epitelio que secreta mucina</b>'],
    ['<b>Mama</b> (ductal)', 'Mastitis granulomatosa (inflamación)', 'CDIS (dentro del conducto) → carcinoma ductal invasivo (fila india, desmoplasia)', 'In situ = <b>dentro</b> del conducto; invasivo = <b>infiltra el estroma</b>'],
    ['<b>Cérvix</b>', 'Cervicitis crónica: metaplasia escamosa, coilocitos, linfocitos', 'Carcinoma escamoso: nidos y cordones infiltrantes, mitosis frecuentes', 'Inflamación con cambios vs. <b>infiltración</b> franca']])
PEND21 = ('toda la teoría de útero, cérvix, ovario y mama (causas, VPH y otros genes, clasificación, estadificación, clínica, tratamiento); <b>fotos identificadas</b> de las 10 láminas (ninguna llegó todavía); y el material para <b>endometrio</b> si la cátedra lo agrega.')

# ---------------------------------------------------------------- 22 · piel y partes blandas
L22 = [
 dict(slug='condiloma', area='Piel · tegumentario', organo='Piel', proceso='Neoplasia benigna', dx='Condiloma acuminado',
      desc=['<b>Hiperplasia</b> del epitelio escamoso', '<b>Hiperqueratosis</b> y <b>acantosis</b>', '<b>Papilomatosis</b>', '<b>Coilocitosis</b>, sin atipias'],
      clave='<b>epitelio escamoso en dedos (papilas)</b> con queratina en la punta, y <b>sin atipias</b>.', buscar='proyecciones digitiformes de epitelio grueso con un eje conectivo vascular.',
      fuente='documento «laminário - 2», pág. 2',
      nota='la foto se llama «Codiloma acuminado» (error de ortografía del archivo); la identificación es la del nombre. La <b>coilocitosis</b> no se resuelve a este aumento.',
      foto=('condiloma', 'Vista · papilas con queratina', 'Foto de microscopio en campo circular claro: proyecciones digitiformes de epitelio escamoso grueso y violeta, con material claro ondulado en las puntas y un eje central rosado con capilares dilatados.'),
      atlas=('condiloma', 'Foto de microscopio de piel con proyecciones papilares de epitelio escamoso grueso y un eje conectivo central.', [
        (40, 36, 'Proyección papilar', 'Dedo de epitelio escamoso grueso con un eje de conectivo: <b>compatible</b> con la <b>papilomatosis</b>.'),
        (63, 16, 'Queratina en la punta', 'Material claro y ondulado en el extremo de las papilas: <b>compatible</b> con <b>hiperqueratosis</b>.'),
        (63, 71, 'Eje conectivo con vasos', 'Centro rosado con capilares dilatados que sostiene las papilas.'),
        (81, 57, 'Epitelio engrosado', 'Banda violeta gruesa de epitelio escamoso: <b>compatible</b> con <b>acantosis</b>.')])),
 dict(slug='ca-escamoso-piel', area='Piel · tegumentario', organo='Piel', proceso='Neoplasia maligna', dx='Carcinoma escamoso de piel',
      desc=['<b>Queratinocitos atípicos</b> en <b>nidos</b>', '<b>Perlas de queratina</b> abundantes'], clave='<b>nidos de queratinocitos atípicos con muchas perlas de queratina</b>.', buscar='nidos con capas concéntricas de queratina (perlas) dentro de la dermis.', fuente='documento «laminário - 2», pág. 3', cruz=True),
 dict(slug='melanoma', area='Piel · tegumentario', organo='Piel', proceso='Documento: «acumulación» (diagnóstico: melanoma)', dx='Melanoma',
      desc=['Acumulación de <b>pigmento marrón oscuro</b> (melanina) en la <b>dermis</b>'], clave='<b>pigmento marrón oscuro</b> en la dermis.', buscar='células cargadas de pigmento marrón dentro de la dermis.', fuente='documento «laminário_261110», pág. 2',
      nota='la ficha rotula el proceso como <b>acumulación</b> y describe solo el depósito de melanina; <b>no describe atipia celular</b> aunque el diagnóstico es melanoma. Hay que confirmarlo con el material teórico antes de enseñarlo más allá de lo escrito.', cruz=True),
 dict(slug='lipoma', area='Piel y partes blandas', organo='Piel / partes blandas', proceso='Neoplasia benigna', dx='Lipoma',
      desc=['Tejido adiposo <b>unilocular maduro</b>', 'Separado por <b>septos fibrosos</b>, <b>sin atipias</b>'], clave='<b>grasa madura</b> dividida por tabiques fibrosos, sin atipias.', buscar='adipocitos grandes y claros separados por finos tabiques rosados.', fuente='documento «laminário - 2», pág. 1', cruz=True),
 dict(slug='hemangioma', area='Piel · tegumentario', organo='Piel', proceso='Neoplasia benigna', dx='Hemangioma cavernoso',
      desc=['Proliferación <b>benigna</b> de <b>canales vasculares</b>', 'Revestidos por una capa simple de células planas (el documento dice «epitelio plano simple»), <b>sin atipias</b>', 'Separados por <b>tabiques fibrosos</b>'], clave='<b>canales vasculares grandes</b> separados por tabiques fibrosos, sin atipias.', buscar='espacios vasculares amplios, a veces con sangre, con paredes finas.', fuente='documento «laminário - 2», pág. 1', nota='el documento llama «epitelio» al revestimiento de los vasos; se dejó la descripción de lo que se ve («capa simple de células planas») y queda como pendiente confirmar el término.', cruz=True),
 dict(slug='liposarcoma', area='Piel y partes blandas', organo='— (en blanco en el documento)', proceso='Neoplasia maligna', dx='Liposarcoma',
      desc=['<b>El documento trae la ficha vacía</b>: órgano y descripción en blanco.'], clave='<b>pendiente</b>: no hay descripción en la fuente.', buscar='no se puede indicar sin la descripción oficial.', fuente='documento «laminário - 2», pág. 6',
      nota='ficha incompleta en el documento: solo figura el diagnóstico. <b>No se inventa descripción.</b> Pendiente de José.'),
]
COMP22 = comparativo('⚖️ Seis láminas de piel y partes blandas', ['Lámina', 'Proceso', 'Palabra clave'], [
    ['<b>Condiloma acuminado</b>', 'Neoplasia benigna', 'Papilomatosis, hiperqueratosis, acantosis, <b>coilocitosis</b>'],
    ['<b>Carcinoma escamoso de piel</b>', 'Neoplasia maligna', '<b>Perlas de queratina</b> en nidos'],
    ['<b>Melanoma</b>', 'Según el documento: acumulación', '<b>Pigmento marrón</b> (melanina) en la dermis'],
    ['<b>Lipoma</b>', 'Neoplasia benigna', '<b>Grasa unilocular madura</b>'],
    ['<b>Hemangioma cavernoso</b>', 'Neoplasia benigna', '<b>Canales vasculares</b> sin atipias'],
    ['<b>Liposarcoma</b>', 'Neoplasia maligna', '<i>pendiente: ficha vacía</i>']])
PEND22 = ('teoría de piel y partes blandas (clasificación de los tumores cutáneos, VPH, factores de riesgo, clínica, tratamiento); <b>fotos</b> de ca. escamoso de piel, melanoma, lipoma, hemangioma y liposarcoma; la <b>descripción del liposarcoma</b>; la confirmación de la ficha del melanoma.')

# ---------------------------------------------------------------- 23 · reproductor masculino
L23 = [
 dict(slug='atrofia-testicular', area='Sistema reproductor masculino · testículo', organo='Testículo', proceso='Adaptación · atrofia', dx='Atrofia testicular',
      desc=['<b>Túbulos seminíferos atróficos</b>', '<b>Disminución</b> de células de Sertoli', '<b>Engrosamiento</b> de la membrana basal', '<b>Aumento</b> de células de Leydig en el intersticio'], clave='túbulos <b>pequeños y «vacíos»</b> con <b>Leydig prominentes</b>.', buscar='túbulos de luz reducida, membrana basal gruesa y células intersticiales visibles.', fuente='documento «laminário_261110», pág. 1', cruz=True),
 dict(slug='hpb', area='Sistema reproductor masculino · próstata', organo='Próstata', proceso='Adaptación · hiperplasia', dx='Hiperplasia prostática benigna',
      desc=['Proliferación <b>glandular benigna</b> con <b>doble capa</b> de células (externa cúbica simple, interna cilíndrica simple)', 'Glándulas <b>dilatadas</b>', 'Aumento del <b>estroma fibromuscular</b>', '<b>Cuerpos amiláceos</b>'], clave='<b>glándulas dilatadas con doble capa</b> y <b>cuerpos amiláceos</b>.', buscar='glándulas grandes con dos capas de células y concreciones rosadas en la luz.', fuente='documento «laminário_261110», pág. 1', cruz=True),
 dict(slug='orquitis', area='Sistema reproductor masculino · testículo', organo='Testículo', proceso='Inflamación (el documento: «aguda»)', dx='Orquitis',
      desc=['Túbulos seminíferos <b>degenerados</b> con pérdida del epitelio germinativo', 'Células de <b>Leydig conservadas</b>', '<b>Edema</b> intersticial', 'Infiltrado inflamatorio mixto con predominio <b>linfoplasmocitario</b>'], clave='<b>túbulos degenerados</b> con <b>edema</b> y un infiltrado de linfocitos y plasmocitos.', buscar='túbulos sin epitelio germinativo, intersticio edematoso y células inflamatorias.', fuente='documento «laminário_261110», pág. 3',
      nota='el documento rotula la inflamación como <b>aguda</b> pero describe predominio <b>linfoplasmocitario</b>; hay que confirmar la clasificación con el material teórico.'),
 dict(slug='teratoma-testicular', area='Sistema reproductor masculino · testículo', organo='Testículo', proceso='Neoplasia (el documento lo lista como «benigna»)', dx='Teratoma testicular',
      desc=['Proliferación <b>desorganizada</b> de tejidos derivados de las <b>capas embrionarias</b>', 'El documento agrega «<b>alta malignidad</b>» y <b>atrofia</b> de los túbulos seminíferos'], clave='<b>tejidos de varias capas embrionarias</b> mezclados de forma desorganizada.', buscar='áreas de tejidos distintos sin un orden, junto a túbulos atróficos.', fuente='documento «laminário - 2», pág. 1',
      nota='el documento lo ubica entre las neoplasias <b>benignas</b> pero escribe «alta malignidad» en la descripción: son datos que se contradicen. <b>Queda pendiente</b> aclararlo; no se enseña ninguna de las dos lecturas como cierta.'),
 dict(slug='seminoma', area='Sistema reproductor masculino · testículo', organo='Testículo', proceso='Neoplasia maligna', dx='Seminoma',
      desc=['Células seminomatosas con <b>núcleos basófilos</b> y <b>citoplasma claro</b>', '<b>Nucléolos prominentes</b>', 'Separadas por <b>tejido fibroso</b> con <b>infiltrado linfocitario</b>', 'Células <b>grandes y poligonales</b>'], clave='<b>células grandes de citoplasma claro</b> separadas por tabiques fibrosos con <b>linfocitos</b>.', buscar='láminas de células claras divididas por finos tabiques con linfocitos.', fuente='documento «laminário - 2», pág. 6'),
 dict(slug='ca-prostata', area='Sistema reproductor masculino · próstata', organo='Próstata', proceso='Neoplasia maligna', dx='Adenocarcinoma de próstata',
      desc=['Proliferación neoplásica maligna de <b>patrón irregular</b>', 'Células <b>cúbicas atípicas</b> con <b>nucléolos evidentes</b>'], clave='<b>glándulas de patrón irregular</b> con células cúbicas de <b>nucléolo evidente</b>.', buscar='glándulas pequeñas y desordenadas, de células con nucléolo visible.', fuente='documento «laminário - 2», pág. 6'),
]
COMP23 = comparativo('⚖️ Testículo y próstata', ['Órgano', 'Adaptación / inflamación', 'Neoplasia'], [
    ['<b>Testículo</b>', 'Atrofia testicular (túbulos pequeños, Leydig prominentes) · orquitis (túbulos degenerados, edema, linfoplasmocitos)', 'Teratoma (varias capas embrionarias; ficha contradictoria) · <b>seminoma</b> (células claras con tabiques fibrosos y linfocitos)'],
    ['<b>Próstata</b>', 'Hiperplasia benigna (glándulas dilatadas con doble capa, cuerpos amiláceos)', 'Adenocarcinoma (patrón irregular, células cúbicas con nucléolos)']])
PEND23 = ('teoría de testículo y próstata (causas, marcadores, clínica, estadificación, tratamiento); <b>fotos</b> de las 6 láminas; la <b>aclaración</b> de las fichas de teratoma (benigno/«alta malignidad») y de orquitis (aguda/linfoplasmocitaria).')

import final_pdf as FP
for _L in (L19, L20, L21, L22, L23):
    for _l in _L:
        _sl = _l['slug']
        if _sl in FP.FICHA: _l['ficha_final'] = FP.FICHA[_sl]
        if _sl in FP.VISTAS: _l['vistas'] = FP.VISTAS[_sl]
        if FP.ATLAS.get(_sl):
            if _l.get('atlas'): _l['atlas2'] = FP.ATLAS[_sl]
            else: _l['atlas'] = FP.ATLAS[_sl]
# lámina nueva de placenta (solo del laminario Final): después de endometriosis
_m = dict(FP.MOLA); _m['vistas'] = _m.pop('vistas'); L21.insert(1, _m)
# ---------------------------------------------------------------- cierre de contenido (03/12/2026) · bloques 19, 20 y 22
# FUENTES LEÍDAS (Drive, texto devuelto por el conector): «Clase 8 · Patologías tiroideas» (Dra. Chamorro, cátedra; cita Robbins 9.ª cap. 24), diapositivas-ficha «Tireoides Hashimoto»,
# «Carcinoma Papilar de Tiroides» y «Condiloma acuminado» (cátedra), documentos A/B del semestre. Robbins 9.ª y Harsh Mohan 6.ª: NO se pudieron consultar (el conector devuelve vacío o solo marcas de página).
# «REPASO_EXAMEN_FINAL» (repaso de un grupo de alumnos, no oficial) se usó solo como indicio de temas; ninguna pregunta se presenta como pregunta de examen.
FUENTE19 = ('<b>Fuente:</b> diapositivas de la cátedra «Clase 8 · Patologías tiroideas» (que cita a Robbins) y la diapositiva-ficha «Tiroiditis de Hashimoto». '
            'Robbins y Harsh Mohan no se pudieron consultar directamente. Del bocio coloide multinodular no hay diapositiva.')
RES19 = ('<p>Este bloque combina las <b>láminas</b> del documento del semestre con la <b>teoría de la cátedra</b>: la Clase 8 y la ficha de Hashimoto enseñan <b>causa, patogenia, macroscopía, microscopía y clínica</b> de la '
         'tiroiditis de Hashimoto y del adenoma folicular. Del <b>bocio coloide multinodular</b> solo hay la ficha. Primero se enseña, después vienen las preguntas y las tarjetas.</p>')
TEO19 = ('<h3>📘 Tiroiditis de Hashimoto · lo que enseña la cátedra</h3>\n<div class="ap2p-nc">' + FUENTE19 + '</div>\n' +
  comparativo('🦋 Hashimoto en ocho datos', ['Tema', 'Qué dice la cátedra'], [
    ['Qué es', 'Enfermedad <b>autoinmunitaria crónica</b> con <b>destrucción progresiva</b> del parénquima tiroideo (<b>tiroiditis linfocítica crónica</b>): infiltrado linfocitario, centros germinativos y metaplasia oncocítica (células de Hürthle). Es la causa <b>más frecuente de hipotiroidismo</b> en zonas con aporte suficiente de yodo.'],
    ['Quién', '<b>Mujeres</b> (+++), entre <b>45 y 65 años</b>.'],
    ['Cómo se origina', 'Se pierde la <b>autotolerancia</b> frente a antígenos tiroideos: <b>tiroglobulina</b> y <b>peroxidasa tiroidea (TPO)</b> y, a veces, el receptor de TSH. Hay <b>autoanticuerpos</b> (anti-Tg, anti-TPO), <b>citotoxicidad</b> de linfocitos T CD8+ y <b>apoptosis</b> inducida por citocinas (IFN-γ, TNF); componente genético (HLA-DR3 y DR5 según la ficha).'],
    ['Macroscopía', 'Aumento de tamaño <b>difuso</b> (a veces más localizado); <b>cápsula intacta</b> y límite nítido con las estructuras vecinas; al corte, <b>pálida, amarillenta, firme y ligeramente nodular</b> (áreas blanquecinas de fibrosis). En fases tardías puede ser atrófica y fibrosa.'],
    ['Microscopía', '<b>Infiltrado mononuclear extenso</b> (linfocitos pequeños y plasmocitos) con <b>centros germinativos</b> desarrollados; <b>folículos atróficos</b>; <b>células de Hürthle</b> (citoplasma granular eosinófilo; respuesta metaplásica del epitelio cúbico bajo); <b>fibrosis</b> que no sobrepasa la cápsula.'],
    ['Cómo se presenta', '<b>Bocio indoloro</b>, difuso (a veces asimétrico), con signos de <b>hipotiroidismo</b> en una mujer de mediana edad. Puede empezar con un <b>hipertiroidismo transitorio</b>, seguir con un estado eutiroideo y terminar en hipotiroidismo con atrofia años después. En el hipotiroidismo: <b>TSH aumentada</b> (compensación), <b>T3 y T4 disminuidas</b>.'],
    ['Riesgos asociados', 'Más riesgo de otras enfermedades <b>autoinmunitarias</b> endocrinas (diabetes tipo 1, Addison, anemia perniciosa) y no endocrinas (LES, miastenia grave, síndrome de Sjögren) y de <b>linfoma B de la zona marginal extraganglionar</b>.'],
    ['Adenoma folicular (misma clase)', 'Masa solitaria, <b>encapsulada</b>, de unos 3 cm, <b>no precursora</b> del carcinoma, casi siempre un nódulo <b>frío</b>; para separarlo del carcinoma folicular hay que revisar <b>la cápsula</b> (invasión capsular o vascular).']]) +
  comparativo('🔀 Tiroiditis: cómo no confundirlas', ['Entidad', 'Clave clínica', 'Qué se ve', 'Pista para separarla'], [
    ['<b>Hashimoto</b>', 'Bocio <b>indoloro</b> + hipotiroidismo; mujer de mediana edad', 'Linfocitos con <b>centros germinativos</b>, folículos atróficos, <b>células de Hürthle</b>, fibrosis', '<b>Destruye</b>: hipotiroidismo'],
    ['<b>Linfocítica subaguda (indolora o posparto)</b>', 'Hipertiroidismo leve y/o bocio; mujeres de mediana edad; a menudo después del embarazo; hasta 1/3 evoluciona a hipotiroidismo', 'Infiltrado linfocitario con centros germinativos y colapso irregular de folículos; <b>fibrosis y células de Hürthle no son prominentes</b>', 'Variante de Hashimoto <b>sin</b> fibrosis ni Hürthle marcados'],
    ['<b>Granulomatosa de De Quervain</b>', '<b>Dolor</b> cervical anterior; mujeres de 40–50 años; infección viral previa; TSH baja y T3/T4 altas transitorias (2–6 semanas)', 'Al principio neutrófilos y microabscesos; luego linfocitos, macrófagos y <b>células gigantes multinucleadas</b> que engloban coloide', '<b>Dolor + células gigantes</b>'],
    ['<b>Riedel</b>', 'Infrecuente; masa tiroidea <b>dura y fija</b> que simula un carcinoma', '<b>Fibrosis extensa</b> que se extiende a músculos del cuello y tráquea; plasmocitos IgG4, eosinófilos', '<b>Fibrosis que sobrepasa la cápsula</b>'],
    ['<b>Graves</b> (no es tiroiditis)', 'Hipertiroidismo + oftalmopatía + bocio difuso; anticuerpos que <b>estimulan</b> el receptor de TSH', 'Hiperplasia difusa; <b>papilas sin eje fibrovascular</b>; coloide con bordes festoneados', '<b>Estimula</b>: hipertiroidismo']]))
PEND19N = ('teoría del <b>bocio coloide multinodular</b> (la Clase 8 no lo trata); los criterios finos para separar adenoma de carcinoma folicular más allá de «revisar la cápsula»; '
           'la lectura directa de Robbins 9.ª (cap. 24), que la cátedra cita y que acá no se pudo consultar; confirmación con la cátedra de las cifras de laboratorio.')

FUENTE20 = ('<b>Fuente:</b> «Clase 8 · Patologías tiroideas» de la cátedra (cita a Robbins) y la diapositiva-ficha «Carcinoma papilar de tiroides». Robbins y Harsh Mohan no se pudieron consultar directamente.')
RES20 = ('<p>Este bloque combina las <b>láminas</b> del documento con la <b>teoría de la cátedra</b> sobre los carcinomas de tiroides: frecuencia, factores de riesgo, genes, macroscopía, microscopía y diseminación. '
         'Del <b>carcinoma medular</b> hay descripción y teoría breve; del tratamiento y la estadificación la cátedra no trae material.</p>')
TEO20 = ('<h3>📘 Carcinoma papilar de tiroides · lo que enseña la cátedra</h3>\n<div class="ap2p-nc">' + FUENTE20 + '</div>\n' +
  comparativo('🎗️ Carcinoma papilar en ocho datos', ['Tema', 'Qué dice la cátedra'], [
    ['Frecuencia y pronóstico', 'El carcinoma de tiroides <b>más frecuente</b>: <b>más del 85 %</b>. Tiene <b>buen pronóstico</b>.'],
    ['Edad y riesgo', 'Entre los <b>25 y 50 años</b> (cualquier edad). El factor de riesgo principal es la <b>radiación ionizante</b>.'],
    ['Genes', 'Mutaciones con ganancia de función de <b>RET/PTC1</b> y <b>BRAF</b>.'],
    ['Macroscopía', 'Lesiones solitarias o múltiples; algunas <b>bien circunscritas</b> o encapsuladas, otras <b>infiltran</b> el parénquima; con fibrosis, calcificación y cambios <b>quísticos</b>; al corte, <b>focos papilares</b>. En la gammagrafía son masas <b>«frías»</b>; los nódulos funcionantes que captan yodo (<b>«calientes»</b>) tienen más probabilidad de ser <b>benignos</b>.'],
    ['Arquitectura', '<b>Papilas ramificadas</b> con un <b>tallo fibrovascular</b> cubierto por una o varias capas de células cúbicas ordenadas y bien diferenciadas. Ojo: en la <b>enfermedad de Graves</b> también hay papilas, pero <b>sin eje fibrovascular</b> (bloque 19).'],
    ['Núcleos', 'Cromatina dispersa: aspecto claro o vacío, <b>«vidrio esmerilado»</b> («ojo de la huérfana Annie»), con <b>hendiduras</b> y <b>pliegues de la membrana nuclear</b> (grano de café). <b>El diagnóstico puede basarse en estos rasgos aunque no haya papilas.</b>'],
    ['Cuerpos de psamoma', 'Calcificaciones <b>concéntricas</b>, por lo general en el eje de las papilas: signo <b>fiable</b> de carcinoma papilar.'],
    ['Diseminación', 'Son frecuentes los focos de <b>invasión linfática</b>; <b>la mitad</b> tiene metástasis en ganglios cervicales. La metástasis a distancia es menos frecuente y, cuando ocurre, es <b>hematógena</b> (pulmón).']]) +
  comparativo('🔀 Cuatro cánceres de tiroides, cómo separarlos', ['Carcinoma', 'Frecuencia', 'Rasgo que lo define', 'Dato clave'], [
    ['<b>Papilar</b>', '> 85 %', 'Papilas con <b>eje fibrovascular</b>; núcleos en <b>vidrio esmerilado</b>; <b>psamomas</b>', 'Ganglios cervicales; buen pronóstico'],
    ['<b>Folicular</b>', '5–15 %', 'Folículos pequeños con coloide; núcleos <b>sin</b> los rasgos del papilar y <b>sin psamomas</b>', '<b>Invasión capsular o vascular</b>; metástasis hematógenas (hueso, pulmón, hígado); se sigue con tiroglobulina'],
    ['<b>Medular</b>', 'alrededor del 5 %', 'Células fusiformes o poligonales, <b>amiloide</b> acelular en el estroma, cromatina «sal y pimienta»', 'Deriva de las <b>células C</b>; secreta <b>calcitonina</b>; mutaciones de <b>RET</b> (familiar en MEN-2)'],
    ['<b>Anaplásico</b>', '< 5 %', 'Células anaplásicas: gigantes pleomorfas, fusiformes o mixtas', '<b>Muy agresivo</b>; > 65 años; ¼ tiene antecedente de carcinoma bien diferenciado']]))
PEND20N = ('<b>foto</b> del carcinoma medular; tratamiento y estadificación de los cánceres de tiroides (no figuran en la Clase 8); la lectura directa de Robbins 9.ª (cap. 24), que acá no se pudo consultar. '
           'La duda sobre «membrana celular» quedó resuelta: la diapositiva-ficha dice <b>membrana nuclear</b>.')

FUENTE22 = ('<b>Fuente:</b> diapositiva-ficha «Condiloma acuminado» de la cátedra y el documento del semestre. Robbins y Harsh Mohan no se pudieron consultar directamente. '
            'De las otras cinco láminas del bloque (carcinoma escamoso de piel, melanoma, lipoma, hemangioma, liposarcoma) no hay diapositiva de Anatomía Patológica II.')
RES22 = ('<p>Este bloque combina las <b>seis láminas</b> del documento con la <b>teoría de la cátedra sobre el condiloma acuminado</b> (causa, localización, macroscopía, microscopía, patogenia, pronóstico y prevención). '
         'Las otras cinco láminas siguen solo con la ficha. Primero se enseña, después vienen las preguntas y las tarjetas del condiloma.</p>')
TEO22 = ('<h3>📘 Condiloma acuminado · lo que enseña la cátedra</h3>\n<div class="ap2p-nc">' + FUENTE22 + '</div>\n' +
  comparativo('🌱 Condiloma acuminado en ocho datos', ['Tema', 'Qué dice la cátedra'], [
    ['Qué es', 'Lesión <b>verrugosa benigna</b> del epitelio escamoso del tracto anogenital, causada por el <b>virus del papiloma humano (VPH)</b>, sobre todo los tipos <b>6 y 11</b> (de <b>bajo</b> riesgo oncogénico).'],
    ['Cómo se transmite y quién', 'Por <b>contacto sexual</b>; infección frecuente en <b>adultos jóvenes sexualmente activos</b>.'],
    ['Dónde', '<b>Vulva, periné, región perianal, pene, uretra distal y cuello uterino</b>. Pueden ser únicos o múltiples y a veces <b>confluyen</b> en grandes masas verrugosas.'],
    ['Macroscopía', 'Lesiones <b>exofíticas</b>, blandas, verrugosas o papilomatosas, rosadas, blanquecinas o grises; superficie húmeda o queratinizada según la localización; de milímetros a varios centímetros.'],
    ['Microscopía', '<b>Hiperplasia</b> del epitelio escamoso, <b>acantosis</b>, <b>papilomatosis</b>, <b>coilocitosis</b> (células escamosas superficiales con núcleo agrandado, irregular y picnótico, y <b>halo perinuclear</b> claro: cambio citopático típico del VPH); puede haber hiperqueratosis y paraqueratosis, <b>sin invasión</b> del epitelio basal: <b>membrana basal intacta</b> = lesión benigna.'],
    ['Patogenia', 'El VPH infecta las <b>células basales</b> a través de microlesiones. Los tipos <b>6 y 11</b> son de bajo riesgo y habitualmente <b>no se integran</b> al ADN del huésped; los de <b>alto riesgo</b> (<b>16, 18, 31, 33</b>) pueden causar displasia o carcinoma in situ, pero <b>no suelen estar</b> en el condiloma.'],
    ['Pronóstico', 'Lesión <b>benigna y no invasiva</b>; <b>puede recurrir</b> después del tratamiento por persistencia del VPH; <b>no progresa a cáncer</b> salvo coinfección con tipos de alto riesgo.'],
    ['Tratamiento y prevención', 'Escisión, crioterapia, electrocoagulación o antivirales tópicos; <b>control y tratamiento de la pareja</b> sexual; prevención con la <b>vacuna contra el VPH</b>.']]))
PEND22N = ('teoría de las otras cinco láminas (clasificación de los tumores cutáneos, carcinoma escamoso de piel, melanoma, lipoma, hemangioma, liposarcoma); <b>fotos</b> de ca. escamoso de piel, melanoma, lipoma, hemangioma y liposarcoma; '
           'la <b>descripción del liposarcoma</b>; la confirmación de la ficha del melanoma; la lectura directa de Robbins 9.ª, que acá no se pudo consultar. Nota: el laminario Final (pág. 7) rotula el condiloma como <b>vulva</b>; el documento B y la diapositiva-ficha dicen <b>piel</b>.')

# ---- preguntas y tarjetas nuevas (todas «Pregunta complementaria»: ninguna se presenta como pregunta de examen)
_IMG = '/assets/img/anatoprat2/'
def _tags(kind):
    return {'caso': '<span class="quiz-tag ap2p-caso">Caso clínico</span>', 'lam': '<span class="quiz-tag ap2p-idlam">Identificación de lámina</span>'}.get(kind, '')

def _mc(kind, stem, ok, bad, k, why, why_not, img=None):
    """ok = opción correcta; bad = 3 distractores (en orden); k = posición (0–3) de la correcta; why = por qué es correcta; why_not = «a) …»-explicación de los distractores en orden de aparición"""
    ops = list(bad); ops.insert(k, ok)
    L = 'abcd'
    fig = ''
    if img:
        fig = f'<figure class="ap2p-qimg"><img src="{_IMG}{img[0]}" alt="{esc(img[1])}" loading="lazy" decoding="async"><figcaption>{img[2]}</figcaption></figure>\n'
    ul = '<ul class="options">' + ''.join(f'<li>{L[i]}) {o}</li>' for i, o in enumerate(ops)) + '</ul>'
    nb = ' '.join(f'{L[i]}) {why_not[j]}' for j, i in enumerate([x for x in range(4) if x != k]))
    return ('<div class="quiz-item">\n<p class="quiz-question"><span class="quiz-tag variante">Pregunta complementaria</span>' + _tags(kind) + ' ' + stem + '</p>\n' + fig + ul + '\n'
            '<button class="reveal-btn" onclick="toggleAnswer(this)">Ver respuesta</button>\n<div class="answer">\n'
            f'<p><strong>{L[k]}) {ok}.</strong></p>\n<p>{why}</p>\n<p>{nb}</p>\n</div>\n</div>\n')

def _vf(stem, verdad, expl):
    t = 'true' if verdad else 'false'
    return ('<div class="quiz-item">\n<p class="quiz-question"><span class="quiz-tag variante vf">Pregunta complementaria · verdadero o falso</span> ' + stem + '</p>\n<div class="tf-buttons">\n'
            f'<button class="tf-btn" data-tf="V" onclick="checkTF(this, {t})">VERDADERO</button>\n<button class="tf-btn" data-tf="F" onclick="checkTF(this, {t})">FALSO</button>\n</div>\n'
            f'<div class="answer">\n<p><strong>{"VERDADERO" if verdad else "FALSO"}.</strong></p>\n<p>{expl}</p>\n</div>\n</div>\n')

def _fc(front, back, img=None):
    if img:
        return f'<div class="flashcard"><div class="fc-front"><span class="fc-q">{front}</span><img style="max-height:31vh" src="{_IMG}{img[0]}" alt="{esc(img[1])}" loading="lazy" decoding="async"></div><div class="fc-back">{back}</div></div>\n'
    return f'<div class="flashcard"><div class="fc-front"><b>{front}</b></div><div class="fc-back">{back}</div></div>\n'

def _post(n, items, nombre_deck, titulo_deck, cards):
    return (f'<div class="quiz-section">\n<h3>❓ Preguntas · Bloque {n:02d}</h3>\n\n' + '\n'.join(items) + '</div>\n\n'
            f'<h3>🎴 Flashcards · {nombre_deck}</h3>\n<div class="fc-grid" data-deck-title="{titulo_deck}">\n' + ''.join(cards) + '</div>\n')

# ---------------- bloque 19 · Hashimoto
IMG19 = ('lam-fotos-hashimoto.webp', 'Foto de microscopio de tiroides en campo circular claro: infiltrado denso de linfocitos azul violáceo con varios nódulos redondos de centro pálido y una banda rosada fibrosa en el borde superior.', 'Foto de microscopio de la pasta «Láminas».')
Q19 = [
 _mc('lam', 'En este campo de tiroides se ven varios nódulos redondos de linfocitos con el centro más pálido, dentro de un infiltrado denso. ¿Cómo los llama la ficha oficial del laminario?',
     'Nódulos linfoides con centros germinativos', ['Granulomas con células gigantes multinucleadas', 'Papilas ramificadas con tallo fibrovascular', 'Calcificaciones concéntricas en el eje de papilas'], 1,
     'La ficha de Hashimoto habla de <b>nódulos linfoides con centros germinativos</b>: folículos linfoides con el centro más claro dentro del infiltrado de linfocitos que reemplaza al tejido tiroideo.',
     ['los granulomas con células gigantes multinucleadas son de la tiroiditis granulomatosa de De Quervain.', 'las papilas con tallo fibrovascular son del carcinoma papilar.', 'las calcificaciones concéntricas son los psamomas del carcinoma papilar.'], IMG19),
 _mc('', '¿Qué es la tiroiditis de Hashimoto?',
     'Una enfermedad autoinmunitaria que destruye de forma progresiva el parénquima tiroideo',
     ['Una inflamación dolorosa de la tiroides, desencadenada por una infección viral y autolimitada', 'Una hiperplasia difusa del epitelio folicular por anticuerpos que estimulan el receptor de TSH', 'Una fibrosis extensa que invade los músculos del cuello, con plasmocitos productores de IgG4'], 2,
     'Es una <b>enfermedad autoinmunitaria crónica</b> con <b>destrucción progresiva</b> del parénquima (tiroiditis linfocítica crónica) y es la causa <b>más frecuente de hipotiroidismo</b> en zonas con yodo suficiente.',
     ['eso describe la tiroiditis granulomatosa de De Quervain.', 'eso es la enfermedad de Graves, donde los anticuerpos estimulan en vez de destruir.', 'eso es la tiroiditis de Riedel.']),
 _mc('', '¿Qué son las células de Hürthle que aparecen en la tiroiditis de Hashimoto?',
     'Células epiteliales foliculares de citoplasma granular eosinófilo, por metaplasia oncocítica',
     ['Células parafoliculares C que secretan calcitonina y se agrupan en nidos o trabéculas', 'Linfocitos B agrupados en el centro germinativo de los nódulos linfoides', 'Células gigantes multinucleadas que engloban fragmentos de coloide en la fase granulomatosa'], 0,
     'Los folículos atróficos quedan tapizados por células epiteliales de <b>citoplasma granular eosinófilo</b>: las <b>células de Hürthle</b>, una respuesta metaplásica (oncocítica) del epitelio cúbico bajo normal.',
     ['las células parafoliculares (células C) son el origen del carcinoma medular.', 'los centros germinativos están hechos de linfocitos, no de células epiteliales.', 'esas células gigantes son de la tiroiditis de De Quervain.']),
 _mc('caso', 'Una mujer de 50 años consulta por un aumento de volumen indoloro del cuello, con signos de hipotiroidismo. Se palpa un bocio difuso y firme; la TSH está aumentada y la T4, baja. En una zona con aporte suficiente de yodo, ¿cuál es el diagnóstico más probable?',
     'Tiroiditis de Hashimoto', ['Enfermedad de Graves', 'Tiroiditis granulomatosa de De Quervain', 'Carcinoma papilar de tiroides'], 3,
     'Mujer de mediana edad, <b>bocio indoloro</b> y <b>hipotiroidismo</b> (TSH aumentada por compensación, T3 y T4 disminuidas): es el cuadro de la <b>tiroiditis de Hashimoto</b>.',
     ['Graves da <b>hipertiroidismo</b> (TSH baja, T3 y T4 altas).', 'De Quervain es <b>dolorosa</b>, con antecedente viral y un hipertiroidismo transitorio.', 'el carcinoma papilar se presenta como nódulo; no explica un hipotiroidismo con bocio difuso.']),
 _mc('', '¿Contra qué antígenos están dirigidos los autoanticuerpos de la tiroiditis de Hashimoto?',
     'Contra la tiroglobulina y la peroxidasa tiroidea (TPO), y a veces el receptor de TSH', ['Solo contra el receptor de TSH, con efecto estimulante sobre la célula folicular', 'Contra la calcitonina y el receptor de las células parafoliculares C', 'Solo contra la tiroglobulina, sin participación de la peroxidasa'], 1,
     'La cátedra describe autoanticuerpos circulantes contra la <b>tiroglobulina</b> y la <b>peroxidasa tiroidea</b>; la ficha agrega el receptor de TSH «a veces».',
     ['los anticuerpos que solo estimulan el receptor de TSH son los de Graves.', 'la calcitonina es un producto de las células C (carcinoma medular).', 'la ficha nombra también la peroxidasa tiroidea (TPO).']),
 _mc('', '¿Cómo puede evolucionar la función tiroidea en la tiroiditis de Hashimoto?',
     'Puede empezar con hipertiroidismo transitorio, pasar a un estado eutiroideo y terminar en hipotiroidismo',
     ['Empieza con hipotiroidismo y se recupera de forma espontánea en 2 a 6 semanas, sin evolución posterior', 'Pasa de hipotiroidismo a un hipertiroidismo permanente, con oftalmopatía y bocio difuso a los pocos meses', 'Se mantiene eutiroidea durante toda la vida y solo se altera la estructura de la glándula, sin atrofia'], 3,
     'La cátedra explica que <b>inicialmente</b> puede haber <b>hipertiroidismo transitorio</b>, luego un estado <b>eutiroideo</b> y después <b>hipotiroidismo</b> con eventual atrofia años más tarde.',
     ['esa remisión en 2 a 6 semanas corresponde a la tiroiditis de De Quervain.', 'la oftalmopatía es de Graves.', 'el hipotiroidismo establecido aumenta la TSH y puede terminar con atrofia de la glándula.']),
 _mc('', '¿Qué aspecto macroscópico describe la cátedra para la tiroiditis de Hashimoto?',
     'Aumento difuso con cápsula intacta; al corte, pálida, amarillenta, firme y ligeramente nodular', ['Nódulo solitario, esférico y sólido, de unos 3 cm de diámetro medio y con cápsula íntegra', 'Aumento simétrico, carnoso y blando como un músculo, que a menudo pesa más de 80 g', 'Masa dura y fija que sobrepasa la cápsula e infiltra los músculos del cuello y la tráquea'], 0,
     'La glándula está <b>aumentada de forma difusa</b>, con <b>cápsula intacta</b> y un límite nítido con lo que la rodea; al corte es <b>pálida, amarillenta, firme y ligeramente nodular</b> (fibrosis).',
     ['eso es el adenoma folicular.', 'eso es la enfermedad de Graves.', 'eso es la tiroiditis de Riedel.']),
 _vf('En la tiroiditis de Hashimoto la fibrosis sobrepasa la cápsula e infiltra las estructuras vecinas.', False,
     '<b>Falso.</b> Hay más tejido conjuntivo intersticial (fibrosis), pero <b>no sobrepasa la cápsula</b>, que está intacta. La fibrosis que invade el cuello es la <b>tiroiditis de Riedel</b>.'),
 _mc('caso', 'Una mujer de 45 años tiene dolor en la parte anterior del cuello después de una infección respiratoria alta, con una tiroides aumentada y firme. La biopsia muestra células gigantes multinucleadas que engloban coloide. ¿Qué tiroiditis es?',
     'Tiroiditis granulomatosa de De Quervain, de probable origen viral', ['Tiroiditis linfocítica subaguda, la variante indolora', 'Tiroiditis crónica de Hashimoto, con centros germinativos', 'Tiroiditis de Riedel, con fibrosis extensa del cuello'], 2,
     '<b>Dolor cervical</b>, <b>antecedente viral</b> y <b>células gigantes multinucleadas</b> que engloban coloide definen la tiroiditis de <b>De Quervain</b>; el hipertiroidismo es transitorio (2 a 6 semanas).',
     ['la subaguda indolora, como dice su nombre, no duele y no tiene granulomas.', 'Hashimoto es indoloro, con centros germinativos y células de Hürthle.', 'Riedel es una masa dura y fija con fibrosis extensa.']),
 _mc('', 'Una paciente con tiroiditis de Hashimoto tiene más riesgo de desarrollar…',
     'Un linfoma B de la zona marginal extraganglionar', ['Un carcinoma medular de tiroides, derivado de las células parafoliculares', 'Una tiroiditis de Riedel obligatoria', 'Un carcinoma anaplásico de tiroides, por desdiferenciación de un carcinoma previo'], 1,
     'Además de otras enfermedades autoinmunitarias, la cátedra señala un <b>mayor riesgo de linfoma B de la zona marginal extraganglionar</b>.',
     ['el carcinoma medular nace de las células C y no se relaciona con la autoinmunidad.', 'la tiroiditis de Riedel es otra entidad y no es una consecuencia obligada.', 'el anaplásico se vincula con carcinomas bien diferenciados previos, no con Hashimoto.']),
]
FC19 = [
 _fc('¿Qué ves en este campo?', 'Nódulos de linfocitos con el <b>centro más claro</b> (centros germinativos) dentro de un infiltrado denso: <b>tiroiditis de Hashimoto</b> (identificación por el nombre del archivo).', IMG19[:2]),
 _fc('Ficha · tiroides', 'Órgano <b>glándula tiroides</b> · Proceso <b>inflamación crónica</b> · Dx <b>tiroiditis de Hashimoto</b>.'),
 _fc('Descripción oficial', 'Folículos tiroideos <b>atróficos</b>, <b>nódulos linfoides con centros germinativos</b>, <b>fibrosis</b> y <b>células de Hürthle</b>.'),
 _fc('Qué es', 'Enfermedad <b>autoinmunitaria</b> con <b>destrucción progresiva</b> del parénquima. Causa <b>más frecuente de hipotiroidismo</b> en zonas con yodo suficiente; mujeres de <b>45 a 65 años</b>.'),
 _fc('Autoanticuerpos', 'Contra <b>tiroglobulina</b> y <b>peroxidasa tiroidea (TPO)</b>; el receptor de TSH, «a veces». Más <b>citotoxicidad</b> de linfocitos T CD8+.'),
 _fc('Macroscopía', 'Aumento <b>difuso</b>, <b>cápsula intacta</b>; al corte <b>pálida, amarillenta, firme</b> y ligeramente nodular.'),
 _fc('Células de Hürthle', 'Células foliculares de <b>citoplasma granular eosinófilo</b>: respuesta <b>metaplásica</b> del epitelio cúbico bajo.'),
 _fc('Clínica y laboratorio', '<b>Bocio indoloro</b> + hipotiroidismo: <b>TSH aumentada</b>, <b>T3 y T4 disminuidas</b>. Puede empezar con <b>hipertiroidismo transitorio</b>.'),
 _fc('Riesgos asociados', 'Otras <b>autoinmunes</b> (DM1, Addison, anemia perniciosa, LES, miastenia grave, Sjögren) y <b>linfoma B de la zona marginal extraganglionar</b>.'),
 _fc('Tiroiditis · cómo separarlas', '<b>Hashimoto</b>: indolora, centros germinativos, Hürthle · <b>De Quervain</b>: <b>dolor</b>, células gigantes · <b>subaguda indolora</b>: sin fibrosis ni Hürthle marcados · <b>Riedel</b>: fibrosis dura que invade el cuello.'),
 _fc('⚠️ Error frecuente · Bloque 19', '<b>Hashimoto no es Graves</b>: Hashimoto <b>destruye</b> (hipotiroidismo; centros germinativos, Hürthle); Graves <b>estimula</b> (hipertiroidismo; papilas <b>sin</b> eje fibrovascular).'),
]

# ---------------- bloque 20 · carcinoma papilar
IMG20 = ('lam-final-ca-papilar-4.webp', 'Foto de microscopio con proyecciones papilares ramificadas con ejes de tejido conectivo y vasos, tapizadas por epitelio, alrededor de espacios claros; fondo transparente alrededor del campo circular.', 'Lámina del laminario «Final» de la cátedra.')
Q20 = [
 _mc('lam', 'En esta lámina del laminario se ven proyecciones ramificadas en forma de dedo, con un eje de tejido conectivo y vasos, tapizadas por epitelio. ¿Qué estructura describe la ficha oficial?',
     'Papilas ramificadas con un tallo fibrovascular', ['Folículos grandes llenos de coloide, con epitelio aplanado', 'Nidos de células atípicas con perlas de queratina', 'Sábanas de células fusiformes con amiloide en el estroma'], 0,
     'La ficha habla de <b>papilas ramificadas con tallo fibrovascular</b> cubiertas por células cúbicas ordenadas: es el patrón arquitectural del <b>carcinoma papilar</b>.',
     ['los folículos grandes con coloide son del bocio.', 'las perlas de queratina son del carcinoma escamoso.', 'las células con amiloide en el estroma corresponden al carcinoma medular.'], IMG20),
 _mc('', '¿Qué rasgo nuclear caracteriza al carcinoma papilar de tiroides?',
     'Cromatina dispersa que da un aspecto claro de «vidrio esmerilado», con hendiduras nucleares', ['Cromatina granular en «sal y pimienta», con amiloide acelular en el estroma vecino', 'Núcleos hipercromáticos desplazados a la periferia por una vacuola de moco intracitoplasmática', 'Núcleos pequeños y oscuros con escaso citoplasma, agrupados en sábanas densas de blastema'], 2,
     'Los núcleos del papilar tienen <b>cromatina dispersa</b> que les da aspecto de <b>vidrio esmerilado</b> («ojo de la huérfana Annie»), con <b>hendiduras</b> y pliegues de la membrana nuclear («grano de café»).',
     ['la cromatina «sal y pimienta» con amiloide es del carcinoma medular.', 'eso describe las células en anillo de sello del adenocarcinoma gástrico difuso.', 'eso es el blastema del nefroblastoma.']),
 _mc('', '¿Qué son los cuerpos de psamoma y qué valor tienen en el carcinoma papilar?',
     'Calcificaciones concéntricas, en general en el eje de las papilas, y un signo fiable de carcinoma papilar', ['Depósitos de amiloide acelular en el estroma, característicos del carcinoma medular de tiroides', 'Acúmulos laminados de queratina dentro de nidos tumorales, típicos del carcinoma escamoso', 'Cristales de coloide sin valor diagnóstico, frecuentes en los folículos distendidos del bocio'], 1,
     'Los <b>cuerpos de psamoma</b> son <b>calcificaciones concéntricas</b>, habitualmente en el eje de las papilas, y su presencia es un <b>signo fiable</b> de carcinoma papilar.',
     ['el amiloide acelular del estroma es del carcinoma medular.', 'las perlas de queratina son del carcinoma escamoso.', 'los psamomas sí tienen valor diagnóstico.']),
 _vf('El diagnóstico de carcinoma papilar de tiroides puede basarse en las características nucleares aunque no haya arquitectura papilar.', True,
     '<b>Verdadero.</b> La cátedra lo dice así: los núcleos en vidrio esmerilado, con hendiduras, bastan para el diagnóstico aun en ausencia de papilas.'),
 _mc('caso', 'Una mujer de 32 años, con radioterapia en el cuello durante la infancia, consulta por un nódulo tiroideo solitario que no capta yodo en la gammagrafía (nódulo frío) y por ganglios cervicales aumentados. La pieza muestra papilas ramificadas con tallo fibrovascular, núcleos en vidrio esmerilado y calcificaciones concéntricas. ¿Cuál es el diagnóstico?',
     'Carcinoma papilar de tiroides', ['Carcinoma folicular de tiroides', 'Carcinoma medular de tiroides', 'Adenoma folicular de tiroides'], 3,
     'La <b>radiación</b> previa, el <b>nódulo frío</b>, las <b>papilas con tallo fibrovascular</b>, el <b>vidrio esmerilado</b> y los <b>psamomas</b> son del carcinoma papilar; la mitad tiene metástasis en ganglios cervicales.',
     ['el folicular no tiene los rasgos nucleares del papilar ni psamomas.', 'el medular tiene amiloide y calcitonina, no papilas.', 'el adenoma folicular es benigno y no tiene estos rasgos.']),
 _mc('', '¿Cómo suele diseminarse el carcinoma papilar de tiroides?',
     'Por vía linfática, con ganglios cervicales afectados; a distancia es menos frecuente y hematógena', ['Sobre todo por vía hematógena, con metástasis frecuentes en hueso, pulmón e hígado desde el inicio', 'Por invasión directa de la piel y el cartílago del cuello, sin afectar los ganglios regionales', 'Casi nunca se disemina: la gran mayoría queda confinada a la glándula durante toda la evolución'], 0,
     'Es frecuente la <b>invasión linfática</b> (la mitad tiene ganglios cervicales afectados). La metástasis a distancia es <b>menos frecuente</b> y, cuando ocurre, <b>hematógena</b> (pulmón).',
     ['esa diseminación hematógena frecuente es la del carcinoma folicular.', 'la invasión local existe, pero lo típico son los ganglios cervicales.', 'tiene tendencia a diseminarse por vía linfática.']),
 _mc('', 'En la enfermedad de Graves también hay papilas dentro de los folículos. ¿Qué las distingue de las del carcinoma papilar?',
     'En Graves las papilas carecen de eje fibrovascular, a diferencia de las del carcinoma', ['En Graves las papilas contienen psamomas en el eje de tejido conectivo, como en el carcinoma', 'En Graves las papilas están formadas por células anaplásicas de núcleo pleomorfo', 'No se distinguen: en ambos casos hay un eje fibrovascular bien desarrollado'], 1,
     'Las papilas de Graves son pequeñas proyecciones del epitelio alto <b>sin eje fibrovascular</b>; las del carcinoma papilar tienen <b>tallo fibrovascular</b>.',
     ['los psamomas son del papilar.', 'Graves es una hiperplasia, no una neoplasia anaplásica.', 'justamente el eje fibrovascular las diferencia.']),
 _mc('', '¿Cuál es el carcinoma de tiroides más frecuente y cómo es su pronóstico en general?',
     'El papilar (más del 85 %), de buen pronóstico', ['El folicular (5–15 %), que es el más frecuente en todas las regiones', 'El anaplásico (menos del 5 %), de buen pronóstico', 'El medular (alrededor del 5 %), derivado de las células foliculares'], 3,
     'El <b>papilar</b> supera el <b>85 %</b> de los carcinomas de tiroides y tiene <b>buen pronóstico</b>.',
     ['el folicular representa solo 5–15 %.', 'el anaplásico es muy agresivo y raro (< 5 %).', 'el medular deriva de las células C (parafoliculares).']),
 _vf('Los carcinomas papilares de tiroides suelen verse como nódulos «fríos» en la gammagrafía.', True,
     '<b>Verdadero.</b> Son masas «frías»; en cambio, los nódulos funcionantes que captan yodo («calientes») tienen más probabilidad de ser benignos.'),
 _mc('', 'Un tumor de tiroides tiene células fusiformes o poligonales, depósito de amiloide acelular en el estroma y calcitonina en el citoplasma. ¿Qué carcinoma es y de qué células deriva?',
     'Carcinoma medular, de las células parafoliculares (células C)', ['Carcinoma papilar, del epitelio folicular, con papilas y psamomas', 'Carcinoma folicular, del epitelio folicular, con invasión capsular', 'Carcinoma anaplásico, de células gigantes y fusiformes pleomorfas'], 2,
     'El <b>carcinoma medular</b> es una neoplasia neuroendocrina de las <b>células C</b>; secreta <b>calcitonina</b> y tiene <b>amiloide</b> derivado de polipéptidos de calcitonina en el estroma.',
     ['el papilar no produce calcitonina ni amiloide.', 'el folicular tampoco.', 'el anaplásico es indiferenciado y agresivo, sin amiloide.']),
 _mc('', '¿Qué hallazgo ayuda a distinguir un carcinoma folicular de un adenoma folicular?',
     'La invasión de la cápsula y/o de los vasos sanguíneos', ['Un tamaño mayor de 3 cm en el momento de la resección', 'La presencia de células de Hürthle en la lesión', 'El color gris-blanquecino de la superficie de corte'], 0,
     'La cátedra insiste en evaluar <b>la integridad de la cápsula</b>: la <b>invasión capsular y/o vascular</b> define al carcinoma folicular; no hay una diferencia citológica clara.',
     ['el tamaño no distingue (los adenomas pueden llegar a 10 cm).', 'el cambio oxífilo (Hürthle) puede verse en adenomas y en carcinomas.', 'el color depende de la celularidad y el coloide en ambos.']),
]
FC20 = [
 _fc('¿Qué patrón muestra este campo?', '<b>Papilas ramificadas</b> con eje fibrovascular tapizadas por epitelio: <b>carcinoma papilar de tiroides</b> (laminario Final).', IMG20[:2]),
 _fc('Ficha · tiroides', 'Órgano <b>glándula tiroides</b> · Proceso <b>neoplasia maligna</b> · Dx <b>carcinoma papilar de tiroides</b>.'),
 _fc('Descripción oficial', 'Papilas con eje fibrovascular, <b>psamomas</b>, núcleos en <b>vidrio esmerilado</b> con <b>hendiduras</b> y «grano de café»; pliegues de la <b>membrana nuclear</b>.'),
 _fc('Frecuencia y pronóstico', 'El más frecuente (<b>> 85 %</b>); <b>buen pronóstico</b>; 25–50 años; factor de riesgo principal: <b>radiación ionizante</b>.'),
 _fc('Genes', '<b>RET/PTC1</b> y <b>BRAF</b> (ganancia de función).'),
 _fc('Núcleos', '<b>Vidrio esmerilado</b> («ojo de la huérfana Annie»), hendiduras, superposición: el diagnóstico puede basarse en ellos <b>aun sin papilas</b>.'),
 _fc('Cuerpos de psamoma', 'Calcificaciones <b>concéntricas</b>, en el eje de las papilas: signo <b>fiable</b> de carcinoma papilar.'),
 _fc('Diseminación', '<b>Linfática</b>: la mitad con ganglios cervicales; a distancia, menos frecuente y <b>hematógena</b> (pulmón).'),
 _fc('Gammagrafía', 'Masa <b>«fría»</b> (no capta yodo).'),
 _fc('Cuatro cánceres de tiroides', '<b>Papilar</b> > 85 % · <b>folicular</b> 5–15 % (invasión capsular/vascular) · <b>medular</b> ≈ 5 % (células C, calcitonina, amiloide) · <b>anaplásico</b> < 5 % (muy agresivo).'),
 _fc('⚠️ Error frecuente · Bloque 20', '<b>Papilas no es siempre papilar</b>: Graves también tiene papilas, pero <b>sin eje fibrovascular</b>; el papilar las tiene <b>con tallo fibrovascular</b> y núcleos en vidrio esmerilado.'),
]

# ---------------- bloque 22 · condiloma acuminado
IMG22 = ('lam-final-condiloma-2.webp', 'Foto de microscopio con proyecciones digitiformes de epitelio escamoso grueso y violeta con un eje central rosado y vasos, y una capa de queratina en la superficie; fondo transparente alrededor del campo circular.', 'Lámina del laminario «Final» de la cátedra.')
Q22 = [
 _mc('lam', 'En esta lámina del laminario se ven proyecciones digitiformes de epitelio escamoso grueso con un eje conectivo y una capa de queratina. ¿Qué diagnóstico describe la ficha?',
     'Condiloma acuminado', ['Carcinoma escamoso de piel', 'Carcinoma escamoso de cuello uterino', 'Hemangioma cavernoso'], 2,
     'Epitelio escamoso engrosado en <b>papilas</b> (papilomatosis), con acantosis e hiperqueratosis: la ficha lo llama <b>condiloma acuminado</b>, una neoplasia <b>benigna</b>.',
     ['el carcinoma escamoso de piel muestra nidos de queratinocitos atípicos con perlas de queratina.', 'el carcinoma escamoso de cuello uterino es una proliferación infiltrativa de nidos y cordones con atipias.', 'el hemangioma cavernoso son canales vasculares separados por tabiques fibrosos.'], IMG22),
 _mc('', '¿Qué es un coilocito, el cambio citopático típico del VPH?',
     'Célula escamosa superficial de núcleo agrandado, irregular y picnótico, con un halo claro alrededor', ['Célula de núcleo en vidrio esmerilado y con hendiduras, propia del carcinoma papilar de tiroides', 'Célula con una gran vacuola de moco que desplaza el núcleo hacia un lado de la célula, tipo anillo de sello', 'Queratinocito atípico que forma capas concéntricas de queratina dentro de un nido tumoral'], 0,
     'Los <b>coilocitos</b> son células escamosas superficiales de <b>núcleo agrandado, irregular y picnótico</b> con un <b>halo perinuclear</b> claro: cambio citopático <b>típico del VPH</b>.',
     ['eso es el carcinoma papilar de tiroides.', 'eso son las células en anillo de sello.', 'eso es una perla de queratina del carcinoma escamoso.']),
 _mc('', '¿Qué tipos de VPH causan principalmente el condiloma acuminado?',
     'Los tipos 6 y 11, de bajo riesgo oncogénico', ['Los tipos 16 y 18, de alto riesgo oncogénico', 'Los tipos 31 y 33, de alto riesgo oncogénico', 'Los tipos 6 y 16, de riesgo oncogénico intermedio'], 1,
     'El condiloma se debe sobre todo a los <b>VPH 6 y 11</b>, de <b>bajo</b> potencial oncogénico.',
     ['16 y 18 son de alto riesgo y pueden causar displasia o carcinoma, pero no suelen estar en el condiloma.', '31 y 33 también son de alto riesgo.', 'no existe esa combinación de «riesgo intermedio» en la clasificación de la cátedra.']),
 _mc('caso', 'Un joven de 24 años consulta por lesiones blandas, rosadas, de superficie verrugosa, en la región perianal, algunas confluentes. La biopsia muestra hiperplasia del epitelio escamoso con papilomatosis, acantosis y coilocitos, con la membrana basal intacta. ¿Cuál es el diagnóstico?',
     'Condiloma acuminado, una lesión benigna', ['Carcinoma escamoso invasor de la región anal', 'Cervicitis crónica con metaplasia escamosa y coilocitos', 'Melanoma, con pigmento marrón en la dermis'], 3,
     '<b>Adulto joven</b>, lesiones <b>exofíticas verrugosas anogenitales</b>, <b>coilocitos</b> y <b>membrana basal intacta</b> (sin invasión): condiloma acuminado.',
     ['el carcinoma invasor atraviesa la membrana basal y tiene atipias.', 'la cervicitis crónica es una inflamación del cuello uterino, sin papilomatosis exofítica perianal.', 'en este bloque el melanoma se describe como acumulación de pigmento marrón en la dermis, sin coilocitos ni papilas.']),
 _mc('', '¿Por qué se considera benigno al condiloma acuminado?',
     'Porque no hay invasión del epitelio basal y la membrana basal está intacta', ['Porque el virus no infecta las células basales del epitelio escamoso', 'Porque nunca recurre una vez que se extirpa la lesión completa', 'Porque se limita a la piel y no puede aparecer en las mucosas genitales'], 0,
     'Es una lesión <b>no invasiva</b>: la <b>membrana basal está intacta</b>, sin invasión del epitelio basal; por eso se la considera benigna.',
     ['el VPH sí infecta las células basales, a través de microlesiones.', 'puede recurrir por persistencia del VPH.', 'aparece también en mucosas anogenitales (vulva, uretra distal, cuello uterino).']),
 _vf('Los VPH de alto riesgo (16, 18, 31 y 33) suelen estar presentes en el condiloma acuminado y explican que se malignice.', False,
     '<b>Falso.</b> Los tipos de alto riesgo pueden causar displasia o carcinoma in situ, pero <b>no suelen estar presentes</b> en el condiloma; este <b>no progresa</b> a cáncer salvo coinfección con ellos.'),
 _vf('Una vez extirpado, el condiloma acuminado no vuelve a aparecer.', False,
     '<b>Falso.</b> <b>Puede recurrir</b> después del tratamiento por la persistencia del VPH.'),
 _mc('', '¿Cuál es la medida de prevención que menciona la cátedra para el condiloma acuminado?',
     'La vacunación contra el VPH, junto con el control y tratamiento de la pareja sexual', ['Antibióticos de amplio espectro después de cada contacto sexual con una persona infectada', 'Antivirales tópicos de uso continuo en toda la población adulta sexualmente activa', 'Escisión preventiva del epitelio anogenital sano en los adultos jóvenes de riesgo'], 2,
     'La cátedra señala la <b>vacunación contra el VPH</b> como prevención; el manejo incluye escisión, crioterapia, electrocoagulación o antivirales tópicos y el <b>control de la pareja</b>.',
     ['los antibióticos no actúan sobre un virus.', 'no hay uso continuo de antivirales en toda la población.', 'no se extirpa epitelio sano de forma preventiva.']),
 _mc('', '¿Dónde y en quién aparece con más frecuencia el condiloma acuminado?',
     'En adultos jóvenes sexualmente activos, en vulva, periné, zona perianal, pene y cuello uterino', ['En ancianos, en zonas fotoexpuestas como la cara y el cuero cabelludo, tras años de exposición solar', 'En niños pequeños, en la mucosa oral y el labio, por traumatismos repetidos de la masticación', 'En el esófago distal de adultos con reflujo crónico, sobre un epitelio metaplásico de Barrett'], 0,
     'La infección es frecuente en <b>adultos jóvenes sexualmente activos</b> y las lesiones se ubican en el <b>tracto anogenital</b> (vulva, periné, región perianal, pene, uretra distal y cuello uterino), únicas o múltiples, a veces confluentes.',
     ['eso describe lesiones por exposición solar crónica.', 'no es una localización descrita para el condiloma.', 'el esófago distal es la sede del adenocarcinoma, no del condiloma.']),
]
FC22 = [
 _fc('¿Qué ves en este campo?', '<b>Papilas</b> de epitelio escamoso grueso con eje conectivo y queratina: <b>condiloma acuminado</b> (laminario Final).', IMG22[:2]),
 _fc('Ficha · piel', 'Órgano <b>piel</b> · Proceso <b>neoplasia benigna</b> · Dx <b>condiloma acuminado</b>.'),
 _fc('Descripción oficial', '<b>Hiperplasia</b> del epitelio escamoso, <b>hiperqueratosis</b>, <b>acantosis</b>, <b>papilomatosis</b>, <b>coilocitosis</b>, <b>sin atipias</b> (membrana basal intacta).'),
 _fc('Causa', '<b>VPH 6 y 11</b> (bajo riesgo); contacto sexual; adultos jóvenes; vulva, periné, región perianal, pene, uretra distal, cuello uterino.'),
 _fc('Coilocito', 'Célula escamosa superficial con <b>núcleo agrandado, irregular y picnótico</b> y <b>halo perinuclear</b> claro: cambio típico del VPH.'),
 _fc('Por qué es benigno', '<b>No invade</b>: membrana basal intacta; tipos de <b>bajo riesgo</b>; no progresa a cáncer salvo coinfección con tipos de alto riesgo.'),
 _fc('VPH de alto riesgo', '<b>16, 18, 31 y 33</b>: pueden causar displasia o carcinoma in situ, pero <b>no suelen estar</b> en el condiloma.'),
 _fc('Pronóstico', '<b>Puede recurrir</b> tras el tratamiento (el VPH persiste); no invade.'),
 _fc('Tratamiento y prevención', 'Escisión, crioterapia, electrocoagulación o antivirales tópicos; <b>control de la pareja</b>; <b>vacuna contra el VPH</b>.'),
 _fc('⚠️ Error frecuente · Bloque 22', '<b>Coilocitos no son cáncer</b>: muestran el efecto del VPH; en el condiloma la membrana basal está <b>intacta</b> y no hay atipias.'),
]

def todos():
    return [
     bloque(19, 'TIROIDES I', '🦋', 'Tiroides · enfermedades', 'Tres láminas de tiroides: <em>adaptación, inflamación y neoplasia benigna</em>.', RES19, COMP19 + TEO19, L19, PEND19N, _post(19, Q19, 'Tiroiditis de Hashimoto', 'Tiroiditis de Hashimoto', FC19)),
     bloque(20, 'TIROIDES II', '🎗️', 'Tiroides · cánceres', 'Dos cánceres de tiroides: uno de <em>papilas</em> y otro de <em>amiloide</em>.', RES20, COMP20 + TEO20, L20, PEND20N, _post(20, Q20, 'Carcinoma papilar de tiroides', 'Carcinoma papilar de tiroides', FC20)),
     bloque(21, 'REPRODUCTOR FEMENINO', '🌸', 'Sistema reproductor femenino · útero, ovario y mama', 'Diez láminas: <em>cérvix, trompa, útero, ovario y mama</em>.', ESTADO, COMP21, L21, PEND21),
     bloque(22, 'PIEL Y PARTES BLANDAS', '🧴', 'Piel y partes blandas', 'Seis láminas: <em>piel, grasa y vasos</em>.', RES22, COMP22 + TEO22, L22, PEND22N, _post(22, Q22, 'Condiloma acuminado', 'Condiloma acuminado', FC22)),
     bloque(23, 'REPRODUCTOR MASCULINO', '🧬', 'Sistema reproductor masculino · testículo y próstata', 'Seis láminas: <em>testículo y próstata</em>.', ESTADO, COMP23, L23, PEND23),
    ]

# ---------------------------------------------------------------- fechamento: pasos posteriores a construir.py (se aplican sobre su resultado; ver ap2p-revisao.test.py)
import re as _re

def _sec(t, sid):
    a = t.index(f'<section class="container" id="{sid}"'); b = t.index('</section>', a) + len('</section>')
    return a, b

_QI = _re.compile(r'<div class="quiz-item">.*?</div>\s*</div>\n?', _re.S)
_FC = _re.compile(r'<div class="flashcard">.*?</div></div>\n?', _re.S)

def _contar(items):
    """(caso o lámina, V/F, conceptual) con el mismo criterio de las tablas del banco"""
    cl = sum(1 for q in items if 'ap2p-caso' in q or 'ap2p-idlam' in q)
    vf = sum(1 for q in items if 'quiz-tag variante vf' in q)
    return cl, vf, len(items) - cl - vf

PRONOSTICO17 = ('<h3>📘 Pronóstico y anaplasia · lo que enseña la diapositiva de la cátedra</h3>\n<div class="ap2p-nc"><b>Fuente:</b> diapositiva «Nefroblastoma» de la cátedra (caso clínico y clave de respuestas). Robbins y Harsh Mohan no se pudieron consultar.</div>\n' +
  comparativo('⚖️ Qué pesa en el pronóstico del nefroblastoma', ['Tema', 'Qué dice la diapositiva'], [
    ['Patrón clásico', 'El patrón <b>trifásico</b> (blastema + epitelio + estroma) <b>sin anaplasia</b> es la <b>histología favorable</b>.'],
    ['Anaplasia', 'Núcleos gigantes con atipia extrema y <b>mitosis multipolares</b>. La <b>anaplasia difusa</b> (nuclear y multipolar) es el <b>factor pronóstico adverso más importante</b>: define la <b>histología desfavorable</b>, se asocia a mutaciones de <b>TP53</b> y a <b>mayor resistencia</b> a la quimioterapia convencional.'],
    ['Lo que no es el factor principal', 'Según la clave de la diapositiva, no lo son la <b>diferenciación del estroma hacia músculo estriado</b>, la <b>ausencia de calcificaciones</b> ni el <b>predominio de túbulos maduros</b> sobre el blastema.'],
    ['Recidiva y metástasis', '<b>Recurre</b> si la resección no es completa; las metástasis más frecuentes son <b>pulmonares o hepáticas</b>.']]))

def fechamento(t):
    """Cierre de contenido (03/12/2026): (1) pronóstico/anaplasia en el bloque 17; (2) espejo en el banco general de las preguntas nuevas de los bloques 19, 20 y 22 y actualización de contadores y rótulos; (3) mazo y ruleta Final con las tarjetas nuevas."""
    # 1 · bloque 17
    a, b = _sec(t, 'ap2pb17'); s = t[a:b]
    anc = '<div class="quiz-section">\n<h3>❓ Preguntas · Bloque 17</h3>'
    assert s.count(anc) == 1
    t = t[:a] + s.replace(anc, PRONOSTICO17 + '\n' + anc) + t[b:]
    # 2 · material nuevo, tomado de las propias secciones (garantiza paridad cuerpo = banco = mazo)
    NUEVOS = (('ap2pb19', 'Bloque 19 · Tiroiditis de Hashimoto'), ('ap2pb20', 'Bloque 20 · Carcinoma papilar de tiroides'), ('ap2pb22', 'Bloque 22 · Condiloma acuminado'))
    qs, fcs = {}, {}
    for sid, _ in NUEVOS:
        a, b = _sec(t, sid); s = t[a:b]
        qs[sid] = _QI.findall(s); fcs[sid] = _FC.findall(s)
        assert qs[sid] and fcs[sid], sid
    nq = sum(len(v) for v in qs.values()); nf = sum(len(v) for v in fcs.values())
    # 2a · banco
    a, b = _sec(t, 'ap2pbanco'); s = t[a:b]
    def rep(s, old, new):
        assert s.count(old) == 1, old[:80]
        return s.replace(old, new)
    s = rep(s, '<h3 id="ap2pbanco-final">Final · riñón</h3>', '<h3 id="ap2pbanco-final">Final · riñón, tiroides y condiloma</h3>')
    filas = ''; tot = [6, 4, 14, 24, 20]   # TOTAL FINAL previo: caso/lámina, V/F, conceptual, total, flashcards
    for sid, titulo in NUEVOS:
        c, v, k = _contar(qs[sid]); f = len(fcs[sid])
        filas += f'<tr><th>{titulo}</th><td>{c}</td><td>{v}</td><td>{k}</td><td><b>{c + v + k}</b></td><td>{f}</td></tr>\n'
        tot = [tot[0] + c, tot[1] + v, tot[2] + k, tot[3] + c + v + k, tot[4] + f]
    old_tot = '<tr><th><b>TOTAL FINAL</b></th><td><b>6</b></td><td><b>4</b></td><td><b>14</b></td><td><b>24</b></td><td><b>20</b></td></tr>'
    new_tot = '<tr><th><b>TOTAL FINAL</b></th>' + ''.join(f'<td><b>{x}</b></td>' for x in tot) + '</tr>'
    s = rep(s, old_tot, filas + new_tot)
    s = rep(s, '<div class="ap2p-ask"><span>24 preguntas en el Final</span><span class="g">6 de caso o lámina</span><span class="t">18 conceptuales y V/F</span><span>20 flashcards</span></div>',
            f'<div class="ap2p-ask"><span>{tot[3]} preguntas en el Final</span><span class="g">{tot[0]} de caso o lámina</span><span class="t">{tot[3] - tot[0]} conceptuales y V/F</span><span>{tot[4]} flashcards</span></div>')
    glob_old = '<div class="ap2p-ask"><span>244 preguntas en el banco completo</span><span class="g">112 del Parcial 1 + 108 del Parcial 2 + 24 del Final</span><span class="t">308 flashcards (155 + 133 + 20)</span></div>'
    assert s.count(glob_old) == 2
    s = s.replace(glob_old, f'<div class="ap2p-ask"><span>{244 + nq} preguntas en el banco completo</span><span class="g">112 del Parcial 1 + 108 del Parcial 2 + {tot[3]} del Final</span><span class="t">{308 + nf} flashcards (155 + 133 + {tot[4]})</span></div>')
    fin = '</div>\n<div class="quiz-section">\n<h3>Final · preguntas por bloque, en el orden de las láminas</h3>'
    s = rep(s, 'Son material de estudio de Repasso Med y no preguntas oficiales de la cátedra.' + fin,
            'Son material de estudio de Repasso Med y no preguntas oficiales de la cátedra. Las preguntas de los bloques 19, 20 y 22 (Hashimoto, carcinoma papilar de tiroides y condiloma acuminado) las elaboró Repasso Med sobre las láminas, la «Clase 8 · Patologías tiroideas» y las diapositivas-ficha de la cátedra; ninguna se presenta como pregunta de examen.' + fin)
    cierre = '</div>\n</section>'
    assert s.endswith(cierre)
    nuevo = ''.join(f'<h4>{titulo}</h4>\n' + ''.join(qs[sid]) for sid, titulo in NUEVOS)
    s = s[:-len(cierre)] + nuevo + cierre
    t = t[:a] + s + t[b:]
    # 2b · mazo: un mazo por bloque, después del bloque 18 y antes de la ruleta del Parcial 2; y las tarjetas nuevas en la ruleta Final
    a, b = _sec(t, 'ap2pmazo'); m = t[a:b]
    anc = '<h3>🎡 Ruleta de láminas · Parcial 2 · barajada</h3>'
    assert m.count(anc) == 1
    mazos = ''.join(f'<h4>{titulo}</h4>\n<div class="fc-grid" data-deck-title="{titulo}">\n' + ''.join(fcs[sid]) + '</div>\n' for sid, titulo in NUEVOS)
    m = m.replace(anc, mazos + anc)
    m = rep(m, '<p>Las dos láminas del Final (riñón), mezcladas. Tocá cualquier carta para empezar.</p>', '<p>Las láminas del Final (riñón, tiroides y condiloma), mezcladas. Tocá cualquier carta para empezar.</p>')
    assert m.endswith(cierre)
    m = m[:-len(cierre)] + ''.join(''.join(fcs[sid]) for sid, _ in NUEVOS) + cierre
    t = t[:a] + m + t[b:]
    return t

if __name__ == '__main__':
    # uso: python3 bloques_nuevos.py --fechamento <archivo.html>   (aplica el cierre sobre el resultado de construir.py y lo escribe en el mismo archivo)
    import sys
    if '--fechamento' in sys.argv:
        f = sys.argv[sys.argv.index('--fechamento') + 1]
        x = open(f, encoding='utf-8').read(); assert 'Pronóstico y anaplasia · lo que enseña' not in x, 'ya aplicado'
        open(f, 'w', encoding='utf-8').write(fechamento(x)); print('ok · fechamento aplicado a', f)
