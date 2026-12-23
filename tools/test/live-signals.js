// Node test of the REAL server signal code (Realtime.js + withLock_/updateOrder_/appendStrict_ rules): who is woken, when, and who is not.
const vm = require('vm'), fs = require('fs'), path = require('path');
const AS = process.env.OG_APPS_DIR || path.join(__dirname, '../../apps-script'), code = fs.readFileSync(path.join(AS, 'Code.js'), 'utf8');
const grab = n => { const i = code.indexOf('function ' + n + '('); if (i < 0) throw Error(n); return code.slice(i, code.indexOf('\n}', i) + 2) };
const log = [], db = { Orders: [], Users: [] };
const cache = {}, C = { get: k => cache[k] || null, put: (k, v) => { cache[k] = v }, getAll: ks => Object.fromEntries(ks.filter(k => cache[k]).map(k => [k, cache[k]])), putAll: o => Object.assign(cache, o), removeAll: ks => ks.forEach(k => delete cache[k]) };
const ctx = vm.createContext({ console, APP: { SHEETS: { ORDERS: 'Orders', USERS: 'Users' } }, CacheService: { getScriptCache: () => C },
  LockService: { getScriptLock: () => ({ waitLock() { log.push('lock') }, releaseLock() { log.push('unlock') } }) }, SpreadsheetApp: { flush() { log.push('flush') } },
  PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'x' }) },
  readTable_: n => db[n], getOrder_: id => db.Orders.find(o => o.OrderID === id) || null, bool_: v => v === true || String(v).toLowerCase() === 'true', pushEnabled_: () => true,
  updateRowWhere_: (n, p, c) => { const r = db[n].find(p); if (!r) throw Error('missing'); log.push('write'); Object.assign(r, c) },
  sendPush_: e => { log.push({ push: e.title, to: e.userIDs || e.userID }) }, pushCourierNewTrip_: (o, c) => log.push({ push: 'رحلة جديدة', to: c }), isDue_: () => true, hoursClock_: () => ({ open: true }),
  courierWorkMode_: u => u.WorkMode, returnTransferRecord_: o => { try { return JSON.parse(o.ReturnTransferJSON) } catch (e) { return null } }, chatPreview_: t => t, dispatchLastSeenAt_: () => null });   // no known position: everybody available is alerted (the distance rule itself is in tools/e2e/rules.js)
