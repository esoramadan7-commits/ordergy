/**
 * ORDERGY CRM. The people, orders, money and complaints are READ from their own sheets (one source of truth, no copies);
 * only what the staff write lives here:
 *   CrmItems = one row per thing (account profile, lead, applicant, task, ticket details, rule, settings, staff role), kept as JSON.
 *   CrmLog   = append only: notes, calls and every change with who, when, before and after.
 * Nothing here changes a price, a commission, a wallet or an order.
 */
var CRM_ITEMS_ = "CrmItems", CRM_LOG_ = "CrmLog";
var CRM_HEAD_ = {CrmItems: ["Key", "Kind", "ItemID", "JSON", "UpdatedAt", "UpdatedBy"], CrmLog: ["LogID", "At", "By", "Kind", "Ref", "Text", "Was", "Now"]};
var CRM_BOSS_ = "مدير النظام";
/** Systems each job opens (null = all) and whether it sees money. */
var CRM_JOBS_ = {
  "مدير النظام": {sys: null, fin: 1}, "مبيعات": {sys: ["day", "crm", "bi"], fin: 0}, "تشغيل": {sys: ["day", "crm", "oms", "tms", "help"], fin: 0},
  "حسابات": {sys: ["day", "oms", "fin"], fin: 1}, "خدمة عملاء": {sys: ["day", "crm", "oms", "help"], fin: 0}
};
/** What each kind of item may hold: field -> type (s text, n number, b yes/no, a list of short texts, o small object), and which systems may write it (null = manager only). */
var CRM_KINDS_ = {
  prof: {sys: ["crm", "help"], f: {owner: "s", tags: "a", next: "n", lost: "b", why: "s", src: "s", nodup: "b", merged: "s"}},
  lead: {sys: ["crm"], f: {nm: "s", person: "s", ph: "s", zone: "s", src: "s", biz: "s", owner: "s", stg: "s", since: "n", why: "s", next: "n", reg: "n", tags: "a"}},
  app: {sys: ["crm"], f: {nm: "s", ph: "s", zone: "s", src: "s", veh: "s", owner: "s", stg: "s", since: "n", why: "s", next: "n", reg: "n", tags: "a"}},
  task: {sys: ["day"], f: {nm: "s", a: "s", by: "s", pr: "s", due: "n", rem: "n", note: "s", st: "s", res: "s", end: "n", made: "n", auto: "b", rs: "b"}},
  tk: {sys: ["help"], f: {man: "b", type: "s", a: "s", o: "s", by: "s", pr: "s", t: "n", sla: "n", st: "s", first: "n", end: "n", comp: "n", cause: "s", res: "s", csat: "n", esc: "b"}},
  rule: {sys: null, f: {tr: "s", v: "n", ac: "s", by: "s", on: "b", n: "n", f: "o"}},
  cfg: {sys: null, f: {v: "o"}},
  staff: {sys: null, f: {job: "s"}}
};
var CRM_LABEL_ = {owner: "المسؤول", stg: "المرحلة", st: "الحالة", by: "المسؤول", pr: "الأولوية", due: "المعاد", job: "الدور", on: "التشغيل", lost: "مفقود", why: "السبب", tags: "Tags", next: "المتابعة", merged: "الدمج", nodup: "مش مكرر", v: "القيمة", esc: "التصعيد", src: "المصدر", res: "النتيجة", nm: "الاسم", comp: "التعويض", cause: "سبب المشكلة", csat: "التقييم", tr: "الحدث", ac: "الإجراء"};
/** The limits of the smart segments. The manager changes them; the page and the rules read the same numbers. */
var CRM_LIMITS_ = {newD: 14, actD: 7, stopD: 7, idleD: 30, drop: 50, vip: 100, ret: 20, rev: 900, due: 48, top: 93, star: 4.8, fast: 42, can: 10, train: 4.1, late: 24, cidle: 10};

