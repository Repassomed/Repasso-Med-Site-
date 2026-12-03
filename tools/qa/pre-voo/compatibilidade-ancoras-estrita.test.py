#!/usr/bin/env python3
"""Testes isolados (strings sintéticas, sem rede, sem git, sem código das PRs) de compatibilidade-ancoras-estrita.py.
Uso: python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.test.py   → exit 0 se tudo passa."""
import importlib.util, os, sys, io, tempfile, contextlib

AQUI = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cae', os.path.join(AQUI, 'compatibilidade-ancoras-estrita.py'))
cae = importlib.util.module_from_spec(spec); spec.loader.exec_module(cae)

OK, FALHAS = 0, []
def check(nome, cond, extra=''):
    global OK
    if cond: OK += 1
    else: FALHAS.append(nome + (' :: ' + str(extra) if extra else ''))

def sec(corpo, sid='s1', rev=''): return '<html><body><section id="%s"%s>%s</section></body></html>' % (sid, rev, corpo)
def p(*ts): return ''.join('<p>%s</p>' % t for t in ts)
def uma(base, head, sid='s1'):
    r = cae.compara(base, head); return r, next((s for s in r['secoes'] if s['id'] == sid), None)

# 1. identidade
r, s = uma(sec(p('A', 'B', 'C')), sec(p('A', 'B', 'C')))
check('identico compativel', r['codigo'] == 0 and s['status'] == 'COMPATIVEL' and s['insercao'] == 'nenhuma', r['veredito'])

# 2. inserção da MESMA tag antes de outra (B passa de 1 → 2)
r, s = uma(sec(p('A', 'B', 'C')), sec(p('A', 'NOVO', 'B', 'C')))
check('insercao no meio incompativel', r['codigo'] == 1 and s['insercao'] == 'meio', s)
check('insercao no meio: B e C movidos', [m['antigo'] for m in s['movidos']] == [1, 2] and [m['novo'] for m in s['movidos']] == [2, 3], s['movidos'])

# 3. reordenação
r, s = uma(sec(p('A', 'B')), sec(p('B', 'A')))
check('reordenacao incompativel', r['codigo'] == 1 and len(s['movidos']) == 2, s)

# 4. texto repetido → ambíguo
r, s = uma(sec(p('Igual', 'Igual', 'Y')), sec(p('Igual', 'X', 'Igual', 'Y')))
check('repetido ambiguo', r['codigo'] == 1 and len(s['ambiguos']) >= 1, s)

# 5. append seguro
r, s = uma(sec(p('A', 'B')), sec(p('A', 'B', 'C')))
check('append seguro', r['codigo'] == 0 and s['insercao'] == 'fim' and s['inseridos'] == [2], s)

# 6. mudança em h3 (edição no lugar) — falha estrita
r, s = uma(sec('<h3>Titulo velho</h3>' + p('A')), sec('<h3>Titulo novo</h3>' + p('A')))
check('h3 editado no lugar incompativel', r['codigo'] == 1 and len(s['editados_no_lugar']) == 1 and s['editados_no_lugar'][0]['tag'] == 'h3', s)

# 7. h3 inserido no meio desloca
r, s = uma(sec('<h3>T1</h3>' + p('A')), sec('<h3>T1</h3><h3>T2</h3>' + p('A')))
check('h3 inserido desloca p', r['codigo'] == 1 and s['movidos'] and s['movidos'][0]['antigo'] == 1, s)

# 8. bloco div/span não anotável: índices intactos, aviso, exit 0
r, s = uma(sec(p('A', 'B')), sec(p('A', 'B') + '<div class="caixa"><span>Texto novo solto</span></div>'))
check('div/span novo: indices preservados', s['status'] == 'COMPATIVEL_COM_AVISOS' and r['codigo'] == 0, s)
check('div/span novo: texto listado', any('Texto novo solto' in t for t in s['texto_novo_nao_anotavel']), s['texto_novo_nao_anotavel'])
# texto dentro de <p> não conta como não anotável
r, s = uma(sec(p('A')), sec(p('A', '<span>dentro</span>')))
check('span dentro de p nao conta', not s['texto_novo_nao_anotavel'], s)
# div/span no meio NÃO desloca índices
r, s = uma(sec(p('A', 'B')), sec(p('A') + '<div><span>solto</span></div>' + p('B')))
check('div no meio nao desloca', len(s['preservados']) == 2 and s['status'] == 'COMPATIVEL_COM_AVISOS', s)

# 9. seção removida
r = cae.compara('<section id="a"><p>X</p></section><section id="b"><p>Y</p></section>', '<section id="a"><p>X</p></section>')
check('secao removida incompativel', r['codigo'] == 1 and r['secoes_removidas'] == ['b'], r)
# seção adicionada: ok com aviso
r = cae.compara('<section id="a"><p>X</p></section>', '<section id="a"><p>X</p></section><section id="c"><p>Z</p></section>')
check('secao adicionada ok', r['codigo'] == 0 and r['secoes_adicionadas'] == ['c'], r)

