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

def bloque(n, marcador, emoji_h2, h2, cap, resumen, comp, laminas, pendiente):
    o = [f'<section class="container" id="ap2pb{n:02d}">\n<div class="section-marker"><span class="section-marker-num">— BLOQUE {n:02d} · FINAL · {marcador}</span></div>\n<h2>{emoji_h2} {h2}</h2>\n']
    o.append(f'<p class="rmc-cap">{cap}</p>\n')
    o.append(f'<div class="rmc-postit"><h4><span>📌</span>Cómo está armado este bloque</h4>\n{resumen}\n</div>\n')
    o.append(comp)
    o.append('<h3>🗺️ Láminas del bloque</h3>\n')
    for l in laminas: o.append(lam(l))
    o.append(f'<div class="rmc-note"><b>🧭 Qué falta de los próximos materiales:</b> {pendiente}</div>\n')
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
      desc=['<b>Papilas</b> con eje fibrovascular, cubiertas por células atípicas', '<b>Cuerpos de psamoma</b>', 'Núcleos en <b>vidrio esmerilado</b>', 'Pliegues en la membrana (el documento dice «membrana celular») e <b>hendiduras nucleares</b>', 'Líneas hipercromáticas en el eje nuclear: aspecto de <b>«grano de café»</b>'],
      clave='<b>papilas con eje fibrovascular</b> y, a mayor aumento, <b>núcleos en vidrio esmerilado con hendiduras</b>.', buscar='primero las <b>papilas</b> (dedos con un eje de vasos); los núcleos se miran después, a mayor aumento.',
      fuente='documento «laminário - 2», pág. 5',
      nota='el documento escribe «plegamiento de la <b>membrana celular</b>»; hay que confirmar con el material teórico si se refiere a la membrana nuclear. En la foto los núcleos <b>no</b> se resuelven (ni el vidrio esmerilado ni los psamomas).',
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
def todos():
    return [
     bloque(19, 'TIROIDES I', '🦋', 'Tiroides · enfermedades', 'Tres láminas de tiroides: <em>adaptación, inflamación y neoplasia benigna</em>.', ESTADO, COMP19, L19, PEND19),
     bloque(20, 'TIROIDES II', '🎗️', 'Tiroides · cánceres', 'Dos cánceres de tiroides: uno de <em>papilas</em> y otro de <em>amiloide</em>.', ESTADO, COMP20, L20, PEND20),
     bloque(21, 'REPRODUCTOR FEMENINO', '🌸', 'Sistema reproductor femenino · útero, ovario y mama', 'Diez láminas: <em>cérvix, trompa, útero, ovario y mama</em>.', ESTADO, COMP21, L21, PEND21),
     bloque(22, 'PIEL Y PARTES BLANDAS', '🧴', 'Piel y partes blandas', 'Seis láminas: <em>piel, grasa y vasos</em>.', ESTADO, COMP22, L22, PEND22),
     bloque(23, 'REPRODUCTOR MASCULINO', '🧬', 'Sistema reproductor masculino · testículo y próstata', 'Seis láminas: <em>testículo y próstata</em>.', ESTADO, COMP23, L23, PEND23),
    ]


# =====================================================================================================================
# FECHAMENTO DE CONTEÚDO · 03/12/2026 (tarefa 7364339217) — passo PURO aplicado DEPOIS de construir.build():
#   final = fechamento(construir.build(original)[0])
# Não altera todos(): os blocos 19–24 que já existem continuam byte a byte (glosario, marcas e âncoras preservados);
# o passo só ACRESCENTA elementos novos e troca, com contagem exata, 6 frases que ficaram desatualizadas.
# FONTES (lidas pelo conector do Drive em 03/12, texto das diapositivas da cátedra, pasta «Slides atualizados»):
#   «Tireoides Hashimoto.pdf» · «Carcinoma Papilar de Tiroides.pdf» · «Condiloma acuminado.pdf» · «15 - Nefroblastoma…pdf».
#   Robbins e Harsh Mohan (pastas do Drive) foram tentados e NÃO são legíveis pelo conector (texto vazio / sem camada de texto):
#   NADA aqui vem desses livros. As perguntas são complementares (não há prova destes temas).
# =====================================================================================================================
IMG = '/assets/img/anatoprat2/'


def _sec(t, sid):
    a = t.index(f'<section class="container" id="{sid}"'); b = t.index('</section>', a) + len('</section>')
    return a, b


def _troca(s, velho, novo, n=1):
    assert s.count(velho) == n, (velho[:70], s.count(velho))
    return s.replace(velho, novo)


def _mc(stem, opts, ok, expl, distr, img=None, idlam=False, caso=False):
    tags = '<span class="quiz-tag variante">Pregunta complementaria</span>' + ('<span class="quiz-tag ap2p-idlam">Identificación de lámina</span>' if idlam else '') + ('<span class="quiz-tag ap2p-caso">Caso clínico</span>' if caso else '')
    fig = f'<figure class="ap2p-qimg"><img src="{IMG}{img[0]}" alt="{img[1]}" loading="lazy" decoding="async"><figcaption>Lámina del laminario de la cátedra.</figcaption></figure>\n' if img else ''
    L = 'abcd'
    li = ''.join(f'<li>{L[i]}) {o}</li>' for i, o in enumerate(opts))
    k = L.index(ok)
    return (f'<div class="quiz-item">\n<p class="quiz-question">{tags} {stem}</p>\n{fig}<ul class="options">{li}</ul>\n'
            f'<button class="reveal-btn" onclick="toggleAnswer(this)">Ver respuesta</button>\n<div class="answer">\n'
            f'<p><strong>{ok}) {opts[k]}.</strong></p>\n<p>{expl}</p>\n<p>{distr}</p>\n</div>\n</div>\n')


def _vf(stem, verdadero, expl):
    v = 'true' if verdadero else 'false'
    return (f'<div class="quiz-item">\n<p class="quiz-question"><span class="quiz-tag variante vf">Pregunta complementaria · verdadero o falso</span> {stem}</p>\n'
            f'<div class="tf-buttons">\n<button class="tf-btn" data-tf="V" onclick="checkTF(this, {v})">VERDADERO</button>\n'
            f'<button class="tf-btn" data-tf="F" onclick="checkTF(this, {v})">FALSO</button>\n</div>\n<div class="answer">\n'
            f'<p><strong>{"VERDADERO" if verdadero else "FALSO"}.</strong></p>\n<p>{expl}</p>\n</div>\n</div>\n')


def _fc(frente, verso, img=None):
    if img:
        f = f'<span class="fc-q">{frente}</span><img style="max-height:31vh" src="{IMG}{img[0]}" alt="{img[1]}" loading="lazy" decoding="async">'
    else:
        f = f'<b>{frente}</b>'
    return f'<div class="flashcard"><div class="fc-front">{f}</div><div class="fc-back">{verso}</div></div>\n'


def _tab(titulo, filas):
    r = ''.join(f'<tr><td><b>{a}</b></td><td>{b}</td></tr>\n' for a, b in filas)
    return f'<div class="ap2p-tab">\n<div class="ap2p-tab-h">{titulo}</div>\n<div class="rmc-scroll"><table>\n<tbody>\n{r}</tbody>\n</table></div>\n</div>\n'


# ------------------------------------------------------------------ 19 · Tiroiditis de Hashimoto (diapositiva «Tireoides Hashimoto.pdf»)
ENS19 = ('<div class="rmc-postit" id="ap2pb19-hashimoto-teoria"><h4><span>📚</span>Tiroiditis de Hashimoto · lo que enseña la diapositiva de la cátedra</h4>\n'
 '<p><b>Qué es.</b> Una enfermedad <b>autoinmune crónica</b>: el sistema inmune deja de tolerar a la propia tiroides y la va <b>destruyendo de a poco</b>. Por eso también se la llama <b>tiroiditis linfocitaria crónica</b>. '
 'Es la causa más común de <b>hipotiroidismo</b> en las regiones con <b>aporte adecuado de yodo</b>: cuantos menos folículos quedan, menos hormona se fabrica.</p>\n'
 '<p><b>De la causa al daño, en tres pasos.</b> ① Se pierde la tolerancia a antígenos de la tiroides: la <b>tiroglobulina (Tg)</b>, la <b>peroxidasa tiroidea (TPO)</b> y, a veces, el <b>receptor de TSH</b>. '
 '② Responden los <b>linfocitos T CD4+</b> y se fabrican <b>autoanticuerpos</b> (anti-Tg y anti-TPO). '
 '③ Las células foliculares mueren por tres vías: los <b>linfocitos T CD8+</b> las atacan directamente, las <b>citocinas</b> (IFN-γ y TNF) les inducen <b>apoptosis</b> y los <b>anticuerpos citotóxicos</b> completan el daño. '
 'Hay terreno genético: la diapositiva cita <b>HLA-DR3</b> y <b>HLA-DR5</b>.</p>\n</div>\n'
 + _tab('🔬 Hashimoto en la pieza y en la lámina', [
    ('Macroscopía', 'Glándula <b>difusamente agrandada</b>, <b>firme</b>, de superficie <b>pálida o grisácea</b>; al corte, pálida y algo amarillenta, ligeramente nodular, con la cápsula intacta. Puede estar solo moderadamente aumentada y, en las fases tardías, quedar <b>atrófica y fibrosa</b>.'),
    ('Microscopía', '① <b>Infiltrado linfocitario difuso</b> (linfocitos, células plasmáticas y algunos macrófagos). ② <b>Folículos linfoides con centros germinales</b>, como en un ganglio. ③ <b>Atrofia y destrucción de los folículos tiroideos</b>. ④ <b>Metaplasia oncocítica</b>: las <b>células de Hürthle</b>, células foliculares grandes de citoplasma rosado y granular. ⑤ <b>Fibrosis leve</b> en tabiques.'),
    ('Ficha de la diapositiva', 'Órgano <b>tiroides</b> · Proceso <b>inflamación crónica</b> · atrofia o destrucción de los folículos, infiltrado linfocitario, nódulos linfoides con centros germinativos y células de Hürthle · Dx <b>tiroiditis de Hashimoto</b>. Coincide con la ficha del documento del semestre.'),
    ('Cómo no confundirla', 'El <b>bocio coloide</b> tiene folículos <b>grandes llenos de coloide</b> y epitelio aplanado, <b>sin</b> infiltrado; el <b>adenoma folicular</b> es un <b>nódulo</b> de folículos pequeños o normales separado por tejido fibroso, también <b>sin</b> infiltrado. En Hashimoto los folículos se <b>pierden</b> y en su lugar quedan <b>linfocitos con centros germinales</b>.'),
 ]))

