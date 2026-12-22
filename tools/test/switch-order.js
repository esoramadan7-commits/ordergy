// Node test of the REAL server "سويتش أوردر": a return handed to a nearby courier, end to end, on an in-memory sheet.
const vm = require('vm'), fs = require('fs'), path = require('path');
const AS = process.env.OG_APPS_DIR || path.join(__dirname, '../../apps-script'), rd = f => fs.readFileSync(path.join(AS, f), 'utf8');
const stub = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : stub, apply: () => stub, construct: () => stub });
const base = { console, Math, Date, JSON, String, Number, Object, Array, Set, Map, isFinite, isNaN, parseFloat, parseInt, RegExp, Error, Infinity, NaN };
const ctx = vm.createContext(new Proxy(base, { get: (t, k) => k in t ? t[k] : (typeof k === 'symbol' ? undefined : stub), has: () => true, set: (t, k, v) => { t[k] = v; return true } }));
vm.runInContext(['Code.js', 'OgMore.js', 'Ratings.js', 'OgSwitch.js', 'Realtime.js'].map(rd).join('\n') + '\n;this.X={APP,haversineKm_};', ctx);
const X = ctx.X, S = X.APP.SHEETS, db = {}, cache = {}, push = [], led = []; let me = '', seq = 0;
Object.values(S).forEach(n => db[n] = []);
const J = x => JSON.parse(JSON.stringify(x));
const set = (n, f) => { ctx[n] = f };
set('readTable_', n => (db[n] || []).map(J)); set('usersById_', () => Object.fromEntries(db[S.USERS].map(u => [u.UserID, J(u)])));
set('authFindUserByID_', id => J(db[S.USERS].find(u => u.UserID === String(id)) || null)); set('authRequireSession_', () => { ctx.OG_ACTOR_ = me; return ctx.authFindUserByID_(me) });
set('getOrder_', id => J(db[S.ORDERS].find(o => o.OrderID === String(id)) || null)); set('requireColumns_', () => {}); set('returnHandoffColumnsReady_', () => {});
set('updateOrder_', (id, c) => { const o = db[S.ORDERS].find(x => x.OrderID === id), was = J(o); Object.assign(o, c); ctx.ogOrderChanged_(was, J(o)) });
set('updateRowWhere_', (n, f, c) => db[n].filter(f).forEach(r => Object.assign(r, c))); set('appendStrict_', (n, r) => { db[n].push(r); return r });
set('withLock_', f => f()); set('newID_', p => p + '-' + (++seq)); set('nextTripName_', () => 'T'); set('vipMap_', () => ({})); set('isVipOrder_', () => false);
set('CacheService', { getScriptCache: () => ({ getAll: () => ({}), putAll: () => {}, get: k => cache[k] === undefined ? null : cache[k], put: (k, v) => { cache[k] = v }, remove: k => { delete cache[k] } }) });
set('Utilities', { getUuid: () => 'abcdef12-3456-7890-abcd-ef1234567890', formatDate: () => '20261222' }); set('ogSwPlace_', () => 'شارع الطيران');
set('courierRequireDocuments_', () => {}); set('courierRequireDocsApproved_', () => {}); set('ogDebtAcceptGate233_', () => {}); set('courierGate_', () => ({ proof: [], open: [], unrated: [] })); set('ogVehicleMaxKg_', () => 0);
set('courierLastLocation_', () => null); set('pushEnabled_', () => true); set('ogPushQueue_', f => f()); set('sendPush_', e => push.push(e)); set('ogSigQueue_', () => {}); set('ogAfterWrite_', () => {}); set('ogPushOwnerNews_', () => {});
set('balanceMove_', (u, t, a, o, tr) => { led.push([u, t, a, tr]); return 'L' + led.length }); set('commissionDeductAmount_', () => 0); set('returnTransferLedgerOnce_', (o, p, u, t, a, tr) => { led.push([u, t, a, tr]); return 'L' }); set('orderArea_', () => 'مدينة نصر');
set('courierPickupPublicKey224_', () => 'k'); set('senderPhoneVisible_', () => false); set('trackRouteCached_', () => ({ minutes: 4, line: [] })); set('coordsFromUrl_', u => { const m = /q=([\d.]+),([\d.]+)/.exec(u || ''); return m && { lat: +m[1], lng: +m[2] } }); set('pickupInEgypt_', () => true); set('sn225RecordReturnTransfer_', () => {});
set('dispatchRoadCached_', pts => { const l = []; for (let i = 1; i < pts.length; i++) l.push(Math.round(X.haversineKm_(pts[i - 1], pts[i]) * 1.3 / 30 * 3600)); return { seconds: l.reduce((a, b) => a + b, 0), legSeconds: l, line: pts.map(p => [p.lat, p.lng]) } });
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1 }, thr = f => { try { f(); return '' } catch (e) { return e.message } }, as = (u, f, d) => { me = u; return ctx[f](d) };
const km = (lat, k) => lat + k / 111.2, A = 30.05, LNG = 31.3, at = (id, lat, lng) => { cache['CL_' + id] = JSON.stringify({ lat, lng: lng || LNG, at: new Date().toISOString() }) }, pos = lat => ({ lat, lng: LNG, accuracy: 10 });
const user = (id, n, r, x) => Object.assign({ UserID: id, Name: n, Role: r || 'courier', Phone: '0100000000' + id.slice(-1), AccountStatus: 'Active', Verified: true, Available: true, WorkMode: 'daily', Balance: 0, HeldBalance: 0 }, x);
// The merchant is 8 km north of the first courier; the second is 2 km north of the first, on the same road.
const ord = x => Object.assign({ MerchantID: 'M', CourierID: 'C1', TripID: 'T1', PickupMapURL: `https://maps.google.com/?q=${km(A, 8)},${LNG}`, DeliveryLat: A, DeliveryLng: LNG, CreatedAt: 'x', SettlementTiming: 'cash', SettlementStatus: 'Settled', TotalAmount: 500, DeliveryFee: 100, CourierEarning: 80, ReturnFee: 75, ReturnCourierShare: 60, ReturnPlatformShare: 15 }, x);
const reset = o => { [S.ORDERS, S.TRIPS, S.USERS, S.RATINGS].forEach(k => db[k] = []); Object.keys(cache).forEach(k => delete cache[k]); push.length = led.length = 0;
  db[S.USERS].push(user('M', 'متجر النور', 'merchant'), user('C1', 'كريم علي'), user('C2', 'أحمد سمير'), user('C3', 'سيد فتحي')); db[S.TRIPS].push({ TripID: 'T1', CourierID: 'C1', Status: 'Active', RoutePlan: '[]' }); db[S.ORDERS].push(...o); at('C1', A); at('C2', km(A, 2)) };
