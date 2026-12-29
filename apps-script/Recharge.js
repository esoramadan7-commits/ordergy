/**
 * Recharge.gs  (NEW FILE, DRAFT, not deployed)
 * Automatic courier balance top-up from receiver-phone notifications. Free tools only.
 *
 * Fits the live code (v290):
 *  - Money is moved ONLY through balanceMove_(userID,"TOPUP",pounds,...) inside withLock_. Users.Balance / HeldBalance and
 *    BalanceLedger stay the single wallet. No second wallet table. Commission reserve (at pickup), launch offer, 50+ trips
 *    negative-balance and the 48h debt timer are untouched: balanceMove_ already clears NegativeSince when a top-up brings the
 *    balance back to zero or above.
 *  - Idempotency key = BalanceLedger.Reference "RCH:<RechargeID>". One credit per request, enforced from the ledger itself.
 *  - New sheets (amounts are integer piasters here, converted to pounds only at the balanceMove_ call):
 *    RechargeRequests, IncomingTransfers, ReceiverDevices, RechargeAudit.
 *  - Payment Verification part (rchIngest_, rchMatch_) is separate from the wallet part (rchCredit_).
 *
 * SAFETY: RCH_MODE defaults to "TEST". In TEST mode only IsDemo couriers can be credited and only transfers marked test:true
 * are accepted. Switching to LIVE is a separate, explicit owner decision (Script Property RCH_MODE=LIVE).
 */

var RCH = {
  SHEETS: {REQ: "RechargeRequests", TRF: "IncomingTransfers", DEV: "ReceiverDevices", AUD: "RechargeAudit"},
  HEADERS: {
    RechargeRequests: ["RechargeID","DisplayNo","CourierID","AmountPiasters","Provider","SubmittedRef","Status",
      "CreatedAt","ExpiresAt","SubmittedAt","CompletedAt","MatchedTransferID","LedgerID","Note","Mode","UpdatedAt"],
    IncomingTransfers: ["TransferID","Provider","Ref","AmountPiasters","Sender","ReceivingAccount","TransferTime",
      "ReceivedAt","DeviceID","DedupeKey","VerifyStatus","MatchedRechargeID","Used","Note","Mode"],
    ReceiverDevices: ["DeviceID","Label","LastSeenAt","LastNotificationAt","BatteryPct","AppVersion"],
    RechargeAudit: ["AuditID","At","Actor","Action","RechargeID","TransferID","Details"]
  },
  TEXT_COLS: {RechargeRequests: ["SubmittedRef","DisplayNo"], IncomingTransfers: ["Ref","Sender","ReceivingAccount","DedupeKey"]},
  PROVIDERS: ["instapay", "vodafone"],
  // Request statuses: Pending, Verifying, Completed, ManualReview, Expired, Rejected, Duplicate, Cancelled
  DEFAULT_EXPIRY_MIN: 15,
  LATE_GRACE_MIN: 180,       // a transfer this long after expiry still goes to manual review, never ignored
  SKEW_SEC: 120,
  MAX_OPEN_PER_COURIER: 2,
  POLL_CACHE_SEC: 120
};

/* ---------- settings (Script Properties; owner-editable, none are secrets except the device secrets) ---------- */
function rchProp_(k, d) { var v = PropertiesService.getScriptProperties().getProperty("RCH_" + k); return (v === null || v === "") ? d : v; }
function rchMode_() { return rchProp_("MODE", "TEST") === "LIVE" ? "LIVE" : "TEST"; }
function rchExpiryMin_() { var n = Number(rchProp_("EXPIRY_MIN", RCH.DEFAULT_EXPIRY_MIN)); return n >= 5 && n <= 120 ? n : RCH.DEFAULT_EXPIRY_MIN; }
/** RCH_ACCOUNTS = {"instapay":{"id":"...","name":"..."},"vodafone":{"id":"01...","name":"..."}}  (receiving accounts, whitelist + display) */
var RCH_TEST_ACCOUNTS_ = {instapay: {id: "ordergy@instapay", name: "ORDERGY (تجريبي)"}, vodafone: {id: "01000000000", name: "ORDERGY (تجريبي)"}};
/** Accounts used for matching and display. TEST mode with settings not yet saved: built-in test accounts, so the demo courier can see the flow. Never in LIVE. */
function rchAccountsEff_() { return (rchMode_() === "TEST" && !rchSettingsStatus_().complete) ? RCH_TEST_ACCOUNTS_ : rchAccounts_(); }
function rchAccounts_() { try { return JSON.parse(rchProp_("ACCOUNTS", "{}")); } catch (e) { return {}; } }
/** RCH_DEVICES = {"<deviceId>":"<secret>"}  (set by the owner from the editor, never typed in chat or in HTML) */
function rchDevices_() { try { return JSON.parse(rchProp_("DEVICES", "{}")); } catch (e) { return {}; } }
/** RCH_UNIQUE_AMOUNT = "true" turns on unique-cents matching for transfers that carry no usable reference. Default off. */
function rchUniqueAmount_() { return rchProp_("UNIQUE_AMOUNT", "false") === "true"; }

/* ---------- setup (admin, run from the editor): creates sheets with text-forced reference columns. Never touches existing sheets. ---------- */
function rchAfterHeartbeat_() { try { rchClearPairingIfConnected_(); rchEnsureActive_("heartbeat"); rchLazySweep_(); } catch (e) {} }

