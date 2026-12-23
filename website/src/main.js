import './site.css';
import Lenis from 'lenis';
import { sound } from './sound.js';
import { initPage } from './pages.js';
import { LOGO, SEAMS, DASH } from './world/logo.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x) };
const root = document.documentElement, ROOT = new URL(root.dataset.base || './', location.href);
const store = { get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch {} } };
const qs = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)');
let world = null, lenis = null, p = 0, target = 0, mode = 'lite', here = location.href, loading = null, busy = false, rafOn = false;

/* ---------- which experience fits this device ---------- */
function gpu() { try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return 'none'; const e = g.getExtension('WEBGL_debug_renderer_info'), n = e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; g.getExtension('WEBGL_lose_context')?.loseContext(); return /swiftshader|llvmpipe|software|basic render/i.test(n) ? 'soft' : n || 'ok' } catch { return 'none' } }
function choose() {
  const f = qs.get('mode') || store.get('og-mode'); if (f === 'lite') return 'lite';
  const g = gpu(); if (g === 'none') return 'lite'; if (f === 'full') return 'full';
  if (calm.matches || g === 'soft' || navigator.connection?.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 2)) return 'lite'; return 'full';
}
function quality() {
  const touch = matchMedia('(pointer: coarse)').matches, small = Math.min(innerWidth, innerHeight) < 700, cores = navigator.hardwareConcurrency || 4;
  if (qs.get('q') === 'lo') return { hi: 0, far: 0, dof: 0, mb: 0, msaa: 0, dpr: 1, shadow: 1024, trails: 6000 };
  if (touch || small) return { hi: cores >= 6 ? 1 : 0, far: 0, dof: cores >= 6, mb: 0, msaa: 2, dpr: 1.5, shadow: 1024, trails: 9000 };
  return { hi: 1, far: 1, dof: 1, mb: 1, msaa: 4, dpr: 1.5, shadow: 2048, trails: 22000 };
}

/* ---------- loader: particles gather into the original mark ---------- */
function loader() {
  const el = $('#load'); if (!el) return { set() {}, async done() {} };
  const c = $('canvas', el), x = c.getContext('2d'), d = Math.min(devicePixelRatio || 1, 2), S = 300; c.width = c.height = S * d; x.scale(d, d);
  const o = document.createElement('canvas'); o.width = o.height = S; const q = o.getContext('2d', { willReadFrequently: true }); q.translate(20, 20); q.scale(260 / 72, 260 / 72); q.translate(4, 4); q.save(); q.translate(32, 38); q.rotate(-14 * Math.PI / 180); q.translate(-32, -38); q.fillStyle = '#fff'; for (const s of LOGO) q.fill(new Path2D(s)); q.globalCompositeOperation = 'destination-out'; q.lineWidth = 2.5; q.stroke(new Path2D(SEAMS)); q.globalCompositeOperation = 'source-over'; q.restore(); q.strokeStyle = '#fff'; q.lineWidth = 2.5; q.lineCap = 'round'; q.stroke(new Path2D(DASH));
  const im = q.getImageData(0, 0, S, S).data, P = []; for (let j = 0; j < S; j += 3) for (let i = 0; i < S; i += 3) if (im[(j * S + i) * 4 + 3] > 120) { const a = Math.random() * 6.283, r = 160 + Math.random() * 260; P.push([i, j, 150 + Math.cos(a) * r, 150 + Math.sin(a) * r, Math.random(), .8 + Math.random() * .9]) }
  let v = 0, t = 0, on = true, out = 0; const num = $('.ld-n', el), bar = $('.ld-b i', el);
  const draw = now => { if (!on) return; v += (t - v) * .09; if (t >= 1 && v > .995) v = 1; num.textContent = Math.round(v * 100); bar.style.transform = `scaleX(${v})`; x.clearRect(0, 0, S, S); x.fillStyle = '#F5B92E'; for (const a of P) { let k = cl(v * 1.5 - a[4] * .5); k = 1 - Math.pow(1 - k, 3); const w = (1 - k) * 14, X = a[2] + (a[0] - a[2]) * k + Math.sin(now / 700 + a[4] * 40) * w, Y = a[3] + (a[1] - a[3]) * k + Math.cos(now / 800 + a[4] * 50) * w; x.globalAlpha = (.25 + .75 * k); const s = a[5] * (1 + k * 1.1); x.fillRect(X, Y, s, s) } requestAnimationFrame(draw) }; requestAnimationFrame(draw);
  return { set(k) { t = Math.max(t, k) }, async done() { t = 1; while (v < 1) await new Promise(r => setTimeout(r, 40)); await new Promise(r => setTimeout(r, 380)); el.classList.add('out'); await new Promise(r => setTimeout(r, 1300)); on = false; el.remove() } };
}

