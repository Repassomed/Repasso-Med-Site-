#!/usr/bin/env python3
"""PRÉ-VOO · COMPATIBILIDADE ESTRITA DE ÂNCORAS ENTRE DUAS VERSÕES DE UM HTML (somente leitura, sem rede, sem executar código das versões comparadas).

O QUE REPRODUZ (motor real: Repasso-Med-Site--main/Atual - Copia/assets/rm-tools-v2.js, linhas 1160-1235):
  · ANCHOR_SEL = 'section[id]'  ·  SUB_SEL = 'p,li,h2,h3,h4,h5,table,figure,blockquote'
  · o traço/nota guarda «secId>i», onde i é a posição, EM ORDEM DE DOCUMENTO, do elemento dentro de `section.querySelectorAll(SUB_SEL)`
    (inclui elementos aninhados — p dentro de li — e os de secções aninhadas; elDeAnchor devolve lista[i] || a própria secção).
  · O verificador compara, por <section id>, a lista ANTIGA com a NOVA e classifica CADA índice antigo:
      PRESERVADO        mesma posição, mesma tag e mesmo texto normalizado;
      MOVIDO            o mesmo (tag, texto) existe numa posição diferente e é ÚNICO nos dois lados (o traço passaria a apontar para o vizinho);
      AMBIGUO           (tag, texto) repetido (na lista antiga ou na nova): não há como provar que elemento é o «mesmo»;
      EDITADO_NO_LUGAR  mesma tag e posição, texto diferente (o traço continua ali, mas sobre outro texto);
      SUBSTITUIDO       posição ocupada por outra tag/elemento sem correspondência;
      REMOVIDO          o índice deixou de existir (o motor cai silenciosamente na secção inteira).
    e o que foi INSERIDO: FIM (todos os índices antigos preservados e só há elementos novos depois do último) ou MEIO.
  · Secções: REMOVIDA, ADICIONADA, id DUPLICADO (querySelector escolhe a primeira), e mudança de `data-rm-content-rev` (declarada, NUNCA aceita como preservação).
  · Texto novo NÃO ANOTÁVEL: texto que aparece na versão nova fora de qualquer elemento de SUB_SEL (div/span/b soltos) e que a base não tinha.
FAIL-CLOSED: sem secções na base, HTML ilegível, ref inexistente ou arquivo ausente → exit 2 (sem evidência ≠ compatível).
Saída: 0 = todas as secções COMPATÍVEIS (com ou sem avisos de texto não anotável) · 1 = alguma INCOMPATÍVEL · 2 = sem evidência/erro.
NÃO FAZ: não lê banco, alunos, marcas, snapshots nem flags; não mede altura real (SUB_MIN_H=36 do motor é runtime); não vê DOM criado por JS (Layout V2/`data-rm-ui`);
não distingue grifos (por texto/bloco), notas e traços (por índice) — ver docs/pre-voo-caneta-layout/COMPATIBILIDADE-ANCORAS-ESTRITA.md.

Uso:
  python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.py --base REF --head REF [--path caminho.html ...] [--json] [--completo]
  python3 -I tools/qa/pre-voo/compatibilidade-ancoras-estrita.py --base-file A.html --head-file B.html [--json]
Sem --path, usa os *.html alterados entre as refs (git diff --name-only). Refs só são LIDAS com `git show REF:caminho`.
"""
import argparse, difflib, hashlib, json, re, subprocess, sys
from html.parser import HTMLParser

SUB = {'p', 'li', 'h2', 'h3', 'h4', 'h5', 'table', 'figure', 'blockquote'}
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'}
RAW = {'script', 'style', 'template', 'svg', 'textarea', 'title'}   # texto fora da conta de «anotável»; template/script não entram em querySelectorAll do motor
CLOSE_P = {'address', 'article', 'aside', 'blockquote', 'details', 'div', 'dl', 'fieldset', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr',
           'main', 'nav', 'ol', 'p', 'pre', 'section', 'table', 'ul', 'li'}


class No:
    __slots__ = ('tag', 'attrs', 'pai', 'filhos', 'inerte')
    def __init__(s, tag, attrs, pai): s.tag, s.attrs, s.pai, s.filhos, s.inerte = tag, dict(attrs), pai, [], bool(pai and pai.inerte)