/* ---------- small helpers ---------- */
function rchNow_() { return new Date().toISOString(); }
function rchHex_(bytes) { return bytes.map(function (b) { return ("0" + (b & 255).toString(16)).slice(-2); }).join(""); }
function rchEq_(a, b) { a = String(a); b = String(b); if (a.length !== b.length) return false; var r = 0; for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
function rchJson_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function rchPounds_(piasters) { return Math.round(piasters) / 100; }
function rchPiasters_(pounds) { return Math.round(Number(pounds) * 100); }
function rchNormRef_(s) { return String(s == null ? "" : s).replace(/[\s\-_.]/g, "").toLowerCase(); }
function rchAudit_(actor, action, rid, tid, details) {
  try {
    appendStrict_(RCH.SHEETS.AUD, {AuditID: newID_("AUD"), At: rchNow_(), Actor: actor, Action: action, RechargeID: rid || "", TransferID: tid || "", Details: String(details || "").slice(0, 400)});
  } catch (e) { /* audit failure must never block money safety; the ledger row is the record */ }
}
/** Sequential, human-facing number ORD-RCH-000182. Callers hold the script lock. */
function rchNextDisplayNo_() {
  var rows = readTable_(RCH.SHEETS.REQ), max = 0;
  rows.forEach(function (r) { var m = /(\d+)$/.exec(String(r.DisplayNo)); if (m) max = Math.max(max, Number(m[1])); });
  return "ORD-RCH-" + ("000000" + (max + 1)).slice(-6);
}
function rchStatusCache_(rid, obj) {
  try { CacheService.getScriptCache().put("rch:" + rid, JSON.stringify(obj), RCH.POLL_CACHE_SEC); } catch (e) {}
}

/* =====================================================================
 * PAYMENT VERIFICATION MODULE  (replaceable by a gateway/API later: it only has to call rchCredit_)
 * ===================================================================== */

/** Webhook for the receiver phone. The signature is INSIDE the body because Apps Script web apps cannot read HTTP headers.
 *  Body: {device, ts (unix sec), nonce, payload (a JSON STRING), sig = hex HMAC-SHA256(secret, device+"."+ts+"."+nonce+"."+payload)}
 *  The client must follow the 302 redirect Apps Script returns for POST. Failures return the same generic body. */
function doPost(e) {
  var BAD = rchJson_({ok: false});
  try {
    var b = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    /* the ONLY doPost in the project: APK native tracking -> Code.gs (ntrDoPost_), store API -> OgMore.gs, receiver phone -> below */
    if (b && typeof b.action === "string" && NTR_ACTIONS_[b.action]) return ntrDoPost_(e);
    if (!b.device && typeof ogmDoPost_ === "function") return ogmDoPost_(e);   /* store API / webhook goes to OgMore.gs; receiver-phone posts carry a device id */
    var device = String(b.device || ""), ts = Number(b.ts), nonce = String(b.nonce || ""), payload = String(b.payload || ""), sig = String(b.sig || "");
    var secret = rchDevices_()[device];
    if (!secret || !nonce || nonce.length < 8 || nonce.length > 64 || !isFinite(ts)) return BAD;
    var expect = rchHex_(Utilities.computeHmacSha256Signature(device + "." + ts + "." + nonce + "." + payload, secret));
    if (!rchEq_(expect, sig)) return BAD;
    if (Math.abs(Date.now() / 1000 - ts) > RCH.SKEW_SEC) return BAD;
    var cache = CacheService.getScriptCache();
    if (cache.get("rchn:" + device + ":" + nonce)) return rchJson_({ok: true, dup: true});
    cache.put("rchn:" + device + ":" + nonce, "1", 600);
    var d = JSON.parse(payload);
    if (d.type === "heartbeat") { var hb = rchHeartbeat_(device, d); rchAfterHeartbeat_(); return rchJson_(hb); }
    if (d.type === "transfer") { var tr = rchIngest_(device, d); try { rchLazySweep_(); } catch (e) {} return rchJson_(tr); }
    return BAD;
  } catch (err) { return BAD; }
}

function rchHeartbeat_(device, d) {
  return withLock_(function () {
    var rec = {DeviceID: device, Label: String(d.label || "").slice(0, 40), LastSeenAt: rchNow_(), LastNotificationAt: d.lastNotificationAt || "", BatteryPct: d.battery || "", AppVersion: String(d.appVersion || "").slice(0, 20)};
    var rows = readTable_(RCH.SHEETS.DEV);
    if (rows.some(function (r) { return String(r.DeviceID) === device; })) {
      var keep = rows.filter(function (r) { return String(r.DeviceID) === device; })[0];
      if (!rec.LastNotificationAt) rec.LastNotificationAt = keep.LastNotificationAt || "";
      updateRowWhere_(RCH.SHEETS.DEV, function (r) { return String(r.DeviceID) === device; }, rec);
    } else appendStrict_(RCH.SHEETS.DEV, rec);
    return {ok: true};
  });
}

/** One incoming notification. d: {provider, ref, amountPiasters, direction:"in"|"out", sender, receivingAccount, transferTime, raw, test}
 *  Only incoming transfers on a whitelisted receiving account are stored. Everything else is dropped quietly. */
function rchIngest_(device, d) {
  var provider = String(d.provider || "").toLowerCase();
  if (RCH.PROVIDERS.indexOf(provider) < 0) return {ok: true, ignored: "provider"};
  if (String(d.direction) !== "in") return {ok: true, ignored: "outgoing"};
  var amount = Math.round(Number(d.amountPiasters));
  if (!(amount > 0 && amount <= rchPiasters_(APP.TOPUP.MAX))) return {ok: true, ignored: "amount"};
  var mode = rchMode_();
  if (mode === "TEST" && d.test !== true) return {ok: true, ignored: "live-transfer-in-test-mode"};
  if (mode === "LIVE" && d.test === true) return {ok: true, ignored: "test-transfer-in-live-mode"};   // test payloads never count in LIVE
  var acct = rchAccountsEff_()[provider];
  var recvAcct = String(d.receivingAccount || "");
  var acctOk = !!(acct && acct.id) && (!recvAcct || rchNormRef_(recvAcct) === rchNormRef_(acct.id));
  var ref = rchNormRef_(d.ref);
  var dedupe = provider + "|" + (ref || ("H:" + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(d.raw || "") + "|" + amount + "|" + String(d.transferTime || ""))).slice(0, 24)));
  return withLock_(function () {
    var all = readTable_(RCH.SHEETS.TRF);
    if (all.some(function (t) { return String(t.DedupeKey) === dedupe; })) return {ok: true, duplicate: true};   // same notice delivered again
    var tid = newID_("TRF");
    appendStrict_(RCH.SHEETS.TRF, {
      TransferID: tid, Provider: provider, Ref: ref, AmountPiasters: amount, Sender: String(d.sender || "").slice(0, 40),
      ReceivingAccount: recvAcct, TransferTime: String(d.transferTime || ""), ReceivedAt: rchNow_(), DeviceID: device, DedupeKey: dedupe,
      VerifyStatus: acctOk ? "Unmatched" : "Manual", MatchedRechargeID: "", Used: "N",
      Note: acctOk ? "" : "receiving account not on whitelist", Mode: mode
    });
    try { updateRowWhere_(RCH.SHEETS.DEV, function (r) { return String(r.DeviceID) === device; }, {LastNotificationAt: rchNow_(), LastSeenAt: rchNow_()}); } catch (e) {}
    rchAudit_("device:" + device, "transfer-received", "", tid, provider + " " + amount + "pt ref=" + (ref ? "yes" : "none"));
    if (acctOk) rchTryMatchTransfer_(tid);
    if (acctOk) { try { topupMatchForTransfer_(tid); } catch (e) {} }
    return {ok: true, id: tid};
  });
}


/* ---- Manual top-up form: automatic match with transfers read by the notification app ----
 * Credits only when the match is conclusive: one pending request, one unused transfer, same wallet, same mode,
 * same reference and the exact same amount. Anything else stays Pending for the admin. Must run inside withLock_. */
function topupAutoMatch_(topupID) {
  var t = readTable_(APP.SHEETS.TOPUPS).filter(function (x) { return String(x.TopupID) === String(topupID); })[0];
  if (!t || String(t.Status) !== "Pending") return {ok: false};
  var ref = rchNormRef_(t.ProofRef);
  if (!ref) return {ok: false};                                              // image only: a person reviews it
  var amt = rchPiasters_(t.Amount), mode = rchMode_();
  var courier = authFindUserByID_(t.CourierID);
  if (!courier || String(courier.Role) !== "courier") return {ok: false};
  if (mode === "TEST" && !bool_(courier.IsDemo)) return {ok: false};
  if (mode === "LIVE" && bool_(courier.IsDemo)) return {ok: false};
  var cands = readTable_(RCH.SHEETS.TRF).filter(function (x) {
    return String(x.Provider) === "vodafone" && String(x.Mode) === mode && String(x.Used) !== "Y" && String(x.VerifyStatus) === "Unmatched" &&
      Number(x.AmountPiasters) === amt && rchNormRef_(x.Ref) === ref;
  });
  if (cands.length !== 1) return {ok: false};
  var tr = cands[0];
  var others = readTable_(APP.SHEETS.TOPUPS).filter(function (x) { return String(x.TopupID) !== String(t.TopupID) && String(x.Status) !== "Rejected" && rchNormRef_(x.ProofRef) === ref; });
  if (others.length) return {ok: false};
  var amount = round2_(t.Amount);
  var ledgerID = balanceMove_(t.CourierID, "TOPUP", amount, "", "", String(t.TopupID));
  updateRowWhere_(APP.SHEETS.TOPUPS, function (x) { return String(x.TopupID) === String(t.TopupID); },
    {Status: "Credited", ReviewedAt: authNow_(), CreditedAmount: amount, LedgerID: ledgerID, ReviewNote: "تم التحقق تلقائيًا"});
  updateRowWhere_(RCH.SHEETS.TRF, function (x) { return String(x.TransferID) === String(tr.TransferID); },
    {VerifyStatus: "Matched", Used: "Y", Note: "topup " + t.TopupID});
  rchAudit_("auto", "topup-credited", String(t.TopupID), String(tr.TransferID), "ledger " + ledgerID + " " + amt + "pt");
  try { sendPush_({eventId: "top-" + t.TopupID, sound: "cash", userID: t.CourierID, orderRef: String(t.TopupID), stage: "general", occurredAt: String(Date.now()), title: "تم شحن رصيدك", body: "تمت إضافة " + amount + " ج لرصيدك."}); } catch (e) {}
  return {ok: true, ledgerID: ledgerID};
}
/** A transfer arrived: see whether a pending manual top-up is waiting for it. Inside withLock_. */
function topupMatchForTransfer_(transferID) {
  var tr = readTable_(RCH.SHEETS.TRF).filter(function (x) { return String(x.TransferID) === String(transferID); })[0];
  if (!tr || String(tr.VerifyStatus) !== "Unmatched" || String(tr.Used) === "Y" || !rchNormRef_(tr.Ref)) return;
  var ref = rchNormRef_(tr.Ref);
  readTable_(APP.SHEETS.TOPUPS).filter(function (x) { return String(x.Status) === "Pending" && rchNormRef_(x.ProofRef) === ref; })
    .forEach(function (x) { try { topupAutoMatch_(x.TopupID); } catch (e) {} });
}

