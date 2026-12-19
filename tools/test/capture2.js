// One-off: replay the app's own automatic read-only calls on the DEMO account to fill fixtures/extra.json (creds via env, never stored).
const { chromium } = require('playwright'); const fs = require('fs');
const URL = 'https://script.google.com/macros/s/AKfycbx9kmmqqFTGaGXFjXY1XXjjDfLvAcCH6c9ctxHkA4DE7qku6je4f2jts4a4Z7eYQra_dQ/exec';
const CALLS = JSON.parse(fs.readFileSync('/tmp/unm.json', 'utf8')); delete CALLS.merchantHeavyList; delete CALLS.merchantGetSecondary;
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await p.goto(URL, { waitUntil: 'domcontentloaded' });
  let app = null; for (let i = 0; i < 60 && !app; i++) { await p.waitForTimeout(500); for (const f of p.frames()) if (await f.locator('#loginPage').count().catch(() => 0)) app = f }
  await app.evaluate(() => { openAccountChoice('courier'); openLogin() }); await p.waitForTimeout(400);
  await app.fill('#loginPhone', process.env.OG_PH); await app.fill('#loginPassword', process.env.OG_PW); await app.click('#loginButton');
  let home = null; for (let i = 0; i < 160 && !home; i++) { await p.waitForTimeout(250); for (const f of p.frames()) if (await f.locator('#courierMain').count().catch(() => 0)) home = f }
  await home.waitForFunction(() => window.courierState && courierState.dash, null, { timeout: 90000 });
  const out = await home.evaluate(async (calls) => {
    const tok = window.currentToken, res = {};
    for (const [n, a] of Object.entries(calls)) {
      const args = JSON.parse(JSON.stringify(a).split('TEST-TOKEN').join(tok));
      res[n] = await new Promise(r => { const t = setTimeout(() => r({ __timeout: 1 }), 25000); try { google.script.run.withSuccessHandler(x => { clearTimeout(t); r(x) }).withFailureHandler(e => { clearTimeout(t); r({ __err: String(e && e.message || e) }) })[n](...args) } catch (e) { clearTimeout(t); r({ __err: String(e) }) } });
    } return res }, CALLS);
  const walk = o => { if (typeof o === 'string') return o.length > 2000 ? '' : o; if (Array.isArray(o)) return o.map(walk); if (o && typeof o === 'object') { const r = {}; for (const k in o) r[k] = walk(o[k]); return r } return o };
  const clean = walk(out); fs.writeFileSync(__dirname + '/fixtures/extra.json', JSON.stringify(clean, null, 1));
  console.log(Object.entries(clean).map(([k, v]) => k + ':' + JSON.stringify(v).slice(0, 80)).join('\n')); await b.close();
})();
