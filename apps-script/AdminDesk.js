/**
 * The admin dashboard's data desk: the home page numbers, the tables of every section, one order card and the global search.
 * Everything here only READS. Money comes from the recorded orders and the ledger, never from fixed prices.
 */
var DESK_ACTIVE_ = {New: 0, Offering: 0, Assigned: 1, PickedUp: 2}, DESK_ST_ = {New: 0, Offering: 0, Assigned: 1, PickedUp: 2, Delivered: 3, Returned: 4, Cancelled: 5};
/** An accepted order is late when the pickup takes more than PICK minutes, or the delivery more than DROP minutes after the pickup. */
var DESK_LATE_ = {WAIT: 30, PICK: 60, DROP: 120};
/** How each ledger kind moves the wallet balance (same rules as balanceMove_). DEDUCT only touches the held amount. */
var DESK_SIGN_ = {TOPUP: 1, BONUS: 1, FINE_REFUND: 1, RELEASE: 1, HOLD: -1, CHARGE: -1, FINE: -1, RETURNFEE: -1, DEDUCT: 0};
function deskMs_(v) { var t = Date.parse(String(v || "")); return isNaN(t) ? 0 : t; }
function deskIso_(v) { if (!v) return ""; if (v instanceof Date) return v.toISOString(); return String(v); }
function deskArea_(o) { return orderArea_(o, "delivery"); }
/** Governorate of an area text ("الدقي، الجيزة"), "" when it is not written. */
function deskGov_(area) { var p = String(area || "").split(/[،,\/]/); for (var i = p.length - 1; i >= 0; i--) { var g = wlCanon_(p[i]); if (g) return g; } return ""; }
function deskPerson_(u) { return u ? {id: String(u.UserID), name: shellName_(u), phone: String(u.Phone || ""), role: String(u.Role || "")} : null; }
function deskRealUser_(u) { return !!u && !bool_(u.IsDemo); }
function deskOrders_(users) { return readTable_(APP.SHEETS.ORDERS).filter(function (o) { var c = users[String(o.CourierID || "")]; return shellRealOrder_(o, users) && !(c && bool_(c.IsDemo)); }); }
function deskFined_() { var f = {}; try { readTable_(APP.SHEETS.FINES).forEach(function (x) { if (String(x.Type) === "CANCEL_AFTER_ACCEPT" && String(x.Status) !== "Reversed") f[String(x.OrderID)] = 1; }); } catch (e) {} return f; }
function deskSettled_(o) { return String(o.SettlementStatus) === "Settled" || bool_(o.MerchantSettlementConfirmed); }
function deskDay_(s, d) { s = String(s || ""); return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : d; }
/** Why a running order is late, "" when it is on time. A booked order is counted from its time, not from its creation. */
function deskLate_(o, now) {
  var st = String(o.Status), a = deskMs_(o.AssignedAt), p = deskMs_(o.PickedUpAt), n;
  if (!isDue_(o)) return null;
  if (st === "New" || st === "Offering") { n = Math.floor((now - Math.max(deskMs_(o.CreatedAt), deskMs_(o.ScheduledFor))) / 60000); return n > DESK_LATE_.WAIT ? {k: "wait", min: n, over: n - DESK_LATE_.WAIT} : null; }
  if (st === "Assigned" && a) { n = Math.floor((now - Math.max(a, deskMs_(o.ScheduledFor))) / 60000); return n > DESK_LATE_.PICK ? {k: "pick", min: n, over: n - DESK_LATE_.PICK} : null; }
  if (st === "PickedUp" && p) { n = Math.floor((now - p) / 60000); return n > DESK_LATE_.DROP ? {k: "drop", min: n, over: n - DESK_LATE_.DROP} : null; }
  return null;
}

