// عمود الشير (واتساب، فيسبوك، X، لينكدإن، إيميل) على كل الصفحات، وقايمة «المزيد» في الصفحات الداخلية
const I = { wa: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.8-.8 1-.3.200-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.200c0 1.300.9 2.500 1.100 2.700s1.900 2.900 4.500 4c1.700.7 2.300.8 3.200.6.5-.1 1.500-.6 1.700-1.200s.2-1.100.2-1.200-.3-.2-.5-.3Z', fb: 'M13.500 22v-8h2.700l.5-3.300h-3.200V8.600c0-1 .4-1.800 1.900-1.800h1.500V3.900A19 19 0 0 0 14.700 3.700c-2.500 0-4.200 1.500-4.200 4.300v2.700H7.700V14h2.800v8Z', x: 'M17.700 3h3.100l-6.800 7.700L22 21h-6.300l-4.900-6.400L5.200 21H2.100l7.200-8.300L1.700 3h6.400l4.400 5.900Zm-1.100 16.200h1.700L7.200 4.700H5.400Z', li: 'M4.900 3.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.200 9h3.400v11.500H3.200Zm5.600 0H12v1.600c.5-.9 1.700-1.900 3.500-1.900 3.700 0 4.300 2.400 4.300 5.600v6.200h-3.400V15c0-1.300 0-3-1.900-3s-2.200 1.400-2.200 2.900v5.600H8.800Z', em: 'M3 5h18a1 1 0 0 1 1 1v.6l-10 6-10-6V6a1 1 0 0 1 1-1Zm-1 4v9a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V9l-10 6Z' };
const D = document, svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`, box = D.createElement('aside'); box.className = 'shr';
const L = [['wa', ['واتساب', 'WhatsApp'], (u, t) => `https://wa.me/?text=${t}%0A${u}`], ['fb', ['فيسبوك', 'Facebook'], u => `https://www.facebook.com/sharer/sharer.php?u=${u}`], ['x', ['X', 'X'], (u, t) => `https://x.com/intent/post?text=${t}&url=${u}`], ['li', ['لينكدإن', 'LinkedIn'], u => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`], ['em', ['إيميل', 'email'], (u, t) => `mailto:?subject=${t}&body=${u}`]];
let was = ''; const link = () => [encodeURIComponent(location.href.split(/[?#]/)[0]), encodeURIComponent(D.title)];
const draw = () => { const e = D.documentElement.lang === 'en' ? 1 : 0; if (was === e) return; was = e; box.setAttribute('aria-label', ['شير الصفحة', 'Share this page'][e]); box.innerHTML = `<b>${['شير', 'Share'][e]}</b><ul>${L.map(([k, n]) => `<li><a data-k="${k}" href="#" target="_blank" rel="noopener" aria-label="${['شير على ', 'Share on '][e] + n[e]}">${svg(I[k])}</a></li>`).join('')}</ul><button type="button" aria-expanded="false" aria-label="${['شير الصفحة', 'Share this page'][e]}">${svg('M18 16a3 3 0 0 0-2.200 1L8.900 13a3 3 0 0 0 0-2l6.900-4a3 3 0 1 0-.7-1.700L8 9.300a3 3 0 1 0 0 5.400l7.100 4.100A3 3 0 1 0 18 16Z')}</button>`; fill() };
const fill = () => { const [u, t] = link(); for (const a of box.querySelectorAll('a')) a.href = L.find(l => l[0] === a.dataset.k)[2](u, t) };
draw(); D.body.append(box); new MutationObserver(draw).observe(D.documentElement, { attributes: true, attributeFilter: ['lang'] }); for (const e of ['pointerdown', 'focusin']) box.addEventListener(e, fill);
const flip = (e, o) => { e.classList.toggle('open', o); e.querySelector('button')?.setAttribute('aria-expanded', o) };
D.addEventListener('click', e => { const s = e.target.closest('.shr'), m = e.target.closest('.mr'); if (e.target.closest('.shr button')) flip(box, !box.classList.contains('open')); else if (!s) flip(box, false); for (const x of D.querySelectorAll('.mr')) flip(x, x === m && !!e.target.closest('.mr>button') && !x.classList.contains('open')) });
addEventListener('keydown', e => { if (e.key === 'Escape') { flip(box, false); D.querySelectorAll('.mr').forEach(x => flip(x, false)) } });

// سلايدر الورق: بيمشي لوحده، بيقف لما تقف عليه، وبيتسحب بالصباع
const run = b => {
  const u = b.firstElementChild, set = [...u.children], n = set.length; if (b.dataset.on || !n) return; b.dataset.on = 1;
  for (let k = 0; k < 2; k++) for (const l of set) { const c = l.cloneNode(true); c.setAttribute('aria-hidden', 'true'); u.append(c) }
  let x = 0, hold = false, drag = null, seen = false, last = 0; const quiet = matchMedia('(prefers-reduced-motion:reduce)');
  const put = () => { const w = u.children[n].offsetLeft - u.children[0].offsetLeft; if (w) x = ((x % w) + w) % w; u.style.transform = `translate3d(${-x}px,0,0)` };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting }).observe(b);
  b.onpointerenter = e => { if (e.pointerType === 'mouse') hold = true }; b.onpointerleave = () => { hold = false };
  b.onpointerdown = e => { drag = { at: e.clientX, x }; b.setPointerCapture(e.pointerId) }; b.onpointermove = e => { if (drag) { x = drag.x + drag.at - e.clientX; put() } }; b.onpointerup = b.onpointercancel = () => { drag = null };
  requestAnimationFrame(function step(t) { if (!b.isConnected) return; const d = Math.min(50, t - last); last = t; if (seen && !hold && !drag && !quiet.matches) { x += d * .055; put() } requestAnimationFrame(step) });
};
// رحلة المندوب: الخطوة بتتبدل بالسكرول، والفيديو بيشتغل وهو ظاهر بس
const trip = s => {
  if (s.dataset.on) return; s.dataset.on = 1; const v = s.querySelector('video'), A = [...s.querySelectorAll('article')], B = [...s.querySelectorAll('.rd-n button')], n = A.length, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const room = () => s.offsetHeight - innerHeight, top = () => s.getBoundingClientRect().top;
  const on = () => { if (!s.isConnected) return removeEventListener('scroll', on); const x = Math.max(0, Math.min(.9999, -top() / room())) * n, i = Math.floor(x); A.forEach((a, k) => { a.classList.toggle('now', k === i); a.classList.toggle('past', k < i) }); B.forEach((b, k) => { b.firstElementChild.style.setProperty('--f', Math.max(0, Math.min(1, x - k))); k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current') }) };
  if (!calm) { addEventListener('scroll', on, { passive: true }); on(); new IntersectionObserver(([e]) => e.isIntersecting ? v.play().catch(() => { }) : v.pause(), { rootMargin: '20% 0px' }).observe(s) }
  B.forEach((b, k) => { b.onclick = () => scrollTo({ top: scrollY + top() + room() * (k + .5) / n, behavior: 'smooth' }) });
};
const find = () => { D.querySelectorAll('.vs').forEach(run); D.querySelectorAll('.rd').forEach(trip); const m = D.querySelector('.mp'); if (m) import('./mer/merchant.js' + new URL(import.meta.url).search).then(x => x.start(m)) }; find(); new MutationObserver(find).observe(D.body, { childList: true });
