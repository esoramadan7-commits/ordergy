// حركة الصفحة: السكرول بيحرك كل مشهد قدام ولورا، والنيل والسحاب بيتحركوا جوه الصورة الحقيقية نفسها
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], D = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, small = matchMedia('(max-width:820px)');
const c01 = x => x < 0 ? 0 : x > 1 ? 1 : x, seg = (p, a, b) => { const t = c01((p - a) / (b - a)); return t * t * (3 - 2 * t) };
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('on'), io.unobserve(e.target))), { threshold: .25 });
$$('.wrap,.tx').forEach(e => io.observe(e));
const top = $('#top'), nav = $('#nav'), mb = $('.mb'); const menu = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o) };
mb.onclick = () => { my = scrollY; menu(!nav.classList.contains('open')) }; const more = $('.more', nav), mt = $('button', more), sub = o => { more.classList.toggle('open', o); mt.setAttribute('aria-expanded', o) }; let my = 0; mt.onclick = () => { my = scrollY; sub(!more.classList.contains('open')) }; addEventListener('scroll', () => { if (Math.abs(scrollY - my) > 40) { sub(false); menu(false) } }, { passive: true });
addEventListener('click', e => { if (!top.contains(e.target)) menu(false); if (!more.contains(e.target)) sub(false) }); addEventListener('keydown', e => { if (e.key === 'Escape' && more.classList.contains('open')) { sub(false); if (!nav.classList.contains('open')) mt.focus() } if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mb.focus() } });

