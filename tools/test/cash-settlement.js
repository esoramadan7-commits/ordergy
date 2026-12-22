// Node test of the REAL server code: a cash order never asks the courier for a transfer proof after delivery.
const vm = require('vm'), fs = require('fs'), path = require('path');
const code = fs.readFileSync(path.join(process.env.OG_APPS_DIR || path.join(__dirname, '../../apps-script'), 'Code.js'), 'utf8');
const grab = n => { const i = code.indexOf('function ' + n + '('); if (i < 0) throw Error(n); return code.slice(i, code.indexOf('\n}', i) + 2) };
const db = { Orders: [], Complaints: [], Ratings: [] }; let fin = [];
const ctx = vm.createContext({ console, OG_LOCK_DEPTH_: 0, APP: { SHEETS: { ORDERS: 'Orders', COMPLAINTS: 'Complaints', RATINGS: 'Ratings' } }, RETURN_FEE: 75, withLock_: f => f(), round2_: Number, returnTransferRecord_: () => null, newID_: () => 'CMP1', ensureColumns_() {}, appendStrict_() {}, authFindUserByID_: () => ({}), returnCarrierID_: o => o.CourierID, returnTransferCommitted_: () => false, readTable_: n => db[n],
  getOrder_: id => db.Orders.find(o => o.OrderID === id) || null, updateOrder_: (id, p) => Object.assign(db.Orders.find(o => o.OrderID === id), p),
  bool_: v => v === true, num_: Number, authNow_: () => 'now', authRequireSession_: () => ({ UserID: 'U' }), doorProof_: () => ({}), doorWaitSeconds_: () => 0, requireColumns_() {}, refreshTripStatus_() {},
  finalizeOrder_: id => { const o = db.Orders.find(x => x.OrderID === id); if (o.Status === 'Delivered' && o.SettlementStatus === 'Settled') fin.push(id) }, cleanText_: String, usersById_: () => ({}), adminGuard_() {}, updateRowWhere_() {} });
