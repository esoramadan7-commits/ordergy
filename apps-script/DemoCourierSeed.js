// DEMO ONLY: gives the demo courier (01000000003) trips of every kind plus ratings, on the demo merchant's orders.
// Run demoCourierSeed from the editor once. It only adds rows tagged "[تجريبي] cs " and never touches real data
// or the demo accounts' passwords. demoCourierSeedWipe removes exactly what it added. Re-running re-creates them.
const DEMO_CS_TAG = DEMO.TAG + " cs ";

function demoCourierSeedWipe_() {
  const rows = readTable_(APP.SHEETS.ORDERS).filter(o => String(o.CustomerName || "").indexOf(DEMO_CS_TAG) === 0);
  const ids = {}, trips = {};
  rows.forEach(o => { ids[String(o.OrderID)] = true; if (o.TripID) trips[String(o.TripID)] = true; });
  demoDeleteRows_(APP.SHEETS.RATINGS, r => !!ids[String(r.OrderID)]);
  demoDeleteRows_(APP.SHEETS.TRIP_ORDERS, r => !!ids[String(r.OrderID)]);
  demoDeleteRows_(APP.SHEETS.ORDERS, o => !!ids[String(o.OrderID)]);
  demoDeleteRows_(APP.SHEETS.TRIPS, t => !!trips[String(t.TripID)] && String(t.TripName || "").indexOf(DEMO.TAG) === 0);
  return rows.length;
}

function demoCourierSeedWipe() {
  adminGuard_();
  return withLock_(() => ({success: true, removed: demoCourierSeedWipe_()}));
}