Q19 = [
 _mc('Este campo de tiroides muestra folículos con coloide rosado rodeados por un infiltrado denso de células pequeñas y oscuras. Según la ficha de la lámina, ¿qué proceso y qué diagnóstico corresponden?',
     ['Adaptación · bocio coloide multinodular', 'Inflamación crónica · tiroiditis de Hashimoto', 'Neoplasia benigna · adenoma folicular', 'Neoplasia maligna · carcinoma papilar'], 'b',
     'Los <b>linfocitos que rodean y reemplazan a los folículos</b> son una <b>inflamación crónica</b>: la ficha la diagnostica como <b>tiroiditis de Hashimoto</b>.',
     'a) el bocio también tiene coloide, pero en folículos <b>grandes</b> con epitelio aplanado y <b>sin</b> infiltrado. c) el adenoma es un nódulo de folículos pequeños o normales, sin infiltrado. d) el papilar forma <b>papilas</b> con eje fibrovascular.',
     img=('lam-final-hashimoto-2.webp', 'Tiroides con folículos de coloide rosado rodeados de un infiltrado linfocitario denso.'), idlam=True),
 _mc('¿Qué hallazgo, que recuerda a un ganglio linfático, es el más característico para reconocer la tiroiditis de Hashimoto en la lámina?',
     ['Coloide abundante dentro de folículos con epitelio aplanado', 'Cuerpos de psamoma entre papilas', 'Depósito de amiloide en el estroma', 'Folículos linfoides con centros germinales'], 'd',
     'Los <b>folículos linfoides con centros germinales</b> (centro más pálido donde los linfocitos maduran) muestran una respuesta inmune <b>organizada y crónica</b> dentro de la tiroides.',
     'a) es el bocio coloide. b) es el carcinoma papilar. c) es el carcinoma medular (bloque 20).'),
 _mc('La ficha de Hashimoto menciona células de Hürthle. ¿Qué son?',
     ['Células foliculares oncocíticas, grandes y de citoplasma rosado granular', 'Linfocitos activados que forman los centros germinales del infiltrado', 'Macrófagos espumosos cargados del coloide de folículos rotos', 'Células plasmáticas que producen los anticuerpos anti-TPO'], 'a',
     'La diapositiva las define como <b>metaplasia oncocítica</b>: la célula <b>folicular</b> cambia y queda <b>grande, con citoplasma rosado y granular</b>.',
     'b), c) y d) son células del infiltrado inflamatorio: están en la lámina, pero no son las células de Hürthle, que <b>derivan del epitelio folicular</b>.'),
 _mc('Según la diapositiva, ¿qué mecanismo destruye directamente a las células foliculares en la tiroiditis de Hashimoto?',
     ['Neutrófilos que forman abscesos dentro de los folículos', 'Coloide acumulado que comprime y atrofia los folículos', 'Linfocitos T CD8+ y apoptosis inducida por citocinas (IFN-γ, TNF)', 'Células neoplásicas que invaden y reemplazan los folículos'], 'c',
     'El daño es <b>autoinmune</b>: los <b>T CD8+</b> matan a las células foliculares, las <b>citocinas</b> que activan los T CD4+ les inducen <b>apoptosis</b> y los <b>anticuerpos citotóxicos</b> (anti-Tg, anti-TPO) se suman.',
     'a) los neutrófilos y los abscesos son de una inflamación <b>aguda</b>. b) el exceso de coloide es el bocio. d) es una neoplasia, no una tiroiditis.'),
 _mc('Una paciente adulta, de una región con aporte adecuado de yodo, tiene hipotiroidismo, una tiroides difusamente agrandada y firme y anticuerpos anti-TPO y anti-tiroglobulina positivos. ¿Qué diagnóstico apoya el cuadro y qué esperarías ver en la lámina?',
     ['Bocio coloide multinodular · folículos dilatados con mucho coloide', 'Tiroiditis de Hashimoto · infiltrado linfoide con centros germinales', 'Adenoma folicular · nódulo de folículos pequeños, sin atipias', 'Carcinoma papilar · papilas con núcleos en vidrio esmerilado'], 'b',
     'Autoanticuerpos contra <b>TPO y Tg</b> + hipotiroidismo + glándula difusa y firme = <b>Hashimoto</b>, la causa más común de hipotiroidismo donde el yodo alcanza. En la lámina: <b>linfocitos con centros germinales</b> y <b>folículos que se pierden</b>.',
     'a) el bocio no se explica por autoanticuerpos y no tiene infiltrado. c) y d) son <b>nódulos</b> neoplásicos, no un agrandamiento difuso autoinmune.', caso=True),
 _mc('¿Contra qué antígenos se dirige la autoinmunidad en la tiroiditis de Hashimoto, según la diapositiva?',
     ['Factor intrínseco y células parietales gástricas', 'Calcitonina y amiloide del estroma tiroideo', 'Antígeno de superficie del virus de la hepatitis B', 'Tiroglobulina y peroxidasa tiroidea (TPO)'], 'd',
     'Se pierde la tolerancia a la <b>tiroglobulina (Tg)</b> y a la <b>peroxidasa tiroidea (TPO)</b>; a veces también al <b>receptor de TSH</b>.',
     'a) son los blancos de la <b>gastritis autoinmune</b> (bloque 05). b) la calcitonina y el amiloide se relacionan con el carcinoma medular. c) se relaciona con la hepatitis B y el carcinoma hepatocelular (bloque 09).'),
 _vf('En las fases tardías de la tiroiditis de Hashimoto la glándula puede quedar atrófica y fibrosa.', True,
     '<b>Verdadero.</b> Al principio está agrandada y firme; con los años, la destrucción de folículos la deja <b>pequeña y fibrosa</b>.'),
 _vf('En la tiroiditis de Hashimoto los folículos aumentan de tamaño y se llenan de coloide.', False,
     '<b>Falso.</b> Los folículos se <b>atrofian y se destruyen</b>. Folículos grandes llenos de coloide son del <b>bocio coloide</b>.'),
]
F19 = [
 _fc('¿Qué diagnóstico describe la ficha de este campo?', 'Folículos con coloide <b>rodeados de linfocitos</b>: <b>inflamación crónica</b> · <b>tiroiditis de Hashimoto</b>.', ('lam-final-hashimoto-2.webp', 'Folículos tiroideos con coloide rodeados de infiltrado linfocitario')),
 _fc('Hashimoto · qué es', 'Tiroiditis <b>autoinmune crónica</b> (linfocitaria crónica) que destruye el parénquima; causa más común de <b>hipotiroidismo</b> donde hay yodo suficiente.'),
 _fc('Antígenos y anticuerpos', '<b>Tiroglobulina</b> y <b>peroxidasa tiroidea</b> (a veces receptor de TSH) · anticuerpos <b>anti-Tg</b> y <b>anti-TPO</b>.'),
 _fc('Cómo mueren las células foliculares', 'T <b>CD8+</b> citotóxicos · <b>apoptosis</b> por citocinas (IFN-γ, TNF) de los T CD4+ · anticuerpos citotóxicos. Terreno: <b>HLA-DR3/DR5</b>.'),
 _fc('Microscopía · cinco hallazgos', 'Infiltrado linfocitario difuso · <b>centros germinales</b> · folículos <b>atróficos</b> · <b>células de Hürthle</b> · fibrosis leve.'),
 _fc('Células de Hürthle', '<b>Metaplasia oncocítica</b> de la célula folicular: grande, de citoplasma <b>rosado y granular</b>.'),
 _fc('Macroscopía', 'Glándula <b>difusamente agrandada, firme</b> y pálida; en fases tardías, <b>atrófica y fibrosa</b>.'),
 _fc('⚠️ Error frecuente · Bloque 19', 'Hashimoto <b>no</b> es bocio: en el bocio sobra coloide y no hay infiltrado; en Hashimoto los folículos <b>se pierden</b> y aparecen <b>centros germinales</b>.'),
]

# ------------------------------------------------------------------ 20 · Carcinoma papilar (diapositiva «Carcinoma Papilar de Tiroides.pdf»)
ENS20 = ('<div class="rmc-postit" id="ap2pb20-papilar-teoria"><h4><span>📚</span>Carcinoma papilar · lo que enseña la diapositiva de la cátedra</h4>\n'
 '<p><b>Qué es.</b> La <b>neoplasia maligna más frecuente de la tiroides</b> (la diapositiva da <b>más del 85 %</b>). Se extiende sobre todo <b>dentro de la glándula</b>, a los <b>ganglios linfáticos cervicales</b> y por <b>invasión local</b>. '
 'La metástasis a distancia es <b>menos frecuente</b>; cuando ocurre, va por <b>vía hematógena</b> (hueso, pulmón).</p>\n'
 '<p><b>Cómo leer la lámina: primero la arquitectura, después el núcleo.</b> A bajo aumento se ven las <b>papilas</b>: dedos ramificados con un <b>eje fibrovascular</b>, cubiertos por células atípicas. '
 'A mayor aumento, el diagnóstico se apoya en los <b>núcleos</b>: grandes (<b>cariomegalia</b>), con la cromatina dispersa que los deja <b>claros, casi vacíos</b> (<b>vidrio esmerilado</b>), con <b>hendiduras</b>, '
 '<b>líneas oscuras en el eje largo</b> que dan el aspecto de <b>«grano de café»</b>, y <b>superpuestos</b>. La diapositiva usa la mnemotecnia de <b>«Anita la huérfana»</b>: esos núcleos claros recuerdan los ojos vacíos del personaje.</p>\n</div>\n'
 + _tab('🔬 Carcinoma papilar en la pieza y en la lámina', [
    ('Macroscopía', 'El aspecto <b>varía con el tamaño</b>; suelen ser <b>frágiles y carnosos</b>, y la diapositiva los describe <b>bien circunscritos y encapsulados</b>. Pueden tener <b>fibrosis, calcificación y cambios quísticos</b>; al corte, a veces se ven focos papilares.'),
    ('Arquitectura', '<b>Papilas ramificadas con eje fibrovascular</b>, cubiertas por células atípicas · <b>cuerpos de psamoma</b>: calcificaciones dentro de la lesión.'),
    ('Núcleos', '<b>Cariomegalia</b> · <b>vidrio esmerilado</b> · <b>hendiduras</b> · <b>«grano de café»</b> · <b>superposición</b> · <b>plegamiento de la membrana nuclear sobre sí misma</b>.'),
    ('Ficha de la diapositiva', 'Órgano <b>glándula tiroides</b> · Proceso <b>neoplasia maligna</b> · proyecciones fibrovasculares cubiertas por células con cariomegalia, vidrio esmerilado, plegamiento de la membrana nuclear, hendiduras, «grano de café» y cuerpos de psamoma · Dx <b>carcinoma papilar de tiroides</b>.'),
    ('Cómo no confundirlo', 'El <b>carcinoma medular</b> no forma papilas: tiene <b>células pleomórficas</b> y <b>amiloide</b> en el estroma. El <b>adenoma folicular</b> (bloque 19) forma <b>folículos</b>, sin papilas y con células <b>sin atipia</b>.'),
 ]))

