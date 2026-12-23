// The live 3D scene the film is made from. Not part of the website: open it with `npm run film:dev`, then /film/index.html?p=0.2
import { createWorld } from '../src/world/world.js';
const Q = { hi: 1, far: 1, dof: 1, mb: 0, msaa: 4, dpr: 1, shadow: 2048, trails: 22000 }, tall = Math.min(1, Math.max(0, (1.25 - innerWidth / innerHeight) / .8));
const sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x) };
const lift = q => { let x = 0; for (const [a, b, s] of [[.15, .205, .17], [.284, .352, .19], [.378, .436, .16], [.45, .535, .12], [.566, .646, .2], [.672, .738, .16]]) x += sm(a - .014, a + .006, q) * (1 - sm(b - .006, b + .014, q)) * s; return [0, x ? .15 * tall * Math.min(1, x / .12) : 0] };
const w = await createWorld(document.querySelector('canvas'), { base: '/film/', scr0: '/public/screens/', Q, onProgress() {}, lang: 'ar' }); w.shift = lift; w.resize(); w.post.U.gr.value = 0; w.filming = 1; w.frame(+(new URLSearchParams(location.search).get('p') || .6), 5, .016); window.__film = w;
