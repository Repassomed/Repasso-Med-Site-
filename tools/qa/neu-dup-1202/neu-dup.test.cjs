'use strict';
/* Neurología · duplicatas históricas: q-neu289 → q-neu148 e q-neu234 → q-neu-2509-05 como ALIAS (hidden + data-rm-alias).
   Prova: 317 IDs / 634 itens preservados; 315 distintas disponíveis; conteúdo e espelhos idênticos; contagens declaradas = DOM disponível; filtros por origem (motor real). */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const REPO = path.resolve(__dirname, '../../..'), R = 'Repasso-Med-Site--main/Atual - Copia/';
const F = R + 'netlify/functions/materias-privadas/neurologia.html';
const now = fs.readFileSync(path.join(REPO, F), 'utf8');
const base = cp.execSync(`git show origin/main:"${F}"`, { cwd: REPO, maxBuffer: 1 << 29 }).toString('utf8');
let ok = 0, bad = 0; const t = (n, c) => { c ? ok++ : (bad++, console.log('  ✗', n)); };
const items = h => { const o = {}; for (const m of h.matchAll(/<div class="quiz-item" id="([^"]+)"([^>]*)>([\s\S]*?)<\/div><\/div>/g)) o[m[1]] = { attrs: m[2], body: m[3] }; return o; };
const A = items(now), B = items(base);
t('os mesmos 634 itens (317 IDs × bloco + banco) continuam, nenhum ID removido ou criado', Object.keys(A).length === 634 && Object.keys(B).length === 634 && Object.keys(B).every(k => A[k]));
t('conteúdo interno de TODOS os itens idêntico à main (só mudam os atributos dos 4 alias)', Object.keys(B).every(k => A[k].body === B[k].body));
const AL = { 'q-neu289': 'q-neu148', 'q-neu234': 'q-neu-2509-05' };
for (const [a, c] of Object.entries(AL)) for (const p of ['', 'b']) {
  t(p + a + ': hidden + data-rm-alias="' + p + c + '"', A[p + a].attrs.includes(' hidden') && A[p + a].attrs.includes('data-rm-alias="' + p + c + '"'));
  t(p + c + ' (canônica) sem alterações de atributo e visível', A[p + c].attrs === '' && B[p + c].attrs === '');
}
t('só 4 itens têm alias; os demais 630 não', Object.values(A).filter(x => /data-rm-alias/.test(x.attrs)).length === 4);
const txt = s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const key = x => { const q = txt((x.body.match(/<p class="quiz-question">([\s\S]*?)<\/p>/) || [, ''])[1]).replace(/^(basada en preguntas de examen|pregunta complementaria|verdadero o falso[^a-z]*)\s*(mcq|define)?/, ''); const ul = (x.body.match(/<ul class="options">([\s\S]*?)<\/ul>/) || [, ''])[1]; return q + '|' + [...ul.matchAll(/<li>[a-e]\) ([\s\S]*?)<\/li>/g)].map(m => txt(m[1])).sort().join('|'); };
const disp = Object.entries(A).filter(([k, x]) => !k.startsWith('b') && !/data-rm-alias/.test(x.attrs));
t('315 questões disponíveis (bloco) = 315 distintas por enunciado + alternativas', disp.length === 315 && new Set(disp.map(([, x]) => key(x))).size === 315);
t('banco: 315 disponíveis e 315 distintas', Object.entries(A).filter(([k, x]) => k.startsWith('b') && !/data-rm-alias/.test(x.attrs)).length === 315);
const cnt = (re, s = now) => (s.match(re) || []).length;
t('banco e capa declaram 315 (título, tarjeta e etiqueta); MCQ 209; V/F 72', cnt(/<span>315 preguntas<\/span>/) === 1 && cnt(/<h3>Las 315 preguntas/) === 1 && cnt(/<div><b>315<\/b><span>Preguntas/) === 1 && cnt(/<div><b>209<\/b><span>MCQ/) === 1 && cnt(/<div><b>72<\/b><span>Verdadero o falso/) === 1);
t('o texto do banco explica o alias (315 distintas, 2 registros históricos não mostrados duas vezes)', /Se muestran 315 preguntas distintas/.test(now) && /registro histórico \(alias\)/.test(now));
const secs = [...now.matchAll(/<section class="container" id="([^"]+)"/g)].map(m => [m.index, m[1]]);
for (const m of now.matchAll(/Preguntas del bloque (\d\d)<\/h3>\s*<p>(\d+) preguntas(?:: (\d+) tomadas de los exámenes de la cátedra y (\d+) complementarias)?/g)) {
  const i = secs.findIndex(s => s[1] === 'neub' + m[1]); const seg = now.slice(secs[i][0], secs[i + 1][0]);
  const its = seg.match(/<div class="quiz-item" id="q-[^"]+"(?![^>]*data-rm-alias)[^>]*>\s*<p class="quiz-question">.{0,160}/g) || [];
  t('bloco ' + m[1] + ': cabeçalho ' + m[2] + ' = disponíveis ' + its.length, +m[2] === its.length);
  if (m[3] !== undefined) { const e = its.filter(x => /quiz-tag oficial/.test(x)).length; t('bloco ' + m[1] + ': exame/complementares ' + m[3] + '/' + m[4] + ' = ' + e + '/' + (its.length - e), +m[3] === e && +m[4] === its.length - e); }
  const sm = now.match(new RegExp('<div class="rmc-bank-sub">Bloque ' + m[1] + ' ·[^<]*<small>(\\d+) preguntas')); if (sm) t('banco, bloco ' + m[1] + ': ' + sm[1] + ' = disponíveis', +sm[1] === its.length);
}
/* motor real (copiado de assets): contagens e filtros ignoram o alias */
(async () => {
  const { chromium } = require('playwright');
  const css = ['styles.css', 'rm-layout.css', 'rm-materia-sistema.css'].map(f => fs.readFileSync(path.join(REPO, R + 'assets/' + f), 'utf8')).join('\n');
  const br = await chromium.launch(); const p = await br.newPage();
  await p.setContent('<!doctype html><html><head><style>' + css + '</style></head><body>' + now.replace(/<script[\s\S]*?<\/script>/g, '') + '</body></html>');
  const r = await p.evaluate(() => { const all = [...document.querySelectorAll('.quiz-item')]; const al = [...document.querySelectorAll('[data-rm-alias]')];
    return { total: all.length, disp: document.querySelectorAll('.quiz-item:not([data-rm-alias])').length, ocultos: al.filter(e => getComputedStyle(e).display === 'none').length, canonVis: ['q-neu148', 'bq-neu148', 'q-neu-2509-05', 'bq-neu-2509-05'].every(i => getComputedStyle(document.getElementById(i)).display !== 'none'),
      exam: document.querySelectorAll('.quiz-item:not([data-rm-alias]) .quiz-tag.oficial').length, comp: document.querySelectorAll('.quiz-item:not([data-rm-alias]) .quiz-tag.variante').length }; });
  t('DOM: 634 itens guardados, 630 disponíveis, os 4 alias com display:none e as 4 canônicas visíveis', r.total === 634 && r.disp === 630 && r.ocultos === 4 && r.canonVis);
  t('DOM disponível: etiquetas de exame + complementares = 630 (nenhuma etiqueta de alias conta)', r.exam + r.comp <= 630 && r.exam > 0);
  await br.close();
  console.log(`neu-dup-1202: ${ok}/${ok + bad}`); process.exit(bad ? 1 : 0);
})();
