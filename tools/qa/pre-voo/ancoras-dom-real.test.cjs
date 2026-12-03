#!/usr/bin/env node
/* Testes de ancoras-dom-real.cjs no Chromium REAL (Playwright do ambiente): fixtures sintéticas, repositório git TEMPORÁRIO, sem rede,
 * sem código das PRs, sem dados de alunos. Uma linha [PASS]/[FAIL] por verificação. Uso: node tools/qa/pre-voo/ancoras-dom-real.test.cjs */
'use strict';
const path = require('path'), os = require('os'), fs = require('fs'), cp = require('child_process');
const M = require('./ancoras-dom-real.cjs');
let ok = 0; const falhas = [];
function check(nome, cond, extra) { if (cond) { ok++; console.log('[PASS] ' + nome); } else { falhas.push(nome); console.log('[FAIL] ' + nome + ' :: ' + String(extra === undefined ? '' : (typeof extra === 'string' ? extra : JSON.stringify(extra))).slice(0, 500)); } }

const sec = (corpo, sid, rev) => '<!DOCTYPE html><html><body><section id="' + (sid || 's1') + '"' + (rev ? ' data-rm-content-rev="' + rev + '"' : '') + '>' + corpo + '</section></body></html>';
const p = (...t) => t.map((x) => '<p>' + x + '</p>').join('');

