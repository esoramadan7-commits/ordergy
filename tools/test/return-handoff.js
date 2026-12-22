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
