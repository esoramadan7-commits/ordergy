/* Daily copy of the whole database, kept in a private folder of the owner's Drive.
 * This project has no permission for timed triggers, so the copy is made the first time the admin panel is opened each day, or by the button in Settings.
 * Every copy is opened again and compared with the live tables before it is reported as good. The last 14 stay; older ones go to the Drive bin.
 * API keys, sessions and codes are never written to the copy. */
var OG_BK_ = {FOLDER: "ORDERGY - Backups", PROP: "BACKUP_STATE", EVERY_MS: 20 * 3600 * 1000, KEEP: 14};
function ogBackupState_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty(OG_BK_.PROP) || "null") || {items: []}; } catch (e) { return {items: []}; } }
function ogBackupView_(s) { var l = s.items[s.items.length - 1]; return {success: true, last: l ? {at: l.at, rows: l.rows, sheets: l.sheets, name: l.name} : null, count: s.items.length, error: s.error || ""}; }
function ogBackupSecret_(k) { return /KEY|TOKEN|SECRET|PASS|PEPPER|SALT|CREDENTIAL|SERVICE_ACCOUNT|WEB_CONFIG|^AUTH_|^RESET_|^OTP|^RCH_PAIR|^VAPID|^ADMIN_2FA/i.test(k); }
/* sheet name -> number of rows, for the comparison */
function ogBackupShape_(ss) { var m = {}; ss.getSheets().forEach(function (s) { m[s.getName()] = s.getLastRow(); }); return m; }
function adminBackupStatus(data) { authRequireSession_((data || {}).token, "admin"); return ogBackupView_(ogBackupState_()); }
function adminBackupRun(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  var props = PropertiesService.getScriptProperties(), ch = CacheService.getScriptCache(), s = ogBackupState_(), last = s.items[s.items.length - 1];
  if (!data.force && last && Date.now() - Date.parse(last.at) < OG_BK_.EVERY_MS) return ogBackupView_(s);
  if (ch.get("OG_BK_BUSY")) return ogBackupView_(s);
  ch.put("OG_BK_BUSY", "1", 300);
  try {
    var id = props.getProperty("SPREADSHEET_ID"), folder = null;
    if (s.folder) { try { folder = DriveApp.getFolderById(s.folder); } catch (e) { folder = null; } }
    if (!folder) { folder = DriveApp.createFolder(OG_BK_.FOLDER); s.folder = folder.getId(); }
    var name = "ORDERGY backup " + Utilities.formatDate(new Date(), "Africa/Cairo", "yyyy-MM-dd HH-mm"), before = ogBackupShape_(SpreadsheetApp.openById(id));
    var copy = DriveApp.getFileById(id).makeCopy(name, folder), got = ogBackupShape_(SpreadsheetApp.openById(copy.getId()));
    /* the live tables may gain rows while copying, never lose them */
    var bad = Object.keys(before).filter(function (n) { return got[n] === undefined || got[n] < before[n]; });
    if (bad.length) { copy.setTrashed(true); throw new Error("النسخة ناقصة: " + bad.slice(0, 4).join("، ")); }
    var all = props.getProperties(), safe = {};
    Object.keys(all).forEach(function (k) { if (!ogBackupSecret_(k)) safe[k] = all[k]; });
    var side = folder.createFile(Utilities.newBlob(JSON.stringify(safe), "application/json", name + ".json"));
    s.items.push({at: new Date().toISOString(), id: copy.getId(), side: side.getId(), name: name, sheets: Object.keys(got).length, rows: Object.keys(got).reduce(function (t, n) { return t + Math.max(0, got[n] - 1); }, 0)});
    while (s.items.length > OG_BK_.KEEP) { var o = s.items.shift(); [o.id, o.side].forEach(function (f) { try { DriveApp.getFileById(f).setTrashed(true); } catch (e) {} }); }
    delete s.error;
  } catch (e) {
    s.error = String(e && e.message || e).slice(0, 160);
    props.setProperty(OG_BK_.PROP, JSON.stringify(s));
    throw new Error("النسخة الاحتياطية ماتمتش: " + s.error);
  } finally { ch.remove("OG_BK_BUSY"); }
  props.setProperty(OG_BK_.PROP, JSON.stringify(s));
  return ogBackupView_(s);
}
