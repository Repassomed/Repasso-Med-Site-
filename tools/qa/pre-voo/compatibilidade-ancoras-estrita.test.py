#!/usr/bin/env python3
"""Testes isolados de compatibilidade-ancoras-estrita.py: strings sintéticas + repositório git TEMPORÁRIO criado aqui (sem rede, sem código das PRs, sem dados reais).
Cada verificação imprime uma linha de log [PASS]/[FAIL]. Uso: python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.test.py → exit 0 se tudo passa."""
import contextlib, importlib.util, io, os, subprocess, sys, tempfile

AQUI = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('cae', os.path.join(AQUI, 'compatibilidade-ancoras-estrita.py'))
cae = importlib.util.module_from_spec(spec); spec.loader.exec_module(cae)

OK, FALHAS = 0, []
def check(nome, cond, extra=''):
    global OK
    if cond: OK += 1; print('[PASS] ' + nome)
    else: FALHAS.append(nome); print('[FAIL] %s :: %s' % (nome, str(extra)[:400]))

def sec(corpo, sid='s1', rev=''): return '<html><body><section id="%s"%s>%s</section></body></html>' % (sid, rev, corpo)
def p(*ts): return ''.join('<p>%s</p>' % t for t in ts)
def uma(base, head, sid='s1'):
    r = cae.compara(base, head); return r, next((s for s in r['secoes'] if s['id'] == sid), None)
def cod(base, head): return cae.compara(base, head)['codigo']

# ---------- núcleo ----------
r, s = uma(sec(p('A', 'B', 'C')), sec(p('A', 'B', 'C')))
check('identico → 0 COMPATIVEL', r['codigo'] == 0 and r['veredito'] == 'COMPATIVEL' and s['insercao'] == 'nenhuma', r)

r, s = uma(sec(p('A', 'B', 'C')), sec(p('A', 'NOVO', 'B', 'C')))
check('insercao mesma tag no meio → 1', r['codigo'] == 1 and s['insercao'] == 'meio', s)
check('insercao no meio: B,C movidos 1→2, 2→3', [(m['antigo'], m['novo']) for m in s['movidos']] == [(1, 2), (2, 3)], s['movidos'])

r, s = uma(sec(p('A', 'B')), sec(p('B', 'A')))
check('reordenacao → 1 (2 movidos)', r['codigo'] == 1 and len(s['movidos']) == 2, s)

r, s = uma(sec(p('Igual', 'Igual', 'Y')), sec(p('Igual', 'X', 'Igual', 'Y')))
check('repetido: Y movido e Igual ambiguo → 1', r['codigo'] == 1 and s['ambiguos'], s)

r, s = uma(sec(p('A', 'B')), sec(p('A', 'B', 'C')))
check('append seguro → 0, insercao fim', r['codigo'] == 0 and s['insercao'] == 'fim' and s['inseridos'] == [2], s)

r, s = uma(sec('<h3>Velho</h3>' + p('A')), sec('<h3>Novo</h3>' + p('A')))
check('h3 editado no lugar → 1', r['codigo'] == 1 and s['editados_no_lugar'][0]['tag'] == 'h3' and s['editados_no_lugar'][0]['causa'] == 'texto', s)

r, s = uma(sec('<h3>T1</h3>' + p('A')), sec('<h3>T1</h3><h3>T2</h3>' + p('A')))
check('h3 inserido desloca p → 1', r['codigo'] == 1 and s['movidos'][0]['antigo'] == 1, s)

r, s = uma(sec(p('A') + '<h3>B</h3>'), sec(p('A') + '<p>Outro</p>'))
check('substituicao de tag → 1', r['codigo'] == 1 and len(s['substituidos']) == 1, s)

r, s = uma(sec(p('A', 'B', 'C')), sec(p('A', 'B')))
check('remocao do fim → 1', r['codigo'] == 1 and s['removidos'] == [2], s)

