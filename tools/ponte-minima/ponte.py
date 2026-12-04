"""Piloto público: somente a correção textual previamente delimitada."""
import base64
import hashlib
import json
import os
import re
import subprocess
import sys
from html.parser import HTMLParser
from urllib.parse import quote

REPO = 'Repassomed/Repasso-Med-Site-'
OWNER = 'Repassomed'
OWNER_ID = 309948376
FILE = 'Repasso-Med-Site--main/Atual - Copia/netlify/functions/materias-privadas/semiologia-ii.html'
MARK = '<!-- RM-PONTE-TAREFA -->'
BEFORE = 'Hacia dónde se congestiona la sangre: la insuficiencia izquierda congestiona el pulmón (disnea, ortopnea, disnea paroxística nocturna, estertores, edema agudo de pulmón) y la derecha congestiona el cuerpo (edema de miembros inferiores, ingurgitación yugular, hepatomegalia, reflujo hepatoyugular)'
AFTER = 'Congestión en la insuficiencia cardíaca. Izquierda: congestión pulmonar con disnea, ortopnea, disnea paroxística nocturna, estertores y edema agudo de pulmón. Derecha: congestión sistémica con edema de miembros inferiores, ingurgitación yugular, hepatomegalia y reflujo hepatoyugular.'
TASK = {
    'materia': 'semiologia-ii', 'bloco': 's2-b07', 'arquivos': [FILE],
    'objetivo': 'Melhorar a acessibilidade da ilustração sem mudar seu significado.',
    'fontes': [{'arquivo': FILE, 'referencia': 's2-b07; rótulo acessível público da ilustração'}],
    'preservar': 'Texto visível, estrutura HTML/SVG, IDs, âncoras, conteúdo clínico, banco, grifos, notas e traços.',
    'aceite': 'Alterar apenas o valor de aria-label do SVG autorizado, sem mudar estrutura ou conceito.',
    'trecho_antes': BEFORE, 'trecho_depois': AFTER,
    'publico': True, 'reserva_central_67': True,
}


def require(ok, message):
    if not ok:
        raise SystemExit(message)


def gh(endpoint, *args, data=None):
    p = subprocess.run(['gh', 'api', f'repos/{REPO}/{endpoint}'.rstrip('/'), *args],
                       input=None if data is None else json.dumps(data), text=True, capture_output=True)
    require(p.returncode == 0, 'Falha GitHub; reconciliar, sem reenvio automático.')
    return json.loads(p.stdout)


def post(endpoint, data):
    return gh(endpoint, '--method', 'POST', '--input', '-', data=data)


def out(name, value):
    with open(os.environ['GITHUB_OUTPUT'], 'a', encoding='utf-8') as f:
        f.write(name + '=' + value + '\n')


def sha_ok(s):
    return isinstance(s, str) and re.fullmatch('[a-f0-9]{40}', s)


def gate():
    require(all(os.environ.get(k) == v for k, v in {
        'GITHUB_REPOSITORY': REPO, 'GITHUB_EVENT_NAME': 'workflow_dispatch',
        'GITHUB_REF': 'refs/heads/main', 'GITHUB_ACTOR': OWNER,
        'GITHUB_TRIGGERING_ACTOR': OWNER, 'GITHUB_RUN_ATTEMPT': '1',
        'PUBLIC_ACK': 'true', 'BRIDGE_ENABLED': 'true',
    }.items()), 'Despacho não autorizado.')
    require(all(os.environ.get(k) != 'true' for k in ('OLD_COORD', 'OLD_BRIDGE', 'OLD_RUNNER')), 'Ponte antiga habilitada.')
    repo = gh('')
    require(repo['full_name'] == REPO and repo['owner']['id'] == OWNER_ID and repo['private'] is False and repo['default_branch'] == 'main', 'Repositório público autorizado divergente.')


def authorized(obj):
    u = obj.get('user') or {}
    return u.get('login') == OWNER and u.get('id') == OWNER_ID and u.get('type') == 'User' and isinstance(obj.get('body'), str) and obj['body'].startswith(MARK+'\n')


