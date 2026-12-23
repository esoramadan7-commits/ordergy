// Renders the 3D journey to ready pictures (public/film/*.bin), so visitors play it instead of computing it.
// node film/render.mjs land|port part parts [n] [q]   (needs `npm run film:dev` running). Then: node film/pack.mjs
import { chromium } from 'playwright'; import fs from 'fs';
const [, , kind = 'land', part = 0, parts = 1, n = 0, q = .5] = process.argv, L = kind === 'land', W = L ? 1728 : 540, H = L ? 720 : 1170, N = +n || (L ? 300 : 260), dir = `film-src/${kind}`; fs.mkdirSync(dir, { recursive: true });
// the phone show (.752 to .904) stays live, so no pictures are spent on it
export const at = (i, N) => { const k = i / (N - 1) * .848; return k <= .752 ? k : k + .152 };
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), pg = await b.newPage({ viewport: { width: W, height: H } });
await pg.goto((process.env.FILM_URL || 'http://localhost:5300') + '/film/index.html'); await pg.waitForFunction('window.__film', null, { timeout: 180000 });
await pg.evaluate(() => ({ ts: __film.trip.ts, L: __film.trip.L })).then(m => fs.writeFileSync('film-src/meta.json', JSON.stringify(m)));
for (let i = +part; i < N; i += +parts) { const f = `${dir}/${String(i).padStart(3, '0')}.webp`; if (fs.existsSync(f)) continue; const p = at(i, N), t0 = Date.now(); const d = await pg.evaluate(async ({ p, q }) => { const w = __film; w.frame(p, 3 + p * 40, .016); if (w.dirty) await new Promise(r => setTimeout(r, 200)); w.frame(p, 3 + p * 40, .016); const c = w.R.domElement; const b = await new Promise(r => c.toBlob(r, 'image/webp', q)); const u = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let k = 0; k < u.length; k += 8192) s += String.fromCharCode(...u.subarray(k, k + 8192)); return btoa(s) }, { p, q: +q }); fs.writeFileSync(f, Buffer.from(d, 'base64')); if (process.env.V) console.log(i, p.toFixed(3), Date.now() - t0, 'ms', d.length * .75 | 0) }
await b.close();
