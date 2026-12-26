// Writes every page as ready HTML (Arabic at the root, English under en/). Run after vite build.
import fs from 'fs'; import { SITE, PRICE } from '../content/site.js'; import { HOME } from '../content/home.js'; import { NAV, MORE, REST, COMMON } from '../content/common.js';
import { story } from './story.mjs';
import { home as newHome } from './new.mjs';
import { MARK } from '../src/mark.js';
import { LOGO, SEAMS, DASH } from '../src/world/logo.js';
import { PAGES, vehicles } from './templates.mjs';
const css = fs.readdirSync('dist/assets').find(f => f.endsWith('.css'));
export const esc = s => String(s).replace(/&(?![a-z#]+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const T = s => esc(String(s).replace(/\{(\w+)\}/g, (m, k) => k in PRICE ? PRICE[k].toLocaleString('en-US') : m)).replace(/\n/g, '<br>');
export const mark = (c = '#FFBC24', s = '#0b0b0c') => `<svg viewBox="-4 -4 72 72" aria-hidden="true"><g transform="rotate(-14 32 38)"><path fill="${c}" d="${LOGO.join(' ')}"/><path d="${SEAMS}" fill="none" stroke="${s}" stroke-width="2.5" stroke-linejoin="round"/></g><path d="${DASH}" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/></svg>`;
export const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>';
const has = id => id === 'index' || PAGES[id]; const link = id => id + '.html';
const V = Date.now().toString(36); // so browsers never mix old and new files
function home(L) {
  const h = HOME[L], U = h.ui;
  return `${story(L, { T, mark, vehicles })}
<section id="services"><h2>${h.after.h}</h2><ul class="go">${h.after.l.filter(l => has(l[0])).map(([id, t, d]) => `<li><a href="${link(id)}"><b>${T(t)}</b><span>${T(d)}</span>${arrow}</a></li>`).join('')}</ul><p class="md"><button type="button" class="to-l" data-mode-set="lite">${U.lite}</button><button type="button" class="to-f" data-mode-set="film">${U.full}</button></p></section>`;
}
const BIZ = ['merchants', 'couriers'];
function page(id, L) {
  const h = HOME[L], C = COMMON[L], P = id === 'index' ? { title: h.title, desc: h.desc, dark: 1, body: home(L) } : PAGES[id](L), b = L === 'ar' ? '' : '../', o = L === 'ar' ? 'en/' : '../', U = h.ui, url = l => `${SITE.domain}/${l === 'en' ? 'en/' : ''}${id === 'index' ? '' : id + '.html'}`;
  const na = n => `<a href="${link(n)}"${n === id ? ' aria-current="page"' : ''}>${C.top[n] || C.nav[n]}</a>`, start = s => `${SITE.app}?start=${s}`;
  const nav = NAV.filter(has).map(na).join('') + `<div class="more"><button type="button" aria-expanded="false" aria-controls="more">${C.more}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg></button><div id="more">${MORE.filter(has).map(na).join('')}<a class="lg2" href="${start('login')}" target="_blank" rel="noopener">${C.login}</a></div></div>`;
  return `<!DOCTYPE html>
<html lang="${L}" dir="${L === 'ar' ? 'rtl' : 'ltr'}"${b ? ` data-base="${b}"` : ''}><head><meta charset="utf-8"><title>ORDERGY</title>
<meta name="claude:search" content="Interactive website for a delivery app called ORDERGY: a scroll-driven journey over Cairo, one for merchants and one for couriers, in Arabic and English, with pages for merchants and couriers and price calculators.">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${T(P.desc)}"><meta name="theme-color" content="${P.dark ? '#0b0b0c' : '#ffffff'}">
<link rel="canonical" href="${url(L)}"><link rel="alternate" hreflang="ar" href="${url('ar')}"><link rel="alternate" hreflang="en" href="${url('en')}"><meta property="og:title" content="ORDERGY"><meta property="og:description" content="${T(P.desc)}"><meta property="og:type" content="website"><meta property="og:image" content="${SITE.domain}/og.jpg">
<link rel="icon" href="${b}icon.png">${[L === 'ar' && 'cairo-arabic-wght-normal', 'inter-latin-opsz-normal'].filter(Boolean).map(f => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${b}assets/${f}.woff2">`).join('')}<link rel="stylesheet" href="${b}assets/${css}?v=${V}"><link rel="stylesheet" href="${b}new/share.css?v=${V}"><link rel="stylesheet" href="${b}new/mer/merchant.css?v=${V}">${BIZ.includes(id) ? `<link rel="stylesheet" href="${b}new/biz/biz.css?v=${V}">` : ''}${id === 'merchants' ? `<link rel="stylesheet" href="${b}new/ob/ob.css?v=${V}">` : ''}<script>{const n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload')location.replace('index.html')}</script><script>document.documentElement.dataset.mode='${id === 'index' ? 'film' : 'page'}'</script>${P.ld ? `<script type="application/ld+json">${JSON.stringify(P.ld)}</script>` : ''}</head>
<body class="${id === 'index' ? 'home dk' : P.dark ? 'dk p-' + id : 'p-' + id}"><header id="top"><div class="bar"><a class="logo" href="index.html" aria-label="ORDERGY">${mark()}<span>ORDER<i>GY</i></span></a><nav class="nav" aria-label="${U.menu}">${nav}</nav><div class="acts"><a class="ic" data-lang href="${o}${id}.html" hreflang="${L === 'ar' ? 'en' : 'ar'}" aria-label="${L === 'ar' ? 'English' : 'العربية'}">${U.lang}</a><a class="lg" href="${start('login')}" target="_blank" rel="noopener">${C.login}</a><a class="btn" href="${SITE.app}" target="_blank" rel="noopener">${C.start}</a><button type="button" class="ic mb" aria-expanded="false" aria-label="${U.menu}"><svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg></button></div></div></header>
<main id="main" tabindex="-1">${P.body.replaceAll('@/', b).replace('@MARK', `<g transform="scale(1)">${mark('#141210', '#b98a58').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`).replace('@LOGO', `<span class="logo">${mark('#111', '#fff')}<span>ORDERGY</span></span>`).replace('@BIG', mark()).replaceAll('@MK', mark())}${id === 'contact' ? `<nav class="rest" aria-label="${C.more}">${REST.map(na).join('')}</nav>` : ''}</main>
<footer id="foot" hidden></footer><script type="module" src="${b}new/share.js?v=${V}"></script>${id === 'merchants' ? `<script type="module" src="${b}new/ob/ob.js?v=${V}"></script>` : id === 'couriers' ? `<script type="module" src="${b}new/biz/biz.js?v=${V}"></script>` : ''}
<script type="module" src="${b}assets/site.js?v=${V}"></script></body></html>`;
}
fs.mkdirSync('dist/en', { recursive: true }); const ids = ['index', ...Object.keys(PAGES)];
for (const id of ids) for (const L of ['ar', 'en']) fs.writeFileSync(`dist/${L === 'en' ? 'en/' : ''}${id}.html`, id === 'index' ? newHome(L) : page(id, L));
for (const d of ['', 'en/']) fs.writeFileSync(`dist/${d}pricing.html`, '<!DOCTYPE html><meta charset="utf-8"><title>ORDERGY</title><meta http-equiv="refresh" content="0;url=index.html"><a href="index.html">ORDERGY</a>'); // removed page: old links go home
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${ids.flatMap(i => ['', 'en/'].map(l => `<url><loc>${SITE.domain}/${l}${i === 'index' ? '' : i + '.html'}</loc></url>`)).join('')}</urlset>`);
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.domain}/sitemap.xml\n`); console.log('pages', ids.length * 2);