/** Called after a transfer arrives, and after a courier submits a reference. Must run inside withLock_. */
function rchTryMatchTransfer_(transferID) {
  var t = readTable_(RCH.SHEETS.TRF).filter(function (x) { return String(x.TransferID) === String(transferID); })[0];
  if (!t || String(t.VerifyStatus) !== "Unmatched" || String(t.Used) === "Y") return;
  var tAmt = Number(t.AmountPiasters), tRef = rchNormRef_(t.Ref);
  var nowMs = Date.now();
  var reqs = readTable_(RCH.SHEETS.REQ).filter(function (r) { return ["Pending", "Verifying", "Expired"].indexOf(String(r.Status)) >= 0 && String(r.Provider) === String(t.Provider); });
  var cands = reqs.filter(function (r) {
    if (Number(r.AmountPiasters) !== tAmt) return false;                                         // exact amount
    if (nowMs > Date.parse(r.ExpiresAt) + RCH.LATE_GRACE_MIN * 60000) return false;
    if (tRef && rchNormRef_(r.SubmittedRef)) return rchNormRef_(r.SubmittedRef) === tRef;          // reference must agree when both exist
    if (!tRef || !rchNormRef_(r.SubmittedRef)) return rchUniqueAmount_() && !tRef;                 // no reference: only with unique-amount mode
    return false;
  });
  // A reference match needs the courier's submitted reference; without it the transfer waits (courier may submit later).
  var byRef = cands.filter(function (r) { return tRef && rchNormRef_(r.SubmittedRef) === tRef; });
  var pick = byRef.length ? byRef : (rchUniqueAmount_() && !tRef ? cands : []);
  if (pick.length === 1) {
    var r = pick[0];
    if (nowMs > Date.parse(r.ExpiresAt)) {                                                        // arrived after expiry: record and send to a person
      rchToManual_(r, t, "transfer after expiry");
      return;
    }
    try { rchCredit_(r.RechargeID, t.TransferID, "auto"); }
    catch (err) { rchToManual_(r, t, "auto credit failed: " + String(err && err.message || err).slice(0, 150)); }   // e.g. balanceMove_ refuses while a return settlement is pending
  } else if (pick.length > 1) {
    pick.forEach(function (r) { rchToManual_(r, t, "ambiguous: " + pick.length + " matching requests"); });
  }
  // zero candidates: stays Unmatched until a request/reference shows up or the sweep flags it
}
function rchToManual_(r, t, note) {
  updateRowWhere_(RCH.SHEETS.REQ, function (x) { return String(x.RechargeID) === String(r.RechargeID); }, {Status: "ManualReview", Note: note, UpdatedAt: rchNow_()});
  updateRowWhere_(RCH.SHEETS.TRF, function (x) { return String(x.TransferID) === String(t.TransferID); }, {VerifyStatus: "Manual", MatchedRechargeID: r.RechargeID, Note: note});
  rchStatusCache_(r.RechargeID, {status: "ManualReview"});
  rchAudit_("system", "to-manual", r.RechargeID, t.TransferID, note);
}

/* =====================================================================
 * WALLET MODULE  (does not know where verification came from)
 * ===================================================================== */

/** Credit a courier once for one request. Must run inside withLock_.
 *  Order: re-read states, check the ledger for this request's Reference, balanceMove_, then update request/transfer.
 *  If anything fails after balanceMove_, rchReconcile_ finishes the states from the ledger row; a retry never credits twice. */
function rchCredit_(rechargeID, transferID, actor) {
  var req = readTable_(RCH.SHEETS.REQ).filter(function (r) { return String(r.RechargeID) === String(rechargeID); })[0];
  var trf = readTable_(RCH.SHEETS.TRF).filter(function (t) { return String(t.TransferID) === String(transferID); })[0];
  if (!req || !trf) throw new Error("recharge or transfer not found");
  var key = "RCH:" + rechargeID;
  var ledgerRow = readTable_(APP.SHEETS.LEDGER).filter(function (l) { return String(l.Reference) === key; })[0];
  if (ledgerRow) { rchFinishStates_(req, trf, String(ledgerRow.LedgerID)); return {ok: true, already: true, ledgerID: String(ledgerRow.LedgerID)}; }
  if (["Pending", "Verifying", "ManualReview"].indexOf(String(req.Status)) < 0) throw new Error("request not creditable: " + req.Status);
  if (String(trf.Used) === "Y") throw new Error("transfer already used");
  if (String(trf.Mode) !== rchMode_() || String(req.Mode) !== rchMode_()) throw new Error("mode mismatch: test and live rows never mix");
  if (String(trf.Provider) !== String(req.Provider)) throw new Error("provider mismatch");
  if (Number(trf.AmountPiasters) !== Number(req.AmountPiasters)) throw new Error("amount mismatch");
  // the same bank/wallet transfer can never fund two requests, app-wide
  if (trf.Ref && readTable_(RCH.SHEETS.TRF).some(function (t) { return String(t.TransferID) !== String(trf.TransferID) && String(t.Provider) === String(trf.Provider) && String(t.Ref) === String(trf.Ref) && String(t.Used) === "Y"; }))
    throw new Error("transfer reference already used");
  var courier = authFindUserByID_(req.CourierID);
  if (courier && ["merchant", "personal"].indexOf(String(courier.Role)) >= 0) return ogFinePayCredit_(req, trf, courier, rechargeID, transferID, actor);
  if (!courier || String(courier.Role) !== "courier") throw new Error("courier not found");
  if (rchMode_() === "TEST" && !bool_(courier.IsDemo)) throw new Error("TEST mode: only demo couriers can be credited");
  if (rchMode_() === "LIVE" && bool_(courier.IsDemo)) throw new Error("LIVE mode: demo couriers are never credited");
  var ledgerID = balanceMove_(req.CourierID, "TOPUP", rchPounds_(req.AmountPiasters), "", "", key);
  rchFinishStates_(req, trf, ledgerID);
  rchAudit_(actor, "credited", rechargeID, transferID, "ledger " + ledgerID + " " + req.AmountPiasters + "pt");
  rchNotifyCredited_(req);
  return {ok: true, ledgerID: ledgerID};
}
function rchFinishStates_(req, trf, ledgerID) {
  var now = rchNow_();
  updateRowWhere_(RCH.SHEETS.REQ, function (x) { return String(x.RechargeID) === String(req.RechargeID); },
    {Status: "Completed", CompletedAt: now, MatchedTransferID: trf.TransferID, LedgerID: ledgerID, UpdatedAt: now});
  updateRowWhere_(RCH.SHEETS.TRF, function (x) { return String(x.TransferID) === String(trf.TransferID); },
    {VerifyStatus: "Matched", MatchedRechargeID: req.RechargeID, Used: "Y"});
  rchStatusCache_(req.RechargeID, {status: "Completed", ledgerID: ledgerID});
}
function rchNotifyCredited_(req) {
  try {
    sendPush_({eventId: "rch-" + req.RechargeID, sound: "cash", userID: req.CourierID, orderRef: req.DisplayNo, stage: "general",
      occurredAt: String(Date.now()), title: "تم شحن رصيدك", body: "تمت إضافة " + rchPounds_(req.AmountPiasters) + " ج لرصيدك."});
  } catch (e) { /* push is best effort */ }
}