/* ---------- overlay: every text block is scrubbed by the same p ---------- */
let S = [], home = null;
function split(el) { if (el.dataset.sp) return; el.dataset.sp = 1; let i = 0; el.innerHTML = el.innerHTML.split(/<br\s*\/?>/).map(l => `<span class="ln">${l.trim().split(/\s+/).map(w => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' ')}</span>`).join(''); el.style.setProperty('--n', i) }
function bindHome() {
  home = $('#journey'); S = []; if (!home) return;
  $$('.sc h1,.sc h2', home).forEach(split);
  S = $$('.sc', home).map(el => ({ el, a: +el.dataset.a, b: +el.dataset.b, i: +el.dataset.a <= 0, o: +el.dataset.b >= 1 }));
  $$('[data-pick]', home).forEach(b => b.onclick = () => world && jump(+b.dataset.pick)); $('.hint', home)?.addEventListener('click', () => scrollToY(H() * .05));
}
const H = () => home ? home.offsetHeight - innerHeight : 1;
const jump = q => scrollToY(home.offsetTop + q * H());
const scrollToY = (y, o = {}) => lenis ? lenis.scrollTo(y, { duration: 1.6, ...o }) : scrollTo({ top: y, behavior: calm.matches ? 'auto' : 'smooth' });
const setN = (el, v) => { const s = Math.round(v).toLocaleString('en-US'); if (el && el.textContent !== s) el.textContent = s };
let railI = -1;
function overlay(q) {
  for (const s of S) { const w = .013, B = s.el.id === 's6' && tall() > .3 ? .753 : s.b, k = Math.min(s.i ? 1 : sm(s.a, s.a + w * 1.7, q), 1), o = s.o ? 0 : sm(B - w, B, q); const vis = k > .002 && o < .998; if (vis !== s.v) { s.v = vis; s.el.classList.toggle('on', vis) } if (vis) { s.el.style.setProperty('--k', k.toFixed(3)); s.el.style.setProperty('--o', o.toFixed(3)); s.el.inert = k < .6 || o > .5 } }
  const T = world.trip; if (T) { setN($('#h-o'), T.done); const km = $('#h-km'); if (km) { const v = (T.m / 1000 * 6).toFixed(1); if (km.textContent !== v) km.textContent = v } setN($('#h-e'), Math.max(0, T.done - 3) * +(home.dataset.share || 80)) }
  const c = sm(.716, .738, q); $$('[data-cnt]', home).forEach(e => setN(e, +e.dataset.cnt * c));
  const sc = world.SC; let i = 0; for (let j = 0; j < 8; j++) if (q >= sc[j]) i = j; if (i !== railI) { railI = i; $$('.rail button', home).forEach((b, j) => b.setAttribute('aria-current', j === i)) }
  const bt = [.782, .797, .813, .829, .846, .861, .884]; let b = -1; bt.forEach((v, j) => { if (q >= v) b = j }); $$('.beats span', home).forEach((e, j) => e.classList.toggle('on', j === b && q < .902));
  $$('.sw [data-pick]', home).forEach(e => e.setAttribute('aria-pressed', q >= +e.dataset.pick - .002 && q < +e.dataset.to));
  document.body.classList.toggle('moving', q > .012); document.body.classList.toggle('noskip', q > .775); document.body.classList.toggle('past', scrollY > home.offsetTop + H() + innerHeight * .35);
}
/** where the picture sits so the text has room: share of the screen width/height */
const rtl = () => root.dir === 'rtl' ? 1 : -1, tall = () => cl((1.25 - innerWidth / innerHeight) / .8);
function shift(q) { const w = 1 - tall(), r = rtl(); let x = 0, y = 0; const seg = (a, b, sx, sy) => { const k = sm(a - .014, a + .006, q) * (1 - sm(b - .006, b + .014, q)); x += k * sx; y += k * sy }; seg(.15, .205, .17, 0); seg(.284, .352, .19, 0); seg(.378, .436, .16, 0); seg(.45, .535, .12, 0); seg(.566, .646, .2, 0); seg(.672, .738, .16, 0); const t = tall(); return [x * w * r, (x ? .15 * t * Math.min(1, x / .12) : 0) + y] }
const phoneShift = q => { const w = 1 - tall(), k = sm(.744, .752, q) * (1 - sm(.775, .784, q)) * .2 + sm(.784, .792, q) * (1 - sm(.902, .91, q)) * .0; return [-k * w * rtl(), tall() * .06] };