r = cae.compara('<section id="a"><p>X</p></section><section id="b"><p>Y</p></section>', '<section id="a"><p>X</p></section>')
check('secao removida → 1', r['codigo'] == 1 and r['secoes_removidas'] == ['b'], r)
r = cae.compara('<section id="a"><p>X</p></section>', '<section id="a"><p>X</p></section><section id="c"><p>Z</p></section>')
check('secao adicionada → 0', r['codigo'] == 0 and r['secoes_adicionadas'] == ['c'], r)

# ---------- revisão Codex #821 (P2) ----------
r, s = uma(sec('<table><tr><td>A</td><td>B</td></tr></table>'), sec('<table><tr><td>AB</td><td></td></tr></table>'))
check('texto movido entre celulas (concatenado igual) → 1', r['codigo'] == 1 and s['editados_no_lugar'], s)
r, s = uma(sec('<p>A <b>B</b></p>'), sec('<p>A <b>B</b></p>'))
check('mesmo texto na mesma posicao → 0', r['codigo'] == 0, s)
r = cae.compara('<section id="s"><p>A</p></section>', '<div id="s"><p>Wrong</p></div><section id="s"><p>A</p></section>')
check('div com id de secao (sombreia querySelector) → 1', r['codigo'] == 1 and r['ids_duplicados_head'] == ['s'], r)
r = cae.compara('<section id="s"><p>A</p><div id="x"><p>B</p></div></section>', '<section id="s"><p>A</p><div id="x"><p>B</p></div></section>')
check('id de div distinto das secoes → 0', r['codigo'] == 0, r)
T = '<div class="tab-content" id="tab-toxico">%s</div>'
r, s = uma(T % '<section id="s"><p>A</p></section>', (T % '') + '<section id="s"><p>A</p></section>', 's')
check('secao saiu da aba (elDeAnchor busca so na aba ativa) → 1', r['codigo'] == 1 and s['status'] == 'INCOMPATIVEL' and s['aba_base'] == 'tab-toxico' and s['aba_head'] is None, s)
r, s = uma(T % '<section id="s"><p>A</p></section>', '<div class="tab-content" id="tab-outra"><section id="s"><p>A</p></section></div>', 's')
check('secao mudou para outra aba → 1', r['codigo'] == 1 and s['aba_head'] == 'tab-outra', s)
r, s = uma(T % '<section id="s"><p>A</p></section>', T % '<div class="wrap"><section id="s"><p>A</p></section></div>', 's')
check('secao continua na mesma aba (envolvida em div) → 0', r['codigo'] == 0, s)

# ---------- ambiguidade / cópia idêntica ----------
r, s = uma(sec(p('Igual')), sec(p('Igual', 'Igual')))
check('copia identica inserida no fim → 1 AMBIGUO', r['codigo'] == 1 and s['ambiguos'] and not s['preservados'], s)
r, s = uma(sec(p('A', 'Igual')), sec(p('A', 'Igual', 'Igual')))
check('copia identica acrescentada → 1 AMBIGUO', r['codigo'] == 1 and s['ambiguos'], s)
r, s = uma(sec(p('Igual', 'Igual', 'Y')), sec(p('Igual', 'Igual', 'Igual', 'Y')))
check('copia identica no meio → 1', r['codigo'] == 1, s)
r, s = uma(sec(p('Igual', 'Igual')), sec(p('Igual')))
check('copia identica removida → 1 AMBIGUO', r['codigo'] == 1 and s['ambiguos'], s)
r, s = uma(sec(p('Igual', 'Igual', 'Z')), sec(p('Igual', 'Igual', 'Z')))
check('repetidos intactos e no lugar → 0', r['codigo'] == 0, s)
r, s = uma(sec('<p id="a1">Igual</p>'), sec('<p id="a1">Igual</p><p id="a2">Igual</p>'))
check('copia com id estável distinto, no fim → 0', r['codigo'] == 0 and s['insercao'] == 'fim', s)