const find = id => as('C1', 'courierSwitchFind', Object.assign({ orderID: id }, pos(A))), offer = (id, to) => as('C1', 'courierSwitchOffer', Object.assign({ orderID: id, toID: to || 'C2' }, pos(A)));
const row = id => db[S.ORDERS].find(o => o.OrderID === id), rec = id => JSON.parse(row(id).ReturnTransferJSON), view = (id, u) => ctx.returnTransferView_(row(id), u, ctx.usersById_());

reset([ord({ OrderID: 'F', Status: 'Returned', CustomerShipPaid: 40 })]);
let f = find('F'); ok(f.found && f.to.name === 'أحمد سمير' && f.money.goods === 500 && f.money.ship === 60 && f.money.total === 560, 'full return: nearby courier found; he pays 500 goods + 60 left of the shipping = 560');
offer('F'); let p = rec('F'); const mid = X.haversineKm_({ lat: A, lng: LNG }, p.meet);
ok(Math.abs(mid - 1) < 0.05, 'meeting point is the middle of the road between them (1 km of 2)');
ok(p.targetID === '' && view('F', 'C2').isInvited && !view('F', 'C3') && !view('F', 'C2').sourceOTP, 'only the invited courier sees the offer');
ok(view('F', 'C2').merchantPays === 635 && view('F', 'C2').returnCourierShare === 60, 'second courier: pays 560, collects 635, keeps 60 after the 15 platform share');
ok(push.some(e => e.userID === 'C2' && /سكتك|طريقك/.test(e.title)), 'the invited courier gets a push at once');
ok(thr(() => as('C3', 'courierSwitchAccept', { orderID: 'F', transferID: p.id })), 'another courier cannot accept');
as('C2', 'courierSwitchAccept', { orderID: 'F', transferID: p.id }); ok(rec('F').state === 'Accepted' && push.some(e => e.userID === 'C1' && /وافق/.test(e.title)) && row('F').CourierID === 'C1' && !row('F').ReturnCarrierID, 'accepted: first courier told, parcel still his');
const live = as('C2', 'courierSwitchLive', Object.assign({ orderID: 'F', transferID: p.id }, pos(km(A, 1.5)))); as('C1', 'courierSwitchLive', Object.assign({ orderID: 'F', transferID: p.id }, pos(km(A, 0.5))));
const live2 = as('C2', 'courierSwitchLive', Object.assign({ orderID: 'F', transferID: p.id }, pos(km(A, 1.4)))); ok(live.peer && Math.abs(live2.peer.lat - km(A, 0.5)) < 1e-6, "the map shows the other courier's real, moving position");
const doc = { orderID: 'F', transferID: p.id, handoffAmount: 560 };
ok(thr(() => as('C2', 'courierCommitReturnTransfer', Object.assign({ transferCode: '1234', parcelReceived: true, safeCapacity: true }, doc, pos(km(A, 1))))), 'no handover before the first courier confirms the money');
as('C1', 'courierConfirmTransferCash', Object.assign({ cashReceived: true }, doc, pos(km(A, 1)))); const code = view('F', 'C1').sourceOTP;
ok(/^\d{4}$/.test(code) && !view('F', 'C2').sourceOTP && !view('F', 'M').sourceOTP, '4-digit code shown to the first courier only');
const commit = (c, lat) => as('C2', 'courierCommitReturnTransfer', Object.assign({ transferCode: c, parcelReceived: true, safeCapacity: true }, doc, pos(lat || km(A, 1))));
ok(/مش صحيح/.test(thr(() => commit(code === '1111' ? '2222' : '1111'))), 'wrong code refused'); ok(thr(() => commit(code, km(A, 3))), 'right code far from the meeting refused');
commit(code); const r = row('F'); ok(r.ReturnCarrierID === 'C2' && r.CourierID === 'C1' && r.ReturnCarrierTripID && db[S.TRIPS].find(t => t.TripID === r.ReturnCarrierTripID).CourierID === 'C2', 'committed: the return is on the second courier, in his own trip');
ok(db[S.TRIPS].find(t => t.TripID === 'T1').Status === 'Completed', "the return stop leaves the first courier's trip");
ok(push.some(e => e.userID === 'M' && /اتنقل لمندوب تاني/.test(e.title)), 'the merchant hears it at once'); ok(ctx.returnOwedToCourier_(row('F')) === 635, 'the merchant still owes exactly 635');
ok(thr(() => as('C1', 'courierConfirmReturnHandoff', { orderID: 'F' })), 'the first courier can no longer hand it to the merchant');
as('C2', 'courierConfirmReturnHandoff', { orderID: 'F', returnCashReceived: true, receivedAmount: 635 }); as('M', 'merchantConfirmReturn', { orderID: 'F', cashPaid: true, paidAmount: 635 });
ok(row('F').MerchantReturnConfirmed === true && led.length === 1 && led[0][0] === 'C2' && led[0][2] === 15, 'merchant confirms; the 15 is taken once, from the second courier');
ok(ctx.courierReturnProfit_(row('F'), 'C1') === 80 && ctx.courierReturnProfit_(row('F'), 'C2') === 60, 'earnings: 80 for the first, 60 for the second');

