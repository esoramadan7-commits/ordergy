/* ============================================================
   ORDERGY — server side for the "المزيد من أوردرجي" cards
   File: OgMore.gs  (new .gs file next to Code.gs; nothing in
   Code.gs is edited by this file)

   Provides:
     ogMoreApiKey(data)    -> the merchant's API key + endpoint
     ogMoreShopInfo(data)  -> webhook URL + key for Shopify/EasyOrders
     doPost(e)             -> public API: {key, order:{...}} or a Shopify order payload

   Orders are created through the existing merchantCreateOrder(),
   so every validation, fee, coverage and duplicate guard still runs.
   ============================================================ */

var OGM_PROP_KEY = 'OGM_APIKEY_';        // OGM_APIKEY_<userID> -> key
var OGM_PROP_IDX = 'OGM_APIIDX_';        // OGM_APIIDX_<key>    -> userID
var OGM_RATE_PER_MIN = 120;              // hard ceiling per key, per minute
var OGM_MAX_BODY = 200000;               // bytes accepted in one POST

function ogmProps_() { return PropertiesService.getScriptProperties(); }

function ogmEndpoint_() {
  try {
    // getUrl() comes back as /macros/u/N/s/<id>/exec when the owner session has more than one
    // Google account. That form 404s for every other caller, so always hand out the clean form.
    return String(ScriptApp.getService().getUrl() || '').replace(/\/macros\/u\/\d+\/s\//, '/macros/s/');
  } catch (e) { return ''; }
}

/* the merchant's key, created once and kept */
function ogMoreApiKey(data) {
  var u = authRequireSession_((data || {}).token, 'merchant');
  var props = ogmProps_();
  var key = String(props.getProperty(OGM_PROP_KEY + u.UserID) || '');
  if (!key) {
    key = 'og_' + Utilities.getUuid().replace(/-/g, '').slice(0, 28);
    props.setProperty(OGM_PROP_KEY + u.UserID, key);
    props.setProperty(OGM_PROP_IDX + key, u.UserID);
  }
  return { success: true, key: key, endpoint: ogmEndpoint_() };
}

/* a new key; the old one stops working immediately */
function ogMoreApiKeyRotate(data) {
  var u = authRequireSession_((data || {}).token, 'merchant');
  var props = ogmProps_();
  var old = String(props.getProperty(OGM_PROP_KEY + u.UserID) || '');
  if (old) props.deleteProperty(OGM_PROP_IDX + old);
  var key = 'og_' + Utilities.getUuid().replace(/-/g, '').slice(0, 28);
  props.setProperty(OGM_PROP_KEY + u.UserID, key);
  props.setProperty(OGM_PROP_IDX + key, u.UserID);
  return { success: true, key: key, endpoint: ogmEndpoint_() };
}

/* per-key, per-minute counter kept in cache; survives nothing but the minute */
function ogmRateOk_(key) {
  try {
    var c = CacheService.getScriptCache();
    var k = 'OGM_RL_' + key.slice(0, 12) + '|' + Math.floor(Date.now() / 60000);
    var n = Number(c.get(k) || 0) + 1;
    c.put(k, String(n), 120);
    return n <= OGM_RATE_PER_MIN;
  } catch (e) { return true; }
}

/* what the Shopify / EasyOrders screen shows */
function ogMoreShopInfo(data) {
  var r = ogMoreApiKey(data);
  r.webhook = r.endpoint + '?key=' + encodeURIComponent(r.key);
  r.platforms = ['shopify', 'easyorders', 'woocommerce', 'custom'];
  return r;
}

/* ---------- public API ---------- */
function ogmDoPost_(e) {
  try {
    var body = {};
    try { body = JSON.parse(String((e && e.postData && e.postData.contents) || '{}')); } catch (x) { body = {}; }
    var raw = String((e && e.postData && e.postData.contents) || '');
    if (raw.length > OGM_MAX_BODY) return ogmJson_({ ok: false, error: 'payload too large' });
    var key = String(body.key || body.apiKey || (e && e.parameter && e.parameter.key) || '').trim();
    if (!key) return ogmJson_({ ok: false, error: 'missing key' });
    if (!ogmRateOk_(key)) return ogmJson_({ ok: false, error: 'too many requests, slow down' });
    var userID = String(ogmProps_().getProperty(OGM_PROP_IDX + key) || '');
    if (!userID) return ogmJson_({ ok: false, error: 'invalid key' });
    var user = authFindUserByID_(userID);
    if (!user || String(user.AccountStatus) !== 'Active' || String(user.Verified).toLowerCase() !== 'true') {
      return ogmJson_({ ok: false, error: 'account not active' });
    }
    /* the key names one merchant and nothing else: no id in the body can move it */
    var order = ogmIncoming_(body);
    if (!order.name || !order.phone) return ogmJson_({ ok: false, error: 'name and phone are required' });
    var res = ogmCreateForMerchant_(user, order);
    return ogmJson_(res);
  } catch (err) {
    return ogmJson_({ ok: false, error: String((err && err.message) || err) });
  }
}

function ogmJson_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* accepts either ORDERGY's own shape or a Shopify order payload */
function ogmIncoming_(body) {
  var o = (body && body.order) || body || {};
  var src = o.shipping_address ? o : null;   /* Shopify order */
  if (src) {
    var a = src.shipping_address || {};
    var line = (src.line_items && src.line_items[0] && src.line_items[0].title) || '';
    return {
      name: String(a.name || src.customer && src.customer.first_name || '').trim(),
      phone: String(a.phone || src.phone || src.customer && src.customer.phone || '').replace(/[^\d]/g, ''),
      area: String(a.city || '').trim(),
      address: [a.address1, a.address2].filter(Boolean).join('، '),
      amount: String(src.total_outstanding || src.total_price || '').replace(/[^\d.]/g, ''),
      weight: '',
      note: line,
      externalID: String(src.id || '')
    };
  }
  return {
    name: String(o.name || o.customerName || '').trim(),
    phone: String(o.phone || o.customerPhone || '').replace(/[^\d]/g, ''),
    area: String(o.area || o.deliveryArea || '').trim(),
    address: String(o.address || o.delivery || '').trim(),
    amount: String(o.amount || o.total || '').replace(/[^\d.]/g, ''),
    weight: String(o.weight || '').replace(/[^\d.]/g, ''),
    note: String(o.note || '').trim(),
    externalID: String(o.id || o.externalID || '').trim()
  };
}

function ogmCreateForMerchant_(user, order) {
  var phone = String(order.phone || '');
  if (phone.length === 10) phone = '0' + phone;
  if (!/^01[0125][0-9]{8}$/.test(phone)) throw new Error('customer phone is not a valid Egyptian mobile');
  if (!order.address && !order.area) throw new Error('address is required');

  var pickupCoords = coordsFromUrl_(user.PickupMapURL);
  if (!pickupCoords) throw new Error('the merchant account has no pickup location on the map yet');

  var sess = authCreateSession_(user);
  try {
    /* delivery point: geocode the address the store sent */
    var text = [order.area, order.address].filter(Boolean).join(' ');
    var g = geoSuggest({ token: sess.token, text: text, biasLat: pickupCoords.lat, biasLng: pickupCoords.lng });
    var hit = (g && g.items && g.items[0]) || null;
    if (!hit) throw new Error('could not find the delivery address on the map: ' + text);
    var deliveryText = order.address || order.area;

    var payload = {
      token: sess.token,
      pickupArea: ogmPickupArea_(user),
      deliveryArea: order.area || ogmAreaFromLabel_(hit.label),
      pickup: String(user.PickupAddress || ''),
      delivery: deliveryText,
      customerName: order.name,
      customerPhone: phone,
      senderPhone: String(user.Phone || ''),
      orderMode: 'send',
      clientRequestID: 'api-' + (order.externalID ? String(order.externalID).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40) : Utilities.getUuid().replace(/-/g, '').slice(0, 24)),
      collectTotal: Number(order.amount || 0),
      weightKg: Number(order.weight || 3),
      pickupLat: pickupCoords.lat,
      pickupLng: pickupCoords.lng,
      deliveryLat: hit.lat,
      deliveryLng: hit.lon,
      pinConfirm: { confirmed: true, src: 'suggest', lat: hit.lat, lng: hit.lon, addr: deliveryText },
      deliveryMode: 'today',
      scheduledDate: '',
      scheduledHour: ''
    };
    var r = merchantCreateOrder(payload);
    return { ok: true, orderID: r && r.orderID, duplicate: !!(r && r.duplicate), address: hit.label };
  } finally {
    try { authSessionDel_(ogmProps_(), authSessionKey_(sess.token)); } catch (e) { }
  }
}