/* =====================================================================
 * COURIER ENDPOINTS (google.script.run). Identity comes from the session only; the client never sends a courier id.
 * ===================================================================== */

function courierRechargeInfo(data) {
  var user = authRequireSession_((data || {}).token, "courier");
  var st = rchSettingsStatus_(), a = rchAccountsEff_();
  // TEST: only demo couriers get the flow (with test accounts until settings are saved). LIVE: everyone, but only once settings are complete.
  var ready = rchMode_() === "TEST" ? bool_(user.IsDemo) : st.complete;
  var out = {success: true, mode: rchMode_(), min: APP.TOPUP.MIN, max: APP.TOPUP.MAX, expiryMin: rchExpiryMin_(),
    ready: ready, deviceFresh: rchDeviceFresh_(30), configured: ready, testAccounts: rchMode_() === "TEST" && !st.complete, supportWa: st.supportWa || null,
    providers: ready ? RCH.PROVIDERS.filter(function (p) { return a[p] && a[p].id; }) : []};
  return out;
}

function courierRechargeCreate(data) {
  data = data || {};
  var user = authRequireSession_(data.token, "courier");
  var pounds = Number(data.amount), provider = String(data.provider || "").toLowerCase();
  if (!(isFinite(pounds) && pounds >= APP.TOPUP.MIN && pounds <= APP.TOPUP.MAX)) throw new Error("المبلغ لازم يكون بين " + APP.TOPUP.MIN + " و " + APP.TOPUP.MAX + " ج.م.");
  if (provider !== "vodafone") throw new Error("اختار فودافون كاش.");
  if (rchMode_() !== "TEST" && !rchSettingsStatus_().complete) throw new Error("الخدمة لسه ماتفعلتش.");
  try { rchLazySweep_(); } catch (e) {}
  var acct = rchAccountsEff_()[provider];
  if (!acct || !acct.id) throw new Error("الوسيلة دي مش متاحة دلوقتي.");
  if (rchMode_() === "TEST" && !bool_(user.IsDemo)) throw new Error("الخدمة قيد التجربة.");
  /* demo couriers may create a demo request in LIVE (never credited, see line 234) */   // demo accounts stay out of real matching
  var piasters = rchPiasters_(pounds);
  if (rchUniqueAmount_()) piasters = piasters - (piasters % 100) + Math.floor(Math.random() * 99) + 1;  // unique cents, only if the owner turns it on
  return withLock_(function () {
    var mine = readTable_(RCH.SHEETS.REQ).filter(function (r) { return String(r.CourierID) === String(user.UserID) && ["Pending", "Verifying"].indexOf(String(r.Status)) >= 0; });
    var now = Date.now();
    mine = mine.filter(function (r) { return now <= Date.parse(r.ExpiresAt); });
    if (mine.length >= RCH.MAX_OPEN_PER_COURIER) throw new Error("عندك طلب شحن شغال. كمّله أو استنى ينتهي.");
    var rid = newID_("RCH"), disp = rchNextDisplayNo_();
    appendStrict_(RCH.SHEETS.REQ, {RechargeID: rid, DisplayNo: disp, CourierID: user.UserID, AmountPiasters: piasters, Provider: provider,
      SubmittedRef: "", Status: "Pending", CreatedAt: rchNow_(), ExpiresAt: new Date(now + rchExpiryMin_() * 60000).toISOString(),
      SubmittedAt: "", CompletedAt: "", MatchedTransferID: "", LedgerID: "", Note: "", Mode: rchMode_(), UpdatedAt: rchNow_()});
    rchAudit_("courier:" + user.UserID, "created", rid, "", provider + " " + piasters + "pt");
    return {success: true, rechargeID: rid, displayNo: disp, amount: rchPounds_(piasters), provider: provider,
      account: {id: acct.id, name: acct.name || ""}, expiresAt: new Date(now + rchExpiryMin_() * 60000).toISOString()};
  });
}

function courierRechargeSubmitRef(data) {
  data = data || {};
  var user = rchSessAny_(data.token);
  var ref = cleanTxnRef_(data.ref);
  if (!ref) throw new Error("اكتب الرقم المرجعي للتحويل.");
  return withLock_(function () {
    var all = readTable_(RCH.SHEETS.REQ);
    var req = all.filter(function (r) { return String(r.RechargeID) === String(data.rechargeID) && String(r.CourierID) === String(user.UserID); })[0];
    if (!req) throw new Error("طلب الشحن غير موجود.");
    if (["Pending", "Verifying"].indexOf(String(req.Status)) < 0) throw new Error("الطلب مش شغال. حالته: " + req.Status);
    var nref = rchNormRef_(ref);
    // a reference may be used once in the whole app, by any courier
    var dupReq = all.some(function (r) { return String(r.RechargeID) !== String(req.RechargeID) && rchNormRef_(r.SubmittedRef) === nref && String(r.Provider) === String(req.Provider) && ["Rejected", "Cancelled", "Expired"].indexOf(String(r.Status)) < 0; });
    var usedTrf = readTable_(RCH.SHEETS.TRF).some(function (t) { return rchNormRef_(t.Ref) === nref && String(t.Provider) === String(req.Provider) && String(t.Used) === "Y"; });
    if (dupReq || usedTrf) {
      updateRowWhere_(RCH.SHEETS.REQ, function (r) { return String(r.RechargeID) === String(req.RechargeID); }, {Status: "Duplicate", SubmittedRef: nref, Note: "reference already used", UpdatedAt: rchNow_()});
      rchAudit_("courier:" + user.UserID, "duplicate-ref", req.RechargeID, "", "");
      rchStatusCache_(req.RechargeID, {status: "Duplicate"});
      return {success: true, status: "Duplicate"};
    }
    updateRowWhere_(RCH.SHEETS.REQ, function (r) { return String(r.RechargeID) === String(req.RechargeID); }, {SubmittedRef: nref, SubmittedAt: rchNow_(), Status: "Verifying", UpdatedAt: rchNow_()});
    rchAudit_("courier:" + user.UserID, "ref-submitted", req.RechargeID, "", "");
    // the notice may have arrived first: look for an unmatched transfer with the same reference
    var t = readTable_(RCH.SHEETS.TRF).filter(function (x) { return String(x.VerifyStatus) === "Unmatched" && rchNormRef_(x.Ref) === nref && String(x.Provider) === String(req.Provider); })[0];
    if (t) rchTryMatchTransfer_(t.TransferID);
    var now = readTable_(RCH.SHEETS.REQ).filter(function (r) { return String(r.RechargeID) === String(req.RechargeID); })[0];
    return {success: true, status: String(now.Status)};
  });
}