/** Everything the home page needs for one period and the period it is compared with: compact order rows and money moves; the page adds them up for any filter. */
function adminPanelGetDash(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  var today = cairoDay_(new Date().toISOString()), week = shellDays_(7)[0];
  var to = deskDay_(data.to, today), from = deskDay_(data.from, week); if (from > to) from = to;
  var pto = deskDay_(data.pto, ""), pfrom = deskDay_(data.pfrom, ""), cmp = !!(pto && pfrom && pfrom <= pto);
  var span = function (a, b) { return (Date.parse(b) - Date.parse(a)) / 86400000; };
  if (span(from, to) > 400 || cmp && span(pfrom, pto) > 400) throw new Error("أطول فترة سنة واحدة.");
  var hit = function (iso) { var d = cairoDay_(iso); return !!d && (d >= from && d <= to || cmp && d >= pfrom && d <= pto); };
  var users = usersById_(), all = readTable_(APP.SHEETS.ORDERS), orders = deskOrders_(users), fined = deskFined_(), now = Date.now();
  var M = [], C = [], Z = [], mi = {}, ci = {}, zi = {}, byId = {}, heldAll = 0, run = {0: 0, 1: 0, 2: 0, late: 0};
  var ix = function (id, map, list) { id = String(id || ""); if (!id) return -1; if (map[id] === undefined) { map[id] = list.length; var u = users[id]; list.push([id, shellName_(u) || "-"]); } return map[id]; };
  var zx = function (o) { var a = deskArea_(o); if (zi[a] === undefined) { zi[a] = Z.length; Z.push([a, deskGov_(a)]); } return zi[a]; };
  var rows = [];
  orders.forEach(function (o) {
    var st = String(o.Status), s = DESK_ST_[st]; if (s === undefined) s = 0;
    byId[String(o.OrderID)] = o;
    if (s === 3 && !deskSettled_(o)) heldAll += num_(o.TotalAmount);
    if (s < 3) { run[s]++; if (deskLate_(o, now)) run.late++; }
    var end = s === 3 ? o.DeliveredAt : s === 4 ? (o.ReturnedAt || o.CreatedAt) : s === 5 ? o.CancelledAt : "";
    if (!(s < 3 || hit(o.CreatedAt) || hit(end))) return;
    rows.push([String(o.OrderID), deskMs_(o.CreatedAt), s, ix(o.MerchantID, mi, M), ix(o.CourierID, ci, C), zx(o), num_(o.TotalAmount), num_(o.DeliveryFee), num_(o.CourierEarning),
      deskSettled_(o) ? 1 : 0, deskMs_(o.AssignedAt), deskMs_(o.PickedUpAt), deskMs_(end), (fined[String(o.OrderID)] ? 1 : 0) + (o.PartialReturnState ? 2 : 0)]);
  });
  var profit = adminNetProfit_(users, all), money = [];
  profit.moves.forEach(function (v) {
    if (!hit(v[0])) return;
    var o = byId[v[3]], u = users[v[4]], c = u && String(u.Role) === "courier" ? ix(v[4], ci, C) : o ? ix(o.CourierID, ci, C) : -1;
    money.push([deskMs_(v[0]), NET_PARTS_.indexOf(v[1]), round2_(v[2]), o ? ix(o.MerchantID, mi, M) : -1, c, o ? zx(o) : -1]);
  });
  var wal = {balance: 0, held: 0, debt: 0, on: 0};
  Object.keys(users).forEach(function (k) { var u = users[k]; if (String(u.Role) !== "courier" || bool_(u.IsDemo)) return; var b = num_(u.Balance); if (b < 0) wal.debt += -b; else wal.balance += b; wal.held += num_(u.HeldBalance); if (bool_(u.Available)) wal.on++; });
  var sum = profit.sum([]);
  return {success: true, from: from, to: to, pfrom: cmp ? pfrom : "", pto: cmp ? pto : "", today: today, now: now, rows: rows, money: money, parts: NET_PARTS_, m: M, c: C, z: Z,
    run: run, pending: sum.pending, heldAll: round2_(heldAll), wallets: {balance: round2_(wal.balance), held: round2_(wal.held), debt: round2_(wal.debt), on: wal.on}};
}

