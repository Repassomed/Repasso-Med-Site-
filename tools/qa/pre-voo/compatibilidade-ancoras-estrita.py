#!/usr/bin/env python3
"""PRÉ-VOO · COMPATIBILIDADE ESTRITA DE ÂNCORAS ENTRE DUAS VERSÕES DE UM HTML (somente leitura, sem rede, sem executar código das versões comparadas).

O QUE REPRODUZ (motor real: Repasso-Med-Site--main/Atual - Copia/assets/rm-tools-v2.js, `anchorDe`/`elDeAnchor`):
  · ANCHOR_SEL = 'section[id]'  ·  SUB_SEL = 'p,li,h2,h3,h4,h5,table,figure,blockquote'
  · o traço guarda «secId>i»; i = posição, EM ORDEM DE DOCUMENTO, em `section.querySelectorAll(SUB_SEL)` (inclui aninhados e elementos de seções aninhadas).
  · identidade de um elemento = tag + texto normalizado + atributos semânticos (todos, exceto class/style) do elemento e de seus descendentes
    + POSIÇÃO de cada nó de texto na subárvore (texto que muda de célula/descendente conta como edição)
    (id, src, alt, href, data-*, aria-*, title… — ex.: trocar o src de uma <figure> é outro elemento).

ESTADOS / EXIT (fail-closed; só 0 é verde):
  0  COMPATIVEL — todo índice antigo aponta para o mesmo elemento, sem ambiguidade, sem mudança de data-rm-content-rev, sem texto novo fora do seletor
  1  INCOMPATIVEL — índice movido/ambíguo/editado/substituído/removido; seção removida; id de seção duplicado (base OU head), inclusive
     quando OUTRO elemento (div, p…) usa o mesmo id de uma seção (elDeAnchor faz querySelector('#id') sem exigir <section>);
     data-rm-content-rev adicionado/alterado/removido (INCOMPATIBILIDADE POTENCIAL: o motor orfana traços anteriores à data; nunca é aceito como preservação)
  2  INDETERMINADO / SEM EVIDÊNCIA — ref inexistente (base e head validadas separadamente), erro de git, arquivo ilegível (UTF-8 estrito), base sem <section id>,
     caminho inexistente nas duas refs, ou marcação cujo DOM HTML5 não sabemos reproduzir (fechamento de </p> sem <p>, elemento não fechado, aninhamento torto,
     fora-de-lugar em <table> (foster parenting), conteúdo estrangeiro svg/math com blocos, tags dentro de textarea/title/noscript…)
  3  NAO_APROVADO_PARA_INTEGRACAO — índices intactos, mas há TEXTO NOVO FORA DO SELETOR (div/span/b soltos): não recebe traço próprio; exige decisão humana
Com vários arquivos vale a pior situação na ordem 1 > 2 > 3 > 0.
Ausência COMPROVADA (git ls-tree ok e vazio) de arquivo na base = ARQUIVO_NOVO (0 se o head for analisável); ausência no head = INCOMPATIVEL.

NÃO FAZ: não lê banco, alunos, marcas, snapshots nem flags; não mede altura real (SUB_MIN_H=36 é runtime); não vê CSS (class/style ignorados), DOM criado por JS (Layout V2/`data-rm-ui`);
grifos (texto/bloco), notas (anchor_id) e traços (índice) são mecanismos distintos: aqui só o índice. Compatível ≠ seguro em produção.

Uso:
  python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.py --base REF --head REF [--path caminho.html ...] [--repo DIR] [--json] [--completo]
  python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.py --base-file A.html --head-file B.html [--json]
Sem --path, usa os *.html alterados entre as refs. Refs/arquivos só são LIDOS (rev-parse, ls-tree, show, diff).
"""
import argparse, difflib, hashlib, json, os, re, subprocess, sys
from html.parser import HTMLParser