/** Polled by the app every 5 s for at most ~3 min. No lock, no sheet read when the cache answers. */
function courierRechargeStatus(data) {
  data = data || {};
  var user = rchSessAny_(data.token);
  var hit = CacheService.getScriptCache().get("rch:" + data.rechargeID);
  var req;
  if (hit) {
    var c = JSON.parse(hit);
    if (c.status === "Completed" || c.status === "ManualReview" || c.status === "Duplicate") {
      req = readTable_(RCH.SHEETS.REQ).filter(function (r) { return String(r.RechargeID) === String(data.rechargeID) && String(r.CourierID) === String(user.UserID); })[0];
      if (!req) throw new Error("طلب الشحن غير موجود.");
      return rchStatusOut_(req, user);
    }
  }
  req = readTable_(RCH.SHEETS.REQ).filter(function (r) { return String(r.RechargeID) === String(data.rechargeID) && String(r.CourierID) === String(user.UserID); })[0];
  if (!req) throw new Error("طلب الشحن غير موجود.");
  if (["Pending", "Verifying"].indexOf(String(req.Status)) >= 0 && Date.now() > Date.parse(req.ExpiresAt)) {
    return rchStatusOut_(Object.assign({}, req, {Status: "Expired"}), user);   // display only; the sweep job writes the real state
  }
  return rchStatusOut_(req, user);
}
function rchStatusOut_(req, user) {
  var fresh = authFindUserByID_(user.UserID);
  return {success: true, status: String(req.Status), displayNo: req.DisplayNo, amount: rchPounds_(req.AmountPiasters),
    expiresAt: req.ExpiresAt, balance: round2_(fresh.Balance), done: ["Completed", "Rejected", "Duplicate", "Cancelled", "Expired", "ManualReview"].indexOf(String(req.Status)) >= 0};
}

function courierRechargeCancel(data) {
  data = data || {};
  var user = rchSessAny_(data.token);
  return withLock_(function () {
    var req = readTable_(RCH.SHEETS.REQ).filter(function (r) { return String(r.RechargeID) === String(data.rechargeID) && String(r.CourierID) === String(user.UserID); })[0];
    if (!req) throw new Error("طلب الشحن غير موجود.");
    if (String(req.Status) !== "Pending") throw new Error("الطلب اتبعت للتحقق ومينفعش يتلغي.");
    updateRowWhere_(RCH.SHEETS.REQ, function (r) { return String(r.RechargeID) === String(req.RechargeID); }, {Status: "Cancelled", UpdatedAt: rchNow_()});
    rchStatusCache_(req.RechargeID, {status: "Cancelled"});
    return {success: true};
  });
}

/** For the wallet screen: last recharges of this courier. Meant to be merged into courierGetEarnings (see integration plan). */
/* =====================================================================
 * SWEEP + RECONCILE (time trigger every 5 minutes, installed by the owner after approval)
 * ===================================================================== */
function rchSweep() {
  withLock_(function () {
    var now = Date.now();
    readTable_(RCH.SHEETS.REQ).forEach(function (r) {
      if (["Pending", "Verifying"].indexOf(String(r.Status)) >= 0 && now > Date.parse(r.ExpiresAt) + 60000) {
        // grace: a verified transfer may still be racing; the late-transfer path above sends it to ManualReview
        updateRowWhere_(RCH.SHEETS.REQ, function (x) { return String(x.RechargeID) === String(r.RechargeID); }, {Status: "Expired", UpdatedAt: rchNow_()});
        rchStatusCache_(r.RechargeID, {status: "Expired"});
      }
    });
    // transfers that stayed unmatched too long go to manual review instead of waiting forever
    readTable_(RCH.SHEETS.TRF).forEach(function (t) {
      if (String(t.VerifyStatus) === "Unmatched" && now - Date.parse(t.ReceivedAt) > RCH.LATE_GRACE_MIN * 60000)
        updateRowWhere_(RCH.SHEETS.TRF, function (x) { return String(x.TransferID) === String(t.TransferID); }, {VerifyStatus: "Manual", Note: "no matching request"});
    });
    rchReconcile_();
  });
  try { rchEnsureActive_("sweep"); } catch (e) {}
  if (typeof crmSweep_ === "function") crmSweep_();   // staff task reminders and the CRM rules
}
/** Ledger is the truth: a TOPUP row with Reference RCH:<id> but a request not Completed means the finishing step failed. Repair it. */
function rchReconcile_() {
  var reqs = readTable_(RCH.SHEETS.REQ);
  readTable_(APP.SHEETS.LEDGER).filter(function (l) { return /^RCH:/.test(String(l.Reference)); }).forEach(function (l) {
    var rid = String(l.Reference).slice(4);
    var req = reqs.filter(function (r) { return String(r.RechargeID) === rid; })[0];
    if (req && String(req.Status) !== "Completed") {
      var trf = readTable_(RCH.SHEETS.TRF).filter(function (t) { return String(t.MatchedRechargeID) === rid || String(t.TransferID) === String(req.MatchedTransferID); })[0];
      if (trf) { rchFinishStates_(req, trf, String(l.LedgerID)); rchAudit_("system", "reconciled", rid, trf.TransferID, "finished states from ledger"); }
      else rchAudit_("system", "RECONCILE-ALERT", rid, "", "ledger credit exists but no transfer row found");
    }
  });
}
/* =====================================================================
 * ADMIN (owner runs from the editor now; same functions feed an Admin.html section later)
 * ===================================================================== */
function adminRechargeDashboard_() {
  var reqs = readTable_(RCH.SHEETS.REQ), trfs = readTable_(RCH.SHEETS.TRF), devs = readTable_(RCH.SHEETS.DEV);
  var today = Utilities.formatDate(new Date(), APP.TIMEZONE, "yyyy-MM-dd");
  var isToday = function (iso) { return iso && Utilities.formatDate(new Date(iso), APP.TIMEZONE, "yyyy-MM-dd") === today; };
  var done = reqs.filter(function (r) { return String(r.Status) === "Completed" && isToday(r.CompletedAt); });
  var out = {
    todayTotalPounds: rchPounds_(done.reduce(function (s, r) { return s + Number(r.AmountPiasters); }, 0)),
    todaySuccessCount: done.length,
    verifying: reqs.filter(function (r) { return String(r.Status) === "Verifying"; }).length,
    manualReview: reqs.filter(function (r) { return String(r.Status) === "ManualReview"; }).map(function (r) { return r.RechargeID + " " + r.DisplayNo + " " + r.Note; }),
    unmatchedTransfers: trfs.filter(function (t) { return ["Unmatched", "Manual"].indexOf(String(t.VerifyStatus)) >= 0 && String(t.Used) !== "Y"; }).map(function (t) { return t.TransferID + " " + t.Provider + " " + rchPounds_(t.AmountPiasters) + " " + (t.Note || ""); }),
    duplicatesOrRejected: reqs.filter(function (r) { return ["Duplicate", "Rejected"].indexOf(String(r.Status)) >= 0; }).length,
    devices: devs.map(function (d) { return {id: d.DeviceID, lastSeen: d.LastSeenAt, lastNotification: d.LastNotificationAt, silentMin: d.LastSeenAt ? Math.round((Date.now() - Date.parse(d.LastSeenAt)) / 60000) : null}; }),
    mode: rchMode_()
  };
  Logger.log(JSON.stringify(out, null, 2));
  return out;
}
/** Owner resolves a manual-review request against a transfer she verified herself. Credits through the same wallet path (same idempotency). */
function adminRechargeResolve_(rechargeID, transferID, note) {
  return withLock_(function () {
    var admin = rchActor_();
    var r = rchCredit_(rechargeID, transferID, "admin:" + admin);
    rchAudit_("admin:" + admin, "manual-resolve", rechargeID, transferID, note || "");
    return r;
  });
}
function adminRechargeReject_(rechargeID, reason) {
  return withLock_(function () {
    var admin = rchActor_();
    var req = readTable_(RCH.SHEETS.REQ).filter(function (r) { return String(r.RechargeID) === String(rechargeID); })[0];
    if (!req) throw new Error("not found");
    if (["Completed"].indexOf(String(req.Status)) >= 0) throw new Error("already completed; correct with a recorded adjustment, never by editing");
    updateRowWhere_(RCH.SHEETS.REQ, function (r) { return String(r.RechargeID) === String(rechargeID); }, {Status: "Rejected", Note: String(reason || "").slice(0, 200), UpdatedAt: rchNow_()});
    rchStatusCache_(rechargeID, {status: "Rejected"});
    rchAudit_("admin:" + admin, "rejected", rechargeID, "", reason || "");
    return true;
  });
}

