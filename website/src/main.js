import './site.css';
import Lenis from 'lenis';
import { sound } from './sound.js';
import { createFilm } from './film.js';
import { initPage } from './pages.js';
import { createPhone } from './phone.js';
import { SEG, SCREENS, plan, length } from './journey.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x) };
const root = document.documentElement, ROOT = new URL(root.dataset.base || './', location.href);
const store = { get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch {} } };
const qs = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)');
let film = null, filmP = null, phone = null, lenis = null, p = 0, target = 0, mode = 'page', role = null, plans = [], here = location.href, busy = false, rafOn = false;
const ses = { get(k) { try { return sessionStorage.getItem(k) } catch { return null } }, set(k, v) { try { sessionStorage.setItem(k, v) } catch {} } };

/* ---------- which experience fits this visitor ---------- */
function choose() { const f = qs.get('mode') || store.get('og-mode'); if (f === 'lite' || f === 'film') return f; return calm.matches || navigator.connection?.saveData ? 'lite' : 'film' }

/* ---------- opening screen of the app, then "merchant or courier?" ---------- */
const T0 = performance.now();
function gate() {
  const el = $('#gate'); return new Promise(ok => { if (!el) return ok(role || 'merchant'); const known = ses.get('og-role') || qs.get('role'); const go = r => { ses.set('og-role', r); ok(r) };
    if (known in SCREENS && again) { el.remove(); return go(known) }
    $$('[data-role]', el).forEach(b => b.onclick = () => { if (el.classList.contains('sp')) return; go(b.dataset.role); el.classList.add('out'); setTimeout(() => el.remove(), 900) });
    const left = Math.max(0, (calm.matches ? 900 : 2300) - (performance.now() - T0)); setTimeout(() => { if (qs.get('role') in SCREENS) { go(qs.get('role')); el.classList.add('out'); setTimeout(() => el.remove(), 900) } else { el.classList.remove('sp'); $('.g-b', el).inert = false; el.focus({ preventScroll: true }) } }, left) });
}
let again = false;

/* ---------- overlay: every text block is scrubbed by the same p ---------- */
let S = [], home = null;
function split(el) { if (el.dataset.sp) return; el.dataset.sp = 1; let i = 0; el.innerHTML = el.innerHTML.split(/<br\s*\/?>/).map(l => `<span class="ln">${l.trim().split(/\s+/).map(w => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' ')}</span>`).join(''); el.style.setProperty('--n', i) }
function bindHome() {
  home = $('#journey'); S = []; if (!home) return; phone = null;
  $$('.sc h1,.sc h2', home).forEach(split); $('.hint', home)?.addEventListener('click', () => scrollToY(home.offsetTop + H() * .07));
}
/** show one of the two journeys */
function setRole(r) {
  role = r; root.dataset.role = r; plans = plan(r); home.style.setProperty('--len', length(r)); S = $$(`.jr[data-r=${r}] .sc`, home).map((el, i, l) => { const q = plans[i], w = q.b - q.a; return { el, i: !i, o: i === l.length - 1, a: q.a + w * .12, b: q.b - w * .1 } });
  $$('.jr', home).forEach(j => { j.inert = j.dataset.r !== r }); $$('.jr .sc', home).forEach(e => { e.classList.remove('on'); e.inert = false }); $$('.jr .rail button', home).forEach(b => b.onclick = () => { const q = plans[+b.dataset.i]; jump(+b.dataset.i ? q.a + (q.b - q.a) * .45 : 0) });
  $$('[data-to-role]').forEach(b => b.onclick = () => { ses.set('og-role', b.dataset.toRole); setRole(b.dataset.toRole); scrollNow(0); if (mode === 'film') { feed(0, true); phoneFor() } else lite() }); railI = -1; beatI = -2;
}
const scrollNow = y => { lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); p = target = cl((y - home.offsetTop) / H()) };
const H = () => home ? home.offsetHeight - innerHeight : 1;
const jump = q => scrollToY(home.offsetTop + q * H());
const scrollToY = (y, o = {}) => lenis ? lenis.scrollTo(y, { duration: 1.6, ...o }) : scrollTo({ top: y, behavior: calm.matches ? 'auto' : 'smooth' });
const setN = (el, v) => { const s = Math.round(v).toLocaleString('en-US'); if (el && el.textContent !== s) el.textContent = s };
let wasLit = false, railI = -1, beatI = -2, fed = -1;
const rtl = () => root.dir === 'rtl' ? 1 : -1, tall = () => innerWidth / innerHeight < .85;
const phoneFor = () => phone?.load(SCREENS[role], root.lang);
/** fetch only what is needed now and next */
function feed(i, force) { if (i === fed && !force) return; fed = i; const l = plans.slice(i).filter(s => s.film).slice(0, 2).map(s => s.seg); film.want([...l.map(s => s + 0), ...l.map(s => s + 1)]); $$(`.shot[data-r=${role}]`, home).forEach(e => { if (+e.dataset.i <= i + 1) $$('[data-src]', e).forEach(m => { m.src = m.dataset.src; m.removeAttribute('data-src') }) }); if (i > 1) phoneFor() }
function overlay(q, i, t) {
  for (const s of S) { const w = .016, k = s.i ? 1 : sm(s.a, s.a + w * 1.6, q), o = s.o ? 0 : sm(s.b - w, s.b, q), vis = k > .002 && o < .998; if (vis !== s.v) { s.v = vis; s.el.classList.toggle('on', vis) } if (vis) { const kk = k.toFixed(2) + o.toFixed(2); if (kk !== s.kk) { s.kk = kk; s.el.style.setProperty('--k', k.toFixed(3)); s.el.style.setProperty('--o', o.toFixed(3)); s.el.inert = k < .6 || o > .5 } } }
  const jr = $(`.jr[data-r=${role}]`, home), seg = plans[i].seg;
  if (seg === 'F') { const k = SEG.F[0] + (SEG.F[1] - SEG.F[0]) * t, tp = cl((k - .588) / .046), done = film.stops.filter(s => tp >= s - .002).length; const got = Math.min(3, done); setN($('.h-o', jr), got); const km = $('.h-km', jr), v = (film.metres * tp / 1000 * 6).toFixed(1); if (km.textContent !== v) km.textContent = v; setN($('.h-e', jr), got * +home.dataset.share) }
  if (seg === 'G') { const c = sm(.12, .32, t); $$('[data-cnt]', jr).forEach(e => setN(e, +e.dataset.cnt * c)) }
  if (i !== railI) { railI = i; $$('.rail button', jr).forEach((b, j) => b.setAttribute('aria-current', j === i)) }
  const c = document.body.classList; c.toggle('moving', q > .012);
}

