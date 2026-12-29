// A cancelled order disappears from every courier: from the open list on their screens, from the server's offers, and from the trip it was already in.
const { world } = require('../e2e/world.js'), sl = ms => new Promise(r => setTimeout(r, ms)); let bad = 0; const ok = (c, n, d) => { console.log((c ? '✅ ' : '❌ ') + n + (c ? '' : ' · ' + JSON.stringify(d === undefined ? '' : d))); c || bad++ };
(async () => {
  const W = await world({ scale: 0, workers: 3 }), idOf = r => String(r.orderID || (r.order || {}).orderID), ids = [];
  for (const [n, la] of [['واحد', 30.0800], ['اتنين', 30.0815], ['تلاتة', 30.0830]]) ids.push(idOf(await W.order('MER-1', { customerName: 'عميل ' + n, to: [la, 31.3310] })));
  const offers = async c => ((await W.api(c, 'courierGetAvailableOrders', { lat: 30.06, lng: 31.335, locAt: W.be.now() })).offers || []).flatMap(o => o.orderIDs.map(String));
  const C = ['COU-1', 'COU-2']; for (const c of C) await W.be.x(`authUpdateUser_('${c}',{Available:true})`);
  for (const c of C) ok(ids.every(i => 1) && (await offers(c)).filter(i => ids.includes(i)).length === 3, c + ': sees the 3 orders before the cancel', await offers(c));
  const P = await Promise.all(C.map(c => W.open(c, {}))); await sl(2500);
  for (const p of P) await p.page.evaluate(() => courierTab('trips')).catch(() => 0); await sl(2500);
  const txt = p => p.page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ')), kept = async () => Promise.all(P.map(async p => ((await txt(p)).match(/(\d+) أوردر(ات)?/) || [])[0])); console.log('   screens before:', (await kept()).join(' | '));
  // 1. cancelled while nobody took it
  await W.api('MER-1', 'merchantCancelOrder', { orderID: ids[0] });
  for (const c of C) { const o = await offers(c); ok(!o.includes(ids[0]) && o.includes(ids[1]) && o.includes(ids[2]), c + ': the cancelled order left the offers, the other two stayed', o) }
  const gone = async p => p.page.evaluate(i => !JSON.stringify(courierState.offers || '').includes(i), ids[0]);
  let t = 0; while (t < 30 && !(await Promise.all(P.map(gone))).every(Boolean)) { await sl(1000); t++ } ok(t < 30, 'both open screens dropped it by themselves', t + 's'); console.log('   dropped after ~' + t + 's; screens:', (await kept()).join(' | '));
  { const e = await W.fail('COU-1', 'courierAcceptTrip', { settlementFlowVersion: '198', orderIDs: [ids[0]], lat: 30.06, lng: 31.335, accuracy: 8, hoursConfirmed: true, pickupWaits: { 'stop-0': 0 } }); ok(e && W.be.row('Orders', 'OrderID', ids[0]).Status === 'Cancelled' && !W.be.row('Orders', 'OrderID', ids[0]).CourierID, 'a courier who still taps accept is refused: ' + e, W.be.row('Orders', 'OrderID', ids[0])) }
  // 2. cancelled after it is in a trip
  await W.accept('COU-1', ids[1], [30.06, 31.335]); const tr = String(W.be.row('Orders', 'OrderID', ids[1]).TripID); ok(tr && String(W.be.row('Orders', 'OrderID', ids[2]).TripID) === tr, 'both orders are in one trip');
  ok(!(await offers('COU-2')).some(i => ids.includes(i)), 'COU-2: a taken trip is no longer offered');
  await W.api('MER-1', 'merchantCancelOrder', { orderID: ids[1] });
  const mine = async () => ((await W.api('COU-1', 'courierGetTrips', {})).trips || []).find(x => String(x.tripID) === tr) || {}, m = await mine(), live = (m.orders || []).filter(o => !/Cancelled/.test(o.Status)).map(o => String(o.OrderID));
  ok(live.length === 1 && live[0] === ids[2], 'the trip went from 2 orders to 1', { live, count: m.orderCount, all: (m.orders || []).map(o => o.Status) }); console.log('   trip:', m.orderCount, m.status, (m.orders || []).map(o => o.Status).join());
  await W.api('MER-1', 'merchantCancelOrder', { orderID: ids[2] }); const z = W.be.row('Trips', 'TripID', tr); ok(String((z || {}).Status) !== 'Active', 'a trip with no orders left is closed', z && z.Status);
  await W.close(); console.log(bad ? '❌ ' + bad : '✅ all'); process.exit(bad ? 1 : 0) })().catch(e => { console.log('❌ ' + e.stack.slice(0, 900)); process.exit(1) });
