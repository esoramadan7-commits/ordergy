/**
 * ORDERGY admin shell: read-only data functions for the side-menu sections.
 * Nothing here writes to any sheet. Every function needs an admin session token.
 * Demo accounts (IsDemo) and their orders are left out of every number.
 * Depends on helpers already in Code.gs: readTable_, authRequireSession_, usersById_, cairoDay_, num_, bool_, round2_,
 * contestCfg_, contestRange_, contestCounts_, contestRank_, and rchPounds_ from Recharge.gs.
 */

function shellDays_(n) {
  var out = [];
  for (var i = n - 1; i >= 0; i--) out.push(cairoDay_(new Date(Date.now() - i * 86400000).toISOString()));
  return out;
}
function shellRealOrder_(o, users) {
  if (bool_(o.IsDemo)) return false;
  var m = users[String(o.MerchantID)];
  if (m && bool_(m.IsDemo)) return false;
  return true;
}
function shellName_(u) { return u ? String(u.StoreName || u.Name || "") : ""; }

/** Counters for the menu badges. */
function adminPanelGetNav(data) {
  authRequireSession_((data || {}).token, "admin");
  var complaints = 0, recharge = 0;
  readTable_(APP.SHEETS.COMPLAINTS).forEach(function (c) {
    if (complaintWaits_(c)) complaints++;
  });
  try { readTable_(RCH.SHEETS.REQ).forEach(function (r) { if (String(r.Status) === "ManualReview") recharge++; }); } catch (e) { recharge = 0; }
  var joiners = 0; try { joiners = joinersList_().length; } catch (e) { joiners = 0; }
  var docs = 0; try { docs = docReviewList_().length; } catch (e) { docs = 0; }
  return {success: true, complaints: complaints, recharge: recharge, joiners: joiners, docs: docs, playLink: !!((ogSiteRead_().links || {}).googleplay)};
}

/**
 * The owner's real net profit per day, read from the money that actually moved (never from fixed prices):
 * + commission taken from couriers' wallets, + the platform's share of returns, + courier cancel fees, + fines that were paid
 * - the couriers' share of those fines, - daily bonuses, - referral earnings, - contest prizes.
 * A courier's free launch orders move no money, so they never appear here; their count and value are returned apart (waived).
 * Commission still held on orders that are not settled yet is not profit: it is returned as pending.
 */
var NET_PARTS_ = ["commission", "returns", "cancelFees", "fines", "fineShares", "bonuses", "referrals", "prizes"];
function adminNetProfit_(users, orders) {
  var days = {}, demoOrder = {}, waived = {}, pending = 0;
  var demo = function (id) { var u = users[String(id)]; return !!(u && bool_(u.IsDemo)); };
  var moves = [];   // the same amounts one by one (time, part, value, order, person), for the filters of the home page
  var add = function (at, part, v, orderID, userID) { var d = cairoDay_(at); if (!d || !v) return; moves.push([at, part, v, String(orderID || ""), String(userID || "")]); var r = days[d] = days[d] || {}; r[part] = (r[part] || 0) + v; };
  orders.forEach(function (o) {
    if (!shellRealOrder_(o, users) || demo(o.CourierID)) { demoOrder[String(o.OrderID)] = 1; return; }
    if (String(o.CommissionStatus) === "Held") pending += num_(o.CommissionHeld) || orderPlatformFee_(o);
    if (bool_(o.CommissionFree) && String(o.Status) === "Delivered") { var d = cairoDay_(o.DeliveredAt); if (d) { var w = waived[d] = waived[d] || {n: 0, v: 0}; w.n++; w.v += orderPlatformFee_(o); } }
  });
  var skip = function (userID, orderID) { return demo(userID) || !!demoOrder[String(orderID || "")]; };
  readTable_(APP.SHEETS.LEDGER).forEach(function (l) {
    if (skip(l.UserID, l.OrderID)) return;
    var t = String(l.Type), ref = String(l.Reference || ""), a = Math.abs(num_(l.Amount));
    if (t === "DEDUCT") add(l.CreatedAt, "commission", a, l.OrderID, l.UserID);
    else if (t === "RETURNFEE") add(l.CreatedAt, ref === "courier-cancel-fee" ? "cancelFees" : "returns", a, l.OrderID, l.UserID);
    else if (t === "BONUS") add(l.CreatedAt, "bonuses", -a, "", l.UserID);
    else if (t === "TOPUP" && /^merchant-(wait|cancel)-fee-share/.test(ref)) add(l.CreatedAt, "fineShares", -a, l.OrderID, l.UserID);
  });
  try { readTable_(APP.SHEETS.FINES).forEach(function (f) { if (String(f.Status) === "Paid" && !skip(f.UserID, f.OrderID)) add(f.ReviewedAt || f.CreatedAt, "fines", num_(f.Amount), f.OrderID, f.UserID); }); } catch (e) {}
  try { readTable_(APP.SHEETS.REFERRALS).forEach(function (r) { if (["Accrued", "Paid"].indexOf(String(r.Status)) >= 0 && !skip(r.ReferrerID, r.OrderID)) add(r.CreatedAt, "referrals", -num_(r.Amount), r.OrderID, r.ReferrerID); }); } catch (e) {}
  try { ogTrfRows_().forEach(function (r) { if (/^contest:/.test(String(r.Note || "")) && ["Requested", "Done"].indexOf(String(r.Status)) >= 0 && !demo(r.UserID)) add(r.CreatedAt, "prizes", -(Number(r.Amount) || 0), "", r.UserID); }); } catch (e) {}
  return {
    moves: moves,
    sum: function (list) {
      var out = {total: 0, parts: {}, waived: {count: 0, amount: 0}, pending: round2_(pending)};
      NET_PARTS_.forEach(function (k) { out.parts[k] = 0; });
      list.forEach(function (d) {
        if (days[d]) NET_PARTS_.forEach(function (k) { out.parts[k] += days[d][k] || 0; });
        if (waived[d]) { out.waived.count += waived[d].n; out.waived.amount += waived[d].v; }
      });
      NET_PARTS_.forEach(function (k) { out.parts[k] = round2_(out.parts[k]); out.total += out.parts[k]; });
      out.total = round2_(out.total); out.waived.amount = round2_(out.waived.amount);
      return out;
    }
  };
}

