// صفحة المناديب: الحاسبة، والموبايل اللي شاشاته بتتغير مع النزول
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], c = $('.cu-c');
if (c) {
  const share = +c.dataset.share, o = c.querySelector('output b'), u = c.querySelector('output span'), en = document.documentElement.lang === 'en', r = c.querySelector('.cu-r b'), B = [...c.querySelectorAll('button')]; let n = 10;
  B.forEach(b => b.onclick = () => { n = Math.min(40, Math.max(1, n + +b.dataset.d)); o.textContent = n; u.textContent = en ? (n === 1 ? 'order' : 'orders') : n > 2 && n < 11 ? 'أوردرات' : 'أوردر'; r.textContent = (n * share).toLocaleString('en-US'); B[0].disabled = n === 1; B[1].disabled = n === 40 });
  const W = $('.cu-w'), I = $$('.cu-g .cu-ph img'), Q = $$('.cu-g li'); let at = 0; I.forEach(i => i.loading = 'eager');
  const go = () => { const k = Math.min(I.length - 1, Math.max(0, Math.floor(-W.getBoundingClientRect().top / (W.offsetHeight - innerHeight) * I.length))); if (k === at) return; at = k; [I, Q].forEach(l => l.forEach((e, i) => e.classList.toggle('on', i === k))) }; addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); go();
}