/* ---------- frame loop ---------- */
let last = 0; const mo = { x: 0, y: 0, sx: 0, sy: 0 };
function render(q, dt) {
  let i = plans.findIndex(s => q < s.b); if (i < 0) i = plans.length - 1; const s = plans[i], t = cl((q - s.a) / (s.b - s.a)), at = (s, t) => SEG[s.seg][0] + (SEG[s.seg][1] - SEG[s.seg][0]) * t; feed(i);
  let k, k2 = 0, m = 0; if (!s.film) { const b = plans.slice(0, i).findLast(x => x.film), n = plans.slice(i).find(x => x.film); k = b && (t < .5 && !s.photo || !n) ? at(b, 1) : at(n, 0) } else { const n = plans[i + 1]; k = at(s, t); if (n?.film && Math.abs(SEG[n.seg][0] - SEG[s.seg][1]) > .004) { m = sm(.84, 1, t); k2 = at(n, 0) } }
  const f = !i ? (0) : s.seg === 'Z' || s.seg === 'P' ? 0 : sm(0, .14, t) * (1 - sm(.88, 1, t)); mo.sx += (mo.x - mo.sx) * Math.min(1, dt * 3); mo.sy += (mo.y - mo.sy) * Math.min(1, dt * 3);
  if (!(s.seg === 'P' && t > .08 && t < .94)) film.draw(k, k2, m, (film.land ? f * .17 * rtl() : 0) + mo.sx * .005, (film.land ? 0 : f * .06) - mo.sy * .004, dt);
  const b = phone ? phone.frame(s.seg === 'P' ? t : 0, dt, tall()) : -1; if (b !== beatI) { beatI = b; $$(`.jr[data-r=${role}] .beats span`, home).forEach((e, j) => e.classList.toggle('on', j === b)) }
  for (const e of $$(`.shot[data-r=${role}]`, home)) { const j = +e.dataset.i, u = j === i ? 1 - sm(.82, 1, t) : j === i + 1 ? sm(.82, 1, t) : 0, on = u > .003; if (on !== e.on) { e.on = on; e.classList.toggle('on', on) } if (on) { const x = j === i ? t : 0; e.style.cssText = `--a:${u.toFixed(3)};--t:${x.toFixed(4)};--mx:${mo.sx.toFixed(3)};--my:${mo.sy.toFixed(3)}` } }
  const lit = s.seg === 'V' && t > .16 && t < .9; if (lit !== wasLit) { wasLit = lit; document.body.classList.toggle('lit', lit) }
  if (s.seg === 'V') { const v = $(`.jr[data-r=${role}] .vs`, home), n = v.children.length, u0 = cl((t - .17) / .6) * (n - 1), u = Math.floor(u0) + sm(.22, .78, u0 % 1), a = Math.round(u); v.style.setProperty('--u', u.toFixed(3)); if (a !== v.a) { v.a = a; [...v.children].forEach((e, j) => e.classList.toggle('on', j === a)) } }
  overlay(q, i, t); sound.tick(s.seg === 'P' ? .8 : k > .752 ? k + .152 : k)
}
function frame(now) {
  if (!rafOn) return; requestAnimationFrame(frame); lenis?.raf(now); if (!film || !home || mode !== 'film' || !S.length) return;
  const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; const y = scrollY - home.offsetTop; if (y > H() + innerHeight) return;
  target = cl(y / H()); p += (target - p) * (1 - Math.exp(-dt * 9)); if (Math.abs(target - p) < 1e-5) p = target; render(p, dt)
}
const start = () => { if (!rafOn) { rafOn = true; last = performance.now(); requestAnimationFrame(frame) } }, stop = () => { rafOn = false };
document.addEventListener('visibilitychange', () => { document.hidden ? stop() : (home || lenis) && start(); sound.hold(document.hidden) });