/** One order as a table row. */
function deskOrderRow_(o, users, fined, trips, now) {
  var m = users[String(o.MerchantID)], c = users[String(o.CourierID || "")], t = trips && trips[String(o.TripID || "")], st = String(o.Status), l = DESK_ACTIVE_[st] !== undefined ? deskLate_(o, now) : null;
  return {id: String(o.OrderID), at: deskIso_(o.CreatedAt), st: st, fine: !!(fined && fined[String(o.OrderID)]), part: !!o.PartialReturnState, vip: num_(o.DeliveryFee) >= APP.VIP_FEE && !num_(o.HeavyKg) && !bool_(o.IsHeavy) && num_(o.CourierEarning) === APP.VIP_COURIER,
    mid: String(o.MerchantID || ""), merchant: shellName_(m), cid: String(o.CourierID || ""), courier: shellName_(c), customer: String(o.CustomerName || ""), phone: String(o.CustomerPhone || ""),
    area: deskArea_(o), val: num_(o.TotalAmount), fee: num_(o.DeliveryFee), earn: num_(o.CourierEarning), plat: num_(o.PlatformFee), trip: String(o.TripID || ""), tripName: t ? String(t.TripName || "") : "",
    settled: st === "Delivered" ? deskSettled_(o) : null, late: l, end: deskIso_(st === "Delivered" ? o.DeliveredAt : st === "Returned" ? (o.ReturnedAt || "") : st === "Cancelled" ? o.CancelledAt : ""),
    due: isDue_(o) ? "" : deskIso_(o.ScheduledFor)};
}
var DESK_TABLES_ = {
  orders: function (x) { var tr = x.trips(); return deskOrders_(x.users).map(function (o) { return deskOrderRow_(o, x.users, x.fined(), tr, x.now); }); },
  late: function (x) { return DESK_TABLES_.orders(x).filter(function (r) { return !!r.late; }).map(function (r) { r.kind = r.late.k; r.min = r.late.min; r.over = r.late.over; return r; }); },
  returns: function (x) {
    return deskOrders_(x.users).filter(function (o) { return String(o.Status) === "Returned" || !!o.PartialReturnState; }).map(function (o) {
      var full = String(o.Status) === "Returned", done = full ? bool_(o.MerchantReturnConfirmed) : String(o.PartialReturnState) === "Done", r = deskOrderRow_(o, x.users, null, null, x.now);
      return {id: r.id, at: full ? (deskIso_(o.ReturnedAt) || r.at) : (deskIso_(o.DeliveredAt) || r.at), kind: full ? "full" : "part", st: done ? "done" : String(o.PartialReturnState) === "Disputed" ? "disp" : "open", mid: r.mid, merchant: r.merchant, cid: r.cid, courier: r.courier,
        area: r.area, reason: String(o.ReturnReason || ""), fee: num_(o.ReturnFee), cshare: num_(o.ReturnCourierShare), pshare: num_(o.ReturnPlatformShare), backAt: deskIso_(o.ReturnConfirmedAt)};
    });
  },
  trips: function (x) {
    var by = {}; deskOrders_(x.users).forEach(function (o) { var t = String(o.TripID || ""); if (t) (by[t] = by[t] || []).push(o); });
    return readTable_(APP.SHEETS.TRIPS).filter(function (t) { return deskRealUser_(x.users[String(t.CourierID)]) && by[String(t.TripID)]; }).map(function (t) {
      var L = by[String(t.TripID)], a = deskMs_(t.AcceptedAt) || deskMs_(t.CreatedAt), e = deskMs_(t.CompletedAt), n = function (s) { return L.filter(function (o) { return String(o.Status) === s; }).length; };
      return {id: String(t.TripID), name: String(t.TripName || ""), at: deskIso_(t.CreatedAt), st: String(t.Status), cid: String(t.CourierID), courier: shellName_(x.users[String(t.CourierID)]), orders: L.length, ok: n("Delivered"), ret: n("Returned"), can: n("Cancelled"),
        min: e && a ? Math.round((e - a) / 60000) : null, earn: round2_(L.reduce(function (s, o) { return s + (String(o.Status) === "Delivered" ? num_(o.CourierEarning) : 0); }, 0)), end: deskIso_(t.CompletedAt)};
    });
  },
  susp: function (x) {
    return x.people().filter(function (u) { return ["Suspended", "Rejected", "Blocked", "Disabled"].indexOf(String(u.AccountStatus)) >= 0; }).map(function (u) { return {id: String(u.UserID), name: shellName_(u), phone: String(u.Phone || ""), role: String(u.Role), st: String(u.AccountStatus), at: deskIso_(u.CreatedAt), upd: deskIso_(u.UpdatedAt), bal: num_(u.Balance)}; });
  },
  wallets: function (x) {
    var last = {}; readTable_(APP.SHEETS.LEDGER).forEach(function (l) { var k = String(l.UserID), t = deskIso_(l.CreatedAt); if (!last[k] || t > last[k]) last[k] = t; });
    return x.people().filter(function (u) { return String(u.Role) === "courier"; }).map(function (u) { var b = round2_(num_(u.Balance)); return {id: String(u.UserID), name: String(u.Name || ""), phone: String(u.Phone || ""), bal: b, held: round2_(num_(u.HeldBalance)), st: b < 0 ? "debt" : num_(u.HeldBalance) > 0 ? "held" : "ok", since: deskIso_(u.NegativeSince), at: last[String(u.UserID)] || ""}; });
  },
  dues: function (x) {
    var g = {}; deskOrders_(x.users).forEach(function (o) {
      if (String(o.Status) !== "Delivered" || deskSettled_(o) || !(num_(o.TotalAmount) > 0)) return;
      var k = String(o.MerchantID) + "|" + String(o.CourierID || ""), r = g[k] = g[k] || {id: k, mid: String(o.MerchantID), merchant: shellName_(x.users[String(o.MerchantID)]), phone: String((x.users[String(o.MerchantID)] || {}).Phone || ""), cid: String(o.CourierID || ""), courier: shellName_(x.users[String(o.CourierID || "")]), cphone: String((x.users[String(o.CourierID || "")] || {}).Phone || ""), orders: 0, val: 0, at: ""};
      var d = deskIso_(o.DeliveredAt); r.orders++; r.val = round2_(r.val + num_(o.TotalAmount)); if (d && (!r.at || d < r.at)) r.at = d; if (String(o.SettlementStatus) === "Disputed") r.disp = 1;
    });
    return Object.keys(g).map(function (k) { var r = g[k]; r.hours = r.at ? Math.floor((x.now - deskMs_(r.at)) / 3600000) : 0; r.st = r.disp ? "disp" : r.hours >= 48 ? "late" : "open"; return r; });
  },
  settle: function (x) {
    return deskOrders_(x.users).filter(function (o) { var s = String(o.SettlementStatus || ""); return s && s !== "None" && num_(o.TotalAmount) > 0 && ["PickedUp", "Delivered"].indexOf(String(o.Status)) >= 0; }).map(function (o) {
      var s = deskSettled_(o) ? "Settled" : String(o.SettlementStatus); return {id: String(o.OrderID), at: deskIso_(o.SettlementConfirmedAt || o.SettlementSubmittedAt || o.DeliveredAt || o.PickedUpAt), st: s === "Settled" ? "done" : s === "Disputed" ? "disp" : s === "AwaitingMerchant" ? "merchant" : "courier",
        mid: String(o.MerchantID), merchant: shellName_(x.users[String(o.MerchantID)]), cid: String(o.CourierID || ""), courier: shellName_(x.users[String(o.CourierID || "")]), val: num_(o.TotalAmount), method: String(o.SettlementMethod || ""), ref: String(o.SettlementProofRef || "")};
    });
  },
  disp: function (x) {
    return deskOrders_(x.users).filter(function (o) { return !!o.DisputeOpenedAt || String(o.SettlementStatus) === "Disputed"; }).map(function (o) {
      return {id: String(o.OrderID), at: deskIso_(o.DisputeOpenedAt), st: String(o.SettlementStatus) === "Disputed" ? "open" : "closed", by: String(o.DisputeBy || ""), mid: String(o.MerchantID), merchant: shellName_(x.users[String(o.MerchantID)]), cid: String(o.CourierID || ""), courier: shellName_(x.users[String(o.CourierID || "")]), val: num_(o.TotalAmount), note: String(o.DisputeNote || ""), dec: String(o.DisputeDecisionNote || "")};
    });
  },
  fines: function (x) {
    return readTable_(APP.SHEETS.FINES).filter(function (f) { return deskRealUser_(x.users[String(f.UserID)]); }).map(function (f) { var u = x.users[String(f.UserID)]; return {id: String(f.FineID), at: deskIso_(f.CreatedAt), pid: String(f.UserID), name: shellName_(u), role: String(u.Role), kind: String(f.Type), val: num_(f.Amount), st: String(f.Status), oid: String(f.OrderID || ""), end: deskIso_(f.ReviewedAt), note: String(f.ReviewNote || "")}; });
  },
  ledger: function (x) {
    return readTable_(APP.SHEETS.LEDGER).filter(function (l) { return deskRealUser_(x.users[String(l.UserID)]); }).map(function (l) {
      var t = String(l.Type), a = num_(l.Amount), k = DESK_SIGN_[t], after = num_(l.BalanceAfter), u = x.users[String(l.UserID)];
      return {id: String(l.LedgerID), at: deskIso_(l.CreatedAt), pid: String(l.UserID), name: shellName_(u), kind: t, val: k ? round2_(k * a) : 0, amt: a, before: k === undefined ? null : round2_(after - k * a), after: after, held: num_(l.HeldAfter), oid: String(l.OrderID || ""), ref: String(l.Reference || "")};
    });
  },
  levels: function (x) {
    var st = shellOrderStats_(x.users), n = APP.LEVELS.map(function (l) { return l.name; });
    return x.people().filter(function (u) { return String(u.Role) === "courier"; }).map(function (u) { var d = (st[String(u.UserID)] || {}).delivered || 0, l = levelFor_(d); return {id: String(u.UserID), name: String(u.Name || ""), phone: String(u.Phone || ""), n: d, kind: l.name, no: n.indexOf(l.name) + 1, next: l.next ? l.next.name : "", left: l.next ? l.next.min - d : null, cap: l.cap, at: deskIso_(u.CreatedAt)}; });
  },
  zones: function (x) {
    var g = {}; deskOrders_(x.users).forEach(function (o) { var a = deskArea_(o), r = g[a] = g[a] || {id: a, area: a, kind: deskGov_(a), orders: 0, ok: 0, ret: 0, can: 0, fee: 0, at: ""}, s = String(o.Status), d = deskIso_(o.CreatedAt); r.orders++; if (s === "Delivered") r.ok++; else if (s === "Returned") r.ret++; else if (s === "Cancelled") r.can++; r.fee += num_(o.DeliveryFee); if (d > r.at) r.at = d; });
    return Object.keys(g).map(function (k) { var r = g[k]; r.rate = r.ok + r.ret ? Math.round(r.ok * 1000 / (r.ok + r.ret)) / 10 : null; r.fee = round2_(r.fee); return r; });
  }
};
/** Default order of each table: [column, 1 up / -1 down]. */
var DESK_SORT_ = {late: ["over", -1], dues: ["at", 1], wallets: ["bal", 1], levels: ["n", -1], zones: ["orders", -1]};
/** One page of any table: search, state, kind, person and dates are applied here so nothing is cut before the filter. */
function adminPanelGetTable(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  var name = String(data.t || ""), f = Object.prototype.hasOwnProperty.call(DESK_TABLES_, name) ? DESK_TABLES_[name] : null;
  if (!f) throw new Error("القسم غير موجود.");
  var users = usersById_(), fined = null, x = {users: users, now: Date.now(), fined: function () { return fined || (fined = deskFined_()); }, trips: function () { var t = {}; readTable_(APP.SHEETS.TRIPS).forEach(function (r) { t[String(r.TripID)] = r; }); return t; },
    people: function () { return Object.keys(users).map(function (k) { return users[k]; }).filter(function (u) { return deskRealUser_(u) && String(u.Role) !== "admin"; }); }};
  var L = f(x), q = wlNorm_(data.q), st = String(data.st || ""), kind = String(data.kind || ""), pid = String(data.pid || ""), from = deskDay_(data.from, ""), to = deskDay_(data.to, ""), counts = {}, kinds = {};
  L = L.filter(function (r) {
    if (pid && [r.mid, r.cid, r.pid, r.id].indexOf(pid) < 0) return false;
    if (from || to) { var d = cairoDay_(r.at); if (!d || from && d < from || to && d > to) return false; }
    if (q && !Object.keys(r).some(function (k) { return typeof r[k] === "string" && r[k] && wlNorm_(r[k]).indexOf(q) >= 0; })) return false;
    return true;
  });
  L.forEach(function (r) { if (r.kind !== undefined) kinds[r.kind] = (kinds[r.kind] || 0) + 1; });
  if (kind) L = L.filter(function (r) { return String(r.kind) === kind; });
  L.forEach(function (r) { if (r.st !== undefined) counts[r.st] = (counts[r.st] || 0) + 1; });
  if (st) { var S = st.split(","); L = L.filter(function (r) { return S.indexOf(String(r.st)) >= 0; }); }
  var so = DESK_SORT_[name] || ["at", -1], key = String(data.sort || so[0]), dir = data.sort ? (Number(data.dir) === 1 ? 1 : -1) : so[1];
  L.sort(function (a, b) { var p = a[key], r = b[key]; if (p === null || p === undefined || p === "") return r === null || r === undefined || r === "" ? 0 : 1; if (r === null || r === undefined || r === "") return -1; return (typeof p === "number" && typeof r === "number" ? p - r : String(p).localeCompare(String(r), "ar")) * dir; });
  var sums = {}; L.forEach(function (r) { ["val", "fee", "earn", "bal", "held", "pshare", "orders"].forEach(function (k) { if (typeof r[k] === "number") sums[k] = round2_((sums[k] || 0) + r[k]); }); });
  var size = data.all ? 5000 : 50, pages = Math.max(1, Math.ceil(L.length / size)), page = Math.min(pages, Math.max(1, Number(data.page) || 1));
  var out = {success: true, t: name, total: L.length, page: page, pages: pages, counts: counts, kinds: kinds, sums: sums, rows: L.slice((page - 1) * size, page * size)};
  if (name === "zones") out.price = {fee: APP.SHIPPING_FEE, base: APP.WEIGHT_BASE_KG, max: APP.WEIGHT_MAX_KG, extra: APP.WEIGHT_EXTRA_FEE, extraCourier: APP.WEIGHT_EXTRA_COURIER, vip: APP.VIP_FEE, vipCourier: APP.VIP_COURIER, courier: APP.COURIER_PROFIT, ret: APP.RETURN_FEE, retCourier: APP.RETURN_COURIER_SHARE, cancel: APP.FINE.MERCHANT_CANCEL, cancelCourier: APP.FINE.MERCHANT_CANCEL_COURIER_SHARE};
  if (name === "levels") out.levels = APP.LEVELS;
  if (name === "late") out.rule = DESK_LATE_;
  return out;
}

