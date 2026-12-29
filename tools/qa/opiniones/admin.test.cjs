/* Painel: abas «Opiniones» e «Accesos» e indicadores do início, com Supabase simulado (nenhuma rede externa).
     NODE_PATH=$(npm root -g) node tools/qa/opiniones/admin.test.cjs [--fotos=pasta] */
'use strict';
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const ADM = path.resolve(__dirname, '../../../Repasso-Med-Site--main/Atual - Copia/admin.html');
const fotos = (process.argv.find(a => a.startsWith('--fotos=')) || '').slice(8);
let falhas = 0; const ok = (c, m) => { if (!c) { falhas++; console.log('✗ ' + m); } };
const dobro = (modo) => {
  const per = (k, c, e, ca, ea, v, m, md) => ({ k, cuentas: c, entradas: e, cuentas_ant: ca, entradas_ant: ea, visitas: v, media_min: m, mediana_min: md });
  const ctas = n => Array.from({ length: 5 }, (_, i) => ({ user_id: 'u' + i, nombre: 'Alumno de prueba ' + (i + 1), email: 'prueba' + i + '@invalid', entradas: n - i * 3, minutos: i === 4 ? null : 400 - i * 90 }));
  const R = {
    is_admin: true,
    admin_dashboard_stats: { online_now: 9, total_users: 412, active_users: 398, recent: [] },
    admin_acc_uso: { online: 3, online_lista: [{ nombre: 'Alumno <b>1</b>', email: 'a@invalid', desde: new Date().toISOString() }, { nombre: null, email: 'b@invalid', desde: null }], tiempo_desde: '2026-12-29T12:00:00Z',
      periodos: [per('hoy', 24, 61, 20, 66, 40, 18.4, 9), per('7d', 120, 640, 100, 640, 500, 73.2, 21), per('30d', 210, 2480, 0, 0, 0, null, null)], cuentas_7d: ctas(31), cuentas_30d: ctas(99) },
    admin_acc_resumo: { total: 412, mes: 214, inactivos_30: 90, nunca: 108, sin_telefono: 12 }, admin_acc_usuarios_v2: [], admin_suggestion_threads: [{ suggestion_id: 'f1', mensaje: 'x', created_at: new Date().toISOString() }],
    admin_opiniones_resumen: { alumnos: 41, pruebas_admin: 2, materias: [{ slug: 'biologia', nombre: 'Biología', alumnos: 20 }, { slug: 'toxicologia', nombre: 'Toxicología', alumnos: 25 }],
      filas: [['biologia', 'bio01', 'Bloque 1', 'resumen', 5, 12], ['biologia', 'bio01', 'Bloque 1', 'resumen', 4, 6], ['biologia', 'bio02', 'Bloque 2', 'examen', 3, 2], ['toxicologia', 'toxb01', 'Bloque 01 <i>x</i>', 'resumen', 1, 4], ['toxicologia', 'toxb01', 'Bloque 01', 'resumen', 2, 3], ['toxicologia', 'toxb02', 'Bloque 02', 'examen', 5, 9]].map(f => ({ slug: f[0], bloque: f[1], titulo: f[2], lugar: f[3], valor: f[4], n: f[5] })) },
    admin_opiniones_comentarios: [{ id: 'c1', slug: 'toxicologia', materia: 'Toxicología', bloque: 'toxb01', titulo: 'Bloque 01', lugar: 'resumen', valor: 1, comentario: 'Falta un esquema <img src=x onerror=window.__xss=1>', fecha: new Date().toISOString(), feedback_id: 'f1', nombre: 'Alumno de prueba', email: 'p@invalid' }]
  };
  const ch = () => { const o = {}; ['select', 'eq', 'order', 'limit', 'in', 'is', 'range', 'update', 'insert', 'or', 'ilike'].forEach(m => { o[m] = () => o; }); let uno = false; o.maybeSingle = o.single = () => { uno = true; return o; }; o.then = (a, b) => Promise.resolve({ data: uno ? { is_admin: true, email: 'adm@invalid' } : [], error: null, count: 0 }).then(a, b); return o; };
  window.__calls = [];
  window.supabase = { createClient: () => ({ from: ch, auth: { getUser: async () => ({ data: { user: { id: 'adm' } } }), getSession: async () => ({ data: { session: { user: { id: 'adm' } } } }), onAuthStateChange() {} },
    rpc: async (f, a) => { window.__calls.push([f, a]); if (modo === 'sin' && /uso|opiniones/.test(f)) return { data: null, error: { message: 'Could not find the function public.' + f + ' in the schema cache' } }; return { data: R[f] === undefined ? [] : R[f], error: null }; } }) };
};
(async () => {
  const br = await chromium.launch();
  for (const [modo, w] of [['ok', 1100], ['ok', 390], ['sin', 1100]]) {
    const pg = await (await br.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2 })).newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e)));
    await pg.route(/^https?:/, r => r.abort());
    await pg.addInitScript(dobro, modo);
    await pg.goto('file://' + ADM); await pg.waitForTimeout(500);
    const T = s => pg.locator(s).innerText(), foto = n => fotos && (fs.mkdirSync(fotos, { recursive: true }), pg.screenshot({ path: `${fotos}/adm-${n}-${modo}-${w}.png`, fullPage: true }));
    ok(await pg.locator('#app').isVisible(), 'não entrou no painel');
    const dash = await T('#dashGrid');
    ok(modo === 'ok' ? /61 entradas en total/i.test(dash) && /1 h 13 min/.test(dash) : /Usuarios registrados/i.test(dash), modo + ': indicadores do início\n' + dash);
    await foto('inicio');
    await pg.click('#navAcc'); await pg.waitForTimeout(200);
    if (modo === 'ok') {
      const t = await T('#usoPeriodos'); ok(/\+20 % vs\. ayer/.test(t) && /▼ -8 %/.test(t) && /sin datos anteriores/.test(t) && /todavía sin visitas/.test(t), 'tabela de períodos\n' + t);
      ok(/Alumno <b>1<\/b>/.test(await T('#usoOnline')), 'nome não escapado');
      await pg.click('[data-u="30d"]'); ok(/99/.test(await T('#usoCuentas')), 'troca 7/30 dias');
      ok(!/undefined|NaN/.test(await T('#accView')), 'undefined/NaN em Accesos');
      await foto('accesos');
      await pg.click('#navOp'); await pg.waitForTimeout(200);
      ok(/Toxicología[\s\S]*Biología/.test(await T('#opMaterias')), 'ordem: mais negativas primeiro');
      ok(/36/.test(await T('#opGeneral')) && /75 %/.test(await T('#opGeneral')), 'geral\n' + await T('#opGeneral'));
      await pg.locator('.fin-tr.mat').first().click(); ok(await pg.locator('.fin-tr.blq').count() === 2, 'blocos da matéria');
      await foto('opiniones');
      await pg.click('#opLugar [data-l="examen"]'); ok(/11/.test(await T('#opGeneral')), 'filtro exame');
      await pg.click('#opPer [data-d=""]'); await pg.waitForTimeout(100);
      ok(await pg.evaluate(() => window.__calls.filter(c => c[0] === 'admin_opiniones_resumen').pop()[1].p_dias === null), 'período Todo');
      ok(!await pg.evaluate(() => window.__xss), 'comentário executou HTML');
      ok(!/undefined|NaN/.test(await T('#opView')), 'undefined/NaN em Opiniones');
      await pg.click('#opComs button'); await pg.waitForTimeout(200);
      ok(await pg.locator('#thr-f1').isVisible(), 'Responder não abriu a conversa');
    } else {
      ok(/Falta correr la migration 20261229_02/.test(await T('#usoOnline')), 'aviso de migration (accesos)');
      ok(/214/.test(await T('#accStats')), 'estado das contas segue funcionando');
      await pg.click('#navOp'); await pg.waitForTimeout(100); ok(/20261229_01/.test(await T('#opMsg')), 'aviso de migration (opiniones)');
    }
    ok(await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth), modo + w + ': rolagem lateral');
    ok(!errs.length, 'erros: ' + errs.join(' | '));
  }
  await br.close(); console.log(falhas ? falhas + ' FALHA(S)' : 'TUDO PASSOU'); process.exit(falhas ? 1 : 0);
})();
