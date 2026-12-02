/* PRÉVIA DO 7.º SEMESTRE — prova, num Postgres LOCAL em memória (PGlite; nenhum Supabase, nenhuma escrita real), que
   docs/nova-era-temas/previa-7semestre.sql e previa-7semestre-volta.sql:
     (1) nunca reduzem nem desligam o que já está em preview/all;
     (2) só promovem 'off'→'preview' em layout e visual;
     (3) NUNCA tocam em pen_stage (a caneta fica off neste lote), nem na ida nem na volta;
     (4) criam linha nova para matéria ausente, com pen 'off';
     (5) a volta devolve a 'off' só o que ESTE lote promoveu, sem mexer no marcador «[previa-lote:…]» do lote grande;
     (6) matéria fora da lista não é tocada (Semiología II e Medicina Familiar intocadas);
     (7) o ROLLBACK POR MATÉRIA (bloco 4) devolve só a matéria indicada e deixa as outras cinco em prévia;
     (8) ida, volta e rollback por matéria são idempotentes.
   Uso: node tools/qa/nova-era/previa-7semestre.test.cjs   (precisa de @electric-sql/pglite: PGLITE_DIR=<pasta com node_modules>) */
'use strict';
const fs = require('fs'), path = require('path');
const dir = process.env.PGLITE_DIR || process.cwd();
const { PGlite } = require(path.join(dir, 'node_modules/@electric-sql/pglite'));
let n = 0, ko = 0;
const ok = (c, m, x) => { n++; if (c) console.log('    ✓', m); else { ko++; console.log('    ✗ FALHA:', m, x !== undefined ? '→ ' + JSON.stringify(x) : ''); } return !!c; };
const D = path.join(__dirname, '../../../docs/nova-era-temas');
const SQL = fs.readFileSync(path.join(D, 'previa-7semestre.sql'), 'utf8') + '\n' + fs.readFileSync(path.join(D, 'previa-7semestre-volta.sql'), 'utf8');
/* blocos numerados pelo comentário «-- N)» */
const blocos = {}; SQL.split(/^-- (\d)\) /m).slice(1).reduce((_, v, i, a) => { if (i % 2 === 0) blocos[v] = a[i + 1]; return 0; }, 0);
const stmt = k => blocos[k].split('\n').slice(1).filter(l => !/^--/.test(l)).join('\n').split(/;\s*(?:\n|$)/).map(s => s.trim()).filter(Boolean);
const SEIS = ['anestesiologia', 'dermatologia', 'neurologia', 'oftalmologia', 'ortopedia', 'toxicologia'];