Q20 = [
 _mc('Este campo de tiroides muestra proyecciones ramificadas, cada una con un eje fino de tejido conectivo, que se asoman a espacios claros. ¿Qué diagnóstico describe la ficha?',
     ['Adenoma folicular de tiroides', 'Carcinoma medular de tiroides', 'Carcinoma papilar de tiroides', 'Tiroiditis de Hashimoto'], 'c',
     'Proyecciones ramificadas con <b>eje fibrovascular</b> = <b>papilas</b>: la arquitectura del <b>carcinoma papilar</b>. La confirmación está en los núcleos, a mayor aumento.',
     'a) forma <b>folículos</b>, no papilas. b) son células pleomórficas con <b>amiloide</b>. d) es un infiltrado linfocitario con centros germinales.',
     img=('lam-final-ca-papilar-2.webp', 'Tiroides con papilas ramificadas de ejes finos que se proyectan hacia luces claras.'), idlam=True),
 _mc('En un carcinoma papilar, ¿qué conjunto de hallazgos nucleares describen la ficha y la diapositiva?',
     ['Vidrio esmerilado, hendiduras, «grano de café» y superposición', 'Núcleos pequeños, redondos y regulares, de cromatina fina y sin atipia', 'Núcleos desplazados a la periferia por una vacuola de mucina', 'Núcleos gigantes e hipercromáticos con mitosis multipolares'], 'a',
     'El núcleo del papilar es <b>grande y claro</b> (vidrio esmerilado), con <b>hendiduras</b>, <b>líneas en el eje largo</b> («grano de café») y <b>superposición</b>.',
     'b) es el núcleo de un epitelio <b>sin atipia</b>, como el del adenoma folicular. c) es la célula en <b>anillo de sello</b> (bloque 06). d) es la <b>anaplasia</b> (bloque 17).'),
 _mc('¿Qué son los cuerpos de psamoma que describe la ficha del carcinoma papilar?',
     ['Depósitos de amiloide en el estroma', 'Gotas de coloide dentro de los folículos', 'Inclusiones de pigmento biliar', 'Calcificaciones dentro de la lesión'], 'd',
     'Son <b>calcificaciones</b> que aparecen <b>dentro de la lesión</b>; la ficha de la diapositiva no agrega forma ni color, y en la foto de la lámina no se resuelven.',
     'a) el amiloide es del carcinoma medular. b) el coloide es normal en el folículo y abunda en el bocio. c) la bilis es del hígado (bloque 09).'),
 _mc('¿Cómo se disemina con más frecuencia el carcinoma papilar de tiroides, según la diapositiva?',
     ['Por vía hematógena, con metástasis tempranas a pulmón y hueso', 'Dentro de la glándula y por vía linfática a los ganglios cervicales', 'Por la cavidad peritoneal', 'Solo por contigüidad, sin llegar a los ganglios'], 'b',
     'Lo típico es la diseminación <b>intraglandular</b> y <b>linfática</b> a los <b>ganglios cervicales</b>, además de la invasión local.',
     'a) la vía hematógena existe, pero es <b>menos frecuente</b> y no es la habitual. c) no es la vía de este tumor. d) la invasión local existe, pero los ganglios son el destino más típico.'),
 _mc('Entre las dos láminas de cáncer de tiroides, ¿qué dato de la ficha separa al carcinoma medular del papilar?',
     ['Papilas ramificadas con eje fibrovascular', 'Cuerpos de psamoma: calcificaciones dentro de la lesión', 'Células pleomórficas con amiloide en el estroma', 'Núcleos claros en vidrio esmerilado, con hendiduras'], 'c',
     'El <b>medular</b> se reconoce por las <b>células pleomórficas</b> y el <b>amiloide</b> en el estroma.',
     'a), b) y d) son los rasgos del <b>papilar</b>: verlos aleja del medular.'),
 _mc('Al corte de una pieza de carcinoma papilar, ¿qué hallazgos pueden aparecer, según la diapositiva?',
     ['Fibrosis, calcificación y cambios quísticos', 'Una cicatriz central estrellada con arterias anómalas', 'Una glándula difusamente agrandada y pálida, sin nódulo', 'Una superficie esponjosa y rojo-azulada'], 'a',
     'La diapositiva describe tumores <b>frágiles y carnosos</b> que pueden mostrar <b>fibrosis, calcificación y cambios quísticos</b>, y a veces <b>focos papilares</b> visibles al corte.',
     'b) es la hiperplasia nodular focal del hígado (bloque 09). c) es la tiroiditis de Hashimoto. d) es el hemangioma cavernoso.'),
 _vf('La diapositiva aclara que el «plegamiento» del carcinoma papilar es de la membrana nuclear, que se pliega sobre sí misma.', True,
     '<b>Verdadero.</b> El documento del semestre escribía «membrana celular»; la diapositiva dice <b>membrana nuclear</b>, y es la que se pliega sobre sí misma (ficha de la diapositiva: «plegamiento de la membrana nuclear sobre sí misma» → hendiduras y «grano de café»).'),
 _vf('El carcinoma papilar es un tumor maligno poco frecuente de la tiroides.', False,
     '<b>Falso.</b> Es la <b>neoplasia maligna más frecuente</b> de la tiroides (más del 85 % en la diapositiva).'),
]
F20 = [
 _fc('¿Qué arquitectura muestra este campo?', '<b>Papilas ramificadas</b> con eje fibrovascular: <b>carcinoma papilar de tiroides</b>.', ('lam-final-ca-papilar-2.webp', 'Papilas ramificadas de tiroides con ejes finos')),
 _fc('Carcinoma papilar · frecuencia', 'La <b>neoplasia maligna más frecuente</b> de la tiroides (más del 85 % en la diapositiva).'),
 _fc('Diseminación', '<b>Intraglandular</b>, <b>ganglios cervicales</b> e invasión local · a distancia es menos frecuente y <b>hematógena</b> (hueso, pulmón).'),
 _fc('Núcleos del papilar', '<b>Cariomegalia</b> · <b>vidrio esmerilado</b> («Anita la huérfana») · <b>hendiduras</b> · <b>«grano de café»</b> · superposición · pliegue de la <b>membrana nuclear</b>.'),
 _fc('Cuerpos de psamoma', '<b>Calcificaciones</b> dentro de la lesión (así las define la diapositiva).'),
 _fc('Macroscopía', 'Frágiles y carnosos; la diapositiva los describe circunscritos y encapsulados · fibrosis, calcificación, quistes, focos papilares.'),
 _fc('Papilar vs. medular', 'Papilar: <b>papilas + núcleos claros + psamomas</b>. Medular: <b>células pleomórficas + amiloide</b>.'),
 _fc('⚠️ Error frecuente · Bloque 20', 'Las papilas orientan, pero el diagnóstico se confirma en los <b>núcleos</b> · el pliegue es de la membrana <b>nuclear</b>, no de la celular.'),
]