SUB = {'p', 'li', 'h2', 'h3', 'h4', 'h5', 'table', 'figure', 'blockquote'}
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'}
INERTES = {'script', 'style', 'template'}
RAW_NOTEXT = {'svg', 'math', 'textarea', 'title', 'xmp', 'noembed', 'noframes', 'iframe', 'plaintext', 'noscript', 'select', 'script', 'style', 'template'}  # texto fora da conta «anotável»
IMPLICIT = {'p', 'li', 'dt', 'dd', 'tr', 'td', 'th', 'tbody', 'thead', 'tfoot', 'option', 'optgroup', 'html', 'body', 'head'}
HEADS = {'h1', 'h2', 'h3', 'h4', 'h5', 'h6'}
CLOSE_P = {'address', 'article', 'aside', 'blockquote', 'center', 'details', 'dialog', 'dir', 'div', 'dl', 'fieldset', 'figcaption', 'figure', 'footer', 'header', 'hgroup', 'main',
           'menu', 'nav', 'ol', 'p', 'section', 'summary', 'ul', 'pre', 'listing', 'form', 'table', 'hr', 'li', 'dd', 'dt', 'plaintext', 'xmp'} | HEADS
SCOPE_STOP = {'applet', 'caption', 'html', 'table', 'td', 'th', 'marquee', 'object', 'template', 'button'}
SPECIAL = {'address', 'applet', 'area', 'article', 'aside', 'base', 'basefont', 'bgsound', 'blockquote', 'body', 'br', 'button', 'caption', 'center', 'col', 'colgroup', 'dd', 'details',
           'dir', 'div', 'dl', 'dt', 'embed', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'frame', 'frameset', 'head', 'header', 'hgroup', 'hr', 'html', 'iframe', 'img', 'input',
           'li', 'link', 'listing', 'main', 'marquee', 'menu', 'meta', 'nav', 'noembed', 'noframes', 'noscript', 'object', 'ol', 'p', 'param', 'plaintext', 'pre', 'script', 'search',
           'section', 'select', 'source', 'style', 'summary', 'table', 'tbody', 'td', 'template', 'textarea', 'tfoot', 'th', 'thead', 'title', 'tr', 'track', 'ul', 'wbr', 'xmp'} | HEADS
TABELA_CTX = {'table', 'tbody', 'thead', 'tfoot', 'tr'}
TABELA_OK = {'caption', 'colgroup', 'col', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'script', 'template', 'style'}
FORMATACAO = {'a', 'b', 'big', 'code', 'em', 'font', 'i', 'nobr', 's', 'small', 'strike', 'strong', 'tt', 'u'}
BREAKOUT = {'b', 'big', 'blockquote', 'body', 'br', 'center', 'code', 'dd', 'div', 'dl', 'dt', 'em', 'embed', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'head', 'hr', 'i', 'img', 'li',
            'listing', 'menu', 'meta', 'nobr', 'ol', 'p', 'pre', 'ruby', 's', 'small', 'span', 'strong', 'strike', 'sub', 'sup', 'table', 'tt', 'u', 'ul', 'var'}
SEM_SEMANTICA = {'class', 'style'}


class No:
    __slots__ = ('tag', 'attrs', 'pai', 'filhos', 'inerte')
    def __init__(s, tag, attrs, pai):
        s.tag, s.attrs, s.pai, s.filhos = tag, [(k, v if v is not None else '') for k, v in attrs], pai, []
        s.inerte = bool(pai and pai.inerte) or tag == 'template'
    def attr(s, nome):
        for k, v in s.attrs:
            if k == nome: return v
        return None


