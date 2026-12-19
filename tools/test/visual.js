// Visual baselines: fixed clock + frozen animations; compare PNGs in a browser canvas (no extra deps).
const fs = require('fs'), path = require('path'); const L = require('./lib');
const DIR = path.join(__dirname, 'baseline'), OUT = path.join(__dirname, 'results/shots'); const TOL = 0.004; // 0.4% of pixels
const FREEZE = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}';
const SHOTS = [
  { name: 'home', go: async t => { await L.homeReady(t) } },
  { name: 'trip-route', go: async t => { await L.homeReady(t); await t.page.evaluate(id => ogRouteOpen(id), L.FX.open.trips.trips.find(x => x.status === 'Active').tripID); await t.page.waitForSelector('#ogRouteOv .og4-sheet', { state: 'attached', timeout: 10000 }) } },
  { name: 'tab-earnings', go: async t => { await L.homeReady(t); await t.page.evaluate(() => courierTab('earnings')); await t.page.waitForTimeout(800) } },
];
async function stable(page) { // capture only when two consecutive frames are byte-identical (no tolerance change)
  let prev = await page.screenshot(), same = 0; for (let i = 0; i < 20; i++) { await page.waitForTimeout(450); const cur = await page.screenshot(); if (cur.equals(prev)) { if (++same >= 3) return cur } else same = 0; prev = cur } return prev }
async function diff(page, a, b) { return page.evaluate(async ([a, b]) => { const ld = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/png;base64,' + s }); const [x, y] = await Promise.all([ld(a), ld(b)]); if (x.width !== y.width || x.height !== y.height) return 1; const c = document.createElement('canvas'); c.width = x.width; c.height = x.height; const g = c.getContext('2d'); g.drawImage(x, 0, 0); const A = g.getImageData(0, 0, c.width, c.height).data; g.clearRect(0, 0, c.width, c.height); g.drawImage(y, 0, 0); const B = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < A.length; i += 4) if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 60) n++; return n / (c.width * c.height) }, [a, b]) }
module.exports.run = async (update) => {
  fs.mkdirSync(DIR, { recursive: true }); fs.mkdirSync(OUT, { recursive: true }); const out = [];
  const shots = [];
  for (const s of SHOTS) {
    const t = await L.open({ clock: true }); try { await L.loginCourier(t); await s.go(t) } catch (e) { out.push({ name: s.name, pass: false, label: 'could not render: ' + String(e.message).split('\n')[0] }); await t.close(); continue } await t.page.waitForSelector('.h301-g', { state: 'attached', timeout: 10000 }).catch(() => {}); await t.page.waitForTimeout(500); for (let k = 0; k < 8; k++) { await t.page.evaluate(() => { const d = document.querySelector('.h301-dots i'); d && d.click(); }); await t.page.waitForTimeout(900); if (await t.page.evaluate(() => { const c = document.querySelector('.h301-car'); return !c || c.firstElementChild.classList.contains('on') })) break } await t.page.evaluate(() => { for (let i = 1; i < 20000; i++) clearInterval(i) }); await t.page.clock.pauseAt((await t.page.evaluate(() => Date.now())) + 50); await t.page.waitForTimeout(300); await t.page.addStyleTag({ content: FREEZE }); await t.page.waitForTimeout(400);
    const buf = await stable(t.page); fs.writeFileSync(path.join(OUT, s.name + '.png'), buf); await t.close(); shots.push({ s, buf });
  }
  const cmp = await L.open(); await cmp.page.setContent('<body></body>');
  for (const { s, buf } of shots) {
    const bp = path.join(DIR, s.name + '.png');
    if (update || !fs.existsSync(bp)) { fs.writeFileSync(bp, buf); out.push({ name: s.name, pass: true, label: 'baseline ' + (update ? 'updated' : 'created') }); continue }
    const d = await diff(cmp.page, buf.toString('base64'), fs.readFileSync(bp).toString('base64'));
    out.push({ name: s.name, pass: d <= TOL, label: 'pixel diff ' + (d * 100).toFixed(3) + '% (limit ' + TOL * 100 + '%)' });
  }
  await cmp.close(); return out;
};
