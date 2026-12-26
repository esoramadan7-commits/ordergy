// The cash sound plays once for every money move, sent or received, and never for old or unrelated events.
const vm = require('vm'), fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(process.env.OG_APPS_DIR || path.join(__dirname, '../../apps-script'), 'Assets.html'), 'utf8');
const js = html.match(/<script id="ogCashSnd">([\s\S]*?)<\/script>/)[1]; let n = 0, t = 1e12, bad = 0; const ls = {};
const D = class extends Date { static now() { return t } }; const w = { currentToken: 'a', OGSND_M: { play: k => { k === 'cash' && n++ } } };
vm.runInNewContext(js, { window: w, Date: D, localStorage: { getItem: k => ls[k] || null, setItem: (k, v) => { ls[k] = v } }, JSON, Number, String });
const go = (want, msg, name, r) => { t += 1e4; n = 0; w.ogCashScan_(name, r); const ok = n === want; console.log((ok ? '✅ ' : '❌ ') + msg); if (!ok) bad = 1 };
const at = () => new Date(t).toISOString(), M = (s, a) => ({ orders: [{ OrderID: 'A', TotalAmount: a === undefined ? 750 : a, SettlementStatus: s }] });
go(0, 'first load: silent', 'merchantGetDashboard', M('AwaitingProof')); go(1, 'merchant: transfer arrived', 'merchantPollCheck', M('AwaitingMerchant')); go(0, 'same state again: silent', 'merchantPollCheck', M('AwaitingMerchant'));
go(1, 'merchant confirms the money', 'merchantConfirmSettlement', { success: true }); go(0, 'cash answer "no": silent', 'merchantCashAnswer', { success: true, settled: false }); go(1, 'cash answer "yes"', 'merchantCashAnswer', { success: true, settled: true });
const e = { events: [{ eventId: 'x', stage: 'wallet_moved', occurredAt: at() }, { eventId: 'z', stage: 'accepted', occurredAt: at() }] }; go(1, 'wallet move', 'senderNotificationsList', e); go(0, 'same wallet move: once', 'senderNotificationsList', e);
go(0, 'old wallet move: silent', 'senderNotificationsList', { events: [{ eventId: 'y', stage: 'wallet_moved', occurredAt: new Date(t - 9e5).toISOString() }] });
go(1, 'recharge completed', 'courierRechargeStatus', { success: true, status: 'Completed', displayNo: '5' }); go(0, 'recharge pending: silent', 'courierRechargeStatus', { success: true, status: 'Pending', displayNo: '6' });
const T = (s, c, nf) => ({ success: true, trips: [{ orders: [{ OrderID: 'B', TotalAmount: 750, SettlementStatus: s }] }], transfers: [{ id: 'q', cashReceived: c }], notifs: nf || [] });
go(0, 'courier first load: silent', 'courierGetTrips', T('AwaitingMerchant', false)); go(1, 'courier: merchant got the money', 'courierGetTrips', T('Settled', false)); go(1, 'courier: cash of a moved order received', 'courierGetTrips', T('Settled', true));
go(1, 'courier: wallet move', 'courierGetTrips', T('Settled', true, [{ notifID: '1', kind: 'wallet_moved', createdAt: at() }])); go(1, 'courier sends the transfer', 'courierSubmitSettlementProof', { success: true }); go(0, 'failed send: silent', 'courierSubmitSettlementProof', { success: false });
go(0, 'zero amount: silent', 'merchantPollCheck', M('Settled', 0));
process.exit(bad);