# ---------- atributos / figuras ----------
r, s = uma(sec('<figure><img src="a.png" alt="x"><figcaption>Cap</figcaption></figure>' + p('A')), sec('<figure><img src="b.png" alt="x"><figcaption>Cap</figcaption></figure>' + p('A')))
check('figure: src trocado → 1 (atributos)', r['codigo'] == 1 and 'atributos' in s['editados_no_lugar'][0]['causa'], s)
r, s = uma(sec('<figure><img src="a.png" alt="x"><figcaption>Cap</figcaption></figure>'), sec('<figure><img src="a.png" alt="outro"><figcaption>Cap</figcaption></figure>'))
check('figure: alt trocado → 1', r['codigo'] == 1, s)
r, s = uma(sec('<p id="p1">A</p>'), sec('<p id="p2">A</p>'))
check('id do elemento trocado → 1', r['codigo'] == 1, s)
r, s = uma(sec('<p><a href="x">A</a></p>'), sec('<p><a href="y">A</a></p>'))
check('href interno trocado → 1', r['codigo'] == 1, s)
r, s = uma(sec('<p class="a">A</p>'), sec('<p class="b" style="color:red">A</p>'))
check('class/style ignorados (limite de CSS documentado) → 0', r['codigo'] == 0, s)
r, s = uma(sec('<table><tr><td>a</td></tr></table>'), sec('<table><tr><td>a</td><td>b</td></tr></table>'))
check('tabela com celula nova → 1 (editado)', r['codigo'] == 1, s)

# ---------- data-rm-content-rev ----------
REV = ' data-rm-content-rev="2026-12-01"'
for nome, b, h, mud in (('adicionado', sec(p('A')), sec(p('A'), rev=REV), 'adicionado'),
                        ('removido', sec(p('A'), rev=REV), sec(p('A')), 'removido'),
                        ('alterado', sec(p('A'), rev=REV), sec(p('A'), rev=' data-rm-content-rev="2026-12-02"'), 'alterado')):
    r, s = uma(b, h)
    check('content-rev %s sozinho → 1 (não exit 0)' % nome, r['codigo'] == 1 and s['rev_mudanca'] == mud and s['status'] == 'INCOMPATIVEL' and any('POTENCIAL' in x for x in s['avisos']), s)
r, s = uma(sec(p('A', 'B', 'C')), sec(p('A', 'N', 'B', 'C'), rev=REV))
check('content-rev não salva inserção no meio → 1', r['codigo'] == 1 and s['movidos'], s)
r, s = uma(sec(p('A'), rev=REV), sec(p('A'), rev=REV))
check('content-rev igual nos dois lados → 0', r['codigo'] == 0, s)

# ---------- texto fora do seletor ----------
r, s = uma(sec(p('A', 'B')), sec(p('A', 'B') + '<div class="c"><span>Texto novo solto</span></div>'))
check('texto novo em div/span → 3 NAO_APROVADO (não 0)', r['codigo'] == 3 and r['veredito'] == 'NAO_APROVADO_PARA_INTEGRACAO' and s['status'] == 'NAO_APROVADO_TEXTO_FORA_DO_SELETOR', r)
check('texto novo fora do seletor listado', any('Texto novo solto' in t for t in s['texto_novo_nao_anotavel']), s)
r, s = uma(sec(p('A', 'B')), sec(p('A') + '<div><span>solto</span></div>' + p('B')))
check('div no meio não desloca índice mas é 3', len(s['preservados']) == 2 and r['codigo'] == 3, s)
r, s = uma(sec(p('A')), sec(p('A', '<span>dentro</span>')))
check('span dentro de p não conta como fora do seletor', not s['texto_novo_nao_anotavel'] and r['codigo'] == 0, s)
r, s = uma(sec(p('A') + '<div>fixo</div>'), sec(p('A') + '<div>fixo</div>'))
check('texto fora do seletor idêntico na base → 0', r['codigo'] == 0, s)
r, s = uma(sec(p('A', 'B', 'C')), sec(p('A', 'N', 'B', 'C') + '<div>x</div>'))
check('incompativel prevalece sobre 3', r['codigo'] == 1, r)