(async () => {
  let nav;
  try { nav = await M.Nav.abrir(); } catch (e) { console.log('[BLOQUEIO] navegador indisponível: ' + e.message); process.exit(2); }
  console.log('Chromium ' + nav.versao);
  const av = (b, h, o) => M.avaliaPar(nav, ['ok', b], ['ok', h], o || {});
  const sc = (r, id) => r.rel.secoes.find((s) => s.id === (id || 's1'));

  // ---- preservação: positivo e negativo no navegador
  let r = await av(sec(p('A', 'B', 'C')), sec(p('A', 'B', 'C')));
  check('idêntico → 0', r.rel.codigo === 0 && r.rel.veredito === 'COMPATIVEL', r.rel);
  r = await av(sec(p('A', 'B')), sec(p('A', 'B', 'C')));
  check('POSITIVO: apêndice no fim preserva índices antigos → 0, inserção fim', r.rel.codigo === 0 && sc(r).insercao === 'fim' && sc(r).inseridos.join() === '2', sc(r));
  r = await av(sec(p('A', 'B', 'C')), sec(p('A', 'NOVO', 'B', 'C')));
  check('NEGATIVO: inserção no meio da mesma tag → 1; B,C movidos', r.rel.codigo === 1 && sc(r).movidos.map((m) => m.antigo + '>' + m.novo).join() === '1>2,2>3', sc(r));
  r = await av(sec(p('A', 'B')), sec(p('B', 'A')));
  check('reordenação → 1', r.rel.codigo === 1 && (sc(r).movidos.length + sc(r).editados.length + sc(r).removidos.length) >= 1, sc(r));
  r = await av(sec(p('A', 'B', 'C')), sec(p('A', 'B')));
  check('remoção do fim → 1', r.rel.codigo === 1 && sc(r).removidos.join() === '2', sc(r));
  r = await av(sec('<h3>Velho</h3>' + p('A')), sec('<h3>Novo</h3>' + p('A')));
  check('h3 alterado no lugar → 1 (texto)', r.rel.codigo === 1 && sc(r).editados[0].causa === 'texto', sc(r));
  r = await av(sec(p('A') + '<h3>B</h3>'), sec(p('A') + '<p>Outro</p>'));
  check('troca de tag na posição → 1', r.rel.codigo === 1 && sc(r).substituidos.length === 1, sc(r));

  // ---- cópia repetida / ambiguidade
  r = await av(sec(p('Igual')), sec(p('Igual', 'Igual')));
  check('cópia idêntica no fim → 1 AMBÍGUO', r.rel.codigo === 1 && sc(r).ambiguos.length === 1, sc(r));
  r = await av(sec(p('Igual', 'Igual', 'Y')), sec(p('Igual', 'X', 'Igual', 'Y')));
  check('repetido com inserção no meio → 1', r.rel.codigo === 1, sc(r));
  r = await av(sec(p('Igual', 'Igual', 'Z')), sec(p('Igual', 'Igual', 'Z')));
  check('repetidos intactos → 0', r.rel.codigo === 0, sc(r));
  r = await av(sec('<p id="a1">Igual</p>'), sec('<p id="a1">Igual</p><p id="a2">Igual</p>'));
  check('cópia com id distinto no fim → 0', r.rel.codigo === 0 && sc(r).insercao === 'fim', sc(r));

  // ---- imagem / atributos exatos (sem normalizar)
  const fig = (src, alt) => '<figure><img src="' + src + '" alt="' + alt + '"><figcaption>Cap</figcaption></figure>' + p('A');
  r = await av(sec(fig('a.png', 'x')), sec(fig('b.png', 'x')));
  check('figure: src alterado → 1 (atributos)', r.rel.codigo === 1 && /atributos/.test(sc(r).editados[0].causa), sc(r));
  r = await av(sec(fig('a.png', 'x')), sec(fig('a.png', 'y')));
  check('figure: alt alterado → 1', r.rel.codigo === 1, sc(r));
  r = await av(sec('<p id="x y"><a href="/a b">t</a></p>'), sec('<p id="x y"><a href="/a b">t</a></p>'));
  check('id e href com espaço idênticos → 0', r.rel.codigo === 0, r.rel);
  r = await av(sec('<p id="x y"><a href="/a b">t</a></p>'), sec('<p id="x  y"><a href="/a b">t</a></p>'));
  check('id com espaço: 1 → 2 espaços detectado (sem normalizar) → 1', r.rel.codigo === 1, sc(r));
  r = await av(sec('<p><a href="/a b">t</a></p>'), sec('<p><a href="/a%20b">t</a></p>'));
  check('href espaço vs %20: sem normalizar de URL → 1', r.rel.codigo === 1, sc(r));
  r = await av(sec(p('A'), 'a b'), sec(p('A'), 'a b'));
  check('seção com id contendo espaço: lida e compatível; info registrada', r.rel.codigo === 0 && r.rel.secoes.length === 1, r.rel);

  // ---- apresentação: class/style/hidden separadas da estrutura
  r = await av(sec('<p class="a">A</p>'), sec('<p class="b">A</p>'));
  check('class alterada → 3 (apresentação alterada NÃO medida), estrutura intacta', r.rel.codigo === 3 && sc(r).preservados.length === 1 && r.extra.estados.apresentacao === 'ALTERADA_NAO_MEDIDA', r);
  r = await av(sec('<p>A</p>'), sec('<p hidden>A</p>'));
  check('hidden adicionado → 3', r.rel.codigo === 3, sc(r));
  r = await av(sec('<p>A</p>'), sec('<p style="height:5px">A</p>'));
  check('style alterado → 3', r.rel.codigo === 3, sc(r));
  check('aprovação de produção nunca declarada', r.extra.estados.aprovacao_producao === 'NAO_DECLARADA' && /NAO_AVALIADO/.test(r.extra.estados.grifos_notas_tracos), r.extra.estados);

  // ---- dimensões em fixture renderizada controlada (sem script da matéria)
  const css = '<style>p{margin:0;padding:0}.alto{height:60px}.baixo{height:10px}</style>';
  r = await av(sec(css + '<p class="alto">A</p>' + p('B')), sec(css + '<p class="baixo">A</p>' + p('B')), { medir: true });
  check('medição: altura 60→10 muda âncora (cai para a seção) → 3 e MEDIDO_EM_FIXTURE', r.extra.medida.estado === 'MEDIDO_EM_FIXTURE' && r.extra.medida.mudanca_de_ancora_por_altura_ou_visibilidade.length === 1 && r.rel.codigo === 3, r.extra.medida);
  r = await av(sec(css + '<p class="alto">A</p>'), sec(css + '<p class="alto" hidden>A</p>'), { medir: true });
  check('medição: hidden zera a caixa → mudança de âncora detectada', r.extra.medida.mudanca_de_ancora_por_altura_ou_visibilidade.length === 1, r.extra.medida);
  r = await av(sec(css + '<p class="alto">A</p>'), sec(css + '<p class="alto">A</p>'), { medir: true });
  check('medição: sem mudança → 0', r.rel.codigo === 0 && r.extra.medida.mudanca_de_ancora_por_altura_ou_visibilidade.length === 0, r.extra.medida);
  r = await av(sec('<script>1</script>' + p('A')), sec('<script>1</script>' + p('A')), { medir: true });
  check('medição recusada com script/recurso externo → NAO_MEDIDO (desconhecido ≠ aprovado)', r.extra.medida.estado === 'NAO_MEDIDO' && r.extra.estados.apresentacao === 'NAO_MEDIDO', r.extra);

  // ---- parser HTML5 real: casos que um parser aproximado erraria
  const selH = sec(p('A')) + '<select><section id="b"><p>y</p></section></select>';
  const dSel = await nav.analisar(selH); r = await av(sec(p('A')), selH);
  const presente = 'b' in dSel.secoes;
  check('select/section: resultado segue o DOM REAL deste Chromium (' + (presente ? 'seção mantida' : 'seção ignorada') + '; depende da versão do navegador)',
    presente ? (r.rel.codigo === 0 && r.rel.secoes_adicionadas.join() === 'b') : (r.rel.codigo === 2 && /IGNOROU/.test(r.rel.indeterminado.join())), { presente, rel: r.rel.veredito, ind: r.rel.indeterminado });
  const tplH = sec(p('A')) + '<template><section id="t"><p>y</p></section></template>';
  const dTpl = await nav.analisar(tplH); r = await av(sec(p('A')), tplH);
  check('<template> com section: o DOM real a mantém INERTE (fora de section[id] do documento)', !('t' in dTpl.secoes) && dTpl.templateComSub === 1, dTpl);
  check('<template> com section nova no head → INDETERMINADO exit 2 (não vira aprovação)', r.rel.codigo === 2 && /template/.test(r.rel.indeterminado.join()), r.rel);
  const dForm = await nav.analisar('<section id="f"><form><form><p>x</p></form></form></section>');
  check('form aninhado: o DOM real ignora o 2º <form> (fonte>DOM sem afetar SUB) — lista segue o DOM', dForm.secoes.f.lista.length === 1, dForm.secoes.f.lista);

  const svgH = sec('<svg viewBox="0 0 1 1"><text>t <span>s</span></text><p>escapa</p></svg>' + p('A'));
  const dom2 = await nav.analisar(svgH);
  check('svg com <p> dentro: o DOM real tira o <p> do svg e o conta ANTES de «A»', dom2.secoes.s1.lista.map((x) => x.tag + ':' + x.txt).join() === 'p:escapa,p:A', dom2.secoes.s1.lista);
  r = await av(sec(p('A')), svgH);
  check('svg/p escapa → índice de A desloca → 1', r.rel.codigo === 1 && sc(r).movidos.length === 1, sc(r));
  const svgSpan = sec('<svg viewBox="0 0 1 1"><text>t <span class="x">s</span></text></svg>' + p('A'));
  r = await av(svgSpan, svgSpan);
  check('svg/text com <span> (padrão do glossário real): igual nos dois lados → 0 (DOM real determina)', r.rel.codigo === 0, r.rel);
  const fost = sec('<table><p>fora</p><tr><td>c</td></tr></table>' + p('A'));
  const dom3 = await nav.analisar(fost);
  check('foster parenting: o DOM real põe o <p> ANTES da <table>', dom3.secoes.s1.lista.map((x) => x.tag).join() === 'p,table,p', dom3.secoes.s1.lista);
  r = await av(sec('<table><tr><td>c</td></tr></table>' + p('A')), fost);
  check('foster parenting desloca índices → 1', r.rel.codigo === 1 && sc(r).movidos.length === 2, sc(r));
  const stray = sec('<div>x</p>' + p('A') + '</div>');
  const dom4 = await nav.analisar(stray);
  check('</p> órfão: o DOM real cria <p> vazio (DOM > fonte)', dom4.diverg.p[0] === 1 && dom4.diverg.p[1] === 2, dom4.diverg);
  r = await av(sec(p('A')), stray);
  check('</p> órfão novo no head → INDETERMINADO exit 2 (parser criou elemento)', r.rel.codigo === 2 && /CRIOU/.test(r.rel.indeterminado.join()), r.rel);
  r = await av(sec(p('A')), sec(p('A')) + '<noscript><p>n</p></noscript>');
  check('<noscript> com bloco → INDETERMINADO (navegador real com scripts trata como texto)', r.rel.codigo === 2, r.rel);

  // ---- ids duplicados, content-rev, texto fora do seletor, seções
  const dup = '<section id="a"><p>X</p></section><section id="a"><p>Y</p></section>';
  r = await av('<section id="a"><p>X</p></section>', dup);
  check('id de seção duplicado no head → 1', r.rel.codigo === 1 && r.rel.ids_duplicados_head.includes('a'), r.rel);
  r = await av(dup, '<section id="a"><p>X</p></section>');
  check('id duplicado só na base → 1', r.rel.codigo === 1 && r.rel.ids_duplicados_base.includes('a'), r.rel);
  r = await av('<section id="a"><p>X</p></section>', '<section id="a"><p>X</p></section><div id="a">outro elemento com o mesmo id</div>');
  check('outro elemento com o id da seção (motor usa #id) → 1', r.rel.codigo === 1 && r.rel.ids_duplicados_head.includes('a'), r.rel);
  const REV = '2026-12-01';
  r = await av(sec(p('A')), sec(p('A'), 's1', REV)); check('content-rev adicionado → 1 (potencial)', r.rel.codigo === 1 && sc(r).rev_mudanca === 'adicionado', sc(r));
  r = await av(sec(p('A'), 's1', REV), sec(p('A'))); check('content-rev removido → 1', r.rel.codigo === 1 && sc(r).rev_mudanca === 'removido', sc(r));
  r = await av(sec(p('A'), 's1', REV), sec(p('A'), 's1', '2026-12-02')); check('content-rev alterado → 1', r.rel.codigo === 1 && sc(r).rev_mudanca === 'alterado', sc(r));
  r = await av(sec(p('A', 'B', 'C')), sec(p('A', 'N', 'B', 'C'), 's1', REV)); check('content-rev não salva inserção no meio', r.rel.codigo === 1 && sc(r).movidos.length === 2, sc(r));
  r = await av(sec(p('A')), sec(p('A') + '<div><span>solto novo</span></div>'));
  check('texto novo fora do seletor → 3', r.rel.codigo === 3 && sc(r).texto_fora_seletor.length === 1, sc(r));
  r = await av('<section id="a"><p>X</p></section><section id="b"><p>Y</p></section>', '<section id="a"><p>X</p></section>');
  check('seção removida → 1', r.rel.codigo === 1 && r.rel.secoes_removidas.join() === 'b', r.rel);
  r = await av('<section id="a"><p>X</p></section>', '<section id="a"><p>X</p></section><section id="c"><p>Z</p></section>');
  check('seção adicionada → 0', r.rel.codigo === 0 && r.rel.secoes_adicionadas.join() === 'c', r.rel);
  const aninh = '<section id="out"><p>1</p><section id="in"><p>2</p></section><p>3</p></section>';
  r = await av(aninh, '<section id="out"><p>1</p><section id="in"><p>NOVO</p><p>2</p></section><p>3</p></section>');
  check('inserção em seção interna desloca a externa → 1', r.rel.codigo === 1 && r.rel.secoes.some((s) => s.id === 'out' && s.status === 'INCOMPATIVEL'), r.rel.secoes.map((s) => s.id + ':' + s.status));
  r = await av('<section id="out"><p>1</p></section><section id="in"><p>2</p></section>', '<section id="out"><p>1</p><section id="in"><p>2</p></section></section>');
  check('seção reaninhada → 1', r.rel.codigo === 1, r.rel.secoes.map((s) => s.id + ':' + s.status));
  r = await av('<p>sem seção</p>', sec(p('A')));
  check('base sem seção → 2', r.rel.codigo === 2, r.rel);

  // ---- inertes: nada executa, nada é pedido
  const ant = nav.requisicoes.length;
  const hostil = sec(p('A') + '<script>document.title="EXECUTOU";window.__x=1</script><img src="http://exemplo.invalid/x.png" onerror="window.__x=2"><link rel="stylesheet" href="http://exemplo.invalid/a.css"><iframe src="http://exemplo.invalid/"></iframe><body onload="window.__x=3">');
  await av(hostil, hostil);
  const ex = await nav.page.evaluate(() => ({ t: document.title, x: window.__x }));
  check('HTML hostil como dado inerte: nenhum script/handler executou', ex.x === undefined && ex.t !== 'EXECUTOU', ex);
  check('nenhuma requisição externa (rede abortada e nada tentado)', nav.requisicoes.length === ant, nav.requisicoes);

  // ---- solução local: apêndice/seção nova anotável com paridade (fixture sintética)
  const baseS = sec(p('A', 'B', 'C'), 'sx'), cabecaMeio = sec(p('A', 'NOVO1', 'B', 'NOVO2', 'C'), 'sx');
  r = await av(baseS, cabecaMeio, { proposta: true });
  const pr = r.extra.proposta;
  check('proposta: head ruim é 1, relocação devolve compatível (0) com paridade', r.rel.codigo === 1 && pr.paridade === true && pr.codigo_pos === 0 && pr.status_pos === 'COMPATIVEL', pr);
  check('proposta: apêndice é <section id="sx-apendice"> com 2 elementos anotáveis', pr.secoes[0].apendice === 'sx-apendice' && pr.secoes[0].movidos === 2 && pr.secoes[0].anotaveisNoApendice === 2, pr.secoes);
  check('proposta: seção nova entra como adicionada e a base não é alterada', pr.secoes_adicionadas_pos.join() === 'sx-apendice', pr);
  const editado = sec(p('A', 'B-editado', 'C', 'NOVO'), 'sx');
  r = await av(baseS, editado, { proposta: true });
  check('proposta não esconde edição no lugar: relocação resolve o novo, mas o editado segue bloqueando', r.extra.proposta.codigo_pos === 1 && r.extra.proposta.bloqueios_restantes.some((b) => b.editados && b.editados.length === 1), r.extra.proposta);
  const comAntigoDentro = sec('<ul><li>A</li></ul>', 'sy');
  r = await av(comAntigoDentro, sec('<blockquote><p>N</p></blockquote><ul><li>A</li></ul>', 'sy'), { proposta: true });
  check('proposta: bloco novo que contém só elementos novos é relocável', r.extra.proposta.secoes[0].movidos === 1 && r.extra.proposta.codigo_pos === 0, r.extra.proposta);

  // ---- git (repositório temporário) e UTF-8 estrito
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'adr-test-'));
  const g = (...a) => cp.execFileSync('git', ['-C', d, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();
  g('init', '-q');
  const grava = (n, c) => { fs.mkdirSync(path.dirname(path.join(d, n)), { recursive: true }); fs.writeFileSync(path.join(d, n), c); };
  grava('ok.html', sec(p('A', 'B'))); grava('so-base.html', sec(p('A'))); grava('pasta com espaço/m.html', sec(p('A', 'B'))); grava('latin1.html', Buffer.from(sec(p('Ação')), 'latin1'));
  g('add', '-A'); g('commit', '-q', '-m', 'base'); const BASE = g('rev-parse', 'HEAD');
  grava('ok.html', sec(p('A', 'B', 'C'))); fs.unlinkSync(path.join(d, 'so-base.html')); grava('so-head.html', sec(p('N'))); grava('pasta com espaço/m.html', sec(p('A', 'X', 'B'))); grava('latin1.html', Buffer.from(sec(p('Ação', 'x')), 'latin1'));
  g('add', '-A'); g('commit', '-q', '-m', 'head'); const HEAD = g('rev-parse', 'HEAD');
  const cli = (...args) => { const x = cp.spawnSync('node', [path.join(__dirname, 'ancoras-dom-real.cjs'), '--repo', d, ...args], { encoding: 'utf8' }); return [x.status, x.stdout + x.stderr]; };
  let [c, o] = cli('--base', BASE, '--head', HEAD, '--path', 'ok.html'); check('git: apêndice → 0 e imprime SHAs + 0 requisições', c === 0 && o.includes(BASE) && o.includes(HEAD) && o.includes('"requisicoes_externas_tentadas":0'), o);
  [c, o] = cli('--base', BASE, '--head', HEAD, '--path', 'pasta com espaço/m.html'); check('git: caminho com espaços, inserção no meio → 1', c === 1 && o.includes('MOVIDOS'), o);
  [c, o] = cli('--base', 'nao-existe-xyz', '--head', HEAD, '--path', 'ok.html'); check('git: base inexistente + head válido → 2 (não vira arquivo novo)', c === 2 && /base/.test(o), o);
  [c, o] = cli('--base', BASE, '--head', 'nao-existe-xyz', '--path', 'ok.html'); check('git: head inexistente → 2', c === 2 && /head/.test(o), o);
  [c, o] = cli('--base', 'bad;ref', '--head', HEAD, '--path', 'ok.html'); check('git: ref com metacaracter → 2', c === 2, o);
  [c, o] = cli('--base', BASE + '^{tree}', '--head', HEAD, '--path', 'ok.html'); check('git: ref que não é nome simples → 2', c === 2, o);
  [c, o] = cli('--base', BASE, '--head', HEAD, '--path', '../ok.html'); check('git: caminho com .. → 2', c === 2, o);
  [c, o] = cli('--base', BASE, '--head', HEAD, '--path=-x.html'); check('git: caminho iniciando com - → 2', c === 2, o);
  [c, o] = cli('--base', BASE, '--head', HEAD, '--path', 'nunca-existiu.html'); check('git: ausente nas duas refs → 2', c === 2, o);
  [c, o] = cli('--base', BASE, '--head', HEAD, '--path', 'so-head.html'); check('git: ausência comprovada na base = ARQUIVO_NOVO → 0', c === 0 && o.includes('ARQUIVO_NOVO'), o);
  [c, o] = cli('--base', BASE, '--head', HEAD, '--path', 'so-base.html'); check('git: removido no head → 1', c === 1, o);
  [c, o] = cli('--base', BASE, '--head', HEAD, '--path', 'latin1.html'); check('git: não-UTF-8 → 2 (≠ arquivo ausente)', c === 2 && /UTF-8/.test(o), o);
  [c, o] = cli('--base', BASE, '--head', HEAD); check('git: autodetecção de .html alterados; pior caso 1 e latin1 aparece como UTF-8', c === 1 && /UTF-8/.test(o) && o.includes('so-base.html'), o);
  [c, o] = cli('--base', BASE, '--head', BASE); check('git: nenhum html alterado → 2', c === 2, o);
  [c, o] = cli('--base', BASE, '--head', HEAD, '--path', 'ok.html', '--json'); check('git: --json traz codigo/refs', c === 0 && o.includes('"codigo": 0'), o);
  [c, o] = cli('--base', BASE, '--head', HEAD, '--path', 'ok.html', '--path', 'nunca-existiu.html'); check('prioridade: 2 vence 0', c === 2, o);
  grava('t.html', sec(p('A'))); g('add', '-A'); g('commit', '-q', '-m', 'b2'); const B2 = g('rev-parse', 'HEAD');
  grava('t.html', sec(p('A') + '<div>novo solto</div>')); g('add', '-A'); g('commit', '-q', '-m', 'h2'); const H2 = g('rev-parse', 'HEAD');
  [c, o] = cli('--base', B2, '--head', H2, '--path', 't.html'); check('git: texto fora do seletor → 3', c === 3 && o.includes('NÃO APROVADO'), o);
  const fa = path.join(d, 'a.f'), fb = path.join(d, 'b.f'), fc = path.join(d, 'c.f');
  fs.writeFileSync(fa, sec(p('A', 'B'))); fs.writeFileSync(fb, sec(p('A', 'B', 'C'))); fs.writeFileSync(fc, Buffer.from([0xff, 0xfe, 0x3c]));
  [c, o] = cli('--base-file', fa, '--head-file', fb); check('arquivos: apêndice → 0', c === 0, o);
  [c, o] = cli('--base-file', fa, '--head-file', path.join(d, 'nao-existe.f')); check('arquivos: ausente → 2', c === 2, o);
  [c, o] = cli('--base-file', fa, '--head-file', fc); check('arquivos: não-UTF-8 → 2', c === 2, o);

  // ---- navegador indisponível = bloqueio declarado (nunca parser aproximado)
  const z = cp.spawnSync('node', [path.join(__dirname, 'ancoras-dom-real.cjs'), '--base-file', fa, '--head-file', fb], { encoding: 'utf8', env: Object.assign({}, process.env, { NODE_PATH: '/nonexistent', PLAYWRIGHT_BROWSERS_PATH: '/nonexistent' }) });
  check('sem Chromium utilizável → exit 2 declarando bloqueio (ou segue se o ambiente achar o navegador)', z.status === 2 ? /indispon/.test(z.stdout) : z.status === 0, z.stdout + z.stderr);

  await nav.fechar();
  console.log('\nRESUMO: ' + ok + ' verificações OK, ' + falhas.length + ' falhas');
  if (falhas.length) { console.log('FALHAS: ' + falhas.join('; ')); process.exit(1); }
  process.exit(0);
})().catch((e) => { console.error('ERRO NO TESTE: ' + (e && e.stack || e)); process.exit(1); });