class Arvore(HTMLParser):
    """Árvore mínima. Só implementa o que sabemos reproduzir; qualquer outra coisa vira `indeterminado` (nunca equivalência inventada)."""
    def __init__(s):
        super().__init__(convert_charrefs=True)
        s.raiz = No('#raiz', [], None); s.pilha = [s.raiz]; s.indet = []
    def _ind(s, motivo):
        if motivo not in s.indet and len(s.indet) < 12: s.indet.append(motivo)
    def _estrangeiro(s): return any(n.tag in ('svg', 'math') for n in s.pilha[1:])
    def _pop_ate(s, k): del s.pilha[k:]
    def _fecha_p(s):
        for k in range(len(s.pilha) - 1, 0, -1):
            t = s.pilha[k].tag
            if t == 'p': s._pop_ate(k); return
            if t in SCOPE_STOP: return
    def _fecha_lista(s, alvos):
        for k in range(len(s.pilha) - 1, 0, -1):
            t = s.pilha[k].tag
            if t in alvos: s._pop_ate(k); return
            if t in SPECIAL and t not in ('address', 'div', 'p'): return
    def _inicio(s, tag, attrs, auto):
        topo = s.pilha[-1].tag
        if s._estrangeiro():
            if tag in BREAKOUT: s._ind('tag HTML <%s> dentro de svg/math (o HTML5 sai do conteúdo estrangeiro)' % tag)
            n = No(tag, attrs, s.pilha[-1]); s.pilha[-1].filhos.append(n)
            if not auto: s.pilha.append(n)
            return
        for k in range(len(s.pilha) - 1, 0, -1):
            t = s.pilha[k].tag
            if t in ('textarea', 'title', 'xmp', 'noembed', 'noframes', 'iframe', 'plaintext', 'noscript'):
                s._ind('tag <%s> dentro de <%s> (o navegador trata como texto)' % (tag, t)); break
            if t == 'select' and tag in SUB: s._ind('<%s> dentro de <select>' % tag); break
        if topo in TABELA_CTX and tag not in TABELA_OK: s._ind('<%s> direto dentro de <table> (foster parenting do HTML5)' % tag)
        if tag in CLOSE_P: s._fecha_p()
        if tag in HEADS and s.pilha[-1].tag in HEADS: s._pop_ate(len(s.pilha) - 1)
        if tag == 'li': s._fecha_lista({'li'})
        elif tag in ('dd', 'dt'): s._fecha_lista({'dd', 'dt'})
        elif tag in ('td', 'th'):
            for k in range(len(s.pilha) - 1, 0, -1):
                t = s.pilha[k].tag
                if t in ('td', 'th'): s._pop_ate(k); break
                if t in TABELA_CTX: break
        elif tag == 'tr':
            for k in range(len(s.pilha) - 1, 0, -1):
                t = s.pilha[k].tag
                if t == 'tr': s._pop_ate(k); break
                if t in ('table', 'tbody', 'thead', 'tfoot', 'template'): break
        elif tag in ('tbody', 'thead', 'tfoot'):
            for k in range(len(s.pilha) - 1, 0, -1):
                t = s.pilha[k].tag
                if t in ('tbody', 'thead', 'tfoot'): s._pop_ate(k); break
                if t == 'table': break
        elif tag == 'option':
            if s.pilha[-1].tag == 'option': s._pop_ate(len(s.pilha) - 1)
        elif tag == 'optgroup':
            if s.pilha[-1].tag == 'option': s._pop_ate(len(s.pilha) - 1)
            if s.pilha[-1].tag == 'optgroup': s._pop_ate(len(s.pilha) - 1)
        n = No(tag, attrs, s.pilha[-1]); s.pilha[-1].filhos.append(n)
        if tag in VOID or (auto and tag in ('svg', 'math')): return
        s.pilha.append(n)
    def handle_starttag(s, tag, attrs): s._inicio(tag, attrs, False)
    def handle_startendtag(s, tag, attrs): s._inicio(tag, attrs, True)
    def handle_endtag(s, tag):
        if tag in VOID:
            if tag == 'br': s._ind('</br> (o HTML5 transforma em <br>)')
            return
        if tag == 'p':
            for k in range(len(s.pilha) - 1, 0, -1):
                t = s.pilha[k].tag
                if t == 'p': s._pop_ate(k); return
                if t in SCOPE_STOP: break
            s._ind('</p> sem <p> aberto (o HTML5 cria um <p> vazio, que desloca índices)'); return
        for k in range(len(s.pilha) - 1, 0, -1):
            if s.pilha[k].tag == tag:
                interm = [n.tag for n in s.pilha[k + 1:]]
                ruins = [t for t in interm if t not in IMPLICIT]
                if ruins: s._ind('</%s> fecha com elemento(s) aberto(s) no meio (%s): aninhamento torto / adoption agency não suportado' % (tag, ','.join(ruins[:3])))
                s._pop_ate(k); return
        if tag in ('html', 'body', 'head'): return
        s._ind('</%s> sem abertura correspondente' % tag)
    def handle_data(s, d):
        if s.pilha[-1].tag in TABELA_CTX and d.strip() and not s._estrangeiro(): s._ind('texto direto dentro de <table> (foster parenting do HTML5)')
        if s.pilha[-1].tag in ('script', 'style'): return
        s.pilha[-1].filhos.append(d)
    def close(s):
        super().close()
        resto = [n.tag for n in s.pilha[1:] if n.tag not in IMPLICIT]
        if resto: s._ind('elemento(s) não fechado(s) no fim do arquivo: %s' % ','.join(resto[:5]))