# ---------- ids de seção duplicados ----------
dup = '<section id="a"><p>X</p></section><section id="a"><p>Y</p></section>'
r = cae.compara('<section id="a"><p>X</p></section>', dup)
check('id duplicado no head → 1', r['codigo'] == 1 and r['ids_duplicados_head'] == ['a'], r)
r = cae.compara(dup, '<section id="a"><p>X</p></section>')
check('id duplicado só na base → 1 (não desativado)', r['codigo'] == 1 and r['ids_duplicados_base'] == ['a'], r)
r = cae.compara(dup, dup)
check('id duplicado nos dois lados → 1', r['codigo'] == 1 and r['ids_duplicados_base'] == ['a'] and r['ids_duplicados_head'] == ['a'], r)

# ---------- sem evidência / indeterminado ----------
check('base sem secao → 2', cod('<p>sem secao</p>', sec(p('X'))) == 2)
check('vazio → 2', cod('', '') == 2)
check('</p> sem <p> → 2 INDETERMINADO', cod(sec(p('A')), sec('<div>x</p>' + p('A'))) == 2)
check('elemento nao fechado (div) → 2', cod(sec(p('A')), sec(p('A') + '<div>aberto')) == 2)
check('aninhamento torto <span><div></span> → 2', cod(sec(p('A')), sec('<span><div>x</span></div>' + p('A'))) == 2)
check('adoption agency <b><p></b> → 2', cod(sec(p('A')), sec('<b><p>x</b>y</p>')) == 2)
check('<p> direto em <table> (foster parenting) → 2', cod(sec(p('A')), sec(p('A') + '<table><p>fora</p><tr><td>a</td></tr></table>')) == 2)
check('svg com <span> dentro (sai do conteudo estrangeiro) → 2', cod(sec(p('A')), sec(p('A') + '<svg><text>a <span>b</span></text></svg>')) == 2)
rt = cae.compara(sec(p('A')), sec(p('A') + '<textarea><p>x</p></textarea>'))
check('tags dentro de <textarea>: ou 2 (analisador antigo) ou texto puro sem <p> contado (RCDATA)', rt['codigo'] == 2 or (rt['codigo'] == 0 and rt['secoes'][0]['novos'] == 1), rt)
check('</br> → 2', cod(sec(p('A')), sec(p('A') + '</br>')) == 2)
check('svg sem HTML dentro é suportado', cod(sec(p('A') + '<svg viewBox="0 0 1 1"><text>t</text><path d="M0"/></svg>'), sec(p('A') + '<svg viewBox="0 0 1 1"><text>t</text><path d="M0"/></svg>')) == 0)
check('indeterminado no base também → 2', cod(sec('<div>aberto' + p('A')), sec(p('A'))) == 2)
# suportado: fechamentos implícitos
a = cae.analisa(sec('<ul><li><p>A</p></li><li>B</li></ul>'))['secoes']['s1']['lista']
check('li/p aninhado contado em ordem de documento', [x[0] for x in a] == ['li', 'p', 'li'], a)
i = cae.analisa(sec('<p>um<p>dois<ul><li>x</ul>'))
check('<p> implícito fechado, sem indeterminado', [x[0] for x in i['secoes']['s1']['lista']] == ['p', 'p', 'li'] and not i['indeterminado'], i)
i = cae.analisa(sec('<ul><li>a<li>b</ul>'))
check('<li> implícito, sem indeterminado', [x[1] for x in i['secoes']['s1']['lista']] == ['a', 'b'] and not i['indeterminado'], i)
i = cae.analisa(sec('<table><tr><td>a<td>b<tr><td>c</table>' + p('X')))
check('td/tr implícitos, sem indeterminado', not i['indeterminado'] and [x[0] for x in i['secoes']['s1']['lista']] == ['table', 'p'], i)
i = cae.analisa(sec('<h3>a<h4>b</h4>'))
check('h3 fechado por h4', [x[0] for x in i['secoes']['s1']['lista']] == ['h3', 'h4'] and not i['indeterminado'], i)