/* ---------- permissions ---------- */
var CRM_NEED_ = "", CRM_IN_ = false;
/** A shared admin function can say which system it belongs to, so a member of staff with that system may use it. */
function crmPass_(sys) { CRM_NEED_ = String(sys || ""); }
function crmHas_() { return !!getDB_().getSheetByName(CRM_ITEMS_); }
function crmEnsure_() {
  var db = getDB_();
  Object.keys(CRM_HEAD_).forEach(function (n) {
    if (db.getSheetByName(n)) return;
    var sh = db.insertSheet(n); sh.getRange(1, 1, sh.getMaxRows(), CRM_HEAD_[n].length).setNumberFormat("@"); sh.getRange(1, 1, 1, CRM_HEAD_[n].length).setValues([CRM_HEAD_[n]]); sh.setFrozenRows(1);
  });
}
function crmItems_(kind) {
  var out = {};
  if (!crmHas_()) return out;
  readTable_(CRM_ITEMS_).forEach(function (r) { if (kind && String(r.Kind) !== kind) return; var j; try { j = JSON.parse(String(r.JSON || "{}")); } catch (e) { return; } j.id = String(r.ItemID); (out[r.Kind] = out[r.Kind] || {})[j.id] = j; });
  return kind ? out[kind] || {} : out;
}
/** An admin without a role is the system manager, exactly as before the roles existed. */
function crmJob_(userID) { var s = crmItems_("staff")[String(userID)]; return s && CRM_JOBS_[s.job] ? s.job : CRM_BOSS_; }
function crmCan_(job, sys) { var j = CRM_JOBS_[job]; return !!j && (!j.sys || String(sys || "").split(" ").some(function (s) { return !!s && j.sys.indexOf(s) >= 0; })); }
/** Called for every admin session check: a member of staff with a limited role only passes for the systems of that role. */
function crmGate_(user) {
  var need = CRM_NEED_; CRM_NEED_ = "";
  if (CRM_IN_ || crmCan_(crmJob_(user.UserID), need)) return;
  throw new Error("القسم ده مش ضمن صلاحياتك. كلّم مدير النظام.");
}
/** Reads a limited role may ask for inside adminPanelGetMany. */
var CRM_READS_ = {adminPanelGetOrders: "oms", adminPanelGetSpeed: "oms", adminPanelGetComplaints: "help", adminPanelGetDocReviews: "tms", adminPanelGetCouriers: "tms", adminPanelGetRatingComments: "help tms", adminPanelGetRecharges: "fin", adminPanelGetReports: "fin", adminPanelGetDash: "fin"};
function crmReadOk_(job, fn) { return crmCan_(job, CRM_READS_[fn] || ""); }
function crmUser_(data) {
  CRM_IN_ = true;
  try { var u = authRequireSession_((data || {}).token, "admin"); return {id: String(u.UserID), nm: String(u.Name || u.StoreName || "الأدمن"), job: crmJob_(u.UserID)}; } finally { CRM_IN_ = false; }
}

/* ---------- writing ---------- */
function crmLogRows_(rows) {
  if (!rows.length) return;
  var sh = getDB_().getSheetByName(CRM_LOG_), now = authNow_();
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, 8).setValues(rows.map(function (r) { return [newID_("LOG"), now, r.by, r.k || "sys", r.ref || "", cleanText_(r.x, 600), cleanText_(r.was, 200), cleanText_(r.now, 200)]; }));
}
/** Saves many items with as few sheet calls as possible. list: [{k, id, j}] with the full JSON of each item. Callers hold the lock. */
function crmPut_(list, by) {
  if (!list.length) return;
  var sh = getDB_().getSheetByName(CRM_ITEMS_), V = sh.getDataRange().getValues(), at = {}, now = authNow_(), add = [], hit = [];
  for (var i = 1; i < V.length; i++) at[String(V[i][0])] = i;
  list.forEach(function (x) {
    var j = {}; Object.keys(x.j).forEach(function (f) { if (f !== "id") j[f] = x.j[f]; });
    var s = JSON.stringify(j); if (s.length > 45000) throw new Error("البيانات أكبر من المسموح.");
    var key = x.k + ":" + x.id, row = [key, x.k, x.id, s, now, by];
    if (at[key]) { V[at[key]] = row; hit.push(at[key]); } else add.push(row);
  });
  if (hit.length > 5) { var a = Math.min.apply(null, hit), b = Math.max.apply(null, hit); sh.getRange(a + 1, 1, b - a + 1, 6).setValues(V.slice(a, b + 1).map(function (r) { return r.slice(0, 6); })); }
  else hit.forEach(function (n) { sh.getRange(n + 1, 1, 1, 6).setValues([V[n]]); });
  if (add.length) sh.getRange(V.length + 1, 1, add.length, 6).setValues(add);
}
function crmVal_(t, v) {
  if (t === "n") { v = Number(v); if (!isFinite(v)) throw new Error("رقم غير صحيح."); return v; }
  if (t === "b") return v ? 1 : 0;
  if (t === "a") return (Array.isArray(v) ? v : []).slice(0, 20).map(function (x) { return cleanText_(x, 40); }).filter(function (x) { return !!x; });
  if (t === "o") { var o = {}; Object.keys(v || {}).slice(0, 60).forEach(function (k) { var n = Number(v[k]); if (/^[A-Za-z]{2,12}$/.test(k) && isFinite(n) && n >= 0) o[k] = n; }); return o; }
  return String(v == null ? "" : v).trim().slice(0, 1000);
}
function crmShow_(f, v, staff) {
  if (v === undefined || v === null || v === "" || v === 0) return "";
  if ((f === "owner" || f === "by") && staff[v]) return staff[v];
  if (f === "due" || f === "next") return Utilities.formatDate(new Date(Number(v)), "Africa/Cairo", "yyyy-MM-dd HH:mm");
  if (Array.isArray(v)) return v.join("، ");
  if (typeof v === "object") return JSON.stringify(v);
  return v === 1 && ["on", "lost", "esc", "nodup"].indexOf(f) >= 0 ? "أيوه" : String(v);
}
function crmStaff_(users) {
  var roles = crmItems_("staff");
  return Object.keys(users).map(function (k) { return users[k]; }).filter(function (u) { return String(u.Role) === "admin" && String(u.AccountStatus) === "Active"; })
    .map(function (u) { var id = String(u.UserID); return {id: id, nm: String(u.Name || u.StoreName || "الأدمن"), job: roles[id] && CRM_JOBS_[roles[id].job] ? roles[id].job : CRM_BOSS_}; });
}
var CRM_NEW_ = {lead: "L", app: "P", task: "T", tk: "TK", rule: "R"};
/**
 * The one door for every change of the CRM. ops: [{k, id, set:{...}}] changes or creates items, [{k:"note"|"call", id, txt}] writes on an account.
 * Who, when, before and after are worked out here, never taken from the page.
 */