class Arvore(HTMLParser):
    """Árvore mínima com fechamento implícito de <p> e <li> (o essencial do HTML5 para a ordem dos elementos). Não executa nada."""
    def __init__(s):
        super().__init__(convert_charrefs=True)
        s.raiz = No('#raiz', {}, None); s.pilha = [s.raiz]
    def _fecha_ate(s, pred):
        for k in range(len(s.pilha) - 1, 0, -1):
            if pred(s.pilha[k]): del s.pilha[k:]; return
    def handle_starttag(s, tag, attrs):
        if tag in CLOSE_P:
            for k in range(len(s.pilha) - 1, 0, -1):
                t = s.pilha[k].tag
                if t == 'p': del s.pilha[k:]; break
                if t in ('li', 'td', 'th', 'div', 'section', 'blockquote', 'figure', 'table', 'details', 'ul', 'ol'): break
        if tag == 'li':
            for k in range(len(s.pilha) - 1, 0, -1):
                t = s.pilha[k].tag
                if t == 'li': del s.pilha[k:]; break
                if t in ('ul', 'ol'): break
        n = No(tag, attrs, s.pilha[-1]); s.pilha[-1].filhos.append(n)
        if tag in ('template', 'script', 'style') or (tag == 'svg'): n.inerte = tag in ('template',) or n.inerte
        if tag not in VOID: s.pilha.append(n)
    def handle_startendtag(s, tag, attrs):
        n = No(tag, attrs, s.pilha[-1]); s.pilha[-1].filhos.append(n)
        if tag not in VOID and tag in ('div', 'span', 'section', 'p', 'li'): pass  # <x/> em HTML é aberto; não empilhar mantém o comportamento conservador
    def handle_endtag(s, tag):
        if tag in VOID: return
        for k in range(len(s.pilha) - 1, 0, -1):
            if s.pilha[k].tag == tag: del s.pilha[k:]; return
    def handle_data(s, d):
        if s.pilha[-1].tag in ('script', 'style'): return
        s.pilha[-1].filhos.append(d)


def norm(t): return re.sub(r'\s+', ' ', t).strip()


def texto(no):
    out = []
    def rec(n):
        for f in n.filhos:
            if isinstance(f, str): out.append(f)
            elif f.tag not in ('script', 'style', 'template'): rec(f)
    rec(no); return norm(''.join(out))


def analisa(html):
    """→ {'secoes': {id: {'lista': [(tag, texto, sha)], 'nao_anotavel': [texto], 'rev': str|None}}, 'duplicados': [ids], 'ordem': [ids]}"""
    p = Arvore(); p.feed(html); p.close()
    secoes, dup, ordem = {}, [], []
    def rec(n, pilha_sec, em_sub, em_raw):
        for f in n.filhos:
            if isinstance(f, str):
                t = norm(f)
                if t and pilha_sec and not em_sub and not em_raw and not n.inerte and n.tag not in ('script', 'style'): secoes[pilha_sec[-1]]['nao_anotavel'].append(t)
                continue
            if f.inerte or f.tag in ('template', 'script', 'style'): continue
            nova = pilha_sec
            if f.tag == 'section' and 'id' in f.attrs:
                sid = f.attrs.get('id') or ''
                if sid in secoes: dup.append(sid)
                else: secoes[sid] = {'lista': [], 'nao_anotavel': [], 'rev': f.attrs.get('data-rm-content-rev')}; ordem.append(sid)
                nova = pilha_sec + [sid]
            sub = f.tag in SUB
            if sub:
                tx = texto(f); item = (f.tag, tx, hashlib.sha1((f.tag + '\0' + tx).encode()).hexdigest()[:10])
                for sid in set(nova):
                    if sid in secoes: secoes[sid]['lista'].append(item)
            rec(f, nova, em_sub or sub, em_raw or f.tag in RAW)
    rec(p.raiz, [], False, False)
    return {'secoes': secoes, 'duplicados': sorted(set(dup)), 'ordem': ordem}


