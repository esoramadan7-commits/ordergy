import './site.css';
import { initPage } from './pages.js';
import './story.css';
import './type.css';
import { createStory, get3d } from './v3/story.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, ROOT = new URL(root.dataset.base || './', location.href);
const store = { get(k) { try { return localStorage.getItem(k) } catch { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch {} } };
const qs = new URLSearchParams(location.search), calm = matchMedia('(prefers-reduced-motion: reduce)');
let home = null, story = null, mode = 'page', role = 'merchant', here = location.href, busy = false;
const ses = { get(k) { try { return sessionStorage.getItem(k) } catch { return null } }, set(k, v) { try { sessionStorage.setItem(k, v) } catch {} } };
const scrollToY = y => scrollTo({ top: y, behavior: calm.matches ? 'auto' : 'smooth' }), money = n => Math.round(n).toLocaleString('en-US');

/* ---------- which experience fits this visitor ---------- */
const tight = () => innerHeight < 420 || parseFloat(getComputedStyle(root).fontSize) > 23, gpu = () => { try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false } };
function choose() { if (tight() || !gpu()) return 'lite'; const f = qs.get('mode') || store.get('og-mode'); if (f === 'lite' || f === 'film') return f; return calm.matches || navigator.connection?.saveData ? 'lite' : 'film' }
/* ---------- the story: merchant first, the courier one press away ---------- */
function setRole(r, jump) {
  role = r; ses.set('og-role', r); root.dataset.role = r; $$('.pk', home).forEach(b => b.setAttribute('aria-pressed', b.dataset.toRole === r)); if (mode === 'film') story.setRole(r); else $$('.r', home).forEach(e => e.hidden = e.dataset.r !== r);
  if (jump) { const y = home.offsetTop + innerHeight * (mode === 'film' ? 2.5 : 1); if (jump === 'top') scrollTo(0, 0); else scrollToY(y) }
}
function begin() {
  if (!home) return; mode = root.dataset.mode = choose(); story?.destroy(); story = null; document.body.classList.remove('lt', 'go'); const q = qs.get('role'); role = q === 'courier' || q === 'merchant' ? q : ses.get('og-role') || role;
  if (mode === 'film') { story = createStory(home, { base: ROOT.href, lang: root.lang, calm: calm.matches, share: +home.dataset.share, onbar: b => document.body.classList.toggle('lt', b === 'light' || past), onfail: () => { store.set('og-mode', ''); qs.set('mode', 'lite'); begin() } }); setRole(role); story.start() } else { setRole(role); still() }
  $$('[data-to-role]', home).forEach(b => b.onclick = () => setRole(b.dataset.toRole, b.classList.contains('pk') ? 'in' : 'top')); $('.hint2', home).onclick = () => scrollToY(home.offsetTop + innerHeight * 2.5); edge();
}
/** the quiet version: final numbers, no motion */
function still() { $$('[data-n]', home).forEach(e => e.textContent = money(e.dataset.n)); $$('.g-o', home).forEach(e => e.textContent = 3); $$('.g-e', home).forEach(e => e.textContent = 3 * home.dataset.share); $$('.g-n', home).forEach(e => e.textContent = home.dataset.goal); $$('.mins', home).forEach(e => e.textContent = 18); $$('.s', home).forEach(e => { e.inert = false; e.classList.add('act') }); $$('.steps2 li,.dk2 li', home).forEach(e => e.classList.add('on')); const v = $('.hfilm video', home), k = innerWidth / innerHeight < .85 ? 'port' : 'land'; v.poster = `${ROOT.href}film/hero-${k}.webp` }
let past = false;
function edge() { const s = $('#services'), c = document.body.classList; if (!home || !s) return; const o = past; past = s.getBoundingClientRect().top < 72; c.toggle('go', scrollY > 24); if (past !== o || mode === 'lite') c.toggle('lt', past) }
addEventListener('scroll', edge, { passive: true });
document.addEventListener('visibilitychange', () => { if (story) document.hidden ? story.stop() : story.start() });
let io; function reveal(r = document) { io?.disconnect(); io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -12% 0px' }); $$('.rv', r).forEach(e => io.observe(e)) }


/* ---------- buttons follow the mouse a little ---------- */
let mag = null; addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = e.target.closest?.('.btn'); if (mag && mag !== b) { mag.style.translate = ''; mag = null } if (b && !calm.matches) { mag = b; const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .16}px ${(e.clientY - r.top - r.height / 2) * .22}px` } });
addEventListener('resize', () => { if (home && mode === 'film' && tight()) begin() });

/* ---------- pages change without a reload; the city stays loaded ---------- */
const abs = (doc, url) => { for (const [s, a] of [['[href]', 'href'], ['[src]', 'src']]) $$(s, doc.body).forEach(e => { const v = e.getAttribute(a); if (v && !/^(#|https?:|data:|mailto:|tel:)/.test(v)) e.setAttribute(a, new URL(v, url).href) }) };
const pagesGot = new Map(), page = u => { u = String(u).split('#')[0]; if (!pagesGot.has(u)) pagesGot.set(u, fetch(u).then(r => { if (!r.ok) throw r.status; return r.text() }).catch(e => { pagesGot.delete(u); throw e })); return pagesGot.get(u) };
const inner = a => { if (!a || a.target === '_blank' || a.getAttribute('href').startsWith('#')) return null; const u = new URL(a.href); return u.href.startsWith(ROOT.href) && /(\.html|\/)$/.test(u.pathname) ? u : null };
for (const t of ['pointerover', 'touchstart']) addEventListener(t, e => { const u = inner(e.target.closest?.('a[href]')); if (u) page(u.href).catch(() => {}) }, { passive: true });
async function swap(url, { push = true, keep = false } = {}) {
  if (busy) return; busy = true; let doc;
  try {
    doc = new DOMParser().parseFromString(await page(url), 'text/html');
  } catch { location.href = url; return }
  if (!$('#main', doc)) { busy = false; location.href = url; return }
  const typed = keep ? $$('#main input,#main textarea').map(e => [e.id, e.value, e.checked]) : []; abs(doc, url); const y = scrollY; story?.destroy(); story = null; for (const s of ['#top', '#main', '#foot']) $(s).replaceWith(document.adoptNode($(s, doc))); document.title = doc.title; root.lang = doc.documentElement.lang; root.dir = doc.documentElement.dir; document.body.className = doc.body.className; $('meta[name=description]')?.setAttribute('content', $('meta[name=description]', doc)?.content || ''); here = String(url); if (push) try { history.pushState({}, '', url) } catch {}
  store.set('og-lang', root.lang); boot(); if (keep) scrollTo(0, y); else { scrollTo(0, 0); }
  for (const [id, v, on] of typed) { const e = id && document.getElementById(id); if (!e) continue; if (e.type === 'radio') { if (on) e.checked = true } else e.value = v; if (e.type !== 'radio' || on) e.dispatchEvent(new Event('input', { bubbles: true })) }
  $('#main').focus({ preventScroll: true }); busy = false;
}
addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a || e.metaKey || e.ctrlKey || e.button || a.target === '_blank') return; const h = a.getAttribute('href'); if (h.startsWith('#')) { const t = document.getElementById(h.slice(1)); if (t) { e.preventDefault(); closeMenu(); scrollToY(t.getBoundingClientRect().top + scrollY - 70); } return } const u = new URL(a.href); if (!u.href.startsWith(ROOT.href) || !/(\.html|\/)$/.test(u.pathname)) return; e.preventDefault(); closeMenu(); if (u.href.split('#')[0] === here.split('#')[0]) { scrollToY(0); return } swap(u.href, { keep: a.hasAttribute('data-lang') }) });
addEventListener('popstate', () => { if (location.href.split('#')[0] !== here.split('#')[0]) swap(location.href, { push: false }) });
const closeMenu = () => { root.classList.remove('menu'); $('.mb')?.setAttribute('aria-expanded', false) };
addEventListener('keydown', e => e.key === 'Escape' && closeMenu());

const moreShut = () => { const m = $('.more.open'); if (m) { m.classList.remove('open'); $('button', m).setAttribute('aria-expanded', false) } };
addEventListener('click', e => { if (!e.target.closest('.more>button')) moreShut() }); addEventListener('keydown', e => { if (e.key === 'Escape') { const b = $('.more.open>button'); moreShut(); b?.focus() } });
function boot() {
  home = $('#story'); $('.mb').onclick = e => { const o = root.classList.toggle('menu'); e.currentTarget.setAttribute('aria-expanded', o) };
  $('.more>button').onclick = e => { const o = e.currentTarget.parentNode.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o) };
  $$('[data-mode-set]').forEach(b => b.onclick = () => { qs.delete('mode'); store.set('og-mode', b.dataset.modeSet); scrollTo(0, 0); begin() });
  if (home) { begin(); reveal($('#services')) } else { root.dataset.mode = 'page'; reveal() } initPage({ $, $$, calm: calm.matches, scrollToY });
}
window.__og = { get story() { return story }, setRole, get mode() { return mode }, get3d: () => get3d(ROOT.href) };
boot();
