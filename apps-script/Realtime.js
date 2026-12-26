/**
 *
 * ORDERGY — realtime signal layer (server side).
 * ADDITIVE FILE. It does not modify, wrap or replace any existing function.
 *
 * Idea: after a write a screen cares about, bump one timestamp at
 * /sig/<sigToken> in Firebase Realtime Database. The client listens to that
 * single node and, when it changes, calls ogLiveDelta_ exactly as the poller
 * would. No order, customer, phone number or chat text ever leaves Google.
 *
 * Credentials: none. Writes use ScriptApp.getOAuthToken(), the same identity
 * FCM already uses, once https://www.googleapis.com/auth/firebase.database
 * is listed in appsscript.json oauthScopes.
 *
 * Client identity: no Firebase Auth at all. Each account gets a derived,
 * unguessable node name (HMAC of the account id with an app-local secret),
 * and the rules allow reading that one node and nothing else.
 *
 * Script Properties:
 *   RTDB_URL       https://<project>-default-rtdb.europe-west1.firebasedatabase.app
 *   RT_WEB_CONFIG  {"databaseURL":"..."}
 *   RT_SIG_SECRET  generated automatically on first use
 */

var OG_RTS = {
  P_URL: 'RTDB_URL',
  P_CFG: 'RT_WEB_CONFIG',
  P_SECRET: 'RT_SIG_SECRET',
  CACHE: 'rt_tok_v1'
};

var RT_PROPS_ = {};   // settings, read once per request
function rtProp_(k) {
  if (RT_PROPS_[k] === undefined) RT_PROPS_[k] = PropertiesService.getScriptProperties().getProperty(k) || '';
  return RT_PROPS_[k];
}

/** App-local secret. Generated once, never leaves Script Properties. */
function rtSecret_() {
  if (rtSecret_.memo) return rtSecret_.memo;
  var props = PropertiesService.getScriptProperties();
  var s = props.getProperty(OG_RTS.P_SECRET);
  if (!s) {
    s = Utilities.base64EncodeWebSafe(Utilities.getUuid() + Utilities.getUuid());
    props.setProperty(OG_RTS.P_SECRET, s);
  }
  rtSecret_.memo = s;
  return s;
}

/** The node name for an account. Deterministic, unguessable, stable. */
function rtSigToken_(accountId) {
  var raw = Utilities.computeHmacSha256Signature(String(accountId), rtSecret_());
  return Utilities.base64EncodeWebSafe(raw).replace(/=+$/, '').slice(0, 32);
}

/** OAuth token for the RTDB REST API: the script's own, same as FCM uses. */
function rtAccessToken_() {
  var cache = CacheService.getScriptCache();
  var hit = cache.get(OG_RTS.CACHE);
  if (hit) return hit;
  var t = ScriptApp.getOAuthToken();
  cache.put(OG_RTS.CACHE, t, 600);
  return t;
}

function rtUrl_(path) {
  var base = rtProp_(OG_RTS.P_URL);
  if (!base) throw new Error('rt: RTDB_URL not set');
  return base.replace(/\/+$/, '') + '/' + String(path).replace(/^\/+/, '') + '.json';
}

function rtPatch_(path, obj) {
  var res = UrlFetchApp.fetch(rtUrl_(path), {
    method: 'patch',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + rtAccessToken_() },
    payload: JSON.stringify(obj),
    muteHttpExceptions: true
  });
  if (res.getResponseCode() >= 300) {
    throw new Error('rt: write ' + res.getResponseCode() + ' ' + res.getContentText().slice(0, 200));
  }
  return true;
}

/**
 * The one function the app calls, after a write that a screen cares about.
 * Never throws: a failed signal must not break the order, notification or
 * message write that triggered it. The poller covers whatever is missed.
 */
function ogPushSig_(accountId) {
  if (!accountId) return false;
  try {
    rtPatch_('sig/' + rtSigToken_(accountId), { ts: Date.now() });
    return true;
  } catch (e) {
    console.warn('rt: signal failed for ' + accountId + ' — ' + (e && e.message));
    return false;
  }
}