/** Reports. data.days: 7, 30 or 90 (default 7). */
function adminPanelGetReports(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  var n = [7, 30, 90].indexOf(Number(data.days)) >= 0 ? Number(data.days) : 7;
  var days = shellDays_(n), first = days[0];
  var prevDays = {};
  for (var i = 1; i <= n; i++) prevDays[cairoDay_(new Date(Date.now() - (n - 1 + i) * 86400000).toISOString())] = 1;
  var users = usersById_();
  var perDay = {};
  days.forEach(function (d) { perDay[d] = {created: 0, delivered: 0}; });
  var st = {Delivered: 0, Returned: 0, Cancelled: 0, CancelledFine: 0, Active: 0}, prevCreated = 0, created = 0;
  var collected = 0, settled = 0, delivFees = 0;
  var merch = {}, cour = {}, orders = readTable_(APP.SHEETS.ORDERS), fined = {};
  try { readTable_(APP.SHEETS.FINES).forEach(function (f) { if (String(f.Type) === "CANCEL_AFTER_ACCEPT" && String(f.Status) !== "Reversed") fined[String(f.OrderID)] = 1; }); } catch (e) {}
  orders.forEach(function (o) {
    if (!shellRealOrder_(o, users)) return;
    var cd = cairoDay_(o.CreatedAt);
    if (cd && prevDays[cd]) prevCreated++;
    if (cd && perDay[cd]) {
      perDay[cd].created++; created++;
      var s = String(o.Status);
      if (s === "Delivered") st.Delivered++; else if (s === "Returned") st.Returned++; else if (s === "Cancelled") { st.Cancelled++; if (fined[String(o.OrderID)]) st.CancelledFine++; } else st.Active++;
    }
    var dd = String(o.Status) === "Delivered" ? cairoDay_(o.DeliveredAt) : "";
    if (dd && perDay[dd]) {
      perDay[dd].delivered++;
      var amt = num_(o.TotalAmount);
      collected += amt;
      if (String(o.SettlementStatus) === "Settled" || bool_(o.MerchantSettlementConfirmed)) settled += amt;
      var mid = String(o.MerchantID), m = merch[mid] = merch[mid] || {name: shellName_(users[mid]), orders: 0, value: 0};
      m.orders++; m.value += amt;
      if (o.CourierID) { var cid = String(o.CourierID), c = cour[cid] = cour[cid] || {name: shellName_(users[cid]), delivered: 0, returned: 0}; c.delivered++; }
    }
    if (String(o.Status) === "Returned" && o.CourierID) {
      var rd = cairoDay_(o.ReturnedAt || o.CreatedAt);
      if (rd && perDay[rd]) { var cid2 = String(o.CourierID), c2 = cour[cid2] = cour[cid2] || {name: shellName_(users[cid2]), delivered: 0, returned: 0}; c2.returned++; }
    }
  });
  // courier top-ups: the old manual flow plus the automatic flow
  var topCount = 0, topSum = 0, topReview = 0;
  try {
    readTable_(APP.SHEETS.TOPUPS).forEach(function (t) {
      var d = cairoDay_(t.ReviewedAt || t.CreatedAt);
      if (!d || !perDay[d]) return;
      if (["Credited", "Approved", "Completed"].indexOf(String(t.Status)) >= 0) { topCount++; topSum += num_(t.CreditedAmount) || num_(t.Amount); }
    });
  } catch (e) {}
  try {
    readTable_(RCH.SHEETS.REQ).forEach(function (r) {
      var d = cairoDay_(r.CompletedAt || r.CreatedAt);
      if (!d || !perDay[d]) return;
      if (String(r.Status) === "Completed") { topCount++; topSum += rchPounds_(r.AmountPiasters); }
      else if (String(r.Status) === "ManualReview") topReview++;
    });
  } catch (e) {}
  var profit = adminNetProfit_(users, orders), net = profit.sum(days);
  net.previous = profit.sum(Object.keys(prevDays)).total;
  var deliveredN = st.Delivered, closed = st.Delivered + st.Returned;
  return {
    success: true, days: n, from: first, to: days[days.length - 1],
    orders: {created: created, previous: prevCreated, delivered: st.Delivered, returned: st.Returned, cancelled: st.Cancelled, cancelledFine: st.CancelledFine, active: st.Active,
      deliveredRate: closed ? Math.round(st.Delivered * 100 / closed) : null},
    net: net,
    perDay: days.map(function (d) { return {day: d, created: perDay[d].created, delivered: perDay[d].delivered, net: profit.sum([d]).total}; }),
    cash: {collected: round2_(collected), settled: round2_(settled), remaining: round2_(collected - settled)},
    topups: {count: topCount, amount: round2_(topSum), review: topReview},
    topMerchants: Object.keys(merch).map(function (k) { return merch[k]; }).sort(function (a, b) { return b.orders - a.orders || b.value - a.value; }).slice(0, 5)
      .map(function (m) { return {name: m.name, orders: m.orders, value: round2_(m.value)}; }),
    topCouriers: Object.keys(cour).map(function (k) { return cour[k]; }).sort(function (a, b) { return b.delivered - a.delivered; }).slice(0, 5)
      .map(function (c) { return {name: c.name, delivered: c.delivered, rate: (c.delivered + c.returned) ? Math.round(c.delivered * 100 / (c.delivered + c.returned)) : null}; })
  };
}

