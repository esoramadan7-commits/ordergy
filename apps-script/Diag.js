// TEMP DIAGNOSTIC (remove after measuring): ?diag=<token> returns row counts and read times of each sheet. No data leaves, only counts and milliseconds.
// The token lives in Script properties only (this code is public). No property = the page is off.
function ogDiag_(e) {
  var tk = PropertiesService.getScriptProperties().getProperty('OG_DIAG_TOKEN');
  if (!tk || tk.length < 20 || !e || !e.parameter || e.parameter.diag !== tk) return null;
  if (e.parameter.errs) return ContentService.createTextOutput(CacheService.getScriptCache().get('OG_CLIENT_ERRS') || '[]');
  var out = {}, t0 = Date.now();
  var ss = getDB_(); out.openMs = Date.now() - t0;
  ss.getSheets().forEach(function (sh) {
    var t = Date.now(); var v = sh.getDataRange().getValues();
    out[sh.getName()] = { rows: v.length, cols: v[0] ? v[0].length : 0, ms: Date.now() - t };
  });
  var t1 = Date.now(); try { readTable_(APP.SHEETS.ORDERS); } catch (x) {} out.readTableOrdersMs = Date.now() - t1;
  var t2 = Date.now(); try { usersById_(); } catch (x) {} out.usersByIdMs = Date.now() - t2;
  var t3 = Date.now(); var p = PropertiesService.getScriptProperties().getKeys(); out.scriptProps = p.length; out.propsMs = Date.now() - t3;
  ['Users','Orders','Trips','Ratings','BalanceLedger'].forEach(function (n) {
    var a = Date.now(); try { readTableRaw211_(n); } catch (x) {} var b = Date.now(); try { readTableRaw211_(n); } catch (x) {}
    out['cached_' + n] = { firstMs: b - a, secondMs: Date.now() - b };
  });
  out.totalMs = Date.now() - t0;
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
// TEMP: browser errors land here so they can be read with ?diag=<token>&errs=1 (message, place and time only)
function ogClientLog(msg) {
  try {
    var c = CacheService.getScriptCache(), a = JSON.parse(c.get('OG_CLIENT_ERRS') || '[]');
    a.push(new Date().toISOString().slice(11, 19) + ' ' + String(msg || '').slice(0, 600));
    c.put('OG_CLIENT_ERRS', JSON.stringify(a.slice(-40)), 3600);
  } catch (x) {}
}