# seção aninhada
html = '<section id="out"><p>1</p><section id="in"><p>2</p></section><p>3</p></section>'
A = cae.analisa(html)['secoes']
check('seção aninhada: out inclui filhos de in', [x[1] for x in A['out']['lista']] == ['1', '2', '3'] and [x[1] for x in A['in']['lista']] == ['2'], A)
r = cae.compara(html, '<section id="out"><p>1</p><section id="in"><p>NOVO</p><p>2</p></section><p>3</p></section>')
check('inserção em seção interna desloca a externa → 1', r['codigo'] == 1 and any(s['id'] == 'out' and s['status'] == 'INCOMPATIVEL' for s in r['secoes']), r['secoes'])
a = cae.analisa(sec('<p>A</p><script>var x="<p>fake</p>";</script><template><p>T</p></template><style>p{}</style>'))['secoes']['s1']
check('script/template/style ignorados', [x[1] for x in a['lista']] == ['A'], a)
r, s = uma(sec('<p>A   b\n c</p>'), sec('<p>A b c</p>'))
check('espaço normalizado → 0', r['codigo'] == 0, s)

# ---------- git: repositório temporário ----------
d = tempfile.mkdtemp(prefix='cae-test-')
def git(*a, inp=None):
    r = subprocess.run(['git', '-C', d, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false'] + list(a), capture_output=True, input=inp)
    assert r.returncode == 0, (a, r.stderr)
    return r.stdout.decode().strip()
git('init', '-q'); git('checkout', '-q', '-b', 'main') if False else None
def grava(nome, conteudo, binario=False):
    os.makedirs(os.path.dirname(os.path.join(d, nome)) or d, exist_ok=True)
    with open(os.path.join(d, nome), 'wb') as f: f.write(conteudo if binario else conteudo.encode('utf-8'))
grava('ok.html', sec(p('A', 'B'))); grava('so-base.html', sec(p('A'))); grava('pasta com espaço/m.html', sec(p('A', 'B')))
grava('latin1.html', sec(p('Ação')).encode('latin-1'), True)
git('add', '-A'); git('commit', '-q', '-m', 'base'); BASE = git('rev-parse', 'HEAD')
grava('ok.html', sec(p('A', 'B', 'C'))); os.remove(os.path.join(d, 'so-base.html')); grava('so-head.html', sec(p('N')))
grava('pasta com espaço/m.html', sec(p('A', 'X', 'B'))); grava('latin1.html', sec(p('Ação', 'x')).encode('latin-1'), True)
grava('texto.html', sec(p('A')));
git('add', '-A'); git('commit', '-q', '-m', 'head'); HEAD = git('rev-parse', 'HEAD')
def cli(*args):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        try: c = cae.main(list(args))
        except SystemExit as e: c = e.code
    return c, buf.getvalue()
R = ['--repo', d]
c, o = cli(*R, '--base', BASE, '--head', HEAD, '--path', 'ok.html'); check('git: append → 0 e imprime SHAs', c == 0 and BASE in o and HEAD in o, o)
c, o = cli(*R, '--base', BASE, '--head', HEAD, '--path', 'pasta com espaço/m.html'); check('git: caminho com espaços, inserção no meio → 1', c == 1 and 'MOVIDOS' in o, o)
c, o = cli(*R, '--base', 'nao-existe-xyz', '--head', HEAD, '--path', 'ok.html'); check('git: base inexistente + head válido → 2 (não vira arquivo novo)', c == 2 and 'base' in o, o)
c, o = cli(*R, '--base', BASE, '--head', 'nao-existe-xyz', '--path', 'ok.html'); check('git: head inexistente → 2', c == 2 and 'head' in o, o)
c, o = cli(*R, '--base', 'nao-existe-a', '--head', 'nao-existe-b', '--path', 'ok.html'); check('git: ambas inexistentes → 2', c == 2, o)
c, o = cli(*R, '--base', 'bad;ref', '--head', HEAD, '--path', 'ok.html'); check('git: ref com metacaracter → 2', c == 2, o)
c, o = cli(*R, '--base', BASE + '^{tree}', '--head', HEAD, '--path', 'ok.html'); check('git: ref que não é nome simples → 2', c == 2, o)
c, o = cli(*R, '--base', BASE, '--head', HEAD, '--path', '../ok.html'); check('git: caminho com .. → 2', c == 2, o)
c, o = cli(*R, '--base', BASE, '--head', HEAD, '--path=-x.html'); check('git: caminho iniciando com - → 2', c == 2, o)
c, o = cli(*R, '--base', BASE, '--head', HEAD, '--path', 'nunca-existiu.html'); check('git: caminho ausente nas duas refs → 2', c == 2, o)
c, o = cli(*R, '--base', BASE, '--head', HEAD, '--path', 'so-head.html'); check('git: ausência comprovada na base = ARQUIVO_NOVO → 0', c == 0 and 'ARQUIVO_NOVO' in o, o)
c, o = cli(*R, '--base', BASE, '--head', HEAD, '--path', 'so-base.html'); check('git: arquivo removido no head → 1', c == 1, o)
c, o = cli(*R, '--base', BASE, '--head', HEAD, '--path', 'latin1.html'); check('git: não-UTF-8 → 2 (não arquivo ausente)', c == 2 and 'UTF-8' in o, o)
c, o = cli(*R, '--base', BASE, '--head', HEAD); check('git: autodetecção dos .html alterados; pior caso 1 (removido) e latin1 aparece como UTF-8', c == 1 and 'UTF-8' in o and 'so-base.html' in o, o)
c, o = cli(*R, '--base', BASE, '--head', BASE); check('git: nenhum html alterado → 2 sem evidência', c == 2, o)
c, o = cli(*R, '--base', BASE, '--head', HEAD, '--path', 'ok.html', '--path', 'pasta com espaço/m.html'); check('git: vários arquivos, pior = 1', c == 1, o)
c, o = cli(*R, '--base', BASE, '--head', HEAD, '--path', 'ok.html', '--json'); check('git: --json traz codigo/refs', c == 0 and '"codigo": 0' in o and BASE in o, o)
c, o = cli(*R, '--base', HEAD, '--head', HEAD, '--path', 'texto.html'); check('git: mesmo commit → 0', c == 0, o)

# texto fora do seletor via git e prioridade 1>2>3
grava('t.html', sec(p('A'))); git('add', '-A'); git('commit', '-q', '-m', 'b2'); B2 = git('rev-parse', 'HEAD')
grava('t.html', sec(p('A') + '<div>novo solto</div>')); git('add', '-A'); git('commit', '-q', '-m', 'h2'); H2 = git('rev-parse', 'HEAD')
c, o = cli(*R, '--base', B2, '--head', H2, '--path', 't.html'); check('git: texto fora do seletor → 3', c == 3 and 'NÃO APROVADO' in o, o)
c, o = cli(*R, '--base', B2, '--head', H2, '--path', 't.html', '--path', 'nunca-existiu.html'); check('prioridade: 2 > 3', c == 2, o)

# arquivos soltos
fa, fb, fc, fd = [os.path.join(d, n) for n in ('a.f', 'b.f', 'c.f', 'd.f')]
open(fa, 'w').write(sec(p('A', 'B'))); open(fb, 'w').write(sec(p('A', 'B', 'C'))); open(fc, 'w').write(sec(p('A', 'N', 'B'))); open(fd, 'wb').write(b'\xff\xfe<section id="a"></section>')
c, o = cli('--base-file', fa, '--head-file', fb); check('arquivos: append → 0', c == 0, o)
c, o = cli('--base-file', fa, '--head-file', fc); check('arquivos: meio → 1', c == 1, o)
c, o = cli('--base-file', fa, '--head-file', os.path.join(d, 'nao-existe.f')); check('arquivos: ausente → 2', c == 2, o)
c, o = cli('--base-file', fa, '--head-file', fd); check('arquivos: não-UTF-8 → 2', c == 2, o)

print('\nRESUMO: %d verificações OK, %d falhas' % (OK, len(FALHAS)))
if FALHAS:
    print('FALHAS: ' + '; '.join(FALHAS)); sys.exit(1)
sys.exit(0)