# ------------------------------------------------------------------ 22 · Condiloma acuminado (diapositiva «Condiloma acuminado.pdf»)
ENS22 = ('<div class="rmc-postit" id="ap2pb22-condiloma-teoria"><h4><span>📚</span>Condiloma acuminado · lo que enseña la diapositiva de la cátedra</h4>\n'
 '<p><b>Qué es.</b> Una <b>lesión verrugosa benigna</b> del epitelio escamoso del tracto <b>anogenital</b>, causada por el <b>virus del papiloma humano (VPH)</b>, sobre todo los tipos <b>6 y 11</b>, de <b>bajo riesgo</b> oncogénico. '
 'Se transmite por <b>contacto sexual</b> y es más frecuente en adultos jóvenes sexualmente activos. Aparece en <b>vulva, periné, región perianal, pene, uretra distal y cuello uterino</b>; puede ser única o múltiple y, a veces, las lesiones confluyen en grandes masas verrugosas.</p>\n'
 '<p><b>Por qué es benigna.</b> El VPH entra por <b>microlesiones</b> e infecta las <b>células basales</b> del epitelio. Los tipos 6 y 11 (la diapositiva los llama de <b>bajo potencial oncogénico</b>) <b>habitualmente no se integran</b> al ADN de la célula. La lesión crece, pero la <b>membrana basal queda intacta</b>: es <b>no invasiva</b>. '
 'La displasia y el carcinoma in situ se asocian <b>sobre todo</b> a los tipos de <b>alto riesgo</b> (16, 18, 31, 33), que <b>no son los típicos</b> del condiloma (la asociación no es absoluta). Por eso el condiloma <b>rara vez progresa a cáncer</b> (la diapositiva lo limita a la coinfección con tipos de alto riesgo); sí puede <b>recurrir</b> después del tratamiento, porque el VPH persiste.</p>\n</div>\n'
 + _tab('🔬 Condiloma en la pieza y en la lámina', [
    ('Macroscopía', 'Lesiones <b>exofíticas</b>, blandas, <b>verrugosas o papilomatosas</b>, rosadas, blanquecinas o grises; superficie <b>húmeda o queratinizada</b> según el sitio; de milímetros a varios centímetros.'),
    ('Microscopía', '① <b>Hiperplasia del epitelio escamoso</b> (epitelio engrosado). ② <b>Acantosis</b>. ③ <b>Papilomatosis</b>: prolongaciones del epitelio en forma de dedo. ④ <b>Hiperqueratosis</b> (puede haber paraqueratosis). ⑤ <b>Coilocitos</b>: células superficiales con núcleo <b>agrandado, irregular y oscuro</b> y un <b>halo claro alrededor</b>, el efecto citopático típico del VPH. ⑥ <b>Membrana basal intacta</b>: lesión benigna, no invasiva.'),
    ('Ficha de la diapositiva', 'Órgano <b>piel</b> · Proceso <b>neoplasia benigna</b> · hiperplasia del epitelio escamoso, acantosis, papilomatosis, hiperqueratosis, coilocitos y membrana basal intacta · Dx <b>condiloma acuminado</b>. La diapositiva ubica la lesión en la piel y mucosas <b>anogenitales</b>: así se entienden el «piel» del documento y el «vulva» del laminario Final.'),
    ('Tratamiento y prevención', 'Escisión, crioterapia, electrocoagulación o tópicos; <b>evaluación clínica de la pareja</b> (la diapositiva dice «control y tratamiento de la pareja»: se trata a quien tiene lesiones, no a todos los contactos sin examinarlos; el detalle de la conducta queda por confirmar con la cátedra); <b>vacuna contra el VPH</b>.'),
    ('Coilocito, displasia e invasión', 'Tres ideas que no se deben mezclar (coilocitosis, lesión intraepitelial e invasión). ① <b>Coilocito</b>: la diapositiva lo define como el <b>cambio citopático típico del VPH</b> (célula superficial con núcleo agrandado e irregular y halo perinuclear claro); lo presenta como parte de una lesión benigna, no como displasia. ② <b>Displasia y carcinoma in situ</b>: son lesiones <b>intraepiteliales</b> (no atraviesan la membrana basal); el <b>carcinoma in situ ya es maligno</b> aunque todavía no invada. La diapositiva los asocia sobre todo a los tipos de <b>alto riesgo</b> (16, 18, 31, 33), que no son los típicos del condiloma; la asociación no es absoluta y la diapositiva <b>no gradúa</b> la displasia. ③ <b>Invasión</b>: el carcinoma <b>invasor</b> atraviesa la membrana basal; en el condiloma la <b>membrana basal está intacta</b> y no hay invasión.'),
    ('Cómo no confundirlo', 'El <b>carcinoma escamoso de piel</b> tiene <b>queratinocitos atípicos en nidos</b> con <b>perlas de queratina</b> que <b>invaden</b> la dermis. El condiloma también es escamoso y queratinizado, pero conserva la <b>membrana basal intacta</b> (no invade).'),
 ])
 + '<div class="ap2p-nc"><b>⚠️ Fuente:</b> el texto de la diapositiva «Condiloma acuminado» trae la línea «acantosis: engrosamiento de la <b>dermis</b>», pero su propia descripción de la lámina dice «hiperplasia del epitelio escamoso demostrando el <b>engrosamiento epitelial</b>, acantosis». Aquí se enseña lo segundo (engrosamiento del <b>epitelio</b>); la línea con «dermis» queda <b>pendiente de confirmar</b> con la cátedra.</div>\n'
 + '<div class="ap2p-nc"><b>⚠️ Terminología pendiente:</b> la diapositiva <b>no</b> habla de «lesión intraepitelial de bajo o alto grado» ni gradúa la displasia, y el documento del semestre describe la lámina con coilocitosis y «sin atipias» (aquí se enseña lo que dice la diapositiva: el coilocito es el cambio típico del VPH). La clasificación por grados <b>no se pudo contrastar</b> con un libro de texto: Robbins y Harsh Mohan del Drive son escaneos sin texto legible. Queda <b>pendiente de confirmar con la cátedra</b>; por eso no se pregunta.</div>\n')

Q22 = [
 _mc('Este campo de piel muestra un epitelio escamoso grueso que forma proyecciones en dedo, con queratina en la superficie y sin nidos en la dermis. ¿Qué diagnóstico describe la ficha?',
     ['Carcinoma escamoso de piel', 'Melanoma', 'Hemangioma cavernoso', 'Condiloma acuminado'], 'd',
     'Epitelio <b>engrosado</b> (acantosis) que forma <b>papilas</b> (papilomatosis) con <b>queratina</b> en la superficie y sin invasión: es el <b>condiloma acuminado</b>.',
     'a) también es escamoso, pero forma <b>nidos atípicos con perlas de queratina</b> que invaden. b) muestra pigmento marrón en la dermis. c) son canales vasculares.',
     img=('lam-final-condiloma-2.webp', 'Piel con papilas de epitelio escamoso grueso y queratina en la superficie.'), idlam=True),
 _mc('En la lámina de condiloma, ¿dónde se buscan los coilocitos y cómo se reconocen?',
     ['En la capa basal: células pequeñas con núcleo redondo y regular', 'En las capas superficiales: núcleo agrandado e irregular con halo claro', 'En la dermis: células con pigmento marrón alrededor del núcleo', 'En las capas superficiales: células sin núcleo, llenas de queratina'], 'b',
     'El <b>coilocito</b> es una célula de las <b>capas superficiales</b> del epitelio con núcleo <b>agrandado, irregular y oscuro</b> rodeado de un <b>halo claro</b>: el efecto citopático del VPH.',
     'a) describe células basales normales. c) el pigmento marrón en la dermis orienta a melanoma. d) son las escamas de la hiperqueratosis, no coilocitos.'),
 _mc('¿Qué tipos de VPH causan principalmente el condiloma acuminado?',
     ['6 y 11, de bajo riesgo oncogénico', '16 y 18, de alto riesgo oncogénico', '31 y 33, de alto riesgo oncogénico', '16 y 31, de alto riesgo oncogénico'], 'a',
     'El condiloma se debe sobre todo a los tipos <b>6 y 11</b>, de <b>bajo riesgo</b>, que habitualmente <b>no se integran</b> al ADN de la célula.',
     'b), c) y d) son tipos de <b>alto riesgo</b>: se asocian sobre todo a displasia y carcinoma in situ, no al condiloma típico.'),
 _mc('Un paciente tratado por condilomas anogenitales vuelve meses después con lesiones nuevas en la misma zona. ¿Qué explicación da la diapositiva?',
     ['La lesión se transformó en un carcinoma invasor', 'El tratamiento dejó una cicatriz que imita la lesión', 'Una reacción alérgica al tratamiento tópico', 'La persistencia del VPH en el epitelio'], 'd',
     'El condiloma <b>puede recurrir</b> después del tratamiento porque el <b>VPH persiste</b>; por eso también se evalúa clínicamente a la pareja.',
     'a) el condiloma rara vez progresa a cáncer (la diapositiva lo limita a la coinfección por tipos de alto riesgo), y una recurrencia no lo indica. b) y c) no explican lesiones verrugosas nuevas.', caso=True),
 _mc('En las fichas del bloque, ¿qué separa al condiloma acuminado del carcinoma escamoso de piel?',
     ['El carcinoma invade la dermis; el condiloma respeta la membrana basal', 'Solo el condiloma produce queratina; el carcinoma no la forma', 'Solo el carcinoma muestra coilocitos en las capas superficiales', 'El condiloma invade la dermis y el carcinoma respeta la membrana basal'], 'a',
     'Los dos son <b>escamosos</b> y producen queratina; la diferencia está en la <b>invasión</b>: el carcinoma escamoso <b>invasor</b> forma nidos atípicos que atraviesan la membrana basal; el condiloma la conserva <b>intacta</b>.',
     'b) los dos producen queratina. c) los coilocitos son la huella del VPH, típicos del condiloma: no son exclusivos del carcinoma. d) es al revés: el carcinoma invade y el condiloma respeta la membrana basal.'),
 _vf('En el condiloma acuminado, el VPH infecta directamente las células superficiales del epitelio, sin necesidad de microlesiones.', False,
    '<b>Falso.</b> El VPH entra por <b>microlesiones</b> e infecta las <b>células basales</b>; los <b>coilocitos</b> se ven después en las capas <b>superficiales</b>, donde el efecto citopático ya es visible.'),
 _mc('En la microscopía del condiloma aparecen células superficiales con núcleo agrandado e irregular y un halo claro alrededor. ¿Cómo las describe la diapositiva?',
     ['Invasión de la dermis por queratinocitos atípicos', 'Coilocitos: cambio citopático típico del VPH', 'Perlas de queratina de un carcinoma escamoso', 'Células basales normales con núcleo redondo'], 'b',
     'La diapositiva las llama <b>coilocitos</b> y las define como el <b>cambio citopático típico del VPH</b>; en el condiloma se acompañan de <b>membrana basal intacta</b>.',
     'a) la invasión se juzga por el paso de la membrana basal, que en el condiloma está intacta. c) las perlas de queratina en nidos que invaden son del carcinoma escamoso. d) las células basales son las que infecta el VPH, pero no muestran halo.'),
 _vf('El condiloma acuminado puede aparecer en el cuello uterino, además de la vulva, el periné y la región perianal.', True,
     '<b>Verdadero.</b> La diapositiva lo ubica en <b>vulva, periné, región perianal, pene, uretra distal y cuello uterino</b>.'),
 _mc('Además de tratar la lesión (escisión, crioterapia, electrocoagulación o tópicos), ¿qué otras medidas menciona la diapositiva para el condiloma acuminado?',
     ['Antibióticos orales prolongados y reposo', 'Radioterapia local y quimioterapia sistémica', 'Evaluación clínica de la pareja y vacuna contra el VPH', 'Vacuna contra la hepatitis B y tratamiento de todos los contactos sin examinarlos'], 'c',
     'La diapositiva incluye el <b>control y tratamiento de la pareja</b> y la <b>vacuna contra el VPH</b>; el control se entiende como <b>evaluación clínica</b> (se trata a quien tiene lesiones), porque el virus persiste y se transmite por contacto sexual.',
     'a) es una infección viral: los antibióticos no la tratan. b) son tratamientos de cáncer; el condiloma es benigno. d) la vacuna que se menciona es la del VPH, no la de la hepatitis B, y no se trata a todos los contactos sin evaluarlos.'),
]
F22 = [
 _fc('¿Qué diagnóstico describe la ficha de este campo?', 'Epitelio escamoso <b>engrosado en papilas</b> con queratina y membrana basal intacta: <b>condiloma acuminado</b>.', ('lam-final-condiloma-2.webp', 'Papilas de epitelio escamoso grueso con queratina')),
 _fc('Condiloma · qué es', 'Lesión <b>verrugosa benigna</b> del epitelio escamoso <b>anogenital</b> por <b>VPH 6 y 11</b> (bajo riesgo); transmisión sexual.'),
 _fc('Dónde aparece', 'Vulva, periné, región perianal, pene, uretra distal, <b>cuello uterino</b>; único o múltiple.'),
 _fc('Microscopía', 'Hiperplasia escamosa · <b>acantosis</b> · <b>papilomatosis</b> · <b>hiperqueratosis</b> · <b>coilocitos</b> · <b>membrana basal intacta</b>.'),
 _fc('Coilocito', 'Célula escamosa superficial con núcleo <b>agrandado e irregular</b> y <b>halo perinuclear claro</b>: <b>cambio citopático típico del VPH</b>. Displasia o carcinoma in situ (lesiones intraepiteliales): se asocian sobre todo a tipos de alto riesgo, no al condiloma típico.'),
 _fc('Bajo vs. alto riesgo', '<b>6 y 11</b>: condiloma, no suelen integrarse al ADN · <b>16, 18, 31, 33</b>: se asocian sobre todo a displasia y carcinoma in situ (no es absoluto).'),
 _fc('Pronóstico y prevención', 'Benigno, <b>recurre</b> por persistencia del VPH; rara vez progresa a cáncer (coinfección de alto riesgo) · <b>vacuna</b> contra el VPH.'),
 _fc('⚠️ Error frecuente · Bloque 22', 'Queratina <b>no</b> es cáncer: el condiloma la tiene, pero con la membrana basal <b>intacta</b> (lo benigno no invade); los coilocitos son el cambio típico del VPH.'),
]

