// ORDERGY test harness: runs the REAL client code (Index.html + Courier*.html parts) in Chromium.
// Only the Apps Script server is replaced by a stub that serves fixtures (tools/test/fixtures/demo.json, demo data only).
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '../..'), AS = process.env.OG_APPS_DIR || path.join(ROOT, 'apps-script');
const FX = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/demo.json'), 'utf8'));
const EX = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/extra.json'), 'utf8'));

function assemble() {
  let h = fs.readFileSync(path.join(AS, 'Index.html'), 'utf8');
  const inc = n => fs.readFileSync(path.join(AS, n + '.html'), 'utf8');
  const SPLIT = !!process.env.OG_SPLIT; // live mode: parts are fetched at runtime via ogSplitParts2 and injected by #ogSplitLoader
  if (SPLIT) h = h.replace(/<\? if \(ogSplitEnabled_\(\)\) \{ \?>/, '').replace(/<\? \} \?>(?![\s\S]*<\? \} \?>)/, '');
  else h = h.replace(/<\? if \(ogSplitEnabled_\(\)\) \{ \?>[\s\S]*?<\? \} \?>/, '');
  h = h.replace(/<\?!= ogSplitEnabled_\(\) \? '' : include\('(\w+)'\) \?>/g, (_, n) => SPLIT ? '' : inc(n));
  h = h.replace(/<\?!= \(typeof ogBuildJson_[\s\S]*?\?>/, '{}').replace(/<\?!= JSON\.stringify\(typeof magic[\s\S]*?\?>/, '""');
  return h.replace(/<\?!?=?[\s\S]*?\?>/g, '');
}

const clone = o => JSON.parse(JSON.stringify(o));
function makeServer(over = {}) {
  const st = { calls: [], unmocked: new Set(), fx: clone(FX), delay: 120 };
  const user = clone(FX.open.dashboard.user || {}); user.role = 'courier';
  const part = n => { try { return fs.readFileSync(path.join(AS, n + '.html'), 'utf8') } catch (e) { return '' } };
  const base = {
    ogSplitParts2: (a) => ({ parts: (a[0] || []).map(n => { const t = part(n); return { name: n, len: t.length, text: t } }), missing: [] }),
    ogSplitPart2: (a) => { const t = part(a[0]); return { name: a[0], len: t.length, text: t } },
    ogSplitPart: (a) => part(a[0]),
    authLogin: () => ({ success: true, token: 'TEST-TOKEN', user: { role: 'courier', name: user.name, phone: user.phone, userID: 'U-TEST', hasPhoto: true } }),
    courierOpenData: () => ({ ...st.fx.open, success: true, dashboard: st.fx.open.dashboard, offers: st.fx.open.offers, trips: st.fx.open.trips }),
    courierOpenExtras: () => ({ offers: st.fx.open.offers, trips: st.fx.open.trips }),
    courierGetTrips: () => st.fx.open.trips, courierGetAvailableOrders: () => st.fx.open.offers,
    courierGetEarnings: () => st.fx.earnings, courierLeaderboard: () => st.fx.leaderboard,
    courierTripRoute: () => Object.assign({}, st.fx.route, { demoSkip: true }), chatPeerInfo: () => ({ success: true, photo: '', myPhoto: '' }),
    chatCustList: () => ({ success: true, open: true, peerName: 'العميل', custSeen: false, messages: [] }),
    chatList: () => ({ ...st.fx.chat, messages: st.messages || [] }), chatSend: (a) => { (st.messages = st.messages || []).push({ id: 'M' + Date.now(), mine: true, role: 'courier', text: String((a[0] || {}).text || ''), at: new Date().toISOString() }); return { success: true } },
    courierPingLocation: () => ({ success: true }), ogAssistantInfo: () => ({ success: true, info: { goal: 'هدفك 17 أوردر في اليوم', earn: 'مكسبك 88 ج' } }), getSupportWa: () => ({ wa: '201000000000' }),
    ...Object.fromEntries(Object.keys(EX).map(k => [k, () => clone(EX[k])])),
    profileGetInfo: () => ({ success: true, user: st.fx.open.dashboard.user }),
    merchantHeavyList: () => ({ success: false, message: 'unauthorized' }), merchantGetSecondary: () => ({ success: false, message: 'unauthorized' }),
  };
  const handlers = { ...base, ...over };
  const run = async (name, args, batched) => {
    st.calls.push({ name, args, t: Date.now(), batched: !!batched });
    const h = handlers[name];
    if (!h) { st.unmocked.add(name); return { success: true } }
    try { return await h(args, st) } catch (e) { return { __throw: String(e.message || e) } }
  };
  return { st, setHandler: (n, f) => { handlers[n] = f }, call: async (name, args) => {
    await new Promise(r => setTimeout(r, st.delay));
    if (name === 'ogBatch') { const out = []; for (const c of (args[0] || [])) { const r = await run(c.n, c.a || [], true); out.push(r && r.__throw ? { ok: 0, e: r.__throw } : { ok: 1, r }) } st.batches = (st.batches || 0) + 1; return JSON.stringify(out) }
    return run(name, args, false);
  } };
}

const STUB = () => {
  const mk = (s, f) => new Proxy({}, { get: (t, n) => {
    if (n === 'withSuccessHandler') return h => mk(h, f);
    if (n === 'withFailureHandler') return h => mk(s, h);
    if (n === 'withUserObject') return () => mk(s, f);
    return (...a) => { window.__node(String(n), a).then(r => { if (r && r.__throw) f && f({ message: r.__throw }); else s && s(r) }) };
  } });
  window.google = { script: { run: mk(null, null), host: { close() {}, setHeight() {}, setWidth() {} }, history: { push() {}, replace() {}, setChangeHandler() {} } } };
  window.__ogt3Done = true; try { ['ogTour3M_seen','ogTour3C_seen','ogTour2_seen','ogTour3_seen'].forEach(k => localStorage.setItem(k, '1')) } catch (e) {}
  window.__errs = []; window.addEventListener('error', e => window.__errs.push(String(e.message)));
  // timers/observers instrumentation (for perf specs)
  const M = window.__ogM = { iv: 0, ivLive: new Set(), ivFire: 0, mo: 0, moLive: new Set(), moFire: 0 };
  const sI = window.setInterval, cI = window.clearInterval;
  window.setInterval = function (f, t, ...a) { M.iv++; const w = function () { M.ivFire++; return f.apply(this, arguments) }; const id = sI.call(window, w, t, ...a); M.ivLive.add(id); return id };
  window.clearInterval = function (id) { M.ivLive.delete(id); return cI.call(window, id) };
  const MO = window.MutationObserver;
  window.MutationObserver = function (cb) { M.mo++; const o = new MO(function () { M.moFire++; return cb.apply(this, arguments) }); M.moLive.add(o); const d = o.disconnect.bind(o); o.disconnect = () => { M.moLive.delete(o); d() }; return o };
  window.MutationObserver.prototype = MO.prototype;
};

async function open(opts = {}) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, locale: 'ar-EG', timezoneId: 'Africa/Cairo', serviceWorkers: 'block' });
  if (!opts.noGeo) await ctx.grantPermissions(['geolocation'], { origin: 'https://ordergy.test' }); await ctx.setGeolocation({ latitude: 30.0131, longitude: 31.2089 });
  const page = await ctx.newPage(); const srv = makeServer(opts.handlers);
  if (opts.delay != null) srv.st.delay = opts.delay;
  if (opts.fixture) opts.fixture(srv.st.fx);
  await page.exposeFunction('__node', srv.call);
  await page.addInitScript(STUB);
  if (opts.init) await page.addInitScript(opts.init);
  const html = assemble();
  await page.route('**/*', r => { const u = r.request().url(); if (u === 'https://ordergy.test/') return r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html }); return r.abort() });
  if (opts.clock) await page.clock.install({ time: new Date('2026-12-19T10:00:00+02:00') });
  await page.goto('https://ordergy.test/', { waitUntil: 'domcontentloaded' });
  return { browser, page, srv, close: () => browser.close() };
}

async function loginCourier(t) {
  const { page } = t;
  await page.evaluate(() => { openAccountChoice('courier'); openLogin() });
  await page.fill('#loginPhone', '01000000003'); await page.fill('#loginPassword', 'test-only');
  await page.click('#loginButton');
  await page.waitForSelector('#courierMain', { state: 'attached', timeout: 15000 });
}

async function homeReady(t, ms = 20000) {
  await t.page.waitForSelector('#ogEarn26', { state: 'attached', timeout: ms });
  await t.page.waitForFunction(() => { const m = document.getElementById('courierMain'); return m && !m.classList.contains('og-hold26') && !document.getElementById('ogSk26') }, null, { timeout: ms });
}

module.exports = { open, loginCourier, homeReady, assemble, FX, ROOT };