/* "٥ شارع مصطفى النحاس، مدينة نصر" -> "مدينة نصر" (last segment), else the whole text */
function ogmPickupArea_(user) {
  var a = String(user.PickupAddress || '').trim();
  if (!a) return '';
  var parts = a.split(/[،,]/).map(function (s) { return s.trim(); }).filter(Boolean);
  var last = parts.length ? parts[parts.length - 1] : a;
  return last.slice(0, 80);
}

function ogmAreaFromLabel_(label) {
  var parts = String(label || '').split(/[،,]/).map(function (s) { return s.trim(); }).filter(Boolean);
  return (parts.length > 1 ? parts[parts.length - 2] : parts[0] || '').slice(0, 80);
}



/* ---------- Referral payout requests (one pending per user, manual payment by admin) ---------- */
var OG_REF_MIN_PAYOUT_ = 100; // minimum (EGP) to request a referral payout
function ogRefReqGet_(uid) {
  var r = PropertiesService.getScriptProperties().getProperty("REFREQ_" + uid);
  if (!r) return null;
  try { return JSON.parse(r); } catch (e) { return null; }
}
function ogRefPayoutInfo_(user) {
  var m = String(user.PayoutMethod || ""), a = String(user.PayoutAccount || "").trim();
  if (m && a) return {method: m, account: a};
  var w = PropertiesService.getScriptProperties().getProperty("REFWALLET_" + user.UserID) || "";
  return w ? {method: "wallet", account: w} : null;
}
function ogRefMask_(info) {
  if (!info) return "";
  var a = String(info.account), t = a.length > 6 ? a.slice(0, 4) + "••••" + a.slice(-3) : a;
  return (info.method === "instapay" ? "InstaPay " : "محفظة ") + t;
}
function ogRefPayoutView_(user) {
  var p = ogRefReqGet_(String(user.UserID));
  var hold = p ? String(p.holder || "") : (PropertiesService.getScriptProperties().getProperty("REFWNAME_" + user.UserID) || String(user.Name || ""));
  return {min: OG_REF_MIN_PAYOUT_, step: OG_REF_MIN_PAYOUT_, pending: p ? Number(p.amount) : 0, holder: hold, payTail: ogRefMask_(p ? {method: p.method, account: p.account} : ogRefPayoutInfo_(user))};
}
function referralPayoutRequest(data) {
  data = data || {};
  var user = authRequireSession_(data.token);
  if (String(user.Role) === "admin") throw new Error("غير مسموح لك بتنفيذ هذا الإجراء.");
  return withLock_(function () {
    var uid = String(user.UserID);
    if (ogRefReqGet_(uid)) throw new Error("عندك طلب صرف لسه تحت المراجعة.");
    var rows = readTable_(APP.SHEETS.REFERRALS).filter(function (r) { return String(r.ReferrerID) === uid && r.Status === "Accrued"; });
    var amt = round2_(rows.reduce(function (t, r) { return t + num_(r.Amount); }, 0));
    if (amt < OG_REF_MIN_PAYOUT_) throw new Error("أقل مبلغ لطلب الصرف " + OG_REF_MIN_PAYOUT_ + " ج. باقي " + round2_(OG_REF_MIN_PAYOUT_ - amt) + " ج.");
    amt = Math.floor(amt / OG_REF_MIN_PAYOUT_) * OG_REF_MIN_PAYOUT_; // payouts come in whole hundreds: 100, 200, 300...
    var info = ogRefPayoutInfo_(user);
    if (!info) {
      var n = rchNormPhone_(data.wallet);
      if (!n) throw new Error("اكتب رقم محفظة موبايل مصري صحيح.");
      var hn = String(data.walletName || "").replace(/\s+/g, " ").trim().slice(0, 60);
      if (hn.length < 3) throw new Error("اكتب اسم صاحب المحفظة.");
      info = {method: "wallet", account: "0" + n.slice(2)};
      PropertiesService.getScriptProperties().setProperty("REFWALLET_" + uid, info.account);
      PropertiesService.getScriptProperties().setProperty("REFWNAME_" + uid, hn);
    }
    var req = {id: newID_("RFP"), uid: uid, name: String(user.StoreName || user.Name || ""), role: String(user.Role || ""), code: String(user.ReferralCode || ""),
      amount: amt, orders: rows.length, method: info.method, account: info.account,
      holder: PropertiesService.getScriptProperties().getProperty("REFWNAME_" + uid) || String(user.Name || ""), at: new Date().toISOString()};
    PropertiesService.getScriptProperties().setProperty("REFREQ_" + uid, JSON.stringify(req));
    return {success: true, amount: amt, payTail: ogRefMask_(info)};
  });
}
function ogRefActionItems_() {
  var P = PropertiesService.getScriptProperties().getProperties(), out = [], now = Date.now();
  Object.keys(P).forEach(function (k) {
    if (k.indexOf("REFREQ_") !== 0) return;
    var r; try { r = JSON.parse(P[k]); } catch (e) { return; }
    out.push({id: r.id, source: "referral", severity: "med",
      title: "طلب صرف مستحقات إحالة: " + r.name + " (" + (r.role === "courier" ? "مندوب" : "تاجر") + ")",
      detail: r.amount + " ج · " + r.orders + " أوردر · " + (r.method === "instapay" ? "InstaPay " : "محفظة ") + r.account + (r.holder ? " · باسم " + r.holder : "") + " · كود " + r.code + " · لازم يتحول خلال 72 ساعة من الطلب",
      ageMin: Math.max(0, Math.round((now - Date.parse(r.at)) / 60000)),
      copy: r.account, action: {label: "تم الدفع", fn: "refpaid", args: [r.id, r.account, r.amount]}});
  });
  return out;
}
function adminPanelReferralPaid(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  return withLock_(function () {
    var P = PropertiesService.getScriptProperties().getProperties(), req = null, key = "";
    Object.keys(P).forEach(function (k) {
      if (k.indexOf("REFREQ_") !== 0) return;
      try { var r = JSON.parse(P[k]); if (String(r.id) === String(data.id)) { req = r; key = k; } } catch (e) {}
    });
    if (!req) throw new Error("الطلب ده اتقفل قبل كده.");
    var left = Number(req.amount), ref = "طلب " + req.id, paid = 0;
    readTable_(APP.SHEETS.REFERRALS).filter(function (r) { return String(r.ReferrerID) === String(req.uid) && r.Status === "Accrued"; }).forEach(function (r) {
      if (left <= 0) return;
      updateRowWhere_(APP.SHEETS.REFERRALS, function (x) { return String(x.ReferralID) === String(r.ReferralID); }, {Status: "Paid", PaidAt: authNow_(), PayoutRef: ref});
      left = round2_(left - num_(r.Amount)); paid = round2_(paid + num_(r.Amount));
    });
    PropertiesService.getScriptProperties().deleteProperty(key);
    return {success: true, paid: paid};
  });
}

