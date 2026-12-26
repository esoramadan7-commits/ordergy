// رحلة الفيلم: السكرول هو اللي بيحرّك الفيلم قدام ولورا، وكل مشهد له كلامه
const c01 = x => x < 0 ? 0 : x > 1 ? 1 : x, A = .035, B = .97, END = 56.9;
const R = [[1, 8.8], [21.2, 29], [29.4, 35], [35.2, 38.7], [39.1, 44.6], [45.2, 48.3], [48.7, 99]];
export function create(cj, src, still) {
  const v = cj.querySelector('.fv'), arts = [...cj.querySelectorAll('.cw article')], line = cj.querySelector('.fl i'); let want = 0, at = 0, now = -2;
  return new Promise((ok, no) => {
    v.muted = true; v.src = src; v.preload = 'auto'; v.load(); v.onerror = no;
    v.onloadeddata = () => { const p = v.play(); p?.then(() => v.pause()).catch(() => { }); v.onloadeddata = null;
      ok({ get t() { return at },
        set(p) { want = c01((p - A) / (B - A)) * END; cj.style.setProperty("--f", c01((p - .008) / .024).toFixed(3)); line.style.transform = `scaleX(${(want / END).toFixed(4)})` },
        frame(ms, dt) { at += (want - at) * (1 - Math.exp(-Math.min(dt, 60) / 70)); if (Math.abs(want - at) < .01) at = want; if (!v.seeking && Math.abs(v.currentTime - at) > .03) v.currentTime = at;
          const i = R.findIndex(([a, b]) => at > a && at < b); if (i !== now) { now = i; arts.forEach((a, k) => { a.classList.toggle('now', k === i); a.classList.toggle('past', at > R[k][1]) }) } } }) };
  });
}
