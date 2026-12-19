// Attribute timers and MutationObservers to the <script id> that created them (real client code, stub server).
// Usage: NODE_PATH=$(npm root -g) node tools/perf/attrib.js [seconds]
const L = require('../test/lib');
const INIT = () => {
  const A = window.__attr = { iv: [], mo: [] };
  const sI = window.setInterval, cI = window.clearInterval;
  const where = () => new Error().stack.split('\n').slice(2, 12).filter(l => /ordergy\.test/.test(l)).slice(0, 6).map(l => { const m = l.match(/:(\d+):(\d+)\)?$/); return m ? m[1] : '' }).join(',');
  const I2 = window.setInterval;
  window.setInterval = function (f, t, ...a) { const w = where(), rec = { w, t, fires: 0, live: true }; A.iv.push(rec); const id = I2.call(window, function () { rec.fires++; return f.apply(this, arguments) }, t, ...a); rec.id = id; return id };
  const C2 = window.clearInterval; window.clearInterval = function (id) { A.iv.forEach(r => { if (r.id === id) r.live = false }); return C2.call(window, id) };
  const MO = window.MutationObserver;
  window.MutationObserver = function (cb) { const w = where(), rec = { w, fires: 0, live: true }; A.mo.push(rec); const o = new MO(function () { rec.fires++; return cb.apply(this, arguments) }); const d = o.disconnect.bind(o); o.disconnect = () => { rec.live = false; d() }; return o };
  window.MutationObserver.prototype = MO.prototype;
};
(async () => {
  const secs = Number(process.argv[2] || 8);
  const t = await L.open({ init: INIT }); await L.loginCourier(t); await L.homeReady(t); await t.page.waitForTimeout(1500);
  const read = () => t.page.evaluate(() => JSON.parse(JSON.stringify(window.__attr))); const a = await read(); await t.page.waitForTimeout(secs * 1000); const b = await read();
  const lines = L.assemble().split('\n'); const idAt = ln => { if (!lines[ln - 1]) return '(harness)'; for (let i = ln - 1; i >= 0; i--) { const m = lines[i].match(/<(script|style)[^>]*\bid="([^"]+)"/g); if (m) { const last = m[m.length - 1].match(/id="([^"]+)"/)[1]; return last } } return '(inline)' };
  const agg = {};
  const add = (kind, rec, i, before) => { const id = (rec.w.split(',').map(Number).filter(Boolean).map(idAt).find(x => x !== 'ogCourierGov26') || 'ogCourierGov26'), k = id, e = agg[k] = agg[k] || { id, ivLive: 0, ivPerS: 0, moLive: 0, moPerS: 0, periods: [] };
    const f0 = before[i] ? before[i].fires : 0, rate = (rec.fires - f0) / secs; if (kind === 'iv') { if (rec.live) e.ivLive++; e.ivPerS += rate; e.periods.push(rec.t) } else { if (rec.live) e.moLive++; e.moPerS += rate } };
  b.iv.forEach((r, i) => add('iv', r, i, a.iv)); b.mo.forEach((r, i) => add('mo', r, i, a.mo));
  const key = process.argv[3] === 'iv' ? (r => r.ivPerS) : (r => r.ivPerS + r.moPerS); const rows = Object.values(agg).sort((x, y) => key(y) - key(x));
  const tot = rows.reduce((s, r) => ({ ivLive: s.ivLive + r.ivLive, moLive: s.moLive + r.moLive, ivPerS: s.ivPerS + r.ivPerS, moPerS: s.moPerS + r.moPerS }), { ivLive: 0, moLive: 0, ivPerS: 0, moPerS: 0 });
  console.log('TOTAL', JSON.stringify({ ivLive: tot.ivLive, moLive: tot.moLive, ivPerS: +tot.ivPerS.toFixed(1), moPerS: +tot.moPerS.toFixed(1) }));
  rows.slice(0, 18).forEach(r => console.log(r.id.padEnd(22), 'iv live', r.ivLive, 'cb/s', r.ivPerS.toFixed(1).padStart(6), '| mo live', r.moLive, 'cb/s', r.moPerS.toFixed(1).padStart(6), '| periods', r.periods.slice(0, 4).join(',')));
  await t.close();
})();