function adminCrmSave(data) {
  data = data || {};
  var me = crmUser_(data), ops = Array.isArray(data.ops) ? data.ops : [];
  if (!ops.length || ops.length > 300) throw new Error("مفيش حاجة تتحفظ.");
  return withLock_(function () {
    crmEnsure_();
    var all = crmItems_(), users = usersById_(), staff = {}, put = {}, log = [], made = [], tell = [];
    crmStaff_(users).forEach(function (s) { staff[s.id] = s.nm; });
    ops.forEach(function (o) {
      var k = String((o && o.k) || ""), id = String((o && o.id) || "").slice(0, 60);
      if (k === "note" || k === "call") {
        if (!crmCan_(me.job, "crm") && !crmCan_(me.job, "help")) throw new Error("مش ضمن صلاحياتك.");
        var txt = cleanText_(o.txt, 600); if (!txt || !id) throw new Error("اكتب الملاحظة."); log.push({by: me.id, k: k, ref: id, x: txt}); return;
      }
      var K = Object.prototype.hasOwnProperty.call(CRM_KINDS_, k) ? CRM_KINDS_[k] : null;
      if (!K) throw new Error("نوع غير معروف.");
      if (K.sys ? !K.sys.some(function (s) { return crmCan_(me.job, s); }) : me.job !== CRM_BOSS_) throw new Error("مش ضمن صلاحياتك.");
      var fresh = !id;
      if (fresh) { if (!CRM_NEW_[k]) throw new Error("رقم الحساب ناقص."); id = newID_(CRM_NEW_[k]); }
      var old = put[k + ":" + id] ? put[k + ":" + id].j : (all[k] || {})[id];
      if (!fresh && !old && CRM_NEW_[k] && !(k === "tk" && /^CMP|^COM/i.test(id)) && k !== "tk") throw new Error("السجل مش موجود. حدّث الصفحة.");
      if (k === "prof" && !users[id] && !/^U\d{6,15}$/.test(id)) throw new Error("الحساب مش موجود.");
      if (k === "staff" && !staff[id]) throw new Error("الموظف مش موجود.");
      if (k === "cfg" && id !== "limits") throw new Error("إعداد غير معروف.");
      var j = {}, set = o.set || {}, diff = [], name;
      Object.keys(old || {}).forEach(function (f) { j[f] = old[f]; });
      Object.keys(set).forEach(function (f) {
        if (!Object.prototype.hasOwnProperty.call(K.f, f) || k === "rule" && (f === "f" || f === "n")) throw new Error("حقل غير معروف: " + f);
        var v = crmVal_(K.f[f], set[f]);
        if ((f === "owner" || f === "by") && v && !staff[v]) throw new Error("الموظف مش موجود.");
        if (f === "job" && !CRM_JOBS_[v]) throw new Error("الدور غير معروف.");
        if (JSON.stringify(j[f]) === JSON.stringify(v)) return;
        diff.push([f, j[f], v]); j[f] = v;
      });
      if (!diff.length && !fresh) return;
      if (k === "lead" || k === "app") {
        if (!j.nm || !/^01\d{9}$/.test(String(j.ph || ""))) throw new Error("الاسم ورقم الموبايل (11 رقم) مطلوبين.");
        if (fresh) { var dup = Object.keys(users).some(function (u) { return String(users[u].Phone) === j.ph && String(users[u].Role) !== "personal"; }) || ["lead", "app"].some(function (q) { return Object.keys(all[q] || {}).some(function (i) { return all[q][i].ph === j.ph; }); }); if (dup) throw new Error("الرقم ده مسجل قبل كده."); j.reg = Date.now(); }
        if (fresh || diff.some(function (d) { return d[0] === "stg"; })) j.since = Date.now();
      }
      if (k === "task") { if (!j.nm) throw new Error("اكتب اسم المهمة."); if (fresh) { j.made = Date.now(); j.st = j.st || "مفتوحة"; j.by = j.by || me.id; j.pr = j.pr || "عادية"; } if (diff.some(function (d) { return d[0] === "due" || d[0] === "rem"; })) j.rs = 0; if ((fresh || diff.some(function (d) { return d[0] === "by"; })) && j.by && j.by !== me.id) tell.push([j.by, id, "مهمة جديدة عليك", j.nm]); }
      if (k === "tk" && fresh) { if (!j.a) throw new Error("اختار صاحب الشكوى."); j.man = 1; j.t = Date.now(); j.st = "جديدة"; }
      if (k === "staff" && !crmStaff_(users).some(function (s) { return (s.id === id ? j.job : s.job) === CRM_BOSS_; })) throw new Error("لازم يفضل مدير نظام واحد على الأقل.");
      put[k + ":" + id] = {k: k, id: id, j: j}; (all[k] = all[k] || {})[id] = j; if (fresh) made.push({k: k, id: id});
      name = j.nm || shellName_(users[id]) || (k === "rule" ? "قاعدة أتمتة" : k === "cfg" ? "حدود التصنيف" : k === "tk" ? "تذكرة " + (j.type || "") : id);
      var ref = k === "prof" || k === "lead" || k === "app" ? id : j.a || "", what = {prof: "حساب", lead: "تاجر محتمل", app: "طلب مندوب", task: "مهمة", tk: "", rule: "", cfg: "", staff: "صلاحيات"}[k];
      if (fresh) log.push({by: me.id, k: k === "task" ? "task" : "sys", ref: ref, x: (k === "task" ? "مهمة جديدة: " : "ضاف " + (what ? what + " " : "")) + name, now: j.stg || ""});
      else diff.filter(function (d) { return CRM_LABEL_[d[0]]; }).forEach(function (d) { log.push({by: me.id, k: k === "task" ? "task" : "sys", ref: ref, x: CRM_LABEL_[d[0]] + " · " + (what ? what + " " : "") + name, was: crmShow_(d[0], d[1], staff), now: crmShow_(d[0], d[2], staff)}); });
    });
    crmPut_(Object.keys(put).map(function (x) { return put[x]; }), me.id);
    crmLogRows_(log);
    tell.slice(0, 20).forEach(function (t) { crmTell_(t[0], t[1] + "-" + Date.now(), t[2], t[3]); });
    return {success: true, made: made};
  });
}
function crmTell_(userID, key, title, body) { ogPushQueue_(function () { sendPush_({eventId: "crm-" + key, userID: userID, orderRef: "", open: "home", stage: "general", occurredAt: Date.now(), title: title, body: body}); }); }

