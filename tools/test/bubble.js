// The floating circle of the Android app: the page tells the phone when there is work, asks for the permission once, and an order tapped outside opens itself.
const { world } = require('../e2e/world.js'); let bad = 0; const ok = (c, n, d) => { console.log((c ? '✅ ' : '❌ ') + n + (c ? '' : ' · ' + JSON.stringify(d))); c || bad++ }, sl = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const W = await world({ scale: 0, workers: 3 }), S = p => p.page.evaluate(() => ogBubbleState()), m = await W.open('MER-1', {}), c = await W.open('COU-1', {}); await sl(2500);
  let r = await S(m); ok(r && !r.on, 'merchant without orders: no circle', r); r = await S(c); ok(r && r.on, 'available courier: circle', r);
  const id = String((await W.order('MER-1')).orderID); await m.page.evaluate(() => merchantLoad()).catch(() => { }); for (let i = 0; i < 20 && !(await S(m)).on; i++) await sl(400);
  r = await S(m); ok(r.on && r.n === 1 && r.id === id, 'merchant with a waiting order: circle that opens it', r);
  await W.accept('COU-1', id); await c.page.evaluate(() => { courierState.dash.available = false; courierLoadAll() }); await sl(2500); r = await S(c); ok(r.on, 'courier in a trip: circle', r);
  r = await c.page.evaluate(async () => { const got = []; let open = 0; window.OrdergyNative = { setBubble: j => got.push(j), bubblePermission: () => 'no', openBubbleSettings: () => open++ }; ogBubbleTick(); ogBubbleTick(); const a = document.getElementById('ogBubAsk'), b = a && [...a.querySelectorAll('button')].map(x => Math.round(x.getBoundingClientRect().left)); a && a.querySelector('[data-y]').click(); ogBubbleTick(); return { n: got.length, on: JSON.parse(got[0]).on, b, open, again: !!document.getElementById('ogBubAsk') } });
  ok(r.n === 1 && r.on && r.open === 1 && !r.again, 'the phone is told once per change and the permission is asked once', r); ok(r.b && r.b[1] < r.b[0], 'black button on the left', r.b);
  await c.page.evaluate(id => ogNtGo({ orderID: id }, id), id); await sl(2500); ok(await c.page.evaluate(() => !!document.getElementById('ogc3DetP')), 'a tapped order opens for the courier', '');
  ok(!m.errs.length && !c.errs.length, 'no js errors', [m.errs, c.errs]); await W.close(); process.exit(bad ? 1 : 0)
})().catch(e => { console.log('❌ ' + e.stack); process.exit(1) });
