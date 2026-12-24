// خريطة نور متخيلة (مش بيانات حقيقية): نيل، كباري، أحياء، شوارع، وأقصر طريق من كل مندوب للمحل
export function city(seed = 7) {
  let s = seed; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, S = 6.6;
  const nile = z => -2.35 + .75 * Math.sin(z * .42 + .5) + .22 * Math.sin(z * 1.1), half = z => .46 + .12 * Math.sin(z * .8 + 1);
  const wet = (x, z) => Math.abs(x - nile(z)) < half(z);
  const pts = []; for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) { const z = (j + (R() - .5) * .26) * .84, x = (i + (R() - .5) * .3) * .84; pts.push([x + (nile(z) + 2.35) * Math.exp(-Math.pow((x + 2.35) / 3, 2)), z + .16 * Math.sin(x * .9)]) };
  const main = [], side = [], build = [], V = new Map(), adj = new Map(), key = p => Math.round(p[0] * 40) + ',' + Math.round(p[1] * 40);
  const cut = (poly, a, b, c) => { const o = []; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length], d = a * p[0] + b * p[1] - c, e = a * q[0] + b * q[1] - c; if (d <= 0) o.push(p); if (d * e < 0) { const t = d / (d - e); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]) } } return o };
  const run = (out, a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / .12)); for (let i = 0; i < n; i++) { const p = [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n], q = [a[0] + (b[0] - a[0]) * (i + 1) / n, a[1] + (b[1] - a[1]) * (i + 1) / n]; if (!wet((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)) out.push(p, q) } };
  for (const c of pts) {
    let P = [[-S, -S], [S, -S], [S, S], [-S, S]];
    for (const o of pts) { if (o === c) continue; const a = o[0] - c[0], b = o[1] - c[1]; if (a * a + b * b > 9) continue; P = cut(P, a, b, (o[0] * o[0] + o[1] * o[1] - c[0] * c[0] - c[1] * c[1]) / 2); if (P.length < 3) break }
    if (P.length < 3) continue;
    P.forEach((p, i) => { const q = P[(i + 1) % P.length], a = key(p), b = key(q); if (a === b) return; V.set(a, p); V.set(b, q); if (a < b || !adj.get(b)?.has(a)) run(main, p, q); const mid = wet((p[0] + q[0]) / 2, (p[1] + q[1]) / 2) || wet(...p) || wet(...q); if (!mid) for (const [x, y] of [[a, b], [b, a]]) { if (!adj.has(x)) adj.set(x, new Set()); adj.get(x).add(y) } });
    const an = (R() - .5) * .3 + .15 * Math.cos(c[0] * .9), g = .15 + R() * .1, den_ = .55 + R() * .45; for (const [ux, uz] of [[Math.cos(an), Math.sin(an)], [-Math.sin(an), Math.cos(an)]]) for (let k = -6; k <= 6; k++) { const off = k * g * (ux === Math.cos(an) ? 1 : 1.35); let t0 = -2, t1 = 2; const o = [c[0] - uz * off, c[1] + ux * off]; let ok = true;
      P.forEach((p, i) => { const q = P[(i + 1) % P.length]; let nx = q[1] - p[1], nz = p[0] - q[0]; if ((c[0] - p[0]) * nx + (c[1] - p[1]) * nz > 0) { nx = -nx; nz = -nz } const den = ux * nx + uz * nz, num = (p[0] - o[0]) * nx + (p[1] - o[1]) * nz; if (Math.abs(den) < 1e-6) { if (num < 0) ok = false } else if (den > 0) t1 = Math.min(t1, num / den); else t0 = Math.max(t0, num / den) });
      if (!ok || t1 - t0 < .12) continue; run(side, [o[0] + ux * t0, o[1] + uz * t0], [o[0] + ux * t1, o[1] + uz * t1]);
      if (ux === Math.cos(an)) for (let t = t0 + .1; t < t1 - .1; t += .15 + R() * .1) { const x = o[0] + ux * t - uz * g * .5, z = o[1] + uz * t + ux * g * .5; if (R() < den_ && !wet(x, z) && Math.hypot(x, z) > .55 && P.every((p, i) => { const q = P[(i + 1) % P.length], f = (a, b) => (q[0] - p[0]) * (b - p[1]) - (q[1] - p[1]) * (a - p[0]); return f(x, z) * f(c[0], c[1]) > 0 })) build.push([x, z, an, .075 + R() * .05, .065 + R() * .05, .05 + Math.pow(R(), 2.6) * .4]) } }
  }
  const bank = []; for (const e of [-1, 1]) for (let z = -S; z < S; z += .1) bank.push([nile(z) + e * half(z), z], [nile(z + .1) + e * half(z + .1), z + .1]);
  for (const z of [-3.1, -.75, 1.9, 4.2]) { const x = nile(z), h = half(z) + .12; for (const d of [-.025, .025]) main.push([x - h, z + d], [x + h, z + d + .1]) }
  // أقصر طريق على الشوارع الرئيسية
  const near = (x, z) => [...adj.keys()].reduce((a, k) => { const p = V.get(k), d = Math.hypot(p[0] - x, p[1] - z); return d < a[1] ? [k, d] : a }, ['', 9])[0], shop = near(.1, .1), D = new Map([[shop, 0]]), prev = new Map(), Q = new Set(adj.keys());
  while (Q.size) { let u = null, m = Infinity; for (const k of Q) { const d = D.get(k); if (d < m) { m = d; u = k } } if (u === null) break; Q.delete(u); for (const v of adj.get(u)) { const a = V.get(u), b = V.get(v), d = m + Math.hypot(a[0] - b[0], a[1] - b[1]); if (d < (D.get(v) ?? Infinity)) { D.set(v, d); prev.set(v, u) } } }
  const way = k => { const o = []; for (; k; k = prev.get(k)) o.push(V.get(k)); return o };
  const cour = [[1.75, 1.35], [-.7, -3], [2.9, -1.3], [2.6, 2.7], [-.9, 3.1], [1.5, -2.9]].map(([x, z]) => near(x, z)).filter((k, i, a) => D.has(k) && a.indexOf(k) === i).sort((a, b) => D.get(a) - D.get(b)).map(way);
  return { main, side, bank, build, shop: V.get(shop), cour };
}