/**
 * Client bootstrap. Verifies the app's own session token and returns the node
 * name for that account plus the public web config.
 */
function rtAuth_(p) {
  p = p || {};
  var cfg = rtProp_(OG_RTS.P_CFG);
  if (!cfg) return { ok: false, reason: 'rt not configured' };

  var me = authGetCurrentUser({ token: p.token || '', includeDashboard: false });
  if (!me || me.ok === false || !me.user) return { ok: false, reason: 'bad session' };

  var id = me.user.userID || me.user.accountId || me.user.id;
  if (!id) return { ok: false, reason: 'no userID' };

  return { ok: true, accountId: String(id), sig: rtSigToken_(id), config: JSON.parse(cfg) };
}

/**
 * One-off check, run once from the editor. Reports, without printing any
 * token: which relevant scopes the script token carries, and whether a write
 * and a read against RTDB succeed.
 */
function rtTest_() {
  var out = { url: rtProp_(OG_RTS.P_URL), scopes: null, write: null, read: null };

  try {
    var t = ScriptApp.getOAuthToken();
    var part = String(t).split('.')[1];
    if (part) {
      var pad = part.replace(/-/g, '+').replace(/_/g, '/');
      while (pad.length % 4) pad += '=';
      var claims = JSON.parse(Utilities.newBlob(Utilities.base64Decode(pad)).getDataAsString());
      out.scopes = String(claims.scope || '').split(' ').filter(function (s) {
        return /firebase|cloud-platform|userinfo/.test(s);
      });
    }
  } catch (e) {
    out.scopes = 'error: ' + (e && e.message);
  }

  if (!out.url) {
    out.note = 'RTDB_URL not set';
    console.log(JSON.stringify(out));
    return out;
  }

  try {
    var w = UrlFetchApp.fetch(rtUrl_('selftest'), {
      method: 'put',
      contentType: 'application/json',
      headers: { Authorization: 'Bearer ' + rtAccessToken_() },
      payload: JSON.stringify({ t: Date.now() }),
      muteHttpExceptions: true
    });
    out.write = { code: w.getResponseCode(), body: String(w.getContentText()).slice(0, 200) };
  } catch (e) {
    out.write = { error: String(e) };
  }

  try {
    var r = UrlFetchApp.fetch(rtUrl_('selftest'), {
      headers: { Authorization: 'Bearer ' + rtAccessToken_() },
      muteHttpExceptions: true
    });
    out.read = { code: r.getResponseCode(), body: String(r.getContentText()).slice(0, 120) };
  } catch (e) {
    out.read = { error: String(e) };
  }

  console.log(JSON.stringify(out));
  return out;
}

/** Editor entry point: run this one. */
function rtTest() {
  adminGuard_();
  return rtTest_();
}


// ---- Wiring: public bootstrap for the page, and the order-change signal -------------------------
/** Public name (a trailing underscore is private to the browser). Returns {ok:false} when realtime is not configured, so the page keeps polling. */
function ogRtAuth(data) {
  try { return rtAuth_(data || {}); } catch (e) { return { ok: false, reason: String((e && e.message) || e) }; }
}

var OG_RT_ON_ = null;
function ogRtOn_() {
  if (OG_RT_ON_ === null) {
    try { OG_RT_ON_ = !!(rtProp_(OG_RTS.P_URL) && rtProp_(OG_RTS.P_CFG)); } catch (e) { OG_RT_ON_ = false; }
  }
  return OG_RT_ON_;
}

/**
 * Live events. Writers only queue; ogAfterWrite_ sends everything once when the outer withLock_ is released:
 * one Firebase write for all signals, then the pushes. Outside a lock they go out right away.
 * Signal node: {ts, s}. s = 1 for the person who made the change, so their own page does not alert them.
 */
var OG_LOCK_DEPTH_ = 0, OG_ACTOR_ = '', OG_SIGQ_ = null, OG_PUSHQ_ = [];