/* ---------- Per-trip max weight by vehicle (walk 15, bicycle 15, motorcycle 25, car 35 kg). Unknown vehicle = no weight limit. ---------- */
var OG_VEHICLE_MAX_KG_ = {walk: 15, bicycle: 15, motorcycle: 25, car: 35, truck: 100};
function ogVehicleMaxKg_(user) {
  try { var d = courierDossierRead_(user.UserID) || {}; return OG_VEHICLE_MAX_KG_[String((d.vehicle || {}).type || "")] || 0; } catch (e) { return 0; }
}
/* Orders per trip by vehicle (car/truck/tricycle/motorcycle 10, bicycle 5, walk 3). Unknown vehicle = the highest limit. Returns are never counted (courierActiveCount_ only counts Assigned/PickedUp). */
function ogTripMax_(user) {
  var top = APP.TRIP_MAX_ORDERS;
  try { var d = courierDossierRead_(user.UserID) || {}; var n = APP.TRIP_MAX_BY_VEHICLE[String((d.vehicle || {}).type || "")]; return n || top; } catch (e) { return top; }
}
function ogOrderKg_(o) {
  var extra = Math.max(0, Math.round((num_(o && o.DeliveryFee) - APP.SHIPPING_FEE) / APP.WEIGHT_EXTRA_FEE));
  return Math.min(APP.WEIGHT_MAX_KG, APP.WEIGHT_BASE_KG + extra);
}
function ogTripKg_(list, physical) {
  var ids = {}, kg = 0;
  (list || []).concat(physical || []).forEach(function (o) { var k = String(o.OrderID); if (ids[k]) return; ids[k] = 1; kg += ogOrderKg_(o); });
  return kg;
}
function ogWeightMsg_(user, kg) { return "وزن الرحلة " + kg + " كجم، وده أكتر من الحد المسموح لوسيلتك (" + ogVehicleMaxKg_(user) + " كجم). اختار أوردرات أقل."; }