function shellOrderStats_(users) {
  var since = Date.now() - 30 * 86400000, all = {}, recent = {};
  readTable_(APP.SHEETS.ORDERS).forEach(function (o) {
    if (!shellRealOrder_(o, users)) return;
    [["MerchantID"], ["CourierID"]].forEach(function (k) {
      var id = String(o[k[0]] || ""); if (!id) return;
      var a = all[id] = all[id] || {total: 0, delivered: 0, last30: 0};
      a.total++;
      if (String(o.Status) === "Delivered") { a.delivered++; var t = Date.parse(String(o.DeliveredAt || "")); if (!isNaN(t) && t >= since) a.last30++; }
    });
  });
  return all;
}
function shellRatings_() {
  var r = {};
  try { readTable_(APP.SHEETS.RATINGS).forEach(function (x) { var id = String(x.TargetID), s = num_(x.Stars); if (!id || !s) return; var a = r[id] = r[id] || {sum: 0, n: 0}; a.sum += s; a.n++; }); } catch (e) {}
  return r;
}

function adminPanelGetCouriers(data) {
  authRequireSession_((data || {}).token, "admin");
  var users = usersById_(), stats = shellOrderStats_(users), rt = shellRatings_();
  var list = Object.keys(users).map(function (k) { return users[k]; }).filter(function (u) { return String(u.Role) === "courier" && !bool_(u.IsDemo); })
    .map(function (u) {
      var id = String(u.UserID), s = stats[id] || {total: 0, delivered: 0, last30: 0}, r = rt[id];
      return {userID: id, name: String(u.Name || ""), phone: String(u.Phone || ""), governorate: String(u.Governorate || ""), gender: String((courierDossierRead_(id) || {}).gender || ""), status: String(u.AccountStatus || ""),
        available: bool_(u.Available), balance: round2_(num_(u.Balance)), held: round2_(num_(u.HeldBalance)), delivered: s.delivered, last30: s.last30,
        rating: r ? Math.round(r.sum / r.n * 10) / 10 : null, ratings: r ? r.n : 0, createdAt: String(u.CreatedAt || "")};
    }).sort(function (a, b) { return b.last30 - a.last30 || b.delivered - a.delivered; });
  return {success: true, total: list.length, couriers: list.slice(0, 300)};
}

function adminPanelGetMerchants(data) {
  authRequireSession_((data || {}).token, "admin");
  var users = usersById_(), stats = shellOrderStats_(users), rt = shellRatings_();
  var list = Object.keys(users).map(function (k) { return users[k]; }).filter(function (u) { return String(u.Role) === "merchant" && !bool_(u.IsDemo); })
    .map(function (u) {
      var id = String(u.UserID), s = stats[id] || {total: 0, delivered: 0, last30: 0}, r = rt[id];
      return {store: String(u.StoreName || ""), name: String(u.Name || ""), phone: String(u.Phone || ""), type: String(u.BusinessType || ""), status: String(u.AccountStatus || ""),
        orders: s.total, delivered: s.delivered, last30: s.last30, rating: r ? Math.round(r.sum / r.n * 10) / 10 : null, createdAt: String(u.CreatedAt || "")};
    }).sort(function (a, b) { return b.last30 - a.last30 || b.orders - a.orders; });
  return {success: true, total: list.length, merchants: list.slice(0, 300)};
}

/** The messages of one complaint, oldest first. An old reply that was saved before the thread existed is added at the start. */
function complaintThread_(c) {
  var th = []; try { th = JSON.parse(String(c.ThreadJSON || "[]")) || []; } catch (e) {}
  if (String(c.AdminReply || "").trim() && !th.some(function (t) { return t.who === "a"; })) th.unshift({who: "a", text: String(c.AdminReply), at: String(c.DecidedAt || c.UpdatedAt || c.CreatedAt || "")});
  return th;
}
/** New = still open and the last word is the user's (no admin reply yet, or the user wrote again after it). */
function complaintWaits_(c) {
  if (["Open", "Pending", "New", ""].indexOf(String(c.Status || "")) < 0) return false;
  var th = complaintThread_(c);
  return !th.length || th[th.length - 1].who !== "a";
}
function complaintTell_(c, key, title, body) {
  var uid = String(c.UserID || ""), id = String(c.ComplaintID);
  if (!uid) return;
  ogSigQueue_([uid]);
  ogPushQueue_(function () { sendPush_({eventId: "cmp-" + id + "-" + key, userID: uid, orderRef: String(c.OrderID || ""), open: "home", stage: "general", occurredAt: Date.now(), title: title, body: body}); });
}
function complaintGet_(id) {
  var c = readTable_(APP.SHEETS.COMPLAINTS).find(function (x) { return String(x.ComplaintID) === String(id || ""); });
  if (!c) throw new Error("الشكوى غير موجودة.");
  return c;
}
/** The admin opened a complaint: its owner sees "تمت المراجعة", even before any reply. The first opening counts. */
function adminComplaintOpen(data) {
  data = data || {};
  crmPass_("help");
  authRequireSession_(data.token, "admin");
  ensureColumns_(APP.SHEETS.COMPLAINTS, ["SeenAt", "ThreadJSON"]);
  return withLock_(function () {
    var c = complaintGet_(data.id);
    if (c.SeenAt) return {success: true, seenAt: String(c.SeenAt)};
    var now = authNow_();
    updateRowWhere_(APP.SHEETS.COMPLAINTS, function (x) { return String(x.ComplaintID) === String(c.ComplaintID); }, {SeenAt: now});
    complaintTell_(c, "seen", "الإدارة بتراجع شكوتك", "شكوتك وصلت للإدارة وبتتراجع دلوقتي. هنرد عليك في أقرب وقت.");
    return {success: true, seenAt: now};
  });
}
/** The admin reply from the dashboard. It lands in the complaint page of the courier or the merchant at once. close = also mark it solved. */
function adminComplaintReply(data) {
  data = data || {};
  crmPass_("help");
  authRequireSession_(data.token, "admin");
  var text = cleanText_(data.text, 500);
  if (!text) throw new Error("اكتب الرد.");
  ensureColumns_(APP.SHEETS.COMPLAINTS, ["SeenAt", "ThreadJSON"]);
  return withLock_(function () {
    var c = complaintGet_(data.id), now = authNow_(), th = complaintThread_(c), ch = {};
    th.push({who: "a", text: text, at: now});
    ch = {ThreadJSON: JSON.stringify(th.slice(-30)), AdminReply: text, SeenAt: String(c.SeenAt || now), UpdatedAt: now};
    if (data.close === true) { ch.Status = "Closed"; ch.DecidedAt = now; }
    updateRowWhere_(APP.SHEETS.COMPLAINTS, function (x) { return String(x.ComplaintID) === String(c.ComplaintID); }, ch);
    complaintTell_(c, "r" + th.length, data.close === true ? "شكوتك اتحلّت" : "رد الإدارة على شكوتك", text);
    return {success: true, thread: th, status: ch.Status || String(c.Status || "Open"), seenAt: ch.SeenAt};
  });
}