function ogSigQueue_(ids, offers) {
  if (!ogRtOn_()) return;
  OG_SIGQ_ = OG_SIGQ_ || {};
  if (offers) OG_SIGQ_.offers = 1;
  (ids || []).forEach(function (id) { id = String(id || ''); if (id) OG_SIGQ_['u:' + id] = 1; });
}
function ogPushQueue_(fn) { if (pushEnabled_()) OG_PUSHQ_.push(fn); }

/** Never throws: a failed signal or push must not break the write that caused it. The poll covers what is missed. */
function ogAfterWrite_() {
  var sig = OG_SIGQ_, pushes = OG_PUSHQ_;
  if (!sig && !pushes.length) return;
  OG_SIGQ_ = null; OG_PUSHQ_ = [];
  try { SpreadsheetApp.flush(); } catch (e) {}
  if (sig) {
    try {
      var ts = Date.now(), body = {};
      Object.keys(sig).forEach(function (k) {
        if (k === 'offers') { body.offers = { ts: ts }; return; }
        var id = k.slice(2);
        body[rtSigToken_(id)] = id === OG_ACTOR_ ? { ts: ts, s: 1 } : { ts: ts, s: 0 };
      });
      rtPatch_('sig', body);
    } catch (e) { console.warn('rt: signal failed - ' + (e && e.message)); }
  }
  pushes.forEach(function (f) { try { f(); } catch (e) { console.warn('push failed - ' + (e && e.message)); } });
}

function ogInPool_(o) {
  return !!o && !String(o.CourierID || '') && String(o.Status) === 'New';
}

/** Called after every order write. before = {} for a new order. */
function ogOrderChanged_(before, after) {
  var pool = ogInPool_(before) !== ogInPool_(after), was = String(before.CourierID || ''), now = String(after.CourierID || '');
  // an order waiting for a courier was edited: everyone who sees it must see the new price, address or time
  if (!pool && ogInPool_(after)) pool = ['TotalAmount', 'DeliveryFee', 'CourierEarning', 'PickupAddress', 'PickupArea', 'PickupMapURL', 'DeliveryAddress', 'DeliveryArea', 'DeliveryLat', 'DeliveryLng', 'ScheduledFor', 'ShippingPayer', 'PiecesJSON'].some(function (k) { return String(after[k] == null ? '' : after[k]) !== String(before[k] == null ? '' : before[k]); });
  // the chat keeps a 20-second copy of who is on the order: drop it so the chat opens (or closes) with the change
  if (was !== now || before.Status !== after.Status || before.MerchantReturnConfirmed !== after.MerchantReturnConfirmed) { try { CacheService.getScriptCache().remove('og58o:' + after.OrderID); } catch (e) {} }
  var ids = [after.MerchantID, was, now, after.ReturnCarrierID];
  if (String(after.ReturnTransferJSON || '') !== String(before.ReturnTransferJSON || '')) {   // a return moving between couriers is an offer too
    var rt = returnTransferRecord_(after) || {};
    ids = ids.concat([rt.sourceID, rt.targetID], rt.toIDs || [rt.toID]); pool = !rt.toID || pool;
    if (rt.toID && pushEnabled_()) ogSwPush_(after, rt, returnTransferRecord_(before) || {});
  }
  ogSigQueue_(ids, pool);
  if (pushEnabled_()) {
    var ref = String(after.OrderID), to = now, title = '', body = '';
    var turned = function (k, v) { return String(after[k] || '') === v && String(before[k] || '') !== v; };
    if (was && was !== now) ogPushCourier_(was, ref, 'moved', 'الأوردر اتنقل منك', 'الأوردر ' + ref + ' اتنقل لمندوب تاني.');
    if (now && was !== now && now !== OG_ACTOR_) ogPushQueue_(function () { pushCourierNewTrip_(ref, now); });
    if (turned('Status', 'Cancelled')) { title = 'الأوردر اتلغى'; body = 'الأوردر ' + ref + ' اتلغى. راجع رحلتك.'; }
    else if (bool_(after.MerchantReturnConfirmed) && !bool_(before.MerchantReturnConfirmed)) { title = 'التاجر أكد استلام المرتجع'; body = 'مرتجع الأوردر ' + ref + ' اتقفل.'; to = String(after.ReturnCarrierID || now); }
    else if (turned('SettlementStatus', 'Settled')) { title = 'التاجر أكد التسوية'; body = 'تسوية الأوردر ' + ref + ' اتأكدت.'; }
    else if (turned('SettlementStatus', 'Disputed')) { title = 'اعتراض على التسوية'; body = 'فيه اعتراض على تسوية الأوردر ' + ref + '. افتح الأوردر وراجعه.'; }
    if (title) ogPushCourier_(to, ref, title, title, body);
    ogPushOwnerNews_(before, after, turned);
    if (ogInPool_(after) && !ogInPool_(before)) ogPushQueue_(function () { pushNewOffer_(after); });
  }
  if (!OG_LOCK_DEPTH_) ogAfterWrite_();
}