def parse_task(body):
    try:
        t = json.loads(body[len(MARK):].strip())
    except (ValueError, TypeError):
        raise SystemExit('Registro de tarefa inválido.') from None
    require(isinstance(t, dict) and set(t) == set(TASK) | {'id'}, 'Campos fora do escopo.')
    require(isinstance(t['id'], str) and re.fullmatch(r'RM-PUBLICO-[0-9]{1,8}', t['id']), 'ID inválido.')
    require(all(type(t[k]) is type(v) and t[k] == v for k, v in TASK.items()), 'Escopo, fonte ou declaração pública inválidos.')
    return t['id']


def aria_attr(value):
    return 'aria-label="' + value + '"'


class Scope(HTMLParser):
    VOID = set('area base br col embed hr img input link meta param source track wbr'.split())
    FORBIDDEN = set('script style textarea title template noscript svg button input select option form a'.split())
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.stack, self.hits, self.blocks, self.tabs = [], 0, 0, 0
    def handle_starttag(self, tag, attrs):
        raw = self.get_starttag_text()
        labels = [v for k, v in attrs if k == 'aria-label']
        attrs = dict(attrs)
        if tag == 'svg' and labels == [BEFORE] and attrs.get('role') == 'img':
            tabs = [a.get('id') for _, a in self.stack if (a.get('id') or '').startswith('tab-')]
            blocks = [a.get('id') for t, a in self.stack if t == 'section']
            parent = self.stack[-1] if self.stack else ('', {})
            if (tabs == ['tab-semio2'] and blocks == ['s2-b07']
                    and parent[0] == 'div' and 'illustration' in (parent[1].get('class') or '').split()
                    and not any(t in self.FORBIDDEN for t, _ in self.stack)
                    and len(re.findall(r'(?<=\s)'+re.escape(aria_attr(BEFORE))+r'(?=\s|>)', raw)) == 1):
                self.hits += 1
        self.blocks += attrs.get('id') == 's2-b07'
        self.tabs += attrs.get('id') == 'tab-semio2'
        if tag not in self.VOID:
            self.stack.append((tag, attrs))
    def handle_startendtag(self, tag, attrs):
        pass
    def handle_endtag(self, tag):
        for i in range(len(self.stack)-1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]; break


def check_text(html):
    require(html.count(aria_attr(BEFORE)) == 1 and aria_attr(AFTER) not in html, 'Atributo ausente, duplicado ou já corrigido.')
    p = Scope(); p.feed(html); p.close()
    require((p.hits, p.blocks, p.tabs) == (1, 1, 1), 'Aba, bloco ou atributo aria-label não comprovados.')


def read_target(head):
    require(sha_ok(head), 'Commit inválido.')
    obj = gh('contents/'+quote(FILE, safe='/')+'?ref='+head)
    require(obj.get('path') == FILE and obj.get('type') == 'file' and obj.get('encoding') == 'base64', 'Arquivo público permitido indisponível.')
    raw = base64.b64decode(obj['content'])
    require(hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest() == obj.get('sha'), 'Blob divergente.')
    return raw.decode('utf-8')


def check_pr(num):
    p = gh('pulls/'+num)
    require(p['state'] == 'open' and p['base']['ref'] == 'main' and p['head']['repo'] and p['head']['repo']['full_name'] == REPO and p['head']['ref'] != 'main', 'PR incompatível.')
    require('coordinator:hold' not in [x['name'] for x in p['labels']], 'PR em HOLD.')
    pages = gh('pulls/'+num+'/files?per_page=100', '--paginate', '--slurp')
    require({f['filename'] for page in pages for f in page} == {FILE}, 'PR existente fora do escopo do piloto.')
    return p['head']['ref'], p['head']['sha']


