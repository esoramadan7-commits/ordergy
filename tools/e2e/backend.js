// The REAL ORDERGY server code (apps-script/*.js) over an isolated in-memory database. Nothing here can reach the live sheet, real users or Firebase.
const { Worker, MessageChannel } = require('worker_threads'), path = require('path'), crypto = require('crypto');
const DIR = process.env.OG_APPS_DIR || path.resolve(__dirname, '../../apps-script');
// Typical Apps Script costs in ms. scale 0 = no waiting (rules tests), 1 = like the live server (timing tests).
const LAT = { start: 350, 'ss.open': 60, 'sh.read': 200, 'sh.write': 90, 'sh.append': 110, 'sh.dim': 40, 'sh.del': 120, 'ca.get': 18, 'ca.put': 18, 'ca.rm': 12, 'pr.get': 12, 'pr.set': 25, 'pr.all': 40, 'lk.get': 15, 'lk.rel': 8, url: 130, 'dr.put': 700, 'dr.get': 350 };
const HAV = (a, b) => { const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)) };
function start(o = {}) {
  const T = { sheets: {}, fmt: {}, props: {}, cache: {}, drive: {}, mail: [], push: [], sig: [], urls: [], trg: [], calls: [], errors: [], dateLeak: new Set() }, lat = { ...LAT, scale: o.scale || 0 };
  let off = o.off || 0, holder = 0, waiters = [], onSig = [], n = 0; const now = () => Date.now() + off;
  const cell = (s, c, v) => { if (v && v.__d) return v; if (typeof v !== 'string') return v; if (v[0] === "'") return v.slice(1); if ((T.fmt[s] || {})[c] === '@') return v; if (/^\s*-?\d+(\.\d+)?\s*$/.test(v) && v.trim().length < 16) return Number(v); if (/^(true|false)$/i.test(v)) return v.toLowerCase() === 'true'; if (/^\d{4}-\d\d-\d\d$/.test(v)) return { __d: new Date(v + 'T00:00:00+02:00').toISOString() }; if (/^\d{1,2}:\d\d$/.test(v)) return { __d: '1899-12-30T' + v.padStart(5, '0') + ':00.000Z' }; return v };
  const dim = s => { const R = T.sheets[s]; let r = R.length; while (r && R[r - 1].every(c => c === '' || c === undefined)) r--; let w = 0; for (let i = 0; i < r; i++) for (let k = R[i].length; k > w; k--) if (R[i][k - 1] !== '' && R[i][k - 1] !== undefined) { w = k; break } return [r, w] };
  const net = q => { T.urls.push(q); const u = q.url, ok = (b, c = 200) => ({ code: c, body: typeof b === 'string' ? b : JSON.stringify(b) }); if (T.net) { const r = T.net(q); if (r) return r }
    if (o.net) { const r = o.net(q); if (r) return r }
    if (/fcm\.googleapis/.test(u)) { const m = JSON.parse(q.payload).message; T.push.push({ at: Date.now(), token: m.token, ...m.data, message: m }); return ok({ name: 'x' }) }
    if (/firebasedatabase/.test(u)) { const p = u.replace(/^https:\/\/[^/]+\//, '').replace(/\.json.*/, ''), v = q.payload ? JSON.parse(q.payload) : null; T.sig.push({ at: Date.now(), path: p, v }); onSig.forEach(f => f(p, v)); return ok(v || {}) }
    if (/geoapify\.com\/v1\/routing/.test(u)) { const w = decodeURIComponent(u.match(/waypoints=([^&]+)/)[1]).split('|').map(x => x.split(',').map(Number)), legs = []; for (let i = 1; i < w.length; i++) legs.push({ time: Math.round(HAV(w[i - 1], w[i]) * 1.3 / 28 * 3600) }); return ok({ results: [{ time: legs.reduce((t, l) => t + l.time, 0), legs, geometry: legs.map((l, i) => [0, .5, 1].map(k => ({ lat: w[i][0] + (w[i + 1][0] - w[i][0]) * k, lon: w[i][1] + (w[i + 1][1] - w[i][1]) * k }))) }] }) }
    if (/geoapify\.com/.test(u)) { const la = +(u.match(/lat=([\d.]+)/) || [])[1] || 30.05, lo = +(u.match(/lon=([\d.]+)/) || [])[1] || 31.25; return ok({ results: [{ lat: la, lon: lo, formatted: 'شارع التحرير، الدقي، الجيزة، مصر', result_type: 'street', city: 'الجيزة', state: 'الجيزة', suburb: 'الدقي', street: 'شارع التحرير' }] }) }
    if (/photon/.test(u)) return ok({ features: [{ geometry: { coordinates: [31.2118, 30.0384] }, properties: { name: 'شارع التحرير', district: 'الدقي', city: 'الجيزة', state: 'الجيزة', countrycode: 'EG', type: 'street' } }] });
    return ok('{}', 503) };
  const H = {
    'ss.has': s => !!T.sheets[s], 'ss.list': () => Object.keys(T.sheets), 'ss.add': s => { if (T.sheets[s]) throw Error('A sheet with the name "' + s + '" already exists.'); T.sheets[s] = []; T.fmt[s] = {} }, 'ss.rm': s => { delete T.sheets[s] },
    'sh.dim': dim, 'sh.read': (s, r, c, nr, nc) => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, k) => (T.sheets[s][r - 1 + i] || [])[c - 1 + k] ?? '')),
    'sh.write': (s, r, c, v) => v.forEach((row, i) => { const R = T.sheets[s]; while (R.length < r + i) R.push([]); row.forEach((x, k) => { const L = R[r - 1 + i]; while (L.length < c + k) L.push(''); L[c - 1 + k] = cell(s, c + k, x) }) }), 'sh.append': (s, v) => { const at = dim(s)[0]; T.sheets[s][at] = v.map((x, k) => cell(s, k + 1, x)) }, 'sh.fmt': (s, c, nc, f) => { for (let k = 0; k < nc; k++) T.fmt[s][c + k] = f },
    'sh.del': (s, r, k) => { T.sheets[s].splice(r - 1, k) }, 'sh.clear': s => { T.sheets[s] = [] },
    'pr.get': k => T.props[k] ?? null, 'pr.set': (k, v) => { if (v.length > 9216) throw Error('Argument too large: value'); T.props[k] = v }, 'pr.del': k => { delete T.props[k] }, 'pr.all': p => Object.fromEntries(Object.entries(T.props).filter(([k]) => k.startsWith(p)).map(([k, v]) => [k.slice(p.length), v])),
    'ca.get': ks => { const r = {}; ks.forEach(k => { const h = T.cache[k]; if (h && h.x > now()) r[k] = h.v }); return r }, 'ca.put': (m, t) => Object.keys(m).forEach(k => { T.cache[k] = { v: m[k], x: now() + t * 1000 } }), 'ca.rm': ks => ks.forEach(k => delete T.cache[k]),
    url: l => l.map(net), 'dr.put': (b, type, name) => { const id = 'E2E' + crypto.randomBytes(15).toString('hex'); T.drive[id] = { b, type, name }; return id }, 'dr.get': id => T.drive[id], 'dr.has': id => id === 'root' || !!T.drive[id], 'dr.set': (id, b) => { T.drive[id].b = b }, 'dr.trash': (id, v) => { T.drive[id].trashed = v }, 'dr.folder': () => { const id = 'FLD' + crypto.randomBytes(15).toString('hex'); T.drive[id] = { folder: 1 }; return id },
    mail: a => { T.mail.push(a) }, trg: x => { T.trg.push(x); return {} }
  };
  const pool = [], q = []; const next = () => { const w = pool.find(x => !x.job); if (w && q.length) { w.job = q.shift(); w.job.t0 = Date.now(); w.w.postMessage({ id: 1, name: w.job.name, args: w.job.args, code: w.job.code, off }) } };
  for (let i = 0; i < (o.workers || 6); i++) { const sig = new SharedArrayBuffer(4), flag = new Int32Array(sig), ch = new MessageChannel(), me = { job: null };
    const send = m => { ch.port1.postMessage(m); Atomics.store(flag, 0, 1); Atomics.notify(flag, 0) };
    ch.port1.on('message', ({ op, a }) => {
      if (op === 'lk.get') { if (!holder || holder === me) { holder = me; return send({ r: true }) } const w = { me, ok: () => { clearTimeout(w.t); holder = me; send({ r: true }) } }; w.t = setTimeout(() => { waiters = waiters.filter(x => x !== w); send({ r: false }) }, a[0] || 0); waiters.push(w); return }
      if (op === 'lk.rel') { if (holder === me) { holder = 0; const w = waiters.shift(); if (w) w.ok() } return send({}) }
      try { send({ r: H[op](...a) }) } catch (e) { send({ e: e.message }) } });
    me.w = new Worker(path.join(__dirname, 'worker.js'), { workerData: { dir: DIR, sig, port: ch.port2, lat }, transferList: [ch.port2] });
    me.w.on('message', m => { const j = me.job; me.job = null; if (holder === me) { holder = 0; const w = waiters.shift(); if (w) w.ok() } if (m.dateLeak) T.dateLeak.add(j.name); if (j.name) { T.calls.push({ n: j.name, ms: m.ms, wait: j.t0 - j.tq, stat: m.stat, e: m.e, at: j.tq, who: j.who }); if (m.e) T.errors.push({ n: j.name, e: m.e, who: j.who, args: JSON.stringify(j.args).slice(0, 300), stack: m.stack.split('\n').slice(0, 5).join(' | ') }) } if (m.log && o.log) m.log.forEach(l => console.log('   srv>', l)); m.e ? j.no(new Error(m.e + (j.code ? '\n' + m.stack : ''))) : j.yes(m.r); next() });
    me.w.on('error', e => { console.error('WORKER', e) }); pool.push(me) }
  const add = j => new Promise((yes, no) => { q.push({ ...j, yes, no, tq: Date.now() }); next() });
  const B = { T, lat, now, get off() { return off }, setOff: v => { off = v }, call: (name, args, who) => add({ name, args, who }), x: code => add({ code }), onSig: f => onSig.push(f), offSig: f => { onSig = onSig.filter(x => x !== f) },
    rows: s => { const R = T.sheets[s] || [[]]; return R.slice(1).filter(r => r.some(c => c !== '')).map(r => Object.fromEntries(R[0].map((h, i) => [h, r[i] && r[i].__d || (r[i] ?? '')]))) }, row: (s, k, v) => B.rows(s).find(r => String(r[k]) === String(v)), stop: () => Promise.all(pool.map(p => p.w.terminate())) };
  return B;
}
module.exports = { start, LAT };