def compara_secao(sid, a, b):
    L, M = a['lista'], b['lista']
    fl, fm = [x[2] for x in L], [x[2] for x in M]
    r = {'id': sid, 'antigos': len(L), 'novos': len(M), 'preservados': [], 'movidos': [], 'ambiguos': [], 'editados_no_lugar': [], 'substituidos': [], 'removidos': [], 'inseridos': [],
         'insercao': 'nenhuma', 'texto_novo_nao_anotavel': [], 'rev_base': a['rev'], 'rev_head': b['rev'], 'avisos': []}
    for i, f in enumerate(fl):
        if i < len(fm) and fm[i] == f: r['preservados'].append(i); continue
        cand = [j for j, g in enumerate(fm) if g == f]
        if cand and (fl.count(f) > 1 or len(cand) > 1): r['ambiguos'].append({'antigo': i, 'candidatos_novos': cand, 'tag': L[i][0], 'texto': L[i][1][:60]})
        elif len(cand) == 1: r['movidos'].append({'antigo': i, 'novo': cand[0], 'tag': L[i][0], 'texto': L[i][1][:60]})
        elif i < len(fm):
            if M[i][0] == L[i][0]:
                r['editados_no_lugar'].append({'indice': i, 'tag': L[i][0], 'similaridade': round(difflib.SequenceMatcher(None, L[i][1], M[i][1]).ratio(), 2), 'antes': L[i][1][:60], 'depois': M[i][1][:60]})
            else: r['substituidos'].append({'indice': i, 'antes': L[i][0] + ':' + L[i][1][:40], 'depois': M[i][0] + ':' + M[i][1][:40]})
        else: r['removidos'].append(i)
    antigos_ok = len(r['preservados']) == len(L)
    if len(M) > len(L) or not antigos_ok:
        usados = set(r['preservados']) | {m['novo'] for m in r['movidos']}
        r['inseridos'] = [j for j in range(len(M)) if j not in usados][:200]
    if len(M) > len(L) and antigos_ok: r['insercao'] = 'fim'
    elif not antigos_ok and (len(M) > len(L) or r['movidos'] or r['ambiguos']): r['insercao'] = 'meio'
    na = {}
    for t in a['nao_anotavel']: na[t] = na.get(t, 0) + 1
    for t in b['nao_anotavel']:
        if na.get(t, 0) > 0: na[t] -= 1
        else: r['texto_novo_nao_anotavel'].append(t[:90])
    if (b['rev'] or None) != (a['rev'] or None): r['avisos'].append('data-rm-content-rev mudou (%r → %r): declarado, NÃO aceito como preservação' % (a['rev'], b['rev']))
    if sum(1 for x in fl if fl.count(x) > 1): r['avisos'].append('texto repetido na lista antiga: preservação só por posição; qualquer movimento seria ambíguo')
    r['status'] = 'COMPATIVEL' if (antigos_ok) else 'INCOMPATIVEL'
    if r['status'] == 'COMPATIVEL' and r['texto_novo_nao_anotavel']: r['status'] = 'COMPATIVEL_COM_AVISOS'
    return r


def compara(base_html, head_html):
    A, B = analisa(base_html), analisa(head_html)
    rel = {'secoes': [], 'secoes_removidas': [], 'secoes_adicionadas': [], 'ids_duplicados_base': A['duplicados'], 'ids_duplicados_head': B['duplicados'], 'erros': []}
    if not A['secoes']: rel['erros'].append('base sem <section id>: nenhuma evidência de âncoras (fail-closed)')
    for sid in A['ordem']:
        if sid not in B['secoes']: rel['secoes_removidas'].append(sid); continue
        rel['secoes'].append(compara_secao(sid, A['secoes'][sid], B['secoes'][sid]))
    rel['secoes_adicionadas'] = [s for s in B['ordem'] if s not in A['secoes']]
    inc = [s for s in rel['secoes'] if s['status'] == 'INCOMPATIVEL']
    if rel['erros']: rel['veredito'], rel['codigo'] = 'SEM_EVIDENCIA', 2
    elif inc or rel['secoes_removidas'] or rel['ids_duplicados_head'] or (set(rel['ids_duplicados_base']) and False):
        rel['veredito'], rel['codigo'] = 'INCOMPATIVEL', 1
    else:
        rel['veredito'] = 'COMPATIVEL_COM_AVISOS' if any(s['status'] == 'COMPATIVEL_COM_AVISOS' or s['avisos'] for s in rel['secoes']) or rel['secoes_adicionadas'] else 'COMPATIVEL'; rel['codigo'] = 0
    return rel


def git_show(ref, caminho):
    if not re.fullmatch(r'[0-9A-Za-z][0-9A-Za-z._/\-]*', ref) or caminho.startswith('-'): raise ValueError('ref/caminho inválido: %r %r' % (ref, caminho))
    r = subprocess.run(['git', 'show', '%s:%s' % (ref, caminho)], capture_output=True)
    if r.returncode: return None
    return r.stdout.decode('utf-8', 'replace')


def arquivos_alterados(base, head):
    for x in (base, head):
        if not re.fullmatch(r'[0-9A-Za-z][0-9A-Za-z._/\-]*', x): raise ValueError('ref inválida: %r' % x)
    r = subprocess.run(['git', 'diff', '--name-only', base, head], capture_output=True, text=True)
    if r.returncode: raise ValueError('git diff falhou')
    return [l for l in r.stdout.splitlines() if l.endswith('.html')]