/* ---------- reading ---------- */
var CRM_VEH_ = {car: "عربية", motorcycle: "موتوسيكل", truck: "نقل", tricycle: "تروسيكل", bicycle: "عجلة", walk: "مشي"};
function crmLimits_(items) { var c = ((items.cfg || {}).limits || {}).v || {}, o = {}; Object.keys(CRM_LIMITS_).forEach(function (k) { o[k] = c[k] === undefined ? CRM_LIMITS_[k] : c[k]; }); return o; }
/** Everything as plain data, read once. Money is included here and removed for the roles that do not see it. */
function crmData_() {
  var users = usersById_(), items = crmItems_(), prof = items.prof || {}, rt = shellRatings_(), orders = deskOrders_(users), allOrders = readTable_(APP.SHEETS.ORDERS), props = PropertiesService.getScriptProperties().getProperties();
  var plat = {}, cancels = {}, seen = {}, moves = adminNetProfit_(users, allOrders).moves;
  moves.forEach(function (m) { if (m[3] && ["commission", "returns", "cancelFees", "fines", "fineShares", "referrals"].indexOf(m[1]) >= 0) plat[m[3]] = round2_((plat[m[3]] || 0) + m[2]); if (m[1] === "cancelFees" && m[4]) cancels[m[4]] = (cancels[m[4]] || 0) + 1; });
  try { readTable_(PUSH.SHEET).forEach(function (d) { var t = deskMs_(d.LastSeenAt), k = String(d.UserID); if (t > (seen[k] || 0)) seen[k] = t; }); } catch (e) {}
  var M = [], C = [], PS = [], U = {}, O = [], zone = {};
  orders.forEach(function (o) {
    var st = String(o.Status), ph = String(o.CustomerPhone || "").replace(/\D/g, ""), cu = ph ? "U" + ph : "", at = deskMs_(o.CreatedAt), end = deskMs_(st === "Delivered" ? o.DeliveredAt : st === "Returned" ? (o.ReturnedAt || o.CreatedAt) : st === "Cancelled" ? o.CancelledAt : ""), z = orderArea_(o, "delivery"), pz = orderArea_(o, "pickup"), pick = deskMs_(o.PickedUpAt);
    if (cu) { var u = U[cu] = U[cu] || {id: cu, role: "u", nm: "", ph: ph, zone: z, reg: at, last: 0}; if (at >= u.last) { u.last = at; u.nm = String(o.CustomerName || "") || u.nm || ph; u.zone = z; } if (at < u.reg) u.reg = at; }
    if (pz !== "المنطقة غير محددة") zone[String(o.MerchantID)] = pz;
    O.push({id: String(o.OrderID), t: at, m: String(o.MerchantID || ""), c: String(o.CourierID || ""), u: cu, zone: z, s: st === "Offering" ? "New" : st, val: num_(o.TotalAmount), fee: num_(o.DeliveryFee), earn: num_(o.CourierEarning), plat: plat[String(o.OrderID)] || 0, vip: num_(o.DeliveryFee) >= APP.VIP_FEE && !bool_(o.IsHeavy) && num_(o.CourierEarning) === APP.VIP_COURIER ? 1 : 0, set: st === "Delivered" && (deskSettled_(o) || !(num_(o.TotalAmount) > 0)) ? 1 : 0, end: end, min: st === "Delivered" && pick && end > pick ? Math.round((end - pick) / 60000) : 0});
  });
  O.sort(function (a, b) { return a.t - b.t; });
  Object.keys(users).forEach(function (k) {
    var u = users[k], role = String(u.Role), p = prof[k] || {}; if (bool_(u.IsDemo) || ["merchant", "courier", "personal"].indexOf(role) < 0) return;
    var by = users[String(u.ReferredBy || "")], a = {id: k, role: role === "courier" ? "c" : role === "personal" ? "s" : "m", nm: shellName_(u) || String(u.Name || "") || String(u.Phone || ""), person: role === "merchant" ? String(u.Name || "") : "", ph: String(u.Phone || ""), em: String(u.Email || ""), zone: zone[k] || crmGov_(u.Governorate) || "غير محددة", reg: deskMs_(u.CreatedAt), src: p.src || (by ? "إحالة: " + shellName_(by) : "مش مسجل"), biz: String(u.BusinessType || ""), acc: String(u.AccountStatus || ""),
      owner: p.owner || "", tags: p.tags || [], next: p.next || 0, lost: p.lost ? 1 : 0, why: p.why || "", nodup: p.nodup ? 1 : 0, seen: seen[k] || 0};
    var r = rt[k]; a.star = r ? Math.round(r.sum / r.n * 10) / 10 : 0; a.starN = r ? r.n : 0;
    if (role === "courier") {
      var d = null; try { d = JSON.parse(props["COURIER_DOSSIER_" + k] || "null"); } catch (e) {}
      a.zone = crmGov_(u.Governorate) || a.zone; a.veh = CRM_VEH_[String(((d || {}).vehicle || {}).type || "")] || "مش محددة"; a.on = bool_(u.Available) ? 1 : 0; a.bal = round2_(num_(u.Balance)); a.held = round2_(num_(u.HeldBalance)); a.canN = cancels[k] || 0;
      a.docs = d ? crmDocs_(u, d) : [];
      C.push(a);
    } else (role === "personal" ? PS : M).push(a);
  });
  Object.keys(U).forEach(function (k) { var p = prof[k] || {}; U[k].owner = p.owner || ""; U[k].tags = p.tags || []; U[k].merged = p.merged || ""; U[k].nodup = p.nodup ? 1 : 0; U[k].src = "أوردر"; });
  var tkm = items.tk || {}, TK = [], CV = [];
  readTable_(APP.SHEETS.COMPLAINTS).forEach(function (c) {
    var who = users[String(c.UserID)]; if (!who || bool_(who.IsDemo)) return;
    var id = String(c.ComplaintID), x = tkm[id] || {}, t = deskMs_(c.CreatedAt), open = ["Open", "Pending", "New", ""].indexOf(String(c.Status || "")) >= 0, th = complaintThread_(c), first = th.filter(function (y) { return y.who === "a"; })[0], pr = x.pr || "عادية";
    TK.push({id: id, type: x.type || String(c.Reason || c.Category || "شكوى"), a: String(c.UserID), o: String(c.OrderID || ""), by: x.by || "", pr: pr, t: t, sla: x.sla || crmSla_(pr), st: open ? (complaintWaits_(c) ? (x.st === "شغالين عليها" ? x.st : "جديدة") : "مستنية رد") : "اتحلت", first: first && deskMs_(first.at) > t ? Math.round((deskMs_(first.at) - t) / 60000) : null, end: open ? 0 : deskMs_(c.DecidedAt || c.UpdatedAt) || t, comp: x.comp || 0, cause: x.cause || "", res: x.res || String(c.AdminReply || ""), csat: x.csat || null, esc: x.esc || 0, chat: 1});
    CV.push({id: id, a: String(c.UserID), x: String(c.Description || "").slice(0, 300), t: t, ms: th.slice(-12).map(function (y) { return {me: y.who === "a" ? 1 : 0, t: deskMs_(y.at), x: String(y.text || "").slice(0, 300)}; })});
  });
  Object.keys(tkm).forEach(function (k) { var x = tkm[k]; if (x.man) TK.push({id: k, type: x.type, a: x.a, o: x.o || "", by: x.by || "", pr: x.pr || "عادية", t: x.t, sla: x.sla || crmSla_(x.pr), st: x.st || "جديدة", first: x.first || null, end: x.end || 0, comp: x.comp || 0, cause: x.cause || "", res: x.res || "", csat: x.csat || null, esc: x.esc || 0}); });
  var list = function (k) { return Object.keys(items[k] || {}).map(function (i) { return items[k][i]; }); };
  return {users: users, items: items, M: M, C: C, PS: PS, U: Object.keys(U).map(function (k) { return U[k]; }), O: O, TK: TK, CV: CV, LEAD: list("lead"), APPL: list("app"), TASK: list("task"), RULE: list("rule"), RU: crmLimits_(items), moves: moves};
}
function crmGov_(g) { g = String(g || "").trim(); return deskGov_(g) || {cairo: "القاهرة", giza: "الجيزة", alexandria: "الإسكندرية"}[g.toLowerCase()] || g; }
function crmSla_(pr) { return pr === "عاجل" ? 4 : pr === "عالية" ? 12 : 24; }
/** The courier's documents as [name, state], from the list the review page uses. */
function crmDocs_(u, d) { try { return docAdminList_(u, d).map(function (x) { return [x.label, x.state]; }); } catch (e) { return []; } }
/** The whole CRM for the page. A role without money gets no amounts at all, not hidden ones. */
function adminCrmGet(data) {
  var me = crmUser_(data), prev = ogReadScope211_;
  ogReadScope211_ = {};
  try {
    var d = crmData_(), J = CRM_JOBS_[me.job], fin = !!J.fin, staff = crmStaff_(d.users), log = [], led = [], ex = [];
    var c12 = d.O.length > 12000 ? d.O.slice(-12000) : d.O;
    if (crmHas_()) { var L = readTable_(CRM_LOG_); log = L.slice(-2500).map(function (r) { return {t: deskMs_(r.At), by: String(r.By), k: String(r.Kind), a: String(r.Ref || ""), x: String(r.Text || ""), f: String(r.Was || ""), to: String(r.Now || "")}; }).reverse(); if (me.job !== CRM_BOSS_) log = log.filter(function (r) { return r.k !== "sys" || r.a; }); }
    if (fin) {
      led = DESK_TABLES_.ledger({users: d.users}).sort(function (a, b) { return a.at < b.at ? 1 : -1; }).slice(0, 3000).map(function (l) { return {id: l.id, t: deskMs_(l.at), c: l.pid, k: l.kind, a: l.val, amt: l.amt, before: l.before, after: l.after, held: l.held, o: l.oid}; });
      ex = d.moves.map(function (m) { return [deskMs_(m[0]), m[1], round2_(m[2])]; });
    } else {
      c12 = c12.map(function (o) { var r = {}; Object.keys(o).forEach(function (k) { if (["val", "fee", "earn", "plat"].indexOf(k) < 0) r[k] = o[k]; }); return r; });
      d.C.forEach(function (c) { delete c.bal; delete c.held; }); d.TK.forEach(function (t) { delete t.comp; });
    }
    var rules = d.RULE.map(function (r) { return {id: r.id, tr: r.tr, v: r.v, ac: r.ac, by: r.by, on: r.on, n: r.n || 0}; });
    var out = {success: true, now: Date.now(), me: me.id, jobs: CRM_JOBS_, staff: staff, M: d.M, C: d.C, PS: d.PS, U: d.U, O: c12, TK: d.TK, CV: d.CV, LEAD: d.LEAD, APPL: d.APPL, TASK: d.TASK, RULE: rules, RU: d.RU, LOG: log, LED: led, MV: ex, fees: {ret: APP.RETURN_FEE, retPlat: APP.RETURN_FEE - APP.RETURN_COURIER_SHARE}, total: d.O.length};
    if (!crmCan_(me.job, "crm") && !crmCan_(me.job, "help")) { out.CV = []; out.LEAD = []; out.APPL = []; }
    return JSON.stringify(out);
  } finally { ogReadScope211_ = prev; }
}