function demoCourierSeed() {
  adminGuard_();
  return withLock_(() => {
    const users = readTable_(APP.SHEETS.USERS);
    const courier = users.find(u => String(u.Phone) === DEMO.COURIER_PHONE && bool_(u.IsDemo));
    const merchant = users.find(u => String(u.Phone) === DEMO.MERCHANT_PHONE && bool_(u.IsDemo));
    if (!courier || !merchant) throw new Error("حسابات التجربة مش موجودة. شغّل demoSetup الأول.");
    // Add only the header cells that are missing at the END of Orders row 1 (existing columns never move).
    const osh = getDB_().getSheetByName(APP.SHEETS.ORDERS), need = ["PartialReturnState", "ReturnReason", "ReturnFee", "ReturnCourierShare", "ReturnPlatformShare"].concat(RETURN_HANDOFF_COLUMNS_);
    const have = osh.getRange(1, 1, 1, osh.getLastColumn()).getValues()[0].map(String), miss = need.filter(c => have.indexOf(c) < 0);
    if (miss.length) { osh.getRange(1, have.length + 1, 1, miss.length).setValues([miss]); try { ogHdrMemo_[APP.SHEETS.ORDERS] = null; } catch (e) {} }
    demoCourierSeedWipe_();
    const ago = h => new Date(Date.now() - h * 3600e3).toISOString();
    const pickup = DEMO.TAG + " مخزن التجربة، مدينة نصر";
    const mapUrl = "https://www.google.com/maps?q=30.0561,31.3301";
    const spots = [[30.0444, 31.2357], [30.0626, 31.2497], [30.0131, 31.2089], [30.0735, 31.2814], [29.9870, 31.2118]];
    let n = 0;
    function mk(label, amount, extra) {
      const spot = spots[n % spots.length];
      const o = Object.assign({
        OrderID: uniqueOrderID_(readTable_(APP.SHEETS.ORDERS)), MerchantID: merchant.UserID, CustomerName: DEMO_CS_TAG + label,
        CustomerPhone: "010000001" + (10 + n), PickupAddress: pickup, PickupMapURL: mapUrl,
        DeliveryAddress: DEMO.TAG + " عنوان تسليم تجريبي " + (n + 1), DeliveryLat: spot[0], DeliveryLng: spot[1],
        TotalAmount: amount, Status: "New", CourierID: courier.UserID, TripID: "", TrackToken: newTrackToken_(), DeliveryCode: newDeliveryCode_(),
        CodeAttempts: 0, CreatedAt: ago(30), MerchantSettlementConfirmed: false, MerchantReturnConfirmed: false,
        DeliveryFee: APP.SHIPPING_FEE, CourierEarning: APP.COURIER_PROFIT, PlatformFee: APP.PLATFORM_FEE,
        CommissionStatus: "", SettlementStatus: "", MerchantRated: false, CourierRated: false, IsDemo: true
      }, extra || {});
      n++;
      return o;
    }
    function trip(name, status) {
      const t = {TripID: newID_("TRP"), CourierID: courier.UserID, Status: status, CreatedAt: ago(30), AcceptedAt: ago(29),
        CompletedAt: status === "Completed" ? ago(20) : "", TripName: DEMO.TAG + " " + name};
      appendStrict_(APP.SHEETS.TRIPS, t);
      return t.TripID;
    }
    function put(o, tripID) {
      o.TripID = tripID;
      appendStrict_(APP.SHEETS.ORDERS, o);
      appendStrict_(APP.SHEETS.TRIP_ORDERS, {TripID: tripID, OrderID: o.OrderID});
      return o;
    }
    function rate(o, raterRole, stars) {
      const mine = raterRole === "merchant";
      appendStrict_(APP.SHEETS.RATINGS, {RatingID: newID_("RAT"), OrderID: o.OrderID, RaterID: mine ? merchant.UserID : courier.UserID,
        RaterRole: raterRole, TargetID: mine ? courier.UserID : merchant.UserID, Stars: stars, CreatedAt: ago(18)});
    }
    const base = {AssignedAt: ago(29), PickedUpAt: ago(28)};
    const settled = {SettlementMethod: "instapay", SettlementTiming: "delivery", SettlementStatus: "Settled", SettlementConfirmedAt: ago(19),
      MerchantSettlementConfirmed: true, CommissionHeld: 0, CommissionStatus: "Free", CommissionFree: true, CommissionAccruedAt: ago(19)};
    const out = {};

    // 1) Completed trip: delivered and settled, rated both ways (5 and 4 stars), then delivered and settled with no rating yet.
    const t1 = trip("رحلة مكتملة", "Completed");
    const d1 = put(mk("تسليم مكتمل ومقيَّم", 320, Object.assign({Status: "Delivered", DeliveredAt: ago(22), MerchantRated: true, CourierRated: true}, base, settled)), t1);
    rate(d1, "merchant", 5); rate(d1, "courier", 4);
    const d2 = put(mk("تسليم متسوّى بدون تقييم", 180, Object.assign({Status: "Delivered", DeliveredAt: ago(21)}, base, settled)), t1);
    const d3 = put(mk("تسليم مقيَّم 3 نجوم", 260, Object.assign({Status: "Delivered", DeliveredAt: ago(20), MerchantRated: true}, base, settled)), t1);
    rate(d3, "merchant", 3);

    // 2) Delivered, waiting for the merchant to confirm the money.
    const t2 = trip("تسليم بانتظار التسوية", "Completed");
    const d4 = put(mk("تسليم بانتظار تأكيد التاجر", 400, Object.assign({Status: "Delivered", DeliveredAt: ago(10),
      SettlementMethod: "instapay", SettlementTiming: "delivery", SettlementStatus: "AwaitingMerchant", SettlementSubmittedAt: ago(9), SettlementProofRef: "DEMO-TXN-1001"}, base)), t2);

    // 3) Returns: full return (code not yet handed over), failed delivery, and a return the merchant already confirmed and rated.
    // The system only offers "on your way" orders to a courier who has exactly ONE active trip, so all live work sits in one trip:
    // a live order, an accepted order, a return waiting for handoff, a failed delivery and a partial return (5 of the 6 allowed active orders).
    const t3 = trip("رحلة جارية", "Active");
    const t3ret = trip("مرتجعات بانتظار التسليم", "Completed");
    const t3done = trip("مرتجع اتسلّم", "Completed");
    const ret = (label, reason, extra, tid) => {
      const o = mk(label, 350, Object.assign({Status: "Returned", ReturnedAt: ago(8), ReturnReason: reason, ReturnFee: APP.RETURN_FEE,
        ReturnCourierShare: APP.RETURN_COURIER_SHARE, ReturnPlatformShare: APP.RETURN_PLATFORM_SHARE, SettlementStatus: "None"}, base, extra || {}));
      return put(Object.assign(o, newReturnHandoffFields_(o)), tid || t3ret);
    };
    const r1 = ret("مرتجع كلي (العميل رفض)", "العميل رفض الاستلام عند الباب");
    const r2 = ret("فشل التسليم", "فشل التسليم: العميل مش بيرد على التليفون");
    const r3 = ret("مرتجع كلي اتسلّم للتاجر", "العميل غيّر رأيه", {ReturnHandedOverAt: ago(6), ReturnHandedOverBy: courier.UserID,
      MerchantReturnConfirmed: true, ReturnConfirmedAt: ago(5), MerchantRated: true, CourierRated: true}, t3done);
    rate(r3, "merchant", 4); rate(r3, "courier", 5);

    // 4) Partial return waiting for the handoff code.
    const t4 = t3ret;
    const p1 = mk("مرتجع جزئي بانتظار التسليم", 500, Object.assign({Status: "Delivered", DeliveredAt: ago(7), PartialDelivery: true,
      PartialReturnState: "AwaitingHandoff", SettlementMethod: "instapay", SettlementTiming: "delivery", SettlementStatus: "AwaitingMerchant",
      SettlementSubmittedAt: ago(6)}, base));
    put(Object.assign(p1, newReturnHandoffFields_(p1)), t4);

    // 5) Cancelled after the courier accepted.
    const t5 = trip("أوردر ملغي", "Cancelled");
    put(mk("ملغي بعد القبول", 210, Object.assign({Status: "Cancelled", CancelledAt: ago(25)}, {AssignedAt: ago(29)})), t5);

    // 6) Live trip: one order assigned, one picked up.
    // The live trip: 4 pickups (4 different pickup points) and 4 deliveries (4 different customers), nothing collected yet.
    const pk = [[30.0561, 31.3301, "مدينة نصر"], [30.0626, 31.2497, "وسط البلد"], [30.0131, 31.2089, "الجيزة"], [30.0735, 31.2814, "شبرا"]];
    pk.forEach((q, i) => {
      put(mk("جاري " + (i + 1), 150 + i * 40, {Status: "Assigned", AssignedAt: ago(1),
        PickupAddress: DEMO.TAG + " مخزن التجربة " + (i + 1) + "، " + q[2], PickupMapURL: "https://www.google.com/maps?q=" + q[0] + "," + q[1]}), t3);
    });

    out.available = demoCourierSeedAvailable_(merchant);
    out.orders = n;
    Logger.log("تم تجهيز رحلات المندوب التجريبي: " + JSON.stringify(out));
    return {success: true, orders: n, phone: DEMO.COURIER_PHONE};
  });
}