def norm(t): return re.sub(r'\s+', ' ', t).strip()


def texto(no):
    out = []
    def rec(n):
        for f in n.filhos:
            if isinstance(f, str): out.append(f)
            elif f.tag not in ('script', 'style', 'template'): rec(f)
    rec(no); return norm(''.join(out))


def estrutura(no):
    """tag + atributos semânticos (todos menos class/style) do elemento e de TODOS os descendentes, em ordem."""
    out = []
    def rec(n):
        out.append([n.tag, sorted((k, norm(v)) for k, v in n.attrs if k not in SEM_SEMANTICA)])
        for f in n.filhos:
            if not isinstance(f, str): rec(f)
    rec(no); return out


def serial(no):
    """Subárvore serializada COM a posição de cada nó de texto: [tag, atributos semânticos, filhos], filho de texto = ['#t', texto normalizado].
    Assim, mover texto entre descendentes (ex.: <td>A</td><td>B</td> → <td>AB</td><td></td>) muda a impressão digital, mesmo com o texto concatenado igual."""
    filhos = []
    for f in no.filhos:
        if isinstance(f, str):
            t = norm(f)
            if t: filhos.append(['#t', t])
        elif f.tag not in ('script', 'style', 'template'): filhos.append(serial(f))
    return [no.tag, sorted((k, norm(v)) for k, v in no.attrs if k not in SEM_SEMANTICA), filhos]


def analisa(html):
    """→ {'secoes': {id: {...}}, 'duplicados': [ids], 'ordem': [ids], 'indeterminado': [motivos]}"""
    p = Arvore()
    try:
        p.feed(html); p.close()
    except Exception as e:  # parser não deve falhar; se falhar, não há evidência
        p._ind('erro do analisador HTML: %s' % type(e).__name__)
    secoes, dup, ordem, outros_ids = {}, [], [], set()
    def rec(n, pilha_sec, em_sub, em_raw, aba):
        for f in n.filhos:
            if isinstance(f, str):
                t = norm(f)
                if t and pilha_sec and not em_sub and not em_raw and not n.inerte: secoes[pilha_sec[-1]]['nao_anotavel'].append(t)
                continue
            if f.inerte or f.tag in INERTES: continue
            nova, aba_f = pilha_sec, aba
            if f.tag != 'section' and (f.attr('id') or '').startswith('tab-') and 'tab-content' in (f.attr('class') or '').split(): aba_f = f.attr('id')
            if f.tag != 'section' and f.attr('id') is not None: outros_ids.add(f.attr('id'))
            if f.tag == 'section' and f.attr('id') is not None:
                sid = f.attr('id')
                if sid in secoes: dup.append(sid)       # querySelector escolheria a primeira: não empilha a duplicada
                else:
                    secoes[sid] = {'lista': [], 'nao_anotavel': [], 'rev': f.attr('data-rm-content-rev'), 'aba': aba_f}; ordem.append(sid)
                    nova = pilha_sec + [sid]
            sub = f.tag in SUB
            if sub:
                tx = texto(f)
                fp = hashlib.sha1(json.dumps([f.tag, tx, estrutura(f), serial(f)], ensure_ascii=False).encode()).hexdigest()[:12]
                for sid in set(nova): secoes[sid]['lista'].append((f.tag, tx, fp))
            rec(f, nova, em_sub or sub, em_raw or f.tag in RAW_NOTEXT, aba_f)
    rec(p.raiz, [], False, False, None)
    # elDeAnchor usa tab.querySelector('#'+id) sem exigir <section>: outro elemento com o mesmo id pode «sombrear» a seção → tratado como id duplicado (fail-closed)
    dup += [sid for sid in ordem if sid in outros_ids]
    return {'secoes': secoes, 'duplicados': sorted(set(dup)), 'ordem': ordem, 'indeterminado': p.indet}


