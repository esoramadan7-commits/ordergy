// og30: arrival-time (ETA) from TomTom Routing API, free tier (2,500 requests/day, no billing, no card).
// Setup (one time, by the deployer, never in chat): Script property TOMTOM_API_KEY = the TomTom key. Without it, or when the daily cap
// is reached, or when TomTom fails, every caller silently falls back to the existing Geoapify route, then to the rough estimate.
// The key is only ever sent from the server (UrlFetchApp); it never reaches a page.
const TT = {BASE: "https://api.tomtom.com/routing/1/calculateRoute/", DEFAULT_DAILY_CAP: 2000, MAX_DAILY_CAP: 2400};

function ttKey_() {
  try { return String(PropertiesService.getScriptProperties().getProperty("TOMTOM_API_KEY") || "").trim(); } catch (e) { return ""; }
}

// Counts one request if today's cap (Cairo day) still has room. Cap stays under the free 2,500/day.
function ttSpend_() {
  const props = PropertiesService.getScriptProperties();
  const cap = Math.min(TT.MAX_DAILY_CAP, Math.max(1, Math.floor(Number(props.getProperty("TOMTOM_DAILY_CAP")) || TT.DEFAULT_DAILY_CAP)));
  const key = "TT_USED_" + Utilities.formatDate(new Date(), APP.TIMEZONE, "yyyyMMdd");
  const lock = LockService.getScriptLock();
  try { lock.waitLock(3000); } catch (e) { return false; }
  try {
    const used = Number(props.getProperty(key)) || 0;
    if (used + 1 > cap) return false;
    props.setProperty(key, String(used + 1));
    return true;
  } finally { lock.releaseLock(); }
}

// Road route from -> to for a motorcycle with live traffic. Returns {minutes, line} or null. Never throws.
function tomtomRoute_(from, to) {
  try {
    const key = ttKey_();
    if (!key || !from || !to) return null;
    const a = [Number(from.lat), Number(from.lng)], b = [Number(to.lat), Number(to.lng)];
    if (![a[0], a[1], b[0], b[1]].every(isFinite) || (a[0] === 0 && a[1] === 0) || (b[0] === 0 && b[1] === 0)) return null;
    if (!ttSpend_()) return null;
    const url = TT.BASE + a[0] + "," + a[1] + ":" + b[0] + "," + b[1] + "/json?travelMode=motorcycle&traffic=true&routeType=fastest&key=" + encodeURIComponent(key);
    const res = UrlFetchApp.fetch(url, {muteHttpExceptions: true});
    if (res.getResponseCode() !== 200) return null;
    const body = JSON.parse(res.getContentText());
    const route = body && Array.isArray(body.routes) ? body.routes[0] : null;
    const sec = route && route.summary ? route.summary.travelTimeInSeconds : null;
    // Only a real positive number counts. A failed, empty or malformed answer never becomes a trusted ETA.
    if (typeof sec !== "number" || !isFinite(sec) || sec < 0) return null;
    let line = [];
    try {
      const pts = [];
      (route.legs || []).forEach(l => (l.points || []).forEach(p => pts.push(p)));
      const step = Math.max(1, Math.ceil(pts.length / 120));
      for (let n = 0; n < pts.length; n += step) {
        const la = Number(pts[n].latitude), lo = Number(pts[n].longitude);
        if (isFinite(la) && isFinite(lo)) line.push([Number(la.toFixed(5)), Number(lo.toFixed(5))]);
      }
      const last = pts[pts.length - 1];
      if (last && isFinite(Number(last.latitude)) && isFinite(Number(last.longitude))) line.push([Number(Number(last.latitude).toFixed(5)), Number(Number(last.longitude).toFixed(5))]);
    } catch (e) { line = []; }
    return {minutes: Math.max(1, Math.round(sec / 60)), line: line, provider: "tomtom"};
  } catch (e) { return null; }
}
