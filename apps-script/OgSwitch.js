/* ===== سويتش أوردر: a return (full, failed or the refused pieces of a partial delivery) handed to a nearby courier =====
   Built on the return-transfer record in Code.js (ReturnTransferJSON). The first offer goes to ONE courier (toID);
   after his no (or no answer) it goes to every nearby courier at once (toID '*', toIDs) and the first to accept takes it. Money: the second courier
   pays the first the goods money + the shipping the customer did not pay, and collects it with the return fee from the merchant.
   Custody moves only when the second courier enters the first one's 4-digit code. */
const OGSW = {NEAR_KM: 5, LOC_S: 300, OFFER_MS: 5 * 60000, MEET_MS: 60 * 60000, TRY: 3, ALL: 10, TOLD_MS: 15 * 60000, GAIN: 0.8, SKIP_S: 300};

/** Where the two meet: the middle of the real road between them, so both arrive at about the same time. Under 300 m apart, or with no road answer, it is the first courier's own place. */
function ogSwMeet_(a, b, route) {
  if (haversineKm_(a, b) < 0.3) return {lat: a.lat, lng: a.lng};
  let line = [];
  try { line = ((route || dispatchRoadCached_)([a, b]) || {}).line || []; } catch (e) { line = []; }
  const pts = line.map(p => Array.isArray(p) ? {lat: Number(p[0]), lng: Number(p[1])} : {lat: Number(p.lat), lng: Number(p.lng)}).filter(p => isFinite(p.lat) && isFinite(p.lng));
  if (pts.length < 2) return {lat: a.lat, lng: a.lng};
  const seg = pts.slice(1).map((p, i) => haversineKm_(pts[i], p)), half = seg.reduce((s, x) => s + x, 0) / 2;
  let d = 0;
  for (let i = 0; i < seg.length; i++) {
    if (d + seg[i] >= half) { const k = seg[i] ? (half - d) / seg[i] : 0; return {lat: pts[i].lat + (pts[i + 1].lat - pts[i].lat) * k, lng: pts[i].lng + (pts[i + 1].lng - pts[i].lng) * k}; }
    d += seg[i];
  }
  return pts[pts.length - 1];
}

/** Street and district of a point, for the card. Cached; empty when unknown. */
function ogSwPlace_(p) {
  const key = "SWPL_" + p.lat.toFixed(3) + "_" + p.lng.toFixed(3);
  try {
    const cache = CacheService.getScriptCache(), hit = cache.get(key);
    if (hit !== null) return hit;
    const res = Maps.newGeocoder().setLanguage("ar").setRegion("eg").reverseGeocode(p.lat, p.lng), found = (res && res.results) || [];
    const pick = t => { for (const r of found) { const c = (r.address_components || []).find(a => (a.types || []).includes(t)); if (c && c.long_name) return String(c.long_name); } return ""; };
    const name = [pick("route"), pick("sublocality_level_1") || pick("neighborhood") || pick("locality")].filter((x, i, a) => x && a.indexOf(x) === i).join("، ");
    cache.put(key, name, 21600);
    return name;
  } catch (e) { return ""; }
}

/** Goods, remaining shipping and total the second courier pays. Throws while the merchant has not confirmed money the first courier paid. */
function ogSwMoney_(o) {
  const goods = returnTransferAdvance_(o).amount, ship = returnShipDue_(o);
  return {goods: goods, ship: ship, shipPaid: customerShipPaid_(o) || 0, total: round2_(goods + ship)};
}

/** The order must still be with this courier, open, and with no transfer under way. Returns the couriers who already said no. */
function ogSwOpen_(o, user) {
  returnTransferOpenOrder_(o);
  if (bool_(o.IsHeavy)) throw new Error("النقل التقيل مالوش نقل لمندوب تاني.");
  if (String(o.CourierID) !== String(user.UserID) || returnTransferCommitted_(o)) throw new Error("المرتجع مش معاك أو اتنقل بالفعل.");
  const old = returnTransferRecord_(o), no = ((old && old.declined) || []).slice();
  if (old && (old.cashReceivedAt || returnTransferLive_(old))) throw new Error("فيه نقل شغال للمرتجع ده بالفعل.");
  (!old ? [] : old.acceptedAt ? [old.targetID] : old.toIDs || (old.toID ? [old.toID] : [])).forEach(id => { if (no.indexOf(id) < 0) no.push(id); });
  return no;
}