def compara_secao(sid, a, b):
    L, M = a['lista'], b['lista']
    fl, fm = [x[2] for x in L], [x[2] for x in M]
    cL, cM = {}, {}
    for f in fl: cL[f] = cL.get(f, 0) + 1
    for f in fm: cM[f] = cM.get(f, 0) + 1
    r = {'id': sid, 'antigos': len(L), 'novos': len(M), 'preservados': [], 'movidos': [], 'ambiguos': [], 'editados_no_lugar': [], 'substituidos': [], 'removidos': [], 'inseridos': [],
         'insercao': 'nenhuma', 'texto_novo_nao_anotavel': [], 'rev_base': a['rev'], 'rev_head': b['rev'], 'rev_mudanca': None, 'aba_base': a.get('aba'), 'aba_head': b.get('aba'), 'avisos': []}
    grupos = {}
    def amb(f, i, motivo):
        g = grupos.setdefault((f, motivo), {'tag': L[i][0], 'texto': L[i][1][:60], 'motivo': motivo, 'indices_antigos': [], 'copias_antigas': cL[f], 'copias_novas': cM.get(f, 0),
                                            'indices_novos': [j for j, x in enumerate(fm) if x == f][:20]})
        g['indices_antigos'].append(i)
    for i, f in enumerate(fl):
        same = i < len(fm) and fm[i] == f
        if cM.get(f, 0) not in (0, cL[f]):
            amb(f, i, 'cópia idêntica inserida/removida (sem id estável não se prova qual é a original)')
        elif same: r['preservados'].append(i)
        elif cL[f] > 1: amb(f, i, 'elemento repetido fora da posição antiga (não há como provar qual é o mesmo)')
        else:
            cand = [j for j, g in enumerate(fm) if g == f]
            if len(cand) == 1: r['movidos'].append({'antigo': i, 'novo': cand[0], 'tag': L[i][0], 'texto': L[i][1][:60]})
            elif i < len(fm):
                if M[i][0] == L[i][0]:
                    r['editados_no_lugar'].append({'indice': i, 'tag': L[i][0], 'causa': 'texto' if M[i][1] != L[i][1] else 'atributos/estrutura interna (src, alt, id, href, data-*…)',
                                                   'similaridade_texto': round(difflib.SequenceMatcher(None, L[i][1], M[i][1]).ratio(), 2), 'antes': L[i][1][:60], 'depois': M[i][1][:60]})
                else: r['substituidos'].append({'indice': i, 'antes': L[i][0] + ':' + L[i][1][:40], 'depois': M[i][0] + ':' + M[i][1][:40]})
            else: r['removidos'].append(i)
    r['ambiguos'] = list(grupos.values())
    ok = len(r['preservados']) == len(L)
    if not ok or len(M) > len(L):
        usados = set(r['preservados']) | {m['novo'] for m in r['movidos']}
        r['inseridos'] = [j for j in range(len(M)) if j not in usados][:200]
    if ok and len(M) > len(L): r['insercao'] = 'fim'
    elif not ok and (len(M) > len(L) or r['movidos'] or r['ambiguos']): r['insercao'] = 'meio'
    na = {}
    for t in a['nao_anotavel']: na[t] = na.get(t, 0) + 1
    for t in b['nao_anotavel']:
        if na.get(t, 0) > 0: na[t] -= 1
        else: r['texto_novo_nao_anotavel'].append(t[:90])
    ra, rb = a['rev'], b['rev']
    if ra != rb:
        r['rev_mudanca'] = 'adicionado' if ra is None else ('removido' if rb is None else 'alterado')
        r['avisos'].append('data-rm-content-rev %s (%r → %r): INCOMPATIBILIDADE POTENCIAL — o motor orfana traços criados antes da data; nunca aceito como preservação' % (r['rev_mudanca'], ra, rb))
    # elDeAnchor procura a seção só dentro de abaAtiva() (.tab-content[id^="tab-"]): mudar a seção de aba (ou tirá-la da aba) orfana as âncoras
    aba_mudou = a.get('aba') != b.get('aba')
    if aba_mudou: r['avisos'].append('seção mudou de aba (%r → %r): elDeAnchor busca só dentro da aba ativa; âncoras antigas deixam de resolver' % (a.get('aba'), b.get('aba')))
    if not ok or r['rev_mudanca'] or aba_mudou: r['status'] = 'INCOMPATIVEL'
    elif r['texto_novo_nao_anotavel']: r['status'] = 'NAO_APROVADO_TEXTO_FORA_DO_SELETOR'
    else: r['status'] = 'COMPATIVEL'
    return r