# ------------------------------------------------------------------ 17 · B4: pronóstico y anaplasia (diapositiva «15 - Nefroblastoma…pdf»)
ENS17 = ('<div class="rmc-postit" id="ap2pb17-pronostico"><h4><span>🎯</span>Pronóstico: histología favorable o desfavorable</h4>\n'
 '<p>En el nefroblastoma, lo que más pesa en el pronóstico desde la anatomía patológica es la <b>anaplasia</b>: <b>núcleos gigantes con atipia extrema</b> y <b>mitosis tripolares o multipolares</b>. '
 'Con anaplasia, la histología es <b>desfavorable</b>; en el caso de arriba no hay anaplasia («histología favorable»). En la pregunta de la diapositiva, el <b>factor pronóstico adverso más importante</b> es la anaplasia <b>difusa</b>. '
 'Estos tumores suelen tener mutaciones de <b>TP53</b> y responden peor a la quimioterapia.</p>\n'
 '<p>No confundas la anaplasia con otros hallazgos del tumor: en esa misma pregunta de la diapositiva, la diferenciación del estroma hacia músculo esquelético y el predominio de túbulos maduros sobre el blastema son las <b>opciones incorrectas</b>; la diapositiva no dice más sobre su valor pronóstico. Y recordá el gen principal: <b>WT1</b>, en el cromosoma <b>11p13</b>.</p>\n</div>\n')


# ------------------------------------------------------------------ REFUERZO · boca (Clase 1) e hígado (Clase 7) — 03/12/2026
ENS_R01 = ('<div class="rmc-postit" id="ap2pb01-leuco-eritro-teoria"><h4><span>📚</span>Leucoplasia y eritroplasia · lo que enseña la diapositiva de la cátedra</h4>\n'
 '<p>Son las dos <b>lesiones precancerosas</b> de la cavidad oral (Clase 1 · «Patologías de la cavidad oral»). Se ven sobre todo en <b>hombres adultos</b> (40–70 años) y el <b>tabaquismo</b> es el factor de riesgo más frecuente. '
 'La pregunta que las separa es una sola: <b>¿qué tan probable es que haya displasia?</b></p>\n</div>\n'
 + _tab('⚪🔴 Leucoplasia vs. eritroplasia', [
    ('Leucoplasia', 'Placa o zona parcheada <b>blanquecina</b> que <b>no se desprende por raspado</b> y no se puede clasificar como ninguna otra enfermedad. Solo entre el <b>5 y el 25 %</b> son <b>displásicas</b> y tienen riesgo de progresar a carcinoma epidermoide; por eso se tratan como <b>sospechosas de malignidad hasta que la biopsia lo descarte o lo confirme</b>: <b>sospecha no es diagnóstico</b>, la leucoplasia en sí es un hallazgo clínico y no un cáncer. En la biopsia va desde hiperqueratosis con acantosis ordenada hasta displasia grave con focos de carcinoma in situ.'),
    ('Eritroplasia', 'Lesión <b>roja, aterciopelada</b>, a veces erosionada, plana o algo deprimida respecto de la mucosa vecina. Tiene un riesgo <b>mayor</b> de transformación maligna: alrededor del <b>90 %</b> muestra <b>displasia grave, carcinoma in situ o carcinoma mínimamente invasivo</b>.'),
    ('Cómo se comparan', 'En la <b>blanca</b>, la mayoría no tiene displasia, pero no se sabe cuál sí sin biopsia; en la <b>roja</b>, casi todas tienen displasia grave o algo peor. Por eso la lesión roja es una bandera roja: obliga a biopsiar.'),
    ('Con el carcinoma', 'El carcinoma epidermoide puede aparecer <b>superpuesto</b> a una leucoplasia o a una eritroplasia y nace de lesiones <b>displásicas</b> precursoras.'),
 ]))
Q_R01 = [
 _mc('Una placa blanca de la mucosa oral no se desprende al raspado y no corresponde a ninguna otra enfermedad definida. ¿Qué proporción es displásica y puede progresar a carcinoma epidermoide, según la diapositiva?',
     ['Casi todas (alrededor del 90 %)', 'Menos del 1 %: es una lesión reactiva sin riesgo', 'Entre el 5 y el 25 %', 'Todas, por definición, son carcinoma in situ'], 'c',
     'En la leucoplasia, solo entre el <b>5 y el 25 %</b> son <b>displásicas</b>; como no se sabe cuál lo es sin biopsia, se tratan como <b>sospechosas de malignidad</b> hasta que la biopsia lo descarte o lo confirme (sospecha no es diagnóstico).',
     'a) ese 90 % es el de la <b>eritroplasia</b>. b) no es una lesión sin riesgo: una parte es displásica. d) la leucoplasia es un término clínico; la biopsia puede mostrar desde hiperqueratosis simple hasta displasia grave.'),
 _mc('Un fumador de 58 años tiene en el suelo de la boca una lesión roja, aterciopelada y algo deprimida respecto de la mucosa vecina. ¿Qué es más probable que muestre la biopsia?',
     ['Hiperqueratosis simple con epitelio ordenado', 'Displasia grave, carcinoma in situ o carcinoma mínimamente invasivo', 'Una pseudomembrana de Candida que se desprende con facilidad', 'Vesículas con inclusiones virales intranucleares'], 'b',
     'Es una <b>eritroplasia</b>: alrededor del <b>90 %</b> revela <b>displasia grave, carcinoma in situ o carcinoma mínimamente invasivo</b>. Es la lesión precancerosa oral de <b>mayor riesgo</b>.',
     'a) es lo que se espera en una leucoplasia sin displasia, no en una lesión roja. c) el muguet es una placa cremosa que se desprende y deja una base eritematosa. d) las inclusiones virales intranucleares son del herpes simple.', caso=True),
]
F_R01 = [
 _fc('Leucoplasia', 'Placa <b>blanca</b> que <b>no se raspa</b> y no es otra enfermedad. <b>5–25 %</b> son displásicas; sospechosa de malignidad hasta la biopsia (sospecha ≠ diagnóstico).'),
 _fc('Eritroplasia', 'Lesión <b>roja aterciopelada</b>, algo deprimida. <b>~90 %</b>: displasia grave, carcinoma in situ o carcinoma mínimamente invasivo. Riesgo <b>mayor</b> que la leucoplasia.'),
]

