/* =====================================================================
 * BATCHED READS (2026-12-15)
 * The screens fire many small read calls at once (about 28 in the first seconds of the
 * merchant screen). Each google.script.run call is a separate Apps Script execution that
 * loads the whole project and reads the sheets again. The page now groups the read calls
 * it sends within a few milliseconds into ONE ogBatch call (see #ogBatchRun in Index.html).
 * Only the read-only functions listed here can be batched; every write still goes alone.
 * Each call keeps its own result or its own error, exactly as if it had been sent alone.
 * ===================================================================== */
var OG_BATCH_ALLOW_ = {
  getGroupLinks: 1, getSupportWa: 1, profileGetInfo: 1, profileGetPhoto: 1,
  merchantCourierPhotos: 1, merchantHeavyList: 1, merchantGetSecondary: 1, merchantFinanceLog: 1,
  merchantGetCourierLocation: 1, merchantTopupInfo: 1, merchantGetCourierStats: 1,
  chatSummary: 1, chatList: 1, chatPeerInfo: 1, callIncoming: 1,
  courierRechargeInfo: 1, courierOpenData: 1, courierLaunchOffer: 1,
  senderNotificationsList: 1, ogLiveDelta: 1
};
var OG_BATCH_MAX_ = 12;

function ogBatch(calls) {
  var list = Array.isArray(calls) ? calls.slice(0, OG_BATCH_MAX_) : [];
  var g = (function () { return this; })() || globalThis;
  var out = list.map(function (c) {
    var name = String((c && c.n) || '');
    try {
      if (!OG_BATCH_ALLOW_[name] || typeof g[name] !== 'function') throw new Error('Call not allowed in batch: ' + name);
      var r = g[name].apply(null, Array.isArray(c.a) ? c.a : []);
      return {ok: 1, r: r === undefined ? null : r};
    } catch (e) {
      return {ok: 0, e: String((e && e.message) || e)};
    }
  });
  // JSON keeps every result the same shape it would have alone (Dates become ISO text).
  return JSON.stringify(out);
}

// Public name for the live updates poll. The page called ogLiveDelta_, which Apps Script
// never lets the browser call (names ending in _ are private), so every poll failed.
function ogLiveDelta(data) { return ogLiveDelta_(data); }