def _vazio(): return {'secoes': [], 'secoes_removidas': [], 'secoes_adicionadas': [], 'ids_duplicados_base': [], 'ids_duplicados_head': [], 'erros': [], 'indeterminado': [], 'nota': ''}


def compara(base_html, head_html):
    A, B = analisa(base_html), analisa(head_html)
    rel = _vazio(); rel['ids_duplicados_base'], rel['ids_duplicados_head'] = A['duplicados'], B['duplicados']
    rel['indeterminado'] = ['base: ' + m for m in A['indeterminado']] + ['head: ' + m for m in B['indeterminado']]
    if not A['secoes']: rel['erros'].append('base sem <section id>: nenhuma evidência de âncoras')
    if rel['indeterminado'] or rel['erros']:
        rel['veredito'], rel['codigo'] = ('INDETERMINADO' if rel['indeterminado'] else 'SEM_EVIDENCIA'), 2
        return rel
    for sid in A['ordem']:
        if sid not in B['secoes']: rel['secoes_removidas'].append(sid); continue
        rel['secoes'].append(compara_secao(sid, A['secoes'][sid], B['secoes'][sid]))
    rel['secoes_adicionadas'] = [s for s in B['ordem'] if s not in A['secoes']]
    sts = [s['status'] for s in rel['secoes']]
    if 'INCOMPATIVEL' in sts or rel['secoes_removidas'] or rel['ids_duplicados_base'] or rel['ids_duplicados_head']: rel['veredito'], rel['codigo'] = 'INCOMPATIVEL', 1
    elif 'NAO_APROVADO_TEXTO_FORA_DO_SELETOR' in sts: rel['veredito'], rel['codigo'] = 'NAO_APROVADO_PARA_INTEGRACAO', 3
    else: rel['veredito'], rel['codigo'] = 'COMPATIVEL', 0
    return rel


def so_head(head_html):
    """Arquivo novo comprovado: nada a preservar, mas o head precisa ser analisável e sem ids duplicados."""
    B = analisa(head_html); rel = _vazio(); rel['ids_duplicados_head'] = B['duplicados']
    rel['indeterminado'] = ['head: ' + m for m in B['indeterminado']]; rel['secoes_adicionadas'] = B['ordem']; rel['nota'] = 'arquivo novo comprovado na base (ls-tree vazio)'
    if rel['indeterminado']: rel['veredito'], rel['codigo'] = 'INDETERMINADO', 2
    elif B['duplicados']: rel['veredito'], rel['codigo'] = 'INCOMPATIVEL', 1
    else: rel['veredito'], rel['codigo'] = 'ARQUIVO_NOVO', 0
    return rel


# ---------- git somente leitura ----------
REF_RE = re.compile(r'[0-9A-Za-z][0-9A-Za-z._/\-]*')
class GitErro(Exception): pass

def _git(repo, *args):
    r = subprocess.run(['git', '--literal-pathspecs', '-C', repo] + list(args), capture_output=True)
    return r.returncode, r.stdout, r.stderr.decode('utf-8', 'replace').strip()