vm.runInContext(fs.readFileSync(path.join(AS, 'Realtime.js'), 'utf8') + '\nrtSigToken_=function(i){return i};rtPatch_=function(p,b){LOG(b)};\n' + ['ogInnerLock_', 'withLock_', 'updateOrder_', 'ogLiveBust_'].map(n => n === 'ogLiveBust_' ? code.match(/function ogLiveBust_[^\n]+/)[0] : grab(n)).join('\n') + '\nfunction actor(a){OG_ACTOR_=a}', Object.assign(ctx, { LOG: b => log.push({ sig: b }) }));
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1 };
const go = (actor, f) => { log.length = 0; ctx.actor(actor); f(); return { sigs: log.filter(x => x.sig).map(x => x.sig), push: log.filter(x => x.push), log: log.slice() } };
db.Users.push({ UserID: 'C1', Role: 'courier', AccountStatus: 'Active', Available: true, WorkMode: 'daily' }, { UserID: 'C2', Role: 'courier', AccountStatus: 'Active', Available: true, WorkMode: 'daily' }, { UserID: 'CD', Role: 'courier', AccountStatus: 'Active', Available: true, WorkMode: 'daily', IsDemo: true }, { UserID: 'C3', Role: 'courier', AccountStatus: 'Active', Available: false, WorkMode: 'daily' });
let r;
const mk = id => { const o = { OrderID: id, MerchantID: 'M', CourierID: '', Status: 'New' }; db.Orders.push(o); return o };
r = go('M', () => ctx.withLock_(() => ctx.ogOrderChanged_({}, mk('A'))));
ok(r.sigs.length === 1 && r.sigs[0].offers && r.sigs[0].M.s === 1, 'new order wakes the offers node, the maker is marked as self');
ok(r.push.length === 1 && String(r.push[0].to) === 'C1,C2', 'new-trip push: available real couriers only (no demo, no off-duty)');
ok(r.log.indexOf('unlock') < r.log.findIndex(x => x.sig) && r.log.indexOf('flush') < r.log.findIndex(x => x.sig), 'signal goes out after unlock + flush');
r = go('M', () => ctx.withLock_(() => ctx.ogOrderChanged_({}, mk('B'))));
ok(r.push.length === 0, 'second new order inside a minute: no repeated push'); mk('B2');
r = go('C1', () => ctx.withLock_(() => ['A', 'B'].forEach(id => ctx.updateOrder_(id, { Status: 'Assigned', CourierID: 'C1' }))));
ok(r.sigs.length === 1 && r.sigs[0].C1.s === 1 && r.sigs[0].M.s === 0 && r.sigs[0].offers, 'accepting two orders = one signal after both writes');
ok(r.push.length === 0, 'the accepting courier gets no push about it');
const hashSrc = code.slice(code.indexOf('function ogPollHash253_('), code.indexOf('\n}', code.indexOf('function ogPollHash253_(')) + 2);
ctx.Utilities = { DigestAlgorithm: {}, Charset: {}, computeDigest: (a, t) => [...require('crypto').createHash('sha256').update(t).digest()] }; vm.runInContext(hashSrc, ctx);
r = go('C1', () => ctx.withLock_(() => ctx.updateOrder_('A', { Status: 'PickedUp' })));
ok(!r.sigs[0].offers, 'a pickup does not wake every courier');
r = go('M', () => ctx.withLock_(() => ctx.updateOrder_('B', { Status: 'Cancelled' })));
ok(r.sigs[0].C1.s === 0 && r.push.length === 1 && r.push[0].to === 'C1', 'merchant cancel: signal + push to the courier');
r = go('M', () => ctx.withLock_(() => ctx.updateOrder_('A', { CourierID: 'C2', Status: 'Assigned' })));
ok(r.sigs[0].C1 && r.sigs[0].C2 && r.push.map(x => x.to).sort().join() === 'C1,C2', 'courier swap: old and new courier both told, once each');
r = go('', () => ctx.ogChatAdded_({ OrderID: 'A', SenderRole: 'customer', SenderID: 'CUSTOMER:A', Body: 'hi' }));
ok(r.sigs[0].C2 && !r.sigs[0].M && r.push[0].to === 'C2', 'customer message wakes and pushes the courier only');
r = go('', () => ctx.ogChatAdded_({ OrderID: 'A', SenderRole: 'customer', SenderID: 'CUSTOMER:A:OWNER', Body: 'hi' }));
ok(r.sigs[0].M && !r.sigs[0].C2 && !r.push.length, 'customer message to the owner does not reach the courier');
r = go('C1', () => { try { ctx.withLock_(() => { throw Error('x') }) } catch (e) {} });
ok(!r.sigs.length && !r.push.length, 'a failed write sends nothing');

// Every courier press: the owner is signalled, his screen check sees a change, and his phone gets the right push.
const press = (name, ch, want, base) => { const o = Object.assign({ OrderID: 'P', MerchantID: 'M', CourierID: 'C1', Status: 'PickedUp', TotalAmount: 100, SettlementTiming: 'delivery', PickupArrivedAt: '', DoorArrivedAt: '' }, base); db.Orders = [o];
  const h0 = ctx.ogPollHash253_([o]), r = go('C1', () => ctx.withLock_(() => ctx.updateOrder_('P', ch))), t = r.push.filter(x => String(x.to) === 'M').map(x => x.push).join();
  ok(r.sigs.length === 1 && r.sigs[0].M && r.sigs[0].M.s === 0 && ctx.ogPollHash253_([o]) !== h0 && t === want, 'courier press -> owner: ' + name + ' | ' + (t || 'push sent by its own action')) };
press('accept', { Status: 'Assigned', CourierID: 'C1' }, '', { Status: 'New', CourierID: '' }); press('arrived at pickup', { PickupArrivedAt: 'x' }, '', { Status: 'Assigned' });
press('settlement choice', { SettlementTiming: 'advance', SettlementStatus: 'AwaitingProof' }, '', { Status: 'Assigned', SettlementTiming: '' }); press('proof sent', { SettlementStatus: 'AwaitingMerchant', SettlementSubmittedAt: 'x' }, 'المندوب بعت إثبات التحويل');
press('picked up', { Status: 'PickedUp' }, 'المندوب استلم الأوردر', { Status: 'Assigned' }); press('picked up, cash', { Status: 'PickedUp' }, '', { Status: 'Assigned', SettlementTiming: 'cash' });
press('at the door', { DoorArrivedAt: 'x' }, ''); press('delivered', { Status: 'Delivered' }, ''); press('partial delivery', { PartialReturnState: 'AwaitingHandoff' }, 'تسليم جزئي', { Status: 'Delivered' });
press('full return', { Status: 'Returned', ReturnReason: 'العميل رفض' }, 'الأوردر مرتجع'); press('delivery failed', { Status: 'Returned', ReturnReason: 'فشل التسليم: مش موجود' }, 'فشل تسليم الأوردر');
press('return handed back', { ReturnHandedOverAt: 'x' }, 'المندوب سلّمك المرتجع', { Status: 'Returned' }); press('left the pickup', { Status: 'New', CourierID: '' }, 'المندوب ساب الأوردر', { Status: 'Assigned' });