/** One order with its people, money and timeline. */
function adminPanelGetOrderCard(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  var id = String(data.orderID || ""), o = readTable_(APP.SHEETS.ORDERS).filter(function (r) { return String(r.OrderID) === id; })[0];
  if (!o) throw new Error("الأوردر غير موجود.");
  var users = usersById_(), trips = {}; readTable_(APP.SHEETS.TRIPS).forEach(function (t) { trips[String(t.TripID)] = t; });
  var r = deskOrderRow_(o, users, deskFined_(), trips, Date.now()), st = String(o.Status), tl = [["created", o.CreatedAt], ["accepted", o.AssignedAt], ["arrived", o.PickupArrivedAt], ["picked", o.PickedUpAt], ["door", o.DoorArrivedAt]];
  tl.push(st === "Cancelled" ? ["cancelled", o.CancelledAt] : st === "Returned" ? ["returned", o.ReturnedAt] : ["delivered", o.DeliveredAt]);
  if (o.PartialReturnState || st === "Returned") tl.push(["back", o.ReturnConfirmedAt]);
  if (st !== "Cancelled" && st !== "Returned" && num_(o.TotalAmount) > 0) tl.push(["settled", deskSettled_(o) ? (o.SettlementConfirmedAt || o.DeliveredAt) : ""]);
  r.mphone = String((users[r.mid] || {}).Phone || ""); r.cphone = String((users[r.cid] || {}).Phone || ""); r.from = orderArea_(o, "pickup"); r.address = String(o.DeliveryAddress || ""); r.pickup = String(o.PickupAddress || "");
  r.free = bool_(o.CommissionFree); r.com = String(o.CommissionStatus || ""); r.sst = deskSettled_(o) ? "Settled" : String(o.SettlementStatus || ""); r.method = String(o.SettlementMethod || ""); r.reason = String(o.ReturnReason || ""); r.kg = num_(o.HeavyKg) || 0;
  r.collect = round2_(collectFromCustomer_(o)); r.payer = String(o.ShippingPayer || ""); r.track = trackUrl_(o.TrackToken); r.ledger = readTable_(APP.SHEETS.LEDGER).filter(function (l) { return String(l.OrderID) === id; }).slice(-12).map(function (l) { return {kind: String(l.Type), amt: num_(l.Amount), name: shellName_(users[String(l.UserID)]), at: deskIso_(l.CreatedAt)}; });
  r.tl = tl.map(function (t) { return [t[0], deskIso_(t[1])]; });
  return {success: true, order: r};
}