/* ---------- frame loop with adaptive quality ---------- */
let last = 0, slow = 0, fps = [];
function frame(now) {
  if (!rafOn) return; requestAnimationFrame(frame); lenis?.raf(now); if (!world || !home) return;
  const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; const top = home.offsetTop, y = scrollY - top; if (y > H() + innerHeight) return;
  target = cl(y / H()); p += (target - p) * (1 - Math.exp(-dt * 7)); if (Math.abs(target - p) < 1e-5) p = target;
  world.frame(p, now / 1000, dt); overlay(p); sound.tick(p, Math.abs(target - p));
  fps.push(dt); if (fps.length > 50) { const m = fps.sort((a, b) => a - b)[25]; fps = []; const Q = world.Q; if (m > 1 / 40) { if (++slow > 1) { slow = 0; if (Q.dof) { Q.dof = 0; world.post.setQ('DOF', 0) } else if (Q.mb) { Q.mb = 0; world.post.setQ('MB', 0) } else if (Q.dpr > .75) { Q.dpr = Math.max(.75, Q.dpr * .8); world.resize() } } } else slow = 0 }
}
const start = () => { if (!rafOn) { rafOn = true; last = performance.now(); requestAnimationFrame(frame) } }, stop = () => { rafOn = false };
document.addEventListener('visibilitychange', () => { document.hidden ? stop() : (home || lenis) && start(); sound.hold(document.hidden) });

