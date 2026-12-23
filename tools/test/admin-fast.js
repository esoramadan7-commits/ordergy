// The dashboard on the REAL server code: every section opens at once (read ahead, one server call), and "السجل" keeps everyone whose invite was sent.
const { world } = require('../e2e/world.js'), fs = require('fs'), path = require('path'), sl = ms => new Promise(r => setTimeout(r, ms)), SHOT = process.env.SHOT;
let bad = 0; const ok = (c, n, d) => { console.log((c ? '✅ ' : '❌ ') + n + (c ? '' : ' · ' + d)); c || bad++ };
(async () => {
  const W = await world({ scale: 0, workers: 2 }); const a = (await W.order('MER-1')).orderID; await W.accept('COU-1', a);
  const c = await W.open('MER-1', { noLogin: true, ctx: SHOT ? { deviceScaleFactor: 2, viewport: { width: 1280, height: 860 }, isMobile: false } : { viewport: { width: 1280, height: 860 } } }), p = c.page, T = await W.token('ADM-1'), calls = [];
  const html = fs.readFileSync(path.join(__dirname, '../../apps-script/Admin.html'), 'utf8').replace(/<\?!?=?[\s\S]*?\?>/g, '');
  await p.unroute('**/*'); await p.route('**/*', r => r.request().url().startsWith('https://ordergy.test/') ? r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html }) : r.abort()); p.on('dialog', d => d.accept());
  if (process.env.FONT) await p.addInitScript(fs.readFileSync(process.env.FONT, 'utf8'));
  await p.addInitScript(t => { if (!localStorage.ORDERGY_ADMIN_TOKEN) localStorage.setItem('ORDERGY_ADMIN_TOKEN', t) }, T);
  await p.goto('https://ordergy.test/'); await p.waitForFunction(() => window.__nvBuilt); await sl(2500);
  const n0 = c.calls.filter(x => x.n === 'adminPanelGetMany').length, single = [...new Set(c.calls.map(x => x.n))].filter(n => /^adminPanelGet(?!Many)/.test(n));
  ok(n0 <= 4 && !single.length, 'all the sections come in ' + n0 + ' server calls', n0 + ' ' + single);
  const errs = c.calls.filter(x => x.e).map(x => x.n + ' ' + x.e); ok(!errs.length, 'no server errors', errs.join(' | '));
  const secs = await p.evaluate(() => [...document.querySelectorAll('.nv-ni[data-k]')].map(b => b.dataset.k)), slow = [];
  for (const k of secs) { const r = await p.evaluate(k => { const b = document.querySelector('.nv-ni[data-k="' + k + '"]'), t = performance.now(); b.click(); const s = document.getElementById('nvs-' + k); s.offsetHeight; return { ms: Math.round(performance.now() - t), wait: !!s.querySelector('.nv-sk') || /جاري (ال)?تحميل/.test(s.innerText), err: (s.querySelector('.nv-err') || {}).textContent, h: s.offsetHeight } }, k); if (r.wait || r.err || r.ms > 150 || !r.h) slow.push(k + JSON.stringify(r)); if (SHOT) { await sl(350); await p.screenshot({ path: SHOT + 'ad_' + k + '.png' }) } }
  ok(!slow.length, 'all ' + secs.length + ' sections open at once', slow.join(' '));
  await p.evaluate(() => go('joiners')); await sl(300); const n = () => p.evaluate(() => [...document.querySelectorAll('#nvJnBox .jn-seg')[0].querySelectorAll('button')].map(b => +/\((\d+)/.exec(b.textContent)[1])), b0 = await n();
  if (b0[0]) {
    const who = await p.evaluate(() => { const r = document.querySelector('#jnL .jn-r'), t = r.querySelector('b').textContent; [...r.querySelectorAll('button')].pop().click(); return t }), b1 = await n();
    ok(b1[0] === b0[0] - 1 && b1[3] === b0[3] + 1, 'pressing "اتبعت" moves the name to the log at once', b0 + ' -> ' + b1); await sl(1200);
    await p.reload(); await p.waitForFunction(() => window.__nvBuilt); await sl(1500); await p.evaluate(() => { go('joiners'); [...document.querySelectorAll('#nvJnBox .jn-seg button')][3].click() }); await sl(200);
    ok((await p.evaluate(() => document.getElementById('jnL').textContent)).includes(who) && (await n())[3] === b1[3], 'the log keeps it after opening again', String(await n())); if (SHOT) { await sl(1500); await p.screenshot({ path: SHOT + 'ad_log.png' }) }
  } else ok(false, 'joiners exist in the test data', String(b0));
  await p.evaluate(() => logout()); await sl(900); ok(await p.evaluate(() => !localStorage.ORDERGY_ADMIN_SNAP), 'signing out removes the kept copy', ''); ok(!c.errs.length, 'no JS errors', c.errs.join(' | '));
  process.exit(bad ? 1 : 0)
})().catch(e => { console.log('❌ ' + e.stack); process.exit(1) });
