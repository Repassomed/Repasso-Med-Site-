import base64
import hashlib
import json
import os
import unittest
from unittest.mock import patch
import ponte as p

# Recorte fiel do HTML main: tab-semio2, section s2-b07 e SVG de congestão.
HTML = '<div class="tab-content rm-cuaderno" id="tab-semio2"><section class="container" id="s2-b07"><div class="illustration"><svg role="img" '+p.aria_attr(p.BEFORE)+'><text>Congestión</text></svg></div></section></div>'
HEAD = 'a'*40
ENV = {'GITHUB_REPOSITORY':p.REPO,'GITHUB_EVENT_NAME':'workflow_dispatch','GITHUB_REF':'refs/heads/main','GITHUB_ACTOR':p.OWNER,'GITHUB_TRIGGERING_ACTOR':p.OWNER,'GITHUB_RUN_ATTEMPT':'1','GITHUB_SHA':HEAD,'PUBLIC_ACK':'true','BRIDGE_ENABLED':'true','OLD_COORD':'false','OLD_BRIDGE':'false','OLD_RUNNER':'false'}

class Preparation(unittest.TestCase):
    def setup_api(self, html=HTML, user=None, task=None):
        user = user if user is not None else {'login':p.OWNER,'id':p.OWNER_ID,'type':'User'}
        task = task if task is not None else dict(p.TASK,id='RM-PUBLICO-1')
        raw=html.encode(); blob=hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()
        def api(endpoint,*args,**kwargs):
            if endpoint=='': return {'full_name':p.REPO,'owner':{'id':p.OWNER_ID},'private':False,'default_branch':'main'}
            if endpoint=='issues/123': return {'state':'open','labels':[],'user':user,'body':p.MARK+'\n'+json.dumps(task)}
            if endpoint.startswith('issues/123/comments'): return [[]]
            if endpoint=='git/ref/heads/main': return {'object':{'sha':HEAD}}
            if endpoint.startswith('pulls?'): return []
            if endpoint.startswith('contents/'): return {'path':p.FILE,'type':'file','encoding':'base64','content':base64.b64encode(raw).decode(),'sha':blob}
            raise AssertionError('API inesperada')
        return api
    def prepare(self, api, **env):
        with patch.dict(os.environ,dict(ENV,**env),clear=True), patch.object(p,'gh',side_effect=api), patch.object(p,'post') as write:
            try: return p.prepare('123')
            finally: write.assert_not_called()
    def test_public_authorized(self):
        self.assertEqual(self.prepare(self.setup_api()),{'id':'RM-PUBLICO-1','numero':'123','head':HEAD,'correcao':False})
    def test_unauthorized_dispatch(self):
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(),GITHUB_ACTOR='stranger')
    def test_unauthorized_author(self):
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(user={'login':p.OWNER,'id':123,'type':'Bot'}))
    def test_outside_file(self):
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(task=dict(p.TASK,id='RM-PUBLICO-1',arquivos=['index.html'])))
    def test_wrong_block(self):
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(html=HTML.replace('s2-b07','s2-b08')))
    def test_duplicate(self):
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(html=HTML+HTML))
    def test_rejects_visible_text(self):
        html = HTML.replace(p.aria_attr(p.BEFORE), '').replace('Congestión', p.aria_attr(p.BEFORE))
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(html=html))
    def test_rejects_duplicate_attribute(self):
        html = HTML.replace('role="img"', 'role="img" aria-label="outro"')
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(html=html))
    def test_private_source(self):
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(task=dict(p.TASK,id='RM-PUBLICO-1',fontes=[{'arquivo':'private.pdf','referencia':'Drive'}])))
    def test_no_ack(self):
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(),PUBLIC_ACK='false')
    def test_rerun(self):
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(),GITHUB_RUN_ATTEMPT='2')
    def test_old_bridge(self):
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(),OLD_BRIDGE='true')
    def test_wrong_ref(self):
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(),GITHUB_REF='refs/heads/other')
    def test_private_field(self):
        with self.assertRaises(SystemExit): self.prepare(self.setup_api(task=dict(p.TASK,id='RM-PUBLICO-1',publico=False)))

if __name__ == '__main__': unittest.main()
