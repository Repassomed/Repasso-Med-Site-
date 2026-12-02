/* PRÉVIA DO 7.º SEMESTRE · TESTE DE ACESSO PRIVADO — o SQL REAL do lote (docs/nova-era-temas/previa-7semestre.sql, bloco 1, e as duas voltas) roda num Postgres LOCAL
   em memória (PGlite: nenhum Supabase, nenhuma escrita real) e a tabela resultante alimenta a função REAL get-pilot-flags.js (Supabase simulado, zero rede), por matéria:
     1  antes do lote: todas as personas (José, aluno com acesso, aluno sem acesso, 2.º testador das listas do piloto, outro aluno, visitante, token ruim) recebem tudo false;
     2  depois do lote: SÓ o administrador (José) recebe layout e tema; a CANETA fica false até para ele (este lote deixa pen em off) e o áudio é sempre false;
     3  matéria FORA do lote continua false até para José; o piloto (semiologia-ii) e Medicina Familiar não são afetados;
     4  falha fechada: tabela com erro 500/ausente, perfil sem resposta ⇒ tudo false mesmo depois do lote;
     5  a função só faz GET (nunca grava);
     6  ROLLBACK POR MATÉRIA (bloco 4): a matéria indicada volta a false e as outras cinco seguem em prévia para José;
     7  VOLTA de todo o lote (bloco 3): José volta a false em todas; o que José tinha promovido a «all» depois do lote continua liberado e não é derrubado;
     8  a lista do lote só contém slugs que são CANDIDATAS do rm-pilot.js e que têm tema (css + js).
   Uso: PGLITE_DIR=<pasta com node_modules/@electric-sql/pglite> node tools/qa/nova-era/previa-7semestre-acesso.test.cjs */
