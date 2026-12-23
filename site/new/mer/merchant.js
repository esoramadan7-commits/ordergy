// حركة صفحة التجار: بتشتغل بس لما الصفحة تكون مفتوحة، وبتقف لوحدها لما تتقفل
const c01 = x => Math.max(0, Math.min(1, x)), ease = x => 1 - (1 - x) ** 3;
export function start(root) {
  if (root.dataset.on) return; root.dataset.on = 1; document.documentElement.classList.add('js-m');
  const $ = (s, e = root) => e.querySelector(s), $$ = (s, e = root) => [...e.querySelectorAll(s)], en = document.documentElement.lang === 'en', calm = matchMedia('(prefers-reduced-motion:reduce)').matches, off = new AbortController(), on = (t, e, f, o = {}) => t.addEventListener(e, f, { signal: off.signal, ...o });
  const egp = n => { const s = Math.round(n).toLocaleString('en-US'); return en ? 'EGP ' + s : s + ' ج.م' };
  // عداد ناعم للأرقام
  const roll = (el, to) => { const t0 = performance.now(), from = el._v ?? +el.textContent.replace(/[^\d.]/g, ''), box = $('bdi', el) || el; cancelAnimationFrame(el._r); if (calm || from === to) { el._v = to; box.textContent = egp(to); return } const st = t => { const k = c01((t - t0) / 420); el._v = from + (to - from) * ease(k); box.textContent = egp(el._v); if (k < 1) el._r = requestAnimationFrame(st); else el._v = to }; el._r = requestAnimationFrame(st) };
  const bar = r => r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%');
  const see = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); see.unobserve(e.target) } }), { threshold: .2 }); see.observe($('.m-end'));
  // الفيديوهات: تتحمّل لما تقرب، وتشتغل وهي ظاهرة بس
  const small = matchMedia('(max-width:820px) and (orientation:portrait)').matches;
  const play = (v, y) => { if (calm) return; let e = $('video', v); if (y && !e) { e = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'auto', src: small ? v.dataset.m : v.dataset.d }); e.setAttribute('aria-hidden', 'true'); e.disablePictureInPicture = true; e.tabIndex = -1; e.addEventListener('playing', () => e.classList.add('on'), { once: true }); v.append(e) } if (!e) return; if (y) { e.paused && e.play().catch(() => { }) } else e.paused || e.pause() };
  const vo = new IntersectionObserver(es => es.forEach(e => play(e.target, e.isIntersecting)), { rootMargin: '25% 0px' }); $$('.v[data-d]').filter(v => !v.closest('.sn')).forEach(v => vo.observe(v));
  // الحاسبة: نفس معادلة حاسبة الشحن
  { const c = $('.cl'), N = JSON.parse(c.dataset.n), a = $('#mc-a'), r = $('#mc-r'), w = $('#mc-w'), B = $$('.seg button', c); let vip = 0; const dg = s => String(s).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/\D/g, '');
    const f = () => { const v = +dg(a.value) || 0, b = vip ? N.vip : N.ship, x = Math.max(0, w.value - N.base) * N.ex, s = b + x, net = Math.max(0, v - s); $('.wkg', c).textContent = w.value; roll($('.net', c), net); roll($('.x-a', c), v); roll($('.x-b', c), b); roll($('.x-c', c), x); const [i, j] = $$('.sb i', c); i.style.setProperty('--v', net); j.style.setProperty('--v', Math.max(1, Math.min(s, v || 1))); $('.sh', c).hidden = v >= s; bar(r); bar(w) };
    on(a, 'input', () => { a.value = dg(a.value); r.value = a.value || 0; f() }); on(r, 'input', () => { a.value = r.value; f() }); on(w, 'input', f); B.forEach((b, k) => on(b, 'click', () => { vip = k; B.forEach(x => x.setAttribute('aria-pressed', x === b)); f() })); on($('form', c), 'submit', e => e.preventDefault()); f() }
  // الشروط
  $$('.ac').forEach(x => on($('button', x), 'click', () => { const o = !x.classList.contains('open'); $$('.ac.open').forEach(y => { y.classList.remove('open'); $('button', y).setAttribute('aria-expanded', false) }); x.classList.toggle('open', o); $('button', x).setAttribute('aria-expanded', o) }));
  // احسب: نزول ناعم
  on($('.z-hero .l'), 'click', e => { e.preventDefault(); scrollTo({ top: scrollY + $('.m-calc').getBoundingClientRect().top - 10, behavior: calm ? 'auto' : 'smooth' }) });
  // السكرول
  const day = $('.m-day'), S = $$('.sn', day), A = $$('.dy-a article', day), B = $$('.dy-n button', day), n = A.length, city = $('.z-city'), app = $('.z-app'), I = $$('.ai', app), P = $$('.ap-p>div', app), W = $$('.z-say span'), hero = $('.z-hero'), dark = $$('[data-dk]').concat(city);
  let cur = -1, ac = -1, x = 0, goal = 0, raf = 0, inDay = false; const prog = e => c01(-e.getBoundingClientRect().top / (e.offsetHeight - innerHeight));
  const paint = () => { const i = Math.min(n - 1, Math.floor(x)); S.forEach((s, k) => { const r = k ? c01((x - k + .16) / .26) : 1, live = r > 0 && x < k + 1.15; s.style.setProperty('--r', ease(r)); s.style.setProperty('--q', c01(x - k + .2)); s.style.visibility = live ? 'visible' : 'hidden'; const v = s.querySelector('.v[data-d]'); if (v) play(v, inDay && live) }); B.forEach((b, k) => b.firstElementChild.style.setProperty('--f', c01(x - k))); if (i !== cur) { cur = i; A.forEach((a, k) => { a.classList.toggle('now', k === i); a.classList.toggle('past', k < i) }); B.forEach((b, k) => k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')) } };
  const tick = () => { raf = 0; if (!root.isConnected) return stop(); x += (goal - x) * (calm ? 1 : .16); if (Math.abs(goal - x) < .001) x = goal; paint(); if (x !== goal) raf = requestAnimationFrame(tick) };
  const scroll = () => { if (!root.isConnected) return stop(); const r = day.getBoundingClientRect(), H = innerHeight; inDay = r.top < H && r.bottom > 0; document.body.classList.toggle('mdk', dark.some(e => { const q = e.getBoundingClientRect(); return q.top < 40 && q.bottom > 40 && (e !== city || prog(city) > .42) }));
    goal = prog(day) * (n - .001); if (calm) goal = Math.floor(goal) + .7; if (!raf) raf = requestAnimationFrame(tick);
    const c = prog(city); city.style.setProperty('--g1', calm ? 1 : ease(c01(c / .5))); city.style.setProperty('--g2', calm ? 1 : c01((c - .34) / .18));
    const k = Math.min(I.length - 1, Math.floor(prog(app) * I.length)); if (k !== ac) { ac = k; I.forEach((e, j) => { e.classList.toggle('now', j === k); $('button', e).setAttribute('aria-pressed', j === k) }); P.forEach((e, j) => e.classList.toggle('now', j === k)) }
    const s = W[0].parentNode.getBoundingClientRect(), t = c01((H * .82 - s.top) / (s.height + H * .3)) * W.length; W.forEach((w, j) => w.classList.toggle('on', j < t)); if (!calm) hero.style.setProperty('--y1', Math.min(100, scrollY / H * 100)) };
  const stop = () => { off.abort(); document.body.classList.remove('mdk'); see.disconnect(); vo.disconnect(); cancelAnimationFrame(raf) };
  const to = (e, f) => scrollTo({ top: scrollY + e.getBoundingClientRect().top + (e.offsetHeight - innerHeight) * f, behavior: calm ? 'auto' : 'smooth' });
  B.forEach((b, k) => on(b, 'click', () => to(day, (k + .55) / n))); I.forEach((e, k) => on($('button', e), 'click', () => to(app, (k + .5) / I.length))); on(window, 'scroll', scroll, { passive: true }); on(window, 'resize', scroll); scroll();
}