/* ---------- automation ---------- */
/** Trigger name -> the accounts it matches now. The page counts with the same function through adminCrmRules. */
function crmMatch_(d, tr, v) {
  var now = Date.now(), H = 3600000, D = 86400000, st = d.st || (d.st = crmStats_(d)), S = function (a) { return st[a.id]; };
  var live = function (a) { return a.acc === "Active" && !a.lost; };
  switch (tr) {
    case "zero": return d.M.filter(function (a) { return live(a) && !S(a).n && (now - a.reg) / H > v; });
    case "stop": return d.M.filter(function (a) { return live(a) && S(a).n && S(a).since >= v && S(a).since < d.RU.idleD; });
    case "drop": return d.M.filter(function (a) { return live(a) && S(a).q14 >= 4 && S(a).drop >= v; });
    case "vip": return d.M.filter(function (a) { return live(a) && S(a).ok >= v; });
    case "docs": return d.C.filter(function (a) { return a.docs.some(function (x) { return x[1] === "missing"; }) && !S(a).n && (now - a.reg) / D >= v; });
    case "canc": return d.C.filter(function (a) { return S(a).can > v; });
    case "tk": return d.TK.filter(function (t) { return t.st !== "اتحلت" && (now - t.t) / H - t.sla >= v; });
    case "due": return d.C.filter(function (a) { return S(a).unH >= v; });
  }
  return [];
}
function crmStats_(d) {
  var st = {}, now = Date.now(), D = 86400000, get = function (id) { return st[id] || (st[id] = {n: 0, ok: 0, last: 0, p14: 0, q14: 0, old: 0, un: 0}); };
  d.O.forEach(function (o) { [o.m, o.c].forEach(function (id) { if (!id) return; var x = get(id); x.n++; if (o.t > x.last) x.last = o.t; if (o.t > now - 14 * D) x.p14++; else if (o.t > now - 28 * D) x.q14++; if (o.s === "Delivered") { x.ok++; if (!o.set && o.end) { x.un++; if (!x.old || o.end < x.old) x.old = o.end; } } }); });
  d.M.concat(d.C).forEach(function (a) { var x = get(a.id); x.since = (now - (x.last || a.reg)) / D; x.drop = x.q14 ? Math.round((x.q14 - x.p14) * 100 / x.q14) : 0; x.unH = x.old ? (now - x.old) / 3600000 : 0; x.can = x.n + (a.canN || 0) >= 5 ? (a.canN || 0) * 100 / (x.n + (a.canN || 0)) : 0; });
  return st;
}
var CRM_TRIG_ = {zero: ["تاجر سجل وما نزّلش أوردر بعد", "ساعة"], stop: ["تاجر وقف عن الشغل من", "يوم"], drop: ["أوردرات التاجر قلّت بنسبة", "%"], vip: ["تاجر عدّى", "أوردر ناجح"], docs: ["مندوب ما كمّلش مستنداته من", "يوم"], canc: ["إلغاء المندوب عدّى", "%"], tk: ["شكوى فاتت وقت الحل بـ", "ساعة"], due: ["تسوية متأخرة أكتر من", "ساعة"]};
/** Runs the rules that are on. One account gets the action of a rule once, then again only after 30 days if it still matches. */
function crmRun_(by) {
  return withLock_(function () {
    crmEnsure_();
    var d = crmData_(), now = Date.now(), put = [], log = [], n = 0, skip = 0, tell = {}, tkm = d.items.tk || {}, prof = d.items.prof || {}, staff = crmStaff_(d.users), ok = {}, boss = "";
    staff.forEach(function (s) { ok[s.id] = 1; if (!boss && s.job === CRM_BOSS_) boss = s.id; });
    d.RULE.filter(function (r) { return r.on && CRM_TRIG_[r.tr]; }).forEach(function (r) {
      var fired = r.f || {}, keep = {}, T = CRM_TRIG_[r.tr], title = T[0] + " " + r.v + " " + T[1], who = ok[r.by] ? r.by : boss, did = 0;
      Object.keys(fired).forEach(function (k) { if (now - fired[k] < 30 * 86400000) keep[k] = fired[k]; });
      crmMatch_(d, r.tr, Number(r.v) || 0).slice(0, 200).forEach(function (x) {
        if (keep[x.id]) { skip++; return; }
        if (did >= 60) return;   // the rest is done on the next run
        var acc = x.a || x.id; keep[x.id] = now; n++; did++;
        if (r.ac === "esc") { if (r.tr !== "tk") return; var m = tkm[x.id] || {}; m.esc = 1; m.pr = "عاجل"; put.push({k: "tk", id: x.id, j: m}); }
        else if (r.ac === "vipn") { var p = prof[x.id] || {}; p.tags = p.tags || []; if (p.tags.indexOf("مرشح VIP") < 0) p.tags.push("مرشح VIP"); prof[x.id] = p; put.push({k: "prof", id: x.id, j: p}); }
        else if (r.ac === "task") put.push({k: "task", id: newID_("T"), j: {nm: "متابعة: " + title, a: acc, by: who, pr: "عالية", due: now + 86400000, rem: 60, st: "مفتوحة", made: now, auto: 1}});
        log.push({by: "auto", k: "auto", ref: acc, x: title, now: {task: "مهمة", notify: "تنبيه الموظف", vipn: "ترشيح لـ VIP", esc: "تصعيد للمشرف"}[r.ac] || ""});
        if (r.ac !== "vipn") tell[who] = (tell[who] || 0) + 1;
      });
      if (did || Object.keys(keep).length !== Object.keys(fired).length) { r.f = keep; r.n = (r.n || 0) + did; put.push({k: "rule", id: r.id, j: r}); }
    });
    var last = {}; put.forEach(function (p) { last[p.k + ":" + p.id] = p; });
    crmPut_(Object.keys(last).map(function (k) { return last[k]; }), by); crmLogRows_(log);
    Object.keys(tell).forEach(function (u) { crmTell_(u, "run-" + now + "-" + u, "محتاج متابعة", tell[u] === 1 ? "فيه حالة جديدة محتاجة متابعة في لوحة الإدارة" : "فيه " + tell[u] + " حالات جديدة محتاجة متابعة في لوحة الإدارة"); });
    return {success: true, done: n, skipped: skip};
  });
}
function adminCrmRun(data) { var me = crmUser_(data); if (me.job !== CRM_BOSS_) throw new Error("مش ضمن صلاحياتك."); return crmRun_(me.id); }
/** How many accounts every rule matches right now. */
function adminCrmRules(data) {
  crmUser_(data); var prev = ogReadScope211_; ogReadScope211_ = {};
  try { var d = crmData_(), o = {}; d.RULE.forEach(function (r) { o[r.id] = crmMatch_(d, r.tr, Number(r.v) || 0).length; }); return {success: true, n: o}; } finally { ogReadScope211_ = prev; }
}
/** From the 5-minute clock: task reminders, and the rules once an hour. Never throws. */
function crmSweep_() {
  try {
    if (!crmHas_()) return;
    var now = Date.now(), t = crmItems_("task"), due = Object.keys(t).filter(function (k) { var x = t[k]; return x.st !== "خلصت" && !x.rs && x.rem > 0 && x.due > now - 86400000 && x.due - x.rem * 60000 <= now; });
    if (due.length) withLock_(function () { var c = crmItems_("task"); crmPut_(due.filter(function (k) { return c[k] && !c[k].rs; }).map(function (k) { c[k].rs = 1; crmTell_(c[k].by, "rem-" + k + "-" + c[k].due, "تذكير بمهمة", c[k].nm); return {k: "task", id: k, j: c[k]}; }), "auto"); });
    var P = PropertiesService.getScriptProperties(), at = Number(P.getProperty("CRM_RUN_AT") || 0), rules = crmItems_("rule");
    if (now - at < 3600000 || !Object.keys(rules).some(function (k) { return rules[k].on; })) return;
    P.setProperty("CRM_RUN_AT", String(now)); crmRun_("auto");
  } catch (e) { try { console.error("crmSweep " + e.message); } catch (e2) {} }
}
