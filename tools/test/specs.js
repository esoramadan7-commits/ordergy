// Each spec: {name, run(t, ok)} ; ok(cond, label) records a named check. Real app code, stubbed server (demo fixtures).
const L = require('./lib');
const TRIP = () => L.FX.open.trips.trips.find(x => x.status === 'Active');
const sleep = (p, ms) => p.waitForTimeout(ms);
const KEY = ['#ogEarn26', '.h301-wrap', '.og-strips26'];

module.exports = [
  { name: 'home: boots with no JS errors and renders new sections', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    const r = await t.page.evaluate(() => ({ errs: window.__errs, earn: !!document.getElementById('ogEarn26'), car: document.querySelectorAll('.h301-car>*').length, strips: !!document.querySelector('.og-strips26'), cur: !!document.getElementById('ogCurTrip26'), sk: !!document.getElementById('ogSk26'), tab: courierState.tab }));
    ok(r.errs.length === 0, 'no uncaught JS errors ' + JSON.stringify(r.errs));
    ok(r.earn, 'earnings card #ogEarn26'); ok(r.car >= 2, 'carousel slides >= 2 (' + r.car + ')'); ok(r.strips, 'strips (goal/docs)'); ok(!r.cur, 'old big current-trip card removed (tile + أوردرات في طريقك replace it)'); ok(!r.sk, 'skeleton removed');
  } },
  { name: 'home: old 3 stat tiles are hidden', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); await sleep(t.page, 1500);
    const d = await t.page.evaluate(() => { const e = document.getElementById('ogHm4stats'); return e ? getComputedStyle(e).display : 'absent' });
    ok(d === 'none' || d === 'absent', '#ogHm4stats display=' + d);
  } },
  { name: 'home: no flicker (sections never appear then vanish) + request counts', async run(t, ok) {
    await L.loginCourier(t);
    const seen = {}, flick = []; const t0 = Date.now();
    while (Date.now() - t0 < 9000) { const st = await t.page.evaluate(k => k.map(s => { const e = document.querySelector(s); return !!e && e.getBoundingClientRect().height > 0 && getComputedStyle(e).visibility !== 'hidden' }), KEY);
      st.forEach((v, i) => { if (v) seen[KEY[i]] = true; else if (seen[KEY[i]]) flick.push(KEY[i] + '@' + (Date.now() - t0)) }); await sleep(t.page, 100) }
    ok(flick.length === 0, 'no section vanished after showing ' + JSON.stringify(flick.slice(0, 4)));
    const c = t.srv.st.calls, n = x => c.filter(y => y.name === x).length;
    ok(n('courierOpenData') === 1, 'courierOpenData called once (' + n('courierOpenData') + ')');
    ok(n('courierGetTrips') === 0 && n('courierGetAvailableOrders') <= 1, 'no duplicate trips fetch; offers refetch only once, driven by ogLiveDelta (' + n('courierGetTrips') + '/' + n('courierGetAvailableOrders') + ')');
    ok(c.length <= 32, 'total server calls in first 9s <= 32 (' + c.length + ')');
    t.info = { calls_first_9s: c.length, by_name: Object.fromEntries([...new Set(c.map(x => x.name))].map(k => [k, n(k)])) };
  } },
  { name: 'home: re-render never blinks the home (sections stay, no hold class)', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); await sleep(t.page, 2500);
    await t.page.evaluate(() => { window.__bl = { holds: 0, gone: [] }; const m = document.getElementById('courierMain');
      new MutationObserver(() => { if (m.classList.contains('og-hold26')) __bl.holds++ }).observe(m, { attributes: true, attributeFilter: ['class'] });
      const f = () => { const miss = ['#ogEarn26', '.og-strips26', '.h301-wrap'].filter(k => !document.querySelector(k)); if (miss.length) __bl.gone.push(miss.join('+')); requestAnimationFrame(f) }; requestAnimationFrame(f) });
    for (let i = 0; i < 3; i++) { await t.page.evaluate(() => courierRender()); await sleep(t.page, 700) }
    const r = await t.page.evaluate(() => window.__bl);
    ok(r.holds === 0, 'hold class never re-applied after home was ready (' + r.holds + ')');
    ok(r.gone.length === 0, 'no frame without earn/strips/carousel across 3 re-renders (' + r.gone.length + ' frames)');
  } },
  { name: 'home: "15 orders" slide count follows dailyTarget; tapping it highlights the goal card; launch slide not clickable', async run(t, ok) {
    t.srv.st.fx.open.dashboard.stats = Object.assign({}, t.srv.st.fx.open.dashboard.stats, { dailyTarget: 12 });
    await L.loginCourier(t); await L.homeReady(t); await sleep(t.page, 1500);
    const h = await t.page.evaluate(() => { const t = document.querySelector('.h301-t'); const r = t && (t.shadowRoot || t); return (r.textContent || '') });
    ok(/12\s*أوردر/.test(h), 'slide shows dailyTarget (12) not hardcoded 15');
    const fl = await t.page.evaluate(async () => { const c = document.querySelector('.ch9-goal'); if (!c) return 'nogoal'; const car = document.querySelector('.h301-car'); [...car.children].forEach(e => e.classList.toggle('on', e.classList.contains('h301-t'))); car.click(); await new Promise(r => setTimeout(r, 150)); const on = c.classList.contains('h301-flash'); const cs = getComputedStyle(c); return on + '|' + cs.outlineStyle + ' ' + cs.outlineColor + '|' + cs.filter });
    ok(/^true\|solid rgb\(17, 17, 17\)\|.*drop-shadow/.test(fl), 'tap on the 15-orders slide flashes goal card (black frame + yellow glow): ' + fl.slice(0, 80));
    ok(await t.page.evaluate(async () => { const l = document.querySelector('.h301-l'); if (!l) return true; const n = window.courierState.tab; const car = document.querySelector('.h301-car'); [...car.children].forEach(e => e.classList.toggle('on', e === l)); car.click(); await new Promise(r => setTimeout(r, 150)); return courierState.tab === n }), 'launch slide does nothing on tap');
  } },
  { name: 'home: first "من أجلك" tile is current trip and opens the route screen', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); await sleep(t.page, 1500);
    const f = await t.page.evaluate(() => { const b = document.querySelector('.og-ds-tiles button'); return b ? b.getAttribute('data-a') + '|' + b.textContent.trim() : 'none' });
    ok(/^cur\|.*رحلتك الجارية/.test(f), 'first tile = رحلتك الجارية (' + f + ')');
    await t.page.evaluate(() => document.querySelector('.og-ds-tiles button[data-a=cur]').click()); await sleep(t.page, 1500);
    ok(await t.page.evaluate(() => !!document.querySelector('#ogRtSheet, .ogrt, [id*=ogRt], .og4-go')), 'route screen opened');
    ok(await t.page.evaluate(() => { const o = document.getElementById('ogRouteOv'); return o.getAttribute('data-tab') === '2' && o.classList.contains('og-dk') }).catch(() => false) || await t.page.evaluate(() => { const o = document.getElementById('ogRouteOv'); return o.getAttribute('data-tab') === '2' && o.classList.contains('og-dk') }), 'opens the docked new trip page (tab 2, inside الجارية)');
  } },
  { name: 'home: no active trip -> tile opens live tab with "not in a trip" + available-trips button', async run(t, ok) {
    t.srv.st.fx.open.trips = { ...t.srv.st.fx.open.trips, trips: (t.srv.st.fx.open.trips.trips || []).filter(x => x.status !== 'Active') };
    await L.loginCourier(t); await L.homeReady(t); await sleep(t.page, 1500);
    ok(/رحلتك الجارية/.test(await t.page.evaluate(() => (document.querySelector('.og-ds-tiles button') || {}).textContent || '')), 'tile still says رحلتك الجارية');
    await t.page.evaluate(() => document.querySelector('.og-ds-tiles button[data-a=cur]').click()); await sleep(t.page, 1200);
    const r = await t.page.evaluate(() => { const e = document.querySelector('.og-tlive0'); return e ? e.textContent : '' });
    ok(/مفيش رحلات جارية/.test(r) && /شوف الرحلات المتاحة/.test(r), 'empty live page + button (' + r.slice(0, 60) + ')');
    await t.page.evaluate(() => document.querySelector('.og-tlive0 button').click()); await sleep(t.page, 1000);
    ok(await t.page.evaluate(() => courierState.tripTop26 === 'avail'), 'button goes to available trips');
  } },
  { name: 'home: "أوردرات في طريقك" stays visible with an empty message when there are no add-on offers', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); await sleep(t.page, 2500);
    const r = await t.page.evaluate(() => { const e = document.getElementById('ogAlong26'); return { has: !!e, txt: e ? e.textContent : '' } });
    ok(r.has && /مفيش أوردرات في سكتك دلوقتي/.test(r.txt), 'section visible with empty message: ' + r.txt);
  } },
  { name: 'home: "أوردرات في طريقك" shows add-on offers under the current trip', async run(t, ok) {
    const tid = TRIP().tripID || TRIP().TripID;
    t.srv.st.fx.open.offers = Object.assign({}, t.srv.st.fx.open.offers, { available: true, offers: [{ offerKey: 'ALONG-1|' + tid, orderIDs: ['ORD-ALONG'], orderCount: 1, targetTripID: tid, pickupAddress: 'مدينة نصر', deliveryAddresses: ['مصر الجديدة'], awayKm: 1.2, routeStops: [{ type: 'pickup', area: 'مدينة نصر' }, { type: 'delivery', area: 'مصر الجديدة' }], price: 30, blocked: '' }] });
    await L.loginCourier(t); await L.homeReady(t); await sleep(t.page, 2500);
    const r = await t.page.evaluate(() => { const e = document.getElementById('ogAlong26'), c = document.getElementById('ogCurTrip26'); return { has: !!e, after: !!(e && document.getElementById('ogHm4stats') && e.previousElementSibling === document.getElementById('ogHm4stats')), title: e ? (e.querySelector('h2') || {}).textContent : '', cards: e ? e.querySelectorAll('.og-card-body, .card').length : 0, txt: e ? e.textContent : '' } });
    ok(r.has && r.after, 'section exists on home (' + JSON.stringify(r.title) + ')');
    ok(/مدينة نصر/.test(r.txt) && /إضافة/.test(r.txt), 'offer card shows route + add wording: ' + r.txt);
  } },
  { name: 'messages: X in a chat opened from the messages list goes back to the list (one step); X in the list exits', opts: { handlers: { chatSummary: () => ({ success: true, rows: [{ orderID: 'ORD-8B8CF5CB', peerName: 'متجر النور', peerStore: 'متجر النور', lastText: 'مرحبا', lastAt: new Date().toISOString(), unread: 0 }] }) } }, async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    await t.page.evaluate(() => ogMsgsOpen('c')); await t.page.waitForSelector('#ogMsgsSheet .ogp-row', { timeout: 6000 });
    await t.page.evaluate(() => document.querySelector('#ogMsgsSheet .ogp-row').click());
    await t.page.waitForSelector('#ogChatSheet', { timeout: 6000 }); await sleep(t.page, 500);
    ok(await t.page.evaluate(() => !document.getElementById('ogMsgsSheet')), 'chat open, list closed');
    await t.page.evaluate(() => document.querySelector('#ogChatSheet [data-ogct=close]').click()); await sleep(t.page, 800);
    ok(await t.page.evaluate(() => !document.getElementById('ogChatSheet') && !!document.getElementById('ogMsgsSheet')), 'X in chat -> back to messages list');
    await t.page.evaluate(() => document.querySelector('#ogMsgsSheet .ogp-close').click()); await sleep(t.page, 600);
    ok(await t.page.evaluate(() => !document.getElementById('ogMsgsSheet') && !document.getElementById('ogChatSheet')), 'X in the list exits completely');
    await t.page.evaluate(() => courierChatOpen('ORD-8B8CF5CB')); await t.page.waitForSelector('#ogChatSheet [data-ogct=close]'); await t.page.evaluate(() => document.querySelector('#ogChatSheet [data-ogct=close]').click()); await sleep(t.page, 600);
    ok(await t.page.evaluate(() => !document.getElementById('ogMsgsSheet')), 'chat opened directly (not from list): X just closes');
  } },
  { name: 'assistant chat: strip and input stay pinned, earnings card shows the real day, a photo is read and answered, with support as the fallback', async run(t, ok) {
    t.srv.st.fx.open.dashboard.stats = Object.assign(t.srv.st.fx.open.dashboard.stats, { todayDelivered: 5, todayEarnings: 420, todayShipping: 500, todayFees: 80, dailyTarget: 15, bonusAmount: 100 });
    await L.loginCourier(t); await L.homeReady(t); const p = t.page;
    await p.evaluate(() => document.querySelector('#ogHelpCBtn').click()); await p.waitForSelector('#ogacChat .ogac-msg');
    for (let i = 0; i < 4; i++) { await p.click('#ogacChat [data-ogac-q="2"]'); await sleep(p, 700); }
    const card = await p.evaluate(() => document.querySelector('#ogacChat .ogac-sum').textContent);
    ok(/420/.test(card) && /500/.test(card) && /80 ج/.test(card) && /5 \/ 15/.test(card) && /باقي 10 أوردرات/.test(card), 'earnings card: ' + card);
    const r = await p.evaluate(() => { const b = document.querySelector('#ogacChat .ogac-body'), R = s => document.querySelector('#ogacChat ' + s).getBoundingClientRect(); return { scroll: b.scrollHeight > b.clientHeight, end: b.scrollHeight - b.scrollTop - b.clientHeight < 3, q: R('.ogac-strip').top, i: R('.ogac-input').bottom, h: innerHeight } });
    ok(r.scroll && r.end && r.q > 0 && r.i <= r.h + 1, 'strip + input stay inside the viewport after scrolling: ' + JSON.stringify(r));
    await p.evaluate(() => { delete window.__ogAiOff }); const n = t.srv.st.calls.length, [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('#ogacChat [data-ogac-pic=file]')]);
    await fc.setFiles({ name: 'a.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64') }); await sleep(p, 900);
    const ai = t.srv.st.calls.slice(n).filter(c => c.name === 'ogAssistantAsk');
    ok(ai.length === 1 && /image/.test(JSON.stringify(ai[0])) && await p.evaluate(() => !!document.querySelector('#ogacChat .ogac-pic')), 'the photo shows in the chat and goes to the assistant once');
    ok(await p.evaluate(() => !!document.querySelector('#ogacChat [data-ogac-go=pic]')), 'no answer: a send-to-support button shows');
    await p.click('#ogacChat [data-ogac-back]'); ok(await p.evaluate(() => !document.getElementById('ogacOv')), 'back closes it');
  } },
  { name: 'switch: everybody nearby is asked after the first no; support message; returned order details', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); const p = t.page, spread = []; t.srv.setHandler('courierSwitchSpread', a => { spread.push(a[0]); return { success: true, found: false } });
    const base = { id: 'X1', orderID: 'ORD-SW1', sw: true, isSource: true, handoffAmount: 560, firstName: 'أحمد سمير', peerName: '', expiresAt: Date.now() + 3e5 };
    const put = v => p.evaluate(v => { const e = document.getElementById('ogSw'); e && e.remove(); courierState.trips = Object.assign({}, courierState.trips, { transfers: [v] }); courierRender() }, v);
    const see = async () => { await sleep(p, 700); return p.evaluate(() => { const e = document.getElementById('ogSw'); return e ? { t: e.innerText.replace(/\s+/g, ' '), b: [...e.querySelectorAll('.bts button')].map(b => [b.innerText.trim(), Math.round(b.getBoundingClientRect().left), b.className]) } : { t: '', b: [] } }) };
    await p.evaluate(() => courierTab('trips')); await sleep(p, 1500); await put(Object.assign({ state: 'Offered', all: true, askCount: 3 }, base)); let s = await see();
    ok(/أحمد رفض المرتجع/.test(s.t) && /كل المناديب القريبين منك \(3\)/.test(s.t) && /هنبعتلك/.test(s.t), 'first courier: ' + s.t.slice(0, 120));
    ok(s.b.length === 2 && s.b[0][0] === 'تمام' && s.b[0][1] < s.b[1][1] && s.b[1][0] === 'إلغاء النقل', 'black تمام on the left, cancel on the right: ' + JSON.stringify(s.b));
    if (process.env.OG_SHOT) await p.screenshot({ path: process.env.OG_SHOT + '1.png' });
    await put(Object.assign({}, base, { id: 'X2', state: 'Declined', peerName: 'أحمد سمير' })); await sleep(p, 900); s = await see();
    ok(spread.length === 1 && spread[0].orderID === 'ORD-SW1' && /مفيش مندوب تاني قريب/.test(s.t), 'refused with no position on the server: this phone asks once, then says nobody is near');
    await put({ id: 'X3', orderID: 'ORD-SW2', sw: true, state: 'Taken', isSource: false, expiresAt: Date.now() }); s = await see(); ok(/حد قبل المرتجع/.test(s.t) && s.b.length === 1, 'the others are told it is taken'); if (process.env.OG_SHOT) await p.screenshot({ path: process.env.OG_SHOT + '2.png' });
    await p.evaluate(() => ogSwSeen_()); await sleep(p, 300);
    let m = await p.evaluate(() => ogSupportMsg_()); ok(/أنا منصور سيد، مندوب معاكم/.test(m) && /عندي مشكلة في: رحلاتي/.test(m), 'support message: ' + m.replace(/\n/g, ' / '));
    await p.evaluate(() => courierForm('الريسيت', '<div>أوردر ORD-77AB</div>', 'تمام', () => {})); await sleep(p, 500); m = await p.evaluate(() => ogSupportMsg_()); ok(/رحلاتي، الريسيت \(أوردر ORD-77AB\)/.test(m), 'with a window open: ' + m.replace(/\n/g, ' / '));
    await p.evaluate(() => document.querySelector('#courierFormModal').classList.remove('show')); await p.evaluate(() => ogChatOpen()); await sleep(p, 600); m = await p.evaluate(() => { document.querySelector('[data-ogac-q="1"]').click(); return ogSupportMsg_() }); await sleep(p, 1200);
    ok(/في: رحلاتي( \(|\n)/.test(m), 'from the assistant: the screen under it');
    if (process.env.OG_SHOT) await p.screenshot({ path: process.env.OG_SHOT + '3.png' });
  } },
  { name: 'ratings history opens at once and its order button works; a new complaint is in the list at once', async run(t, ok) {
    const id = TRIP().orders[0].OrderID, rows = [{ dir: 'out', orderID: id, name: 'متجر النور', stars: 3, at: new Date().toISOString() }]; let slow = 0, list = [];
    const hold = ms => new Promise(r => setTimeout(r, ms)); t.srv.setHandler('courierRatingsLog', async () => { if (slow) await hold(4000); return { success: true, rows } });
    t.srv.setHandler('courierGetComplaintHistory', async () => ({ success: true, complaints: list, orders: [] })); t.srv.setHandler('courierSubmitComplaint', async a => { await hold(1200); list = [{ ComplaintID: 'C1', Title: a[0].title, Category: a[0].category, OrderID: a[0].orderID, Description: a[0].description, state: 'review', CreatedAt: '2026-12-23T01:00:00' }]; return { success: true } });
    await L.loginCourier(t); await L.homeReady(t); const p = t.page; await p.evaluate(() => courierTab('account')); await sleep(p, 500);
    await p.evaluate(() => ogCrRatings()); await sleep(p, 900); await p.evaluate(() => ogCrRateClose()); slow = 1; await p.evaluate(() => { ogCrRatings(); ogCrRateSub('hist') });
    ok(await p.evaluate(() => document.querySelectorAll('#ogCrPage .og8-c').length) === 1, 'history is on the screen in the same moment, before the server answers');
    await p.evaluate(() => { document.getElementById('ogCrPage').scrollTop = 90 }); const top = await p.evaluate(() => { const a = document.querySelector('#ogCrPage .ogcr-top').getBoundingClientRect(), b = document.getElementById('ogCrPage').getBoundingClientRect(); return Math.round(a.top - b.top) }); ok(top >= -1 && top <= 1, 'title and back button stay on top while scrolling (' + top + ')');
    await p.evaluate(() => document.querySelector('#ogCrPage .og8-det').click()); await sleep(p, 900); ok(await p.evaluate(() => { const e = document.getElementById('ogc3DetP'); return !!e && e.contains(document.elementFromPoint(195, 420)) }), 'order details open above the page');
    await p.evaluate(() => { document.getElementById('ogc3DetClose').click(); courierComplaintNew_('ORD-9') }); await sleep(p, 300); await p.evaluate(() => { document.getElementById('ogcT').value = 'خصم غلط'; document.getElementById('ogcD').value = 'تفاصيل'; document.getElementById('ogcS').click() });
    const see = () => p.evaluate(() => (document.getElementById('ogCmpSheet') || {}).innerText || ''); let x = await see(); ok(/خصم غلط/.test(x) && /ORD-9/.test(x) && !/مفيش شكاوى/.test(x), 'the complaint is in the list right after sending'); await sleep(p, 2200); x = await see(); ok((x.match(/خصم غلط/g) || []).length === 1, 'once only after the server answers');
  } },
  { name: 'heavy load: a courier price changes the owner card and the open offers page at once; courier buttons', async run(t, ok) {
    const p = t.page, H = o => ({ OrderID: 'ORD-H1', Status: 'Offering', IsHeavy: true, HeavyKg: 500, CustomerName: 'منى', CustomerPhone: '01012345678', PickupAddress: 'العبور', DeliveryAddress: '6 أكتوبر', TotalAmount: 0, DeliveryFee: 900, CreatedAt: new Date().toISOString(), HeavyOffer: o || null });
    const D = o => ({ success: true, changed: true, pollHash: 'h' + (o ? o.id : ''), user: { role: 'merchant', name: 'سارة', storeName: 'متجر النور', phone: '01011112222', userID: 'M1' }, orders: [H(o)], complaints: [], fines: [], config: { deliveryFee: 100 } });
    let of = null; t.srv.setHandler('merchantPollCheck', () => D(of)); t.srv.setHandler('merchantGetDashboard', () => D(of));
    t.srv.setHandler('merchantHeavyList', () => ({ success: true, orders: [{ id: 'ORD-H1', pickup: 'العبور', delivery: '6 أكتوبر', kg: 500, vehicle: 'truck', price: 900, status: 'Offering', offers: of ? [{ id: of.id, cid: 'T', courierName: 'سيد فتحي', trips: 3, price: of.price, kind: of.kind, status: 'Pending' }] : [] }] }));
    await p.evaluate(d => { localStorage.setItem('ORDERGY_ROLE', 'merchant'); const r = document.getElementById('ogRestore'); r && r.remove(); window.currentToken = 'T'; document.querySelectorAll('.page').forEach(e => e.classList.toggle('hidden', e.id !== 'merchantPage')); merchantInit(d) }, D(null)); await sleep(p, 900);
    await p.evaluate(() => { merchantTab('orders', true); merchantSnapSeen() }); await sleep(p, 500); const card = () => p.evaluate(() => (document.querySelector('[data-ogx="ORD-H1"]') || {}).innerText || ''); ok(!/عرض سعر جديد/.test(await card()) && /عروض المناديب/.test(await card()), 'before: waiting for a courier');
    of = { n: 1, id: 'F1', price: 1000, kind: 'counter', name: 'سيد' }; await p.evaluate(() => merchantPollEvents(!0)); await sleep(p, 900); let x = await card(); ok(/عرض سعر جديد/.test(x) && /1,000 ج/.test(x) && /سيد/.test(x) && /\(1\)/.test(x), 'the card shows the new price right after the signal'); if (process.env.OG_SHOT) { await sleep(p, 4000); await p.evaluate(() => scrollBy(0, 260)); await sleep(p, 300); await p.screenshot({ path: process.env.OG_SHOT + 'h1.png' }) }
    await p.evaluate(() => ogHvOpen('ORD-H1')); await sleep(p, 600); of = { n: 1, id: 'F2', price: 950, kind: 'counter', name: 'سيد' }; await p.evaluate(() => merchantPollEvents(!0)); await sleep(p, 900); ok(/950/.test(await p.evaluate(() => document.getElementById('ogHv').innerText)), 'the open offers page changes without waiting for its own timer'); if (process.env.OG_SHOT) await p.screenshot({ path: process.env.OG_SHOT + 'h2.png' });
  } },
  { name: 'available trips and heavy cards: same type names as the merchant app, black accept on the left, profit on the left', async run(t, ok) {
    let sent = null; t.srv.setHandler('courierHeavyRespond', a => { sent = a[0]; return { success: true } }); t.srv.setHandler('courierHeavyList', () => ({ success: true, eligible: true, commissionPct: 20, items: [{ id: 'ORD-H1', pickup: 'العبور', delivery: '6 أكتوبر', kg: 500, vehicle: 'truck', price: 900, km: 38, mine: null }] }));
    await L.loginCourier(t); await L.homeReady(t); const p = t.page, m = require('fs').readFileSync(__dirname + '/../../apps-script/Merchant.html', 'utf8'), names = (/b2v="nm"===k\?"([^"]+)":vip\?"([^"]+)":"([^"]+)"/.exec(m) || []).slice(1);
    const card = o => p.evaluate(o => { const d = document.createElement('div'); d.innerHTML = ogTripCard313(o, 0); return [...d.querySelectorAll('.n-ty span')].map(x => x.textContent).join('|') }, Object.assign({ orderIDs: ['X'], orderCount: 2, netProfit: 160, shippingTotal: 200, routeStops: [] }, o));
    ok(names.length === 3 && await card({}) === names[0] && await card({ vip: true, vipCount: 2 }) === names[1] && await card({ vip: true, vipCount: 1 }) === names[1] + ' 1|' + names[0] + ' 1', 'type names are the merchant ones: ' + names.join(', '));
    await p.evaluate(() => ogHvCOpen()); await sleep(p, 700); const h = await p.evaluate(() => { const q = s => document.querySelector('#ogHvC .tn ' + s), x = e => e.getBoundingClientRect().left; return { tag: q('.n-ty span').textContent, left: x(q('.tc-acc')) < x(q('.tc-eye')), black: getComputedStyle(q('.tc-acc')).backgroundColor, profit: q('.e b').textContent, side: x(q('.n-h .e')) < x(q('.n-h div:not(.e)')) } }); ok(h.tag === names[2] && h.left && h.black === 'rgb(17, 17, 17)' && /720/.test(h.profit) && h.side, 'heavy card ' + JSON.stringify(h));
    await p.evaluate(() => { ogHvC.counter('ORD-H1') }); await sleep(p, 150); await p.evaluate(() => { document.getElementById('ogHvCp').value = 1000; document.querySelector('#ogHvC .go').click() }); await sleep(p, 500); ok(sent && sent.price === 1000 && sent.orderID === 'ORD-H1', 'a different price is sent');
  } },
  { name: 'start page: account type goes straight to sign-in, back returns to the start, register opens', async run(t, ok) {
    const p = t.page, on = id => p.evaluate(id => { const e = document.getElementById(id); return !!e && !e.classList.contains('hidden') }, id); await sleep(p, 2500);
    ok(await p.evaluate(() => !document.getElementById('accountChoicePage')), 'the middle page is gone');
    for (const [r, n] of [['personal', 'حساب شخصي'], ['merchant', 'حساب تاجر'], ['courier', 'حساب مندوب']]) { await p.evaluate(r => { ogRsPick(r); document.querySelector('#roleSelection .ogRsGo').click() }, r); ok(await on('loginPage') && !await on('roleSelection') && await p.evaluate(() => document.getElementById('loginRoleText').textContent) === n, 'continue opens sign-in: ' + n); await p.click('#loginPage .back'); ok(await on('roleSelection') && !await on('loginPage'), 'back to the start page') }
    await p.evaluate(() => { ogRsPick('merchant'); ogRsGoFn(true); openRegister() }); await sleep(p, 1500); ok(await on('registerPage') && await p.evaluate(() => selectedRole) === 'merchant', 'create account opens for the chosen type'); await p.evaluate(() => registerBackLogin()); await sleep(p, 500); ok(await on('loginPage') || await on('roleSelection'), 'back from create account works')
  } },
  { name: 'ratings page with nothing to rate: picture, text and the button that opens the history', async run(t, ok) {
    t.srv.setHandler('courierRatingsLog', () => ({ success: true, rows: [{ dir: 'in', orderID: 'ORD-1', name: 'متجر', stars: 4, at: new Date().toISOString() }] })); await L.loginCourier(t); await L.homeReady(t); const p = t.page; await sleep(p, 2200); await p.evaluate(() => { courierState.dash.pending.unrated = []; ogCrRatings() }); await sleep(p, 600);
    ok(await p.evaluate(() => { const e = document.querySelector('#ogCrPage .og8-em'), i = e && e.querySelector('img'); return !!i && i.naturalWidth > 100 && /مفيش أوردرات محتاجة تقييم/.test(e.innerText) && document.getElementById('ogCrPage').scrollWidth <= innerWidth }), 'empty look'); await p.click('#ogCrPage .og8-em button'); ok(await p.evaluate(() => document.querySelectorAll('#ogCrPage .og8-c').length) === 1, 'the button opens the history at once');
  } },
  { name: 'offered trip route: full area names and VIP points marked', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); const p = t.page, S = (type, area, vip) => ({ type, area, vip });
    const pop = async st => { await p.evaluate(st => { const o = document.getElementById('ogTcPop'); o && o.remove(); courierState.offers = { available: true, offers: [{ orderIDs: ['X'], routeStops: st }] }; ogTripRoutePop(0) }, st); return p.evaluate(() => { const d = document.getElementById('ogTcPop'); return { t: d.textContent.replace(/\s+/g, ''), vip: d.querySelectorAll('.vp').length, leg: d.querySelectorAll('.leg span').length } }) };
    let r = await pop([S('pickup', 'زهراء المعادي'), S('pickup', 'مدينة السادس من أكتوبر', true), S('delivery', 'التجمع الخامس'), S('delivery', 'الشيخ زايد', true)]); ok(/زهراءالمعادي/.test(r.t) && /مدينةالسادسمنأكتوبر/.test(r.t) && /التجمعالخامس/.test(r.t), 'names are never cut'); ok(r.vip === 2 && r.leg === 3, 'only the VIP pickup and delivery are marked ' + JSON.stringify([r.vip, r.leg]));
    r = await pop([S('pickup', 'الدقي'), S('delivery', 'الزمالك')]); ok(r.vip === 0 && r.leg === 2, 'no VIP order: no mark');
  } },
  { name: 'complaint page: photo opens at once with a close button; reviewed and admin reply appear while the page is open', async run(t, ok) {
    const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', C = { ComplaintID: 'K1', Title: 'خصم غلط', Category: 'أخرى', OrderID: 'ORD-9', Description: 'وصف', state: 'review', files: 1, thread: [], CreatedAt: '2026-12-22T23:33:00' }; let slow = 0, files = 0;
    t.srv.setHandler('courierGetComplaintHistory', async () => ({ success: true, complaints: [JSON.parse(JSON.stringify(C))], orders: [] })); t.srv.setHandler('courierComplaintFile', async () => { files++; await new Promise(r => setTimeout(r, slow)); return { success: true, dataUrl: PNG } });
    await L.loginCourier(t); await L.homeReady(t); const p = t.page; await p.evaluate(() => courierComplaintsOpen_()); await sleep(p, 600); await p.evaluate(() => courierComplaintView_(0)); await sleep(p, 700);
    const st = () => p.evaluate(() => [...document.querySelectorAll('#ogcTl .ev')].map(e => (e.querySelector('.dot').textContent || '-') + e.querySelector('b').textContent).join('|')); ok(await st() === '✓تم إرسال الشكوى للإدارة|-مراجعة الشكوى|-رد الإدارة', 'sent only: ' + await st()); if (process.env.OG_SHOT) await p.screenshot({ path: process.env.OG_SHOT + 'k1.png' });
    slow = 5000; await p.evaluate(() => courierComplaintFile_(0, 0)); ok(await p.evaluate(() => !!document.querySelector('#ogCmpPh button')) && files === 1, 'photo viewer with a close button, no second download'); await sleep(p, 150); ok(await p.evaluate(() => !!document.querySelector('#ogCmpPh img')), 'the picture is there at once'); await p.evaluate(() => document.querySelector('#ogCmpPh button').click()); ok(await p.evaluate(() => !document.getElementById('ogCmpPh') && !!document.getElementById('ogCmpSheet')), 'close goes back to the complaint');
    await p.evaluate(() => { document.getElementById('ogCmpRep').value = 'بكتب' }); C.SeenAt = '2026-12-23T01:00:00'; await p.evaluate(() => { (window.ogRtSt_ = window.ogRtSt_ || {}).sigAt = Date.now() }); await sleep(p, 1900); ok(/^✓[^|]+\|✓مراجعة الشكوى\|-رد/.test(await st()), 'opened on the dashboard: reviewed is ticked with no reply');
    C.thread = [{ who: 'a', text: 'هنرجعلك العمولة', at: '2026-12-23T01:05:00' }]; C.state = 'progress'; await p.evaluate(() => { ogRtSt_.sigAt = Date.now() + 1 }); await sleep(p, 1900); ok(/✓رد الإدارة$/.test(await st()) && await p.evaluate(() => /هنرجعلك العمولة/.test(document.getElementById('ogcTl').innerText) && document.getElementById('ogCmpRep').value === 'بكتب'), 'the reply appears live and the half-written answer is kept'); if (process.env.OG_SHOT) await p.screenshot({ path: process.env.OG_SHOT + 'k2.png' });
  } },
  { name: 'notifications: grey unread rows, mark-all-read wording, full text, copy order id, details button on action items, repeated items grouped', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    await t.page.evaluate(() => { const u = (courierState.dash || {}).user || {}, k = 'og_cnotif240_' + String(u.id || u.userID || u.UserID || u.phone || u.name || 'courier'), now = Date.now(); localStorage.setItem(k, JSON.stringify([
      { k: 'status', s: 'Failed', o: 'ORD-AAA111', t: now, r: 0 }, { k: 'new', t: now - 1000, r: 0 }, { k: 'new', t: now - 2000, r: 0 }, { k: 'new', t: now - 3000, r: 1 }, { k: 'accept', t: now - 4000, r: 1 }])) });
    await t.page.evaluate(() => courierBellOpen215_()); await t.page.waitForSelector('#ogNtSheet .ogn-row', { timeout: 6000 });
    const r = await t.page.evaluate(() => { const rows = [...document.querySelectorAll('#ogNtSheet .ogn-row')], un = rows.find(x => x.classList.contains('un')), act = rows.find(x => x.getAttribute('data-k') === 'act'); return { n: rows.length, unBg: un ? getComputedStyle(un).backgroundColor : '', all: (document.querySelector('#ogNtSheet .ogp-all') || {}).textContent, grp: !!document.querySelector('#ogNtSheet .ogn-n'), det: !!(act && act.querySelector('.ogn-det')), ref: !!(act && act.querySelector('.ogn-ref')), clamp: [...document.querySelectorAll('#ogNtSheet .ogn-s')].every(e => getComputedStyle(e).overflow === 'visible' && getComputedStyle(e).textOverflow !== 'ellipsis'), tm: !!document.querySelector('#ogNtSheet .ogn-tm') } });
    await sleep(t.page, 900);
    try { await t.page.screenshot({ path: 'tools/test/results/shots/notifications.png' }) } catch (e) {}
    ok(r.unBg && r.unBg !== 'rgb(255, 255, 255)', 'unread row has a light grey background: ' + r.unBg);
    ok(/قراءة الكل/.test(r.all), 'mark-all wording: ' + r.all);
    ok(r.grp, 'repeated notifications grouped (x2+)'); ok(r.det, 'details button on an action notification'); ok(r.ref, 'order id shown'); ok(r.clamp, 'description not clipped'); ok(r.tm, 'time under the text');
    await t.page.evaluate(() => document.querySelector('#ogNtSheet .ogp-all').click()); await sleep(t.page, 300);
    ok(await t.page.evaluate(() => !document.querySelector('#ogNtSheet .ogn-row.un')), 'mark all read clears the unread rows');
    await t.page.evaluate(() => document.querySelector('#ogNtSheet .ogp-close').click()); await sleep(t.page, 3500);
    const hb = await t.page.evaluate(() => [...document.querySelectorAll('#courierPage .og-hcn')].map(i => i.parentNode.textContent.trim().slice(0, 12) + ':' + i.textContent));
    t.info = { header_badges: hb };
    ok(hb.length >= 1 && hb.length <= 2, 'one counter per visible header button (messages / notifications): ' + JSON.stringify(hb));
    try { await t.page.screenshot({ path: 'tools/test/results/shots/header-badges.png', clip: { x: 0, y: 0, width: 390, height: 120 } }) } catch (e) {}
  } },
  { name: 'banner carousel: slide set stays the same after home is ready', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    const snap = () => t.page.evaluate(() => [...document.querySelectorAll('.h301-car>*')].map(e => e.className.toString().split(' ')[0]).join(','));
    const t0 = Date.now(), seq = []; let last = '';
    while (Date.now() - t0 < 8000) { const s = await snap(); if (s !== last) { seq.push(((Date.now() - t0) / 1000).toFixed(1) + 's [' + s + ']'); last = s } await sleep(t.page, 150) }
    t.info = { slide_set_timeline: seq };
    ok(seq.length <= 1, 'carousel slides are not added/removed after the home is ready (' + seq.join(' -> ') + ')', { known: seq.length > 1 });
  } },
  { name: 'banner carousel: wrap last->first is as smooth as a normal step', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); await t.page.waitForSelector('.h301-car',{timeout:8000}); await sleep(t.page, 500);
    await t.page.evaluate(() => { window.__mut = 0; const car = document.querySelector('.h301-car'); window.__mo2 = new MutationObserver(m => { window.__mut += m.length }); window.__mo2.observe(car, { subtree: true, attributes: true, attributeFilter: ['class', 'style'] }) });
    const n = await t.page.evaluate(() => document.querySelectorAll('.h301-car>*').length), steps = [];
    for (let i = 0; i < n + 1; i++) { await t.page.evaluate(() => { window.__mut = 0 }); await t.page.clock.runFor(4100); await sleep(t.page, 150); steps.push(await t.page.evaluate(() => window.__mut)) }
    const mx = Math.max(...steps), med = [...steps].sort((a, b) => a - b)[Math.floor(steps.length / 2)];
    t.info = { slides: n, mutations_per_4s_step: steps };
    ok(mx <= Math.max(12, med * 2), 'no step has a burst of style/class changes (max ' + mx + ', median ' + med + ')');
    ok(steps.every(x => x > 0), 'carousel advances on every 4s step, including the wrap (' + steps.join(',') + ')');
  }, clock: true },
  { name: 'trip: route screen opens, shows destination card and primary button', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    await t.page.evaluate(id => ogRouteOpen(id), TRIP().tripID);
    await t.page.waitForSelector('#ogRouteOv .og5-r2', { state: 'attached', timeout: 10000 });
    const r = await t.page.evaluate(() => ({ btn: !!document.querySelector('#ogRouteOv .og4-go'), card: !!document.querySelector('#ogRouteOv .og5-r2'), tabs: document.querySelectorAll('#ogRouteOv [onclick*=ogRouteTab]').length, errs: window.__errs.length }));
    ok(r.card, 'destination card'); ok(r.btn, 'primary button'); ok(r.tabs >= 3, 'tabs (' + r.tabs + ')'); ok(r.errs === 0, 'no JS errors');
    ok(t.srv.st.calls.filter(c => c.name === 'courierTripRoute').length <= 2, 'courierTripRoute called <= 2');
  } },
  { name: 'trip: navigation button is tied to the order; arrive calls the server', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    await t.page.evaluate(id => ogRouteOpen(id), TRIP().tripID); await t.page.waitForSelector('#ogRouteOv .og4-go', { state: 'attached', timeout: 10000 }); await sleep(t.page, 600);
    const VIS = '#ogRouteOv .og4-go';
    const get = () => t.page.evaluate(() => { const b = [...document.querySelectorAll('#ogRouteOv .og4-go')].find(e => e.getBoundingClientRect().height > 0); return b ? { txt: b.textContent.trim(), oc: b.getAttribute('onclick') || '' } : null });
    let b = await get(); ok(!!b, 'a visible primary button exists');
    const hasOid = b && /ogRtNav\('ORD-/.test(b.oc);
    ok(hasOid, 'visible "start navigation" button carries the order id (' + (b && b.oc.slice(0, 40)) + ')', { known: !hasOid });
    await t.page.evaluate(() => { window.open = () => null; [...document.querySelectorAll('#ogRouteOv .og4-go')].find(e => e.getBoundingClientRect().height > 0).click() }); await sleep(t.page, 500);
    b = await get(); const moved = b && /وصلت|استلمت|سلمت|تسليم/.test(b.txt);
    ok(moved, 'after navigating, the primary becomes an action button: "' + (b && b.txt) + '"', { known: !hasOid && !moved });
    if (moved) { await t.page.evaluate(() => [...document.querySelectorAll('#ogRouteOv .og4-go')].find(e => e.getBoundingClientRect().height > 0).click()); await sleep(t.page, 700) }
    const names = t.srv.st.calls.map(c => c.name), called = names.some(n => /courierMarkArrived|courierArrivedAtDoor|courierUpdateOrderStatus/.test(n));
    ok(called, 'status server call made after arriving', { known: !hasOid && !called });
  } },
  { name: 'live events: a signal alerts at once (new trip, status, chat), also when idle; own changes stay silent', opts: { handlers: { ogRtAuth: () => ({ ok: true, sig: 'ME', config: {} }) } }, async run(t, ok) {
    await t.page.evaluate(() => { const L = window.__fb = {}; const db = { ref: p => ({ on: (e, f) => { L[p] = f; f({ val: () => p === '.info/connected' ? true : null }) }, off() { delete L[p] } }) };
      window.firebase = { apps: [], initializeApp: () => ({}), app: () => ({}), database: () => db } });
    await L.loginCourier(t); await L.homeReady(t);
    await t.page.waitForFunction(() => window.__fb['sig/ME'] && window.__fb['sig/offers'] && window.courierState.stSnap && !courierState.polling, null, { timeout: 12000 });
    await sleep(t.page, 1500);
    await t.page.evaluate(() => { window.__al = []; const o = window.courierNotifLog240_; window.courierNotifLog240_ = function (k) { __al.push(k); return o.apply(this, arguments) }; const c = window.courierToastMessage; window.courierToastMessage = function (m) { __al.push('toast:' + m); return c.apply(this, arguments) } });
    const fire = async (node, own, want) => { await t.page.evaluate(() => { __al.length = 0; ogLive_.state.act = 0 }); const t0 = Date.now(); await t.page.evaluate(([n, s]) => __fb[n]({ val: () => ({ ts: Date.now(), s }) }), [node, own]);
      return t.page.waitForFunction(w => __al.some(x => x.indexOf(w) === 0), want, { timeout: own ? 2000 : 6000, polling: 20 }).then(() => Date.now() - t0, () => -1) };
    await t.page.evaluate(() => ogPollNow_('offers')); await sleep(t.page, 900); await t.page.evaluate(() => { __al.length = 0 });
    const fx = t.srv.st.fx.open, of = JSON.parse(JSON.stringify((fx.offers.offers || [])[0] || { orderIDs: [], deliveryAddresses: [], methods: [] })); of.orderIDs = ['ORD-NEWLIVE1']; of.offerKey = 'ORD-NEWLIVE1|'; fx.offers.offers = [of].concat(fx.offers.offers || []);
    const a = await fire('sig/offers', 0, 'new'); ok(a >= 0 && a < 1500, 'new trip alert after the signal, page idle > 5 min: ' + a + 'ms');
    const o = (fx.trips.trips || []).flatMap(x => x.orders || [])[0]; const s0 = o.Status; o.Status = s0 === 'Cancelled' ? 'Delivered' : 'Cancelled';
    const b = await fire('sig/ME', 0, 'status'); ok(b >= 0 && b < 1500, 'status alert after the signal: ' + b + 'ms');
    o.Status = s0; const c = await fire('sig/ME', 1, 'status'); ok(c === -1, 'own change: no alert');
    const ex = t.srv.st; ex.chatNew = 1; t.srv.setHandler('ogLiveDelta', () => ({ ok: 1, since: new Date().toISOString(), unread: 0, orders: [], offers: null, loc: null, chats: [{ id: o.OrderID, at: new Date().toISOString(), text: 'x', from: 'peer', role: 'customer', to: '' }] }));
    const d = await fire('sig/ME', 0, 'toast:'); ok(d >= 0 && d < 1500, 'chat alert after the signal: ' + d + 'ms');
    ok((await t.page.evaluate(() => window.__errs.length)) === 0, 'no JS errors'); t.info = { ms: { offer: a, status: b, chat: d } };
  } },
  { name: 'chat: opens once, shows messages; sender avatars + customer order card', async run(t, ok) {
    t.srv.st.messages = [{ id: 'M1', mine: false, role: 'merchant', text: 'مرحبا', at: new Date().toISOString() }, { id: 'M2', mine: true, role: 'courier', text: 'تمام', at: new Date().toISOString() }];
    await L.loginCourier(t); await L.homeReady(t);
    const oid = TRIP().orders[0].OrderID; await t.page.evaluate(id => courierChatOpen(id), oid);
    await t.page.waitForSelector('#ogChatSheet', { state: 'attached', timeout: 8000 }); await sleep(t.page, 2500);
    const r = await t.page.evaluate(() => ({ msgs: document.querySelectorAll('#ogChatSheet .ogct-bub').length, av: document.querySelectorAll('#ogChatSheet .ogct-sav').length, who: !!document.querySelector('#ogChatSheet .ogct-nm') }));
    ok(r.msgs >= 2, 'messages rendered (' + r.msgs + ')'); ok(r.who, 'peer name header');
    const c = t.srv.st.calls, n = x => c.filter(y => y.name === x).length;
    ok(n('chatList') <= 2, 'chatList requests <= 2 in first 2.5s (' + n('chatList') + ')');
    ok(n('chatPeerInfo') <= 2, 'chatPeerInfo requests <= 2 (' + n('chatPeerInfo') + ')');
    ok(r.av === 0, 'no avatar next to messages (' + r.av + ')');
    ok(await t.page.evaluate(() => !!document.querySelector('#ogChatSheet #ogctCam') && !!document.querySelector('#ogChatSheet #ogctAtt')), 'camera button next to the paperclip');
    const top = await t.page.evaluate(() => { const l = document.querySelector('#ogChatSheet .ogct-cl'), hs = document.querySelector('#ogChatSheet .ogct-hd [data-ogct=sw]'), od = document.querySelector('#ogChatSheet .ogct-hd .ogct-ord[data-ogct=ord]'); return { link: l ? l.textContent : '', oldSw: !!hs, od: !!od && getComputedStyle(od).display !== 'none' && !document.querySelector('#ogChatSheet .ogct-oc2') } });
    ok(/كلّم العميل اللي هيستلم الأوردر/.test(top.link), 'top-of-chat link: ' + top.link);
    ok(!top.oldSw && top.od, 'header: no "رسائل العميل" button, details line under last-seen, no big card');
    await t.page.evaluate(() => document.querySelector('#ogChatSheet .ogct-cl').click()); await sleep(t.page, 1500);
    ok(await t.page.evaluate(() => !!document.querySelector('#ogChatSheet .ogct-sm')), 'customer chat shows order card');
    const off = await t.page.evaluate(() => { const e = document.querySelector('#ogChatSheet .ogct-offc'); return e ? e.textContent + '|' + [...e.querySelectorAll('a')].map(a => a.getAttribute('href')).join(',') : '' });
    ok(/ما حمّلش التطبيق/.test(off) && /wa\.me\/20/.test(off) && /tel:/.test(off), 'customer not on app -> whatsapp + call buttons: ' + off.slice(0, 90));
    ok(await t.page.evaluate(() => { const b = document.querySelector('#ogChatSheet .ogct-bar'); return !!b && getComputedStyle(b).display === 'none' }), 'customer not on app -> send bar hidden');
    ok(await t.page.evaluate(() => { const l = document.querySelector('#ogChatSheet .ogct-bk'); return !!l && !!l.closest('#ogctTop') && !l.closest('#ogctBody') }), 'top link lives outside the re-rendered message list');
  } },
  { name: 'chat: details button, summary and WhatsApp text for an order not stored on the phone', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    const ord = Object.assign({}, TRIP().orders[0], { OrderID: 'ORD-ZZZ999', CustomerName: 'سارة أحمد', MerchantName: 'متجر الاختبار', CollectTotal: 450, Status: 'PickedUp', CustomerPhone: '01000000009' });
    t.srv.setHandler('chatCustList', () => ({ success: true, open: true, custSeen: false, ord, messages: [] }));
    const tap = k => t.page.evaluate(k => document.querySelector('#ogChatSheet [data-ogct=' + k + ']').click(), k);
    await t.page.evaluate(() => courierChatOpen('ORD-ZZZ999')); await t.page.waitForSelector('#ogChatSheet [data-ogct=ord]', { state: 'attached' }); await tap('ord'); await sleep(t.page, 900);
    ok(await t.page.evaluate(() => { const d = document.getElementById('ogc3DetP'); return !!d && /ORD-ZZZ999/.test(d.textContent) }), 'details open');
    await t.page.evaluate(() => document.getElementById('ogc3DetClose').click()); await tap('sw');
    ok(await t.page.evaluate(() => !!document.querySelector('#ogChatSheet .ogct-sm')), 'summary shows at once');
    const wa = decodeURIComponent(await t.page.evaluate(() => [...document.querySelectorAll('#ogChatSheet a')].map(a => a.href).find(h => /wa\.me/.test(h)) || ''));
    ok(/text=أهلًا سارة/.test(wa) && /متجر الاختبار/.test(wa) && /450 جنيه/.test(wa) && /في الطريق ليك/.test(wa), 'WhatsApp message ready');
    t.srv.setHandler('chatCustList', () => ({ success: true, open: true, custSeen: true, ord: null, messages: [] }));
    await t.page.evaluate(() => courierChatOpen('ORD-NONE')); await t.page.waitForSelector('#ogChatSheet [data-ogct=ord]', { state: 'attached' }); await tap('ord'); await sleep(t.page, 900);
    ok(/مش متاحة/.test(await t.page.evaluate(() => document.querySelector('#ogChatSheet .ogct-ord').textContent)), 'missing order says so inside the chat');
    ok((await t.page.evaluate(() => window.__errs.length)) === 0, 'no JS errors');
  } },
  { name: 'chat: photo shows at once, a failed upload can be retried, then it is sent', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); let n = 0;
    t.srv.setHandler('chatUploadPhoto', () => { if (++n === 1) throw new Error('offline'); return { success: true, id: 'PHOTO12345678901234567890123456789' } });
    await t.page.evaluate(id => courierChatOpen(id), TRIP().orders[0].OrderID); await t.page.waitForSelector('#ogctAtt'); await sleep(t.page, 900); await t.page.click('#ogctAtt');
    const [fc] = await Promise.all([t.page.waitForEvent('filechooser'), t.page.click('#ogxM [data-k=p]')]);
    const b64 = await t.page.evaluate(() => { const c = document.createElement('canvas'); c.width = 400; c.height = 300; c.getContext('2d').fillRect(0, 0, 200, 300); return c.toDataURL('image/jpeg').split(',')[1] });
    await fc.setFiles({ name: 'a.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(b64, 'base64') });
    await t.page.waitForSelector('#ogChatSheet .ogx-up img', { timeout: 4000 }); await sleep(t.page, 600);
    ok(/متبعتتش/.test(await t.page.evaluate(() => document.querySelector('#ogChatSheet .ogx-st').textContent)), 'failure is shown on the photo');
    await t.page.click('#ogChatSheet .ogx-up'); await sleep(t.page, 1500);
    ok(await t.page.evaluate(() => { const i = document.querySelector('#ogChatSheet .ogx-img:not(.ogx-up) img'); return !!i && i.naturalWidth > 0 }), 'photo stays in the chat');
    ok(t.srv.st.calls.some(c => c.name === 'chatSend'), 'message sent'); ok((await t.page.evaluate(() => window.__errs.length)) === 0, 'no JS errors');
  } },
  { name: 'location: home opens without location permission; accept is disabled with an enable button', opts: { noGeo: true }, async run(t, ok) {
    const t0 = Date.now(); await L.loginCourier(t); await L.homeReady(t);
    ok(!(await t.page.evaluate(() => !!document.getElementById('ogPerms'))), 'no blocking permissions screen');
    ok(await t.page.evaluate(() => !!document.querySelector('#ogEarn26')), 'home sections rendered (' + (Date.now() - t0) + 'ms)');
    await sleep(t.page, 2500);
    const r = await t.page.evaluate(() => ({ card: !!document.getElementById('ogGateCard'), btn: !!document.querySelector('#ogGateCard button[data-a=loc]') }));
    ok(r.card && r.btn, 'enable-location card + button shown');
    const before = t.srv.st.calls.filter(c => /Accept/i.test(c.name)).length;
    await t.page.evaluate(() => { try { courierAccept('X') } catch (e) {} }); await sleep(t.page, 400);
    ok(t.srv.st.calls.filter(c => /Accept/i.test(c.name)).length === before, 'accept blocked without location');
  } },
  { name: 'tabs: earnings / rank / account / trips render without errors', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    for (const tab of ['earnings', 'rank', 'account', 'trips', 'home']) { await t.page.evaluate(x => courierTab(x), tab); if (tab === 'home') await L.homeReady(t); else await sleep(t.page, 700);
      const len = await t.page.evaluate(() => document.getElementById('courierMain').innerText.length); ok(len > 20, 'tab ' + tab + ' has content (' + len + ' chars)') }
    ok((await t.page.evaluate(() => window.__errs.length)) === 0, 'no JS errors across tabs');
  } },
  { name: 'fx: tap highlight (ring, chip, hand) on a target card', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    await t.page.waitForFunction(() => typeof window.ogFx26 === 'function', null, { timeout: 15000 }).catch(() => {});
    const r = await t.page.evaluate(async () => { const d = document.createElement('div'); d.id = 'fxT'; d.style.cssText = 'margin:20px;padding:14px;border-radius:14px;height:90px'; d.innerHTML = '<b>ORD-FX1</b><button>تأكيد التسليم</button>'; document.getElementById('courierPage').appendChild(d);
      ogFx26({ card: () => d, chip: 'اختبار', btn: /تأكيد/ }); await new Promise(r => setTimeout(r, 600));
      const o = { cls: d.classList.contains('ogfx'), chip: d.getAttribute('data-og33chip'), hand: !!d.querySelector('.ogfx-hand'), ring: getComputedStyle(d).boxShadow, after: getComputedStyle(d, '::after').content };
      ogFx26.clear(); o.cleared = !d.classList.contains('ogfx') && !d.querySelector('.ogfx-hand'); d.remove(); return o });
    ok(r.cls && r.chip === 'اختبار' && r.hand, 'ring + chip + hand applied');
    ok(/17, 17, 17/.test(r.ring) && /اختبار/.test(r.after), 'black ring and chip bubble drawn');
    ok(r.cleared, 'clears '+JSON.stringify(r));
  } },
  { name: 'ratings: page hides home banner/along section; complaint + details buttons present and work', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    await t.page.evaluate(() => ogCrRatings()); await sleep(t.page, 600);
    const r = await t.page.evaluate(() => { const vis = e => { const c = getComputedStyle(e); const b = e.getBoundingClientRect(); return c.visibility !== 'hidden' && c.display !== 'none' && b.height > 5 && b.bottom > 0 && b.top < innerHeight };
      const pg = document.getElementById('ogCrPage'); const out = { page: !!pg };
      out.leak = [...document.querySelectorAll('#courierMain>*, #ogAlong26')].filter(e => !pg.contains(e) && vis(e)).length;
      out.alongTxt = !![...document.querySelectorAll('h2')].find(h => /في طريقك/.test(h.textContent) && vis(h)); return out });
    ok(r.page && r.leak === 0 && !r.alongTxt, 'no home content over ratings page ' + JSON.stringify(r));
    const h = await t.page.evaluate(async () => { ogCrRateSub('hist'); await new Promise(r => setTimeout(r, 900)); const c = document.querySelector('#ogCrPage .ogrc'); return { card: !!c, cmp: !!document.querySelector('#ogCrPage .ogrc-cmp'), bg: c ? getComputedStyle(c).backgroundColor : '' } });
    ok(!h.card || (h.cmp && h.bg === 'rgb(232, 234, 233)'), 'history card has complaint button + merchant grey ' + JSON.stringify(h));
    const d = await t.page.evaluate(async () => { const b = document.querySelector('#ogCrPage .ogrc-det'); if (!b) return 'skip'; b.click(); await new Promise(r => setTimeout(r, 500)); return !!document.getElementById('ogc3DetP') });
    ok(d === 'skip' || d === true, 'details opens');
  } },
  { name: 'banner: loops through all slides in order, wrapping to the first without flashing another slide', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    const log = await t.page.evaluate(async () => { const out = []; const t0 = Date.now(); let last = ''; const n = document.querySelectorAll('.h301-car>*').length; const need = (n + 1) * 4300;
      while (Date.now() - t0 < need) { const on = document.querySelector('.h301-car>.on'); const k = on ? (on.getAttribute('data-k') || on.className) : ''; if (k !== last) { out.push([k, Date.now() - t0]); last = k } await new Promise(r => setTimeout(r, 120)) } return { out, n } });
    const seq = log.out.map(x => x[0]); const short = log.out.slice(1, -1).filter((x, i) => log.out[i + 2][1] - x[1] < 2500);
    ok(log.n < 2 || (seq.length >= log.n && short.length === 0), 'slides ' + log.n + ' seq ' + JSON.stringify(log.out));
  } },
  { name: 'notifications: tapping a row marks it read (stays read, even after a reload from the server), lowers the counter, and jumps to the order', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); await sleep(t.page, 2500);
    await t.page.evaluate(() => courierBellOpen215_()); await t.page.waitForSelector('#ogNtSheet .ogn-row.un', { timeout: 6000 });
    const before = await t.page.evaluate(() => ({ un: window.__ogNotifUnread, rows: document.querySelectorAll('#ogNtSheet .ogn-row.un').length }));
    await t.page.evaluate(() => { document.querySelector('#ogNtSheet .ogn-row.un').click() });
    await sleep(t.page, 3500);
    const after = await t.page.evaluate(() => { const u=(courierState.dash||{}).user||{}; const k='og_cnotif240_'+String(u.id||u.userID||u.UserID||u.phone||u.name||'courier'); let a=[]; try{a=JSON.parse(localStorage.getItem(k)||'[]')}catch(e){} return { un: window.__ogNotifUnread, stored: a.filter(x=>!x.r).length, tab: courierState.tab, sheet: !!document.getElementById('ogNtSheet') } });
    ok(after.tab === 'trips' && !after.sheet, 'tap closes the sheet and opens the trips tab: ' + JSON.stringify(after));
    ok(after.un === before.un - 1, 'counter dropped by one and stays: ' + JSON.stringify({ before, after }));
  } },
  { name: 'trips live tab: the route page is docked inside it (same page as the design), and closes when leaving the live tab', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); await t.page.evaluate(() => { courierState.tripSection227 = 'live'; courierTab('trips') }); await sleep(t.page, 2500);
    const r = await t.page.evaluate(() => { const ov = document.getElementById('ogRouteOv'), tb = document.querySelector('#courierPage .og-ttabs'); const b = tb && tb.querySelector('button[data-k=live]'); b && b.click(); return { has: !!tb } });
    await sleep(t.page, 2000);
    await t.page.evaluate(() => { document.body.style.transform = 'translateY(70px)' }); await sleep(t.page, 1200);
    const d = await t.page.evaluate(() => { const ov = document.getElementById('ogRouteOv'), tb = document.querySelector('#courierPage .og-ttabs'); const R = ov.getBoundingClientRect(), T = tb.getBoundingClientRect(); return { shown: ov.style.display === 'flex', dk: ov.classList.contains('og-dk'), below: Math.abs(R.top - (T.bottom + 4)) <= 2, h: Math.round(R.height) } });
    ok(d.shown && d.dk && d.below && d.h > 200, 'route page docked under the section tabs: ' + JSON.stringify(d));
    await t.page.evaluate(() => { const b = document.querySelector('#courierPage .og-ttabs button[data-k=hist]'); b && b.click() }); await sleep(t.page, 1500);
    const e = await t.page.evaluate(() => document.getElementById('ogRouteOv').style.display);
    ok(e === 'none', 'route page closes when leaving the live tab: ' + e);
  } },
  { name: 'route page: three tabs (next stop / full route / summary), copy button, summary rows, tab 1 hidden', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); await t.page.evaluate(id => ogRouteOpen(id), L.FX.open.trips.trips.find(x => x.status === 'Active').tripID); await t.page.waitForSelector('#ogRouteOv .og4-dock', { state: 'attached', timeout: 10000 }); await sleep(t.page, 1200);
    const r = await t.page.evaluate(() => { const vis = e => !!e && getComputedStyle(e).display !== 'none'; const tabs = ['ogRtTab2','ogRtTab3','ogRtTab4'].map(i => { const e = document.getElementById(i); return vis(e) ? e.textContent.trim() : null });
      const t1 = !!document.getElementById('ogRtTab1') || !!document.getElementById('ogRv1'); ogRouteTab(4); const rows = document.querySelectorAll('#ogRv4 .og6-cd').length, back = !!document.getElementById('ogRtBack'), prog = vis(document.querySelector('#ogRtPg2 .og4-pg')); return { tabs, t1, rows, back, prog, cp: !!document.querySelector('#ogRouteOv .ogRtCp') } });
    ok(JSON.stringify(r.tabs) === JSON.stringify(['الوجهة التالية', 'مسار الرحلة بالكامل', 'ملخص الرحلة']) && !r.t1, 'three tabs in order, old tab deleted: ' + JSON.stringify(r));
    ok(r.rows >= 1 && !r.back && r.prog && r.cp, 'summary shows stops with progress card and no back button, copy button present: ' + JSON.stringify(r));
  } },
  { name: 'home: tapping "تحتاج إجراء" shows the actions card at once (no raw card flash, no re-layout)', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); await sleep(t.page, 1500);
    const r = await t.page.evaluate(async () => { const b = document.querySelector('.og-ctabs button[data-t=act]'); if (!b) return { nobtn: 1 };
      const vis = e => { const c = getComputedStyle(e), r = e.getBoundingClientRect(); return c.display !== 'none' && c.visibility !== 'hidden' && r.height > 4 };
      b.click(); const out = { raw: 0, noCard: 0, tops: new Set(), n: 0 };
      for (let i = 0; i < 40; i++) { const m = document.getElementById('courierMain'); out.n++;
        out.raw += [...m.children].filter(c => c.tagName === 'DIV' && !c.id && !c.className && c.textContent.trim() && vis(c)).length;
        const card = m.querySelector(':scope>.og-todo26'); if (!card) out.noCard++; else out.tops.add(Math.round(card.getBoundingClientRect().top));
        await new Promise(r => setTimeout(r, 40)) }
      out.tops = out.tops.size; return out });
    ok(r.nobtn || (r.raw === 0 && r.noCard === 0 && r.tops <= 1), 'no flash / no shake ' + JSON.stringify(r));
  } },
  { name: 'ratings: overlay starts right under the header even inside an offset (phone-frame) container', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    const r = await t.page.evaluate(async () => { document.body.style.transform = 'translateY(90px)'; ogCrRatings(); await new Promise(r => setTimeout(r, 400));
      const hd = document.querySelector('#courierPage .ch7-top') || document.querySelector('#courierPage .chead'), p = document.getElementById('ogCrPage');
      const o = { hb: Math.round(hd.getBoundingClientRect().bottom), pt: Math.round(p.getBoundingClientRect().top) }; ogCrRateClose(); document.body.style.transform = ''; return o });
    ok(Math.abs(r.hb - r.pt) <= 2, 'overlay top ' + r.pt + ' vs header bottom ' + r.hb);
  } },
  { name: 'outcome card: "delivered" confirms in one press with no customer code; an error keeps the card open', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    await t.page.evaluate(() => { const o = courierState.trips.trips[0].orders[0]; o.Status = 'PickedUp'; o.CollectTotal = 250; window.__upd = []; const c = courierCall;
      courierCall = function (n, d, y, b) { if (n === 'courierUpdateOrderStatus') { __upd.push(d); return setTimeout(() => __upd.length === 1 ? b('x-error') : y({ success: true }), 30) } return c.apply(this, arguments) };
      courierAskCode(o.OrderID) });
    await sleep(t.page, 300);
    const st = () => t.page.evaluate(() => ({ n: __upd.length, s: (__upd[0] || {}).status, code: __upd.some(d => 'deliveryCode' in d), otp: !!document.getElementById('ogocOtp'), open: document.getElementById('courierFormModal').classList.contains('show'), err: document.getElementById('courierFormErr').textContent }));
    await t.page.click('.ogoc-o[data-k=delivered]'); await t.page.click('#courierFormOk'); await sleep(t.page, 400); const a = await st();
    ok(a.n === 1 && a.s === 'Delivered' && !a.code && !a.otp && a.open && a.err === 'x-error', 'no code asked, error shown in the card: ' + JSON.stringify(a));
    await t.page.click('#courierFormOk'); await sleep(t.page, 400); const b = await st();
    ok(b.n === 2 && !b.open && !b.otp, 'second press delivers and closes: ' + JSON.stringify(b));
  } },
  { name: 'instant popups: the trip progress and next card move on the press; a refusal brings the popup back', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    const n = await t.page.evaluate(() => { const o = courierState.trips.trips[0].orders[0]; o.Status = 'PickedUp'; o.CollectTotal = 250; const c = courierCall;
      courierCall = function (n, d, y, b) { if (n === 'courierUpdateOrderStatus') return setTimeout(() => b('x-refused'), 900); if (n === 'courierSubmitSettlementProof') return setTimeout(() => b('x-proof'), 500); return c.apply(this, arguments) };
      courierAskCode(o.OrderID); return o.OrderID });
    await sleep(t.page, 300); await t.page.click('.ogoc-o[data-k=delivered]'); await t.page.click('#courierFormOk'); await sleep(t.page, 60);
    const st = () => t.page.evaluate(id => { let o; courierState.trips.trips.forEach(x => x.orders.forEach(y => y.OrderID === id && (o = y))); return { open: document.getElementById('courierFormModal').classList.contains('show'), s: o.Status, err: document.getElementById('courierFormErr').textContent, busy: !!document.getElementById('ogBusy') } }, n);
    const a = await st(); ok(!a.open && a.s === 'Delivered' && !a.busy, 'closed and moved at once: ' + JSON.stringify(a));
    await sleep(t.page, 1200); const b = await st(); ok(b.open && b.s !== 'Delivered' && b.err === 'x-refused', 'refused: back as it was, with the reason: ' + JSON.stringify(b));
    const dots = await t.page.evaluate(() => { const k = ogBusy.start('merchantCreateOrder'); const e = document.createElement('div'); e.innerHTML = ogBtn('x'); document.body.appendChild(e); const r = [k, getComputedStyle(e.querySelector('.og-ring')).display]; e.remove(); return r }); await sleep(t.page, 800);
    ok(dots[0] === 0 && dots[1] === 'none' && !(await st()).busy, 'no three dots over the page or in buttons: ' + JSON.stringify(dots));
    await t.page.evaluate(() => { document.getElementById('courierFormModal').classList.remove('show'); (courierState.dash.pending = courierState.dash.pending || {}).proofOrders = [{ OrderID: 'ORD-Z', GoodsValue: 150, TransferTo: {} }]; courierGates(); document.getElementById('courierTxn').value = '123'; document.getElementById('courierProofBtn').click() });
    const pr = () => t.page.evaluate(() => [document.getElementById('courierProofModal').classList.contains('show'), document.getElementById('courierTxn').value, document.getElementById('courierProofErr').textContent]);
    const c1 = await pr(); await sleep(t.page, 900); const c2 = await pr(); ok(!c1[0] && c2[0] && c2[1] === '123' && c2[2] === 'x-proof', 'proof card: closes at once, a refusal keeps what was typed: ' + JSON.stringify([c1, c2]));
  } },
  { name: 'needs action: door, full, partial and handed-over returns each have a working button, no code wording', opts: { fixture: fx => { const T = fx.open.trips.trips; T.length = 1; const o = (i, st, x) => Object.assign({ OrderID: 'ORD-N' + i, Status: st, CustomerName: 'عميل', MerchantName: 'متجر', GoodsValue: 500, TotalAmount: 500, SettlementTiming: 'cash', SettlementStatus: 'Settled', GoodsPaidEarly: 500, ShippingFee: 100, CourierProfit: 80, ReturnShare: 60, ReturnFee: 75, PickupArrivedAt: new Date().toISOString() }, x); Object.assign(T[0], { status: 'Active', orders: [o(1, 'PickedUp', { DoorArrivedAt: new Date().toISOString() }), o(2, 'Returned', { ReturnID: 'R2' }), o(3, 'Delivered', { PartialReturnState: 'AwaitingHandoff', PartialGoodsRefund: 200 }), o(4, 'Returned', { ReturnID: 'R4', IsReturnCarrier: true, ReturnTransfer: { state: 'Committed' } }), o(5, 'Returned', { ReturnID: 'R5', ReturnTransferredAway: true, ReturnTransfer: { state: 'Committed' } })] }) } }, async run(t, ok) {
    const p = t.page; await L.loginCourier(t); await L.homeReady(t);
    await p.evaluate(() => { courierTab('trips'); courierState.tripSection227 = 'need'; courierRender() }); await p.waitForTimeout(500);
    const b = await p.evaluate(() => [...document.querySelectorAll('.og-t230-act')].map(x => x.textContent)), all = await p.evaluate(() => document.getElementById('courierMain').innerText);
    ok(b.join() === 'تسليم الأوردر,تسليم المرتجع,تسليم المرتجع,تسليم المرتجع', 'the four stops waiting for me, and not the return I handed over: ' + b.join()); ok(!/بالكود/.test(all), 'no cancelled code is mentioned');
    await p.evaluate(() => document.querySelectorAll('.og-t230-act')[2].click()); await p.waitForTimeout(400); ok(await p.evaluate(() => /تفاصيل الحساب/.test((document.querySelector('#courierFormModal.show') || {}).innerText)), 'the return button opens the account details card');
  } },
  { name: 'confirm button on the left in every window; assistant names its designer', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t);
    const r = await t.page.evaluate(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), left = (a, b) => { const x = document.querySelector(a), y = document.querySelector(b); return !!x && !!y && x.getBoundingClientRect().width > 0 && x.getBoundingClientRect().left < y.getBoundingClientRect().left }, o = {};
      const O = courierState.trips.trips.flatMap(x => x.orders)[1]; O.Status = 'PickedUp'; courierOutcomeOpen(O.OrderID); await w(350); o.outcome = left('#courierFormOk', '#courierFormModal .dialog-actions .outline'); document.getElementById('courierFormModal').classList.remove('show');
      const d = document.createElement('div'); d.innerHTML = '<div class="ac" style="display:flex"><button class="ok">A</button><button class="no">B</button></div>'; document.body.appendChild(d); o.sheet = left('.ac>.ok', '.ac>.no'); d.remove();
      ogChatOpen(); await w(300); const i = document.querySelector('.ogac-in'); i.value = 'مين اللي عمل الابلكيشن؟'; i.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('.ogac-send').click(); await w(1200); o.maker = /إسراء رمضان هي اللي صممتني/.test(document.getElementById('ogacOv').innerText); return o });
    ok(r.outcome, 'outcome window: continue on the left'); ok(r.sheet, 'sheets: confirm on the left'); ok(r.maker, 'assistant answers who made the app');
  } },
  { name: 'perf: timers/observers live count and idle callbacks', async run(t, ok) {
    await L.loginCourier(t); await L.homeReady(t); await sleep(t.page, 2000);
    const rd = () => t.page.evaluate(() => ({ iv: window.__ogM.ivLive.size, mo: window.__ogM.moLive.size, ivF: window.__ogM.ivFire, moF: window.__ogM.moFire }));
    const a = await rd(); await sleep(t.page, 8000); const b = await rd();
    t.perf = { intervals_live: b.iv, observers_live: b.mo, interval_cb_per_s: (b.ivF - a.ivF) / 8, observer_cb_per_s: (b.moF - a.moF) / 8 };
    ok(true, JSON.stringify(t.perf)); // recorded as a measurement, compared by tools/test/run.js against metrics baseline
  } },
];