// Partial: goods 500 paid up front, the customer kept 300 and paid the whole shipping.
reset([ord({ OrderID: 'P', Status: 'Delivered', PartialReturnState: 'AwaitingHandoff', OriginalTotalAmount: 500, TotalAmount: 300, CustomerShipPaid: 100, PartialDelivery: true, PiecesJSON: '[{"name":"قميص","price":300},{"name":"كوتشي","price":200}]', PieceResults: '["received","rejected"]' })]);
f = find('P'); ok(f.found && f.money.total === 200 && f.money.ship === 0, 'partial: he pays only the 200 of the refused pieces'); offer('P'); p = rec('P');
ok(view('P', 'C2').pieces.length === 1 && view('P', 'C2').pieces[0].name === 'كوتشي' && view('P', 'C2').merchantPays === 275, 'partial card: the refused piece, 275 from the merchant');
const run = id => { const d = { orderID: id, transferID: rec(id).id, handoffAmount: rec(id).handoffAmount }; as('C2', 'courierSwitchAccept', d); as('C1', 'courierConfirmTransferCash', Object.assign({ cashReceived: true }, d, pos(km(A, 1)))); as('C2', 'courierCommitReturnTransfer', Object.assign({ transferCode: view(id, 'C1').sourceOTP, parcelReceived: true, safeCapacity: true }, d, pos(km(A, 1)))) };
run('P'); const v1 = ctx.courierOrderView_(row('P'), ctx.usersById_(), null, 'C1'), v2 = ctx.courierOrderView_(row('P'), ctx.usersById_(), null, 'C2');
ok(v1.PartialReturnState === 'Done' && v1.CourierProfit === 80 && v2.PartialReturnState === 'AwaitingHandoff' && v2.CourierProfit === 60 && v2.CustomerPhone === '', 'after it: closed for the first (80), a return for the second (60), the customer stays private');
ok(ctx.dispatchPhysicalOrders_(ctx.readTable_(S.ORDERS), { UserID: 'C2' }).length === 1 && !ctx.dispatchPhysicalOrders_(ctx.readTable_(S.ORDERS), { UserID: 'C1' }).length, "it is drawn on the second courier's route only");
ok(thr(() => as('C1', 'courierPartialReturnHandoff', { orderID: 'P' })), 'partial: the first courier cannot hand it back'); as('C2', 'courierPartialReturnHandoff', { orderID: 'P' }); as('M', 'merchantPartialReturnConfirm', { orderID: 'P' });
ok(led.length === 1 && led[0][0] === 'C2' && led[0][2] === 15 && ctx.courierReturnProfit_(row('P'), 'C2') === 60 && ctx.courierReturnProfit_(row('P'), 'C1') === 0, 'partial closed: 15 from the second courier, 60 for him');

