// اسم الموقع في التاب وكارت الشير: ORDERGY بس (طلب Esraa 2026-12-23). node tools-name.mjs STAGE_DIR
import fs from 'fs'; const d = process.argv[2]; let n = 0;
for (const l of ['', 'en/']) for (const f of fs.readdirSync(`${d}/${l}`).filter(f => f.endsWith('.html'))) { const p = `${d}/${l}${f}`; let s = fs.readFileSync(p, 'utf8');
  s = s.replace(/<title>[^<]*<\/title>/, '<title>ORDERGY</title>').replace(/<meta property="og:site_name"[^>]*>/g, '').replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:site_name" content="ORDERGY"><meta property="og:title" content="ORDERGY">').replace(/<meta (?:name|property)="(?:og:)?description" content="[^"]*">/g, m => m.replaceAll('أوردرجي', 'ORDERGY'));
  if (!s.includes('<title>ORDERGY</title>') || !s.includes('og:title" content="ORDERGY">')) throw Error('اسم ناقص: ' + p); fs.writeFileSync(p, s); n++ } console.log('name ok', n);