/** Is this courier asked right now? */
function ogSwInvited_(p, id) { id = String(id); return p.toIDs ? p.toIDs.indexOf(id) >= 0 && (p.declined || []).indexOf(id) < 0 : p.toID === id; }
/** He was asked with the others and somebody else took it: he is told for 15 minutes. */
function ogSwLost_(p, id) { return !!p.toIDs && !!p.acceptedAt && p.targetID !== String(id) && ogSwInvited_(p, id) && Date.now() - Date.parse(p.acceptedAt) < OGSW.TOLD_MS; }
/** The record as one viewer sees it: each asked courier has his own meeting point and distance until one accepts. */
function ogSwFor_(p, viewerID) {
  if (!p || !p.toIDs) return p;
  const id = String(viewerID);
  if (p.state === "Offered" && ogSwInvited_(p, id)) return Object.assign({}, p, p.each[id] || {}, {toID: id});
  return ogSwLost_(p, id) ? Object.assign({}, p, {lost: true}) : p;
}

/** On the second courier's way: the merchant is within 3 km of the route or up to 10 km beyond its last stop, and no stop he already has is delayed more than 10 minutes. */
function ogSwOnWay_(base, plan, here, dest) {
  const pts = [here].concat(base.stops), last = pts[pts.length - 1];
  const near = haversineKm_(last, dest) <= DISPATCH_TAIL_KM || pts.slice(1).some((p, i) => dispatchSegKm_(dest, pts[i], p) <= DISPATCH_ALONG_KM);
  return near && Object.keys(base.etas).every(k => typeof plan.etas[k] === "number" && plan.etas[k] - base.etas[k] <= DISPATCH.MAX_ADDED_SECONDS + 0.001);
}

/** One courier checked in full: account, papers, debt, open handovers, vehicle weight, and the return on the way. */
function ogSwFit_(u, o, here, all) {
  const there = returnTransferLocation_(u.UserID) || dispatchFreshLocation_(u.UserID, OGSW.LOC_S);
  if (!there) return null;
  const km = haversineKm_(here, there), dest = dispatchPickup_(o);
  if (km > OGSW.NEAR_KM || !dest) return null;
  try {
    courierRequireDocuments_(u); courierRequireDocsApproved_(u); ogDebtAcceptGate233_(u);
    if (returnTransferCanReceive_(u, o, all, null, courierGate_(all, u.UserID))) return null;
  } catch (e) { return null; }
  const max = ogVehicleMaxKg_(u);
  if (max && ogTripKg_([o], dispatchPhysicalOrders_(all, u)) > max) return null;
  const meet = ogSwMeet_(here, there);
  if (haversineKm_(here, meet) > haversineKm_(here, dest) * OGSW.GAIN) return null;   // no gain for the first courier: the merchant is as near as the meeting point
  const r = returnTransferPlan_(u, o, {id: "probe", meet: meet}, all, null, ogSwOnWay_);
  if (!r || (!r.physicalCount && haversineKm_(there, dest) > DISPATCH_TAIL_KM)) return null;
  const stops = r.plan.stops, base = stops.filter(s => s.key !== "x:probe" && !(s.type === "return" && s.orderIDs.length === 1 && s.orderIDs[0] === String(o.OrderID)));
  return {user: u, km: km, meet: meet, addedMinutes: r.addedMinutes, addedKm: Math.max(0, dispatchDistance_(there, stops) - dispatchDistance_(there, base)), physicalCount: r.physicalCount, tripID: r.tripID};
}

function ogSwCard_(x, all) {
  const rep = reputationFor_(reputationIndex_(all, readTable_(APP.SHEETS.RATINGS)), x.user.UserID) || {};
  return {id: String(x.user.UserID), name: String(x.user.Name || ""), km: round2_(x.km), rating: rep.hasRatings ? rep.stars : 0};
}

/** Is there a nearby courier who can take this return on the way? Read-only. */
function courierSwitchFind(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier"), all = readTable_(APP.SHEETS.ORDERS), o = all.find(x => String(x.OrderID) === String(data.orderID));
  DEMO_ROUTE_ON_ = !!(DEMO.SKIP_DOOR_CHECK && bool_(user.IsDemo));
  let no, money;
  try { no = ogSwOpen_(o, user); money = ogSwMoney_(o); } catch (e) { return {success: true, found: false, note: e.message}; }
  const here = returnTransferPoint_(data);
  for (const x of ogSwNear_(o, user, here, no, all, OGSW.TRY, 1)) return {success: true, found: true, orderID: String(o.OrderID), to: ogSwCard_(x, all), money: money};
  return {success: true, found: false};
}

