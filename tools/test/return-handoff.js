// Node test of the REAL server return handback: no code anywhere; the courier records it, only then can the merchant confirm.
const vm = require('vm'), fs = require('fs'), path = require('path');
const AS = process.env.OG_APPS_DIR || path.join(__dirname, '../../apps-script'), code = fs.readFileSync(path.join(AS, 'Code.js'), 'utf8'), more = fs.readFileSync(path.join(AS, 'OgMore.js'), 'utf8');
const grab = (t, n) => { const i = t.indexOf('function ' + n + '('); if (i < 0) throw Error(n); return t.slice(i, t.indexOf('\n}', i) + 2) };
let role = 'C1'; const db = {}, ledger = [];
const ctx = vm.createContext({ APP: { SHEETS: { ORDERS: 'Orders' }, RETURN_PLATFORM_SHARE: 15 }, authRequireSession_: () => ({ UserID: role }), withLock_: f => f(), getOrder_: id => db[id] || null,
  updateOrder_: (id, c) => Object.assign(db[id], c), returnCarrierID_: o => o.CourierID, returnTransferRecord_: () => null, returnTransferCommitted_: () => false, round2_: Number, num_: v => Number(v) || 0,
  bool_: v => v === true, returnHandoffColumnsReady_() {}, requireColumns_() {}, newID_: p => p + '-1', authNow_: () => new Date().toISOString(), refreshTripStatus_() {}, commissionDeductAmount_: () => 0, commissionAlreadyDeducted_: () => false,
  balanceMove_: (u, t, a) => { ledger.push([u, t, a]); return 'L' + ledger.length } });
