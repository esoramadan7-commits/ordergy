// Node test of the REAL server grouping code (apps-script/Code.js dispatchGroups_) with a stub road router (haversine*1.4 @ 30km/h).
// Proves: pickups that are close AND deliveries that are close are grouped; anything adding > DISPATCH.MAX_ADDED_SECONDS detour is not.
const vm = require('vm'), fs = require('fs'), path = require('path');
const stub = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : stub, apply: () => stub, construct: () => stub });
const base = { console, Math, Date, JSON, String, Number, Object, Array, Set, Map, isFinite, parseFloat, parseInt, RegExp, Error, Infinity, NaN };
const ctx = vm.createContext(new Proxy(base, { get: (t, k) => k in t ? t[k] : (typeof k === 'symbol' ? undefined : stub), has: () => true, set: (t, k, v) => { t[k] = v; return true } }));
vm.runInContext(fs.readFileSync(path.join(process.env.OG_APPS_DIR || path.join(__dirname, '../../apps-script'), 'Code.js'), 'utf8') + '\n;this.__X={dispatchGroups_,haversineKm_,DISPATCH,COURIER_METHODS};', ctx);
const X = ctx.__X; ctx.isVipOrder_ = () => false; ctx.vipMap_ = () => ({});
const route = pts => { const leg = []; for (let i = 1; i < pts.length; i++) leg.push(Math.round(X.haversineKm_(pts[i - 1], pts[i]) * 1.4 / 30 * 3600)); return { seconds: leg.reduce((a, b) => a + b, 0), legSeconds: leg, line: [] } };
const M = X.COURIER_METHODS[0]; const users = { M1: { PayoutMethod: M, PayoutAccount: 'x' } };
let n = 0; const order = (id, p, d) => ({ OrderID: id, MerchantID: 'M1', Status: 'New', CreatedAt: '2026-12-19T10:0' + (n++), PickupMapURL: `https://maps.google.com/?q=${p[0]},${p[1]}`, PickupAddress: 'p' + id, DeliveryLat: d[0], DeliveryLng: d[1], DeliveryAddress: 'd' + id, TotalAmount: 100 });
const P = [29.9600, 31.2500], D = [29.9500, 31.2600];
const near = (o, dlat, dlng) => [o[0] + dlat, o[1] + dlng];
const orders = [
  order('A', P, D),
  order('B_pickup_near_delivery_near', near(P, 0.003, 0.002), near(D, 0.004, -0.003)),
  order('C_pickup_near_delivery_FAR', near(P, 0.002, 0.001), [30.07, 31.34]),
  order('D_pickup_FAR_delivery_near', [29.97, 30.93], near(D, 0.002, 0.002)),
];
const g = X.dispatchGroups_(orders, users, route);
const out = g.groups.map(x => x.orders.map(o => o.OrderID));
console.log('groups:', JSON.stringify(out), '| max detour per added order (s):', X.DISPATCH.MAX_ADDED_SECONDS);
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1 };
const gA = out.find(x => x.includes('A'));
ok(gA.includes('B_pickup_near_delivery_near'), 'close pickups + close deliveries are grouped together');
ok(!gA.includes('C_pickup_near_delivery_FAR'), 'close pickup but FAR delivery is not grouped');
ok(!gA.includes('D_pickup_FAR_delivery_near'), 'FAR pickup but close delivery is not grouped');
// --- "on your way" 3 km corridor (dispatchNearRoute_) ---
vm.runInContext('this.__N={dispatchNearRoute_,DISPATCH_ALONG_KM}', ctx); const N = ctx.__N;
const here = { lat: 29.9600, lng: 31.2500 }, stops = [{ lat: 29.9600, lng: 31.2800 }, { lat: 29.9300, lng: 31.3000 }];
const mk = (p, d) => ({ PickupMapURL: `https://maps.google.com/?q=${p[0]},${p[1]}`, DeliveryLat: d[0], DeliveryLng: d[1] });
ok(N.dispatchNearRoute_(mk([29.9650, 31.2650], [29.9450, 31.2900]), here, stops, N.DISPATCH_ALONG_KM), 'pickup+delivery within 3 km of the route are accepted');
ok(!N.dispatchNearRoute_(mk([29.9650, 31.2650], [30.0900, 31.2900]), here, stops, N.DISPATCH_ALONG_KM), 'delivery ~14 km off the route is rejected');
ok(!N.dispatchNearRoute_(mk([30.0500, 31.2650], [29.9450, 31.2900]), here, stops, N.DISPATCH_ALONG_KM), 'pickup ~10 km off the route is rejected');

