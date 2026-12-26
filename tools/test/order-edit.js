// Node test of the REAL server: editing an order keeps its money, pieces and VIP mark right.
const vm = require('vm'), fs = require('fs'), path = require('path');
const AS = process.env.OG_APPS_DIR || path.join(__dirname, '../../apps-script'), rd = f => fs.readFileSync(path.join(AS, f), 'utf8');
const stub = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : stub, apply: () => stub, construct: () => stub });
const base = { console, Math, Date, JSON, String, Number, Object, Array, Set, Map, isFinite, isNaN, parseFloat, parseInt, RegExp, Error, Infinity, NaN };
const ctx = vm.createContext(new Proxy(base, { get: (t, k) => k in t ? t[k] : (typeof k === 'symbol' ? undefined : stub), has: () => true, set: (t, k, v) => { t[k] = v; return true } }));
vm.runInContext(['Code.js', 'OgMore.js'].map(rd).join('\n') + '\n;this.X={APP};', ctx);
const db = {}, props = {}, set = (n, f) => { ctx[n] = f }, J = x => JSON.parse(JSON.stringify(x));
set('authRequireSession_', () => ({ UserID: 'M', Role: 'merchant' })); set('withLock_', f => f()); set('getOrder_', id => db[id] ? J(db[id]) : null); set('updateOrder_', (id, c) => Object.assign(db[id], c));
['requireColumns_', 'ogEnsureOrderCols_', 'coverageCheckNewOrder_'].forEach(n => set(n, () => {})); set('coordsFromUrl_', () => null); set('requireHeaders_', () => ['ShippingPayer']);
set('PropertiesService', { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v }, deleteProperty: k => { delete props[k] }, getProperties: () => J(props) }) });
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1 }, thr = f => { try { f(); return '' } catch (e) { return e.message } };
const mk = (id, x) => { db[id] = Object.assign({ OrderID: id, MerchantID: 'M', CourierID: '', Status: 'New', TotalAmount: 500, DeliveryFee: 100, OrderMode: 'send' }, x) };
/* every server call starts with fresh globals, so the per-request VIP list starts empty too */
const ed = (id, x) => (ctx.OG_VIPM_ = null, ctx).merchantUpdateOrder(Object.assign({ orderID: id, customerName: 'منى', customerPhone: '01012345678', pickupArea: 'أ', deliveryArea: 'ب', pickup: 'ش 1', delivery: 'ش 2', pickupLat: 30, pickupLng: 31, deliveryLat: 30.1, deliveryLng: 31.1, pinConfirm: { confirmed: true, lat: 30.1, lng: 31.1, addr: 'ش 2' }, weightKg: 3, vip: false, collectTotal: 600 }, x));
mk('A'); ed('A', { senderPhone: '01112345678' }); ok(db.A.TotalAmount === 500 && db.A.DeliveryFee === 100 && db.A.SenderPhone === '01112345678', 'name change only: the goods value stays 500');
mk('V', { DeliveryFee: 200 }); props.VIP_V = '2026-01-01T00:00:00Z'; ed('V', { vip: true, collectTotal: 700 }); ok(db.V.TotalAmount === 500 && db.V.CourierEarning === 160 && props.VIP_V === '2026-01-01T00:00:00Z', 'VIP order keeps its price and its mark');
ed('V', {}); ok(!props.VIP_V && db.V.DeliveryFee === 100, 'VIP switched off: price and mark both change'); ed('V', { vip: true, collectTotal: 700 }); ok(!!props.VIP_V, 'VIP switched on: marked');
const P = [{ name: 'قميص', price: 200 }, { name: 'بنطلون', price: 300 }]; mk('P', { PartialDelivery: true, PiecesJSON: JSON.stringify(P) });
ed('P', { partial: true, pieces: P }); ok(JSON.parse(db.P.PiecesJSON).length === 2 && db.P.PartialDelivery === true, 'partial order keeps its pieces');
ok(/مجموع القطع/.test(thr(() => ed('P', { partial: true, pieces: P, collectTotal: 700 }))) && db.P.TotalAmount === 500, 'a total that does not match the pieces is refused'); ok(/اسم وسعر/.test(thr(() => ed('P', { partial: true, pieces: [{ name: '', price: 500 }] }))), 'a piece without a name is refused');
ok(/مجموع القطع/.test(thr(() => ed('P', { collectTotal: 700 }))), 'an older open page cannot break the pieces'); mk('R', { OrderMode: 'receive', TotalAmount: 0 }); ed('R', { collectTotal: 100 }); ok(db.R.TotalAmount === 0 && /استلام/.test(thr(() => ed('R', { collectTotal: 300 }))), 'a receive order never carries goods money');