// Refusal, prices by type and weight, heavy, far, and the 10 km rule.
reset([ord({ OrderID: 'F', Status: 'Returned', CustomerShipPaid: 0 })]); at('C3', km(A, 3)); offer('F'); as('C2', 'courierSwitchDecline', { orderID: 'F', transferID: rec('F').id });
ok(push.some(e => e.userID === 'C1' && /رفض/.test(e.title) && /كل المناديب/.test(e.body)), 'refused: the first courier hears it will go to everybody nearby');
ok(rec('F').state === 'Offered' && rec('F').toIDs.join() === 'C3' && push.some(e => e.userID === 'C3' && /طريقك/.test(e.title)) && !view('F', 'C2'), 'the next offer leaves by itself, not to the one who refused');
// Everybody at once: three more couriers nearby, the first to accept takes it, the others are told.
const crowd = () => { reset([ord({ OrderID: 'F', Status: 'Returned', CustomerShipPaid: 0 })]); ['C4', 'C5'].forEach(c => db[S.USERS].push(user(c, 'مندوب ' + c))); at('C3', km(A, 3)); at('C4', km(A, 2.5)); at('C5', km(A, -20)); offer('F'); as('C2', 'courierSwitchDecline', { orderID: 'F', transferID: rec('F').id }); return rec('F') };
let g = crowd(); ok(g.toIDs.slice().sort().join() === 'C3,C4' && ['C3', 'C4'].every(c => view('F', c).isInvited && push.some(e => e.userID === c && /طريقك/.test(e.title))), 'both nearby couriers are asked at the same moment, the far one is not');
const src = view('F', 'C1'); ok(src.all && src.askCount === 2 && src.firstName === 'أحمد سمير' && !src.firstLate, 'the first courier sees who refused and that 2 are being asked');
ok(Math.abs(view('F', 'C3').km - 3) < 0.1 && Math.abs(view('F', 'C4').km - 2.5) < 0.1 && view('F', 'C3').meetingLat > view('F', 'C4').meetingLat, 'each one has his own distance and meeting point');
const gd = { orderID: 'F', transferID: g.id }; as('C4', 'courierSwitchAccept', gd);
ok(rec('F').state === 'Accepted' && rec('F').targetID === 'C4' && Math.abs(rec('F').km - 2.5) < 0.1 && !rec('F').each && push.some(e => e.userID === 'C1' && /وافق/.test(e.title)), 'the first to accept takes it, with his meeting point');
ok(/مندوب تاني قبل/.test(thr(() => as('C3', 'courierSwitchAccept', gd))) && view('F', 'C3').state === 'Taken' && !view('F', 'C3').sourcePhone && push.some(e => e.userID === 'C3' && /اتاخد/.test(e.title)) && !push.some(e => e.userID === 'C2' && /اتاخد/.test(e.title)), 'the other one is told it is taken; the one who refused is left alone');
ok(ctx.returnTransferParticipantViews_(ctx.readTable_(S.ORDERS), { UserID: 'C3' }, ctx.usersById_()).length === 1, 'the taken card reaches his screen');
g = crowd(); ['C3', 'C4'].forEach((c, k) => { as(c, 'courierSwitchDecline', { orderID: 'F', transferID: g.id }); ok(rec('F').state === (k ? 'Declined' : 'Offered'), k ? 'all refused: closed' : 'one of them refused: the other is still asked') }); ok(push.some(e => e.userID === 'C1' && /مفيش حد/.test(e.title)), 'and the first courier is told nobody took it');
g = crowd(); as('C1', 'courierCancelReturnTransfer', { orderID: 'F', transferID: g.id }); ok(rec('F').state === 'Cancelled' && ['C3', 'C4'].every(c => push.some(e => e.userID === c && /اتلغى/.test(e.title))), 'the first courier cancels: everybody asked is told');
reset([ord({ OrderID: 'F', Status: 'Returned', CustomerShipPaid: 0 })]); at('C3', km(A, 3)); offer('F'); const lt = rec('F'); lt.expiresAt = Date.now() - 1; row('F').ReturnTransferJSON = JSON.stringify(lt);
ok(as('C1', 'courierSwitchSpread', Object.assign({ orderID: 'F' }, pos(A))).found && rec('F').firstLate && rec('F').toIDs.join() === 'C3', 'no answer in 5 minutes: same thing, everybody else is asked');
reset([ord({ OrderID: 'F', Status: 'Returned', CustomerShipPaid: 0 })]); offer('F'); as('C2', 'courierSwitchDecline', { orderID: 'F', transferID: rec('F').id }); ok(rec('F').state === 'Declined' && !as('C1', 'courierSwitchSpread', Object.assign({ orderID: 'F' }, pos(A))).found, 'nobody else nearby: the parcel stays with him');
reset([ord({ OrderID: 'V', Status: 'Returned', DeliveryFee: 240, CourierEarning: 192, CustomerShipPaid: 40 })]); ok(find('V').money.ship === 200, 'VIP with extra weight (shipping 240, customer paid 40): 200 left, from the order itself');
reset([ord({ OrderID: 'H', Status: 'Returned', IsHeavy: true })]); ok(!find('H').found && thr(() => offer('H')), 'heavy transport is never offered');
reset([ord({ OrderID: 'F', Status: 'Returned', SettlementStatus: 'CashAsk' })]); ok(!find('F').found, 'not offered while the merchant has not confirmed the cash');
reset([ord({ OrderID: 'F', Status: 'Returned' })]); at('C2', km(A, 6)); ok(!find('F').found, 'a courier 6 km away is not nearby');
const busy = (k, lng) => ({ OrderID: 'B', MerchantID: 'M2', CourierID: 'C2', TripID: 'T2', Status: 'PickedUp', DeliveryLat: km(A, k), DeliveryLng: lng || LNG, PickupMapURL: `https://maps.google.com/?q=${A},${LNG}` });
const withTrip = b => { reset([ord({ OrderID: 'F', Status: 'Returned' }), b]); db[S.TRIPS].push({ TripID: 'T2', CourierID: 'C2', Status: 'Active', RoutePlan: '[]' }); return find('F').found };
ok(withTrip(busy(4)), 'second courier in a trip, merchant 4 km beyond his last stop: offered'); ok(withTrip(busy(12)), 'merchant on his line: offered'); ok(!withTrip(busy(-4)), 'last stop 12 km from the merchant, the other way: not offered');
withTrip(busy(4)); offer('F'); run('F'); ok(row('F').ReturnCarrierTripID === 'T2' && JSON.parse(db[S.TRIPS].find(t => t.TripID === 'T2').RoutePlan).some(k => /^r:/.test(k)), 'the return joins his running trip as a stop');
// A new order while a courier is in a trip.
set('hoursClock_', () => ({ open: true })); const way = (lat, x) => { withTrip(busy(4)); push.length = 0; ctx.pushNewOffer_(Object.assign({ OrderID: 'N', Status: 'New', MerchantID: 'M2', PickupMapURL: `https://maps.google.com/?q=${km(A, 3)},${LNG}`, DeliveryLat: km(A, lat), DeliveryLng: LNG, CourierEarning: 95 }, x)); return push.filter(e => (e.userIDs || []).includes('C2') && /في طريقك/.test(e.title)) };
let w = way(8); ok(w.length === 1 && /95 ج/.test(w[0].body), 'in a trip: a new order on his way sends a notification with his earning from the order'); ok(!way(40).length, 'an order off his way does not'); ok(!way(8, { IsHeavy: true }).length, 'heavy does not');