# 10. id duplicado na versão nova
r = cae.compara('<section id="a"><p>X</p></section>', '<section id="a"><p>X</p></section><section id="a"><p>Y</p></section>')
check('id duplicado head incompativel', r['codigo'] == 1 and r['ids_duplicados_head'] == ['a'], r)

# 11. fail-closed
r = cae.compara('<p>sem secao</p>', '<section id="a"><p>X</p></section>')
check('base sem secao -> exit 2', r['codigo'] == 2 and r['veredito'] == 'SEM_EVIDENCIA', r)
r = cae.compara('', '')
check('vazio -> exit 2', r['codigo'] == 2, r)

# 12. data-rm-content-rev NÃO salva
r, s = uma(sec(p('A', 'B', 'C')), sec(p('A', 'NOVO', 'B', 'C'), rev=' data-rm-content-rev="2026-12-01"'))
check('content-rev nao aceito', r['codigo'] == 1 and any('NÃO aceito' in a for a in s['avisos']), s)
# e sozinho (sem mudar índices) vira só aviso
r, s = uma(sec(p('A')), sec(p('A'), rev=' data-rm-content-rev="2026-12-01"'))
check('content-rev sozinho: aviso', r['codigo'] == 0 and any('NÃO aceito' in a for a in s['avisos']), s)

# 13. aninhamento: p dentro de li conta; ordem de documento
base = sec('<ul><li><p>A</p></li><li>B</li></ul>')
a = cae.analisa(base)['secoes']['s1']['lista']
check('li/p aninhado contado', [x[0] for x in a] == ['li', 'p', 'li'], a)
# <p> implícito fechado por bloco
a = cae.analisa(sec('<p>um<p>dois<ul><li>x</ul>'))['secoes']['s1']['lista']
check('p implicito fechado', [x[0] for x in a] == ['p', 'p', 'li'], a)
# <li> implícito
a = cae.analisa(sec('<ul><li>a<li>b</ul>'))['secoes']['s1']['lista']
check('li implicito', [x[1] for x in a] == ['a', 'b'], a)

# 14. seção aninhada: elementos entram na lista de TODAS as seções abertas
html = '<section id="out"><p>1</p><section id="in"><p>2</p></section><p>3</p></section>'
A = cae.analisa(html)['secoes']
check('secao aninhada: out inclui filhos', [x[1] for x in A['out']['lista']] == ['1', '2', '3'] and [x[1] for x in A['in']['lista']] == ['2'], A)
# inserir em "in" desloca "out"
r = cae.compara(html, '<section id="out"><p>1</p><section id="in"><p>NOVO</p><p>2</p></section><p>3</p></section>')
check('insercao em secao interna desloca externa', r['codigo'] == 1 and any(s['id'] == 'out' and s['status'] == 'INCOMPATIVEL' for s in r['secoes']), r['secoes'])

# 15. script/style/template ignorados
a = cae.analisa(sec('<p>A</p><script>var x="<p>fake</p>";</script><template><p>T</p></template><style>p{}</style>'))['secoes']['s1']
check('script/template ignorados', [x[1] for x in a['lista']] == ['A'], a)

# 16. normalização de espaço/quebras
r, s = uma(sec('<p>A   b\n c</p>'), sec('<p>A b c</p>'))
check('espaco normalizado', r['codigo'] == 0 and s['status'] == 'COMPATIVEL', s)

# 17. remoção de elemento do fim
r, s = uma(sec(p('A', 'B', 'C')), sec(p('A', 'B')))
check('remocao do fim incompativel', r['codigo'] == 1 and s['removidos'] == [2], s)

# 18. substituição de tag na mesma posição
r, s = uma(sec(p('A') + '<h3>B</h3>'), sec(p('A') + '<p>Outro</p>'))
check('substituicao de tag', r['codigo'] == 1 and len(s['substituidos']) == 1, s)

# 19. CLI com arquivos (exit codes) e --json
d = tempfile.mkdtemp()
fa, fb, fc = [os.path.join(d, n) for n in ('a.html', 'b.html', 'c.html')]
open(fa, 'w').write(sec(p('A', 'B'))); open(fb, 'w').write(sec(p('A', 'B', 'C'))); open(fc, 'w').write(sec(p('A', 'N', 'B')))
def cli(*args):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf): c = cae.main(list(args))
    return c, buf.getvalue()
c, o = cli('--base-file', fa, '--head-file', fb); check('cli append exit 0', c == 0 and 'COMPATÍVEL' in o, o)
c, o = cli('--base-file', fa, '--head-file', fc); check('cli meio exit 1', c == 1 and 'MOVIDOS' in o, o)
c, o = cli('--base-file', fa, '--head-file', os.path.join(d, 'nao-existe.html')); check('cli arquivo ausente exit 2', c == 2, o)
c, o = cli('--base-file', fa, '--head-file', fc, '--json'); check('cli json', c == 1 and '"codigo": 1' in o, o)
c, o = cli('--base', 'bad;ref', '--head', 'HEAD', '--path', 'x.html'); check('ref invalida exit 2', c == 2, o)

print('OK: %d verificações' % OK)
if FALHAS:
    print('FALHAS (%d):' % len(FALHAS)); [print('  - ' + f) for f in FALHAS]; sys.exit(1)
sys.exit(0)