// --- beyond the last stop: up to 10 km, only for a running trip ---
vm.runInContext('this.__T={dispatchInsert_,dispatchRoadPlan_,DISPATCH_TAIL_KM}', ctx); {
  const T = ctx.__T, last = stops[1], up = k => [last.lat - k / 111.2, last.lng], from = [29.9650, 31.2650];
  ok(T.DISPATCH_TAIL_KM === 10 && N.dispatchNearRoute_(mk(from, up(9)), here, stops, 3, 10), 'delivery 9 km beyond the last stop is accepted on a running trip');
  ok(!N.dispatchNearRoute_(mk(from, up(11)), here, stops, 3, 10), 'delivery 11 km beyond the last stop is rejected');
  ok(!N.dispatchNearRoute_(mk(from, up(9)), here, stops, 3), 'grouping of new trips still uses the 3 km corridor only');
  const S2 = (k, type, p, id) => ({ key: k, type, lat: p.lat, lng: p.lng, orderIDs: [id] }), plan = T.dispatchRoadPlan_(here, [S2('d:1', 'delivery', stops[0], '1'), S2('r:1', 'return', last, '2')], route);
  const got = T.dispatchInsert_(plan, order('Z', up(3.5), up(9)), here, route, true, 10);
  ok(got && got.stops.map(s => s.type).join() === 'delivery,return,pickup,delivery', 'with a return on board, an order beyond it comes after the return: ' + (got && got.stops.map(s => s.type).join()));
}

// --- route order: nearest first from the courier, pickup before its own delivery ---
vm.runInContext('this.__R={dispatchRouteOrder_}', ctx); {
  const me = { lat: 30, lng: 31 }, S = (key, type, km, ids) => ({ key, type, lat: 30, lng: 31 + km / 96, orderIDs: ids });
  const st = [S('pA', 'pickup', 1, ['A']), S('pB', 'pickup', 2, ['B']), S('pC', 'pickup', 9, ['C']), S('dA', 'delivery', 3, ['A']), S('dB', 'delivery', 10, ['B']), S('dC', 'delivery', 0.5, ['C'])];
  const k = (from, saved, s) => ctx.__R.dispatchRouteOrder_(from, s || st, saved).map(x => x.key).join(' ');
  ok(k(me) === 'pA pB dA pC dB dC', 'pickups and deliveries mix nearest first, delivery only after its pickup: ' + k(me));
  const d = [S('d1', 'delivery', 8, ['1']), S('d2', 'delivery', 2, ['2']), S('d3', 'delivery', 5, ['3'])];
  ok(k(me, ['d1', 'd2', 'd3'], d) === 'd2 d3 d1', 'an old saved order is dropped when its first stop is not the nearest');
  ok(k({ lat: 30, lng: 31 + 3.6 / 96 }, ['d2', 'd3', 'd1'], d) === 'd2 d3 d1', 'a small move does not flip the numbers');
  // VIP keeps its place: B is closer, but going there first is a real detour for the VIP parcel already in hand
  const v = [S('dV', 'delivery', 3, ['V']), S('dN', 'delivery', -2.5, ['N']), S('dM', 'delivery', -1, ['M'])];
  ctx.vipMap_ = () => ({ V: 1 }); vm.runInContext('DISPATCH_VIPSET_=null', ctx);
  ok(k(me, null, v).split(' ').indexOf('dV') === 0, 'VIP parcel in hand is delivered before a normal order that is a detour: ' + k(me, null, v));
  ctx.vipMap_ = () => ({}); vm.runInContext('DISPATCH_VIPSET_=null', ctx);
  ok(k(me, null, v) === 'dM dN dV', 'without VIP the same stops go nearest first: ' + k(me, null, v));
  // returns take their place by distance, and every kind of return makes a stop at the owner's pickup point
  const q = [S('d1', 'delivery', 8, ['1']), S('r1', 'return', 3, ['R']), S('d2', 'delivery', 1, ['2'])];
  ok(k(me, null, q) === 'd2 r1 d1', 'a return stop is ordered nearest first with the rest: ' + k(me, null, q));
  vm.runInContext('this.__D={dispatchNodes_,dispatchPhysical_,refreshTripStatus_}', ctx); const Dn = ctx.__D;
  const base = { MerchantID: 'M1', TripID: 'T1', PickupMapURL: 'https://maps.google.com/?q=29.96,31.25', DeliveryLat: 29.95, DeliveryLng: 31.26, MerchantReturnConfirmed: '', ReturnHandedOverAt: '' };
  [['full return', { Status: 'Returned', ReturnReason: 'x' }], ['failed delivery', { Status: 'Returned', ReturnReason: 'فشل التسليم: x' }], ['partial delivery', { Status: 'Delivered', PartialReturnState: 'AwaitingHandoff' }]].forEach(([nm, ch]) => {
    const o = Object.assign({ OrderID: 'X' }, base, ch), n = Dn.dispatchNodes_([o]).stops;
    ok(Dn.dispatchPhysical_(o) && n.length === 1 && n[0].type === 'return' && n[0].lat === 29.96, nm + ': a return stop to the owner is drawn');
    let st = ''; ctx.readTable_ = () => [o]; ctx.updateRowWhere_ = (a, b, c) => { st = c.Status }; Dn.refreshTripStatus_('T1'); ok(st === 'Active', nm + ': the trip stays open until the parcel is back');
  });
  ok(!Dn.dispatchPhysical_(Object.assign({ OrderID: 'X' }, base, { Status: 'Delivered' })), 'a normal delivery leaves no return stop');
}