// DEMO ONLY: adds demo orders that are AVAILABLE to take (Status New, no courier) so the demo courier's "available trips" list is not empty.
// Safe to run again: it removes the previous "available" demo orders first. Run demoCourierSeedAvailable from the editor.
const DEMO_CS_AVAIL_TAG = DEMO_CS_TAG + "متاح ";

function demoCourierSeedAvailable_(merchant) {
  const old = readTable_(APP.SHEETS.ORDERS).filter(o => String(o.CustomerName || "").indexOf(DEMO_CS_AVAIL_TAG) === 0);
  const ids = {};
  old.forEach(o => { ids[String(o.OrderID)] = true; });
  demoDeleteRows_(APP.SHEETS.ORDERS, o => !!ids[String(o.OrderID)]);
  const pickup = DEMO.TAG + " مخزن التجربة، مدينة نصر", mapUrl = "https://www.google.com/maps?q=30.0561,31.3301";
  const list = [["أوردر قريب 1", 220, 30.0626, 31.2497, "الزمالك"], ["أوردر قريب 2", 340, 30.0444, 31.2357, "وسط البلد"], ["أوردر قريب 3", 180, 30.0735, 31.2814, "مصر الجديدة"], ["أوردر قريب 4", 450, 30.0131, 31.2089, "الدقي"]];
  list.forEach((x, i) => {
    appendStrict_(APP.SHEETS.ORDERS, {
      OrderID: uniqueOrderID_(readTable_(APP.SHEETS.ORDERS)), MerchantID: merchant.UserID, CustomerName: DEMO_CS_AVAIL_TAG + x[0],
      CustomerPhone: "010000002" + (10 + i), PickupAddress: pickup, PickupMapURL: mapUrl,
      DeliveryAddress: DEMO.TAG + " " + x[4] + "، عنوان تسليم تجريبي", DeliveryLat: x[2], DeliveryLng: x[3],
      TotalAmount: x[1], Status: "New", CourierID: "", TripID: "", TrackToken: newTrackToken_(), DeliveryCode: newDeliveryCode_(),
      CodeAttempts: 0, CreatedAt: new Date(Date.now() - 10 * 60e3).toISOString(), MerchantSettlementConfirmed: false, MerchantReturnConfirmed: false,
      DeliveryFee: APP.SHIPPING_FEE, CourierEarning: APP.COURIER_PROFIT, PlatformFee: APP.PLATFORM_FEE,
      CommissionStatus: "", SettlementStatus: "", MerchantRated: false, CourierRated: false, IsDemo: true
    });
  });
  return list.length;
}