/* ===== merchant fines: debt, block at 40, payment through the Receiver flow ===== */
function ogFinesActive_(userID) {
  return readTable_(APP.SHEETS.FINES).filter(function (f) { return String(f.UserID) === String(userID) && String(f.Status) === "Active"; })
    .sort(function (a, b) { return String(a.CreatedAt).localeCompare(String(b.CreatedAt)); });
}
function ogFinesTotal_(userID) {
  return round2_(ogFinesActive_(userID).reduce(function (s, f) { return s + num_(f.Amount); }, 0));
}
function ogFineGate_(user) {
  var t = ogFinesTotal_(user.UserID);
  if (t >= APP.FINE.MERCHANT_BLOCK_AT) throw new Error("عليك غرامات " + t + " ج. سدّدها وهتقدر تضيف أوردرات جديدة على طول.");
}
function ogMfUser_(token) {
  var u = authRequireSession_(token);
  if (["merchant", "personal"].indexOf(String(u.Role)) < 0) throw new Error("غير مسموح.");
  return u;
}
function merchantFinePayInfo(data) {
  var u = ogMfUser_((data || {}).token);
  var st = rchSettingsStatus_(), a = rchAccountsEff_();
  var ready = rchMode_() === "TEST" ? bool_(u.IsDemo) : (st.complete && !bool_(u.IsDemo) && rchDeviceFresh_(30));
  return {success: true, mode: rchMode_(), ready: ready, total: ogFinesTotal_(u.UserID), blockAt: APP.FINE.MERCHANT_BLOCK_AT,
    expiryMin: rchExpiryMin_(), testAccounts: rchMode_() === "TEST" && !st.complete, supportWa: st.supportWa || null,
    providers: ready ? RCH.PROVIDERS.filter(function (p) { return a[p] && a[p].id; }) : []};
}
function merchantFinePayCreate(data) {
  data = data || {};
  var user = ogMfUser_(data.token);
  var provider = String(data.provider || "").toLowerCase();
  if (RCH.PROVIDERS.indexOf(provider) < 0) throw new Error("اختار وسيلة التحويل.");
  if (rchMode_() !== "TEST" && !(rchSettingsStatus_().complete && rchDeviceFresh_(30))) throw new Error("الخدمة لسه ماتفعلتش.");
  try { rchLazySweep_(); } catch (e) {}
  var acct = rchAccountsEff_()[provider];
  if (!acct || !acct.id) throw new Error("الوسيلة دي مش متاحة دلوقتي.");
  if (rchMode_() === "TEST" && !bool_(user.IsDemo)) throw new Error("الخدمة قيد التجربة.");
  if (rchMode_() === "LIVE" && bool_(user.IsDemo)) throw new Error("حسابات التجربة مش متاحة في الوضع الحقيقي.");
  return withLock_(function () {
    var total = ogFinesTotal_(user.UserID);
    if (!(total > 0)) throw new Error("مفيش غرامات مستحقة.");
    var piasters = rchPiasters_(total);
    if (rchUniqueAmount_()) piasters = piasters - (piasters % 100) + Math.floor(Math.random() * 99) + 1;
    var now = Date.now();
    var mine = readTable_(RCH.SHEETS.REQ).filter(function (r) { return String(r.CourierID) === String(user.UserID) && ["Pending", "Verifying"].indexOf(String(r.Status)) >= 0 && now <= Date.parse(r.ExpiresAt); });
    if (mine.length >= RCH.MAX_OPEN_PER_COURIER) throw new Error("عندك طلب سداد شغال. كمّله أو استنى ينتهي.");
    var rid = newID_("RCH"), disp = rchNextDisplayNo_();
    appendStrict_(RCH.SHEETS.REQ, {RechargeID: rid, DisplayNo: disp, CourierID: user.UserID, AmountPiasters: piasters, Provider: provider,
      SubmittedRef: "", Status: "Pending", CreatedAt: rchNow_(), ExpiresAt: new Date(now + rchExpiryMin_() * 60000).toISOString(),
      SubmittedAt: "", CompletedAt: "", MatchedTransferID: "", LedgerID: "", Note: "FINES", Mode: rchMode_(), UpdatedAt: rchNow_()});
    rchAudit_("merchant:" + user.UserID, "created", rid, "", "fines " + provider + " " + piasters + "pt");
    return {success: true, rechargeID: rid, displayNo: disp, amount: rchPounds_(piasters), provider: provider,
      account: {id: acct.id, name: acct.name || ""}, expiresAt: new Date(now + rchExpiryMin_() * 60000).toISOString()};
  });
}
function merchantTopupInfo(data) {
  var u = ogMfUser_((data || {}).token);
  var st = rchSettingsStatus_(), a = rchAccountsEff_();
  var ready = rchMode_() === "TEST" ? bool_(u.IsDemo) : st.complete;
  return {success: true, mode: rchMode_(), ready: ready, total: ogFinesTotal_(u.UserID), balance: round2_(u.Balance), held: round2_(num_(u.HeldBalance) || 0), min: APP.TOPUP.MIN, max: APP.TOPUP.MAX,
    expiryMin: rchExpiryMin_(), testAccounts: rchMode_() === "TEST" && !st.complete, supportWa: st.supportWa || null,
    providers: ready ? RCH.PROVIDERS.filter(function (p) { return a[p] && a[p].id; }) : []};
}
function merchantTopupCreate(data) {
  data = data || {};
  var user = ogMfUser_(data.token);
  var pounds = Number(data.amount), provider = String(data.provider || "").toLowerCase();
  if (!(isFinite(pounds) && pounds >= APP.TOPUP.MIN && pounds <= APP.TOPUP.MAX)) throw new Error("المبلغ لازم يكون بين " + APP.TOPUP.MIN + " و " + APP.TOPUP.MAX + " ج.م.");
  if (RCH.PROVIDERS.indexOf(provider) < 0) throw new Error("اختار وسيلة التحويل.");
  if (rchMode_() !== "TEST" && !rchSettingsStatus_().complete) throw new Error("الخدمة لسه ماتفعلتش.");
  try { rchLazySweep_(); } catch (e) {}
  var acct = rchAccountsEff_()[provider];
  if (!acct || !acct.id) throw new Error("الوسيلة دي مش متاحة دلوقتي.");
  if (rchMode_() === "TEST" && !bool_(user.IsDemo)) throw new Error("الخدمة قيد التجربة.");
  var piasters = rchPiasters_(pounds);
  if (rchUniqueAmount_()) piasters = piasters - (piasters % 100) + Math.floor(Math.random() * 99) + 1;
  return withLock_(function () {
    var now = Date.now();
    var mine = readTable_(RCH.SHEETS.REQ).filter(function (r) { return String(r.CourierID) === String(user.UserID) && ["Pending", "Verifying"].indexOf(String(r.Status)) >= 0 && now <= Date.parse(r.ExpiresAt); });
    if (mine.length >= RCH.MAX_OPEN_PER_COURIER) throw new Error("عندك طلب شغال. كمّله أو استنى ينتهي.");
    var rid = newID_("RCH"), disp = rchNextDisplayNo_();
    appendStrict_(RCH.SHEETS.REQ, {RechargeID: rid, DisplayNo: disp, CourierID: user.UserID, AmountPiasters: piasters, Provider: provider,
      SubmittedRef: "", Status: "Pending", CreatedAt: rchNow_(), ExpiresAt: new Date(now + rchExpiryMin_() * 60000).toISOString(),
      SubmittedAt: "", CompletedAt: "", MatchedTransferID: "", LedgerID: "", Note: "TOPUP", Mode: rchMode_(), UpdatedAt: rchNow_()});
    rchAudit_("merchant:" + user.UserID, "created", rid, "", "topup " + provider + " " + piasters + "pt");
    return {success: true, rechargeID: rid, displayNo: disp, amount: rchPounds_(piasters), provider: provider,
      account: {id: acct.id, name: acct.name || ""}, expiresAt: new Date(now + rchExpiryMin_() * 60000).toISOString()};
  });
}
function merchantFinePaySubmitRef(data) { ogMfUser_((data || {}).token); return courierRechargeSubmitRef(data); }
function merchantFinePayStatus(data) { ogMfUser_((data || {}).token); return courierRechargeStatus(data); }
function merchantFinePayCancel(data) { ogMfUser_((data || {}).token); return courierRechargeCancel(data); }
/** Called from rchCredit_ inside withLock_: a verified transfer marks the merchant's oldest Active fines Paid (whole pounds covered). No wallet balance moves. */
function ogFinePayCredit_(req, trf, merchant, rechargeID, transferID, actor) {
  if (rchMode_() === "TEST" && !bool_(merchant.IsDemo)) throw new Error("TEST mode: only demo accounts can pay");
  if (rchMode_() === "LIVE" && bool_(merchant.IsDemo)) throw new Error("LIVE mode: demo accounts are never credited");
  var pounds = Math.floor(Number(req.AmountPiasters) / 100), cum = 0, ids = [];
  ogFinesActive_(merchant.UserID).forEach(function (f) {
    var a = num_(f.Amount);
    if (cum + a <= pounds) {
      cum += a; ids.push(String(f.FineID));
      updateRowWhere_(APP.SHEETS.FINES, function (x) { return String(x.FineID) === String(f.FineID); }, {Status: "Paid", ReviewedAt: authNow_(), ReviewNote: "paid " + rechargeID});
    }
  });
  var rest_ = round2_(pounds - cum), topLed_ = "";
  if (String(req.Note) === "TOPUP" && rest_ > 0) topLed_ = balanceMove_(merchant.UserID, "TOPUP", rest_, "", "", "RCH:" + rechargeID);
  rchFinishStates_(req, trf, topLed_ || ("FINES:" + ids.length));
  rchAudit_(actor, topLed_ ? "topup" : "fines-paid", rechargeID, transferID, ids.join(",") + " fines " + cum + "EGP, balance " + rest_ + "EGP");
  try {
    sendPush_({eventId: "rchf-" + rechargeID, sound: "cash", userID: String(merchant.UserID), orderRef: req.DisplayNo, stage: "general",
      occurredAt: String(Date.now()), title: "تم سداد الغرامات", body: "اتسدد " + cum + " ج وحسابك اتفتح لإضافة أوردرات."});
  } catch (e) {}
  return {ok: true, fines: ids};
}