(async () => {
  const db = new PGlite();
  await db.exec(`create schema if not exists public; create table public.rm_materia_rollout (slug text primary key check (slug ~ '^[a-z0-9][a-z0-9-]{0,60}$'),
    layout_stage text not null default 'off' check (layout_stage in ('off','preview','all')), pen_stage text not null default 'off' check (pen_stage in ('off','preview','all')),
    visual_stage text not null default 'off' check (visual_stage in ('off','preview','all')), nota text, atualizado_em timestamptz not null default now());`);
  const seed = async rows => { await db.exec('delete from public.rm_materia_rollout'); for (const r of rows) await db.query('insert into public.rm_materia_rollout (slug,layout_stage,pen_stage,visual_stage,nota) values ($1,$2,$3,$4,$5)', r); };
  const estado = async () => Object.fromEntries((await db.query('select slug,layout_stage l,pen_stage p,visual_stage v,nota from public.rm_materia_rollout order by slug')).rows.map(r => [r.slug, r]));
  const ordem = { off: 0, preview: 1, all: 2 };
  const rodar = async (k, slug) => { for (const s of stmt(k)) await db.exec(slug ? s.replace(/r\.slug = '[a-z0-9-]+'/, `r.slug = '${slug}'`) : s); };
  const naoReduziu = (antes, dep) => { const r = []; for (const [s, a] of Object.entries(antes)) for (const c of ['l', 'p', 'v']) if (ordem[dep[s][c]] < ordem[a[c]]) r.push([s, c]); return r; };

  /* estados MISTURADOS: ausente (toxicologia, oftalmologia) · parcial com nota (dermatologia) · tudo off (anestesiologia) ·
     liberada aos alunos (neurologia) · com a caneta já ligada à mão (ortopedia) · fora da lista (semiologia-ii piloto, medicina-familiar,
     e medicina-legal já promovida pelo LOTE GRANDE de 24/11, com o marcador antigo) */
  const SEED = [
    ['dermatologia', 'all', 'off', 'off', 'nota do José'],
    ['anestesiologia', 'off', 'off', 'off', null],
    ['neurologia', 'all', 'all', 'all', null],
    ['ortopedia', 'off', 'preview', 'off', null],
    ['semiologia-ii', 'preview', 'preview', 'preview', 'piloto'],
    ['medicina-familiar', 'preview', 'off', 'off', '1.ª implantação'],
    ['medicina-legal', 'preview', 'preview', 'preview', '[previa-lote:layout,pen,visual]']
  ];

  console.log('\n▸ ligar o lote do 7.º semestre com estados misturados');
  await seed(SEED); const antes = await estado();
  await rodar('1'); const dep = await estado();
  ok(!!dep.toxicologia && dep.toxicologia.l === 'preview' && dep.toxicologia.v === 'preview' && dep.toxicologia.p === 'off', 'matéria ausente: linha criada com layout/visual preview e CANETA OFF', dep.toxicologia);
  ok(!!dep.oftalmologia && dep.oftalmologia.p === 'off', 'a segunda matéria ausente também nasce com a caneta off', dep.oftalmologia);
  ok(dep.dermatologia.l === 'all' && dep.dermatologia.v === 'preview' && dep.dermatologia.p === 'off', 'dermatologia: layout «all» INTACTO; visual off→preview; caneta segue off', dep.dermatologia);
  ok(dep.dermatologia.nota.startsWith('nota do José') && /\[previa-7sem:visual\]/.test(dep.dermatologia.nota) && !/pen/.test(dep.dermatologia.nota), 'a nota que já existia é preservada e o lote anota só o que promoveu (visual), sem pen', dep.dermatologia.nota);
  ok(dep.anestesiologia.l === 'preview' && dep.anestesiologia.v === 'preview' && dep.anestesiologia.p === 'off', 'tudo off → layout/visual preview, caneta off', dep.anestesiologia);
  ok(JSON.stringify(dep.neurologia) === JSON.stringify(antes.neurologia), 'matéria TOTALMENTE liberada aos alunos (all/all/all): linha idêntica, nada reduzido', dep.neurologia);
  ok(dep.ortopedia.p === 'preview' && dep.ortopedia.l === 'preview' && dep.ortopedia.v === 'preview', 'caneta que José já havia ligado à mão NÃO é desligada pelo lote', dep.ortopedia);
  ok(JSON.stringify(dep['semiologia-ii']) === JSON.stringify(antes['semiologia-ii']) && JSON.stringify(dep['medicina-familiar']) === JSON.stringify(antes['medicina-familiar']),
    'Semiología II (piloto) e Medicina Familiar INTOCADAS', [dep['semiologia-ii'], dep['medicina-familiar']]);
  ok(JSON.stringify(dep['medicina-legal']) === JSON.stringify(antes['medicina-legal']), 'matéria fora da lista, promovida pelo lote grande, não é tocada', dep['medicina-legal']);
  ok(SEIS.every(s => dep[s].p === 'off' || antes[s] && antes[s].p !== 'off'), 'nenhuma caneta foi promovida pelo lote', SEIS.map(s => [s, dep[s].p]));
  ok(naoReduziu(antes, dep).length === 0, 'NENHUMA coluna de NENHUMA matéria foi reduzida', naoReduziu(antes, dep));

  console.log('\n▸ idempotência da ida');
  await rodar('1'); const dep2 = await estado();
  ok(JSON.stringify(dep2) === JSON.stringify(dep), 'rodar o lote de novo não muda nada (nota não duplica)');

  console.log('\n▸ rollback DE UMA MATÉRIA (dermatologia) — as outras cinco continuam em prévia');
  await rodar('4', 'dermatologia'); const um = await estado();
  ok(um.dermatologia.v === 'off' && um.dermatologia.l === 'all' && um.dermatologia.p === 'off', 'dermatologia: só o que o lote promoveu (visual) volta a off; o «all» de José fica', um.dermatologia);
  ok(um.dermatologia.nota === 'nota do José', 'o marcador do lote sai da nota e a nota de José fica intacta', um.dermatologia.nota);
  ok(SEIS.filter(s => s !== 'dermatologia').every(s => um[s].l !== 'off' && um[s].v !== 'off'), 'as outras cinco seguem em prévia', SEIS.filter(s => s !== 'dermatologia').map(s => [s, um[s].l, um[s].v]));
  ok(JSON.stringify(um['medicina-legal']) === JSON.stringify(antes['medicina-legal']), 'o marcador do lote grande continua intocado pelo rollback por matéria', um['medicina-legal']);
  await rodar('4', 'dermatologia');
  ok(JSON.stringify(await estado()) === JSON.stringify(um), 'rollback por matéria é idempotente');

  console.log('\n▸ volta de todo o lote');
  /* antes da volta, José libera aos alunos o layout de uma que o lote promoveu e liga a caneta de outra à mão */
  await db.exec(`update public.rm_materia_rollout set layout_stage='all' where slug='anestesiologia'`);
  await db.exec(`update public.rm_materia_rollout set pen_stage='preview' where slug='toxicologia'`);
  const antesVolta = await estado();
  await rodar('3'); const vol = await estado();
  ok(vol.anestesiologia.l === 'all', 'layout que José liberou aos alunos depois do lote NÃO é derrubado pela volta', vol.anestesiologia);
  ok(vol.anestesiologia.v === 'off', 'o visual que o lote havia promovido volta a off', vol.anestesiologia);
  ok(vol.toxicologia.p === 'preview', 'caneta ligada à mão depois do lote NÃO é desligada pela volta', vol.toxicologia);
  ok(vol.toxicologia.l === 'off' && vol.toxicologia.v === 'off', 'a matéria que nasceu no lote volta a off', vol.toxicologia);
  ok(JSON.stringify(vol.neurologia) === JSON.stringify(antes.neurologia), 'a matéria em all/all/all nunca foi tocada em nenhuma etapa', vol.neurologia);
  ok(JSON.stringify(vol['medicina-legal']) === JSON.stringify(antes['medicina-legal']), 'o lote grande (marcador [previa-lote:…]) segue intocado depois da volta deste lote', vol['medicina-legal']);
  ok(JSON.stringify(vol['semiologia-ii']) === JSON.stringify(antes['semiologia-ii']) && JSON.stringify(vol['medicina-familiar']) === JSON.stringify(antes['medicina-familiar']), 'Semiología II e Medicina Familiar seguem intocadas depois da volta');
  ok(SEIS.every(s => !/previa-7sem/.test(vol[s].nota || '')), 'nenhum marcador [previa-7sem:…] sobra', SEIS.map(s => [s, vol[s].nota]));
  ok(naoReduziu(antesVolta, vol).filter(([s, c]) => !(SEIS.includes(s) && c !== 'p')).length === 0, 'a volta não reduz nada fora do que o lote havia promovido', naoReduziu(antesVolta, vol));
  await rodar('3');
  ok(JSON.stringify(await estado()) === JSON.stringify(vol), 'volta é idempotente');

  console.log('\n▸ a lista dos dois blocos é a MESMA e tem exatamente as seis matérias');
  const lista = k => (blocos[k].match(/\('([a-z0-9-]+)'\)/g) || []).map(s => s.slice(2, -2)).sort();
  ok(JSON.stringify(lista('0')) === JSON.stringify(SEIS) && JSON.stringify(lista('1')) === JSON.stringify(SEIS),
    'blocos 0 e 1 listam exatamente as seis matérias do 7.º semestre', [lista('0'), lista('1')]);
  ok(!/semiologia-ii|medicina-familiar/.test(blocos['0'] + blocos['1']), 'nem Semiología II nem Medicina Familiar aparecem na lista do lote');
  ok(!/pen_stage\s*=\s*'preview'/.test(blocos['1']), 'o bloco de ligar nunca escreve pen_stage = preview');

  console.log(`\nprevia-7semestre: ${n - ko}/${n} verificações OK` + (ko ? ` — ${ko} FALHAS` : ''));
  process.exit(ko ? 1 : 0);
})();