ENS_R09 = ('<div class="rmc-postit" id="ap2pb09-clase7-teoria"><h4><span>📚</span>Nódulos y tumores del hígado · lo que confirma la diapositiva de la cátedra</h4>\n'
 '<p>La Clase 7 de la cátedra («Nódulos y tumores hepáticos») confirma y precisa lo que el mapa de arriba tomó del apunte. <b>Cuando el apunte y la diapositiva difieren, vale la diapositiva.</b> Ordená todo con tres grupos: <b>hiperplasias nodulares</b> (focal y regenerativa: sin riesgo de cáncer), <b>neoplasias benignas</b> (hemangioma y adenoma) y <b>neoplasias malignas</b> (carcinoma hepatocelular, colangiocarcinoma y metástasis).</p>\n</div>\n'
 + _tab('🫀 Datos de la diapositiva · hígado', [
    ('Adenoma hepático', 'Nace de los <b>hepatocitos</b>. Se asocia a <b>anticonceptivos orales</b> (sobre todo los ricos en estrógenos y de uso prolongado) y a <b>esteroides anabolizantes</b>. La mayoría mide <b>más de 10 cm</b> y es solitaria. Puede <b>romperse</b> y producir <b>hemorragia intraabdominal</b>.'),
    ('Tres subtipos', '<b>HNF1α inactivado</b>: mujeres, anticonceptivos orales. <b>β-catenina activada</b>: <b>alto riesgo</b> de malignidad; mujeres y hombres (anticonceptivos y anabolizantes). <b>Inflamatorio</b>: mujeres y hombres, asociado a esteatosis no alcohólica; <b>bajo riesgo</b>. La diapositiva no precisa el riesgo del subtipo HNF1α.'),
    ('Hiperplasia nodular focal', 'Adultos jóvenes o de mediana edad, hígado normal. <b>Cicatriz estrellada central</b> con arterias anómalas. <b>No hay riesgo de transformación maligna</b>; actividad mitótica muy rara.'),
    ('Hiperplasia nodular regenerativa', 'El hígado entero se transforma en nódulos, parecido a la cirrosis micronodular pero <b>sin fibrosis</b>. Puede llevar a <b>hipertensión portal</b>; se asocia a VIH y a enfermedades reumatológicas (LES).'),
    ('Carcinoma hepatocelular', 'Predomina en <b>hombres mayores de 60 años</b> y suele asociarse a cirrosis, pero la diapositiva aclara que <b>la cirrosis no es una lesión premaligna</b>: las precursoras son el <b>adenoma</b> con β-catenina activada, la <b>displasia celular</b> y los <b>nódulos displásicos</b> (los de alto grado son probablemente los precursores más importantes en la hepatitis vírica y la hepatopatía alcohólica). Mutaciones más frecuentes: <b>β-catenina activada (40 %)</b> e <b>inactivación de p53 (60 %)</b>; en las lesiones premalignas no se encuentran. La <b>alfafetoproteína</b> se eleva <b>hasta en el 50 %</b> de los avanzados.'),
    ('Colangiocarcinoma', 'Segundo tumor primario más frecuente del hígado. <b>Perihiliar (Klatskin)</b>: <b>50–60 %</b>. <b>Distal</b>, en el colédoco: <b>20–30 %</b>. <b>Intrahepático</b>: <b>10 %</b>. Lesión precursora: <b>BilIN 1–3</b> (la 3 es la de mayor riesgo). Adenocarcinoma con <b>desmoplasia</b> y con invasión linfovascular y perineural.'),
    ('Metástasis', 'Mucho más frecuentes que los tumores primarios (colon, mama, pulmón, páncreas), <b>múltiples</b>; las grandes tienen <b>necrosis central</b> y aspecto <b>umbilicado</b>. La obstrucción biliar parcial eleva la <b>fosfatasa alcalina</b>, pero <b>no suele haber hiperbilirrubinemia</b> y las transaminasas no suelen estar muy elevadas.'),
 ]))
Q_R09 = [
 _mc('Un hombre de 35 años que usa esteroides anabolizantes tiene una masa hepática solitaria de 12 cm, bien delimitada, sin tríadas portales ni venas centrales. Sufre un dolor abdominal brusco por rotura de la masa. ¿Qué diagnóstico y qué complicación encajan?',
     ['Hiperplasia nodular focal; cicatriz central sangrante', 'Hemangioma cavernoso; confusión con una metástasis', 'Colangiocarcinoma; obstrucción biliar completa', 'Adenoma hepático; hemorragia intraabdominal'], 'd',
     'Un tumor de <b>hepatocitos</b> sin tríadas, grande (la mayoría supera los 10 cm), ligado a <b>anabolizantes</b>, es un <b>adenoma hepático</b>; su rotura produce <b>hemorragia intraabdominal</b>.',
     'a) la hiperplasia nodular focal tiene una cicatriz estrellada central, no un tumor sin tríadas ligado a anabolizantes. b) el hemangioma es de vasos y su problema clínico es que se confunde con metástasis. c) el colangiocarcinoma nace del conducto biliar.', caso=True),
 _mc('¿Qué subtipo de adenoma hepático tiene alto riesgo de transformación maligna?',
     ['Con β-catenina activada', 'Con HNF1α inactivado', 'Inflamatorio, asociado a esteatosis no alcohólica', 'Ninguno: todos son benignos sin riesgo'], 'a',
     'El subtipo con <b>activación de β-catenina</b> es el de <b>alto riesgo</b> de malignidad; puede aparecer en hombres y mujeres, con anticonceptivos o con anabolizantes.',
     'b) la diapositiva no le asigna el alto riesgo. c) el inflamatorio tiene <b>bajo riesgo</b>. d) los adenomas tienen un riesgo relativo según el subtipo.'),
 _mc('Un adulto joven tiene una masa hepática única, bien delimitada y mal encapsulada, en un hígado por lo demás normal. Al corte muestra una cicatriz estrellada central de la que salen tabiques fibrosos. ¿Cuál es el diagnóstico y su riesgo de cáncer?',
     ['Adenoma hepático; riesgo según el subtipo', 'Hemangioma cavernoso; sin riesgo, pero se confunde con metástasis', 'Hiperplasia nodular focal; sin riesgo de transformación maligna', 'Carcinoma hepatocelular fibrolamelar; riesgo alto'], 'c',
     'La <b>cicatriz estrellada central</b> con arterias anómalas define la <b>hiperplasia nodular focal</b>: <b>no hay riesgo de transformación maligna</b>.',
     'a) el adenoma no tiene cicatriz central ni tríadas. b) el hemangioma es rojo-azulado y esponjoso. d) el carcinoma no se describe así y el cuadro es de una lesión benigna.', caso=True),
 _mc('En un paciente con VIH, el hígado muestra nódulos en todo el órgano, con hepatocitos tumefactos rodeados de hepatocitos atróficos y sin fibrosis. Tiene signos de hipertensión portal. ¿Qué diagnóstico encaja?',
     ['Cirrosis micronodular', 'Hiperplasia nodular regenerativa', 'Hiperplasia nodular focal', 'Adenoma hepático inflamatorio'], 'b',
     'La <b>hiperplasia nodular regenerativa</b> transforma todo el hígado en nódulos, parecido a la cirrosis micronodular pero <b>sin fibrosis</b>; puede causar <b>hipertensión portal</b> y se asocia a VIH y a LES.',
     'a) la cirrosis tiene bandas de fibrosis alrededor de los nódulos. c) la hiperplasia nodular focal es una masa localizada. d) el adenoma es una masa y no transforma el hígado entero.', caso=True),
 _mc('¿Cuál es la localización más frecuente del colangiocarcinoma, según la diapositiva?',
     ['Intrahepática, dentro del parénquima', 'Distal, en el colédoco', 'En la vesícula biliar', 'Perihiliar, tumor de Klatskin'], 'd',
     'Entre el <b>50 y el 60 %</b> son <b>perihiliares</b> (tumor de <b>Klatskin</b>), en la unión de los conductos hepáticos derecho e izquierdo.',
     'a) los intrahepáticos son cerca del 10 %. b) los distales, del colédoco, son el 20–30 %. c) la vesícula no es una de las localizaciones que da la diapositiva.'),
 _vf('La alfafetoproteína está elevada en todos los carcinomas hepatocelulares.', False,
     '<b>Falso.</b> La alfafetoproteína es un biomarcador que se encuentra <b>hasta en el 50 %</b> de los carcinomas hepatocelulares <b>avanzados</b>; un valor normal no descarta el tumor.'),
]
F_R09 = [
 _fc('Adenoma hepático', 'Tumor de <b>hepatocitos</b> sin tríadas, > 10 cm, ligado a <b>anticonceptivos y anabolizantes</b>. Se rompe: <b>hemorragia intraabdominal</b>. Subtipo de <b>β-catenina</b> = alto riesgo.'),
 _fc('Hiperplasia nodular focal', '<b>Cicatriz estrellada central</b> con arterias anómalas; <b>sin riesgo</b> de malignización.'),
 _fc('Hiperplasia nodular regenerativa', 'Todo el hígado en nódulos <b>sin fibrosis</b>; puede dar hipertensión portal (VIH, LES).'),
 _fc('Colangiocarcinoma', 'Klatskin (perihiliar) <b>50–60 %</b> · distal <b>20–30 %</b> · intrahepático <b>10 %</b>. Precursor: BilIN 1–3. Mucha desmoplasia.'),
]
BLOQUES_R = (('ap2pb01', 1, 'Boca · leucoplasia y eritroplasia', 'Bloque 01 · Leucoplasia y eritroplasia', ENS_R01, Q_R01, F_R01, 'Leucoplasia y eritroplasia'),
             ('ap2pb09', 9, 'Hígado · nódulos y tumores', 'Bloque 09 · Nódulos y tumores del hígado', ENS_R09, Q_R09, F_R09, 'Hígado · nódulos y tumores'))

HIGADO_EDITS = [
    ('Más en <b>hombres adultos mayores</b> (dato del apunte; sin cifra confirmada)', 'Más en <b>hombres mayores de 60 años</b> (diapositiva de la cátedra)'),
    ('(el apunte da un porcentaje que <b>no se pudo confirmar</b>: no se usa; puede ser normal en un CHC)', '(la diapositiva da <b>hasta el 50 %</b> de los avanzados; puede ser normal en un CHC)'),
    ('Activación de β-catenina e inactivación de p53 (el apunte da porcentajes que <b>no se pudieron confirmar</b>: no se usan)', 'Activación de β-catenina (<b>40 %</b>) e inactivación de p53 (<b>60 %</b>), las dos más frecuentes según la diapositiva'),
    ('(las proporciones que da el apunte <b>no se pudieron confirmar</b>: no se usan)', '(la diapositiva da <b>50–60 %</b> perihiliares, <b>20–30 %</b> distales y <b>10 %</b> intrahepáticos)'),
    ('<div class="ap2p-nc"><b>⚠️ Divergencias y puntos sin confirmar:</b> (1) el apunte dice que la rotura del adenoma produce una hemorragia intraabdominal «que genera una peritonitis»; aquí se enseña la complicación como <b>hemorragia dentro del peritoneo (hemoperitoneo)</b>, que es lo que el apunte describe primero, y la «peritonitis» (irritación del peritoneo por la sangre) queda <b>pendiente</b> de confirmar con la cátedra. '
     '(2) El apunte da tamaño «&gt; 10 cm» para la mayoría de los adenomas: <b>sin confirmar</b>, no se usa como cifra. (3) Los porcentajes de mutación, de alfafetoproteína, de edad (HNF, CHC) y de localización del colangiocarcinoma son del apunte: <b>sin confirmar</b>, <b>no se incluyen</b> en el texto. '
     '(4) Donde el apunte escribe «VCJ» se leyó <b>vena cava inferior</b>. (5) Estas lesiones <b>no tienen lámina</b> en los documentos del semestre: no hay foto identificada y no se inventó ninguna.</div>',
     '<div class="ap2p-nc"><b>⚠️ Divergencias y puntos sin confirmar (actualizado con la diapositiva de la Clase 7):</b> (1) el apunte dice que la rotura del adenoma produce una hemorragia intraabdominal «que genera una peritonitis»; la <b>diapositiva dice solo «hemorragia intraabdominal»</b>, así que se enseña <b>hemoperitoneo</b> y la «peritonitis» queda como dato del apunte <b>sin respaldo</b> en la cátedra. '
     '(2) El tamaño «&gt; 10 cm» del adenoma, los porcentajes de mutación (β-catenina 40 %, p53 60 %), de alfafetoproteína (hasta 50 % de los avanzados), la edad del CHC (hombres &gt; 60 años) y las proporciones del colangiocarcinoma (50–60 / 20–30 / 10 %) <b>quedaron confirmados</b> por la diapositiva; ver el cuadro al final del bloque. '
     '(3) Donde el apunte escribe «VCJ» se leyó <b>vena cava inferior</b> y la diapositiva dice «VCI». (4) El «más en mujeres» de la hiperplasia nodular focal y el riesgo «bajo» del adenoma HNF1α son del apunte: la diapositiva <b>no</b> los precisa. (5) Estas lesiones <b>no tienen lámina</b> en los documentos del semestre: no hay foto identificada y no se inventó ninguna.</div>'),
]
BANCO_FIN2 = None   # se arma en fechamento()


