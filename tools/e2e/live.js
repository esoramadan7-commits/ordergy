// Interactive session: keeps the isolated server and the pages open, runs JS sent to it.  node tools/e2e/live.js 7801 &   then   tools/e2e/x.sh 7801 'code'
// In scope: W, P (opened pages by id), D (button presser by id), open(id,opts), sleep, S (screenshot dir), press(id, regex, wait).
const http = require('http'), { world } = require('./world.js'), drive = require('./drive.js');
(async () => { const port = +process.argv[2] || 7801, W = await world({ scale: +(process.env.SCALE || 0.2), workers: 6 }), P = {}, D = {}, V = {}, S = process.env.SHOTS || '/tmp', sleep = ms => new Promise(r => setTimeout(r, ms)); let n = 0;
  const open = async (id, o) => { P[id] = await W.open(id, o); D[id] = drive(P[id]); await sleep(2500); return P[id] };
  const press = async (id, re, w = 900) => { const r = await D[id].tap(re); await sleep(w); return '«' + r.slice(0, 50) + '» toast[' + (await D[id].toast()).slice(0, 110) + ']\n   ' + (await D[id].btns()).join(' | ').slice(0, 900) };
  const A = Object.getPrototypeOf(async () => {}).constructor;
  http.createServer((q, r) => { let b = ''; q.on('data', x => b += x); q.on('end', async () => { const out = [], log = (...a) => out.push(a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' ')); const e0 = W.be.T.errors.length;
    try { const v = await Promise.race([new A('W', 'P', 'D', 'V', 'S', 'open', 'press', 'sleep', 'log', 'require', b)(W, P, D, V, S, open, press, sleep, log, require), sleep(75000).then(() => 'TIMEOUT')]); v !== undefined && log(v) } catch (e) { log('ERR', String(e.message || e).slice(0, 1500)) }
    W.be.T.errors.slice(e0).forEach(e => log('SRV', e.who, e.n, e.e)); for (const id in P) if (P[id].errs.length) { log('JSERR', id, P[id].errs.splice(0)) } r.end(out.join('\n') + '\n'); if (/^quit/.test(b)) process.exit() }) }).listen(port, '127.0.0.1') })();