/** The order owner's phone hears every courier press that has no push of its own.
    (Accepted, arrived, at the door, settlement choice, cash question, delivered and return transfer already send theirs.) */
function ogPushOwnerNews_(before, after, turned) {
  var owner = String(after.MerchantID || ''), ref = String(after.OrderID), title = '', body = '', key = '';
  if (!owner || owner === OG_ACTOR_) return;
  if (turned('Status', 'PickedUp') && !(String(after.SettlementTiming) === 'cash' && Number(after.TotalAmount) > 0)) { key = 'picked'; title = 'المندوب استلم الأوردر'; body = 'الأوردر ' + ref + ' في الطريق للعميل.'; }
  else if (turned('Status', 'Returned')) { key = 'returned'; title = /^فشل التسليم/.test(String(after.ReturnReason || '')) ? 'فشل تسليم الأوردر' : 'الأوردر مرتجع'; body = 'الأوردر ' + ref + ' راجع لك مع المندوب.'; }
  else if (turned('PartialReturnState', 'AwaitingHandoff')) { key = 'partial'; title = 'تسليم جزئي'; body = 'العميل استلم جزء من الأوردر ' + ref + ' والباقي راجع لك مع المندوب.'; }
  else if (turned('Status', 'New') && before.CourierID && !after.CourierID) { key = 'left-' + before.CourierID; title = 'المندوب ساب الأوردر'; body = 'الأوردر ' + ref + ' رجع متاح لمندوب تاني.'; }
  else if (turned('SettlementStatus', 'AwaitingMerchant')) { key = 'proof-' + String(after.SettlementSubmittedAt || ''); title = 'المندوب بعت إثبات التحويل'; body = 'راجع فلوس الأوردر ' + ref + ' وأكّد وصولها.'; }
  else if (after.ReturnHandedOverAt && !before.ReturnHandedOverAt) { key = 'back'; title = 'المندوب سلّمك المرتجع'; body = 'أكّد استلام مرتجع الأوردر ' + ref + '.'; }
  if (title) ogPushQueue_(function () {
    sendPush_({ eventId: 'own-' + ref + '-' + key, userID: owner, orderRef: ref, orderId: ref, open: 'order_details', stage: 'general', sound: /^proof-/.test(key) ? 'cash' : '', occurredAt: Date.now(), title: title, body: body });
  });
}

