// The phone show: real app screens on a phone drawn with CSS, so it costs nothing to run. Drag turns it.
// the part of each screen that lifts towards you: x, y, width, height as shares of the screen
const LIFT = { m_add: [.03, .435, .94, .115], m_orders: [.02, .215, .96, .215], m_order: [.03, .36, .94, .10], m_notif: [.02, .28, .96, .10], m_home: [.03, .465, .94, .15], c_home: [.02, .565, .96, .235], c_avail: [.02, .455, .96, .20], c_trip: [.04, .60, .92, .07], c_sum: [.02, .20, .96, .055], c_wallet: [.03, .25, .94, .235] };
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x) };
export function createPhone(el, { base }) {
  const ph = el.querySelector('.pho'), scr = el.querySelector('.scr'), lift = el.querySelector('.lift'); let names = [], li = -1, imgs = [], key = '', yaw = 0, v = 0, off = 0, shown = false, live = false;
  const api = { el, get on() { return live },
    load(list, L) { const k = L + list; if (k === key) return; key = k; li = -1; names = [...list.map(n => [L, n]), [L + '-dark', list.at(-1)]]; scr.replaceChildren(...imgs = [...list.map(n => [L, n]), [L + '-dark', list.at(-1)]].map(([d, n]) => Object.assign(new Image(), { src: `${base}screens/${d}/${n}.webp`, alt: '', decoding: 'async', draggable: false }))) },
    spin(d) { v += d }, next() { off++ },
    /** t: 0..1 inside the phone scene */
    frame(t, dt, tall) { const s = t > 0 && t < 1; if (s !== shown) { shown = s; el.classList.toggle('on', s) } if (!s) { off = 0; return -1 }
      const i0 = sm(0, .1, t), out = sm(.93, 1, t), n = imgs.length || 1, u = cl((t - .1) / .8) * n; live = i0 > .8 && out < .3; el.style.setProperty('--d', Math.min(1, sm(0, .07, t) * (1 - sm(.95, 1, t))).toFixed(3));
      yaw += v * dt; v *= Math.pow(.03, dt); yaw *= Math.pow(.45, dt); let i = Math.min(n - 1, Math.floor(u)); const w = off ? 1 : sm(0, .22, u - i); i = (i + off) % n;
      imgs.forEach((m, j) => { const p = j === (i + n - 1) % n && !off; const st = j === i ? `translate3d(${i === n - 1 || (i === 0 && !off) ? 0 : (1 - w) * 101}%,0,0)` : p && i ? `translate3d(${i === n - 1 ? 0 : -28 * w}%,0,0)` : 'translate3d(120%,0,0)'; if (m._s !== st) { m._s = st; m.style.transform = st } m.style.zIndex = j === i ? 2 : 1; const c = j === i && i === n - 1 && !off ? `circle(${(w * 150).toFixed(0)}% at 50% 100%)` : ''; if (m._c !== c) { m._c = c; m.style.clipPath = c } });
      if (li !== i && names[i]) { li = i; const [x, y, w, h] = LIFT[names[i][1]], W = ph.offsetWidth, g = W * .026, sw = W - 2 * g, ih = sw * 1688 / 780; Object.assign(lift.style, { left: g + x * sw + 'px', top: g + y * ih + 'px', width: w * sw + 'px', height: h * ih + 'px', backgroundImage: `url(${imgs[i].src})`, backgroundSize: `${sw}px ${ih}px`, backgroundPosition: `${-x * sw}px ${-y * ih}px` }) }
      const uf = u - Math.min(n - 1, Math.floor(u)), lf = off ? 0 : sm(.3, .5, uf) * (1 - sm(.86, .99, uf)) * i0 * (1 - out); lift.style.opacity = lf > .01 ? 1 : 0; lift.style.transform = `translate3d(${(i % 2 ? 16 : -16) * lf}px,${-6 * lf}px,${(lf * 90).toFixed(1)}px) scale(${1 + lf * .06})`;
      const a = Math.sin(u / n * Math.PI * 3.2) * (tall ? 13 : 22); ph.style.transform = `translate3d(0,${((1 - i0) * 90 + out * -110).toFixed(1)}vh,0) rotateX(${((1 - i0) * -26 + 4 + out * 18).toFixed(2)}deg) rotateY(${(a * i0 + yaw).toFixed(2)}deg) scale(${(1 - .25 * (1 - i0)).toFixed(3)})`; return i } };
  return api;
}