/** Nearby couriers who fit, nearest first: at most `tries` are checked and `want` returned. */
function ogSwNear_(o, user, here, no, all, tries, want) {
  const near = [], fit = [];
  readTable_(APP.SHEETS.USERS).forEach(u => {
    if (String(u.Role) !== "courier" || String(u.UserID) === String(user.UserID) || no.indexOf(String(u.UserID)) >= 0 || !bool_(u.Available) || String(u.AccountStatus) !== "Active" || bool_(u.IsDemo) !== bool_(o.IsDemo)) return;
    const p = returnTransferLocation_(u.UserID) || dispatchFreshLocation_(u.UserID, OGSW.LOC_S);
    if (p && haversineKm_(here, p) <= OGSW.NEAR_KM) near.push({u: u, km: haversineKm_(here, p)});
  });
  near.sort((a, b) => a.km - b.km);
  const cache = CacheService.getScriptCache();
  for (const n of near.slice(0, tries)) {
    const skip = "SWNO_" + String(o.OrderID) + "_" + String(n.u.UserID);   // did not fit a moment ago: no new road questions for 5 minutes
    if (cache.get(skip)) continue;
    const x = ogSwFit_(n.u, o, here, all);
    if (x) { fit.push(x); if (fit.length >= want) break; } else cache.put(skip, "1", OGSW.SKIP_S);
  }
  return fit;
}

/** After the first no (or no answer): every nearby courier who fits is asked at the same moment, for 5 minutes. Roads are asked before the lock. */
function ogSwSpread_(orderID, user, here) {
  const all = readTable_(APP.SHEETS.ORDERS), o = all.find(x => String(x.OrderID) === String(orderID)), was = returnTransferRecord_(o);
  if (!was || was.toIDs || was.acceptedAt || !(was.state === "Declined" || (was.state === "Offered" && !returnTransferLive_(was)))) return {success: true, found: false};
  const fit = ogSwNear_(o, user, here, ogSwOpen_(o, user), all, OGSW.ALL, OGSW.ALL);
  if (!fit.length) return {success: true, found: false};
  const each = {};
  fit.forEach(x => { each[String(x.user.UserID)] = {meet: {lat: x.meet.lat, lng: x.meet.lng}, meetPlace: ogSwPlace_(x.meet), km: round2_(x.km), addedMinutes: x.addedMinutes, addedKm: round2_(x.addedKm)}; });
  return withLock_(() => {
    const now = getOrder_(orderID), p0 = returnTransferRecord_(now);
    if (!p0 || p0.id !== was.id || p0.state !== was.state) return {success: true, found: false};   // cancelled or changed meanwhile
    const no = ogSwOpen_(now, user), a = returnTransferAdvance_(now), m = ogSwMoney_(now), ids = Object.keys(each);
    const p = {version: 1, id: newID_("RTX"), sourceID: String(user.UserID), targetID: "", toID: "*", toIDs: ids, each: each, declined: no, firstID: String(was.toID), firstLate: was.state !== "Declined", state: "Offered", createdAt: authNow_(), expiresAt: Date.now() + OGSW.OFFER_MS,
      meet: each[ids[0]].meet, advanceAmount: a.amount, advanceBasis: a.basis, outboundDue: m.ship, outboundReceivedAt: "", outboundReceivedBasis: "", attempts: 0, feeMode: RT_FEE_MODE_, handoffAmount: m.total};
    returnTransferSave_(now, p);
    return {success: true, found: true, count: ids.length};
  });
}

/** The first courier's phone asks for the same thing when the server had no fresh position for him, or nobody answered. */
function courierSwitchSpread(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  DEMO_ROUTE_ON_ = !!(DEMO.SKIP_DOOR_CHECK && bool_(user.IsDemo));
  return ogSwSpread_(data.orderID, user, returnTransferPoint_(data));
}