/** سويتش أوردر: each courier hears the other one's step. */
function ogSwPush_(o, p, was) {
  if (p.id === was.id && p.state === was.state && !!p.cashReceivedAt === !!was.cashReceivedAt) return;
  var ref = String(o.OrderID), first = function (id) { var u = authFindUserByID_(id) || {}; return String(u.Name || '').trim().split(/\s+/)[0] || 'المندوب'; };
  var say = function (to, t, b) { ogPushCourier_(to, ref, 'sw-' + p.id + '-' + p.state + (p.cashReceivedAt ? 'c' : ''), t, b); };
  var asked = p.toIDs ? p.toIDs.filter(function (id) { return ogSwInvited_(p, id); }) : [p.toID];
  if (p.state === 'Offered') asked.forEach(function (id) { say(id, 'مرتجع في طريقك', 'خده من ' + first(p.sourceID) + ' ورجّعه للتاجر. افتح العرض ورد خلال 5 دقايق.'); });
  else if (p.state === 'Declined' && p.toIDs) say(p.sourceID, 'مفيش حد قبل المرتجع', 'كمّل رحلتك والمرتجع معاك. لو ظهر مندوب تاني هنقولك.');
  else if (p.state === 'Declined') say(p.sourceID, first(p.toID) + ' رفض المرتجع', 'هنعرضه على كل المناديب القريبين منك، ولو حد وافق هنبعتلك.');
  else if (p.state === 'Cancelled') (OG_ACTOR_ === p.sourceID ? (p.targetID ? [p.targetID] : asked) : [p.sourceID]).forEach(function (id) { say(id, 'نقل المرتجع اتلغى', 'المرتجع ' + ref + ' فضل مع المندوب الأول.'); });
  else if (p.state === 'Accepted' && !p.cashReceivedAt) {
    say(p.sourceID, first(p.targetID) + ' وافق ياخد المرتجع', 'روح نقطة المقابلة، واستلم فلوسك قبل ما تسلّم الطرد.');
    if (p.toIDs) asked.forEach(function (id) { if (id !== p.targetID) say(id, 'المرتجع اتاخد', 'مندوب تاني قبله قبلك. هنبعتلك أول ما يظهر غيره.'); });
  }
  else if (p.state === 'Accepted') say(p.targetID, first(p.sourceID) + ' استلم الفلوس', 'خد منه الكود واكتبه عشان المرتجع يبقى معاك.');
  else if (p.state === 'Committed') say(p.sourceID, 'المرتجع بقى مع ' + first(p.targetID), 'مش مطلوب منك ترجع للتاجر. كمّل رحلتك.');
}

/** Push to one courier about something another person did. */
function ogPushCourier_(courierID, orderID, key, title, body) {
  courierID = String(courierID || '');
  if (!courierID || courierID === OG_ACTOR_) return;
  ogPushQueue_(function () {
    sendPush_({ eventId: 'cst-' + orderID + '-' + key + '-' + courierID, userID: courierID, orderRef: orderID, orderId: orderID,
      open: 'order_trip', stage: 'general', occurredAt: Date.now(), title: title, body: body });
  });
}

/** The alert follows the same distance rule as the list: VIP and Standard orders alert only couriers not known to be farther than NEAR_KM from the pickup. */
function pushOfferNear_(o, u) {
  var here = dispatchLastSeenAt_(u.UserID), pk = here && dispatchPickup_(o);
  return !pk || haversineKm_(here, pk) <= DISPATCH_NEAR_KM;
}

/** "New trip available" to daily couriers who are on duty with nothing in hand. At most one per courier per minute. */
function pushNewOffer_(o) {
  if (!isDue_(o) || !hoursClock_().open) return;
  try { pushOnWayOffer_(o); } catch (e) { console.warn('on-way push failed - ' + (e && e.message)); }
  var busy = {}, cache = CacheService.getScriptCache();
  readTable_(APP.SHEETS.ORDERS).forEach(function (x) { if (x.CourierID && ['Assigned', 'PickedUp'].indexOf(String(x.Status)) >= 0) busy[String(x.CourierID)] = 1; });
  var ids = readTable_(APP.SHEETS.USERS).filter(function (u) {
    return String(u.Role) === 'courier' && String(u.AccountStatus) === 'Active' && bool_(u.Available) && bool_(u.IsDemo) === bool_(o.IsDemo) &&
      courierWorkMode_(u) === 'daily' && !busy[String(u.UserID)] && pushOfferNear_(o, u);
  }).map(function (u) { return String(u.UserID); });
  if (!ids.length) return;
  var hit = cache.getAll(ids.map(function (id) { return 'OFP_' + id; })) || {}, mark = {};
  ids = ids.filter(function (id) { return !hit['OFP_' + id]; });
  if (!ids.length) return;
  ids.forEach(function (id) { mark['OFP_' + id] = '1'; });
  cache.putAll(mark, 60);
  sendPush_({ eventId: 'offer-' + String(o.OrderID), userIDs: ids, orderRef: '', open: 'home', stage: 'general', occurredAt: Date.now(),
    title: 'رحلة جديدة متاحة', body: 'فيه رحلة جديدة متاحة دلوقتي. افتح أوردرجي وشوفها.' });
}