function adminPanelGetComplaints(data) {
  authRequireSession_((data || {}).token, "admin");
  var users = usersById_();
  var rows = readTable_(APP.SHEETS.COMPLAINTS).map(function (c) {
    var u = users[String(c.UserID)] || {};
    return {id: String(c.ComplaintID), who: shellName_(u) || String(u.Name || ""), role: String(u.Role || ""), category: String(c.Category || ""), reason: String(c.Reason || ""),
      orderID: String(c.OrderID || ""), targetName: String(c.TargetName || ""), attachments: String(c.AttachmentURLs || "").split(/[\n,]+/).map(function (u) { var m = String(u).match(/\/d\/([A-Za-z0-9_-]{10,})/); return m ? m[1] : ""; }).filter(function (x) { return !!x; }), description: String(c.Description || "").split("\n— رد المندوب:")[0].slice(0, 1000), seenAt: String(c.SeenAt || ""), waits: complaintWaits_(c), thread: complaintThread_(c), status: String(c.Status || ""), reply: String(c.AdminReply || "").slice(0, 300),
      decision: String(c.Decision || ""), createdAt: String(c.CreatedAt || "")};
  }).sort(function (a, b) { return String(b.createdAt).localeCompare(String(a.createdAt)); });
  var wait = rows.filter(function (r) { return r.waits; });
  return {success: true, total: rows.length, open: wait.length, complaints: wait.slice(0, 200).concat(rows.filter(function (r) { return !r.waits; }).slice(0, 150))};
}

function adminPanelGetContests(data) {
  authRequireSession_((data || {}).token, "admin");
  var orders = readTable_(APP.SHEETS.ORDERS), users = usersById_(), out = [];
  ["weekly", "monthly"].forEach(function (kind) {
    var cfg = contestCfg_(kind), rg = contestRange_(kind, new Date().toISOString());
    var rows = contestRank_(contestCounts_(orders, users, rg.start, rg.end, ""), users);
    out.push({kind: kind, goal: cfg.goal, prize: cfg.prize, start: rg.start, end: rg.end,
      board: rows.slice(0, 10).map(function (r) { return {rank: r.rank, name: r.name, delivered: r.delivered, reached: r.delivered >= cfg.goal}; })});
  });
  return {success: true, contests: out};
}

/** Recharge requests and incoming transfers (read-only list). Amounts in pounds. */
function adminPanelGetRecharges(data) {
  authRequireSession_((data || {}).token, "admin");
  var users = usersById_(), reqs = [], trfs = [], devs = [];
  try {
    reqs = readTable_(RCH.SHEETS.REQ).sort(function (a, b) { return String(b.CreatedAt).localeCompare(String(a.CreatedAt)); }).slice(0, 40).map(function (r) {
      return {rechargeID: String(r.RechargeID), displayNo: String(r.DisplayNo || ""), courier: String((users[String(r.CourierID)] || {}).Name || ""), amount: rchPounds_(r.AmountPiasters),
        provider: String(r.Provider || ""), status: String(r.Status || ""), at: String(r.CreatedAt || ""), mode: String(r.Mode || "")};
    });
    trfs = readTable_(RCH.SHEETS.TRF).sort(function (a, b) { return String(b.ReceivedAt).localeCompare(String(a.ReceivedAt)); }).slice(0, 40).map(function (t) {
      return {transferID: String(t.TransferID), amount: rchPounds_(t.AmountPiasters), provider: String(t.Provider || ""), sender: String(t.Sender || ""), status: String(t.VerifyStatus || ""),
        used: String(t.Used) === "Y", at: String(t.ReceivedAt || ""), mode: String(t.Mode || "")};
    });
    devs = readTable_(RCH.SHEETS.DEV).map(function (d) { return {label: String(d.Label || ""), lastSeenAt: String(d.LastSeenAt || ""), battery: String(d.BatteryPct || "")}; });
  } catch (e) {}
  var act = null;
  try { act = rchActivationStatus_(); } catch (e) {}
  return {success: true, mode: rchMode_(), activation: act, requests: reqs, transfers: trfs, devices: devs};
}

/* ---------- "منضمين جدد": new merchant/courier signups waiting for the WhatsApp group invite ----------
   Only accounts created after JOIN_LIST_SINCE_ show. "اتبعت" stores a per-user script property (JS_<userID>) and the row disappears. */
