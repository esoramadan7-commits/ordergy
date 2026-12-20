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

function rtProp_(k) {
  return PropertiesService.getScriptProperties().getProperty(k) || '';
}

/** App-local secret. Generated once, never leaves Script Properties. */
function rtSecret_() {
  var props = PropertiesService.getScriptProperties();
  var s = props.getProperty(OG_RTS.P_SECRET);
  if (!s) {
    s = Utilities.base64EncodeWebSafe(Utilities.getUuid() + Utilities.getUuid());
    props.setProperty(OG_RTS.P_SECRET, s);
  }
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

var OG_RT_ON_ = null, OG_RT_LAST_ = {};
function ogRtOn_() {
  if (OG_RT_ON_ === null) {
    try { OG_RT_ON_ = !!(rtProp_(OG_RTS.P_URL) && rtProp_(OG_RTS.P_CFG)); } catch (e) { OG_RT_ON_ = false; }
  }
  return OG_RT_ON_;
}

/**
 * One tiny write per order change: wakes every available courier ("offers"), the merchant/sender and the courier of that order.
 * The page then asks the normal live-delta call, so no order data ever goes through Firebase.
 */
function ogSigOrder_(o) {
  try {
    if (!ogRtOn_() || !o) return false;
    var ts = Date.now(), body = { offers: { ts: ts } }, key = 'offers';
    [o.MerchantID, o.CourierID, o.SenderID, o.OwnerID].forEach(function (id) {
      id = String(id || '');
      if (id) { body[rtSigToken_(id)] = { ts: ts }; key += '|' + id; }
    });
    if (OG_RT_LAST_[key] && ts - OG_RT_LAST_[key] < 1500) return false;
    OG_RT_LAST_[key] = ts;
    rtPatch_('sig', body);
    return true;
  } catch (e) { console.warn('rt: order signal failed - ' + (e && e.message)); return false; }
}