/** A courier in the middle of a trip hears about a new order only when it is on his way (same rule as the available trips list), fits his vehicle and he may take it. */
function pushOnWayOffer_(o) {
  if (bool_(o.IsHeavy)) return;
  var all = readTable_(APP.SHEETS.ORDERS), trips = readTable_(APP.SHEETS.TRIPS), cache = CacheService.getScriptCache(), ids = [];
  readTable_(APP.SHEETS.USERS).forEach(function (u) {
    var id = String(u.UserID);
    if (String(u.Role) !== 'courier' || String(u.AccountStatus) !== 'Active' || !bool_(u.Available) || !courierWorkMode_(u) || cache.get('OFW_' + id)) return;
    var mine = dispatchPhysicalOrders_(all, u);
    if (!mine.length || courierActiveCount_(all, id) >= ogTripMax_(u) || !dispatchEligible_([o], u).length) return;
    var tripID = dispatchOrderTripID_(mine[0]), here = dispatchFreshLocation_(id, 600);
    if (!here || mine.some(function (x) { return dispatchOrderTripID_(x) !== tripID; })) return;
    var trip = trips.find(function (t) { return String(t.TripID) === tripID && String(t.CourierID) === id && String(t.Status) === 'Active'; }), max = ogVehicleMaxKg_(u), gate = courierGate_(all, id);
    if (!trip || (max && ogTripKg_([o], mine) > max) || gate.proof.length || gate.open.length || ogDebtBlockedReason233_(u)) return;
    var n = dispatchCommittedStops_(mine, trip);
    if (n.missing || !dispatchNearRoute_(o, here, n.stops, DISPATCH_ALONG_KM, DISPATCH_TAIL_KM)) return;
    ids.push(id); cache.put('OFW_' + id, '1', 60);
  });
  if (ids.length) sendPush_({ eventId: 'onway-' + String(o.OrderID), userIDs: ids, orderRef: '', open: 'home', stage: 'general', occurredAt: Date.now(),
    title: 'أوردر متاح في طريقك', body: 'من ' + orderArea_(o, 'pickup') + ' لـ ' + orderArea_(o, 'delivery') + '. مكسبك ' + (Number(o.CourierEarning) || APP.COURIER_PROFIT) + ' ج. افتح الرحلات المتاحة وشوفه.' });
}

/** A chat row was saved: wake the other side now (the 12 s live snapshot is dropped too). */
function ogChatAdded_(r) {
  ogLiveBust_();
  var role = String(r.SenderRole || '');
  if (role === 'merchant-cust' || role === 'courier-cust') return;   // to the customer, who has no account
  var o = getOrder_(r.OrderID);
  if (!o) return;
  var ownerThread = /:OWNER$/.test(String(r.SenderID || ''));
  var to = role === 'customer' ? (ownerThread ? o.MerchantID : o.CourierID) : (role === 'courier' ? o.MerchantID : o.CourierID);
  ogSigQueue_([to]);
  if (role === 'customer' && !ownerThread && o.CourierID) {
    ogPushQueue_(function () {
      sendPush_({ eventId: 'custchat-' + String(r.MessageID), userID: String(o.CourierID), orderRef: String(o.OrderID), stage: 'general', occurredAt: Date.now(),
        soundGroupId: 'chat-' + String(o.OrderID), title: 'رسالة من العميل', body: chatPreview_(r.Body).replace(/\s+/g, ' ').trim().slice(0, 100) || 'عندك رسالة جديدة' });
    });
  }
  if (!OG_LOCK_DEPTH_) ogAfterWrite_();
}