/** Global search: people, orders and trips by name, phone or number. */
function adminPanelGetFind(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  var q = wlNorm_(data.q), users = usersById_(); if (q.length < 2) return {success: true, people: [], orders: [], trips: []};
  var has = function () { for (var i = 0; i < arguments.length; i++) if (arguments[i] && wlNorm_(arguments[i]).indexOf(q) >= 0) return true; return false; };
  var people = Object.keys(users).map(function (k) { return users[k]; }).filter(function (u) { return deskRealUser_(u) && String(u.Role) !== "admin" && has(u.StoreName, u.Name, u.Phone, u.Email, u.UserID); }).slice(0, 8).map(deskPerson_);
  var orders = deskOrders_(users).filter(function (o) { return has(o.OrderID, o.CustomerName, o.CustomerPhone, o.TripID); }).sort(function (a, b) { return deskMs_(b.CreatedAt) - deskMs_(a.CreatedAt); }).slice(0, 8).map(function (o) { return deskOrderRow_(o, users, null, null, Date.now()); });
  var trips = readTable_(APP.SHEETS.TRIPS).filter(function (t) { return deskRealUser_(users[String(t.CourierID)]) && has(t.TripID, t.TripName); }).slice(-6).reverse().map(function (t) { return {id: String(t.TripID), name: String(t.TripName || ""), courier: shellName_(users[String(t.CourierID)]), st: String(t.Status)}; });
  return {success: true, people: people, orders: orders, trips: trips};
}