/* ---------- Setup helpers: run once from the Apps Script editor by the owner (no secret ever goes through chat) ---------- */

/**
 * Creates a receiver device and its secret INSIDE Apps Script. The secret is generated here from random UUIDs, stored in Script Properties,
 * and written once to a temporary cell of the RechargeAudit-adjacent sheet "RCH_PAIR" as a pairing string (deviceId|secret|webAppUrl).
 * She scans/copies it into the receiver app, then runs rchClearPairing(). The secret is never sent in chat, mail or logs.
 */
function rchProvisionDevice(deviceId) {
  adminGuard_();
  deviceId = String(deviceId || "phone1").replace(/[^a-z0-9_-]/gi, "").slice(0, 20);
  var devs = rchDevices_();
  if (devs[deviceId]) throw new Error("device exists; use rchRotateDevice to replace its secret");
  var secret = (Utilities.getUuid() + Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, "");
  devs[deviceId] = secret;
  PropertiesService.getScriptProperties().setProperty("RCH_DEVICES", JSON.stringify(devs));
  var ss = getDB_(), sh = ss.getSheetByName("RCH_PAIR") || ss.insertSheet("RCH_PAIR");
  sh.clear();
  sh.getRange("A1").setValue("Pairing string. Scan or copy into the receiver app, then run rchClearPairing().");
  sh.getRange("A2").setValue(deviceId + "|" + secret + "|" + "https://script.google.com/macros/s/AKfycbx9kmmqqFTGaGXFjXY1XXjjDfLvAcCH6c9ctxHkA4DE7qku6je4f2jts4a4Z7eYQra_dQ/exec");
  appendStrict_(RCH.SHEETS.DEV, {DeviceID: deviceId, Label: "", LastSeenAt: "", LastNotificationAt: "", BatteryPct: "", AppVersion: ""});
  rchAudit_("owner", "device-provisioned", "", deviceId, "");
  return "Open sheet RCH_PAIR, copy A2 into the app, then run rchClearPairing()";
}
function rchRotateDevice(deviceId) {
  adminGuard_();
  var devs = rchDevices_();
  if (!devs[deviceId]) throw new Error("unknown device");
  delete devs[deviceId];
  PropertiesService.getScriptProperties().setProperty("RCH_DEVICES", JSON.stringify(devs));
  return rchProvisionDevice(deviceId);
}
function rchClearPairing() {
  adminGuard_();
  var sh = getDB_().getSheetByName("RCH_PAIR");
  if (sh) getDB_().deleteSheet(sh);
}

/* ---------- "مطلوب منك" panel: general action-required list for admin home ----------
 * Any module can plug in by adding one function to ACTION_PROVIDERS_ that returns an array of items:
 *   {id, source, severity: "high"|"med"|"low", title, detail, ageMin, action: {label, fn, args}}
 * Recharge registers itself below. Complaints, approvals etc. later add their own line, nothing else changes. */
var ACTION_PROVIDERS_ = [];
function adminActionRequired_() {
  var items = [];
  ACTION_PROVIDERS_.forEach(function (p) { try { items = items.concat(p() || []); } catch (e) { items.push({id: "err", source: "system", severity: "med", title: "تعذر تحميل جزء من القائمة", detail: String(e.message || e).slice(0, 120), ageMin: 0}); } });
  var rank = {high: 0, med: 1, low: 2};
  items.sort(function (a, b) { return ((b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)) || (rank[a.severity] - rank[b.severity]) || (b.ageMin - a.ageMin); });
  return {success: true, count: items.length, items: items};
}
ACTION_PROVIDERS_.push(function ogRefItems_() { return ogRefActionItems_(); });
ACTION_PROVIDERS_.push(function ogTrfItems_() { return ogTrfActionItems_(); });
ACTION_PROVIDERS_.push(function ogDispItems_() { return ogDispActionItems_(); });
ACTION_PROVIDERS_.push(function rchActionItems_() {
  var out = [], now = Date.now();
  var age = function (iso) { return iso ? Math.max(0, Math.round((now - Date.parse(iso)) / 60000)) : 0; };
  var reqs = readTable_(RCH.SHEETS.REQ), trfs = readTable_(RCH.SHEETS.TRF), devs = readTable_(RCH.SHEETS.DEV);
  reqs.forEach(function (r) {
    var st = String(r.Status);
    if (st === "ManualReview") out.push({id: r.RechargeID, source: "recharge", severity: "high", title: "طلب شحن محتاج مراجعتك " + r.DisplayNo, detail: rchPounds_(r.AmountPiasters) + " ج.م · " + r.Provider + " · " + (r.Note || ""), ageMin: age(r.UpdatedAt), action: {label: "راجع", fn: "review", args: [r.RechargeID]}});
    else if (st === "Verifying" && age(r.SubmittedAt) > 10) out.push({id: r.RechargeID, source: "recharge", severity: "med", title: "طلب شحن واقف من " + age(r.SubmittedAt) + " دقيقة " + r.DisplayNo, detail: rchPounds_(r.AmountPiasters) + " ج.م · " + r.Provider + " · مفيش تحويل مطابق وصل", ageMin: age(r.SubmittedAt), action: {label: "راجع", fn: "review", args: [r.RechargeID]}});
  });
  trfs.forEach(function (t) {
    if (["Unmatched", "Manual"].indexOf(String(t.VerifyStatus)) >= 0 && String(t.Used) !== "Y" && age(t.ReceivedAt) > 20)
      out.push({id: t.TransferID, source: "recharge", severity: "med", title: "تحويل وصل ومفيش طلب مطابق له", detail: rchPounds_(t.AmountPiasters) + " ج.م · " + t.Provider + " · " + (t.Note || ""), ageMin: age(t.ReceivedAt)});
  });
  devs.forEach(function (d) {
    var silent = d.LastSeenAt ? age(d.LastSeenAt) : 9999;
    if (silent > 15) out.push({id: d.DeviceID, source: "receiver", severity: "high", title: "تليفون الاستقبال مش متصل", detail: d.LastSeenAt ? "آخر اتصال من " + silent + " دقيقة" : "لسه ماتصلش خالص", ageMin: silent});
  });
  return out;
});