['courierUpdateOrderStatusCore_', 'merchantCashAnswer', 'cashStuckFix_', 'courierGate_', 'adminResolveDispute_', 'goodsPaidEarly_', 'partialGoodsRefund_', 'returnGoodsRefund_', 'partialBack_', 'returnTransferAdvance_', 'merchantConfirmReturn'].forEach(n => vm.runInContext(grab(n), ctx));
let bad = 0; const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) bad = 1 };
const deliver = (timing, ss) => { fin = []; db.Orders = [{ OrderID: 'A', CourierID: 'U', MerchantID: 'U', Status: 'PickedUp', DoorArrivedAt: 'x', TotalAmount: 150, SettlementTiming: timing, SettlementStatus: ss }]; ctx.courierUpdateOrderStatusCore_({ orderID: 'A', status: 'Delivered' }); return db.Orders[0] };
let o = deliver('cash', 'Settled'); ok(o.SettlementStatus === 'Settled' && fin.length === 1, 'cash the merchant confirmed: stays settled and the order closes');
o = deliver('cash', 'CashAsk'); ok(o.SettlementStatus === 'CashAsk' && !ctx.courierGate_(db.Orders, 'U').proof.length, 'cash not answered yet: waits for the merchant, no proof asked');
ctx.merchantCashAnswer({ orderID: 'A', received: true }); ok(o.SettlementStatus === 'Settled' && fin.length === 1, 'merchant says yes after delivery: settled and closed');
o = deliver('cash', 'Disputed'); ok(o.SettlementStatus === 'Disputed', 'merchant said no: the complaint stays open');
ctx.adminResolveDispute_('A', 'reject', ''); ok(o.SettlementStatus === 'AwaitingProof' && o.SettlementTiming === 'delivery', 'admin rejects the cash claim: paid by transfer');
o = deliver('delivery', ''); ok(o.SettlementStatus === 'AwaitingProof' && ctx.courierGate_(db.Orders, 'U').proof.length === 1, 'transfer on delivery: proof is still required');
const old = (conf) => { fin = []; db.Orders = [{ OrderID: 'B', CourierID: 'U', Status: 'Delivered', TotalAmount: 150, SettlementTiming: 'cash', SettlementStatus: 'AwaitingProof', MerchantSettlementConfirmed: conf }]; return ctx.courierGate_(db.Orders, 'U') };
ok(!old(true).proof.length && db.Orders[0].SettlementStatus === 'Settled' && fin.length === 1, 'old stuck cash order, merchant had confirmed: repaired and closed');
ok(!old(false).proof.length && db.Orders[0].SettlementStatus === 'CashAsk', 'old stuck cash order, no answer: the merchant is asked');
db.Complaints = [{ OrderID: 'B', Reason: 'لم أستلم فلوس الأوردر كاش' }]; ok(old(false).proof.length === 1, 'old cash order with a complaint is left as it is');
const R = p => Object.assign({ Status: 'Returned', TotalAmount: 150, SettlementTiming: 'cash' }, p), thr = f => { try { f(); return '' } catch (e) { return e.message } };
ok(ctx.returnGoodsRefund_(R({ SettlementStatus: 'Settled' })) === 150 && ctx.returnGoodsRefund_(R({ SettlementStatus: 'CashAsk' })) === 150, 'full return of a cash order: the merchant gives the cash back');
ok(ctx.returnGoodsRefund_(R({ SettlementStatus: 'Disputed' })) === 0 && ctx.returnGoodsRefund_(R({ SettlementTiming: 'delivery', SettlementStatus: '' })) === 0, 'no refund when he denied the cash, or on transfer after delivery');
ok(ctx.returnGoodsRefund_(R({ SettlementTiming: 'advance', SettlementStatus: 'Settled', SettlementProofRef: 'x' })) === 150, 'advance transfer refund unchanged');
const P = p => Object.assign({ Status: 'Delivered', PartialReturnState: 'AwaitingHandoff', OriginalTotalAmount: 300, TotalAmount: 100 }, p);
ok(ctx.partialGoodsRefund_(P({ SettlementTiming: 'cash', SettlementStatus: 'Settled' })) === 200 && ctx.partialGoodsRefund_(P({ SettlementTiming: 'delivery', SettlementStatus: 'AwaitingMerchant', SettlementProofRef: 'x' })) === 0, 'partial delivery: rejected pieces are refunded only when paid before delivery');
ok(ctx.returnTransferAdvance_(R({ SettlementStatus: 'Settled' })).amount === 150 && /الكاش/.test(thr(() => ctx.returnTransferAdvance_(R({ SettlementStatus: 'CashAsk' })))), 'return moved to another courier: confirmed cash moves with it');
db.Orders = [R({ OrderID: 'A', MerchantID: 'U', CourierID: 'U', SettlementStatus: 'CashAsk', ReturnHandedOverAt: 'x' })]; ok(/كاش/.test(thr(() => ctx.merchantConfirmReturn({ orderID: 'A' }))), 'the merchant answers the cash question before closing the return');
o = deliver('cash', 'Disputed'); o.Status = 'PickedUp'; ctx.adminResolveDispute_('A', 'reject', ''); ok(o.SettlementStatus === '' && o.SettlementTiming === 'delivery', 'cash claim rejected before delivery: transfer is due after delivery, not now');
db.Orders = [{ OrderID: 'A', MerchantID: 'U', CourierID: 'U', SettlementTiming: 'cash', SettlementStatus: 'CashAsk', Status: 'PickedUp' }]; ctx.merchantCashAnswer({ orderID: 'A', received: false }); ok(db.Orders[0].DisputeComplaintID === 'CMP1' && db.Orders[0].DisputeBy === 'merchant', 'merchant says no: the complaint is linked to the order, so the admin decision closes it');
process.exit(bad);
