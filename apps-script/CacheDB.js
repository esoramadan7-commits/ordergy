/* =====================================================================
 * FAST READS (CacheService copy of each sheet)
 * Every sheet read costs ~200-250 ms; most calls read several sheets. readTable_ now reads a copy kept in
 * CacheService (~20-40 ms) and only goes to the sheet when that copy is missing or out of date.
 *
 * Staying correct:
 *  - getDB_() hands out a wrapped spreadsheet. Any write through it (setValue(s), appendRow, deleteRow,
 *    clear, insert..., sort, copy...) bumps that sheet's version right AFTER the write, so the next read
 *    anywhere loads the sheet again. Every write in this project goes through getDB_().
 *  - A read stores its copy under the version it saw BEFORE reading the sheet, so a write that lands in
 *    between can never be hidden behind an old copy.
 *  - Edits made by hand in the spreadsheet are not seen by the wrapper: copies expire after DBC.TTL_S.
 *  - Any cache problem falls back to reading the sheet, as before.
 * ===================================================================== */
var DBC = { TTL_S: 120, CHUNK: 90000, OFF: false };

function dbcVerKey_(name) { return 'DBV_' + name; }
function dbcBump_(name) {
  try { CacheService.getScriptCache().put(dbcVerKey_(name), Utilities.getUuid().slice(0, 12), 21600); } catch (e) {}
}
function dbcBumpAll_() {
  try { (getDB_.memoRaw ? getDB_.memoRaw.getSheets() : []).forEach(function (s) { dbcBump_(s.getName()); }); } catch (e) {}
}

/** Raw values of a sheet (row 0 = headers), from the cache copy when it is current. Dates come back as ISO strings. */
function dbcValues_(sheet, name) {
  var v = dbcLoad_(sheet, name);
  if (v && v[0]) DBC_HDR_[name] = v[0].map(String);
  return v;
}
var DBC_HDR_ = {};   // header rows seen in this execution
/** Column names of a sheet without a sheet read when the table (or its header) was read moments ago. Callers re-read the sheet itself when a column is missing. */
function dbcHeader_(name, read) {
  if (DBC.OFF) return read();
  if (DBC_HDR_[name]) return DBC_HDR_[name].slice();
  var c = null, h = null;
  try { c = CacheService.getScriptCache(); h = JSON.parse(c.get('DBH_' + name) || 'null'); } catch (e) {}
  if (!h || !h.length) { h = read(); try { c.put('DBH_' + name, JSON.stringify(h), DBC.TTL_S); } catch (e) {} }
  DBC_HDR_[name] = h;
  return h.slice();
}
function dbcLoad_(sheet, name) {
  if (DBC.OFF) return sheet.getDataRange().getValues();
  var cache;
  try { cache = CacheService.getScriptCache(); } catch (e) { return sheet.getDataRange().getValues(); }
  var ver = null;
  try {
    ver = cache.get(dbcVerKey_(name));
    if (!ver) { ver = Utilities.getUuid().slice(0, 12); cache.put(dbcVerKey_(name), ver, 21600); }
    var base = 'DBT_' + name + '_' + ver;
    // one round trip for the count and the first chunks (the version is read fresh on every call on purpose:
    // a check-then-write inside a lock must see another request's write)
    var first = [base]; for (var f = 0; f < 4; f++) first.push(base + '_' + f);
    var got = cache.getAll(first), meta = got[base];
    if (meta) {
      var n = Number(meta), keys = [], miss = [];
      for (var i = 0; i < n; i++) { keys.push(base + '_' + i); if (got[base + '_' + i] == null) miss.push(base + '_' + i); }
      if (miss.length) { var more = cache.getAll(miss); for (var m in more) got[m] = more[m]; }
      var parts = [];
      for (var j = 0; j < n; j++) { if (got[keys[j]] == null) { parts = null; break; } parts.push(got[keys[j]]); }
      if (parts) return JSON.parse(parts.join(''));
    }
  } catch (e) { ver = null; }
  var values = sheet.getDataRange().getValues();
  if (ver) {
    try {
      var json = JSON.stringify(values), base2 = 'DBT_' + name + '_' + ver, put = {}, k = 0;
      for (var p = 0; p < json.length; p += DBC.CHUNK) put[base2 + '_' + (k++)] = json.slice(p, p + DBC.CHUNK);
      if (json.length < 4 * 1024 * 1024) { cache.putAll(put, DBC.TTL_S); cache.put(base2, String(k), DBC.TTL_S); }
    } catch (e) {}
  }
  // same shape as a cached copy: Dates as ISO strings
  return values.map(function (r) { return r.map(function (c) { return Object.prototype.toString.call(c) === '[object Date]' ? c.toISOString() : c; }); });
}

