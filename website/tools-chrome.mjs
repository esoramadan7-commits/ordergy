// يحدّث الصفحات الداخلية المنشورة: هيدر موحّد + عمود الشير، ومن غير الجزء اللي تحت. node tools-chrome.mjs فولدر_الموقع
import fs from 'fs'; import { ring } from './build/templates.mjs'; import { NAV, MORE, COMMON } from './content/common.js'; const d = process.argv[2], V = Date.now().toString(36);
for (const L of ['ar', 'en']) for (const f of fs.readdirSync(L === 'en' ? d + '/en' : d).filter(f => f.endsWith('.html') && f !== 'index.html')) {
  const p = `${d}/${L === 'en' ? 'en/' : ''}${f}`, b = L === 'en' ? '../' : '', C = COMMON[L], id = f.slice(0, -5); let s = fs.readFileSync(p, 'utf8'); const n = s.length, a = x => `<a href="${x}.html"${x === id ? ' aria-current="page"' : ''}>${C.top[x] || C.nav[x]}</a>`, swap = (r, t) => { if (!r.test(s)) throw p + ' ' + r; s = s.replace(r, t) };
  swap(/(<nav class="nav"[^>]*>)[\s\S]*?<\/nav>/, (m, o) => `${o}${NAV.map(a).join('')}<div class="mr"><button type="button" aria-expanded="false">${C.more}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg></button><div>${MORE.map(a).join('')}</div></div></nav>`);
  if (id === 'couriers') swap(/<ul class="vg">[\s\S]*?<\/ul>|<div class="vs">[\s\S]*?<\/ul><\/div>/, ring(L, b));
  swap(/<footer id="foot"[\s\S]*?<\/footer>/, '<footer id="foot" hidden></footer>'); s = s.replace(/<(link|script)[^>]*new\/share\.[^>]*>(<\/script>)?/g, ''); swap(/<\/head>/, `<link rel="stylesheet" href="${b}new/share.css?v=${V}"></head>`); swap(/<\/body>/, `<script type="module" src="${b}new/share.js?v=${V}"></script></body>`); fs.writeFileSync(p, s);
}