async function begin() {
  if (!home) return; mode = choose(); root.dataset.mode = mode; if (mode === 'lite') { $('#load')?.remove(); lite(); return }
  if (world) { world.shift = shift; world.resize(); start(); return }
  const L = loader(); scrollTo(0, scrollY);
  try {
    const { createWorld } = await import('./world/world.js'); world = await (loading = createWorld($('#stage canvas'), { base: ROOT.href, Q: quality(), onProgress: k => L.set(k), lang: root.lang }));
    world.shift = shift; world.phoneShift = phoneShift; p = target = cl((scrollY - home.offsetTop) / H()); world.frame(p, 1, .016); await new Promise(r => setTimeout(r, 60)); world.frame(p, 1, .016); overlay(p); start(); await L.done();
  } catch (e) { console.error(e); world = null; root.dataset.mode = mode = 'lite'; $('#load')?.remove(); lite() }
}
function lite() { $$('.sc', home).forEach(e => { e.inert = false }); reveal(home); $$('[data-cnt]', home).forEach(e => e.textContent = (+e.dataset.cnt).toLocaleString('en-US')) }
let io; function reveal(r = document) { io?.disconnect(); io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -12% 0px' }); $$('.rv,.sc', r).forEach(e => io.observe(e)) }

/* ---------- pointer: parallax, phone drag, magnetic buttons ---------- */
let drag = null; addEventListener('pointermove', e => { world?.mouse(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); if (drag) { const dx = e.clientX - drag.x; drag.m += Math.abs(dx); drag.x = e.clientX; world?.spin(dx * .055) }
  if (e.pointerType === 'mouse') { const b = e.target.closest?.('.btn'); if (mag && mag !== b) { mag.style.translate = ''; mag = null } if (b && !calm.matches) { mag = b; const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .22}px ${(e.clientY - r.top - r.height / 2) * .3}px` } } }); let mag = null;
const nd = e => [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2];
addEventListener('pointerdown', e => { if (world && home && world.inStudio() && !e.target.closest('a,button') && world.phoneHit(...nd(e))) drag = { x: e.clientX, m: 0 } }); addEventListener('pointerup', e => { if (drag && drag.m < 6 && p > .782 && p < .876) { world.next(); sound.ping(.5) } drag = null }); addEventListener('pointercancel', () => drag = null);
addEventListener('resize', () => world?.resize());

/* ---------- pages change without a reload; the city stays loaded ---------- */
const abs = (doc, url) => { for (const [s, a] of [['[href]', 'href'], ['[src]', 'src']]) $$(s, doc.body).forEach(e => { const v = e.getAttribute(a); if (v && !/^(#|https?:|data:|mailto:|tel:)/.test(v)) e.setAttribute(a, new URL(v, url).href) }) };
async function swap(url, { push = true, keep = false } = {}) {
  if (busy) return; busy = true; const cur = $('#curtain'); let doc; const get = fetch(url).then(r => { if (!r.ok) throw r.status; return r.text() });
  try {
    if (!keep) { cur.classList.add('in'); await new Promise(r => setTimeout(r, 480)) } doc = new DOMParser().parseFromString(await get, 'text/html');
  } catch { location.href = url; return }
  abs(doc, url); const y = scrollY; for (const s of ['#top', '#main', '#foot']) $(s).replaceWith(document.adoptNode($(s, doc))); document.title = doc.title; root.lang = doc.documentElement.lang; root.dir = doc.documentElement.dir; document.body.className = doc.body.className; $('meta[name=description]')?.setAttribute('content', $('meta[name=description]', doc)?.content || ''); here = String(url); if (push) try { history.pushState({}, '', url) } catch {}
  store.set('og-lang', root.lang); const was = !!world; world?.setLang(root.lang); boot(true); if (keep) { lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y) } else { lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0); p = target = 0 }
  if (home && was && mode === 'full') overlay(p); setTimeout(() => cur.classList.remove('in'), 60); $('#main').focus({ preventScroll: true }); busy = false;
}
addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a || e.metaKey || e.ctrlKey || e.button || a.target === '_blank') return; const h = a.getAttribute('href'); if (h.startsWith('#')) { const t = document.getElementById(h.slice(1)); if (t) { e.preventDefault(); closeMenu(); scrollToY(t.getBoundingClientRect().top + scrollY - 70); } return } const u = new URL(a.href); if (!u.href.startsWith(ROOT.href) || !/(\.html|\/)$/.test(u.pathname)) return; e.preventDefault(); closeMenu(); if (u.href.split('#')[0] === here.split('#')[0]) { scrollToY(0); return } swap(u.href, { keep: a.hasAttribute('data-lang') }) });
addEventListener('popstate', () => { if (location.href.split('#')[0] !== here.split('#')[0]) swap(location.href, { push: false }) });
const closeMenu = () => { root.classList.remove('menu'); $('.mb')?.setAttribute('aria-expanded', false) };
addEventListener('keydown', e => e.key === 'Escape' && closeMenu());

function boot(again) {
  bindHome(); $('.mb').onclick = e => { const o = root.classList.toggle('menu'); e.currentTarget.setAttribute('aria-expanded', o) };
  const sb = $('.snd'); if (sb) { sb.setAttribute('aria-pressed', sound.on); sb.onclick = () => { sound.toggle(); sb.setAttribute('aria-pressed', sound.on) } }
  $$('[data-mode-set]').forEach(b => b.onclick = () => { store.set('og-mode', b.dataset.modeSet); if (b.dataset.modeSet === 'lite') { stop(); mode = root.dataset.mode = 'lite'; $$('.sc').forEach(e => e.inert = false); lite(); scrollTo(0, 0) } else { qs.delete('mode'); if (!$('#load')) { const l = document.createElement('div'); l.innerHTML = $('#ldt').innerHTML; document.body.append(l.firstElementChild) } scrollTo(0, 0); begin() } });
  if (!calm.matches && !lenis) { lenis = new Lenis({ lerp: .1, wheelMultiplier: .9, autoRaf: false }) }
  if (home) begin(); else { $('#load')?.remove(); root.dataset.mode = 'page'; start(); reveal() } if (home) reveal($('#services')); initPage({ $, $$, calm: calm.matches, scrollToY });
}
window.__og = { seek(q, t = 7) { stop(); p = target = q; world.frame(q, t, .016); overlay(q) }, get world() { return world }, get p() { return p }, stop, start };
boot();