const hero = $('.hero'), end = $('.end'), stage = $('#stage'), secs = $$('main>section'), set = (e, k, v) => e.style.setProperty('--' + k, v.toFixed(4));
// ---- الرحلة: الصفحة ثابتة، والكاميرا بتمشي ورا المندوب جوه الدايرة
const tour = $('.tour'), arts = $$('article', tour), nds = $$('.nd', tour), chips = $$('.chip', tour), ring = $('.ring', tour), world = $('.world', tour), bike = $('.bike', tour), [pm, pc, pu] = $$('.pin', tour), G = JSON.parse(world.dataset.g), N = arts.length;
const B = [0, .15, .31, .43, .69, .82, 1], stepAt = p => { let i = 0; while (i < N - 1 && p >= B[i + 1]) i++; return i + c01((p - B[i]) / (B[i + 1] - B[i])) }, mix = (a, b, t) => a + (b - a) * t;
const at = s => { const f = c01(s) * (G.p.length - 1), i = Math.min(G.p.length - 2, Math.floor(f)), t = f - i, a = G.p[i], b = G.p[i + 1]; return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)] };
// كاميرا كل خطوة: [الخطوة، مكان على الطريق أو «المندوب»، التقريب]
const CAM = [[0, 'shop', 1], [1, 'shop', 1], [1.3, 'bike', 1.05], [2, 'bike', 1.15], [2.7, 'bike', 1.15], [3.25, 'bike', .85], [3.7, 'bike', .85], [4.05, 'home', 1.1], [4.9, 'home', 1.1], [5.45, 'mid', .305], [6, 'mid', .305]], shopP = [parseFloat(pm.style.left) / 100, parseFloat(pm.style.top) / 100 + .0325], homeP = [parseFloat(pu.style.left) / 100, parseFloat(pu.style.top) / 100 + .041], midP = [(shopP[0] + homeP[0]) / 2, .5];
const goTo = p => tour.offsetTop + (tour.offsetHeight - innerHeight) * p, play = $('.play', tour), W = JSON.parse(tour.dataset.play), say = i => { play.lastElementChild.textContent = W[i] }; let auto = null; const stop = () => { auto = null; play.classList.remove('on'); say(2) };
nds.forEach((b, n) => b.onclick = () => { auto && stop(); scrollTo({ top: goTo(mix(B[n], B[n + 1], .6)), behavior: calm ? 'auto' : 'smooth' }) });
play.onclick = () => { if (auto) return stop(); let p = c01((scrollY - tour.offsetTop) / (tour.offsetHeight - innerHeight)); if (p > .985) p = 0; auto = { p }; play.classList.add('on'); say(1) };
for (const e of ['wheel', 'touchmove', 'keydown']) addEventListener(e, x => { if (auto && !(e === 'keydown' && (x.key === 'Enter' || x.key === ' ' || x.key === 'Tab'))) stop() }, { passive: true });
const act = {
  tour(s, p) {
    const x = stepAt(p), i = Math.min(N - 1, Math.floor(x)); set(s, 'in', seg(p, -.12, 0)); set(ring, 'q', Math.min(1, x / N));
    arts.forEach((e, n) => { e.classList.toggle('now', n === i); e.classList.toggle('past', n < i) }); nds.forEach((e, n) => { e.classList.toggle('ok', n <= i); n === i ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current') }); chips.forEach((e, n) => e.classList.toggle('now', n === i && (n || p > -.02)));
    $$('dd', chips[0]).forEach((d, n) => set(d, 't', seg(x, .1 + n * .18, .3 + n * .18))); set(chips[0], 'd', seg(x, .58, .74));
    const b = x < 3 ? G.s * seg(x, 1.15, 1.95) : mix(G.s, 1, seg(x, 3, 3.96)), q = at(b); bike.style.left = pc.style.left = q[0] * 100 + '%'; bike.style.top = pc.style.top = q[1] * 100 + '%'; bike.style.backgroundPosition = Math.round(Math.min(9, Math.max(0, (q[2] - 180) / 10))) / 9 * 100 + '% 0'; set(world, 'q', c01((b - G.s) / (1 - G.s)));
    let n = 0; while (n < CAM.length - 2 && x >= CAM[n + 1][0]) n++; const A = CAM[n], C = CAM[n + 1], t = seg(x, A[0], C[0]), P = k => k === 'bike' ? [q[0], q[1] - .012] : k === 'shop' ? shopP : k === 'home' ? homeP : midP, a = P(A[1]), c = P(C[1]), k = mix(A[2], C[2], t);
    world.style.transform = `scale(${k.toFixed(4)}) translate3d(${(-mix(a[0], c[0], t) * 100).toFixed(3)}%,${(-mix(a[1], c[1], t) * 100).toFixed(3)}%,0)`; set(world, 'k', k); set(pm, 'v', x < 1.1 ? 1 : x > 5 ? seg(x, 5.1, 5.4) : 1 - seg(x, 1.1, 1.3)); set(pc, 'v', seg(x, 1.05, 1.25) * (1 - seg(x, 1.9, 2.05)) + seg(x, 5.1, 5.4)); set(pu, 'v', seg(x, 3.9, 4.15) * (1 - seg(x, 5, 5.2)));
  },
  rider2(s, p) { set(s, 'o', seg(p, -.25, .14)) },
  end(s, p) { night = seg(p, .12, .68); set(stage, 'n', night); set(s, 'c', seg(p, .5, .75)) },
};
let night = 0, cur = scrollY, mx = 0, tx = 0, last = 0, geo = [];
const measure = () => { geo = secs.map(s => { const r = s.getBoundingClientRect(); return { s, k: s.classList[1] || s.classList[0], y: r.top + scrollY, h: r.height } }); cur = scrollY };
function paint(y) {
  const H = innerHeight; for (const g of geo) { if (y + H * 1.3 < g.y || y > g.y + g.h + H * .3) continue; const p = g.k === 'hero' ? c01(y / H) : calm ? 1 : (y - g.y) / Math.max(1, g.h - H); set(g.s, 'p', c01(p)); act[g.k]?.(g.s, p) }
  const at = geo.findLast(g => y + 36 >= g.y) || geo[0]; let tone = at.s.dataset.tone; top.classList.toggle('lt', tone === 'light'); top.classList.toggle('gs', y > 30);
  if (y < geo.at(-1).y - H) night = 0;
}
// ---- النيل: صورتين حقيقيتين (غروب وليل). المية والسحاب بينسابوا، والأنوار بتلمع
function river() {
  const cv = $('canvas', stage), gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o }, P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(P, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D A,B;uniform vec2 r;uniform float t,n,z;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 co(float a){float s=r.x/r.y;vec2 k=s>a?vec2(1.,a/s):vec2(s/a,1.);k*=1.-z*.06;return vec2(.5+(v.x-.5)*k.x,1.-(1.-v.y)*k.y);}
vec3 flow(sampler2D T,vec2 u,vec2 d,float w){float a=fract(t*w),b=fract(t*w+.5);return mix(texture2D(T,u-d*(a-.5)).rgb,texture2D(T,u-d*(b-.5)).rgb,abs(a*2.-1.));}
vec2 rip(vec2 u,float d,float s){float q=N(vec2(u.x*26./d,u.y*210./d)+vec2(t*.5,t*1.5))-.5,e=N(vec2(u.x*60./d,u.y*420./d)-vec2(t*.7,-t*1.1))-.5;return vec2(q*.0075+e*.003,q*.0045)*s*d;}
void main(){vec3 a=vec3(0),b=vec3(0);
if(n<1.){vec2 u=co(1.5004);float dp=clamp((u.y-.735)/.265,0.,1.),w=smoothstep(.738,.77,u.y)*(1.-step(u.x,.262)*(1.-smoothstep(.815,.835,u.y))),sk=1.-smoothstep(.22,.4,u.y);
vec2 f=vec2(.02,.004)*sk;vec3 c=sk>.001?flow(A,u,f,.045):texture2D(A,u+rip(u,.35+dp,w)).rgb;float g=N(vec2(u.x*90./(.4+dp),u.y*620./(.4+dp))+vec2(t*.9,t*1.7));c+=vec3(1.,.72,.42)*smoothstep(.8,1.,g)*w*.16*(1.-dp*.5);a=c;}
if(n>0.){vec2 u=co(1.3333);float dp=clamp((u.y-.868)/.132,0.,1.),w=smoothstep(.868,.89,u.y);vec3 c=texture2D(B,u+rip(u,.5+dp,w*1.3)).rgb;float l=dot(c,vec3(.3,.6,.1));c*=1.+smoothstep(.5,.85,l)*(1.-w)*.5*(N(u*vec2(130.,96.)+vec2(t*.9,-t*.6))-.5);b=c;}
float m=smoothstep(0.,1.,clamp(n*1.7-(1.-v.y)*.45-N(v*3.)*.25,0.,1.));vec3 o=mix(a*mix(vec3(1.),vec3(.42,.38,.55),min(1.,n*2.)),b,n>=1.?1.:m);gl_FragColor=vec4(o,1.);}`));
  gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null; gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const U = k => gl.getUniformLocation(P, k), u = { r: U('r'), t: U('t'), n: U('n'), z: U('z') }; gl.uniform1i(U('A'), 0); gl.uniform1i(U('B'), 1);
  const tex = (i, img) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v) };
  const im = $$('img', stage); let day = false, nt = false, q = Math.min(devicePixelRatio, 1.5), slow = 0; im[0].decode().then(() => { tex(0, im[0]); day = true }).catch(() => { }); const nl = () => im[1].decode().then(() => { tex(1, im[1]); nt = true }).catch(() => { }); im[1].loading = 'eager'; nl();
  const size = () => { cv.width = Math.round(cv.clientWidth * q); cv.height = Math.round(cv.clientHeight * q); gl.viewport(0, 0, cv.width, cv.height) }; size(); addEventListener('resize', size);
  cv.addEventListener('webglcontextlost', () => { stage.classList.remove('gl'); day = false });
  return (ms, dt, z) => { if (!day || (night > 0 && !nt)) return; if (dt > 26 && dt < 200) { if (++slow > 45 && q > .6) { q *= .8; slow = 0; size() } } else if (slow) slow--; gl.uniform2f(u.r, cv.width, cv.height); gl.uniform1f(u.t, ms / 1000 % 1000); gl.uniform1f(u.n, night); gl.uniform1f(u.z, z); gl.drawArrays(gl.TRIANGLES, 0, 3); stage.classList.add('gl') };
}
let draw = null; if (!calm) try { draw = river() } catch (e) { console.warn(e) }
measure(); addEventListener('resize', () => { measure(); paint(cur) }); addEventListener('load', () => { measure(); paint(cur) }); addEventListener('pointermove', e => { if (e.pointerType === 'mouse') tx = e.clientX / innerWidth * 2 - 1 }, { passive: true });
let seen = -1; function loop(ms) {
  const dt = ms - last; last = ms; if (auto) { auto.p += Math.min(dt, 60) / 26000; scrollTo(0, goTo(auto.p)); if (auto.p >= .999) { stop(); say(3) } } const y = scrollY; cur += (y - cur) * (1 - Math.exp(-Math.min(dt, 60) / 90)); if (Math.abs(y - cur) < .4) cur = y; const m = mx + (tx - mx) * .06; if (Math.abs(m - mx) > .0005) { mx = m; set(D, 'mx', mx) }
  if (cur !== seen) paint(seen = cur); const H = innerHeight, E = geo.at(-1).y; if (draw && !document.hidden && (cur < H * 1.75 || cur > E - H)) draw(ms, dt, cur < H * 2 ? c01(cur / H) : 1); requestAnimationFrame(loop)
}
if (calm) { night = 0; geo.forEach(g => act[g.k]?.(g.s, 1)); stage.style.setProperty('--n', 0); const f = () => { paint(scrollY); set(stage, 'n', scrollY > geo.at(-1).y - innerHeight ? 1 : 0) }; f(); addEventListener('scroll', f, { passive: true }) } else requestAnimationFrame(loop);