vm.runInContext(['newReturnHandoffFields_', 'courierConfirmReturnHandoff', 'merchantConfirmReturn'].map(n => grab(code, n)).join('\n') + '\n' + grab(more, 'courierPartialReturnHandoff'), ctx);
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1 }, thr = f => { try { f(); return '' } catch (e) { return e.message } };
ok(ctx.newReturnHandoffFields_({}).ReturnOTP === '' && ctx.newReturnHandoffFields_({}).ReturnID, 'a new return gets a number and no code');
db.F = { OrderID: 'F', MerchantID: 'M', CourierID: 'C1', Status: 'Returned', ReturnID: 'RET-9', ReturnOTP: '1234', ReturnOTPAttempts: 5 };
role = 'M'; ok(/لسه ما سجّلش/.test(thr(() => ctx.merchantConfirmReturn({ orderID: 'F' }))) && !ledger.length, 'the merchant cannot confirm before the courier records it');
role = 'C2'; ok(thr(() => ctx.courierConfirmReturnHandoff({ orderID: 'F', returnID: 'RET-9' })), 'another courier cannot record it');
role = 'C1'; ok(ctx.courierConfirmReturnHandoff({ orderID: 'F', returnID: 'RET-9' }).success && db.F.ReturnHandedOverAt && !db.F.ReturnOTP, 'full / failed return: recorded with no code, an old code (even a locked one) does not block');
role = 'M'; ok(ctx.merchantConfirmReturn({ orderID: 'F' }).success && db.F.MerchantReturnConfirmed && ledger.length === 1 && ledger[0][2] === 15, 'then the merchant confirms, platform share taken once');
db.G = { OrderID: 'G', MerchantID: 'M', CourierID: 'C1', Status: 'Returned' };
role = 'C1'; ok(ctx.courierConfirmReturnHandoff({ orderID: 'G' }).success && db.G.ReturnID, 'an old return without a number still works');
db.P = { OrderID: 'P', MerchantID: 'M', CourierID: 'C1', Status: 'Delivered', PartialReturnState: 'AwaitingHandoff' };
ok(ctx.courierPartialReturnHandoff({ orderID: 'P' }).success && db.P.PartialReturnState === 'AwaitingMerchantConfirm' && db.P.ReturnHandedOverAt, 'partial return: recorded with no code');
ok(thr(() => ctx.courierPartialReturnHandoff({ orderID: 'P' })), 'partial return cannot be recorded twice');
vm.runInContext('var APP2=0;APP.RETURN_COURIER_SHARE=60;function cairoDay_(x){return String(x||"").slice(0,10)}function courierDeliveryProfit227_(){return 80}\n' + ['courierReturnProfit_', 'courierDayProfit_', 'returnTransferEarning_'].map(n => grab(code, n)).join('\n'), ctx);
const D = '2026-12-22T10:00:00Z', d = '2026-12-22', o = x => Object.assign({ CourierID: 'C1' }, x), day = L => JSON.stringify(ctx.courierDayProfit_(L, 'C1', d));
ok(day([o({ Status: 'Delivered', DeliveredAt: D })]) === '{"earn":80,"done":1}', 'delivery today: 80, one order');
ok(day([o({ Status: 'Returned', MerchantReturnConfirmed: true, ReturnConfirmedAt: D })]) === '{"earn":140,"done":1}', 'full / failed return confirmed today: 140, one order');
ok(day([o({ Status: 'Returned', ReturnHandedOverAt: D })]) === '{"earn":0,"done":0}', 'return not confirmed yet: nothing');
ok(day([o({ Status: 'Delivered', DeliveredAt: D, PartialReturnState: 'Done', MerchantReturnConfirmed: true, ReturnConfirmedAt: D })]) === '{"earn":140,"done":1}', 'partial: 80 + 60, still one order');
ok(day([o({ Status: 'Returned', CourierID: 'C2', MerchantReturnConfirmed: true, ReturnConfirmedAt: D })]) === '{"earn":0,"done":0}', "another courier's return is not mine");
// Shipping the customer paid at the door on a full / partial return.
vm.runInContext('APP.SHIPPING_FEE=100;APP.RETURN_FEE=75;function ogEnsureOrderCols_(){}\n' + ['shippingPayer_', 'collectFromCustomer_', 'customerShipPaid_', 'returnShipDue_', 'customerShipInput_', 'returnFeeDue_', 'goodsPaidEarly_', 'returnGoodsRefund_', 'returnOwedToCourier_'].map(n => grab(code, n)).join('\n'), ctx);
const paid = { SettlementTiming: 'cash', SettlementStatus: 'Settled', TotalAmount: 500, DeliveryFee: 100, Status: 'Returned' }, ret = x => ctx.returnOwedToCourier_(Object.assign({}, paid, x));
ok(ret({ CustomerShipPaid: 0 }) === 675 && ret({ CustomerShipPaid: 40 }) === 635 && ret({ CustomerShipPaid: 100 }) === 575, 'full return: merchant owes 675 / 635 / 575 when the customer paid 0 / 40 / 100 shipping');
ok(ret({}) === 675 && ret({ ShippingPayer: 'merchant' }) === 575, 'never asked (failed delivery, old orders) = 0 paid; merchant-paid shipping is not owed again');
const pt = { Status: 'Delivered', PartialReturnState: 'AwaitingHandoff', TotalAmount: 300, DeliveryFee: 100 };
ok(ctx.collectFromCustomer_(Object.assign({ CustomerShipPaid: 40 }, pt)) === 340 && ctx.returnShipDue_(Object.assign({ CustomerShipPaid: 40 }, pt)) === 60 && ctx.returnShipDue_(pt) === 0 && ctx.collectFromCustomer_(pt) === 400, 'partial: collected = kept pieces + what he paid, the rest of the shipping is on the merchant; old partials unchanged');
ok(['', 'abc', -1, 101].every(v => thr(() => ctx.customerShipInput_(paid, v))) && ctx.customerShipInput_(paid, 0).CustomerShipPaid === 0 && !('CustomerShipPaid' in ctx.customerShipInput_({ ShippingPayer: 'merchant' }, 5)), 'empty, text, negative and over-the-fee refused; 0 accepted; not asked when the merchant pays');