def _pendiente(txt):
    return f'<div class="rmc-note"><b>🧭 Qué falta de los próximos materiales:</b> {txt}</div>'


ESTADO_V = ESTADO
ESTADO_19 = ('<p>Este bloque nace <b>de las láminas</b>: el documento del semestre trae, para cada una, <b>órgano, proceso, descripción y diagnóstico</b>. '
             'Para la <b>tiroiditis de Hashimoto</b> ya llegó la <b>diapositiva teórica</b> de la cátedra: su contenido está en el recuadro de abajo y en las preguntas del final. '
             'Para el <b>bocio</b> y el <b>adenoma folicular</b> todavía no hay diapositivas, así que de ellos solo se enseña la ficha.</p>')
ESTADO_20 = ('<p>Este bloque nace <b>de las láminas</b>: el documento del semestre trae, para cada una, <b>órgano, proceso, descripción y diagnóstico</b>. '
             'Para el <b>carcinoma papilar</b> ya llegó la <b>diapositiva teórica</b> de la cátedra: su contenido está en el recuadro de abajo y en las preguntas del final. '
             'Para el <b>carcinoma medular</b> todavía no hay diapositiva, así que de él solo se enseña la ficha.</p>')
ESTADO_22 = ('<p>Este bloque nace <b>de las láminas</b>: el documento del semestre trae, para cada una, <b>órgano, proceso, descripción y diagnóstico</b>. '
             'Para el <b>condiloma acuminado</b> ya llegó la <b>diapositiva teórica</b> de la cátedra: su contenido está en el recuadro de abajo y en las preguntas del final. '
             'Para las otras cinco láminas todavía no hay diapositivas, así que de ellas solo se enseña la ficha.</p>')
PEND_V = {
 'ap2pb19': ('causas, genes, clínica y tratamiento de bocio, Hashimoto y adenoma folicular; criterios para separar adenoma de carcinoma; <b>fotos</b> del bocio y del adenoma folicular.',
             'teoría del <b>bocio</b> y del <b>adenoma folicular</b> (causas, clínica, criterios para separar adenoma de carcinoma) y la clínica y el tratamiento de Hashimoto, que la diapositiva no trae. La <b>teoría de Hashimoto</b> ya está en el bloque.'),
 'ap2pb20': ('origen celular, genes (p. ej. los que asocia el material), clínica, pronóstico y tratamiento; <b>otros</b> cánceres de tiroides si la cátedra los incluye; <b>foto</b> del carcinoma medular; confirmación de la frase sobre la «membrana».',
             'teoría del <b>carcinoma medular</b> (origen celular, genes, clínica); genes, pronóstico y tratamiento del papilar, que la diapositiva no trae; <b>otros</b> cánceres de tiroides si la cátedra los incluye; <b>foto</b> del carcinoma medular. La frase sobre la «membrana» ya quedó aclarada: es la membrana <b>nuclear</b>.'),
 'ap2pb22': ('teoría de piel y partes blandas (clasificación de los tumores cutáneos, VPH, factores de riesgo, clínica, tratamiento); <b>fotos</b> de ca. escamoso de piel, melanoma, lipoma, hemangioma y liposarcoma; la <b>descripción del liposarcoma</b>; la confirmación de la ficha del melanoma.',
             'teoría de las otras cinco láminas (carcinoma escamoso de piel, melanoma, lipoma, hemangioma, liposarcoma); <b>fotos</b> de esas cinco láminas; la <b>descripción del liposarcoma</b>; la confirmación de la ficha del melanoma. La <b>teoría del condiloma</b> ya está en el bloque.'),
}
NOTA20_V = '<div class="ap2p-nc"><b>⚠️ Fuente:</b> el documento escribe «plegamiento de la <b>membrana celular</b>»; hay que confirmar con el material teórico si se refiere a la membrana nuclear. En la foto los núcleos <b>no</b> se resuelven (ni el vidrio esmerilado ni los psamomas).</div>'
NOTA20_N = '<div class="ap2p-nc"><b>⚠️ Fuente:</b> el documento escribe «plegamiento de la <b>membrana celular</b>»; la <b>diapositiva de la cátedra</b> aclara que es la <b>membrana nuclear</b>, que se pliega sobre sí misma. En la foto los núcleos <b>no</b> se resuelven (ni el vidrio esmerilado ni los psamomas).</div>'

BLOQUES_F = (('ap2pb19', 19, 'Tiroides · enfermedades', 'Bloque 19 · Tiroiditis de Hashimoto', ENS19, Q19, F19, ESTADO_19, 'Hashimoto'),
             ('ap2pb20', 20, 'Tiroides · cánceres', 'Bloque 20 · Carcinoma papilar de tiroides', ENS20, Q20, F20, ESTADO_20, 'Carcinoma papilar'),
             ('ap2pb22', 22, 'Piel y partes blandas', 'Bloque 22 · Condiloma acuminado', ENS22, Q22, F22, ESTADO_22, 'Condiloma acuminado'))


def _cuenta(qs):
    caso = sum(1 for q in qs if 'ap2p-idlam' in q or 'ap2p-caso' in q); vf = sum(1 for q in qs if 'tf-buttons' in q)
    return caso, vf, len(qs) - caso - vf


# CORRECCIÓN 04/12 · bloque 01: «carcinoma» ≠ solo invasor (el carcinoma in situ es maligno e intraepitelial; la diapositiva de la Clase 1 cita displasia grave con focos de carcinoma in situ en la leucoplasia y CIS en la eritroplasia). (viejo, nuevo, ocurrencias)
B01_FIX = [
    ('<b>Sin invasión no es carcinoma.</b>', '<b>Sin invasión no es carcinoma invasor</b> (puede haber displasia o carcinoma in situ).', 4),
    ('<p>La invasión es el único criterio que hace el diagnóstico. La queratina sólo gradúa.</p>', '<p>La invasión es lo que hace el diagnóstico de carcinoma <b>invasor</b> (displasia y carcinoma in situ son intraepiteliales). La queratina sólo gradúa.</p>', 1),
    ('Sin ella, lo anterior sería una leucoplasia.', 'Sin ella, lo anterior sería una lesión intraepitelial (leucoplasia, displasia o, como mucho, carcinoma in situ).', 1),
    ('Hiperqueratosis + acantosis <em>sin</em> nidos en el estroma = leucoplasia, no carcinoma.', 'Hiperqueratosis + acantosis <em>sin</em> nidos en el estroma = leucoplasia, no carcinoma invasor.', 1),
    ('· sin <b>invasión</b> es leucoplasia ·', '· sin <b>invasión</b> no hay carcinoma invasor (leucoplasia, displasia o in situ) ·', 3),
    ('El carcinoma exige <b>células atípicas invadiendo el estroma</b> por debajo de la membrana basal.', 'El carcinoma <b>invasor</b> se reconoce por <b>células atípicas que invaden el estroma</b> más allá de la membrana basal; si la atipia no invade, es displasia o, a lo sumo, carcinoma in situ (maligno pero intraepitelial). Ni la hiperqueratosis ni la acantosis bastan para ninguno de los tres.', 2),
]


def aplica_b01(t, estricto=True):
    for v, n, k in B01_FIX:
        assert (not estricto) or t.count(v) in (1, k), (v[:60], t.count(v), k)  # 1 = build sin glosario
        t = t.replace(v, n)
    return t