var JOIN_LIST_SINCE_ = "2026-11-27T22:24:34Z";
function joinPhoneWa_(p) {
  var d = String(p || "").replace(/[^0-9]/g, "");
  if (d.indexOf("00") === 0) d = d.slice(2);
  if (d.indexOf("0") === 0) d = "20" + d.slice(1);
  else if (d.length === 10 && d.charAt(0) === "1") d = "20" + d;
  return d;
}
function joinInviteText_(role, name, link) {
  var first = String(name || "").trim().split(/\s+/)[0] || "";
  if (role === "courier") {
    return "أهلاً بيك يا كابتن " + first + " نورت عيلة أوردرجي 👋🤎\nإن شاء الله تكون بداية خير ليك معانا وتحقق مكاسب كويسة، وربنا يحفظ طريقك واحنا في ضهرك دايماً 🤎💪🏻\nده جروب خاص بمناديب أوردرجي في القاهرة والجيزة، انضم للجروب عشان تعرف كل الجديد والمسابقات والمكافآت اليومية 😍\n" + link;
  }
  return "أهلاً بيك يا " + first + " نورت عيلة أوردرجي 👋🤎\nإن شاء الله ربنا يكرمك في المشروع ويتم تحقيق مكاسب كبيرة ليك واحنا في ضهرك دايماً 🤎💪🏻\nده جروب خاص بتجار أوردرجي في القاهرة والجيزة، انضم للجروب عشان تعرف كل الجديد والمسابقات والمكافآت اليومية 😍\n" + link;
}
function joinersList_() {
  var P = PropertiesService.getScriptProperties(), props = P.getProperties(), g = getGroupLinks();
  var since = Date.parse(JOIN_LIST_SINCE_), users = usersById_(), out = [];
  Object.keys(users).forEach(function (k) {
    var u = users[k], role = String(u.Role || "");
    if ((role !== "courier" && role !== "merchant") || bool_(u.IsDemo)) return;
    var t = Date.parse(String(u.CreatedAt || ""));
    if (!(t >= since) || props["JS_" + String(u.UserID)]) return;
    var link = role === "courier" ? g.courier : g.merchant, name = String(u.Name || u.StoreName || "");
    out.push({userID: String(u.UserID), role: role, name: name, store: String(u.StoreName || ""), phone: String(u.Phone || ""), createdAt: String(u.CreatedAt || ""),
      hasLink: !!link, wa: link ? "https://wa.me/" + joinPhoneWa_(u.Phone) + "?text=" + encodeURIComponent(joinInviteText_(role, name, link)) : ""});
  });
  out.sort(function (a, b) { return String(b.createdAt).localeCompare(String(a.createdAt)); });
  return out;
}
/** السجل: every merchant and courier whose invite was already sent (JS_<userID> holds the time), newest first. */
function joinersSentLog_() {
  var props = PropertiesService.getScriptProperties().getProperties(), g = getGroupLinks(), users = usersById_(), out = [];
  Object.keys(props).forEach(function (k) {
    if (k.indexOf("JS_") !== 0) return;
    var u = users[k.slice(3)], role = u ? String(u.Role || "") : "";
    if (!u || (role !== "courier" && role !== "merchant") || bool_(u.IsDemo)) return;
    var link = role === "courier" ? g.courier : g.merchant, name = String(u.Name || u.StoreName || "");
    out.push({userID: String(u.UserID), role: role, name: name, store: String(u.StoreName || ""), phone: String(u.Phone || ""), createdAt: String(u.CreatedAt || ""), sentAt: String(props[k] || ""),
      hasLink: !!link, wa: link ? "https://wa.me/" + joinPhoneWa_(u.Phone) + "?text=" + encodeURIComponent(joinInviteText_(role, name, link)) : ""});
  });
  out.sort(function (a, b) { return String(b.sentAt).localeCompare(String(a.sentAt)); });
  return out;
}
function adminPanelGetJoiners(data) {
  authRequireSession_((data || {}).token, "admin");
  var l = joinersList_(), s = joinersSentLog_();
  return {success: true, total: l.length, joiners: l.slice(0, 200), sentTotal: s.length, sent: s.slice(0, 1000)};
}

/** Several dashboard reads in one server call: every sheet is read once, so all the sections arrive together. Reads only. */
var ADM_READS_ = {adminPanelGetNav: 1, adminPanelGetReports: 1, adminPanelGetCouriers: 1, adminPanelGetMerchants: 1, adminPanelGetComplaints: 1, adminPanelGetContests: 1, adminPanelGetRecharges: 1, adminPanelGetJoiners: 1,
  adminPanelGetDocReviews: 1, adminPanelGetWaitlist: 1, adminPanelBonusList: 1, adminPanelGetSiteData: 1, adminPanelGetSpeed: 1, adminPanelGetReferrals: 1, adminPanelGetRatingComments: 1, adminPanelGetOrders: 1,
  adminPanelGetActionRequired: 1, adminPanelGetGroupLinks: 1, adminPanelAiKeyStatus: 1, adminPanelMailKeyStatus: 1, adminReferralFeed8: 1, adminPanelGetDash: 1, adminPanelGetTable: 1};
function adminPanelGetMany(data) {
  data = data || {};
  var crmMe = crmUser_(data);
  var g = (function () { return this; })() || globalThis, prev = ogReadScope211_;
  ogReadScope211_ = {};
  try {
    return JSON.stringify((Array.isArray(data.calls) ? data.calls.slice(0, 40) : []).map(function (c) {
      var n = String((c && c.n) || "");
      try {
        if (ADM_READS_[n] !== 1 || typeof g[n] !== "function") throw new Error("Call not allowed: " + n);
        if (!crmReadOk_(crmMe.job, n)) throw new Error("القسم ده مش ضمن صلاحياتك.");
        var d = (c && c.d) || {}; d.token = data.token;
        crmPass_(CRM_READS_[n] || "");
        return {ok: 1, r: g[n](d)};
      } catch (e) { return {ok: 0, e: String((e && e.message) || e)}; }
    }));
  } finally { ogReadScope211_ = prev; }
}
function adminPanelMarkJoinerSent(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  var id = String(data.userID || "").trim();
  if (!id || !usersById_()[id]) throw new Error("الحساب مش موجود");
  PropertiesService.getScriptProperties().setProperty("JS_" + id, new Date().toISOString());
  return {success: true};
}