/* ---------- Required admin settings: InstaPay number, Vodafone Cash number, WhatsApp support number ---------- */
function rchNormPhone_(v) {   // Egyptian mobile, returned as 20 + 10 digits; "" if invalid
  var d = String(v || "").replace(/[^0-9]/g, "");
  if (d.indexOf("0020") === 0) d = d.slice(2);
  if (/^01[0125][0-9]{8}$/.test(d)) return "2" + d;
  if (/^201[0125][0-9]{8}$/.test(d)) return d;
  return "";
}
function rchSettingsStatus_() {
  var a = rchAccounts_(), sup = rchNormPhone_(rchProp_("SUPPORT_WA", ""));
  var missing = [];
  /* InstaPay is optional (coming soon) */
  if (!rchNormPhone_(a.vodafone && a.vodafone.id)) missing.push("vodafone");
  if (!sup) missing.push("support");
  return {complete: missing.length === 0, missing: missing, supportWa: sup};
}
/** What the admin form shows. */
function adminRechargeSettingsGet_() {
  var a = rchAccounts_(), st = rchSettingsStatus_();
  return {success: true, instapay: (a.instapay && a.instapay.id) || "", vodafone: (a.vodafone && a.vodafone.id) || "", supportWa: st.supportWa, accountName: (a.instapay && a.instapay.name) || (a.vodafone && a.vodafone.name) || "", missing: st.missing, mode: rchMode_(), activation: rchActivationStatus_()};
}
/** All three are required. Saving with any one empty or invalid is refused, so a half-set state cannot happen. */
function adminRechargeSettingsSave_(data) {
  data = data || {};
  var ip = String(data.instapay || "").trim().slice(0, 80);
  var vf = rchNormPhone_(data.vodafone), wa = rchNormPhone_(data.supportWa), name = String(data.accountName || "").trim().slice(0, 60);
  /* InstaPay is optional (coming soon) */
  if (!vf) throw new Error("رقم فودافون كاش لازم يكون رقم موبايل مصري صحيح.");
  if (!wa) throw new Error("رقم واتساب الدعم لازم يكون رقم موبايل مصري صحيح.");
  var personal = rchProp_("OWNER_PERSONAL_WA", "");
  if (personal && rchNormPhone_(personal) === wa) throw new Error("رقم الدعم لازم يكون غير رقمك الشخصي.");
  return withLock_(function () {
    var admin = rchActor_(), P = PropertiesService.getScriptProperties();
    P.setProperty("RCH_ACCOUNTS", JSON.stringify({instapay: {id: ip, name: name}, vodafone: {id: vf, name: name}}));
    P.setProperty("RCH_SUPPORT_WA", wa);
    rchAudit_("admin:" + admin, "settings-saved", "", "", "accounts+support updated");   // values are not written to the audit log
    var act = rchActivate_("settings-saved");
    return {success: true, activation: act};
  });
}
/** Mark the personal number once so the form can refuse it. Run once from the editor. */
/** The support number for every screen that opens WhatsApp support. Falls back to null: the caller keeps its old number until set. */
function appSupportWa_() { var v = rchSettingsStatus_().supportWa; return v || null; }

ACTION_PROVIDERS_.unshift(function rchSettingsItem_() {
  var st = rchSettingsStatus_();
  if (st.complete) return [];
  var names = {instapay: "عنوان InstaPay", vodafone: "رقم فودافون كاش", support: "رقم واتساب الدعم"};
  return [{id: "rch-settings", source: "settings", severity: "high", pinned: true, title: "كمّل إعدادات الشحن الأول",
    detail: "ناقص: " + st.missing.map(function (k) { return names[k]; }).join("، "), ageMin: 99999,
    action: {label: "إعدادات", fn: "settings", args: []}}];
});

/* ---------- Entry points ----------
 * Editor (owner) versions: adminX(...)  -> adminGuard_ then X_.
 * Admin web page versions: adminPanelX(data) -> admin session token, then the same X_. The page never calls the editor versions. */
var RCH_ACTOR_ = "";
function rchActor_() { return RCH_ACTOR_ || Session.getActiveUser().getEmail(); }
function rchAsAdmin_(data) { var u = authRequireSession_((data || {}).token, "admin"); RCH_ACTOR_ = String(u.Email || u.UserID); return u; }

function adminPanelGetActionRequired(data) { rchAsAdmin_(data); return adminActionRequired_(); }
function adminPanelGetRechargeSettings(data) { rchAsAdmin_(data); return adminRechargeSettingsGet_(); }
function adminPanelRechargeSettingsSave(data) { rchAsAdmin_(data); return adminRechargeSettingsSave_(data); }
function adminPanelRechargeResolve(data) { rchAsAdmin_(data); data = data || {}; return adminRechargeResolve_(data.rechargeID, data.transferID, data.note); }
function adminPanelRechargeReject(data) { rchAsAdmin_(data); data = data || {}; return adminRechargeReject_(data.rechargeID, data.reason); }
/** For the review dialog: the request and the transfers it could be matched with (same provider, not used). The admin decides. */
function adminPanelGetRechargeReview(data) {
  rchAsAdmin_(data);
  var req = readTable_(RCH.SHEETS.REQ).filter(function (r) { return String(r.RechargeID) === String((data || {}).rechargeID); })[0];
  if (!req) throw new Error("طلب الشحن غير موجود.");
  var cands = readTable_(RCH.SHEETS.TRF).filter(function (t) { return String(t.Provider) === String(req.Provider) && String(t.Used) !== "Y" && ["Unmatched", "Manual"].indexOf(String(t.VerifyStatus)) >= 0; })
    .sort(function (a, b) { return String(b.ReceivedAt).localeCompare(String(a.ReceivedAt)); }).slice(0, 15)
    .map(function (t) { return {transferID: t.TransferID, amount: rchPounds_(t.AmountPiasters), ref: t.Ref, sender: t.Sender, receivedAt: t.ReceivedAt, sameAmount: Number(t.AmountPiasters) === Number(req.AmountPiasters), sameRef: rchNormRef_(t.Ref) === rchNormRef_(req.SubmittedRef)}; });
  return {success: true, request: {rechargeID: req.RechargeID, displayNo: req.DisplayNo, amount: rchPounds_(req.AmountPiasters), provider: req.Provider, ref: req.SubmittedRef, status: req.Status, note: req.Note, courierID: req.CourierID}, candidates: cands};
}

/** Public, no login: the support WhatsApp number, for every page (courier, merchant, customer tracking, admin). the old number until the admin saves a new one. */
var RCH_LEGACY_SUPPORT_WA_ = "201043205933";   // the number that was hardcoded before; used ONLY until the admin saves a support number
function getSupportWa() { return {wa: appSupportWa_() || RCH_LEGACY_SUPPORT_WA_}; }


/* =====================================================================
 * AUTOMATIC ACTIVATION (no editor step)
 * Goes LIVE by itself when ALL of these hold: (1) the three required settings are saved and valid,
 * (2) a receiver phone is paired and has been heard from in the last 15 minutes.
 * Until then the mode stays TEST (demo couriers, test transfers only). Credit rules are not touched:
 * reference + amount + provider + incoming + whitelisted account + one-use-per-transfer + test/live rows never mix.
 * Live never reverts by itself. While the phone is silent for 30+ minutes, couriers see the service as unavailable
 * (no new requests), and the admin gets the "receiver not connected" item.
 * ===================================================================== */