def texto_relatorio(nome, rel, completo):
    L = ['## %s — %s' % (nome, rel['veredito'])]
    for e in rel['erros']: L.append('  ERRO: ' + e)
    for k, tit in (('secoes_removidas', 'secções REMOVIDAS'), ('secoes_adicionadas', 'secções adicionadas'), ('ids_duplicados_head', 'ids de secção DUPLICADOS na versão nova'), ('ids_duplicados_base', 'ids duplicados na base')):
        if rel[k]: L.append('  %s: %s' % (tit, ', '.join(rel[k])))
    for s in rel['secoes']:
        if s['status'] == 'COMPATIVEL' and not s['avisos'] and not completo and s['insercao'] == 'nenhuma': continue
        lim = None if completo else 8
        L.append('  [%s] %s: antigos=%d novos=%d preservados=%d inserção=%s' % (s['status'], s['id'], s['antigos'], s['novos'], len(s['preservados']), s['insercao']))
        for k, tit in (('movidos', 'MOVIDOS'), ('ambiguos', 'AMBÍGUOS'), ('editados_no_lugar', 'EDITADOS NO LUGAR'), ('substituidos', 'SUBSTITUÍDOS')):
            if s[k]: L.append('      %s (%d): %s' % (tit, len(s[k]), '; '.join(json.dumps(x, ensure_ascii=False) for x in s[k][:lim or None])))
        if s['removidos']: L.append('      REMOVIDOS (%d): índices %s' % (len(s['removidos']), s['removidos'][:lim or None]))
        if s['texto_novo_nao_anotavel']: L.append('      texto novo NÃO ANOTÁVEL (%d blocos): %s' % (len(s['texto_novo_nao_anotavel']), ' | '.join(s['texto_novo_nao_anotavel'][:3])))
        for a in s['avisos']: L.append('      aviso: ' + a)
    return L


def main(argv=None):
    ap = argparse.ArgumentParser(description='Compatibilidade estrita de âncoras (somente leitura).')
    ap.add_argument('--base'); ap.add_argument('--head'); ap.add_argument('--path', action='append', default=[])
    ap.add_argument('--base-file'); ap.add_argument('--head-file'); ap.add_argument('--json', action='store_true'); ap.add_argument('--completo', action='store_true')
    a = ap.parse_args(argv)
    pares = []
    try:
        if a.base_file and a.head_file:
            pares.append((a.head_file, open(a.base_file, encoding='utf-8').read(), open(a.head_file, encoding='utf-8').read()))
        elif a.base and a.head:
            caminhos = a.path or arquivos_alterados(a.base, a.head)
            if not caminhos: print('SEM_EVIDENCIA: nenhum .html alterado entre as refs (fail-closed)'); return 2
            for c in caminhos:
                b, h = git_show(a.base, c), git_show(a.head, c)
                pares.append((c, b, h))
        else:
            ap.error('use --base/--head ou --base-file/--head-file')
    except (OSError, ValueError) as e:
        print('SEM_EVIDENCIA: ' + str(e)); return 2
    saida, codigo = {}, 0
    for nome, b, h in pares:
        if b is None and h is None: rel = {'veredito': 'SEM_EVIDENCIA', 'codigo': 2, 'erros': ['arquivo ausente nas duas versões'], 'secoes': [], 'secoes_removidas': [], 'secoes_adicionadas': [], 'ids_duplicados_base': [], 'ids_duplicados_head': []}
        elif b is None: rel = {'veredito': 'COMPATIVEL_COM_AVISOS', 'codigo': 0, 'erros': [], 'secoes': [], 'secoes_removidas': [], 'secoes_adicionadas': ['(arquivo novo: sem âncoras anteriores a preservar)'], 'ids_duplicados_base': [], 'ids_duplicados_head': []}
        elif h is None: rel = {'veredito': 'INCOMPATIVEL', 'codigo': 1, 'erros': ['arquivo removido na versão nova'], 'secoes': [], 'secoes_removidas': [], 'secoes_adicionadas': [], 'ids_duplicados_base': [], 'ids_duplicados_head': []}
        else: rel = compara(b, h)
        saida[nome] = rel; codigo = max(codigo, rel['codigo'])
    if a.json: print(json.dumps({'codigo': codigo, 'arquivos': saida}, ensure_ascii=False, indent=1))
    else:
        for nome, rel in saida.items():
            print('\n'.join(texto_relatorio(nome, rel, a.completo)))
        print('\nVEREDITO GLOBAL: %s (exit %d)' % ({0: 'COMPATÍVEL', 1: 'INCOMPATÍVEL', 2: 'SEM EVIDÊNCIA'}[codigo], codigo))
        print('LIMITES: sem altura real (SUB_MIN_H), sem DOM criado por JS, sem dados de alunos; grifos (texto/bloco), notas e traços (índice) não são distinguidos; compatível ≠ seguro em produção.')
    return codigo


if __name__ == '__main__':
    sys.exit(main())