/* ---- courier documents review (admin panel) ---- */
// The criminal record is not one of the documents needed to start working, so it is added to the admin's list only here, once the courier uploaded it.
function docAdminList_(u, d) {
  var L = courierDocList_(u);
  if (d && d.vehicle && d.vehicle.docs && d.vehicle.docs.criminalRecord)
    L.push({key: "criminalRecord", label: "الفيش والتشبيه", group: "id", state: d.recordApproved === true ? "done" : d.recordRejected ? "missing" : "review"});
  return L;
}
function docReviewList_() {
  var p = PropertiesService.getScriptProperties().getProperties(), users = usersById_(), out = [];
  Object.keys(p).forEach(function (k) {
    if (k.indexOf("COURIER_DOSSIER_") !== 0) return;
    var id = k.slice("COURIER_DOSSIER_".length), u = users[id];
    if (!u || String(u.Role) !== "courier" || bool_(u.IsDemo)) return;
    var d; try { d = JSON.parse(p[k]); } catch (e) { return; }
    var L; try { L = docAdminList_(u, d); } catch (e) { return; }
    if (!L.some(function (x) { return x.state === "review"; })) return;
    out.push({u: u, d: d, L: L});
  });
  var at = function (x) { return String(x.d.docsSubmittedAt || x.d.recordSubmittedAt || ""); };
  out.sort(function (a, b) { return at(a) < at(b) ? -1 : 1; });
  return out;
}
function docFileId_(u, d, key) {
  var m = {photo: u.PhotoURL, idFront: u.IDFrontURL, idBack: u.IDBackURL, video: u.SelfieVideoURL};
  if (m[key] !== undefined) return String(m[key] || "");
  return String((((d || {}).vehicle || {}).docs || {})[key] || "");
}
function adminPanelGetDocReviews(data) {
  authRequireSession_((data || {}).token, "admin");
  var list = docReviewList_().map(function (x) {
    return {userID: String(x.u.UserID), name: String(x.u.Name || ""), phone: String(x.u.Phone || ""),
      vehicle: String(((x.d || {}).vehicle || {}).type || ""), submittedAt: String(x.d.docsSubmittedAt || x.d.recordSubmittedAt || ""),
      docs: x.L.map(function (y) { return {key: y.key, label: y.label, group: y.group, state: y.state, video: y.key === "video"}; })};
  });
  return {success: true, couriers: list};
}
function adminPanelGetCourierProfile(data) { crmPass_("tms");
  authRequireSession_((data || {}).token, "admin");
  var u = authFindUserByID_(String((data || {}).userID || ""));
  if (!u || String(u.Role) !== "courier") throw new Error("المندوب غير موجود.");
  var d = courierDossierRead_(u.UserID) || {}, v = d.vehicle || {}, dd = v.docs || {};
  var L = docAdminList_(u, d).map(function (y) { return {key: y.key, label: y.label, group: y.group, state: y.state}; });
  [["vehicleFront", "صورة المركبة من قدام (من التطبيق)"], ["vehicleBack", "صورة المركبة من ورا (من التطبيق)"]].forEach(function (p) {
    if (dd[p[0]]) L.push({key: p[0], label: p[1], group: "veh", state: "done"});
  });
  return {success: true, userID: String(u.UserID), name: String(u.Name || ""), phone: String(u.Phone || ""), email: String(u.Email || ""),
    nationalID: String(u.NationalID || ""), gender: String(d.gender || ""), governorate: String(u.Governorate || ""), status: String(u.AccountStatus || ""),
    createdAt: String(u.CreatedAt || ""), payoutMethod: String(u.PayoutMethod || ""), payoutAccount: String(u.PayoutAccount || ""), payoutName: String(u.PayoutName || ""),
    vehicle: {type: String(v.type || ""), brand: String(v.brand || ""), model: String(v.model || ""), year: String(v.year || ""), color: String(v.color || ""), plate: String(v.plate || "")},
    docs: L};
}
function adminPanelGetDocImage(data) { crmPass_("tms");
  authRequireSession_((data || {}).token, "admin");
  var u = authFindUserByID_(String((data || {}).userID || ""));
  if (!u || String(u.Role) !== "courier") throw new Error("المندوب غير موجود.");
  var d = courierDossierRead_(u.UserID), key = String((data || {}).key || ""), id = docFileId_(u, d, key);
  if (!id) throw new Error("المستند ده لسه ماترفعش.");
  if (key === "video") return {success: true, link: "https://drive.google.com/file/d/" + id + "/view"};
  var b = DriveApp.getFileById(id).getBlob();
  return {success: true, data: "data:" + b.getContentType() + ";base64," + Utilities.base64Encode(b.getBytes())};
}
/** Every answer on a paper reaches the courier at once, in the bell and on the phone, worded for that paper. */
var DOC_NAME_ = {photo: "صورتك الشخصية", idFront: "وش البطاقة", idBack: "ضهر البطاقة", video: "فيديو السيلفي", vehiclePhotoFront: "صورة المركبة من قدام", vehiclePhotoBack: "صورة المركبة من ورا",
  vehicleLicenseFront: "رخصة المركبة من الوش", vehicleLicenseBack: "رخصة المركبة من الضهر", drivingLicenseFront: "رخصة القيادة من الوش", drivingLicenseBack: "رخصة القيادة من الضهر", criminalRecord: "الفيش والتشبيه"};