/* ===== Partial delivery (item 49): delivered pieces count as a normal delivery, rejected pieces go back as a return leg.
 * Money: the courier collects only the received pieces (+ shipping if the customer pays it). The return fee 75 is paid by the merchant
 * directly (50 courier / 10 platform). The platform 10 is taken from the courier's balance at merchant confirmation with the existing
 * RETURNFEE ledger type. No netting. Demo orders only until approved live. ===== */
var PARTIAL_COLS_ = ["PieceResults", "CollectedAmount", "PartialReturnState", "PartialReturnFeeLedgerID", "OriginalTotalAmount"];
function ogPartialPieces_(o) { var a; try { a = JSON.parse(String(o.PiecesJSON || "[]")); } catch (e) { a = []; } return Array.isArray(a) ? a : []; }
function courierPartialDeliver(data) {
  data = data || {};
  var user = authRequireSession_(data.token, "courier");
  var res = Array.isArray(data.results) ? data.results.map(function (x) { return String(x) === "received" ? "received" : "rejected"; }) : [];
  // One lock for the whole action: two quick taps can never both change the amount, and a repeat of a finished one gets the same answer.
  return withLock_(function () {
  var o0 = getOrder_(data.orderID);
  if (!o0 || String(o0.CourierID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
  if (String(o0.Status) === "Delivered" && o0.PartialReturnState) {
    var was = []; try { was = JSON.parse(String(o0.PieceResults || "[]")); } catch (e0) {}
    return {success: true, duplicate: true, collected: num_(o0.CollectedAmount), rejected: was.filter(function (x) { return x !== "received"; }).length, received: was.filter(function (x) { return x === "received"; }).length, returnFee: num_(o0.ReturnFee) || APP.RETURN_FEE};
  }
  if (String(o0.Status) !== "PickedUp") throw new Error("التسليم الجزئي بعد الاستلام من التاجر وعند باب العميل بس.");
  if (!bool_(o0.PartialDelivery)) throw new Error("الأوردر ده مش متفعّل فيه التسليم الجزئي.");
  var pieces = ogPartialPieces_(o0);
  if (!pieces.length || res.length !== pieces.length) throw new Error("حدد نتيجة كل قطعة (استلم أو رفض).");
  var got = 0, nRec = 0, nRej = 0;
  pieces.forEach(function (p, i) { if (res[i] === "received") { got += Number(p.price) || 0; nRec++; } else nRej++; });
  if (nRec < 1 || nRej < 1) throw new Error("لو العميل استلم كل القطع أو رفضها كلها، استخدم التسليم أو الرفض العادي.");
  got = round2_(got);
  var shipIn = customerShipInput_(o0, data.customerShip);   // an older open page does not send it: the whole fee, as before
  var shipCust = shippingPayer_(o0) === "merchant" ? 0 : shipIn.CustomerShipPaid !== undefined ? shipIn.CustomerShipPaid : round2_(num_(o0.DeliveryFee) || APP.SHIPPING_FEE);
  var collected = round2_(got + shipCust);
  if (round2_(Number(data.collectedAmount)) !== collected) throw new Error("المبلغ المحصّل لازم يكون " + collected + " ج (القطع المستلمة" + (shipCust ? " + الشحن" : "") + ").");
  ogEnsureOrderCols_(PARTIAL_COLS_);
  var origTotal = num_(o0.TotalAmount);
  withLock_(function () { updateOrder_(o0.OrderID, {OriginalTotalAmount: origTotal, TotalAmount: got}); });
  try {
    courierUpdateOrderStatus(Object.assign({}, data, {status: "Delivered"}));
  } catch (err) {
    try { withLock_(function () { var c = getOrder_(o0.OrderID); if (String(c.Status) !== "Delivered") updateOrder_(o0.OrderID, {TotalAmount: origTotal}); }); } catch (e2) {}
    throw err;
  }
  return withLock_(function () {
    returnHandoffColumnsReady_();
    var o = getOrder_(o0.OrderID);
    updateOrder_(o.OrderID, Object.assign({}, newReturnHandoffFields_(o), shipIn, {
      PieceResults: JSON.stringify(res), CollectedAmount: collected, PartialReturnState: "AwaitingHandoff",
      ReturnReason: "تسليم جزئي", ReturnFee: APP.RETURN_FEE, ReturnCourierShare: APP.RETURN_COURIER_SHARE, ReturnPlatformShare: APP.RETURN_PLATFORM_SHARE
    }));
    refreshTripStatus_(o.TripID);   // the pieces go back to the merchant, so the trip is not over yet
    return {success: true, collected: collected, rejected: nRej, received: nRec, returnFee: APP.RETURN_FEE};
  });
  });
}
/** The courier hands the rejected pieces back: the merchant then confirms from their account. */
function courierPartialReturnHandoff(data) {
  data = data || {};
  var user = authRequireSession_(data.token, "courier");
  return withLock_(function () {
    var o = getOrder_(data.orderID);
    if (!o || returnCarrierID_(o) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    var tr = returnTransferRecord_(o);
    if (tr && tr.cashReceivedAt && tr.state !== "Committed") throw new Error("استلمت فلوس النقل من المندوب التاني. كمّل النقل معاه بالكود.");
    if (String(o.PartialReturnState) !== "AwaitingHandoff") throw new Error("مفيش مرتجع جزئي مستني التسليم.");
    updateOrder_(o.OrderID, {PartialReturnState: "AwaitingMerchantConfirm", ReturnHandedOverAt: authNow_(), ReturnHandedOverBy: String(user.UserID), ReturnOTP: ""});
    return {success: true};
  });
}
/** The merchant confirms he received the rejected pieces. Takes the platform share of the return fee from the courier (existing RETURNFEE type). */
function merchantPartialReturnDispute(data) {
  data = data || {};
  var user = authRequireSession_(data.token, "merchant");
  return withLock_(function () {
    var o = getOrder_(data.orderID);
    if (!o || String(o.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (String(o.PartialReturnState) !== "AwaitingMerchantConfirm") throw new Error("مفيش مبلغ مستني تأكيدك على الأوردر ده.");
    var cr = authFindUserByID_(o.CourierID) || {};
    var desc = "طعن من التاجر: المبلغ المحوّل ما وصلش. أوردر " + o.OrderID + ". المبلغ المحصّل " + num_(o.CollectedAmount) + " ج. " +
      "التاجر: " + (user.Name || "") + " " + (user.Phone || "") + ". المندوب: " + (cr.Name || "") + " " + (cr.Phone || "") + ". " +
      "العميل: " + (o.CustomerName || "") + " " + (o.CustomerPhone || "") + ".";
    var cid = newID_("CMP"), now = authNow_();
    appendStrict_(APP.SHEETS.COMPLAINTS, {ComplaintID: cid, UserID: user.UserID, Category: "تسوية مالية", Reason: "طعن: المبلغ ما وصلش (تسليم جزئي)",
      OrderID: o.OrderID, Description: desc.slice(0, 1000), Status: "Open", AdminReply: "", CreatedAt: now, UpdatedAt: now});
    updateOrder_(o.OrderID, {PartialReturnState: "Disputed"});
    try {
      sendPush_({eventId: "pdisp-" + cid, userID: String(o.CourierID), orderRef: o.OrderID, stage: "general", occurredAt: String(Date.now()),
        title: "طعن على أوردر " + o.OrderID, body: "التاجر بيقول إن المبلغ ما وصلوش. راجع التحويل بتاعك."});
    } catch (e) {}
    return {success: true, complaintID: cid};
  });
}
function merchantPartialReturnConfirm(data) {
  data = data || {};
  var user = authRequireSession_(data.token, "merchant");
  return withLock_(function () {
    var o = getOrder_(data.orderID);
    if (!o || String(o.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (String(o.PartialReturnState) !== "AwaitingMerchantConfirm") throw new Error("مفيش مرتجع جزئي مستني تأكيدك.");
    var led = balanceMove_(returnCarrierID_(o), "RETURNFEE", num_(o.ReturnPlatformShare) || APP.RETURN_PLATFORM_SHARE, o.OrderID, dispatchOrderTripID_(o), "partial-return-fee");
    updateOrder_(o.OrderID, {PartialReturnState: "Done", PartialReturnFeeLedgerID: led, MerchantReturnConfirmed: true, ReturnConfirmedAt: authNow_()});
    refreshTripStatus_(o.TripID);
    if (dispatchOrderTripID_(o) !== String(o.TripID)) refreshTripStatus_(dispatchOrderTripID_(o));
    return {success: true};
  });
}

/** Merchant/personal finance log: signed rows from the balance ledger, newest first. Read-only. */
function merchantFinanceLog(data) {
  var u = ogMfUser_((data || {}).token);
  var POS = {CREDIT: "إضافة رصيد", TOPUP: "إضافة رصيد", REFUND: "استرجاع", RELEASE: "إفراج عن مبلغ محجوز", BONUS: "مكافأة", ADJUST_PLUS: "تسوية"};
  var NEG = {HOLD: "حجز مبلغ", DEDUCT: "خصم", CHARGE: "خصم", FINE: "غرامة", COMMISSION: "عمولة أوردرجي", FEE: "رسوم"};
  var items = readTable_(APP.SHEETS.LEDGER)
    .filter(function (l) { return String(l.UserID) === String(u.UserID); })
    .sort(function (a, b) { return String(b.CreatedAt).localeCompare(String(a.CreatedAt)); })
    .slice(0, 100)
    .map(function (l) {
      var t = String(l.Type || "").toUpperCase(), amt = num_(l.Amount), pos = POS[t] != null;
      var kind = t === "FINE" ? "fine" : (t === "TOPUP" || t === "CREDIT") ? "topup" : (t === "COMMISSION") ? "commission" : "settle";
      return {ts: l.CreatedAt, type: kind, title: POS[t] || NEG[t] || t, sub: l.OrderID ? ("أوردر " + l.OrderID) : "", amount: pos ? Math.abs(amt) : -Math.abs(amt), balanceAfter: num_(l.BalanceAfter)};
    });
  return {success: true, items: items};
}

/** One-time: delivery and return codes are 4 digits. Rewrites any older longer code in place. Never touches passwords. */
function ogOtp4Migrate_() { /* private: runs once from the merchant dashboard; not callable from the browser */
  return withLock_(() => {
    const rows = readTable_(APP.SHEETS.ORDERS);
    let n = 0;
    rows.forEach(o => {
      const ch = {};
      const d = String(o.DeliveryCode || ""), r = String(o.ReturnOTP || "");
      if (/^\d{5,}$/.test(d)) ch.DeliveryCode = String(1000 + (Number(d) % 9000));
      if (/^\d{5,}$/.test(r)) ch.ReturnOTP = String(1000 + (Number(r) % 9000));
      if (ch.DeliveryCode && ch.ReturnOTP === undefined && ch.DeliveryCode === r) ch.DeliveryCode = String(1000 + ((Number(ch.DeliveryCode) + 1111) % 9000));
      if (Object.keys(ch).length) { updateOrder_(o.OrderID, ch); n++; Logger.log("otp4 " + o.OrderID + " " + Object.keys(ch).join(",")); }
    });
    PropertiesService.getScriptProperties().setProperty("OTP4_MIGRATED_ROWS", String(n));
    return {success: true, rows: n};
  });
}
/* ---------- 81: transfer requests (a record only; the admin pays by hand, no external API) ---------- */
var OG_TRF_SHEET_ = "TransferRequests";
var OG_TRF_HEADERS_ = ["RequestID","UserID","Role","Name","Amount","Method","Account","Status","CreatedAt","SettledAt","Note"];
function ogTrfEnsure_(){
  var db = getDB_();
  var sh = db.getSheetByName(OG_TRF_SHEET_);
  if(!sh){ sh = db.insertSheet(OG_TRF_SHEET_); sh.appendRow(OG_TRF_HEADERS_); sh.getRange(1,1,sh.getMaxRows(),1).setNumberFormat("@"); }
  return sh;
}
function ogTrfRows_(){ var sh=getDB_().getSheetByName(OG_TRF_SHEET_); if(!sh||sh.getLastRow()<2) return []; return readTable_(OG_TRF_SHEET_); }
/** Transfer requests are only for two things: referral earnings (own flow: referralPayoutRequest) and contest prizes (here).
 *  A contest prize can be requested once per ended period the merchant actually won (delivered >= goal). The amount is the fixed prize. */
function ogContestPeriods_(){
  var day = 86400000, now = new Date(), out = [];
  var cur = contestRange_("weekly", now.toISOString());
  var curStart = Date.UTC.apply(null, cur.start.split("-").map(function(n, i){ return i === 1 ? Number(n) - 1 : Number(n); }));
  for (var i = 1; i <= 6; i++) {
    var s = curStart - i * 7 * day;
    out.push({kind: "weekly", start: Utilities.formatDate(new Date(s), "UTC", "yyyy-MM-dd"), end: Utilities.formatDate(new Date(s + 5 * day), "UTC", "yyyy-MM-dd")});
  }
  var cp = cairoDay_(now.toISOString()).split("-").map(Number);
  for (var j = 1; j <= 3; j++) {
    var ms = Date.UTC(cp[0], cp[1] - 1 - j, 1), me = Date.UTC(cp[0], cp[1] - j, 0);
    out.push({kind: "monthly", start: Utilities.formatDate(new Date(ms), "UTC", "yyyy-MM-dd"), end: Utilities.formatDate(new Date(me), "UTC", "yyyy-MM-dd")});
  }
  out.forEach(function(p){ p.key = p.kind + ":" + p.start; });
  return out;
}
function ogContestWins_(uid){
  var periods = ogContestPeriods_();
  var mine = readTable_(APP.SHEETS.ORDERS).filter(function(o){ return String(o.MerchantID) === String(uid) && String(o.Status) === "Delivered"; });
  var days = mine.map(function(o){ return cairoDay_(o.DeliveredAt); });
  return periods.map(function(p){
    var cfg = contestCfg_(p.kind), n = 0;
    days.forEach(function(d){ if (d && d >= p.start && d <= p.end) n++; });
    return {key: p.key, kind: p.kind, start: p.start, end: p.end, goal: cfg.goal, prize: cfg.prize, delivered: n, won: n >= cfg.goal};
  }).filter(function(p){ return p.won; });
}
function ogTrfContestState_(uid){
  var st = {};
  ogTrfRows_().forEach(function(r){
    if (String(r.UserID) !== String(uid)) return;
    var m = /^contest:([a-z]+:[0-9-]+)/.exec(String(r.Note || ""));
    if (!m) return;
    st[m[1]] = String(r.Status) === "Done" ? "done" : "requested";
  });
  return st;
}
function ogTrfRefReserved_(uid){
  var t = 0;
  ogTrfRows_().forEach(function(r){ if (String(r.UserID) === String(uid) && String(r.Status) === "Requested" && /^referral:/.test(String(r.Note || ""))) t += Number(r.Amount) || 0; });
  var old = ogRefReqGet_(String(uid));
  return round2_(t + (old ? Number(old.amount) || 0 : 0));
}
function ogTrfPayout_(user){
  var m = String(user.PayoutMethod || ""), a = String(user.PayoutAccount || "").trim();
  if (!m || !a) return null;
  var holder = String(user.PayoutName || PropertiesService.getScriptProperties().getProperty("REFWNAME_" + user.UserID) || user.Name || "").trim();
  return {method: m, account: a, holder: holder, label: m === "instapay" ? "InstaPay" : "محفظة"};
}
function transferOptions(data){
  data = data || {};
  var user = authRequireSession_(data.token);
  if (String(user.Role) === "admin") throw new Error("غير مسموح لك بتنفيذ هذا الإجراء.");
  var uid = String(user.UserID), out = {success: true, referral: null, contests: [], payout: ogTrfPayout_(user)};
  try {
    var rs = referralSummaryBase_(user), avail = Math.max(0, round2_(rs.accrued - ogTrfRefReserved_(uid)));
    out.referral = {accrued: rs.accrued, available: avail, min: OG_REF_MIN_PAYOUT_, step: 100, max: Math.floor(avail / 100) * 100};
  } catch (e) {}
  if (String(user.Role) === "merchant") {
    var st = ogTrfContestState_(uid);
    out.contests = ogContestWins_(uid).filter(function(w){ return !st[w.key]; });
    // Where the merchant stands in the running weekly and monthly contests (same count rule as the wins above).
    try {
      var days = readTable_(APP.SHEETS.ORDERS).filter(function(o){ return String(o.MerchantID) === uid && String(o.Status) === "Delivered"; }).map(function(o){ return cairoDay_(o.DeliveredAt); });
      out.progress = ["weekly", "monthly"].map(function(k){
        var cfg = contestCfg_(k), rg = contestRange_(k, new Date().toISOString()), n = 0;
        days.forEach(function(d){ if (d && d >= rg.start && d <= rg.end) n++; });
        return {kind: k, delivered: n, goal: cfg.goal, prize: cfg.prize, end: rg.end};
      });
    } catch (e) {}
  }
  return out;
}
function transferRequest(data){
  data = data || {};
  var user = authRequireSession_(data.token);
  if (String(user.Role) === "admin") throw new Error("غير مسموح لك بتنفيذ هذا الإجراء.");
  return withLock_(function(){
    var uid = String(user.UserID), src = String(data.source || "");
    var pay = ogTrfPayout_(user);
    if (!pay) throw new Error("سجّل وسيلة استلام (فودافون كاش أو إنستاباي) من حسابك الأول.");
    ogTrfEnsure_();
    var amount, note;
    if (src === "referral") {
      amount = Math.round(Number(data.amount));
      if (!isFinite(amount) || amount < OG_REF_MIN_PAYOUT_ || amount % 100 !== 0) throw new Error("المبلغ لازم يكون من مضاعفات 100 (100 أو 200 أو 300...).");
      var rs = referralSummaryBase_(user), avail = round2_(rs.accrued - ogTrfRefReserved_(uid));
      if (amount > avail) throw new Error("رصيد الإحالة المتاح " + Math.max(0, avail) + " ج بس.");
      note = "referral: أرباح إحالة";
    } else if (src === "contest") {
      if (String(user.Role) !== "merchant") throw new Error("جوايز المسابقات للتجار فقط.");
      var key = String(data.key || "");
      if (!/^(weekly|monthly):\d{4}-\d{2}-\d{2}$/.test(key)) throw new Error("طلب غير صالح.");
      var win = ogContestWins_(uid).filter(function(w){ return w.key === key; })[0];
      if (!win) throw new Error("مفيش جايزة مستحقة للفترة دي.");
      if (ogTrfContestState_(uid)[key]) throw new Error("الجايزة دي اتطلبت قبل كده.");
      amount = win.prize;
      note = "contest:" + key + " · جايزة مسابقة " + (win.kind === "monthly" ? "شهرية" : "أسبوعية") + " " + win.start + " → " + win.end;
    } else throw new Error("طلب التحويل متاح لأرباح الإحالة وجوايز المسابقات فقط.");
    var id = newID_("TRQ");
    appendStrict_(OG_TRF_SHEET_, {RequestID: id, UserID: uid, Role: String(user.Role || ""), Name: String(user.StoreName || user.Name || ""),
      Amount: amount, Method: pay.method, Account: pay.account, Status: "Requested", CreatedAt: authNow_(), SettledAt: "", Note: note + (pay.holder ? " · باسم " + pay.holder : "")});
    return {success: true, requestID: id, amount: amount};
  });
}
function myTransferRequests(data){
  var user = authRequireSession_((data||{}).token);
  var uid = String(user.UserID);
  return ogTrfRows_().filter(function(r){ return String(r.UserID)===uid; }).slice(-20).reverse().map(function(r){
    return {id:String(r.RequestID), amount:Number(r.Amount)||0, status:(String(r.Status)==="Done"?"تم":"مطلوب"),
      createdAt:String(r.CreatedAt||""), settledAt:String(r.SettledAt||""), note:String(r.Note||""),
      kind:/^referral:/.test(String(r.Note||""))?"referral":/^contest:/.test(String(r.Note||""))?"contest":"other"};
  });
}
function ogTrfActionItems_(){
  var now = Date.now();
  return ogTrfRows_().filter(function(r){ return String(r.Status)==="Requested"; }).map(function(r){
    return {id:String(r.RequestID), source:"transfer", severity:"high",
      title:"طلب تحويل: " + String(r.Name||r.UserID) + " (" + (String(r.Role)==="courier"?"مندوب":"تاجر") + ")",
      detail:(Number(r.Amount)||0) + " ج · " + (String(r.Method)==="instapay"?"InstaPay ":"محفظة ") + String(r.Account||"-") + (r.Note ? " · " + String(r.Note).replace(/^(contest:\S+ · |referral: ?)/, "") : ""),
      ageMin:Math.max(0, Math.round((now - Date.parse(String(r.CreatedAt||"")))/60000)),
      copy:String(r.Account||""), action:{label:"تم التحويل", fn:"trfdone", args:[String(r.RequestID), String(r.Account||""), Number(r.Amount)||0]}};
  });
}
function adminPanelTransferDone(data){
  data = data || {};
  authRequireSession_(data.token, "admin");
  return withLock_(function(){
    var hit = ogTrfRows_().filter(function(r){ return String(r.RequestID)===String(data.id); })[0];
    if(!hit) throw new Error("الطلب ده غير موجود.");
    if(String(hit.Status)!=="Requested") throw new Error("الطلب ده اتقفل قبل كده.");
    updateRowWhere_(OG_TRF_SHEET_, function(x){ return String(x.RequestID)===String(data.id); }, {Status:"Done", SettledAt:authNow_()});
    if (/^referral:/.test(String(hit.Note || ""))) {
      var left = Number(hit.Amount) || 0, ref = "طلب " + hit.RequestID;
      readTable_(APP.SHEETS.REFERRALS).filter(function (r) { return String(r.ReferrerID) === String(hit.UserID) && r.Status === "Accrued"; }).forEach(function (r) {
        if (left <= 0) return;
        updateRowWhere_(APP.SHEETS.REFERRALS, function (x) { return String(x.ReferralID) === String(r.ReferralID); }, {Status: "Paid", PaidAt: authNow_(), PayoutRef: ref});
        left = round2_(left - num_(r.Amount));
      });
    }
    return {success:true, requestID:String(data.id)};
  });
}


/* ---------- Settlement disputes in the admin action list ----------
 * A merchant (or a courier after 24h) disputes a transfer proof. The merchant's side is also a complaint (category "تسوية مالية"),
 * which the merchant follows from the complaints history. The courier's trips are NOT locked while it is open. */
function ogDispDetail_(o, users) {
  users = users || usersById_();
  var c = users[String(o.CourierID)] || {}, m = users[String(o.MerchantID)] || {}, tripName = "";
  try {
    var t = readTable_(APP.SHEETS.TRIPS).filter(function (x) { return String(x.TripID) === String(o.TripID); })[0];
    tripName = t ? String(t.TripName || t.TripID || "") : "";
  } catch (e) {}
  var url = "";
  if (o.SettlementProofFileID) { try { url = DriveApp.getFileById(String(o.SettlementProofFileID)).getUrl(); } catch (e) {} }
  return {
    orderID: String(o.OrderID), tripID: String(o.TripID || ""), tripName: tripName,
    goods: num_(o.TotalAmount), deliveryFee: num_(o.DeliveryFee), courierEarning: num_(o.CourierEarning),
    pickup: String(o.PickupAddress || ""), delivery: String(o.DeliveryAddress || ""), customer: String(o.CustomerName || ""), customerPhone: String(o.CustomerPhone || ""),
    createdAt: String(o.CreatedAt || ""), assignedAt: String(o.AssignedAt || ""), pickedUpAt: String(o.PickedUpAt || ""), deliveredAt: String(o.DeliveredAt || ""),
    method: String(o.SettlementMethod || ""), timing: String(o.SettlementTiming || ""), txnRef: String(o.SettlementProofRef || ""), proofUrl: url,
    proofAt: String(o.SettlementSubmittedAt || ""), openedAt: String(o.DisputeOpenedAt || ""), openedBy: String(o.DisputeBy || "courier"), note: String(o.DisputeNote || ""),
    complaintID: String(o.DisputeComplaintID || ""),
    courier: {id: String(o.CourierID || ""), name: String(c.Name || ""), phone: String(c.Phone || "")},
    merchant: {id: String(o.MerchantID || ""), store: String(m.StoreName || ""), name: String(m.Name || ""), phone: String(m.Phone || "")}
  };
}
function ogDispActionItems_() {
  var users = usersById_(), now = Date.now();
  return readTable_(APP.SHEETS.ORDERS).filter(function (o) { return String(o.SettlementStatus) === "Disputed"; }).map(function (o) {
    var d = ogDispDetail_(o, users), t = Date.parse(d.openedAt);
    return {id: d.orderID, source: "dispute", severity: "high",
      title: "اعتراض على تحويل أوردر " + d.orderID + (d.openedBy === "merchant" ? " (من التاجر)" : " (من المندوب)"),
      detail: "المندوب: " + (d.courier.name || "-") + " " + (d.courier.phone || "") + " · التاجر: " + (d.merchant.store || d.merchant.name || "-") + " " + (d.merchant.phone || "") + " · " + d.goods + " ج" + (d.note ? " · " + d.note : ""),
      ageMin: isNaN(t) ? 0 : Math.max(0, Math.round((now - t) / 60000)),
      action: {label: "راجع الاعتراض", fn: "disp", args: [d.orderID]}};
  });
}
function adminPanelGetDispute(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  var o = readTable_(APP.SHEETS.ORDERS).filter(function (x) { return String(x.OrderID) === String(data.orderID); })[0];
  if (!o) throw new Error("الأوردر غير موجود.");
  if (String(o.SettlementStatus) !== "Disputed") throw new Error("لا يوجد اعتراض مفتوح على هذا الأوردر.");
  return {success: true, dispute: ogDispDetail_(o)};
}
function adminPanelResolveDispute(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  adminResolveDispute_(String(data.orderID || ""), String(data.decision || ""), String(data.note || ""));
  return {success: true};
}
