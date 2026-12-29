// The 4 looks (light/dark x Arabic/English) on real screens: every edit must come out dark and English by itself.
// Fails on: a white page or unreadable text in dark, Arabic interface text or a right-to-left block in English, a reload or lost typing when switching.
const { world } = require('../e2e/world.js'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '../..'), sl = ms => new Promise(r => setTimeout(r, ms));
const dict = fs.readFileSync(R + '/apps-script/I18nEn.html', 'utf8').replace(/<\/?script[^>]*>/g, '').trim(), AUD = fs.readFileSync(R + '/tools/e2e/skin-audit.js', 'utf8');
const init = 'try{' + "localStorage.setItem('ordergy_theme','dark');localStorage.setItem('ordergy_lang','en');localStorage.setItem('ordergy_i18n','x\\n'+" + JSON.stringify(dict) + ')}catch(e){}';
// the dhikr line stays in Arabic in both languages, on purpose
const ZK = JSON.parse(/id="ogZekr">[\s\S]*?var L=(\[.*?\])/.exec(fs.readFileSync(R + '/apps-script/Index.html', 'utf8'))[1]);
let bad = 0; const ok = (c, n, d) => { console.log((c ? '✅ ' : '❌ ') + n + (c ? '' : ' · ' + d)); c || bad++ };
// names, addresses and written messages stay as they are; the gold balance card is checked by eye (its gradient is not readable here)
const DATA = /متجر النور|شارع |عميل التجربة|أحمد علي|تاجر أول|سارة محمود|"العربية"|"."$|w6gold|<w6a>/;
(async () => {
  const W = await world({ scale: 0, workers: 3 }); const a = (await W.order('MER-1')).orderID; await W.accept('COU-1', a);
  await Promise.all([['MER-1', ['home', 'orders', 'add', 'account', 'dues', 'contest']], ['PER-1', ['home', 'add', 'account']], ['COU-1', ['home', 'trips', 'earnings', 'rank', 'account']]].map(async ([u, tabs]) => {
    const c = await W.open(u, { init }), p = c.page, out = []; await sl(1800); await p.evaluate(() => document.querySelectorAll('.ogp-sh,#ogTour3M,#ogTour3C').forEach(e => e.remove()));
    for (const t of tabs) { await p.evaluate(([u, t]) => (u[0] === 'C' ? courierTab : merchantTab)(t), [u, t]); await sl(900); (await p.evaluate(AUD + ';__aud("en-dark")')).filter(x => !DATA.test(x) && !ZK.some(z => x.includes('"' + z.slice(0, 20))) && !/^PAGE .*rgb\((28, 30, 34|37, 40, 45)\)/.test(x)).forEach(x => out.push(t + ' ' + x.slice(0, 150))) }
    ok(!out.length, u + ': dark + English on ' + tabs.length + ' screens', out.slice(0, 6).join(' | ')); ok(!c.errs.length, u + ': no JS errors', c.errs.slice(0, 2).join(' | '))
  }));
  const c = await W.open('MER-1', {}), p = c.page; await sl(1500);
  ok(await p.evaluate(() => !ogIsDark() && window.ogLang !== 'en' && document.documentElement.dir === 'rtl'), 'first opening is light + Arabic', '');
  await p.evaluate(() => { document.querySelectorAll('.ogp-sh,#ogTour3M').forEach(e => e.remove()); merchantTab('orders'); window.__same = 1 }); await sl(700);
  const typed = () => p.evaluate(() => { const i = [...document.querySelectorAll('#merchantMain input')].find(x => x.offsetHeight); return i ? i.value : null });
  await p.evaluate(() => { const i = [...document.querySelectorAll('#merchantMain input')].find(x => x.offsetHeight); i.value = 'ORD-55' });
  const st = await p.evaluate(d => new Promise(r => { localStorage.setItem('ordergy_i18n', 'x\n' + d); ogSetTheme('dark'); ogSetLang('en', () => setTimeout(() => r([window.__same, ogIsDark(), document.documentElement.dir, merchantState.tab].join()), 500)) }), dict);
  ok(st === '1,true,ltr,orders' && await typed() === 'ORD-55', 'switching keeps the page and the typed text', st + ' ' + await typed());
  await p.evaluate(() => { ogSetLang('ar'); ogSetTheme('system') }); await p.emulateMedia({ colorScheme: 'dark' }); await sl(200); const d = await p.evaluate(() => ogIsDark()); await p.emulateMedia({ colorScheme: 'light' }); await sl(200);
  ok(d && await p.evaluate(() => !ogIsDark() && document.documentElement.dir === 'rtl'), 'system default follows the phone', '');
  process.exit(bad ? 1 : 0)
})().catch(e => { console.log('❌ ' + e.message); process.exit(1) });
