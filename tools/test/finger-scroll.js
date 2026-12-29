// The finger must scroll the page from anywhere, also when it starts on a card. New Chrome lets an overflow:hidden card swallow the scroll when overscroll-behavior is set on it.
const { world } = require('../e2e/world.js'); let bad = 0; const ok = (c, n, d) => { console.log((c ? '✅ ' : '❌ ') + n + (c ? '' : ' · ' + JSON.stringify(d || ''))); c || bad++ };
(async () => {
  const W = await world({ scale: 0, workers: 2 }); for (let i = 0; i < 3; i++) await W.order('MER-1', { customerName: 'عميل ' + i, to: [30.08 + i / 500, 31.331] }); await W.order('MER-2', { to: [30.05, 31.2] });
  const one = async (id, tabs) => {
    const c = await W.open(id, { ctx: { viewport: { width: 390, height: 640 } } }), p = c.page, cdp = await p.context().newCDPSession(p), w = ms => p.waitForTimeout(ms), t = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
    const sw = async (x, y, dy) => { await t('touchStart', x, y); for (let i = 1; i <= 8; i++) { await t('touchMove', x, y + dy * i / 8); await w(20) } await t('touchEnd'); await w(200) }; await w(3000);
    for (const tab of tabs) {
      await p.evaluate(n => { const b = [...document.querySelectorAll('button,a')].filter(e => e.offsetParent && (e.innerText || '').trim() === n).pop(); b && b.click() }, tab); await w(1300);
      if (await p.evaluate(() => document.documentElement.scrollHeight - innerHeight) < 40) continue; const stuck = [];
      for (const x of [60, 205, 340]) for (const y of [220, 330, 440]) { await p.evaluate(() => scrollTo(0, 0)); await sw(x, y, -110); if (await p.evaluate(() => scrollY) < 10) stuck.push([x, y]) } ok(!stuck.length, id + ' ' + tab + ': the finger scrolls from every spot', stuck) }
    await p.evaluate(() => scrollTo(0, 0)); if (await p.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(e => e.offsetParent && /^الإشعارات/.test(e.getAttribute('aria-label') || ''))[0]; b && b.click(); return !!b })) { await w(1200); for (let i = 0; i < 4; i++) await sw(205, 560, -330); ok(await p.evaluate(() => scrollY) === 0, id + ': the page behind an open sheet stays still') } };
  await Promise.all([one('COU-1', ['رحلاتي', 'المسابقات', 'حسابي']), one('MER-1', ['الرئيسية', 'المحفظة', 'حسابي']), one('PER-1', ['الرئيسية', 'حسابي'])]); await W.close(); console.log(bad ? '❌ ' + bad : '✅ all'); process.exit(bad ? 1 : 0) })().catch(e => { console.log('❌ ' + e.stack.slice(0, 700)); process.exit(1) });