def resolve_ref(repo, ref, rotulo):
    if not REF_RE.fullmatch(ref or '') or '..' in ref: raise GitErro('%s: nome de ref inválido %r' % (rotulo, ref))
    rc, out, err = _git(repo, 'rev-parse', '--verify', '--quiet', ref + '^{commit}')
    sha = out.decode().strip()
    if rc != 0 or not re.fullmatch(r'[0-9a-f]{40}', sha): raise GitErro('%s: ref %r não resolve para um commit (%s)' % (rotulo, ref, err or 'rev-parse falhou'))
    return sha

def valida_caminho(c):
    if not c or c.startswith(('-', '/', ':')) or '\0' in c or '\\' in c or any(p in ('..', '') for p in c.split('/')): raise GitErro('caminho inválido: %r' % c)

def le_arquivo(repo, sha, caminho):
    """→ ('ok', texto) | ('ausente', None) | ('erro', mensagem). Ausência só é «comprovada» se ls-tree funcionou e voltou vazio."""
    valida_caminho(caminho)
    rc, out, err = _git(repo, 'ls-tree', '-z', '--name-only', sha, '--', caminho)
    if rc != 0: return 'erro', 'git ls-tree falhou: %s' % err
    if not out.strip(b'\0'): return 'ausente', None
    rc, t, err = _git(repo, 'cat-file', '-t', '%s:%s' % (sha, caminho))
    if rc != 0 or t.decode().strip() != 'blob': return 'erro', 'caminho não é um arquivo (blob) em %s: %s' % (sha[:8], err or t.decode().strip())
    rc, data, err = _git(repo, 'cat-file', 'blob', '%s:%s' % (sha, caminho))
    if rc != 0: return 'erro', 'git cat-file falhou: %s' % err
    return decodifica(data, '%s:%s' % (sha[:8], caminho))

def decodifica(data, nome):
    try: return 'ok', data.decode('utf-8').lstrip('﻿')
    except UnicodeDecodeError as e: return 'erro', 'não é UTF-8 válido (%s): %s' % (nome, e)

def arquivos_alterados(repo, sb, sh):
    rc, out, err = _git(repo, 'diff', '--name-only', '--no-renames', '-z', sb, sh)
    if rc != 0: raise GitErro('git diff falhou: %s' % err)
    return [x for x in out.decode('utf-8', 'strict').split('\0') if x.endswith('.html')]


def avalia_par(nome, base_est, head_est):
    sb, vb = base_est; sh, vh = head_est
    rel = _vazio()
    if sb == 'erro' or sh == 'erro':
        rel['erros'] = [('base: ' + vb) if sb == 'erro' else '', ('head: ' + vh) if sh == 'erro' else '']; rel['erros'] = [e for e in rel['erros'] if e]
        rel['veredito'], rel['codigo'] = 'INDETERMINADO', 2
    elif sb == 'ausente' and sh == 'ausente':
        rel['erros'] = ['caminho inexistente nas duas refs (nada a comparar)']; rel['veredito'], rel['codigo'] = 'SEM_EVIDENCIA', 2
    elif sb == 'ausente': rel = so_head(vh)
    elif sh == 'ausente':
        rel['erros'] = ['arquivo removido na versão nova']; rel['veredito'], rel['codigo'] = 'INCOMPATIVEL', 1
    else: rel = compara(vb, vh)
    return rel