function demoCourierSeedAvailable() {
  adminGuard_();
  return withLock_(() => {
    const merchant = readTable_(APP.SHEETS.USERS).find(u => String(u.Phone) === DEMO.MERCHANT_PHONE && bool_(u.IsDemo));
    if (!merchant) throw new Error("حساب التاجر التجريبي مش موجود. شغّل demoSetup الأول.");
    const n = demoCourierSeedAvailable_(merchant);
    Logger.log("تم إضافة أوردرات متاحة للمندوب التجريبي: " + n);
    return {success: true, available: n};
  });
}

// DEMO ONLY: "available trips" mode. The system never offers new trips to a courier who is already carrying several trips or returns,
// so with the full demoCourierSeed data the demo courier gets no offers. This clears the demoCourierSeed data and leaves only available orders.
// Run demoCourierSeed again to get the full set (trips of every kind) back. Offers also need the operating hours (8:00 to 23:00 Cairo).
function demoCourierModeAvailable() {
  adminGuard_();
  return withLock_(() => {
    const merchant = readTable_(APP.SHEETS.USERS).find(u => String(u.Phone) === DEMO.MERCHANT_PHONE && bool_(u.IsDemo));
    if (!merchant) throw new Error("حساب التاجر التجريبي مش موجود. شغّل demoSetup الأول.");
    const removed = demoCourierSeedWipe_();
    const n = demoCourierSeedAvailable_(merchant);
    Logger.log("تم مسح بيانات التجربة (" + removed + ") وإضافة أوردرات متاحة: " + n);
    return {success: true, removed: removed, available: n};
  });
}

// DEMO ONLY: removes the OLD test orders and trips of the demo courier (everything flagged IsDemo that is not part of demoCourierSeed).
// It never touches real accounts, and never touches orders that no courier took. Run it from the editor once.
function demoCourierCleanOld() {
  adminGuard_();
  return withLock_(() => {
    const courier = readTable_(APP.SHEETS.USERS).find(u => String(u.Phone) === DEMO.COURIER_PHONE && bool_(u.IsDemo));
    if (!courier) throw new Error("حساب المندوب التجريبي مش موجود.");
    const old = readTable_(APP.SHEETS.ORDERS).filter(o => bool_(o.IsDemo) && String(o.CourierID) === String(courier.UserID) &&
      String(o.CustomerName || "").indexOf(DEMO_CS_TAG) !== 0);
    const ids = {}, trips = {};
    old.forEach(o => { ids[String(o.OrderID)] = true; if (o.TripID) trips[String(o.TripID)] = true; });
    const keepTrips = {};
    readTable_(APP.SHEETS.ORDERS).filter(o => String(o.CustomerName || "").indexOf(DEMO_CS_TAG) === 0 && o.TripID).forEach(o => { keepTrips[String(o.TripID)] = true; });
    demoDeleteRows_(APP.SHEETS.RATINGS, r => !!ids[String(r.OrderID)]);
    try { demoDeleteRows_(APP.SHEETS.FINES, r => !!ids[String(r.OrderID)]); } catch (e) {}
    demoDeleteRows_(APP.SHEETS.TRIP_ORDERS, r => !!ids[String(r.OrderID)]);
    demoDeleteRows_(APP.SHEETS.ORDERS, o => !!ids[String(o.OrderID)]);
    // Trips of the demo courier that are now empty (and not ours from demoCourierSeed).
    const left = {};
    readTable_(APP.SHEETS.TRIP_ORDERS).forEach(r => { left[String(r.TripID)] = true; });
    const removedTrips = demoDeleteRows_(APP.SHEETS.TRIPS, t => String(t.CourierID) === String(courier.UserID) && !keepTrips[String(t.TripID)] && !left[String(t.TripID)]);
    Logger.log("تم تنظيف بيانات المندوب التجريبي القديمة: أوردرات " + old.length + "، رحلات " + removedTrips);
    return {success: true, orders: old.length, trips: removedTrips};
  });
}
