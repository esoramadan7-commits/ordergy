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
// ---- الرحلة: الصفحة ثابتة، والصورة الكبيرة بتتبدل والشرح معاها
const tour = $('.tour'), arts = $$('article', tour), nds = $$('.nd', tour), chips = $$('.chip', tour), frame = $('.frame', tour), lays = $$('.d', frame), slot = $('.slot', tour), open_ = $('.open', tour), N = arts.length, I = .13;
const B = [I, .28, .42, .54, .72, .86, 1], stepAt = p => { let i = 0; while (i < N - 1 && p >= B[i + 1]) i++; return i + c01((p - B[i]) / (B[i + 1] - B[i])) }, mix = (a, b, t) => a + (b - a) * t;
let fit = null; const fitFrame = () => { frame.style.transform = 'none'; const v = $('.v', tour).getBoundingClientRect(), f = frame.getBoundingClientRect(); slot.style.width = slot.offsetHeight * f.width / f.height + 'px'; const s = slot.getBoundingClientRect(); fit = { x: s.left - f.left, y: s.top - f.top, s: s.width / f.width || 1, r: innerWidth < 821 ? 22 : 28 } };
const vids = on => lays.forEach((l, n) => $$('video', l).forEach((v, k) => { const go = !calm && on !== null && n === Math.floor(on) || (!calm && on !== null && on % 1 > .7 && n === Math.floor(on) + 1); if (go && v.paused) v.play().catch(() => { }); else if (!go && !v.paused) v.pause() }));
const goTo = p => tour.offsetTop + (tour.offsetHeight - innerHeight) * p, play = $('.play', tour), W = JSON.parse(tour.dataset.play), say = i => { play.lastElementChild.textContent = W[i] }; let auto = null, still = 0; const stop = () => { auto = null; play.classList.remove('on'); say(2) };
nds.forEach((b, n) => b.onclick = () => { if (calm) { still = n; act.tour(tour); return } auto && stop(); scrollTo({ top: goTo(mix(B[n], B[n + 1], .6)), behavior: calm ? 'auto' : 'smooth' }) });
play.onclick = () => { if (auto) return stop(); let p = c01((scrollY - tour.offsetTop) / (tour.offsetHeight - innerHeight)); if (p > .985) p = 0; auto = { p }; play.classList.add('on'); say(1) };
for (const e of ['wheel', 'touchmove', 'keydown']) addEventListener(e, x => { if (auto && !(e === 'keydown' && (x.key === 'Enter' || x.key === ' ' || x.key === 'Tab'))) stop() }, { passive: true });
const act = {
  tour(s, p) {
    if (calm) p = mix(B[still], B[still + 1], .8); const x = stepAt(p), i = Math.min(N - 1, Math.floor(x)), in_ = calm || p >= I * .8, g = calm ? 1 : seg(p, I * .12, I * .92); if (!fit) fitFrame();
    if (g < 1) { const k = mix(fit.s, 1, g); frame.style.transform = `translate3d(${mix(fit.x, 0, g).toFixed(1)}px,${mix(fit.y, 0, g).toFixed(1)}px,0) scale(${k.toFixed(4)})`; frame.style.borderRadius = mix(14, fit.r, g) / k + 'px' } else { frame.style.transform = frame.style.borderRadius = '' }
    open_.style.opacity = 1 - seg(p, I * .1, I * .5); set(s, 's', seg(p, I * .7, I));
    arts.forEach((e, n) => { e.classList.toggle('now', in_ && n === i); e.classList.toggle('past', n < i) }); nds.forEach((e, n) => { set(e, 'f', c01(x - n)); in_ && n === i ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current') }); chips.forEach((e, n) => e.classList.toggle('now', in_ && n === i && (n || x > .06)));
    lays.forEach((l, n) => { if (n) { const r = seg(x, n - .13, n + .1); set(l, 'r', r); l.style.visibility = r ? 'visible' : 'hidden' } set(l, 'z', c01((x - n + .13) / 1.13)) }); set(lays[3], 'm', seg(x, 3.34, 3.44));
    $$('dd', chips[0]).forEach((d, n) => set(d, 't', seg(x, .14 + n * .16, .32 + n * .16))); set(chips[0], 'd', seg(x, .56, .7)); vids(p > -.05 && p < 1.05 ? x : null);
  },
  cj(s, p) { cube?.set(p); if (cube) { const o = 1 - seg(p, .03, .1); hero.style.visibility = p > .23 ? 'hidden' : ''; set(hero, 'o', o) } },
  rider2(s, p) { set(s, 'o', seg(p, -.25, .14)) },
  end(s, p) { night = seg(p, .12, .68); set(stage, 'n', night); set(s, 'c', seg(p, .5, .75)) },
};
// ---- رحلة المكعب: بتتحمّل بعد الصفحة، ولو الجهاز مش مستحمل بتظهر صور وكلام عادي
const cj = $('.cj'); let cube = null; if (cj) { const flat = () => { cj.classList.add('flat'); measure(); paint(cur) }; const go = () => import('./cube/cube.js').then(m => m.create(cj, new URL('./cube/', import.meta.url).href)).then(c => { cube = c; cj.classList.add('ok'); D.classList.add('dive'); measure(); paint(cur) }).catch(e => { console.warn(e); flat() }); if (calm) cj.classList.add('flat'); else document.readyState === 'complete' ? setTimeout(go, 200) : addEventListener('load', () => setTimeout(go, 200)) }
let night = 0, cur = scrollY, mx = 0, tx = 0, last = 0, geo = [];
const measure = () => { fitFrame(); geo = secs.map(s => { const r = s.getBoundingClientRect(); return { s, k: s === cj ? 'cj' : s.classList[1] || s.classList[0], y: r.top + scrollY, h: r.height } }); cur = scrollY };
function paint(y) {
  const H = innerHeight; for (const g of geo) { if (y + H * 1.3 < g.y || y > g.y + g.h + H * .3) { if (g.k === 'tour') vids(null); continue } const p = g.k === 'hero' ? c01(y / H) : calm ? 1 : (y - g.y) / Math.max(1, g.h - H); set(g.s, 'p', c01(p)); act[g.k]?.(g.s, p) }
  const at = geo.findLast(g => y + 36 >= g.y) || geo[0]; let tone = at.s.dataset.tone; top.classList.toggle('lt', tone === 'light'); top.classList.toggle('gs', y > 30);
  if (y < geo.at(-1).y - H) night = 0;
}
// ---- النيل: صورتين حقيقيتين (غروب وليل). المية والسحاب بينسابوا، والأنوار بتلمع
function river() {
  const cv = $('canvas', stage), gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o }, P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(P, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D A,B;uniform vec2 r;uniform float t,n,z;uniform vec2 h2;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec2 co(float a){float s=r.x/r.y;vec2 k=s>a?vec2(1.,a/s):vec2(s/a,1.);k*=1.-z*.06;return vec2(.5+(v.x-.5)*k.x,1.-(1.-v.y)*k.y);}
vec3 flow(sampler2D T,vec2 u,vec2 d,float w){float a=fract(t*w),b=fract(t*w+.5);return mix(texture2D(T,u-d*(a-.5)).rgb,texture2D(T,u-d*(b-.5)).rgb,abs(a*2.-1.));}
const float SX=.441;float S(vec2 p){return N(p)*.6+N(p*2.13+vec2(t*.33,-t*.5))*.28+N(p*4.3-vec2(t*.4,t*.8))*.17;}
vec2 rip(vec2 u,float d,float s){float q=N(vec2(u.x*26./d,u.y*210./d)+vec2(t*.5,t*1.5))-.5,e=N(vec2(u.x*60./d,u.y*420./d)-vec2(t*.7,-t*1.1))-.5;return vec2(q*.0075+e*.003,q*.0045)*s*d;}
void main(){vec3 a=vec3(0),b=vec3(0);
if(n<1.){vec2 u=co(1.5004);float dp=clamp((u.y-.735)/.265,0.,1.),w=smoothstep(.738,.77,u.y)*(1.-step(u.x,.262)*(1.-smoothstep(.815,.835,u.y))),sk=1.-smoothstep(.22,.4,u.y);
vec2 f=vec2(.02,.004)*sk;vec3 c;
if(w<=0.){c=sk>.001?flow(A,u,f,.045):texture2D(A,u).rgb;}else{
float d=max(u.y-.722,.012),X=(u.x-.5)/d,L=log(d),e=.35,far=smoothstep(.012,.075,d);
vec2 q=vec2(X*6.+t*.2,L*28.-t*.62);float s0=S(q),sx=S(q+vec2(e,0.))-s0,sy=S(q+vec2(0.,e))-s0;
vec2 o=vec2(sx*.05+(s0-.5)*.018,sy*.055)*d*w*4.;vec2 k=vec2(u.x+o.x*.5,clamp(u.y+o.y*.55,.742,.998));c=texture2D(A,k).rgb;
float lit=sy*3.4*far;c*=1.+lit*.6*w;c+=vec3(.95,.66,.44)*max(lit,0.)*.13*w;
float cx=(u.x-SX)/(.016+d*.36),col=exp(-cx*cx),cw=(u.x-SX)/(.09+d*1.1),wide=exp(-cw*cw);
float g1=N(vec2(X*24.+t*.7,L*92.-t*1.6)),g2=N(vec2(X*41.-t*.8,L*150.-t*2.3)),g=smoothstep(.36,.78,g1*g2+sy*.55*far);
c+=vec3(1.,.67,.34)*col*(.17+.2*s0)*w;c+=vec3(1.,.8,.5)*g*(col*1.15+wide*.3+.05)*w*(.55+.45*far);
for(int i=0;i<2;i++){float hx=i==0?h2.x:h2.y,b=(u.x-hx-(s0-.5)*.03)/(.006+d*.10);c+=vec3(1.,.7,.2)*exp(-b*b)*exp(-d*13.)*(.25+.9*g1)*w*.8*smoothstep(.24,.3,hx);}}
vec2 y=vec2((u.x-SX)*1.5,u.y-.65);float R=dot(y,y);c+=vec3(1.,.6,.28)*(exp(-R*90.)*.2+exp(-R*900.)*.3)*(1.-w);
a=c;}
if(n>0.){vec2 u=co(1.3333);float dp=clamp((u.y-.868)/.132,0.,1.),w=smoothstep(.868,.89,u.y);vec3 c=texture2D(B,u+rip(u,.5+dp,w*1.3)).rgb;float l=dot(c,vec3(.3,.6,.1));c*=1.+smoothstep(.5,.85,l)*(1.-w)*.5*(N(u*vec2(130.,96.)+vec2(t*.9,-t*.6))-.5);b=c;}
float m=smoothstep(0.,1.,clamp(n*1.7-(1.-v.y)*.45-N(v*3.)*.25,0.,1.));vec3 o=mix(a*mix(vec3(1.),vec3(.42,.38,.55),min(1.,n*2.)),b,n>=1.?1.:m);gl_FragColor=vec4(o,1.);}`));
  gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null; gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(P, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const U = k => gl.getUniformLocation(P, k), u = { r: U('r'), t: U('t'), n: U('n'), z: U('z'), h: U('h2') }; gl.uniform1i(U('A'), 0); gl.uniform1i(U('B'), 1);
  const tex = (i, img) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v) };
  const im = $$('img', stage); let day = false, nt = false, q = Math.min(devicePixelRatio, 1.5), slow = 0; im[0].decode().then(() => { tex(0, im[0]); day = true }).catch(() => { }); const nl = () => im[1].decode().then(() => { tex(1, im[1]); nt = true }).catch(() => { }); im[1].loading = 'eager'; nl();
  const size = () => { cv.width = Math.round(cv.clientWidth * q); cv.height = Math.round(cv.clientHeight * q); gl.viewport(0, 0, cv.width, cv.height) }; size(); addEventListener('resize', size);
  cv.addEventListener('webglcontextlost', () => { stage.classList.remove('gl'); day = false });
  return (ms, dt, z) => { if (!day || (night > 0 && !nt)) return; if (dt > 26 && dt < 200) { if (++slow > 45 && q > .6) { q *= .8; slow = 0; size() } } else if (slow) slow--; gl.uniform2f(u.r, cv.width, cv.height); gl.uniform1f(u.t, ms / 1000 % 1000); gl.uniform1f(u.n, night); gl.uniform1f(u.z, z); gl.uniform2f(u.h, way.at[0], way.at[1]); gl.drawArrays(gl.TRIANGLES, 0, 3); stage.classList.add('gl') };
}
// ---- الخط على الكوبري: نور بيجري وديله وراه (نقطة واحدة، تختفي وترجع من الأول)، وبينعكس في المية من تحته
const way = { at: [-1, -1] }; { const g = $$('.way .wt'), G = $$('.way linearGradient'), p = $('.way .w1'), len = p.getTotalLength(), Y = Array.from({ length: 65 }, (_, i) => p.getPointAtLength(len * i / 64)), T = 7000;
  way.go = ms => g.forEach((e, i) => { const k = ((ms - 2200) / T + i * .5), f = k < i * .5 ? -1 : k % 1; if (f < 0) return; const x = 470 + (2010 + 430 - 470) * (f * .72 + f * f * .28), q = c01((x - 470) / 1540) * 64, j = Math.min(63, q | 0), y = mix(Y[j].y, Y[j + 1].y, q - j), on = x < 2010 ? 1 : 0; G[i].setAttribute('gradientTransform', `translate(${x.toFixed(1)})`); e.lastElementChild.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(1 .62)`); e.lastElementChild.style.opacity = on; e.style.opacity = c01((x - 480) / 160); way.at[i] = on ? x / 2000 : -1 }) }