def texto_relatorio(nome, rel, completo):
    L = ['## %s — %s' % (nome, rel['veredito'])]
    if rel.get('nota'): L.append('  nota: ' + rel['nota'])
    for e in rel['erros']: L.append('  ERRO/SEM EVIDÊNCIA: ' + e)
    for e in rel['indeterminado']: L.append('  INDETERMINADO: ' + e)
    for k, tit in (('secoes_removidas', 'secções REMOVIDAS'), ('secoes_adicionadas', 'secções adicionadas'), ('ids_duplicados_head', 'ids de secção DUPLICADOS na versão nova'), ('ids_duplicados_base', 'ids de secção DUPLICADOS na base')):
        if rel[k]: L.append('  %s: %s' % (tit, ', '.join(rel[k][:20])))
    lim = None if completo else 8
    for s in rel['secoes']:
        if s['status'] == 'COMPATIVEL' and not s['avisos'] and not completo and s['insercao'] == 'nenhuma': continue
        L.append('  [%s] %s: antigos=%d novos=%d preservados=%d inserção=%s' % (s['status'], s['id'], s['antigos'], s['novos'], len(s['preservados']), s['insercao']))
        for k, tit in (('movidos', 'MOVIDOS'), ('ambiguos', 'AMBÍGUOS'), ('editados_no_lugar', 'EDITADOS NO LUGAR'), ('substituidos', 'SUBSTITUÍDOS')):
            if s[k]: L.append('      %s (%d): %s' % (tit, len(s[k]), '; '.join(json.dumps(x, ensure_ascii=False) for x in s[k][:lim])))
        if s['removidos']: L.append('      REMOVIDOS (%d): índices %s' % (len(s['removidos']), s['removidos'][:lim]))
        if s['texto_novo_nao_anotavel']: L.append('      texto novo FORA DO SELETOR (%d blocos; não aprovado p/ integração): %s' % (len(s['texto_novo_nao_anotavel']), ' | '.join(s['texto_novo_nao_anotavel'][:3])))
        for a in s['avisos']: L.append('      aviso: ' + a)
    return L


NOMES = {0: 'COMPATÍVEL', 1: 'INCOMPATÍVEL', 2: 'INDETERMINADO / SEM EVIDÊNCIA', 3: 'NÃO APROVADO PARA INTEGRAÇÃO (texto fora do seletor)'}

def pior(codigos):
    for c in (1, 2, 3):
        if c in codigos: return c
    return 0


def main(argv=None):
    ap = argparse.ArgumentParser(description='Compatibilidade estrita de âncoras (somente leitura).')
    ap.add_argument('--base'); ap.add_argument('--head'); ap.add_argument('--path', action='append', default=[]); ap.add_argument('--repo', default='.')
    ap.add_argument('--base-file'); ap.add_argument('--head-file'); ap.add_argument('--json', action='store_true'); ap.add_argument('--completo', action='store_true')
    a = ap.parse_args(argv)
    saida, cab = {}, {}
    try:
        if a.base_file and a.head_file:
            est = []
            for f in (a.base_file, a.head_file):
                try:
                    with open(f, 'rb') as fh: est.append(decodifica(fh.read(), f))
                except OSError as e: est.append(('erro', 'não foi possível ler %s: %s' % (f, e.strerror)))
            saida[a.head_file] = avalia_par(a.head_file, est[0], est[1])
        elif a.base and a.head:
            sb = resolve_ref(a.repo, a.base, 'base'); sh = resolve_ref(a.repo, a.head, 'head')    # validadas separadamente
            cab = {'base': sb, 'head': sh}
            caminhos = a.path or arquivos_alterados(a.repo, sb, sh)
            if not caminhos: raise GitErro('nenhum .html alterado entre as refs: sem evidência')
            for c in caminhos: saida[c] = avalia_par(c, le_arquivo(a.repo, sb, c), le_arquivo(a.repo, sh, c))
        else: ap.error('use --base/--head ou --base-file/--head-file')
    except (GitErro, UnicodeDecodeError, OSError) as e:
        print('INDETERMINADO / SEM EVIDÊNCIA: %s' % e); return 2
    codigo = pior({r['codigo'] for r in saida.values()})
    if a.json: print(json.dumps({'codigo': codigo, 'veredito': NOMES[codigo], 'refs': cab, 'arquivos': saida}, ensure_ascii=False, indent=1))
    else:
        if cab: print('base=%s head=%s' % (cab['base'], cab['head']))
        for nome, rel in saida.items(): print('\n'.join(texto_relatorio(nome, rel, a.completo)))
        print('\nVEREDITO GLOBAL: %s (exit %d)' % (NOMES[codigo], codigo))
        print('LIMITES: análise estática do HTML; sem CSS, altura real (SUB_MIN_H), DOM criado por JS (Layout V2), marcas/dados de alunos; grifos/notas/traços são mecanismos distintos (só o índice é avaliado); compatível ≠ seguro em produção.')
    return codigo


if __name__ == '__main__':
    sys.exit(main())