async function begin() {
  if (!home) return; mode = choose(); root.dataset.mode = mode; const g = gate(); again = true; if (matchMedia('(pointer: coarse)').matches || lenis) start();
  if (mode === 'film' && !filmP) { filmP = createFilm($('#stage canvas'), { base: ROOT.href }).then(f => { film = f; f.want(['A0']); return f }, e => { console.warn(e); return filmP = null }) }
  const r = await g, f = await filmP; setRole(r); if (mode === 'film' && !f) mode = root.dataset.mode = 'lite'; if (mode === 'lite') { lite(); return }
  phone = createPhone($('.show', home), { base: ROOT.href }); film.resize(); p = target = cl((scrollY - home.offsetTop) / H()); feed(0, true); last = performance.now(); start()
}
/* the bar turns dark-on-white exactly when white content reaches it, in every version of the page */
function edge() { const s = $('#services'), c = document.body.classList; if (!home || !s) return; const y = s.getBoundingClientRect().top; c.toggle('past', y < 64); c.toggle('noskip', y < innerHeight + 4 || (mode !== 'lite' && p > .6)) }
addEventListener('scroll', edge, { passive: true });
function lite() { edge(); $$('.h-o', home).forEach(e => e.textContent = 3); $$('.h-km', home).forEach(e => e.textContent = home.dataset.km); $$('.h-e', home).forEach(e => e.textContent = 3 * +home.dataset.share); reveal(home); $$('[data-cnt]', home).forEach(e => e.textContent = (+e.dataset.cnt).toLocaleString('en-US')) }
let io; function reveal(r = document) { io?.disconnect(); io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -12% 0px' }); $$('.rv,.sc', r).forEach(e => io.observe(e)) }

/* ---------- pointer: parallax, phone drag, magnetic buttons ---------- */
let drag = null; addEventListener('pointermove', e => { mo.x = e.pointerType === 'mouse' ? e.clientX / innerWidth * 2 - 1 : 0; mo.y = e.pointerType === 'mouse' ? 1 - e.clientY / innerHeight * 2 : 0; if (drag) { const dx = e.clientX - drag.x; drag.m += Math.abs(dx); drag.x = e.clientX; phone?.spin(dx * 4) }
  if (e.pointerType === 'mouse') { const b = e.target.closest?.('.btn'); if (mag && mag !== b) { mag.style.translate = ''; mag = null } if (b && !calm.matches) { mag = b; const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .22}px ${(e.clientY - r.top - r.height / 2) * .3}px` } } }); let mag = null;
addEventListener('pointerdown', e => { if (phone?.on && e.target.closest('.pho')) drag = { x: e.clientX, m: 0 } }); addEventListener('pointerup', () => { if (drag && drag.m < 6) { phone.next(); sound.ping(.5) } drag = null }); addEventListener('pointercancel', () => drag = null);
addEventListener('resize', () => film?.resize?.());

/* ---------- pages change without a reload; the city stays loaded ---------- */
const abs = (doc, url) => { for (const [s, a] of [['[href]', 'href'], ['[src]', 'src']]) $$(s, doc.body).forEach(e => { const v = e.getAttribute(a); if (v && !/^(#|https?:|data:|mailto:|tel:)/.test(v)) e.setAttribute(a, new URL(v, url).href) }) };
async function swap(url, { push = true, keep = false } = {}) {
  if (busy) return; busy = true; const cur = $('#curtain'); let doc; const get = fetch(url).then(r => { if (!r.ok) throw r.status; return r.text() });
  try {
    if (!keep) { cur.classList.add('in'); await new Promise(r => setTimeout(r, 480)) } doc = new DOMParser().parseFromString(await get, 'text/html');
  } catch { location.href = url; return }
  const typed = keep ? $$('#main input,#main textarea').map(e => [e.id, e.value, e.checked]) : []; abs(doc, url); const y = scrollY; for (const s of ['#top', '#main', '#foot']) $(s).replaceWith(document.adoptNode($(s, doc))); document.title = doc.title; root.lang = doc.documentElement.lang; root.dir = doc.documentElement.dir; document.body.className = doc.body.className; $('meta[name=description]')?.setAttribute('content', $('meta[name=description]', doc)?.content || ''); here = String(url); if (push) try { history.pushState({}, '', url) } catch {}
  store.set('og-lang', root.lang); boot(); if (keep) { lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y) } else { lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0); if (!home) p = target = 0 }
  for (const [id, v, on] of typed) { const e = id && document.getElementById(id); if (!e) continue; if (e.type === 'radio') { if (on) e.checked = true } else e.value = v; if (e.type !== 'radio' || on) e.dispatchEvent(new Event('input', { bubbles: true })) }
  setTimeout(() => cur.classList.remove('in'), 60); $('#main').focus({ preventScroll: true }); busy = false;
}
addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a || e.metaKey || e.ctrlKey || e.button || a.target === '_blank') return; const h = a.getAttribute('href'); if (h.startsWith('#')) { const t = document.getElementById(h.slice(1)); if (t) { e.preventDefault(); closeMenu(); scrollToY(t.getBoundingClientRect().top + scrollY - 70); } return } const u = new URL(a.href); if (!u.href.startsWith(ROOT.href) || !/(\.html|\/)$/.test(u.pathname)) return; e.preventDefault(); closeMenu(); if (u.href.split('#')[0] === here.split('#')[0]) { scrollToY(0); return } swap(u.href, { keep: a.hasAttribute('data-lang') }) });
addEventListener('popstate', () => { if (location.href.split('#')[0] !== here.split('#')[0]) swap(location.href, { push: false }) });
const closeMenu = () => { root.classList.remove('menu'); $('.mb')?.setAttribute('aria-expanded', false) };
addEventListener('keydown', e => e.key === 'Escape' && closeMenu());

function boot() {
  bindHome(); $('.mb').onclick = e => { const o = root.classList.toggle('menu'); e.currentTarget.setAttribute('aria-expanded', o) };
  const sb = $('.snd'); if (sb) { sb.setAttribute('aria-pressed', sound.on); sb.onclick = () => { sound.toggle(); sb.setAttribute('aria-pressed', sound.on) } }
  $$('[data-mode-set]').forEach(b => b.onclick = () => { store.set('og-mode', b.dataset.modeSet); scrollNow(0); if (b.dataset.modeSet === 'lite') { mode = root.dataset.mode = 'lite'; setRole(role); lite() } else { qs.delete('mode'); begin() } });
  if (!calm.matches && !lenis) { lenis = new Lenis({ lerp: .1, wheelMultiplier: .9, autoRaf: false }) }
  if (home) begin(); else { root.dataset.mode = 'page'; start(); reveal() } if (home) reveal($('#services')); initPage({ $, $$, calm: calm.matches, scrollToY });
}
window.__og = { seek(q) { stop(); p = target = q; render(q, .016) }, setRole, get film() { return film }, get plans() { return plans }, get p() { return p }, stop, start };
boot();
