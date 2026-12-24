// طلب Esraa 2026-12-24: من غير نقطة في آخر أي جملة على الموقع (النقطة بين جملتين في نفس الفقرة بتفضل). node tools-dots.mjs فولدر_الموقع
import fs from 'fs'; const d = process.argv[2]; let n = 0;
for (const f of fs.readdirSync(d, { recursive: true }).filter(f => f.endsWith('.html'))) {
  const s = fs.readFileSync(`${d}/${f}`, 'utf8').split(/(<(script|style|svg)\b[\s\S]*?<\/\2>)/), out = [];
  for (let i = 0; i < s.length; i += 3) { out.push(s[i].replace(/([^\s.<>])\.(?=\s*<(?:\/|br|h\d|p|div|li|ul|section))/g, (m, a) => { n++; return a })); if (s[i + 1]) out.push(s[i + 1]) }
  fs.writeFileSync(`${d}/${f}`, out.join(''));
}
console.log('dots removed', n);
