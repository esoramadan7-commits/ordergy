// One-off helper: capture read-only responses of the DEMO courier into fixtures (creds via env, never stored).
const { chromium } = require('playwright'); const fs = require('fs');
const URL = 'https://script.google.com/macros/s/AKfycbx9kmmqqFTGaGXFjXY1XXjjDfLvAcCH6c9ctxHkA4DE7qku6je4f2jts4a4Z7eYQra_dQ/exec';
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await p.goto(URL, { waitUntil: 'domcontentloaded' });
  let app = null; for (let i = 0; i < 60 && !app; i++) { await p.waitForTimeout(500); for (const f of p.frames()) if (await f.locator('#loginPage').count().catch(() => 0)) app = f }
  await app.evaluate(() => { openAccountChoice('courier'); openLogin() }); await p.waitForTimeout(400);
  await app.fill('#loginPhone', process.env.OG_PH); await app.fill('#loginPassword', process.env.OG_PW); await app.click('#loginButton');
  let home = null; for (let i = 0; i < 160 && !home; i++) { await p.waitForTimeout(250); for (const f of p.frames()) if (await f.locator('#courierMain').count().catch(() => 0)) home = f }
  await home.waitForFunction(() => window.courierState && courierState.dash && courierState.trips, null, { timeout: 90000 });
  const out = await home.evaluate(async () => {
    const call = (n, d) => new Promise(r => courierCall(n, d || {}, x => r(x), e => r({ __err: String(e) })));
    const o = {}; o.open = await call('courierOpenData'); o.earnings = await call('courierGetEarnings'); o.leaderboard = await call('courierLeaderboard');
    const t = ((o.open.trips || {}).trips || []).find(x => x.status === 'Active') || ((o.open.trips || {}).trips || [])[0];
    if (t) { o.route = await call('courierTripRoute', { tripID: t.tripID }); const ord = (t.orders || [])[0]; if (ord) { o.chat = await call('chatList', { orderID: ord.OrderID }); o.peer = await call('chatPeerInfo', { orderID: ord.OrderID }) } }
    o.token = 'TEST-TOKEN'; return o;
  });
  fs.writeFileSync(__dirname + '/fixtures/demo.json', JSON.stringify(out, null, 1)); console.log(Object.keys(out).map(k => k + ':' + JSON.stringify(out[k] || null).length).join(' ')); await b.close();
})();