/** The first courier said yes: the offer goes to that one courier for 5 minutes. */
function courierSwitchOffer(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier"), here = returnTransferPoint_(data), to = authFindUserByID_(data.toID);
  DEMO_ROUTE_ON_ = !!(DEMO.SKIP_DOOR_CHECK && bool_(user.IsDemo));
  const all = readTable_(APP.SHEETS.ORDERS), seen = all.find(x => String(x.OrderID) === String(data.orderID));
  ogSwOpen_(seen, user);
  const x = to && ogSwFit_(to, seen, here, all);   // roads are asked before the lock
  if (!x) throw new Error("المندوب ده بقى مش متاح. المرتجع معاك، ولو فيه مندوب تاني هنقولك.");
  const place = ogSwPlace_(x.meet);
  return withLock_(() => {
    const o = getOrder_(data.orderID), no = ogSwOpen_(o, user), a = returnTransferAdvance_(o), m = ogSwMoney_(o);
    if (no.indexOf(String(to.UserID)) >= 0) throw new Error("المندوب ده رفض قبل كده.");
    const p = {version: 1, id: newID_("RTX"), sourceID: String(user.UserID), targetID: "", toID: String(to.UserID), declined: no, state: "Offered", createdAt: authNow_(), expiresAt: Date.now() + OGSW.OFFER_MS,
      meet: {lat: x.meet.lat, lng: x.meet.lng}, meetPlace: place, km: round2_(x.km), addedMinutes: x.addedMinutes, addedKm: round2_(x.addedKm),
      advanceAmount: a.amount, advanceBasis: a.basis, outboundDue: m.ship, outboundReceivedAt: "", outboundReceivedBasis: "", attempts: 0, feeMode: RT_FEE_MODE_, handoffAmount: m.total};
    returnTransferSave_(o, p);
    return {success: true, transferID: p.id};
  });
}

/** The invited courier takes it: the hour to meet starts. */
function courierSwitchAccept(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  courierRequireDocuments_(user); courierRequireDocsApproved_(user);
  return withLock_(() => {
    ogDebtAcceptGate233_(authFindUserByID_(user.UserID));
    const all = readTable_(APP.SHEETS.ORDERS), o = all.find(x => String(x.OrderID) === String(data.orderID)), p = returnTransferRecord_(o);
    if (p && p.id === String(data.transferID) && p.state === "Accepted" && p.targetID === String(user.UserID)) return {success: true};
    if (p && p.id === String(data.transferID) && ogSwLost_(p, user.UserID)) throw new Error("خلاص، مندوب تاني قبل المرتجع قبلك.");
    if (!p || p.id !== String(data.transferID) || !ogSwInvited_(p, user.UserID) || p.state !== "Offered" || !returnTransferLive_(p)) throw new Error("العرض انتهى أو اتلغى.");
    returnTransferValidate_(o, p);
    const blocked = returnTransferCanReceive_(user, o, all, null, courierGate_(all, user.UserID));
    if (blocked) throw new Error(blocked);
    if (p.toIDs) { Object.assign(p, p.each[String(user.UserID)]); p.toID = String(user.UserID); delete p.each; }
    p.state = "Accepted"; p.targetID = p.toID; p.acceptedAt = authNow_(); p.expiresAt = Date.now() + OGSW.MEET_MS;
    returnTransferSave_(o, p);
    return {success: true};
  });
}

function courierSwitchDecline(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  let first = "";
  const done = withLock_(() => {
    const o = getOrder_(data.orderID), p = returnTransferRecord_(o);
    if (!p || p.id !== String(data.transferID)) throw new Error("العرض مش موجود.");
    if (p.state !== "Offered" || (p.toIDs && !ogSwInvited_(p, user.UserID))) return {success: true};
    if (!ogSwInvited_(p, user.UserID)) throw new Error("العرض مش موجود.");
    p.declined = (p.declined || []).concat([String(user.UserID)]);
    if (!p.toIDs || p.toIDs.every(id => p.declined.indexOf(id) >= 0)) { p.state = "Declined"; p.declinedAt = authNow_(); }
    returnTransferSave_(o, p);
    if (!p.toIDs) first = p.sourceID;
    return {success: true};
  });
  // The first no: ask everybody nearby at once, from the first courier's last position. Without one his phone asks by itself (courierSwitchSpread).
  if (first) try {
    const here = returnTransferLocation_(first) || dispatchFreshLocation_(first, OGSW.LOC_S), u = authFindUserByID_(first);
    DEMO_ROUTE_ON_ = !!(DEMO.SKIP_DOOR_CHECK && u && bool_(u.IsDemo));
    if (here && u) ogSwSpread_(data.orderID, u, here);
  } catch (e) { console.warn("switch spread: " + (e && e.message)); }
  return done;
}