let draw = null; if (!calm) try { draw = river() } catch (e) { console.warn(e) }
measure(); addEventListener('resize', () => { measure(); paint(cur) }); document.fonts?.ready.then(() => { measure(); paint(cur) }); addEventListener('load', () => { measure(); paint(cur) }); addEventListener('pointermove', e => { if (e.pointerType === 'mouse') tx = e.clientX / innerWidth * 2 - 1 }, { passive: true });
let seen = -1; function loop(ms) {
  const dt = ms - last; last = ms; if (auto) { auto.p += Math.min(dt, 60) / 26000; scrollTo(0, goTo(auto.p)); if (auto.p >= .999) { stop(); say(3) } } const y = scrollY; cur += (y - cur) * (1 - Math.exp(-Math.min(dt, 60) / 90)); if (Math.abs(y - cur) < .4) cur = y; const m = mx + (tx - mx) * .06; if (Math.abs(m - mx) > .0005) { mx = m; set(D, 'mx', mx) }
  if (cur !== seen) paint(seen = cur); const H = innerHeight, E = geo.at(-1).y; if (cur < H) way.go(ms); if (cube && !document.hidden) { const h = cj.offsetHeight, on = cur > 4 && cur < h; if (on) cube.frame(ms, dt); if (on !== cj._on) { cj._on = on; cj.classList.toggle('run', on) } cj.classList.toggle('grab', on && cube.x > 1.1) } if (draw && !document.hidden && (cur < H * 1.75 || cur > E - H)) draw(ms, dt, cur < H * 2 ? c01(cur / H) : 1); requestAnimationFrame(loop)
}
if (calm) { night = 0; geo.forEach(g => act[g.k]?.(g.s, 1)); stage.style.setProperty('--n', 0); const f = () => { paint(scrollY); set(stage, 'n', scrollY > geo.at(-1).y - innerHeight ? 1 : 0) }; f(); addEventListener('scroll', f, { passive: true }) } else requestAnimationFrame(loop);