function docMessage_(u, key, act, note) {
  var n = DOC_NAME_[key] || "المستند", why = String(note || "").trim().slice(0, 200);
  if (act === "reject") return [n + ": محتاجين نسخة تانية", (why ? "السبب: " + why + ". " : "") + "ارفعها تاني من حسابي وهنراجعها على طول."];
  if (courierVerified_(u)) return ["مبروك، الإدارة قبلت ورقك كله", "حسابك بقى موثّق والعلامة الزرقا ظهرت جنب اسمك. يلا على أول رحلة، ربنا يوسّع رزقك."];
  var L = courierDocList_(u);
  if (key === "criminalRecord") return ["مبروك، الفيش اتقبل", "خطوة مهمة في ثقة التجار فيك. كمّل كده."];
  if (L.every(function (x) { return x.state === "done"; })) return ["مبروك، الإدارة قبلت ورقك", "تقدر تستقبل رحلات دلوقتي. ارفع الفيش من حسابي عشان تاخد العلامة الزرقا."];
  return [n + ": اتقبلت", "خطوة كمان وتبقى جاهز. هنبلغك أول ما باقي ورقك يتراجع."];
}
function docNotify_(u, key, act, note) {
  try {
    var m = docMessage_(authFindUserByID_(u.UserID) || u, key, act, note), id = "doc-" + u.UserID + "-" + key + "-" + Date.now();
    sn234CourierPush_(String(u.UserID), "doc_review", "", authNow_(), m[0] + "\n" + m[1], id);
    ogPushQueue_(function () { sendPush_({eventId: id, userID: String(u.UserID), orderRef: "", open: "home", stage: "general", occurredAt: Date.now(), title: m[0], body: m[1]}); });
    ogSigQueue_([u.UserID]);
  } catch (e) { /* the review itself is already saved */ }
}
function adminPanelReviewDoc(data) { crmPass_("tms");
  authRequireSession_((data || {}).token, "admin");
  data = data || {};
  var key = String(data.key || ""), act = String(data.action || "");
  if (act !== "approve" && act !== "reject") throw new Error("إجراء غير معروف.");
  return withLock_(function () {
    var u = authFindUserByID_(String(data.userID || ""));
    if (!u || String(u.Role) !== "courier") throw new Error("المندوب غير موجود.");
    var d = courierDossierRead_(u.UserID);
    if (!d) throw new Error("لا يوجد ملف مستندات.");
    var L = docAdminList_(u, d), it = L.filter(function (x) { return x.key === key; })[0];
    if (!it || it.state === "missing") throw new Error("المستند ده مش موجود للمراجعة.");
    d.docsOk = d.docsOk || {}; d.docsRejected = d.docsRejected || {}; d.docsRejectNote = d.docsRejectNote || {};
    if (key === "criminalRecord") {
      d.recordApproved = act === "approve"; d.recordRejected = act === "reject"; d.recordReviewedAt = authNow_();
      PropertiesService.getScriptProperties().setProperty(courierDossierKey_(u.UserID), JSON.stringify(d));
      docNotify_(u, key, act, data.note);
      return {success: true};
    }
    if (act === "approve") { d.docsOk[key] = true; d.docsRejected[key] = false; }
    else { d.docsOk[key] = false; d.docsRejected[key] = true; d.docsRejectNote[key] = String(data.note || "").slice(0, 200); }
    var L2 = courierDocList_(u);
    if (act === "approve" && L2.every(function (x) { return x.state === "done"; })) d.docsApprovedAt = authNow_();
    PropertiesService.getScriptProperties().setProperty(courierDossierKey_(u.UserID), JSON.stringify(d));
    docNotify_(u, key, act, data.note);
    return {success: true};
  });
}


/* ---- waitlist by governorate (admin panel, read-only) ---- */
var WL_GOVS_ = ['القاهرة','الجيزة','الإسكندرية','القليوبية','البحيرة','الغربية','الشرقية','الدقهلية','كفر الشيخ','المنوفية','دمياط','بورسعيد','الإسماعيلية','السويس','شمال سيناء','جنوب سيناء','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح'];
function wlNorm_(t) {
  return String(t || "").replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/^\s*محافظه\s+/, "").replace(/\s+/g, " ").trim().toLowerCase();
}
function wlCanon_(raw) {
  var n = wlNorm_(raw);
  if (!n) return "";
  for (var i = 0; i < WL_GOVS_.length; i++) if (wlNorm_(WL_GOVS_[i]) === n) return WL_GOVS_[i];
  return "";
}
function adminPanelGetWaitlist(data) {
  authRequireSession_((data || {}).token, "admin");
  var rows = readTable_(APP.SHEETS.WAITLIST).map(function (w) {
    var raw = String(w.Area || "").trim(), g = wlCanon_(raw);
    return {name: String(w.Name || ""), phone: String(w.Phone || ""), role: String(w.Role || ""), area: g || raw, gov: g || "", at: String(w.CreatedAt || ""), id: String(w.WaitlistID || "")};
  });
  rows.sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; });
  var groups = {}, other = [];
  rows.forEach(function (r) { if (r.gov) (groups[r.gov] = groups[r.gov] || []).push(r); else other.push(r); });
  var list = Object.keys(groups).map(function (k) { return {gov: k, count: groups[k].length, rows: groups[k]}; });
  list.sort(function (a, b) { return b.count - a.count || (a.gov < b.gov ? -1 : 1); });
  if (other.length) list.push({gov: "", count: other.length, rows: other});
  var weekAgo = new Date(Date.now() - 7 * 86400000).toISOString();
  return {success: true, total: rows.length, govCount: Object.keys(groups).length, recent: rows.filter(function (r) { return r.at >= weekAgo; }).length, groups: list.slice(0, 60)};
}

function adminComplaintFile(data) {
  crmPass_("help");
  authRequireSession_((data || {}).token, "admin");
  var id = String((data || {}).fileId || "");
  if (!/^[A-Za-z0-9_-]{10,}$/.test(id)) throw new Error("\u0645\u0644\u0641 \u063a\u064a\u0631 \u0635\u062d\u064a\u062d.");
  var blob = DriveApp.getFileById(id).getBlob();
  if (String(blob.getContentType()).indexOf("image/") !== 0) throw new Error("\u0645\u0644\u0641 \u063a\u064a\u0631 \u0645\u062f\u0639\u0648\u0645.");
  return {success: true, dataUrl: "data:" + blob.getContentType() + ";base64," + Utilities.base64Encode(blob.getBytes())};
}

/** Daily bonus list for the admin panel "المكافآت > البونص اليومي" (read only + per-courier approval). */
function adminPanelBonusList(data) {
  authRequireSession_((data || {}).token, "admin");
  const users = usersById_();
  const rows = readTable_(APP.SHEETS.BONUS).filter(b => b.CourierID).map(b => {
    const u = users[String(b.CourierID)] || {};
    return {date: String(b.Date).slice(0, 10), courierID: String(b.CourierID), name: String(u.Name || "مندوب"), phone: String(u.Phone || ""),
      delivered: num_(b.DeliveredOrders), amount: num_(b.BonusAmount), status: String(b.Status || ""), approvedAt: String(b.ApprovedAt || "")};
  }).sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0).slice(0, 200);
  return {success: true, amount: APP.DAILY_BONUS, min: APP.BONUS_MIN_ORDERS, rows: rows};
}
function adminPanelBonusApprove(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  const date = String(data.date || "").slice(0, 10), cid = String(data.courierID || "");
  if (!date || !cid) throw new Error("بيانات ناقصة.");
  return withLock_(() => {
    const hit = readTable_(APP.SHEETS.BONUS).find(b => String(b.Date).slice(0, 10) === date && String(b.CourierID) === cid && b.Status === "PendingApproval");
    if (!hit) throw new Error("المكافأة دي اتقفلت قبل كده.");
    bonusCreditToBalance_(cid, date, hit.BonusAmount);
    updateRowWhere_(APP.SHEETS.BONUS, b => String(b.Date).slice(0, 10) === date && String(b.CourierID) === cid, {Status: "Approved", ApprovedAt: authNow_()});
    return {success: true};
  });
}

