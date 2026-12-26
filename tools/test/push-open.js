// The Android app hands over the order of the tapped notification once; the page opens it.
const { world } = require('../e2e/world.js'), sl = ms => new Promise(r => setTimeout(r, ms)); let bad = 0; const ok = (c, n, d) => { console.log((c ? '✅ ' : '❌ ') + n + (c ? '' : ' · ' + d)); c || bad++ };
(async () => { const W = await world({ scale: 0, workers: 2 }), id = (await W.order('MER-1')).orderID; await W.accept('COU-1', id);
  const init = v => `window.__op=${JSON.stringify(v)};window.OrdergyPush={takeOpen(){var v=window.__op;window.__op='';return v},getFcmToken(){return ''},getInstallationId(){return 'e2e'},clearPushAccount(){},notificationPermissionState(){return 'granted'},locationState(){return 'granted'}}`;
  const m = await W.open('MER-1', { init: init(id + '|details') }), c = await W.open('COU-1', { init: init(id + '|chat') }); await sl(4000);
  ok((await m.text()).includes(id.slice(-4)) && !(await m.page.evaluate(() => window.__op)), 'merchant: the order opens', (await m.text()).slice(0, 200)); ok(await c.page.evaluate(() => courierState.tab) === 'trips', 'courier: the trip opens', ''); ok(!m.errs.length && !c.errs.length, 'no JS errors', m.errs.concat(c.errs).join());
  await W.close(); process.exit(bad ? 1 : 0) })().catch(e => { console.log('❌ ' + e.message); process.exit(1) });