def fechamento(t):
    """Passo puro: recebe o HTML de construir.build() e devolve o HTML com o fechamento de 03/12/2026."""
    MARCA_F = '<!-- ap2p-fechamento:03-12 -->'
    assert MARCA_F not in t, 'fechamento ya aplicado'
    # 1) bloques 19, 20 y 22: estado, enseñanza de la diapositiva, preguntas y tarjetas, «qué falta»
    for sid, n, _, deck, ens, qs, fcs, est, nom in BLOQUES_F:
        a, b = _sec(t, sid); s = t[a:b]
        s = _troca(s, ESTADO_V, est)
        viejo, nuevo = PEND_V[sid]
        quiz = f'<div class="quiz-section">\n<h3>❓ Preguntas · Bloque {n:02d}</h3>\n\n' + ''.join(qs) + '</div>\n\n'
        mazo = f'<h3>🎴 Flashcards · {nom}</h3>\n<div class="fc-grid" data-deck-title="{nom}">\n' + ''.join(fcs) + '</div>\n\n'
        # APÉNDICE (#827): el «qué falta» se edita en el lugar; la enseñanza, las preguntas y el mazo van al FINAL de la sección
        s = _troca(s, _pendiente(viejo), _pendiente(nuevo))
        assert s.endswith('</section>')
        s = s[:-len('</section>')] + ens + quiz + mazo + '</section>'
        if sid == 'ap2pb20': s = _troca(s, NOTA20_V, NOTA20_N)
        t = t[:a] + s + t[b:]
    # 1-ter) REFUERZO · boca (leucoplasia/eritroplasia) e hígado (diapositiva de la Clase 7): enseñanza, preguntas y mazo AL FINAL de la sección; ediciones EN EL LUGAR solo donde un dato quedó superado
    for sid, n, _, deck, ens, qs, fcs, nom in BLOQUES_R:
        a, b = _sec(t, sid); s = t[a:b]
        assert s.endswith('</section>')
        quiz = f'<div class="quiz-section">\n<h3>❓ Preguntas · Bloque {n:02d} · refuerzo</h3>\n\n' + ''.join(qs) + '</div>\n\n'
        mazo = f'<h3>🎴 Flashcards · {nom}</h3>\n<div class="fc-grid" data-deck-title="{nom}">\n' + ''.join(fcs) + '</div>\n\n'
        if sid == 'ap2pb09':
            for viejo, nuevo in HIGADO_EDITS: s = _troca(s, viejo, nuevo)
        s = s[:-len('</section>')] + ens + quiz + mazo + '</section>'
        t = t[:a] + s + t[b:]
    # 1-bis) bloque 18 · laboratorio del slide 16 (leído completo: creatinina, BUN, TFGe, proteinuria, PA); edición EN EL LUGAR de una celda (no cambia índices)
    a, b = _sec(t, 'ap2pb18'); s = t[a:b]
    s = _troca(s, 'Los valores de laboratorio que trae el slide <b>no se pudieron confirmar</b> y no se reproducen aquí; <b>no se rotula «terminal»</b> a partir de valores aislados: el estadio exige tendencia en el tiempo y contexto clínico (pendiente de confirmar con la cátedra)',
               'Laboratorio del slide: <b>creatinina 5,8 mg/dL</b>, <b>BUN 68 mg/dL</b>, <b>TFGe 11 mL/min/1,73 m²</b> (el slide la rotula «enfermedad renal crónica avanzada / etapa terminal»), <b>proteinuria no nefrótica</b> (1,8 g/24 h), hematuria microscópica y cilindros granulosos y céreos, con riñones pequeños en ambos lados en la ecografía')
    t = t[:a] + s + t[b:]
    # 2) bloque 17 · B4 (pronóstico y anaplasia), después del caso
    a, b = _sec(t, 'ap2pb17'); s = t[a:b]
    assert s.endswith('</section>')
    s = s[:-len('</section>')] + ENS17 + '</section>'
    t = t[:a] + s + t[b:]
    # 3) banco general: sección nueva «Final · tiroides y piel» (copias SIN id, mismas preguntas), totales
    tot_q = sum(len(x[5]) for x in BLOQUES_F); tot_f = sum(len(x[6]) for x in BLOQUES_F)
    r_q = sum(len(x[5]) for x in BLOQUES_R); r_f = sum(len(x[6]) for x in BLOQUES_R)
    filas = ''
    c_tot = [0, 0, 0]
    for sid, n, _, deck, ens, qs, fcs, est, nom in BLOQUES_F:
        c, v, k = _cuenta(qs); c_tot = [c_tot[0] + c, c_tot[1] + v, c_tot[2] + k]
        filas += f'<tr><th>{deck}</th><td>{c}</td><td>{v}</td><td>{k}</td><td><b>{len(qs)}</b></td><td>{len(fcs)}</td></tr>\n'
    filas += f'<tr><th><b>TOTAL FINAL · TIROIDES Y PIEL</b></th><td><b>{c_tot[0]}</b></td><td><b>{c_tot[1]}</b></td><td><b>{c_tot[2]}</b></td><td><b>{tot_q}</b></td><td><b>{tot_f}</b></td></tr>\n'
    banco = (f'<h3 id="ap2pbanco-final2">Final · tiroides y piel</h3>\n<div class="rmc-scroll">\n<table>\n<thead><tr><th>Bloque</th><th>Caso o lámina</th><th>V/F</th><th>Conceptual</th><th>Total</th><th>Flashcards</th></tr></thead>\n<tbody>\n{filas}</tbody>\n</table>\n</div>\n'
             f'<div class="ap2p-ask"><span>{tot_q} preguntas de tiroides y piel</span><span class="g">{c_tot[0]} de caso o lámina</span><span class="t">{c_tot[1] + c_tot[2]} conceptuales y V/F</span><span>{tot_f} flashcards</span></div>\n'
             '<div class="rmc-note"><b>Sobre el origen de estas preguntas:</b> son preguntas de práctica elaboradas por Repasso Med sobre las <b>diapositivas de la cátedra</b> (tiroiditis de Hashimoto, carcinoma papilar de tiroides y condiloma acuminado), las fichas del semestre y las láminas del laminario Final. No son preguntas oficiales de la cátedra.</div>\n'
             '<div class="quiz-section">\n<h3>Final · tiroides y piel · preguntas por bloque</h3>\n'
             + ''.join(f'<h4>{deck}</h4>\n' + ''.join(qs) for sid, n, _, deck, ens, qs, fcs, est, nom in BLOQUES_F) + '</div>\n')
    a, b = _sec(t, 'ap2pbanco'); s = t[a:b]
    viejo = '<div class="ap2p-ask"><span>244 preguntas en el banco completo</span><span class="g">112 del Parcial 1 + 108 del Parcial 2 + 24 del Final</span><span class="t">308 flashcards (155 + 133 + 20)</span></div>'
    nuevo = (f'<div class="ap2p-ask"><span>{244 + tot_q + r_q} preguntas en el banco completo</span><span class="g">112 del Parcial 1 + 108 del Parcial 2 + {24 + tot_q} del Final + {r_q} de refuerzo</span>'
             f'<span class="t">{308 + tot_f + r_f} flashcards (155 + 133 + {20 + tot_f} + {r_f})</span></div>')
    s = _troca(s, viejo, nuevo, 2)
    assert s.endswith('</div>\n</section>')
    filas_r = ''.join(f'<tr><th>{deck}</th><td>{len(qs)}</td><td>{len(fcs)}</td></tr>\n' for sid, n, _, deck, ens, qs, fcs, nom in BLOQUES_R)
    banco += (f'<h3 id="ap2pbanco-refuerzo">Refuerzo · boca e hígado</h3>\n<div class="rmc-scroll">\n<table>\n<thead><tr><th>Bloque</th><th>Preguntas</th><th>Flashcards</th></tr></thead>\n<tbody>\n{filas_r}'
              f'<tr><th><b>TOTAL REFUERZO</b></th><td><b>{r_q}</b></td><td><b>{r_f}</b></td></tr>\n</tbody>\n</table>\n</div>\n'
              '<div class="rmc-note"><b>Sobre el origen de estas preguntas:</b> son preguntas de práctica elaboradas por Repasso Med sobre las <b>diapositivas de la cátedra</b> (Clase 1 · cavidad oral: leucoplasia y eritroplasia; Clase 7 · nódulos y tumores del hígado). No son preguntas oficiales de la cátedra.</div>\n'
              '<div class="quiz-section">\n<h3>Refuerzo · boca e hígado · preguntas por bloque</h3>\n'
              + ''.join(f'<h4>{deck}</h4>\n' + ''.join(qs) for sid, n, _, deck, ens, qs, fcs, nom in BLOQUES_R) + '</div>\n')
    s = s[:-len('</section>')] + banco + '</section>'
    t = t[:a] + s + t[b:]
    # 4) mazo: barajas de los bloques 19, 20 y 22 y las mismas tarjetas en la ruleta del Final
    a, b = _sec(t, 'ap2pmazo'); s = t[a:b]
    rul = '<h3>🎡 Ruleta de láminas · Final · barajada</h3>\n<p>Las dos láminas del Final (riñón), mezcladas. Tocá cualquier carta para empezar.</p>\n'
    decks = '<h3 id="ap2pmazo-final2">🗂️ Mazo general · Final · tiroides y piel</h3>\n' + ''.join(
        f'<h4>{deck}</h4>\n<div class="fc-grid" data-deck-title="{deck}">\n' + ''.join(fcs) + '</div>\n' for sid, n, _, deck, ens, qs, fcs, est, nom in BLOQUES_F)
    s = _troca(s, rul, '<h3>🎡 Ruleta de láminas · Final · barajada</h3>\n<p>Las dos láminas del Final (riñón), mezcladas. Tocá cualquier carta para empezar. Al final de la ruleta se agregaron las tarjetas de tiroides y de piel (bloques 19, 20 y 22).</p>\n')
    assert s.endswith('</div>\n</section>')
    decks_r = '<h3 id="ap2pmazo-refuerzo">🗂️ Mazo de refuerzo · boca e hígado</h3>\n' + ''.join(
        f'<h4>{deck}</h4>\n<div class="fc-grid" data-deck-title="{deck}">\n' + ''.join(fcs) + '</div>\n' for sid, n, _, deck, ens, qs, fcs, nom in BLOQUES_R)
    s = s[:-len('</div>\n</section>')] + ''.join(f for x in BLOQUES_F for f in x[6]) + '</div>\n' + decks + decks_r + '</section>'
    t = t[:a] + s + t[b:]
    # 5) cierre: fuente nueva y B3 (imagen de apoyo de pielonefritis comparada con la diapositiva 16)
    bib = '<li><b>Contenido de la cátedra de Anatomía Patológica II · Final.</b> Diapositivas actualizadas de nefroblastoma y de pielonefritis crónica (ficha, notas y una imagen de apoyo).</li>\n'
    t = _troca(t, bib, bib.replace('</li>', ' También las diapositivas de tiroiditis de Hashimoto, carcinoma papilar de tiroides y condiloma acuminado (ficha, teoría y notas), y las de la Clase 1 (leucoplasia y eritroplasia) y la Clase 7 (nódulos y tumores del hígado).</li>'))
    t = _troca(t, 'Las figuras de la diapositiva de pielonefritis crónica no se pudieron examinar (el archivo de 17 MB supera el límite de descarga).',
               'Las figuras de la diapositiva de pielonefritis crónica se examinaron después, en partes (págs. 1–9): <b>ninguna coincide</b> con esa imagen, que muestra el mismo patrón (túbulos dilatados con material rosado, infiltrado y un vaso engrosado) a menor aumento; por eso sigue como <b>imagen de apoyo</b>.')
    t = aplica_b01(t)
    return t.replace('<!-- ap2p-rev:24-11 -->', '<!-- ap2p-rev:24-11 -->\n' + MARCA_F, 1)
