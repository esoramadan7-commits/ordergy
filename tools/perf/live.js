// Runtime baseline on the DEMO courier account only. Creds come from env OG_PH / OG_PW (never stored).
// Usage: OG_PH=.. OG_PW=.. NODE_PATH=$(npm root -g) node tools/perf/live.js [url]
const { chromium } = require('playwright');
const URL = process.argv[2] || 'https://script.google.com/macros/s/AKfycbx9kmmqqFTGaGXFjXY1XXjjDfLvAcCH6c9ctxHkA4DE7qku6je4f2jts4a4Z7eYQra_dQ/exec';
const INSTR = () => {
  if (window.__ogM) return; const M = window.__ogM = { iv: 0, ivLive: new Set(), ivFire: 0, ivBy: {}, mo: 0, moLive: new Set(), moFire: 0, to: 0, long: 0 };
  const sI = window.setInterval, cI = window.clearInterval, sT = window.setTimeout;
  window.setInterval = function (f, t, ...a) { M.iv++; let id; const w = function () { M.ivFire++; return f.apply(this, arguments) }; id = sI.call(window, w, t, ...a); M.ivLive.add(id); const k = String(t); M.ivBy[k] = (M.ivBy[k] || 0) + 1; return id };
  window.clearInterval = function (id) { M.ivLive.delete(id); return cI.call(window, id) };
  window.setTimeout = function (f, t, ...a) { M.to++; return sT.call(window, f, t, ...a) };
  const MO = window.MutationObserver;
  window.MutationObserver = function (cb) { M.mo++; const o = new MO(function () { M.moFire++; return cb.apply(this, arguments) }); M.moLive.add(o); const d = o.disconnect.bind(o); o.disconnect = () => { M.moLive.delete(o); d() }; return o };
  window.MutationObserver.prototype = MO.prototype;
  try { new PerformanceObserver(l => { M.long += l.getEntries().length }).observe({ entryTypes: ['longtask'] }) } catch (e) {}
};
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await p.addInitScript(INSTR);
  await p.goto(URL, { waitUntil: 'domcontentloaded' });
  let app = null; const find = async () => { for (const f of p.frames()) if (await f.locator('#loginPage').count().catch(() => 0)) return f; return null };
  for (let i = 0; i < 60 && !app; i++) { await p.waitForTimeout(500); app = await find() }
  await app.evaluate(() => { openAccountChoice('courier'); openLogin() }); await p.waitForTimeout(400);
  await app.fill('#loginPhone', process.env.OG_PH); await app.fill('#loginPassword', process.env.OG_PW);
  const t0 = Date.now(); await app.click('#loginButton');
  let home = null; for (let i = 0; i < 120 && !home; i++) { await p.waitForTimeout(250); for (const f of p.frames()) if (await f.locator('#courierMain').count().catch(() => 0)) home = f }
  const tMain = Date.now() - t0;
  await home.waitForSelector('#ogEarn26', { timeout: 60000 }); const tEarn = Date.now() - t0;
  const read = () => home.evaluate(() => { const M = window.__ogM; return { setInterval_created: M.iv, setInterval_live: M.ivLive.size, interval_callbacks: M.ivFire, MO_created: M.mo, MO_live: M.moLive.size, MO_callbacks: M.moFire, longtasks: M.long, intervals_by_ms: M.ivBy, dom_nodes: document.getElementsByTagName('*').length } });
  await p.waitForTimeout(2000); const a = await read(); await p.waitForTimeout(10000); const c = await read();
  const out = { t_courierMain_ms: tMain, t_home_ready_ms: tEarn, after_ready: a, idle_10s: { interval_callbacks_per_s: (c.interval_callbacks - a.interval_callbacks) / 10, MO_callbacks_per_s: (c.MO_callbacks - a.MO_callbacks) / 10, longtasks: c.longtasks - a.longtasks }, end: c };
  console.log(JSON.stringify(out, null, 1)); await b.close();
})();