def prepare(num):
    gate()
    require(re.fullmatch(r'[1-9][0-9]{0,8}', num) and num not in ('3','67','838'), 'Número inválido ou protegido.')
    item = gh('issues/'+num)
    require(item['state'] == 'open' and 'coordinator:hold' not in [x['name'] for x in item['labels']], 'Tarefa fechada ou em HOLD.')
    records = [item['body']] if authorized(item) else []
    for page in gh('issues/'+num+'/comments?per_page=100', '--paginate', '--slurp'):
        records.extend(c['body'] for c in page if authorized(c))
    require(records, 'Sem registro autorizado.')
    tid = parse_task(records[-1])
    main = gh('git/ref/heads/main')['object']['sha']
    require(main == os.environ['GITHUB_SHA'] and sha_ok(main), 'main mudou; reconciliar.')
    correction = bool(item.get('pull_request'))
    if correction:
        _, head = check_pr(num)
    else:
        head = main
        require(not gh('pulls?state=all&head=Repassomed:rm-ponte%2Fissue-'+num), 'Já existe PR para a issue.')
    check_text(read_target(head))
    return {'id': tid, 'numero': num, 'head': head, 'correcao': correction}


def plan():
    t = prepare(os.environ['NUMERO'])
    post('git/refs', {'ref': 'refs/tags/rm-ponte-claim/'+t['id'], 'sha': t['head']})
    out('plan', json.dumps(t, separators=(',', ':')))
    print('Preparação aprovada; ID reservado. Nenhum conteúdo de tarefa no log.')


def deliver():
    gate()
    t = json.loads(os.environ['PLAN'])
    require(t == prepare(t['numero']), 'Tarefa ou HEAD mudou; reconciliar.')
    require(gh('git/ref/tags/rm-ponte-claim/'+t['id'])['object']['sha'] == t['head'], 'Reserva divergente.')
    result = json.loads(os.environ['RESULT'])
    require(result in ({'status':'entrega'}, {'status':'bloqueado'}), 'Resultado fora do contrato.')
    if result['status'] == 'bloqueado':
        post('issues/'+t['numero']+'/comments', {'body': '<!-- RM-PONTE-BLOQUEADO -->\nID: '+t['id']+'\nSem alteração. Dot deve reconciliar; sem reenvio.'})
        return
    head = t['head']; html = read_target(head); check_text(html)
    new = html.replace(aria_attr(BEFORE), aria_attr(AFTER), 1)
    base = gh('git/commits/'+head)['tree']['sha']
    blob = post('git/blobs', {'content': base64.b64encode(new.encode()).decode(), 'encoding':'base64'})['sha']
    tree = post('git/trees', {'base_tree':base, 'tree':[{'path':FILE,'mode':'100644','type':'blob','sha':blob}]})['sha']
    commit = post('git/commits', {'message':t['id']+': descrição acessível da ilustração', 'tree':tree,'parents':[head]})['sha']
    require(sha_ok(commit), 'Commit inválido.')
    if t['correcao']:
        branch, current = check_pr(t['numero'])
        require(current == head and branch != 'main', 'PR mudou; reconciliar.')
        gh('git/refs/heads/'+quote(branch,safe='/'), '--method','PATCH','--input','-',data={'sha':commit,'force':False})
    else:
        branch = 'rm-ponte/issue-'+t['numero']
        require(gh('git/ref/heads/main')['object']['sha'] == head, 'main mudou; reconciliar.')
        post('git/refs', {'ref':'refs/heads/'+branch,'sha':commit})
    body = ('<!-- RM-PONTE-ENTREGA -->\nID: '+t['id']+'\nCommit: '+commit+'\nMatéria: Semiología II; bloco s2-b07.\nArquivos permitidos:\n- `'+FILE+'`\nFonte: rótulo acessível público. Alteração: só o valor de aria-label do SVG.\nValidação: unicidade, aba/bloco/elemento e blob; sem mudança de texto visível ou estrutura. QA de annotation-safety, Guard e auditoria independente pendentes.\nSTATUS: AGUARDANDO AUDITORIA DOT. Só José mescla e publica.')
    if t['correcao']:
        post('issues/'+t['numero']+'/comments', {'body':body})
    else:
        post('pulls', {'title':t['id']+' — Semiología II', 'head':branch,'base':'main','draft':True,'body':body+'\nRefs #'+t['numero']})


if __name__ == '__main__':
    require(len(sys.argv)==2 and sys.argv[1] in ('plan','deliver'), 'Comando inválido.')
    globals()[sys.argv[1]]()
