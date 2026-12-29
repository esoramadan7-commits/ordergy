/* Outgoing mail: Brevo (free, 300 a day) when a key is saved in the admin settings, otherwise and on any failure Google's own mail.
   The key stays in Script Properties; the admin page only learns whether one is saved. */
function ogBrevoReq_(path, key, body) {
  var o = {method: body ? "post" : "get", muteHttpExceptions: true, headers: {"api-key": key, accept: "application/json"}};
  if (body) { o.contentType = "application/json"; o.payload = JSON.stringify(body); }
  var r = UrlFetchApp.fetch("https://api.brevo.com/v3/" + path, o), j = {};
  try { j = JSON.parse(r.getContentText() || "{}"); } catch (e) {}
  return {code: r.getResponseCode(), body: j || {}};
}

function ogMailSend_(email, subject, text, html) {
  var P = PropertiesService.getScriptProperties(), key = "", from = "", why = "";
  try { key = String(P.getProperty("BREVO_API_KEY") || ""); from = key ? String(P.getProperty("BREVO_SENDER") || "") : ""; } catch (e) {}
  if (key && from) {
    try {
      var r = ogBrevoReq_("smtp/email", key, {sender: {name: "ORDERGY", email: from}, to: [{email: email}], subject: subject, textContent: text, htmlContent: html});
      if (r.code >= 200 && r.code < 300) { if (P.getProperty("BREVO_LAST_ERROR")) P.deleteProperty("BREVO_LAST_ERROR"); return "brevo"; }
      why = "كود " + r.code;
    } catch (e) { why = "مفيش رد"; }
    try { P.setProperty("BREVO_LAST_ERROR", why + " · " + Utilities.formatDate(new Date(), "Africa/Cairo", "yyyy-MM-dd HH:mm")); } catch (e) {}
  }
  MailApp.sendEmail(email, subject, text, {htmlBody: html, name: "ORDERGY"});
  return "google";
}

function adminPanelMailKeyStatus(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  var P = PropertiesService.getScriptProperties(), k = String(P.getProperty("BREVO_API_KEY") || "");
  return {success: true, saved: !!k, tail: k ? k.slice(-4) : "", sender: k ? String(P.getProperty("BREVO_SENDER") || "") : "", error: k ? String(P.getProperty("BREVO_LAST_ERROR") || "") : ""};
}

function adminPanelMailKeySave(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  var k = String(data.key || "").trim(), P = PropertiesService.getScriptProperties();
  if (!k) { ["BREVO_API_KEY", "BREVO_SENDER", "BREVO_LAST_ERROR"].forEach(function (x) { P.deleteProperty(x); }); return adminPanelMailKeyStatus(data); }
  if (!/^xkeysib-[A-Za-z0-9\-]{20,200}$/.test(k)) throw new Error("المفتاح شكله مش صحيح. لازم يبدأ بـ xkeysib- من صفحة API Keys في Brevo.");
  var r = ogBrevoReq_("senders", k);
  if (r.code === 401 && /\bIP\b/i.test(String(r.body.message || ""))) throw new Error("Brevo قافلة على عنوان السيرفر. من Brevo: Security ← Authorised IPs ← اقفل الحظر للـ API keys، وجرّب تاني.");
  if (r.code === 401 || r.code === 403) throw new Error("Brevo رفضت المفتاح. اتأكد إنك نسخته كله.");
  if (r.code !== 200) throw new Error("Brevo مردّتش دلوقتي (كود " + r.code + "). جرّب تاني بعد شوية.");
  var from = (r.body.senders || []).filter(function (x) { return x && x.active && x.email; })[0];
  if (!from) throw new Error("مفيش إيميل مرسل متأكد في Brevo. ضيف إيميلك من Senders وأكده، وجرّب تاني.");
  P.setProperties({BREVO_API_KEY: k, BREVO_SENDER: String(from.email)});
  P.deleteProperty("BREVO_LAST_ERROR");
  return adminPanelMailKeyStatus(data);
}