// «ابدأ الملاحة» (real courierNavStarted) and the 10-minute wait fine that also counts when the order is picked up late.
const M = Math.round; let role = 'C1'; Object.assign(ctx, { authRequireSession_: () => ({ UserID: role }), authNow_: () => new Date().toISOString(), ogEnsureOrderCols_: () => {}, pickupWaitKey_: o => o.MerchantID + '|' + o.PickupAddress, round2_: x => M(x * 100) / 100, num_: x => Number(x) || 0,
  balanceMove_: (u, t, a, o, tr, ref) => { db.Ledger.push({ UserID: u, Type: t, Amount: a, OrderID: o, Reference: ref }); if (t === 'FINE') db.bal -= a }, appendStrict_: (n, r) => db[n].push(r), newID_: p => p + Math.random(), authFindUserByID_: () => ({ Balance: db.bal }), ogFinesTotal_: () => db.Fines.filter(f => f.Status === 'Active').reduce((t, f) => t + f.Amount, 0) });
Object.assign(ctx.APP.SHEETS, { FINES: 'Fines', LEDGER: 'Ledger' }); ctx.APP.WAIT = { LEAVE_MINUTES: 10 }; ctx.APP.FINE = { MERCHANT_WAIT: 20, MERCHANT_WAIT_COURIER_SHARE: 15, MERCHANT_BLOCK_AT: 40, UNPAID_CAP: 40, CAP_MODE: 'TRIM' };
vm.runInContext(['courierNavStarted', 'createFine_', 'pickupWaitFine_', 'pickupLateFine_'].map(grab).join('\n'), ctx);
const O = (id, ch) => Object.assign({ OrderID: id, MerchantID: 'M', CourierID: 'C1', TripID: 'T', Status: 'Assigned', PickupAddress: 'x' }, ch);
db.Orders = [O('N1'), O('N2'), O('N3', { PickupAddress: 'y' })];
r = go('C1', () => ctx.courierNavStarted({ orderID: 'N1', leg: 'pickup' }));
ok(r.sigs.length === 1 && r.sigs[0].M.s === 0 && db.Orders[0].NavPickupAt && db.Orders[1].NavPickupAt && !db.Orders[2].NavPickupAt && r.push.length === 1 && r.push[0].push === 'المندوب في الطريق ليك', 'start navigation: every order of that stop, one signal, one push');
r = go('C1', () => ctx.courierNavStarted({ orderID: 'N1', leg: 'pickup' })); ok(!r.sigs.length && !r.push.length, 'start navigation again: nothing repeated');
let threw = 0; role = 'C2'; try { ctx.courierNavStarted({ orderID: 'N1', leg: 'pickup' }) } catch (e) { threw = 1 } ok(threw, 'another courier cannot start it'); role = 'C1';
const late = (min, bal, more) => { db.Fines = []; db.Ledger = []; db.bal = bal; const o = O('W', { PickupArrivedAt: new Date(Date.now() - min * 6e4).toISOString() }); db.Orders = [o].concat(more || []); let v; const g = go('C1', () => ctx.withLock_(() => { v = ctx.pickupLateFine_(o, { UserID: 'C1' }); ctx.pickupLateFine_(o, { UserID: 'C1' }) })); return { v, g, paid: db.Fines.filter(f => f.Status === 'Paid').reduce((t, f) => t + f.Amount, 0), due: ctx.ogFinesTotal_(), share: db.Ledger.filter(l => l.Type === 'TOPUP').reduce((t, l) => t + l.Amount, 0) } };
let w = late(9, 100); ok(!w.v && !db.Fines.length, 'picked up after 9 minutes: no fine');
w = late(11, 100); ok(w.paid === 20 && !w.due && w.share === 15 && w.g.push.length === 1, 'picked up after 11 minutes: 20 from the wallet, once, 15 to the courier, one push');
w = late(11, 0); ok(!w.paid && w.due === 20, 'no balance: 20 stays as a debt');
w = late(11, 5); ok(w.paid === 5 && w.due === 15, 'part balance: 5 taken, 15 owed');
w = late(11, 0, [O('W2', { Status: 'PickedUp', PickedUpAt: new Date().toISOString() })]); ok(!w.v, 'a second order at the same stop is not fined again');