function rchDeviceFresh_(maxMin) {
  var now = Date.now();
  return readTable_(RCH.SHEETS.DEV).some(function (d) { var t = Date.parse(d.LastSeenAt || ""); return !isNaN(t) && (now - t) <= maxMin * 60000; });
}
/** Make sure a receiver device exists (provision phone1 and write the pairing string to sheet RCH_PAIR for the owner). */
function rchEnsureDevice_() {
  if (Object.keys(rchDevices_()).length) return false;
  try { rchProvisionDevice("phone1"); return true; } catch (e) { rchAudit_("system", "device-provision-failed", "", "", String(e.message).slice(0, 120)); return false; }
}
/** Once the paired device has sent its first heartbeat, remove the pairing sheet (it holds the secret). */
function rchClearPairingIfConnected_() {
  var sh = getDB_().getSheetByName("RCH_PAIR");
  if (sh && readTable_(RCH.SHEETS.DEV).some(function (d) { return String(d.LastSeenAt || ""); })) { rchClearPairing(); rchAudit_("system", "pairing-cleared", "", "", "device connected"); }
}
/** Best-effort 5-minute clock. Needs the script.scriptapp scope; without it the sweep still runs lazily (see below). */
function rchEnsureTrigger_() {
  try {
    var has = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === "rchSweep"; });
    if (!has) ScriptApp.newTrigger("rchSweep").timeBased().everyMinutes(5).create();
    return true;
  } catch (e) { return false; }
}
/** Lazy sweep: runs rchSweep at most every 4 minutes, driven by phone heartbeats and courier actions. */
function rchLazySweep_() {
  var c = CacheService.getScriptCache();
  if (c.get("rch:lazysweep")) return;
  c.put("rch:lazysweep", "1", 240);
  rchSweep();
}
/** Switch TEST -> LIVE when ready. Idempotent, safe to call often. */
function rchEnsureActive_(reason) {
  if (rchMode_() === "LIVE") return "live";
  var st = rchSettingsStatus_();
  if (!st.complete) return "needs_settings";
  if (!rchDeviceFresh_(15)) return "needs_device";
  return withLock_(function () {
    if (rchMode_() === "LIVE") return "live";
    var P = PropertiesService.getScriptProperties();
    P.setProperty("RCH_MODE", "LIVE");
    P.setProperty("RCH_LIVE_SINCE", rchNow_());
    rchAudit_("system", "auto-live", "", "", "settings complete + receiver connected (" + reason + ")");
    return "live";
  });
}
/** Called after settings are saved: provisions the device if missing, installs the clock if possible, goes live if ready. */
function rchActivate_(reason) {
  var st = rchSettingsStatus_();
  if (!st.complete) return {state: "needs_settings", missing: st.missing};
  var newDevice = rchEnsureDevice_();
  var trig = rchEnsureTrigger_();
  var state = rchEnsureActive_(reason);
  return {state: state, newDevice: newDevice, trigger: trig, mode: rchMode_()};
}
function rchActivationStatus_() {
  var st = rchSettingsStatus_(), devs = getDB_().getSheetByName(RCH.SHEETS.DEV) ? readTable_(RCH.SHEETS.DEV) : [], now = Date.now(); // no receiver phone was ever paired: the settings still open
  var seen = devs.map(function (d) { var t = Date.parse(d.LastSeenAt || ""); return isNaN(t) ? null : Math.round((now - t) / 60000); }).filter(function (x) { return x !== null; });
  var silent = seen.length ? Math.min.apply(null, seen) : null;
  var state = rchMode_() === "LIVE" ? "live" : (!st.complete ? "needs_settings" : "needs_device");
  var paired = !!getDB_().getSheetByName("RCH_PAIR");
  return {state: state, mode: rchMode_(), missing: st.missing, devices: devs.length, receiverSilentMin: silent, pairingSheet: paired, liveSince: rchProp_("LIVE_SINCE", "")};
}
/** Owner-visible reminder items when activation is waiting on something. */
ACTION_PROVIDERS_.push(function rchActivationItem_() {
  var a = rchActivationStatus_();
  if (a.state !== "needs_device") return [];
  return [{id: "rch-device", source: "receiver", severity: "high", pinned: true, title: "وصّل تليفون الاستقبال عشان الشحن يشتغل لوحده",
    detail: a.pairingSheet ? "افتح شيت RCH_PAIR وانسخ الخلية A2 جوه تطبيق الاستقبال. أول ما يتصل الشحن بيتفعّل أوتوماتيك." : "ثبّت تطبيق الاستقبال على التليفون اللي فيه الخط. أول ما يتصل الشحن بيتفعّل أوتوماتيك.", ageMin: 0}];
});

/* ---------- WhatsApp group links (merchant / courier): set by the admin, shown as a card inside "المزيد من أوردرجي" ---------- */
function groupLinkNorm_(v) {
  v = String(v || "").trim();
  return /^https:\/\/(chat\.whatsapp\.com\/[A-Za-z0-9_-]{8,}|whatsapp\.com\/channel\/[A-Za-z0-9_-]{8,})\/?(\?[^\s]*)?$/.test(v) ? v : "";
}
function groupCountNorm_(v) {
  var n = parseInt(String(v || "").replace(/[^0-9]/g, ""), 10);
  return (n > 0 && n < 10000000) ? n : 0;
}
function getGroupLinks() {
  var P = PropertiesService.getScriptProperties();
  return {merchant: groupLinkNorm_(P.getProperty("GROUP_WA_MERCHANT")) || groupLinkNorm_("https://chat.whatsapp.com/EYtlRhj0f7pBXMytGf5ehO"), courier: groupLinkNorm_(P.getProperty("GROUP_WA_COURIER")), merchantCount: groupCountNorm_(P.getProperty("GROUP_COUNT_MERCHANT")), courierCount: groupCountNorm_(P.getProperty("GROUP_COUNT_COURIER"))};
}
function adminPanelGetGroupLinks(data) { rchAsAdmin_(data); return getGroupLinks(); }
function adminPanelGroupLinksSave(data) {
  rchAsAdmin_(data); data = data || {};
  var m = String(data.merchant || "").trim(), c = String(data.courier || "").trim();
  if (m && !groupLinkNorm_(m)) throw new Error("رابط جروب التجار لازم يبدأ بـ https://chat.whatsapp.com/");
  if (c && !groupLinkNorm_(c)) throw new Error("رابط جروب المناديب لازم يبدأ بـ https://chat.whatsapp.com/");
  var P = PropertiesService.getScriptProperties();
  P.setProperty("GROUP_WA_MERCHANT", m); P.setProperty("GROUP_WA_COURIER", c);
  if (data.merchantCount !== undefined) P.setProperty("GROUP_COUNT_MERCHANT", String(groupCountNorm_(data.merchantCount) || ""));
  if (data.courierCount !== undefined) P.setProperty("GROUP_COUNT_COURIER", String(groupCountNorm_(data.courierCount) || ""));
  return {success: true};
}
ACTION_PROVIDERS_.push(function groupLinkItems_() {
  var g = getGroupLinks(), miss = [];
  if (!g.merchant) miss.push("التجار");
  if (!g.courier) miss.push("المناديب");
  if (!miss.length) return [];
  return [{id: "grp-links", source: "settings", severity: "low", title: "ضيف رابط جروب واتساب " + miss.join(" و"), detail: "الكارت بيظهر لوحده في المزيد من أوردرجي أول ما تحفظي الرابط", ageMin: 0, action: {label: "أضف الرابط", fn: "groups", args: []}}];
});


function rchSessAny_(token) { var u = authRequireSession_(token); if (["courier", "merchant", "personal"].indexOf(String(u.Role)) < 0) throw new Error("غير مسموح."); return u; }
