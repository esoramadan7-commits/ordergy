// Plays the ready pictures of the journey with the scroll, forwards and backwards. Nothing heavy runs on the visitor's device.
import { SPAN } from './journey.js';
import PLAN from './film-plan.json';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export function createFilm(cv, { base }) {
  const x = cv.getContext('2d', { alpha: false }), land = innerWidth / innerHeight > .85, dir = base + 'film/' + (land ? 'land' : 'port') + '/', stage = cv.parentElement;
  const plan = PLAN[land ? 'land' : 'port'], N = plan.n, files = Array(N), pics = new Map(), busy = new Set(), weak = (navigator.deviceMemory || 8) <= 2 || /2g|3g/.test(navigator.connection?.effectiveType || ''), KEEP = weak ? 8 : 12, got = {};
  let cur = 0, dirn = 1, last = '', still = 0, chain = Promise.resolve(), fine = !weak, slow = 0, seen = 0, low = 1, shown = null;
  const cut = (list, u, from, n) => { let o = 0, i = 0; for (; i < list.length; i++) { const e = o + list[i][1]; if (e > n) break; if (i >= from) files[list[i][0]] = new Blob([u.subarray(o, e)], { type: 'image/webp' }); o = e } last = ''; return i };
  const pull = async name => { const l = plan.p[name], t0 = performance.now(); if (!l) return; const r = await fetch(dir + name + '.bin?v=' + PLAN.v); if (!r.ok) throw Error('pack'); const rd = r.body.getReader(), u = new Uint8Array(l.reduce((a, f) => a + f[1], 0)); let n = 0, done = 0; for (;;) { const c = await rd.read(); if (c.done) break; u.set(c.value, n); n += c.value.length; done = cut(l, u, done, n) } if (name.endsWith('0')) fine = !weak && slow < 3 && u.length / (performance.now() - t0) > 250 };
  const decode = i => { if (pics.has(i) || busy.has(i) || !files[i]) return; busy.add(i); createImageBitmap(files[i]).then(b => { busy.delete(i); pics.set(i, b); last = ''; if (pics.size > KEEP) { let far = -1, m = -1; for (const j of pics.keys()) { const q = Math.min(Math.abs(j - cur), Math.abs(j - alt)); if (q > m) { m = q; far = j } } pics.get(far).close(); pics.delete(far) } }, () => busy.delete(i)) };
  let alt = -999; const near = (i, s, set, lim = 9) => { for (let j = i, n = 0; j >= 0 && j < N && n < lim; j += s, n++) if (set === pics ? pics.has(j) : files[j]) return j; return -1 };
  const paint = (i, a, px, py, z = 1) => { const b = pics.get(i), s = Math.max(cv.width / b.width, cv.height / b.height) * 1.012 * z, w = b.width * s, h = b.height * s; x.globalAlpha = a; x.drawImage(b, cl((cv.width - w) / 2 - px * cv.width, cv.width - w, 0), cl((cv.height - h) / 2 - py * cv.height, cv.height - h, 0), w, h) };
  // the two ready pictures around film position k
  const around = (k, moving) => { const f = cl(k / SPAN) * (N - 1), i = Math.min(N - 1, Math.floor(f)); const lo = near(i, -1, files), hi = near(i + 1, 1, files); if (lo >= 0) decode(lo); if (hi >= 0) decode(hi); let a = near(i, -1, pics), b = near(i + 1, 1, pics); if (a < 0) a = b; if (b < 0) b = a; let r = b > a ? cl((f - a) / (b - a)) : 0; if (!moving) r = Math.round(r); return [a, b, r, i] };
  const film = { land, stops: PLAN.ts, metres: PLAN.L, get dirty() { return last === '' },
    /** the scene's still picture sits behind the moving one, so there is never an empty screen */
    poster(a, b) { const u = s => `${base}posters/${s}${land ? '' : '-m'}.webp`; stage.style.backgroundImage = `url(${u(a)})`; if (b) new Image().src = u(b) },
    /** a device that can't keep up gets a smaller canvas, then fewer pictures */
    pace(gap) { if (gap > 250) return; seen++; if (gap > 34) slow++; if (seen >= 50) { if (slow > 16) { if (low > .5) { low -= .25; film.resize() } fine = false } seen = slow = 0 } },
    /** ask for packs in this order; each is fetched once, one at a time so the first ones arrive fast */
    want(l) { const q = n => got[n] ??= (chain = chain.then(() => (n.endsWith('1') && !fine ? delete got[n] : pull(n))).catch(() => { delete got[n] })); l.forEach(s => q(s + 0)); l.forEach(s => q(s + 1)) }, has: n => got[n],
    resize() { const W = cv.clientWidth || innerWidth, H = cv.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, (land ? 1366 : 560) / W) * low, a = Math.round(W * d), b = Math.round(H * d); if (cv.width !== a || cv.height !== b) { cv.width = a; cv.height = b } last = '' },
    /** k: film position. k2, m: a second position fading in between two scenes. px, py: how far the picture steps aside for the text */
    draw(k, k2, m, px, py, dt) {
      const [a, b, r, i] = around(k, still < .2); if (i !== cur) { dirn = i > cur ? 1 : -1; cur = i; still = 0 } else still += dt; for (let s = 1, n = 0; s < 14 && n < 4; s++) if (files[i + dirn * s]) { decode(i + dirn * s); n++ }
      const B = m > 0 ? around(k2, false) : null; alt = B ? B[3] : -999; const has = a >= 0 || !!(B && B[0] >= 0); if (has !== shown) { shown = has; cv.style.opacity = has ? 1 : 0 } if (!has) return false; const key = [a, b, r.toFixed(2), B && B[0], m.toFixed(2), px.toFixed(3), py.toFixed(3)].join(); if (key === last) return true; last = key;
      if (a >= 0) { const z = 1 + m * .28; if (r < .98) paint(a, 1, px, py, z); if (r > .02) paint(b, r >= .98 ? 1 : r, px, py, z) } if (B && B[0] >= 0) paint(B[2] > .5 ? B[1] : B[0], a < 0 ? 1 : m * m, px, py, 1 + (1 - m) * .16); return true
    } };
  film.resize(); return film;
}