/* =====================================================================
 * لوحة بيانات الأدمن: one place for the site links, the receiving wallet (number + name), the support
 * number and any extra data. Saved once; every app (courier, merchant, personal) reads it from ogSiteData().
 * The wallet part goes through the same validated save as the recharge settings, so top-ups follow it at once.
 * ===================================================================== */
var OG_SITE_DEFAULTS_ = {
  facebook: "https://www.facebook.com/profile.php?id=61596889226497",
  instagram: "https://www.instagram.com/ordergy",
  tiktok: "https://www.tiktok.com/@ordergy",
  whatsapp: "", // empty = the support number
  linkedin: "https://linkedin.com/company/ordergy",
  website: "https://esoramadan7-commits.github.io/ordergy/",
  googleplay: "" // empty = the app is not on Google Play yet: the site says "soon" and the admin gets a to-do
};
function ogSiteRead_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty("OG_SITE_JSON") || "{}") || {}; } catch (e) { return {}; }
}
function ogSiteUrl_(v) {
  v = String(v == null ? "" : v).trim();
  if (!v) return "";
  if (!/^https?:\/\//i.test(v)) v = "https://" + v;
  if (!/^https:\/\/[^\s<>"']+$/i.test(v) || v.length > 300) throw new Error("لينك غير صالح: " + v.slice(0, 40));
  return v;
}
function ogSiteWa_(v) {
  v = String(v == null ? "" : v).trim();
  var d = v.replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; }).replace(/[\s()+-]/g, "");
  if (!/^\d+$/.test(d)) return ogSiteUrl_(v);
  if (/^01\d{9}$/.test(d)) d = "2" + d;
  if (!/^[1-9]\d{9,14}$/.test(d)) throw new Error("رقم واتساب غير صحيح.");
  return "https://wa.me/" + d;
}
function ogSiteLinksOut_() {
  var o = {};
  try { var L = ogSiteView_().links; ["facebook", "instagram", "whatsapp", "tiktok", "linkedin", "googleplay"].forEach(function (k) { o[k] = L[k] || ""; }); o = {links: o}; } catch (e) { o = {}; }
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function ogSiteView_() {
  var s = ogSiteRead_(), L = s.links || {}, a = rchAccounts_(), st = rchSettingsStatus_();
  var links = {};
  Object.keys(OG_SITE_DEFAULTS_).forEach(function (k) { links[k] = L[k] || OG_SITE_DEFAULTS_[k]; });
  if (!links.whatsapp && st.supportWa) links.whatsapp = ogSiteWa_(st.supportWa);
  return {
    links: links,
    wallet: {vodafone: (a.vodafone && a.vodafone.id) || "", instapay: (a.instapay && a.instapay.id) || "", name: (a.vodafone && a.vodafone.name) || (a.instapay && a.instapay.name) || ""},
    supportWa: st.supportWa || "",
    extras: (s.extras || []).slice(0, 20)
  };
}
/** Public (no login): what the apps show. The wallet is already shown to couriers on the top-up screen. */
function ogSiteData() { var v = ogSiteView_(); return {success: true, links: v.links, wallet: v.wallet, extras: v.extras, wa: v.supportWa}; }
function adminPanelGetSiteData(data) { rchAsAdmin_(data); var v = ogSiteView_(); return {success: true, links: v.links, wallet: v.wallet, supportWa: v.supportWa, extras: v.extras, defaults: OG_SITE_DEFAULTS_}; }
function adminPanelSaveSiteData(data) {
  rchAsAdmin_(data); data = data || {};
  var links = {}, inL = data.links || {};
  Object.keys(OG_SITE_DEFAULTS_).forEach(function (k) { var u = k === "whatsapp" ? ogSiteWa_(inL[k]) : ogSiteUrl_(inL[k]); if (u) links[k] = u; });
  if (links.googleplay && !/^https:\/\/play\.google\.com\/store\/apps\//i.test(links.googleplay)) throw new Error("لينك جوجل بلاي لازم يبدأ بـ https://play.google.com/store/apps/");
  var extras = (Array.isArray(data.extras) ? data.extras : []).slice(0, 20).map(function (x) {
    return {label: String((x && x.label) || "").trim().slice(0, 60), value: String((x && x.value) || "").trim().slice(0, 300)};
  }).filter(function (x) { return x.label || x.value; });
  var w = data.wallet || {};
  if (w.vodafone || w.name || data.supportWa) {
    var cur = ogSiteView_();
    adminRechargeSettingsSave_({vodafone: w.vodafone || cur.wallet.vodafone, instapay: w.instapay != null ? w.instapay : cur.wallet.instapay, accountName: w.name || cur.wallet.name, supportWa: data.supportWa || cur.supportWa});
    var P = PropertiesService.getScriptProperties(), vf = rchNormPhone_(w.vodafone || cur.wallet.vodafone);
    if (vf) P.setProperty("PLATFORM_WALLET", vf);
  }
  PropertiesService.getScriptProperties().setProperty("OG_SITE_JSON", JSON.stringify({links: links, extras: extras, at: authNow_()}));
  try { rchAudit_("admin", "site-data-saved", "", "", "links+wallet+extras updated"); } catch (e) {}
  var v = ogSiteView_();
  return {success: true, links: v.links, wallet: v.wallet, supportWa: v.supportWa, extras: v.extras};
}