/** While the two are on their way: saves my position, returns the other courier's real one, the meeting point and my road to it. Read-only on the sheets. */
function courierSwitchLive(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier"), id = String(user.UserID), o = getOrder_(data.orderID), p = returnTransferRecord_(o);
  if (!p || p.id !== String(data.transferID) || p.state !== "Accepted" || (p.sourceID !== id && p.targetID !== id)) return {success: true, closed: true};
  let me = null;
  try { me = returnTransferPoint_(data); CacheService.getScriptCache().put("RTL_" + id, JSON.stringify(me), OGSW.LOC_S); } catch (e) { me = returnTransferLocation_(id); }
  const other = p.sourceID === id ? p.targetID : p.sourceID;
  let peer = null;
  try { peer = JSON.parse(CacheService.getScriptCache().get("RTL_" + other) || "null"); } catch (e) {}
  if (!peer) { const q = dispatchFreshLocation_(other, OGSW.LOC_S); peer = q ? {lat: q.lat, lng: q.lng, at: ""} : null; }
  const r = {success: true, meet: {lat: Number(p.meet.lat), lng: Number(p.meet.lng), place: p.meetPlace || ""}, peer: peer ? {lat: Number(peer.lat), lng: Number(peer.lng), at: peer.at || ""} : null, line: [], minutes: null, km: null};
  if (me) {
    r.km = round2_(haversineKm_(me, r.meet));
    try { const t = trackRouteCached_("SW" + p.id + (p.sourceID === id ? "a" : "b"), {lat: me.lat, lng: me.lng}, {lat: r.meet.lat, lng: r.meet.lng}, false); if (t) { r.minutes = t.minutes; r.line = t.line || []; } } catch (e) {}
  }
  return r;
}

/** Where a handed-over return goes: the second courier's running trip, or a new one. No road question here: the money is already paid, so nothing may block it. */
function ogSwTrip_(user, all) {
  const mine = dispatchPhysicalOrders_(all, user), ids = Array.from(new Set(mine.map(dispatchOrderTripID_)));
  const trip = readTable_(APP.SHEETS.TRIPS).find(t => ids.indexOf(String(t.TripID)) >= 0 && String(t.CourierID) === String(user.UserID) && String(t.Status) === "Active");
  return {tripID: trip ? String(trip.TripID) : "", physicalCount: mine.length, plan: {stops: []}};
}

/** What each of the two couriers sees on the card, on top of the shared transfer view. */
function ogSwView_(o, p, peer, viewerID, invited, source) {
  let back = [];
  if (o.PartialReturnState) {
    try { const res = JSON.parse(o.PieceResults || "[]"); back = JSON.parse(o.PiecesJSON || "[]").filter((x, i) => String(res[i]) === "rejected").map(x => ({name: String(x.name || ""), price: num_(x.price)})); } catch (e) { back = []; }
  }
  const early = goodsPaidEarly_(o);
  const firstUser = source && p.firstID ? authFindUserByID_(p.firstID) || {} : {};
  return {sw: true, all: !!p.toIDs, askCount: source && p.toIDs ? p.toIDs.filter(id => ogSwInvited_(p, id)).length : 0, firstName: String(firstUser.Name || ""), firstLate: !!p.firstLate, isInvited: invited, wasAccepted: !!p.acceptedAt, otpExpiresAt: source && p.cashReceivedAt ? Number(p.otpExpiresAt) || 0 : 0, partial: !!o.PartialReturnState, pieces: back, goods: p.advanceAmount, ship: p.outboundDue, shipPaid: customerShipPaid_(o) || 0, paidMerchant: o.PartialReturnState ? early : 0, keptPrice: o.PartialReturnState && early ? num_(o.TotalAmount) : 0,
    merchantPays: round2_(p.advanceAmount + p.outboundDue + (num_(o.ReturnFee) || APP.RETURN_FEE)), platformShare: num_(o.ReturnPlatformShare) || APP.RETURN_PLATFORM_SHARE, myDelivery: source ? courierDeliveryProfit227_(o) : 0,
    peerName: String(peer.Name || ""), place: p.meetPlace || "", km: p.km, addedMinutes: p.addedMinutes, addedKm: p.addedKm, storeArea: orderArea_(o, "pickup")};
}
