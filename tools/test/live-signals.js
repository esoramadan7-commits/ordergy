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
  courierWorkMode_: u => u.WorkMode, returnTransferRecord_: o => { try { return JSON.parse(o.ReturnTransferJSON) } catch (e) { return null } }, chatPreview_: t => t });
vm.runInContext(fs.readFileSync(path.join(AS, 'Realtime.js'), 'utf8') + '\nrtSigToken_=function(i){return i};rtPatch_=function(p,b){LOG(b)};\n' + ['withLock_', 'updateOrder_', 'ogLiveBust_'].map(n => n === 'ogLiveBust_' ? code.match(/function ogLiveBust_[^\n]+/)[0] : grab(n)).join('\n') + '\nfunction actor(a){OG_ACTOR_=a}', Object.assign(ctx, { LOG: b => log.push({ sig: b }) }));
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
press('at the door', { DoorArrivedAt: 'x' }, ''); press('delivered', { Status: 'Delivered' }, ''); press('partial delivery', { PartialReturnState: 'AwaitingHandoff' }, '', { Status: 'Delivered' });
press('full return', { Status: 'Returned', ReturnReason: 'العميل رفض' }, 'الأوردر مرتجع'); press('delivery failed', { Status: 'Returned', ReturnReason: 'فشل التسليم: مش موجود' }, 'فشل تسليم الأوردر');
press('return handed back', { ReturnHandedOverAt: 'x' }, 'المندوب سلّمك المرتجع', { Status: 'Returned' }); press('left the pickup', { Status: 'New', CourierID: '' }, 'المندوب ساب الأوردر', { Status: 'Assigned' });