'use strict';
const fs = require('fs'), path = require('path');
const { U, ENV_JOSE, chamar, ROOT } = require('./lib-servidor.cjs');
const REPO = path.resolve(__dirname, '../../..');
const dir = process.env.PGLITE_DIR || process.cwd();
const { PGlite } = require(path.join(dir, 'node_modules/@electric-sql/pglite'));
let n = 0, ko = 0; const ok = (c, m, x) => { n++; if (c) console.log('    ✓', m); else { ko++; console.log('    ✗ FALHA:', m, x !== undefined ? '→ ' + JSON.stringify(x).slice(0, 300) : ''); } return !!c; };
const sec = t => console.log('\n▸ ' + t);
const sql = fs.readFileSync(path.join(REPO, 'docs/nova-era-temas/previa-7semestre.sql'), 'utf8');
const volta = fs.readFileSync(path.join(REPO, 'docs/nova-era-temas/previa-7semestre-volta.sql'), 'utf8');
const bloco = (txt, k) => { const m = txt.split(new RegExp('^-- ' + k + '\\) ', 'm'))[1]; return m.split('\n').slice(1).filter(l => !/^--/.test(l)).join('\n').split(/\n-- \d\) /)[0].split(/;\s*(?:\n|$)/).map(s => s.trim()).filter(Boolean); };
const LOTE = [...sql.split(/^-- 1\) /m)[1].match(/with alvo\(slug\) as \(values (.*?)\)\s*insert/s)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
const pilot = fs.readFileSync(path.join(ROOT, 'assets/rm-pilot.js'), 'utf8');
const CAND = [...pilot.match(/var CANDIDATAS = \[(.*?)\]/s)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
const css = fs.readFileSync(path.join(ROOT, 'assets/rm-materia-sistema.css'), 'utf8'), js = fs.readFileSync(path.join(ROOT, 'assets/rm-materia-sistema.js'), 'utf8');
const FORA = 'imagenologia';                 // nem está no lote nem é candidata
const VIZINHA = 'medicina-legal';            // candidata, mas FORA deste lote
const F = r => ({ layout: r.layout, pen: r.pen, visual: r.visual, audio: r.audio });
const NEG = { layout: false, pen: false, visual: false, audio: false };
const PERSONAS = ['ALUNO', 'SEM', 'TESTER2', 'OUTRO'];

(async () => {
  sec('8 · a lista do lote só tem matérias PREPARADAS (candidata + tema) e são as seis do 7.º semestre');
  ok(LOTE.length === 6 && new Set(LOTE).size === 6, 'lista do lote: 6 matérias, sem repetição → ' + LOTE.join(', '));
  ok(LOTE.every(s => CAND.includes(s)), 'todas as matérias do lote são CANDIDATAS do rm-pilot.js', LOTE.filter(s => !CAND.includes(s)));
  ok(LOTE.every(s => css.includes('[data-rm-tema="' + s + '"]') && new RegExp("^    '" + s + "': \\{", 'm').test(js)), 'todas têm tema (css + js)', LOTE.filter(s => !(css.includes('[data-rm-tema="' + s + '"]') && new RegExp("^    '" + s + "': \\{", 'm').test(js))));
  ok(!LOTE.includes('semiologia-ii') && !LOTE.includes('medicina-familiar') && !LOTE.includes(FORA) && !LOTE.includes(VIZINHA), 'piloto, Medicina Familiar, matéria não candidata e vizinha candidata ficam fora do lote');

  const db = new PGlite();
  await db.exec(`create schema if not exists public; create table public.rm_materia_rollout (slug text primary key check (slug ~ '^[a-z0-9][a-z0-9-]{0,60}$'),
    layout_stage text not null default 'off' check (layout_stage in ('off','preview','all')), pen_stage text not null default 'off' check (pen_stage in ('off','preview','all')),
    visual_stage text not null default 'off' check (visual_stage in ('off','preview','all')), nota text, atualizado_em timestamptz not null default now());`);
  const tabela = async () => Object.fromEntries((await db.query('select slug,layout_stage,pen_stage,visual_stage from public.rm_materia_rollout')).rows.map(r => [r.slug, { layout_stage: r.layout_stage, pen_stage: r.pen_stage, visual_stage: r.visual_stage }]));
  const cena = async (extra) => Object.assign({ env: ENV_JOSE, tabela: await tabela(), acessos: Object.fromEntries([[U.ALUNO, [...LOTE, FORA, VIZINHA]], [U.OUTRO, [...LOTE]], [U.JOSE, []]]) }, extra || {});
  const run = async (txt, k, slug) => { for (const s of bloco(txt, k)) await db.exec(slug ? s.replace(/r\.slug = '[a-z0-9-]+'/, `r.slug = '${slug}'`) : s); };

  sec('1 · ANTES do lote: tudo false para todas as personas, em todas as matérias');
  { let pior = [];
    for (const s of [...LOTE, FORA, VIZINHA]) for (const p of ['JOSE', ...PERSONAS]) { const r = await chamar(await cena(), p, s); if (JSON.stringify(F(r)) !== JSON.stringify(NEG)) pior.push([s, p, F(r)]); }
    ok(pior.length === 0, 'tabela vazia ⇒ ninguém recebe nada (incluindo José)', pior.slice(0, 3)); }

  sec('2 · O LOTE (bloco 1 real do SQL): layout + tema só para o administrador; CANETA OFF para todos');
  await run(sql, '1');
  const t1 = await tabela();
  ok(LOTE.every(s => t1[s] && t1[s].layout_stage === 'preview' && t1[s].visual_stage === 'preview' && t1[s].pen_stage === 'off'), 'as 6 matérias ficaram em preview/preview com pen OFF', LOTE.map(s => [s, t1[s]]));
  ok(Object.keys(t1).length === 6, 'nenhuma linha fora da lista foi criada', Object.keys(t1).filter(s => !LOTE.includes(s)));
  { let falhaJose = [], vazou = [], caneta = [];
    for (const s of LOTE) {
      const c = await cena(); const j = await chamar(c, 'JOSE', s);
      if (!(j.layout === true && j.visual === true && j.audio === false)) falhaJose.push([s, F(j)]);
      if (j.pen !== false) caneta.push([s, F(j)]);
      if (c.chamadas.some(x => !x.startsWith('GET '))) falhaJose.push([s, 'chamada não-GET']);
      for (const p of PERSONAS) { const r = await chamar(await cena(), p, s); if (JSON.stringify(F(r)) !== JSON.stringify(NEG)) vazou.push([s, p, F(r)]); }
      for (const o of [{ semToken: true }, { tokenRuim: true }]) { const r = await chamar(await cena(), 'JOSE', s, o); if (JSON.stringify(F(r)) !== JSON.stringify(NEG)) vazou.push([s, JSON.stringify(o), F(r)]); }
    }
    ok(falhaJose.length === 0, 'José (administrador) recebe layout + tema em CADA uma das 6, sem áudio, só com GET', falhaJose.slice(0, 3));
    ok(caneta.length === 0, 'a CANETA fica false até para José nas 6 (este lote não liga pen)', caneta.slice(0, 3));
    ok(vazou.length === 0, 'aluno COM acesso, aluno sem acesso, 2.º testador, outro aluno, visitante sem token e token inválido: TUDO false em cada matéria', vazou.slice(0, 3)); }

  sec('3 · nada vaza para vizinhas nem para o piloto');
  { const r = await chamar(await cena(), 'JOSE', FORA), v = await chamar(await cena(), 'JOSE', VIZINHA);
    ok(JSON.stringify(F(r)) === JSON.stringify(NEG), 'Imagenología (não candidata): nem José recebe nada', F(r));
    ok(JSON.stringify(F(v)) === JSON.stringify(NEG), 'Medicina Legal (candidata, fora do lote): nem José recebe nada', F(v));
    const j = await chamar(await cena(), 'JOSE', 'semiologia-ii');
    ok(j.layout === true && (await chamar(await cena(), 'ALUNO', 'semiologia-ii')).layout === false, 'piloto (semiologia-ii) segue por UID e não é afetado pelo lote');
    const mf = await chamar(await cena(), 'JOSE', 'medicina-familiar');
    ok(JSON.stringify(F(mf)) === JSON.stringify(NEG), 'Medicina Familiar não ganha nada por este lote (sem linha na tabela)', F(mf)); }

  sec('4 · FALHA FECHADA depois do lote');
  { let aberto = [];
    for (const [nome, extra] of [['erro 500 na tabela', { erroTabela: true }], ['tabela inexistente', { tabela: null }], ['perfil sem resposta', { erroProfiles: true }]])
      for (const s of LOTE) { const r = await chamar(await cena(extra), 'JOSE', s); if (JSON.stringify(F(r)) !== JSON.stringify(NEG)) aberto.push([nome, s, F(r)]); }
    ok(aberto.length === 0, 'erro de tabela, tabela ausente ou perfil sem resposta ⇒ tudo false, mesmo para José', aberto.slice(0, 3)); }

  sec('6 · ROLLBACK POR MATÉRIA (bloco 4) — uma falha não derruba as outras cinco');
  const quebrada = 'dermatologia';
  await run(volta, '4', quebrada);
  { const j = await chamar(await cena(), 'JOSE', quebrada);
    ok(JSON.stringify(F(j)) === JSON.stringify(NEG), `${quebrada}: José volta a false depois do rollback dessa matéria`, F(j));
    let resto = []; for (const s of LOTE.filter(x => x !== quebrada)) { const r = await chamar(await cena(), 'JOSE', s); if (!(r.layout === true && r.visual === true && r.pen === false)) resto.push([s, F(r)]); }
    ok(resto.length === 0, 'as outras cinco seguem em prévia para José (layout + tema, caneta off)', resto.slice(0, 3));
    let alunos = []; for (const s of LOTE) { const r = await chamar(await cena(), 'ALUNO', s); if (JSON.stringify(F(r)) !== JSON.stringify(NEG)) alunos.push([s, F(r)]); }
    ok(alunos.length === 0, 'nenhum aluno vê nada, nem antes nem depois do rollback por matéria', alunos.slice(0, 3));
    const ant = JSON.stringify(await tabela()); await run(volta, '4', quebrada);
    ok(JSON.stringify(await tabela()) === ant, 'rollback por matéria é idempotente'); }

  sec('7 · VOLTA de todo o lote (bloco 3)');
  const promovida = LOTE.find(s => s !== quebrada);
  await db.query("update public.rm_materia_rollout set layout_stage='all' where slug=$1", [promovida]);   // José liberou esta aos alunos DEPOIS do lote
  await run(volta, '3');
  const t2 = await tabela();
  ok(t2[promovida].layout_stage === 'all', 'matéria que José promoveu a «all» depois do lote NÃO é derrubada pela volta', t2[promovida]);
  { const a = await chamar(await cena(), 'ALUNO', promovida), j = await chamar(await cena(), 'JOSE', promovida);
    ok(a.layout === true && a.pen === false && a.visual === false && j.layout === true, 'continua liberada: aluno com acesso e José veem o layout; tema e caneta em off', [F(a), F(j)]);
    const sem = await chamar(await cena(), 'SEM', promovida);
    ok(JSON.stringify(F(sem)) === JSON.stringify(NEG), 'aluno SEM acesso à matéria continua sem nada mesmo com «all»', F(sem)); }
  { let resto = []; for (const s of LOTE.filter(x => x !== promovida)) { const r = await chamar(await cena(), 'JOSE', s); if (JSON.stringify(F(r)) !== JSON.stringify(NEG)) resto.push([s, F(r)]); }
    ok(resto.length === 0, 'em TODAS as outras matérias do lote José volta a false', resto.slice(0, 3)); }
  const ant = JSON.stringify(await tabela()); await run(volta, '3');
  ok(JSON.stringify(await tabela()) === ant, 'a volta de todo o lote é idempotente');

  console.log('\nprevia-7semestre-acesso: ' + (n - ko) + '/' + n + ' verificações OK' + (ko ? ' — ' + ko + ' FALHAS' : ''));
  process.exit(ko ? 1 : 0);
})();
