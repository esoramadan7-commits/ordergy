// The REAL apps-script/Assistant.js with a fake model: a photo reaches the model as an image, bad files are refused, and text questions are unchanged.
const vm = require('vm'), fs = require('fs'), path = require('path'); let sent = [], props = { GEMINI_API_KEY: 'k' }, store = {};
const ctx = vm.createContext({ console: { log() {}, warn() {} }, APP: { SHEETS: {} }, ogReadScope211_: null, authRequireSession_: () => ({ UserID: 'U', Role: 'courier' }), readTable_: () => [], Utilities: { formatDate: () => 'now' },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] }) }, CacheService: { getScriptCache: () => ({ get: k => store[k] || null, put: (k, v) => { store[k] = v } }) },
  UrlFetchApp: { fetch: (u, o) => { sent.push(JSON.parse(o.payload)); return { getResponseCode: () => 200, getContentText: () => JSON.stringify({ candidates: [{ content: { parts: [{ text: 'تمام' }] } }] }) } } } });
vm.runInContext(fs.readFileSync(path.join(__dirname, '../../apps-script/Assistant.js'), 'utf8'), ctx);
let bad = 0; const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); c || (bad = 1) }, ask = d => { sent = []; return ctx.ogAssistantAsk(Object.assign({ token: 'T' }, d)) };
let r = ask({ q: 'ده إيه', image: 'data:image/jpeg;base64,/9j/AAAA' }), p = sent[0].contents.slice(-1)[0].parts;
ok(r.text === 'تمام' && p.length === 2 && p[0].inlineData.mimeType === 'image/jpeg' && p[0].inlineData.data === '/9j/AAAA' && /ده إيه/.test(p[1].text), 'photo + question reach the model');
r = ask({ image: '/9j/AAAA' }); ok(r.ok && /الصورة دي فيها/.test(sent[0].contents[0].parts[1].text), 'a photo alone gets a default question');
r = ask({ q: 'الشحن بكام', image: '/9j/AAAA' }); ok(!r.quick && sent.length === 1, 'a photo never gets the ready-made price answer');
r = ask({ q: 'x', image: 'data:image/png;base64,iVBOR' }); ok(!r.ok && !sent.length, 'other file types are refused');
r = ask({ q: 'x', image: '/9j/' + 'A'.repeat(1700000) }); ok(!r.ok && !sent.length, 'too big is refused');
r = ask({ q: 'الأوردر بتاعي متأخر ليه' }); ok(r.ok && sent[0].contents[0].parts.length === 1, 'text questions unchanged');
process.exit(bad);
