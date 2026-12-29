// The dhikr line: once on the home of the 3 accounts, a tap changes it, it changes by itself after 3 minutes without a tap, and a redraw keeps it.
const { world } = require('../e2e/world.js'), SHOT = process.env.SHOT, sl = ms => new Promise(r => setTimeout(r, ms)); let bad = 0; const ok = (c, n, d) => { console.log((c ? '✅ ' : '❌ ') + n + (c ? '' : ' · ' + JSON.stringify(d))); c || bad++ };
(async () => {
  const W = await world({ scale: 0, workers: 3 }), P = [];
  await Promise.all(['COU-1', 'MER-1', 'PER-1'].map(async id => {
    const c = await W.open(id, { ctx: SHOT ? { deviceScaleFactor: 2 } : {} }), p = c.page, get = () => p.evaluate(() => [...document.querySelectorAll('.og-zk')].filter(e => e.offsetHeight).map(e => e.innerText.trim())); await p.waitForFunction(() => [...document.querySelectorAll('.og-zk')].some(e => e.offsetHeight), null, { timeout: 20000 }).catch(() => { }); await sl(1500);
    const a = await get(); ok(a.length === 1 && a[0].length > 8, id + ': one line on the home', a); if (SHOT) await p.screenshot({ path: SHOT + id + '.png' });
    await p.locator('.og-zk').click(); const b = await get(); ok(b[0] !== a[0], id + ': a tap changes it', b); await p.evaluate(() => (window.merchantRender || window.courierRender || (() => { }))()); await sl(700); ok((await get()).join() === b.join(), id + ': a redraw keeps the same one', await get());
    P.push({ id, p, get, b, c }) }));
  await W.advance(2.8); await sl(5500); for (const x of P) ok((await x.get()).join() === x.b.join(), x.id + ': still the same before 3 minutes', '');
  await W.advance(0.3); await sl(5500); for (const x of P) { const n = await x.get(); ok(n.length === 1 && n[0] !== x.b[0], x.id + ': changed by itself after 3 minutes', n); ok(!x.c.errs.length, x.id + ': no JS errors', x.c.errs) }
  const k = P.find(x => x.id === 'COU-1'); await k.p.evaluate(() => courierTab('trips')); await sl(900); ok(!(await k.get()).length, 'courier: not on the other pages', ''); await W.close(); console.log(bad ? '❌ ' + bad : '✅ all'); process.exit(bad ? 1 : 0) })().catch(e => { console.log('❌ ' + e.stack.slice(0, 700)); process.exit(1) });