/* ---------- write-aware wrappers ---------- */
var DBC_WRITE_ = /^(set|clear|delete|insert|append|sort|copy|move|merge|break|autoResize|hide|show|trim|removeDuplicates|randomize|shift|activate|protect|flip|uncheck|check|createTextFinder|replace)/;
function dbcRaw_(x) { return x && x.__dbcRaw ? x.__dbcRaw : x; }
function dbcArgs_(args) { var a = []; for (var i = 0; i < args.length; i++) a.push(dbcRaw_(args[i])); return a; }
function dbcKind_(o) {
  if (!o || typeof o !== 'object') return '';
  try { if (typeof o.getA1Notation === 'function') return 'range'; } catch (e) {}
  try { if (typeof o.getSheetId === 'function' && typeof o.getDataRange === 'function') return 'sheet'; } catch (e) {}
  return '';
}
function dbcWrapResult_(res, name) {
  var k = dbcKind_(res);
  if (k === 'range') return dbcWrapRange_(res, name);
  if (k === 'sheet') return dbcWrapSheet_(res);
  if (Array.isArray(res) && res.length && dbcKind_(res[0]) === 'sheet') return res.map(dbcWrapSheet_);
  return res;
}
function dbcWrapRange_(r, name) {
  return new Proxy(r, { get: function (t, prop) {
    if (prop === '__dbcRaw') return t;
    var v = t[prop];
    if (typeof v !== 'function') return v;
    return function () {
      var res = v.apply(t, dbcArgs_(arguments));
      if (DBC_WRITE_.test(String(prop))) dbcBump_(name);
      return dbcWrapResult_(res, name);
    };
  } });
}
function dbcWrapSheet_(s) {
  if (!s || s.__dbcRaw) return s;
  var name = s.getName();
  return new Proxy(s, { get: function (t, prop) {
    if (prop === '__dbcRaw') return t;
    var v = t[prop];
    if (typeof v !== 'function') return v;
    return function () {
      var res = v.apply(t, dbcArgs_(arguments));
      if (DBC_WRITE_.test(String(prop))) dbcBump_(name);
      return dbcWrapResult_(res, name);
    };
  } });
}
function dbcWrapSS_(ss) {
  return new Proxy(ss, { get: function (t, prop) {
    if (prop === '__dbcRaw') return t;
    var v = t[prop];
    if (typeof v !== 'function') return v;
    return function () {
      var args = dbcArgs_(arguments);
      var res = v.apply(t, args);
      if (prop === 'deleteSheet' || prop === 'insertSheet' || prop === 'duplicateActiveSheet') dbcBumpAll_();
      if (prop === 'getSheetByName' || prop === 'getSheets' || prop === 'insertSheet' || prop === 'getSheetById' || prop === 'getActiveSheet') return dbcWrapResult_(res, '');
      if (dbcKind_(res) === 'range') { var sh = null; try { sh = res.getSheet().getName(); } catch (e) {} return dbcWrapRange_(res, sh || ''); }
      return res;
    };
  } });
}
