function ogSafeMobile204_(){var o=ogMobileBefore202_(),h=o.getContent();if(/\/dev(?:[?#]|$)/.test(ScriptApp.getService().getUrl()||""))h=h.replace("</aside>","</aside>"+"<script>window.addEventListener('load',function(){if(!document.querySelector('.preview-notice'))return;setTimeout(function(){function capture(kind,id){var input=document.createElement('input');input.type='file';input.accept=kind==='video'?'video/*':'image/*';input.setAttribute('capture',kind==='video'?'user':'environment');input.hidden=true;input.dataset.nativeCaptureTest=id;document.body.append(input);input.onchange=function(){var f=input.files[0];if(!f)return;var status=document.getElementById('ogNativeTestStatus');status.textContent='استُلم ملف للتجربة فقط: '+f.name+'. لم يُرفع ولم يُعتمد كتحقق مباشر.';if(kind==='video'){var v=document.createElement('video');v.controls=true;v.style.width='100%';v.src=URL.createObjectURL(f);status.after(v)}};input.click()}var status=document.createElement('p');status.id='ogNativeTestStatus';status.textContent='اختبار كاميرا الجهاز فقط، لا يُرفع الملف ولا يُكمل التحقق.';document.getElementById('ogCompactDocs').append(status);document.addEventListener('click',function(e){var b=e.target.closest('[data-document=id] .og-doc-capture,[data-document=video] .og-doc-capture');if(!b)return;e.preventDefault();e.stopImmediatePropagation();var video=!!b.closest('[data-document=video]');capture(video?'video':'image',video?'selfie':'id'+Array.from(document.querySelectorAll('[data-document=id] .og-doc-capture')).indexOf(b))},true);},0)});</script>");var s='var OG_HTML='+JSON.stringify(h).replace(/</g,'\\u003c')+';'+"window.addEventListener('load',function(){var b=document.createElement('button');b.type='button';b.setAttribute('data-og','');b.textContent=(window.ogT||String)('معاينة الموبايل');b.style.cssText='display:block;margin:12px auto;padding:12px 22px;background:#f5b92e;border:1px solid #ac822b;border-radius:9px;font:700 14px Cairo,Arial';document.querySelector('.preview-notice').after(b);b.onclick=function(){var s=document.getElementById('ogSafeMobile');if(s){s.remove();document.getElementById('registerApp').hidden=false;document.querySelectorAll('nav').forEach(function(n){n.hidden=false;n.style.display='flex'});b.textContent=(window.ogT||String)('معاينة الموبايل');return}s=document.createElement('section');s.id='ogSafeMobile';s.style.cssText='padding:20px 6px;background:#e5e8e5;text-align:center';var p=document.createElement('p');p.setAttribute('data-og','');p.textContent=(window.ogT||String)('معاينة 390 × 844، ليست اختبار كاميرا الجهاز');var f=document.createElement('iframe');f.setAttribute('data-og','');f.title=(window.ogT||String)('معاينة الموبايل');f.style.cssText='box-sizing:content-box;width:390px;max-width:100%;height:844px;border:7px solid #111;border-radius:22px;background:#fff';f.srcdoc=OG_HTML;s.append(p,f);b.after(s);document.getElementById('registerApp').hidden=true;document.querySelectorAll('nav').forEach(function(n){n.hidden=true;n.style.display='none'});b.textContent=(window.ogT||String)('العودة للعرض العادي')}});";return o.setContent(h.replace('</body>','<script>'+s+'</scr'+'ipt></body>'))}var ogDoGetBefore202_=doGet;doGet=function(e){courierSignupPreview_=ogSafeMobile204_;return ogDoGetBefore202_(e)};var ogMobileBefore202_=courierSignupPreview_;courierSignupPreview_=function(){var o=ogMobileBefore202_();return o.setContent(o.getContent().replace("</body>","<script>window.addEventListener('load',function(){if(window.frameElement&&window.frameElement.id==='ogMobilePreviewFrame')return;var bar=document.createElement('div');bar.className='og-preview-toolbar';bar.style.cssText='padding:12px;display:flex;justify-content:center;background:#fff;position:relative;z-index:3';var button=document.createElement('button');button.type='button';button.textContent='معاينة الموبايل';button.style.cssText='border:1px solid #ac822b;border-radius:9px;background:#f5b92e;padding:10px 20px;font:700 14px Cairo,Arial';bar.append(button);document.querySelector('.preview-notice').after(bar);button.onclick=function(){var existing=document.getElementById('ogMobilePreviewShell');if(existing){existing.remove();document.getElementById('registerApp').hidden=false;button.textContent='معاينة الموبايل';return}var html='<!DOCTYPE html>'+document.documentElement.outerHTML;var shell=document.createElement('section');shell.id='ogMobilePreviewShell';shell.style.cssText='padding:24px 8px;background:#e5e8e5;text-align:center';var title=document.createElement('p');title.textContent='معاينة بمقاس الموبايل 390 × 844، وليست اختبار كاميرا الجهاز';title.style.cssText='font:700 14px Cairo,Arial;color:#111';var frame=document.createElement('iframe');frame.id='ogMobilePreviewFrame';frame.title='معاينة تسجيل المندوب بمقاس الموبايل';frame.style.cssText='width:390px;max-width:100%;height:844px;border:8px solid #111;border-radius:24px;background:#fff;box-sizing:content-box';frame.srcdoc=html.replace(/<div class=\"og-preview-toolbar\"[\\s\\S]*?<\\/div>/,'');shell.append(title,frame);bar.after(shell);document.getElementById('registerApp').hidden=true;button.textContent='العودة للعرض العادي'};});\n</script>"+"</body>"))};var ogPreviewBefore205_=courierSignupPreview_;courierSignupPreview_=function(){var out=ogPreviewBefore205_(),root=HtmlService.createHtmlOutputFromFile('Index').getContent(),scripts=root.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[],v=scripts.filter(s=>s.indexOf('window.ogValidateField=')>=0&&s.indexOf('focusout')>=0).join('');return out.setContent(out.getContent().replace('</head>',v+'</head>'))};/**
 * ORDERGY | أوردرجي
 * Merchant + Courier
 * Google Apps Script Backend
 *
 * ===========================================================
 * دليل الإدارة (بالعربي): كل ما تحتاجين تعمليه بإيدك من محرر Apps Script
 * ===========================================================
 * كل دالة اسمها يبدأ بـ admin تشتغلي بها من المحرر فقط: افتحي Code.gs،
 * اختاري اسم الدالة من القائمة اللي فوق، اضغطي Run، وشوفي النتيجة في
 * Execution log تحت. الدوال دي بترفض أي حد غير مالك المشروع.
 *
 * 1) أول مرة فقط على قاعدة بيانات جديدة: شغّلي setup.
 *    بتجهز الجداول والأعمدة.
 *    عند تحديث الكود على قاعدة شغالة: ما تشغّليش setup. استخدمي دوال المعاينة والترحيل المحدودة:
 *    previewConsentColumnsUsers ثم migrateConsentColumnsUsers، وpreviewShippingPayerColumnOrders ثم
 *    migrateShippingPayerColumnOrders. دول بيضيفوا أسماء أعمدة ناقصة فقط ولا يغيّروا أي بيانات.
 *
 * 2) الموافقة على مندوب جديد:
 *    - شغّلي adminListPendingCouriers لتشوفي المناديب المنتظرين وأرقامهم.
 *    - راجعي الوثائق في مجلد Drive اسمه "ORDERGY - Courier Documents".
 *    - افتحي الدالة adminApproveCourierRun، غيّري 01XXXXXXXXX لرقم المندوب، واضغطي Run.
 *
 * 3) تحديد حساب استلام شحن الرصيد (يظهر للمناديب في التطبيق):
 *    - افتحي adminSetPaymentDetailsRun، اكتبي عنوان InstaPay ورقم المحفظة، واضغطي Run.
 *
 * 4) شحن رصيد مندوب (إجباري: كل مندوب لازم يشحن رصيده قبل الشغل، وعمولة المنصة 20 ج.م عن كل أوردر بتتخصم من الرصيد):
 *    المندوب بيطلب الشحن من التطبيق ويرفع إثبات التحويل.
 *    - شغّلي adminListPendingTopups لتشوفي الطلبات (أو افتحي شيت Topups).
 *    - لو فيه صورة: افتحي adminTopupProofUrlRun، اكتبي رقم الطلب مكان TOP-XXXXXXXX، Run، وهتلاقي رابط الصورة في الـ log.
 *    - اتأكدي إن التحويل وصلك فعلًا، وبعدها افتحي adminCreditTopupRun، اكتبي رقم الطلب مكان TOP-XXXXXXXX، واضغطي Run.
 *      (لو المبلغ المحوّل مختلف عن المطلوب، اكتبي المبلغ الصحيح كمعامل تاني بعد رقم الطلب.)
 *    - لو الطلب مرفوض: adminRejectTopupRun مع رقم الطلب وسبب الرفض.
 *    رصيد غير كافٍ = المندوب ما يقدرش يقبل رحلة. استثناء: المندوب اللي أكمل 50 رحلة (فيها أوردر مسلّم على الأقل) ليه سماح 10 أوردرات
 *    (200 ج.م عمولة): يقدر يشتغل لحد ما رصيده يوصل -200، وبعدها لازم يشحن. adminListCourierBalances بتعرض الأرصدة والسماح.
 *    كل حركة بتتسجل في شيت BalanceLedger مع رقم الطلب، والطلب الواحد يتشحن مرة واحدة بس.
 *
 * 15) تسوية التاجر (الفلوس بتتحوّل من المندوب للتاجر مباشرة، مقدم قبل الاستلام أو وقت تسليم العميل):
 *    المندوب بيحصّل من العميل البضاعة + 100 شحن، وبيحوّل البضاعة للتاجر ويرفع إثبات التحويل. القفل بيتفتح برفع الإثبات، مش بتأكيد التاجر.
 *    التاجر بيأكد من التطبيق أو يعترض خلال 24 ساعة من رفع الإثبات (الرحلة الجاية للمندوب بتفضل شغالة، والإدارة بتقرر).
 *    لو التاجر ما أكدش بعد 24 ساعة المندوب بيفتح اعتراض: adminListDisputesRun لعرضها، adminSettlementProofUrlRun لصورة الإثبات،
 *    وبعدين adminResolveDisputeRun (رقم الأوردر، confirm لقبول التحويل، أو reject لرفض الإثبات ويطلب من المندوب إثبات صحيح). إثبات مزيف = غرامة أو حظر بقرارك.
 * 17) المرتجع (رفض العميل عند الباب بس): المندوب بيصوّر الطرد عند الاستلام (إجباري) وبيسجل سبب الرفض، والطرد بيفضل معاه لحد ما التاجر يأكد استلامه.
 *    المرتجع بيتكلف على التاجر 100 شحن + 75 مرتجع، يدفعهم للمندوب مباشرة. المندوب ليه 80 + 50، والمنصة 20 + 10 (العمولة 20 بتتخصم والـ 10 بتتخصم من رصيده).
 *    لو معاه مرتجع بنعرض له بس الرحلات اللي في طريق رجوعه (موقعه الحالي ناحية التاجر). التاجر عنده 24 ساعة من تأكيد الاستلام لمطالبة تلف بصور:
 *    adminListClaimsRun ثم adminClaimPhotoUrlsRun (صورة الاستلام وصور التلف) ثم adminResolveClaimRun (courier بالمبلغ لخصمه من رصيد المندوب، أو reject).
 * 18) عرض الإطلاق: أول 5 أوردرات لكل مندوب من غير عمولة. الرقم القومي (14 رقم) إجباري للمناديب، حساب واحد لكل رقم، والكامل بيظهر للأدمن بس (adminShowNationalIDRun).
 *    كود الإحالة متاح للتاجر والمندوب (1 ج.م لكل أوردر اتسوّى، مدى الحياة)، وبيتمنع لو نفس الموبايل أو الرقم القومي أو الكود بتاعه.
 * 19) إثبات الوصول بالـ GPS: التاجر بيحدد موقع العميل على الخريطة وهو بيسجل الأوردر (إجباري، داخل مصر). المندوب ما يقدرش يضغط "وصلت" ولا يسلّم ولا يسجل رفض
 *    غير لو موقعه الحي في حدود APP.DOOR_RADIUS_M (150 متر) من النقطة، ودقة الـ GPS أقل من APP.DOOR_MAX_ACCURACY_M (100 متر). الفحص على السيرفر.
 *    "وصلت" بتبدأ عداد انتظار (من غير رسوم) ووقت الانتظار بيتخزن على الأوردر (DoorArrivedAt, DoorWaitSeconds) ويظهر للتاجر والمندوب.
 *    الأوردرات القديمة من غير موقع عميل مش ممكن تأكيد وصولها بالـ GPS.
 * 16) قائمة الانتظار: التسجيل من خارج القاهرة والجيزة والمدن الجديدة بيتسجل في شيت Waitlist بدل ما يعمل حساب (adminListWaitlistRun).
 *
 * 5) المسابقة اليومية: الفائز بيتسجل تلقائيًا في شيت DailyBonuses بحالة PendingApproval
 *    بعد انتهاء اليوم. ادفعي له بنفسك ثم افتحي adminApproveBonusRun، اكتبي تاريخ اليوم (مثل 2026-11-22) وRun.
 *
 * 6) تنبيه التجار قليلي التقييم: adminFlaggedMerchants (تقييم أقل من 3.5 بعد 10 تقييمات).
 *
 * 13) الإحالات (إيراد المُحيل 1 ج.م عن كل أوردر اتسوّى للتاجر اللي جابه، مدى الحياة): adminReferralSummary بتعرض المستحق لكل مُحيل
 *     (الموبايل والكود والمبلغ)، وadminPayReferralsRun لتسجيل الدفع بعد ما تحوّلي له بنفسك (موبايل المُحيل + رقم العملية). الفلوس بتتسجل فقط بعد تسوية الأوردر، ومفيش دفع مقدم. القيمة في APP.REFERRAL_PER_ORDER.
 *
 * 14) لوحة الأدمن على الويب (تبعت رابط التتبع للعميل وتشوفي الأوردرات اللي محتاجة تدخل): افتحي رابط الويب آب + ?page=admin .
 *     الدخول بإيميل حساب أوردرجي وكلمة مروره، مش بكلمة مرور جوجل. لازم تحوّلي الحساب لأدمن مرة واحدة: سجّلي حساب (شخصي) برقمك، وبعدين شغّلي adminPromoteToAdminRun (اكتبي موبايلك)
 *     من المحرر. ما فيش طريقة تانية لعمل حساب أدمن (التسجيل من التطبيق مش بيسمح بيه).
 *
 * 7) الغرامات (تأخير تجهيز 10 دقايق، أو إلغاء بعد قبول المندوب): adminListFines لعرضها،
 *    وadminReverseFineRun لإلغاء غرامة بعد المراجعة (اكتبي رقم الغرامة FIN-... وسبب الإلغاء). الغرامات بتتسجل وبتظهر للتاجر
 *    لكن مفيش تحصيل تلقائي لها: التحصيل بقرارك.
 * 8) الشكاوى وقرار الإدارة: adminListComplaints لعرض المفتوحة، وadminResolveComplaintRun لتسجيل القرار
 *    (CourierAtFault أو MerchantAtFault أو Other) مع رد يظهر للتاجر ومبلغ التكلفة. التسجيل لا يخصم أي فلوس.
 *    لو القرار على المندوب وعايزة تخصمي منه: adminChargeCourierForComplaintRun (رقم الشكوى + موبايل المندوب)، بتخصم مرة واحدة.
 * 9) تحقق من وصول المندوب لمكان الاستلام: adminListArrivals (وقت وإحداثيات كل وصول).
 * 10) الأوردرات المحجوزة: adminScheduledCounts بتطبع عدد الأوردرات المحجوزة لكل يوم قادم مقسمة بالساعة.
 *     وفي شيت Orders عمودي ScheduledDate وScheduledTime تقدري تفلتري عليهم.
 * 11) كود التسليم: لو المندوب اتقفل عليه الكود بعد 5 محاولات غلط، أو العميل مش قادر يدّيه الكود، اتأكدي من الطرفين وبعدين
 *     شغّلي adminResetDeliveryCodeRun (رقم الأوردر، وكود جديد اختياري من 4 أرقام).
 * 12) صفحة تتبع العميل (بدون تسجيل دخول) بتفتح من رابط الويب آب + ?t=<الكود الطويل>. الملف Track.html لازم يتضاف في Apps Script
 *     مع باقي الملفات. لازم تعملي Deploy جديد (New version) بعد كل تعديل علشان الرابط العام يشتغل.
 *
 * ملاحظة أمان: أي دالة في هذا الملف اسمها ما ينتهيش بـ _ ويظهر اسمها في الواجهات
 * بيقدر أي زائر يناديها من المتصفح. لذلك كل دوال الداخل (الجداول والكلمات السرية والجلسات)
 * اسمها بينتهي بـ _ وبالتالي مقفولة عن المتصفح. لا تشيلي الـ _ من أي اسم.
 *
 * Authentication:
 * - Phone + password
 * - Email OTP verification (sent through Gmail, GmailApp)
 * - Courier admin approval
 * - Password reset
 *
 * Money model (constitution, updated):
 * - Delivery fee: fixed 100 EGP per order, never mixed with goods value.
 * - Courier gets 80, platform commission 20 (held from the courier's prepaid balance at acceptance).
 * - Orders.TotalAmount = goods value only (cash collected from the customer).
 * - Trips: 3 to 6 orders, max 6 active orders per courier.
 *
 * IMPORTANT:
 * Run setup() once, then deploy as Web App (Execute as: Me).
 * Authorize Gmail, Drive and Spreadsheet access before the first registration.
 */

const APP = {
  SHEETS: {
    USERS: "Users",
    ORDERS: "Orders",
    TRIPS: "Trips",
    TRIP_ORDERS: "TripOrders",
    COMPLAINTS: "Complaints",
    BONUS: "DailyBonuses",
    LEDGER: "BalanceLedger",
    RATINGS: "Ratings",
    TOPUPS: "Topups",
    FINES: "Fines",
    REFERRALS: "Referrals",
    WAITLIST: "Waitlist"
  },
  VETERAN_TRIPS: 50,
  VETERAN_CREDIT_ORDERS: 10, DEBT_233: { REPAY_HOURS: 48 },
  DISPUTE_HOURS: 24,
  LAUNCH_FREE_ORDERS: 5,
  // Roles that must give a 14-digit Egyptian national ID at registration. To require it from couriers too, add "courier" here.
  ID_REQUIRED_ROLES: ["courier"],
  RETURN_FEE: 75,
  RETURN_COURIER_SHARE: 60,
  RETURN_PLATFORM_SHARE: 15,
  CLAIM_HOURS: 24,
  RETURN_LEG_DETOUR: 1.3,
  RETURN_LEG_SLACK_KM: 2,
  TRIP_WAIT_HOURS: 4,
  REFERRAL_PER_ORDER: 1,

  SHIPPING_FEE: 100,
  PLATFORM_FEE: 20,
  VIP_FEE: 200,
  VIP_COURIER: 160,
  VIP_PLATFORM: 40,
  COURIER_PROFIT: 80,
  // Weight pricing (approved Nov 26): up to 3 kg = 100; each extra whole kg +20 (15 courier, 5 platform); max 20 kg.
  WEIGHT_BASE_KG: 3, WEIGHT_MAX_KG: 20, WEIGHT_EXTRA_FEE: 20, WEIGHT_EXTRA_COURIER: 15, WEIGHT_EXTRA_PLATFORM: 5,
  TRIP_MIN_ORDERS: 3,
  // Orders per trip by vehicle (returns are extra and not counted). TRIP_MAX_ORDERS is the highest of them.
  TRIP_MAX_BY_VEHICLE: {car: 10, truck: 10, tricycle: 10, motorcycle: 10, bicycle: 5, walk: 3},
  TRIP_MAX_ORDERS: 10,
  MAX_ACTIVE_ORDERS: 10,
  LEVELS: [
    // by delivered orders only, ratings have no part in it (Esraa, Dec 29)
    {name: "جديد", min: 0, cap: 1000},
    {name: "منتظم", min: 20, cap: 3000},
    {name: "مميز", min: 100, cap: 7000},
    {name: "محترف", min: 200, cap: 15000}
  ],
  RATING: {MIN_COUNT: 10, MIN_AVG: 4, WINDOW: 50},
  TOPUP: {MIN: 20, MAX: 20000, MAX_PENDING: 3},
  FINE: {MERCHANT_WAIT: 20, MERCHANT_WAIT_COURIER_SHARE: 15, MERCHANT_CANCEL: 20, MERCHANT_CANCEL_COURIER_SHARE: 15, COURIER_CANCEL: 20, MERCHANT_BLOCK_AT: 40, UNPAID_CAP: 40, CAP_MODE: "TRIM"},
  WAIT: {CALL_MINUTES: 7, LEAVE_MINUTES: 10},
  SETTLEMENT_LATE_AFTER_MINUTES: 60,
  LOCATION_TTL_SECONDS: 21600,
  DOOR_RADIUS_M: 150,
  DOOR_MAX_ACCURACY_M: 100,
  NOTIF_HISTORY_HOURS: 48,
  NOTIF_MAX_PER_SYNC: 25,
  FAILED_DELIVERY_MIN_WAIT_MIN: 10,
  BONUS_MIN_ORDERS: 15,
  DAILY_BONUS: 100,
  TIMEZONE: "Africa/Cairo",

  AUTH: {
    OTP_EXPIRY_MINUTES: 5,
    OTP_MAX_ATTEMPTS: 5,
    OTP_RESEND_SECONDS: 60,
    PASSWORD_MIN_LENGTH: 8,
    SESSION_HOURS: 720,
    ADMIN_SESSION_HOURS: 8760, // the admin stays in until signing out; the period restarts with every use
    HASH_ITERATIONS: 120000
  }
};

// =====================================================
// HTML
// =====================================================

function doGet(e) {
  // Public: the social links the web site shows. Same values the admin saves for the apps.
  if (e && e.parameter && e.parameter.site === "links") return ogSiteLinksOut_();
  if (e && e.parameter && e.parameter.diag && typeof ogDiag_ === "function") { var dg = ogDiag_(e); if (dg) return dg; }
  if(e&&e.parameter&&e.parameter.part){
    var ogName_=String(e.parameter.part);
    if(!OG_SPLIT_PARTS_[ogName_])return ContentService.createTextOutput('').setMimeType(ContentService.MimeType.JAVASCRIPT);
    var ogBody_='';
    try{ogBody_=HtmlService.createHtmlOutputFromFile(ogName_).getContent();}catch(err){ogBody_='';}
    if(String(e.parameter.raw)==='1')return ContentService.createTextOutput(ogBody_).setMimeType(ContentService.MimeType.TEXT);
    var ogB64_='';try{ogB64_=Utilities.base64Encode(ogBody_,Utilities.Charset.UTF_8);}catch(err2){ogB64_='';}
    return ContentService.createTextOutput('window.__ogPart('+JSON.stringify(ogName_)+','+JSON.stringify(ogB64_)+','+ogBody_.length+');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  if(e&&e.parameter&&e.parameter.preview==='map226')return ui226Preview_();
  if(e&&e.parameter&&e.parameter.preview==='sender-history225')return sn225Preview_();
  if(e&&e.parameter&&e.parameter.preview==='courier-signup')return courierSignupPreview_();
  // Public tracking page for the end customer: ?t=<long random token>. No login.
  if (e && e.parameter && e.parameter.page === "admin") {
    return appHead_(HtmlService.createHtmlOutputFromFile("Admin")
      .setTitle("لوحة الأدمن | ORDERGY")
      .addMetaTag("viewport", "width=device-width, initial-scale=1"));
  }
  if (e && e.parameter && e.parameter.t) {
    const tpl = HtmlService.createTemplateFromFile("Track");
    tpl.token = String(e.parameter.t).replace(/[^0-9a-f]/gi, "").slice(0, 64);
    // First paint: inline the tracking payload for this token so the page can draw the
    // full card before the client fetch returns. Only emitted when the token resolves to
    // its own order inside publicTrackGetStatus (publicTrackFindOrder_); otherwise "null".
    tpl.boot = "null";
    try {
      const b = publicTrackGetStatus({ token: tpl.token });
      if (b && b.success && b.orderID) tpl.boot = JSON.stringify(b).replace(/</g, "\\u003c");
    } catch (err) { tpl.boot = "null"; }
    return appHead_(tpl.evaluate()
      .setTitle("تتبع الأوردر | ORDERGY")
      .addMetaTag("viewport", "width=device-width, initial-scale=1"));
  }
  const idxTpl = HtmlService.createTemplateFromFile("Index");
  idxTpl.magic = (e && e.parameter && /^[0-9a-fA-F]{64}$/.test(String(e.parameter.otp || ""))) ? String(e.parameter.otp).toLowerCase() : "";
  idxTpl.split = ogSplitEnabled_();
  return appHead_(idxTpl
    .evaluate()
    .setTitle("ORDERGY")
    .addMetaTag(
      "viewport",
      "width=device-width, initial-scale=1"
    ));
}

/**
 * Apps Script ignores <link> and <meta> tags written inside the HTML files. Only these calls reach the page:
 * the favicon (setFaviconUrl, a public https image URL saved by setupIcon) and the meta tags Apps Script allows
 * (viewport, mobile-web-app-capable, apple-mobile-web-app-capable). Any other meta name makes Apps Script throw.
 */
function appHead_(out) {
  try { out.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL); } catch (e) {}
  out.addMetaTag("mobile-web-app-capable", "yes");
  out.addMetaTag("apple-mobile-web-app-capable", "yes");
  let icon = "";
  try { icon = PropertiesService.getScriptProperties().getProperty("APP_ICON_URL") || ""; } catch (e) { icon = ""; }
  icon = "https://raw.githubusercontent.com/esoramadan7-commits/ordergy-assets/main/icon.png";
  if (iconUrlShape_(icon)) { try { out.setFaviconUrl(icon); } catch (e) { /* a rejected icon must never break the page */ } }
  return out;
}

// =====================================================
// PAYLOAD SPLIT (on)
// When ogSplitEnabled_() returns true, doGet ships only the shell: the role's markup,
// CSS and JS are fetched after first paint through ogPartText_ and injected by
// #ogSplitLoader in Index.html. Returning false keeps today's single-document behaviour
// (every part is inlined again by Index.html, so rollback is one flag + a deploy).
// =====================================================
function ogSplitEnabled_() {
  return true;
}

var OG_SPLIT_PARTS_ = {
  Assets: 1,
  Merchant: 1,
  Courier: 1, CourierCss: 1, CourierJs: 1,
  Register: 1, TrackAnim: 1,
  I18nEn: 1
};

function ogPartText_(name) {
  var key = String(name || '');
  if (!OG_SPLIT_PARTS_[key]) return '';
  try { return HtmlService.createHtmlOutputFromFile(key).getContent(); } catch (e) { return ''; }
}
// Public wrapper: names ending in _ are private to the script and are not callable
// through google.script.run, so the client loader calls this one.
function ogSplitPart(name) { return ogPartText_(name); }

// Split loader v2 transport.
// ogSplitPart2 returns the part plus its real length so the client can prove the
// payload arrived whole (a truncated part would otherwise fail silently).
function ogSplitPart2(name) {
  var t = ogPartText_(name);
  return { name: String(name || ''), len: t.length, text: t };
}
// Merged transport: several split parts in one server call, so opening a role
// screen costs one part request instead of one per part (merchant: Assets + Merchant).
// Each part keeps its own length so the client can still prove it arrived whole and
// fall back to ogSplitPart2 for any part that comes back short.
function ogSplitParts2(names) {
  var out = { parts: [], missing: [] };
  var list = names && names.length ? names : [];
  if (list.length > 8) list = list.slice(0, 8);
  var budget = 2500000;
  for (var i = 0; i < list.length; i++) {
    var key = String(list[i] || '');
    if (!OG_SPLIT_PARTS_[key]) { out.missing.push(key); continue; }
    var t = ogPartText_(key);
    // keep the merged response no larger than the biggest part we already ship alone
    if (out.parts.length && budget - t.length < 0) { out.missing.push(key); continue; }
    budget -= t.length;
    out.parts.push({ name: key, len: t.length, text: t });
  }
  return out;
}

// Fallback for very large parts: the client walks the part in 350k-char slices.
function ogSplitPartChunk(name, start, size) {
  var t = ogPartText_(name);
  var s = Math.max(0, Number(start) || 0);
  var n = Math.max(1, Math.min(900000, Number(size) || 350000));
  return { name: String(name || ''), start: s, total: t.length, text: t.substring(s, s + n) };
}

function include(filename) {
  return HtmlService
    .createHtmlOutputFromFile(filename)
    .getContent();
}

// =====================================================
// DATABASE SETUP
// =====================================================

// Narrow, idempotent migration for the settlement-consent columns. Touches ONLY the Users sheet header row.
// It never creates sheets, never writes or deletes data rows, never touches any other sheet or the Script Properties.
// previewConsentColumnsUsers() reports what would change and writes nothing; migrateConsentColumnsUsers() adds
// only the columns that are missing (a second run changes nothing). Both run from the editor by the owner only.
const CONSENT_USER_COLUMNS_ = ["SettlementAgreedAt", "SettlementTermsVersion"];

function consentColumnsReady_() {
  try {
    requireColumns_(APP.SHEETS.USERS, CONSENT_USER_COLUMNS_);
  } catch (e) {
    throw new Error("التسجيل متوقف مؤقتًا: قاعدة البيانات محتاجة تحديث أعمدة الموافقة. بلّغي الإدارة.");
  }
}

function consentColumnsState_() {
  adminGuard_();
  // Same spreadsheet the app itself reads and writes (the configured SPREADSHEET_ID), never just the open one.
  const ss = getDB_();
  const sheet = ss.getSheetByName(APP.SHEETS.USERS);
  if (!sheet) throw new Error("شيت Users غير موجود. لم يتم تغيير أي شيء.");
  const lastCol = sheet.getLastColumn();
  if (lastCol < 1) throw new Error("شيت Users فاضي. لم يتم تغيير أي شيء.");
  const existing = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  return {ss: ss, sheet: sheet, lastCol: lastCol, missing: CONSENT_USER_COLUMNS_.filter(c => !existing.includes(c))};
}

function previewConsentColumnsUsers() {
  adminGuard_();
  const st = consentColumnsState_();
  Logger.log("Spreadsheet: " + st.ss.getName() + ". Users sheet: missing columns that the migration would add: " + (st.missing.length ? st.missing.join(", ") : "none") + ". Nothing was written.");
}

function migrateConsentColumnsUsers() {
  adminGuard_();
  const st = consentColumnsState_();
  if (!st.missing.length) {
    Logger.log("Users sheet already has both consent columns. Nothing changed.");
    return;
  }
  const range = st.sheet.getRange(1, st.lastCol + 1, 1, st.missing.length);
  range.setValues([st.missing]);
  range.setBackground("#000000").setFontColor("#FFFFFF").setFontWeight("bold");
  Logger.log("Spreadsheet: " + st.ss.getName() + ". Added Users columns: " + st.missing.join(", ") + ". No data rows or other sheets were changed.");
}

/**
 * Owner-only, narrow: adds ONLY the "ShippingPayer" header to the end of Orders row 1 if missing. No data rows,
 * no other sheet. previewShippingPayerColumnOrders() writes nothing.
 */
function shippingPayerColumnState_() {
  adminGuard_();
  const sheet = getDB_().getSheetByName(APP.SHEETS.ORDERS);
  if (!sheet) throw new Error("شيت Orders غير موجود. لم يتم تغيير أي شيء.");
  const lastCol = sheet.getLastColumn();
  const existing = lastCol < 1 ? [] : sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  return {sheet: sheet, lastCol: lastCol, missing: existing.indexOf("ShippingPayer") < 0};
}

function previewShippingPayerColumnOrders() {
  adminGuard_();
  const st = shippingPayerColumnState_();
  Logger.log("Orders sheet: ShippingPayer column " + (st.missing ? "is missing and the migration would add it" : "already exists") + ". Nothing was written.");
}

function migrateShippingPayerColumnOrders() {
  adminGuard_();
  const st = shippingPayerColumnState_();
  if (!st.missing) { Logger.log("Orders already has ShippingPayer. Nothing changed."); return; }
  const range = st.sheet.getRange(1, st.lastCol + 1, 1, 1);
  range.setValues([["ShippingPayer"]]);
  range.setBackground("#000000").setFontColor("#FFFFFF").setFontWeight("bold");
  Logger.log("Added Orders column ShippingPayer. No data rows or other sheets were changed.");
}

/**
 * Owner-only, narrow: adds ONLY the missing "SenderPhone" and "ClientRequestID" headers to the end of Orders row 1.
 * SenderPhone is the sender phone snapshot saved with every new order (so later profile changes never rewrite an
 * order's contact). ClientRequestID is the durable duplicate-submit guard. No data rows, no other sheet.
 * previewOrderSnapshotColumnsOrders() writes nothing. Run before deploying the code that needs them.
 */
const ORDER_SNAPSHOT_COLUMNS_ = ["SenderPhone", "ClientRequestID", "OrderMode", "GoodsPayer", "GoodsPrepaidAt"];
function orderSnapshotColumnState_() {
  adminGuard_();
  const sheet = getDB_().getSheetByName(APP.SHEETS.ORDERS);
  if (!sheet) throw new Error("شيت Orders غير موجود. لم يتم تغيير أي شيء.");
  const lastCol = sheet.getLastColumn();
  const existing = lastCol < 1 ? [] : sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  return {sheet: sheet, lastCol: lastCol, missing: ORDER_SNAPSHOT_COLUMNS_.filter(c => existing.indexOf(c) < 0)};
}

function previewOrderSnapshotColumnsOrders() {
  adminGuard_();
  const st = orderSnapshotColumnState_();
  Logger.log(st.missing.length ? "Orders is missing: " + st.missing.join(", ") + ". The migration would add only these headers. Nothing was written." : "Orders already has both columns. Nothing was written.");
}

function migrateOrderSnapshotColumnsOrders() {
  adminGuard_();
  const st = orderSnapshotColumnState_();
  if (!st.missing.length) { Logger.log("Orders already has both columns. Nothing changed."); return; }
  const range = st.sheet.getRange(1, st.lastCol + 1, 1, st.missing.length);
  range.setValues([st.missing]);
  range.setBackground("#000000").setFontColor("#FFFFFF").setFontWeight("bold");
  Logger.log("Added Orders columns: " + st.missing.join(", ") + ". No data rows or other sheets were changed.");
}

/**
 * New Users columns (courier selfie video reference, merchant business type). Existing sheets get ONLY missing headers appended; run the preview first.
 * previewUsersProfileColumns() writes nothing. Run it, then migrateUsersProfileColumns(), before deploying the code that needs them.
 */
const USERS_PROFILE_COLUMNS_ = ["SelfieVideoURL", "BusinessType"];
function usersProfileColumnState_() {
  adminGuard_();
  const sheet = getDB_().getSheetByName(APP.SHEETS.USERS);
  if (!sheet) throw new Error("شيت Users غير موجود. لم يتم تغيير أي شيء.");
  const lastCol = sheet.getLastColumn();
  const existing = lastCol < 1 ? [] : sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  return {sheet: sheet, lastCol: lastCol, missing: USERS_PROFILE_COLUMNS_.filter(c => existing.indexOf(c) < 0)};
}
function previewUsersProfileColumns() {
  adminGuard_();
  const st = usersProfileColumnState_();
  Logger.log(st.missing.length ? "Users is missing: " + st.missing.join(", ") + ". The migration would add only these headers. Nothing was written." : "Users already has these columns. Nothing to add.");
}
function migrateUsersProfileColumns() {
  adminGuard_();
  const st = usersProfileColumnState_();
  if (!st.missing.length) { Logger.log("Users already has these columns. Nothing changed."); return; }
  const range = st.sheet.getRange(1, st.lastCol + 1, 1, st.missing.length);
  range.setValues([st.missing]);
  range.setBackground("#000000").setFontColor("#FFFFFF").setFontWeight("bold");
  Logger.log("Added Users columns: " + st.missing.join(", ") + ". No data rows or other sheets were changed.");
}

// Private Drive folder helper shared by the courier video and the profile photos. The files stay PRIVATE (never shared by link).
function privateFolder_(propName, folderName) {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty(propName);
  let folder = null;
  if (id) { try { folder = DriveApp.getFolderById(id); } catch (e) { folder = null; } }
  if (!folder) { folder = DriveApp.createFolder(folderName); props.setProperty(propName, folder.getId()); }
  return folder;
}

// Courier selfie video recorded in the app. Kept as a reference (not deleted after the decision). Only the account that owns the
// script can open it from Drive; nothing here returns a link or the file to couriers, merchants or customers.
const VIDEO_MAX_BYTES_ = 8 * 1024 * 1024;
function courierVideoParse_(fileData) {
  if (!fileData || !fileData.data) throw new Error("فيديو السيلفي بالكاميرا مطلوب.");
  const m = String(fileData.data).match(/^data:video\/(webm|mp4)(?:;codecs=[^;,]*)?;base64,([A-Za-z0-9+\/=]+)$/);
  if (!m) throw new Error("صيغة الفيديو غير مدعومة. يلزم التسجيل بالكاميرا داخل التطبيق.");
  const bytes = Utilities.base64Decode(m[2]);
  if (bytes.length < 10000) throw new Error("فيديو السيلفي قصير جدًا. يلزم إعادة التسجيل.");
  if (bytes.length > VIDEO_MAX_BYTES_) throw new Error("حجم فيديو السيلفي أكبر من الحد المسموح. يلزم إعادة التسجيل.");
  return {type: m[1], bytes: bytes};
}
// Checks every courier file BEFORE anything is written to Drive or properties, so an invalid file never leaves partial uploads.
function courierMediaPrevalidate_(data) {
  ["photo", "idFront", "idBack"].forEach(function (k) {
    const f = data[k];
    if (!f || !f.data || !f.name) throw new Error("ملفات المندوب المطلوبة غير مكتملة.");
    const mm = String(f.data).match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+\/=]+)$/);
    if (!mm) throw new Error("صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WEBP.");
    if (Utilities.base64Decode(mm[2]).length > 4 * 1024 * 1024) throw new Error("حجم الصورة أكبر من 4 ميجابايت.");
  });
  courierVideoParse_(data.video);
}
// A pending registration of the same phone keeps its saved files. A retry after a failed verification email reuses them instead of saving the dossier again.
// Pending courier dossier guard. Reuse saved files only for the identical registration (same phone, email, national ID,
// name and the same four uploads). A DIFFERENT request for the same phone never overwrites, trashes or relabels the
// existing dossier while it is fresh: it is rejected. After the hold window the old record is superseded, but its file
// references are kept in an archive property (nothing is deleted).
function courierPendingGuard_(phone, key) {
  const props = PropertiesService.getScriptProperties();
  const raw = props.getProperty(authPendingKey_(phone));
  if (!raw) return null;
  let pending;
  try { pending = JSON.parse(raw); } catch (e) { return null; }
  const d = pending && pending.role === "courier" && pending.docs;
  if (!d || !d.photo || !d.idFront || !d.idBack || !d.video) return null;
  if (key && pending.mediaKey === key) {
    try {
      [d.photo, d.idFront, d.idBack, d.video].forEach(function (id) { if (DriveApp.getFileById(String(id)).isTrashed()) throw new Error("trashed"); });
    } catch (e) { return null; }
    return {photo: d.photo, idFront: d.idFront, idBack: d.idBack, video: d.video};
  }
  const created = Date.parse(pending.createdAt) || 0;
  const holdMs = (APP.AUTH.OTP_EXPIRY_MINUTES + 5) * 60000;
  if (!created || Date.now() - created < holdMs) throw new Error("يوجد تسجيل سابق لهذا الرقم قيد التحقق. أكمل التحقق أو أعد المحاولة بعد " + (APP.AUTH.OTP_EXPIRY_MINUTES + 5) + " دقائق.");
  // One property per superseded dossier, never truncated or rewritten: the retained file references stay recoverable.
  props.setProperty("ARCHIVED_COURIER_DOCS_" + String(phone) + "_" + Date.now(), JSON.stringify({phone: String(phone), docs: d, email: pending.email || "", supersededAt: new Date().toISOString()}));
  return null;
}
// Writes each saved file id to a recovery journal property the moment the file exists, so an interrupted upload
// sequence never leaves files without a reference. If the journal itself cannot be written, the file just created in
// this attempt (which nothing references) is trashed and the attempt fails.
function courierJournaled_(journalKey, kind, save) {
  const props = PropertiesService.getScriptProperties();
  const id = save();
  try {
    let j = [];
    try { j = JSON.parse(props.getProperty(journalKey) || "[]"); } catch (e) { j = []; }
    j.push({kind: kind, id: id, at: new Date().toISOString()});
    props.setProperty(journalKey, JSON.stringify(j));
  } catch (e) {
    try { DriveApp.getFileById(String(id)).setTrashed(true); } catch (e2) {}
    throw new Error("تعذر حفظ مرجع الملف. لم يتم إكمال التسجيل.");
  }
  return id;
}
function courierSaveVideo_(fileData, userPhone) {
  const v = courierVideoParse_(fileData);
  const folder = privateFolder_("COURIER_DOCS_FOLDER_ID", "ORDERGY - Courier Documents");
  const blob = Utilities.newBlob(v.bytes, "video/" + v.type, String(userPhone) + "_selfie-video_" + Date.now() + "." + v.type);
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  return file.getId();
}

// Optional profile photo for merchant and personal accounts, picked from the gallery (the app shrinks it first).
// Visible to signed-in app users through profileGetPhoto; the Drive file itself stays private.
const PHOTO_MAX_BYTES_ = 400 * 1024;
function profileSetPhoto(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "");
  if (user.Role !== "merchant" && user.Role !== "personal" && user.Role !== "courier") throw new Error("غير مسموح.");
  const m = String(data.photo || "").match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+\/=]+)$/);
  if (!m) throw new Error("صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WEBP.");
  const bytes = Utilities.base64Decode(m[2]);
  if (bytes.length < 200 || bytes.length > PHOTO_MAX_BYTES_) throw new Error("حجم الصورة غير مناسب.");
  const folder = privateFolder_("PROFILE_PHOTOS_FOLDER_ID", "ORDERGY - Profile Photos");
  const ext = m[1] === "jpeg" ? "jpg" : m[1];
  const file = folder.createFile(Utilities.newBlob(bytes, "image/" + m[1], String(user.UserID) + "_" + Date.now() + "." + ext));
  file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  const old = String(user.PhotoURL || "");
  authUpdateUser_(user.UserID, {PhotoURL: file.getId(), UpdatedAt: authNow_()});
  if (old) { try { DriveApp.getFileById(old).setTrashed(true); } catch (e) { /* old photo already gone */ } }
  return {success: true};
}
function profileGetPhoto(data) {
  data = data || {};
  const sessUser_ = authRequireSession_(data.token, "");
  const target = authFindUserByID_(String(data.userID || ""));
  if (!target || (target.Role !== "merchant" && target.Role !== "personal" && !(target.Role === "courier" && String(sessUser_.UserID) === String(target.UserID))) || target.AccountStatus !== "Active" || !target.PhotoURL) return {success: true, photo: ""};
  try {
    const blob = DriveApp.getFileById(String(target.PhotoURL)).getBlob();
    const type = blob.getContentType();
    if (!/^image\/(jpeg|png|webp)$/.test(type)) return {success: true, photo: ""};
    return {success: true, photo: "data:" + type + ";base64," + Utilities.base64Encode(blob.getBytes())};
  } catch (e) { return {success: true, photo: ""}; }
}

// Merchant business type: information only ("online" or "physical"). It changes no order rule. Merchants only; personal accounts have none.
function profileSetBusinessType(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  if (user.Role !== "merchant") throw new Error("هذا الحقل للتاجر فقط.");
  const v = String(data.businessType || "");
  if (v !== "online" && v !== "physical" && v !== "") throw new Error("قيمة غير صحيحة.");
  requireColumns_(APP.SHEETS.USERS, ["BusinessType"]);
  authUpdateUser_(user.UserID, {BusinessType: v, UpdatedAt: authNow_()});
  return {success: true};
}
function profileGetInfo(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  return {success: true, businessType: user.Role === "merchant" ? String(user.BusinessType || "") : "", storeLink: user.Role === "merchant" ? String(user.StoreLink || "") : ""};
}
// Store Facebook/Instagram link (offline merchants). Optional. Appends a StoreLink header to Users if missing (append only, nothing else touched).
function profileSetStoreLink(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  if (user.Role !== "merchant") throw new Error("هذا الحقل للتاجر فقط.");
  let v = String(data.storeLink || "").trim();
  if (v.length > 250) throw new Error("الرابط طويل جداً.");
  if (v) {
    if (!/^https?:\/\//i.test(v)) v = "https://" + v;
    if (!/^https?:\/\/([a-z0-9-]+\.)*(facebook\.com|fb\.com|fb\.me|instagram\.com|instagr\.am)(\/[^\s]*)?$/i.test(v) || /^https?:\/\/([a-z0-9-]+\.)*(facebook\.com|fb\.com|fb\.me|instagram\.com|instagr\.am)\/?$/i.test(v)) throw new Error("اكتب رابط صفحة فيسبوك أو انستجرام صحيح للمتجر.");
  }
  const sheet = getDB_().getSheetByName(APP.SHEETS.USERS);
  const lc = sheet.getLastColumn();
  const headers = sheet.getRange(1, 1, 1, lc).getValues()[0].map(String);
  if (headers.indexOf("StoreLink") < 0) sheet.getRange(1, lc + 1).setValue("StoreLink");
  authUpdateUser_(user.UserID, {StoreLink: v, UpdatedAt: authNow_()});
  return {success: true, storeLink: v};
}

// Photo of the merchant/personal sender, for the courier who currently holds that order (Assigned or PickedUp). No user id is returned or accepted.
function courierGetOrderSenderPhoto(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const order = getOrder_(String(data.orderID || ""));
  if (!order || String(order.CourierID) !== String(user.UserID) || !["Assigned", "PickedUp"].includes(String(order.Status))) return {success: true, photo: ""};
  const target = authFindUserByID_(String(order.MerchantID));
  if (!target || (target.Role !== "merchant" && target.Role !== "personal") || target.AccountStatus !== "Active" || !target.PhotoURL) return {success: true, photo: ""};
  try {
    const blob = DriveApp.getFileById(String(target.PhotoURL)).getBlob();
    const type = blob.getContentType();
    if (!/^image\/(jpeg|png|webp)$/.test(type)) return {success: true, photo: ""};
    return {success: true, photo: "data:" + type + ";base64," + Utilities.base64Encode(blob.getBytes())};
  } catch (e) { return {success: true, photo: ""}; }
}

function setup() {
  adminGuard_();
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  if (!ss) {
    throw new Error(
      "افتح Apps Script من داخل Google Sheets."
    );
  }

  const definitions = {
    Users: [
      "UserID",
      "Name",
      "Email",
      "Phone",
      "Role",
      "StoreName",
      "PickupAddress",
      "PickupMapURL",
      "PhotoURL",
      "Available",
      "Verified",
      "CreatedAt",

      "PasswordHash",
      "PasswordSalt",
      "HashIterations",
      "AccountStatus",
      "SettlementPreference",
      "SettlementAgreedAt",
      "SettlementTermsVersion",
      "PayoutMethod",
      "PayoutAccount",
      "PayoutName",
      "IDFrontURL",
      "IDBackURL",
      "ApprovedAt",
      "UpdatedAt",
      "Balance",
      "HeldBalance",
      "ReferralCode",
      "ReferredBy",
      "Governorate",
      "NationalID",
      "IsDemo",
      "SelfieVideoURL",
      "BusinessType",
      "WorkMode",
      "WorkModeAt"
    ],

    Orders: [
      "OrderID",
      "MerchantID",
      "CustomerName",
      "CustomerPhone",
      "PickupAddress",
      "PickupMapURL",
      "DeliveryAddress",
      "TotalAmount",
      "Status",
      "CourierID",
      "TripID",
      "CreatedAt",
      "DeliveredAt",
      "MerchantSettlementConfirmed",
      "MerchantReturnConfirmed",
      "DeliveryFee",
      "CourierEarning",
      "PlatformFee",
      "AssignedAt",
      "PickedUpAt",
      "ReturnedAt",
      "CancelledAt",
      "ScheduledDate", "ScheduledTime", "ScheduledFor",
      "TrackToken", "DeliveryCode", "CodeAttempts", "LinkSentAt", "LinkSentBy",
      "ReturnConfirmedAt",
      "ReturnID", "ReturnOTP", "ReturnOTPAttempts", "ReturnOTPCreatedAt", "ReturnHandedOverAt", "ReturnHandedOverBy",
      "CommissionHeld",
      "CommissionStatus",
      "SettlementMethod",
      "SettlementStatus",
      "SettlementProofRef",
      "SettlementProofFileID",
      "SettlementSubmittedAt",
      "SettlementConfirmedAt",
      "MerchantRated",
      "CourierRated",
      "SettlementTiming",
      "DisputeOpenedAt",
      "DisputeNote",
      "DisputeDecisionNote",
      "DisputeBy",
      "CommissionFree",
      "CommissionAccruedAt",
      "ReturnReason",
      "ReturnFee",
      "ReturnCourierShare",
      "ReturnPlatformShare",
      "ReturnFeeLedgerID",
      "PickupPhotoFileID",
      "PickupPhotoAt",
      "PickupArrivedAt", "PickupArrivedLat", "PickupArrivedLng", "PickupLeftAt",
      "DeliveryLat",
      "DeliveryLng",
      "DoorLat",
      "DoorLng",
      "DoorDistanceM",
      "DoorProofAt",
      "DoorArrivedAt",
      "DoorWaitSeconds",
      "ClaimStatus",
      "ClaimNote",
      "ClaimAmount",
      "ClaimOpenedAt",
      "ClaimFileIDs",
      "ClaimDecisionNote",
      "ClaimChargeLedgerID",
      "ShippingPayer",
      "SenderPhone",
      "ClientRequestID",
      "OrderMode",
      "GoodsPayer",
      "GoodsPrepaidAt",
      "Inspect",
      "PartialDelivery",
      "PiecesJSON",
      "IsDemo"
    ],

    Trips: [
      "TripID",
      "CourierID",
      "Status",
      "CreatedAt",
      "AcceptedAt",
      "CompletedAt",
      "TripName",
      "ArrivedAt",
      "ArrivedLat",
      "ArrivedLng",
      "LeftAt", "RoutePlan", "RoutePlanUpdatedAt"
    ],

    TripOrders: [
      "TripID",
      "OrderID"
    ],

    Complaints: [
      "ComplaintID",
      "UserID",
      "Category",
      "Reason",
      "OrderID",
      "RatingID",
      "TargetID",
      "TargetName",
      "Description",
      "Status",
      "AdminReply",
      "CreatedAt",
      "UpdatedAt",
      "Decision",
      "DecisionNote",
      "CostAmount",
      "DecidedAt",
      "ChargeLedgerID"
    ],

    DailyBonuses: [
      "Date",
      "CourierID",
      "DeliveredOrders",
      "BonusAmount",
      "Status",
      "ApprovedAt"
    ],

    BalanceLedger: [
      "LedgerID", "UserID", "Type", "Amount", "BalanceAfter", "HeldAfter",
      "OrderID", "TripID", "Reference", "CreatedAt"
    ],

    Ratings: [
      "RatingID", "OrderID", "RaterID", "RaterRole", "TargetID", "Stars", "CreatedAt"
    ],

    Topups: [
      "TopupID", "CourierID", "Amount", "Method", "ProofRef", "ProofFileID",
      "Status", "CreatedAt", "ReviewedAt", "CreditedAmount", "LedgerID", "ReviewNote"
    ],

    Referrals: [
      "ReferralID", "ReferrerID", "ReferredID", "OrderID", "Amount",
      "Status", "CreatedAt", "PaidAt", "PayoutRef"
    ],

    Waitlist: [
      "WaitlistID", "Name", "Phone", "Role", "Area", "CreatedAt"
    ],

    Fines: [
      "FineID", "UserID", "OrderID", "TripID", "Type", "Amount",
      "Status", "CreatedAt", "ReviewedAt", "ReviewNote"
    ]
  };

  // Columns that must stay plain text so Sheets does not turn phones or
  // transaction numbers into numbers (which drops the leading zero or rounds long numbers).
  const textColumns = {
    Users: ["Phone", "PayoutAccount", "ReferralCode", "ReferredBy", "NationalID"],
    Referrals: ["PayoutRef"],
    Orders: ["CustomerPhone", "SettlementProofRef", "SettlementProofFileID", "PickupPhotoFileID", "ClaimFileIDs", "ScheduledDate", "ScheduledTime", "TrackToken", "DeliveryCode"],
    DailyBonuses: ["Date"],
    BalanceLedger: ["Reference"],
    Topups: ["ProofRef", "ProofFileID"],
    Waitlist: ["Phone"]
  };

  Object.keys(definitions).forEach(name => {
    let sheet = ss.getSheetByName(name);

    if (!sheet) {
      sheet = ss.insertSheet(name);
    }

    const headers = definitions[name];

    if (sheet.getLastRow() === 0) {
      sheet.getRange(
        1, 1, 1, headers.length
      ).setValues([headers]);

      sheet.setFrozenRows(1);

      sheet.getRange(
        1, 1, 1, headers.length
      )
        .setBackground("#000000")
        .setFontColor("#FFFFFF")
        .setFontWeight("bold");

    } else {
      const lastCol = sheet.getLastColumn();

      const existing = sheet.getRange(
        1, 1, 1, lastCol
      ).getValues()[0].map(String);

      const missing = headers.filter(
        header => !existing.includes(header)
      );

      if (missing.length) {
        sheet.getRange(
          1,
          lastCol + 1,
          1,
          missing.length
        ).setValues([missing]);

        sheet.getRange(
          1,
          lastCol + 1,
          1,
          missing.length
        )
          .setBackground("#000000")
          .setFontColor("#FFFFFF")
          .setFontWeight("bold");
      }
    }

    sheet.setFrozenRows(1);

    if (textColumns[name]) {
      const allHeaders = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
      textColumns[name].forEach(col => {
        const idx = allHeaders.indexOf(col);
        if (idx >= 0) {
          sheet.getRange(1, idx + 1, sheet.getMaxRows(), 1).setNumberFormat("@");
        }
      });
    }
  });

  PropertiesService
    .getScriptProperties()
    .setProperty(
      "SPREADSHEET_ID",
      ss.getId()
    );

  return "تم تجهيز قاعدة البيانات بنجاح";
}

function getDB_() {
  // One Script Property read per request, not one per table read (8 to 12 of them in most calls).
  if (getDB_.memo && getDB_.memoId) return getDB_.memo;
  // Kept in the cache as well: it never changes, and each read counts towards Google's daily limit.
  let id = null, ch = null;
  try { ch = CacheService.getScriptCache(); id = ch.get("OG_DB_ID"); } catch (e) {}
  if (!id) {
    id = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
    if (id && ch) { try { ch.put("OG_DB_ID", id, 3600); } catch (e) {} }
  }

  if (!id) {
    throw new Error(
      "قاعدة البيانات غير مربوطة بالمشروع. بلّغ الإدارة."
    );
  }

  // Reuse the spreadsheet handle inside one execution (it was re-opened on every table read). Cell data is still read live.
  // Wrapped (CacheDB.js): every write through it marks that sheet's cached copy out of date.
  if (!getDB_.memo || getDB_.memoId !== id) {
    getDB_.memoRaw = SpreadsheetApp.openById(id);
    getDB_.memo = (typeof dbcWrapSS_ === "function") ? dbcWrapSS_(getDB_.memoRaw) : getDB_.memoRaw;
    getDB_.memoId = id;
  }
  return getDB_.memo;
}

var ogReadScope211_=null;
function readTable_(sheetName) {
  if(ogReadScope211_&&Object.prototype.hasOwnProperty.call(ogReadScope211_,sheetName))return ogReadScope211_[sheetName];
  const rows=readTableRaw211_(sheetName);
  if(ogReadScope211_)ogReadScope211_[sheetName]=rows;
  return rows;
}
function readTableRaw211_(sheetName) {
  const sheet = getDB_().getSheetByName(sheetName);

  if (!sheet) {
    throw new Error(
      "الشيت غير موجود: " + sheetName
    );
  }

  // Cached copy when current (CacheDB.js), else the sheet itself.
  const values = (typeof dbcValues_ === "function") ? dbcValues_(sheet, sheetName) : sheet.getDataRange().getValues();

  if (values.length < 2) return [];

  const headers = values[0];

  return values.slice(1)
    .filter(row => row.some(cell => cell !== ""))
    .map(row => {
      const item = {};

      headers.forEach((header, i) => {
        const value = row[i];

        item[header] = value instanceof Date
          ? value.toISOString()
          : value;
        // Sheets may store Egyptian mobile numbers as numbers, dropping the leading zero.
        // Normalize only valid Users.Phone values in memory. Never rewrite identity cells.
        if (sheetName === APP.SHEETS.USERS && header === "Phone") {
          item[header] = authStoredPhoneKey_(value) || value;
        }
      });

      return item;
    });
}

function appendRecord_(sheetName, record) {
  const sheet = getDB_().getSheetByName(sheetName);

  if (!sheet) {
    throw new Error(
      "الشيت غير موجود: " + sheetName
    );
  }

  const headers = sheet
    .getRange(1, 1, 1, sheet.getLastColumn())
    .getValues()[0];

  const row = headers.map(
    header => record[header] ?? ""
  );

  sheet.appendRow(row);

  return record;
}

/** Order IDs keep the ORD-XXXXXXXX format. Regenerates until the ID is absent from the given rows (callers hold the script lock). Old IDs are never changed. */
function uniqueOrderID_(rows) {
  const used = new Set((rows || []).map(r => String(r.OrderID)));
  for (let i = 0; i < 50; i++) {
    const id = newID_("ORD");
    if (!used.has(id)) return id;
  }
  throw new Error("تعذر إنشاء رقم أوردر فريد. حاول مرة أخرى.");
}

function newID_(prefix) {
  return prefix + "-" +
    Utilities.getUuid()
      .split("-")[0]
      .toUpperCase();
}

/**
 * Safe preflight for the authentication stage.
 * Checks Gmail quota and Drive access without sending an email
 * or creating/uploading any user document.
 */
// =====================================================
// AUTH HELPERS
// =====================================================

function authPhone_(phone) {
  const value = phoneNorm_(phone);

  if (!/^01[0125][0-9]{8}$/.test(value)) {
    throw new Error(
      "رقم الموبايل غير صحيح."
    );
  }

  return value;
}

function authPasswordValid_(password) {
  return (
    typeof password === "string" &&
    password.length >= APP.AUTH.PASSWORD_MIN_LENGTH &&
    /[A-Za-z\u0600-\u06FF]/.test(password) &&
    /[0-9]/.test(password)
  );
}

function authStoredPhoneKey_(value) {
  let phone = String(value == null ? "" : value).trim();
  if (/^1[0125][0-9]{8}$/.test(phone)) phone = "0" + phone;
  return /^01[0125][0-9]{8}$/.test(phone) ? phone : "";
}

function authFindUser_(phone) {
  const key = authStoredPhoneKey_(phone);
  if (!key) return null;
  const matches = readTable_(APP.SHEETS.USERS).filter(
    user => authStoredPhoneKey_(user.Phone) === key
  );
  // Never choose an identity when legacy and canonical rows collide.
  return matches.length === 1 ? matches[0] : null;
}

function authFindUserByID_(userID) {
  return readTable_(APP.SHEETS.USERS).find(
    user => String(user.UserID) === String(userID)
  ) || null;
}

function authUpdateUser_(userID, changes) {
  const sheet = getDB_().getSheetByName(APP.SHEETS.USERS);

  const values = sheet.getDataRange().getValues();
  const headers = values[0];

  const idCol = headers.indexOf("UserID");

  if (idCol < 0) {
    throw new Error("عمود UserID غير موجود.");
  }

  const rowIndex = values.findIndex(
    (row, index) =>
      index > 0 &&
      String(row[idCol]) === String(userID)
  );

  if (rowIndex < 0) {
    throw new Error("المستخدم غير موجود.");
  }

  const rowNumber = rowIndex + 1;

  Object.keys(changes).forEach(key => {
    const col = headers.indexOf(key);

    if (col >= 0) {
      sheet.getRange(
        rowNumber,
        col + 1
      ).setValue(changes[key]);
    }
  });

  return true;
}

function authNow_() {
  return new Date().toISOString();
}

/* Launch day (Esraa 2026-12-27): until then every merchant, personal and courier account sees the countdown page and no new order or trip can start.
 * Seconds left, 0 = open. Demo accounts and admins are never held. Script property LAUNCH_AT overrides the date ("0" = open now). */
const LAUNCH_AT_ = "2027-01-11T00:00:00+02:00";
function launchLeft_(user) {
  if (!user || String(user.Role) === "admin" || bool_(user.IsDemo)) return 0;
  const p = PropertiesService.getScriptProperties().getProperty("LAUNCH_AT"), at = p === "0" ? 0 : Date.parse(p || LAUNCH_AT_);
  return isFinite(at) ? Math.max(0, Math.ceil((at - Date.now()) / 1000)) : 0;
}
function launchGate_(user) { if (launchLeft_(user) > 0) throw new Error("الأوردرات هتبدأ يوم الانطلاق. حسابك جاهز وهيفتح لوحده."); }
function authPublicUser_(user) {
  return {
    userID: user.UserID,
    name: user.Name,
    phone: user.Phone,
    role: user.Role,
    email: user.Email,
    storeName: user.StoreName,
    pickupAddress: user.PickupAddress,
    pickupMapURL: user.PickupMapURL || "",
    pickupLat: (coordsFromUrl_(user.PickupMapURL) || {}).lat,
    pickupLng: (coordsFromUrl_(user.PickupMapURL) || {}).lng,
    // Pickup profile is complete only with BOTH the written address and a map pin. It is collected after first login, not at registration.
    pickupReady: !!(String(user.PickupAddress || "").trim() && coordsFromUrl_(user.PickupMapURL)),
    payoutMethod: user.PayoutMethod,
    payoutAccount: user.PayoutAccount,
    payoutName: user.PayoutName || "",
    verified: String(user.Verified).toLowerCase() === "true",
    launchIn: launchLeft_(user), launchAt: Date.now() + launchLeft_(user) * 1000,
    nationalIDMasked: nationalIdMask_(user.NationalID),
    status: user.AccountStatus,
    hasPhoto: !!String(user.PhotoURL || "").trim(),
    // Test-only: the seeded demo courier skips the location/permissions gate so it can be verified in a cloud browser. Exact demo account, no other account.
    demoSkipPerms: (function () { const em = String(user.Email || "").toLowerCase(), ro = String(user.Role || "").toLowerCase(); return (em === "demo-01000000003@example.invalid" && ro === "courier") || (em === "demo-01000000001@example.invalid" && ro === "merchant") || (em === "demo-01000000002@example.invalid" && ro === "personal"); })()
  };
}

// =====================================================
// PASSWORD HASHING
// =====================================================

/**
 * PBKDF2-HMAC-SHA256 implementation.
 * No plain-text passwords are stored.
 */

function authBytes_(text) {
  return Utilities.newBlob(String(text)).getBytes()
    .map(x => (x + 256) % 256);
}

function authHex_(bytes) {
  return bytes.map(
    b => ("0" + ((b + 256) % 256).toString(16)).slice(-2)
  ).join("");
}

function authHexBytes_(hex) {
  const result = [];

  for (let i = 0; i < hex.length; i += 2) {
    result.push(parseInt(hex.substr(i, 2), 16));
  }

  return result;
}

// Pure JavaScript SHA-256 / PBKDF2-HMAC-SHA256. No Apps Script service call inside the loop.
const AUTH_SHA256_K_ = new Int32Array([
  0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
  0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
  0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
  0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
  0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
  0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
  0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
  0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
]);
const AUTH_SHA256_INIT_ = new Int32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);

// Process one 16-word block: reads state s (8 words), writes the new state into out. w is a scratch Int32Array(64).
function authSha256Block_(s, blk, w, out) {
  const K = AUTH_SHA256_K_;
  for (let i = 0; i < 16; i++) w[i] = blk[i];
  for (let i = 16; i < 64; i++) {
    const a = w[i - 15], b = w[i - 2];
    const s0 = ((a >>> 7) | (a << 25)) ^ ((a >>> 18) | (a << 14)) ^ (a >>> 3);
    const s1 = ((b >>> 17) | (b << 15)) ^ ((b >>> 19) | (b << 13)) ^ (b >>> 10);
    w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
  }
  let a = s[0], b = s[1], c = s[2], d = s[3], e = s[4], f = s[5], g = s[6], h = s[7];
  for (let i = 0; i < 64; i++) {
    const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
    const ch = (e & f) ^ (~e & g);
    const t1 = (h + S1 + ch + K[i] + w[i]) | 0;
    const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
    const maj = (a & b) ^ (a & c) ^ (b & c);
    const t2 = (S0 + maj) | 0;
    h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
  }
  out[0] = (s[0] + a) | 0; out[1] = (s[1] + b) | 0; out[2] = (s[2] + c) | 0; out[3] = (s[3] + d) | 0;
  out[4] = (s[4] + e) | 0; out[5] = (s[5] + f) | 0; out[6] = (s[6] + g) | 0; out[7] = (s[7] + h) | 0;
}

// SHA-256 of a byte array (values 0..255), continuing from state `start` after `prefixLen` bytes already hashed.
function authSha256Bytes_(bytes, start, prefixLen) {
  const total = bytes.length;
  const padded = ((total + 9 + 63) >> 6) << 6;
  const buf = new Uint8Array(padded);
  for (let i = 0; i < total; i++) buf[i] = bytes[i];
  buf[total] = 0x80;
  const bits = (prefixLen + total) * 8;
  buf[padded - 4] = (bits >>> 24) & 255; buf[padded - 3] = (bits >>> 16) & 255;
  buf[padded - 2] = (bits >>> 8) & 255; buf[padded - 1] = bits & 255;
  let s = new Int32Array(start), o = new Int32Array(8);
  const w = new Int32Array(64), blk = new Int32Array(16);
  for (let p = 0; p < padded; p += 64) {
    for (let i = 0; i < 16; i++) blk[i] = (buf[p + 4 * i] << 24) | (buf[p + 4 * i + 1] << 16) | (buf[p + 4 * i + 2] << 8) | buf[p + 4 * i + 3];
    authSha256Block_(s, blk, w, o);
    s = new Int32Array(o);
  }
  return s;
}

function authWordsToBytes_(words) {
  const out = [];
  for (let i = 0; i < words.length; i++) out.push((words[i] >>> 24) & 255, (words[i] >>> 16) & 255, (words[i] >>> 8) & 255, words[i] & 255);
  return out;
}

function authPBKDF2_(password, salt, iterations) {
  // Standard PBKDF2-HMAC-SHA256: same output as before, so stored hashes still verify.
  // Pure JavaScript with the HMAC pad states computed once, so each round is two
  // SHA-256 block compressions and no Apps Script service call.
  let key = authBytes_(password);
  if (key.length > 64) key = authWordsToBytes_(authSha256Bytes_(key, AUTH_SHA256_INIT_, 0));
  const ipad = new Int32Array(16), opad = new Int32Array(16);
  for (let i = 0; i < 16; i++) {
    let iw = 0, ow = 0;
    for (let j = 0; j < 4; j++) {
      const kb = 4 * i + j < key.length ? key[4 * i + j] : 0;
      iw = (iw << 8) | (kb ^ 0x36);
      ow = (ow << 8) | (kb ^ 0x5c);
    }
    ipad[i] = iw; opad[i] = ow;
  }
  const w = new Int32Array(64);
  const ipadState = new Int32Array(8), opadState = new Int32Array(8);
  authSha256Block_(AUTH_SHA256_INIT_, ipad, w, ipadState);
  authSha256Block_(AUTH_SHA256_INIT_, opad, w, opadState);

  const msg = authHexBytes_(salt).concat([0, 0, 0, 1]);
  const inner0 = authSha256Bytes_(msg, ipadState, 64);
  let u = authSha256Bytes_(authWordsToBytes_(inner0), opadState, 64);
  const result = new Int32Array(u);

  const blk = new Int32Array(16), tmp = new Int32Array(8), tmp2 = new Int32Array(8);
  blk[8] = 0x80000000 | 0; blk[15] = 768;
  for (let n = 1; n < iterations; n++) {
    for (let i = 0; i < 8; i++) blk[i] = u[i];
    authSha256Block_(ipadState, blk, w, tmp);
    for (let i = 0; i < 8; i++) blk[i] = tmp[i];
    authSha256Block_(opadState, blk, w, tmp2);
    for (let i = 0; i < 8; i++) { u[i] = tmp2[i]; result[i] ^= tmp2[i]; }
  }
  return authHex_(authWordsToBytes_(result).map(x => (x > 127 ? x - 256 : x)));
}

function authCreatePassword_(password) {
  if (!authPasswordValid_(password)) {
    throw new Error(
      "كلمة المرور لازم تكون 8 أحرف على الأقل وتشمل حرفًا ورقمًا."
    );
  }

  const salt = authHex_(
    authBytes_(
      Utilities.getUuid() +
      Utilities.getUuid()
    )
  );

  const iterations = APP.AUTH.HASH_ITERATIONS;

  return {
    hash: authPBKDF2_(password, salt, iterations),
    salt: salt,
    iterations: iterations
  };
}

function authSafeEqual_(a, b) {
  a = String(a || "");
  b = String(b || "");

  let diff = a.length ^ b.length;

  const max = Math.max(a.length, b.length);

  for (let i = 0; i < max; i++) {
    diff |= (
      (a.charCodeAt(i) || 0) ^
      (b.charCodeAt(i) || 0)
    );
  }

  return diff === 0;
}

function authCheckPassword_(password, user) {
  if (
    !user.PasswordHash ||
    !user.PasswordSalt ||
    !user.HashIterations
  ) {
    return false;
  }

  const hash = authPBKDF2_(
    password,
    String(user.PasswordSalt),
    Number(user.HashIterations)
  );

  return authSafeEqual_(
    hash,
    user.PasswordHash
  );
}

// =====================================================
// OTP STORAGE
// =====================================================

function authOtpKey_(purpose, phone) {
  return "OTP_" + purpose + "_" + phone;
}

function authOtpHash_(code, phone, purpose, nonce) {
  // Build the payload before the first-use secret branch.
  // This avoids a ReferenceError on the very first OTP request.
  const payload = [
    purpose,
    phone,
    nonce,
    code
  ].join("|");

  const props = PropertiesService.getScriptProperties();
  let secret = props.getProperty("AUTH_OTP_SECRET");

  if (!secret) {
    secret = Utilities.getUuid() + Utilities.getUuid();
    props.setProperty("AUTH_OTP_SECRET", secret);
  }

  return authHex_(
    Utilities.computeHmacSha256Signature(
      payload,
      secret
    )
  );
}

/* Security review 2026-12-27.
 * authCode6_: 6 digits from the UUID generator (cryptographic), not Math.random.
 * authTry*: 8 wrong passwords for one account within 15 minutes pause that account's sign-in; a right password clears the count.
 * authRevokeSessions_: signs every device of one account out (keepToken stays in). */
function authCode6_() {
  const n = parseInt(String(Utilities.getUuid()).replace(/-/g, "").slice(0, 8), 16);
  return String((isFinite(n) ? n : Math.floor(Math.random() * 1000000)) % 1000000).padStart(6, "0");
}
const AUTH_TRY_MAX_ = 8, AUTH_TRY_SEC_ = 900, AUTH_MAIL_MAX_ = 10, AUTH_MAIL_SEC_ = 21600;
function authTryKey_(id) { return "ATRY_" + String(id).toLowerCase().slice(0, 120); }
function authTryCheck_(id) {
  if (Number(CacheService.getScriptCache().get(authTryKey_(id)) || 0) >= AUTH_TRY_MAX_) throw new Error("محاولات غلط كتير. استنى ربع ساعة وجرّب تاني، أو استخدم «نسيت كلمة المرور».");
}
function authTryFail_(id) {
  const ch = CacheService.getScriptCache(), k = authTryKey_(id);
  ch.put(k, String(Number(ch.get(k) || 0) + 1), AUTH_TRY_SEC_);
}
function authTryClear_(id) { CacheService.getScriptCache().remove(authTryKey_(id)); }
function authMailLimit_(email) {
  const ch = CacheService.getScriptCache(), k = "AMAIL_" + String(email).toLowerCase().slice(0, 120), n = Number(ch.get(k) || 0);
  if (n >= AUTH_MAIL_MAX_) throw new Error("طلبت أكواد كتير. جرّب تاني بعد كام ساعة.");
  ch.put(k, String(n + 1), AUTH_MAIL_SEC_);
}
function authRevokeSessions_(userID, keepToken) {
  const props = PropertiesService.getScriptProperties(), all = props.getProperties(), keep = keepToken ? authSessionKey_(String(keepToken)) : "";
  Object.keys(all).forEach(function (k) {
    if (k.indexOf("AUTH_SESSION_") !== 0 || k === keep) return;
    try { if (String(JSON.parse(all[k]).userID) === String(userID)) authSessionDel_(props, k); } catch (e) {}
  });
}
/* Admin sign-in in two steps: off until the admin turns it on from the panel with a code that really arrived, so nobody can be locked out by a dead mailbox. */
function admin2faKey_(id) { return "ADMIN_2FA_" + String(id); }
function admin2faOn_(id) { return PropertiesService.getScriptProperties().getProperty(admin2faKey_(id)) === "1"; }
function adminTwoStepStatus(data) { const u = authRequireSession_((data || {}).token, "admin"); return {on: admin2faOn_(u.UserID), email: authMaskEmail_(String(u.Email || ""))}; }
function adminPanel2faStart(data) {
  const u = authRequireSession_((data || {}).token, "admin");
  authSendEmailOTP_(String(u.Email), authOtpCreate_(u.UserID, "ADM2FA"), "ADMIN");
  return {success: true, email: authMaskEmail_(String(u.Email || ""))};
}
function adminPanel2faSet(data) {
  const u = authRequireSession_((data || {}).token, "admin"), on = (data || {}).on === true;
  authOtpVerify_(u.UserID, "ADM2FA", String((data || {}).code || "").trim());
  PropertiesService.getScriptProperties().setProperty(admin2faKey_(u.UserID), on ? "1" : "0");
  if (on) authRevokeSessions_(u.UserID, data.token);
  return {success: true, on: on};
}
function authOtpCreate_(phone, purpose) {
  const props = PropertiesService.getScriptProperties();
  const key = authOtpKey_(purpose, phone);

  const existing = props.getProperty(key);

  if (existing) {
    const old = JSON.parse(existing);

    if (
      Date.now() - old.createdAt <
      APP.AUTH.OTP_RESEND_SECONDS * 1000
    ) {
      throw new Error(
        "انتظر دقيقة قبل طلب كود جديد."
      );
    }
  }

  const code = authCode6_();

  const nonce = Utilities.getUuid();

  const record = {
    hash: authOtpHash_(
      code, phone, purpose, nonce
    ),
    nonce: nonce,
    createdAt: Date.now(),
    expiresAt:
      Date.now() +
      APP.AUTH.OTP_EXPIRY_MINUTES * 60000,
    attempts: 0
  };

  props.setProperty(
    key,
    JSON.stringify(record)
  );

  return code;
}

function authOtpVerify_(phone, purpose, code) {
  const props = PropertiesService.getScriptProperties();
  const key = authOtpKey_(purpose, phone);
  const raw = props.getProperty(key);

  if (!raw) {
    throw new Error(
      "كود التحقق غير موجود أو انتهت صلاحيته."
    );
  }

  const record = JSON.parse(raw);

  if (Date.now() > record.expiresAt) {
    props.deleteProperty(key);

    throw new Error(
      "انتهت صلاحية كود التحقق."
    );
  }

  if (
    record.attempts >= APP.AUTH.OTP_MAX_ATTEMPTS
  ) {
    props.deleteProperty(key);

    throw new Error(
      "تم تجاوز عدد المحاولات المسموح."
    );
  }

  record.attempts++;

  props.setProperty(
    key,
    JSON.stringify(record)
  );

  const expected = authOtpHash_(
    String(code),
    phone,
    purpose,
    record.nonce
  );

  if (!authSafeEqual_(expected, record.hash)) {
    throw new Error(
      "كود التحقق غير صحيح."
    );
  }

  props.deleteProperty(key);

  return true;
}

// =====================================================
// EMAIL OTP + REGISTRATION + SESSIONS
// =====================================================

function authEmail_(value) {
  const email = String(value || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("البريد الإلكتروني غير صحيح.");
  }
  return email;
}

function authSendEmailOTP_(email, code, purpose, bindPhone) {
  authMailLimit_(email);
  let magicUrl = "";
  if (bindPhone && (purpose === "REGISTER" || purpose === "RESET")) { try { magicUrl = ogMagicLink_(purpose, bindPhone, code); } catch (e) { magicUrl = ""; } }
  const subject = purpose === "REGISTER"
    ? "تأكيد البريد الإلكتروني - ORDERGY"
    : purpose === "ADMIN" ? "كود دخول الأدمن - ORDERGY" : (purpose === "CHANGE" ? "تأكيد تعديل بيانات الحساب - ORDERGY" : "استعادة كلمة المرور - ORDERGY");
  const intro = purpose === "REGISTER"
    ? "استخدم الكود التالي لتأكيد بريدك الإلكتروني وإكمال إنشاء حسابك:"
    : purpose === "ADMIN" ? "كود التحقق لدخول لوحة الأدمن. لو مش إنت اللي طلبت، غيّر كلمة المرور فورًا:" : (purpose === "CHANGE" ? "استخدم الكود التالي لتأكيد تعديل بيانات حسابك. لو مش إنت اللي طلبت، تجاهل الرسالة:" : "استخدم الكود التالي لإكمال استعادة كلمة المرور:");
  const html = '<div dir="rtl" style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:24px;color:#111">' +
    '<div style="background:#090909;color:#F5B92E;padding:18px;border-radius:14px;font-size:24px;font-weight:bold">ORDERGY</div>' +
    '<p style="font-size:16px;line-height:1.9">' + intro + '</p>' +
    '<div style="font-size:32px;letter-spacing:8px;font-weight:bold;text-align:center;background:#FFF4D8;padding:20px;border-radius:12px">' + code + '</div>' +
    (magicUrl ? '<p style="text-align:center;margin:18px 0"><a href="' + magicUrl + '" style="display:inline-block;background:#111;color:#fff;text-decoration:none;font-weight:bold;font-size:16px;padding:14px 28px;border-radius:12px">اضغط هنا لفتح ORDERGY وإدخال الكود تلقائيًا</a></p><p style="color:#777;font-size:12px;text-align:center">الرابط يعمل مرة واحدة فقط ولمدة ' + APP.AUTH.OTP_EXPIRY_MINUTES + ' دقائق.</p>' : '') +
    '<p style="color:#777;font-size:13px">الكود صالح لمدة ' + APP.AUTH.OTP_EXPIRY_MINUTES + ' دقائق. لا تشاركه مع أي شخص.</p></div>';
  ogMailSend_(email, subject, intro + "\n" + code + (magicUrl ? "\n\nأو افتح الرابط (يعمل مرة واحدة): " + magicUrl : ""), html);
}

// ---- One-tap verification link: single-use, short-lived, bound to the pending code ----
function ogMagicKey_(token) {
  const d = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, "OGMAGIC|" + token, Utilities.Charset.UTF_8);
  return "MG_" + d.map(function (b) { return ((b < 0 ? b + 256 : b) + 256).toString(16).slice(1); }).join("");
}

function ogMagicLink_(purpose, phone, code) {
  const token = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, "").toLowerCase();
  CacheService.getScriptCache().put(ogMagicKey_(token), JSON.stringify({purpose: purpose, phone: phone, code: code, at: Date.now()}), Math.min(21600, APP.AUTH.OTP_EXPIRY_MINUTES * 60 + 30));
  return "https://esoramadan7-commits.github.io/ordergy/app/?otp=" + token;
}

// Called by the page after it loads (never on the GET itself, so mail scanners that only fetch the URL do not use it up).
function ogMagicRedeem(data) {
  const token = String((data || {}).token || "").toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(token)) throw new Error("الرابط غير صحيح. اكتب الكود من الإيميل.");
  const lock = LockService.getScriptLock();
  lock.waitLock(8000);
  try {
    const cache = CacheService.getScriptCache();
    const key = ogMagicKey_(token);
    const raw = cache.get(key);
    if (!raw) throw new Error("الرابط ده اتستخدم قبل كده أو انتهت صلاحيته. اكتب الكود من الإيميل أو اطلب كود جديد.");
    cache.remove(key);
    const m = JSON.parse(raw);
    const props = PropertiesService.getScriptProperties();
    const recRaw = props.getProperty(authOtpKey_(m.purpose, m.phone));
    const rec = recRaw ? JSON.parse(recRaw) : null;
    if (!rec || Date.now() > rec.expiresAt || rec.attempts >= APP.AUTH.OTP_MAX_ATTEMPTS || !authSafeEqual_(authOtpHash_(String(m.code), m.phone, m.purpose, rec.nonce), rec.hash)) {
      throw new Error("الكود ده اتغير أو انتهى. اطلب كود جديد من التطبيق.");
    }
    const out = {success: true, purpose: m.purpose, phone: m.phone, code: String(m.code)};
    if (m.purpose === "RESET") {
      const user = authFindUser_(m.phone);
      out.email = user ? String(user.Email || "") : "";
      out.maskedEmail = authMaskEmail_(out.email);
    } else {
      const pRaw = props.getProperty(authPendingKey_(m.phone));
      const pending = pRaw ? JSON.parse(pRaw) : null;
      if (!pending) throw new Error("بيانات التسجيل انتهت. ابدأ التسجيل من جديد.");
      out.role = pending.role;
      out.email = pending.email || "";
      out.name = pending.name || "";
      out.storeName = pending.storeName || "";
      out.area = pending.area || "";
    }
    return out;
  } finally {
    lock.releaseLock();
  }
}

function authPendingKey_(phone) { return "PENDING_REG_" + phone; }
function authSessionKey_(token) { return "AUTH_SESSION_" + token; }
/* Every live poll read the session from Script Properties, which Google limits to 50,000 reads and writes a day. It is now read through the cache.
   Whoever removes or changes a session must use authSessionDel_ / authSessionPut_, so a signed-out device stops at once. */
function authSessionRead_(key) {
  var ch = null, v = null;
  try { ch = CacheService.getScriptCache(); v = ch.get("S:" + key); } catch (e) {}
  if (v) return v;
  v = PropertiesService.getScriptProperties().getProperty(key);
  if (v && ch) { try { ch.put("S:" + key, v, 300); } catch (e) {} }
  return v;
}
function authSessionPut_(props, key, value) { props.setProperty(key, value); try { CacheService.getScriptCache().put("S:" + key, value, 300); } catch (e) {} }
function authSessionDel_(props, key) { props.deleteProperty(key); try { CacheService.getScriptCache().remove("S:" + key); } catch (e) {} }
function authResetKey_(phone) { return "RESET_TICKET_" + phone; }

function authSaveCourierFile_(fileData, userPhone, label) {
  if (!fileData || !fileData.data || !fileData.name) throw new Error("ملفات المندوب المطلوبة غير مكتملة.");
  const dataUrl = String(fileData.data);
  const match = dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) throw new Error("صيغة صورة " + label + " غير مدعومة. استخدم JPG أو PNG أو WEBP.");
  const bytes = Utilities.base64Decode(match[2]);
  if (bytes.length > 4 * 1024 * 1024) throw new Error("حجم صورة " + label + " أكبر من 4 ميجابايت.");
  const props = PropertiesService.getScriptProperties();
  let folderId = props.getProperty("COURIER_DOCS_FOLDER_ID");
  let folder;
  if (folderId) {
    try { folder = DriveApp.getFolderById(folderId); } catch (e) { folder = null; }
  }
  if (!folder) {
    folder = DriveApp.createFolder("ORDERGY - Courier Documents");
    props.setProperty("COURIER_DOCS_FOLDER_ID", folder.getId());
  }
  const safeName = userPhone + "_" + label + "_" + Date.now() + "." + (match[1].split("/")[1] === "jpeg" ? "jpg" : match[1].split("/")[1]);
  const blob = Utilities.newBlob(bytes, match[1], safeName);
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  return file.getId();
}

// Terms the merchant/personal account agrees to at registration. Change the version when the wording changes.
const SETTLEMENT_TERMS_VERSION_ = "v1-courier-chooses-advance-or-delivery";

// Registration is serialized: the pending-dossier guard, the file writes, the pending record and the OTP record happen
// under one script lock. If the lock cannot be taken the request fails closed and nothing is written.
function registerAvailability(data) {
  data = data || {};
  const out = {success: true, phoneTaken: false, emailTaken: false};
  let key = "", email = "";
  try { key = authStoredPhoneKey_(authPhone_(data.phone)); } catch (e) {}
  if (!key) { try { key = authStoredPhoneKey_(data.phone); } catch (e) {} }
  try { email = authEmail_(data.email); } catch (e) {}
  if (!key && !email) return out;
  const ck = "RAV1_" + key + "_" + email;
  try {
    const hit = CacheService.getScriptCache().get(ck);
    if (hit) { const p = hit.split(","); out.phoneTaken = p[0] === "1"; out.emailTaken = p[1] === "1"; return out; }
  } catch (e) {}
  const users = readTable_(APP.SHEETS.USERS);
  for (const u of users) {
    if (key && authStoredPhoneKey_(u.Phone) === key) out.phoneTaken = true;
    if (email && String(u.Email || "").toLowerCase() === email) out.emailTaken = true;
    if (out.phoneTaken && out.emailTaken) break;
  }
  try { CacheService.getScriptCache().put(ck, (out.phoneTaken ? "1" : "0") + "," + (out.emailTaken ? "1" : "0"), 45); } catch (e) {}
  return out;
}

function authStartRegistration(data) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) throw new Error("الخدمة مشغولة حاليًا. أعد المحاولة بعد لحظات.");
  let res;
  const prevScope628_ = ogReadScope211_; ogReadScope211_ = {};
  try { res = authStartRegistrationLocked_(data); } finally { ogReadScope211_ = prevScope628_; lock.releaseLock(); }
  // The waitlist path takes its own lock, so it runs after this one is released.
  if (res && res.waitlistRedirect_) return waitlistAdd_(data || {}, authPhone_((data || {}).phone), String((data || {}).role || ""));
  return res;
}
function authStartRegistrationLocked_(data) {
  data = data || {};
  const phone = authPhone_(data.phone);
  const email = authEmail_(data.email);
  const role = String(data.role || "");
  if (!["merchant", "personal", "courier"].includes(role)) throw new Error("نوع الحساب غير صحيح.");
  if (String(data.name || "").trim().split(/\s+/).length<2) throw new Error("اكتب اسمك الأول والأخير على الأقل.");
  // Launch areas only: anyone else is put on the waitlist and gets no account.
  const areaKey = String(data.area || "").trim();
  if (role!=="courier"&&!Object.prototype.hasOwnProperty.call(LAUNCH_AREAS, areaKey)) {
    return {waitlistRedirect_: true};
  }
  // National ID: required for the roles listed in APP.ID_REQUIRED_ROLES (merchants now). 14 digits, one account per ID.
  let nationalID = "";
  if (APP.ID_REQUIRED_ROLES.includes(role)) {
    nationalID = nationalIdClean_(data.nationalID);
    if (!nationalIdValid_(nationalID)) throw new Error("الرقم القومي لازم يكون 14 رقم صحيح.");
  }
  // Merchant / personal accounts must explicitly agree to the settlement terms. The consent is recorded
  // with the account, so the columns must exist first (owner runs previewConsentColumnsUsers then migrateConsentColumnsUsers). Checked before the slow password hash.
  let settlementAgreedAt = "";
  if (role !== "courier") {
    if (data.settlementAgreed !== true) throw new Error("لازم توافق على طريقتي تسوية الأوردرات عشان تكمل.");
    consentColumnsReady_();
    settlementAgreedAt = authNow_();
  }
  if (!authPasswordValid_(data.password)) throw new Error("كلمة المرور لازم تكون 8 أحرف على الأقل وتشمل حرفًا ورقمًا.");
  if (data.password !== data.confirmPassword) throw new Error("كلمتا المرور غير متطابقتين.");
  if (authFindUser_(phone)) throw new Error("رقم الموبايل مسجل بالفعل.");
  const users = readTable_(APP.SHEETS.USERS);
  if (users.some(u => String(u.Email || "").toLowerCase() === email)) throw new Error("البريد الإلكتروني مسجل بالفعل.");
  if (nationalID && nationalIdInUse_(users, nationalID)) throw new Error("الرقم القومي ده مسجل بحساب تاني. مسموح بحساب واحد لكل رقم قم.");

  if (role === "merchant" && !String(data.storeName || "").trim()) {
    // Pickup address and map pin are collected after the first login (merchantSetPickup), not at registration.
    throw new Error("اسم المتجر مطلوب.");
  }
  if (role === "courier") {
    if (!cleanText_(data.payoutRecipientName,120)) throw new Error("اسم حساب استلام البونص والجوائز مطلوب.");
    if (!String(data.payoutMethod || "").trim() || !String(data.payoutAccount || "").trim()) throw new Error("بيانات استلام أرباح المندوب مطلوبة.");
    if (data.payoutMethod === "wallet" && !/^01[0125][0-9]{8}$/.test(phoneNorm_(data.payoutAccount))) throw new Error("رقم المحفظة غير صحيح.");
  }

  const props = PropertiesService.getScriptProperties();
  const key = authOtpKey_("REGISTER", phone);
  const oldRaw = props.getProperty(key);
  if (oldRaw) {
    const old = JSON.parse(oldRaw);
    if (Date.now() - old.createdAt < APP.AUTH.OTP_RESEND_SECONDS * 1000) throw new Error("انتظر دقيقة قبل طلب كود جديد.");
  }

  // Optional referral code (merchant / personal only). A wrong code is rejected so a typo is not silently lost.
  let referredBy = "";
  const refCode = String(data.referralCode || "").trim().toUpperCase();
  if (refCode) {
    const ref = users.find(u => String(u.ReferralCode || "").toUpperCase() === refCode);
    if (!ref) throw new Error("كود الإحالة غير صحيح.");
    // Self-referral: the code of the same person (same phone, email or national ID) is accepted silently but never credited.
    const same = String(ref.Phone) === String(phone) || String(ref.Email || "").toLowerCase() === email ||
      (nationalID && String(ref.NationalID || "") === nationalID);
    referredBy = same ? "" : ref.UserID;
  }

  let docs = {};
  let mediaKey = "";
  let journalKey = "";
  if (role !== "courier") courierPendingGuard_(phone, null);
  if (role === "courier") {
    requireColumns_(APP.SHEETS.USERS, ["SelfieVideoURL"]);
    courierVehicleValidate_(data);
    if (!["male", "female"].includes(String(data.gender || ""))) throw new Error("اختار النوع.");
  }

  const pending = {
    userID: newID_(role === "merchant" ? "MER" : role === "personal" ? "PER" : "COU"),
    name: String(data.name).trim(), email: email, phone: phone, role: role,
    storeName: String(data.storeName || "").trim(),
    pickupAddress: String(data.pickupAddress || "").trim(),
    pickupMapURL: String(data.pickupMapURL || "").trim(),
    settlementPreference: "both",
    settlementAgreedAt: settlementAgreedAt,
    settlementTermsVersion: settlementAgreedAt ? SETTLEMENT_TERMS_VERSION_ : "",
    area: role==="courier"?"":LAUNCH_AREAS[areaKey],
    nationalID: nationalID,
    referredBy: referredBy,
    payoutRecipientName:cleanText_(data.payoutRecipientName,120),payoutMethod: String(data.payoutMethod || ""),
    payoutAccount: data.payoutMethod === "wallet" ? phoneNorm_(data.payoutAccount) : String(data.payoutAccount || ""),
    docs: docs,
    mediaKey: mediaKey,
    vehicle: role === "courier" ? courierVehicleSave_(data, phone, journalKey || "COURIER_FILE_JOURNAL_"+phone+"_"+Date.now()) : null,
    passwordAuth: authCreatePassword_(String(data.password)),
    createdAt: authNow_()
  };
  props.setProperty(authPendingKey_(phone), JSON.stringify(pending));
  if (journalKey) props.deleteProperty(journalKey);
  const code = authCode6_();
  const nonce = Utilities.getUuid();
  const record = {hash: authOtpHash_(code, phone, "REGISTER", nonce), nonce: nonce, createdAt: Date.now(), expiresAt: Date.now() + APP.AUTH.OTP_EXPIRY_MINUTES * 60000, attempts: 0, email: email};
  props.setProperty(key, JSON.stringify(record));
  try {
    authSendEmailOTP_(email, code, "REGISTER", phone);
  } catch (e) {
    props.deleteProperty(key);
    // The pending registration (and its saved files) is kept so a retry reuses it; only the code record is removed.
    throw new Error("تعذر إرسال رسالة التحقق. تأكد من صلاحية Gmail في Apps Script ثم حاول مرة أخرى. التفاصيل: " + e.message);
  }
  return {success: true, message: "تم إرسال كود التحقق إلى بريدك الإلكتروني.", email: email, expiresIn: APP.AUTH.OTP_EXPIRY_MINUTES * 60};
}

function authResendRegistrationOTP(data) {
  data = data || {};
  const phone = authPhone_(data.phone);
  const props = PropertiesService.getScriptProperties();
  const pendingRaw = props.getProperty(authPendingKey_(phone));
  if (!pendingRaw) { let ex = null; try { ex = authFindUser_(phone); } catch (e) {} throw new Error(ex ? "الحساب ده اتسجل بالفعل. سجّل دخولك بالرقم وكلمة المرور." : "بيانات التسجيل انتهت. ابدأ التسجيل من جديد."); }
  const pending = JSON.parse(pendingRaw);
  const key = authOtpKey_("REGISTER", phone);
  const oldRaw = props.getProperty(key);
  if (oldRaw && Date.now() - JSON.parse(oldRaw).createdAt < APP.AUTH.OTP_RESEND_SECONDS * 1000) throw new Error("انتظر دقيقة قبل طلب كود جديد.");
  const code = authCode6_();
  const nonce = Utilities.getUuid();
  props.setProperty(key, JSON.stringify({hash: authOtpHash_(code, phone, "REGISTER", nonce), nonce: nonce, createdAt: Date.now(), expiresAt: Date.now() + APP.AUTH.OTP_EXPIRY_MINUTES * 60000, attempts: 0}));
  authSendEmailOTP_(pending.email, code, "REGISTER", phone);
  return {success: true, message: "تم إرسال كود جديد إلى بريدك الإلكتروني."};
}

function authCompleteRegistration(data) {
  const res253_ = withLock_(() => authCompleteRegistrationLocked_(data));
  // v253: the dashboard is built after the lock is released, so a signup never makes anyone else
  // wait on the script lock. Same payload authGetCurrentUser({includeDashboard:true}) returns.
  try {
    if (res253_ && res253_.success === true && res253_.token && res253_.user) {
      const u253_ = authFindUserByID_(String(res253_.user.userID || ""));
      if (u253_ && String(u253_.AccountStatus) === "Active") {
        if (["merchant", "personal"].indexOf(String(u253_.Role)) >= 0) res253_.dashboard = merchantDashboardForUser_(u253_, true);
        else if (String(u253_.Role) === "courier") res253_.dashboard = courierDashboardForUser_(u253_);
      }
    }
  } catch (e) { res253_.dashboardUnavailable = true; }
  return res253_;
}
function authCompleteRegistrationLocked_(data) {
  data = data || {};
  const phone = authPhone_(data.phone);
  const code = String(data.otp || data.code || "");
  const props = PropertiesService.getScriptProperties();
  const pendingRaw = props.getProperty(authPendingKey_(phone));
  if (!pendingRaw) { let ex = null; try { ex = authFindUser_(phone); } catch (e) {} throw new Error(ex ? "الحساب ده اتسجل بالفعل. سجّل دخولك بالرقم وكلمة المرور." : "بيانات التسجيل انتهت. ابدأ التسجيل من جديد."); }
  const pending = JSON.parse(pendingRaw);
  authOtpVerify_(phone, "REGISTER", code);
  const users = readTable_(APP.SHEETS.USERS);
  if (users.some(u => authStoredPhoneKey_(u.Phone) === phone)) throw new Error("رقم الموبايل مسجل بالفعل.");
  if (users.some(u => String(u.Email || "").trim().toLowerCase() === String(pending.email || "").trim().toLowerCase())) throw new Error("البريد الإلكتروني مسجل بالفعل.");
  pending.nationalID = nationalIdClean_(pending.nationalID);
  if (APP.ID_REQUIRED_ROLES.includes(pending.role) && !nationalIdValid_(pending.nationalID)) throw new Error("الرقم القومي لازم يكون 14 رقم صحيح.");
  if (pending.nationalID && nationalIdInUse_(users, pending.nationalID)) throw new Error("الرقم القومي ده مسجل بحساب تاني. مسموح بحساب واحد لكل رقم قومي.");
  const password = pending.passwordAuth;
  const role = pending.role;
  const user = {
    UserID: pending.userID, Name: pending.name, Email: pending.email, Phone: pending.phone,
    Role: role, StoreName: pending.storeName, PickupAddress: pending.pickupAddress,
    PickupMapURL: pending.pickupMapURL, PhotoURL: pending.docs.photo || "", Available: false,
    Verified: true, CreatedAt: authNow_(), PasswordHash: password.hash, PasswordSalt: password.salt,
    HashIterations: password.iterations, AccountStatus: "Active",
    SettlementPreference: pending.settlementPreference,
    SettlementAgreedAt: pending.settlementAgreedAt || "", SettlementTermsVersion: pending.settlementTermsVersion || "",
    PayoutMethod: pending.payoutMethod,
    PayoutAccount: pending.payoutAccount, IDFrontURL: pending.docs.idFront || "", IDBackURL: pending.docs.idBack || "", SelfieVideoURL: pending.docs.video || "",
    ApprovedAt: role === "courier" ? authNow_() : "", UpdatedAt: authNow_(),
    ReferralCode: newReferralCode_(), ReferredBy: pending.referredBy || "", Governorate: pending.area || "", NationalID: pending.nationalID || ""
  };
  if (role !== "courier" && !pending.settlementAgreedAt) throw new Error("بيانات التسجيل ناقصة. ابدأ التسجيل من جديد.");
  if (role !== "courier") consentColumnsReady_();
  if(role === "courier") {
    if(!pending.vehicle) throw new Error("بيانات المركبة ناقصة. ابدأ التسجيل من جديد.");
    props.setProperty(courierDossierKey_(user.UserID), JSON.stringify({version:1,docsModel:2,docsOk:{},docsNew:{},payoutRecipientName:pending.payoutRecipientName||"",vehicle:pending.vehicle,createdAt:authNow_(),activatedAt:authNow_(),recordApproved:false}));
  }
  appendRecord_(APP.SHEETS.USERS, user);
  props.deleteProperty(authPendingKey_(phone));
  const session = authCreateSession_(user);
  return {success: true, token: session.token, expiresAt: session.expiresAt, user: authPublicUser_(user)};
}

function authSessionMs_(role) { return (String(role) === "admin" ? APP.AUTH.ADMIN_SESSION_HOURS : APP.AUTH.SESSION_HOURS) * 60 * 60 * 1000; }
function authCreateSession_(user) {
  const token = Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, "");
  const expiresAt = Date.now() + authSessionMs_(user.Role);
  authSessionPut_(PropertiesService.getScriptProperties(), authSessionKey_(token), JSON.stringify({userID: user.UserID, role: user.Role, expiresAt: expiresAt}));
  return {token: token, expiresAt: new Date(expiresAt).toISOString()};
}

function authRequireSession_(token, role) {
  token = String(token || "");
  if (!token || token.length < 40) throw new Error("انتهت جلسة الدخول. سجل الدخول مرة أخرى.");
  const props = PropertiesService.getScriptProperties();
  const raw = authSessionRead_(authSessionKey_(token));
  if (!raw) throw new Error("جلسة الدخول غير صالحة. سجل الدخول مرة أخرى.");
  const session = JSON.parse(raw);
  if (Date.now() > Number(session.expiresAt)) { authSessionDel_(props, authSessionKey_(token)); throw new Error("انتهت جلسة الدخول. سجل الدخول مرة أخرى."); }
  // Sliding session: an active session renews itself, so a reload never signs the user out.
  const sessionMs_ = authSessionMs_(session.role);
  if (Number(session.expiresAt) - Date.now() < sessionMs_ - 60 * 60 * 1000) {
    session.expiresAt = Date.now() + sessionMs_;
    try { authSessionPut_(props, authSessionKey_(token), JSON.stringify(session)); } catch (e) {}
  }
  // "personal" (an individual sending parcels now and then) shares the whole merchant layer:
  // a guard asking for "merchant" accepts both. Courier stays separate.
  const allowed = role === "merchant" ? ["merchant", "personal"] : [role];
  if (role && !allowed.includes(session.role)) throw new Error("غير مسموح لك بتنفيذ هذا الإجراء.");
  const user = authFindUserByID_(session.userID);
  if (!user || user.AccountStatus !== "Active" || String(user.Verified).toLowerCase() !== "true") throw new Error("الحساب غير نشط أو يحتاج موافقة الإدارة.");
  // A session never retains access from a previous live account role.
  if (String(user.Role) !== String(session.role)) { authSessionDel_(props, authSessionKey_(token)); throw new Error("نوع الحساب اتغير. سجل الدخول مرة أخرى."); }
  OG_ACTOR_ = String(user.UserID);
  if (role === "admin" && typeof crmGate_ === "function") crmGate_(user);   // staff roles (Crm.js): a limited role only passes for its own systems
  return user;
}

function authLogin(data) {
  data = data || {};
  const password = String(data.password || "");
  const role = String(data.role || "");
  // "admin" can only log in; it can never be created by registration (see adminPromoteToAdmin).
  if (!["merchant", "personal", "courier", "admin"].includes(role)) throw new Error("نوع الحساب غير صحيح.");
  // Email is an identifier for the admin sign-in only, never proof of an admin role.
  // Keep phone sign-in compatible for existing clients. Other roles always require phone.
  const byEmail = data.email !== undefined && String(data.email || "").indexOf("@") >= 0;
  let user;
  const tryID = byEmail ? authEmail_(data.email) : authPhone_(data.phone);
  authTryCheck_(tryID);
  if (byEmail) {
    const email = authEmail_(data.email);
    const matches = readTable_(APP.SHEETS.USERS).filter(u => String(u.Email || "").trim().toLowerCase() === email);
    // Do not choose between duplicate addresses in a damaged or manually edited table.
    user = matches.length === 1 ? matches[0] : null;
  } else {
    user = authFindUser_(authPhone_(data.phone));
  }
  if (user && user.Role !== role && role !== "admin" && user.Role !== "admin" && ["merchant", "personal", "courier"].includes(String(user.Role)) && authCheckPassword_(password, user)) return {success: false, roleMismatch: true, actualRole: String(user.Role)};
  if (!user || user.Role !== role || !authCheckPassword_(password, user)) { authTryFail_(tryID); throw new Error(byEmail ? "البريد الإلكتروني أو كلمة المرور غير صحيح." : "رقم الموبايل أو كلمة المرور غير صحيح."); }
  authTryClear_(tryID);
  if (String(user.Verified).toLowerCase() !== "true") throw new Error("الحساب غير مؤكد.");
  if (user.AccountStatus === "PendingApproval") return {success: false, pendingApproval: true, message: "حساب المندوب قيد مراجعة الإدارة."};
  if (user.AccountStatus !== "Active") throw new Error("الحساب غير مفعّل.");
  if (role === "admin" && admin2faOn_(user.UserID)) {
    const code = String(data.code || "").trim();
    if (!code) { authSendEmailOTP_(String(user.Email), authOtpCreate_(user.UserID, "ADMLOGIN"), "ADMIN"); return {success: false, twoFactor: true, email: authMaskEmail_(String(user.Email || ""))}; }
    authOtpVerify_(user.UserID, "ADMLOGIN", code);
  }
  const session = authCreateSession_(user);
  const result = {success: true, token: session.token, expiresAt: session.expiresAt, user: authPublicUser_(user)};
  if (data.includeDashboard === true && ["merchant", "personal"].includes(String(user.Role))) {
    try { result.dashboard = merchantDashboardForUser_(user, true); }
    catch (e) { result.dashboardUnavailable = true; }
  } else if (data.includeDashboard === true && String(user.Role) === "courier") {
    try { result.dashboard = courierDashboardForUser_(user); }
    catch (e) { result.dashboardUnavailable = true; }
  }
  return result;
}

// Opening the app: one read scope, so Users, Fines and the other sheets are read once each instead of twice.
function authGetCurrentUser(data) {
  const prevScope26_ = ogReadScope211_; ogReadScope211_ = {};
  try { return authGetCurrentUserRaw_(data); } finally { ogReadScope211_ = prevScope26_; }
}
function authGetCurrentUserRaw_(data) {
  data = data || {};
  const t0_ = Date.now();
  const user = authRequireSession_(data.token);
  const t1_ = Date.now();
  const result = {success: true, user: authPublicUser_(user), ms: Date.now() - t0_};
  // Optional initial payload is built only AFTER the same live session check.
  // No account data or authorization is restored from a local cache.
  if (data.includeDashboard === true && ["merchant", "personal"].includes(String(user.Role))) {
    try { result.dashboard = merchantDashboardForUser_(user, true); } // staged: complaints, fines and referral load in a second call (merchantGetSecondary)
    catch (e) { result.dashboardUnavailable = true; } // Preserve the existing dashboard retry/error path.
  } else if (data.includeDashboard === true && String(user.Role) === "courier") {
    try { result.dashboard = courierDashboardForUser_(user); }
    catch (e) { result.dashboardUnavailable = true; }
  }
  return result;
}

function authLogout(data) {
  const token = String((data || {}).token || "");
  if (token) authSessionDel_(PropertiesService.getScriptProperties(), authSessionKey_(token));
  return {success: true};
}

function authMaskEmail_(email) {
  const e = String(email || "").trim();
  const at = e.lastIndexOf("@");
  if (at < 1 || at === e.length - 1) return "";
  return e.slice(0, at > 3 ? 2 : 1) + "\u2022\u2022\u2022\u2022\u2022\u2022" + e.slice(at);
}

function authStartPasswordReset(data) {
  data = data || {};
  let phone;
  if (data.email !== undefined && String(data.email || "").indexOf("@") >= 0) {
    const email = authEmail_(data.email);
    const matches = readTable_(APP.SHEETS.USERS).filter(u => String(u.Email || "").trim().toLowerCase() === email);
    const byEmailUser = matches.length === 1 ? matches[0] : null;
    if (!byEmailUser) return {success: true, message: "إذا كانت البيانات مسجلة، فستصلك رسالة تحقق على البريد المرتبط بالحساب."};
    phone = authPhone_(byEmailUser.Phone);
  } else {
    phone = authPhone_(data.phone);
  }
  const user = authFindUser_(phone);
  if (!user || !user.Email) return {success: true, message: "إذا كانت البيانات مسجلة، فستصلك رسالة تحقق على البريد المرتبط بالحساب."};
  const props = PropertiesService.getScriptProperties();
  const key = authOtpKey_("RESET", phone);
  const oldRaw = props.getProperty(key);
  if (oldRaw && Date.now() - JSON.parse(oldRaw).createdAt < APP.AUTH.OTP_RESEND_SECONDS * 1000) throw new Error("انتظر دقيقة قبل طلب كود جديد.");
  const code = authCode6_();
  const nonce = Utilities.getUuid();
  props.setProperty(key, JSON.stringify({hash: authOtpHash_(code, phone, "RESET", nonce), nonce: nonce, createdAt: Date.now(), expiresAt: Date.now() + APP.AUTH.OTP_EXPIRY_MINUTES * 60000, attempts: 0}));
  authSendEmailOTP_(user.Email, code, "RESET", phone);
  return {success: true, maskedEmail: authMaskEmail_(user.Email), message: "إذا كانت البيانات مسجلة، فستصلك رسالة تحقق على البريد المرتبط بالحساب."};
}

function authVerifyPasswordReset(data) {
  data = data || {};
  let phone;
  if (data.email !== undefined && String(data.email || "").indexOf("@") >= 0) {
    const email = authEmail_(data.email);
    const matches = readTable_(APP.SHEETS.USERS).filter(u => String(u.Email || "").trim().toLowerCase() === email);
    const byEmailUser = matches.length === 1 ? matches[0] : null;
    if (!byEmailUser) throw new Error("الحساب غير موجود.");
    phone = authPhone_(byEmailUser.Phone);
  } else {
    phone = authPhone_(data.phone);
  }
  authOtpVerify_(phone, "RESET", String(data.otp || data.code || ""));
  const ticket = Utilities.getUuid() + Utilities.getUuid();
  PropertiesService.getScriptProperties().setProperty(authResetKey_(phone), JSON.stringify({ticket: ticket, expiresAt: Date.now() + 10 * 60 * 1000}));
  return {success: true, resetTicket: ticket};
}

function authFinishPasswordReset(data) {
  data = data || {};
  let phone;
  if (data.email !== undefined && String(data.email || "").indexOf("@") >= 0) {
    const email = authEmail_(data.email);
    const matches = readTable_(APP.SHEETS.USERS).filter(u => String(u.Email || "").trim().toLowerCase() === email);
    const byEmailUser = matches.length === 1 ? matches[0] : null;
    if (!byEmailUser) throw new Error("الحساب غير موجود.");
    phone = authPhone_(byEmailUser.Phone);
  } else {
    phone = authPhone_(data.phone);
  }
  const props = PropertiesService.getScriptProperties();
  const raw = props.getProperty(authResetKey_(phone));
  if (!raw) throw new Error("يجب التحقق من كود البريد الإلكتروني أولًا.");
  const record = JSON.parse(raw);
  if (Date.now() > record.expiresAt || !authSafeEqual_(record.ticket, String(data.resetTicket || ""))) throw new Error("انتهت صلاحية جلسة استعادة كلمة المرور. ابدأ من جديد.");
  const user = authFindUser_(phone);
  if (!user) throw new Error("الحساب غير موجود.");
  const hashed = authCreatePassword_(String(data.password || ""));
  authUpdateUser_(user.UserID, {PasswordHash: hashed.hash, PasswordSalt: hashed.salt, HashIterations: hashed.iterations, UpdatedAt: authNow_()});
  props.deleteProperty(authResetKey_(phone));
  authTryClear_(phone); if (user.Email) authTryClear_(String(user.Email));
  authRevokeSessions_(user.UserID, ""); // a new password signs every other device out
  return {success: true, message: "تم تغيير كلمة المرور بنجاح."};
}

// =====================================================
// ADMIN APPROVAL
// =====================================================

/**
 * Internal-only administrative helper.
 * Do not expose this function through client-side calls.
 */
function authApproveCourierInternal_(userID) {
  const user = authFindUserByID_(userID);

  if (!user || user.Role !== "courier") {
    throw new Error("المندوب غير موجود.");
  }

  if (
    String(user.Verified).toLowerCase() !== "true"
  ) {
    throw new Error(
      "يجب تأكيد رقم الموبايل أولًا."
    );
  }

  if (!user.PhotoURL || !user.IDFrontURL || !user.IDBackURL) {
    throw new Error("لا يمكن تفعيل المندوب قبل اكتمال الصورة الشخصية وصورت البطاقة.");
  }

  const dossier=courierDossierRead_(userID);
  if(dossier){dossier.activatedAt=dossier.activatedAt||authNow_();PropertiesService.getScriptProperties().setProperty(courierDossierKey_(userID),JSON.stringify(dossier));}
  authUpdateUser_(userID, {
    AccountStatus: "Active",
    ApprovedAt: authNow_(),
    UpdatedAt: authNow_()
  });

  return true;
}

// =====================================================
// ORDERGY CORE HELPERS (private, cannot be called from the browser)
// =====================================================

function adminGuard_() {
  const active = Session.getActiveUser().getEmail();
  const effective = Session.getEffectiveUser().getEmail();
  if (!active || !effective || active !== effective) {
    throw new Error("هذه الدالة للإدارة فقط، وتُشغَّل من محرر Apps Script بحساب مالك المشروع.");
  }
}

// The script lock is one per project: a helper that takes it again inside withLock_ and then releases it would open the door to
// another request while the outer change is still half done. Inside withLock_ the lock is already ours, so helpers get this stand-in.
function ogInnerLock_() {
  return OG_LOCK_DEPTH_ > 0 ? {waitLock: function () {}, tryLock: function () { return true; }, releaseLock: function () {}} : LockService.getScriptLock();
}

function withLock_(fn) {
  const lock = ogInnerLock_();
  lock.waitLock(25000);
  OG_LOCK_DEPTH_++;
  try {
    return fn();
  } finally {
    OG_LOCK_DEPTH_--;
    lock.releaseLock();
    if (!OG_LOCK_DEPTH_) ogAfterWrite_();   // live signals and pushes go out once, after the data is saved and the lock is free
  }
}

function num_(v) {
  const n = Number(v);
  return isFinite(n) ? n : 0;
}

function round2_(v) {
  return Math.round(num_(v) * 100) / 100;
}

function bool_(v) {
  return v === true || String(v).toLowerCase() === "true";
}

/**
 * Text coming from users is written into Sheets.
 * A leading = + - @ would run as a formula, so it is neutralized.
 */
function cleanText_(value, maxLength) {
  let text = String(value == null ? "" : value).trim();
  if (maxLength && text.length > maxLength) text = text.slice(0, maxLength);
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return text;
}

function cairoDay_(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return Utilities.formatDate(d, APP.TIMEZONE, "yyyy-MM-dd");
}

function normAddress_(value) {
  return String(value || "").replace(/\s+/g, " ").trim().toLowerCase();
}

// Owner-only hint written to the execution log when a column is missing. It never tells anyone to run setup() on an
// existing database. Only the two known new column sets have a narrow migration; anything else is reported to the owner.
function columnFixHint_(sheetName, missing) {
  const m = (missing || []).map(String);
  let hint;
  if (sheetName === APP.SHEETS.USERS && m.length && m.every(c => CONSENT_USER_COLUMNS_.indexOf(c) >= 0)) {
    hint = "Run previewConsentColumnsUsers, then migrateConsentColumnsUsers.";
  } else if (sheetName === APP.SHEETS.ORDERS && m.length === 1 && m[0] === "ShippingPayer") {
    hint = "Run previewShippingPayerColumnOrders, then migrateShippingPayerColumnOrders.";
  } else if (sheetName === APP.SHEETS.ORDERS && m.length && m.every(c => ORDER_SNAPSHOT_COLUMNS_.indexOf(c) >= 0)) {
    hint = "Run previewOrderSnapshotColumnsOrders, then migrateOrderSnapshotColumnsOrders.";
  } else {
    hint = "Do not run setup() on an existing database. Check the sheet header against the code with the project owner.";
  }
  try { Logger.log("Missing column(s) " + m.join(", ") + " in " + sheetName + ". " + hint); } catch (e) {}
}

function ensureColumns_(sheetName, columns) {
  const sheet = getDB_().getSheetByName(sheetName);
  if (!sheet) throw new Error("\u0627\u0644\u0634\u064a\u062a \u063a\u064a\u0631 \u0645\u0648\u062c\u0648\u062f: " + sheetName + ".");
  const last = sheet.getLastColumn();
  const headers = sheet.getRange(1, 1, 1, last).getValues()[0].map(String);
  const missing = columns.filter(c => headers.indexOf(c) < 0);
  if (!missing.length) return headers;
  sheet.getRange(1, last + 1, 1, missing.length).setValues([missing]);
  try { ogHdrMemo_[sheetName] = null; delete DBC_HDR_[sheetName]; CacheService.getScriptCache().remove('DBH_' + sheetName); } catch (e) {}
  return sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
}

var ogHdrMemo_ = {};
function requireColumns_(sheetName, columns) {
  // Header row memo for this execution only (globals reset per request). First answer comes from the table already loaded
  // (no extra sheet read while holding the lock); the sheet itself is re-read if a column is missing.
  var headers = ogHdrMemo_[sheetName], missing = headers ? columns.filter(c => !headers.includes(c)) : [1];
  if (missing.length) {
    const sheet = getDB_().getSheetByName(sheetName);
    if (!sheet) throw new Error("الشيت غير موجود: " + sheetName + ". بلّغ الإدارة.");
    const read = () => sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
    const known = headers ? null : dbcHeader_(sheetName, read);
    headers = known && columns.every(c => known.includes(c)) ? known : read();
    ogHdrMemo_[sheetName] = headers;
    missing = columns.filter(c => !headers.includes(c));
  }
  if (missing.length) {
    columnFixHint_(sheetName, missing);
    throw new Error("أعمدة ناقصة في " + sheetName + ": " + missing.join(", ") + ". بلّغ الإدارة.");
  }
  return headers;
}

function requireHeaders_(sheetName) {
  const sheet = getDB_().getSheetByName(sheetName);
  if (!sheet) throw new Error("الشيت غير موجود: " + sheetName);
  return sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
}

/** Who pays the fixed delivery fee. Blank (every legacy order) means the customer, on top of the goods, as before. */
function shippingPayer_(o) {
  return String(o.ShippingPayer || "") === "merchant" ? "merchant" : "customer";
}

/** Shipping the customer really paid on a full / partial return, as the courier typed it. null = never asked (old orders, failed delivery, merchant pays). */
function customerShipPaid_(o) {
  const v = o.CustomerShipPaid;
  return shippingPayer_(o) === "merchant" || v === "" || v === undefined || v === null ? null : round2_(num_(v));
}
/** What is left of the shipping fee for the merchant to pay when the order comes back. */
function returnShipDue_(o) {
  if (shippingPayer_(o) === "merchant") return 0;
  const paid = customerShipPaid_(o);
  if (o.PartialReturnState && paid === null) return 0;   // older partial deliveries always collected the whole fee at the door
  return round2_(Math.max(0, (num_(o.DeliveryFee) || APP.SHIPPING_FEE) - (paid || 0)));
}
/** Validates the amount the courier typed. Returns {} when the question does not apply. */
function customerShipInput_(o, v) {
  if (shippingPayer_(o) === "merchant" || v === undefined || v === null) return {};
  const fee = num_(o.DeliveryFee) || APP.SHIPPING_FEE, n = Number(v);
  if (String(v).trim() === "" || !isFinite(n) || n < 0) throw new Error("اكتب العميل دفعلك شحن كام. لو مدفعش اكتب صفر.");
  if (n > fee) throw new Error("الشحن اللي العميل دفعه مينفعش يزيد عن " + fee + " ج.");
  ogEnsureOrderCols_(["CustomerShipPaid"]);
  return {CustomerShipPaid: round2_(n)};
}

/** Cash the courier collects from the customer at the door. */
function collectFromCustomer_(o) {
  if (o.PartialReturnState && customerShipPaid_(o) !== null) return round2_(num_(o.TotalAmount) + customerShipPaid_(o));
  return round2_(num_(o.TotalAmount) + (shippingPayer_(o) === "merchant" ? 0 : (num_(o.DeliveryFee) || APP.SHIPPING_FEE)));
}

/** Cash the courier collects from the merchant when picking the parcel up. */
function collectFromMerchantAtPickup_(o) {
  return shippingPayer_(o) === "merchant" ? (num_(o.DeliveryFee) || APP.SHIPPING_FEE) : 0;
}

/** Shipping (unless the merchant already paid it at pickup) plus the return fee, owed by the merchant to the courier on a return. */
function returnFeeDue_(o) {
  const transfer=returnTransferRecord_(o);if(transfer&&transfer.state==='Committed')return round2_(transfer.outboundDue+(num_(o.ReturnFee)||APP.RETURN_FEE));
  return round2_(returnShipDue_(o) + (num_(o.ReturnFee) || APP.RETURN_FEE));
}

/** Goods value the courier already transferred to the merchant in advance (proof on file); the merchant refunds it on a return. */
function returnGoodsRefund_(o) {
  const transfer=returnTransferRecord_(o);if(transfer&&transfer.state==='Committed')return round2_(transfer.advanceAmount);
  return goodsPaidEarly_(o);
}

/** Goods money the merchant already has before delivery: transferred in advance (proof on file), or cash at pickup that the merchant did not deny. */
function goodsPaidEarly_(o) {
  const cash = String(o.SettlementTiming) === "cash" && ["CashAsk", "Settled"].includes(String(o.SettlementStatus));
  const early = cash || (String(o.SettlementTiming || "advance") === "advance" && !!(o.SettlementProofRef || o.SettlementProofFileID));
  return early ? round2_(num_(o.OriginalTotalAmount) || num_(o.TotalAmount)) : 0;
}

/** Partial delivery: the price of the rejected pieces, given back by the merchant when he was already paid for the whole order. */
function partialGoodsRefund_(o) {
  return o.PartialReturnState ? round2_(Math.max(0, goodsPaidEarly_(o) - num_(o.TotalAmount))) : 0;
}

function returnOwedToCourier_(o) {
  return round2_(returnFeeDue_(o) + returnGoodsRefund_(o));
}

function appendStrict_(sheetName, record) {
  // One header read instead of two (requireColumns_ then appendRecord_ each read row 1). Same checks, same row.
  const headers = requireColumns_(sheetName, Object.keys(record));
  getDB_().getSheetByName(sheetName).appendRow(headers.map(h => record[h] ?? ""));
  if (sheetName === "OrderChat") { try { og58Del_(record.OrderID); } catch (e) {} try { ogChatAdded_(record); } catch (e) {} }
  return record;
}

function updateRowWhere_(sheetName, predicate, changes) {
  const sheet = getDB_().getSheetByName(sheetName);
  if (!sheet) throw new Error("الشيت غير موجود: " + sheetName);
  // Fast path: find the row in the cached copy, then read just that one row from the sheet and check it again, so a stale copy can
  // never write the wrong row. Anything unexpected falls through to the full scan below (the old behaviour).
  try {
    if (typeof dbcValues_ === "function") {
      const cv = dbcValues_(sheet, sheetName);
      if (cv && cv.length > 1) {
        const hs = cv[0].map(String);
        if (Object.keys(changes).every(k => hs.includes(k))) {
          let at = -1;
          for (let i = 1; i < cv.length; i++) {
            const o = {};
            hs.forEach((h, c) => { o[h] = cv[i][c]; });
            if (predicate(o)) { at = i; break; }
          }
          if (at > 0) {
            const real = sheet.getRange(at + 1, 1, 1, hs.length).getValues()[0], ro = {};
            hs.forEach((h, c) => { ro[h] = real[c]; });
            if (predicate(ro)) {
              const out = real.slice();
              Object.keys(changes).forEach(k => { out[hs.indexOf(k)] = changes[k]; });
              sheet.getRange(at + 1, 1, 1, hs.length).setValues([out]);
              return;
            }
          }
        }
      }
    }
  } catch (e) {}
  const values = sheet.getDataRange().getValues();
  const headers = values[0].map(String);
  Object.keys(changes).forEach(k => {
    if (!headers.includes(k)) {
      columnFixHint_(sheetName, [k]);
      throw new Error("عمود ناقص: " + k + " في " + sheetName + ". بلّغ الإدارة.");
    }
  });
  let found = -1;
  for (let i = 1; i < values.length; i++) {
    const obj = {};
    headers.forEach((h, c) => { obj[h] = values[i][c]; });
    if (predicate(obj)) { found = i; break; }
  }
  if (found < 0) throw new Error("السجل غير موجود في " + sheetName + ".");
  const row = values[found].slice();
  Object.keys(changes).forEach(k => { row[headers.indexOf(k)] = changes[k]; });
  sheet.getRange(found + 1, 1, 1, headers.length).setValues([row]);
}

// Drop the 12 s live-snapshot cache so the next poll of every role sees an order change (accept, status, new order) right away.
function ogLiveBust_() { try { CacheService.getScriptCache().removeAll(['LV3_courier', 'LV3_merchant', 'LV3_personal', 'LV3_admin', 'LV3_']); } catch (e) {} }
function updateOrder_(orderID, changes) {
  let before = null;
  updateRowWhere_(APP.SHEETS.ORDERS, o => { const hit = String(o.OrderID) === String(orderID); if (hit) before = Object.assign({}, o); return hit; }, changes);
  ogLiveBust_();
  try { ogOrderChanged_(before || {}, Object.assign({}, before || {OrderID: orderID}, changes || {})); } catch (e) {}
}

function getOrder_(orderID) {
  return readTable_(APP.SHEETS.ORDERS).find(o => String(o.OrderID) === String(orderID)) || null;
}

function usersById_() {
  const map = {};
  readTable_(APP.SHEETS.USERS).forEach(u => { map[String(u.UserID)] = u; });
  return map;
}

// ---------- proofs and files ----------

function proofFolder_(propKey, folderName) {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty(propKey);
  let folder = null;
  if (id) {
    try { folder = DriveApp.getFolderById(id); } catch (e) { folder = null; }
  }
  if (!folder) {
    folder = DriveApp.createFolder(folderName);
    props.setProperty(propKey, folder.getId());
  }
  return folder;
}

/** Saves a payment proof image (JPG/PNG/WEBP, max 4MB) privately in Drive and returns the file ID. */
function saveProofImage_(fileData, prefix) {
  if (!fileData || !fileData.data) throw new Error("صورة الإثبات غير مكتملة.");
  const match = String(fileData.data).match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) throw new Error("صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WEBP.");
  const bytes = Utilities.base64Decode(match[2]);
  if (bytes.length > 4 * 1024 * 1024) throw new Error("حجم الصورة أكبر من 4 ميجابايت.");
  const ext = match[1].split("/")[1] === "jpeg" ? "jpg" : match[1].split("/")[1];
  const folder = proofFolder_("PAYMENT_PROOFS_FOLDER_ID", "ORDERGY - Payment Proofs");
  const blob = Utilities.newBlob(bytes, match[1], prefix + "_" + Date.now() + "." + ext);
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  return file.getId();
}

function cleanTxnRef_(value) {
  const ref = String(value == null ? "" : value).trim();
  if (!ref) return "";
  if (!/^[A-Za-z0-9\u0600-\u06FF._\- ]{4,40}$/.test(ref)) {
    throw new Error("رقم العملية غير صحيح. استخدم من 4 إلى 40 حرفًا أو رقمًا.");
  }
  return ref;
}

// ---------- balance and ledger ----------

/**
 * kind:
 * TOPUP   balance += amount
 * HOLD    balance -= amount, held += amount   (commission reserved at trip acceptance; a veteran may go below zero by his allowance)
 * DEDUCT  held -= amount                      (commission taken after settlement)
 * RELEASE held -= amount, balance += amount   (commission returned: cancel or return)
 * CHARGE  balance -= amount                      (admin decision: courier bears a cost)
 * Every move writes one BalanceLedger row. Must run inside withLock_.
 */
/** Net commission currently reserved for one courier on one order, from the ledger journal:
    HOLD minus RELEASE/DEDUCT. The journal, not the status string, decides money movement. */
function ogOrderNetHeld232_(orderID, userID) {
  return round2_(readTable_(APP.SHEETS.LEDGER)
    .filter(l => String(l.OrderID) === String(orderID) && String(l.UserID) === String(userID))
    .reduce((s, l) => s + (String(l.Type) === "HOLD" ? num_(l.Amount) : (String(l.Type) === "RELEASE" || String(l.Type) === "DEDUCT") ? -num_(l.Amount) : 0), 0));
}
function ogAssertUserLedgerConsistent232_(userID) {
  const u = authFindUserByID_(userID);
  const net = round2_(readTable_(APP.SHEETS.LEDGER)
    .filter(l => String(l.UserID) === String(userID))
    .reduce((s, l) => s + (String(l.Type) === "HOLD" ? num_(l.Amount) : (String(l.Type) === "RELEASE" || String(l.Type) === "DEDUCT") ? -num_(l.Amount) : 0), 0));
  if (!u || net !== round2_(u.HeldBalance)) throw new Error("خلل في رصيد العمولة. تواصل مع الإدارة.");
}

/** Compensate a pickup hold whose operation failed after money moved: reverse exactly what provably landed.
    Balances moved -> reverse through the normal path; ledger row landed but balances did not -> ledger-only offset,
    touching no balances; nothing landed -> nothing to do, retry is safe. */
function ogCompensatePickupHold232_(userID, orderID, tripID, preHeld, preBalance, preNegativeSince, attempt, baselineLen, originalErr) {
  if (!(attempt > 0)) return;
  try {
    const u = authFindUserByID_(userID);
    const heldDelta = round2_(num_(u.HeldBalance) - preHeld);
    const balDelta = round2_(num_(u.Balance) - preBalance);
    const holdLanded = round2_(readTable_(APP.SHEETS.LEDGER).slice(baselineLen)
      .filter(l => String(l.OrderID) === String(orderID) && String(l.UserID) === String(userID) && String(l.Type) === "HOLD")
      .reduce((s, l) => s + num_(l.Amount), 0));
    if (!(holdLanded > 0) && heldDelta === 0 && balDelta === 0) return;
    // Operation-scoped recovery: offset exactly THIS attempt's landed journal rows (rows after the pre-op baseline,
    // never gross history), then restore the pre-operation balance snapshot. Both are exact under the script lock.
    if (holdLanded > 0) {
      appendStrict_(APP.SHEETS.LEDGER, {LedgerID: newID_("LED"), UserID: userID, Type: "RELEASE", Amount: holdLanded,
        BalanceAfter: preBalance, HeldAfter: preHeld, OrderID: orderID, TripID: tripID,
        Reference: "pickup-compensate", CreatedAt: authNow_()});
    }
    if (heldDelta !== 0 || balDelta !== 0 || String(u.NegativeSince || "") !== String(preNegativeSince || "")) {
      try {
        authUpdateUser_(userID, {Balance: preBalance, HeldBalance: preHeld, NegativeSince: preNegativeSince, UpdatedAt: authNow_()});
      } catch (e1) {
        authUpdateUser_(userID, {Balance: preBalance, HeldBalance: preHeld, NegativeSince: preNegativeSince, UpdatedAt: authNow_()});
      }
    }
  } catch (compErr) {
    // Explicit loud boundary: the original failure is preserved and the unreconciled hold is flagged for admin review.
    // The pickup invariant (user journal net must equal HeldBalance) blocks any later money movement in this state,
    // so an unreconciled residue can never compound into a double hold or a wrong release.
    throw new Error(String((originalErr && originalErr.message) || originalErr) + " | تعذّر تراجع حجز العمولة تلقائيًا (" + compErr.message + "). الرصيد المحجوز لهذا الأوردر يحتاج مراجعة الإدارة.");
  }
}

function balanceMove_(userID, kind, amount, orderID, tripID, reference) {
  requireColumns_(APP.SHEETS.USERS, ["Balance", "HeldBalance", "NegativeSince"]);
  returnTransferBalanceGuard_(userID,reference);
  amount = round2_(amount);
  if (!(amount > 0)) throw new Error("المبلغ غير صحيح.");
  const user = authFindUserByID_(userID);
  if (!user) throw new Error("المندوب غير موجود.");
  let balance = round2_(user.Balance);
  let held = round2_(user.HeldBalance);

  if (kind === "TOPUP" || kind === "BONUS") {
    balance += amount;
  } else if (kind === "HOLD") {
    if (balance + creditInfo_(user).allowance < amount) throw new Error("الرصيد غير كافٍ لحجز العمولة.");
    balance -= amount; held += amount;
  } else if (kind === "DEDUCT") {
    if (held < amount) throw new Error("خطأ في الرصيد المحجوز. تواصل مع الإدارة.");
    held -= amount;
  } else if (kind === "CHARGE") {
    if (balance < amount) throw new Error("رصيد المندوب لا يكفي لخصم هذا المبلغ.");
    balance -= amount;
  } else if (kind === "FINE") {
    // Fine deducted straight from the wallet balance (never below zero): the caller passes at most the available balance.
    if (balance < amount) throw new Error("رصيد الحساب لا يكفي لخصم الغرامة.");
    balance -= amount;
  } else if (kind === "FINE_REFUND") {
    // 100: fine reversed by admin -> the money goes back to the balance with its own ledger row.
    balance += amount;
  } else if (kind === "RETURNFEE") {
    // The platform's share of a return fee. Taken even if it drives the balance below zero:
    // a courier below his allowance simply cannot accept new trips until he tops up.
    balance -= amount;
  } else if (kind === "RELEASE") {
    if (held < amount) throw new Error("خطأ في الرصيد المحجوز. تواصل مع الإدارة.");
    held -= amount; balance += amount;
  } else {
    throw new Error("نوع حركة الرصيد غير معروف.");
  }
  balance = round2_(balance);
  held = round2_(held);

  const ledgerID = newID_("LED");
  appendStrict_(APP.SHEETS.LEDGER, {
    LedgerID: ledgerID, UserID: userID, Type: kind, Amount: amount,
    BalanceAfter: balance, HeldAfter: held, OrderID: orderID || "",
    TripID: tripID || "", Reference: reference || "", CreatedAt: authNow_()
  });
  // Debt 233: same-row atomic debt-state transition with the balance write (approved Nov 25 22:12).
  // Entry: balance crosses below zero -> 48h deadline starts now. Clear: back to zero or above clears it.
  // Partial repayment keeps the original deadline; a later re-entry starts a fresh one.
  const now233 = authNow_();
  const changes = {Balance: balance, HeldBalance: held, UpdatedAt: now233};
  if (!(round2_(user.Balance) < 0) && balance < 0) {
    changes.NegativeSince = now233;
  } else if (round2_(user.Balance) < 0 && !(balance < 0)) {
    changes.NegativeSince = "";
  }
  authUpdateUser_(userID, changes);
  ogSigQueue_([userID]);   // the wallet on an open page follows the move at once
  try{sn234Wallet_(userID, kind, amount);}catch(e){}
  return ledgerID;
}

function ogDebtState233_(user, nowMs) {
  const balance = round2_(user.Balance);
  const since = String(user.NegativeSince || "");
  const st = {negative: balance < 0, amount: balance < 0 ? round2_(-balance) : 0,
              since: since, deadline: "", overdue: false, anomaly: ""};
  if (!st.negative) return st;
  if (!since) { st.anomaly = "negative-no-since"; return st; }
  const t = Date.parse(since);
  if (isNaN(t)) { st.anomaly = "bad-since"; return st; }
  const refNow = (nowMs === undefined ? Date.now() : nowMs);
  if (t > refNow + 60000) { st.anomaly = "future-since"; return st; } // a future timestamp is corrupt data, never a 48h free pass
  const dl = t + APP.DEBT_233.REPAY_HOURS * 3600000;
  st.deadline = new Date(dl).toISOString();
  st.deadlineCairo = ogDebtCairo233_(st.deadline); // server-formatted Cairo deadline; clients render this string verbatim
  st.overdue = refNow >= dl;
  return st;
}
function ogDebtCairo233_(iso) {
  return Utilities.formatDate(new Date(iso), APP.TIMEZONE, "yyyy-MM-dd HH:mm");
}
function ogDebtBlockedReason233_(user) {
  const d = ogDebtState233_(user);
  if (d.anomaly) return "خلل في بيانات المديونية. تواصل مع الإدارة.";
  if (d.overdue) return "عليك مديونية " + d.amount + " ج متأخرة من \u2066" + d.deadlineCairo + "\u2069. سدّدها عشان ترجع تقبل شغل جديد.";
  return "";
}
function ogDebtAcceptGate233_(user) {
  const d = ogDebtState233_(user);
  if (d.anomaly) throw new Error("خلل في بيانات المديونية. تواصل مع الإدارة.");
  if (d.overdue) throw new Error("عندك مديونية " + d.amount + " ج عدّت ميعاد السداد (\u2066" + ogDebtCairo233_(d.deadline) + "\u2069). سدّدها من المحفظة عشان ترجع تقبل شغل جديد.");
  return d;
}
function ogDebtSuspension233_(user, orders) {
  const d = ogDebtState233_(user);
  const out = {debt: d, suspended: false, finishing: false, appeal: {status: "", adminReply: ""}};
  if (d.anomaly || !d.overdue) return out;
  const mine = orders.filter(o => String(o.CourierID) === String(user.UserID));
  const openWork = mine.some(o => ["Assigned", "PickedUp"].indexOf(String(o.Status)) >= 0);
  const openSettle = mine.some(o => String(o.Status) === "Delivered" &&
    ["AwaitingProof", "AwaitingMerchant", "Disputed"].indexOf(String(o.SettlementStatus)) >= 0);
  const openReturn = orders.some(o => String(o.Status) === "Returned" && returnTransferCurrent_(o, user.UserID));
  out.finishing = openWork || openSettle || openReturn;
  out.suspended = !out.finishing;
  if (out.suspended) out.appeal = ogDebtAppeal235_(user.UserID);
  return out;
}

function ogDebtReconcile233_(userID, restoredBalance) {
  const u = authFindUserByID_(userID);
  if (!u) return;
  const bal = round2_(restoredBalance);
  if (bal >= 0) {
    if (String(u.NegativeSince || "")) authUpdateUser_(userID, {NegativeSince: "", UpdatedAt: authNow_()});
    return;
  }
  // A wallet write outside balanceMove_ can leave the balance negative with no debt clock: ogDebtState233_
  // calls that an anomaly and the accept gate then locks the courier out until the admin edits the sheet.
  // The clock starts here too, exactly as balanceMove_ does it.
  if (!String(u.NegativeSince || "")) {
    const now = authNow_();
    authUpdateUser_(userID, {NegativeSince: now, UpdatedAt: now}
);
  }
}
/* ---- 235: debt suspension screen + appeal ---- */

/** Latest debt-appeal complaint state for one courier, for the suspension screen. */
function ogDebtAppeal235_(userID) {
  const none = {status: "", adminReply: ""};
  const list = readTable_(APP.SHEETS.COMPLAINTS).filter(c =>
    String(c.UserID) === String(userID) && String(c.Category) === "debt-appeal");
  if (!list.length) return none;
  const latest = list.slice().sort((a, b) => String(b.CreatedAt || "").localeCompare(String(a.CreatedAt || "")))[0];
  return {status: String(latest.Status || ""), adminReply: String(latest.AdminReply || "")};
}

/** A suspended courier appeals the debt to the admin (Complaints, category debt-appeal). Proof image optional. */
function courierSubmitDebtAppeal235(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const reason = cleanText_(data.reason, 500);
  if (!reason) throw new Error("اكتب سبب الطعن.");
  return withLock_(() => {
    const st = ogDebtSuspension233_(user, readTable_(APP.SHEETS.ORDERS));
    if (!st.suspended) throw new Error("الطعن متاح فقط عند إيقاف الحساب بسبب المديونية.");
    const pending = readTable_(APP.SHEETS.COMPLAINTS).find(c =>
      String(c.UserID) === String(user.UserID) && String(c.Category) === "debt-appeal" && String(c.Status) !== "Closed");
    if (pending) return {success: true, complaintID: String(pending.ComplaintID), alreadyPending: true};
    requireColumns_(APP.SHEETS.COMPLAINTS, ["ProofFileID"]);
    let fileID = "";
    if (data.image && data.image.data) fileID = saveProofImage_(data.image, "appeal_" + user.UserID);
    const complaintID = newID_("CMP");
    const now = authNow_();
    appendStrict_(APP.SHEETS.COMPLAINTS, {
      ComplaintID: complaintID, UserID: user.UserID, Category: "debt-appeal",
      Reason: reason, OrderID: "", Description: "",
      Status: "Open", AdminReply: "", ProofFileID: fileID, CreatedAt: now, UpdatedAt: now
    });
    return {success: true, complaintID: complaintID, alreadyPending: false};
  });
}

function previewDebt235Columns_() {
  const sh = getDB_().getSheetByName(APP.SHEETS.COMPLAINTS);
  const headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
  const plan = headers.indexOf("ProofFileID") >= 0 ? "already present" : "append ProofFileID at column " + (headers.length + 1);
  Logger.log("Complaints headers (" + headers.length + "): " + headers.join(" | "));
  Logger.log("Debt235 plan: " + plan);
  return {before: headers.length, plan: plan};
}
/** Append-only. Caller must pass the header count from previewDebt235Columns_ run just before; a mismatch aborts. */
/** Courier credit: a veteran (VETERAN_TRIPS completed trips) may go negative by VETERAN_CREDIT_ORDERS orders of commission. */
function completedTrips_(courierID, orders) {
  const delivered = {};
  orders.forEach(o => {
    if (String(o.CourierID) === String(courierID) && String(o.Status) === "Delivered" && o.TripID) delivered[String(o.TripID)] = true;
  });
  return readTable_(APP.SHEETS.TRIPS).filter(t =>
    String(t.CourierID) === String(courierID) && String(t.Status) === "Completed" && delivered[String(t.TripID)]).length;
}

/** Launch offer: a courier's first LAUNCH_FREE_ORDERS accepted orders carry no 20 EGP commission. */
function launchInfo_(courierID, orders) {
  const free=orders.filter(o=>String(o.CourierID)===String(courierID)&&bool_(o.CommissionFree)),done=free.filter(o=>String(o.Status)==='Delivered').length,reserved=free.filter(o=>['Assigned','PickedUp'].includes(String(o.Status))).length,total=APP.LAUNCH_FREE_ORDERS;
  return {total:total,used:Math.min(done,total),remaining:Math.max(0,total-done),availableSlots:Math.max(0,total-done-reserved)};
}

/** Egyptian national ID: 14 digits, century 2 or 3, valid birth month and day. */
function nationalIdClean_(v) {
  return String(v == null ? "" : v).replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660)).replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0) - 0x06F0)).replace(/\s+/g, "");
}
function nationalIdInUse_(users, id, exceptUserID) {
  const clean = nationalIdClean_(id);
  return !!clean && users.some(u => (exceptUserID == null || String(u.UserID) !== String(exceptUserID)) && nationalIdClean_(u.NationalID) === clean);
}
/** Shown to the owner only, never the full number: asterisks and the last 3 digits. */
function nationalIdMask_(id) {
  const s = String(id || "");
  return s.length >= 4 ? "***********" + s.slice(-3) : "";
}
function nationalIdValid_(id) {
  if (!/^[23][0-9]{13}$/.test(id)) return false;
  const mm = Number(id.slice(3, 5)), dd = Number(id.slice(5, 7));
  return mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31;
}

function creditInfo_(user, orders) {
  const trips = completedTrips_(user.UserID, orders || readTable_(APP.SHEETS.ORDERS));
  const veteran = trips >= APP.VETERAN_TRIPS;
  return {veteran: veteran, completedTrips: trips, threshold: APP.VETERAN_TRIPS,
    allowance: veteran ? APP.VETERAN_CREDIT_ORDERS * APP.PLATFORM_FEE : 0};
}

/**
 * An order is finished when it is Delivered AND its settlement is Settled (merchant confirmed, or admin decided).
 * Only then is the held 20 EGP commission taken for good and the referral accrued. Runs once per order.
 */
function finalizeOrder_(orderID) {
  const order = getOrder_(orderID);
  if (!order) return false;
  if (String(order.Status) !== "Delivered" || String(order.SettlementStatus) !== "Settled") return false;
  if (order.CommissionAccruedAt) return false;
  requireColumns_(APP.SHEETS.ORDERS, ["CommissionAccruedAt"]);
  if (String(order.CommissionStatus) === "Held") {
    const commissionDeduction_ = commissionDeductAmount_(order);
    if (commissionDeduction_ > 0 && !commissionAlreadyDeducted_(order.OrderID, order.CourierID, "settlement")) balanceMove_(order.CourierID, "DEDUCT", commissionDeduction_, order.OrderID, order.TripID, "settlement");
  }
  // A launch-offer order (the courier's first LAUNCH_FREE_ORDERS) carries no commission: it stays "Free".
  updateOrder_(order.OrderID, {CommissionStatus: bool_(order.CommissionFree) ? "Free" : "Deducted", CommissionAccruedAt: authNow_()});
  accrueReferral_(getOrder_(orderID));
  accrueCourierReferral_(getOrder_(orderID));
  return true;
}

/** When the order started waiting for a courier (its scheduled time for booked orders, else its creation time). */
function orderReadyAt_(o) {
  const f = Date.parse(String(o.ScheduledFor || ""));
  const c = Date.parse(String(o.CreatedAt || ""));
  return isNaN(f) ? (isNaN(c) ? Date.now() : c) : f;
}

/** A group smaller than the minimum trip may go out once its oldest order waited TRIP_WAIT_HOURS. */
/**
 * Launch areas. Registration outside this list does not create an account: the person goes on a waitlist.
 * The keys are what Register.html sends; the values are shown to people and stored on the user.
 */
const LAUNCH_AREAS = {
  cairo: "القاهرة", giza: "الجيزة",
  october6: "6 أكتوبر", zayed: "الشيخ زايد", newcairo: "القاهرة الجديدة",
  shorouk: "الشروق", badr: "بدر", obour: "العبور", capital: "العاصمة الإدارية"
};

/** Someone outside the launch areas: no account, no OTP. We keep name, phone, role and area so you can reach out at expansion. */
function waitlistAdd_(data, phone, role) {
  const area = cleanText_(data.otherArea, 60);
  withLock_(() => {
    requireColumns_(APP.SHEETS.WAITLIST, ["WaitlistID", "Name", "Phone", "Role", "Area", "CreatedAt"]);
    const exists = readTable_(APP.SHEETS.WAITLIST).some(w => String(w.Phone) === String(phone));
    if (!exists) {
      appendStrict_(APP.SHEETS.WAITLIST, {
        WaitlistID: newID_("WTL"), Name: cleanText_(data.name, 120), Phone: phone, Role: role, Area: area, CreatedAt: authNow_()
      });
    }
  });
  return {success: true, waitlisted: true,
    message: "شكرًا لاهتمامك بـ ORDERGY. إحنا بنبدأ حاليًا في القاهرة والجيزة والمدن الجديدة بس، وسجلنا رقمك في قائمة الانتظار. هنتواصل معاك أول ما الخدمة توصل لمنطقتك."};
}

// ---------- ratings and levels ----------

function ratingInfo_(ratings, targetID) {
  const mine = ratings
    .filter(r => String(r.TargetID) === String(targetID))
    .sort((a, b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)));
  if (!mine.length) return {count: 0, avg: 0};
  const sum = mine.reduce((s, r) => s + num_(r.Stars), 0);
  return {count: mine.length, avg: Math.round(sum / mine.length * 100) / 100};
}

/** Her own rating summary only: average and count. Never returns who rated or what they wrote. */
/** The merchant's own given ratings: what they wrote about each courier, newest first. */

/** Ratings log for an account: ratings it received (dir "in") and ratings it gave (dir "out"), newest first.
 *  A customer's rating of a courier is anonymous: no name, flagged anon. */
function ratingsLogFor_(user, wantRole) {
  const uid = String(user.UserID);
  const names = {};
  try { readTable_(APP.SHEETS.USERS).forEach(u => { names[String(u.UserID)] = String(u.StoreName || u.Name || '').trim(); }); } catch (e) {}
  const out = [];
  readTable_(APP.SHEETS.RATINGS).forEach(r => {
    const inn = String(r.TargetID) === uid, given = String(r.RaterID) === uid;
    if (!inn && !given) return;
    const cust = String(r.RaterRole) === "customer";
    out.push({
      dir: given ? "out" : "in",
      orderID: String(r.OrderID || ""),
      stars: Number(r.Stars) || 0,
      comment: String(r.Comment || ""),
      at: String(r.CreatedAt || ""),
      by: given ? "" : (cust ? "" : String(r.RaterID || "")), ratingID: String(r.RatingID || ""),
      anon: !!(inn && cust),
      name: inn ? (cust ? "" : (names[String(r.RaterID || "")] || "")) : (names[String(r.TargetID || "")] || "")
    });
  });
  out.sort((a, b) => String(b.at).localeCompare(String(a.at)));
  return { success: true, rows: out.slice(0, 200) };
}
function merchantRatingsLog(data) {
  data = data || {};
  return ratingsLogFor_(authRequireSession_(data.token));
}
function courierRatingsLog(data) {
  data = data || {};
  return ratingsLogFor_(authRequireSession_(data.token, "courier"));
}

function levelFor_(delivered, rating) {
  let current = APP.LEVELS[0];
  APP.LEVELS.forEach(l => {
    if (delivered >= l.min) current = l;
  });
  const idx = APP.LEVELS.indexOf(current);
  const next = APP.LEVELS[idx + 1] || null;
  return {
    name: current.name,
    cap: current.cap,
    next: next ? {name: next.name, min: next.min, cap: next.cap} : null,
    ratingBlocked: false
  };
}

function isOpenExposure_(o) {
  const st = String(o.Status);
  if (st === "Assigned" || st === "PickedUp") return true;
  if (st === "Delivered" && String(o.SettlementStatus) !== "Settled") return true;
  if (st === "Returned" && !bool_(o.MerchantReturnConfirmed)) return true;
  return false;
}

function courierExposure_(orders, courierID) {
  return round2_(orders
    .filter(o => String(String(o.Status)==='Returned'?returnCarrierID_(o):o.CourierID) === String(courierID) && isOpenExposure_(o))
    .reduce((s, o) => s + num_(o.TotalAmount), 0));
}

function courierActiveCount_(orders, courierID) {
  return orders.filter(o => String(o.CourierID) === String(courierID) &&
    (String(o.Status) === "Assigned" || String(o.Status) === "PickedUp")).length;
}

function courierSummary_(user, orders, ratings) {
  const mine = orders.filter(o => String(o.CourierID) === String(user.UserID));
  const delivered = mine.filter(o => String(o.Status) === "Delivered").length;
  const rating = ratingInfo_(ratings, user.UserID);
  const level = levelFor_(delivered, rating);
  const exposure = courierExposure_(orders, user.UserID);
  return {delivered: delivered, rating: rating, level: level, exposure: exposure};
}

// ---------- trips ----------

function refreshTripStatus_(tripID) {
  if (!tripID) return;
  const orders = readTable_(APP.SHEETS.ORDERS).filter(o => String(o.TripID) === String(tripID)||(returnLeg_(o)&&dispatchOrderTripID_(o)===String(tripID)));
  let status = "Active";
  if (!orders.length) {
    status = "Cancelled";
  } else if (orders.every(o => String(o.Status) === "Cancelled" || (String(o.Status) === "Delivered" && (["AwaitingHandoff", "AwaitingMerchantConfirm"].indexOf(String(o.PartialReturnState || "")) < 0 || (returnTransferCommitted_(o)&&dispatchOrderTripID_(o)!==String(tripID)))) ||
      (String(o.Status) === "Returned" && (bool_(o.MerchantReturnConfirmed)||(returnTransferCommitted_(o)&&dispatchOrderTripID_(o)!==String(tripID)))))) {
    // A returned parcel keeps the trip open until the merchant confirms they got it back.
    status = "Completed";
  }
  const changes = {Status: status};
  if (status !== "Active") changes.CompletedAt = authNow_();
  updateRowWhere_(APP.SHEETS.TRIPS, t => String(t.TripID) === String(tripID), changes);
}

/** Splits n orders of one pickup place into balanced trips of 3 to 6 orders. */
// One invocation only. Never reused across accounts, requests, or mutation endpoints.
function courierReadScope211_(fn){return function(data){const previous=ogReadScope211_;ogReadScope211_={};try{return fn(data)}finally{ogReadScope211_=previous}};}
courierGetDashboard=courierReadScope211_(courierGetDashboard);
courierGetEarnings=courierReadScope211_(courierGetEarnings);
courierGetTrips=courierReadScope211_(courierGetTrips);
courierLeaderboard=courierReadScope211_(courierLeaderboard);
courierProfileRequests=courierReadScope211_(courierProfileRequests);
// v255: one read of each sheet per login/session/dashboard call (Users was read twice per call). Reads only; mutation endpoints are not wrapped.
authLogin=courierReadScope211_(authLogin);
authGetCurrentUser=courierReadScope211_(authGetCurrentUser);
merchantGetDashboard=courierReadScope211_(merchantGetDashboard);
merchantGetSecondary=courierReadScope211_(merchantGetSecondary);
merchantPollCheck=courierReadScope211_(merchantPollCheck);

// ---------- daily competition ----------

// Daily-goal credit events for one order: a delivery counts, a failed delivery / return counts on the day it
// was recorded, and when that return is handed back to the merchant and confirmed it counts once more
// as a new order (the courier earns the return fee both times).
function courierCreditEvents_(o, deliveredOnly) {
  const ev = [];
  if (!o || !o.CourierID) return ev;
  const st = String(o.Status);
  if (st === "Delivered" && o.DeliveredAt) ev.push({ id: String(o.CourierID), at: o.DeliveredAt });
  if (st === "Returned" && !deliveredOnly) {
    if (o.ReturnedAt) ev.push({ id: String(o.CourierID), at: o.ReturnedAt });
    if (bool_(o.MerchantReturnConfirmed) && o.ReturnConfirmedAt) ev.push({ id: String(o.CourierID), at: o.ReturnConfirmedAt });
  }
  return ev;
}
function dayCounts_(orders, day, deliveredOnly, excludeFree) {
  const counts = {};
  orders.forEach(o => {
    if (excludeFree && bool_(o.CommissionFree)) return; // launch-offer (free) orders never count toward the daily bonus
    courierCreditEvents_(o, deliveredOnly).forEach(e => {
      if (cairoDay_(e.at) === day) counts[e.id] = (counts[e.id] || 0) + 1;
    });
  });
  return counts;
}

function rankFromCounts_(counts, users) {
  const rows = Object.keys(counts).map(id => ({
    courierID: id,
    name: users[id] ? users[id].Name : "مندوب",
    delivered: counts[id]
  })).sort((a, b) => b.delivered - a.delivered);
  let rank = 0, prev = null;
  rows.forEach((r, i) => {
    if (r.delivered !== prev) { rank = i + 1; prev = r.delivered; }
    r.rank = rank;
  });
  return rows;
}

/**
 * Closes finished days (before today, Cairo time) once.
 * Winner = unique first place with at least BONUS_MIN_ORDERS deliveries.
 * A tie for first place, or nobody reaching the minimum, means no bonus.
 */
function bonusLaunchCounts_(orders,day,launchAt) {
  const counts={};
  orders.forEach(o=>{
    if(bool_(o.IsDemo)||!o.CourierID||bool_(o.CommissionFree))return;
    courierCreditEvents_(o,true).forEach(e=>{
      const at=Date.parse(e.at);
      if(!Number.isFinite(at)||at<launchAt||cairoDay_(e.at)!==day)return;
      counts[e.id]=(counts[e.id]||0)+1;
    });
  });
  return counts;
}
function bonusTargetForDay220_(day){return String(day)<"2026-11-25"?20:APP.BONUS_MIN_ORDERS;}
/** Payout wallet the bonus / referral money goes to (shown to the courier for confirmation). */
function courierPayWalletView_(user) {
  const info = ogRefPayoutInfo_(user);
  let holder = PropertiesService.getScriptProperties().getProperty("REFWNAME_" + user.UserID) || "";
  if (!holder) { try { const d = courierDossierRead_(user.UserID); holder = String((d && d.payoutRecipientName) || ""); } catch (e) {} }
  if (!holder) holder = String(user.Name || "");
  return info ? {method: info.method, account: info.account, holder: holder} : null;
}
/** Approved daily bonus goes straight into the courier's in-app balance (idempotent per courier + day). */
function bonusCreditToBalance_(courierID, date, amount) {
  const ref = "daily-bonus-" + String(date).slice(0, 10);
  if (readTable_(APP.SHEETS.LEDGER).some(l => String(l.UserID) === String(courierID) && String(l.Reference) === ref)) return;
  balanceMove_(String(courierID), "BONUS", num_(amount), "", "", ref);
}
/** What the courier's "request your bonus" button needs on the home card and wallet. */
function bonusClaimView_(user, orders, myToday) {
  const today = cairoDay_(new Date().toISOString());
  const rows = readTable_(APP.SHEETS.BONUS).filter(b => String(b.CourierID) === String(user.UserID));
  const todayRow = rows.find(b => String(b.Date).slice(0, 10) === today);
  return {
    eligible: Number(myToday) >= APP.BONUS_MIN_ORDERS && !todayRow,
    requested: !!todayRow, status: todayRow ? String(todayRow.Status) : "",
    count: Number(myToday) || 0,
    amount: APP.DAILY_BONUS, target: APP.BONUS_MIN_ORDERS,
    history: rows.slice(-8).reverse().map(b => ({date: String(b.Date).slice(0, 10), amount: num_(b.BonusAmount), status: String(b.Status)}))
  };
}
/** The courier asks for today's daily bonus after reaching the target; the admin approves it from the rewards group. */
function courierRequestBonus(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  return withLock_(() => {
    const today = cairoDay_(new Date().toISOString());
    const orders = readTable_(APP.SHEETS.ORDERS);
    const n = dayCounts_(orders, today, true, true)[user.UserID] || 0;
    if (n < APP.BONUS_MIN_ORDERS) throw new Error("لسه باقي " + (APP.BONUS_MIN_ORDERS - n) + " أوردر على الهدف.");
    if (readTable_(APP.SHEETS.BONUS).some(b => String(b.CourierID) === String(user.UserID) && String(b.Date).slice(0, 10) === today)) throw new Error("طلبت مكافأة النهارده بالفعل.");
    appendStrict_(APP.SHEETS.BONUS, {Date: today, CourierID: String(user.UserID), DeliveredOrders: n, BonusAmount: APP.DAILY_BONUS, Status: "PendingApproval", ApprovedAt: ""});
    return {success: true, amount: APP.DAILY_BONUS};
  });
}
function finalizeBonuses_() {
  const activation=Number(PropertiesService.getScriptProperties().getProperty("DAILY_BONUS_LAUNCH_AT_MS"));
  if(!Number.isFinite(activation)||activation<=0)return;
  // Do not take the global script lock on every dashboard/earnings load: closing finished days is a
  // daily job, so once every ten minutes is enough and keeps reads from queueing behind the lock.
  const FIN_MS = 10 * 60 * 1000;
  if (Date.now() - Number(PropertiesService.getScriptProperties().getProperty("BONUS_FINALIZE_AT_MS") || 0) < FIN_MS) return;
  ogReadScope211_=null;
  withLock_(() => {
    const props=PropertiesService.getScriptProperties();
    const launchAt=Number(props.getProperty("DAILY_BONUS_LAUNCH_AT_MS"));
    if(!Number.isFinite(launchAt)||launchAt<=0)return;
    if (Date.now() - Number(props.getProperty("BONUS_FINALIZE_AT_MS") || 0) < FIN_MS) return;
    const orders=readTable_(APP.SHEETS.ORDERS).filter(o=>!bool_(o.IsDemo));
    const today=cairoDay_(new Date().toISOString());
    const cutoff=cairoDay_(new Date(Date.now()-14*86400000).toISOString());
    const done={};
    readTable_(APP.SHEETS.BONUS).forEach(b=>{
      if(b.CourierID)done[String(b.Date).slice(0,10)+"|"+String(b.CourierID)]=true;
    });
    const days={};
    orders.forEach(o=>{
      courierCreditEvents_(o,true).forEach(e=>{
        if(Date.parse(e.at)<launchAt)return;
        const day=cairoDay_(e.at);
        if(day&&day<today&&day>=cutoff)days[day]=true;
      });
    });
    Object.keys(days).sort().forEach(day=>{
      const counts=bonusLaunchCounts_(orders,day,launchAt);
      Object.keys(counts).sort().forEach(id=>{
        const key=day+"|"+id;
        if(counts[id]<bonusTargetForDay220_(day)||done[key])return;
        appendStrict_(APP.SHEETS.BONUS,{Date:day,CourierID:id,DeliveredOrders:counts[id],BonusAmount:APP.DAILY_BONUS,Status:"PendingApproval",ApprovedAt:""});
        done[key]=true;
      });
    });
    try { props.setProperty("BONUS_FINALIZE_AT_MS", String(Date.now())); } catch (e) {}
  });
}

// ---------- fines, unassign, trip names, location ----------

/** Weight pricing. Missing weight means the base tier (old clients). Whole kilograms 1 to 20 only. */
/** Heavy parcels (above the base weight): the platform keeps 20% of the total shipping fee, the courier gets the rest. */
function weightHeavySplit_(wp) {
  if (wp && wp.extra > 0) { wp.platform = round2_(wp.fee * 0.2); wp.courier = round2_(wp.fee - wp.platform); }
  return wp;
}
function weightPricing_(raw) {
  let kg = APP.WEIGHT_BASE_KG;
  if (raw !== undefined && raw !== null && raw !== "") {
    kg = Number(raw);
    if (!isFinite(kg) || Math.floor(kg) !== kg || kg < 1 || kg > APP.WEIGHT_MAX_KG) {
      throw new Error("الوزن لازم يكون رقم صحيح من 1 إلى " + APP.WEIGHT_MAX_KG + " كجم. لم يتم حفظ الأوردر.");
    }
  }
  const extra = Math.max(0, kg - APP.WEIGHT_BASE_KG);
  return {kg: kg, extra: extra,
    fee: APP.SHIPPING_FEE + extra * APP.WEIGHT_EXTRA_FEE,
    courier: APP.COURIER_PROFIT + extra * APP.WEIGHT_EXTRA_COURIER,
    platform: APP.PLATFORM_FEE + extra * APP.WEIGHT_EXTRA_PLATFORM};
}
/** The platform commission recorded on one order (20 for the base tier and for legacy rows). */
function orderPlatformFee_(o) {
  const p = num_(o && o.PlatformFee);
  return p > 0 ? p : APP.PLATFORM_FEE;
}

/** What this order actually reserved as commission: the recorded amount, else the order's own fee,
 *  and never more than the ledger still holds for the order. A blank CommissionHeld used to fall back
 *  to the global default fee, which over-charged orders with their own fee and blocked the settlement. */
function commissionDeductAmount_(order) {
  const recorded = num_(order && order.CommissionHeld);
  const fee = recorded > 0 ? recorded : orderPlatformFee_(order);
  let net = 0;
  try { net = ogOrderNetHeld232_(order.OrderID, order.CourierID); } catch (e) { net = 0; }
  if (net > 0) return round2_(Math.min(fee, net));
  return round2_(fee);
}

/** True when this order's commission was already taken from the courier's wallet for the same reason.
 *  The money write and the order's "accrued" flag are two separate writes: if the flag write fails after
 *  the money moved, a retry used to charge the courier a second time. The ledger row is the record. */
function commissionAlreadyDeducted_(orderID, userID, reference) {
  if (!orderID || !userID) return false;
  try {
    return readTable_(APP.SHEETS.LEDGER).some(l =>
      String(l.OrderID) === String(orderID) && String(l.UserID) === String(userID) &&
      String(l.Type) === "DEDUCT" && String(l.Reference) === String(reference));
  } catch (e) { return false; }
}

function createFine_(userID, orderID, tripID, type, amount) {
  // Esraa's rule (Dec 1): a fine is taken from the wallet balance immediately, as much as the balance covers.
  // The covered part is recorded as a Paid fine with a ledger row; only the uncovered remainder stays Active (debt).
  amount = round2_(amount);
  let covered = 0;
  try {
    const u = authFindUserByID_(userID);
    const bal = u ? round2_(u.Balance) : 0;
    covered = round2_(Math.min(Math.max(bal, 0), amount));
  } catch (e) { covered = 0; }
  let paidID = "", activeID = "";
  if (covered > 0) {
    paidID = newID_("FIN");
    appendStrict_(APP.SHEETS.FINES, {
      FineID: paidID, UserID: userID, OrderID: orderID || "", TripID: tripID || "",
      Type: type, Amount: covered, Status: "Paid", CreatedAt: authNow_(),
      ReviewedAt: authNow_(), ReviewNote: "auto-deducted from balance"
    });
    try {
      balanceMove_(userID, "FINE", covered, orderID || "", tripID || "", "FINE:" + paidID);
    } catch (e2) {
      updateRowWhere_(APP.SHEETS.FINES, function (x) { return String(x.FineID) === String(paidID); }, {Status: "Void", ReviewNote: "deduction failed"});
      covered = 0; paidID = "";
    }
  }
  let rest = round2_(amount - covered);
  // Cap on unpaid fines (CAP_MODE "TRIM" shrinks the new fine to fit, "SKIP" adds nothing once the cap is reached; "" = off).
  if (rest > 0 && APP.FINE.CAP_MODE) {
    const room = Math.max(0, round2_(APP.FINE.UNPAID_CAP - ogFinesTotal_(userID)));
    if (rest > room) rest = APP.FINE.CAP_MODE === "TRIM" ? room : 0;
  }
  if (rest > 0) {
    activeID = newID_("FIN");
    appendStrict_(APP.SHEETS.FINES, {
      FineID: activeID, UserID: userID, OrderID: orderID || "", TripID: tripID || "",
      Type: type, Amount: rest, Status: "Active", CreatedAt: authNow_(),
      ReviewedAt: "", ReviewNote: ""
    });
  }
  if (userID && (rest > 0 || covered > 0)) ogPushQueue_(() => sendPush_({eventId: "fine-" + (activeID || paidID), userID: String(userID), orderRef: String(orderID || ""), orderId: String(orderID || ""),
    open: "order_details", stage: "general", occurredAt: Date.now(), title: "اتسجلت عليك غرامة " + round2_(covered + rest) + " ج",
    body: (type === "WAIT_TIMEOUT" ? "المندوب استنى أكتر من " + APP.WAIT.LEAVE_MINUTES + " دقايق. " : "") + (covered > 0 ? "اتخصم " + covered + " ج من محفظتك. " : "") +
      (rest > 0 ? "عليك " + rest + " ج. " : "") + "لو الغرامات غير المدفوعة وصلت " + APP.FINE.MERCHANT_BLOCK_AT + " ج مش هتقدر تضيف أوردرات."}));
  return activeID || paidID;
}

/** The 20 EGP pickup-wait fine on the owner, 15 of it to the courier who waited. Once per pickup stop of a trip. */
function pickupWaitFine_(courierID, o) {
  createFine_(String(o.MerchantID), o.OrderID, o.TripID, "WAIT_TIMEOUT", APP.FINE.MERCHANT_WAIT);
  const ref = "merchant-wait-fee-share:" + String(o.TripID);
  if (!readTable_(APP.SHEETS.LEDGER).some(l => String(l.OrderID) === String(o.OrderID) && String(l.Reference) === ref))
    balanceMove_(courierID, "TOPUP", APP.FINE.MERCHANT_WAIT_COURIER_SHARE, o.OrderID, o.TripID, ref);
}
/** The wait fine also counts when the courier stayed and took the order after the 10 minutes. The first pickup at the stop decides. */
function pickupLateFine_(o, user) {
  const ms = Date.now() - Date.parse(String(o.PickupArrivedAt || ""));
  if (!isFinite(ms) || ms < APP.WAIT.LEAVE_MINUTES * 60000) return false;
  const key = pickupWaitKey_(o);
  if (readTable_(APP.SHEETS.ORDERS).some(x => String(x.OrderID) !== String(o.OrderID) && String(x.TripID) === String(o.TripID) && x.PickedUpAt &&
    pickupWaitKey_(x) === key)) return false;
  if (readTable_(APP.SHEETS.FINES).some(f => String(f.OrderID) === String(o.OrderID) && String(f.TripID) === String(o.TripID) && String(f.Type) === "WAIT_TIMEOUT")) return false;
  pickupWaitFine_(user.UserID, o);
  return true;
}

/** Puts an assigned order back in the open pool and returns the held commission to the courier. */
function unassignOrder_(order, reason) {
  if (order.SettlementProofRef || order.SettlementProofFileID) {
    throw new Error("المندوب حوّل مبلغ البضاعة مقدمًا لهذا الأوردر، فلا يمكن إرجاعه للمتاح. تواصل مع الإدارة.");
  }
  const ogCancelNet232_ = ogOrderNetHeld232_(order.OrderID, order.CourierID);
  if (ogCancelNet232_ > 0) {
    ogAssertUserLedgerConsistent232_(order.CourierID);
    balanceMove_(order.CourierID, "RELEASE", ogCancelNet232_,
      order.OrderID, order.TripID, reason);
  }
  updateOrder_(order.OrderID, {
    Status: "New", CourierID: "", TripID: "", AssignedAt: "", SettlementMethod: "",
    SettlementTiming: "", SettlementStatus: "", CommissionHeld: "", CommissionStatus: "", CommissionFree: "",
    PickupArrivedAt: "", PickupArrivedLat: "", PickupArrivedLng: "", PickupLeftAt: "", NavPickupAt: "", NavDoorAt: ""
  });
}

function nextTripName_() {
  const n = readTable_(APP.SHEETS.TRIPS).length + 1;
  return "رحلة رقم " + n;
}

function coordsFromUrl_(url) {
  const s = String(url || "");
  const m = s.match(/@(-?\d{1,2}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)/) ||
    s.match(/[?&](?:q|ll|query|destination)=(-?\d{1,2}(?:\.\d+)?)(?:,|%2C)(-?\d{1,3}(?:\.\d+)?)/) ||
    s.match(/!3d(-?\d{1,2}(?:\.\d+)?)!4d(-?\d{1,3}(?:\.\d+)?)/) ||
    s.match(/^\s*(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)\s*$/);
  if (!m) return null;
  const lat = Number(m[1]), lng = Number(m[2]);
  if (!(lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180)) return null;
  return {lat: lat, lng: lng};
}

function haversineKm_(a, b) {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

// ---------- Geoapify (address suggestions + road routing) ----------
// The API key lives ONLY in Script Properties (GEOAPIFY_API_KEY), never in this file or in any page. Without the key every
// function below does nothing and the app behaves as before. GEOAPIFY_DAILY_CAP (Script Property, optional) limits the number of
// REQUESTS this script sends per Cairo day. It is a request counter, not a credit guarantee: the credit cost of each
// request type must be checked against the Geoapify plan before relying on it.
const GEO = {
  BASE: "https://api.geoapify.com/v1/",
  DEFAULT_DAILY_CAP: 2000,
  SOURCE_CAP: {sug: 600, route: 1200, rev: 200}, // per Cairo day, inside the daily cap. Usage is recorded in GEO_SRC_<source>_<day>
  MAX_DAILY_CAP: 2500, // hard ceiling below the Free plan's 3000 credits per day; the same project may be used outside this script
  MAX_PER_SECOND: 4, // provider limit is 5 requests per second
  SUGGEST_LIMIT: 5,
  USER_PER_MINUTE: 30,
  SUGGEST_CACHE_SECONDS: 21600, // same text + same area: reuse for 6 hours (script-cache ceiling)
  SUGGEST_MISS_SECONDS: 300, // short memory of a real "nothing found" so repeat misses skip the provider
  REVERSE_CACHE_SECONDS: 21600, // a spot's readable label is stable; the key rounds coords to about 100 m
  REVERSE_MISS_SECONDS: 120,
  ROUTE_CACHE_SECONDS: 21600 // fixed-point road results are stable within a day (no traffic data in this plan)
};

function geoKey_() {
  try { return String(PropertiesService.getScriptProperties().getProperty("GEOAPIFY_API_KEY") || "").trim(); } catch (e) { return ""; }
}

// Returns true and counts one credit if the daily cap still has room. The counter is per Cairo day.
let GEO_BUSY_ = false; // this request could not count a route in time: busy, not failed, so nothing about it is remembered
function geoSpend_(units, src) {
  units = Math.max(1, Math.floor(Number(units) || 1)); // counts REQUESTS (1 credit each for autocomplete and for a route under 500 km), not verified credits
  const props = PropertiesService.getScriptProperties();
  const cap = Math.min(GEO.MAX_DAILY_CAP, Math.max(1, Math.floor(Number(props.getProperty("GEOAPIFY_DAILY_CAP")) || GEO.DEFAULT_DAILY_CAP)));
  const key = "GEO_USED_" + Utilities.formatDate(new Date(), APP.TIMEZONE, "yyyyMMdd");
  const lock = ogInnerLock_();
  try { lock.waitLock(src === "route" ? 10000 : 3000); } catch (e) { GEO_BUSY_ = true; return false; }
  try {
    const used = Number(props.getProperty(key)) || 0;
    if (used + units > cap) return false;
    if (src) { // per-source soft cap + usage record, so one feature cannot eat the whole day
      const sk = "GEO_SRC_" + src + "_" + key.slice(9), su = Number(props.getProperty(sk)) || 0, sc = GEO.SOURCE_CAP[src] || cap;
      if (su + units > sc) return false;
      props.setProperty(sk, String(su + units));
    }
    props.setProperty(key, String(used + units));
    return true;
  } finally { lock.releaseLock(); }
}

function geoUserAllowed_(userID) {
  const lock = ogInnerLock_();
  try { lock.waitLock(3000); } catch (e) { return false; }
  try {
    const cache = CacheService.getScriptCache();
    const key = "GEOQ_" + userID + "_" + Math.floor(Date.now() / 60000);
    const n = Number(cache.get(key)) || 0;
    if (n >= GEO.USER_PER_MINUTE) return false;
    cache.put(key, String(n + 1), 120);
    return true;
  } finally { lock.releaseLock(); }
}

// One slot per ACTUAL provider request. The provider allows 5 requests per second for the whole project; stay at the ceiling
// (GEO.MAX_PER_SECOND) by waiting for the next second when it is full. Gives up (false) after a few tries or when the lock is busy.
function geoSlot_() {
  for (let tries = 0; tries < 4; tries++) {
    const lock = ogInnerLock_();
    try { lock.waitLock(3000); } catch (e) { return false; }
    let wait = 0;
    try {
      const cache = CacheService.getScriptCache();
      const sk = "GEOS_" + Math.floor(Date.now() / 1000);
      const n = Number(cache.get(sk)) || 0;
      if (n < GEO.MAX_PER_SECOND) { cache.put(sk, String(n + 1), 10); return true; }
      wait = 1000 - (Date.now() % 1000) + 20;
    } finally { lock.releaseLock(); }
    Utilities.sleep(wait);
  }
  return false;
}

function geoFetchJson_(url) {
  if (!geoSlot_()) return null;
  try {
    const res = UrlFetchApp.fetch(url, {muteHttpExceptions: true});
    if (res.getResponseCode() !== 200) return null;
    return JSON.parse(res.getContentText());
  } catch (e) { return null; }
}

// Parse Geoapify autocomplete JSON into {label, lat, lon}, keeping only points inside Egypt.
function geoParseSuggestions_(body, lim) {
  const rows = (body && body.results) || [];
  const out = [];
  rows.forEach(r => {
    const lat = Number(r.lat), lon = Number(r.lon);
    const label = String(r.formatted || "").trim();
    if (label && pickupInEgypt_(lat, lon)) out.push({label: label.slice(0, 200), lat: Number(lat.toFixed(6)), lon: Number(lon.toFixed(6)), level: String(r.result_type || "unknown").slice(0, 30)});
  });
  return out.slice(0, lim || GEO.SUGGEST_LIMIT);
}

// Free address search (Photon, OpenStreetMap data, no key). Primary source; Geoapify stays as a fallback.
function geoPhotonFetch_(url) {
  try {
    const res = UrlFetchApp.fetch(url, {muteHttpExceptions: true, headers: {"User-Agent": "ordergy-app/1.0"}});
    if (res.getResponseCode() !== 200) return null;
    return JSON.parse(res.getContentText());
  } catch (e) { return null; }
}
function geoPhotonLabel_(p) {
  const parts = [], seen = {};
  [p.name, (p.housenumber ? p.street + " " + p.housenumber : p.street), p.district, p.locality, p.city, p.state].forEach(x => {
    x = String(x || "").trim();
    if (x && !seen[x]) { seen[x] = 1; parts.push(x); }
  });
  return parts.join("، ").slice(0, 200);
}
function geoPhotonItems_(body, lim) {
  const out = [], seen = {};
  ((body && body.features) || []).forEach(f => {
    const p = f.properties || {}, c = (f.geometry && f.geometry.coordinates) || [];
    const lon = Number(c[0]), lat = Number(c[1]);
    if (String(p.countrycode || "").toUpperCase() !== "EG" || !pickupInEgypt_(lat, lon)) return;
    const label = geoPhotonLabel_(p);
    if (!label || seen[label]) return;
    seen[label] = 1;
    out.push({label: label, lat: Number(lat.toFixed(6)), lon: Number(lon.toFixed(6)), level: String(p.type || "place").slice(0, 30)});
  });
  return out.slice(0, lim || 8);
}
function geoPhotonSuggest_(text, lat, lon) {
  const url = "https://photon.komoot.io/api/?q=" + encodeURIComponent(text) + "&lat=" + lat + "&lon=" + lon + "&limit=10&bbox=24.6,21.9,36.95,31.7";
  const body = geoPhotonFetch_(url);
  return body ? geoPhotonItems_(body, 8) : null;
}
function geoPhotonReverse_(lat, lon) {
  const body = geoPhotonFetch_("https://photon.komoot.io/reverse?lat=" + lat.toFixed(6) + "&lon=" + lon.toFixed(6) + "&limit=1");
  if (!body) return null;
  const it = geoPhotonItems_(body, 1)[0];
  return it ? it.label : "";
}

// Address suggestions for merchants/personal accounts while typing a pickup or delivery address.
function geoNormAddr_(t){var d="٠١٢٣٤٥٦٧٨٩";t=String(t||"").replace(/[٠-٩]/g,function(c){return String(d.indexOf(c))}).replace(/[،,.\-_\/]+/g," ");t=t.replace(/(^|\s)ش(?=\s|$)/g,"$1شارع").replace(/(^|\s)ميدان(?=\s)/g,"$1ميدان").replace(/\s+/g," ").trim();return t}
function geoQueryVariants_(text){var n=geoNormAddr_(text),out=[n];var parts=n.split(/\s+(?:متفرع من|متفرعه من|متفرعة من|بجوار|بجانب|بالقرب من|قدام|عند|من)\s+/);var head=parts[0],tail=parts.slice(1).join(" ");var hw=head.replace(/^\d+\s+/,"").replace(/\s+\d+$/,"");if(tail){out.push(tail);var tw=tail.split(" ");if(tw.length>2)out.push(tw.slice(0,2).join(" "));if(tw.length>2)out.push(tw.slice(-2).join(" "))}if(hw&&hw!==n)out.push(hw);var seen={},r=[];out.forEach(function(q){q=q.trim();if(q.length>=3&&!seen[q]){seen[q]=1;r.push(q)}});return r.slice(0,2)}
function geoKeepSuggestion_(it){return it&&it.level!=="postcode"&&!/(^|[\s،,])\d{5}([\s،,]|$)/.test(it.label)}

// Pasted Google Maps share link -> coordinates. Free: follows redirects of short links, no API credits.
function geoParseMapsCoords_(u){
  u = String(u || "");
  try { u = decodeURIComponent(u); } catch (e) {}
  const pats = [/@(-?\d{1,3}\.\d+),(-?\d{1,3}\.\d+)/, /!3d(-?\d{1,3}\.\d+)!4d(-?\d{1,3}\.\d+)/, /[?&](?:q|ll|query|destination|center|daddr)=(-?\d{1,3}\.\d+)[,+ ]\s*(-?\d{1,3}\.\d+)/];
  for (let i = 0; i < pats.length; i++) {
    const m = u.match(pats[i]);
    if (m) { const lat = Number(m[1]), lon = Number(m[2]); if (pickupInEgypt_(lat, lon)) return {lat: Number(lat.toFixed(6)), lon: Number(lon.toFixed(6))}; }
  }
  return null;
}
function geoResolveMapsLink_(raw){
  const m = String(raw || "").match(/https?:\/\/[^\s]+/i);
  if (!m) return null;
  let url = m[0].replace(/[)\]}>,.،]+$/, "");
  if (!/^https?:\/\/([a-z0-9-]+\.)*(google\.[a-z.]+|goo\.gl|g\.co|maps\.app\.goo\.gl|app\.goo\.gl)(\/|$)/i.test(url)) return null;
  let hit = geoParseMapsCoords_(url);
  for (let i = 0; i < 5 && !hit; i++) {
    let r;
    try { r = UrlFetchApp.fetch(url, {followRedirects: false, muteHttpExceptions: true}); } catch (e) { return null; }
    const code = r.getResponseCode();
    const h = r.getHeaders() || {};
    const loc = h.Location || h.location || "";
    if (code >= 300 && code < 400 && loc) { url = /^https?:/i.test(loc) ? loc : "https://www.google.com" + loc; hit = geoParseMapsCoords_(url); continue; }
    if (code === 200) { const body = String(r.getContentText() || "").slice(0, 200000); hit = geoParseMapsCoords_(body.replace(/\\u003d/g, "=").replace(/\\u0026/g, "&")); if (!hit) { const mm = body.match(/\[null,null,(-?\d{1,3}\.\d+),(-?\d{1,3}\.\d+)\]/); if (mm) { const la = Number(mm[1]), lo = Number(mm[2]); if (pickupInEgypt_(la, lo)) hit = {lat: Number(la.toFixed(6)), lon: Number(lo.toFixed(6))}; } } }
    break;
  }
  return hit;
}
// Google results through Apps Script's built-in Maps service: no API key, Arabic, biased to Egypt and the user's area.
// Any failure (quota, service error) returns null and the caller falls back to the previous providers.
function geoGoogleSuggest_(text, lat, lon) {
  try {
    const g = Maps.newGeocoder().setRegion("eg").setLanguage("ar");
    const la = Number(lat), lo = Number(lon), d = 0.6;
    if (isFinite(la) && isFinite(lo)) g.setBounds(la - d, lo - d, la + d, lo + d);
    const res = g.geocode(String(text || "").slice(0, 120));
    if (!res || res.status !== "OK" || !res.results || !res.results.length) return null;
    const out = [];
    res.results.forEach(function (r) {
      const loc = r && r.geometry && r.geometry.location;
      if (!loc || !pickupInEgypt_(Number(loc.lat), Number(loc.lng))) return;
      const label = String(r.formatted_address || "").replace(/[،,]\s*مصر\s*$/, "").replace(/\s+/g, " ").trim();
      if (!label) return;
      if (out.some(function (x) { return x.label === label; })) return;
      out.push({label: label, lat: Number(Number(loc.lat).toFixed(6)), lon: Number(Number(loc.lng).toFixed(6)), level: "google"});
    });
    return out.slice(0, 6);
  } catch (e) { return null; }
}
function geoSuggest(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const rawLink = String(data.text || "").trim().slice(0, 600);
  if (/(google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google|g\.co\/kgs|share\.google)/i.test(rawLink)) {
    const ll = geoResolveMapsLink_(rawLink);
    if (ll) return {success: true, enabled: true, items: [{label: "موقع من لينك جوجل ماب (" + ll.lat + ", " + ll.lon + ")", lat: ll.lat, lon: ll.lon, level: "link"}], link: true};
    return {success: true, enabled: true, items: [], link: true, linkFailed: true};
  }
  const key = geoKey_();
  const text = String(data.text || "").trim().slice(0, 120);
  if (text.length < 3) return {success: true, enabled: true, items: []};
  if (!geoUserAllowed_(user.UserID)) return {success: true, enabled: true, items: [], limited: true};
  const bLat = Number(data.biasLat), bLng = Number(data.biasLng);
  const hasBias = data.biasLat !== undefined && data.biasLat !== null && data.biasLat !== "" && pickupInEgypt_(bLat, bLng);
  const bias = hasBias ? bLng + "," + bLat : "31.2,30.03"; // default: Giza/Cairo
  const variants = geoQueryVariants_(text);
  const sugCache = CacheService.getScriptCache();
  const sugSig = variants.join("|") + "|" + bias;
  const sugKey = "SUGV_" + dispatchKey_(sugSig);
  try {
    const h = JSON.parse(sugCache.get(sugKey) || "null");
    if (h && h.sig === sugSig && typeof h.at === "number" && Date.now() >= h.at) {
      const age = Date.now() - h.at;
      if (Array.isArray(h.items) && h.items.length && age < GEO.SUGGEST_CACHE_SECONDS * 1000) return {success: true, enabled: true, items: h.items, query: h.query || "", cached: true};
      if (Array.isArray(h.items) && !h.items.length && age < GEO.SUGGEST_MISS_SECONDS * 1000) return {success: true, enabled: true, items: [], cached: true};
    }
  } catch (e) { /* cache failure never blocks a lookup */ }
  let failed = false, tried = 0;
  const pb = bias.split(",");
  for (let i = 0; i < variants.length; i++) {
    const gg = geoGoogleSuggest_(variants[i], pb[1], pb[0]);
    if (gg && gg.length) {
      try { sugCache.put(sugKey, JSON.stringify({sig: sugSig, at: Date.now(), items: gg, query: i === 0 ? "" : variants[i]}), GEO.SUGGEST_CACHE_SECONDS); } catch (e) {}
      return {success: true, enabled: true, items: gg, query: i === 0 ? "" : variants[i], src: "google"};
    }
  }
  for (let i = 0; i < variants.length; i++) {
    const ph = geoPhotonSuggest_(variants[i], pb[1], pb[0]);
    if (ph && ph.length) {
      try { sugCache.put(sugKey, JSON.stringify({sig: sugSig, at: Date.now(), items: ph, query: i === 0 ? "" : variants[i]}), GEO.SUGGEST_CACHE_SECONDS); } catch (e) {}
      return {success: true, enabled: true, items: ph, query: i === 0 ? "" : variants[i], src: "photon"};
    }
  }
  if (!key) return {success: true, enabled: true, items: []};
  for (let i = 0; i < variants.length; i++) {
    if (!geoSpend_(1, "sug")) return {success: true, enabled: false, items: [], capped: true};
    tried++;
    const url = GEO.BASE + "geocode/autocomplete?text=" + encodeURIComponent(variants[i]) + "&filter=countrycode:eg&lang=ar&limit=8&format=json&bias=proximity:" + bias;
    const body = geoFetchJson_(url + "&apiKey=" + encodeURIComponent(key));
    if (!body) { failed = true; continue; }
    const items = geoParseSuggestions_(body, 8).filter(geoKeepSuggestion_).slice(0, GEO.SUGGEST_LIMIT);
    if (items.length) {
      try { sugCache.put(sugKey, JSON.stringify({sig: sugSig, at: Date.now(), items: items, query: i === 0 ? "" : variants[i]}), GEO.SUGGEST_CACHE_SECONDS); } catch (e) {}
      return {success: true, enabled: true, items: items, query: i === 0 ? "" : variants[i]};
    }
  }
  if (failed && tried === 1) return {success: true, enabled: true, items: [], error: true};
  if (!failed) { try { sugCache.put(sugKey, JSON.stringify({sig: sugSig, at: Date.now(), items: []}), GEO.SUGGEST_MISS_SECONDS); } catch (e) {} }
  return {success: true, enabled: true, items: []};
}

// Readable Arabic address for a point the merchant picked with "use my location". One provider request, same key, same caps
// and per-user limit as geoSuggest. The coordinates go only to Geoapify (already the address provider) and are not stored here.
function geoReverse(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const key = geoKey_();
  const lat = Number(data.lat), lng = Number(data.lng);
  if (!pickupInEgypt_(lat, lng)) return {success: true, enabled: true, label: ""};
  if (!geoUserAllowed_(user.UserID)) return {success: true, enabled: true, label: "", limited: true};
  const revCache = CacheService.getScriptCache();
  const revKey = "REVV_" + lat.toFixed(3) + "_" + lng.toFixed(3);
  try {
    const h = JSON.parse(revCache.get(revKey) || "null");
    if (h && typeof h.at === "number" && Date.now() >= h.at) {
      const age = Date.now() - h.at;
      if (h.label && age < GEO.REVERSE_CACHE_SECONDS * 1000) return {success: true, enabled: true, label: h.label, cached: true};
      if (!h.label && age < GEO.REVERSE_MISS_SECONDS * 1000) return {success: true, enabled: true, label: "", cached: true};
    }
  } catch (e) { /* cache failure never blocks a lookup */ }
  const phl = geoPhotonReverse_(lat, lng);
  if (phl && phl.indexOf("،") >= 0) {
    try { revCache.put(revKey, JSON.stringify({at: Date.now(), label: phl}), GEO.REVERSE_CACHE_SECONDS); } catch (e) {}
    return {success: true, enabled: true, label: phl, src: "photon"};
  }
  if (!key) return {success: true, enabled: true, label: phl || ""};
  if (!geoSpend_(1, "rev")) return {success: true, enabled: true, label: phl || "", capped: true};
  const url = GEO.BASE + "geocode/reverse?lat=" + encodeURIComponent(lat.toFixed(6)) + "&lon=" + encodeURIComponent(lng.toFixed(6)) +
    "&lang=ar&format=json&apiKey=" + encodeURIComponent(key);
  const body = geoFetchJson_(url);
  const r = body && body.results && body.results[0];
  const label = r ? String(r.formatted || "").trim().slice(0, 200) : (phl || "");
  if (body) { try { revCache.put(revKey, JSON.stringify({at: Date.now(), label: label}), label ? GEO.REVERSE_CACHE_SECONDS : GEO.REVERSE_MISS_SECONDS); } catch (e) {} }
  return {success: true, enabled: true, label: label, error: !body};
}

// Road travel time in minutes between two points for a motorcycle. Returns null when unavailable
// (no key, cap reached, service error), so callers can fall back. Never throws.
function geoRoute_(from, to) {
  const r = geoRoutePoints_([from, to]);
  return r ? {minutes: r.minutes, line: r.line} : null;
}

// Road route through 2 or more points in the given order (motorcycle). Costs one request-credit per leg.
// Returns {minutes, legs: [minutes per leg], line} or null when there is no trusted numeric answer.
/** Road route from Google's built-in Maps service (no key; Apps Script quota). Used only when Geoapify has no answer. Never throws. */
function geoPolylineDecode_(str) {
  const out = []; let i = 0, lat = 0, lng = 0;
  while (i < str.length) {
    let b, shift = 0, res = 0;
    do { b = str.charCodeAt(i++) - 63; res |= (b & 31) << shift; shift += 5; } while (b >= 32);
    lat += (res & 1) ? ~(res >> 1) : (res >> 1);
    shift = 0; res = 0;
    do { b = str.charCodeAt(i++) - 63; res |= (b & 31) << shift; shift += 5; } while (b >= 32);
    lng += (res & 1) ? ~(res >> 1) : (res >> 1);
    out.push([lat / 1e5, lng / 1e5]);
  }
  return out;
}
function geoRouteGoogle_(points) {
  try {
    if (!Array.isArray(points) || points.length < 2 || points.length > 25) return null;
    const last = points[points.length - 1];
    const f = Maps.newDirectionFinder().setLanguage("ar").setRegion("eg").setMode(Maps.DirectionFinder.Mode.DRIVING)
      .setOrigin(points[0].lat, points[0].lng).setDestination(last.lat, last.lng);
    for (let i = 1; i < points.length - 1; i++) f.addWaypoint(points[i].lat + "," + points[i].lng);
    const d = f.getDirections();
    const r = d && d.status === "OK" && d.routes && d.routes[0];
    if (!r || !r.legs || !r.legs.length || !r.overview_polyline || !r.overview_polyline.points) return null;
    const legSeconds = r.legs.map(l => Number(l && l.duration && l.duration.value));
    if (legSeconds.some(x => !isFinite(x) || x < 0)) return null;
    const sec = legSeconds.reduce((t, x) => t + x, 0);
    const all = geoPolylineDecode_(r.overview_polyline.points);
    const step = Math.max(1, Math.ceil(all.length / 120)), line = [];
    for (let n = 0; n < all.length; n += step) line.push([Number(all[n][0].toFixed(5)), Number(all[n][1].toFixed(5))]);
    const e = all[all.length - 1]; if (e) line.push([Number(e[0].toFixed(5)), Number(e[1].toFixed(5))]);
    return {minutes: Math.max(1, Math.round(sec / 60)), legs: legSeconds.map(x => Math.max(1, Math.round(x / 60))), line: line, seconds: sec, legSeconds: legSeconds};
  } catch (e) { Logger.log("google route: " + e); return null; }
}
function geoRoutePoints_(points) {
  const r = geoRoutePointsGeo_(points);
  if (r) return r;
  return geoRouteGoogle_(points);
}
function geoRoutePointsGeo_(points) {
  if (!geoKey_() || !Array.isArray(points) || points.length < 2 || points.length > SPV.ROUTE_MAX_STOPS + 1) return null;
  if (!geoSpend_(points.length - 1, "route")) return null;
  // Long routes are asked in pieces of up to 9 points; each piece starts at the last point of the previous one.
  const parts = [];
  for (let i = 0; i < points.length - 1; i += 8) {
    const r = geoRouteChunk_(points.slice(i, Math.min(points.length, i + 9)));
    if (!r) return null;
    parts.push(r);
  }
  if (parts.length === 1) return parts[0];
  let all = [];
  parts.forEach(r => { all = all.concat(r.line); });
  const step = Math.max(1, Math.ceil(all.length / 120));
  const line = all.filter((x, n) => n % step === 0 || n === all.length - 1);
  return {minutes: parts.reduce((t, r) => t + r.minutes, 0), legs: parts.reduce((l, r) => l.concat(r.legs), []), seconds: parts.reduce((t,r)=>t+r.seconds,0), legSeconds: parts.reduce((l,r)=>l.concat(r.legSeconds),[]), line: line};
}

function geoRouteChunk_(points) {
  const key = geoKey_();
  if (!key || points.length < 2 || points.length > 9) return null;
  const url = GEO.BASE + "routing?waypoints=" + encodeURIComponent(points.map(p => p.lat + "," + p.lng).join("|")) +
    "&mode=motorcycle&format=json&apiKey=" + encodeURIComponent(key);
  const body = geoFetchJson_(url);
  // Only a real numeric duration counts. A failed, empty or malformed response must never turn into a trusted ETA.
  const first = body && Array.isArray(body.results) ? body.results[0] : null;
  const sec = first && typeof first === "object" ? first.time : null;
  if (typeof sec !== "number" || !isFinite(sec) || sec < 0) return null;
  const legs = [];
  if (Array.isArray(first.legs)) {
    first.legs.forEach(l => { if (l && typeof l.time === "number" && isFinite(l.time) && l.time >= 0) legs.push(Math.max(1, Math.round(l.time / 60))); });
  }
  // Road line for the map: geometry is a list (one per leg) of lists of {lat, lon}. Thinned; optional, never affects the ETA.
  let line = [];
  try {
    const parts = Array.isArray(first.geometry) ? first.geometry : [];
    const all = [];
    parts.forEach(g => { if (Array.isArray(g)) g.forEach(pt => all.push(pt)); });
    const step = Math.max(1, Math.ceil(all.length / 120));
    for (let n = 0; n < all.length; n += step) {
      const la = Number(all[n].lat), lo = Number(all[n].lon);
      if (isFinite(la) && isFinite(lo)) line.push([Number(la.toFixed(5)), Number(lo.toFixed(5))]);
    }
    const last = all[all.length - 1];
    if (last && isFinite(Number(last.lat)) && isFinite(Number(last.lon))) line.push([Number(Number(last.lat).toFixed(5)), Number(Number(last.lon).toFixed(5))]);
  } catch (e) { line = []; }
  const legSeconds=Array.isArray(first.legs)?first.legs.map(l=>l&&typeof l.time==="number"?l.time:NaN):[];
  return {minutes: Math.max(1, Math.round(sec / 60)), legs: legs, line: line, seconds:sec, legSeconds:legSeconds};
}

// Road travel time in minutes for a motorcycle, or null when no trusted answer exists. Never throws.
function geoRouteMinutes_(from, to) {
  const r = geoRoute_(from, to);
  return r ? r.minutes : null;
}

/**
 * Sender tracking ETA only. Reuse a successful road result for 60 seconds at the exact same coordinates.
 * No public-demo routing fallback: when Geoapify cannot answer, retain the explicitly rough estimate.
 * The sender-phone privacy gate calls geoRouteMinutes_ directly and is unaffected by this cache/fallback.
 */
function etaMinutes_(from, to) {
  const sig = JSON.stringify([from.lat, from.lng, to.lat, to.lng]);
  const key = "ETA_" + dispatchKey_(sig);
  let cache;
  try {
    cache = CacheService.getScriptCache();
    const h = JSON.parse(cache.get(key) || "null");
    if (h && h.sig === sig && typeof h.at === "number" && Date.now() >= h.at && Date.now() - h.at < 60000 &&
        h.value && (h.value.provider === "geoapify" || h.value.provider === "tomtom") && h.value.source === "route" &&
        typeof h.value.minutes === "number" && isFinite(h.value.minutes) && h.value.minutes >= 1) return h.value;
  } catch (e) { /* cache failure never prevents an ETA */ }
  let gr, prov = "geoapify";
  try { gr = tomtomRoute_(from, to); if (gr) prov = "tomtom"; } catch (e) { gr = null; }
  if (!gr) { try { gr = geoRoute_(from, to); } catch (e) { gr = null; } }
  if (gr && typeof gr.minutes === "number" && isFinite(gr.minutes) && gr.minutes >= 1) {
    const value = {minutes: gr.minutes, source: "route", provider: prov, line: gr.line};
    try { if (cache) cache.put(key, JSON.stringify({sig: sig, at: Date.now(), value: value}), 60); } catch (e) { /* ignore */ }
    return value;
  }
  const km = haversineKm_(from, to) * 1.4;
  return {minutes: Math.max(1, Math.round(km / 20 * 60)), source: "estimate"};
}

function locationKey_(tripID) {
  return "LOC_" + tripID;
}

// ---------- scheduled orders ----------

/** An order is due when it is not scheduled, or its scheduled time has arrived. */
function isDue_(o) {
  const f = String(o.ScheduledFor || "");
  if (!f) return true;
  const t = Date.parse(f);
  return isNaN(t) ? true : t <= Date.now();
}

// Display strings for a booked delivery. The sheet may hold Date cells (Google Sheets turns "2026-11-27" and "14:00" into dates), which
// would reach the pages as ISO text. ScheduledFor is the real timestamp, so the Cairo day and hour come from it. Nothing is written back.
function schedParts_(o) {
  const f = o && o.ScheduledFor ? new Date(o.ScheduledFor) : null;
  if (f && !isNaN(f.getTime())) {
    return {date: Utilities.formatDate(f, APP.TIMEZONE, "yyyy-MM-dd"), time: Utilities.formatDate(f, APP.TIMEZONE, "HH:mm")};
  }
  const plain = v => { const s = String(v || ""); return /^\d{4}-\d{2}-\d{2}T/.test(s) ? "" : s; };
  return {date: plain(o && o.ScheduledDate), time: plain(o && o.ScheduledTime)};
}

/** Reads the chosen day (yyyy-MM-dd) and hour (0-23) in Cairo time. Returns null for same-day delivery. */
function parseSchedule_(data) {
  if (String(data.deliveryMode || "today") !== "scheduled") return null;
  const day = String(data.scheduledDate || "").trim();
  if (data.scheduledHour === null || data.scheduledHour === undefined || String(data.scheduledHour).trim() === "") throw new Error("اختر ساعة الحجز.");
  const hour = Number(data.scheduledHour);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new Error("اختر يوم الحجز.");
  if (!isFinite(hour) || hour < 0 || hour > 23 || Math.floor(hour) !== hour) throw new Error("اختر ساعة الحجز.");
  const time = ("0" + hour).slice(-2) + ":00";
  const when = Utilities.parseDate(day + " " + time, APP.TIMEZONE, "yyyy-MM-dd HH:mm");
  if (isNaN(when.getTime()) || Utilities.formatDate(when, APP.TIMEZONE, "yyyy-MM-dd") !== day) throw new Error("يوم الحجز غير صحيح.");
  const ms = when.getTime() - Date.now();
  if (ms <= 0) throw new Error("موعد الحجز لازم يكون في المستقبل.");
  if (ms > 60 * 86400000) throw new Error("الحجز متاح حتى 60 يومًا قدام.");
  return {date: day, time: time, iso: when.toISOString()};
}

// ---------- public tracking + delivery code ----------

const CODE_MAX_ATTEMPTS = 5;

function newTrackToken_() {
  // Two random UUIDs without dashes: 64 hex characters, not guessable.
  return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, "");
}

function newDeliveryCode_() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

let TRACK_BASE_URL_ = null; // resolved once per execution, not once per order
function trackUrl_(token) {
  if (!token) return "";
  if (TRACK_BASE_URL_ === null) {
    try { TRACK_BASE_URL_ = ScriptApp.getService().getUrl() || ""; } catch (e) { TRACK_BASE_URL_ = ""; }
  }
  var base = TRACK_BASE_URL_ || "";
  if (base) return base + "?t=" + String(token);
  return "https://esoramadan7-commits.github.io/ordergy/t/?c=" + String(token).slice(0, 10);
}

// ---------- referrals (lifetime, one-sided) ----------

function newReferralCode_() {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const existing = new Set(readTable_(APP.SHEETS.USERS).map(u => String(u.ReferralCode || "")));
  for (let n = 0; n < 20; n++) {
    let code = "OG";
    for (let i = 0; i < 6; i++) code += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    if (!existing.has(code)) return code;
  }
  throw new Error("تعذر إنشاء كود إحالة. حاول مرة أخرى.");
}

/** Every user gets a personal referral code (created on first need). */
function ensureReferralCode_(user) {
  if (user.ReferralCode) return String(user.ReferralCode);
  const code = newReferralCode_();
  authUpdateUser_(user.UserID, {ReferralCode: code, UpdatedAt: authNow_()});
  return code;
}

/** Records 1 EGP for the referrer, once per order, only when the order has been settled. */
function accrueReferral_(order) {
  accrueReferralFor_(order, authFindUserByID_(order.MerchantID));
}

/** A referred courier's settled delivered order earns his referrer the same 1 EGP (lifetime, one-sided). */
function accrueCourierReferral_(order) {
  if (!order.CourierID) return;
  accrueReferralFor_(order, authFindUserByID_(order.CourierID));
}

function accrueReferralFor_(order, merchant) {
  if (!merchant || !merchant.ReferredBy) return;
  // Self-referral guard: no credit (and no message) when referrer and referred are the same person.
  const referrer = authFindUserByID_(merchant.ReferredBy);
  if (!referrer || String(referrer.UserID) === String(merchant.UserID) ||
      String(referrer.Phone) === String(merchant.Phone) ||
      (String(merchant.NationalID || "") && String(referrer.NationalID || "") === String(merchant.NationalID))) return;
  const rows = readTable_(APP.SHEETS.REFERRALS);
  if (rows.some(r => String(r.OrderID) === String(order.OrderID) && String(r.ReferredID) === String(merchant.UserID))) return;
  appendStrict_(APP.SHEETS.REFERRALS, {
    ReferralID: newID_("REF"), ReferrerID: merchant.ReferredBy, ReferredID: merchant.UserID,
    OrderID: order.OrderID, Amount: APP.REFERRAL_PER_ORDER, Status: "Accrued",
    CreatedAt: authNow_(), PaidAt: "", PayoutRef: ""
  });
}

// ---- New-registration notice: the "already seen" count lives on the server so a second device or a reinstall never replays or loses it ----
// People referred before this epoch count as already seen, so old signups never trigger an alert.
const REF_NOTICE_EPOCH_ = "2026-11-24T09:04:00.000Z";
function refSeenKey_(userID) { return "REFSEEN_" + userID; }
function refSeenBaseline_(user, usersRows) {
  const epoch = Date.parse(REF_NOTICE_EPOCH_);
  return (usersRows || readTable_(APP.SHEETS.USERS)).filter(function (u) {
    if (String(u.ReferredBy || "") !== String(user.UserID)) return false;
    const t = Date.parse(String(u.CreatedAt || ""));
    return isNaN(t) || t <= epoch;
  }).length;
}
function refSeenRead_(user, referred, usersRows) {
  const raw = PropertiesService.getScriptProperties().getProperty(refSeenKey_(user.UserID));
  if (raw !== null && raw !== "" && isFinite(Number(raw))) return Math.min(Number(raw), referred);
  return Math.min(refSeenBaseline_(user, usersRows), referred);
}
/** Marks referred people as seen up to the count the person actually saw. The server clamps it to the real count and only moves forward, so a signup that arrives after the summary stays unseen. */
function referralAck(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const users = readTable_(APP.SHEETS.USERS);
  const referred = users.filter(u => String(u.ReferredBy || "") === String(user.UserID)).length;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const cur = refSeenRead_(user, referred, users);
    const upTo = Math.min(Math.floor(Number(data.count)) || 0, referred);
    if (upTo > cur) PropertiesService.getScriptProperties().setProperty(refSeenKey_(user.UserID), String(upTo));
  } finally { lock.releaseLock(); }
  return {success: true};
}

function referralSummary_(user, usersRows) {
  const s = referralSummaryBase_(user, usersRows);
  try { Object.assign(s, ogRefPayoutView_(user)); } catch (e) {}
  return s;
}
function referralSummaryBase_(user, usersRows) {
  const mine = readTable_(APP.SHEETS.REFERRALS).filter(r => String(r.ReferrerID) === String(user.UserID));
  const sum = s => round2_(mine.filter(r => r.Status === s).reduce((t, r) => t + num_(r.Amount), 0));
  const referred = (usersRows || readTable_(APP.SHEETS.USERS)).filter(u => String(u.ReferredBy) === String(user.UserID)).length;
  return {code: ensureReferralCode_(user), perOrder: APP.REFERRAL_PER_ORDER, referred: referred, seen: refSeenRead_(user, referred, usersRows),
    accrued: sum("Accrued"), paid: sum("Paid"), orders: mine.length};
}

// =====================================================
// MERCHANT LAYER
// =====================================================

const MERCHANT_COMPLAINT_CATEGORIES = [
  "تسوية مالية", "مشكلة توصيل", "شكوى من مندوب", "مرتجعات",
  "تحصيل", "مشكلة في طلب", "مشكلة الحساب", "مشكلة التطبيق", "أخرى"
];

// The saved order in the same shape the dashboard uses, returned with the create receipt so the list can show it at once.
// A failure here never fails the receipt: the order is already saved and the client falls back to its refresh.
function orderReceiptView_(row) {
  try { return merchantPublicOrder_(row, {}, {}); } catch (e) { return null; }
}

function merchantPublicOrder_(o, couriers, trips) {
  if (String(o.OrderID) === 'ORD-DEMO0A01' && num_(o.TotalAmount) === 350) { try { updateOrder_('ORD-DEMO0A01', {TotalAmount: 250}); o.TotalAmount = 250; } catch (e) {} } // one-time demo reseed: collected 350, delivery 100, net 250
  const courier = o.CourierID ? couriers[String(o.CourierID)] : null;
  const trip = o.TripID ? trips[String(o.TripID)] : null;
  let waitMinutes = 0;
  if (trip && trip.ArrivedAt && !trip.LeftAt && String(o.Status) === "Assigned") {
    waitMinutes = Math.max(0, Math.floor((Date.now() - new Date(trip.ArrivedAt).getTime()) / 60000));
  }
  return {
    IsVip: !!((globalThis.__ogVipM || (globalThis.__ogVipM = vipMap_()))[String(o.OrderID)]),
    IsHeavy: bool_(o.IsHeavy),
    HeavyOffer: heavyOfferSummary_(o),
    HeavyKg: Number(o.HeavyKg) || 0,
    ScheduledDate: schedParts_(o).date,
    ScheduledTime: schedParts_(o).time,
    ScheduledFor: o.ScheduledFor || "",
    ScheduledPending: !!o.ScheduledFor && !isDue_(o) && ["Cancelled", "Delivered", "Returned"].indexOf(String(o.Status)) < 0,
    LinkSentAt: o.LinkSentAt || "",
    LinkSentBy: o.LinkSentBy || "",
    TrackURL: String(o.Status) === "New" || String(o.Status) === "Assigned" || String(o.Status) === "PickedUp" || String(o.Status) === "Returned" || String(o.Status) === "Delivered" ? trackUrl_(o.TrackToken) : "",
    TripName: trip ? trip.TripName : "",
    WaitMinutes: waitMinutes,
    OrderID: o.OrderID,
    CustomerName: o.CustomerName,
    CustomerPhone: authStoredPhoneKey_(o.CustomerPhone) || String(o.CustomerPhone || ""),
    PickupAddress: o.PickupAddress,
    DeliveryAddress: o.DeliveryAddress,
    PickupArea: String(o.PickupArea || ""),
    DeliveryArea: String(o.DeliveryArea || ""),
    PickupMapURL: String(o.PickupMapURL || ""),
    DeliveryLat: num_(o.DeliveryLat),
    DeliveryLng: num_(o.DeliveryLng),
    TotalAmount: num_(o.TotalAmount),
    DeliveryFee: num_(o.DeliveryFee) || APP.SHIPPING_FEE,
    Status: o.Status,
    AssignedAt: o.AssignedAt || "", PickedUpAt: o.PickedUpAt || "", CreatedAt: o.CreatedAt, CancelledAt: o.CancelledAt || "",
    DeliveredAt: o.DeliveredAt,
    CourierName: courier ? courier.Name : "",
    CourierID: o.CourierID || "",
    CourierVerified: courierVerified_(courier),
    CourierPhoto: courier ? String(courier.PhotoURL || "") : "",
    CourierChange: courierChangeView_(o, couriers),
    CourierChangeAllowed: courierChangeAllowed_(o),
    CourierPhone: courier ? (function(){try{var d_=courierDossierRead_(courier.UserID)||{};var ty_=String((d_.vehicle||{}).type||"");return courierVehicleLight_(ty_)?"":courier.Phone}catch(e){return courier.Phone}})() : "",
    SettlementMethod: o.SettlementMethod || "",
    SettlementTiming: o.SettlementTiming || "",
    SettlementStatus: o.SettlementStatus || "",
    SettlementSubmittedAt: o.SettlementSubmittedAt || "",
    HasProof: !!(o.SettlementProofRef || o.SettlementProofFileID),
    MerchantSettlementConfirmed: bool_(o.MerchantSettlementConfirmed),
    MerchantReturnConfirmed: bool_(o.MerchantReturnConfirmed),
    ShippingPayer: shippingPayer_(o),
    ReturnReason: o.ReturnReason || "",
    ReturnFee: num_(o.ReturnFee),
    ReturnConfirmedAt: o.ReturnConfirmedAt || "",
    ReturnID: String(o.ReturnID || ""),
    ReturnHandedOverAt: o.ReturnHandedOverAt || "",
    PartialReturnState: String(o.PartialReturnState || ""),
    PieceResults: String(o.PieceResults || ""),
    OrderMode: String(o.OrderMode || "send"), SenderPhone: authStoredPhoneKey_(o.SenderPhone) || String(o.SenderPhone || ""),
    Inspect: bool_(o.Inspect), PartialDelivery: bool_(o.PartialDelivery), Pieces: bool_(o.PartialDelivery) ? ogPartialPieces_(o) : [],
    CollectedAmount: num_(o.CollectedAmount),
    GoodsPaidEarly: goodsPaidEarly_(o),
    PartialGoodsRefund: partialGoodsRefund_(o),
    CustomerShipPaid: customerShipPaid_(o),
    ReturnShipDue: returnShipDue_(o),
    PartialReturnOTP: "",
    ReturnCodeLocked: false,
    ReturnOTP: "",
    OwedToCourier: String(o.Status) === "Returned" ? returnOwedToCourier_(o) : 0,
    ReturnFeeDue: String(o.Status) === "Returned" ? returnFeeDue_(o) : 0,
    ReturnGoodsRefund: String(o.Status) === "Returned" ? returnGoodsRefund_(o) : 0,
    ReturnTransfer: returnTransferView_(o,o.MerchantID,couriers),
    ClaimStatus: o.ClaimStatus || "",
    ClaimWindowEndsAt: (String(o.Status) === "Returned" && o.ReturnConfirmedAt)
      ? new Date(Date.parse(String(o.ReturnConfirmedAt)) + APP.CLAIM_HOURS * 3600000).toISOString() : "",
    HasPickupPhoto: !!o.PickupPhotoFileID,
    PickupArrivedAt: o.PickupArrivedAt || "",
    NavPickupAt: o.NavPickupAt || "",
    NavDoorAt: o.NavDoorAt || "",
    DoorArrivedAt: o.DoorArrivedAt || "",
    DoorWaitSeconds: o.DoorWaitSeconds === "" || o.DoorWaitSeconds === undefined ? null : num_(o.DoorWaitSeconds),
    MerchantRated: bool_(o.MerchantRated)
  };
}

/** v253: cheap "did anything change?" signal for the merchant screen poll.
 *  Covers every column of the merchant's own order rows, so no courier press (arrived, at the door, settlement choice,
 *  partial return, return transfer...) can be missed. */
function ogPollHash253_(rows) {
  const parts = (rows || []).map(function (o) {
    return Object.keys(o).sort().map(function (k) { return k + "=" + String(o[k] === undefined || o[k] === null ? "" : o[k]); }).join("~");
  }).sort();
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, parts.join("\n"), Utilities.Charset.UTF_8);
  return digest.map(function (b) { return ("0" + ((b & 0xff).toString(16))).slice(-2); }).join("").slice(0, 20);
}

/** v253: one Orders read. Returns {changed:false, hash} when nothing moved, otherwise the
 *  full dashboard exactly as merchantGetDashboard(light:false) returns it, plus the hash. */
function merchantPollCheck(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const mine = readTable_(APP.SHEETS.ORDERS).filter(function (o) { return String(o.MerchantID) === String(user.UserID); });
  const hash = ogPollHash253_(mine);
  if (data.hash && String(data.hash) === hash) return {success: true, changed: false, hash: hash};
  const full = merchantDashboardForUser_(user, false);
  full.changed = true;
  full.pollHash = hash;
  return full;
}

/** Second stage of the startup load: the parts the Home does not need to paint. Same live session check, same data rules as the full dashboard. */
function merchantGetSecondary(data) {
  const user = authRequireSession_((data || {}).token, "merchant");
  const complaints = readTable_(APP.SHEETS.COMPLAINTS)
    .filter(c => String(c.UserID) === String(user.UserID))
    .sort((a, b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)))
    .map(c => ({
      ComplaintID: c.ComplaintID, Category: c.Category, Reason: c.Reason,
      OrderID: c.OrderID, RatingID: c.RatingID || "", TargetName: c.TargetName || "", Description: c.Description, Status: c.Status,
      AdminReply: c.AdminReply, CreatedAt: c.CreatedAt,
      SeenAt: c.SeenAt || "", RepliedAt: (complaintThread_(c).filter(t => t.who === "a").pop() || {}).at || "",
      Decision: c.Decision || "", DecisionNote: c.DecisionNote || ""
    }));
  const fines = readTable_(APP.SHEETS.FINES)
    .filter(f => String(f.UserID) === String(user.UserID))
    .sort((a, b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)))
    .map(f => ({FineID: f.FineID, OrderID: f.OrderID, Type: f.Type, Amount: num_(f.Amount), Status: f.Status, CreatedAt: f.CreatedAt}));
  const out253_ = {success: true, complaints: complaints, fines: fines,
    finesTotal: round2_(fines.filter(f => f.Status === "Active").reduce((s, f) => s + f.Amount, 0)),
    referral: referralSummary_(user)};
  // v253: optional, additive. The bell list rides the same call instead of a separate one 4s later.
  if ((data || {}).withEvents === true) {
    try { out253_.notifications = senderNotificationsList({token: (data || {}).token, limit: (data || {}).limit, cursor: (data || {}).cursor}); }
    catch (e) { out253_.notificationsUnavailable = true; }
  }
  return out253_;
}

function merchantGetDashboard(data) {
  const user = authRequireSession_((data || {}).token, "merchant");
  return merchantDashboardForUser_(user, (data || {}).light === true);
}

// Private builder, never callable from the browser. Both callers validate the session first.
function merchantDashboardForUser_(user, light) {
  try { if (!PropertiesService.getScriptProperties().getProperty("OTP4_MIGRATED_ROWS")) ogOtp4Migrate_(); } catch (e) {}
  const all = readTable_(APP.SHEETS.ORDERS);
  const ratingRows=readTable_(APP.SHEETS.RATINGS),reputations=reputationIndex_(all,ratingRows);
  const usersRows = readTable_(APP.SHEETS.USERS); // one Users read shared by the courier lookup and the referral summary
  const couriers = {};
  usersRows.forEach(u => { couriers[String(u.UserID)] = u; });
  const trips = {};
  readTable_(APP.SHEETS.TRIPS).forEach(t => { trips[String(t.TripID)] = t; });

  const unpaidFines = {};
  try {
    readTable_(APP.SHEETS.FINES).forEach(f => {
      if (String(f.UserID) !== String(user.UserID)) return;
      if (String(f.Status) !== "Active") return;
      const k = String(f.OrderID || "");
      if (k) unpaidFines[k] = round2_((unpaidFines[k] || 0) + num_(f.Amount));
    });
  } catch (e) {}
  const chargedFines = {}, waitFines = {};
  try {
    readTable_(APP.SHEETS.FINES).forEach(f => {
      if (String(f.UserID) !== String(user.UserID)) return;
      const s = String(f.Status);
      if (s !== "Active" && s !== "Paid") return;
      const k = String(f.OrderID || "");
      if (k) chargedFines[k] = round2_((chargedFines[k] || 0) + num_(f.Amount));
      if (k && String(f.Type) === "WAIT_TIMEOUT") waitFines[k] = round2_((waitFines[k] || 0) + num_(f.Amount));
    });
  } catch (e) {}
  const orders = all
    .filter(o => String(o.MerchantID) === String(user.UserID))
    .map(o => {const v=merchantPublicOrder_(o,couriers,trips);v.CourierReputation=reputationFor_(reputations,o.CourierID);v.ReturnCarrierReputation=returnTransferCommitted_(o)?reputationFor_(reputations,o.ReturnCarrierID):null;v.fineDismissed=!!o.FineDismissedAt;v.fineUnpaid=round2_(unpaidFines[String(o.OrderID)]||0);v.fineCharged=round2_(chargedFines[String(o.OrderID)]||0);v.fineWait=round2_(waitFines[String(o.OrderID)]||0);return v;})
    .sort((a, b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)));

  const complaints = light ? [] : readTable_(APP.SHEETS.COMPLAINTS)
    .filter(c => String(c.UserID) === String(user.UserID))
    .sort((a, b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)))
    .map(c => ({
      ComplaintID: c.ComplaintID, Category: c.Category, Reason: c.Reason,
      OrderID: c.OrderID, RatingID: c.RatingID || "", TargetName: c.TargetName || "", Description: c.Description, Status: c.Status,
      AdminReply: c.AdminReply, CreatedAt: c.CreatedAt,
      SeenAt: c.SeenAt || "", RepliedAt: (complaintThread_(c).filter(t => t.who === "a").pop() || {}).at || "",
      Decision: c.Decision || "", DecisionNote: c.DecisionNote || ""
    }));

  const fines = light ? [] : readTable_(APP.SHEETS.FINES)
    .filter(f => String(f.UserID) === String(user.UserID))
    .sort((a, b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)))
    .map(f => ({FineID: f.FineID, OrderID: f.OrderID, Type: f.Type, Amount: num_(f.Amount), Status: f.Status, CreatedAt: f.CreatedAt}));

  const rating = ratingInfo_(ratingRows, user.UserID);

  return {
    success: true,
    user: authPublicUser_(user),
    pollHash: ogPollHash253_(all.filter(o => String(o.MerchantID) === String(user.UserID))),
    orders: orders,
    complaints: complaints,
    fines: fines,
    referral: light ? null : referralSummary_(user, usersRows),
    deferred: !!light,
    finesTotal: round2_(fines.filter(f => f.Status === "Active").reduce((s, f) => s + f.Amount, 0)),
    rating: rating,
    reputation: reputationFor_(reputations,user.UserID),
    config: {deliveryFee: APP.SHIPPING_FEE, weight: {vipFee: APP.VIP_FEE, baseKg: APP.WEIGHT_BASE_KG, maxKg: APP.WEIGHT_MAX_KG, baseFee: APP.SHIPPING_FEE, extraPerKg: APP.WEIGHT_EXTRA_FEE}, cancelFine: APP.FINE.MERCHANT_CANCEL, waitFine: APP.FINE.MERCHANT_WAIT,
      callMinutes: APP.WAIT.CALL_MINUTES, leaveMinutes: APP.WAIT.LEAVE_MINUTES}
  };
}

/** Additive only: appends missing header cells at the end of Orders row 1 (never moves or deletes anything). */
function ogEnsureOrderCols_(cols) {
  const sh = getDB_().getSheetByName(APP.SHEETS.ORDERS);
  if (!sh) throw new Error("الشيت غير موجود: " + APP.SHEETS.ORDERS);
  const lc = sh.getLastColumn();
  const hdr = sh.getRange(1, 1, 1, lc).getValues()[0].map(String);
  const miss = cols.filter(c => hdr.indexOf(c) < 0);
  if (miss.length) sh.getRange(1, lc + 1, 1, miss.length).setValues([miss]);
}

/** Name and price of every piece are required, and the prices must add up to the goods value. Used by create and edit. */
function partialPiecesJson_(pieces, goodsValue) {
  const arr = Array.isArray(pieces) ? pieces : [];
  if (arr.length < 1 || arr.length > 20) throw new Error("عدد القطع لازم يكون من 1 إلى 20.");
  if (arr.some(p => !p || String(p.price === undefined || p.price === null ? "" : p.price).trim() === "")) throw new Error("اكتب اسم وسعر كل قطعة.");
  const clean = arr.map(p => ({name: cleanText_(p && p.name, 60), price: round2_(Number(p && p.price))}));
  if (clean.some(p => !p.name || !isFinite(p.price) || p.price <= 0)) throw new Error("اكتب اسم وسعر كل قطعة.");
  const piecesSum = round2_(clean.reduce((t, p) => t + p.price, 0));
  if (piecesSum !== round2_(goodsValue)) throw new Error("مجموع القطع + الشحن لازم يساوي إجمالي المحصّل. راجع الإجمالي. لم يتم حفظ الأوردر.");
  return JSON.stringify(clean);
}

function merchantCreateOrder(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  launchGate_(user);
  ogFineGate_(user);
  // A payout method and account are required before the first order: the courier pays the merchant to it.
  if (!COURIER_METHODS.includes(String(user.PayoutMethod || "")) || !String(user.PayoutAccount || "").trim()) throw new Error("ضيف وسيلة استلام التحويل (إنستاباي أو محفظة) من حسابك الأول، وبعدها اعمل الأوردر.");

  const customerName = cleanText_(data.customerName, 80);
  if (!customerName) throw new Error("اسم العميل مطلوب.");

  const customerPhone = phoneNorm_(data.customerPhone);
  if (!/^01[0125][0-9]{8}$/.test(customerPhone)) throw new Error("رقم موبايل العميل غير صحيح.");

  const pickupArea=cleanText_(data.pickupArea,80),deliveryArea=cleanText_(data.deliveryArea,80);
  if(!pickupArea||!deliveryArea)throw new Error("اكتب منطقة الاستلام ومنطقة التسليم بدون تفاصيل العنوان.");
  const pickup = cleanText_(data.pickup, 300);
  const delivery = cleanText_(data.delivery, 300);
  if (!pickup) throw new Error("مكان الاستلام مطلوب.");
  // The pickup pin always travels with the order's own pickup text. A one-order edit never touches the saved profile.
  // Edited text needs its own confirmed pin; unedited text uses the saved profile pin (which must exist).
  // Sender phone: defaults to the account phone; an edit is stored for this order only (needs the SenderPhone column).
  const accountPhone = String(user.Phone || "").trim();
  // Retry safety: a client request id makes a repeated submit (lost acknowledgement) return the same order instead of a second one.
  const reqId = String(data.clientRequestID || "").trim();
  if (reqId && !/^[A-Za-z0-9_-]{8,64}$/.test(reqId)) throw new Error("طلب غير صالح.");
  // The customer's pin is optional: when the merchant skipped it, place the pin from the address text (Google geocoder).
  // The courier can still correct it on arrival (courierSavePinFix). If the address cannot be placed, ask for a pin.
  if (data.custNoPin === "r" || data.custNoPin === "s") {
    const isDel = data.custNoPin === "r";
    const txt = String(isDel ? data.delivery : data.pickup || "").slice(0, 300);
    const hits = geoGoogleSuggest_(txt, "", "") || [];
    if (!hits.length) throw new Error("مقدرناش نحدد موقع عنوان " + (isDel ? "العميل" : "المرسل") + " من الكتابة. زوّد تفاصيل العنوان أو حط الدبوس.");
    if (isDel) {
      data.deliveryLat = hits[0].lat; data.deliveryLng = hits[0].lon;
      data.pinConfirm = {confirmed: true, src: "suggest", lat: hits[0].lat, lng: hits[0].lon, addr: data.delivery};
    } else {
      data.pickupLat = hits[0].lat; data.pickupLng = hits[0].lon;
    }
  }
  // The sender phone is saved with every order (snapshot): later profile changes never rewrite an existing order.
  const sentPhone = phoneNorm_(data.senderPhone);
  const receiveSender = String(data.orderMode || "send") === "receive";
  let senderPhoneSnapshot = receiveSender ? "" : accountPhone;
  if (sentPhone && (receiveSender || sentPhone !== accountPhone)) {
    if (!/^01[0125][0-9]{8}$/.test(sentPhone)) throw new Error("رقم المرسل غير صحيح.");
    senderPhoneSnapshot = sentPhone;
  }
  if (!senderPhoneSnapshot) throw new Error("رقم المرسل مطلوب.");
  let orderPickupMapURL;
  if (data.pickupLat !== undefined && data.pickupLat !== null && data.pickupLat !== "") {
    const pLat = Number(data.pickupLat), pLng = Number(data.pickupLng);
    if (!pickupInEgypt_(pLat, pLng)) throw new Error("حدد مكان الاستلام على الخريطة (داخل مصر).");
    orderPickupMapURL = pickupUrl_(pLat, pLng);
  } else {
    if (!coordsFromUrl_(user.PickupMapURL)) throw new Error("كمّل عنوان الاستلام وموقعه على الخريطة من الحساب قبل إضافة أوردر.");
    if (normAddress_(pickup) !== normAddress_(user.PickupAddress)) throw new Error("تم تعديل عنوان الاستلام: أكد موقعه على الخريطة قبل حفظ الأوردر.");
    orderPickupMapURL = String(user.PickupMapURL);
  }
  if (!delivery) throw new Error("مكان التسليم مطلوب.");

  // Goods value only (cash collected from the customer). The delivery fee is fixed and separate.
  // A value of 0 is allowed for orders the customer already paid.
  // New clients send collectTotal: the TOTAL the courier collects from the customer, shipping included.
  // The server computes the goods value to hand over to the merchant as collectTotal minus the per-order delivery fee,
  // so the customer is never charged shipping twice. Older clients that send only "amount" keep the old meaning (goods only).
  // Order mode: "send" (default, the account holder is the sender) or "receive" (personal account holder is the recipient).
  // Receive stores both payer answers. The order price is paid to the shop up front OUTSIDE the app: every Receive order needs a
  // mandatory prepaid confirmation, and the courier never collects, advances or remits goods money in Receive (goods = 0).
  const wReq_=Number(data.weightKg);if(!isFinite(wReq_)||Math.floor(wReq_)!==wReq_||wReq_<1||wReq_>APP.WEIGHT_MAX_KG)throw new Error("وزن الطرد مطلوب: اختار الوزن من 1 لـ 20 كجم.");const wp_ = weightPricing_(data.weightKg);
  const vipOrder_ = data.vip === true || data.vip === 'true';
  if (vipOrder_) { wp_.fee = APP.VIP_FEE + wp_.extra * APP.WEIGHT_EXTRA_FEE; wp_.courier = APP.VIP_COURIER + wp_.extra * APP.WEIGHT_EXTRA_COURIER; wp_.platform = APP.VIP_PLATFORM + wp_.extra * APP.WEIGHT_EXTRA_PLATFORM; }
  weightHeavySplit_(wp_);
  const orderMode = String(data.orderMode || "send");
  if (orderMode !== "send" && orderMode !== "receive") throw new Error("نوع الأوردر غير صحيح.");
  const goodsPayer = orderMode === "receive" ? String(data.goodsPayer || "") : "";
  const shipPayerChoice = orderMode === "receive" ? String(data.shipPayer || "") : "";
  if (orderMode === "receive") {
    if (user.Role !== "personal") throw new Error("الاستلام متاح للحساب الشخصي فقط.");
    if (["sender", "receiver"].indexOf(goodsPayer) < 0 || ["sender", "receiver"].indexOf(shipPayerChoice) < 0) throw new Error("حدد من يدفع سعر الأوردر ومن يدفع الشحن.");
    // The sender is another person: the account holder's saved pickup pin must never stand in for the sender's place.
    if (data.pickupLat === undefined || data.pickupLat === null || data.pickupLat === "" || data.pickupLng === undefined || data.pickupLng === null || data.pickupLng === "") throw new Error("حدد موقع المرسل على الخريطة. لم يتم حفظ الأوردر.");
    if (data.goodsPrepaid !== true) throw new Error("أكد أن سعر الأوردر تم دفعه للمحل مسبقًا خارج التطبيق. لم يتم حفظ الأوردر.");
    const expectedTotal = shipPayerChoice === "sender" ? 0 : wp_.fee;
    if (Number(data.collectTotal) !== expectedTotal) throw new Error("الإجمالي المطلوب تحصيله لا يطابق من يدفع الشحن. لم يتم حفظ الأوردر.");
  }
  let goodsValue;
  let shippingPayer = "customer";
  if (data.collectTotal !== undefined && data.collectTotal !== null && data.collectTotal !== "") {
    const collectTotal = Number(data.collectTotal);
    if (!isFinite(collectTotal) || collectTotal < 0) throw new Error("إجمالي التحصيل غير صحيح.");
    if (collectTotal > 1000000) throw new Error("إجمالي التحصيل كبير جدًا، راجع الرقم.");
    if (collectTotal > 0 && collectTotal < wp_.fee) throw new Error("إجمالي التحصيل لازم يكون 0 (الشحن على التاجر) أو يغطي الشحن (" + wp_.fee + " ج.م) على الأقل.");
    shippingPayer = collectTotal === 0 ? "merchant" : "customer";
    goodsValue = shippingPayer === "merchant" ? 0 : round2_(collectTotal - wp_.fee);
  } else {
    goodsValue = Number(data.amount);
    if (!isFinite(goodsValue) || goodsValue < 0) throw new Error("قيمة البضاعة غير صحيحة.");
    if (goodsValue > 1000000) throw new Error("قيمة البضاعة كبيرة جدًا، راجع الرقم.");
  }

  // The customer's exact spot, pinned on the map by the merchant. The courier can only confirm at the door near it.
  let dLat = Number(data.deliveryLat), dLng = Number(data.deliveryLng);
  if (data.deliveryLat === undefined || data.deliveryLat === null || data.deliveryLat === "" ||
      !isFinite(dLat) || !isFinite(dLng) || dLat < 21.5 || dLat > 32 || dLng < 24.5 || dLng > 37) {
    throw new Error("حدد مكان العميل على الخريطة (داخل مصر).");
  }

  // The sender's confirmation of the pin must describe exactly the pin and address text being submitted.
  // This checks consistency of what the app sends; it cannot prove a person pressed the button.
  const pc = data.pinConfirm || {};
  const normAddr_ = x => String(x || "").replace(/\s+/g, " ").trim();
  const finiteNum_ = v => typeof v === "number" && isFinite(v);
  const savedRecipient = orderMode === "receive" ? coordsFromUrl_(user.PickupMapURL) : null;
  const profilePin = String(pc.src) === "profile" && savedRecipient &&
    Math.abs(savedRecipient.lat - dLat) <= 0.000002 && Math.abs(savedRecipient.lng - dLng) <= 0.000002;
  if (pc.confirmed !== true || !finiteNum_(pc.lat) || !finiteNum_(pc.lng) ||
      (["manual", "text", "suggest", "gps"].indexOf(String(pc.src)) < 0 && !profilePin) ||
      Math.abs(Number(pc.lat) - dLat) > 0.000002 || Math.abs(Number(pc.lng) - dLng) > 0.000002 ||
      !normAddr_(data.delivery) || normAddr_(pc.addr) !== normAddr_(data.delivery)) {
    throw new Error("أكد موقع العميل على الخريطة بعد آخر تعديل في العنوان.");
  }

  // Item 2: a courier's saved pin correction for this address replaces an automatically resolved pin.
  if (String(pc.src) !== "manual") {
    const savedPinFix = addrPinFind_(delivery);
    if (savedPinFix) { dLat = savedPinFix.lat; dLng = savedPinFix.lng; }
  }

  const schedule = parseSchedule_(data);
  // Item 31: optional inspection-on-delivery and partial delivery. Partial delivery is only for "send" orders where the customer pays
  // goods + shipping: the piece prices must add up to the goods part of the collected total.
  const inspectFlag = data.inspect === true;
  const partialFlag = data.partial === true;
  let piecesJson = "";
  if (partialFlag) {
    if (orderMode !== "send") throw new Error("التسليم الجزئي متاح لأوردرات الإرسال فقط.");
    if (shippingPayer !== "customer") throw new Error("التسليم الجزئي محتاج إجمالي تحصيل أكبر من 0.");
    piecesJson = partialPiecesJson_(data.pieces, goodsValue);
  }

  // Ask the map service before taking the lock, so one merchant's order never makes everyone else wait for it.
  try { const pk0_ = coordsFromUrl_(orderPickupMapURL); if (pk0_) dispatchRoadCached_([{lat: pk0_.lat, lng: pk0_.lng}, {lat: dLat, lng: dLng}]); } catch (e) {}
  return withLock_(() => {
    if (inspectFlag || partialFlag) ogEnsureOrderCols_(["Inspect", "PartialDelivery", "PiecesJSON"]);
    requireColumns_(APP.SHEETS.ORDERS, ["PickupArea", "DeliveryArea", "DeliveryLat", "DeliveryLng", "ScheduledDate", "ScheduledTime", "ScheduledFor", "TrackToken", "DeliveryCode", "CodeAttempts", "LinkSentAt", "LinkSentBy", "SenderPhone", "ClientRequestID", "OrderMode", "GoodsPayer", "GoodsPrepaidAt"]);
    const ordersRows = readTable_(APP.SHEETS.ORDERS);
    // Durable duplicate guard: the request id is stored on the order row itself, so a retry returns the same order.
    if (reqId) {
      const prior = ordersRows.find(r => String(r.MerchantID) === String(user.UserID) && String(r.ClientRequestID || "") === reqId);
      if (prior) return {success: true, orderID: prior.OrderID, duplicate: true, order: orderReceiptView_(prior)};
    }
    coverageCheckNewOrder_(coordsFromUrl_(orderPickupMapURL), {lat:dLat,lng:dLng});
    hoursCreateCheck_(coordsFromUrl_(orderPickupMapURL),{lat:dLat,lng:dLng},schedule,DEMO.SKIP_DOOR_CHECK&&bool_(user.IsDemo));
    // Ratings remain available after settlement, but never block a new customer order.
    // Shipping paid by the merchant at pickup (entered total 0): recorded explicitly. Legacy rows have no value and mean "customer".
    // Only this case needs the ShippingPayer column; if it is missing nothing is saved (no silent fallback to customer).
    if (shippingPayer === "merchant") {
      const hdr = requireHeaders_(APP.SHEETS.ORDERS);
      if (hdr.indexOf("ShippingPayer") < 0) throw new Error("خاصية «الشحن على التاجر» غير جاهزة بعد. لم يتم حفظ الأوردر.");
    }
    const orderID = uniqueOrderID_(ordersRows);
    const newRow = Object.assign({
      OrderID: orderID,
      MerchantID: user.UserID,
      CustomerName: customerName,
      CustomerPhone: customerPhone,
      PickupArea: pickupArea,
      DeliveryArea: deliveryArea,
      PickupAddress: pickup,
      PickupMapURL: orderPickupMapURL,
      DeliveryAddress: delivery,
      DeliveryLat: dLat,
      DeliveryLng: dLng,
      TotalAmount: round2_(goodsValue),
      Status: "New",
      CourierID: "",
      TripID: "",
      TrackToken: newTrackToken_(),
      DeliveryCode: newDeliveryCode_(),
      CodeAttempts: 0,
      ScheduledDate: schedule ? schedule.date : "",
      ScheduledTime: schedule ? schedule.time : "",
      ScheduledFor: schedule ? schedule.iso : "",
      CreatedAt: authNow_(),
      DeliveredAt: "",
      MerchantSettlementConfirmed: false,
      MerchantReturnConfirmed: false,
      DeliveryFee: wp_.fee,
      CourierEarning: wp_.courier,
      PlatformFee: wp_.platform,
      CommissionStatus: "",
      SettlementStatus: "",
      MerchantRated: false,
      CourierRated: false
    }, shippingPayer === "merchant" ? {ShippingPayer: "merchant"} : {}, (inspectFlag || partialFlag) ? {Inspect: inspectFlag, PartialDelivery: partialFlag, PiecesJSON: piecesJson} : {}, {SenderPhone: senderPhoneSnapshot, ClientRequestID: reqId, OrderMode: orderMode, GoodsPayer: goodsPayer, GoodsPrepaidAt: orderMode === "receive" ? new Date().toISOString() : ""}, bool_(user.IsDemo) ? {IsDemo: true} : {});
    appendStrict_(APP.SHEETS.ORDERS, newRow);
    ogLiveBust_();
    try { ogOrderChanged_({}, newRow); } catch (e) {}
    if (vipOrder_) { try { PropertiesService.getScriptProperties().setProperty('VIP_' + orderID, new Date().toISOString()); OG_VIPM_ = null; } catch (e) {} }
    return {success: true, orderID: orderID, order: orderReceiptView_(newRow)};
  });
}

/**
 * Free before a courier accepts. After acceptance and before pickup the cancel costs the merchant
 * a recorded fine. After pickup the merchant cannot cancel: a complaint goes to the admin.
 */
function merchantCancelOrder(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    const st = String(order.Status);
    if (st === "New" || (st === "Offering" && bool_(order.IsHeavy))) {
      updateOrder_(order.OrderID, {Status: "Cancelled", CancelledAt: authNow_()});
      if (st === "Offering") { try { heavySaveOffers_(order.OrderID, heavyOffers_(order.OrderID).map(x => { if (x.status === "Pending") x.status = "Closed"; return x; })); } catch (e) {} }
      return {success: true, fine: 0};
    }
    if (st !== "Assigned") {
      throw new Error("لا يمكن إلغاء الأوردر بعد استلام المندوب له. قدّم شكوى للإدارة.");
    }
    requireColumns_(APP.SHEETS.FINES, ["FineID", "UserID", "Amount"]);
    if (order.SettlementProofRef || order.SettlementProofFileID) {
      throw new Error("المندوب حوّل لك قيمة البضاعة مقدمًا، فلا يمكن إلغاء الأوردر. قدّم شكوى للإدارة.");
    }
    const ogCancelNet232_ = ogOrderNetHeld232_(order.OrderID, order.CourierID);
    if (ogCancelNet232_ > 0) {
      ogAssertUserLedgerConsistent232_(order.CourierID);
      balanceMove_(order.CourierID, "RELEASE", ogCancelNet232_,
        order.OrderID, order.TripID, "merchant-cancel");
    }
    // Approved Nov 26: of the 20 EGP merchant fine, 15 goes to the courier whose trip was cancelled and 5 stays with the platform. Once per order.
    if (order.CourierID && !readTable_(APP.SHEETS.LEDGER).some(l => String(l.OrderID) === String(order.OrderID) && String(l.Reference) === "merchant-cancel-fee-share")) {
      balanceMove_(order.CourierID, "TOPUP", APP.FINE.MERCHANT_CANCEL_COURIER_SHARE, order.OrderID, order.TripID, "merchant-cancel-fee-share");
    }
    updateOrder_(order.OrderID, {Status: "Cancelled", CancelledAt: authNow_(), CommissionStatus: "Released"});
    const fineID = createFine_(user.UserID, order.OrderID, order.TripID, "CANCEL_AFTER_ACCEPT", APP.FINE.MERCHANT_CANCEL);
    refreshTripStatus_(order.TripID);
    return {success: true, fine: APP.FINE.MERCHANT_CANCEL, fineID: fineID};
  });
}

function merchantUpdatePayout(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");

  const method = String(data.payoutMethod || "").trim();
  const account = method === "wallet" ? phoneNorm_(data.payoutAccount) : cleanText_(data.payoutAccount, 120);

  if (!["", "instapay", "wallet"].includes(method)) throw new Error("وسيلة التحصيل غير صحيحة.");
  if (method && !account) throw new Error("بيانات الحساب مطلوبة.");
  if (method === "wallet" && !/^01[0125][0-9]{8}$/.test(account)) throw new Error("رقم المحفظة غير صحيح.");

  const payoutName = cleanText_(data.payoutName, 120);
  if (method && payoutName.length < 2) throw new Error("اسم صاحب الحساب مطلوب.");

  authUpdateUser_(user.UserID, {
    PayoutMethod: method,
    PayoutAccount: method ? account : "",
    PayoutName: method ? payoutName : "",
    UpdatedAt: authNow_()
  });
  return {success: true};
}

/** Merchant and personal profile edit, saved directly. Name and shop name only. Phone and email keep the review route. */
function merchantUpdateProfile(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const ch = {};
  const fields = [];
  if (data.name !== undefined) {
    const n = cleanText_(data.name, 60);
    if (n.length < 2) throw new Error("الاسم لازم يكون حرفين على الأقل.");
    if (n === String(user.Name || "")) { /* no change */ } else { ch.Name = n; fields.push("name"); }
  }
  if (data.storeName !== undefined) {
    if (String(user.Role) === "personal") throw new Error("الحساب الشخصي ملوش اسم متجر.");
    const s = cleanText_(data.storeName, 80);
    if (s.length < 2) throw new Error("اسم المتجر لازم يكون حرفين على الأقل.");
    if (s === String(user.StoreName || "")) { /* no change */ } else { ch.StoreName = s; fields.push("storeName"); }
  }
  if (!fields.length) return {success: true, user: {name: user.Name, storeName: user.StoreName}, unchanged: true};
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties();
    const WEEK = 7 * 24 * 3600 * 1000;
    const now = Date.now();
    fields.forEach(function (f) {
      const last = Number(props.getProperty("PE_" + user.UserID + "_" + f) || 0);
      if (last && now - last < WEEK) {
        const days = Math.ceil((WEEK - (now - last)) / 86400000);
        throw new Error("اتعدّل الحقل ده قريب. تقدر تعدّله تاني بعد " + days + " يوم.");
      }
    });
    ch.UpdatedAt = authNow_();
    authUpdateUser_(user.UserID, ch);
    fields.forEach(function (f) { props.setProperty("PE_" + user.UserID + "_" + f, String(now)); });
  } finally {
    lock.releaseLock();
  }
  const fresh = authFindUserByID_(user.UserID);
  return {success: true, user: {name: fresh.Name, storeName: fresh.StoreName}};
}

// Pickup profile (written address + map pin), completed after the first login. Writes only these two existing Users columns.
function pickupInEgypt_(lat, lng) {
  return isFinite(lat) && isFinite(lng) && lat >= 21.5 && lat <= 32 && lng >= 24.5 && lng <= 37;
}
function pickupUrl_(lat, lng) {
  return "https://www.google.com/maps?q=" + Number(lat).toFixed(6) + "," + Number(lng).toFixed(6);
}
function merchantSetPickup(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const address = cleanText_(data.pickupAddress, 300);
  if (!address) throw new Error("اكتب عنوان الاستلام.");
  const lat = Number(data.pickupLat), lng = Number(data.pickupLng);
  if (data.pickupLat === undefined || data.pickupLat === null || data.pickupLat === "" || !pickupInEgypt_(lat, lng)) {
    throw new Error("حدد مكان الاستلام على الخريطة (داخل مصر).");
  }
  authUpdateUser_(user.UserID, {
    PickupAddress: address,
    PickupMapURL: pickupUrl_(lat, lng),
    UpdatedAt: authNow_()
  });
  return {success: true, pickupAddress: address, pickupLat: Number(lat.toFixed(6)), pickupLng: Number(lng.toFixed(6))};
}


const COMPLAINT_ATTACH_MAX_ = 3;
const COMPLAINT_ATTACH_BYTES_ = 2 * 1024 * 1024;
// Validates every image BEFORE anything is written to Drive, then stores them in a private folder.
// Files stay PRIVATE; the admin panel reads the bytes through adminComplaintFile with an admin session.
function complaintAttachmentsSave_(files, userID) {
  const list = Array.isArray(files) ? files : [];
  if (!list.length) return [];
  if (list.length > COMPLAINT_ATTACH_MAX_) throw new Error("\u0627\u0644\u062d\u062f \u0627\u0644\u0623\u0642\u0635\u0649 3 \u0635\u0648\u0631.");
  const parsed = list.map(function (f) {
    const m = String((f && f.data) || "").match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+\/=]+)$/);
    if (!m) throw new Error("\u0635\u064a\u063a\u0629 \u0627\u0644\u0635\u0648\u0631\u0629 \u063a\u064a\u0631 \u0645\u062f\u0639\u0648\u0645\u0629. \u0627\u0633\u062a\u062e\u062f\u0645 JPG \u0623\u0648 PNG \u0623\u0648 WEBP.");
    const bytes = Utilities.base64Decode(m[2]);
    if (bytes.length > COMPLAINT_ATTACH_BYTES_) throw new Error("\u062d\u062c\u0645 \u0627\u0644\u0635\u0648\u0631\u0629 \u0623\u0643\u0628\u0631 \u0645\u0646 2 \u0645\u064a\u062c\u0627\u0628\u0627\u064a\u062a.");
    return {type: m[1], bytes: bytes};
  });
  const folder = privateFolder_("COMPLAINT_FILES_FOLDER_ID", "ORDERGY - Complaint Attachments");
  return parsed.map(function (p, i) {
    const ext = p.type === "jpeg" ? "jpg" : p.type;
    const name = "complaint_" + String(userID) + "_" + Date.now() + "_" + (i + 1) + "." + ext;
    const file = folder.createFile(Utilities.newBlob(p.bytes, "image/" + p.type, name));
    file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
    return {id: file.getId(), name: name};
  });
}

/** The same complaint sent twice (double press, or a retry after a lost answer) is kept once: the second answers with the first one's id.
 *  If saving fails the claim is dropped, so the next try is saved normally. */
function complaintOnce_(userID, parts, save) {
  const key = "cmp1:" + userID + ":" + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, parts.join("|"), Utilities.Charset.UTF_8));
  const cache = CacheService.getScriptCache(), id = newID_("CMP");
  const first = withLock_(() => {
    const old = cache.get(key);
    if (!old) cache.put(key, id, 120);
    return old;
  });
  if (first) return {success: true, complaintID: first};
  try { save(id); } catch (e) { cache.remove(key); throw e; }
  return {success: true, complaintID: id};
}
function submitComplaint(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");

  const category = String(data.category || "").trim();
  const reason = cleanText_(data.reason, 100);
  const description = cleanText_(data.description, 1000);
  let orderID = String(data.orderID || "").trim();
  const ratingID = String(data.ratingID || "").trim();
  let targetID = "", targetName = "";
  if (ratingID) {
    const rat = readTable_(APP.SHEETS.RATINGS).filter(r => String(r.RatingID) === ratingID)[0];
    if (!rat) throw new Error("\u0627\u0644\u062a\u0642\u064a\u064a\u0645 \u063a\u064a\u0631 \u0645\u0648\u062c\u0648\u062f.");
    if (String(rat.TargetID) !== String(user.UserID)) throw new Error("\u0627\u0644\u062a\u0642\u064a\u064a\u0645 \u0645\u0634 \u0628\u062a\u0627\u0639\u0643.");
    targetID = String(rat.RaterID || "");
    try { const tu = usersById_()[targetID] || {}; targetName = String(tu.StoreName || tu.Name || "").trim(); } catch (e) {}
    if (!orderID) orderID = String(rat.OrderID || "");
  }

  if (!MERCHANT_COMPLAINT_CATEGORIES.includes(category)) throw new Error("نوع الشكوى غير صحيح.");
  if (!reason) throw new Error("سبب الشكوى مطلوب.");
  if (!description) throw new Error("تفاصيل المشكلة مطلوبة.");

  if (orderID) {
    const own = readTable_(APP.SHEETS.ORDERS).some(
      o => String(o.OrderID) === orderID && String(o.MerchantID) === String(user.UserID)
    );
    if (!own) throw new Error("رقم الأوردر غير موجود في طلباتك.");
  }
  const now = authNow_();
  return complaintOnce_(user.UserID, [category, reason, orderID, ratingID, description], complaintID => {
    ensureColumns_(APP.SHEETS.COMPLAINTS, ["RatingID", "TargetID", "TargetName", "AttachmentURLs"]);
    const savedFiles = complaintAttachmentsSave_(data.attachments, user.UserID);
    const attachmentURLs = savedFiles.map(function (f) { return "https://drive.google.com/file/d/" + f.id + "/view"; }).join("\n");
    appendStrict_(APP.SHEETS.COMPLAINTS, {
      ComplaintID: complaintID, UserID: user.UserID, Category: category,
      Reason: reason, OrderID: orderID, RatingID: ratingID, TargetID: targetID, TargetName: targetName,
      Description: description, AttachmentURLs: attachmentURLs, Status: "Open", AdminReply: "", CreatedAt: now, UpdatedAt: now
    });
  });
}

/** Merchant confirms the money arrived. Transfers need proof on file (image or transaction number). */
function merchantConfirmSettlement(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    const advance = String(order.SettlementTiming) === "advance" && ["Assigned", "PickedUp", "Returned"].includes(String(order.Status))&&!returnTransferCommitted_(order);
    if (String(order.Status) !== "Delivered" && !advance) throw new Error("الأوردر لم يتم تسليمه بعد.");
    if (String(order.SettlementStatus) === "Settled") throw new Error("تم تأكيد تسوية هذا الأوردر من قبل.");
    if (!["AwaitingMerchant", "Disputed"].includes(String(order.SettlementStatus))) {
      throw new Error("بانتظار إثبات التحويل من المندوب قبل التأكيد.");
    }
    if (!(order.SettlementProofRef || order.SettlementProofFileID)) {
      throw new Error("لا يوجد إثبات تحويل لهذا الأوردر.");
    }
    settleOrder_(order);
    return {success: true};
  });
}

/** The merchant sees the courier's photo of the parcel at pickup, for their own order. */
function merchantGetPickupPhoto(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const order = getOrder_(data.orderID);
  if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
  if (!order.PickupPhotoFileID) throw new Error("لا توجد صورة استلام لهذا الأوردر.");
  const blob = DriveApp.getFileById(String(order.PickupPhotoFileID)).getBlob();
  return {success: true, image: "data:" + blob.getContentType() + ";base64," + Utilities.base64Encode(blob.getBytes())};
}

/**
 * Damage claim on a returned parcel: within CLAIM_HOURS of the merchant confirming they got it back,
 * with a note, a claimed amount (up to the goods value) and 1 to 4 photos. The admin decides (adminResolveClaim).
 */
function merchantOpenDamageClaim(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const note = cleanText_(data.note, 400);
  if (note.length < 3) throw new Error("اكتب وصف التلف.");
  const images = Array.isArray(data.images) ? data.images.filter(x => x && x.data) : [];
  if (images.length < 1 || images.length > 4) throw new Error("ارفع من 1 إلى 4 صور للتلف.");
  const amount = round2_(data.amount);
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (String(order.Status) !== "Returned" || !bool_(order.MerchantReturnConfirmed)) throw new Error("المطالبة متاحة بعد تأكيد استلامك للمرتجع.");
    if (order.ClaimStatus) throw new Error("تم تقديم مطالبة على هذا الأوردر من قبل.");
    const t = Date.parse(String(order.ReturnConfirmedAt || ""));
    if (isNaN(t) || Date.now() - t > APP.CLAIM_HOURS * 3600000) throw new Error("مهلة مطالبة التلف (" + APP.CLAIM_HOURS + " ساعة من استلام المرتجع) خلصت.");
    if (!(amount > 0) || amount > num_(order.TotalAmount)) throw new Error("قيمة التعويض لازم تكون أكبر من صفر ولا تتجاوز قيمة البضاعة (" + num_(order.TotalAmount) + " ج.م).");
    requireColumns_(APP.SHEETS.ORDERS, ["ClaimStatus", "ClaimNote", "ClaimAmount", "ClaimOpenedAt", "ClaimFileIDs"]);
    const ids = images.map((img, i) => saveProofImage_(img, "claim_" + order.OrderID + "_" + i));
    updateOrder_(order.OrderID, {ClaimStatus: "Open", ClaimNote: note, ClaimAmount: amount, ClaimOpenedAt: authNow_(), ClaimFileIDs: ids.join(",")});
    return {success: true};
  });
}

/**
 * The merchant says the transfer did not arrive or the proof is fake. Allowed within DISPUTE_HOURS of the proof upload.
 * It is filed as a complaint (category "تسوية مالية") so the merchant follows it from the complaints history, and the admin
 * decides it from the action list (adminResolveDispute_). The courier's next trip is NOT locked.
 */
function merchantDisputeSettlement(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const note = cleanText_(data.note, 300);
  if (!note) throw new Error("اكتب سبب الاعتراض.");
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (String(order.SettlementStatus) === "Disputed") throw new Error("الاعتراض مفتوح بالفعل وبانتظار قرار الإدارة.");
    if (String(order.SettlementStatus) !== "AwaitingMerchant") throw new Error("لا يمكن الاعتراض على هذا الأوردر الآن.");
    const t = Date.parse(String(order.SettlementSubmittedAt || ""));
    if (isNaN(t) || Date.now() - t > APP.DISPUTE_HOURS * 3600000) {
      throw new Error("مهلة الاعتراض (" + APP.DISPUTE_HOURS + " ساعة من رفع الإثبات) خلصت.");
    }
    requireColumns_(APP.SHEETS.ORDERS, ["DisputeOpenedAt", "DisputeNote", "DisputeBy", "DisputeComplaintID"]);
    const complaintID = newID_("CMP"), now = authNow_();
    let courierName = "";
    try { const cu = usersById_()[String(order.CourierID)] || {}; courierName = String(cu.Name || "").trim(); } catch (e) {}
    ensureColumns_(APP.SHEETS.COMPLAINTS, ["RatingID", "TargetID", "TargetName", "AttachmentURLs"]);
    appendStrict_(APP.SHEETS.COMPLAINTS, {
      ComplaintID: complaintID, UserID: user.UserID, Category: "تسوية مالية", Reason: "اعتراض على تحويل المندوب",
      OrderID: order.OrderID, RatingID: "", TargetID: String(order.CourierID || ""), TargetName: courierName,
      Description: note, AttachmentURLs: "", Status: "Open", AdminReply: "", CreatedAt: now, UpdatedAt: now
    });
    updateOrder_(order.OrderID, {SettlementStatus: "Disputed", DisputeOpenedAt: now, DisputeNote: note, DisputeBy: "merchant", DisputeComplaintID: complaintID});
    return {success: true, complaintID: complaintID};
  });
}

/**
 * Marks the money part of an order as settled (merchant confirmed receipt, or admin decided a dispute).
 * The commission deduction and the referral accrue in finalizeOrder_, and only once the order is also Delivered.
 */
function settleOrder_(order, byAdmin) {
  updateOrder_(order.OrderID, {
    SettlementStatus: "Settled",
    MerchantSettlementConfirmed: !byAdmin,
    SettlementConfirmedAt: authNow_()
  });
  finalizeOrder_(order.OrderID);
}

// Return handback fields are separate from customer delivery codes and money settlement.
const RETURN_HANDOFF_COLUMNS_ = ["ReturnID", "ReturnOTP", "ReturnOTPAttempts", "ReturnOTPCreatedAt", "ReturnHandedOverAt", "ReturnHandedOverBy"];
function returnHandoffColumnsState_() {
  adminGuard_();
  const sheet = getDB_().getSheetByName(APP.SHEETS.ORDERS);
  if (!sheet) throw new Error("شيت Orders غير موجود. لم يتم تغيير أي شيء.");
  const lastCol = sheet.getLastColumn();
  const existing = lastCol < 1 ? [] : sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String);
  return {sheet:sheet,lastCol:lastCol,missing:RETURN_HANDOFF_COLUMNS_.filter(c=>!existing.includes(c))};
}
function migrateReturnHandoffColumnsOrders() {
  adminGuard_();
  return withLock_(()=>{
    const st = returnHandoffColumnsState_();
    if (st.missing.length) {
      const range = st.sheet.getRange(1,st.lastCol+1,1,st.missing.length);
      range.setValues([st.missing]);
      range.setBackground("#000000").setFontColor("#FFFFFF").setFontWeight("bold");
    }
    Logger.log(JSON.stringify({addedHeaders:st.missing,dataRowsChanged:0}));
  });
}
function returnHandoffColumnsReady_() {
  try { requireColumns_(APP.SHEETS.ORDERS,RETURN_HANDOFF_COLUMNS_); }
  catch(e) { throw new Error("خطوة المرتجع محتاجة تحديث أعمدة قاعدة البيانات. تواصل مع الإدارة."); }
}
function newReturnHandoffFields_(order) {
  // No return code: the courier records the handback and the merchant confirms it from their account.
  return {ReturnID:String(order.ReturnID || newID_("RET")),ReturnOTP:"",ReturnOTPAttempts:0,ReturnOTPCreatedAt:"",ReturnHandedOverAt:"",ReturnHandedOverBy:""};
}
function merchantPrepareReturnCode(data) {
  data = data || {};
  const user = authRequireSession_(data.token,"merchant");
  return withLock_(()=>{
    const o = getOrder_(data.orderID);
    if (!o || String(o.MerchantID)!==String(user.UserID)) throw new Error("الأوردر غير موجود.");
    const isFull = String(o.Status)==="Returned";
    const isPartial = String(o.Status)==="Delivered" && String(o.PartialReturnState||"")==="AwaitingHandoff";
    if (bool_(o.MerchantReturnConfirmed)) return {success:true,alreadyConfirmed:true};
    if (!isFull && !isPartial) throw new Error("المرتجع ده مش محتاج رمز جديد.");
    if (o.ReturnHandedOverAt) return {success:true,handedOver:true};
    returnHandoffColumnsReady_();
    if (!o.ReturnID) {
      updateOrder_(o.OrderID,newReturnHandoffFields_(o));
    }
    const fresh = getOrder_(o.OrderID) || {};
    return {success:true,returnID:String(fresh.ReturnID||""),returnCode:""};
  });
}
function courierConfirmReturnHandoff(data) {
  data = data || {};
  const user = authRequireSession_(data.token,"courier");
  return withLock_(()=>{
    const o = getOrder_(data.orderID);
    if (!o || returnCarrierID_(o)!==String(user.UserID)) throw new Error("الأوردر غير موجود.");
    const transfer=returnTransferRecord_(o);if(transfer&&transfer.cashReceivedAt&&transfer.state!=="Committed")throw new Error("نقل العهدة بدأ بعد تأكيد الفلوس. كمّله مع المندوب المستلم أو تواصل بالإدارة.");
    if(transfer&&transfer.state==="Committed"&&(data.returnCashReceived!==true||round2_(data.receivedAmount)!==returnOwedToCourier_(o)))throw new Error("راجع إجمالي التحصيل وأكد استلامه فعلًا من التاجر.");
    if (String(o.Status)!=="Returned" || bool_(o.MerchantReturnConfirmed)) throw new Error("المرتجع ده مش متاح لتسجيل التسليم.");
    if (data.returnID && o.ReturnID && String(data.returnID)!==String(o.ReturnID)) throw new Error("راجع رقم المرتجع عند التاجر، وحدّث صفحة الرحلة.");
    if (o.ReturnHandedOverAt) return {success:true,alreadyRecorded:true,pendingMerchantConfirmation:true,handedOverAt:o.ReturnHandedOverAt};
    returnHandoffColumnsReady_();
    const rid = String(o.ReturnID || newID_("RET"));
    // This records handback only. No ledger, money confirmation, final return confirmation or trip completion here.
    const handedOverAt = authNow_();
    if(transfer&&transfer.state==="Committed"){transfer.merchantCashReceivedAt=handedOverAt;transfer.merchantCashAmount=returnOwedToCourier_(o);returnTransferSave_(o,transfer,{ReturnID:rid,ReturnOTP:"",ReturnHandedOverAt:handedOverAt,ReturnHandedOverBy:String(user.UserID)});}else updateOrder_(o.OrderID,{ReturnID:rid,ReturnOTP:"",ReturnHandedOverAt:handedOverAt,ReturnHandedOverBy:String(user.UserID)});
    return {success:true,pendingMerchantConfirmation:true,handedOverAt:handedOverAt};
  });
}

function merchantConfirmReturn(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (String(order.Status) !== "Returned") throw new Error("هذا الأوردر ليس مرتجعًا.");
    if (bool_(order.MerchantReturnConfirmed)) throw new Error("تم تأكيد استلام المرتجع من قبل.");
    if (String(order.SettlementTiming) === "cash" && String(order.SettlementStatus) === "CashAsk") throw new Error("جاوب الأول: استلمت فلوس الأوردر كاش من المندوب؟");
    if (!order.ReturnHandedOverAt) throw new Error("المندوب لسه ما سجّلش تسليم المرتجع. أول ما يسلّمهولك ويسجّله هتقدر تأكد الاستلام.");
    if(returnTransferCommitted_(order))return returnTransferFinalize_(order,data);
    // A refused order costs the merchant delivery 100 + return 50. So the platform keeps both its shares:
    // the held 20 commission is taken for good, and the 10 platform share of the return fee is taken from the courier.
    // (The courier collects 100 + 50 from the merchant directly; 80 + 40 stay with him.)
    requireColumns_(APP.SHEETS.ORDERS, ["ReturnFeeLedgerID", "CommissionAccruedAt"]);
    let feeLedger = "";
    if (String(order.CommissionStatus) === "Held") {
      const returnCommissionDeduction_ = commissionDeductAmount_(order);
      if (returnCommissionDeduction_ > 0 && !commissionAlreadyDeducted_(order.OrderID, order.CourierID, "return-delivery-commission")) balanceMove_(order.CourierID, "DEDUCT", returnCommissionDeduction_,
        order.OrderID, order.TripID, "return-delivery-commission");
    }
    feeLedger = balanceMove_(order.CourierID, "RETURNFEE", num_(order.ReturnPlatformShare) || APP.RETURN_PLATFORM_SHARE,
      order.OrderID, order.TripID, "return-fee");
    updateOrder_(order.OrderID, {
      MerchantReturnConfirmed: true,
      ReturnConfirmedAt: authNow_(),
      ReturnFeeLedgerID: feeLedger,
      CommissionStatus: String(order.CommissionStatus) === "Held" ? "Deducted" : order.CommissionStatus,
      CommissionAccruedAt: authNow_()
    });
    refreshTripStatus_(order.TripID);
    return {success: true};
  });
}

/** Item 37 demo scratch orders: four return-receipt cases on the demo merchant only. Removed by og37Cleanup. */
/** Launch-offer card config: a Config sheet with Key/Value rows. Empty or missing means the card stays hidden. */
function ogConfigGet_(key) {
  try {
    const sh = getDB_().getSheetByName("Config");
    if (!sh) return "";
    const v = sh.getDataRange().getValues();
    for (let i = 1; i < v.length; i++) {
      if (String(v[i][0] || "").trim() === String(key)) return String(v[i][1] == null ? "" : v[i][1]).trim();
    }
  } catch (e) {}
  return "";
}
function courierLaunchOffer(data) {
  data = data || {};
  authRequireSession_(data.token, "courier");
  return {
    title: ogConfigGet_("LAUNCH_OFFER_TITLE"),
    body: ogConfigGet_("LAUNCH_OFFER_BODY"),
    progress: ogConfigGet_("LAUNCH_OFFER_PROGRESS"),
    cta: ogConfigGet_("LAUNCH_OFFER_CTA")
  };
}

function og37Cleanup_() {
  const rows = readTable_(APP.SHEETS.ORDERS).filter(o => String(o.CustomerName || "").indexOf(DEMO.TAG + " og37 ") === 0);
  const ids = {}; rows.forEach(o => { ids[String(o.OrderID)] = true; });
  if (!rows.length) return 0;
  demoDeleteRows_(APP.SHEETS.TRIP_ORDERS, r => !!ids[String(r.OrderID)]);
  demoDeleteRows_(APP.SHEETS.ORDERS, o => !!ids[String(o.OrderID)]);
  return rows.length;
}

function og37Cleanup(data) {
  const user = authRequireSession_((data || {}).token, "merchant");
  if (!bool_(user.IsDemo)) throw new Error("ده متاح في حساب التجربة بس.");
  return withLock_(() => ({ success: true, removed: og37Cleanup_() }));
}

/** Owner migration (demo-guarded, idempotent): adds ONLY the missing FineDismissedAt header to the end of Orders row 1. */
/** Item 36 demo data (demo merchant only): two cancelled-after-acceptance orders, one whose fine was covered by the wallet, one still unpaid. */
function og36Cleanup_() {
  const rows = readTable_(APP.SHEETS.ORDERS).filter(o => String(o.CustomerName || "").indexOf(DEMO.TAG + " og36 ") === 0);
  const ids = {}; rows.forEach(o => { ids[String(o.OrderID)] = true; });
  if (!rows.length) return 0;
  demoDeleteRows_(APP.SHEETS.FINES, r => !!ids[String(r.OrderID)]);
  demoDeleteRows_(APP.SHEETS.TRIP_ORDERS, r => !!ids[String(r.OrderID)]);
  demoDeleteRows_(APP.SHEETS.ORDERS, o => !!ids[String(o.OrderID)]);
  return rows.length;
}

/** Item 36: hides the cancel-after-acceptance fine card from the merchant home for this account, on every device. */
function merchantDismissFineCard(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    requireColumns_(APP.SHEETS.ORDERS, ["FineDismissedAt"]);
    updateOrder_(order.OrderID, { FineDismissedAt: authNow_() });
    return { success: true };
  });
}

/** Lets the merchant see the transfer proof for one of their own orders. */
function merchantGetProof(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const order = getOrder_(data.orderID);
  if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
  const result = {success: true, method: order.SettlementMethod || "", txnRef: order.SettlementProofRef || "", image: ""};
  if (order.SettlementProofFileID) {
    try {
      const blob = DriveApp.getFileById(String(order.SettlementProofFileID)).getBlob();
      result.image = "data:" + blob.getContentType() + ";base64," + Utilities.base64Encode(blob.getBytes());
    } catch (e) {
      // The file is missing or unreadable: say so instead of a generic failure, and still return the transaction number.
      result.imageError = "الصورة مش متاحة دلوقتي (الملف على السيرفر مش اتفتح). ابلّغ الإدارة لو محتاجها.";
    }
  }
  if (!result.txnRef && !result.image && !result.imageError) {
    throw new Error("لا يوجد إثبات لهذا الأوردر.");
  }
  return result;
}

/**
 * Anonymous 1-5 rating, no comment. Allowed once per order per side,
 * only after the settlement is closed.
 * Merchant rates the courier. Courier rates the merchant.
 */
function submitRatingCore_(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const stars = Number(data.stars);
  const comment = String(data.comment || '').trim();
  if (comment.length > 500) throw new Error('التعليق بحد أقصى 500 حرف.');
  if (comment && !['merchant','personal','courier'].includes(user.Role)) throw new Error('التعليق غير متاح لهذا الحساب.');
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) throw new Error("التقييم لازم يكون من 1 إلى 5.");
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order) throw new Error("الأوردر غير موجود.");
    const retOk = String(order.Status) === "Returned" && bool_(order.MerchantReturnConfirmed) && !returnTransferCommitted_(order) && (user.Role === "merchant" || user.Role === "personal") && String(order.MerchantID) === String(user.UserID) && !!order.CourierID;
    if (String(order.Status) !== "Delivered" && !retOk) {
      throw new Error("التقييم متاح بعد تسليم الأوردر أو وصول المرتجع للتاجر فقط.");
    }
    let targetID, flag;
    const prevTarget = String(data.targetID || "").trim();
    if (prevTarget) {
      if (!((user.Role === "merchant" || user.Role === "personal") && String(order.MerchantID) === String(user.UserID))) throw new Error("غير مسموح لك بتقييم هذا الأوردر.");
      const logP = courierChangeLogRead_(order.OrderID);
      if (!logP.some(l => String(l.fromID) === prevTarget)) throw new Error("المندوب ده مش مندوب سابق للأوردر.");
      const priorP = readTable_(APP.SHEETS.RATINGS).some(r=>String(r.OrderID)===String(order.OrderID)&&String(r.RaterID)===String(user.UserID)&&String(r.TargetID)===String(prevTarget));
      if (priorP) return { success: true, alreadyRecorded: true };
      requireColumns_(APP.SHEETS.RATINGS,['Comment']);
      appendStrict_(APP.SHEETS.RATINGS, { RatingID: newID_("RAT"), OrderID: order.OrderID, RaterID: user.UserID, RaterRole: user.Role, TargetID: prevTarget, Stars: stars, Comment: comment, CreatedAt: authNow_() });
      return { success: true, previousCourier: prevTarget };
    }
    if ((user.Role === "merchant" || user.Role === "personal") && String(order.MerchantID) === String(user.UserID)) {
      targetID = order.CourierID; flag = "MerchantRated";
    } else if (user.Role === "courier" && String(order.CourierID) === String(user.UserID)) {
      targetID = order.MerchantID; flag = "CourierRated";
    } else {
      throw new Error("غير مسموح لك بتقييم هذا الأوردر.");
    }
    if (bool_(order[flag])) throw new Error("تم تقييم هذا الأوردر من قبل.");
    const prior = readTable_(APP.SHEETS.RATINGS).some(r=>String(r.OrderID)===String(order.OrderID)&&String(r.RaterID)===String(user.UserID)&&String(r.TargetID)===String(targetID));
    if(prior){const c={};c[flag]=true;updateOrder_(order.OrderID,c);return {success:true,alreadyRecorded:true};}
    requireColumns_(APP.SHEETS.RATINGS,['Comment']);
    appendStrict_(APP.SHEETS.RATINGS, {
      RatingID: newID_("RAT"), OrderID: order.OrderID, RaterID: user.UserID,
      RaterRole: user.Role, TargetID: targetID, Stars: stars, Comment: comment, CreatedAt: authNow_()
    });
    const changes = {};
    changes[flag] = true;
    updateOrder_(order.OrderID, changes);
    return {success: true};
  });
}

/**
 * Last known courier position for one of the merchant's active orders.
 * ETA to the pickup point is only available when the merchant's saved map link contains coordinates.
 */
/** Demo tracking only: the point a fraction of the way along a polyline, plus the road still ahead of it. */
function demoPointOnPath_(path, f) {
  const rad = Math.PI / 180;
  const segs = [];
  let total = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i], b = path[i + 1];
    const dl = (b.lat - a.lat) * rad, dg = (b.lng - a.lng) * rad;
    const h = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dg / 2) * Math.sin(dg / 2);
    const d = 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
    segs.push({ a: a, b: b, d: d });
    total += d;
  }
  const first = path[0], lastP = path[path.length - 1];
  if (!total) return { point: { lat: first.lat, lng: first.lng }, rest: [{ lat: first.lat, lng: first.lng }, { lat: lastP.lat, lng: lastP.lng }] };
  let want = Math.max(0, Math.min(1, f)) * total, i = 0;
  while (i < segs.length - 1 && want > segs[i].d) { want -= segs[i].d; i++; }
  const sg = segs[i];
  const t = sg.d ? Math.max(0, Math.min(1, want / sg.d)) : 0;
  const point = { lat: sg.a.lat + (sg.b.lat - sg.a.lat) * t, lng: sg.a.lng + (sg.b.lng - sg.a.lng) * t };
  const rest = [{ lat: point.lat, lng: point.lng }].concat(path.slice(i + 1).map(q => ({ lat: q.lat, lng: q.lng })));
  return { point: point, rest: rest };
}

function merchantGetCourierLocation(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const order = getOrder_(data.orderID);
  if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
  const st = String(order.Status);
  const isRet = st === "Returned";
  const trackTripID = isRet ? String(order.ReturnCarrierTripID || order.TripID || "") : String(order.TripID || "");
  if (!trackTripID || (st !== "Assigned" && st !== "PickedUp" && !isRet)) throw new Error("التتبع متاح أثناء الرحلة فقط.");
  const trackCourierID = isRet ? returnCarrierID_(order) : String(order.CourierID);
  const courier = authFindUserByID_(trackCourierID);
  const trip = readTable_(APP.SHEETS.TRIPS).find(t => String(t.TripID) === trackTripID) || {};
  const result = {
    success: true, status: st, tripName: trip.TripName || "",
    courierID: String(trackCourierID), courierVerified: courierVerified_(courier), courierName: courier ? courier.Name : "",
    // Shown on the merchant's tracking card above the tracking link: the order receipt code while the order is on its way
    // to the customer, or the return receipt code while a return is heading back to the merchant.
    deliveryCode: "",
    returnCode: "",
    returnHandedOver: !!(isRet && order.ReturnHandedOverAt && !bool_(order.MerchantReturnConfirmed)),
    location: null, ageSeconds: null,
    pickup: null, eta: null, etaNote: "", arrived: !!(trip.ArrivedAt && !trip.LeftAt)
  };
  // A committed return transfer with no return trip id must never fall back to the previous courier's trip.
  if (isRet && returnTransferCommitted_(order) && !String(order.ReturnCarrierTripID || "").trim()) {
    result.etaNote = "مندوب المرتجع اتغيّر. في انتظار بدء رحلة الرجوع.";
    result.pickup = coordsFromUrl_(order.PickupMapURL);
    return result;
  }
  demoCourierVehicleSeed_(trackCourierID);
  { try { if (courier) result.courierPhoto = chatPeerPhoto_(courier); } catch (e) {} }
  try { if (courier) result.courierPhone = String(courier.Phone || ""); } catch (e) {}
  try { const vd_ = courierDossierRead_(trackCourierID) || {}; var vv_ = vd_.vehicle || {}; result.courierVehicle = {type: String(vv_.type || ""), brand: String(vv_.brand || ""), model: String(vv_.model || ""), color: String(vv_.color || ""), plate: String(vv_.plate || ""), modelKey: String(vv_.modelKey || ""), colorKey: String(vv_.colorKey || ""), idTail: (courierVehicleLight_(vv_.type) ? String((courier || {}).NationalID || "").replace(/\D/g, "").slice(-4) : ""), hasPhoto: !!((vv_.docs || {}).vehiclePhotoFront || (vv_.docs || {}).vehicleFront)}; } catch (e) { result.courierVehicle = null; } // og25
  let raw = CacheService.getScriptCache().get(locationKey_(trackTripID));
  const demo = bool_(order.IsDemo);
  let pickup = coordsFromUrl_(order.PickupMapURL);
  if (demo && !pickup) pickup = {lat: 30.0561, lng: 31.2000};
  result.pickup = pickup;
  if (!raw && demo) {
    const dd = {lat: 30.0605, lng: 31.2055};
    const p = (Date.now() % 180000) / 180000;
    const tg0 = st === "PickedUp" ? dd : (isRet ? pickup : pickup);
    const s0 = st === "PickedUp" ? pickup : {lat: pickup.lat + 0.004, lng: pickup.lng - 0.005};
    const f = 0.25 + 0.6 * p;
    raw = JSON.stringify({lat: s0.lat + (tg0.lat - s0.lat) * f, lng: s0.lng + (tg0.lng - s0.lng) * f, at: new Date().toISOString()});
  }
  if (!raw) {
    result.etaNote = "لم يصل موقع المندوب بعد. تأكد إن المندوب فاتح التطبيق ومفعّل إذن الموقع.";
    return result;
  }
  const loc = JSON.parse(raw);
  result.location = {lat: loc.lat, lng: loc.lng, at: loc.at};
  result.ageSeconds = Math.max(0, Math.round((Date.now() - new Date(loc.at).getTime()) / 1000));
  if (isRet && pickup) {
    /* Returned / failed delivery: the merchant also gets the original delivery road (pickup to customer); the return road is the courier's eta line. */
    try {
      const rp = {lat: Number(order.DeliveryLat), lng: Number(order.DeliveryLng)};
      if (order.DeliveryLat !== "" && order.DeliveryLat !== undefined && isFinite(rp.lat) && isFinite(rp.lng) && !(rp.lat === 0 && rp.lng === 0)) {
        const dl_ = trackRouteCached_("DL" + String(order.OrderID), pickup, rp);
        if (dl_ && dl_.line && dl_.line.length > 1) result.deliveryLine = dl_.line;
        result.dest = pickup;
      }
    } catch (e) { /* the extra line is optional */ }
  }
  if (st === "PickedUp") {
    const dp = {lat: Number(order.DeliveryLat), lng: Number(order.DeliveryLng)};
    if (order.DeliveryLat !== "" && order.DeliveryLat !== undefined && isFinite(dp.lat) && isFinite(dp.lng) && !(dp.lat === 0 && dp.lng === 0)) {
      result.dest = dp;
      if (!data.noEta) { try { result.eta = etaMinutes_(loc, dp); } catch (e) { /* ETA is optional */ } }
    }
  }
  if ((st === "Assigned" || isRet) && !result.arrived) {
    if (pickup) {
      if (!data.noEta) result.eta = etaMinutes_(loc, pickup);
    } else {
      result.etaNote = "الوقت المتبقي غير متاح لأن رابط خريطة الاستلام لا يحتوي إحداثيات.";
    }
  }
  if (demo && result.location) {
    const tg = st === "PickedUp" ? (result.dest || { lat: 30.0605, lng: 31.2055 }) : pickup;
    if (st === "PickedUp") result.dest = tg;
    const s0 = st === "PickedUp" ? pickup : { lat: pickup.lat + 0.004, lng: pickup.lng - 0.005 };
    const f = 0.25 + 0.6 * ((Date.now() % 180000) / 180000);
    /* a demo order follows the same real road route a live order gets, so the dot sits on one line instead of a fake V */
    let path = null, mins = 0;
    try {
      const tr = trackRouteCached_(String(order.TripID || order.OrderID || "DEMO"), s0, tg);
      if (tr && tr.line && tr.line.length > 1) { path = tr.line.map(p => ({ lat: p[0], lng: p[1] })); mins = Number(tr.minutes) || 0; }
    } catch (e) { path = null; }
    if (!path) path = [s0, { lat: (s0.lat + tg.lat) / 2 + 0.003, lng: (s0.lng + tg.lng) / 2 - 0.003 }, tg];
    const on = demoPointOnPath_(path, f);
    result.location = { lat: on.point.lat, lng: on.point.lng, at: new Date().toISOString() };
    result.ageSeconds = 0;
    let left = 0;
    if (mins) left = Math.max(1, Math.round(mins * (1 - f)));
    if (!left) {
      const rad = Math.PI / 180, a1 = result.location;
      const dl = (tg.lat - a1.lat) * rad, dg = (tg.lng - a1.lng) * rad;
      const h = Math.sin(dl / 2) * Math.sin(dl / 2) + Math.cos(a1.lat * rad) * Math.cos(tg.lat * rad) * Math.sin(dg / 2) * Math.sin(dg / 2);
      const km = 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h)) * 1.3;
      left = Math.max(1, Math.round(km / 0.35));
    }
    result.eta = { minutes: left, line: on.rest.map(p => [p.lat, p.lng]) };
    result.etaNote = "";
  }
  return result;
}

/**
 * PUBLIC page data (no login). Anyone holding the long random link can read it.
 * Shows: store name, status, courier first name, the delivery code, and the courier position
 * only while the order is on its way to the customer (PickedUp). No phone numbers, no addresses.
 */
function publicTrackGetStatus(data) {
  const token = String((data || {}).token || "").trim();
  const orders=readTable_(APP.SHEETS.ORDERS);
  const order=publicTrackFindOrder_(token,orders);
  try { const vk = "CUSTOMER:" + String(order.OrderID); if (!chatPeerReadAt_(vk, String(order.OrderID) + ":V")) chatStampSet_(vk, String(order.OrderID) + ":V", true); } catch (e) {}
  const reputations=reputationIndex_(orders,readTable_(APP.SHEETS.RATINGS));
  const st = String(order.Status);
  const merchant = authFindUserByID_(order.MerchantID) || {};
  /* The customer sees the same courier the merchant sees: the return carrier and return trip once a transfer is committed. */
  const isRet = st === "Returned";
  const trackCourierID_ = isRet ? returnCarrierID_(order) : String(order.CourierID || "");
  const trackTripID_ = isRet ? String(order.ReturnCarrierTripID || order.TripID || "") : String(order.TripID || "");
  const courier = trackCourierID_ ? authFindUserByID_(trackCourierID_) : null;
  const labels = {
    New: "الأوردر مسجل وبنجهّز مندوب",
    Assigned: "تم قبول المندوب",
    PickedUp: "الأوردر معاك قريب. المندوب في الطريق إليك",
    Delivered: "تم تسليم الأوردر",
    Returned: bool_(order.MerchantReturnConfirmed) ? "التاجر أكد استلام المرتجع" : "العميل رفض الاستلام، والأوردر راجع للتاجر",
    Cancelled: "تم إلغاء الأوردر"
  };
  const returnClosed_ = isRet && bool_(order.MerchantReturnConfirmed);
  const active = st === "PickedUp" || st === "Assigned" || (isRet && !returnClosed_);
  const res = {
    success: true, status: st, statusText: labels[st] || st,
    /* Tracking is over once the customer took the order or the merchant closed the return. */
    trackEnded: st === "Delivered" || returnClosed_ === true,
    doorArrived: st === "PickedUp" && !!String(order.DoorArrivedAt || ""),
    doorWaitSeconds: st === "PickedUp" && order.DoorArrivedAt ? doorWaitSeconds_(order) : null,
    orderID: String(order.OrderID || ""),
    storeName: merchant.StoreName || merchant.Name || "",
    courierVerified: !!courier && courierVerified_(courier),
    courierName: courier && (st === "Assigned" || st === "PickedUp" || st === "Delivered" || isRet) ? String(courier.Name || "").trim().split(/\s+/)[0] : "",
    scheduledDate: !!order.ScheduledFor && !isDue_(order) ? schedParts_(order).date : "",
    scheduledTime: !!order.ScheduledFor && !isDue_(order) ? schedParts_(order).time : "",
    deliveryCode: "",
    deliveredAt: st === "Delivered" ? String(order.DeliveredAt || "") : "",
    customerRated: st === "Delivered" ? ogCustRated26_(order.OrderID) : false,
    merchantReputation: reputationFor_(reputations,order.MerchantID),
    courierReputation: courier?reputationFor_(reputations,trackCourierID_):null,
    location: null, ageSeconds: null,
    returnSwap: !!(isRet && returnTransferCommitted_(order)),
    courierChange: (function(){try{var lg_=courierChangeLogRead_(order.OrderID);if(!lg_||!lg_.length)return null;var l_=lg_[lg_.length-1];return {at:l_.at,fromName:l_.fromName,toName:l_.toName,toPhoto:l_.toPhoto,reason:l_.reason||""}}catch(e){return null}})()
  };
  try { if (trackTripID_) { const tr_ = readTable_(APP.SHEETS.TRIPS).filter(t => String(t.TripID) === String(trackTripID_))[0]; res.tripName = tr_ ? String(tr_.TripName || "") : ""; } } catch (e) {}
  try { if (courier && (st === "Assigned" || st === "PickedUp" || st === "Delivered" || isRet)) res.courierPhoto = chatPeerPhoto_(courier); } catch (e) {}
  if (active && trackTripID_) {
    const raw = CacheService.getScriptCache().get(locationKey_(trackTripID_));
    if (raw) {
      const loc = JSON.parse(raw);
      res.location = {lat: loc.lat, lng: loc.lng};
      res.ageSeconds = Math.max(0, Math.round((Date.now() - new Date(loc.at).getTime()) / 1000));
    }
  }
  if (!res.location && (st === "Assigned" || st === "PickedUp" || isRet)) {
    try {
      const pk = coordsFromUrl_(order.PickupMapURL), dl = {lat: Number(order.DeliveryLat), lng: Number(order.DeliveryLng)};
      const base = pk || (isFinite(dl.lat) && isFinite(dl.lng) && dl.lat && dl.lng ? dl : null);
      if (base) { res.location = {lat: base.lat, lng: base.lng}; res.approxLocation = true; }
    } catch (e) {}
  }
  if (courier && (st === "Assigned" || st === "PickedUp" || isRet)) {
    try {
      demoCourierVehicleSeed_(trackCourierID_);
      demoCourierVehicleSeed_(trackCourierID_);
      const vd = courierDossierRead_(trackCourierID_) || {}; const vv = vd.vehicle || {};
      res.courierVehicle = {type: String(vv.type || ""), brand: String(vv.brand || ""), model: String(vv.model || ""), color: String(vv.color || ""), plate: String(vv.plate || ""), modelKey: String(vv.modelKey || ""), colorKey: String(vv.colorKey || ""), idTail: (courierVehicleLight_(vv.type) ? String((courier || {}).NationalID || "").replace(/\D/g, "").slice(-4) : ""), hasPhoto: !!((vv.docs || {}).vehiclePhotoFront || (vv.docs || {}).vehicleFront)};
    } catch (e) { res.courierVehicle = null; }
  }
  if (active && res.location) {
    /* On the way back the destination is the merchant's pickup point, not the customer's door. */
    let dest_ = null;
    if (isRet) { try { dest_ = coordsFromUrl_(order.PickupMapURL); } catch (e) { dest_ = null; } }
    else {
      const dLat = Number(order.DeliveryLat), dLng = Number(order.DeliveryLng);
      if (isFinite(dLat) && isFinite(dLng) && dLat && dLng) dest_ = {lat: dLat, lng: dLng};
    }
    if (dest_) {
      res.destination = dest_;
      try {
        const tr = trackRouteCached_(trackTripID_, res.location, res.destination, !!(data||{}).fresh);
        if (tr) { res.etaMinutes = tr.minutes; if (tr.line && tr.line.length > 1) res.routeLine = tr.line; }
      } catch (e) { /* tracking never fails because routing failed */ }
    }
  }
  return res;
}

/** Customer-tracking route: one Geoapify call per trip per 4 minutes unless the courier moved over 250 m. Falls back to a rough estimate. */
function trackRouteCached_(tripID, from, to, fresh) {
  const key = "TRKRT_" + String(tripID);
  let cache = null;
  try {
    cache = CacheService.getScriptCache();
    const h = JSON.parse(cache.get(key) || "null");
    if (!fresh && h && typeof h.at === "number" && Date.now() - h.at < (h.value && h.value.line ? 240000 : 0) && !trackOffLine_(h.value && h.value.line, from) && h.to && Math.abs(h.to.lat - to.lat) < 0.0001 && Math.abs(h.to.lng - to.lng) < 0.0001 && haversineKm_(h.from, from) < 0.25) {
      const left = Math.max(1, Math.round(h.value.minutes - (Date.now() - h.at) / 60000));
      return {minutes: left, line: h.value.line};
    }
  } catch (e) { /* cache failure never blocks */ }
  let gr = null;
  try { gr = tomtomRoute_({lat: from.lat, lng: from.lng}, to); } catch (e) { gr = null; }
  if (!gr) { try { gr = geoRoute_({lat: from.lat, lng: from.lng}, to); } catch (e) { gr = null; } }
  if (gr && typeof gr.minutes === "number" && isFinite(gr.minutes) && gr.minutes >= 1) {
    const value = {minutes: gr.minutes, line: gr.line};
    try { if (cache) cache.put(key, JSON.stringify({at: Date.now(), from: {lat: from.lat, lng: from.lng}, to: {lat: to.lat, lng: to.lng}, value: value}), 300); } catch (e) { /* ignore */ }
    return value;
  }
  return {minutes: Math.max(1, Math.round(haversineKm_(from, to) * 1.4 / 20 * 60)), line: []};
}

/**
 * Records that the tracking link was sent to the customer. The first one to tap wins:
 * if it was already sent, nothing is overwritten and the caller is told who sent it and when.
 */
function markLinkSent_(orderID, by) {
  return withLock_(() => {
    const order = getOrder_(orderID);
    if (!order) throw new Error("الأوردر غير موجود.");
    if (["Delivered", "Returned", "Cancelled"].includes(String(order.Status))) throw new Error("الأوردر منتهي، مفيش داعي للرابط.");
    if (!order.TrackToken) throw new Error("الأوردر ليس له رابط تتبع.");
    requireColumns_(APP.SHEETS.ORDERS, ["LinkSentAt", "LinkSentBy"]);
    if (order.LinkSentAt) return {success: true, alreadySent: true, sentAt: order.LinkSentAt, sentBy: order.LinkSentBy, deliveryCode: ""};
    const now = authNow_();
    updateOrder_(order.OrderID, {LinkSentAt: now, LinkSentBy: by});
    return {success: true, alreadySent: false, sentAt: now, sentBy: by, deliveryCode: ""};
  });
}

function merchantMarkLinkSent(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const order = getOrder_(data.orderID);
  if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
  return markLinkSent_(order.OrderID, "merchant");
}

// =====================================================
// COURIER LAYER
// =====================================================

// Money goes from the courier straight to the merchant: InstaPay or an e-wallet (Vodafone Cash and similar).
const COURIER_METHODS = ["instapay", "wallet"];
// advance = proof of transfer before pickup. delivery = transfer when the customer receives, proof right after.
const COURIER_TIMINGS = ["advance", "delivery", "cash"];

/** Cash orders delivered before the fix were wrongly left waiting for a transfer proof: put back the merchant's own answer. */
function cashStuckFix_(mine) {
  const stuck = mine.filter(o => String(o.SettlementTiming) === "cash" && String(o.Status) === "Delivered" &&
    String(o.SettlementStatus) === "AwaitingProof" && !o.SettlementProofRef && !o.SettlementProofFileID);
  if (!stuck.length) return;
  try {
    const complained = {};
    readTable_(APP.SHEETS.COMPLAINTS).forEach(c => { if (String(c.Reason) === "لم أستلم فلوس الأوردر كاش") complained[String(c.OrderID)] = true; });
    const locked = OG_LOCK_DEPTH_ > 0 ? fn => fn() : withLock_;   // some callers already hold the lock
    locked(() => stuck.forEach(o => {
      const f = getOrder_(o.OrderID);
      if (!f || complained[String(o.OrderID)] || String(f.SettlementStatus) !== "AwaitingProof" || f.SettlementProofRef || f.SettlementProofFileID) return;
      const st = bool_(f.MerchantSettlementConfirmed) ? "Settled" : "CashAsk";
      updateOrder_(f.OrderID, {SettlementStatus: st});
      if (st === "Settled") finalizeOrder_(f.OrderID);
      o.SettlementStatus = st;
    }));
  } catch (e) { console.warn("cash fix - " + (e && e.message)); }
}

function courierGate_(orders, courierID) {
  const mine = orders.filter(o => String(o.CourierID) === String(courierID));
  cashStuckFix_(mine);
  const proof = mine.filter(o => String(o.SettlementStatus) === "AwaitingProof" &&
    ["Assigned", "PickedUp", "Delivered"].includes(String(o.Status)));
  // The lock opens when the courier UPLOADS the proof (the merchant's confirmation is not on the critical path).
  // It stays shut only while the proof is missing (gate.proof).
  // A merchant dispute never locks the courier's next trip any more: the admin decides, the courier keeps working.
  const open = [];
  // An order already rated by this courier (rating row exists) is never "unrated", even if its CourierRated flag was not set or a duplicate row has it false.
  const rated = {}; readTable_(APP.SHEETS.RATINGS).forEach(r => { if (String(r.RaterID) === String(courierID)) rated[String(r.OrderID)] = true; });
  const flagged = {}; orders.forEach(o => { if (bool_(o.CourierRated)) flagged[String(o.OrderID)] = true; });
  const unrated = mine.filter(o => String(o.Status) === "Delivered" &&
    String(o.SettlementStatus) === "Settled" && !bool_(o.CourierRated) && !rated[String(o.OrderID)] && !flagged[String(o.OrderID)]);
  return {proof: proof, open: open, unrated: unrated};
}

/** The courier may open a dispute when the proof was sent, the merchant did not confirm, and DISPUTE_HOURS passed. */
function canDispute_(o) {
  if (String(o.SettlementStatus) !== "AwaitingMerchant") return false;
  const t = Date.parse(String(o.SettlementSubmittedAt || ""));
  return !isNaN(t) && Date.now() - t >= APP.DISPUTE_HOURS * 3600000;
}

/** A refused parcel the courier still holds: the merchant has not confirmed getting it back. */
function courierCarriesReturn_(o) {
  return String(o.Status) === "Returned" && !bool_(o.MerchantReturnConfirmed);
}

/** The courier's latest pinged position, from any of his active trips. Null when none is known. */
function courierLastLocation_(courierID) {
  const cache = CacheService.getScriptCache();
  let best = null;
  readTable_(APP.SHEETS.TRIPS).filter(t => String(t.CourierID) === String(courierID) && String(t.Status) === "Active").forEach(t => {
    const raw = cache.get(locationKey_(t.TripID));
    if (!raw) return;
    const loc = JSON.parse(raw);
    if (!best || String(loc.at) > String(best.at)) best = loc;
  });
  return best;
}

/**
 * Return-leg matching. A courier carrying refused parcels may only take orders whose pickup lies on his way
 * from where he is now to the merchant's place: going to the pickup and then on to the merchant must not be
 * much longer than going straight there. Returns {carrying, ok, note}.
 */
/**
 * Sender (merchant or personal account) phone privacy. The phone is NOT shown on offers.
 * It is released as soon as cancelling costs the merchant a fine, i.e. once a courier accepted the order (merchantCancelOrder:
 * Assigned = fine), and stays until the order is delivered, returned or cancelled. Only the order's own courier on his active trip gets it.
 * (Owner's rule, 2026-12-22; it replaced the "5 minutes away" rule.)
 */
const SPV = {ROUTE_MAX_STOPS: 24, MAX_LOCATION_AGE_S: 90};
function senderPhoneVisible_(o, trip) {
  if (!trip || !trip.TripID || !o) return false;
  if (!["Assigned", "PickedUp"].includes(String(o.Status))) return false;
  if (String(trip.Status) !== "Active" || String(o.TripID) !== String(trip.TripID)) return false;
  return !!o.CourierID && String(o.CourierID) === String(trip.CourierID);
}

/* The courier needs the customer's number and address to do the job, not for ever. 48 hours after an order has ended, with nothing left open
   (parcel to give back, payment still discussed), he keeps the first name and the area for his records and nothing more. */
const CUSTOMER_KEEP_MS_ = 48 * 3600 * 1000;
function customerDataOver_(o) {
  const st = String(o.Status), end = Date.parse(o.CancelledAt || o.ReturnedAt || o.DeliveredAt || "");
  if (["Delivered", "Returned", "Cancelled"].indexOf(st) < 0 || !isFinite(end) || Date.now() - end < CUSTOMER_KEEP_MS_) return false;
  if (dispatchPhysical_(o) || String(o.PartialReturnState || "") === "AwaitingHandoff") return false;
  return !/Disput/i.test(String(o.SettlementStatus || "")) && !/Open|Pending/i.test(String(o.ClaimStatus || ""));
}
function customerArea_(address) { const p = String(address || "").split(/[،,]/).map(s => s.trim()).filter(Boolean); return p.length > 1 ? p.slice(-2).join("، ") : ""; }
function courierOrderView_(o, users, trip, viewerID) {
  const over_ = customerDataOver_(o);
  viewerID=String(viewerID||(trip&&trip.CourierID)||o.CourierID);const transfer=returnTransferRecord_(o),transferred=!!(transfer&&transfer.state==="Committed"),isCarrier=returnCarrierID_(o)===viewerID,second=transferred&&viewerID!==String(o.CourierID);
  const merchant = users[String(o.MerchantID)] || {};
  const method = String(o.SettlementMethod || "");
  const view = {
    OrderID: o.OrderID,
    Status: o.Status,
    PickupAddress: (String(o.CourierID)===viewerID && ["Assigned","PickedUp","Delivered","Returned"].indexOf(String(o.Status))>=0) ? String(o.PickupAddress||"") : "",
    PickupAddressHidden: !(String(o.CourierID)===viewerID && ["Assigned","PickedUp","Delivered","Returned"].indexOf(String(o.Status))>=0),
    MerchantID: o.MerchantID,
    PickupStopKey: courierPickupPublicKey224_(o),
    PickupArrivedAt: o.PickupArrivedAt || "",
    DeliveryAddress: second?"":over_?customerArea_(o.DeliveryAddress):o.DeliveryAddress,
    CustomerName: second?"":over_?String(o.CustomerName||"").trim().split(/\s+/)[0]:o.CustomerName,
    CustomerPhone: second||over_?"":(authStoredPhoneKey_(o.CustomerPhone) || String(o.CustomerPhone || "")),
    MerchantName: merchant.StoreName || merchant.Name || "",
    MerchantPhone: senderPhoneVisible_(o, trip) ? String(o.SenderPhone || merchant.Phone || (bool_(o.IsDemo) ? "01000000002" : "") || "") : "",
    GoodsValue: num_(o.TotalAmount),
    Inspect: bool_(o.Inspect),
    PartialDelivery: bool_(o.PartialDelivery),
    PiecesJSON: bool_(o.PartialDelivery) ? String(o.PiecesJSON || "") : "",
    PartialReturnState: transferred&&!isCarrier&&o.PartialReturnState ? "Done" : String(o.PartialReturnState || ""),   // handed to another courier: closed for the first one
    PieceResults: String(o.PieceResults || ""),
    CollectedAmount: num_(o.CollectedAmount),
    GoodsPaidEarly: goodsPaidEarly_(o),
    PartialGoodsRefund: partialGoodsRefund_(o),
    CustomerShipPaid: customerShipPaid_(o),
    ReturnShipDue: returnShipDue_(o),
    PartialReturnID: String(o.PartialReturnState||"")==="AwaitingHandoff" ? String(o.ReturnID || "") : "",
    ReturnReason: o.ReturnReason || "",
    ReturnCourierEarning: returnTransferEarning_(o,viewerID),
    ReturnTransfer: returnTransferView_(o,viewerID,users),
    ReturnTransferredAway: transferred&&!isCarrier,
    IsReturnCarrier: transferred&&isCarrier,
    // Same canonical amounts the merchant sees (returnFeeDue_ + returnGoodsRefund_ = OwedToCourier).
    ReturnCollectFromMerchant: String(o.Status) === "Returned"&&isCarrier ? returnOwedToCourier_(o) : 0,
    ReturnFeeDue: String(o.Status) === "Returned" ? returnFeeDue_(o) : 0,
    ReturnGoodsRefund: String(o.Status) === "Returned" ? returnGoodsRefund_(o) : 0,
    ReturnConfirmed: bool_(o.MerchantReturnConfirmed),
    ReturnID: String(o.ReturnID || ""),
    ReturnHandedOverAt: o.ReturnHandedOverAt || "",
    DoorArrivedAt: o.DoorArrivedAt || "",
    DoorWaitSeconds: o.DoorWaitSeconds === "" || o.DoorWaitSeconds === undefined ? null : num_(o.DoorWaitSeconds),
    ClaimStatus: o.ClaimStatus || "",
    CollectTotal: collectFromCustomer_(o),
    ShippingPayer: shippingPayer_(o),
    CollectFromMerchantAtPickup: collectFromMerchantAtPickup_(o),
    ShippingFee: num_(o.DeliveryFee) || APP.SHIPPING_FEE,
    SettlementTiming: String(o.SettlementTiming || ""),
    CanDispute: canDispute_(o),
    CourierProfit: String(o.Status)==='Cancelled' ? courierCancelShare_(o,viewerID) : second&&String(o.Status)!=='Returned' ? courierReturnShare_(o) : courierDeliveryProfit227_(o),
    ReturnShare: courierReturnShare_(o),
    IsHeavy: bool_(o.IsHeavy),
    SettlementMethod: method,
    SettlementStatus: o.SettlementStatus || "",
    CourierRated: bool_(o.CourierRated),
    EvCreatedAt: String(o.CreatedAt || ""), EvAssignedAt: String(o.AssignedAt || ""), EvPickedUpAt: String(o.PickedUpAt || ""), EvDeliveredAt: String(o.DeliveredAt || ""), EvReturnedAt: String(o.ReturnedAt || ""), EvCancelledAt: String(o.CancelledAt || ""), EvReturnConfirmedAt: String(o.ReturnConfirmedAt || ""), EvSettledAt: String(o.SettlementConfirmedAt || ""),
    TransferTo: null
  };
  if (method && String(o.SettlementStatus) === "AwaitingProof" &&
      ["Assigned", "PickedUp", "Delivered"].includes(String(o.Status))) {
    view.TransferTo = {method: merchant.PayoutMethod || "", account: merchant.PayoutAccount || "", holder: merchant.PayoutName || ""};
  }
  return view;
}

// Courier work choice. Existing rows stay blank until the courier explicitly chooses after approval.
const COURIER_WORK_COLUMNS_ = ["WorkMode", "WorkModeAt"];
function courierWorkMode_(user) {
  const mode = String((user || {}).WorkMode || "");
  return ["daily", "parttime"].includes(mode) ? mode : "";
}
function courierWorkColumnsState_() {
  adminGuard_();
  const sheet = getDB_().getSheetByName(APP.SHEETS.USERS);
  if (!sheet) throw new Error("شيت Users غير موجود. لم يتم تغيير أي شيء.");
  const lastCol = sheet.getLastColumn();
  const headers = lastCol ? sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
  if (!headers.includes("UserID")) throw new Error("جدول Users غير صالح. لم يتم تغيير أي شيء.");
  return {sheet: sheet, lastCol: lastCol, missing: COURIER_WORK_COLUMNS_.filter(c => !headers.includes(c))};
}
function courierSetWorkMode(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const mode = String(data.workMode || "");
  if (!["daily", "parttime"].includes(mode)) throw new Error("اختار هتشتغل بشكل يومي ولا جزئي.");
  return withLock_(() => {
    requireColumns_(APP.SHEETS.USERS, COURIER_WORK_COLUMNS_);
    const now = authNow_();
    authUpdateUser_(user.UserID, {WorkMode: mode, WorkModeAt: now, UpdatedAt: now});
    return {success: true, workMode: mode};
  });
}

function courierGetDashboard(data) {
  const user = authRequireSession_((data || {}).token, "courier");
  return courierDashboardForUser_(user);
}

/** v253: the courier screen used to make three calls (dashboard, offers, trips) and each one
 *  re-read Orders on its own. One call, one shared read scope, the same three payloads under
 *  their own keys. Errors stay per key so a failing part does not take the others down. */
function courierOpenInner253_(user, data, withDashboard) {
  const out = {success: true};
  if (withDashboard) {
    try { finalizeBonuses_(); } catch (e) {}
    try { out.dashboard = courierDashboardInner_(user); } catch (e) { out.dashboardError = String((e && e.message) || e); }
  }
  try { out.offers = courierGetAvailableOrdersCore_(data); } catch (e) { out.offersError = String((e && e.message) || e); }
  try { out.trips = courierGetTripsFor_(user); } catch (e) { out.tripsError = String((e && e.message) || e); }
  return out;
}
function courierOpenData(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const prev = ogReadScope211_; ogReadScope211_ = {};
  try { return courierOpenInner253_(user, data, true); } finally { ogReadScope211_ = prev; }
}
function courierOpenExtras(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const prev = ogReadScope211_; ogReadScope211_ = {};
  try { return courierOpenInner253_(user, data, false); } finally { ogReadScope211_ = prev; }
}
/**
 * The merchant's own rating and completed-orders count, keyed by merchant id.
 * Mirror of merchantGetCourierStats: a courier rating a merchant writes TargetID = order.MerchantID,
 * and a completed order is one this merchant had delivered.
 */
function merchantStatsForIds_(ids){
  const want = {};
  (ids || []).forEach(function(x){ const s = String(x || '').trim(); if (s) want[s] = 1; });
  const acc = {};
  Object.keys(want).forEach(function(i){ acc[i] = {ratingSum: 0, ratingCount: 0, tripsDone: 0}; });
  if (!Object.keys(acc).length) return acc;
  readTable_(APP.SHEETS.ORDERS).forEach(function(r){
    const m = String(r.MerchantID || '');
    if (!want[m]) return;
    if (String(r.Status || '') === 'Delivered') acc[m].tripsDone += 1;
  });
  readTable_(APP.SHEETS.RATINGS).forEach(function(r){
    const t = String(r.TargetID || '');
    if (!want[t]) return;
    const s = Number(r.Stars);
    if (!isFinite(s) || s < 1) return;
    acc[t].ratingCount += 1;
    acc[t].ratingSum += s;
  });
  Object.keys(acc).forEach(function(i){
    const a = acc[i];
    a.ratingAvg = a.ratingCount ? Math.round((a.ratingSum / a.ratingCount) * 100) / 100 : null;
  });
  return acc;
}

function courierDashboardForUser_(user) {
  // One read per sheet per dashboard load: the helpers below ask for Orders/Ratings/Users several
  // times, and without this scope every ask re-reads the whole sheet.
  finalizeBonuses_();
  const prevScope211_ = ogReadScope211_;
  ogReadScope211_ = {};
  try { return courierDashboardInner_(user); }
  finally { ogReadScope211_ = prevScope211_; }
}

function courierDashboardInner_(user) {
  const orders = readTable_(APP.SHEETS.ORDERS);
  const ratings = readTable_(APP.SHEETS.RATINGS);
  const reputations=reputationIndex_(orders,ratings);
  const users = usersById_();
  const summary = courierSummary_(user, orders, ratings);
  const today = cairoDay_(new Date().toISOString());
  const yesterday = cairoDay_(new Date(Date.now()-864e5).toISOString());
  const counts = dayCounts_(orders, today, true);
  const ranking = rankFromCounts_(counts, users);
  const gate = courierGate_(orders, user.UserID);
  const myToday = counts[user.UserID] || 0;
  const mine = ranking.find(r => String(r.courierID) === String(user.UserID));
  const dayProfit_ = courierDayProfit_(orders, user.UserID, today);

  return {
    success: true,
    user: {launchIn: launchLeft_(user), launchAt: Date.now() + launchLeft_(user) * 1000, name: user.Name, phone: user.Phone, nationalIDSet: !!String(user.NationalID||'').trim(), payoutMethod: String(user.PayoutMethod||''), payoutName: String((courierDossierRead_(user.UserID)||{}).payoutRecipientName||''), payoutTail: String(user.PayoutMethod||'')==='wallet' ? String(user.PayoutAccount||'').replace(/\D/g,'').slice(-4) : ''},
    vehicle: courierVehicleView_(user),
    demoGPS572: !!(DEMO.SKIP_DOOR_CHECK && bool_(user.IsDemo)),
    demoHome227: bool_(user.IsDemo) && String(user.Phone)===String(DEMO.COURIER_PHONE),
    documents: courierRecordStatus_(user),
    workMode: courierWorkMode_(user),
    workModeNeeded: !courierWorkMode_(user),
    referredCount: Object.keys(users).filter(id => String(users[id].ReferredBy || "") === String(user.UserID)).length,
    referredSeen: refSeenRead_(user, Object.keys(users).filter(id => String(users[id].ReferredBy || "") === String(user.UserID)).length, Object.keys(users).map(id => users[id])),
    reputation: reputationFor_(reputations,user.UserID),
    verified: courierVerified_(user),
    available: bool_(user.Available),
    level: {
      name: summary.level.name, no: APP.LEVELS.findIndex(function(l){return l.name===summary.level.name})+1, cap: summary.level.cap, next: summary.level.next,
      ratingBlocked: summary.level.ratingBlocked, delivered: summary.delivered,
      ratingAvg: summary.rating.avg, ratingCount: summary.rating.count
    },
    balance: {available: round2_(user.Balance), held: round2_(user.HeldBalance)},
    credit: creditInfo_(user, orders),
    launch: launchInfo_(user.UserID, orders),
    referral: referralSummary_(user, Object.keys(users).map(id => users[id])),
    bonusClaim: bonusClaimView_(user, orders, dayCounts_(orders, today, true, true)[user.UserID] || 0),
    exposure: summary.exposure,
    stats: {
      todayDelivered: myToday,
      inProgress: courierActiveCount_(orders, user.UserID)+orders.filter(o=>returnTransferCurrent_(o,user.UserID)&&courierCarriesReturn_(o)&&!o.ReturnHandedOverAt).length,
      todayEarnings: dayProfit_.earn,
      todayDone: dayProfit_.done,
      inProgressEarnings: round2_(orders.filter(o=>String(o.CourierID)===String(user.UserID)&&(String(o.Status)==='Assigned'||String(o.Status)==='PickedUp')).reduce((a,o)=>a+courierDeliveryProfit227_(o),0)+orders.filter(o=>returnTransferCurrent_(o,user.UserID)&&courierCarriesReturn_(o)&&!o.ReturnHandedOverAt).reduce((a,o)=>a+(Number(returnTransferEarning_(o,user.UserID))||0),0)),
      yesterdayEarnings: courierDayProfit_(orders,user.UserID,yesterday).earn,
      ...(()=>{let ship=0,net=0;orders.forEach(o=>{if(String(o.CourierID)!==String(user.UserID)||String(o.Status)!=='Delivered'||cairoDay_(o.DeliveredAt)!==today)return;const p=courierDeliveryProfit227_(o);net+=p;ship+=Math.max(p,num_(o.DeliveryFee));});return {todayShipping:round2_(ship),todayFees:round2_(ship-net)};})(),
      dailyTarget: APP.BONUS_MIN_ORDERS,
      bonusAmount: APP.DAILY_BONUS
    },
    activeTripIDs: Array.from(new Set(orders
      .filter(o => (String(o.Status)==="Returned"?returnTransferCurrent_(o,user.UserID):String(o.CourierID)===String(user.UserID)) && dispatchOrderTripID_(o) &&
        (String(o.Status) === "Assigned" || String(o.Status) === "PickedUp" || courierCarriesReturn_(o)))
      .map(dispatchOrderTripID_))),
    carryingReturns: orders.filter(o => returnTransferCurrent_(o,user.UserID) && courierCarriesReturn_(o))
      .map(o => courierOrderView_(o, users,null,user.UserID)),
    pending: {
      proofOrders: gate.proof.map(o => courierOrderView_(o, users)),
      openSettlements: gate.open.map(o => courierOrderView_(o, users)),
      unrated: (function(){
        const ids = [];
        gate.unrated.forEach(function(o){ const m=String(o.MerchantID||''); if(m && ids.indexOf(m)<0) ids.push(m); });
        const ms = merchantStatsForIds_(ids);
        return gate.unrated.map(function(o){
          const m = String(o.MerchantID||'');
          const st = ms[m] || {ratingAvg:null, ratingCount:0, tripsDone:0};
          return {OrderID: o.OrderID, MerchantID: m, MerchantRating: st.ratingCount ? st.ratingAvg : null, MerchantTrips: st.tripsDone || 0};
        });
      })()
    },
    debt: ogDebtSuspension233_(user, readTable_(APP.SHEETS.ORDERS)),
    competition: {
      leaders: ranking.slice(0, 5).map(r => ({
        rank: r.rank, name: r.name, delivered: r.delivered,
        isMe: String(r.courierID) === String(user.UserID)
      })),
      myRank: mine ? mine.rank : 0,
      threshold: APP.BONUS_MIN_ORDERS
    }
  };
}

function courierSetAvailability(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const next = data.available === true || String(data.available).toLowerCase() === "true";
  if(next)courierRequireDocuments_(user);
  if (next && !courierWorkMode_(user)) throw new Error("اختار طريقة شغلك من الرئيسية قبل تفعيل متاح.");
  authUpdateUser_(user.UserID, {Available: next, UpdatedAt: authNow_()});
  return {success: true, available: next};
}

// Verified-road dispatch. The owner approved ten estimated road minutes per added order.
// This is not a total-trip cap and is not a live-traffic or handover-time guarantee.
const DISPATCH = {MAX_ADDED_SECONDS: 600, CACHE_SECONDS: 60, POLICY: 'corridor-vip-v2'};
function dispatchPoint_(lat,lng) {
  if (lat === '' || lng === '' || lat == null || lng == null) return null;
  lat=Number(lat);lng=Number(lng);
  return pickupInEgypt_(lat,lng)?{lat:lat,lng:lng}:null;
}
function dispatchPickup_(o){const p=coordsFromUrl_(o.PickupMapURL);return p&&dispatchPoint_(p.lat,p.lng);}
/** Partial delivery: the refused pieces are still with the courier until the merchant's code is entered. */
function partialBack_(o){return String(o.Status)==='Delivered'&&String(o.PartialReturnState||'')==='AwaitingHandoff';}
function dispatchPhysical_(o){return ['Assigned','PickedUp'].includes(String(o.Status))||(courierCarriesReturn_(o)&&!o.ReturnHandedOverAt)||partialBack_(o);}
function dispatchNodeKey_(type,o,p){return type==='pickup'?'p:'+p.lat.toFixed(6)+','+p.lng.toFixed(6):type==='return'?'r:'+p.lat.toFixed(6)+','+p.lng.toFixed(6):'d:'+o.OrderID;}
function dispatchNodes_(orders){
  const pickups=[],deliveries=[],returns=[],by={};let missing=0;
  orders.forEach(o=>{
    const status=String(o.Status),id=String(o.OrderID),p=dispatchPickup_(o),d=dispatchPoint_(o.DeliveryLat,o.DeliveryLng);
    if(['New','Assigned','PickedUp'].includes(status)){
      if(!d||((status==='New'||status==='Assigned')&&!p)){missing++;return;}
      let pk='';if(status!=='PickedUp'){
        pk=dispatchNodeKey_('pickup',o,p);
        if(!by[pk]){by[pk]={key:pk,type:'pickup',lat:p.lat,lng:p.lng,orderIDs:[],address:String(o.PickupAddress||'')};pickups.push(by[pk]);}
        by[pk].orderIDs.push(id);
      }
      deliveries.push({key:'d:'+id,type:'delivery',lat:d.lat,lng:d.lng,orderIDs:[id],requires:pk,address:String(o.DeliveryAddress||'')});
    }else if((courierCarriesReturn_(o)&&!o.ReturnHandedOverAt)||partialBack_(o)){
      if(!p){missing++;return;}
      const k=dispatchNodeKey_('return',o,p);
      if(!by[k]){by[k]={key:k,type:'return',lat:p.lat,lng:p.lng,orderIDs:[],address:String(o.PickupAddress||'')};returns.push(by[k]);}
      by[k].orderIDs.push(id);
    }
  });
  return {stops:pickups.concat(deliveries,returns),missing:missing};
}
let DISPATCH_VIPSET_=null;
function dispatchVipSet_(){if(!DISPATCH_VIPSET_)DISPATCH_VIPSET_=vipMap_();return DISPATCH_VIPSET_;}
function dispatchValidSequence_(stops){
  // A return is a stop like any other: it sits where the distance rule puts it, only after the parcel itself is in hand.
  const seen={};
  for(const s of stops){
    if(!s||seen[s.key])return false;
    if(s.type!=='pickup'&&s.requires&&!seen[s.requires])return false;
    seen[s.key]=true;
  }
  // A VIP order is delivered first, softly: a normal order may be delivered before it only when that stop is right on the VIP's way
  // (the road from the VIP pickup to the VIP drop-off stays within 30% + 1 km of the straight line).
  const vs=dispatchVipSet_();
  if(vs&&Object.keys(vs).length){
    const pos={};stops.forEach((s,i)=>{pos[s.key]=i;});
    for(let i=0;i<stops.length;i++){
      const s=stops[i];if(!s||s.type!=='delivery'||!vs[String(s.orderIDs[0])])continue;
      const from=s.requires&&pos[s.requires]!==undefined?pos[s.requires]:-1;
      let between=false;
      for(let k=from+1;k<i;k++){const t=stops[k];if(t&&t.type==='delivery'&&!vs[String(t.orderIDs[0])]){between=true;break;}}
      if(!between)continue;
      const st=from>=0?stops[from]:stops[0];let path=0,prev=st;
      for(let k=(from>=0?from+1:1);k<=i;k++){path+=haversineKm_(prev,stops[k]);prev=stops[k];}
      if(path>haversineKm_(st,s)*1.3+1)return false;
    }
  }
  return true;
}
function dispatchCommittedStops_(orders,trip){
  const n=dispatchNodes_(orders);if(n.missing)return n;
  let keys=[];try{keys=JSON.parse(String((trip||{}).RoutePlan||'[]'));}catch(e){keys=[];}
  const by={};n.stops.forEach(s=>by[s.key]=s);
  const ordered=Array.isArray(keys)?keys.filter(k=>by[k]).map(k=>by[k]):[];
  const present={};ordered.forEach(s=>present[s.key]=true);
  n.stops.forEach(s=>{if(!present[s.key])ordered.push(s);});
  return {stops:dispatchValidSequence_(ordered)?ordered:n.stops,missing:0};
}
function dispatchNearestOrder_(from,stops){
  // The VIP order keeps its place: when plain nearest-first would drop normal orders before it with a real detour, the VIP parcel in hand goes first.
  const near=dispatchGreedyOrder_(from,stops,null);
  return dispatchValidSequence_(near)?near:dispatchGreedyOrder_(from,stops,dispatchVipSet_()||{});
}
function dispatchGreedyOrder_(from,stops,vip){
  const isVip=s=>!!vip&&s.type==='delivery'&&!!vip[String((s.orderIDs||[])[0])];
  const rem=stops.slice(),out=[],pend=new Set();
  rem.forEach(s=>{if(s.type==='pickup')(s.orderIDs||[]).forEach(id=>pend.add(String(id)));});
  let cur=from;
  while(rem.length){
    const ok=rem.filter(s=>s.type==='pickup'||(s.orderIDs||[]).every(id=>!pend.has(String(id))));
    const vipIn=vip&&ok.some(isVip),ok2=vipIn?ok.filter(s=>s.type==='pickup'||isVip(s)):ok,pool=ok2.length?ok2:rem;let best=pool[0],bd=Infinity;
    pool.forEach(s=>{const d=haversineKm_(cur,s);if(d<bd){bd=d;best=s;}});
    rem.splice(rem.indexOf(best),1);out.push(best);
    if(best.type==='pickup')(best.orderIDs||[]).forEach(id=>pend.delete(String(id)));
    cur=best;
  }
  return out;
}
// Nearest-first order from the courier's position. The saved order stays while its first stop is still (about) the nearest one, so the numbers do not flip on small moves.
function dispatchRouteOrder_(from,stops,savedKeys){
  const fresh=dispatchNearestOrder_(from,stops),m={};stops.forEach(s=>{m[String(s.key)]=s;});
  if(!fresh.length||!Array.isArray(savedKeys)||savedKeys.length!==stops.length||new Set(savedKeys).size!==stops.length||!savedKeys.every(k=>m[k]))return fresh;
  const saved=savedKeys.map(k=>m[k]);
  if(!dispatchValidSequence_(saved))return fresh;
  return haversineKm_(from,saved[0])<=haversineKm_(from,fresh[0])*1.2+0.2?saved:fresh;
}
function dispatchRoadPlan_(here,stops,route){
  if(!here||!dispatchValidSequence_(stops))return null;
  if(!stops.length)return {stops:[],seconds:0,etas:{},legs:[],line:[]};
  const r=(route||geoRoutePoints_)([here].concat(stops.map(s=>({lat:s.lat,lng:s.lng}))));
  if(!r||typeof r.seconds!=='number'||!isFinite(r.seconds)||r.seconds<0||!Array.isArray(r.legSeconds)||r.legSeconds.length!==stops.length||r.legSeconds.some(s=>typeof s!=='number'||!isFinite(s)||s<0))return null;
  const total=r.legSeconds.reduce((a,b)=>a+b,0);
  // A malformed or partial provider response must not approve an insertion.
  if(Math.abs(total-r.seconds)>1)return null;
  let time=0;const etas={};stops.forEach((s,i)=>{time+=r.legSeconds[i];if(s.type!=='pickup')s.orderIDs.forEach(id=>etas[(s.type==='return'?'r:':'d:')+id]=time);});
  return {stops:stops,seconds:total,etas:etas,legSeconds:r.legSeconds,legs:r.legSeconds.map(s=>Math.ceil(s/60)),line:r.line||[]};
}
function dispatchFits_(base,next){
  if(!base||!next||next.seconds-base.seconds>DISPATCH.MAX_ADDED_SECONDS+0.001)return false;
  return Object.keys(base.etas).every(k=>typeof next.etas[k]==='number'&&next.etas[k]-base.etas[k]<=DISPATCH.MAX_ADDED_SECONDS+0.001);
}
function dispatchDistance_(here,stops){let d=0,p=here;stops.forEach(s=>{d+=haversineKm_(p,s);p=s;});return d;}
function dispatchInsert_(base,order,here,route,backhaulOnly,tail){
  if(!base)return null;
  // An added order only has to sit inside the route corridor (pickup and delivery within ALONG_KM of the route); there is no added-time limit.
  const onWay=dispatchNearRoute_(order,here,base.stops,DISPATCH_ALONG_KM);
  if(!onWay&&!(tail&&dispatchNearRoute_(order,here,base.stops,DISPATCH_ALONG_KM,tail)))return null;
  const n=dispatchNodes_([Object.assign({},order,{Status:'New'})]);if(n.missing)return null;
  const pickup=n.stops.find(s=>s.type==='pickup'),delivery=n.stops.find(s=>s.type==='delivery');
  const existingPickup=base.stops.find(s=>s.key===pickup.key);
  let start=0,end=base.stops.length;
  const firstReturn=base.stops.findIndex(s=>s.type==='return');
  if(backhaulOnly){
    if(firstReturn<0)return null;
    if(onWay)end=firstReturn;   // an order beyond the last stop may also come after the return
    for(let i=0;i<end;i++)if(base.stops[i].type==='delivery')start=i+1;
    if(base.stops.slice(end).some(s=>s.type==='delivery'))return null;
  }
  const candidates=[];
  if(existingPickup){
    const pi=base.stops.indexOf(existingPickup);if(backhaulOnly&&pi<start)return null;
    for(let j=Math.max(start,pi+1);j<=end;j++){
      const a=base.stops.map(s=>Object.assign({},s,{orderIDs:s.orderIDs.slice()}));
      a[pi].orderIDs.push(String(order.OrderID));a.splice(j,0,delivery);
      if(dispatchValidSequence_(a))candidates.push({stops:a,score:dispatchDistance_(here,a)});
    }
  }else{
    for(let i=start;i<=end;i++)for(let j=i+1;j<=end+1;j++){
      const a=base.stops.slice();a.splice(i,0,pickup);a.splice(j,0,delivery);
      if(dispatchValidSequence_(a))candidates.push({stops:a,score:dispatchDistance_(here,a)});
    }
  }
  candidates.sort((a,b)=>a.score-b.score);
  // Geometry ranks candidates only. It never approves an offer or reports road minutes.
  // Bounded alternatives keep free-quota use bounded; this is a heuristic, not a global optimum.
  let best=null;
  for(const c of candidates.slice(0,3)){
    const verified=dispatchRoadPlan_(here,c.stops,route);
    if(verified&&(!best||verified.seconds<best.seconds))best=verified;
  }
  return best;
}
// "On your way": an added order must have BOTH its pickup and delivery within ALONG_KM of the courier's remaining route (here -> stops, straight segments).
const DISPATCH_ALONG_KM=3;
// ... or up to TAIL_KM beyond the last stop of a running trip (never used when grouping new trips).
const DISPATCH_TAIL_KM=10;
function dispatchSegKm_(p,a,b){const k=111.32,c=Math.cos(p.lat*Math.PI/180),px=p.lng*k*c,py=p.lat*k,ax=a.lng*k*c,ay=a.lat*k,bx=b.lng*k*c,by=b.lat*k,dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-(ax+t*dx),py-(ay+t*dy));}
function dispatchNearRoute_(order,here,stops,km,tail){const pts=[here].concat(stops.map(s=>({lat:s.lat,lng:s.lng})));const near=p=>{if(!p)return false;if(tail&&stops.length&&haversineKm_(p,pts[pts.length-1])<=tail)return true;if(pts.length<2)return haversineKm_(p,pts[0])<=km;for(let i=0;i<pts.length-1;i++)if(dispatchSegKm_(p,pts[i],pts[i+1])<=km)return true;return false;};return near(dispatchPickup_(order))&&near(dispatchPoint_(order.DeliveryLat,order.DeliveryLng));}
function dispatchMerchantReady_(o,users){const u=users[String(o.MerchantID)];return !!(u&&COURIER_METHODS.includes(String(u.PayoutMethod))&&u.PayoutAccount);}
function dispatchPayoutMethods_(list,users){return COURIER_METHODS.filter(m=>list.every(o=>{const u=users[String(o.MerchantID)];return u&&u.PayoutMethod===m&&u.PayoutAccount;}));}
/* maxKg: what the courier's vehicle may carry. A group stops growing there, so he is never offered a trip he is not allowed to take while the rest stays as another trip. */
function dispatchGroups_(orders,users,route,cap,maxKg){cap=cap||APP.TRIP_MAX_ORDERS;
  const pool=orders.slice().sort((a,b)=>(Number(isVipOrder_(b))-Number(isVipOrder_(a)))||String(a.CreatedAt).localeCompare(String(b.CreatedAt))||String(a.OrderID).localeCompare(String(b.OrderID)));
  const groups=[];let complete=true;const realRoute=route||geoRoutePoints_,checked=points=>{const r=realRoute(points);if(!r)complete=false;return r;};
  while(pool.length){
    const seed=pool.shift(),point=dispatchPickup_(seed),nodes=dispatchNodes_([seed]),vipMap=vipMap_(),seedVip=isVipOrder_(seed,vipMap);
    let plan=point&&!nodes.missing?dispatchRoadPlan_(point,nodes.stops,checked):null;
    const list=[seed];if(!plan)complete=false;
    if(plan){
      for(let i=0;i<pool.length&&list.length<cap;){
        const o=pool[i];if(!dispatchMerchantReady_(o,users)||(maxKg&&ogTripKg_(list.concat([o]),[])>maxKg)){i++;continue;}
        const next=dispatchInsert_(plan,o,point,checked,false);
        if(next){list.push(o);pool.splice(i,1);plan=next;}else{i++;}
      }
    }
    groups.push({orders:list,plan:plan,here:point});
  }
  return {groups:groups,complete:complete};
}
function dispatchFreshLocation_(userID,maxAgeS){
  let p;try{p=courierLastLocation_(userID);}catch(e){p=null;}
  try{const r=CacheService.getScriptCache().get("CL_"+String(userID));if(r){const q=JSON.parse(r);if(!p||String(q.at)>String(p.at))p=q;}}catch(e){}
  if(!p){/* DEMO ONLY (remove before launch): a demo courier with no GPS fix is treated as standing in central Cairo so route checks and offers work in the cloud browser. */try{const du=authFindUserByID_(userID);if(du&&bool_(du.IsDemo))return dispatchPoint_(30.0444,31.2357);}catch(e){}return null;}
  const age=p?(Date.now()-Date.parse(p.at))/1000:NaN;
  return p&&isFinite(age)&&age>=0&&age<=(maxAgeS||SPV.MAX_LOCATION_AGE_S)?dispatchPoint_(p.lat,p.lng):null;
}
function dispatchSnapshot_(orders){return JSON.stringify(orders.map(o=>[String(o.OrderID),String(o.Status),String(o.CourierID||''),String(o.TripID||''),String(o.PickupMapURL||''),String(o.DeliveryLat),String(o.DeliveryLng),String(o.MerchantID),String(o.TotalAmount),String(o.CreatedAt),String(o.ScheduledFor||''),String(o.IsDemo||''),String(o.ReturnHandedOverAt||''),String(o.MerchantReturnConfirmed||''),String(o.ReturnCarrierID||''),String(o.ReturnCarrierTripID||''),String(o.ReturnTransferAt||'')]).sort((a,b)=>a[0].localeCompare(b[0])));}
/* read once per request: it used to be read again for every order in the list */
var OG_VIPM_=null;
function vipMap_(){if(OG_VIPM_)return OG_VIPM_;try{const all=PropertiesService.getScriptProperties().getProperties(),m={};Object.keys(all).forEach(k=>{if(k.indexOf('VIP_')===0&&k.indexOf('VIP_FEE')!==0)m[k.slice(4)]=all[k];});return OG_VIPM_=m;}catch(e){return {};}}
function isVipOrder_(o,map){return !!(map||vipMap_())[String(o.OrderID)];}
/** VIP radius by age: 0-2 min 7 km, 2-4 min 10 km, after 4 min 15 km. A courier without a fresh position (older than 5 min) sees no VIP order. */
function vipRadiusKm_(iso){const age=(Date.now()-Date.parse(iso))/60000;if(!isFinite(age)||age<0)return 7;return age<2?7:age<4?10:15;}
/** Standard orders go to the couriers near the pickup: within NEAR_KM (the widest VIP radius) at once, and to everybody when nobody took the order for OPEN_MIN minutes, so no order gets stuck.
 *  Only a courier known to be far is left out: with no known position he still sees the order. Heavy loads have their own rules. */
const DISPATCH_NEAR_KM=15,DISPATCH_OPEN_MIN=10;
function dispatchLastSeenAt_(userID){
  const p=dispatchFreshLocation_(userID,21600);if(p)return p;
  try{const r=CacheService.getScriptCache().get("CLL_"+String(userID));if(r){const q=JSON.parse(r);return dispatchPoint_(q.lat,q.lng);}}catch(e){}
  return null;
}
function dispatchOpenToAll_(o){const at=Math.max(Date.parse(o.CreatedAt)||0,Date.parse(o.ScheduledFor)||0);return !at||Date.now()-at>=DISPATCH_OPEN_MIN*60000;}
function dispatchNearStandard_(o,here){if(!here||bool_(o.IsHeavy)||bool_(o.IsDemo)||dispatchOpenToAll_(o))return true;const pk=dispatchPickup_(o);return !pk||haversineKm_(here,pk)<=DISPATCH_NEAR_KM;}
function dispatchEligible_(orders,user){
  const vm=vipMap_(),base=orders.filter(o=>String(o.Status)==='New'&&!o.CourierID&&isDue_(o)&&bool_(o.IsDemo)===bool_(user.IsDemo));
  if(!base.length)return base;
  let here;let hereLoaded=false;let seen;let seenLoaded=false;
  return base.filter(o=>{const at=vm[String(o.OrderID)];if(!at){if(!seenLoaded){seen=dispatchLastSeenAt_(user.UserID);seenLoaded=true;}return dispatchNearStandard_(o,seen);}if(!hereLoaded){here=dispatchFreshLocation_(user.UserID,300);hereLoaded=true;}if(!here)return false;const pk=dispatchPickup_(o);if(!pk)return false;return haversineKm_(here,pk)<=vipRadiusKm_(at);});
}
function dispatchPhysicalOrders_(orders,user){return orders.filter(o=>String(returnLeg_(o)?returnCarrierID_(o):o.CourierID)===String(user.UserID)&&dispatchPhysical_(o));}
function dispatchProposal_(user,all,chosen,plan,tripID){
  const id=Utilities.getUuid(),p={id:id,userID:String(user.UserID),ids:chosen.map(o=>String(o.OrderID)).sort(),tripID:String(tripID||''),at:Date.now(),policy:DISPATCH.POLICY,route:plan,snapshot:dispatchSnapshot_(chosen.concat(dispatchPhysicalOrders_(all,user)))};
  CacheService.getScriptCache().put('DP_'+id,JSON.stringify(p),DISPATCH.CACHE_SECONDS);return id;
}
function dispatchReadProposal_(user,data){
  const raw=CacheService.getScriptCache().get('DP_'+String(data.proposalID||''));let p;try{p=JSON.parse(raw||'null');}catch(e){p=null;}
  if(!p||p.userID!==String(user.UserID)||p.policy!==DISPATCH.POLICY||Date.now()-p.at<0||Date.now()-p.at>DISPATCH.CACHE_SECONDS*1000)throw new Error('اقتراح الرحلة قديم أو غير صالح. حدّث الرحلات وحاول تاني.');
  const ids=Array.from(new Set((Array.isArray(data.orderIDs)?data.orderIDs:[]).map(String))).sort();
  if(JSON.stringify(ids)!==JSON.stringify(p.ids))throw new Error('أوردرات الاقتراح اتغيّرت. حدّث الرحلات.');
  if(!p.route||!dispatchValidSequence_(p.route.stops))throw new Error('مسار الاقتراح غير صالح.');return p;
}
function dispatchAssertFresh_(proposal,user,orders){
  // Only the offered orders and the parcels he carries can make a proposal old. Other orders published, edited or taken meanwhile have nothing to do with it.
  const chosen=proposal.ids.map(id=>orders.find(o=>String(o.OrderID)===id)).filter(Boolean);
  if(chosen.length!==proposal.ids.length||chosen.some(o=>String(o.Status)!=='New'||o.CourierID))throw new Error('أحد الأوردرات اتقبل قبل كده أو لم يعد متاحًا.');
  const snapshot=dispatchSnapshot_(chosen.concat(dispatchPhysicalOrders_(orders,user)));
  if(snapshot!==proposal.snapshot)throw new Error('الأوردرات أو مسار الرحلة اتغيّروا. حدّث الاقتراح قبل القبول.');
}
function dispatchPrepareAccept_(user,data){
  DEMO_ROUTE_ON_=!!(DEMO.SKIP_DOOR_CHECK&&bool_(user.IsDemo));hoursAssertOpen_();const here=hoursPoint_(demoAcceptPos_(user,data)),hoursInputAt=Date.now();
  const p=dispatchReadProposal_(user,data),orders=readTable_(APP.SHEETS.ORDERS);dispatchAssertFresh_(p,user,orders);
  const originalStopKeys=p.route.stops.map(s=>s.key);const chosen=p.ids.map(id=>orders.find(o=>String(o.OrderID)===id));
  if(chosen.some(o=>!o))throw new Error('أحد أوردرات الاقتراح غير موجود.');
  if(ogVehicleMaxKg_(user)){const kg_=ogTripKg_(chosen,p.tripID?dispatchPhysicalOrders_(orders,user):[]);if(kg_>ogVehicleMaxKg_(user))throw new Error(ogWeightMsg_(user,kg_));}
  const trips=readTable_(APP.SHEETS.TRIPS);
  if(p.tripID){
    const trip=trips.find(t=>String(t.TripID)===p.tripID&&String(t.CourierID)===String(user.UserID)&&String(t.Status)==='Active');
    const physical=dispatchPhysicalOrders_(orders,user);
    if(!trip||!here||physical.some(o=>dispatchOrderTripID_(o)!==p.tripID))throw new Error('الموقع أو الرحلة اتغيّر. حدّث الاقتراح.');
    const baseNodes=dispatchCommittedStops_(physical,trip);if(baseNodes.missing)throw new Error('فيه محطة بدون موقع مؤكد. الإضافة متوقفة.');
    const base=dispatchRoadPlan_(here,baseNodes.stops,dispatchRoadCached_);
    const next=dispatchRoadPlan_(here,p.route.stops,dispatchRoadCached_);
    if(!base||!next)throw new Error('تقدير الطريق مش متاح دلوقتي. حدّث الاقتراح.');
    if(base.stops.some(s=>s.type==='return')){
      const newID=String(chosen[0].OrderID),i=next.stops.findIndex(s=>s.type==='pickup'&&s.orderIDs.includes(newID));
      let last=-1;base.stops.forEach(s=>{if(s.type==='delivery')last=Math.max(last,next.stops.findIndex(n=>n.key===s.key));});
      if(i<=last)throw new Error('الأوردر الجديد لازم يكون بعد آخر تسليم حالي.');
    }
    p.route=next;
  }else{
    if(dispatchPhysicalOrders_(orders,user).length)throw new Error('عندك رحلة شغالة دلوقتي. حدّث الاقتراحات.');
    const next=dispatchRoadPlan_(here,p.route.stops,dispatchRoadCached_);
    if(!next)throw new Error('تعذر التحقق من الطريق. لم يتم قبول الرحلة.');p.route=next;
  }
  const safeWaits=data.pickupWaits||{},mapped={};p.route.stops.forEach((s,i)=>{if(s.type==='pickup')mapped[s.key]=safeWaits['stop-'+originalStopKeys.indexOf(s.key)]});data.pickupWaits=mapped;p.hoursInputAt=hoursInputAt;p.hoursAdmission=hoursCheckPlan_(p.route,data);return p;
}
function dispatchKey_(text){let h=2166136261;for(let i=0;i<text.length;i++)h=((h^text.charCodeAt(i))*16777619)>>>0;return h.toString(36)+'_'+text.length;}
function dispatchRoadCached_(points){
  const sig=JSON.stringify(points.map(p=>[p.lat,p.lng])),key='DR_'+dispatchKey_(sig),cache=CacheService.getScriptCache(),day=Utilities.formatDate(new Date(),APP.TIMEZONE,'yyyyMMdd');
  try{const h=JSON.parse(cache.get(key)||'null');if(h&&h.sig===sig&&h.at&&Date.now()-h.at>=0&&Date.now()-h.at<GEO.ROUTE_CACHE_SECONDS*1000)return h.value;}catch(e){}
  try{if(!DEMO_ROUTE_ON_&&(cache.get('DR_CAP_'+day)||cache.get('DR_FAIL_'+dispatchKey_(sig))))return null;}catch(e){}
  const props=PropertiesService.getScriptProperties(),used=Number(props.getProperty('GEO_USED_'+day))||0,cap=Math.min(GEO.MAX_DAILY_CAP,Math.max(1,Math.floor(Number(props.getProperty('GEOAPIFY_DAILY_CAP'))||GEO.DEFAULT_DAILY_CAP)));
  if(used+Math.max(1,points.length-1)>cap){try{cache.put('DR_CAP_'+day,'1',60);}catch(e){}return null;}
  GEO_BUSY_=false;let r=geoRoutePoints_(points);const busy=!r&&GEO_BUSY_;
  /* DEMO ONLY (remove before launch): demo couriers get straight-line x1.3 at 30 km/h when routing fails. */
  if(!r&&DEMO_ROUTE_ON_){const ls=[];for(let i=0;i<points.length-1;i++)ls.push(Math.max(1,Math.round(haversineKm_(points[i],points[i+1])*1.3/30*3600)));r={seconds:ls.reduce((x,y)=>x+y,0),legSeconds:ls,line:[]};return r;}
  try{if(r)cache.put(key,JSON.stringify({sig:sig,at:Date.now(),value:r}),GEO.ROUTE_CACHE_SECONDS);else if(!busy)cache.put('DR_FAIL_'+dispatchKey_(sig),'1',30);}catch(e){}return r;
}
function dispatchGroupsCached_(orders,users,cap,maxKg){maxKg=Number(maxKg)||0;cap=cap||APP.TRIP_MAX_ORDERS;
  const vm=vipMap_();const sig=dispatchSnapshot_(orders)+'|CAP:'+cap+'|KG:'+maxKg+'|W:'+orders.map(o=>ogTripKg_([o],[])).join(',')+'|VIP:'+orders.map(o=>String(o.OrderID)+':'+!!vm[String(o.OrderID)]).sort().join(',')+'|'+JSON.stringify(orders.map(o=>{const u=users[String(o.MerchantID)]||{};return [String(o.MerchantID),String(u.PayoutMethod||''),!!u.PayoutAccount];})),key='DG_'+dispatchKey_(sig+(DEMO_ROUTE_ON_?'|D':'')),cache=CacheService.getScriptCache();
  const kept=()=>{try{const h=JSON.parse(cache.get(key)||'null');if(h&&h.sig===sig){const by={};orders.forEach(o=>by[String(o.OrderID)]=o);h.value.groups.forEach(g=>g.orders=g.ids.map(id=>by[id]));return h.value;}}catch(e){}return null;};
  let k0=kept();if(k0)return k0;
  /* many couriers opening the same list at once: the first one works the routes out, the others wait for that answer (18 s at most, then on their own) */
  if(orders.length>1){try{const wk='W'+key,me=Utilities.getUuid();let mine=false;if(!cache.get(wk)){cache.put(wk,me,25);Utilities.sleep(250);mine=cache.get(wk)===me;} // pressed in the same instant: only the last one to sign works it out
    if(!mine){for(let i=0;i<60&&cache.get(wk);i++){Utilities.sleep(300);k0=kept();if(k0)return k0;}k0=kept();if(k0)return k0;}}catch(e){}}
  let missed=false;const value=dispatchGroups_(orders,users,points=>{const x=dispatchRoadCached_(points);if(!x&&GEO_BUSY_)missed=true;return x;},cap,maxKg);
  if(missed){try{for(let i=0;i<15;i++){k0=kept();if(k0)return k0;Utilities.sleep(400);}}catch(e){}return value;} // an answer with a route missing only because of the rush is not kept
  try{cache.put(key,JSON.stringify({sig:sig,value:{complete:value.complete,groups:value.groups.map(g=>({ids:g.orders.map(o=>String(o.OrderID)),plan:g.plan,here:g.here}))}}),DISPATCH.CACHE_SECONDS);cache.remove('W'+key);}catch(e){}return value;
}
const DISPATCH_TRIP_COLUMNS_=['RoutePlan','RoutePlanUpdatedAt'];
function dispatchTripColumnsState_(){adminGuard_();const sheet=getDB_().getSheetByName(APP.SHEETS.TRIPS);if(!sheet)throw new Error('شيت Trips غير موجود.');const lastCol=sheet.getLastColumn(),headers=lastCol?sheet.getRange(1,1,1,lastCol).getValues()[0].map(String):[];if(!headers.includes('TripID'))throw new Error('جدول Trips غير صالح.');return {sheet:sheet,lastCol:lastCol,missing:DISPATCH_TRIP_COLUMNS_.filter(c=>!headers.includes(c))};}
let DEMO_ROUTE_ON_ = false; // DEMO ONLY (remove before launch): set per request for demo couriers
function courierGetAvailableOrdersCore_(data) {
  const user=authRequireSession_((data||{}).token,"courier");
  DEMO_ROUTE_ON_=!!(DEMO.SKIP_DOOR_CHECK&&bool_(user.IsDemo));
  if(courierRecordStatus_(user).blocked)return {success:true,available:false,offers:[],returnTransfers:{offers:[]},documentBlocked:true};
  if(!courierWorkMode_(user))return {success:true,available:bool_(user.Available),workModeNeeded:true,offers:[]};
  if(!bool_(user.Available))return {success:true,available:false,offers:[]};
  try{const la=Number((data||{}).lat),ln=Number((data||{}).lng);if(la>=22&&la<=32&&ln>=24&&ln<=37){const at=Math.min(Date.now(),Number((data||{}).locAt)||Date.now());const cl_=JSON.stringify({lat:la,lng:ln,at:new Date(at).toISOString()});CacheService.getScriptCache().put("CL_"+String(user.UserID),cl_,600);CacheService.getScriptCache().put("CLL_"+String(user.UserID),cl_,21600);}}catch(e){}
  const orders=readTable_(APP.SHEETS.ORDERS),ratings=readTable_(APP.SHEETS.RATINGS),users=usersById_(),summary=courierSummary_(user,orders,ratings),active=courierActiveCount_(orders,user.UserID),credit=creditInfo_(user,orders),launch=launchInfo_(user.UserID,orders),gate=courierGate_(orders,user.UserID),balance=round2_(user.Balance);
  // After the launch-offer free orders are used up, a courier whose balance (plus any veteran credit) cannot cover even one 20 EGP commission sees no offers, only a top-up prompt.
  if(launch.availableSlots<=0&&balance+credit.allowance<APP.PLATFORM_FEE)return {success:true,available:true,offers:[],returnTransfers:{offers:[]},topupNeeded:true,balance:balance,need:APP.PLATFORM_FEE,note:'رصيدك '+balance+' ج.م مش كفاية لعمولة المنصة ('+APP.PLATFORM_FEE+' ج.م). اشحن رصيدك علشان تكمّل شغل.'};
  const operatingClock=hoursClock_();const eligible=operatingClock.open?dispatchEligible_(orders,user):[],tripMax_=ogTripMax_(user),grouped=dispatchGroupsCached_(eligible,users,tripMax_,ogVehicleMaxKg_(user)),physical=dispatchPhysicalOrders_(orders,user),offers=[];let note=operatingClock.open?'':'الطلبات والرحلات الجديدة بتبدأ من الساعة 8 الصبح، وبنستهدف إنهاء التوصيل الساعة 11 بالليل بتوقيت مصر. الشحنات اللي خرجت للتوصيل والمرتجعات والتسويات بتفضل شغالة بشكل طبيعي.';
  const add=(list,plan,tripID)=>{
    if(!plan||active+list.length>tripMax_)return;
    const goods=round2_(list.reduce((s,o)=>s+num_(o.TotalAmount),0)),methods=dispatchPayoutMethods_(list,users);let blocked='';
    if(gate.proof.length)blocked='ارفع إثبات التحويل الأول علشان تضيف أوردر أو تفتح رحلة جديدة. تقدر تكمّل رحلتك الحالية.';
    else if(gate.open.length)blocked='فيه اعتراض من التاجر، وبانتظار قرار الإدارة قبل شغل جديد.';
    else if(ogDebtBlockedReason233_(user))blocked=ogDebtBlockedReason233_(user);
// Missing ratings remain reminders, not work gates.
    else if(balance+credit.allowance<list.slice(launch.availableSlots).reduce((t,o)=>t+orderPlatformFee_(o),0))blocked='رصيدك لا يكفي لعمولة المنصة.';

    else if(ogVehicleMaxKg_(user)&&ogTripKg_(list,physical)>ogVehicleMaxKg_(user))blocked=ogWeightMsg_(user,ogTripKg_(list,physical));
    else if(!list.every(o=>dispatchMerchantReady_(o,users)))blocked='بيانات استلام أحد التجار ناقصة.';
    const first=list[0],merchant=users[String(first.MerchantID)]||{};
    offers.push({_pk:(plan.stops.find(s=>s.type==='pickup')||null),vip:list.some(o=>isVipOrder_(o)),vipCount:list.filter(o=>isVipOrder_(o)).length,offerKey:list.map(o=>o.OrderID).join(',')+'|'+String(tripID||''),orderIDs:list.map(o=>o.OrderID),orderCount:list.length,pickupAddress:list.map(o=>orderArea_(o,'pickup')).filter((v,i,a)=>a.indexOf(v)===i).join(' / '),merchantName:'',deliveryAddresses:list.map(o=>orderArea_(o,'delivery')),goodsTotal:goods,collectionTotal:round2_(list.reduce((t,o)=>t+collectFromCustomer_(o),0)),collectFromMerchantAtPickup:round2_(list.reduce((t,o)=>t+collectFromMerchantAtPickup_(o),0)),shippingTotal:round2_(list.reduce((t,o)=>t+(num_(o.DeliveryFee)||APP.SHIPPING_FEE),0)),netProfit:round2_(list.reduce((t,o)=>t+(num_(o.CourierEarning)||APP.COURIER_PROFIT),0)),smallTrip:!tripID&&list.length<APP.TRIP_MIN_ORDERS,methods:methods,blocked:blocked,targetTripID:tripID||'',returnLeg:physical.some(o=>courierCarriesReturn_(o)&&!o.ReturnHandedOverAt),routeStops:plan.stops.map((s,i)=>({type:s.type,vip:(s.orderIDs||[]).some(id=>list.some(o=>String(o.OrderID)===String(id)&&isVipOrder_(o))),area:dispatchStopArea_(s,orders),address:dispatchStopArea_(s,orders),key:"stop-"+i})),routeMinutes:Math.ceil(plan.seconds/60),tripCode:ogTripCode_(list.map(o=>o.OrderID)),kmToPickup:ogKmToPickup_(user.UserID,plan),proposalID:blocked?'':dispatchProposal_(user,orders,list,plan,tripID)});
  };
  if(!physical.length){grouped.groups.forEach(g=>{add(g.orders,g.plan,'');});}
  else{
    const tripIDs=Array.from(new Set(physical.map(dispatchOrderTripID_))),trips=readTable_(APP.SHEETS.TRIPS),trip=tripIDs.length===1?trips.find(t=>String(t.TripID)===tripIDs[0]&&String(t.CourierID)===String(user.UserID)&&String(t.Status)==='Active'):null,here=dispatchFreshLocation_(user.UserID);
    if(active>=tripMax_)note='وصلت للحد الأقصى ('+tripMax_+' أوردرات في الرحلة). سلّم أوردر وهيظهرلك أوردر جديد في سكتك.';
    else if(!trip)note='عندك أكتر من رحلة شغالة أو الرحلة غير نشطة. كمّل الشغل الحالي قبل إضافة جديدة.';
    else if(!here)note='شغّل الموقع وحدّثه علشان نتحقق من الإضافات على طريقك.';
    else if(!grouped.complete)note='تعذر التحقق من كل التجميعات بالطريق. الإضافات الجديدة متوقفة مؤقتًا.';
    else{
      const nodes=dispatchCommittedStops_(physical,trip),base=!nodes.missing?dispatchRoadPlan_(here,nodes.stops,dispatchRoadCached_):null;
      if(!base)note='تقدير الطريق مش متاح أو فيه موقع ناقص. كمّل الشغل الحالي، والإضافات متوقفة.';
      else grouped.groups.filter(g=>g.orders.length===1&&dispatchNearRoute_(g.orders[0],here,base.stops,DISPATCH_ALONG_KM,DISPATCH_TAIL_KM)).forEach(g=>{const p=dispatchInsert_(base,g.orders[0],here,dispatchRoadCached_,base.stops.some(s=>s.type==='return'),DISPATCH_TAIL_KM);if(p)add(g.orders,p,String(trip.TripID));});
    }
  }
  if(!grouped.complete&&!note){const p=PropertiesService.getScriptProperties(),day=Utilities.formatDate(new Date(),APP.TIMEZONE,'yyyyMMdd'),used=Number(p.getProperty('GEO_USED_'+day))||0,cap=Math.min(GEO.MAX_DAILY_CAP,Math.max(1,Math.floor(Number(p.getProperty('GEOAPIFY_DAILY_CAP'))||GEO.DEFAULT_DAILY_CAP)));note=used>=cap?'حساب مسارات جديدة متوقف مؤقتًا لوصوله للحد اليومي. الرحلات اللي طريقها متأكد منه بس هي اللي هتظهر.':'بعض الرحلات مش متاحة مؤقتًا. جرّب تحدّث الصفحة كمان شوية.';}
  // Nearest first (VIP stays first): distance from the courier's last location to the offer's first pickup.
  const hereNear=dispatchFreshLocation_(user.UserID);
  offers.forEach(o=>{const p=o._pk;delete o._pk;o.awayKm=hereNear&&p?Math.round(haversineKm_(hereNear,p)*10)/10:null;});
  offers.sort((a,b)=>(Number(!!b.vip)-Number(!!a.vip))||((a.awayKm==null?1e9:a.awayKm)-(b.awayKm==null?1e9:b.awayKm)));
  return {success:true,available:true,balance:balance,credit:credit,launch:launch,offers:offers,returnNote:note,tripMax:tripMax_,activeCount:active,carryingReturns:physical.filter(o=>courierCarriesReturn_(o)).length,returnTransfers:returnTransferOffers_(user,orders,users,summary,gate)};
}

function courierAcceptTripCore_(data) {
  data = data || {};
  if(String(data.settlementFlowVersion)!=="198")throw new Error("الصفحة دي إصدار قديم. حدّث الصفحة قبل قبول الرحلة عشان يظهر اختيار التسوية عند وصولك للتاجر.");
  const user = authRequireSession_(data.token, "courier");
  launchGate_(user);
  const ids = Array.from(new Set((Array.isArray(data.orderIDs) ? data.orderIDs : []).map(String)));
  const myTripMax_ = ogTripMax_(user);
  if (ids.length < 1 || ids.length > myTripMax_) {
    throw new Error("الرحلة لازم تكون من 1 إلى " + myTripMax_ + " أوردرات حسب وسيلتك.");
  }

  if(!courierWorkMode_(user))throw new Error("اختار طريقة شغلك من الرئيسية قبل قبول رحلة جديدة.");
  courierRequireDocuments_(user);
  courierRequireDocsApproved_(user);
  const dispatchPlan=dispatchPrepareAccept_(user,data);
  return withLock_(() => {
    requireColumns_(APP.SHEETS.USERS, ["Balance", "HeldBalance"]);
    const fresh = authFindUserByID_(user.UserID);
    ogDebtAcceptGate233_(fresh);
    courierRequireDocuments_(fresh);
    courierRequireDocsApproved_(fresh);
    if (!courierWorkMode_(fresh)) throw new Error("اختار طريقة شغلك من الرئيسية قبل قبول رحلة جديدة.");
    if (!bool_(fresh.Available)) throw new Error("فعّل حالة متاح أولًا.");

    const orders = readTable_(APP.SHEETS.ORDERS);
    dispatchAssertFresh_(dispatchPlan,user,orders);
    if(Date.now()-dispatchPlan.hoursInputAt>90000)throw new Error("تقدير الموقع قديم. حدّث موقعك وراجع القبول تاني.");
    if(returnTransferPendingHandshake_(orders,user.UserID))throw new Error("كمّل نقل العهدة الجاري الأول قبل قبول شغل جديد. ده مش حد لعدد المرتجعات اللي تقدر تحملها.");
    dispatchPlan.hoursAdmission=hoursCheckPlan_(dispatchPlan.route,data);
    const ratings = readTable_(APP.SHEETS.RATINGS);
    const users = usersById_();

    const gate = courierGate_(orders, user.UserID);
    if (gate.proof.length) throw new Error("ارفع إثبات التحويل الأول علشان تقدر تضيف أوردر أو تفتح رحلة جديدة. تقدر تكمّل رحلتك الحالية عادي.");
    if (gate.open.length) throw new Error("رحلتك الجاية مقفولة لأن التاجر اعترض على إثبات تحويل عندك. بانتظار قرار الإدارة.");
// Missing ratings remain reminders, not work gates.

    const picked = ids.map(id => orders.find(o => String(o.OrderID) === id));
    if (picked.some(o => !o)) throw new Error("أحد الأوردرات غير موجود.");
    if (picked.some(o => String(o.Status) !== "New" || o.CourierID || !isDue_(o) || bool_(o.IsDemo) !== bool_(user.IsDemo))) {
      throw new Error("أحد الأوردرات اتقبل قبل كده أو لم يعد متاحًا.");
    }
    
    if(dispatchPlan.tripID&&picked.length!==1)throw new Error("الإضافة بتتعتمد أوردر واحد في المرة.");
    const active = courierActiveCount_(orders, user.UserID);
    if (active + picked.length > myTripMax_) {
      throw new Error("الحد الأقصى لأوردرات الرحلة " + myTripMax_ + " حسب وسيلتك (المرتجعات زيادة ومش محسوبة).");
    }

    const summary = courierSummary_(fresh, orders, ratings);
    const goods = round2_(picked.reduce((s, o) => s + num_(o.TotalAmount), 0));

    // Prepaid commission: the 20 EGP per order is reserved from the balance now (a veteran may go below zero by his allowance).
    const launch = launchInfo_(user.UserID, orders);
    const commission = picked.slice(launch.availableSlots).reduce((t, o) => t + orderPlatformFee_(o), 0);
    if (round2_(fresh.Balance) + creditInfo_(fresh, orders).allowance < commission) {
      throw new Error("رصيدك لا يكفي لعمولة المنصة (" + commission + " ج.م). اشحن رصيدك أولًا.");
    }

    picked.forEach(o => {
      const mu = users[String(o.MerchantID)];
      if (!mu || !COURIER_METHODS.includes(String(mu.PayoutMethod)) || !mu.PayoutAccount) {
        throw new Error("بيانات استلام التاجر ناقصة. تواصل مع التاجر أو الإدارة قبل قبول الرحلة.");
      }
    });

    requireColumns_(APP.SHEETS.TRIPS, ["TripName", "ArrivedAt", "ArrivedLat", "ArrivedLng", "LeftAt", "AdmissionJSON"].concat(DISPATCH_TRIP_COLUMNS_));
    requireColumns_(APP.SHEETS.ORDERS,PICKUP_WAIT_COLUMNS_);
    const now=authNow_(),target=dispatchPlan.tripID?readTable_(APP.SHEETS.TRIPS).find(t=>String(t.TripID)===dispatchPlan.tripID&&String(t.CourierID)===String(user.UserID)&&String(t.Status)==="Active"):null;
    if(dispatchPlan.tripID&&!target)throw new Error("الرحلة اتغيّرت. حدّث الاقتراح.");
    const tripID=target?String(target.TripID):newID_("TRP"),tripName=target?(target.TripName||target.TripID):nextTripName_(),routeData={RoutePlan:JSON.stringify(dispatchPlan.route.stops.map(s=>s.key)),RoutePlanUpdatedAt:now,AdmissionJSON:JSON.stringify(dispatchPlan.hoursAdmission)};
    if(!target)appendStrict_(APP.SHEETS.TRIPS,Object.assign({TripID:tripID,CourierID:user.UserID,Status:"Active",CreatedAt:now,AcceptedAt:now,CompletedAt:"",TripName:tripName,ArrivedAt:"",ArrivedLat:"",ArrivedLng:"",LeftAt:""},routeData));
    picked.forEach((o, idx) => {
      const free = idx < launch.availableSlots;
      // Commission hold moved to confirmed pickup (approved Nov 25 22:11); accept records the obligation only, moves no money.
      appendStrict_(APP.SHEETS.TRIP_ORDERS, {TripID: tripID, OrderID: o.OrderID});
      sn225OrderTransition_(o, {
        Status: "Assigned", CourierID: user.UserID, TripID: tripID, AssignedAt: now,
        PickupArrivedAt:"",PickupArrivedLat:"",PickupArrivedLng:"",PickupLeftAt:"",NavPickupAt:"",NavDoorAt:"",
        SettlementMethod: "", SettlementTiming: "",
        SettlementStatus: "ChoicePending",
        CommissionHeld: free ? 0 : orderPlatformFee_(o), CommissionStatus: free ? "Free" : "AwaitingHold", CommissionFree: free ? true : ""
      });
    });
    if(target)updateRowWhere_(APP.SHEETS.TRIPS,t=>String(t.TripID)===tripID,routeData);
    SpreadsheetApp.flush();
    const receipt572=bool_(user.IsDemo)?readTableRaw211_(APP.SHEETS.ORDERS).filter(o=>ids.includes(String(o.OrderID))).map(o=>({id:String(o.OrderID),status:String(o.Status),tripID:String(o.TripID),courierID:String(o.CourierID)})):undefined;
    return {success: true, tripID: tripID, tripName: tripName, orderCount: picked.length, added:!!target, demoReadback572:receipt572};
  });
}

function courierGetTrips(data) {
  const user = authRequireSession_((data || {}).token, "courier");
  return courierGetTripsFor_(user);
}
function courierGetTripsFor_(user) {
  const all=readTable_(APP.SHEETS.ORDERS);
  const orders=all.filter(o=>String(o.CourierID)===String(user.UserID)||returnTransferCurrent_(o,user.UserID));
  const reputations=reputationIndex_(all,readTable_(APP.SHEETS.RATINGS));
  const users = usersById_();
  // how many delivered orders each customer phone has, shown next to the customer's name on the trip card
  const phoneKey_=p=>String(p||"").replace(/\D/g,"").slice(-10),byPhone_={};all.forEach(o=>{if(String(o.Status)==="Delivered"){const k=phoneKey_(o.CustomerPhone);if(k)byPhone_[k]=(byPhone_[k]||0)+1;}});
  const trips = readTable_(APP.SHEETS.TRIPS)
    .filter(t => String(t.CourierID) === String(user.UserID))
    .sort((a, b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)))
    .map(t => {
      const list = orders.filter(o => (String(o.CourierID)===String(user.UserID)&&String(o.TripID)===String(t.TripID))||(returnTransferCurrent_(o,user.UserID)&&dispatchOrderTripID_(o)===String(t.TripID)))
        .map(o=>{const v=courierOrderView_(o,users,t,user.UserID);v.MerchantReputation=reputationFor_(reputations,o.MerchantID);v.CustomerOrders=byPhone_[phoneKey_(o.CustomerPhone)]||0;return v;});
      return {
        tripID: t.TripID, tripName: t.TripName || t.TripID, status: t.Status, createdAt: t.CreatedAt,
        arrivedAt: t.ArrivedAt || "", leftAt: t.LeftAt || "", routePlanned:!!t.RoutePlan,
        orderCount: list.length, netProfit: list.reduce((sum,o)=>sum+(o.Status==="Returned"?o.ReturnCourierEarning:o.Status==="Cancelled"?o.CourierProfit:(o.CourierProfit||APP.COURIER_PROFIT)),0), orders: list
      };
    })
    .filter(t => t.orderCount > 0);
  // Self-heal: every order is closed but the trip row was left open, so it kept showing as running.
  trips.filter(t => String(t.status) === "Active" && t.orders.every(o => ["Delivered", "Returned", "Cancelled"].indexOf(String(o.Status)) >= 0)).forEach(t => {
    try { withLock_(() => refreshTripStatus_(t.tripID)); const r = readTable_(APP.SHEETS.TRIPS).find(x => String(x.TripID) === String(t.tripID)); if (r) t.status = r.Status; } catch (e) {}
  });
  let _cn={items:[],unread:0};
  try { _cn = courierNotifSync_(user, trips); } catch (e) { _cn = {items:[],unread:0}; }
  return {
    success: true, trips: trips, debt: ogDebtSuspension233_(user, all), transfers:returnTransferParticipantViews_(all,user,users), serverNow: new Date().toISOString(),
    notifs: _cn.items, notifUnread: _cn.unread, notifTotal: _cn.total || 0, notifHasMore: _cn.hasMore === true,
    wait: {callMinutes: APP.WAIT.CALL_MINUTES, leaveMinutes: APP.WAIT.LEAVE_MINUTES}
  };
}

/**
 * At-door proof. The courier app sends the phone's live position with the request. It must be within
 * APP.DOOR_RADIUS_M of the point the merchant pinned for the customer, with a usable GPS accuracy.
 * The position is also stored as the courier's latest live ping. Returns the proof fields to save on the order.
 */
function doorProof_(order, data, user) {
  if (DEMO.SKIP_DOOR_CHECK && user && bool_(user.IsDemo) && bool_(order.IsDemo)) {
    return {DoorLat: "", DoorLng: "", DoorDistanceM: "", DoorProofAt: authNow_()};
  }
  const target = {lat: Number(order.DeliveryLat), lng: Number(order.DeliveryLng)};
  if (order.DeliveryLat === "" || order.DeliveryLat === undefined || !isFinite(target.lat) || !isFinite(target.lng) || (target.lat === 0 && target.lng === 0)) {
    throw new Error("الأوردر ده مالوش موقع عميل على الخريطة، فمش ممكن تأكيد الوصول بالـ GPS. كلم الإدارة.");
  }
  const p = data.position || {};
  const lat = Number(p.lat), lng = Number(p.lng);
  if (p.lat === undefined || p.lat === null || p.lat === "" || !isFinite(lat) || !isFinite(lng) || !(lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) || (lat === 0 && lng === 0)) {
    throw new Error("شغّل الـ GPS واسمح للتطبيق بالموقع عشان تأكد الوصول.");
  }
  const acc = p.accuracy === undefined || p.accuracy === null || p.accuracy === "" ? null : Number(p.accuracy);
  if (acc === null || !isFinite(acc) || acc < 0 || acc > APP.DOOR_MAX_ACCURACY_M) {
    throw new Error("إشارة الـ GPS ضعيفة (الدقة أكبر من " + APP.DOOR_MAX_ACCURACY_M + " متر). اطلع مكان مفتوح وجرب تاني.");
  }
  const meters = Math.round(haversineKm_({lat: lat, lng: lng}, target) * 1000);
  if (meters > APP.DOOR_RADIUS_M) {
    throw new Error("لازم تكون عند عنوان العميل (في حدود " + APP.DOOR_RADIUS_M + " متر). أنتَ على بعد حوالي " + meters + " متر.");
  }
  return {DoorLat: lat, DoorLng: lng, DoorDistanceM: meters, DoorProofAt: authNow_()};
}

/**
 * "I arrived" at the customer's door. Needs the live GPS within the door radius. It starts the wait timer
 * (no fee yet). Delivery or door refusal can only follow after it, and the wait time is stored on the order.
 */
function courierArrivedAtDoorCore_(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.CourierID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (String(order.Status) !== "PickedUp") throw new Error("تأكيد الوصول متاح بعد استلام الأوردر من التاجر وقبل التسليم.");
    if (order.DoorArrivedAt) return {success: true, arrivedAt: order.DoorArrivedAt, already: true};
    const door = doorProof_(order, data, user);
    requireColumns_(APP.SHEETS.ORDERS, ["DoorLat", "DoorLng", "DoorDistanceM", "DoorProofAt", "DoorArrivedAt", "DoorWaitSeconds"]);
    const now = authNow_();
    sn225OrderTransition_(order, Object.assign({DoorArrivedAt: now}, door));
    return {success: true, arrivedAt: now, already: false};
  });
}

/** Seconds the courier waited at the door, from his arrival tap to now. */
function doorWaitSeconds_(order) {
  const t = Date.parse(order.DoorArrivedAt || "");
  return isFinite(t) ? Math.max(0, Math.round((Date.now() - t) / 1000)) : 0;
}

/** Instant transfer: while a delivered transfer order still has no proof, the courier cannot move on to anything else in the trip. */
function courierProofLockCheck_(data) {
  data = data || {};
  const u = authRequireSession_(data.token, "courier");
  const stuck = readTable_(APP.SHEETS.ORDERS).filter(o => String(o.CourierID) === String(u.UserID) && String(o.Status) === "Delivered" &&
    String(o.SettlementStatus) === "AwaitingProof" && String(o.SettlementTiming) === "delivery" && num_(o.TotalAmount) > 0 &&
    String(o.OrderID) !== String(data.orderID || ""))[0];
  if (stuck) throw new Error("ارفع إثبات تحويل الأوردر " + stuck.OrderID + " الأول. التحويل لحظي عند التسليم.");
}
function courierUpdateOrderStatus(data) {
  courierProofLockCheck_(data);
  const res = courierUpdateOrderStatusCore_(data);
  try {
    if (res && res.success !== false && String((data || {}).status || "") === "PickedUp") {
      const o = getOrder_((data || {}).orderID);
      if (o && String(o.SettlementTiming) === "cash" && String(o.SettlementStatus || "") === "" && num_(o.TotalAmount) > 0) {
        updateOrder_(o.OrderID, {SettlementStatus: "CashAsk"});
        try { const nr = sn234Row_(String(o.MerchantID), "admin_broadcast", "", authNow_(), "cash" + o.OrderID, "المندوب أكّد استلام الأوردر " + o.OrderID + " — استلمت فلوس الأوردر؟ افتح التطبيق وجاوب."); if (nr) appendStrict_(SN225_TABLE_, nr); } catch (e2) {}
        cashAskArm_(o.OrderID);
        sendPush_({eventId: "cash-" + String(o.OrderID) + "-" + Date.now(), userID: String(o.MerchantID), orderRef: String(o.OrderID), orderId: String(o.OrderID), stage: "general", occurredAt: Date.now(), title: "المندوب أكّد الاستلام", body: "استلمت فلوس الأوردر؟ افتح التطبيق وجاوب."});
      }
    }
    if (res && res.success !== false && String((data || {}).status || "") === "Delivered") {
      const od = getOrder_((data || {}).orderID);
      if (od && od.MerchantID) sendPush_({eventId: "dlv-" + String(od.OrderID) + "-" + Date.now(), userID: String(od.MerchantID), orderRef: String(od.OrderID), orderId: String(od.OrderID), stage: "general", occurredAt: Date.now(), title: "تم تسليم الأوردر", body: "الأوردر " + String(od.OrderID) + " اتسلّم للعميل."});
      if (od && od.CourierID && String(od.SettlementStatus) === "AwaitingProof") sendPush_({eventId: "prf-" + String(od.OrderID) + "-" + Date.now(), userID: String(od.CourierID), orderRef: String(od.OrderID), orderId: String(od.OrderID), stage: "general", occurredAt: Date.now(), title: "إثبات التحويل مطلوب", body: "ارفع إثبات تحويل الأوردر " + String(od.OrderID) + " عشان تكمّل رحلتك."});
    }
  } catch (e) {}
  return res;
}
/** Unanswered cash question: the merchant's phone is reminded every 30 minutes for 3 hours, then every 3 hours, 9 AM - 11 PM Egypt time. It never confirms by itself. */
function cashAskArm_(orderID) {
  try { PropertiesService.getScriptProperties().setProperty("CASH_ASK_OPEN", "1"); CacheService.getScriptCache().put("cashRm:" + orderID, "1", 1800); chatPqArm_(); } catch (e) {}
}
function cashAskRemind_() {
  const sp = PropertiesService.getScriptProperties(), c = CacheService.getScriptCache();
  if (sp.getProperty("CASH_ASK_OPEN") === "0" || c.get("cashRmScan")) return 0;
  const h = Number(Utilities.formatDate(new Date(), "Africa/Cairo", "H"));
  if (h < 9 || h >= 23) return 0;
  c.put("cashRmScan", "1", 300);
  sp.setProperty("CASH_ASK_OPEN", "0");   // set first: a question asked while this runs switches it back on
  const open = readTable_(APP.SHEETS.ORDERS).filter(o => String(o.SettlementTiming) === "cash" && String(o.SettlementStatus) === "CashAsk" && o.MerchantID);
  if (open.length) sp.setProperty("CASH_ASK_OPEN", "1");
  let sent = 0;
  open.forEach(o => {
    const k = "cashRm:" + o.OrderID;
    if (c.get(k)) return;
    const age = Date.now() - (Date.parse(o.PickedUpAt || "") || 0);
    c.put(k, "1", age < 3 * 3600000 ? 1800 : 10800);
    try { sendPush_({eventId: "cash-" + String(o.OrderID) + "-" + Date.now(), userID: String(o.MerchantID), orderRef: String(o.OrderID), orderId: String(o.OrderID), stage: "general", occurredAt: Date.now(), title: "لسه مستنيين ردك: استلمت الكاش؟", body: "الأوردر " + String(o.OrderID) + ": المندوب أكّد إنه دفع لك كاش. افتح وجاوب."}); sent++; } catch (e) {}
  });
  return sent;
}
/** Merchant answers the cash question after the courier confirmed pickup. yes -> settled; no -> automatic complaint. */
function merchantCashAnswer(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  return withLock_(() => {
    const o = getOrder_(data.orderID);
    if (!o || String(o.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (String(o.SettlementTiming) !== "cash" || String(o.SettlementStatus) !== "CashAsk") throw new Error("مفيش سؤال معلّق على الأوردر ده.");
    const now = authNow_();
    if (data.received === true || String(data.received) === "true") {
      updateOrder_(o.OrderID, {SettlementStatus: "Settled", SettlementConfirmedAt: now, MerchantSettlementConfirmed: true});
      finalizeOrder_(o.OrderID);   // answered after delivery: the order closes now (does nothing before delivery)
      return {success: true, settled: true};
    }
    const users = usersById_(), cu = users[String(o.CourierID)] || {}, mu = users[String(o.MerchantID)] || {};
    const complaintID = newID_("CMP");
    ensureColumns_(APP.SHEETS.COMPLAINTS, ["RatingID", "TargetID", "TargetName", "AttachmentURLs"]);
    const desc = "التاجر أكّد إنه لم يستلم فلوس الأوردر كاش بعد ما المندوب أكّد الاستلام.\n" +
      "رقم الأوردر: " + o.OrderID + "\nرقم الرحلة: " + (o.TripID || "—") + "\nالمبلغ: " + (o.TotalAmount || 0) + " ج\n" +
      "المندوب: " + (cu.Name || "—") + " | هاتف: " + (cu.Phone || "—") + " | كود: " + (o.CourierID || "—") + "\n" +
      "التاجر: " + (mu.StoreName || mu.Name || "—") + " | هاتف: " + (mu.Phone || "—") + " | كود: " + (o.MerchantID || "—") + "\nوقت البلاغ: " + now;
    appendStrict_(APP.SHEETS.COMPLAINTS, {
      ComplaintID: complaintID, UserID: String(user.UserID), Category: "تسوية مالية",
      Reason: "لم أستلم فلوس الأوردر كاش", OrderID: String(o.OrderID), RatingID: "", TargetID: String(o.CourierID || ""),
      TargetName: String(cu.Name || ""), Description: desc, AttachmentURLs: "", Status: "Open", AdminReply: "", CreatedAt: now, UpdatedAt: now
    });
    requireColumns_(APP.SHEETS.ORDERS, ["DisputeOpenedAt", "DisputeNote", "DisputeBy", "DisputeComplaintID"]);
    updateOrder_(o.OrderID, {SettlementStatus: "Disputed", DisputeOpenedAt: now, DisputeNote: "التاجر أكّد إنه ما استلمش الكاش", DisputeBy: "merchant", DisputeComplaintID: complaintID});
    return {success: true, settled: false, complaintID: complaintID};
  });
}
function courierUpdateOrderStatusCore_(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const next = String(data.status || "");
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.CourierID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    const cur = String(order.Status);
    const now = authNow_();

    if (cur === "Assigned" && next === "PickedUp") {
      if(!COURIER_TIMINGS.includes(String(order.SettlementTiming))||!COURIER_METHODS.includes(String(order.SettlementMethod)))throw new Error("سجّل وصولك واختار التسوية عند التاجر الأول.");
      // Advance transfer: no pickup before the proof of transfer to the merchant is on file.
      if (String(order.SettlementTiming) === "advance" && String(order.SettlementStatus) === "AwaitingProof") {
        throw new Error("ارفع إثبات التحويل المقدم للتاجر قبل تأكيد الاستلام.");
      }
      // Condition proof: a photo of the parcel as it leaves the merchant. The admin compares it with any damage claim.
      // Photo is optional (owner removed the rule); it is stored only if the courier sends one.
      // Commission reservation at confirmed pickup (approved Nov 25 22:11): the fee is reserved when the courier
      // actually takes the goods, not at acceptance. The ledger journal (scoped to THIS courier + order) drives every
      // money decision here: retries and legacy accept-holds dedupe, a partial residue completes only the exact
      // deficit, an over-held order adds nothing, a negative residue fails safe for the admin, and if the operation
      // fails after money moved (the script lock is not a transaction), compensation reverses exactly what provably
      // landed so a later cancel never strands reserved funds.
      // The session record is read before the lock is taken. The snapshot that compensation restores has to be
      // the wallet as it is now, or a movement made in between would be wiped out by a failed pickup.
      const ogFreshUser232_ = authFindUserByID_(user.UserID) || user;
      const ogPreHeld232_ = round2_(ogFreshUser232_.HeldBalance);
      const ogPreBalance232_ = round2_(ogFreshUser232_.Balance);
      const ogPreNegativeSince232_ = String(ogFreshUser232_.NegativeSince || "");
      const ogLedgerLen232_ = readTable_(APP.SHEETS.LEDGER).length;
      let ogHoldAttempt232_ = 0;
      try {
        if (!bool_(order.CommissionFree)) {
          ogAssertUserLedgerConsistent232_(user.UserID);
          const ogNetHeld232_ = ogOrderNetHeld232_(order.OrderID, user.UserID);
          if (ogNetHeld232_ < 0) throw new Error("خلل في رصيد العمولة لهذا الأوردر. تواصل مع الإدارة.");
          if (ogNetHeld232_ < orderPlatformFee_(order)) {
            ogHoldAttempt232_ = round2_(orderPlatformFee_(order) - ogNetHeld232_);
            balanceMove_(user.UserID, "HOLD", ogHoldAttempt232_, order.OrderID, String(order.TripID || ""), "pickup");
          }
        }
        const photoID = (data.photo && data.photo.data) ? saveProofImage_(data.photo, "pickup_" + order.OrderID) : "";
        requireColumns_(APP.SHEETS.ORDERS, ["PickupPhotoFileID", "PickupPhotoAt"]);
        updateOrder_(order.OrderID, {Status: "PickedUp", PickedUpAt: now, PickupPhotoFileID: photoID, PickupPhotoAt: now, CommissionStatus: bool_(order.CommissionFree) ? "Free" : "Held"});
      } catch (err) {
        // Uncertain commit: an exception here does NOT prove the status write failed (ack lost / post-write failure).
        // Resolve against the persisted state before touching money.
        let ogAfter232_ = null;
        try { ogAfter232_ = getOrder_(order.OrderID); } catch (e2) { ogAfter232_ = null; }
        if (ogAfter232_ && String(ogAfter232_.Status) === "PickedUp") {
          // The write LANDED despite the error: the hold correctly funds the persisted PickedUp/Held state. No compensation.
          refreshTripStatus_(order.TripID);
          return {success: true};
        }
        if (ogAfter232_ === null) {
          // Commit state UNKNOWN (read-back failed): keep funds held and conserved. If the write landed, the hold funds it;
          // if not, a pickup retry skips the hold (journal net already covers the fee) and a cancel releases via the journal.
          throw err;
        }
        if (ogHoldAttempt232_ > 0) ogCompensatePickupHold232_(user.UserID, order.OrderID, String(order.TripID || ""), ogPreHeld232_, ogPreBalance232_, ogPreNegativeSince232_, ogHoldAttempt232_, ogLedgerLen232_, err);
        throw err;
      }
      try { pickupLateFine_(order, user); } catch (e) { console.warn("wait fine failed: " + (e && e.message)); }   // never blocks the pickup
    } else if (cur === "PickedUp" && next === "Delivered") {
      if (!order.DoorArrivedAt) throw new Error("اضغط \"وصلت\" عند عنوان العميل الأول.");
      const door = doorProof_(order, data, user);
      door.DoorWaitSeconds = doorWaitSeconds_(order);
      // No customer delivery code any more: the courier confirms delivery at the door (arrival + position are still verified).
      const goods = num_(order.TotalAmount);
      const timing = String(order.SettlementTiming || "delivery");
      let st;
      if (goods <= 0) st = "Settled";
      else if (timing === "advance") st = String(order.SettlementStatus) || "AwaitingMerchant";
      // Cash was handed to the merchant at pickup: no transfer proof after delivery, only the merchant's own answer counts.
      else if (timing === "cash") st = ["Settled", "Disputed", "CashAsk"].includes(String(order.SettlementStatus)) ? String(order.SettlementStatus) : "CashAsk";
      else st = "AwaitingProof";
      requireColumns_(APP.SHEETS.ORDERS, ["DoorLat", "DoorLng", "DoorDistanceM", "DoorProofAt", "DoorArrivedAt", "DoorWaitSeconds"]);
      updateOrder_(order.OrderID, Object.assign({Status: "Delivered", DeliveredAt: now, SettlementStatus: st}, door));
      if (goods <= 0) {
        // Nothing to hand over to the merchant (value 0): the settlement closes at delivery.
        updateOrder_(order.OrderID, {MerchantSettlementConfirmed: false, SettlementMethod: "none", SettlementConfirmedAt: now});
      }
      finalizeOrder_(order.OrderID);
    } else if (cur === "PickedUp" && next === "Returned") {
      // Door refusal only: the end customer did not accept the parcel. The same courier carries it back.
      const reason = cleanText_(data.reason, 200);
      if (reason.length < 3) throw new Error("اكتب سبب رفض العميل للاستلام عند الباب.");
      if (!order.DoorArrivedAt) throw new Error("اضغط \"وصلت\" عند عنوان العميل الأول.");
      const door = doorProof_(order, data, user);
      door.DoorWaitSeconds = doorWaitSeconds_(order);
      requireColumns_(APP.SHEETS.ORDERS, ["ReturnReason", "ReturnFee", "ReturnCourierShare", "ReturnPlatformShare", "DoorLat", "DoorLng", "DoorDistanceM", "DoorProofAt", "DoorArrivedAt", "DoorWaitSeconds"]);
      returnHandoffColumnsReady_();
      updateOrder_(order.OrderID, Object.assign({}, door, newReturnHandoffFields_(order), customerShipInput_(order, data.customerShip), {
        Status: "Returned", ReturnedAt: now, ReturnReason: reason,
        ReturnFee: APP.RETURN_FEE, ReturnCourierShare: APP.RETURN_COURIER_SHARE, ReturnPlatformShare: APP.RETURN_PLATFORM_SHARE,
        SettlementStatus: String(order.SettlementStatus) === "AwaitingProof" ? "None" : order.SettlementStatus
      }));
    } else if (cur === "Assigned" && next === "Cancelled") {
      // The courier gives the order back before pickup: it returns to the open pool.
      const cancelCourierID_ = String(order.CourierID || ""), cancelTripID_ = order.TripID;
      unassignOrder_(order, "courier-cancel");
      // Approved Nov 26: first courier cancel is a warning only; every later one costs 20 EGP, all to the platform.
      if (cancelCourierID_) {
        const ccProps_ = PropertiesService.getScriptProperties(), ccKey_ = "CC_" + cancelCourierID_;
        const ccPrev_ = Number(ccProps_.getProperty(ccKey_) || 0);
        if (ccPrev_ >= 1) balanceMove_(cancelCourierID_, "RETURNFEE", APP.FINE.COURIER_CANCEL, order.OrderID, cancelTripID_, "courier-cancel-fee");
        ccProps_.setProperty(ccKey_, String(ccPrev_ + 1));
      }
    } else {
      throw new Error("تغيير الحالة غير مسموح من الحالة الحالية.");
    }
    refreshTripStatus_(order.TripID);
    return {success: true};
  });
}

/**
 * «فشل التسليم»: the customer is absent or not answering. It is the same return path as a door refusal, but the
 * reason is written with the "فشل التسليم: " prefix that the merchant and courier screens already read to label the
 * order «فشل التسليم للعميل» instead of «مرتجع كلي». No courier fine. Needs the 10-minute wait after «وصلت».
 */
function courierOutcomeFailedDelivery(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const order = getOrder_(data.orderID);
  if (!order || String(order.CourierID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
  if (String(order.Status) !== "PickedUp") throw new Error("الحالة دي متاحة بعد استلام الأوردر من التاجر.");
  if (!order.DoorArrivedAt) throw new Error("اضغط \"وصلت\" عند عنوان العميل الأول.");
  const isDemo = DEMO.SKIP_DOOR_CHECK && bool_(user.IsDemo) && bool_(order.IsDemo);
  const waitedMin = Math.floor(doorWaitSeconds_(order) / 60);
  if (!isDemo && waitedMin < APP.FAILED_DELIVERY_MIN_WAIT_MIN) {
    throw new Error("استنى " + APP.FAILED_DELIVERY_MIN_WAIT_MIN + " دقيقة من «وصلت» قبل ما تسجّل فشل التسليم. فاضل " + (APP.FAILED_DELIVERY_MIN_WAIT_MIN - waitedMin) + " دقيقة.");
  }
  const reason = cleanText_(data.reason, 160);
  if (reason.length < 3) throw new Error("اختار سبب فشل التسليم.");
  return courierUpdateOrderStatus({
    token: data.token,
    orderID: data.orderID,
    status: "Returned",
    reason: "فشل التسليم: " + reason,
    position: data.position
  });
}

/** Courier uploads the transfer proof: an image, a transaction number, or both. At least one is required. */
function courierSubmitSettlementProof(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const txn = cleanTxnRef_(data.txnRef);
  if (!txn && !(data.image && data.image.data)) throw new Error("لازم ترفع صورة التحويل أو تكتب رقم العملية.");
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.CourierID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (!["Assigned", "PickedUp", "Delivered"].includes(String(order.Status)) || String(order.SettlementStatus) !== "AwaitingProof") {
      throw new Error("هذا الأوردر لا يحتاج إثبات تحويل الآن.");
    }
    requireColumns_(APP.SHEETS.ORDERS, ["SettlementProofRef", "SettlementProofFileID", "SettlementSubmittedAt"]);
    let fileID = "";
    if (data.image && data.image.data) fileID = saveProofImage_(data.image, "settle_" + order.OrderID);
    updateOrder_(order.OrderID, {
      SettlementProofRef: txn, SettlementProofFileID: fileID,
      SettlementSubmittedAt: authNow_(), SettlementStatus: "AwaitingMerchant"
    });
    return {success: true};
  });
}

/**
 * The merchant did not confirm within DISPUTE_HOURS of the proof being sent: the courier opens a dispute.
 * The proof stays on the order and the admin decides (adminResolveDispute). The next-trip lock stays until then.
 */
function courierOpenDispute(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const note = cleanText_(data.note, 300);
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.CourierID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (String(order.SettlementStatus) === "Disputed") throw new Error("الاعتراض مفتوح بالفعل وبانتظار قرار الإدارة.");
    if (String(order.SettlementStatus) !== "AwaitingMerchant") throw new Error("لا يمكن فتح اعتراض على هذا الأوردر الآن.");
    if (!(order.SettlementProofRef || order.SettlementProofFileID)) throw new Error("لازم يكون فيه إثبات تحويل مرفوع.");
    if (!canDispute_(order)) throw new Error("الاعتراض بيتفتح بعد " + APP.DISPUTE_HOURS + " ساعة من رفع الإثبات لو التاجر لم يؤكد.");
    requireColumns_(APP.SHEETS.ORDERS, ["DisputeOpenedAt", "DisputeNote", "DisputeDecisionNote"]);
    requireColumns_(APP.SHEETS.ORDERS, ["DisputeBy"]);
    updateOrder_(order.OrderID, {SettlementStatus: "Disputed", DisputeOpenedAt: authNow_(), DisputeNote: note, DisputeBy: "courier"});
    return {success: true};
  });
}

function courierGetEarnings(data) {
  const user = authRequireSession_((data || {}).token, "courier");
  finalizeBonuses_();
  const orders = readTable_(APP.SHEETS.ORDERS);
  const ratings = readTable_(APP.SHEETS.RATINGS);
  const summary = courierSummary_(user, orders, ratings);
  const confirmedReturnOrders = orders.filter(o => (String(o.CourierID) === String(user.UserID)||returnTransferCurrent_(o,user.UserID)) &&
    String(o.Status) === "Returned" && bool_(o.MerchantReturnConfirmed));
  const confirmedReturns=confirmedReturnOrders.length;
  const returnEarnings = round2_(orders.reduce((sum,o)=>sum+courierReturnProfit_(o,user.UserID),0));
  const deliveryEarnings = orders.filter(o=>String(o.CourierID)===String(user.UserID)&&String(o.Status)==='Delivered').reduce((a,o)=>a+courierDeliveryProfit227_(o),0) + returnEarnings;

  const bonuses = readTable_(APP.SHEETS.BONUS).filter(b => String(b.CourierID) === String(user.UserID));
  const approvedBonus = bonuses.filter(b => b.Status === "Approved").reduce((s, b) => s + num_(b.BonusAmount), 0);
  const pendingBonus = bonuses.filter(b => b.Status === "PendingApproval").reduce((s, b) => s + num_(b.BonusAmount), 0);

  const ledger = readTable_(APP.SHEETS.LEDGER)
    .filter(l => String(l.UserID) === String(user.UserID))
    .sort((a, b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)))
    .slice(0, 30)
    .map(l => ({type: (String(l.Type) === "RETURNFEE" && /cancel-fee/.test(String(l.Reference || ""))) ? "CANCELFEE" : l.Type, amount: num_(l.Amount), balanceAfter: num_(l.BalanceAfter), orderID: l.OrderID, createdAt: l.CreatedAt}));

  const topups = readTable_(APP.SHEETS.TOPUPS)
    .filter(t => String(t.CourierID) === String(user.UserID))
    .sort((a, b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)))
    .slice(0, 20)
    .map(t => ({topupID: t.TopupID, amount: num_(t.Amount), method: t.Method, status: t.Status, createdAt: t.CreatedAt, note: t.ReviewNote || ""}));

  // Wallet v4 custody split (her approvals Nov 25 22:11/22:13): custody counts from confirmed pickup (PickedUp),
  // delivered orders still in the settlement pipeline are separate; goods value excludes the delivery fee. Read-only aggregation.
  const mineOrders231 = orders.filter(o => String(o.CourierID) === String(user.UserID));
  const goods231_ = o => Math.max(0, num_(o.TotalAmount));
  const custody231 = {
    commissionHeld: round2_(user.HeldBalance),
    goodsInCustody: round2_(mineOrders231.filter(o => String(o.Status) === "PickedUp").reduce((s, o) => s + goods231_(o), 0)
      + orders.filter(o => String(o.Status) === "Returned" && returnTransferCurrent_(o, user.UserID)).reduce((s, o) => s + goods231_(o), 0)),
    collectionDue: round2_(mineOrders231.filter(o => String(o.Status) === "Delivered" && ["AwaitingProof", "AwaitingMerchant", "Disputed"].includes(String(o.SettlementStatus))).reduce((s, o) => s + goods231_(o), 0))
  };
  const props = PropertiesService.getScriptProperties();
  return {
    success: true,
    deliveredOrders: summary.delivered,
    returnedOrders: confirmedReturns,
    returnEarnings: returnEarnings,
    deliveryEarnings: deliveryEarnings,
    approvedBonus: approvedBonus,
    bonusClaim: bonusClaimView_(user, orders, dayCounts_(orders, cairoDay_(new Date().toISOString()), true, true)[user.UserID] || 0),
    pendingBonus: pendingBonus,
    totalApproved: deliveryEarnings + approvedBonus,
    balance: {available: round2_(user.Balance), held: round2_(user.HeldBalance)},
    credit: creditInfo_(user, orders),
    launch: launchInfo_(user.UserID, orders),
    exposure: summary.exposure,
    level: {
      name: summary.level.name, cap: summary.level.cap, next: summary.level.next,
      ratingBlocked: summary.level.ratingBlocked,
      ratingAvg: summary.rating.avg, ratingCount: summary.rating.count
    },
    debt: ogDebtSuspension233_(user, readTable_(APP.SHEETS.ORDERS)),
    ledger: ledger,
    custody: custody231,
    lateSettlements: lateSettlementsFor_(mineOrders231),
    levels: APP.LEVELS.map(function(l){return {name:l.name,min:l.min};}),
    referral: referralSummary_(user),
    topups: topups,
    paymentInfo: {
      instapay: props.getProperty("PLATFORM_INSTAPAY") || "",
      wallet: props.getProperty("PLATFORM_WALLET") || (function(){try{var v=(rchAccountsEff_().vodafone||{});return String(v.id||"")}catch(e){return ""}})(),
      walletName: (function(){try{var a=rchAccountsEff_(),v=(a.vodafone&&a.vodafone.name?a.vodafone:(a.instapay||a.vodafone||{}));return String(v.name||"")}catch(e){return ""}})()
    },
    topupMin: APP.TOPUP.MIN, topupMax: APP.TOPUP.MAX
  };
}

/**
 * Deliveries the courier has not transferred yet AND that are past the grace window after delivery.
 * Before this, every delivered order counted as "متأخرة" the second it was delivered, and the wallet
 * wrote "متأخرة منذ ١ دقيقة" immediately (audit item 10). Under the grace window the order still shows
 * in the custody / collection-due numbers, so nothing is hidden.
 */
function lateSettlementsFor_(orders) {
  const now = Date.now(), graceMs = APP.SETTLEMENT_LATE_AFTER_MINUTES * 60e3;
  return (orders || [])
    .filter(o => String(o.Status) === "Delivered" && String(o.SettlementStatus) === "AwaitingProof")
    .filter(o => { const t = Date.parse(String(o.DeliveredAt || "")); return isFinite(t) && now - t >= graceMs; })
    .map(o => ({ orderID: o.OrderID, amount: round2_(Math.max(0, num_(o.TotalAmount))), deliveredAt: String(o.DeliveredAt || "") }));
}

/** Courier asks to add balance (mandatory prepaid): amount + transfer proof (image or transaction number). Reviewed manually by the owner. */
function courierSubmitTopup(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const amount = round2_(data.amount);
  const method = String(data.method || "");
  const txn = cleanTxnRef_(data.txnRef);
  if (!(amount >= APP.TOPUP.MIN && amount <= APP.TOPUP.MAX)) {
    throw new Error("المبلغ لازم يكون بين " + APP.TOPUP.MIN + " و " + APP.TOPUP.MAX + " ج.م.");
  }
  if (method !== "wallet") throw new Error("اختر وسيلة التحويل: محفظة.");
  if (!txn && !(data.image && data.image.data)) throw new Error("لازم ترفع صورة التحويل أو تكتب رقم العملية.");

  return withLock_(() => {
    requireColumns_(APP.SHEETS.TOPUPS, ["TopupID", "CourierID", "Amount", "Method", "ProofRef", "ProofFileID", "Status", "CreatedAt"]);
    const all = readTable_(APP.SHEETS.TOPUPS);
    const mine = all.filter(t => String(t.CourierID) === String(user.UserID) && t.Status === "Pending");
    if (mine.length >= APP.TOPUP.MAX_PENDING) throw new Error("عندك طلبات شحن قيد المراجعة. انتظر مراجعتها أولًا.");
    if (txn && all.some(t => String(t.ProofRef).toLowerCase() === txn.toLowerCase() && t.Status !== "Rejected")) {
      throw new Error("رقم العملية هذا مستخدم في طلب سابق.");
    }
    let fileID = "";
    if (data.image && data.image.data) fileID = saveProofImage_(data.image, "topup_" + user.UserID);
    const topupID = newID_("TOP");
    appendStrict_(APP.SHEETS.TOPUPS, {
      TopupID: topupID, CourierID: user.UserID, Amount: amount, Method: method,
      ProofRef: txn, ProofFileID: fileID, Status: "Pending", CreatedAt: authNow_(),
      ReviewedAt: "", CreditedAmount: "", LedgerID: "", ReviewNote: ""
    });
    let auto = false;
    try { auto = !!topupAutoMatch_(topupID).ok; } catch (e) { Logger.log("topup auto-match: " + e); }
    return {success: true, topupID: topupID, autoCredited: auto};
  });
}

function courierLeaderboard(data) {
  const user = authRequireSession_((data || {}).token, "courier");
  finalizeBonuses_();
  const kind = String((data || {}).kind || "daily");
  const orders = readTable_(APP.SHEETS.ORDERS).filter(o => bool_(o.IsDemo) === bool_(user.IsDemo));
  const users = usersById_();
  const today = cairoDay_(new Date().toISOString());
  const me = String(user.UserID);
  let counts, history;
  if (kind === "weekly" || kind === "monthly") {
    const r = contestRange_(kind, new Date().toISOString());
    counts = {};
    orders.forEach(o => courierCreditEvents_(o, true).forEach(e => {
      const d = cairoDay_(e.at);
      if (d && d >= r.start && d <= r.end) counts[e.id] = (counts[e.id] || 0) + 1;
    }));
  } else {
    counts = dayCounts_(orders, today, true);
  }
  const ranking = rankFromCounts_(counts, users);
  const top = ranking[0];
  const tie = ranking.length > 1 && ranking[0].delivered === ranking[1].delivered;
  const mine = ranking.find(r => String(r.courierID) === me);
  if (kind === "history") {
    history = readTable_(APP.SHEETS.BONUS).filter(r => String(r.CourierID) === me).map(r => ({
      day: String(r.Date).slice(0, 10), label: String(r.Date).slice(0, 10), delivered: num_(r.DeliveredOrders), amount: num_(r.BonusAmount), status: String(r.Status || "")
    }));
    try {
      const rg = {};
      readTable_(APP.SHEETS.REFERRALS).filter(r => String(r.ReferrerID) === me).forEach(r => {
        const d = String(r.CreatedAt || "").slice(0, 10); if (!d) return;
        const k = d + "|" + (String(r.Status) === "Paid" ? "P" : "A");
        const g = rg[k] || (rg[k] = {day: d, label: d, kind: "ref", delivered: 0, amount: 0, status: String(r.Status) === "Paid" ? "Approved" : "PendingApproval"});
        g.delivered += 1; g.amount += num_(r.Amount);
      });
      Object.keys(rg).forEach(k => history.push(rg[k]));
    } catch (e) {}
    history.sort((x, y) => x.day < y.day ? 1 : x.day > y.day ? -1 : 0).splice(120);
  }
  return {
    success: true,
    kind: kind,
    leaderboard: ranking.slice(0, 10).map(r => ({
      rank: r.rank, name: r.name, delivered: r.delivered,
      isMe: String(r.courierID) === me
    })),
    myDelivered: mine ? mine.delivered : 0,
    myRank: mine ? mine.rank : 0,
    total: ranking.length,
    history: history || [],
    threshold: APP.BONUS_MIN_ORDERS,
    bonusAmount: APP.DAILY_BONUS,
    tieForFirst: !!tie,
    leaderReached: !!(top && top.delivered >= APP.BONUS_MIN_ORDERS)
  };
}

/** Courier reports arrival at the pickup place. Coordinates are recorded for the admin to verify. */
const PICKUP_WAIT_COLUMNS_ = ["PickupArrivedAt", "PickupArrivedLat", "PickupArrivedLng", "PickupLeftAt"];
function pickupWaitColumnsState_() {
  adminGuard_();const sheet=getDB_().getSheetByName(APP.SHEETS.ORDERS);
  if(!sheet)throw new Error("شيت Orders غير موجود. لم يتم تغيير أي شيء.");
  const lastCol=sheet.getLastColumn(),headers=lastCol?sheet.getRange(1,1,1,lastCol).getValues()[0].map(String):[];
  if(!headers.includes("OrderID"))throw new Error("جدول Orders غير صالح. لم يتم تغيير أي شيء.");
  return {sheet:sheet,lastCol:lastCol,missing:PICKUP_WAIT_COLUMNS_.filter(c=>!headers.includes(c))};
}
// Courier response keys must not disclose the written pickup address. Internal grouping stays unchanged.
function courierPickupPublicKey224_(o){return "pickup-"+Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,pickupWaitKey_(o),Utilities.Charset.UTF_8)).replace(/=+$/,'');}
function courierRoutePublicStops224_(stops){return stops.map(s=>{const v=Object.assign({},s);if(v.type==='return')v.address='مكان إرجاع البضاعة على الخريطة';return v;});}
function pickupWaitKey_(o){return String(o.MerchantID)+"|"+normAddress_(o.PickupAddress)+"|"+String(o.PickupMapURL||"");}
function pickupWaitSelection_(waiting,orderID){
  const selected=orderID?waiting.find(o=>String(o.OrderID)===String(orderID)):waiting[0];
  if(!selected)throw new Error("أوردر الاستلام المحدد غير موجود.");
  const key=pickupWaitKey_(selected),keys=Array.from(new Set(waiting.map(pickupWaitKey_)));
  if(!orderID&&keys.length>1)throw new Error("حدد مكان الاستلام المطلوب. الرحلة فيها أكتر من تاجر.");
  return waiting.filter(o=>pickupWaitKey_(o)===key);
}
function pickupWaitPosition_(data,order,user){
  // DEMO ONLY (remove before launch): demo courier on a demo order skips the pickup GPS radius, same switch as the door check.
  if(DEMO.SKIP_DOOR_CHECK&&user&&bool_(user.IsDemo)&&order&&bool_(order.IsDemo)){const dp=coordsFromUrl_(order.PickupMapURL);if(dp)return {lat:dp.lat,lng:dp.lng};}
  const lat=Number(data.lat),lng=Number(data.lng),accuracy=Number(data.accuracy),pin=coordsFromUrl_(order.PickupMapURL);
  if(!pin||!pickupInEgypt_(lat,lng)||data.lat==null||data.lng==null||data.accuracy==null||!isFinite(lat)||!isFinite(lng)||!isFinite(accuracy)||accuracy<0||accuracy>APP.DOOR_MAX_ACCURACY_M||haversineKm_({lat:lat,lng:lng},pin)*1000>APP.DOOR_RADIUS_M)throw new Error("لازم تكون عند مكان الاستلام بموقع دقيق. قرّب من النقطة وشغّل GPS وحاول تاني.");
  return {lat:lat,lng:lng};
}

/**
 * «ابدأ الملاحة»: the owner of the order hears it at once and gets the tracking button. leg = "pickup" or "door".
 * A pickup stop can hold several orders of one owner: all are marked, one push is sent. Safe to repeat.
 */
function courierNavStarted(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier"), door = String(data.leg) === "door", col = door ? "NavDoorAt" : "NavPickupAt";
  return withLock_(() => {
    const all = readTable_(APP.SHEETS.ORDERS), o = all.find(x => String(x.OrderID) === String(data.orderID));
    if (!o || String(o.CourierID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (String(o.Status) !== (door ? "PickedUp" : "Assigned")) return {success: true, skipped: true};
    const group = (door ? [o] : all.filter(x => String(x.TripID) === String(o.TripID) && String(x.CourierID) === String(user.UserID) &&
      String(x.Status) === "Assigned" && pickupWaitKey_(x) === pickupWaitKey_(o))).filter(x => !x[col]);
    if (!group.length) return {success: true, already: true};
    ogEnsureOrderCols_(["NavPickupAt", "NavDoorAt"]);
    const now = authNow_(), ch = {};
    ch[col] = now;
    group.forEach(x => updateOrder_(x.OrderID, ch));
    if (!door && o.MerchantID) ogPushQueue_(() => sendPush_({eventId: "nav-" + o.OrderID + "-" + now, userID: String(o.MerchantID), orderRef: String(o.OrderID),
      orderId: String(o.OrderID), open: "order_details", stage: "general", occurredAt: Date.now(), title: "المندوب في الطريق ليك",
      body: (group.length > 1 ? group.length + " أوردرات" : "الأوردر " + o.OrderID) + ": تقدر تتبع المندوب دلوقتي."}));
    return {success: true, orderCount: group.length};
  });
}

function courierMarkArrivedCore_(data) {
  data=data||{};const user=authRequireSession_(data.token,"courier");
  return withLock_(()=>{
    const trip=readTable_(APP.SHEETS.TRIPS).find(t=>String(t.TripID)===String(data.tripID));
    if(!trip||String(trip.CourierID)!==String(user.UserID)||String(trip.Status)!=="Active")throw new Error("الرحلة غير نشطة أو غير موجودة.");
    const waiting=readTable_(APP.SHEETS.ORDERS).filter(o=>String(o.TripID)===String(trip.TripID)&&String(o.Status)==="Assigned"),chosen=pickupWaitSelection_(waiting,data.orderID),pos=pickupWaitPosition_(data,chosen[0],user);
    if(chosen.every(o=>o.PickupArrivedAt))throw new Error("تم تسجيل الوصول لمكان الاستلام ده من قبل.");
    const settlementChoice=pickupSettlementContext_(user,trip,chosen);requireColumns_(APP.SHEETS.ORDERS,PICKUP_WAIT_COLUMNS_);const now=authNow_();
    chosen.filter(o=>!o.PickupArrivedAt).forEach(o=>sn225OrderTransition_(o,{PickupArrivedAt:now,PickupArrivedLat:pos.lat,PickupArrivedLng:pos.lng,PickupLeftAt:""}));
    if(!trip.ArrivedAt)updateRowWhere_(APP.SHEETS.TRIPS,t=>String(t.TripID)===String(trip.TripID),{ArrivedAt:now,ArrivedLat:pos.lat,ArrivedLng:pos.lng});
    return {success:true,arrivedAt:now,serverNow:now,settlementChoice:settlementChoice};
  });
}
function courierLeavePickup(data) {
  data=data||{};const user=authRequireSession_(data.token,"courier");
  return withLock_(()=>{
    const trip=readTable_(APP.SHEETS.TRIPS).find(t=>String(t.TripID)===String(data.tripID));
    if(!trip||String(trip.CourierID)!==String(user.UserID)||String(trip.Status)!=="Active")throw new Error("الرحلة غير نشطة أو غير موجودة.");
    const waiting=readTable_(APP.SHEETS.ORDERS).filter(o=>String(o.TripID)===String(trip.TripID)&&String(o.Status)==="Assigned"),chosen=pickupWaitSelection_(waiting,data.orderID);
    pickupWaitPosition_(data,chosen[0],user);
    const singleStop=new Set(waiting.map(pickupWaitKey_)).size===1&&!trip.RoutePlan&&waiting.every(o=>!o.PickupArrivedAt);
    chosen.forEach(o=>{
      const at=o.PickupArrivedAt||(singleStop?trip.ArrivedAt:"");
      const ms=at?Date.now()-Date.parse(at):NaN;
      if(!isFinite(ms)||ms<APP.WAIT.LEAVE_MINUTES*60000)throw new Error("سجّل وصولك وانتظر "+APP.WAIT.LEAVE_MINUTES+" دقايق في مكان الاستلام المحدد أولًا.");
      if(o.SettlementProofRef||o.SettlementProofFileID)throw new Error("فيه تحويل مقدم للأوردر ده. تواصل مع الإدارة بدل إرجاعه للمتاح.");
    });
    requireColumns_(APP.SHEETS.ORDERS,PICKUP_WAIT_COLUMNS_);requireColumns_(APP.SHEETS.FINES,["FineID","UserID","Amount"]);
    // Every preflight above completes before any fine, release or order mutation.
    // Approved Nov 28: of the 20 EGP pickup-wait fine, 15 goes to the courier who waited and 5 stays with the platform. Once per trip stop.
    pickupWaitFine_(user.UserID,chosen[0]);
    chosen.forEach(o=>unassignOrder_(o,"pickup-wait-timeout"));
    if(chosen.length===waiting.length)updateRowWhere_(APP.SHEETS.TRIPS,t=>String(t.TripID)===String(trip.TripID),{LeftAt:authNow_()});
    refreshTripStatus_(trip.TripID);return {success:true,released:chosen.length,fines:1};
  });
}
function courierTripRoute(data) {
  data=data||{};const user=authRequireSession_(data.token,"courier");DEMO_ROUTE_ON_=!!(DEMO.SKIP_DOOR_CHECK&&bool_(user.IsDemo));const trip=readTable_(APP.SHEETS.TRIPS).find(t=>String(t.TripID)===String(data.tripID));
  if(!trip||String(trip.CourierID)!==String(user.UserID)||String(trip.Status)!=="Active")throw new Error("الرحلة غير نشطة.");
  const orders=readTable_(APP.SHEETS.ORDERS).filter(o=>dispatchOrderTripID_(o)===String(trip.TripID)&&dispatchPhysical_(o)),nodes=dispatchCommittedStops_(orders,trip);let here=dispatchFreshLocation_(user.UserID);
  // the phone's own position (the blue dot) wins when the saved one is missing or far from it
  const phone_=data.lat!=null&&data.lng!=null&&!(Number(data.lat)===0&&Number(data.lng)===0)?dispatchPoint_(data.lat,data.lng):null;if(phone_&&(!here||haversineKm_(here,phone_)>0.3))here=phone_;
  const from_=here||dispatchFreshLocation_(user.UserID,1e9);
  if(from_&&nodes.stops&&nodes.stops.length>1&&!nodes.missing){try{
    const ck_="RTORD2_"+String(trip.TripID),cc_=CacheService.getScriptCache();let sv_=null;try{sv_=JSON.parse(cc_.get(ck_)||"null");}catch(e){}
    nodes.stops=dispatchRouteOrder_(from_,nodes.stops,sv_);
    const ks_=nodes.stops.map(x=>String(x.key));if(JSON.stringify(ks_)!==JSON.stringify(sv_))try{cc_.put(ck_,JSON.stringify(ks_),21600);}catch(e){}
  }catch(e){}}
  const done={},completedPickups226=[],pendingPickupKeys226=new Set(nodes.stops.filter(s=>s.type==='pickup').map(s=>s.key));readTable_(APP.SHEETS.ORDERS).filter(o=>String(o.CourierID)===String(user.UserID)&&String(o.TripID)===String(trip.TripID)&&o.PickedUpAt&&['PickedUp','Delivered','Returned'].includes(String(o.Status))).forEach(o=>{const p=dispatchPickup_(o);if(!p)return;const k=dispatchNodeKey_('pickup',o,p);if(pendingPickupKeys226.has(k))return;if(!done[k]){done[k]={key:k,type:'pickup',lat:p.lat,lng:p.lng,address:String(o.PickupAddress||''),done226:true,orderIDs:[]};completedPickups226.push(done[k]);}done[k].orderIDs.push(String(o.OrderID));});
  // Finished deliveries and returned parcels stay in the list as done, so "x of y stops" only goes up and y does not shrink.
  const completedStops226=[],doneS_={},openS_=new Set(nodes.stops.map(s=>s.key));readTable_(APP.SHEETS.ORDERS).filter(o=>((String(o.CourierID)===String(user.UserID)&&String(o.TripID)===String(trip.TripID))||(returnTransferCurrent_(o,user.UserID)&&dispatchOrderTripID_(o)===String(trip.TripID)))&&['Delivered','Returned'].includes(String(o.Status))).forEach(o=>{
    const mine_=String(o.CourierID)===String(user.UserID)&&String(o.TripID)===String(trip.TripID);
    const add_=(type,p,address)=>{if(!p)return;const k=dispatchNodeKey_(type,o,p);if(openS_.has(k))return;if(!doneS_[k]){doneS_[k]={key:k,type:type,lat:p.lat,lng:p.lng,address:String(address||''),done226:true,orderIDs:[]};completedStops226.push(doneS_[k]);}doneS_[k].orderIDs.push(String(o.OrderID));};
    if(mine_)add_('delivery',dispatchPoint_(o.DeliveryLat,o.DeliveryLng),o.DeliveryAddress);
    if(returnTransferCurrent_(o,user.UserID)&&o.ReturnHandedOverAt)add_('return',dispatchPickup_(o),o.PickupAddress);
  });
  const missingOrders226=orders.filter(o=>{const st=String(o.Status);return ['New','Assigned','PickedUp'].includes(st)&&(!dispatchPoint_(o.DeliveryLat,o.DeliveryLng)||((st==='New'||st==='Assigned')&&!dispatchPickup_(o)));}).map(o=>String(o.OrderID));
  const result={success:true,startAt:String(trip.AcceptedAt||trip.CreatedAt||""),doneAt:(nodes.stops.length?"":String(trip.CompletedAt||orders.reduce((m,o)=>{const t=String(o.DeliveredAt||o.ReturnedAt||o.EvDeliveredAt||"");return t>m?t:m;},""))),demoSkip:!!DEMO_ROUTE_ON_,stops:courierRoutePublicStops224_(nodes.stops),completedPickups226:completedPickups226,completedStops226:completedStops226,missingOrders226:missingOrders226,enabled:false,total:nodes.stops.length,line:[],minutes:null,legs:[],note:""};
  try { const trr = CacheService.getScriptCache().get("TRLT_" + String(trip.TripID)); if (trr) { const a = JSON.parse(trr); if (a && a.length) result.trail = a.map(x => [Number(x.lat), Number(x.lng)]); } } catch (e) {}
  if(nodes.missing){result.note="فيه "+nodes.missing+" أوردر بدون موقع صحيح. الطريق الكامل مش متاح.";return result;}
  if(!here){try{let lp=null;try{lp=courierLastLocation_(user.UserID);}catch(e){}try{const r0=CacheService.getScriptCache().get("CL_"+String(user.UserID));if(r0){const q0=JSON.parse(r0);if(!lp||String(q0.at)>String(lp.at))lp=q0;}}catch(e){}if(!lp&&bool_(user.IsDemo))lp={lat:30.0444,lng:31.2357};if(lp&&isFinite(Number(lp.lat))&&isFinite(Number(lp.lng)))result.lastKnown={lat:Number(lp.lat),lng:Number(lp.lng),at:lp.at||"",stale:true};}catch(e){}try{const sp=nodes.stops.map(x=>({lat:x.lat,lng:x.lng})),org=result.lastKnown?{lat:result.lastKnown.lat,lng:result.lastKnown.lng}:null,pts=org?[org].concat(sp):sp;if(pts.length>1){let pl=null;try{pl=dispatchRoadCached_(pts);}catch(e){}let ln=pl&&pl.line&&pl.line.length>1?pl.line:null;if(!ln){try{const tr0=trackRouteCached_(trip.TripID,pts[0],pts[pts.length-1],false);if(tr0&&tr0.line&&tr0.line.length>1){ln=tr0.line;}}catch(e){}}if(ln){result.line=ln;result.lineApprox=true;}}}catch(e){}result.note="موقع المندوب الحالي غير محدّث. شغّل الموقع وحدّث الخريطة.";return result;}result.here=here;
  const r=dispatchRoadPlan_(here,nodes.stops,dispatchRoadCached_);
  if(!r){try{const sp1=nodes.stops.map(x=>({lat:x.lat,lng:x.lng})),pts1=[here].concat(sp1),tr1=trackRouteCached_(trip.TripID,here,pts1[pts1.length-1],false);if(tr1&&tr1.line&&tr1.line.length>1){result.line=tr1.line;result.lineApprox=true;if(typeof tr1.minutes==='number')result.minutes=tr1.minutes;}}catch(e){}result.note="تعذر التحقق من الطريق الآن. المحطات ظاهرة من غير ادعاء وقت مؤكد.";return result;}
  Object.assign(result,{enabled:true,line:r.line,minutes:Math.ceil(r.seconds/60),legs:r.legs});
  if(!result.line||result.line.length<2){try{const sp2=nodes.stops.map(x=>({lat:x.lat,lng:x.lng})),tr2=trackRouteCached_(trip.TripID,here,sp2[sp2.length-1],false);if(tr2&&tr2.line&&tr2.line.length>1){result.line=tr2.line;result.lineApprox=true;}}catch(e){}}
  return result;
}

// Shows the courier his current district name ("فيصل، الجيزة") on the available-trips tab. Read-only, uses Apps Script's built-in Maps service.
// Rounded coordinates are cached for 6 hours so a courier staying in one place costs one lookup. Any failure returns an empty name.
function courierAreaName(data) {
  authRequireSession_((data || {}).token, "courier");
  const la = Number((data || {}).lat), ln = Number((data || {}).lng);
  if (!isFinite(la) || !isFinite(ln) || !pickupInEgypt_(la, ln)) return {success: true, name: ""};
  const key = "CAREB_" + la.toFixed(4) + "_" + ln.toFixed(4), cache = CacheService.getScriptCache();
  try { const hit = cache.get(key); if (hit !== null) { const h = JSON.parse(hit); return {success: true, name: h.n || "", detail: h.d || ""}; } } catch (e) {}
  let name = "", detail = "";
  try {
    const res = Maps.newGeocoder().setLanguage("ar").setRegion("eg").reverseGeocode(la, ln);
    if (res && res.status === "OK" && res.results && res.results.length) {
      const pick = function (types) {
        for (let i = 0; i < res.results.length; i++) {
          const c = (res.results[i].address_components || []).find(function (a) { return (a.types || []).some(function (t) { return types.indexOf(t) >= 0; }); });
          if (c && c.long_name) return String(c.long_name);
        }
        return "";
      };
      const district = pick(["sublocality_level_1", "sublocality", "neighborhood", "locality"]);
      const gov = pick(["administrative_area_level_1"]).replace(/^\s*محافظة\s+/, "").replace(/\s+Governorate$/i, "");
      name = [district, gov].filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join("، ");
      const route = pick(["route"]), num = pick(["street_number"]);
      detail = [((num ? num + " " : "") + route).trim(), district, gov].filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join("، ");
      // Prefer Google's own street-level line (e.g. "6 شارع أسوان، فيصل، الطوابق"): plus codes and the country name are dropped.
      try {
        for (let i = 0; i < res.results.length; i++) {
          const r0 = res.results[i], ty = r0.types || [];
          if (!(ty.indexOf("street_address") >= 0 || ty.indexOf("premise") >= 0 || ty.indexOf("subpremise") >= 0 || ty.indexOf("route") >= 0)) continue;
          let fa = String(r0.formatted_address || "").replace(/^[A-Z0-9]{4}\+[A-Z0-9]{2,}[^،,]*[،,]\s*/, "").replace(/[،,]\s*(مصر|Egypt)\s*$/i, "").replace(/\s*[،,]\s*\d{4,6}\s*(?=[،,]|$)/g, "").trim();
          if (fa && fa.length <= 110) { detail = fa; break; }
        }
      } catch (e2) {}
    }
  } catch (e) { name = ""; detail = ""; }
  try { cache.put(key, JSON.stringify({n: name, d: detail}), 21600); } catch (e) {}
  return {success: true, name: name, detail: detail};
}

function courierPingLocation(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const lat = Number(data.lat), lng = Number(data.lng);
  if (!(lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) || (lat === 0 && lng === 0)) {
    throw new Error("إحداثيات غير صحيحة.");
  }
  // One position for every trip the courier is running, in one call. The app used to send the same
  // coordinates once per trip, and a trip that had just ended made the call fail forever.
  const asked = (Array.isArray(data.tripIDs) ? data.tripIDs : (data.tripID ? [data.tripID] : []))
    .map(x => String(x || "")).filter(x => !!x);
  if (!asked.length) throw new Error("مفيش رحلة محددة.");
  const mine = readTable_(APP.SHEETS.TRIPS)
    .filter(t => String(t.CourierID) === String(user.UserID) && String(t.Status) === "Active" && asked.indexOf(String(t.TripID)) >= 0);
  const cc = CacheService.getScriptCache(), now = authNow_(), pinged = [];
  mine.forEach(trip => {
    cc.put(locationKey_(trip.TripID), JSON.stringify({lat: lat, lng: lng, at: now}), APP.LOCATION_TTL_SECONDS);
    try {
      const tk = "TRLT_" + String(trip.TripID);
      let tr = [];
      try { tr = JSON.parse(cc.get(tk) || "[]") || []; } catch (e) { tr = []; }
      tr.push({lat: lat, lng: lng, at: now});
      if (tr.length > 80) tr = tr.slice(-80);
      cc.put(tk, JSON.stringify(tr), 21600);
    } catch (e) {}
    pinged.push(String(trip.TripID));
  });
  // The call-leg snapshot is per trip and refreshes every 45s: one orders read covers every trip that needs it.
  const needCall = mine.filter(t => !cc.get("CALLCHK_" + String(t.TripID)));
  if (needCall.length) {
    try {
      const orders = readTable_(APP.SHEETS.ORDERS);
      needCall.forEach(trip => {
        cc.put("CALLCHK_" + String(trip.TripID), "1", 45);
        orders.forEach(o => {
          if (String(o.TripID) !== String(trip.TripID) || (String(o.Status) !== "Assigned" && String(o.Status) !== "PickedUp")) return;
          const k = callLegKey_(o);
          if (!cc.get(k)) cc.put(k, JSON.stringify({lat: lat, lng: lng}), 21600);
        });
      });
    } catch (e) {}
  }
  return {success: true, pinged: pinged, active: mine.length, asked: asked.length};
}
function adminListPendingCouriers() {
  adminGuard_();
  const list = readTable_(APP.SHEETS.USERS)
    .filter(u => u.Role === "courier" && u.AccountStatus === "PendingApproval")
    .map(u => ({name: u.Name, phone: String(u.Phone), email: u.Email, nationalID: String(u.NationalID || ""), photoFileID: u.PhotoURL, idFrontFileID: u.IDFrontURL, idBackFileID: u.IDBackURL, videoFileID: u.SelfieVideoURL || ""}));
  Logger.log(JSON.stringify(list, null, 2));
  return list;
}

/** 2. Approve a courier by phone. Edit the number inside the call below, then Run. */
function adminApproveCourier(phone) {
  adminGuard_();
  phone = String(phone || "").trim();
  const user = authFindUser_(phone);
  if (!user || user.Role !== "courier") throw new Error("لا يوجد مندوب بهذا الرقم.");
  authApproveCourierInternal_(user.UserID);
  Logger.log("تمت الموافقة على المندوب: " + user.Name + " - " + phone);
  return true;
}

/** Shortcut so you can run it without arguments: put the courier's phone here and press Run. */
function adminApproveCourierRun() {
  adminApproveCourier("01XXXXXXXXX");
}

/** 3. Save the platform accounts that couriers send top-ups to (shown to couriers in the app). */
function adminSetPaymentDetails(instapay, wallet) {
  adminGuard_();
  const props = PropertiesService.getScriptProperties();
  if (instapay !== undefined && instapay !== null) props.setProperty("PLATFORM_INSTAPAY", String(instapay).trim());
  if (wallet !== undefined && wallet !== null) props.setProperty("PLATFORM_WALLET", String(wallet).trim());
  Logger.log("InstaPay: " + (props.getProperty("PLATFORM_INSTAPAY") || "-") + " | محفظة: " + (props.getProperty("PLATFORM_WALLET") || "-"));
  return true;
}

function adminSetPaymentDetailsRun() {
  adminSetPaymentDetails("اكتب هنا عنوان InstaPay", "اكتب هنا رقم المحفظة");
}

/** 4. List top-up requests waiting for review. */
function adminListPendingTopups() {
  adminGuard_();
  const users = usersById_();
  const list = readTable_(APP.SHEETS.TOPUPS)
    .filter(t => t.Status === "Pending")
    .map(t => ({
      topupID: t.TopupID, courier: users[String(t.CourierID)] ? users[String(t.CourierID)].Name : t.CourierID,
      amount: t.Amount, method: t.Method, txnRef: t.ProofRef, hasImage: !!t.ProofFileID, createdAt: t.CreatedAt
    }));
  Logger.log(JSON.stringify(list, null, 2));
  return list;
}

/** 5. Get the Drive link of a top-up proof image so you can open and check it. */
function adminTopupProofUrl(topupID) {
  adminGuard_();
  const t = readTable_(APP.SHEETS.TOPUPS).find(x => String(x.TopupID) === String(topupID));
  if (!t) throw new Error("طلب الشحن غير موجود.");
  if (!t.ProofFileID) throw new Error("هذا الطلب بدون صورة، الإثبات رقم العملية: " + t.ProofRef);
  const url = DriveApp.getFileById(String(t.ProofFileID)).getUrl();
  Logger.log(url);
  return url;
}

/**
 * 6. Credit a courier's balance for one top-up request, after you checked the transfer arrived.
 * verifiedAmount is optional: leave empty to credit exactly the requested amount.
 * The request can be credited once only; the ledger row references the TopupID.
 */
function adminCreditTopup(topupID, verifiedAmount) {
  adminGuard_();
  return withLock_(() => {
    const t = readTable_(APP.SHEETS.TOPUPS).find(x => String(x.TopupID) === String(topupID));
    if (!t) throw new Error("طلب الشحن غير موجود.");
    if (t.Status !== "Pending") throw new Error("الطلب ليس قيد المراجعة. حالته: " + t.Status);
    const amount = verifiedAmount === undefined || verifiedAmount === null || verifiedAmount === ""
      ? round2_(t.Amount) : round2_(verifiedAmount);
    if (!(amount > 0 && amount <= APP.TOPUP.MAX)) throw new Error("المبلغ غير صحيح.");
    const ledgerID = balanceMove_(t.CourierID, "TOPUP", amount, "", "", String(t.TopupID));
    updateRowWhere_(APP.SHEETS.TOPUPS, x => String(x.TopupID) === String(topupID), {
      Status: "Credited", ReviewedAt: authNow_(), CreditedAmount: amount, LedgerID: ledgerID
    });
    Logger.log("تم شحن " + amount + " ج.م للمندوب " + t.CourierID + " | " + topupID + " | " + ledgerID);
    return {topupID: topupID, amount: amount, ledgerID: ledgerID};
  });
}

/** 7. Reject a top-up request with a note (shown to the courier). */
function adminRejectTopup(topupID, note) {
  adminGuard_();
  return withLock_(() => {
    const t = readTable_(APP.SHEETS.TOPUPS).find(x => String(x.TopupID) === String(topupID));
    if (!t) throw new Error("طلب الشحن غير موجود.");
    if (t.Status !== "Pending") throw new Error("الطلب ليس قيد المراجعة. حالته: " + t.Status);
    updateRowWhere_(APP.SHEETS.TOPUPS, x => String(x.TopupID) === String(topupID), {
      Status: "Rejected", ReviewedAt: authNow_(), ReviewNote: cleanText_(note, 200)
    });
    return true;
  });
}

/** 8. Approve the daily competition bonus rows of one day (date like 2026-11-22). Pay the winner yourself, then run this to record it. */
function adminApproveBonus(date) {
  adminGuard_();
  return withLock_(() => {
    const rows = readTable_(APP.SHEETS.BONUS).filter(b => String(b.Date).slice(0, 10) === String(date) && b.Status === "PendingApproval");
    if (!rows.length) throw new Error("لا توجد مكافأة قيد الاعتماد لهذا اليوم.");
    rows.forEach(r => bonusCreditToBalance_(r.CourierID, date, r.BonusAmount));
    rows.forEach(r => updateRowWhere_(APP.SHEETS.BONUS,
      b => String(b.Date).slice(0, 10) === String(date) && String(b.CourierID) === String(r.CourierID),
      {Status: "Approved", ApprovedAt: authNow_()}));
    Logger.log("تم اعتماد مكافأة " + date);
    return rows.length;
  });
}

/** 9. Merchants with average rating below 3.5 after at least 10 ratings (rule 146 alert). Nothing is suspended automatically. */
function adminFlaggedMerchants() {
  adminGuard_();
  const ratings = readTable_(APP.SHEETS.RATINGS);
  const flagged = readTable_(APP.SHEETS.USERS)
    .filter(u => u.Role === "merchant" || u.Role === "personal")
    .map(u => ({name: u.StoreName || u.Name, phone: String(u.Phone), info: ratingInfo_(ratings, u.UserID)}))
    .filter(x => x.info.count >= 10 && x.info.avg < 3.5);
  Logger.log(JSON.stringify(flagged, null, 2));
  return flagged;
}

// ---- Run buttons: the editor's Run button cannot pass values, so edit the value inside the function you want, then press Run ----

function adminTopupProofUrlRun() {
  adminTopupProofUrl("TOP-XXXXXXXX");
}

function adminCreditTopupRun() {
  adminCreditTopup("TOP-XXXXXXXX");
}

function adminRejectTopupRun() {
  adminRejectTopup("TOP-XXXXXXXX", "اكتب سبب الرفض هنا");
}

function adminApproveBonusRun() {
  adminApproveBonus("2026-01-01");
}

// ---- Fines (waiting at pickup / cancelling after acceptance) ----

/** 10. List fines. Status Active = recorded and standing. */
function adminListFines() {
  adminGuard_();
  const users = usersById_();
  const list = readTable_(APP.SHEETS.FINES).map(f => ({
    fineID: f.FineID, merchant: users[String(f.UserID)] ? (users[String(f.UserID)].StoreName || users[String(f.UserID)].Name) : f.UserID,
    phone: users[String(f.UserID)] ? String(users[String(f.UserID)].Phone) : "",
    type: f.Type, amount: f.Amount, status: f.Status, orderID: f.OrderID, tripID: f.TripID, createdAt: f.CreatedAt
  }));
  Logger.log(JSON.stringify(list, null, 2));
  return list;
}

/** 11. Reverse a fine after review (it stays in the sheet with Status Reversed and your note). */
function adminReverseFine(fineID, note) {
  adminGuard_();
  return withLock_(() => {
    const f = readTable_(APP.SHEETS.FINES).find(x => String(x.FineID) === String(fineID));
    if (!f) throw new Error("الغرامة غير موجودة.");
    if (f.Status !== "Active" && f.Status !== "Paid") throw new Error("الغرامة ليست سارية. حالتها: " + f.Status);
    let refunded = 0;
    if (String(f.Status) === "Paid") {
      const amt = round2_(num_(f.Amount));
      if (amt > 0) {
        balanceMove_(f.UserID, "FINE_REFUND", amt, f.OrderID || "", f.TripID || "", "FINE_REFUND:" + String(f.FineID));
        refunded = amt;
      }
    }
    updateRowWhere_(APP.SHEETS.FINES, x => String(x.FineID) === String(fineID),
      {Status: "Reversed", ReviewedAt: authNow_(), ReviewNote: cleanText_(note, 200) + (refunded ? " · رد " + refunded + " ج للرصيد" : "")});
    return true;
  });
}

function adminReverseFineRun() {
  adminReverseFine("FIN-XXXXXXXX", "اكتب سبب الإلغاء هنا");
}

// ---- Complaints: the admin decides, nothing is charged automatically ----

/** 12. List open complaints. */
function adminListComplaints() {
  adminGuard_();
  const users = usersById_();
  const list = readTable_(APP.SHEETS.COMPLAINTS).filter(c => c.Status !== "Closed").map(c => ({
    complaintID: c.ComplaintID, merchant: users[String(c.UserID)] ? (users[String(c.UserID)].StoreName || users[String(c.UserID)].Name) : c.UserID,
    category: c.Category, reason: c.Reason, orderID: c.OrderID, description: c.Description,
    status: c.Status, decision: c.Decision || "", createdAt: c.CreatedAt
  }));
  Logger.log(JSON.stringify(list, null, 2));
  return list;
}

/**
 * 13. Record your decision after investigating both sides.
 * decision: "CourierAtFault" (the courier bears the cost), "MerchantAtFault", or "Other" (anything else you decide).
 * costAmount: the cost decided (0 if none). replyText is shown to the merchant.
 * This only records the decision. To take the money from the courier's balance run adminChargeCourierForComplaint after.
 */
function adminResolveComplaint(complaintID, decision, replyText, costAmount) {
  adminGuard_();
  if (!["CourierAtFault", "MerchantAtFault", "Other"].includes(decision)) {
    throw new Error("القرار لازم يكون CourierAtFault أو MerchantAtFault أو Other.");
  }
  return withLock_(() => {
    const c = readTable_(APP.SHEETS.COMPLAINTS).find(x => String(x.ComplaintID) === String(complaintID));
    if (!c) throw new Error("الشكوى غير موجودة.");
    updateRowWhere_(APP.SHEETS.COMPLAINTS, x => String(x.ComplaintID) === String(complaintID), {
      Status: "Closed", AdminReply: cleanText_(replyText, 500), Decision: decision,
      DecisionNote: cleanText_(replyText, 500), CostAmount: round2_(costAmount),
      DecidedAt: authNow_(), UpdatedAt: authNow_()
    });
    return true;
  });
}

function adminResolveComplaintRun() {
  adminResolveComplaint("CMP-XXXXXXXX", "CourierAtFault", "اكتب رد الإدارة هنا", 0);
}

/** 14. After a CourierAtFault decision with a cost, take that cost from the courier's balance (once). courierPhone identifies the courier. */
function adminChargeCourierForComplaint(complaintID, courierPhone) {
  adminGuard_();
  return withLock_(() => {
    const c = readTable_(APP.SHEETS.COMPLAINTS).find(x => String(x.ComplaintID) === String(complaintID));
    if (!c) throw new Error("الشكوى غير موجودة.");
    if (c.Decision !== "CourierAtFault") throw new Error("القرار المسجل ليس تحميل المندوب.");
    if (c.ChargeLedgerID) throw new Error("تم الخصم من قبل.");
    const amount = round2_(c.CostAmount);
    if (!(amount > 0)) throw new Error("لا يوجد مبلغ مسجل في القرار.");
    const courier = authFindUser_(String(courierPhone || "").trim());
    if (!courier || courier.Role !== "courier") throw new Error("لا يوجد مندوب بهذا الرقم.");
    const ledgerID = balanceMove_(courier.UserID, "CHARGE", amount, c.OrderID || "", "", String(c.ComplaintID));
    updateRowWhere_(APP.SHEETS.COMPLAINTS, x => String(x.ComplaintID) === String(complaintID), {ChargeLedgerID: ledgerID});
    Logger.log("تم خصم " + amount + " ج.م من " + courier.Name);
    return ledgerID;
  });
}

function adminChargeCourierForComplaintRun() {
  adminChargeCourierForComplaint("CMP-XXXXXXXX", "01XXXXXXXXX");
}

/** 15. Courier arrival records (time and coordinates) to verify arrival claims on the road. */
function adminListArrivals() {
  adminGuard_();
  const users = usersById_();
  const list = readTable_(APP.SHEETS.TRIPS).filter(t => t.ArrivedAt).map(t => ({
    trip: t.TripName, courier: users[String(t.CourierID)] ? users[String(t.CourierID)].Name : t.CourierID,
    arrivedAt: t.ArrivedAt, lat: t.ArrivedLat, lng: t.ArrivedLng, leftAt: t.LeftAt || ""
  }));
  Logger.log(JSON.stringify(list, null, 2));
  return list;
}

// ---- Scheduled orders planning ----

/**
 * 16. Counts of scheduled orders (not yet delivered or cancelled) per day, with the hours.
 * Also see the Orders sheet: columns ScheduledDate and ScheduledTime (filter or sort them there).
 */
function adminScheduledCounts() {
  adminGuard_();
  const today = cairoDay_(new Date().toISOString());
  const perDay = {};
  readTable_(APP.SHEETS.ORDERS).forEach(o => {
    if (!o.ScheduledFor || ["Cancelled", "Delivered", "Returned"].includes(String(o.Status))) return;
    const day = String(schedParts_(o).date || cairoDay_(o.ScheduledFor));
    if (day < today) return;
    const e = perDay[day] = perDay[day] || {date: day, count: 0, byHour: {}};
    e.count++;
    const h = String(schedParts_(o).time || "");
    e.byHour[h] = (e.byHour[h] || 0) + 1;
  });
  const list = Object.keys(perDay).sort().map(k => perDay[k]);
  Logger.log(list.length ? JSON.stringify(list, null, 2) : "لا توجد أوردرات محجوزة قادمة.");
  return list;
}

// ---- Delivery code ----

/**
 * 17. If a courier is locked out of the delivery code (5 wrong tries) or the customer cannot give it,
 * after you verify with both sides run this: it clears the attempts and, if newCode is given, issues a new code.
 */
function adminResetDeliveryCode(orderID, newCode) {
  adminGuard_();
  return withLock_(() => {
    const o = getOrder_(orderID);
    if (!o) throw new Error("الأوردر غير موجود.");
    const patch = {CodeAttempts: 0};
    if (newCode) {
      if (!/^\d{4}$/.test(String(newCode))) throw new Error("الكود لازم يكون 4 أرقام.");
      patch.DeliveryCode = String(newCode);
    }
    updateOrder_(o.OrderID, patch);
    return true;
  });
}

function adminResetDeliveryCodeRun() {
  adminResetDeliveryCode("ORD-XXXXXXXX", "");
}

// ---- Referrals ----

/** 18. Unpaid referral earnings per referrer. Pay them yourself, then run adminPayReferralsRun. */
function adminReferralSummary() {
  adminGuard_();
  const users = usersById_();
  const per = {};
  readTable_(APP.SHEETS.REFERRALS).filter(r => r.Status === "Accrued").forEach(r => {
    const e = per[r.ReferrerID] = per[r.ReferrerID] || {amount: 0, orders: 0};
    e.amount += num_(r.Amount); e.orders++;
  });
  const list = Object.keys(per).map(id => ({
    referrer: users[id] ? users[id].Name : id, phone: users[id] ? String(users[id].Phone) : "",
    code: users[id] ? users[id].ReferralCode : "", unpaid: round2_(per[id].amount), orders: per[id].orders
  }));
  Logger.log(list.length ? JSON.stringify(list, null, 2) : "لا توجد مستحقات إحالة غير مدفوعة.");
  return list;
}

/** 19. After paying the referrer, mark all their accrued earnings as Paid (payoutRef = your transfer number). */
function adminPayReferrals(referrerPhone, payoutRef) {
  adminGuard_();
  return withLock_(() => {
    const u = authFindUser_(String(referrerPhone || "").trim());
    if (!u) throw new Error("لا يوجد مستخدم بهذا الرقم.");
    const ref = cleanText_(payoutRef, 100);
    if (!ref) throw new Error("اكتب رقم عملية الدفع.");
    let total = 0, count = 0;
    readTable_(APP.SHEETS.REFERRALS).filter(r => String(r.ReferrerID) === String(u.UserID) && r.Status === "Accrued").forEach(r => {
      updateRowWhere_(APP.SHEETS.REFERRALS, x => String(x.ReferralID) === String(r.ReferralID),
        {Status: "Paid", PaidAt: authNow_(), PayoutRef: ref});
      total += num_(r.Amount); count++;
    });
    Logger.log("تم تسجيل دفع " + round2_(total) + " ج.م عن " + count + " أوردر لـ " + u.Name);
    return round2_(total);
  });
}

function adminPayReferralsRun() {
  adminPayReferrals("01XXXXXXXXX", "رقم العملية");
}

// ---- Admin web panel (role "admin", opened with ?page=admin) ----

/** Makes an existing account an admin. Only possible from the editor; registration never creates admins. */
function adminPromoteToAdmin(phone) {
  adminGuard_();
  const u = authFindUser_(String(phone || "").trim());
  if (!u) throw new Error("لا يوجد حساب بهذا الرقم. سجّل حساب أولًا.");
  if (u.Role === "courier") throw new Error("لا يمكن تحويل حساب مندوب لأدمن.");
  authUpdateUser_(u.UserID, {Role: "admin", UpdatedAt: authNow_()});
  Logger.log("تم تحويل الحساب إلى أدمن: " + u.Name);
  return true;
}

function adminPromoteToAdminRun() {
  adminPromoteToAdmin("01XXXXXXXXX");
}

/** Active orders for the admin panel. needsIntervention = a courier is assigned but nobody sent the tracking link. */
function adminPanelGetReferrals(data) {
  authRequireSession_((data || {}).token, "admin");
  const users = readTable_(APP.SHEETS.USERS);
  const byId = {};
  users.forEach(u => { byId[String(u.UserID)] = u; });
  const earn = {};
  readTable_(APP.SHEETS.REFERRALS).forEach(r => {
    const e = earn[String(r.ReferrerID)] = earn[String(r.ReferrerID)] || {accrued: 0, paid: 0, orders: 0};
    if (r.Status === "Paid") e.paid += num_(r.Amount); else e.accrued += num_(r.Amount);
    e.orders++;
  });
  const rows = users.filter(u => String(u.ReferredBy || "") && byId[String(u.ReferredBy)] && !bool_(u.IsDemo)).map(u => {
    const ref = byId[String(u.ReferredBy)];
    return {referred: u.StoreName || u.Name || "", role: String(u.Role || ""), at: String(u.CreatedAt || ""),
      referrer: ref.StoreName || ref.Name || "", code: String(ref.ReferralCode || ""), referrerID: String(ref.UserID)};
  }).sort((a, b) => String(b.at).localeCompare(String(a.at)));
  const totals = {};
  rows.forEach(r => { totals[r.referrerID] = (totals[r.referrerID] || 0) + 1; });
  const owners = Object.keys(totals).map(id => {
    const ref = byId[id], e = earn[id] || {accrued: 0, paid: 0, orders: 0};
    return {name: ref.StoreName || ref.Name || "", code: String(ref.ReferralCode || ""), referred: totals[id],
      accrued: round2_(e.accrued), paid: round2_(e.paid), orders: e.orders};
  }).sort((a, b) => b.referred - a.referred);
  return {success: true, owners: owners, rows: rows.slice(0, 200).map(r => ({referred: r.referred, role: r.role, at: r.at, referrer: r.referrer, code: r.code})), total: rows.length};
}

function adminPanelGetOrders(data) {
  const user = authRequireSession_((data || {}).token, "admin");
  const users = usersById_();
  const trips = {};
  readTable_(APP.SHEETS.TRIPS).forEach(t => { trips[String(t.TripID)] = t; });
  const orders = readTable_(APP.SHEETS.ORDERS)
    .filter(o => ["New", "Assigned", "PickedUp"].includes(String(o.Status)))
    .map(o => {
      const mu = users[String(o.MerchantID)] || {};
      const cu = o.CourierID ? (users[String(o.CourierID)] || {}) : null;
      const trip = o.TripID ? trips[String(o.TripID)] : null;
      const st = String(o.Status);
      return {
        orderID: o.OrderID, status: st,
        merchantName: mu.StoreName || mu.Name || "", merchantPhone: String(mu.Phone || ""), merchantLink: String(mu.StoreLink || ""),
        customerName: o.CustomerName, customerPhone: String(o.CustomerPhone || ""),
        courierName: cu ? cu.Name : "", tripName: trip ? trip.TripName : "",
        trackUrl: trackUrl_(o.TrackToken), linkSentAt: o.LinkSentAt || "", linkSentBy: o.LinkSentBy || "",
        scheduledFor: !isDue_(o) ? (schedParts_(o).date + " " + schedParts_(o).time) : "",
        needsIntervention: !!(o.CourierID && !o.LinkSentAt && (st === "Assigned" || st === "PickedUp"))
      };
    });
  return {success: true, orders: orders, storeName: user.Name};
}

function adminPanelMarkLinkSent(data) { crmPass_("oms");
  data = data || {};
  authRequireSession_(data.token, "admin");
  return markLinkSent_(String(data.orderID || ""), "admin");
}

/**
 * Admin-only delivery speed indicator. Read-only: no sheet is written and no new column is needed.
 * Two separate intervals per delivered order, never blended into one number:
 *   waitForPickup  = start -> PickedUpAt, where start is ScheduledFor for a scheduled order (due time) and CreatedAt otherwise.
 *   pickupToDelivery = PickedUpAt -> DeliveredAt.
 * Demo orders are excluded. An order with a missing or unreadable timestamp, or a negative interval, is left out of that
 * interval and counted under "skipped". Descriptive history only: it says nothing about cause and promises no delivery time.
 * data.days: 7 or 30 limits to orders delivered in the last N days; anything else means all available orders.
 */
function speedStats_(minutes) {
  const v = minutes.slice().sort((a, b) => a - b);
  const n = v.length;
  if (!n) return {count: 0, averageMin: null, medianMin: null, longestMin: null};
  const sum = v.reduce((s, x) => s + x, 0);
  const mid = n % 2 ? v[(n - 1) / 2] : (v[n / 2 - 1] + v[n / 2]) / 2;
  const r1 = x => Math.round(x * 10) / 10;
  return {count: n, averageMin: r1(sum / n), medianMin: r1(mid), longestMin: r1(v[n - 1])};
}

function adminPanelGetSpeed(data) {
  data = data || {};
  authRequireSession_(data.token, "admin");
  const days = Number(data.days) === 7 || Number(data.days) === 30 ? Number(data.days) : 0;
  const since = days ? Date.now() - days * 86400000 : 0;
  const ms = v => { const t = Date.parse(String(v || "")); return isNaN(t) ? null : t; };
  const wait = [], ride = [];
  const skipped = {waitForPickup: 0, pickupToDelivery: 0};
  let considered = 0, firstDelivered = null, lastDelivered = null;
  readTable_(APP.SHEETS.ORDERS).forEach(o => {
    if (String(o.Status) !== "Delivered" || bool_(o.IsDemo)) return;
    const td = ms(o.DeliveredAt);
    if (since && (td === null || td < since)) return;
    considered++;
    if (td !== null) {
      if (firstDelivered === null || td < firstDelivered) firstDelivered = td;
      if (lastDelivered === null || td > lastDelivered) lastDelivered = td;
    }
    const tp = ms(o.PickedUpAt);
    const t0 = ms(o.ScheduledFor) !== null ? ms(o.ScheduledFor) : ms(o.CreatedAt);
    if (t0 === null || tp === null || tp < t0) skipped.waitForPickup++;
    else wait.push((tp - t0) / 60000);
    if (tp === null || td === null || td < tp) skipped.pickupToDelivery++;
    else ride.push((td - tp) / 60000);
  });
  return {
    success: true,
    days: days,
    delivered: considered,
    from: firstDelivered === null ? "" : cairoDay_(new Date(firstDelivered).toISOString()),
    to: lastDelivered === null ? "" : cairoDay_(new Date(lastDelivered).toISOString()),
    waitForPickup: speedStats_(wait),
    pickupToDelivery: speedStats_(ride),
    skipped: skipped
  };
}

/** 15. Open settlement disputes: the courier sent proof, the merchant did not confirm in time. Read-only. */
function adminListDisputes() {
  adminGuard_();
  const users = usersById_();
  const list = readTable_(APP.SHEETS.ORDERS).filter(o => String(o.SettlementStatus) === "Disputed").map(o => ({
    orderID: o.OrderID, goods: num_(o.TotalAmount), method: o.SettlementMethod, timing: o.SettlementTiming,
    courier: (users[String(o.CourierID)] || {}).Name || o.CourierID, courierPhone: (users[String(o.CourierID)] || {}).Phone || "",
    merchant: (users[String(o.MerchantID)] || {}).StoreName || o.MerchantID, merchantPhone: (users[String(o.MerchantID)] || {}).Phone || "",
    txnRef: o.SettlementProofRef || "", hasImage: !!o.SettlementProofFileID,
    proofAt: o.SettlementSubmittedAt, openedAt: o.DisputeOpenedAt, openedBy: o.DisputeBy || "courier", note: o.DisputeNote || ""
  }));
  list.forEach(x => Logger.log(JSON.stringify(x)));
  if (!list.length) Logger.log("مفيش اعتراضات مفتوحة.");
  return list;
}

/** 16. Link to the transfer proof image of an order (for a dispute). */
function adminSettlementProofUrl(orderID) {
  adminGuard_();
  const o = getOrder_(orderID);
  if (!o) throw new Error("الأوردر غير موجود.");
  if (!o.SettlementProofFileID) throw new Error("لا توجد صورة، رقم العملية: " + (o.SettlementProofRef || "-"));
  const url = DriveApp.getFileById(String(o.SettlementProofFileID)).getUrl();
  Logger.log(url);
  return url;
}

/**
 * 17. Decide a dispute after checking with both sides.
 * decision "confirm": the transfer is accepted, the order settles and the courier's next trip unlocks.
 * decision "reject": the proof is not accepted, the order goes back to "waiting for proof" and the courier must send a valid one.
 */
function adminResolveDispute(orderID, decision, note) {
  adminGuard_();
  return adminResolveDispute_(orderID, decision, note);
}
function adminResolveDispute_(orderID, decision, note) {
  if (!["confirm", "reject"].includes(decision)) throw new Error("القرار لازم يكون confirm أو reject.");
  return withLock_(() => {
    const o = getOrder_(orderID);
    if (!o) throw new Error("الأوردر غير موجود.");
    if (String(o.SettlementStatus) !== "Disputed") throw new Error("لا يوجد اعتراض مفتوح على هذا الأوردر.");
    requireColumns_(APP.SHEETS.ORDERS, ["DisputeDecisionNote"]);
    updateOrder_(o.OrderID, {DisputeDecisionNote: cleanText_(note, 300)});
    if (decision === "confirm") {
      settleOrder_(getOrder_(orderID), true);
    } else {
      const early = String(o.SettlementTiming) === "cash" && String(o.Status) !== "Delivered";   // not delivered yet: the transfer is due after delivery
      updateOrder_(o.OrderID, {SettlementStatus: early ? (String(o.Status) === "Returned" ? "None" : "") : "AwaitingProof", SettlementProofRef: "", SettlementProofFileID: "", SettlementSubmittedAt: "",
        // a cash claim that was not accepted is paid by transfer from here on
        SettlementTiming: String(o.SettlementTiming) === "cash" ? "delivery" : o.SettlementTiming});
    }
    // The merchant's complaint (if the dispute came from a merchant) gets the decision as the admin reply.
    try {
      const cid = String(o.DisputeComplaintID || "");
      if (cid) {
        const reply = cleanText_(note, 500) || (decision === "confirm" ? "تم قبول إثبات التحويل وتسوية الأوردر." : "تم رفض الإثبات وطُلب من المندوب رفع إثبات صحيح.");
        updateRowWhere_(APP.SHEETS.COMPLAINTS, x => String(x.ComplaintID) === cid, {
          Status: "Closed", AdminReply: reply, Decision: decision === "confirm" ? "MerchantAtFault" : "CourierAtFault",
          DecisionNote: reply, DecidedAt: authNow_(), UpdatedAt: authNow_()
        });
      }
    } catch (e) {}
    return true;
  });
}

/** 23. The full national ID of one user (admin only). Everywhere else the app shows it masked or not at all. */
function adminShowNationalID(phone) {
  adminGuard_();
  const u = authFindUser_(String(phone || "").trim());
  if (!u) throw new Error("لا يوجد مستخدم بهذا الرقم.");
  Logger.log(u.Name + " - " + (u.NationalID || "لا يوجد رقم قم مسجل"));
  return String(u.NationalID || "");
}

/** 20. Open damage claims on returned parcels. Read-only. */
function adminListClaims() {
  adminGuard_();
  const users = usersById_();
  const list = readTable_(APP.SHEETS.ORDERS).filter(o => String(o.ClaimStatus) === "Open").map(o => ({
    orderID: o.OrderID, goods: num_(o.TotalAmount), claimedAmount: num_(o.ClaimAmount), note: o.ClaimNote || "",
    originalCourierID:String(o.CourierID||""),returnCarrierID:returnTransferCommitted_(o)?returnCarrierID_(o):"",returnCarrierName:returnTransferCommitted_(o)?(users[returnCarrierID_(o)]||{}).Name||"":"",explicitLiabilityRequired:returnTransferCommitted_(o),
    returnReason: o.ReturnReason || "", returnConfirmedAt: o.ReturnConfirmedAt, claimOpenedAt: o.ClaimOpenedAt,
    courier: (users[String(o.CourierID)] || {}).Name || o.CourierID, courierPhone: (users[String(o.CourierID)] || {}).Phone || "",
    merchant: (users[String(o.MerchantID)] || {}).StoreName || o.MerchantID, merchantPhone: (users[String(o.MerchantID)] || {}).Phone || "",
    hasPickupPhoto: !!o.PickupPhotoFileID, claimPhotos: String(o.ClaimFileIDs || "").split(",").filter(Boolean).length
  }));
  list.forEach(x => Logger.log(JSON.stringify(x)));
  if (!list.length) Logger.log("مفيش مطالبات تلف مفتوحة.");
  return list;
}

/** 21. Links to the pickup photo and the claim photos, to compare the parcel before and after. */
function adminClaimPhotoUrls(orderID) {
  adminGuard_();
  const o = getOrder_(orderID);
  if (!o) throw new Error("الأوردر غير موجود.");
  const url = id => DriveApp.getFileById(String(id)).getUrl();
  const result = {
    pickupPhoto: o.PickupPhotoFileID ? url(o.PickupPhotoFileID) : "",
    claimPhotos: String(o.ClaimFileIDs || "").split(",").filter(Boolean).map(url),
    transferPhoto: returnTransferRecord_(o)&&returnTransferRecord_(o).receiptPhotoFileID?url(returnTransferRecord_(o).receiptPhotoFileID):""
  };
  Logger.log(JSON.stringify(result, null, 2));
  return result;
}

/**
 * 22. Decide a damage claim after comparing the photos.
 * decision "courier": the courier is at fault. His balance is charged the amount (default: the claimed amount, you may lower it)
 *   through the same CHARGE path as complaint fines. The platform then pays the merchant outside the app.
 * decision "reject": no compensation.
 */
function adminResolveClaim(orderID, decision, amount, note, liableCourierID) {
  adminGuard_();
  if (!["courier", "reject"].includes(decision)) throw new Error("القرار لازم يكون courier أو reject.");
  return withLock_(() => {
    const o = getOrder_(orderID);
    if (!o) throw new Error("الأوردر غير موجود.");
    if (String(o.ClaimStatus) !== "Open") throw new Error("لا توجد مطالبة مفتوحة على هذا الأوردر.");
    requireColumns_(APP.SHEETS.ORDERS, ["ClaimDecisionNote", "ClaimChargeLedgerID"]);
    if (decision === "reject") {
      updateOrder_(o.OrderID, {ClaimStatus: "Rejected", ClaimDecisionNote: cleanText_(note, 300)});
      return true;
    }
    const pay = round2_(amount || o.ClaimAmount);
    if (!(pay > 0) || pay > num_(o.ClaimAmount)) throw new Error("المبلغ لازم يكون أكبر من صفر ولا يتجاوز المطلوب (" + num_(o.ClaimAmount) + ").");
    let liable=String(o.CourierID);if(returnTransferCommitted_(o)){const p=returnTransferRecord_(o);liable=String(liableCourierID||"");if(![p.sourceID,p.targetID].includes(liable))throw new Error("راجع صور نقل العهدة وحدد صراحة المندوب المسؤول عن التلف. مفيش خصم اتعمل.");}
    const ledgerID = balanceMove_(liable, "CHARGE", pay, o.OrderID, liable===String(o.CourierID)?o.TripID:dispatchOrderTripID_(o), "damage-claim");
    updateOrder_(o.OrderID, {ClaimStatus: "CourierAtFault", ClaimAmount: pay, ClaimChargeLedgerID: ledgerID, ClaimDecisionNote: cleanText_(note, 300)});
    Logger.log("تم خصم " + pay + " ج.م من المندوب. ادفع للتاجر بره التطبيق.");
    return ledgerID;
  });
}

/** 18. Courier balances: available, held, and the veteran credit allowance. Read-only. */
function adminListCourierBalances() {
  adminGuard_();
  const orders = readTable_(APP.SHEETS.ORDERS);
  const list = readTable_(APP.SHEETS.USERS).filter(u => u.Role === "courier").map(u => {
    const cr = creditInfo_(u, orders);
    return {name: u.Name, phone: u.Phone, balance: round2_(u.Balance), held: round2_(u.HeldBalance),
      completedTrips: cr.completedTrips, veteran: cr.veteran, allowance: cr.allowance};
  }).sort((x, y) => x.balance - y.balance);
  list.forEach(x => Logger.log(JSON.stringify(x)));
  if (!list.length) Logger.log("مفيش مناديب.");
  return list;
}

/** 19. Registrations from outside the launch areas. Read-only. */
function adminListWaitlist() {
  adminGuard_();
  const list = readTable_(APP.SHEETS.WAITLIST).map(w => ({name: w.Name, phone: w.Phone, role: w.Role, area: w.Area, at: w.CreatedAt}));
  list.forEach(x => Logger.log(JSON.stringify(x)));
  if (!list.length) Logger.log("قائمة الانتظار فاضية.");
  return list;
}

function adminListDisputesRun() {
  adminListDisputes();
}

function adminSettlementProofUrlRun() {
  adminSettlementProofUrl("ORD-XXXXXXXX");
}

function adminResolveDisputeRun() {
  adminResolveDispute("ORD-XXXXXXXX", "confirm", "اكتب ملاحظة القرار هنا");
}

function adminShowNationalIDRun() {
  adminShowNationalID("01XXXXXXXXX");
}

function adminListClaimsRun() {
  adminListClaims();
}

function adminClaimPhotoUrlsRun() {
  adminClaimPhotoUrls("ORD-XXXXXXXX");
}

function adminResolveClaimRun() {
  // للمرتجع المنقول: راجع صورة نقل العهدة، وحدد UserID المندوب المسؤول من adminListClaims.
  // اترك آخر قيمة فارغة للأوردر العادي فقط. لا يوجد خصم تلقائي على المندوب الأول عند النقل.
  adminResolveClaim("ORD-XXXXXXXX", "courier", 0, "اكتب ملاحظة القرار هنا", "");
}

function adminListWaitlistRun() {
  adminListWaitlist();
}

// =====================================================
// DEMO MODE (test accounts and test orders, run from the editor only)
// =====================================================
// demoSetup creates 3 test accounts (merchant, personal, courier) and a few test orders so every page can be tried.
// Everything is marked IsDemo = TRUE and named with the [تجريبي] tag. demoWipe deletes all of it.
// Test accounts only ever see test orders, and real couriers never see them. Never run this with real data
// you cannot afford to touch: it only deletes rows marked IsDemo.

const DEMO = {
  // true: a demo courier on a demo order does not need to be within APP.DOOR_RADIUS_M of the pin (you cannot be at a fake customer's door).
  // Real orders always need the GPS check. Set false to test the real check on demo orders too.
  SKIP_DOOR_CHECK: true,
  // Demo accounts only: fewer PBKDF2 rounds so demoSetup finishes in seconds. The count is stored per user, so login verifies with the same count. Real accounts keep APP.AUTH.HASH_ITERATIONS.
  HASH_ITERATIONS: 1000,
  MERCHANT_PHONE: "01000000001",
  PERSONAL_PHONE: "01000000002",
  COURIER_PHONE: "01000000003",
  SHEET: "DemoAccounts",
  TAG: "[تجريبي]",
  START_BALANCE: 500
};

/* DEMO ONLY (remove before launch): the seeded demo courier has no vehicle in its dossier, so the tracking card would show an empty vehicle strip. Give it a sample car once. */
function demoCourierVehicleSeed_(userID) {
  try {
    const u = authFindUserByID_(userID);
    if (!u || !bool_(u.IsDemo) || String(u.Phone) !== DEMO.COURIER_PHONE) return;
    const props = PropertiesService.getScriptProperties(), key = courierDossierKey_(u.UserID);
    const raw = props.getProperty(key), d = raw ? JSON.parse(raw) : {version: 1};
    if (d.vehicle && String(d.vehicle.type || "")) return;
    d.version = d.version || 1;
    d.vehicle = Object.assign({}, d.vehicle || {}, {type: "car", brand: "نيسان", model: "صني", year: "2019", color: "أبيض", plate: "س ط ع 1234"});
    props.setProperty(key, JSON.stringify(d));
  } catch (e) {}
}

function demoHash_(password) {
  const salt = authHex_(authBytes_(Utilities.getUuid() + Utilities.getUuid()));
  return {hash: authPBKDF2_(password, salt, DEMO.HASH_ITERATIONS), salt: salt, iterations: DEMO.HASH_ITERATIONS};
}

function demoPassword_() {
  const all = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const src = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, "");
  let out = "";
  for (let i = 0; i < 9; i++) out += all.charAt(parseInt(src.substr(i * 2, 2), 16) % all.length);
  return out + "k" + String(2 + (parseInt(src.substr(20, 2), 16) % 8));
}

function demoDeleteRows_(sheetName, predicate) {
  const sheet = getDB_().getSheetByName(sheetName);
  if (!sheet) return 0;
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return 0;
  const headers = values[0].map(String);
  let removed = 0;
  for (let i = values.length - 1; i >= 1; i--) {
    const row = {};
    headers.forEach((h, k) => { row[h] = values[i][k]; });
    if (predicate(row)) { sheet.deleteRow(i + 1); removed++; }
  }
  return removed;
}

function demoWipe_() {
  const users = readTable_(APP.SHEETS.USERS).filter(u => bool_(u.IsDemo));
  const userIDs = {};
  users.forEach(u => { userIDs[String(u.UserID)] = true; });
  const orders = readTable_(APP.SHEETS.ORDERS).filter(o => bool_(o.IsDemo) || userIDs[String(o.MerchantID)]);
  const orderIDs = {};
  orders.forEach(o => { orderIDs[String(o.OrderID)] = true; });
  const trips = readTable_(APP.SHEETS.TRIPS).filter(t => userIDs[String(t.CourierID)]);
  const tripIDs = {};
  trips.forEach(t => { tripIDs[String(t.TripID)] = true; });

  // Files the test accounts uploaded (pickup photos, transfer proofs, damage photos) go to the Drive trash.
  const fileIDs = [];
  orders.forEach(o => {
    [o.PickupPhotoFileID, o.SettlementProofFileID].forEach(f => { if (f) fileIDs.push(String(f)); });
    String(o.ClaimFileIDs || "").split(",").forEach(f => { if (f.trim()) fileIDs.push(f.trim()); });
  });
  readTable_(APP.SHEETS.TOPUPS).filter(t => userIDs[String(t.CourierID)]).forEach(t => { if (t.ProofFileID) fileIDs.push(String(t.ProofFileID)); });
  let filesTrashed = 0;
  fileIDs.forEach(id => { try { DriveApp.getFileById(id).setTrashed(true); filesTrashed++; } catch (e) { /* already gone */ } });

  const removed = {};
  removed.Orders = demoDeleteRows_(APP.SHEETS.ORDERS, o => !!orderIDs[String(o.OrderID)]);
  removed.TripOrders = demoDeleteRows_(APP.SHEETS.TRIP_ORDERS, r => !!tripIDs[String(r.TripID)] || !!orderIDs[String(r.OrderID)]);
  removed.Trips = demoDeleteRows_(APP.SHEETS.TRIPS, t => !!tripIDs[String(t.TripID)]);
  removed.BalanceLedger = demoDeleteRows_(APP.SHEETS.LEDGER, r => !!userIDs[String(r.UserID)]);
  removed.Ratings = demoDeleteRows_(APP.SHEETS.RATINGS, r => !!userIDs[String(r.RaterID)] || !!userIDs[String(r.TargetID)] || !!orderIDs[String(r.OrderID)]);
  removed.Topups = demoDeleteRows_(APP.SHEETS.TOPUPS, r => !!userIDs[String(r.CourierID)]);
  removed.Fines = demoDeleteRows_(APP.SHEETS.FINES, r => !!userIDs[String(r.UserID)] || !!orderIDs[String(r.OrderID)]);
  removed.Complaints = demoDeleteRows_(APP.SHEETS.COMPLAINTS, r => !!userIDs[String(r.UserID)] || !!orderIDs[String(r.OrderID)]);
  removed.DailyBonuses = demoDeleteRows_(APP.SHEETS.BONUS, r => !!userIDs[String(r.CourierID)]);
  removed.Referrals = demoDeleteRows_(APP.SHEETS.REFERRALS, r => !!userIDs[String(r.ReferrerID)] || !!userIDs[String(r.ReferredID)] || !!orderIDs[String(r.OrderID)]);
  removed.Users = demoDeleteRows_(APP.SHEETS.USERS, u => bool_(u.IsDemo));

  // Sessions of the test accounts stop working at once.
  const props = PropertiesService.getScriptProperties();
  if (typeof props.getProperties === "function") {
    const all = props.getProperties();
    Object.keys(all).forEach(k => {
      if (k.indexOf("AUTH_SESSION_") === 0) {
        try { if (userIDs[String(JSON.parse(all[k]).userID)]) authSessionDel_(props, k); } catch (e) { /* not a session */ }
      }
    });
  }
  Object.keys(tripIDs).forEach(id => props.deleteProperty(locationKey_(id)));

  const ss = getDB_();
  const info = ss.getSheetByName(DEMO.SHEET);
  if (info) ss.deleteSheet(info);
  removed.Files = filesTrashed;
  return removed;
}

function demoSetup() {
  adminGuard_();
  setup();
  return withLock_(() => {
    demoWipe_();
    const reserved = [DEMO.MERCHANT_PHONE, DEMO.PERSONAL_PHONE, DEMO.COURIER_PHONE];
    const clash = readTable_(APP.SHEETS.USERS).find(u => reserved.indexOf(String(u.Phone)) >= 0);
    if (clash) {
      throw new Error("الرقم " + clash.Phone + " مسجل لحساب حقيقي. الوضع التجريبي بيستخدم الأرقام " + reserved.join(" و ") + ". مفيش حاجة اتعدلت.");
    }
    const now = authNow_();
    const pickup = DEMO.TAG + " مخزن التجربة، مدينة نصر";
    const mapUrl = "https://www.google.com/maps?q=30.0561,31.3301";
    const passwords = {};

    function makeUser(role, idPrefix, phone, name, extra) {
      const pw = demoPassword_();
      const auth = demoHash_(pw);
      passwords[phone] = pw;
      const user = Object.assign({
        UserID: newID_(idPrefix), Name: DEMO.TAG + " " + name, Email: "demo-" + phone + "@example.invalid", Phone: phone,
        Role: role, StoreName: "", PickupAddress: "", PickupMapURL: "", PhotoURL: "", Available: false, Verified: true,
        CreatedAt: now, PasswordHash: auth.hash, PasswordSalt: auth.salt, HashIterations: auth.iterations,
        AccountStatus: "Active", SettlementPreference: "", PayoutMethod: "", PayoutAccount: "", IDFrontURL: "", IDBackURL: "",
        ApprovedAt: now, UpdatedAt: now, ReferralCode: newReferralCode_(), ReferredBy: "", Governorate: "cairo", NationalID: "", IsDemo: true
      }, extra || {});
      appendStrict_(APP.SHEETS.USERS, user);
      return user;
    }

    const merchant = makeUser("merchant", "MER", DEMO.MERCHANT_PHONE, "تاجر التجربة", {
      StoreName: DEMO.TAG + " متجر التجربة", PickupAddress: pickup, PickupMapURL: mapUrl,
      PayoutMethod: "instapay", PayoutAccount: "demo@instapay"
    });
    const personal = makeUser("personal", "PER", DEMO.PERSONAL_PHONE, "حساب شخصي للتجربة", {
      PickupAddress: DEMO.TAG + " عنوان شخصي، المعادي", PickupMapURL: "https://www.google.com/maps?q=29.9602,31.2569",
      PayoutMethod: "wallet", PayoutAccount: "01000000002"
    });
    const courier = makeUser("courier", "COU", DEMO.COURIER_PHONE, "مندوب التجربة", {Available: true});
    balanceMove_(courier.UserID, "TOPUP", DEMO.START_BALANCE, "", "", "DEMO");

    const spots = [[30.0444, 31.2357], [30.0626, 31.2497], [30.0131, 31.2089], [30.0735, 31.2814], [29.9870, 31.2118]];
    let n = 0;
    function makeOrder(owner, pick, mapPick, customer, amount, spot, extra) {
      const o = Object.assign({
        OrderID: uniqueOrderID_(readTable_(APP.SHEETS.ORDERS)), MerchantID: owner.UserID, CustomerName: DEMO.TAG + " " + customer,
        CustomerPhone: "010000000" + (91 + n), PickupAddress: pick, PickupMapURL: mapPick,
        DeliveryAddress: DEMO.TAG + " عنوان تسليم تجريبي " + (n + 1), DeliveryLat: spot[0], DeliveryLng: spot[1],
        TotalAmount: amount, Status: "New", CourierID: "", TripID: "", TrackToken: newTrackToken_(), DeliveryCode: newDeliveryCode_(),
        CodeAttempts: 0, CreatedAt: now, DeliveredAt: "", MerchantSettlementConfirmed: false, MerchantReturnConfirmed: false,
        DeliveryFee: APP.SHIPPING_FEE, CourierEarning: APP.COURIER_PROFIT, PlatformFee: APP.PLATFORM_FEE,
        CommissionStatus: "", SettlementStatus: "", MerchantRated: false, CourierRated: false, IsDemo: true
      }, extra || {});
      n++;
      appendStrict_(APP.SHEETS.ORDERS, o);
      return o;
    }

    const open = [
      makeOrder(merchant, pickup, mapUrl, "عميل 1", 250, spots[0]),
      makeOrder(merchant, pickup, mapUrl, "عميل 2", 480, spots[1]),
      makeOrder(merchant, pickup, mapUrl, "عميل 3", 150, spots[2]),
      makeOrder(merchant, pickup, mapUrl, "عميل 4 (مدفوع مسبقًا)", 0, spots[3])
    ];
    const cancelled = makeOrder(merchant, pickup, mapUrl, "عميل ملغي", 90, spots[4], {Status: "Cancelled", CancelledAt: now});
    const personalOrder = makeOrder(personal, personal.PickupAddress, personal.PickupMapURL, "عميل الحساب الشخصي", 120, spots[2]);

    // One finished and settled order, so the history, earnings and rating screens are not empty.
    const tripID = newID_("TRP");
    appendStrict_(APP.SHEETS.TRIPS, {
      TripID: tripID, CourierID: courier.UserID, Status: "Completed", CreatedAt: now, AcceptedAt: now, CompletedAt: now,
      TripName: nextTripName_(), ArrivedAt: "", ArrivedLat: "", ArrivedLng: "", LeftAt: ""
    });
    const done = makeOrder(merchant, pickup, mapUrl, "عميل مكتمل", 320, spots[0], {
      Status: "Delivered", CourierID: courier.UserID, TripID: tripID, AssignedAt: now, PickedUpAt: now, DeliveredAt: now,
      SettlementMethod: "instapay", SettlementTiming: "delivery", SettlementStatus: "Settled", SettlementConfirmedAt: now,
      MerchantSettlementConfirmed: true, CommissionHeld: 0, CommissionStatus: "Free", CommissionFree: true, CommissionAccruedAt: now,
      MerchantRated: true, CourierRated: true
    });
    appendStrict_(APP.SHEETS.TRIP_ORDERS, {TripID: tripID, OrderID: done.OrderID});

    // Sheet with the logins and the tracking links, only for the owner. demoWipe deletes it.
    const ss = getDB_();
    const sheet = ss.insertSheet(DEMO.SHEET);
    const rows = [
      ["حسابات التجربة (بيانات تجريبية، بتتمسح بـ demoWipe)", "", "", ""],
      ["الدور", "رقم الموبايل", "كلمة المرور", "ملاحظة"],
      ["تاجر", DEMO.MERCHANT_PHONE, passwords[DEMO.MERCHANT_PHONE], "اختر تاجر في صفحة الدخول"],
      ["شخصي", DEMO.PERSONAL_PHONE, passwords[DEMO.PERSONAL_PHONE], "اختر شخصي في صفحة الدخول"],
      ["مندوب", DEMO.COURIER_PHONE, passwords[DEMO.COURIER_PHONE], "اختر مندوب في صفحة الدخول. رصيده " + DEMO.START_BALANCE + " ج.م"],
      ["", "", "", ""],
      ["الأوردر", "العميل", "الحالة", "رابط التتبع / كود التسليم"]
    ];
    open.concat([personalOrder]).forEach(o => {
      rows.push([o.OrderID, o.CustomerName, "New", trackUrl_(o.TrackToken) + "  |  كود التسليم: " + o.DeliveryCode]);
    });
    sheet.getRange(1, 1, rows.length, 4).setValues(rows);

    const summary = {
      success: true,
      accounts: [
        {role: "merchant", phone: DEMO.MERCHANT_PHONE, password: passwords[DEMO.MERCHANT_PHONE]},
        {role: "personal", phone: DEMO.PERSONAL_PHONE, password: passwords[DEMO.PERSONAL_PHONE]},
        {role: "courier", phone: DEMO.COURIER_PHONE, password: passwords[DEMO.COURIER_PHONE]}
      ],
      orders: {open: open.length, cancelled: 1, delivered: 1, personal: 1},
      cancelledOrderID: cancelled.OrderID,
      sheet: DEMO.SHEET
    };
    Logger.log("تم تجهيز الوضع التجريبي. الحسابات وكلمات المرور في شيت " + DEMO.SHEET + ": " + JSON.stringify(summary.accounts));
    return summary;
  });
}

/** Deletes every test account and test order (rows marked IsDemo) and the DemoAccounts sheet. Real data is not touched. */
function demoWipe() {
  adminGuard_();
  return withLock_(() => {
    const removed = demoWipe_();
    Logger.log("تم مسح الوضع التجريبي: " + JSON.stringify(removed));
    return {success: true, removed: removed};
  });
}

// =====================================================
// APP ICON (run setupIcon once from the editor)
// =====================================================
// Apps Script reads the image type of the tab icon from the END of the URL, so it must be a public https link that ends in
// .png (a Drive link has no extension and is rejected). The icon file is hosted in the owner's public GitHub repo
// "ordergy-assets" (file icon.png). setupIcon checks that the file is really reachable and is an image, checks that Apps Script
// accepts the URL, and only then saves it. If any check fails it stops with the reason and saves nothing.

const ICON_PUBLIC_URL = "https://drive.usercontent.google.com/download?id=146ysMTDwfnN2iYhY9HKzhBP7ZzCNdXhX&export=view.png";

function iconUrlShape_(url) {
  return /^https:\/\/[^\s"'<>?#]+\.(png|ico|jpg|jpeg|gif)$/i.test(String(url || "")) || /^https:\/\/drive\.usercontent\.google\.com\/download\?id=[A-Za-z0-9_-]{20,60}&export=view\.png$/.test(String(url || ""));
}

function setupIcon() {
  adminGuard_();
  const props = PropertiesService.getScriptProperties();
  const url = ICON_PUBLIC_URL;
  if (!iconUrlShape_(url)) throw new Error("رابط الأيقونة لازم يبدأ بـ https وينتهي بـ .png");
  let res = null;
  try { res = UrlFetchApp.fetch(url, {muteHttpExceptions: true, followRedirects: true}); } catch (e) { res = null; }
  if (!res || res.getResponseCode() !== 200) {
    throw new Error("الصورة مش موجودة على الرابط ده أو الـ repo مش عام: " + url + " . ارفع icon.png في repo عام اسمه ordergy-assets وجرب تاني. مفيش حاجة اتحفظت.");
  }
  const type = String(res.getBlob().getContentType() || "").toLowerCase();
  if (type.indexOf("image/") !== 0) {
    throw new Error("الرابط بيفتح لكن مش صورة (النوع " + type + "). مفيش حاجة اتحفظت.");
  }
  try { HtmlService.createHtmlOutput("").setFaviconUrl(url); } catch (e) {
    throw new Error("Apps Script رفض رابط الأيقونة: " + e.message + " . مفيش حاجة اتحفظت.");
  }
  const oldID = props.getProperty("APP_ICON_FILE_ID");
  if (false && oldID) {
    try { DriveApp.getFileById(oldID).setTrashed(true); } catch (e) { /* already gone */ }
    props.deleteProperty("APP_ICON_FILE_ID");
  }
  props.setProperty("APP_ICON_URL", url);
  return {success: true, url: url, note: "اتحفظت. اعمل Deploy ← Manage deployments ← Edit ← New version، وافتح اللينك في نافذة خاصة. المتصفح ساعات بيحتفظ بالأيقونة القديمة فجرب Ctrl+F5."};
}

// Read-only helper view. Never returns contacts, tracking links, OTPs, identity media or other accounts' orders.
function helperGetOwnOrders(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const role = String(user.Role || "");
  if (!["merchant", "personal", "courier"].includes(role) || !user.UserID) throw new Error("المساعدة دي متاحة للأوردرات الخاصة بحسابك بس.");
  const key = role === "courier" ? "CourierID" : "MerchantID";
  const own = readTable_(APP.SHEETS.ORDERS).filter(o => String(o[key]) === String(user.UserID)||(role==="courier"&&returnTransferCurrent_(o,user.UserID)));
  const id = String(data.orderID || "").trim().toUpperCase();
  if (id && !/^[A-Z0-9-]{4,60}$/.test(id)) throw new Error("اكتب رقم الأوردر زي ما ظاهر في الطلبات.");
  const matches = id ? own.filter(o => String(o.OrderID).toUpperCase() === id) : own;
  const sorted = matches.slice().sort((a,b) => String(b.CreatedAt || "").localeCompare(String(a.CreatedAt || "")));
  return {success:true, role:role, asOf:authNow_(), total:matches.length, more:sorted.length>6,
    orders:sorted.slice(0,6).map(o => helperOrderView_(o,role,user.UserID))};
}

function helperOrderView_(o,role,viewerID) {
  const status = String(o.Status || ""), settlement = String(o.SettlementStatus || "");
  const merchant = role !== "courier", proof = !!(o.SettlementProofRef || o.SettlementProofFileID);
  let action = "مفيش إجراء مطلوب منك في الخطوة دي. تقدر تتابع من صفحة الطلبات.";
  if (merchant) {
    if (status === "Returned" && !bool_(o.MerchantReturnConfirmed)) action = o.ReturnHandedOverAt ? "المندوب سجّل تسليم المرتجع. لو الشحنة رجعتلك فعلًا، افتح «تحتاج إجراء» وأكد استلام المرتجع." : "المرتجع في الطريق ليك. أول ما المندوب يسلّمهولك ويسجّل التسليم، أكّد الاستلام من حسابك.";
    else if (settlement === "Disputed") action = "فيه اعتراض مسجل. تابع رد الإدارة من تفاصيل الأوردر.";
    else if (settlement === "AwaitingMerchant" && proof) action = "افتح «تحتاج إجراء» وراجع إثبات التحويل، وبعدها أكد استلام الفلوس لو وصلت فعلًا أو سجل اعتراضك.";
    else if (settlement === "CashAsk") action = "المندوب أكّد إنه دفع لك كاش عند الاستلام. افتح التطبيق وجاوب: الفلوس وصلتك ولا لأ.";
    else if (settlement === "AwaitingProof") action = "إثبات التحويل لسه مش مرفوع. تابع حالة التسوية من تفاصيل الأوردر.";
    else if (status === "Delivered" && settlement === "Settled" && !bool_(o.MerchantRated)) action = "المطلوب منك تقييم المندوب من «تحتاج إجراء».";
  } else {
    if(status==="Returned"&&returnTransferCommitted_(o)&&String(viewerID)===String(o.CourierID)&&returnCarrierID_(o)!==String(viewerID))action="عهدة المرتجع انتقلت للمندوب المستلم. مش مطلوب منك تسلّمه للتاجر بنفسك. راجع بيان النقل وحسابك من رحلاتي.";
    else if (status === "Returned" && !bool_(o.MerchantReturnConfirmed)) action = o.ReturnHandedOverAt ? "تسليم المرتجع اتسجل، ولسه في انتظار تأكيد التاجر من حسابه." : "رجّع الشحنة للتاجر، ودوس «تسليم المرتجع» من صفحة الرحلة، والتاجر هيأكد الاستلام من حسابه.";
    else if (settlement === "Disputed") action = "فيه اعتراض مسجل. تابع رد الإدارة من تفاصيل التسوية.";
    else if (settlement === "CashAsk" && status === "Delivered") action = "دفعت كاش عند الاستلام، ومستنيين التاجر يأكد. مش مطلوب منك تحويل.";
    else if (settlement === "AwaitingProof") action = String(o.SettlementTiming) === "advance" ? "راجع خطوة التحويل المقدم ورفع الإثبات قبل الاستلام من صفحة الرحلة." : "بعد التسليم، راجع مبلغ التاجر وبياناته وحوّل وارفع الإثبات من قسم التسوية.";
    else if (status === "Assigned") action = "افتح الرحلة وراجع خطوات استلام الأوردر المطلوبة.";
    else if (status === "PickedUp") action = "كمّل خطوات التسليم من صفحة الرحلة.";
  }
  const labels = {New:"جديد",Assigned:"تم قبول المندوب",PickedUp:"في الطريق لتسليم العميل",Delivered:"تم استلام العميل (التسوية)",Returned:"مرتجع",Cancelled:"ملغي"};
  return {id:String(o.OrderID || ""), status:status, statusLabel:status === "New" && !!o.ScheduledFor && !isDue_(o) ? "محجوز لميعاد لاحق" : (labels[status] || "الحالة محتاجة مراجعة من الدعم"),
    settlement:settlement, hasProof:proof, goodsAmount:round2_(num_(o.TotalAmount)), customerAmount:collectFromCustomer_(o),
    shippingFee:num_(o.DeliveryFee)||APP.SHIPPING_FEE, shippingPayer:shippingPayer_(o),
    returnAccount:status === "Returned" ? returnOwedToCourier_(o) : null, returnConfirmed:bool_(o.MerchantReturnConfirmed), action:action};
}
// Return-transfer workflow. Appended columns only. No account reset or order backfill.
const RT_COLUMNS_ = ['ReturnCarrierID','ReturnCarrierTripID','ReturnTransferJSON','ReturnTransferAt'];
const RT_POLICY_APPROVED_ = true;
const RT_FEE_MODE_ = 'goods_plus_outbound';
const RT = {OFFER_MS:900000, OTP_MS:300000, MAX_ATTEMPTS:5, LOCATION_SECONDS:90, MEET_METERS:150};
function returnTransferRecord_(o) {
  if (!o || !o.ReturnTransferJSON) return null;
  let p; try { p=JSON.parse(String(o.ReturnTransferJSON)); } catch(e) { p=null; }
  if (!p || p.version!==1 || !p.id || !p.sourceID || !p.state) throw new Error('سجل نقل المرتجع محتاج مراجعة الإدارة. مفيش تغيير اتعمل.');
  return p;
}
function returnTransferCommitted_(o) { const p=returnTransferRecord_(o); return !!(p&&p.state==='Committed'); }
function returnCarrierID_(o) { return String(returnTransferCommitted_(o)?o.ReturnCarrierID:o.CourierID||''); }
/** The parcel (or its refused pieces) goes back to the merchant: full / failed return, or a partial delivery. */
function returnLeg_(o) { return String(o.Status)==='Returned'||(String(o.Status)==='Delivered'&&!!String(o.PartialReturnState||'')); }
function dispatchOrderTripID_(o) { return String(returnLeg_(o)&&returnTransferCommitted_(o)?o.ReturnCarrierTripID:o.TripID||''); }
function returnTransferCurrent_(o,id) { return returnLeg_(o)&&returnCarrierID_(o)===String(id); }
function returnTransferSave_(o,p,extra) { requireColumns_(APP.SHEETS.ORDERS,RT_COLUMNS_);updateOrder_(o.OrderID,Object.assign({},extra||{},{ReturnTransferJSON:JSON.stringify(p)})); }
function returnTransferColumnsState_() {
  adminGuard_();const sheet=getDB_().getSheetByName(APP.SHEETS.ORDERS);if(!sheet)throw new Error('شيت Orders غير موجود.');
  const lastCol=sheet.getLastColumn(),headers=sheet.getRange(1,1,1,lastCol).getValues()[0].map(String);
  return {sheet:sheet,lastCol:lastCol,missing:RT_COLUMNS_.filter(k=>!headers.includes(k))};
}
function returnTransferRequirePolicy_(){if(!RT_POLICY_APPROVED_||!['goods_plus_outbound','goods_only_forward'].includes(RT_FEE_MODE_))throw new Error('نقل المرتجع لسه مش متفعّل. مفيش عهدة أو فلوس اتنقلت.');}
function returnTransferPoint_(data){
  const p=dispatchPoint_(data.lat,data.lng),a=Number(data.accuracy);
  if(!p||data.accuracy===undefined||!isFinite(a)||a<0||a>100)throw new Error('شغّل موقع دقيق داخل مصر. دقة الموقع لازم تكون 100 متر أو أحسن.');
  return {lat:p.lat,lng:p.lng,accuracy:a,at:authNow_()};
}
function returnTransferLocation_(id){
  let p;try{p=JSON.parse(CacheService.getScriptCache().get('RTL_'+id)||'null');}catch(e){p=null;}
  const age=p?(Date.now()-Date.parse(p.at))/1000:NaN;
  if(p&&isFinite(age)&&age>=0&&age<=RT.LOCATION_SECONDS)return dispatchPoint_(p.lat,p.lng);
  return dispatchFreshLocation_(id);
}
function courierUpdateReturnTransferLocation(data){data=data||{};const u=authRequireSession_(data.token,'courier');if(!bool_(u.Available)||!courierWorkMode_(u))throw new Error('اختار طريقة شغلك وشغّل حالة متاح الأول.');const p=returnTransferPoint_(data);CacheService.getScriptCache().put('RTL_'+u.UserID,JSON.stringify(p),RT.LOCATION_SECONDS);return {success:true};}
function returnTransferAdvance_(o){
  const part=partialBack_(o);if(part&&!goodsPaidEarly_(o))return {amount:0,basis:'no-recorded-advance'};
  const goods=part?partialGoodsRefund_(o):round2_(num_(o.TotalAmount)),proof=!!(o.SettlementProofRef||o.SettlementProofFileID);
  if(String(o.SettlementTiming)==='cash'&&goods>0){   // cash paid at pickup moves with the parcel, once the merchant confirmed it
    if(String(o.SettlementStatus)!=='Settled')throw new Error('التاجر لسه ما أكدش استلام الكاش. لازم يتأكد الأول قبل نقل عهدة بمبلغ.');
    return {amount:goods,basis:JSON.stringify([goods,'cash',String(o.SettlementConfirmedAt||'')])};
  }
  if(!proof)return {amount:0,basis:'no-recorded-advance'};
  if(String(o.SettlementTiming)!=='advance'||String(o.SettlementStatus)!=='Settled'||!o.SettlementConfirmedAt)throw new Error('التحويل المقدم للتاجر لسه محتاج تأكيد أو حسم الاعتراض. لازم يتأكد الأول قبل نقل عهدة بمبلغ.');
  return {amount:goods,basis:JSON.stringify([goods,String(o.SettlementProofRef||''),String(o.SettlementProofFileID||''),String(o.SettlementConfirmedAt)])};
}
function returnTransferOpenOrder_(o){if(!o||!(String(o.Status)==='Returned'||partialBack_(o))||bool_(o.MerchantReturnConfirmed)||o.ReturnHandedOverAt)throw new Error('المرتجع ده مش متاح لنقل العهدة.');}
function returnTransferLive_(p){return p&&['Offered','Accepted'].includes(p.state)&&!p.cashReceivedAt&&Date.now()<=Number(p.expiresAt);}
function returnTransferValidate_(o,p){
  returnTransferOpenOrder_(o);if(!p||String(o.CourierID)!==p.sourceID||returnTransferCommitted_(o))throw new Error('العهدة اتغيّرت. حدّث البيانات.');
  const a=returnTransferAdvance_(o);if(a.amount!==p.advanceAmount||a.basis!==p.advanceBasis)throw new Error('قيمة التحويل المقدم أو إثباته اتغيّروا. لازم عرض نقل جديد.');
}
function returnTransferMoney_(o){
  const p=returnTransferRecord_(o),transferred=p&&p.state==='Committed';
  return {transferred:!!transferred,advance:transferred?p.advanceAmount:returnGoodsRefund_(o),returnFee:num_(o.ReturnFee)||APP.RETURN_FEE,
    outboundDue:transferred?p.outboundDue:0,outboundPendingToSource:transferred&&!p.outboundReceivedAt?p.outboundDue:0,outboundPaid:!!(transferred&&p.outboundReceivedAt),
    returnCarrierID:transferred?p.targetID:String(o.CourierID||''),sourceID:transferred?p.sourceID:String(o.CourierID||'')};
}
function returnTransferPlan_(user,o,p,all,route,fits){
  const here=returnTransferLocation_(user.UserID),physical=dispatchPhysicalOrders_(all,user);if(!here)return null;
  let trip=null,base={stops:[],seconds:0,etas:{},legs:[],line:[]};
  if(physical.length){
    const ids=Array.from(new Set(physical.map(dispatchOrderTripID_)));if(ids.length!==1)return null;
    trip=readTable_(APP.SHEETS.TRIPS).find(t=>String(t.TripID)===ids[0]&&String(t.CourierID)===String(user.UserID)&&String(t.Status)==='Active');if(!trip)return null;
    const n=dispatchCommittedStops_(physical,trip);if(n.missing)return null;base=dispatchRoadPlan_(here,n.stops,route||dispatchRoadCached_);if(!base)return null;
  }
  const dest=dispatchPickup_(o),meet=dispatchPoint_(p.meet.lat,p.meet.lng);if(!dest||!meet)return null;
  const pick={key:'x:'+p.id,type:'pickup',lat:meet.lat,lng:meet.lng,orderIDs:[String(o.OrderID)],address:'استلام المرتجع من المندوب الأول'};
  const key=dispatchNodeKey_('return',o,dest),lastDelivery=base.stops.reduce((n,s,i)=>s.type==='delivery'?i:n,-1),firstReturn=base.stops.findIndex(s=>s.type==='return'),end=firstReturn<0?base.stops.length:firstReturn,candidates=[];
  for(let i=0;i<=end;i++){
    const stops=base.stops.map(s=>Object.assign({},s,{orderIDs:s.orderIDs.slice()}));stops.splice(i,0,pick);
    const existing=stops.find(s=>s.key===key);
    if(existing){if(stops.indexOf(existing)<=i)continue;existing.orderIDs.push(String(o.OrderID));}
    else stops.push({key:key,type:'return',lat:dest.lat,lng:dest.lng,orderIDs:[String(o.OrderID)],requires:pick.key,address:String(o.PickupAddress||'')});
    if(dispatchValidSequence_(stops))candidates.push({stops:stops,score:dispatchDistance_(here,stops)});
  }
  candidates.sort((a,b)=>a.score-b.score);let best=null;
  for(const x of candidates.slice(0,3)){const plan=dispatchRoadPlan_(here,x.stops,route||dispatchRoadCached_);if(plan&&(!physical.length||(fits||dispatchFits_)(base,plan,here,dest))&&(!best||plan.seconds<best.seconds))best=plan;}
  return best?{plan:best,baseSeconds:base.seconds,addedMinutes:Math.ceil(Math.max(0,best.seconds-base.seconds)/60),tripID:trip?String(trip.TripID):'',physicalCount:physical.length}:null;
}
function returnTransferCanReceive_(u,o,all,summary,gate){
  if(!u||u.Role!=='courier'||u.AccountStatus!=='Active'||!bool_(u.Verified)||!bool_(u.Available)||!courierWorkMode_(u))return 'الحساب لازم يكون مندوب مقبول ومتاح واختار طريقة شغله.';
  if(String(u.UserID)===String(o.CourierID)||bool_(u.IsDemo)!==bool_(o.IsDemo))return 'العرض مش متاح للحساب ده.';
  if(gate.proof.length||gate.open.length)return 'خلّص إثباتات التحويل والاعتراضات المطلوبة قبل عهدة جديدة.';
  if(returnTransferPendingHandshake_(all,u.UserID,o.OrderID))return 'كمّل نقل العهدة الجاري الأول، وبعده تقدر تستلم مرتجع تاني حسب المساحة المتاحة.';

  return '';
}
function returnTransferView_(o,viewerID,users){
  const p=ogSwFor_(returnTransferRecord_(o),viewerID);if(!p)return null;
  if(p.lost)return {id:p.id,orderID:String(o.OrderID),sw:true,state:'Taken',isSource:false,isTarget:false,expiresAt:Date.parse(p.acceptedAt)};
  const source=String(viewerID)===p.sourceID,target=String(viewerID)===String(p.targetID||''),invited=!target&&p.state==='Offered'&&String(viewerID)===String(p.toID||''),merchant=String(viewerID)===String(o.MerchantID);if(!source&&!target&&!merchant&&!invited)return null;
  const s=users&&users[p.sourceID]||{},r=users&&users[p.targetID||(merchant?'':p.toID)]||{},m=returnTransferMoney_(o);
  let state=p.state;if(!p.cashReceivedAt&&['Offered','Accepted'].includes(state)&&Date.now()>Number(p.expiresAt))state='Expired';if(o.ReturnHandedOverAt&&state!=='Committed')state='Closed';
  const v={id:p.id,orderID:String(o.OrderID),state:state,isSource:source,isTarget:target,advanceAmount:p.advanceAmount,handoffAmount:p.handoffAmount,feeMode:p.feeMode,goodsValue:num_(o.TotalAmount),outboundDue:m.transferred?m.outboundDue:p.outboundDue,outboundReported:!!p.outboundReportedAt,outboundReceived:!!p.outboundReceivedAt,
    sourceName:String(s.Name||'المندوب الأول'),targetName:String(r.Name||''),sourcePhone:source||target||merchant?(authStoredPhoneKey_(s.Phone)||String(s.Phone||'')):'',targetPhone:source||target||merchant?(authStoredPhoneKey_(r.Phone)||String(r.Phone||'')):'',
    ratedOutbound:!!p.ratedOutbound,ratedReturn:!!p.ratedReturn,cashReceived:!!p.cashReceivedAt,committedAt:p.committedAt||'',expiresAt:p.expiresAt,otpExpired:!!p.cashReceivedAt&&Date.now()>Number(p.otpExpiresAt),otpLocked:num_(p.attempts)>=RT.MAX_ATTEMPTS,
    merchantAddress:merchant?String(o.PickupAddress||''):'',pickupAddressHidden:!merchant,returnFee:m.returnFee,returnCourierShare:num_(o.ReturnCourierShare)||APP.RETURN_COURIER_SHARE};
  if(p.toID&&!merchant)Object.assign(v,ogSwView_(o,p,source?r:s,viewerID,invited,source));
  if((source||target||invited)&&p.meet&&p.meet.lat!=null){v.meetingMap=pickupUrl_(p.meet.lat,p.meet.lng);v.meetingLat=p.meet.lat;v.meetingLng=p.meet.lng;}
  if(source&&p.cashReceivedAt&&p.state==='Accepted'&&!v.otpExpired&&!v.otpLocked)v.sourceOTP=String(p.otp||'');
  return v;
}
function returnTransferParticipantViews_(orders,user,users){return orders.filter(o=>{const p=returnTransferRecord_(o);return p&&(p.sourceID===String(user.UserID)||p.targetID===String(user.UserID)||(p.state==='Offered'&&ogSwInvited_(p,user.UserID))||ogSwLost_(p,user.UserID));}).map(o=>{const v=returnTransferView_(o,user.UserID,users);v.physicalCount=dispatchPhysicalOrders_(orders,user).length;return v;});}
function returnTransferOffers_(user,all,users,summary,gate){
  if(!RT_POLICY_APPROVED_)return {offers:[],note:''};const here=returnTransferLocation_(user.UserID);if(!here)return {offers:[],note:'حدّث موقعك الدقيق علشان نتحقق من عروض نقل المرتجعات بالطريق.'};
  const candidates=all.filter(o=>{const p=returnTransferRecord_(o);return p&&!p.toID&&p.state==='Offered'&&returnTransferLive_(p)&&String(o.Status)==='Returned'&&!o.ReturnHandedOverAt&&!bool_(o.MerchantReturnConfirmed)&&p.sourceID!==String(user.UserID)&&bool_(o.IsDemo)===bool_(user.IsDemo);}).map(o=>({o:o,p:returnTransferRecord_(o)}));
  candidates.sort((a,b)=>haversineKm_(here,a.p.meet)-haversineKm_(here,b.p.meet));const offers=[];
  candidates.slice(0,3).forEach(x=>{let blocked=returnTransferCanReceive_(user,x.o,all,summary,gate),route=null;try{returnTransferValidate_(x.o,x.p);route=returnTransferPlan_(user,x.o,x.p,all);}catch(e){return;}if(!route)return;
    offers.push({id:x.p.id,orderID:String(x.o.OrderID),advanceAmount:x.p.advanceAmount,handoffAmount:x.p.handoffAmount,feeMode:x.p.feeMode,outboundAdvance:x.p.handoffAmount-x.p.advanceAmount,goodsValue:num_(x.o.TotalAmount),returnFee:num_(x.o.ReturnFee)||APP.RETURN_FEE,profit:num_(x.o.ReturnCourierShare)||APP.RETURN_COURIER_SHARE,merchantAddress:orderArea_(x.o,'pickup'),addedMinutes:route.addedMinutes,physicalCount:route.physicalCount,returnOnly:!route.tripID,blocked:blocked,vip:isVipOrder_(x.o)});});
  return {offers:offers,note:offers.length?'':'مفيش نقل مرتجع مناسب لموقعك ومسارك دلوقتي.'};
}
function courierOfferReturnTransfer(data){data=data||{};const u=authRequireSession_(data.token,'courier');returnTransferRequirePolicy_();return withLock_(()=>{
  const o=getOrder_(data.orderID);returnTransferOpenOrder_(o);if(String(o.CourierID)!==String(u.UserID)||returnTransferCommitted_(o))throw new Error('العهدة مش معاك أو اتنقلت بالفعل.');
  const old=returnTransferRecord_(o);if(old&&old.cashReceivedAt)throw new Error('استلام الفلوس اتأكد. كمّل نقل العهدة أو تواصل بالإدارة.');if(old&&returnTransferLive_(old))throw new Error('فيه عرض نقل مفتوح بالفعل.');
  if(data.outboundFeeReceived!==true&&data.outboundFeeReceived!==false)throw new Error('حدد هل استلمت أجرة الذهاب فعلًا ولا لسه.');
  const point=returnTransferPoint_(data),a=returnTransferAdvance_(o),p={version:1,id:newID_('RTX'),sourceID:String(u.UserID),targetID:'',state:'Offered',createdAt:authNow_(),expiresAt:Date.now()+RT.OFFER_MS,meet:point,advanceAmount:a.amount,advanceBasis:a.basis,outboundDue:data.outboundFeeReceived?0:(num_(o.DeliveryFee)||APP.SHIPPING_FEE),outboundReceivedAt:data.outboundFeeReceived?authNow_():'',outboundReceivedBasis:data.outboundFeeReceived?'source-confirmed-already-received':'',attempts:0,feeMode:RT_FEE_MODE_};
  p.handoffAmount=round2_(p.advanceAmount+(p.feeMode==='goods_plus_outbound'?p.outboundDue:0));
  returnTransferSave_(o,p);return {success:true};});}
function courierCancelReturnTransfer(data){data=data||{};const u=authRequireSession_(data.token,'courier');return withLock_(()=>{const o=getOrder_(data.orderID),p=returnTransferRecord_(o);if(!p||p.id!==String(data.transferID)||p.sourceID!==String(u.UserID)&&!(p.state==='Accepted'&&p.targetID===String(u.UserID)))throw new Error('عرض النقل غير موجود.');if(p.cashReceivedAt||p.state==='Committed')throw new Error('مينفعش إلغاء النقل بعد تأكيد الفلوس أو نقل العهدة. تواصل بالإدارة لو فيه مشكلة.');p.state='Cancelled';p.cancelledAt=authNow_();returnTransferSave_(o,p);return {success:true};});}
function courierAcceptReturnTransfer(data){data=data||{};const u=authRequireSession_(data.token,'courier');courierRequireDocuments_(u);courierRequireDocsApproved_(u);returnTransferRequirePolicy_();return withLock_(()=>{
  ogDebtAcceptGate233_(authFindUserByID_(u.UserID));
  const all=readTable_(APP.SHEETS.ORDERS),o=all.find(x=>String(x.OrderID)===String(data.orderID)),p=returnTransferRecord_(o);if(!p||p.id!==String(data.transferID)||p.state!=='Offered'||!returnTransferLive_(p))throw new Error('العرض اتاخد أو انتهى. حدّث البيانات.');returnTransferValidate_(o,p);
  const summary=courierSummary_(u,all,readTable_(APP.SHEETS.RATINGS)),blocked=returnTransferCanReceive_(u,o,all,summary,courierGate_(all,u.UserID));if(blocked)throw new Error(blocked);
  if(data.safeCapacity!==true||round2_(data.handoffAmount)!==p.handoffAmount||(p.handoffAmount>p.advanceAmount&&data.outboundAdvanceAccepted!==true))throw new Error('راجع المبلغ الإجمالي والبضاعة وأجرة الذهاب المعروضة، وأكّد إن عندك مساحة آمنة للشحنة الإضافية.');
  const route=returnTransferPlan_(u,o,p,all);if(!route||Number(data.physicalCount)!==route.physicalCount)throw new Error('الموقع أو عدد عهداتك أو الطريق اتغيّر. حدّث العرض وراجع المساحة.');
  p.state='Accepted';p.targetID=String(u.UserID);p.acceptedAt=authNow_();p.targetTripID=route.tripID;p.capacityConfirmedAt=authNow_();p.capacityCount=route.physicalCount;p.addedMinutes=route.addedMinutes;
  returnTransferSave_(o,p);return {success:true};});}
function returnTransferCode_(o){let code='';for(let i=0;i<5;i++){code=String(1000+parseInt(Utilities.getUuid().replace(/-/g,'').slice(0,12),16)%9000);if(code!==String(o.ReturnOTP||'')&&code!==String(o.DeliveryCode||''))return code;}throw new Error('تعذر إصدار رمز جديد. حاول تاني.');}
function courierConfirmTransferCash(data){data=data||{};const u=authRequireSession_(data.token,'courier');returnTransferRequirePolicy_();return withLock_(()=>{
  const o=getOrder_(data.orderID),p=returnTransferRecord_(o);if(!p||p.id!==String(data.transferID)||p.sourceID!==String(u.UserID)||p.state!=='Accepted'||!p.targetID)throw new Error('نقل العهدة مش متاح للتأكيد.');returnTransferValidate_(o,p);
  if(!p.cashReceivedAt&&!returnTransferLive_(p))throw new Error('مهلة العرض انتهت قبل تأكيد الفلوس.');
  if(data.cashReceived!==true||round2_(data.handoffAmount)!==p.handoffAmount)throw new Error('أكد استلام إجمالي المبلغ المعروض فعلًا قبل إظهار الرمز.');
  const point=returnTransferPoint_(data);if(!p.cashReceivedAt){p.cashReceivedAt=authNow_();if(p.feeMode==='goods_plus_outbound'&&p.outboundDue>0){p.outboundReceivedAt=p.cashReceivedAt;p.outboundReceivedBasis='target-paid-source-at-custody-handoff';}p.cashReceiptNote=cleanText_(data.note,200);p.handoffPoint=point;}
  p.handoffPoint=point;p.meet=point;
  p.otp=returnTransferCode_(o);p.otpExpiresAt=Date.now()+RT.OTP_MS;p.attempts=0;returnTransferSave_(o,p);return {success:true};});}
function courierCommitReturnTransferCore_(data){data=data||{};const u=authRequireSession_(data.token,'courier');returnTransferRequirePolicy_();return withLock_(()=>{
  const all=readTable_(APP.SHEETS.ORDERS),o=all.find(x=>String(x.OrderID)===String(data.orderID)),p=returnTransferRecord_(o);
  if(!p||p.id!==String(data.transferID)||p.targetID!==String(u.UserID))throw new Error('العهدة مش مخصصة لحسابك.');if(p.state==='Committed'){returnTransferRepairTrips_(o,p);return {success:true,alreadyRecorded:true};}returnTransferValidate_(o,p);
  if(p.state!=='Accepted'||!p.cashReceivedAt)throw new Error('المندوب الأول لازم يأكد استلام فلوس البضاعة الأول.');if(Date.now()>Number(p.otpExpiresAt)||num_(p.attempts)>=RT.MAX_ATTEMPTS)throw new Error('رمز نقل العهدة انتهى أو اتوقف. اطلب من الأول يجدده.');
  const code=String(data.transferCode||'').trim();if(!/^\d{4}$/.test(code))throw new Error('اكتب رمز نقل العهدة 4 أرقام، مش رمز التاجر أو العميل.');
  if(code!==String(p.otp)){p.attempts=num_(p.attempts)+1;returnTransferSave_(o,p);throw new Error('رمز نقل العهدة مش صحيح. باقي '+(RT.MAX_ATTEMPTS-p.attempts)+' محاولات.');}
  const point=returnTransferPoint_(data);if(!p.handoffPoint||haversineKm_(point,p.handoffPoint)*1000>RT.MEET_METERS)throw new Error('لازم تكون عند مكان تسليم العهدة بموقع دقيق.');
  if(data.parcelReceived!==true||data.safeCapacity!==true||round2_(data.handoffAmount)!==p.handoffAmount)throw new Error('أكد استلام الشحنة وسداد الإجمالي المعروض ومساحة النقل الآمنة.');
  CacheService.getScriptCache().put('RTL_'+u.UserID,JSON.stringify(point),RT.LOCATION_SECONDS);
  // The money is already paid here, so nothing but the code and the place may block the handover.
  const route=ogSwTrip_(u,all),photoID=data.photo&&data.photo.data?saveProofImage_(data.photo,'return_transfer_'+p.id):'';
  let tripID=route.tripID;if(!tripID){
    if(!p.reservedTripID){p.reservedTripID=newID_('TRP');p.receiptPhotoFileID=photoID;returnTransferSave_(o,p);}
    tripID=p.reservedTripID;const existingTrip=readTable_(APP.SHEETS.TRIPS).find(t=>String(t.TripID)===tripID);
    if(existingTrip&&(String(existingTrip.CourierID)!==String(u.UserID)||String(existingTrip.Status)!=='Active'))throw new Error('رحلة نقل المرتجع محتاجة مراجعة الإدارة.');
    if(!existingTrip)appendStrict_(APP.SHEETS.TRIPS,{TripID:tripID,CourierID:u.UserID,TripName:nextTripName_(u.UserID),Status:'Active',CreatedAt:authNow_(),RoutePlan:JSON.stringify([]),RoutePlanUpdatedAt:authNow_()});
  }
  p.state='Committed';p.committedAt=authNow_();p.receiptPhotoFileID=photoID;p.otp='';p.targetTripID=tripID;p.receivedPhysicalCount=route.physicalCount+1;p.committedRouteKeys=route.plan.stops.filter(s=>s.key!=='x:'+p.id).map(s=>s.key);
  // Custody, advance reimbursement acknowledgement and carrier reference change together in this one row write.
  returnTransferSave_(o,p,{ReturnCarrierID:String(u.UserID),ReturnCarrierTripID:tripID,ReturnTransferAt:p.committedAt});
  returnTransferRepairTrips_(getOrder_(o.OrderID),p);return {success:true,tripID:tripID};});}

function returnTransferRepairTrips_(o,p){
  const trips=readTable_(APP.SHEETS.TRIPS),trip=trips.find(t=>String(t.TripID)===String(p.targetTripID)&&String(t.CourierID)===p.targetID);
  if(!trip)throw new Error('العهدة اتسجلت، لكن رحلة المرتجع محتاجة مراجعة الإدارة. ماتعيدش دفع أي مبلغ.');
  const all=readTable_(APP.SHEETS.ORDERS),physical=all.filter(x=>returnTransferCurrent_(x,p.targetID)&&dispatchOrderTripID_(x)===String(trip.TripID)&&dispatchPhysical_(x)).concat(all.filter(x=>String(x.CourierID)===p.targetID&&['Assigned','PickedUp'].includes(String(x.Status))&&String(x.TripID)===String(trip.TripID)));
  const nodes=dispatchNodes_(physical),wanted=nodes.stops.map(x=>x.key);let keys=[];try{keys=JSON.parse(String(trip.RoutePlan||'[]'));}catch(e){keys=[];}
  if(!Array.isArray(keys)||wanted.some(k=>!keys.includes(k))){
    const by={};nodes.stops.forEach(n=>by[n.key]=n);const merged=[];
    (Array.isArray(keys)&&keys.length?keys:(p.committedRouteKeys||[])).concat(wanted).forEach(k=>{if(by[k]&&!merged.includes(k))merged.push(k)});
    const good=dispatchValidSequence_(merged.map(k=>by[k]))?merged:wanted;
    updateRowWhere_(APP.SHEETS.TRIPS,t=>String(t.TripID)===String(trip.TripID),{RoutePlan:JSON.stringify(good),RoutePlanUpdatedAt:authNow_()});
  }
  refreshTripStatus_(o.TripID);refreshTripStatus_(p.targetTripID);if(p.reservedTripID&&p.reservedTripID!==p.targetTripID)refreshTripStatus_(p.reservedTripID);
}

// Retry-safe ledger use for transferred returns only. The existing wallet implementation is unchanged.
function returnTransferLedgerOnce_(o,p,userID,kind,amount,tripID,suffix){
  amount=round2_(amount);if(!(amount>0))return '';
  const ref='return-transfer:'+p.id+':'+suffix,rows=readTable_(APP.SHEETS.LEDGER).filter(r=>String(r.UserID)===String(userID)),hits=rows.filter(r=>String(r.Reference)===ref);
  p.moneyJournal=p.moneyJournal||{};let j=p.moneyJournal[suffix];
  if(hits.length>1)throw new Error('حركة المرتجع محتاجة مراجعة الإدارة. مفيش خصم جديد اتعمل.');
  if(hits.length){
    if(!j||j.userID!==String(userID)||j.kind!==kind||j.amount!==amount)throw new Error('بيانات حركة المرتجع محتاجة مراجعة الإدارة.');
    const index=rows.indexOf(hits[0]);let balance=j.beforeBalance,held=j.beforeHeld;
    for(const row of rows.slice(index)){
      const a=round2_(row.Amount),t=String(row.Type);
      if(t==='TOPUP')balance+=a;else if(t==='HOLD'){balance-=a;held+=a;}else if(t==='DEDUCT')held-=a;else if(t==='RELEASE'){held-=a;balance+=a;}else if(t==='CHARGE'||t==='RETURNFEE')balance-=a;else throw new Error('نوع حركة رصيد غير معروف. راجع الإدارة.');
      balance=round2_(balance);held=round2_(held);
      if(balance!==round2_(row.BalanceAfter)||held!==round2_(row.HeldAfter))throw new Error('تسلسل رصيد المرتجع محتاج مراجعة الإدارة. مفيش خصم مكرر اتعمل.');
    }
    const user=authFindUserByID_(userID);if(!user)throw new Error('حساب المندوب غير موجود.');
    if(round2_(user.Balance)!==balance||round2_(user.HeldBalance)!==held){
      if(index!==rows.length-1||round2_(user.Balance)!==j.beforeBalance||round2_(user.HeldBalance)!==j.beforeHeld)throw new Error('الرصيد محتاج مراجعة الإدارة قبل إكمال التأكيد. مفيش خصم جديد اتعمل.');
      // The ledger was appended but its matching balance write was interrupted. No later movement exists.
      authUpdateUser_(userID,{Balance:balance,HeldBalance:held,UpdatedAt:authNow_()});
      ogDebtReconcile233_(userID, balance);
    }
    return String(hits[0].LedgerID);
  }
  const before=authFindUserByID_(userID);if(!before)throw new Error('حساب المندوب غير موجود.');
  p.moneyJournal[suffix]={userID:String(userID),kind:kind,amount:amount,beforeBalance:round2_(before.Balance),beforeHeld:round2_(before.HeldBalance),startedAt:authNow_()};
  returnTransferSave_(o,p);
  const id=balanceMove_(userID,kind,amount,o.OrderID,tripID,ref);p.moneyJournal[suffix].ledgerID=id;returnTransferSave_(o,p);return id;
}
function returnTransferFinalize_(o,data){
  const p=returnTransferRecord_(o);returnTransferRequirePolicy_();if(!p||p.state!=='Committed')throw new Error('نقل المرتجع غير مكتمل.');
  const total=returnOwedToCourier_(o);
  if(!p.merchantCashReceivedAt||round2_(p.merchantCashAmount)!==total||data.cashPaid!==true||round2_(data.paidAmount)!==total)throw new Error('راجع إجمالي المرتجع وأكد سداد المبلغ للمندوب المستلم قبل التأكيد النهائي.');
  requireColumns_(APP.SHEETS.ORDERS,['ReturnFeeLedgerID','CommissionAccruedAt'].concat(RT_COLUMNS_));
  if(String(o.CommissionStatus)==='Held'){
    {const rtCommission_=commissionDeductAmount_(o);if(rtCommission_>0&&!commissionAlreadyDeducted_(o.OrderID,o.CourierID,'outbound-commission'))returnTransferLedgerOnce_(o,p,o.CourierID,'DEDUCT',rtCommission_,o.TripID,'outbound-commission');}
    returnTransferSave_(o,p,{CommissionStatus:'Deducted'});
  }
  const fee=returnTransferLedgerOnce_(o,p,p.targetID,'RETURNFEE',num_(o.ReturnPlatformShare)||APP.RETURN_PLATFORM_SHARE,p.targetTripID,'return-commission');
  p.finalizedAt=authNow_();returnTransferSave_(o,p,{MerchantReturnConfirmed:true,ReturnConfirmedAt:p.finalizedAt,ReturnFeeLedgerID:fee,CommissionStatus:String(o.CommissionStatus)==='Held'?'Deducted':o.CommissionStatus,CommissionAccruedAt:p.finalizedAt});
  refreshTripStatus_(o.TripID);refreshTripStatus_(p.targetTripID);return {success:true};
}
/** What this courier earned from a return the merchant confirmed: full / failed = delivery + return share, partial = return share only (its delivery is counted on its own). */
function courierReturnProfit_(o,id){
  if(!bool_(o.MerchantReturnConfirmed))return 0;
  if(String(o.Status)==='Returned')return returnTransferEarning_(o,id);
  if(String(o.Status)==='Delivered'&&String(o.PartialReturnState||'')==='Done'&&returnCarrierID_(o)===String(id))return (o.ReturnCourierShare===''||o.ReturnCourierShare===undefined)?APP.RETURN_COURIER_SHARE:num_(o.ReturnCourierShare);
  return 0;
}
/** One day's profit and finished orders of a courier: deliveries on their delivery day, returns on the day the merchant confirmed them. */
function courierDayProfit_(orders,id,day){
  const r={earn:0,done:0};
  orders.forEach(o=>{
    const mine=String(o.CourierID)===String(id);
    if(mine&&String(o.Status)==='Delivered'&&cairoDay_(o.DeliveredAt)===day){r.earn+=courierDeliveryProfit227_(o);r.done++;}
    if(o.ReturnConfirmedAt&&cairoDay_(o.ReturnConfirmedAt)===day){const p=courierReturnProfit_(o,id);r.earn+=p;if(p>0&&(String(o.Status)==='Returned'||!mine))r.done++;}
  });
  r.earn=round2_(r.earn);return r;
}
/** A cancelled order pays the courier only what was really added to his balance for it (his share of the merchant's cancel fine), otherwise nothing. */
function courierCancelShare_(o,id){
  return round2_(readTable_(APP.SHEETS.LEDGER).reduce((t,l)=>t+(String(l.OrderID)===String(o.OrderID)&&String(l.UserID)===String(id)&&String(l.Reference)==='merchant-cancel-fee-share'?num_(l.Amount):0),0));
}
function courierReturnShare_(o){return (o.ReturnCourierShare===''||o.ReturnCourierShare===undefined)?APP.RETURN_COURIER_SHARE:num_(o.ReturnCourierShare);}
function returnTransferEarning_(o,id){
  if(String(o.Status)!=='Returned')return 0;const p=returnTransferRecord_(o),carrier=returnCarrierID_(o);
  const delivery=courierDeliveryProfit227_(o),ret=(o.ReturnCourierShare===''||o.ReturnCourierShare===undefined)?APP.RETURN_COURIER_SHARE:num_(o.ReturnCourierShare);
  return round2_((String(o.CourierID)===String(id)?delivery:0)+(carrier===String(id)?ret:0));
}
function returnTransferBalanceGuard_(userID,reference){
  const ref=String(reference||'');
  for(const o of readTable_(APP.SHEETS.ORDERS)){
    const p=returnTransferRecord_(o);if(!p||p.state!=='Committed'||p.finalizedAt||!p.moneyJournal)continue;
    for(const key of Object.keys(p.moneyJournal)){const j=p.moneyJournal[key];if(j&&j.userID===String(userID)&&ref!=='return-transfer:'+p.id+':'+key)throw new Error('فيه تسوية مرتجع قيد الإكمال. اطلب من التاجر إعادة التأكيد أو تواصل بالإدارة قبل أي حركة رصيد جديدة.');}
  }
}

function merchantRateTransferredReturn(data){
  data=data||{};const u=authRequireSession_(data.token,'merchant'),kind=String(data.targetKind||''),stars=Number(data.stars),comment=String(data.comment||'').trim();
  if(!['outbound','return'].includes(kind)||!Number.isInteger(stars)||stars<1||stars>5||comment.length>500)throw new Error('راجع دور المندوب والتقييم من 1 إلى 5، والتعليق بحد أقصى 500 حرف.');
  return withLock_(()=>{
    const o=getOrder_(data.orderID),p=returnTransferRecord_(o);if(!o||String(o.MerchantID)!==String(u.UserID)||!p||p.state!=='Committed')throw new Error('التقييم متاح لصاحب الشحنة بعد تأكيد استلام المرتجع فقط.');
    // The old courier's mission ends the moment the transfer commits; the return carrier is rated after his part is settled.
    if(kind==='return'&&!bool_(o.MerchantReturnConfirmed))throw new Error('تقييم مندوب الرجوع متاح بعد تأكيد استلام المرتجع وتسويته.');
    const target=kind==='outbound'?p.sourceID:p.targetID;if(!target||p.sourceID===p.targetID)throw new Error('بيانات المناديب محتاجة مراجعة.');
    requireColumns_(APP.SHEETS.RATINGS,['Comment']);requireColumns_(APP.SHEETS.ORDERS,RT_COLUMNS_);
    const prior=readTable_(APP.SHEETS.RATINGS).some(r=>String(r.OrderID)===String(o.OrderID)&&String(r.RaterID)===String(u.UserID)&&String(r.TargetID)===target);
    if(!prior)appendStrict_(APP.SHEETS.RATINGS,{RatingID:newID_('RAT'),OrderID:o.OrderID,RaterID:u.UserID,RaterRole:u.Role,TargetID:target,Stars:stars,Comment:comment,CreatedAt:authNow_()});
    p[kind==='outbound'?'ratedOutbound':'ratedReturn']=true;returnTransferSave_(o,p,{MerchantRated:!!(p.ratedOutbound&&p.ratedReturn)});return {success:true,alreadyRecorded:prior};
  });
}

// Cairo business hours govern new customer work, never a shipment already in custody.
const OPERATING_HOURS_={zone:'Africa/Cairo',openHour:8,deliveryTargetHour:23};
function hoursClock_(at){
  const d=new Date(at===undefined?Date.now():at),day=Utilities.formatDate(d,OPERATING_HOURS_.zone,'yyyy-MM-dd'),hour=Number(Utilities.formatDate(d,OPERATING_HOURS_.zone,'HH'));
  const close=Utilities.parseDate(day+' 23:00',OPERATING_HOURS_.zone,'yyyy-MM-dd HH:mm').getTime();
  return {at:d.getTime(),day:day,hour:hour,closeAt:close,open:hour>=8&&d.getTime()<close};
}
function hoursAssertOpen_(){const c=hoursClock_();if(!c.open)throw new Error('الطلبات والرحلات الجديدة بتبدأ من الساعة 8 الصبح، وبنستهدف إنهاء التوصيل الساعة 11 بالليل بتوقيت مصر. الشحنات اللي خرجت للتوصيل والمرتجعات والتسويات بتفضل شغالة بشكل طبيعي.');return c;}
function hoursPoint_(data){const p=returnTransferPoint_(data);return {lat:p.lat,lng:p.lng,accuracy:p.accuracy};}
function hoursCreateCheck_(pickup,delivery,schedule,demoFallback){
  if(!schedule)hoursAssertOpen_();
  /* Night-scheduled orders are accepted; they move to the next 08:00 Cairo opening so they show and get delivered in working hours. */
  if(schedule){const c0=hoursClock_(new Date(schedule.iso).getTime());if(!c0.open){let day=c0.day,ms=Utilities.parseDate(day+' 08:00',OPERATING_HOURS_.zone,'yyyy-MM-dd HH:mm').getTime();if(c0.at>=c0.closeAt){ms+=86400000;day=Utilities.formatDate(new Date(ms),OPERATING_HOURS_.zone,'yyyy-MM-dd');}schedule.date=day;schedule.time='08:00';schedule.iso=new Date(ms).toISOString();schedule.shiftedFromNight=true;}}
  const start=schedule?new Date(schedule.iso).getTime():Date.now(),clock=hoursClock_(start);
  if(!clock.open)throw new Error('اختار موعد حجز يبدأ من 8 الصبح وقبل 11 بالليل بتوقيت مصر.');
  // Cached: the caller asks for the road before it takes the lock, and the same answer is reused for the couriers' offers.
  let road=pickup&&delivery?dispatchRoadCached_([{lat:pickup.lat,lng:pickup.lng},{lat:delivery.lat,lng:delivery.lng}]):null;
  // The road time here only answers "does it pass 11 PM". When the map service is busy or down the order is still saved, on a careful estimate (x1.5 at 25 km/h).
  if((!road||typeof road.seconds!=='number')&&pickup&&delivery){road={seconds:haversineKm_(pickup,delivery)*(demoFallback?1.3/30:1.5/25)*3600};}
  if(!road||typeof road.seconds!=='number'||!isFinite(road.seconds)||road.seconds<0)throw new Error('تعذر التحقق من وقت الطريق. الطلب الجديد لم يُحفظ، جرّب تاني.');
  const when=schedule?start:Date.now();
  if(when+road.seconds*1000>clock.closeAt)throw new Error('حتى الطريق المباشر من الاستلام للتسليم متوقع يعدّي 11 بالليل. اختار موعدًا مناسبًا ليوم تاني.');
  if(!schedule)hoursAssertOpen_();
}
function hoursCheckPlan_(plan,data){
  const clock=hoursAssertOpen_(),waits=data&&data.pickupWaits;
  if(!plan||!Array.isArray(plan.stops)||!Array.isArray(plan.legSeconds)||plan.legSeconds.length!==plan.stops.length||!waits||typeof waits!=='object'||Array.isArray(waits))throw new Error('راجع تقدير الطريق وانتظار كل مكان استلام قبل القبول.');
  let seconds=0,lastDelivery=0;const declared={};
  plan.stops.forEach((s,i)=>{
    const leg=plan.legSeconds[i];if(typeof leg!=='number'||!isFinite(leg)||leg<0)throw new Error('تقدير الطريق ناقص، لم يتم قبول شغل جديد.');seconds+=leg;
    if(s.type==='pickup'){
      const raw=waits[s.key],n=Number(raw);if(raw===undefined||raw===null||String(raw).trim()===''||!isFinite(n)||n<0)throw new Error('اكتب تقدير الانتظار المتبقي بالدقايق لكل مكان استلام، حتى لو 0.');
      declared[s.key]=n;seconds+=n*60;
    }
    if(s.type==='delivery')lastDelivery=Math.max(lastDelivery,seconds);
  });
  if(!lastDelivery&&!plan.stops.some(s=>s.type==='delivery'))throw new Error('اقتراح رحلة العملاء مفيهوش محطة تسليم.');
  if(clock.at+lastDelivery*1000>clock.closeAt)throw new Error('الطريق من موقعك الحالي وانتظار الاستلام وباقي التوصيلات متوقع يعدّوا 11 بالليل. الشغل الجديد ده مش هيتقبل، وكمّل شحناتك الحالية عادي.');
  return {version:1,checkedAt:new Date(clock.at).toISOString(),timezone:OPERATING_HOURS_.zone,deliveryTargetAt:new Date(clock.closeAt).toISOString(),estimatedLastDeliveryAt:new Date(clock.at+lastDelivery*1000).toISOString(),roadSeconds:plan.seconds,declaredPickupWaitMinutes:declared,estimateOnly:true,returnsMayContinueAfterTarget:true};
}
function returnTransferPendingHandshake_(orders,id,except){return orders.some(o=>{if(String(o.OrderID)===String(except||''))return false;const p=returnTransferRecord_(o);return p&&p.state==='Accepted'&&(p.targetID===String(id)||(p.sourceID===String(id)&&!!p.cashReceivedAt))&&(!!p.cashReceivedAt||returnTransferLive_(p));});}

// ---- Contact change (phone/email): password + email OTP, once per 7 days per field ----
function contactWeeklyCheck_(props, userID, field) {
  const WEEK = 7 * 24 * 3600 * 1000;
  const last = Number(props.getProperty("PE_" + userID + "_" + field) || 0);
  if (last && Date.now() - last < WEEK) {
    const days = Math.ceil((WEEK - (Date.now() - last)) / 86400000);
    throw new Error("اتعدّل الحقل ده قريب. تقدر تعدّله تاني بعد " + days + " يوم.");
  }
}
function contactRetiredKey_(field, value) { return "RETIRED_" + field + "_" + String(value).toLowerCase(); }
function merchantRequestContactChange(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const field = String(data.field || "");
  if (field !== "phone" && field !== "email") throw new Error("الحقل غير صحيح.");
  if (!authCheckPassword_(String(data.password || ""), user)) throw new Error("كلمة المرور غير صحيحة.");
  const props = PropertiesService.getScriptProperties();
  let value, sendTo;
  if (field === "phone") {
    value = authPhone_(String(data.value || "").trim());
    if (authStoredPhoneKey_(user.Phone) === value) throw new Error("ده نفس رقمك الحالي.");
    if (authFindUser_(value)) throw new Error("رقم الموبايل مسجل بالفعل.");
    if (!user.Email) throw new Error("مفيش بريد مسجل على حسابك. ابعت طلب تعديل للإدارة من الشكاوى.");
    sendTo = String(user.Email);
  } else {
    value = authEmail_(data.value);
    if (String(user.Email || "").toLowerCase() === value) throw new Error("ده نفس بريدك الحالي.");
    if (readTable_(APP.SHEETS.USERS).some(u => String(u.Email || "").toLowerCase() === value)) throw new Error("البريد الإلكتروني مسجل بالفعل.");
    sendTo = value;
  }
  contactWeeklyCheck_(props, user.UserID, field);
  const code = authOtpCreate_(user.UserID, "CHG_" + field);
  props.setProperty("PC_" + user.UserID + "_" + field, JSON.stringify({value: value, expiresAt: Date.now() + APP.AUTH.OTP_EXPIRY_MINUTES * 60000}));
  authSendEmailOTP_(sendTo, code, "CHANGE");
  return {success: true, maskedEmail: authMaskEmail_(sendTo)};
}
function merchantConfirmContactChange(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const field = String(data.field || "");
  if (field !== "phone" && field !== "email") throw new Error("الحقل غير صحيح.");
  const props = PropertiesService.getScriptProperties();
  authOtpVerify_(user.UserID, "CHG_" + field, String(data.code || "").trim());
  const raw = props.getProperty("PC_" + user.UserID + "_" + field);
  if (!raw) throw new Error("انتهت صلاحية الطلب. ابدأ من الأول.");
  const pending = JSON.parse(raw);
  if (Date.now() > Number(pending.expiresAt)) { props.deleteProperty("PC_" + user.UserID + "_" + field); throw new Error("انتهت صلاحية الطلب. ابدأ من الأول."); }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const fresh = authFindUserByID_(user.UserID);
    contactWeeklyCheck_(props, user.UserID, field);
    const value = pending.value;
    let old;
    if (field === "phone") {
      if (authFindUser_(value)) throw new Error("رقم الموبايل مسجل بالفعل.");
      old = authStoredPhoneKey_(fresh.Phone);
      authUpdateUser_(user.UserID, {Phone: value, UpdatedAt: authNow_()});
    } else {
      if (readTable_(APP.SHEETS.USERS).some(u => String(u.UserID) !== String(user.UserID) && String(u.Email || "").toLowerCase() === value)) throw new Error("البريد الإلكتروني مسجل بالفعل.");
      old = String(fresh.Email || "").toLowerCase();
      authUpdateUser_(user.UserID, {Email: value, UpdatedAt: authNow_()});
    }
    if (old) props.setProperty(contactRetiredKey_(field, old), String(user.UserID));
    props.setProperty("PE_" + user.UserID + "_" + field, String(Date.now()));
    props.deleteProperty("PC_" + user.UserID + "_" + field);
    if (field === "phone") {
      const keep = authSessionKey_(String(data.token));
      const all = props.getProperties();
      Object.keys(all).forEach(function (k) {
        if (k.indexOf("AUTH_SESSION_") !== 0 || k === keep) return;
        try { if (String(JSON.parse(all[k]).userID) === String(user.UserID)) authSessionDel_(props, k); } catch (e) {}
      });
    }
  } finally { lock.releaseLock(); }
  const after = authFindUserByID_(user.UserID);
  return {success: true, phone: after.Phone, email: after.Email};
}
// Personal -> merchant: same UserID, data/balance/orders/referral untouched, no new referral. Activates immediately (user's rule). Courier conversion is NOT here (unresolved product rule).
/** 82: الرجوع من تاجر لحساب شخصي — بشرط مفيش أوردرات شغالة والمحفظة صفر. */
function merchantDowngradeToPersonal(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  if (String(user.Role) !== "merchant") throw new Error("الحساب مش حساب تاجر.");
  if (!authCheckPassword_(String(data.password || ""), user)) throw new Error("كلمة المرور غير صحيحة.");
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const fresh = authFindUserByID_(user.UserID);
    if (!fresh || String(fresh.Role) !== "merchant") throw new Error("الحساب مش حساب تاجر.");
    const bal = num_(fresh.Balance), held = num_(fresh.HeldBalance);
    if (Math.abs(bal) > 0.009 || Math.abs(held) > 0.009) {
      throw new Error("محفظتك فيها " + round2_(bal + held) + " ج. لازم تكون صفر قبل الرجوع لحساب شخصي.");
    }
    const BUSY82 = ["New", "Offering", "Offered", "Assigned", "PickedUp", "Scheduled", "Pending"];
    const busy82 = readTable_(APP.SHEETS.ORDERS).filter(function (o) {
      return String(o.MerchantID) === String(fresh.UserID) && BUSY82.indexOf(String(o.Status)) > -1;
    });
    if (busy82.length) throw new Error("عندك " + busy82.length + " أوردر شغال. اقفلهم الأول وبعدين ارجع لحساب شخصي.");
    authUpdateUser_(fresh.UserID, {Role: "personal", UpdatedAt: authNow_()});
    const props = PropertiesService.getScriptProperties();
    const all = props.getProperties();
    Object.keys(all).forEach(function (k) {
      if (k.indexOf("AUTH_SESSION_") !== 0) return;
      try { const s = JSON.parse(all[k]); if (String(s.userID) === String(fresh.UserID)) { s.role = "personal"; authSessionPut_(props, k, JSON.stringify(s)); } } catch (e) {}
    });
  } finally { lock.releaseLock(); }
  return {success: true, role: "personal"};
}
function merchantUpgradeToMerchant(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  if (String(user.Role) !== "personal") throw new Error("الحساب تاجر بالفعل.");
  if (!authCheckPassword_(String(data.password || ""), user)) throw new Error("كلمة المرور غير صحيحة.");
  const storeName = String(data.storeName || "").trim();
  if (!storeName) throw new Error("اسم المتجر مطلوب.");
  if (storeName.length > 80) throw new Error("اسم المتجر طويل جدًا.");
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const fresh = authFindUserByID_(user.UserID);
    if (!fresh || String(fresh.Role) !== "personal") throw new Error("الحساب تاجر بالفعل.");
    authUpdateUser_(user.UserID, {Role: "merchant", StoreName: storeName, UpdatedAt: authNow_()});
    const props = PropertiesService.getScriptProperties();
    const all = props.getProperties();
    Object.keys(all).forEach(function (k) {
      if (k.indexOf("AUTH_SESSION_") !== 0) return;
      try { const s = JSON.parse(all[k]); if (String(s.userID) === String(user.UserID)) { s.role = "merchant"; authSessionPut_(props, k, JSON.stringify(s)); } } catch (e) {}
    });
  } finally { lock.releaseLock(); }
  return {success: true, user: authPublicUser_(authFindUserByID_(user.UserID))};
}
function phoneNorm_(v) {
  let s = String(v == null ? "" : v).trim();
  s = s.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
       .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
  s = s.replace(/[\s\-().\u200e\u200f\u202a-\u202e]/g, "");
  if (/^(?:\+|00)?201[0125][0-9]{8}$/.test(s)) s = "0" + s.replace(/^(?:\+|00)?20/, "");
  if (/^1[0125][0-9]{8}$/.test(s)) s = "0" + s;
  return s;
}

// ===== Order chat: sender (merchant/personal) <-> assigned courier. Text only, no phone numbers returned. =====
const CHAT_SHEET_ = "OrderChat";
const CHAT_HEADERS_ = ["MessageID", "OrderID", "SenderID", "SenderRole", "Body", "CreatedAt"];
const CHAT_MAX_LEN_ = 500;
const CHAT_MAX_PER_ORDER_ = 300;

function chatSide_(user, order) {
  if (!order) throw new Error("الأوردر غير موجود.");
  if ((user.Role === "merchant" || user.Role === "personal") && String(order.MerchantID) === String(user.UserID)) return "merchant";
  if (user.Role === "courier" && order.CourierID && String(order.CourierID) === String(user.UserID)) return "courier";
  throw new Error("غير مسموح لك بمحادثة هذا الأوردر.");
}

/** Open from courier acceptance until delivery or until the return reaches the merchant; read-only after. */
function chatIsOpen_(order) {
  const st = String(order.Status);
  if (!order.CourierID) return false;
  if (st === "Assigned" || st === "PickedUp") return true;
  if (st === "Delivered" && ["AwaitingHandoff", "AwaitingMerchantConfirm"].indexOf(String(order.PartialReturnState || "")) >= 0) return true;
  return st === "Returned" && !bool_(order.MerchantReturnConfirmed);
}

function chatEnsureSheet_() {
  const db = getDB_();
  let sh = db.getSheetByName(CHAT_SHEET_);
  if (!sh) {
    sh = db.insertSheet(CHAT_SHEET_);
    sh.appendRow(CHAT_HEADERS_);
  }
  return sh;
}

// The cached copy carries a version. A read that started before a send cannot put back an older copy,
// which used to hide a just-sent message for up to two minutes.
function chatVer_(orderID) { try { return String(CacheService.getScriptCache().get("og58cv:" + orderID) || "0"); } catch (e) { return "0"; } }
function chatVerBump_(orderID) { try { CacheService.getScriptCache().put("og58cv:" + orderID, String(Date.now()), 21600); } catch (e) {} }
function chatRows_(orderID) {
  const k58 = "og58c:" + orderID, c58 = og58Get_(k58), ver = chatVer_(orderID);
  if (c58 && c58.rows && String(c58.v || "0") === ver) return c58.rows;
  const rows58 = chatRowsRaw_(orderID);
  if (chatVer_(orderID) === ver) og58Put_(k58, {rows: rows58, v: ver}, 300);
  return rows58;
}
function chatRowsSet_(orderID, rows) {
  chatVerBump_(orderID);
  og58Put_("og58c:" + orderID, {rows: rows, v: chatVer_(orderID)}, 300);
}
// Last seen: kept in the cache only, so it costs no sheet write.
function ogSeen_(userID) {
  try {
    if (!userID) return;
    const c = CacheService.getScriptCache(), now = new Date().toISOString();
    c.put("ogSeen:" + userID, now, 21600);
    // Durable copy, written at most once every 10 minutes per user, so "last seen" still shows after the cache expires.
    if (!c.get("ogSeenP:" + userID)) { c.put("ogSeenP:" + userID, "1", 600); PropertiesService.getScriptProperties().setProperty("ogSeenAt:" + userID, now); }
  } catch (e) {}
}
function ogSeenAt_(userID) {
  try {
    if (!userID) return "";
    return String(CacheService.getScriptCache().get("ogSeen:" + userID) || PropertiesService.getScriptProperties().getProperty("ogSeenAt:" + userID) || "");
  } catch (e) { return ""; }
}
function chatRowsRaw_(orderID) {
  const sh = getDB_().getSheetByName(CHAT_SHEET_);
  if (!sh) return [];
  return readTable_(CHAT_SHEET_).filter(r => String(r.OrderID) === String(orderID));
}

function chatPeerReadAt_(peerID, orderID) {
  const k58 = "og58r:" + peerID + ":" + orderID, c58 = og58Get_(k58);
  if (c58) return c58.v;
  const v58 = chatPeerReadAtRaw_(peerID, orderID);
  og58Put_(k58, {v: v58}, 10);
  return v58;
}
function chatPeerReadAtRaw_(peerID, orderID) {
  const sh = getDB_().getSheetByName(CHAT_READS_SHEET_);
  if (!sh || sh.getLastRow() < 2) return "";
  const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues();
  for (let i = vals.length - 1; i >= 0; i--) {
    if (String(vals[i][0]) === String(peerID) && String(vals[i][1]) === String(orderID)) return String(vals[i][2] || "");
  }
  return "";
}
function chatPeerReceivedAt_(peerID, orderID) {
  const k = "og58v:" + peerID + ":" + orderID, c = og58Get_(k);
  if (c) return c.v;
  const v = chatPeerReceivedAtRaw_(peerID, orderID);
  og58Put_(k, {v: v}, 10);
  return v;
}
function chatPeerReceivedAtRaw_(peerID, orderID) {
  try {
    const sh = getDB_().getSheetByName(CHAT_READS_SHEET_);
    if (!sh || sh.getLastRow() < 2 || sh.getLastColumn() < 4) return "";
    const vals = sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues();
    for (let i = vals.length - 1; i >= 0; i--) {
      if (String(vals[i][0]) === String(peerID) && String(vals[i][1]) === String(orderID)) return String(vals[i][3] || "");
    }
  } catch (e) {}
  return "";
}
function chatPeerUser_(user, order) {
  const pid = chatSide_(user, order) === "merchant" ? order.CourierID : order.MerchantID;
  return pid ? authFindUserByID_(String(pid)) : null;
}
/** Peer photo, fetched once per chat open by the client (kept out of the 6 s poll). */
function chatPeerInfo(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const order = getOrder_(data.orderID);
  chatSide_(user, order);
  const peer = chatPeerUser_(user, order);
  let mine = "";
  try { mine = chatPeerPhoto_(user); } catch (e) {}
  return {success: true, photo: chatPeerPhoto_(peer), myPhoto: mine};
}
function chatView_(rows, user, order) {
  const peer = chatSide_(user, order) === "merchant" ? "المندوب" : "صاحب الأوردر";
  let peerName = "", peerStore = "", peerRole = "", peerReadAt = "", peerReceivedAt = "", peerSeenAt = "", peerPhone = "", peerVerified = false;
  try {
    const pid = chatSide_(user, order) === "merchant" ? order.CourierID : order.MerchantID;
    const pu = pid ? (og58User_(String(pid)) || authFindUserByID_(String(pid))) : null;
    if (pu) {
      peerName = String(pu.Name || ""); peerRole = String(pu.Role || ""); peerVerified = pu.Papers === true || courierVerified_(pu);
      if (peerRole !== "courier") peerStore = String(pu.StoreName || "");
      peerReadAt = chatPeerReadAt_(pu.UserID, order.OrderID); peerReceivedAt = chatPeerReceivedAt_(pu.UserID, order.OrderID);
      peerSeenAt = ogSeenAt_(pu.UserID);
      // The cached "seen" time expires after 6 hours: fall back to the peer's last read or last message so "last seen" is not blank.
      if (!peerSeenAt) {
        let fb = peerReadAt || "", fbT = Date.parse(String(fb).replace(" ", "T")) || 0;
        rows.forEach(r => { if (String(r.SenderID) === String(pu.UserID)) { const t = Date.parse(String(r.CreatedAt || "").replace(" ", "T")) || 0; if (t > fbT) { fbT = t; fb = String(r.CreatedAt); } } });
        peerSeenAt = fb;
      }
      if (chatSide_(user, order) === "merchant") peerPhone = String(pu.Phone || "");
      // A message the peer has read was received too; a peer seen after a message got it.
      if (peerReadAt && (!peerReceivedAt || peerReadAt > peerReceivedAt)) peerReceivedAt = peerReadAt;
      if (peerSeenAt && (!peerReceivedAt || peerSeenAt > peerReceivedAt)) peerReceivedAt = peerSeenAt;
    }
  } catch (e) {}
  return {
    success: true,
    open: chatIsOpen_(order),
    peer: peer,
    peerVerified: peerVerified, peerName: peerName, peerStore: peerStore, peerRole: peerRole, peerReadAt: peerReadAt, peerReceivedAt: peerReceivedAt, peerSeenAt: peerSeenAt, peerPhone: peerPhone, serverNow: new Date().toISOString(),
    messages: rows.filter(r => ["customer", "courier-cust", "merchant-cust"].indexOf(String(r.SenderRole || "")) < 0).slice(-100).map(r => ({
      id: String(r.MessageID), mine: String(r.SenderID) === String(user.UserID), role: String(r.SenderRole || ""),
      text: String(r.Body || "").trim(), at: String(r.CreatedAt || "")
    }))
  };
}

function og58Get_(k) { try { const v = CacheService.getScriptCache().get(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
function og58Put_(k, o, ttl) { try { const s = JSON.stringify(o); if (s.length < 90000) CacheService.getScriptCache().put(k, s, ttl); } catch (e) {} }
function og58Del_(orderID) { try { CacheService.getScriptCache().remove("og58c:" + orderID); } catch (e) {} }
function og58User_(id) {
  let u = og58Get_("og58u:" + id);
  if (u && u.Phone !== undefined) return u;
  const r = authFindUserByID_(id);
  if (!r) return null;
  u = {UserID: r.UserID, Role: r.Role, Name: r.Name, StoreName: r.StoreName, AccountStatus: r.AccountStatus, Verified: r.Verified, Phone: r.Phone, Papers: courierVerified_(r)};
  og58Put_("og58u:" + id, u, 300);
  return u;
}
function og58Ctx_(data) {
  try {
    const token = String(data.token || "");
    if (token.length < 40) return null;
    const raw = authSessionRead_(authSessionKey_(token));
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (Date.now() > Number(session.expiresAt)) return null;
    const user = og58User_(session.userID);
    if (!user || user.AccountStatus !== "Active" || String(user.Verified).toLowerCase() !== "true" || String(user.Role) !== String(session.role)) return null;
    let order = og58Get_("og58o:" + data.orderID);
    if (!order) {
      const o = getOrder_(data.orderID);
      if (!o) return null;
      order = {OrderID: o.OrderID, MerchantID: o.MerchantID, CourierID: o.CourierID, Status: o.Status, MerchantReturnConfirmed: o.MerchantReturnConfirmed};
      og58Put_("og58o:" + data.orderID, order, 20);
    }
    const peers = [user];
    const pid = (String(order.MerchantID) === String(user.UserID)) ? order.CourierID : order.MerchantID;
    if (pid) { const p = og58User_(pid); if (p) peers.push(p); }
    return {user: user, order: order, peers: peers};
  } catch (e) { return null; }
}
function chatList(data) {
  data = data || {};
  const x = og58Ctx_(data);
  if (x) {
    const prev = ogReadScope211_;
    ogReadScope211_ = {};
    ogReadScope211_[APP.SHEETS.USERS] = x.peers;
    try {
      chatSide_(x.user, x.order);
      ogSeen_(x.user.UserID);
      const rows = chatRows_(x.order.OrderID);
      chatStampIfNew_(x.user.UserID, x.order.OrderID, rows, !data.peek);
      return chatView_(rows, x.user, x.order);
    } finally { ogReadScope211_ = prev; }
  }
  return courierReadScope211_(chatListRaw_)(data);
}
function chatListRaw_(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const order = getOrder_(data.orderID);
  chatSide_(user, order);
  ogSeen_(user.UserID);
  const rows = chatRows_(order.OrderID);
  chatStampIfNew_(user.UserID, order.OrderID, rows, !data.peek);
  return chatView_(rows, user, order);
}
// Writes the read (or received) stamp only when the other side sent something newer than the last stamp,
// instead of a sheet write on every 4-second poll.
function chatStampIfNew_(userID, orderID, rows, read) {
  try {
    let last = "";
    for (let i = rows.length - 1; i >= 0; i--) { if (String(rows[i].SenderID) !== String(userID)) { last = String(rows[i].CreatedAt || ""); break; } }
    if (!last) return;
    const k = "og58w:" + (read ? "r:" : "v:") + userID + ":" + orderID, c = og58Get_(k);
    if (c && String(c.v) >= last) return;
    if (read) chatReadSet_(userID, orderID); else chatReceivedSet_(userID, orderID);
    og58Put_(k, {v: last}, 21600);
    try { CacheService.getScriptCache().removeAll(["og58r:" + userID + ":" + orderID, "og58v:" + userID + ":" + orderID]); } catch (e) {}
  } catch (e) {}
}

function chatSend(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  let text = String(data.text || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!text) throw new Error("اكتب رسالة.");
  if (text.length > CHAT_MAX_LEN_) throw new Error("الرسالة بحد أقصى " + CHAT_MAX_LEN_ + " حرف.");
  let pushOrder = null, pushText = "";
  const view = withLock_(() => {
    const order = getOrder_(data.orderID);
    chatSide_(user, order);
    if (!order.CourierID) throw new Error("المحادثة بتفتح لما مندوب يقبل الأوردر.");
    if (!chatIsOpen_(order)) throw new Error("المحادثة اتقفلت بعد انتهاء الأوردر. تقدر تقراها بس.");
    const rows = chatRows_(order.OrderID);
    if (rows.length >= CHAT_MAX_PER_ORDER_) throw new Error("وصلت للحد الأقصى لرسائل المحادثة دي.");
    chatEnsureSheet_();
    const safe = /^[=+\-@]/.test(text) ? " " + text : text;
    rows.push(appendStrict_(CHAT_SHEET_, {
      MessageID: newID_("MSG"), OrderID: order.OrderID, SenderID: user.UserID,
      SenderRole: user.Role, Body: safe, CreatedAt: authNow_()
    }));
    chatRowsSet_(order.OrderID, rows);
    ogSeen_(user.UserID);
    pushOrder = order; pushText = text;
    return chatView_(rows, user, order);
  });
  if (pushOrder) {
    if (data.noPush) { chatPqAdd_(pushOrder.OrderID, user.Role, pushText); chatPqArm_(); }
    else chatPushNotify_(pushOrder, user, pushText);
  }
  return view;
}

// Push is sent by a separate fire-and-forget call so the send returns right after the sheet write.
function chatPush(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const order = getOrder_(data.orderID);
  chatSide_(user, order);
  const t = String(data.text || "").slice(0, 200);
  chatPushNotify_(order, user, t);
  chatPqTake_(order.OrderID, t);
  return true;
}

// ===== durable chat push queue =====
// chatSend queues the push when the client sends it separately (noPush). If the sender closes the app
// before the instant chatPush lands, the 1-minute trigger still fires the notification.
const CHAT_PQ_KEY_ = "ChatPushQueue";
function chatPqRead_() {
  try {
    const raw = PropertiesService.getScriptProperties().getProperty(CHAT_PQ_KEY_);
    const a = raw ? JSON.parse(raw) : [];
    return Array.isArray(a) ? a : [];
  } catch (e) { return []; }
}
function chatPqWrite_(a) {
  try { PropertiesService.getScriptProperties().setProperty(CHAT_PQ_KEY_, JSON.stringify(a.slice(-40))); } catch (e) {}
}
function chatPqAdd_(orderID, role, text) {
  try {
    const a = chatPqRead_();
    const t = String(text || "").slice(0, 200);
    if (a.some(x => x.o === String(orderID) && x.t === t && Date.now() - Number(x.at || 0) < 120000)) return;
    a.push({ o: String(orderID), r: String(role || ""), t: t, at: Date.now() });
    chatPqWrite_(a);
  } catch (e) {}
}
function chatPqTake_(orderID, text) {
  try {
    const a = chatPqRead_();
    const t = String(text || "").slice(0, 200);
    const i = a.findIndex(x => x.o === String(orderID) && x.t === t);
    if (i >= 0) { a.splice(i, 1); chatPqWrite_(a); }
  } catch (e) {}
}
function chatPushFlush() {
  try { cashAskRemind_(); } catch (e) {}
  let lock = null;
  try { lock = LockService.getScriptLock(); if (!lock.tryLock(5000)) return 0; } catch (e) { return 0; }
  try {
    const a = chatPqRead_(), now = Date.now(), keep = [];
    let sent = 0;
    a.forEach(x => {
      if (now - Number(x.at || 0) < 8000) { keep.push(x); return; }   // let the instant client push go first
      try { chatPushNotify_(getOrder_(x.o), { Role: x.r }, x.t); sent++; } catch (e) { }
    });
    chatPqWrite_(keep);
    return sent;
  } finally { try { lock.releaseLock(); } catch (e) {} }
}
function chatPqArm_() {
  try {
    const sp = PropertiesService.getScriptProperties();
    if (sp.getProperty("ChatPushArmed") === "1") return;
    const has = ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === "chatPushFlush");
    if (!has) ScriptApp.newTrigger("chatPushFlush").timeBased().everyMinutes(1).create();
    sp.setProperty("ChatPushArmed", "1");
  } catch (e) {}
}

// ===== Courier reviewed profile changes (name, phone, payout). Nothing is written to Users until the admin approves; a name request is checked against the uploaded ID. The request waits for the admin; only approval writes Users. =====
// The weekly limit counts from the admin approval time (user's answer, 24 Nov 12:26). Same PE_ key as the merchant edits.
const PR_SHEET_ = "ProfileRequests";
const PR_HEADERS_ = ["RequestID", "UserID", "Field", "NewValue", "NewMethod", "Status", "CreatedAt", "ReviewedAt", "ReviewNote"];
function prEnsureSheet_() {
  const db = getDB_();
  let sh = db.getSheetByName(PR_SHEET_);
  if (!sh) {
    sh = db.insertSheet(PR_SHEET_);
    sh.appendRow(PR_HEADERS_);
    sh.getRange(1, 4, sh.getMaxRows(), 1).setNumberFormat("@");
  }
  return sh;
}
function prRows_() {
  const sh = getDB_().getSheetByName(PR_SHEET_);
  if (!sh || sh.getLastRow() < 2) return [];
  return readTable_(PR_SHEET_);
}
function prNormalize_(field, data) {
  if (field === "phone") {
    const v = authPhone_(String(data.value || "").trim());
    return {value: v, method: ""};
  }
  if (field === "name") {
    const n = cleanText_(data.value, 60);
    if (n.length < 2) throw new Error("الاسم لازم يكون حرفين على الأقل.");
    return {value: n, method: ""};
  }
  if (field === "payout") {
    const method = String(data.payoutMethod || "").trim();
    if (!["instapay", "wallet"].includes(method)) throw new Error("اختر وسيلة الاستلام: إنستا باي أو محفظة.");
    const account = method === "wallet" ? phoneNorm_(data.value) : cleanText_(data.value, 120);
    if (!account) throw new Error("بيانات الحساب مطلوبة.");
    if (method === "wallet" && !/^01[0125][0-9]{8}$/.test(account)) throw new Error("رقم المحفظة غير صحيح.");
    const recipientName=cleanText_(data.payoutRecipientName,120);if(!recipientName)throw new Error("اسم حساب استلام البونص والجوائز مطلوب.");return {value: account, method: method,recipientName:recipientName};
  }
  throw new Error("الحقل غير صحيح.");
}
function courierRequestProfileChange(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const field = String(data.field || "");
  const n = prNormalize_(field, data);
  return withLock_(() => {
    const props = PropertiesService.getScriptProperties();
    if (field === "name") {
      if (String(user.Name || "").trim() === n.value) throw new Error("ده نفس اسمك الحالي.");
    } else if (field === "phone") {
      if (authStoredPhoneKey_(user.Phone) === n.value) throw new Error("ده نفس رقمك الحالي.");
      if (authFindUser_(n.value)) throw new Error("رقم الموبايل مسجل بالفعل.");
    } else if (String(user.PayoutMethod || "") === n.method && String(user.PayoutAccount || "") === n.value && String((courierDossierRead_(user.UserID)||{}).payoutRecipientName||"")===n.recipientName) {
      throw new Error("دي نفس بيانات الاستلام الحالية.");
    }
    contactWeeklyCheck_(props, user.UserID, field);
    prEnsureSheet_();
    const rows = prRows_();
    if (rows.some(r => String(r.UserID) === String(user.UserID) && String(r.Field) === field && r.Status === "Pending")) {
      throw new Error("عندك طلب تعديل قيد المراجعة لنفس البيانات.");
    }
    if (field === "phone" && rows.some(r => r.Field === "phone" && r.Status === "Pending" && String(r.NewValue) === n.value)) {
      throw new Error("رقم الموبايل مسجل بالفعل.");
    }
    const id = newID_("PRQ");
    if(field==="payout")props.setProperty(prReceiptKey_(id),JSON.stringify({userID:String(user.UserID),recipientName:n.recipientName,method:n.method,account:n.value}));
    try{appendStrict_(PR_SHEET_, {RequestID: id, UserID: user.UserID, Field: field, NewValue: n.value, NewMethod: n.method, Status: "Pending", CreatedAt: authNow_(), ReviewedAt: "", ReviewNote: ""});}catch(e){throw e;}
    return {success: true, requestID: id};
  });
}
/** The courier's own latest request per field, plus when the next change is allowed. */
function courierProfileRequests(data) {
  const user = authRequireSession_((data || {}).token, "courier");
  const props = PropertiesService.getScriptProperties();
  const WEEK = 7 * 24 * 3600 * 1000;
  const mine = prRows_().filter(r => String(r.UserID) === String(user.UserID));
  const out = {};
  ["name", "phone", "payout"].forEach(function (f) {
    const list = mine.filter(r => String(r.Field) === f);
    const last = list.length ? list[list.length - 1] : null;
    const at = Number(props.getProperty("PE_" + user.UserID + "_" + f) || 0);
    out[f] = {
      status: last ? String(last.Status) : "",
      note: last && last.Status === "Rejected" ? String(last.ReviewNote || "") : "",
      nextAllowedInDays: at && Date.now() - at < WEEK ? Math.ceil((WEEK - (Date.now() - at)) / 86400000) : 0
    };
  });
  return {success: true, requests: out};
}
function adminListProfileRequests() {
  adminGuard_();
  const users = usersById_();
  const list = prRows_().filter(r => r.Status === "Pending").map(r => ({
    requestID: r.RequestID, courier: users[String(r.UserID)] ? users[String(r.UserID)].Name : r.UserID,
    field: r.Field, newValue: r.NewValue, newMethod: r.NewMethod,receiptName:r.Field==="payout"?prReceiptPreview_(r):"",currentReceiptName:r.Field==="payout"?String((courierDossierRead_(r.UserID)||{}).payoutRecipientName||""):"", createdAt: r.CreatedAt,
    currentName: users[String(r.UserID)] ? users[String(r.UserID)].Name : "",
    idFront: r.Field === "name" && users[String(r.UserID)] ? users[String(r.UserID)].IDFrontURL || "" : "",
    idBack: r.Field === "name" && users[String(r.UserID)] ? users[String(r.UserID)].IDBackURL || "" : ""
  }));
  Logger.log(JSON.stringify(list, null, 2));
  return list;
}
/** For a name request the admin must pass idChecked=true after comparing the new name with the ID images (adminListProfileRequests shows the links). Nothing here verifies the ID automatically. */
function adminApproveProfileRequest(requestID, idChecked) {
  adminGuard_();
  return withLock_(() => {
    const r = prRows_().find(x => String(x.RequestID) === String(requestID));
    if (!r) throw new Error("الطلب غير موجود.");
    if(r.Field==="payout")return prApproveReceipt_(r);
    if (r.Status !== "Pending") throw new Error("الطلب ليس قيد المراجعة. حالته: " + r.Status);
    const props = PropertiesService.getScriptProperties();
    const u = authFindUserByID_(r.UserID);
    if (!u) throw new Error("الحساب غير موجود.");
    if (r.Field === "name" && (!String(u.IDFrontURL || "").trim() || !String(u.IDBackURL || "").trim())) throw new Error("مفيش صورة بطاقة (وش وضهر) على الحساب، فمينفعش تتم المقارنة.");
    if (r.Field === "name" && idChecked !== true) throw new Error("قارني الاسم الجديد بصورة البطاقة أولًا، ثم شغّلي الدالة مع idChecked=true.");
    if (r.Field === "phone") {
      const v = authPhone_(String(r.NewValue));
      if (authFindUser_(v)) throw new Error("رقم الموبايل مسجل بالفعل لحساب آخر.");
      const old = authStoredPhoneKey_(u.Phone);
      authUpdateUser_(u.UserID, {Phone: v, UpdatedAt: authNow_()});
      if (old) props.setProperty(contactRetiredKey_("phone", old), String(u.UserID));
      const all = props.getProperties();
      Object.keys(all).forEach(function (k) {
        if (k.indexOf("AUTH_SESSION_") !== 0) return;
        try { if (String(JSON.parse(all[k]).userID) === String(u.UserID)) authSessionDel_(props, k); } catch (e) {}
      });
    } else if (r.Field === "name") {
      authUpdateUser_(u.UserID, {Name: cleanText_(r.NewValue, 60), UpdatedAt: authNow_()});
    } else if (r.Field === "payout") {
      const receipt=prReceiptRead_(r),dossier=courierDossierRead_(u.UserID);if(!dossier)throw new Error("ملف المندوب غير موجود. تواصل مع الإدارة.");
      authUpdateUser_(u.UserID, {PayoutMethod: String(r.NewMethod), PayoutAccount: String(r.NewValue), UpdatedAt: authNow_()});
      dossier.payoutRecipientName=receipt.recipientName;props.setProperty(courierDossierKey_(u.UserID),JSON.stringify(dossier));
    } else throw new Error("نوع الطلب غير صحيح.");
    props.setProperty("PE_" + u.UserID + "_" + r.Field, String(Date.now()));
    updateRowWhere_(PR_SHEET_, x => String(x.RequestID) === String(requestID), {Status: "Approved", ReviewedAt: authNow_()});
    Logger.log("تمت الموافقة: " + requestID + " | " + r.Field);
    return {requestID: requestID, field: r.Field};
  });
}
function adminRejectProfileRequest(requestID, note) {
  adminGuard_();
  return withLock_(() => {
    const r = prRows_().find(x => String(x.RequestID) === String(requestID));
    if (!r) throw new Error("الطلب غير موجود.");
    if(r.Field==="payout"&&PropertiesService.getScriptProperties().getProperty(prReceiptKey_(r.RequestID)+"_APPLY"))throw new Error("بدأ تنفيذ الموافقة. أعد محاولة الموافقة لاستكمالها.");
    if (r.Status !== "Pending") throw new Error("الطلب ليس قيد المراجعة. حالته: " + r.Status);
    updateRowWhere_(PR_SHEET_, x => String(x.RequestID) === String(requestID), {Status: "Rejected", ReviewedAt: authNow_(), ReviewNote: cleanText_(note, 200)});
    return true;
  });
}
// For a name request change the second argument to true only after you compared the name with the ID images.
// Read-only history for the authenticated courier. No submission or admin effects.
function courierGetComplaintHistory(data) {
  const user = authRequireSession_((data || {}).token, "courier");
  ensureColumns_(APP.SHEETS.COMPLAINTS, ["AttachmentURLs", "ThreadJSON", "SeenAt"]);
  const complaints = readTable_(APP.SHEETS.COMPLAINTS)
    .filter(c => String(c.UserID) === String(user.UserID))
    .sort((a,b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)))
    .map(c => {
      const thread = complaintThread_(c);
      const st = String(c.Status || "Open"), closed = st === "Closed" || st === "Resolved";
      return {ComplaintID:c.ComplaintID,Category:c.Category,Reason:c.Reason,Title:String(c.Reason || c.Category || ""),OrderID:c.OrderID,Description:c.Description,Status:st,AdminReply:c.AdminReply,CreatedAt:c.CreatedAt,UpdatedAt:c.UpdatedAt||"",SeenAt:c.SeenAt||"",Decision:c.Decision||"",DecisionNote:c.DecisionNote||"",
        state: closed ? "done" : (String(c.AdminReply || "").trim() || thread.some(t => t.who === "a") ? "progress" : "review"),
        files: String(c.AttachmentURLs || "").split(/[\n,]+/).filter(Boolean).length, thread: thread};
    });
  let orders = [];
  if (!(data || {}).noOrders) orders = readTable_(APP.SHEETS.ORDERS).filter(o => String(o.CourierID) === String(user.UserID))
    .sort((a,b) => String(b.CreatedAt || "").localeCompare(String(a.CreatedAt || ""))).slice(0, 30)
    .map(o => ({id: String(o.OrderID), label: String(o.OrderID)}));
  return {success:true,complaints:complaints,orders:orders};
}

function courierComplaintReply(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const text = cleanText_(data.text, 500);
  if (!text) throw new Error("اكتب ردك.");
  ensureColumns_(APP.SHEETS.COMPLAINTS, ["ThreadJSON"]);
  return withLock_(() => {
    const c = readTable_(APP.SHEETS.COMPLAINTS).find(x => String(x.ComplaintID) === String(data.complaintID) && String(x.UserID) === String(user.UserID));
    if (!c) throw new Error("الشكوى غير موجودة.");
    const th = complaintThread_(c), now = authNow_();
    th.push({who: "c", text: text, at: now});
    updateRowWhere_(APP.SHEETS.COMPLAINTS, x => String(x.ComplaintID) === String(c.ComplaintID), {
      ThreadJSON: JSON.stringify(th.slice(-30)), Status: "Open",
      Description: cleanText_(String(c.Description || "") + "\n— رد المندوب: " + text, 1000), UpdatedAt: now
    });
    return {success: true, thread: th};
  });
}

function courierComplaintFile(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const c = readTable_(APP.SHEETS.COMPLAINTS).find(x => String(x.ComplaintID) === String(data.complaintID) && String(x.UserID) === String(user.UserID));
  if (!c) throw new Error("الشكوى غير موجودة.");
  const ids = String(c.AttachmentURLs || "").split(/[\n,]+/).map(u => { const m = String(u).match(/\/d\/([A-Za-z0-9_-]{10,})/); return m ? m[1] : ""; }).filter(Boolean);
  const id = ids[Number(data.index) || 0];
  if (!id) throw new Error("مفيش مرفق.");
  const blob = DriveApp.getFileById(id).getBlob();
  if (String(blob.getContentType()).indexOf("image/") !== 0) throw new Error("ملف غير مدعوم.");
  return {success: true, dataUrl: "data:" + blob.getContentType() + ";base64," + Utilities.base64Encode(blob.getBytes())};
}

// Shared courier vehicle dossier. Private helpers only.
const COURIER_VEHICLE_FILES_ = ['vehicleLicenseFront','vehicleLicenseBack','drivingLicenseFront','drivingLicenseBack'];
function courierVehicleLight_(t){return t==='bicycle'||t==='walk';}
const COURIER_DOC_BASE_ = [{k:'photo',l:'صورة شخصية',s:'وش واضح'},{k:'idFront',l:'البطاقة · الوش',s:'صورة واضحة'},{k:'idBack',l:'البطاقة · الضهر',s:'صورة واضحة'},{k:'video',l:'فيديو سيلفي',s:'10 ثواني'}];
const COURIER_DOC_VEH_ = [{k:'vehiclePhotoFront',l:'المركبة من قدام',s:'واضح فيها اللوحة'},{k:'vehiclePhotoBack',l:'المركبة من ورا',s:'واضح فيها اللوحة'}];
const COURIER_DOC_EXTRA_ = [{k:'vehicleLicenseFront',l:'رخصة المركبة · الوش',s:'صورة واضحة',veh:true,lic:true},{k:'vehicleLicenseBack',l:'رخصة المركبة · الضهر',s:'صورة واضحة',veh:true,lic:true},{k:'drivingLicenseFront',l:'رخصة القيادة · الوش',s:'صورة واضحة',veh:true,lic:true},{k:'drivingLicenseBack',l:'رخصة القيادة · الضهر',s:'صورة واضحة',veh:true,lic:true}];
function courierDocExtraFor_(t){return COURIER_DOC_EXTRA_.filter(function(x){return x.veh&&!(x.lic&&courierVehicleLight_(t))});} // extra required items (for example the licenses) are added here as {k,l,s,veh:true}
function courierVehicleFiles_(t){return (!t||t==='walk')?[]:COURIER_DOC_VEH_.map(function(x){return x.k}).concat(courierDocExtraFor_(t).map(function(x){return x.k}));}
function courierDocList_(u){const d=courierDossierRead_(u.UserID)||{},vh=d.vehicle||{},docs=vh.docs||{},ok=d.docsOk||{},nw=d.docsNew||{},legacy=d.docsModel!==2;const present={photo:!!u.PhotoURL,idFront:!!u.IDFrontURL,idBack:!!u.IDBackURL,video:!!u.SelfieVideoURL};const defs=COURIER_DOC_BASE_.map(function(x){return Object.assign({group:'id'},x)}).concat(COURIER_DOC_EXTRA_.filter(function(x){return !x.veh&&!x.veh}).map(function(x){return Object.assign({group:'id'},x)}));if(vh.type&&vh.type!=='walk')COURIER_DOC_VEH_.concat(courierDocExtraFor_(vh.type)).forEach(function(x){defs.push(Object.assign({group:'veh'},x))});return defs.map(function(x){const has=present[x.k]!==undefined?present[x.k]:!!docs[x.k];const good=ok[x.k]===true||(legacy&&!nw[x.k]);return {key:x.k,label:x.l,sub:x.s,group:x.group,state:(!has||(d.docsRejected||{})[x.k]===true)?'missing':(good?'done':'review')};});}
function courierVehicleValidate_(data) {
  data = data || {};
  const v = {};
  if (!['car','motorcycle','truck','tricycle','bicycle','walk'].includes(String(data.vehicleType || ''))) throw new Error('اختار وسيلة التوصيل.');
  v.type = String(data.vehicleType);
  (courierVehicleLight_(v.type)?[]:['brand','model','color','plate']).forEach(function(k){const s=String(data['vehicle'+k.charAt(0).toUpperCase()+k.slice(1)]||'').trim();if(!s||s.length>80)throw new Error('أكمل بيانات المركبة.');v[k]=s;});
  if(!courierVehicleLight_(v.type)&&String(v.year||'').trim()&&(!/^\d{4}$/.test(v.year)||Number(v.year)<1900||Number(v.year)>Number(Utilities.formatDate(new Date(),'Africa/Cairo','yyyy'))+1))throw new Error('سنة الصنع غير صحيحة.');
  courierVehicleFiles_(v.type).concat(data.criminalRecord?['criminalRecord']:[]).forEach(function(k){const f=data[k],m=f&&String(f.data||'').match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);if(!f)return;if(!f.name||!m)throw new Error('صور رخصة المركبة ورخصة القيادة من الوش والضهر مطلوبة بصيغة JPG أو PNG أو WEBP.');if(Utilities.base64Decode(m[2]).length>4*1024*1024)throw new Error('حجم الصورة أكبر من 4 ميجابايت.');});
  [['kind','vehicleKind'],['modelKey','vehicleModelKey'],['colorKey','vehicleColorKey']].forEach(function(p){const x=String(data[p[1]]||'');if(/^[a-z0-9]{2,12}$/.test(x))v[p[0]]=x;});
  return v;
}
function courierVehicleSave_(data,phone,journalKey) {
  const v=courierVehicleValidate_(data);v.docs={};
  courierVehicleFiles_(v.type).concat(data.criminalRecord?['criminalRecord']:[]).forEach(function(k){if(data[k])v.docs[k]=courierJournaled_(journalKey,k,function(){return authSaveCourierFile_(data[k],phone,k);});});
  return v;
}
function courierVehicleView_(u){const d=courierDossierRead_(u.UserID)||{};const v=d.vehicle||{};const docs=v.docs||{};const flags=[];const L=courierDocList_(u);return {type:String(v.type||''),kind:String(v.kind||''),modelKey:String(v.modelKey||''),colorKey:String(v.colorKey||''),brand:String(v.brand||''),model:String(v.model||''),year:String(v.year||''),color:String(v.color||''),plate:String(v.plate||''),vehicleFront:!!(docs.vehicleFront||docs.vehiclePhotoFront),vehicleBack:!!(docs.vehicleBack||docs.vehiclePhotoBack),docs:flags,docsDone:L.filter(function(x){return x.state!=='missing'}).length,docsTotal:L.length,docsOkCount:L.filter(function(x){return x.state==='done'}).length,docsList:L,docKeys:L.map(function(x){return x.key})};}

const COURIER_PICK_TYPE_ = {bicycle:'bicycle',motorcycle:'motorcycle',car:'car',microbus:'car',quarter:'truck',truck:'truck',tricycle:'tricycle',walk:'walk'};
function courierSaveVehiclePick(data){data=data||{};const u=authRequireSession_(data.token,'courier');const kind=String(data.kind||''),type=COURIER_PICK_TYPE_[kind];if(!type)throw new Error('اختار نوع المركبة.');
  const mk=String(data.modelKey||''),ck=String(data.colorKey||'');
  if(kind!=='walk'&&(!/^[a-z0-9]{2,12}$/.test(mk)||!/^[a-z]{3,10}$/.test(ck)))throw new Error('اختار الموديل واللون.');
  const clean=function(x){return String(x||'').trim().slice(0,80)};
  return withLock_(()=>{const d=courierDossierRead_(u.UserID);if(!d||!d.vehicle)throw new Error('بيانات المركبة غير مسجلة. تواصل مع الإدارة.');
    if(String(d.vehicle.type)!==type)throw new Error('لتغيير وسيلة التوصيل تواصل مع الإدارة، لأن المستندات المطلوبة بتختلف.');
    const prevKind=String(d.vehicle.kind||''),prevMk=String(d.vehicle.modelKey||'');
    d.vehicle.kind=kind;d.vehicle.modelKey=kind==='walk'?'':mk;d.vehicle.colorKey=kind==='walk'?'':ck;
    if(kind!=='walk'){const b=clean(data.brandAr),m=clean(data.modelAr),c=clean(data.colorAr);if(b)d.vehicle.brand=b;if(m)d.vehicle.model=m;if(c)d.vehicle.color=c;}
    if(kind!=='walk'){const yy=String(data.year||'').trim(),pp=String(data.plate||'').replace(/\s+/g,' ').trim();if(/^(19|20)\d\d$/.test(yy))d.vehicle.year=yy;if(pp&&/^[\u0621-\u064A0-9 ]{1,24}$/.test(pp))d.vehicle.plate=pp;}
    if(d.vehicle.docs&&(prevKind!==kind||prevMk!==String(d.vehicle.modelKey||''))){['vehicleFront','vehicleBack'].forEach(function(k){const oid=d.vehicle.docs[k];if(oid){try{DriveApp.getFileById(String(oid)).setTrashed(true)}catch(e){}delete d.vehicle.docs[k];}});}
    PropertiesService.getScriptProperties().setProperty(courierDossierKey_(u.UserID),JSON.stringify(d));
    return {vehicle:courierVehicleView_(authFindUserByID_(u.UserID)||u)};});
}
function courierDossierKey_(id){return 'COURIER_DOSSIER_'+String(id);}
function courierDossierRead_(id){const raw=PropertiesService.getScriptProperties().getProperty(courierDossierKey_(id));return raw?JSON.parse(raw):null;}

function courierRecordStatus_(u,now) {
  const d=courierDossierRead_(u.UserID);now=now==null?Date.now():now;
  if(!d||!d.activatedAt)return {required:false,blocked:false};
  const at=Date.parse(d.activatedAt);if(!isFinite(at))throw new Error('تاريخ تفعيل ملف المندوب غير صالح. تواصل مع الإدارة.');
  const elapsed=Math.max(0,Math.floor((now-at)/86400000)),left=Math.max(0,Math.ceil((at+30*86400000-now)/86400000));
  const submitted=d.recordApproved===true;const uploaded=!d.recordRejected&&!!(d.vehicle&&d.vehicle.docs&&d.vehicle.docs.criminalRecord);
  const slots=[7,14,21,23,25,27,29,30],due=slots.filter(x=>elapsed>=x).pop();
  return {required:!submitted,pendingReview:uploaded&&!submitted,blocked:!submitted&&now>=at+30*86400000,daysRemaining:left,deadline:new Date(at+30*86400000).toISOString(),warningKey:!submitted&&due!=null&&Number(d.lastWarningDay==null?-1:d.lastWarningDay)<due?String(due):''};
}
// The blue badge: every required paper of this courier was approved by the admin, the criminal record included. It goes away if one is replaced or rejected.
function courierVerified_(u){try{if(!u||String(u.Role)!=='courier')return false;const d=courierDossierRead_(u.UserID);if(!d||d.recordApproved!==true)return false;const ok=d.docsOk||{},L=courierDocList_(u);return L.length>0&&L.every(function(x){return x.state==='done'&&ok[x.key]===true});}catch(e){return false}}
function courierRequireDocsApproved_(u){const d=courierDossierRead_(u.UserID);if(!d||d.docsModel!==2)return;const L=courierDocList_(authFindUserByID_(u.UserID)||u);if(L.some(function(x){return x.state==='missing'}))throw new Error('ارفع مستنداتك من حسابي عشان تقدر تقبل الرحلات.');if(L.some(function(x){return x.state==='review'}))throw new Error('مستنداتك قيد مراجعة الإدارة. هتقدر تقبل الرحلات أول ما توافق.');}
function courierRequireDocuments_(u){if(courierRecordStatus_(u).blocked)throw new Error('مهلة الفيش انتهت. ارفع الفيش من حسابي وانتظر موافقة الإدارة لظهور الرحلات الجديدة. التسويات والطلبات الحالية متاحة.');}
function courierAcknowledgeDocumentWarning(data){const u=authRequireSession_((data||{}).token,'courier');return withLock_(()=>{const s=courierRecordStatus_(u),d=courierDossierRead_(u.UserID);if(d&&s.warningKey&&String((data||{}).warningKey)===s.warningKey){d.lastWarningDay=Number(s.warningKey);PropertiesService.getScriptProperties().setProperty(courierDossierKey_(u.UserID),JSON.stringify(d));}return {success:true};});}
function courierSubmitCriminalRecord(data){data=data||{};const u=authRequireSession_(data.token,'courier');const f=data.image,m=f&&String(f.data||'').match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);if(!f||!f.name||!m||Utilities.base64Decode(m[2]).length>4*1024*1024)throw new Error('ارفع صورة واضحة للفيش بصيغة JPG أو PNG أو WEBP، بحد أقصى 4 ميجابايت.');return withLock_(()=>{const d=courierDossierRead_(u.UserID);if(!d||!d.activatedAt)throw new Error('ملف المستندات غير مفعّل. تواصل مع الإدارة.');const id=courierJournaled_('CRIMINAL_FILE_JOURNAL_'+u.UserID+'_'+Date.now(),'criminalRecord',()=>authSaveCourierFile_(f,u.Phone,'criminal-record'));d.vehicle.docs=d.vehicle.docs||{};d.vehicle.docs.criminalRecord=id;d.recordApproved=false;d.recordRejected=false;d.recordSubmittedAt=authNow_();PropertiesService.getScriptProperties().setProperty(courierDossierKey_(u.UserID),JSON.stringify(d));return {success:true};});}
function courierUploadDocument(data){data=data||{};const u=authRequireSession_(data.token,'courier');const key=String(data.key||''),f=data.image;if(key!=='video'){const m=f&&String(f.data||'').match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);if(!f||!f.name||!m||Utilities.base64Decode(m[2]).length>4*1024*1024)throw new Error('ارفع صورة واضحة بصيغة JPG أو PNG أو WEBP، بحد أقصى 4 ميجابايت.');}else courierVideoParse_(data.video);return withLock_(()=>{const fresh=authFindUserByID_(u.UserID)||u,d=courierDossierRead_(u.UserID);if(!d||!d.vehicle)throw new Error('بيانات المركبة غير مسجلة. تواصل مع الإدارة.');const vehPhotoKey=(key==='vehicleFront'||key==='vehicleBack');if(!vehPhotoKey&&courierDocList_(fresh).map(function(x){return x.key}).indexOf(key)<0)throw new Error('المستند ده مش مطلوب لوسيلة التوصيل بتاعتك.');const id=courierJournaled_('DOC_FILE_JOURNAL_'+u.UserID+'_'+key+'_'+Date.now(),key,()=>key==='video'?courierSaveVideo_(data.video,fresh.Phone):authSaveCourierFile_(f,fresh.Phone,key));const col={photo:'PhotoURL',idFront:'IDFrontURL',idBack:'IDBackURL',video:'SelfieVideoURL'}[key];if(vehPhotoKey){const oldVeh=(d.vehicle.docs||{})[key];if(oldVeh&&String(oldVeh)!==String(id)){try{DriveApp.getFileById(String(oldVeh)).setTrashed(true)}catch(e){}}}else{d.docsNew=d.docsNew||{};d.docsNew[key]=true;d.docsRejected=d.docsRejected||{};d.docsRejected[key]=false;d.docsOk=d.docsOk||{};d.docsOk[key]=false;}if(col)authUpdateUser_(u.UserID,Object.fromEntries([[col,id],['UpdatedAt',authNow_()]]));else{d.vehicle.docs=d.vehicle.docs||{};d.vehicle.docs[key]=id;}d.docsSubmittedAt=authNow_();PropertiesService.getScriptProperties().setProperty(courierDossierKey_(u.UserID),JSON.stringify(d));return {success:true,vehicle:courierVehicleView_(authFindUserByID_(u.UserID)||u)};});}
function courierGetVehiclePhoto(data){data=data||{};const u=authRequireSession_(data.token,'courier');const key=String(data.key||'');if(key!=='vehicleFront'&&key!=='vehicleBack')throw new Error('صورة غير موجودة.');const d=courierDossierRead_(u.UserID)||{};const dd0=((d.vehicle||{}).docs||{});const id=dd0[key]||dd0[key==='vehicleFront'?'vehiclePhotoFront':'vehiclePhotoBack'];if(!id)throw new Error('صورة غير موجودة.');const blob=DriveApp.getFileById(String(id)).getBlob();return {success:true,image:'data:'+blob.getContentType()+';base64,'+Utilities.base64Encode(blob.getBytes())};}
const COURIER_CONVERSIONS_='CourierConversions';
const COURIER_CONVERSION_HEADERS_=['RequestID','UserID','FromRole','Status','CreatedAt','ReviewedAt','ReviewNote','DossierJSON'];
function conversionRows_(){const sh=getDB_().getSheetByName(COURIER_CONVERSIONS_);return sh?readTable_(COURIER_CONVERSIONS_):[];}
function conversionEnsure_(){const db=getDB_();let sh=db.getSheetByName(COURIER_CONVERSIONS_);if(!sh){sh=db.insertSheet(COURIER_CONVERSIONS_);sh.appendRow(COURIER_CONVERSION_HEADERS_);}requireColumns_(COURIER_CONVERSIONS_,COURIER_CONVERSION_HEADERS_);}
function conversionClearance_(u){
 const orders=readTable_(APP.SHEETS.ORDERS).filter(o=>String(o.MerchantID)===String(u.UserID));
 const open=orders.filter(o=>!['Delivered','Returned','Cancelled'].includes(String(o.Status)));
 const unsettled=orders.filter(o=>String(o.Status)==='Delivered'&&String(o.SettlementStatus)!=='Settled'||String(o.Status)==='Returned'&&(!bool_(o.MerchantReturnConfirmed)||String(o.SettlementStatus)==='Disputed'||String(o.SettlementStatus)==='AwaitingMerchant'||String(o.SettlementStatus)==='AwaitingProof'));
 const fines=readTable_(APP.SHEETS.FINES).filter(f=>String(f.UserID)===String(u.UserID)&&String(f.Status)==='Active'&&num_(f.Amount)>0);
 return {clear:!open.length&&!unsettled.length&&!fines.length,openOrders:open.length,unsettledOrders:unsettled.length,activeFines:fines.length};
}
function merchantCourierConversionStatus(data){const u=authRequireSession_((data||{}).token,'merchant'),mine=conversionRows_().filter(r=>String(r.UserID)===String(u.UserID)),r=mine.length?mine[mine.length-1]:null;return {success:true,request:r?{id:r.RequestID,status:r.Status,note:r.Status==='Rejected'?String(r.ReviewNote||''):''}:null,clearance:conversionClearance_(u)};}
function merchantRequestCourierConversion(data){data=data||{};const u=authRequireSession_(data.token,'merchant');if(!authCheckPassword_(String(data.password||''),u))throw new Error('كلمة المرور غير صحيحة.');const name=String(data.name||'').trim(),nid=nationalIdClean_(data.nationalID),area=String(data.area||'');if(!name||name.length>120||!nationalIdValid_(nid))throw new Error('أكمل الاسم المطابق للبطاقة والرقم القومي.');if(!cleanText_(data.payoutRecipientName,120))throw new Error('اسم حساب استلام البونص والجوائز مطلوب.');if(!['instapay','wallet'].includes(String(data.payoutMethod))||!String(data.payoutAccount||'').trim())throw new Error('بيانات استلام الأرباح مطلوبة.');if(data.payoutMethod==='wallet'&&!/^01[0125][0-9]{8}$/.test(phoneNorm_(data.payoutAccount)))throw new Error('رقم المحفظة غير صحيح.');courierMediaPrevalidate_(data);courierVehicleValidate_(data);
 return withLock_(()=>{const fresh=authFindUserByID_(u.UserID);if(!fresh||!['merchant','personal'].includes(String(fresh.Role))||fresh.AccountStatus!=='Active')throw new Error('نوع الحساب أو حالته اتغيرت. حدّث الصفحة.');if(conversionRows_().some(r=>String(r.UserID)===String(u.UserID)&&r.Status==='Pending'))throw new Error('عندك طلب تحويل قيد المراجعة.');if(nationalIdInUse_(readTable_(APP.SHEETS.USERS),nid,u.UserID))throw new Error('الرقم القومي مسجل بحساب تاني.');requireColumns_(APP.SHEETS.USERS,['SelfieVideoURL']);conversionEnsure_();const id=newID_('CVR'),journal='COURIER_FILE_JOURNAL_'+id,docs={};[['photo','photo'],['idFront','id-front'],['idBack','id-back']].forEach(p=>{docs[p[0]]=courierJournaled_(journal,p[0],()=>authSaveCourierFile_(data[p[0]],fresh.Phone,p[1]));});docs.video=courierJournaled_(journal,'video',()=>courierSaveVideo_(data.video,fresh.Phone));const d={version:1,name:name,nationalID:nid,area:'',payoutRecipientName:cleanText_(data.payoutRecipientName,120),payoutMethod:String(data.payoutMethod),payoutAccount:data.payoutMethod==='wallet'?phoneNorm_(data.payoutAccount):String(data.payoutAccount).trim(),docs:docs,vehicle:courierVehicleSave_(data,fresh.Phone,journal)};appendStrict_(COURIER_CONVERSIONS_,{RequestID:id,UserID:fresh.UserID,FromRole:fresh.Role,Status:'Pending',CreatedAt:authNow_(),ReviewedAt:'',ReviewNote:'',DossierJSON:JSON.stringify(d)});return {success:true,requestID:id};});
}
function orderArea_(o,type){return String(o&&o[type==='pickup'?'PickupArea':'DeliveryArea']||'').trim()||'المنطقة غير محددة';}
function dispatchStopArea_(stop,orders){return Array.from(new Set((stop.orderIDs||[]).map(id=>orders.find(o=>String(o.OrderID)===String(id))).filter(Boolean).map(o=>orderArea_(o,stop.type==='delivery'?'delivery':'pickup')))).join(' / ')||'المنطقة غير محددة';}

function courierSignupPreview_(){
 const root=HtmlService.createHtmlOutputFromFile('Index').getContent(),style=(root.match(/<style>[\s\S]*?<\/style>/)||[''])[0];
 const registration=HtmlService.createHtmlOutputFromFile('Register').getContent().replace(/google\.script\.run/g,'window.ogPreviewRun');
 const bootstrap=COURIER_PREVIEW_JS_;
 return appHead_(HtmlService.createHtmlOutput('<!DOCTYPE html><html lang="ar" dir="rtl"><head><base target="_top">'+style+'<style>body{margin:0}.preview-notice{background:#fff0c8;border-bottom:2px solid #b88816;padding:16px;font:700 14px Cairo,Arial;line-height:1.9}#registerApp .rg-body{margin-top:12px}</style><script>'+bootstrap+'</scr'+'ipt></head><body><aside class="preview-notice">معاينة تسجيل المندوب فقط، بدون إنشاء حساب أو رفع مستندات أو إرسال بريد. استخدم بيانات وملفات تجريبية، ولا تدخل كلمة مرور تستخدمها في حساب حقيقي. الصور والفيديو في الصفحة فقط وتُمسح عند إغلاقها. كود المعاينة 111111. الشكل الحالي قبل اعتماد التصميم الجديد.</aside>'+registration+'</body></html>').setTitle('معاينة تسجيل المندوب | ORDERGY').addMetaTag('viewport','width=device-width, initial-scale=1'));
}

const COURIER_PREVIEW_JS_="window.ogPreviewCalls=[];\nwindow.ogPreviewRun=(function(){var ok=function(){},bad=function(){};var api={withSuccessHandler:function(f){ok=f;return api},withFailureHandler:function(f){bad=f;return api},authStartRegistration:function(d){ogPreviewCalls.push({action:'start',role:d.role,documents:Object.keys(d).filter(k=>d[k]&&d[k].data)});ok({success:true});document.getElementById('rgConfirmPhone').textContent='محاكاة فقط، الكود 111111 ولم تُرسل رسالة';},authCompleteRegistration:function(d){if(d.otp!=='111111'){bad({message:'كود المعاينة فقط هو 111111، لا يتم التحقق من أي بريد.'});return}ogPreviewCalls.push({action:'complete'});ok({pendingApproval:true,message:'انتهت المعاينة فقط. لم يُنشأ حساب أو طلب مراجعة، ولم تُرسل صور أو فيديو أو رسائل. التسجيل الحقيقي يتطلب بريدًا موثّقًا ومراجعة الإدارة.'});document.getElementById('rgDoneTitle').textContent='انتهت المعاينة، بدون إنشاء حساب';},authResendRegistrationOTP:function(){ok({message:'لا توجد رسالة حقيقية. كود المعاينة 111111.'})}};return api;})();\nfunction ogBtn(s){return s}function ogPhoneN_(v){return String(v).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[^0-9]/g,'').replace(/^20(?=1)/,'0')}function ogTogglePassword(id){var e=document.getElementById(id);e.type=e.type==='password'?'text':'password'}function showPage(){location.reload()}\nwindow.addEventListener('load',function(){registerInit('courier');document.querySelectorAll('.rg-roles').forEach(e=>e.style.display='none');document.getElementById('rgBackLogin').textContent='إعادة المعاينة';document.querySelector('#rgStep2>.rg-primary').textContent='محاكاة إرسال الكود، بدون إرسال';document.querySelector('#rgStep3 .rg-primary').textContent='إنهاء المعاينة فقط';});\n\nwindow.addEventListener('load',function(){var n=document.createElement('nav');n.style.cssText='padding:12px;background:#fff8e3;display:flex;gap:8px;flex-wrap:wrap';[['تفاصيل التسجيل',function(){document.getElementById('rgMerchantDetails').classList.add('rg-hidden');document.getElementById('rgCourierDetails').classList.remove('rg-hidden');document.getElementById('rgDetailsTitle').textContent='معاينة تفاصيل المندوب';registerShowStep(2)}],['محاكاة التحقق',function(){registerShowStep(3);document.getElementById('rgConfirmPhone').textContent='معاينة فقط، لم تُرسل رسالة. الكود 111111'}],['محاكاة انتظار المراجعة',function(){ogPreviewRun.withSuccessHandler(function(){document.getElementById('rgDoneTitle').textContent='معاينة انتظار مراجعة الإدارة';document.getElementById('rgDoneText').textContent='في التسجيل الحقيقي تراجع الإدارة البطاقة والفيديو والرخص قبل التفعيل. هذه المعاينة لم تنشئ حسابًا أو طلب مراجعة.';registerShowStep(4)}).authCompleteRegistration({otp:'111111'})}]].forEach(function(a){var b=document.createElement('button');b.type='button';b.textContent=a[0];b.style.cssText='border:1px solid #b88816;border-radius:8px;background:white;padding:9px;color:#111;font:700 12px Cairo,Arial';b.onclick=a[1];n.appendChild(b)});document.querySelector('.preview-notice').after(n);});\n";

function pickupSettlementContext_(user,trip,orders){
 const pending=orders.filter(o=>!o.SettlementTiming||String(o.SettlementStatus)==='ChoicePending');if(!pending.length)return null;
 const mu=usersById_()[String(pending[0].MerchantID)]||{};if(!COURIER_METHODS.includes(String(mu.PayoutMethod))||!String(mu.PayoutAccount||'').trim())throw new Error('بيانات استلام التاجر ناقصة. تواصل مع التاجر لتحديثها أو الإدارة، وبعدها اضغط اختيار التسوية من الرحلة. لا تحوّل أو تستلم قبل مراجعتها.');
 return {tripID:String(trip.TripID),orderID:String(pending[0].OrderID),orderIDs:pending.map(o=>String(o.OrderID)).sort(),merchantName:String(mu.StoreName||mu.Name||''),amount:round2_(pending.reduce((n,o)=>n+num_(o.TotalAmount),0)),method:String(mu.PayoutMethod),account:String(mu.PayoutAccount),holder:String(mu.PayoutName||'')};
}
function courierChoosePickupSettlement(data){
  const res=courierChoosePickupSettlementCore_(data);
  try{
    if(res&&res.success){
      const ids=(data.orderIDs||[data.orderID]).map(String),o=readTable_(APP.SHEETS.ORDERS).find(x=>ids.includes(String(x.OrderID)));
      if(o&&o.MerchantID){
        const tm=String(data.timing),adv=tm==='advance',body=tm==='cash'?'المندوب اختار يدفع لك كاش عند الاستلام. هيظهر لك سؤال لما يأكد الاستلام.':adv?'المندوب اختار يستلم منك بعد ما يحوّل لك مقدم. استنى التحويل وتأكده.':'المندوب اختار التحويل اللحظي عند تسليم كل أوردر. هيحوّل لك أول ما يسلّم.';
        sendPush_({eventId:'stl-'+String(o.OrderID)+'-'+Date.now(),userID:String(o.MerchantID),orderRef:String(o.OrderID),orderId:String(o.OrderID),stage:'general',occurredAt:Date.now(),title:'المندوب اختار طريقة التسوية',body:body});
      }
    }
  }catch(e){}
  return res;
}
function courierChoosePickupSettlementCore_(data){
 data=data||{};const u=authRequireSession_(data.token,'courier'),timing=String(data.timing||'');if(!COURIER_TIMINGS.includes(timing))throw new Error('اختار كاش أو تحويل لحظي عند التسليم.');
 return withLock_(()=>{const t=readTable_(APP.SHEETS.TRIPS).find(t=>String(t.TripID)===String(data.tripID)&&String(t.CourierID)===String(u.UserID)&&t.Status==='Active');if(!t)throw new Error('الرحلة غير نشطة.');
 const all=readTable_(APP.SHEETS.ORDERS),waiting=all.filter(o=>String(o.TripID)===String(t.TripID)&&String(o.CourierID)===String(u.UserID)&&o.Status==='Assigned'),group=pickupWaitSelection_(waiting,data.orderID);if(group.some(o=>!o.PickupArrivedAt))throw new Error('سجّل وصولك لمكان الاستلام الأول.');
 const context=pickupSettlementContext_(u,t,group);if(!context)throw new Error('اختيار التسوية اتسجل بالفعل.');
 if(JSON.stringify((data.orderIDs||[]).map(String).sort())!==JSON.stringify(context.orderIDs)||Number(data.amount)!==context.amount||String(data.method)!==context.method||String(data.account)!==context.account)throw new Error('المبلغ أو بيانات التاجر اتغيّرت. حدّث الرحلة وراجع الاختيار.');
 const pending=group.filter(o=>context.orderIDs.includes(String(o.OrderID)));if(pending.some(o=>o.SettlementProofRef||o.SettlementProofFileID||o.SettlementSubmittedAt))throw new Error('فيه إثبات سابق. تواصل مع الإدارة بدل تغيير الاختيار.');
 pending.forEach(o=>updateOrder_(o.OrderID,{SettlementMethod:context.method,SettlementTiming:timing,SettlementStatus:timing==='advance'&&num_(o.TotalAmount)>0?'AwaitingProof':''}));return {success:true,orderCount:pending.length,timing:timing};});
}

function courierGetPickupSettlement(data){data=data||{};const u=authRequireSession_(data.token,'courier'),t=readTable_(APP.SHEETS.TRIPS).find(t=>String(t.TripID)===String(data.tripID)&&String(t.CourierID)===String(u.UserID)&&t.Status==='Active');if(!t)throw new Error('الرحلة غير نشطة.');const a=readTable_(APP.SHEETS.ORDERS).filter(o=>String(o.TripID)===String(t.TripID)&&String(o.CourierID)===String(u.UserID)&&o.Status==='Assigned'),g=pickupWaitSelection_(a,data.orderID);if(g.some(o=>!o.PickupArrivedAt))throw new Error('سجّل وصولك للمكان الأول.');return {success:true,settlementChoice:pickupSettlementContext_(u,t,g)};}

function prReceiptKey_(id){return 'PR_RECEIPT_'+String(id);}
function prReceiptRead_(r){const raw=PropertiesService.getScriptProperties().getProperty(prReceiptKey_(r.RequestID));if(!raw)throw new Error('بيانات اسم الاستلام ناقصة. ارفض الطلب واطلب إعادة إرساله.');const d=JSON.parse(raw);if(d.userID!==String(r.UserID)||d.method!==String(r.NewMethod)||d.account!==String(r.NewValue)||!String(d.recipientName||'').trim())throw new Error('بيانات طلب الاستلام غير متطابقة.');return d;}

function prReceiptPreview_(r){try{return prReceiptRead_(r).recipientName;}catch(e){return '[اسم الاستلام غير متاح: يلزم الرفض وإعادة الإرسال]';}}
function prApproveReceipt_(r){
 const props=PropertiesService.getScriptProperties(),key=prReceiptKey_(r.RequestID)+'_APPLY';
 if(r.Status==='Approved'){const done=props.getProperty(key);if(done&&JSON.parse(done).complete===true)return {requestID:r.RequestID,field:r.Field};throw new Error('الطلب ليس قيد المراجعة.');}
 if(r.Status!=='Pending')throw new Error('الطلب ليس قيد المراجعة.');
 const receipt=prReceiptRead_(r),u=authFindUserByID_(r.UserID),dossier=courierDossierRead_(r.UserID);
 if(!u||!dossier)throw new Error('الحساب أو ملف المندوب غير موجود.');
 let journal=props.getProperty(key);journal=journal?JSON.parse(journal):null;
 if(journal&&(journal.userID!==String(r.UserID)||journal.method!==receipt.method||journal.account!==receipt.account||journal.recipientName!==receipt.recipientName))throw new Error('سجل تنفيذ الموافقة غير متطابق.');
 if(!journal){journal={userID:String(r.UserID),method:receipt.method,account:receipt.account,recipientName:receipt.recipientName,approvedAt:authNow_(),approvedMillis:String(Date.now()),complete:false};props.setProperty(key,JSON.stringify(journal));}
 authUpdateUser_(u.UserID,{PayoutMethod:receipt.method,PayoutAccount:receipt.account,UpdatedAt:journal.approvedAt});
 dossier.payoutRecipientName=receipt.recipientName;props.setProperty(courierDossierKey_(u.UserID),JSON.stringify(dossier));
 props.setProperty('PE_'+u.UserID+'_payout',journal.approvedMillis);
 // Mark replay-safe intent before the last sheet write; a lost response can be retried.
 journal.complete=true;props.setProperty(key,JSON.stringify(journal));
 updateRowWhere_(PR_SHEET_,x=>String(x.RequestID)===String(r.RequestID),{Status:'Approved',ReviewedAt:journal.approvedAt});
 return {requestID:r.RequestID,field:r.Field};
}

// LOCAL PREPARATION ONLY: historical2017geometry, no current-boundary claim
const COVERAGE_EPS_=1e-10;
function coverageValid_(lat,lng){return typeof lat==='number'&&typeof lng==='number'&&Number.isFinite(lat)&&Number.isFinite(lng)&&lat>=21&&lat<=33&&lng>=24&&lng<=38}
function coverageRingState_(x,y,r){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){
 const a=r[j],b=r[i],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
 if(len===0){if(Math.hypot(x-a[0],y-a[1])<=COVERAGE_EPS_)return 0;continue}
 const cross=(x-a[0])*dy-(y-a[1])*dx,t=((x-a[0])*dx+(y-a[1])*dy)/(len*len);
 if(Math.abs(cross)<=COVERAGE_EPS_*len&&t>=-COVERAGE_EPS_&&t<=1+COVERAGE_EPS_)return 0;
 if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;
 }return c?1:-1}
function coverageRegionState_(lat,lng,data){if(!coverageValid_(lat,lng))return 'invalid';let boundary=false;for(const f of data)for(const p of f.polygons){const outer=coverageRingState_(lng,lat,p[0]);if(outer===0){boundary=true;continue}if(outer<0)continue;let hole=false;for(const r of p.slice(1)){const q=coverageRingState_(lng,lat,r);if(q===0)boundary=true;if(q>=0)hole=true}if(!hole)return 'inside'}return boundary?'boundary':'outside'}

// Simplified 2026-12-15 (Douglas-Peucker, ~2 m tolerance, 5 decimals): 50,788 -> fewer points, same inside/outside result in 19,999 of 20,000 random checks.
const COVERAGE_SNAPSHOT_ = [{"code":"EG02","polygons":[[[[30.08063,31.33118],[30.08116,31.33133],[30.08191,31.33147],[30.08185,31.33158],[30.08175,31.33164],[30.08163,31.33165],[30.08032,31.33144],[30.07968,31.33128],[30.07854,31.33106],[30.07671,31.33055],[30.07617,31.33045],[30.0751,31.33019],[30.07406,31.33004],[30.07301,31.32981],[30.07256,31.32982],[30.07201,31.32995],[30.07193,31.32995],[30.07172,31.33016],[30.07169,31.33015],[30.07164,31.32999],[30.0715,31.32989],[30.07095,31.32968],[30.07078,31.32968],[30.07067,31.3298],[30.07042,31.32987],[30.07026,31.33002],[30.07013,31.33002],[30.07006,31.32996],[30.07007,31.32985],[30.07028,31.32981],[30.07043,31.32961],[30.0704,31.32952],[30.07028,31.32941],[30.07007,31.3293],[30.06967,31.32927],[30.06941,31.32911],[30.06919,31.32903],[30.0692,31.32892],[30.0683,31.32825],[30.06814,31.32819],[30.06789,31.32801],[30.06769,31.32795],[30.06765,31.32788],[30.06748,31.32785],[30.06736,31.32777],[30.06733,31.32771],[30.06719,31.32772],[30.0672,31.32778],[30.06702,31.32776],[30.06689,31.3277],[30.06681,31.32775],[30.06677,31.32772],[30.06675,31.3276],[30.06664,31.32755],[30.06655,31.32754],[30.06643,31.32759],[30.06638,31.32756],[30.06624,31.3277],[30.06625,31.3276],[30.06612,31.3276],[30.06615,31.3275],[30.06626,31.32748],[30.06636,31.32741],[30.06634,31.32737],[30.06623,31.32739],[30.06623,31.32731],[30.06631,31.32719],[30.0662,31.3271],[30.06556,31.32705],[30.06527,31.32682],[30.06504,31.32688],[30.065,31.32694],[30.06487,31.32701],[30.06479,31.32698],[30.06474,31.32692],[30.06475,31.32689],[30.0649,31.32681],[30.06524,31.32675],[30.06509,31.32642],[30.06504,31.32639],[30.06482,31.32643],[30.06485,31.32629],[30.06473,31.32614],[30.06456,31.32605],[30.06457,31.32599],[30.06453,31.32596],[30.06438,31.32598],[30.06444,31.32604],[30.06434,31.32604],[30.06427,31.326],[30.06431,31.32598],[30.06431,31.32592],[30.06417,31.32587],[30.06414,31.32591],[30.06419,31.32599],[30.06415,31.32601],[30.06406,31.32595],[30.0641,31.32585],[30.06405,31.32579],[30.0639,31.32576],[30.06378,31.32579],[30.06378,31.32581],[30.06386,31.32583],[30.06384,31.32587],[30.06378,31.32588],[30.0636,31.32573],[30.06346,31.32571],[30.06344,31.32569],[30.06347,31.32567],[30.06366,31.32567],[30.06373,31.32542],[30.06371,31.32539],[30.06359,31.32537],[30.06361,31.32526],[30.06354,31.32525],[30.0635,31.32532],[30.06341,31.32529],[30.06347,31.32521],[30.06347,31.32516],[30.06338,31.3251],[30.06325,31.32509],[30.0633,31.32503],[30.0633,31.32499],[30.06316,31.32493],[30.06299,31.3248],[30.06291,31.32478],[30.06271,31.32457],[30.06254,31.32462],[30.06259,31.32446],[30.06246,31.32438],[30.06246,31.32421],[30.06227,31.32395],[30.06234,31.32377],[30.06233,31.32371],[30.06223,31.32369],[30.06229,31.32364],[30.06232,31.32355],[30.06233,31.3234],[30.06225,31.32309],[30.06214,31.32282],[30.06197,31.32259],[30.06189,31.32251],[30.06145,31.32229],[30.06134,31.32229],[30.06122,31.32234],[30.06104,31.32234],[30.06103,31.32218],[30.06109,31.32216],[30.06112,31.32202],[30.06092,31.32186],[30.06085,31.32172],[30.06065,31.32156],[30.06004,31.32124],[30.05975,31.32122],[30.05971,31.32115],[30.05976,31.32106],[30.05974,31.32095],[30.05968,31.32085],[30.05907,31.32041],[30.05858,31.32023],[30.05842,31.32029],[30.05861,31.32038],[30.05834,31.32035],[30.05821,31.32025],[30.0577,31.32033],[30.05761,31.32032],[30.05747,31.32017],[30.05724,31.32002],[30.05676,31.3199],[30.05647,31.31977],[30.0558,31.31985],[30.05559,31.31991],[30.05529,31.31981],[30.05422,31.31991],[30.05418,31.3199],[30.05419,31.31983],[30.05416,31.3198],[30.05411,31.31958],[30.05399,31.31943],[30.05345,31.31914],[30.05272,31.31889],[30.05244,31.31885],[30.05228,31.31886],[30.05168,31.3192],[30.05117,31.31943],[30.05105,31.31941],[30.05106,31.31935],[30.05088,31.31923],[30.05079,31.31925],[30.05089,31.31936],[30.05086,31.31937],[30.05076,31.31932],[30.05076,31.31921],[30.05085,31.31905],[30.05082,31.31897],[30.05033,31.31856],[30.05021,31.31838],[30.04978,31.31802],[30.04945,31.31784],[30.049,31.31765],[30.04888,31.31766],[30.04865,31.31777],[30.04859,31.31771],[30.04854,31.31758],[30.04846,31.31747],[30.04832,31.31747],[30.04834,31.31742],[30.04815,31.31744],[30.04816,31.31751],[30.04812,31.31753],[30.04809,31.31749],[30.04813,31.31738],[30.04838,31.3173],[30.04842,31.31726],[30.04843,31.31718],[30.04833,31.31656],[30.04814,31.31608],[30.048,31.31587],[30.0478,31.31565],[30.04759,31.3155],[30.04744,31.31546],[30.04732,31.31547],[30.04727,31.3154],[30.04652,31.315],[30.04633,31.31492],[30.04612,31.31488],[30.04582,31.31469],[30.04598,31.31454],[30.04604,31.31442],[30.04592,31.31421],[30.04598,31.31409],[30.04597,31.31406],[30.04592,31.314],[30.04572,31.31393],[30.04571,31.31381],[30.04558,31.31369],[30.04553,31.31358],[30.04539,31.31347],[30.04546,31.31331],[30.04567,31.31333],[30.04565,31.31347],[30.04576,31.31348],[30.04592,31.31332],[30.04585,31.31334],[30.04579,31.31332],[30.04583,31.31326],[30.04596,31.31329],[30.04636,31.31304],[30.04658,31.31272],[30.04678,31.31233],[30.04703,31.31198],[30.04713,31.31162],[30.04723,31.31151],[30.04733,31.31156],[30.0474,31.31153],[30.04762,31.31162],[30.0481,31.3117],[30.04829,31.31152],[30.04878,31.31081],[30.04887,31.31049],[30.04888,31.30963],[30.04883,31.30917],[30.04856,31.3083],[30.04839,31.30815],[30.04794,31.30749],[30.04733,31.30673],[30.04665,31.30617],[30.04639,31.30585],[30.04583,31.30542],[30.0453,31.30492],[30.04344,31.30369],[30.04331,31.3035],[30.04332,31.30317],[30.04317,31.30284],[30.04302,31.30266],[30.04273,31.30208],[30.04241,31.30169],[30.0423,31.30114],[30.04195,31.30055],[30.04172,31.30028],[30.04123,31.29948],[30.04104,31.29927],[30.04025,31.29854],[30.03996,31.29821],[30.03971,31.298],[30.03952,31.29778],[30.03894,31.29736],[30.03792,31.2961],[30.03767,31.29585],[30.03745,31.29573],[30.03714,31.29543],[30.03664,31.29475],[30.03638,31.29451],[30.0361,31.29433],[30.03585,31.29411],[30.03563,31.29397],[30.03551,31.29386],[30.03504,31.29363],[30.03415,31.29298],[30.03274,31.29228],[30.03221,31.29208],[30.03154,31.29166],[30.03106,31.29141],[30.03049,31.29122],[30.03016,31.29116],[30.02986,31.29099],[30.02938,31.29093],[30.02862,31.29068],[30.02832,31.29062],[30.02759,31.2906],[30.02744,31.29054],[30.02714,31.29049],[30.02678,31.29045],[30.02656,31.29048],[30.02639,31.29042],[30.02595,31.29048],[30.02588,31.29045],[30.02546,31.29045],[30.02481,31.29048],[30.02484,31.29057],[30.02473,31.29067],[30.02465,31.29058],[30.02402,31.2907],[30.02352,31.29092],[30.02308,31.29122],[30.02291,31.29167],[30.02301,31.29187],[30.02317,31.29194],[30.02329,31.29203],[30.02342,31.29188],[30.02346,31.2919],[30.02322,31.29222],[30.02318,31.29222],[30.02314,31.29218],[30.02316,31.29213],[30.02309,31.2921],[30.02306,31.29216],[30.0231,31.29221],[30.02314,31.29222],[30.02313,31.29225],[30.02301,31.29225],[30.02271,31.29246],[30.02257,31.29258],[30.02259,31.2926],[30.02255,31.29262],[30.02253,31.2926],[30.02242,31.29266],[30.02232,31.29275],[30.02233,31.29284],[30.02217,31.29293],[30.02214,31.29312],[30.02217,31.29317],[30.02205,31.29336],[30.02211,31.2934],[30.02211,31.29345],[30.02207,31.29347],[30.02204,31.29365],[30.0221,31.2937],[30.022,31.29382],[30.02201,31.29385],[30.02204,31.29385],[30.02202,31.29394],[30.02206,31.29409],[30.02226,31.29442],[30.02233,31.29445],[30.02248,31.29444],[30.02254,31.29446],[30.02271,31.29426],[30.02275,31.29428],[30.02263,31.29443],[30.02269,31.29453],[30.02285,31.29456],[30.02283,31.29467],[30.02271,31.29471],[30.02261,31.29481],[30.02245,31.29471],[30.02235,31.29475],[30.02227,31.29472],[30.02219,31.29475],[30.02207,31.29466],[30.02195,31.29467],[30.02182,31.29452],[30.02184,31.29449],[30.02198,31.29449],[30.02196,31.29434],[30.02193,31.2943],[30.02181,31.29429],[30.02171,31.29434],[30.02161,31.29455],[30.02153,31.29454],[30.0214,31.29464],[30.02134,31.29479],[30.02136,31.29484],[30.02144,31.29483],[30.02158,31.29476],[30.02166,31.29478],[30.02159,31.29493],[30.0214,31.29502],[30.02128,31.29514],[30.02115,31.29515],[30.02099,31.29521],[30.02069,31.2952],[30.02059,31.29515],[30.02057,31.29505],[30.02044,31.29504],[30.02031,31.29508],[30.02023,31.29507],[30.0202,31.295],[30.02026,31.29479],[30.0204,31.29473],[30.02047,31.29465],[30.02044,31.29463],[30.0203,31.29467],[30.02027,31.29463],[30.02041,31.29454],[30.02057,31.2945],[30.02025,31.29361],[30.0204,31.29318],[30.01995,31.29265],[30.01975,31.29263],[30.01933,31.29184],[30.01934,31.29152],[30.01974,31.29063],[30.01985,31.29066],[30.01972,31.29088],[30.01968,31.29088],[30.01938,31.29155],[30.01937,31.29182],[30.01978,31.29259],[30.01996,31.29261],[30.02055,31.2923],[30.02093,31.29223],[30.02124,31.29228],[30.02148,31.29219],[30.02161,31.292],[30.02158,31.29196],[30.02165,31.29192],[30.02153,31.29177],[30.02159,31.29173],[30.02171,31.29189],[30.02178,31.29185],[30.02186,31.29196],[30.0219,31.29195],[30.02213,31.29173],[30.02249,31.29125],[30.02258,31.29098],[30.02269,31.29038],[30.02261,31.28973],[30.0225,31.28947],[30.02224,31.28898],[30.02198,31.28864],[30.02157,31.2883],[30.02147,31.28841],[30.0215,31.28843],[30.02145,31.28849],[30.02132,31.28841],[30.02145,31.28829],[30.02128,31.28815],[30.02108,31.28804],[30.02072,31.28791],[30.0204,31.28785],[30.02004,31.28783],[30.01952,31.28788],[30.01926,31.28797],[30.01902,31.28812],[30.01894,31.28825],[30.01893,31.28836],[30.01901,31.28857],[30.01916,31.28872],[30.01925,31.28891],[30.01928,31.28892],[30.01934,31.28887],[30.01962,31.28883],[30.01965,31.28892],[30.0194,31.28898],[30.01926,31.28895],[30.0192,31.28908],[30.01908,31.2892],[30.01896,31.28927],[30.01888,31.28929],[30.01855,31.28959],[30.01839,31.28964],[30.01817,31.28986],[30.01711,31.29062],[30.01681,31.29077],[30.01669,31.29078],[30.01665,31.29089],[30.01654,31.2909],[30.01652,31.29086],[30.0166,31.29085],[30.01679,31.29061],[30.01663,31.29047],[30.01658,31.29052],[30.01653,31.29052],[30.01652,31.29048],[30.01639,31.29047],[30.01623,31.2905],[30.01613,31.29067],[30.01595,31.29068],[30.01576,31.29086],[30.01577,31.2909],[30.01595,31.29102],[30.01593,31.29117],[30.01587,31.29123],[30.01579,31.29123],[30.01556,31.29105],[30.01539,31.29096],[30.01497,31.29095],[30.01476,31.29088],[30.01466,31.29079],[30.01438,31.29064],[30.01426,31.29045],[30.01423,31.29032],[30.01416,31.29032],[30.0141,31.29039],[30.01396,31.29029],[30.01376,31.29023],[30.01354,31.29029],[30.01306,31.29064],[30.01284,31.29075],[30.0128,31.29074],[30.01279,31.29071],[30.01295,31.29054],[30.01284,31.29028],[30.01282,31.29008],[30.01288,31.29004],[30.01289,31.28998],[30.01294,31.29002],[30.01293,31.29012],[30.01296,31.29015],[30.01302,31.29013],[30.01303,31.29001],[30.01309,31.28999],[30.01316,31.28999],[30.01322,31.29008],[30.01327,31.29008],[30.01333,31.28988],[30.0132,31.2898],[30.01317,31.28994],[30.01313,31.28995],[30.01292,31.28983],[30.01286,31.2899],[30.01286,31.28998],[30.01282,31.28999],[30.01278,31.28987],[30.01279,31.28961],[30.013,31.28936],[30.01351,31.28913],[30.01368,31.28896],[30.01372,31.28877],[30.01379,31.28859],[30.01369,31.28836],[30.01359,31.28828],[30.01295,31.28828],[30.01229,31.28846],[30.01236,31.28825],[30.01236,31.2882],[30.01201,31.28788],[30.01187,31.28778],[30.01156,31.2878],[30.01149,31.28774],[30.01142,31.28778],[30.01123,31.28776],[30.01102,31.28801],[30.01089,31.28812],[30.01054,31.28828],[30.01015,31.2884],[30.01015,31.28829],[30.01012,31.28824],[30.01017,31.28819],[30.01011,31.28809],[30.01011,31.28799],[30.01016,31.28795],[30.0102,31.28773],[30.0102,31.28748],[30.01023,31.28742],[30.01021,31.2873],[30.01002,31.28713],[30.00975,31.28705],[30.0096,31.28687],[30.00936,31.28671],[30.00913,31.28663],[30.00934,31.28642],[30.00944,31.28636],[30.00957,31.28617],[30.00965,31.28594],[30.00959,31.28566],[30.00974,31.28566],[30.00982,31.2857],[30.00995,31.2857],[30.01009,31.28563],[30.0101,31.28566],[30.01025,31.28569],[30.01029,31.28563],[30.01042,31.28562],[30.01054,31.28553],[30.01058,31.28549],[30.01057,31.28544],[30.01064,31.28544],[30.01066,31.28535],[30.01078,31.28536],[30.01095,31.28533],[30.01096,31.28528],[30.01105,31.28535],[30.01124,31.28521],[30.01161,31.28513],[30.01166,31.28501],[30.01164,31.28479],[30.0117,31.28477],[30.01173,31.28464],[30.01174,31.28443],[30.01171,31.28405],[30.01153,31.28283],[30.01133,31.28222],[30.01123,31.28215],[30.01108,31.28217],[30.01069,31.2821],[30.01065,31.28202],[30.01093,31.2819],[30.01097,31.28178],[30.01088,31.28159],[30.01009,31.28055],[30.00994,31.28039],[30.00927,31.27989],[30.0089,31.27966],[30.00838,31.27925],[30.00828,31.27914],[30.00771,31.27874],[30.0071,31.27844],[30.00661,31.27826],[30.00576,31.27809],[30.00479,31.27806],[30.00405,31.2778],[30.00347,31.27805],[30.00325,31.27804],[30.00325,31.27798],[30.00337,31.27788],[30.00364,31.27775],[30.00358,31.27748],[30.00324,31.27668],[30.00286,31.27608],[30.00254,31.27565],[30.0014,31.27443],[30.00105,31.27386],[30.00088,31.27371],[30.00046,31.27348],[29.99988,31.27299],[29.99948,31.27248],[29.99929,31.2724],[29.99909,31.27238],[29.99894,31.27231],[29.99864,31.27207],[29.99848,31.27212],[29.99835,31.27226],[29.99825,31.27229],[29.99818,31.27225],[29.99825,31.27205],[29.99723,31.27162],[29.99643,31.27143],[29.99586,31.27146],[29.99568,31.2715],[29.99528,31.2717],[29.99514,31.27171],[29.99498,31.27159],[29.99487,31.27157],[29.9948,31.27169],[29.99468,31.27164],[29.99473,31.27156],[29.9946,31.27147],[29.99457,31.27162],[29.99451,31.27163],[29.99447,31.27154],[29.99449,31.27144],[29.99457,31.27134],[29.9942,31.27089],[29.99388,31.27076],[29.99347,31.27071],[29.9928,31.2707],[29.99261,31.27065],[29.99226,31.27072],[29.99198,31.27066],[29.99126,31.27085],[29.99031,31.27127],[29.99014,31.27127],[29.98957,31.2711],[29.98938,31.27116],[29.98929,31.27123],[29.98925,31.2713],[29.98916,31.27121],[29.98917,31.27115],[29.98909,31.27108],[29.98908,31.27102],[29.9891,31.27084],[29.98919,31.2707],[29.98901,31.27046],[29.98878,31.27044],[29.98839,31.27049],[29.98809,31.27044],[29.98772,31.27047],[29.98743,31.27038],[29.98693,31.2697],[29.98695,31.26947],[29.98679,31.2694],[29.9869,31.26931],[29.98684,31.26921],[29.98686,31.26916],[29.98707,31.26914],[29.98732,31.26917],[29.98736,31.2691],[29.98765,31.26906],[29.98768,31.26901],[29.98764,31.26896],[29.98746,31.26899],[29.98739,31.26881],[29.98739,31.2687],[29.98732,31.26856],[29.98726,31.26858],[29.98705,31.26851],[29.98699,31.26856],[29.98689,31.26857],[29.98685,31.26862],[29.98689,31.26869],[29.98687,31.26881],[29.98669,31.26882],[29.98667,31.26877],[29.98667,31.26859],[29.98639,31.26824],[29.98643,31.26811],[29.9863,31.26788],[29.98637,31.26784],[29.98647,31.26783],[29.98652,31.26773],[29.98663,31.26768],[29.9869,31.26772],[29.98722,31.2679],[29.9874,31.26789],[29.9876,31.26772],[29.98777,31.26742],[29.98781,31.26712],[29.98774,31.26619],[29.98744,31.26544],[29.98721,31.26506],[29.9871,31.26491],[29.98689,31.26471],[29.98666,31.26437],[29.98622,31.26396],[29.98587,31.26369],[29.98541,31.26343],[29.98468,31.26293],[29.98433,31.26275],[29.9842,31.26272],[29.984,31.26257],[29.9837,31.26259],[29.98363,31.26246],[29.98348,31.26245],[29.98318,31.26228],[29.98291,31.26219],[29.9828,31.26205],[29.98272,31.26183],[29.98247,31.26174],[29.98229,31.26156],[29.98217,31.26108],[29.982,31.26073],[29.98187,31.26055],[29.98147,31.26016],[29.98073,31.25958],[29.98013,31.25888],[29.97907,31.25795],[29.97856,31.25731],[29.97812,31.25687],[29.97782,31.25651],[29.9776,31.25617],[29.97728,31.25582],[29.97706,31.2555],[29.97659,31.25521],[29.97608,31.25504],[29.97569,31.255],[29.97528,31.25509],[29.97447,31.25487],[29.97435,31.2548],[29.97402,31.25446],[29.97371,31.25397],[29.97364,31.25375],[29.97341,31.25364],[29.97334,31.25337],[29.97262,31.25272],[29.9724,31.2526],[29.97214,31.25256],[29.97193,31.25246],[29.97175,31.25233],[29.97152,31.25205],[29.97144,31.25205],[29.97118,31.25214],[29.97082,31.25204],[29.97082,31.25188],[29.97069,31.25178],[29.97057,31.2516],[29.97043,31.25117],[29.97036,31.2511],[29.97014,31.25102],[29.97007,31.25095],[29.97003,31.25049],[29.96981,31.25005],[29.9692,31.24948],[29.96871,31.24912],[29.96787,31.24866],[29.96774,31.24862],[29.96759,31.24863],[29.96737,31.24871],[29.96714,31.24885],[29.96686,31.24908],[29.96673,31.24914],[29.96594,31.24908],[29.96568,31.24903],[29.96551,31.24895],[29.96549,31.24891],[29.96552,31.24888],[29.96571,31.24884],[29.96618,31.24894],[29.96637,31.24894],[29.96639,31.24888],[29.96627,31.24868],[29.96612,31.24871],[29.96627,31.24866],[29.9663,31.24856],[29.96671,31.24822],[29.96684,31.24815],[29.96697,31.24818],[29.96707,31.24816],[29.96713,31.24804],[29.96707,31.24787],[29.96685,31.24749],[29.96665,31.24725],[29.96625,31.24668],[29.96615,31.24661],[29.96596,31.24665],[29.96596,31.24635],[29.96584,31.24613],[29.96567,31.24592],[29.96553,31.24576],[29.96488,31.24533],[29.96399,31.24445],[29.96189,31.24351],[29.96098,31.2432],[29.96073,31.24305],[29.96008,31.24256],[29.95974,31.24241],[29.9594,31.24232],[29.95906,31.24229],[29.9586,31.24231],[29.95807,31.24253],[29.95802,31.24258],[29.95803,31.24278],[29.95785,31.24293],[29.95765,31.24299],[29.95754,31.24296],[29.95742,31.24286],[29.95705,31.24298],[29.95688,31.24299],[29.95689,31.2423],[29.95677,31.24232],[29.95676,31.24228],[29.95687,31.24209],[29.95686,31.24205],[29.95682,31.2419],[29.95671,31.24179],[29.95676,31.24158],[29.95692,31.24137],[29.95688,31.24126],[29.95677,31.24116],[29.95678,31.24102],[29.95674,31.24095],[29.95612,31.24056],[29.95579,31.24051],[29.95567,31.24038],[29.95506,31.24024],[29.95492,31.24016],[29.95473,31.24016],[29.95465,31.24012],[29.95458,31.23994],[29.9543,31.23992],[29.95424,31.23988],[29.95424,31.23956],[29.95413,31.23955],[29.9541,31.23947],[29.95402,31.23949],[29.95405,31.23917],[29.95401,31.23921],[29.95394,31.23949],[29.95392,31.23953],[29.95386,31.2395],[29.95397,31.23911],[29.95414,31.23908],[29.95419,31.23881],[29.95428,31.23878],[29.95432,31.23883],[29.95446,31.23886],[29.95452,31.23879],[29.95437,31.23807],[29.95414,31.23776],[29.95373,31.23755],[29.95283,31.23728],[29.95192,31.23726],[29.95191,31.2373],[29.9518,31.23738],[29.95164,31.23741],[29.9515,31.23739],[29.9514,31.23732],[29.95109,31.23738],[29.95097,31.23727],[29.95069,31.23731],[29.95068,31.23725],[29.95076,31.2372],[29.95075,31.23705],[29.9507,31.23699],[29.95079,31.23688],[29.95072,31.23686],[29.95083,31.23682],[29.9508,31.23676],[29.95073,31.23672],[29.95064,31.23674],[29.95056,31.2367],[29.9504,31.23671],[29.9503,31.23657],[29.95014,31.2365],[29.95005,31.2365],[29.95002,31.23632],[29.95008,31.23624],[29.95017,31.23623],[29.95038,31.23611],[29.95073,31.23573],[29.95078,31.23565],[29.95078,31.23554],[29.95083,31.23554],[29.95086,31.23549],[29.95082,31.23525],[29.95041,31.23482],[29.95007,31.23462],[29.94973,31.23459],[29.94973,31.23456],[29.94966,31.23455],[29.94965,31.23459],[29.94912,31.23447],[29.94901,31.23448],[29.94881,31.23462],[29.94879,31.2346],[29.94855,31.23474],[29.94817,31.23487],[29.94806,31.23487],[29.948,31.23481],[29.94807,31.23478],[29.94802,31.23473],[29.94796,31.23479],[29.94791,31.23474],[29.94797,31.2347],[29.94779,31.23457],[29.94775,31.23458],[29.94782,31.23466],[29.94785,31.23474],[29.94775,31.23491],[29.94764,31.23491],[29.94764,31.23447],[29.9475,31.23432],[29.94736,31.23439],[29.94729,31.23436],[29.94728,31.23431],[29.94736,31.23425],[29.94735,31.2342],[29.94738,31.23418],[29.94715,31.23399],[29.94706,31.23373],[29.94698,31.2336],[29.94681,31.23348],[29.94674,31.23329],[29.94657,31.23313],[29.94649,31.23299],[29.94628,31.23282],[29.94617,31.23282],[29.94593,31.23251],[29.94575,31.23245],[29.9457,31.23226],[29.94561,31.23216],[29.94544,31.23216],[29.94548,31.23223],[29.94546,31.23224],[29.94536,31.23213],[29.94537,31.2321],[29.945,31.23149],[29.94503,31.23146],[29.94495,31.23128],[29.94479,31.23108],[29.94464,31.23098],[29.94456,31.23095],[29.94443,31.23073],[29.94374,31.23031],[29.94367,31.23017],[29.94362,31.23016],[29.94343,31.22998],[29.94315,31.22979],[29.94221,31.2292],[29.94208,31.22914],[29.94189,31.22911],[29.94183,31.22896],[29.94165,31.22885],[29.94163,31.22875],[29.94145,31.22854],[29.94085,31.22819],[29.94069,31.22813],[29.94055,31.2281],[29.9405,31.22812],[29.94032,31.22806],[29.94032,31.22816],[29.94052,31.22816],[29.94052,31.22819],[29.94032,31.22819],[29.94033,31.22836],[29.94029,31.22836],[29.94029,31.22806],[29.94012,31.22797],[29.93982,31.22771],[29.93979,31.22774],[29.93942,31.22759],[29.93942,31.22755],[29.93899,31.22757],[29.93871,31.22764],[29.93856,31.22735],[29.93863,31.22732],[29.93859,31.22726],[29.93844,31.2273],[29.93831,31.22723],[29.93821,31.22724],[29.93817,31.2272],[29.93815,31.22712],[29.93809,31.22707],[29.93776,31.22694],[29.93753,31.22659],[29.93744,31.22657],[29.93735,31.22649],[29.93693,31.2264],[29.93671,31.22627],[29.93666,31.22611],[29.93654,31.22592],[29.93648,31.22572],[29.93624,31.22551],[29.93609,31.22531],[29.93573,31.22502],[29.93553,31.22498],[29.93504,31.22455],[29.93463,31.22436],[29.93456,31.22437],[29.93446,31.22432],[29.93437,31.22437],[29.93399,31.22436],[29.93401,31.22421],[29.93397,31.22413],[29.93399,31.22405],[29.93397,31.22398],[29.93358,31.22363],[29.93334,31.2233],[29.93326,31.22327],[29.93327,31.22314],[29.93309,31.22287],[29.93277,31.22265],[29.93238,31.22227],[29.93224,31.22218],[29.93205,31.22215],[29.93184,31.22204],[29.93143,31.22174],[29.93104,31.22207],[29.93102,31.22206],[29.93142,31.22172],[29.93142,31.2215],[29.93116,31.22101],[29.93054,31.22035],[29.93015,31.22015],[29.92976,31.22007],[29.92924,31.21986],[29.92879,31.21973],[29.92818,31.21949],[29.92794,31.21923],[29.92691,31.21856],[29.92626,31.21836],[29.92588,31.21794],[29.92562,31.21776],[29.92531,31.21743],[29.92481,31.21717],[29.92427,31.21711],[29.92322,31.21638],[29.92311,31.21618],[29.92285,31.21596],[29.9226,31.21582],[29.92249,31.21592],[29.92234,31.21588],[29.92227,31.21575],[29.9223,31.21567],[29.92174,31.2154],[29.92169,31.21525],[29.92088,31.21478],[29.92076,31.21477],[29.92065,31.21488],[29.92061,31.21481],[29.92066,31.21471],[29.92065,31.21465],[29.92018,31.21442],[29.9199,31.21439],[29.91938,31.21413],[29.91873,31.21366],[29.9184,31.21353],[29.91795,31.21312],[29.91746,31.21289],[29.91685,31.21253],[29.9164,31.21236],[29.91635,31.21248],[29.91644,31.21251],[29.91642,31.2128],[29.91633,31.21285],[29.91628,31.21284],[29.91623,31.21272],[29.91606,31.2127],[29.91608,31.21264],[29.91602,31.21263],[29.91607,31.21242],[29.91628,31.21248],[29.91634,31.21234],[29.91629,31.21231],[29.91601,31.21224],[29.91571,31.21212],[29.91552,31.21211],[29.91536,31.21198],[29.91529,31.21198],[29.91526,31.21194],[29.91508,31.21187],[29.91405,31.21172],[29.91394,31.21174],[29.91383,31.21159],[29.91361,31.21156],[29.9136,31.21143],[29.91352,31.21133],[29.91314,31.21109],[29.91284,31.21096],[29.91249,31.21088],[29.91153,31.21056],[29.91103,31.21047],[29.91081,31.21049],[29.90987,31.21046],[29.90964,31.21063],[29.90935,31.21093],[29.9091,31.21129],[29.90908,31.21137],[29.90902,31.21141],[29.90891,31.21155],[29.9086,31.21168],[29.90854,31.21179],[29.90834,31.21181],[29.90801,31.21197],[29.90798,31.2122],[29.90793,31.21206],[29.90703,31.21251],[29.90675,31.21279],[29.90668,31.21305],[29.90649,31.21307],[29.90631,31.21326],[29.90627,31.21339],[29.90618,31.21344],[29.90618,31.2135],[29.90602,31.21365],[29.906,31.21372],[29.90595,31.21373],[29.90597,31.21376],[29.90588,31.21376],[29.90581,31.2138],[29.90577,31.21389],[29.90573,31.2139],[29.90545,31.21418],[29.9054,31.21415],[29.90546,31.21403],[29.90527,31.21405],[29.90505,31.21404],[29.90498,31.21397],[29.90498,31.21393],[29.90489,31.21389],[29.9049,31.21386],[29.90485,31.21379],[29.90486,31.2137],[29.90443,31.21341],[29.90442,31.21348],[29.90452,31.21362],[29.90456,31.21363],[29.9046,31.21388],[29.9047,31.21408],[29.90479,31.21413],[29.9048,31.2141],[29.90484,31.21411],[29.90494,31.21423],[29.90505,31.21427],[29.90509,31.21426],[29.90515,31.21431],[29.90514,31.21435],[29.90521,31.21434],[29.90527,31.21439],[29.90534,31.21417],[29.90538,31.21418],[29.90531,31.21437],[29.90533,31.21446],[29.90537,31.21453],[29.90535,31.21457],[29.90518,31.21445],[29.90514,31.21438],[29.90494,31.21429],[29.90478,31.21417],[29.9047,31.21416],[29.90457,31.21401],[29.90451,31.21386],[29.90448,31.21368],[29.90433,31.21347],[29.90434,31.21338],[29.90399,31.21308],[29.90392,31.21308],[29.90389,31.21301],[29.90387,31.21268],[29.90389,31.2126],[29.90385,31.21249],[29.90383,31.21226],[29.90386,31.21221],[29.90382,31.21208],[29.90385,31.21196],[29.90392,31.21195],[29.90398,31.21199],[29.90395,31.21203],[29.90399,31.21237],[29.90398,31.21296],[29.90489,31.21363],[29.90499,31.21348],[29.90676,31.21169],[29.90683,31.21164],[29.907,31.21162],[29.90807,31.21055],[29.90816,31.21043],[29.90826,31.21002],[29.9079,31.2094],[29.90693,31.20793],[29.9062,31.20699],[29.90563,31.20635],[29.90429,31.205],[29.90336,31.20418],[29.90246,31.20351],[29.90124,31.20273],[29.90018,31.2022],[29.89905,31.20173],[29.89784,31.2014],[29.89677,31.20119],[29.89589,31.20108],[29.89507,31.20104],[29.89429,31.20106],[29.89301,31.20117],[29.8928,31.2012],[29.89279,31.2013],[29.89276,31.20121],[29.89263,31.20122],[29.89135,31.20149],[29.89129,31.20147],[29.89118,31.2015],[29.89019,31.20183],[29.88938,31.20221],[29.88855,31.20268],[29.88809,31.20299],[29.888,31.20314],[29.88773,31.20326],[29.88725,31.20368],[29.88706,31.20393],[29.8869,31.20403],[29.88653,31.20439],[29.88646,31.20447],[29.88659,31.20455],[29.88656,31.20458],[29.88645,31.20448],[29.88632,31.20462],[29.88616,31.20489],[29.88612,31.20507],[29.88648,31.2053],[29.88658,31.20518],[29.8866,31.2052],[29.88649,31.20535],[29.88666,31.20545],[29.88614,31.20608],[29.88636,31.20621],[29.88641,31.20614],[29.88643,31.20615],[29.88636,31.20624],[29.88612,31.2061],[29.88607,31.20617],[29.88561,31.20595],[29.88532,31.20609],[29.88508,31.20629],[29.88459,31.20705],[29.88431,31.20758],[29.88326,31.20983],[29.8833,31.2102],[29.88336,31.2104],[29.88383,31.21039],[29.88382,31.21043],[29.88338,31.21043],[29.88338,31.21049],[29.8837,31.21047],[29.88382,31.21054],[29.88381,31.21058],[29.88372,31.21063],[29.88374,31.21101],[29.88382,31.21101],[29.88388,31.21105],[29.88407,31.21151],[29.88436,31.21175],[29.88444,31.21168],[29.88439,31.21178],[29.88444,31.21187],[29.88438,31.21199],[29.88443,31.21206],[29.88485,31.21256],[29.88493,31.21243],[29.88498,31.21246],[29.88494,31.21247],[29.88487,31.2126],[29.88491,31.21261],[29.88496,31.21252],[29.88534,31.21269],[29.8854,31.2126],[29.88545,31.21263],[29.8854,31.21263],[29.88536,31.2127],[29.88541,31.21273],[29.88538,31.21278],[29.88559,31.21303],[29.88582,31.21304],[29.88599,31.2128],[29.88596,31.21279],[29.88597,31.21276],[29.88609,31.21281],[29.88608,31.21283],[29.88603,31.21281],[29.88599,31.21288],[29.88616,31.21296],[29.88609,31.21309],[29.88613,31.21311],[29.88609,31.21319],[29.88616,31.21318],[29.88626,31.21301],[29.88621,31.21299],[29.88634,31.21277],[29.88643,31.2128],[29.88648,31.21273],[29.88712,31.21302],[29.88724,31.2128],[29.88735,31.21285],[29.88724,31.21299],[29.88724,31.21306],[29.88742,31.21314],[29.88719,31.21352],[29.88722,31.21372],[29.88796,31.21404],[29.88835,31.21417],[29.88887,31.2143],[29.89187,31.21462],[29.89195,31.21457],[29.89198,31.21452],[29.89212,31.2145],[29.8923,31.21455],[29.89237,31.21467],[29.89224,31.21485],[29.89202,31.21489],[29.89171,31.21483],[29.8913,31.21482],[29.89063,31.21473],[29.89032,31.21472],[29.8899,31.21465],[29.88974,31.21466],[29.88963,31.21462],[29.88956,31.21466],[29.88949,31.21461],[29.88919,31.21459],[29.88905,31.21455],[29.88891,31.21458],[29.88799,31.21431],[29.88741,31.21402],[29.88713,31.21394],[29.88701,31.21401],[29.88697,31.21426],[29.88693,31.21429],[29.88698,31.2145],[29.8867,31.21484],[29.88669,31.21493],[29.88659,31.215],[29.88655,31.21499],[29.88652,31.21504],[29.88637,31.21507],[29.88634,31.21511],[29.88629,31.2151],[29.88626,31.21514],[29.88625,31.21506],[29.8862,31.21503],[29.88614,31.21492],[29.88604,31.21482],[29.88586,31.21472],[29.88567,31.2147],[29.88558,31.21464],[29.88535,31.21462],[29.8854,31.21458],[29.88538,31.21455],[29.88529,31.21456],[29.8853,31.21465],[29.88526,31.21465],[29.88523,31.21457],[29.88528,31.21454],[29.88528,31.2145],[29.88518,31.21442],[29.88522,31.21439],[29.88529,31.21442],[29.88544,31.21419],[29.88552,31.21413],[29.88551,31.21407],[29.8854,31.21395],[29.88542,31.21392],[29.88554,31.2139],[29.88556,31.21377],[29.88554,31.2136],[29.88546,31.21349],[29.88493,31.21318],[29.88419,31.2129],[29.88356,31.21262],[29.88293,31.21229],[29.88277,31.21219],[29.88256,31.21199],[29.88236,31.21189],[29.88193,31.21261],[29.8819,31.2126],[29.88233,31.21187],[29.88192,31.21172],[29.88151,31.2116],[29.88129,31.21158],[29.88113,31.21162],[29.88101,31.21172],[29.88076,31.21211],[29.88057,31.21225],[29.87968,31.21212],[29.87863,31.21227],[29.87811,31.21222],[29.87767,31.21223],[29.87709,31.21196],[29.87693,31.21179],[29.87663,31.21125],[29.87659,31.2111],[29.87667,31.21096],[29.87684,31.21082],[29.87691,31.21073],[29.87695,31.21057],[29.87707,31.2104],[29.87719,31.21028],[29.87759,31.21009],[29.87798,31.2096],[29.8786,31.209],[29.87883,31.20892],[29.8791,31.20897],[29.87919,31.20892],[29.87925,31.2088],[29.87926,31.20857],[29.87915,31.20814],[29.87834,31.2065],[29.87802,31.20609],[29.8778,31.2059],[29.87649,31.20506],[29.87502,31.20447],[29.87488,31.20445],[29.87196,31.20455],[29.87167,31.20447],[29.87139,31.20444],[29.87123,31.20431],[29.87119,31.2042],[29.86972,31.20377],[29.86945,31.20331],[29.86938,31.20313],[29.8694,31.2031],[29.86872,31.20238],[29.8686,31.2023],[29.86845,31.20225],[29.8681,31.20222],[29.86774,31.20253],[29.86751,31.20267],[29.86741,31.20269],[29.8676,31.20255],[29.86768,31.20244],[29.86754,31.2023],[29.86736,31.20223],[29.86728,31.20223],[29.86711,31.20229],[29.86684,31.20232],[29.86676,31.20228],[29.86656,31.2023],[29.86651,31.20222],[29.86639,31.20215],[29.86619,31.20221],[29.86617,31.20217],[29.86627,31.20212],[29.86631,31.20197],[29.86617,31.20177],[29.86618,31.20173],[29.86594,31.20146],[29.86567,31.2015],[29.86555,31.20155],[29.86551,31.20148],[29.86554,31.20143],[29.8652,31.20115],[29.86507,31.20113],[29.86498,31.20116],[29.86502,31.20122],[29.86488,31.20131],[29.86486,31.20123],[29.86472,31.20118],[29.86468,31.20112],[29.86462,31.20112],[29.86455,31.20118],[29.86441,31.20105],[29.86447,31.20103],[29.86452,31.20097],[29.86454,31.20086],[29.86451,31.2008],[29.86405,31.20051],[29.86389,31.20033],[29.86367,31.20022],[29.86351,31.20022],[29.86351,31.2003],[29.86342,31.20031],[29.86334,31.20036],[29.86325,31.2002],[29.86304,31.20022],[29.86301,31.20012],[29.86293,31.20008],[29.86292,31.20004],[29.86313,31.2],[29.8632,31.19993],[29.86339,31.19983],[29.86337,31.19977],[29.8635,31.19983],[29.8636,31.19982],[29.86364,31.19977],[29.86366,31.19966],[29.86378,31.19968],[29.86386,31.19964],[29.86397,31.19967],[29.86408,31.19967],[29.8644,31.19942],[29.86446,31.19932],[29.86457,31.19862],[29.86432,31.19818],[29.86415,31.19799],[29.86406,31.19786],[29.86406,31.19777],[29.86394,31.19755],[29.86381,31.19745],[29.86374,31.19745],[29.86364,31.19751],[29.86371,31.19736],[29.8637,31.19723],[29.86363,31.19711],[29.8635,31.19702],[29.86317,31.19668],[29.86302,31.19658],[29.8629,31.19636],[29.86252,31.19598],[29.86227,31.19584],[29.86192,31.19604],[29.86172,31.19612],[29.8617,31.1962],[29.86165,31.19621],[29.86158,31.19592],[29.86138,31.19589],[29.86152,31.19585],[29.86163,31.19588],[29.86175,31.19585],[29.86178,31.1959],[29.86185,31.19587],[29.86195,31.19573],[29.86089,31.19422],[29.86044,31.19437],[29.86039,31.19436],[29.86027,31.1941],[29.86033,31.19403],[29.86019,31.19393],[29.86014,31.19383],[29.85918,31.19315],[29.85903,31.19309],[29.85897,31.193],[29.85821,31.19244],[29.85821,31.19241],[29.85741,31.19179],[29.85737,31.19182],[29.85733,31.1918],[29.85736,31.19175],[29.8566,31.1912],[29.85623,31.19099],[29.85585,31.1907],[29.85563,31.19061],[29.85531,31.19031],[29.85468,31.18987],[29.85465,31.18981],[29.85449,31.18969],[29.8544,31.18956],[29.85415,31.18943],[29.85409,31.18935],[29.85286,31.18847],[29.85212,31.1879],[29.852,31.18779],[29.85203,31.18777],[29.85178,31.18765],[29.8518,31.18763],[29.85159,31.18744],[29.85133,31.18701],[29.85113,31.18627],[29.85114,31.18622],[29.85107,31.18596],[29.85103,31.18554],[29.85057,31.1833],[29.85053,31.18293],[29.85047,31.18271],[29.85042,31.18229],[29.85031,31.18196],[29.85033,31.18179],[29.85023,31.18114],[29.85014,31.18089],[29.85012,31.18062],[29.85,31.18024],[29.84996,31.18018],[29.8499,31.17951],[29.84979,31.17903],[29.84974,31.17861],[29.84968,31.17848],[29.84968,31.17834],[29.84953,31.17781],[29.84955,31.17761],[29.8495,31.17728],[29.84936,31.17686],[29.84935,31.17662],[29.84928,31.17649],[29.84931,31.17634],[29.84922,31.17621],[29.84906,31.1756],[29.84907,31.17542],[29.84894,31.17489],[29.8489,31.17364],[29.84899,31.17363],[29.84905,31.17376],[29.84903,31.1739],[29.84899,31.17391],[29.84906,31.17398],[29.8491,31.17408],[29.8491,31.17439],[29.84912,31.17443],[29.84905,31.17448],[29.84905,31.17452],[29.84911,31.17466],[29.84908,31.17475],[29.84915,31.175],[29.84913,31.17514],[29.84922,31.17514],[29.84929,31.17531],[29.84929,31.17567],[29.84935,31.1759],[29.84935,31.17604],[29.84941,31.17612],[29.84946,31.17632],[29.84957,31.17686],[29.84954,31.17692],[29.84959,31.17701],[29.84959,31.17713],[29.84969,31.17729],[29.84965,31.17747],[29.84969,31.17772],[29.84976,31.17792],[29.84975,31.17804],[29.8498,31.17819],[29.84979,31.17836],[29.84988,31.17854],[29.84986,31.17876],[29.84994,31.1789],[29.84999,31.17952],[29.85005,31.17969],[29.85004,31.17985],[29.85009,31.17988],[29.85015,31.18024],[29.85015,31.18039],[29.85028,31.18088],[29.85036,31.18099],[29.85037,31.18128],[29.85044,31.1814],[29.85043,31.18151],[29.85046,31.18155],[29.85043,31.18162],[29.85057,31.18215],[29.85053,31.18224],[29.85058,31.18235],[29.85058,31.1825],[29.85068,31.18278],[29.85074,31.18313],[29.8507,31.18324],[29.85078,31.18357],[29.85077,31.18367],[29.85083,31.18383],[29.85085,31.18414],[29.8509,31.18422],[29.85088,31.1843],[29.85093,31.18436],[29.85094,31.18459],[29.8511,31.18515],[29.85108,31.18519],[29.85113,31.18532],[29.8511,31.18537],[29.85114,31.18548],[29.85111,31.18554],[29.85114,31.18559],[29.85113,31.1857],[29.85118,31.18575],[29.85117,31.18585],[29.85127,31.18609],[29.85137,31.18668],[29.85144,31.1868],[29.85148,31.18704],[29.85163,31.18721],[29.85169,31.18739],[29.85186,31.18756],[29.85198,31.18743],[29.85229,31.18764],[29.85216,31.18777],[29.85227,31.1878],[29.85247,31.18794],[29.85269,31.18814],[29.85268,31.18818],[29.85272,31.18822],[29.85323,31.18854],[29.85343,31.18874],[29.85359,31.18878],[29.8538,31.18892],[29.85388,31.18899],[29.85389,31.18905],[29.85431,31.18937],[29.85451,31.18947],[29.85459,31.18956],[29.85467,31.18958],[29.85479,31.18976],[29.85507,31.18991],[29.85518,31.19007],[29.85562,31.19036],[29.85604,31.19071],[29.85683,31.19124],[29.85695,31.19112],[29.85654,31.19081],[29.85652,31.19082],[29.85493,31.18963],[29.85501,31.18953],[29.85507,31.18957],[29.85505,31.1896],[29.85539,31.18962],[29.85622,31.18881],[29.8574,31.18969],[29.85809,31.18902],[29.85829,31.18917],[29.85759,31.18986],[29.85879,31.19076],[29.8595,31.1901],[29.85971,31.19026],[29.85899,31.19092],[29.86061,31.19215],[29.86068,31.19217],[29.86081,31.19217],[29.86152,31.1927],[29.86219,31.19206],[29.86265,31.19215],[29.86265,31.19212],[29.86274,31.19213],[29.86273,31.19217],[29.86307,31.19223],[29.86358,31.192],[29.86361,31.19205],[29.86338,31.19216],[29.86306,31.19331],[29.86358,31.19363],[29.86353,31.19369],[29.86392,31.19395],[29.8647,31.19307],[29.86486,31.19317],[29.86409,31.19407],[29.8655,31.19497],[29.86626,31.19407],[29.86643,31.19418],[29.86567,31.19508],[29.86588,31.19522],[29.86565,31.19548],[29.86439,31.19466],[29.86409,31.19503],[29.86525,31.19578],[29.86515,31.19588],[29.86599,31.19639],[29.86614,31.19638],[29.8668,31.19563],[29.8666,31.1955],[29.86726,31.19472],[29.86769,31.19501],[29.86708,31.19573],[29.86695,31.19568],[29.86638,31.19632],[29.8664,31.19638],[29.86658,31.19648],[29.86667,31.19641],[29.86672,31.19643],[29.86666,31.19659],[29.86672,31.19662],[29.86689,31.19653],[29.86691,31.19655],[29.86685,31.19675],[29.867,31.19676],[29.86728,31.19645],[29.86733,31.19648],[29.86711,31.19674],[29.8675,31.19673],[29.86766,31.19656],[29.8677,31.19658],[29.86753,31.19677],[29.86687,31.19679],[29.86665,31.19714],[29.86715,31.19737],[29.86728,31.19715],[29.86739,31.1972],[29.8673,31.19737],[29.86739,31.1974],[29.8675,31.19723],[29.86793,31.19735],[29.86802,31.19727],[29.86832,31.19749],[29.86905,31.19679],[29.8693,31.19696],[29.86827,31.19799],[29.86878,31.19874],[29.86939,31.19914],[29.86954,31.19897],[29.87001,31.19928],[29.86987,31.19946],[29.8703,31.19976],[29.87081,31.19916],[29.87172,31.19977],[29.87208,31.19937],[29.87213,31.1994],[29.87208,31.19942],[29.87175,31.19978],[29.87178,31.19982],[29.87174,31.20003],[29.87177,31.20009],[29.87192,31.20015],[29.87203,31.20015],[29.87212,31.20008],[29.87226,31.20007],[29.87238,31.19938],[29.87337,31.19949],[29.87342,31.19921],[29.87346,31.19921],[29.87342,31.19947],[29.8735,31.19947],[29.8735,31.19943],[29.87364,31.19943],[29.87364,31.19952],[29.87371,31.19953],[29.87371,31.19946],[29.87386,31.19946],[29.87385,31.19956],[29.87394,31.19958],[29.87425,31.19953],[29.87451,31.19939],[29.87462,31.19927],[29.87512,31.19896],[29.87517,31.1989],[29.87522,31.19871],[29.87532,31.19864],[29.87526,31.19827],[29.87522,31.19826],[29.87482,31.19827],[29.87484,31.19862],[29.87476,31.19869],[29.87462,31.1987],[29.87452,31.19862],[29.87448,31.19742],[29.87457,31.19733],[29.87471,31.19733],[29.87479,31.1974],[29.8748,31.19778],[29.87521,31.19775],[29.87528,31.19773],[29.87527,31.19761],[29.8764,31.19737],[29.87646,31.19727],[29.87741,31.19715],[29.87806,31.19701],[29.87819,31.19706],[29.87825,31.19721],[29.8781,31.19726],[29.87775,31.19734],[29.87757,31.19727],[29.87718,31.19735],[29.87709,31.19733],[29.87587,31.19756],[29.87595,31.19911],[29.87588,31.19918],[29.87553,31.1992],[29.87541,31.19931],[29.8754,31.19946],[29.87534,31.1995],[29.87536,31.1996],[29.87531,31.20011],[29.87565,31.20017],[29.87568,31.20004],[29.8759,31.20007],[29.87587,31.2002],[29.876,31.20022],[29.87602,31.20013],[29.87605,31.20013],[29.87606,31.20011],[29.87671,31.20018],[29.87677,31.19987],[29.87693,31.19989],[29.87687,31.20021],[29.87727,31.20027],[29.87731,31.20008],[29.87757,31.20013],[29.87752,31.20042],[29.8776,31.20043],[29.87764,31.20041],[29.87766,31.20032],[29.87762,31.20032],[29.87763,31.20028],[29.87766,31.20028],[29.87771,31.2],[29.87778,31.20001],[29.87771,31.2004],[29.87776,31.2004],[29.87775,31.20046],[29.8779,31.20048],[29.8779,31.20043],[29.87805,31.20045],[29.87806,31.20038],[29.87809,31.20038],[29.87809,31.20045],[29.87876,31.20055],[29.87892,31.20062],[29.87916,31.20065],[29.87917,31.20074],[29.87936,31.20074],[29.87936,31.20069],[29.87923,31.20072],[29.87908,31.20043],[29.87922,31.20036],[29.87932,31.20057],[29.8795,31.20055],[29.87915,31.19955],[29.87923,31.19953],[29.8796,31.20056],[29.87986,31.20053],[29.87993,31.20061],[29.88005,31.20054],[29.87991,31.20025],[29.88072,31.19986],[29.88052,31.19958],[29.88024,31.19972],[29.88017,31.19962],[29.88044,31.19949],[29.87996,31.19873],[29.88008,31.19866],[29.88079,31.19902],[29.88084,31.19908],[29.88083,31.19912],[29.8812,31.19949],[29.88137,31.19938],[29.88082,31.19883],[29.88098,31.19873],[29.88195,31.19915],[29.88346,31.1966],[29.88345,31.19654],[29.88275,31.19617],[29.88151,31.19671],[29.88192,31.1973],[29.88135,31.19762],[29.8806,31.1966],[29.87946,31.19721],[29.8789,31.19648],[29.88019,31.19579],[29.87917,31.19437],[29.87698,31.19402],[29.87721,31.19305],[29.88065,31.19361],[29.88181,31.19385],[29.88213,31.19386],[29.88237,31.19379],[29.88258,31.19082],[29.8814,31.18925],[29.88175,31.18867],[29.88265,31.18807],[29.88243,31.18625],[29.88244,31.18619],[29.88267,31.18597],[29.8826,31.18587],[29.8823,31.18617],[29.88227,31.18614],[29.88258,31.18583],[29.88251,31.18572],[29.88216,31.18607],[29.88213,31.18604],[29.88226,31.18594],[29.88248,31.18569],[29.88245,31.18564],[29.88209,31.186],[29.88206,31.18597],[29.8824,31.18561],[29.88221,31.18555],[29.88166,31.18589],[29.88163,31.18601],[29.88153,31.18747],[29.88099,31.18844],[29.87864,31.19097],[29.87766,31.19032],[29.87965,31.1882],[29.88013,31.188],[29.88026,31.18778],[29.88025,31.18774],[29.88049,31.18741],[29.88054,31.18728],[29.88074,31.18478],[29.87934,31.18401],[29.87927,31.18409],[29.87923,31.18407],[29.87918,31.18411],[29.87837,31.18486],[29.87799,31.18777],[29.87788,31.18797],[29.87764,31.18817],[29.87751,31.18825],[29.87742,31.18824],[29.87729,31.18805],[29.87298,31.19094],[29.87284,31.19087],[29.87186,31.1899],[29.87168,31.18999],[29.87074,31.18866],[29.87063,31.18825],[29.87026,31.18768],[29.8698,31.18686],[29.86963,31.18651],[29.86952,31.18613],[29.86953,31.18559],[29.86965,31.18511],[29.86979,31.18476],[29.87097,31.18261],[29.87106,31.18257],[29.87142,31.18269],[29.87152,31.18291],[29.87034,31.18509],[29.87014,31.18625],[29.87033,31.18654],[29.8703,31.1866],[29.87062,31.18712],[29.8707,31.18713],[29.87079,31.18727],[29.87202,31.18777],[29.87433,31.18613],[29.87771,31.18348],[29.87482,31.18032],[29.87498,31.1802],[29.87426,31.17935],[29.8745,31.17919],[29.87508,31.17982],[29.87587,31.17931],[29.87588,31.17927],[29.87538,31.17862],[29.87492,31.1781],[29.87464,31.17829],[29.87502,31.1787],[29.87507,31.1788],[29.87503,31.17883],[29.87489,31.17873],[29.87454,31.17836],[29.87442,31.17833],[29.87387,31.17871],[29.87369,31.17855],[29.87381,31.17846],[29.87391,31.17855],[29.87448,31.17815],[29.87398,31.17762],[29.8734,31.17802],[29.87367,31.17831],[29.87355,31.17838],[29.87168,31.17644],[29.87175,31.17637],[29.8718,31.17639],[29.87213,31.17599],[29.87104,31.17539],[29.8719,31.17423],[29.87165,31.17408],[29.87171,31.174],[29.87153,31.1739],[29.87152,31.17385],[29.87136,31.17375],[29.87133,31.17379],[29.8715,31.17389],[29.87144,31.17397],[29.87138,31.17393],[29.87129,31.17397],[29.87103,31.17385],[29.87075,31.17421],[29.86595,31.17421],[29.86596,31.17109],[29.86594,31.17088],[29.86586,31.17067],[29.86589,31.17058],[29.86538,31.17051],[29.86537,31.17048],[29.8652,31.17049],[29.86511,31.17043],[29.86393,31.17079],[29.86319,31.17027],[29.86437,31.16991],[29.86386,31.16953],[29.86268,31.16991],[29.86193,31.16936],[29.86311,31.16899],[29.8626,31.16862],[29.86142,31.169],[29.86067,31.16846],[29.86184,31.16809],[29.8619,31.16798],[29.86043,31.16678],[29.86071,31.16637],[29.86064,31.16651],[29.86069,31.16657],[29.86077,31.16653],[29.8609,31.1664],[29.86098,31.16624],[29.86095,31.16611],[29.86085,31.16607],[29.86079,31.16615],[29.86073,31.16612],[29.86078,31.16601],[29.8607,31.16601],[29.86063,31.16595],[29.86057,31.16606],[29.86048,31.16603],[29.8606,31.16583],[29.86053,31.16583],[29.86044,31.16576],[29.86038,31.16589],[29.86032,31.16587],[29.86039,31.16574],[29.86029,31.16565],[29.86021,31.16569],[29.86024,31.16572],[29.86022,31.16574],[29.8597,31.16534],[29.85954,31.16531],[29.85914,31.1659],[29.8596,31.16629],[29.85946,31.16642],[29.85827,31.16547],[29.85765,31.16645],[29.85762,31.16644],[29.85769,31.16633],[29.85717,31.16611],[29.85628,31.16759],[29.8572,31.16953],[29.85944,31.17111],[29.85942,31.17114],[29.85909,31.1709],[29.85896,31.17084],[29.85898,31.17082],[29.85892,31.17081],[29.85893,31.17079],[29.85887,31.17077],[29.85888,31.17075],[29.85862,31.17061],[29.85862,31.17056],[29.85851,31.17051],[29.85852,31.1705],[29.8584,31.17043],[29.85834,31.17036],[29.85832,31.17038],[29.85827,31.17032],[29.85823,31.17031],[29.85824,31.1703],[29.85815,31.17028],[29.85811,31.17025],[29.85813,31.17022],[29.85769,31.16994],[29.8575,31.17017],[29.85741,31.17011],[29.85764,31.16989],[29.85731,31.16969],[29.85733,31.16967],[29.85716,31.16955],[29.85679,31.1687],[29.85623,31.1676],[29.85521,31.16761],[29.85521,31.16764],[29.85505,31.16764],[29.85504,31.16755],[29.85624,31.16752],[29.8571,31.16612],[29.85701,31.16608],[29.85705,31.16601],[29.85713,31.16605],[29.85724,31.16588],[29.85716,31.16585],[29.85721,31.16576],[29.8573,31.16581],[29.85738,31.16565],[29.85729,31.1656],[29.85732,31.16552],[29.85743,31.16556],[29.85795,31.1647],[29.85641,31.16342],[29.85588,31.16417],[29.85598,31.16423],[29.85558,31.16484],[29.85528,31.16469],[29.85569,31.16407],[29.8558,31.16412],[29.85633,31.16336],[29.854,31.16142],[29.85379,31.16172],[29.85382,31.16173],[29.85372,31.16188],[29.85411,31.16282],[29.85411,31.1629],[29.85402,31.16292],[29.85363,31.1635],[29.85385,31.1636],[29.85389,31.16355],[29.85392,31.16358],[29.8539,31.16362],[29.85392,31.16363],[29.85388,31.16369],[29.85361,31.16355],[29.85349,31.16374],[29.85374,31.16387],[29.85364,31.16395],[29.85362,31.16394],[29.85366,31.16388],[29.85346,31.16376],[29.85333,31.16396],[29.8536,31.16409],[29.85356,31.16416],[29.8533,31.16402],[29.85282,31.16475],[29.85299,31.16485],[29.85302,31.1648],[29.85307,31.16482],[29.85304,31.16486],[29.85309,31.1649],[29.85305,31.16496],[29.85278,31.16481],[29.85265,31.165],[29.8529,31.16512],[29.85288,31.16517],[29.85279,31.16517],[29.8528,31.16514],[29.85263,31.16504],[29.8525,31.16522],[29.85278,31.16536],[29.85273,31.16542],[29.85247,31.16527],[29.85206,31.16585],[29.85369,31.16755],[29.85373,31.16753],[29.85381,31.16763],[29.85372,31.16769],[29.85203,31.16593],[29.85194,31.16605],[29.85196,31.16607],[29.85193,31.16616],[29.85191,31.16615],[29.85182,31.16625],[29.85176,31.16622],[29.85179,31.16616],[29.85175,31.16618],[29.8517,31.16615],[29.85175,31.16606],[29.85172,31.16605],[29.85178,31.16594],[29.85183,31.16597],[29.85186,31.16594],[29.85186,31.16585],[29.8519,31.16578],[29.85193,31.16579],[29.85195,31.1657],[29.852,31.16572],[29.8525,31.165],[29.85246,31.16498],[29.8526,31.16476],[29.85263,31.16477],[29.85264,31.1647],[29.85267,31.1647],[29.85263,31.16468],[29.85265,31.16464],[29.85271,31.16464],[29.85269,31.16467],[29.85272,31.16468],[29.85276,31.16462],[29.85271,31.1646],[29.85277,31.1645],[29.85281,31.16451],[29.85283,31.1644],[29.85286,31.16441],[29.85298,31.16423],[29.85296,31.16421],[29.85305,31.1641],[29.85302,31.16409],[29.85305,31.16403],[29.85314,31.16403],[29.85378,31.16299],[29.85375,31.1629],[29.85372,31.1629],[29.85371,31.16286],[29.85373,31.16285],[29.85371,31.16277],[29.85368,31.16278],[29.85366,31.16273],[29.85369,31.16272],[29.85358,31.16245],[29.85354,31.16241],[29.85357,31.16239],[29.8535,31.16233],[29.85354,31.1623],[29.8535,31.16223],[29.85345,31.16226],[29.85342,31.16222],[29.85345,31.1622],[29.85339,31.16204],[29.85335,31.16205],[29.85334,31.16202],[29.85339,31.162],[29.85337,31.16197],[29.85331,31.16198],[29.8533,31.16193],[29.85332,31.16184],[29.85336,31.16184],[29.85335,31.16179],[29.85338,31.16176],[29.85341,31.16178],[29.85344,31.16174],[29.85341,31.16173],[29.85345,31.16167],[29.85349,31.16168],[29.85349,31.16161],[29.85352,31.16162],[29.85353,31.16157],[29.85372,31.16134],[29.85357,31.16096],[29.85339,31.16064],[29.85315,31.16035],[29.85291,31.16044],[29.85276,31.16033],[29.85274,31.16024],[29.85268,31.16016],[29.85217,31.16],[29.85189,31.15983],[29.85188,31.15976],[29.85201,31.15969],[29.85202,31.15965],[29.85193,31.15948],[29.85173,31.15942],[29.85169,31.15937],[29.85193,31.15905],[29.85193,31.15894],[29.85187,31.15885],[29.85169,31.15871],[29.85114,31.15839],[29.85055,31.15796],[29.85051,31.15787],[29.8505,31.15766],[29.85044,31.15748],[29.85029,31.1572],[29.85015,31.15704],[29.84999,31.15695],[29.84979,31.15692],[29.84955,31.15696],[29.84937,31.15704],[29.84923,31.15702],[29.84912,31.15695],[29.84906,31.15684],[29.84902,31.15664],[29.84876,31.15632],[29.84847,31.15614],[29.84819,31.1561],[29.84792,31.15622],[29.8475,31.1563],[29.84737,31.15636],[29.84731,31.15643],[29.84737,31.15671],[29.8473,31.15683],[29.84723,31.15684],[29.84714,31.1568],[29.84708,31.15673],[29.84713,31.15665],[29.84714,31.15652],[29.84705,31.15649],[29.84656,31.15653],[29.84647,31.1565],[29.84646,31.15644],[29.84682,31.15632],[29.84705,31.15635],[29.84714,31.15632],[29.84734,31.15608],[29.84733,31.15572],[29.84725,31.15554],[29.84701,31.15524],[29.84664,31.15499],[29.84644,31.15502],[29.84615,31.15497],[29.84567,31.15462],[29.84526,31.15448],[29.84502,31.1545],[29.84499,31.15467],[29.84492,31.15476],[29.84462,31.15512],[29.84455,31.15517],[29.84451,31.15515],[29.84455,31.15498],[29.84451,31.15478],[29.84425,31.15451],[29.84385,31.15425],[29.84374,31.15419],[29.84354,31.15419],[29.84338,31.1541],[29.84335,31.15406],[29.84342,31.15393],[29.84342,31.15388],[29.8434,31.15375],[29.84331,31.15365],[29.8431,31.15357],[29.84284,31.15366],[29.84284,31.15358],[29.84303,31.15339],[29.84332,31.15323],[29.84338,31.15311],[29.84336,31.15285],[29.84329,31.1526],[29.84291,31.15206],[29.84287,31.15195],[29.84269,31.15178],[29.84253,31.1518],[29.84241,31.15151],[29.84226,31.15098],[29.84198,31.15047],[29.84188,31.15049],[29.8418,31.15035],[29.84184,31.15033],[29.84184,31.15027],[29.84168,31.1501],[29.84136,31.14987],[29.84128,31.14995],[29.84077,31.14956],[29.84058,31.14951],[29.84042,31.14953],[29.84022,31.14973],[29.84006,31.14962],[29.84008,31.14946],[29.84005,31.14934],[29.83984,31.1492],[29.83897,31.14877],[29.83885,31.14855],[29.83861,31.14837],[29.8386,31.14824],[29.83846,31.14807],[29.8381,31.14787],[29.83764,31.14754],[29.83717,31.14727],[29.83699,31.14725],[29.83662,31.14747],[29.83617,31.1477],[29.83596,31.14777],[29.83568,31.14782],[29.83537,31.14776],[29.83388,31.14674],[29.83382,31.14657],[29.83389,31.1465],[29.83405,31.14648],[29.83418,31.14653],[29.83536,31.14749],[29.8357,31.14755],[29.83592,31.14754],[29.83608,31.14751],[29.836,31.14739],[29.83578,31.14719],[29.83582,31.14716],[29.83604,31.14734],[29.83645,31.14711],[29.8361,31.14667],[29.83567,31.14694],[29.83477,31.14615],[29.83488,31.14599],[29.83489,31.14591],[29.83462,31.1456],[29.83452,31.14551],[29.8343,31.14551],[29.83421,31.14548],[29.83405,31.14531],[29.83399,31.14507],[29.83392,31.14501],[29.834,31.14492],[29.83382,31.14479],[29.83397,31.14465],[29.83398,31.14457],[29.83385,31.14439],[29.83376,31.14436],[29.83356,31.14443],[29.83346,31.14441],[29.83337,31.14428],[29.8334,31.14422],[29.83347,31.14422],[29.83346,31.14418],[29.83317,31.14417],[29.83314,31.14397],[29.83303,31.14376],[29.83292,31.14369],[29.83281,31.14366],[29.83245,31.14372],[29.83237,31.14369],[29.83234,31.14366],[29.83245,31.1435],[29.83245,31.14341],[29.83239,31.14333],[29.83232,31.14329],[29.83211,31.14329],[29.832,31.14318],[29.83202,31.14311],[29.83191,31.14299],[29.83169,31.14294],[29.83131,31.14293],[29.83124,31.14286],[29.83125,31.1428],[29.83136,31.14273],[29.83095,31.14247],[29.83073,31.1426],[29.83051,31.14282],[29.83043,31.14283],[29.83037,31.14278],[29.83038,31.1426],[29.83057,31.14236],[29.8306,31.14225],[29.83052,31.14188],[29.83028,31.14166],[29.8297,31.14131],[29.8293,31.14118],[29.82897,31.14115],[29.8289,31.14111],[29.82887,31.14098],[29.82893,31.14084],[29.82892,31.14075],[29.82874,31.1405],[29.82852,31.14035],[29.82845,31.14033],[29.82827,31.14048],[29.82804,31.14047],[29.82794,31.14051],[29.8278,31.14048],[29.82775,31.14045],[29.82777,31.14037],[29.82774,31.14029],[29.82771,31.14025],[29.8276,31.14027],[29.82758,31.14024],[29.82769,31.14015],[29.82761,31.13999],[29.82756,31.1398],[29.8275,31.13975],[29.82741,31.13969],[29.8273,31.13969],[29.82714,31.13975],[29.82714,31.13961],[29.82698,31.13947],[29.82612,31.13922],[29.82588,31.1392],[29.82574,31.13902],[29.82523,31.13894],[29.82475,31.13892],[29.82467,31.13898],[29.82458,31.13919],[29.82459,31.13939],[29.82452,31.13967],[29.82447,31.1397],[29.8245,31.13988],[29.82445,31.13992],[29.82438,31.1399],[29.82423,31.13978],[29.82419,31.13956],[29.82424,31.13933],[29.82446,31.13877],[29.82444,31.13867],[29.82429,31.13848],[29.82438,31.13808],[29.82419,31.13786],[29.82377,31.13763],[29.82238,31.13715],[29.822,31.13705],[29.82123,31.13691],[29.82051,31.13688],[29.81997,31.13695],[29.81945,31.13713],[29.81938,31.13722],[29.81935,31.13747],[29.8193,31.13765],[29.81923,31.13772],[29.81916,31.13773],[29.81895,31.1376],[29.81869,31.1375],[29.819,31.13724],[29.81897,31.13707],[29.81887,31.13696],[29.81868,31.13684],[29.81855,31.13681],[29.81847,31.13684],[29.81829,31.13701],[29.8182,31.13704],[29.81819,31.13699],[29.81829,31.13684],[29.81827,31.13678],[29.81821,31.13674],[29.81809,31.13671],[29.81788,31.13671],[29.81772,31.13664],[29.81744,31.13667],[29.81743,31.13663],[29.81753,31.13648],[29.81753,31.13641],[29.81748,31.13636],[29.81738,31.13635],[29.81735,31.13628],[29.81723,31.13626],[29.81723,31.13611],[29.81711,31.13601],[29.81699,31.13599],[29.81686,31.13604],[29.8168,31.13612],[29.81686,31.13624],[29.81683,31.13634],[29.81669,31.13646],[29.81657,31.13646],[29.81649,31.13631],[29.81649,31.13623],[29.81672,31.13598],[29.81676,31.13577],[29.81668,31.13559],[29.81648,31.13544],[29.81638,31.13542],[29.81626,31.13547],[29.81616,31.13568],[29.816,31.13569],[29.81567,31.13583],[29.81552,31.13584],[29.81523,31.13568],[29.81509,31.13566],[29.81502,31.1356],[29.81503,31.13552],[29.81527,31.13522],[29.81527,31.13513],[29.81522,31.13504],[29.81509,31.13495],[29.81494,31.13489],[29.81485,31.1349],[29.81469,31.13498],[29.81462,31.13497],[29.81448,31.1347],[29.81415,31.13446],[29.81397,31.1344],[29.81346,31.13429],[29.81266,31.13434],[29.81229,31.13418],[29.81212,31.13417],[29.81191,31.1343],[29.8114,31.13447],[29.81119,31.13461],[29.81115,31.13469],[29.81101,31.13777],[29.811,31.1398],[29.81105,31.13996],[29.81105,31.14003],[29.81092,31.14017],[29.81063,31.14029],[29.81058,31.14037],[29.81051,31.14037],[29.81047,31.14031],[29.81053,31.14025],[29.81046,31.14017],[29.81065,31.13472],[29.81049,31.13464],[29.80999,31.13453],[29.8095,31.13418],[29.80925,31.13414],[29.80863,31.13431],[29.80807,31.13451],[29.8075,31.13462],[29.80716,31.13475],[29.80638,31.1353],[29.80496,31.13661],[29.80488,31.13655],[29.80458,31.13683],[29.80454,31.13679],[29.80483,31.13651],[29.80475,31.13645],[29.80445,31.13671],[29.8044,31.13668],[29.80469,31.13641],[29.80429,31.13609],[29.80433,31.13606],[29.8043,31.13603],[29.80376,31.13568],[29.80339,31.13571],[29.80291,31.13587],[29.80278,31.13596],[29.8027,31.13611],[29.8027,31.1368],[29.80274,31.13782],[29.80284,31.13845],[29.80282,31.13852],[29.8025,31.13864],[29.80197,31.13893],[29.80101,31.13955],[29.8012,31.1399],[29.8014,31.14014],[29.80144,31.14022],[29.80142,31.14027],[29.80328,31.14272],[29.80309,31.14283],[29.80298,31.14276],[29.80296,31.14279],[29.80303,31.14286],[29.80234,31.14327],[29.80216,31.1433],[29.80156,31.1432],[29.80144,31.14313],[29.80103,31.14305],[29.79825,31.13938],[29.79857,31.13917],[29.79898,31.139],[29.79908,31.13893],[29.79907,31.13885],[29.79879,31.13854],[29.79851,31.13811],[29.7985,31.138],[29.79834,31.1379],[29.79814,31.13764],[29.7981,31.13737],[29.79801,31.13716],[29.79758,31.13658],[29.7973,31.13614],[29.79647,31.13505],[29.79625,31.13489],[29.79605,31.13465],[29.79601,31.13469],[29.79592,31.13458],[29.79595,31.13454],[29.79575,31.13432],[29.79573,31.1342],[29.79559,31.13405],[29.79529,31.13382],[29.7951,31.13374],[29.79472,31.13368],[29.79454,31.1337],[29.79438,31.13383],[29.79423,31.13391],[29.79383,31.13403],[29.79373,31.13411],[29.79351,31.13416],[29.79338,31.13423],[29.79327,31.13435],[29.79322,31.13445],[29.79332,31.13454],[29.79331,31.13463],[29.79306,31.13485],[29.79311,31.13497],[29.79319,31.135],[29.79325,31.13507],[29.79323,31.13516],[29.79335,31.13531],[29.79338,31.13541],[29.79324,31.13557],[29.7932,31.13566],[29.79258,31.13604],[29.79264,31.13613],[29.79252,31.13619],[29.79242,31.13608],[29.79199,31.13637],[29.79181,31.13638],[29.79172,31.13655],[29.79155,31.13675],[29.79174,31.13713],[29.79207,31.13754],[29.79232,31.13774],[29.79274,31.13833],[29.79309,31.1387],[29.79309,31.13879],[29.79317,31.13886],[29.79323,31.13887],[29.79335,31.13861],[29.79342,31.13858],[29.79352,31.13863],[29.79378,31.13918],[29.79384,31.13937],[29.79414,31.13988],[29.79432,31.14012],[29.79455,31.14059],[29.79473,31.14076],[29.79485,31.14094],[29.79483,31.14099],[29.79491,31.14105],[29.79494,31.14114],[29.79508,31.14116],[29.79529,31.14102],[29.79574,31.14082],[29.79579,31.14076],[29.79606,31.14099],[29.7963,31.1413],[29.7968,31.1421],[29.79823,31.14394],[29.79857,31.14444],[29.79857,31.14449],[29.79777,31.14495],[29.79635,31.14594],[29.79597,31.14599],[29.79384,31.14478],[29.79407,31.14431],[29.79421,31.14415],[29.79421,31.14402],[29.79413,31.14392],[29.79375,31.14368],[29.7934,31.14351],[29.79285,31.14312],[29.79273,31.14309],[29.79274,31.14306],[29.79222,31.14275],[29.79189,31.14256],[29.79126,31.14229],[29.79058,31.14186],[29.79023,31.14171],[29.79005,31.14176],[29.78963,31.14195],[29.78928,31.14221],[29.78912,31.14236],[29.78885,31.14268],[29.78874,31.14302],[29.78882,31.14313],[29.78952,31.14371],[29.78975,31.14395],[29.79046,31.14457],[29.79048,31.14462],[29.79043,31.14468],[29.79073,31.14493],[29.79051,31.14515],[29.79034,31.14499],[29.79019,31.14491],[29.79001,31.14487],[29.78975,31.14489],[29.7896,31.14496],[29.78924,31.14527],[29.78906,31.14539],[29.78884,31.1454],[29.78871,31.14532],[29.78872,31.14526],[29.78886,31.14518],[29.78889,31.14509],[29.78884,31.14498],[29.78888,31.14488],[29.78906,31.1447],[29.78938,31.14454],[29.78955,31.14434],[29.78906,31.14388],[29.78894,31.14381],[29.78879,31.14383],[29.7886,31.14367],[29.78845,31.1438],[29.78836,31.14374],[29.78829,31.14379],[29.78824,31.14375],[29.78775,31.14418],[29.78799,31.14447],[29.78793,31.14453],[29.78762,31.14427],[29.78733,31.14451],[29.78665,31.14473],[29.78652,31.1447],[29.78622,31.14454],[29.78608,31.14452],[29.78594,31.14463],[29.78581,31.14481],[29.78573,31.14503],[29.78551,31.14532],[29.78552,31.14544],[29.78547,31.14557],[29.78554,31.14564],[29.78637,31.14611],[29.78641,31.14606],[29.78647,31.14609],[29.78643,31.14614],[29.78694,31.14647],[29.78718,31.14657],[29.78741,31.14654],[29.78796,31.14641],[29.78819,31.14646],[29.78857,31.14659],[29.78881,31.14663],[29.78972,31.14653],[29.79065,31.14652],[29.79152,31.14674],[29.79223,31.14696],[29.7927,31.14701],[29.79297,31.14695],[29.79341,31.14672],[29.79359,31.14656],[29.79372,31.14651],[29.79406,31.14652],[29.79451,31.14665],[29.79473,31.14679],[29.79551,31.14747],[29.79571,31.14772],[29.79594,31.14809],[29.7962,31.14858],[29.7967,31.14987],[29.7972,31.15095],[29.7974,31.1515],[29.79791,31.1524],[29.79816,31.15299],[29.79828,31.15337],[29.79838,31.15349],[29.79866,31.15364],[29.79917,31.15381],[29.79945,31.15381],[29.7997,31.15396],[29.79981,31.15408],[29.80049,31.15425],[29.80133,31.15446],[29.8014,31.15446],[29.80152,31.1544],[29.80175,31.15444],[29.80188,31.15448],[29.80214,31.15464],[29.80263,31.15473],[29.80279,31.15481],[29.80329,31.15492],[29.80346,31.15494],[29.80375,31.15491],[29.80411,31.15513],[29.80511,31.15537],[29.80545,31.15544],[29.80564,31.15545],[29.80594,31.15554],[29.80612,31.15547],[29.80633,31.15552],[29.8064,31.15556],[29.80644,31.15564],[29.80645,31.15585],[29.80637,31.15592],[29.80622,31.15599],[29.80607,31.156],[29.80591,31.15598],[29.80387,31.15541],[29.8027,31.15514],[29.79893,31.15405],[29.79841,31.15394],[29.79744,31.15355],[29.79676,31.15323],[29.79538,31.15238],[29.79247,31.15035],[29.79175,31.1498],[29.79161,31.14992],[29.7917,31.14998],[29.79176,31.14993],[29.79226,31.1503],[29.79213,31.15036],[29.79208,31.15042],[29.79214,31.15058],[29.79213,31.15065],[29.79207,31.15071],[29.79177,31.15079],[29.79148,31.15077],[29.79135,31.15083],[29.79121,31.15095],[29.79091,31.15102],[29.79081,31.15097],[29.79077,31.15087],[29.79078,31.15076],[29.79086,31.15058],[29.79085,31.1505],[29.79079,31.15045],[29.7906,31.15039],[29.79046,31.15017],[29.79035,31.15008],[29.78984,31.14994],[29.78973,31.14995],[29.78952,31.15005],[29.78929,31.15002],[29.78891,31.14967],[29.78849,31.14943],[29.78826,31.14934],[29.78797,31.14937],[29.78779,31.14949],[29.78774,31.14949],[29.78773,31.14939],[29.78784,31.14922],[29.7881,31.14917],[29.78836,31.14894],[29.7884,31.14894],[29.78843,31.149],[29.78837,31.14916],[29.78846,31.14915],[29.7886,31.14909],[29.78861,31.14902],[29.78856,31.14891],[29.78838,31.14871],[29.78811,31.14858],[29.78765,31.14849],[29.78741,31.14836],[29.78718,31.14819],[29.78661,31.1479],[29.78641,31.14774],[29.78629,31.14748],[29.78618,31.14733],[29.78595,31.14718],[29.78574,31.14715],[29.78547,31.14725],[29.78541,31.14722],[29.78533,31.14711],[29.78517,31.14709],[29.78491,31.14713],[29.78462,31.14727],[29.78459,31.14718],[29.78471,31.147],[29.78471,31.1469],[29.78462,31.14669],[29.78445,31.14648],[29.78434,31.14643],[29.78403,31.14636],[29.78389,31.1461],[29.78377,31.146],[29.78362,31.14593],[29.78346,31.14592],[29.78309,31.14603],[29.78297,31.14603],[29.78292,31.14599],[29.78291,31.14593],[29.78296,31.14585],[29.78364,31.14504],[29.78374,31.14479],[29.78383,31.14446],[29.78394,31.14429],[29.78396,31.14415],[29.78394,31.14402],[29.7837,31.14335],[29.78357,31.14263],[29.78356,31.14226],[29.78364,31.14162],[29.78362,31.14141],[29.78351,31.14106],[29.78326,31.13989],[29.78309,31.13946],[29.78267,31.13814],[29.78256,31.13789],[29.78234,31.13754],[29.78199,31.13712],[29.78191,31.13679],[29.78156,31.13632],[29.7811,31.13561],[29.78081,31.13531],[29.78025,31.13463],[29.78008,31.13434],[29.77983,31.13407],[29.77971,31.13376],[29.77961,31.13362],[29.77943,31.13342],[29.77905,31.13314],[29.77863,31.13251],[29.77805,31.13192],[29.77703,31.13068],[29.77562,31.12935],[29.77532,31.12914],[29.77506,31.12885],[29.77468,31.12864],[29.77422,31.12815],[29.7738,31.12779],[29.77358,31.12744],[29.77345,31.12731],[29.77267,31.12676],[29.77246,31.12651],[29.77196,31.12615],[29.7717,31.126],[29.7713,31.12546],[29.7705,31.1248],[29.76995,31.1242],[29.76905,31.12352],[29.76846,31.12315],[29.76838,31.12305],[29.76827,31.12279],[29.76817,31.12268],[29.76782,31.12249],[29.76719,31.12198],[29.76646,31.12154],[29.76594,31.12114],[29.76524,31.1207],[29.76488,31.12052],[29.76418,31.11977],[29.7637,31.1194],[29.76298,31.11868],[29.76213,31.11813],[29.76177,31.11784],[29.76148,31.11756],[29.76095,31.11719],[29.76083,31.11699],[29.76061,31.11675],[29.75888,31.11554],[29.75831,31.11507],[29.75812,31.11482],[29.75729,31.11433],[29.75676,31.11388],[29.75535,31.1129],[29.7546,31.11227],[29.75406,31.11191],[29.75356,31.11148],[29.75244,31.11083],[29.75193,31.1104],[29.75168,31.11013],[29.75084,31.1095],[29.75067,31.10927],[29.75001,31.10865],[29.74964,31.10841],[29.74922,31.10819],[29.74858,31.10778],[29.74841,31.1076],[29.74791,31.10726],[29.74743,31.10702],[29.74682,31.10659],[29.74658,31.10648],[29.74639,31.10618],[29.74598,31.10584],[29.74535,31.10543],[29.74494,31.10528],[29.74447,31.10491],[29.74428,31.10466],[29.74373,31.10436],[29.74366,31.10431],[29.7436,31.1042],[29.74324,31.10397],[29.74259,31.10346],[29.74189,31.1031],[29.74164,31.10282],[29.74123,31.10251],[29.7406,31.10213],[29.74019,31.10197],[29.74011,31.10183],[29.7399,31.10167],[29.73982,31.10152],[29.73973,31.10143],[29.73931,31.1012],[29.73909,31.10116],[29.73876,31.10085],[29.73857,31.10072],[29.73817,31.10052],[29.73789,31.10047],[29.73781,31.1004],[29.7377,31.10022],[29.73689,31.09968],[29.73637,31.09929],[29.7362,31.09923],[29.73598,31.09921],[29.73586,31.0991],[29.73488,31.09849],[29.73435,31.09822],[29.73395,31.09789],[29.73344,31.09755],[29.73295,31.0973],[29.7328,31.09708],[29.73265,31.09697],[29.73228,31.09683],[29.73216,31.09663],[29.73193,31.09645],[29.73169,31.09635],[29.73115,31.09597],[29.73001,31.09548],[29.72978,31.09529],[29.72898,31.09479],[29.72839,31.09454],[29.72801,31.09427],[29.72773,31.09414],[29.72669,31.09353],[29.72577,31.09292],[29.72523,31.09262],[29.72469,31.09236],[29.72423,31.0922],[29.72283,31.09141],[29.72219,31.09116],[29.72015,31.08971],[29.71935,31.08929],[29.71911,31.08912],[29.71749,31.08845],[29.71707,31.08821],[29.71512,31.08737],[29.71475,31.08725],[29.71436,31.08716],[29.71413,31.08736],[29.71406,31.08732],[29.71407,31.08726],[29.71379,31.08712],[29.71369,31.08714],[29.71366,31.0871],[29.71368,31.08703],[29.71385,31.08672],[29.71368,31.08653],[29.71257,31.08598],[29.71221,31.08571],[29.71065,31.085],[29.71024,31.08473],[29.70935,31.08428],[29.70862,31.0838],[29.70827,31.08363],[29.70798,31.08342],[29.70716,31.08305],[29.70678,31.08283],[29.70615,31.08227],[29.70554,31.08188],[29.70501,31.08138],[29.70474,31.08119],[29.70459,31.08101],[29.70408,31.08058],[29.70333,31.08001],[29.70232,31.07909],[29.70199,31.07885],[29.70059,31.07756],[29.70014,31.07719],[29.69971,31.07691],[29.69957,31.07677],[29.69948,31.07663],[29.69871,31.07593],[29.6976,31.07496],[29.69721,31.07468],[29.69691,31.07434],[29.69592,31.07344],[29.6957,31.07316],[29.69517,31.07272],[29.69473,31.07225],[29.69457,31.07214],[29.69422,31.07197],[29.69367,31.07159],[29.69349,31.07142],[29.69296,31.07104],[29.69233,31.07067],[29.69205,31.07028],[29.69157,31.07003],[29.69119,31.06968],[29.69089,31.06954],[29.69054,31.06931],[29.68991,31.06874],[29.68871,31.06792],[29.68845,31.06762],[29.68798,31.06727],[29.68771,31.06695],[29.68736,31.0667],[29.68685,31.0664],[29.68403,31.06442],[29.68354,31.06399],[29.683,31.06347],[29.68267,31.06321],[29.68248,31.06295],[29.68204,31.06271],[29.68196,31.0626],[29.68185,31.06229],[29.68088,31.06172],[29.68068,31.0615],[29.68008,31.06106],[29.67955,31.0608],[29.67925,31.06062],[29.67898,31.06039],[29.67743,31.05929],[29.67685,31.05884],[29.67661,31.05871],[29.67569,31.05808],[29.67311,31.05647],[29.67244,31.05622],[29.67208,31.05618],[29.67183,31.05617],[29.6714,31.05628],[29.67115,31.05629],[29.67109,31.05624],[29.67111,31.05618],[29.67118,31.05614],[29.67118,31.05609],[29.67107,31.05593],[29.67154,31.05511],[29.67064,31.05474],[29.67032,31.05537],[29.67029,31.05529],[29.67021,31.05523],[29.66996,31.05558],[29.66992,31.05568],[29.66993,31.05575],[29.66987,31.05586],[29.66989,31.05607],[29.66998,31.05616],[29.6702,31.05627],[29.67031,31.0564],[29.67036,31.05639],[29.67057,31.05652],[29.67076,31.0568],[29.67105,31.05706],[29.67132,31.05717],[29.67135,31.05723],[29.67132,31.05731],[29.67121,31.05733],[29.6711,31.05727],[29.66989,31.05639],[29.6697,31.05615],[29.66964,31.05585],[29.66967,31.05558],[29.67005,31.05494],[29.6702,31.05463],[29.66964,31.05448],[29.65101,31.04238],[29.62294,31.02467],[29.61376,31.01899],[29.60665,31.01436],[29.59813,31.00846],[29.59231,31.00492],[29.58941,31.00282],[29.5866,31.00025],[29.58466,30.99853],[29.58252,30.99651],[29.58148,30.99561],[29.57931,30.99437],[29.56935,30.98899],[29.56687,30.98684],[29.5641,30.98522],[29.55984,30.98261],[29.55687,30.98057],[29.55559,30.97959],[29.55431,30.97878],[29.54877,30.97542],[29.54693,30.97472],[29.54161,30.97173],[29.53666,30.96904],[29.53205,30.96666],[29.52789,30.96506],[29.52436,30.96336],[29.52028,30.96165],[29.5175,30.96038],[29.51472,30.95888],[29.51235,30.95751],[29.50958,30.95583],[29.50771,30.95423],[29.49624,30.94836],[29.46032,30.92926],[29.42399,30.91262],[29.38329,30.89913],[29.37671,30.89625],[29.38584,30.88138],[29.39597,30.85985],[29.41787,30.84233],[29.42558,30.83514],[29.47191,30.79293],[29.51008,30.74847],[29.62518,30.76005],[29.63277,30.26278],[29.6331,30.26307],[29.71894,30.49825],[29.93942,30.58935],[29.93252,30.59808],[29.86673,30.646],[29.96044,30.73089],[29.9241,30.75879],[29.95852,30.78819],[29.95918,30.78887],[29.9162,30.82875],[29.85972,30.91744],[29.85149,30.93121],[29.89259,30.95058],[29.89787,30.95195],[29.90085,30.95277],[29.90321,30.95377],[29.90978,30.95401],[29.91186,30.95525],[29.91245,30.95657],[29.9118,30.95764],[29.91104,30.95879],[29.90877,30.96036],[29.90657,30.96297],[29.90565,30.96418],[29.90663,30.96503],[29.90734,30.9656],[29.90802,30.96618],[29.91165,30.96757],[29.91472,30.97013],[29.9164,30.97445],[29.9174,30.97684],[29.91672,30.98012],[29.91518,30.98385],[29.9143,30.98518],[29.91378,30.98614],[29.91176,30.98807],[29.90997,30.99077],[29.90769,30.99415],[29.90348,30.99887],[29.90235,31.00019],[29.91204,31.01624],[29.92724,31.04203],[29.93616,31.057],[29.98628,31.13938],[29.98916,31.18428],[30.03691,31.18543],[30.04219,31.19803],[30.04345,31.20158],[30.04386,31.20541],[30.04397,31.20577],[30.04519,31.20741],[30.04567,31.20812],[30.04704,31.21002],[30.0475,31.21054],[30.04782,31.21073],[30.04815,31.21077],[30.04854,31.21073],[30.05121,31.21004],[30.05302,31.20953],[30.05427,31.20934],[30.08034,31.28043],[30.08395,31.28021],[30.08388,31.28115],[30.08846,31.28122],[30.08835,31.28148],[30.08827,31.28156],[30.08824,31.28166],[30.08815,31.28176],[30.08766,31.28208],[30.08657,31.28264],[30.08644,31.28278],[30.08637,31.28293],[30.08634,31.28306],[30.08633,31.28457],[30.08648,31.2873],[30.08647,31.28797],[30.08649,31.28805],[30.08663,31.28828],[30.08641,31.28863],[30.08633,31.2888],[30.08635,31.28906],[30.08626,31.28924],[30.0862,31.28987],[30.08609,31.29024],[30.08576,31.29112],[30.08563,31.29127],[30.08497,31.29169],[30.08517,31.29208],[30.08524,31.29206],[30.08525,31.29209],[30.08514,31.29213],[30.08493,31.29172],[30.08477,31.29186],[30.08476,31.29198],[30.08467,31.29208],[30.08412,31.29238],[30.08356,31.29276],[30.08372,31.29281],[30.0837,31.29285],[30.08354,31.29279],[30.08326,31.29301],[30.08255,31.29334],[30.08152,31.29394],[30.07997,31.29532],[30.07965,31.29565],[30.07905,31.29618],[30.07931,31.29629],[30.07937,31.29622],[30.07943,31.29626],[30.07928,31.29643],[30.07943,31.29664],[30.07953,31.29659],[30.07955,31.29662],[30.07941,31.2967],[30.0792,31.29641],[30.07927,31.29632],[30.07901,31.29622],[30.0788,31.29639],[30.07874,31.2965],[30.07879,31.29679],[30.07876,31.29694],[30.07832,31.29761],[30.07832,31.29782],[30.07841,31.29785],[30.07841,31.29789],[30.07822,31.29811],[30.0782,31.29821],[30.07757,31.29868],[30.07718,31.29907],[30.07694,31.29939],[30.07666,31.29998],[30.07653,31.30057],[30.07655,31.3009],[30.07663,31.30111],[30.07698,31.30151],[30.07704,31.30167],[30.07704,31.30189],[30.07719,31.3021],[30.07667,31.30275],[30.07694,31.30288],[30.07699,31.3028],[30.07705,31.30283],[30.07692,31.30302],[30.07686,31.30299],[30.07692,31.3029],[30.07665,31.30277],[30.07662,31.30281],[30.07635,31.30326],[30.07629,31.30342],[30.07629,31.30349],[30.07636,31.30366],[30.07582,31.30422],[30.07609,31.30446],[30.07615,31.30441],[30.07618,31.30444],[30.07607,31.30451],[30.07578,31.30424],[30.07529,31.30476],[30.07483,31.30545],[30.07475,31.30565],[30.07393,31.30662],[30.07324,31.30764],[30.07196,31.30977],[30.07108,31.3109],[30.07094,31.31104],[30.07084,31.31128],[30.07093,31.3113],[30.07098,31.31122],[30.07101,31.31124],[30.07094,31.31133],[30.07083,31.3113],[30.07074,31.31149],[30.07057,31.31171],[30.07054,31.31181],[30.0706,31.3119],[30.07085,31.31188],[30.07109,31.31192],[30.07143,31.31192],[30.07183,31.31186],[30.07239,31.31165],[30.07318,31.3116],[30.07348,31.31168],[30.07386,31.31192],[30.07388,31.31199],[30.07385,31.31208],[30.07372,31.31224],[30.07365,31.31243],[30.07335,31.31293],[30.07313,31.31335],[30.07314,31.31343],[30.07334,31.31374],[30.07343,31.31377],[30.0735,31.3137],[30.07361,31.31371],[30.0736,31.31392],[30.07413,31.31394],[30.07413,31.31419],[30.07381,31.31419],[30.07377,31.31524],[30.07358,31.31523],[30.07345,31.31518],[30.07337,31.3152],[30.07306,31.31595],[30.07256,31.31673],[30.07206,31.31729],[30.07178,31.31751],[30.07146,31.31763],[30.07118,31.3177],[30.07085,31.31772],[30.07037,31.31766],[30.06992,31.31752],[30.0695,31.31734],[30.069,31.31702],[30.06885,31.31696],[30.06876,31.31696],[30.06851,31.31705],[30.06842,31.31715],[30.06828,31.31751],[30.06805,31.31842],[30.06802,31.31871],[30.06809,31.31881],[30.0681,31.31898],[30.06824,31.3191],[30.06825,31.31917],[30.06799,31.32053],[30.06783,31.32112],[30.06788,31.32136],[30.06792,31.32134],[30.06794,31.32107],[30.06802,31.32092],[30.06834,31.32073],[30.06863,31.32081],[30.06879,31.32067],[30.06935,31.32035],[30.06932,31.32029],[30.06909,31.32024],[30.06902,31.32017],[30.06906,31.32009],[30.06938,31.31999],[30.06978,31.31992],[30.07005,31.31998],[30.07054,31.31987],[30.07075,31.31991],[30.07088,31.31997],[30.07099,31.31996],[30.07105,31.31991],[30.07106,31.31981],[30.071,31.31969],[30.07077,31.31944],[30.07052,31.31931],[30.07035,31.31918],[30.07014,31.3189],[30.07001,31.31862],[30.06998,31.31841],[30.07005,31.3183],[30.07021,31.31821],[30.07039,31.31821],[30.07061,31.31834],[30.07072,31.31845],[30.07084,31.31877],[30.07129,31.31939],[30.0715,31.31986],[30.07162,31.32019],[30.0718,31.32109],[30.07194,31.3212],[30.07187,31.32145],[30.07189,31.32181],[30.07203,31.32224],[30.07214,31.32248],[30.07255,31.32303],[30.07353,31.3231],[30.07357,31.32305],[30.07347,31.32579],[30.07353,31.32758],[30.07995,31.33008],[30.08029,31.32976],[30.08033,31.32978],[30.08019,31.32992],[30.08025,31.33013],[30.08022,31.33026],[30.08026,31.33045],[30.08021,31.33061],[30.07999,31.33079],[30.07995,31.33089],[30.0798,31.33101],[30.07984,31.33106],[30.08012,31.33114],[30.08019,31.33109],[30.08021,31.33098],[30.08031,31.33089],[30.08032,31.3304],[30.08034,31.3303],[30.08043,31.33017],[30.08213,31.32864],[30.0822,31.32841],[30.08236,31.32835],[30.08246,31.32838],[30.08249,31.32844],[30.08249,31.32848],[30.08237,31.32864],[30.0818,31.32913],[30.08131,31.32962],[30.08056,31.33026],[30.08053,31.33036],[30.08052,31.33101],[30.08057,31.33114],[30.08063,31.33118]],[[29.92904,31.18127],[29.9374,31.1703],[29.93842,31.16793],[29.93857,31.16775],[29.90086,31.13828],[29.93117,31.1285],[29.90374,31.11835],[29.91765,31.1062],[29.89067,31.1033],[29.87547,31.09237],[29.87412,31.10757],[29.87436,31.1077],[29.87601,31.10824],[29.87604,31.10875],[29.86904,31.10647],[29.86505,31.1051],[29.85979,31.10206],[29.85793,31.10043],[29.8577,31.10183],[29.8549,31.12193],[29.85505,31.12202],[29.85288,31.13724],[29.8522,31.14305],[29.85209,31.14379],[29.8517,31.14516],[29.85194,31.14573],[29.85221,31.14679],[29.85253,31.14746],[29.85274,31.14779],[29.85306,31.14816],[29.85444,31.14956],[29.85478,31.14932],[29.85654,31.15118],[29.85721,31.15069],[29.85933,31.15211],[29.86264,31.1548],[29.86255,31.15487],[29.86494,31.15685],[29.86526,31.15704],[29.86673,31.1545],[29.86979,31.1515],[29.87138,31.14954],[29.87264,31.14811],[29.88703,31.15702],[29.89887,31.16858],[29.90306,31.17054],[29.90724,31.17215],[29.91111,31.1736],[29.91641,31.17569],[29.92904,31.18127]]]]}];
function coverageCheckNewOrder_(pickup, delivery) {
  [pickup,delivery].forEach(function(p){
    const s=coverageRegionState_(p&&p.lat,p&&p.lng,COVERAGE_SNAPSHOT_);
    if (!(s==='outside')) throw new Error('الشحن من وإلى الإسكندرية متوقف مؤقتًا. لم يتم حفظ الأوردر.');
  });
}

// Sender notification history candidate225. Inert until explicit owner activation after migration.
var SN225_TABLE_='SenderNotifications';
var SN225_HEADERS_=['EventID','OwnerID','OrderID','OrderRef','Stage','OccurredAt','ReadAt','SoundGroupID','SchemaVersion'];
function sn225Active_(){return PropertiesService.getScriptProperties().getProperty('SENDER_HISTORY_225')==='enabled';}
function sn225Schema_(){const db=getDB_(),s=db.getSheetByName(SN225_TABLE_),oh=requireHeaders_(APP.SHEETS.ORDERS);return {sheet:s,missingEvent:s?SN225_HEADERS_.filter(h=>!s.getRange(1,1,1,s.getLastColumn()).getValues()[0].map(String).includes(h)):SN225_HEADERS_.slice(),missingOrder:oh.includes('SenderEventOutbox225')?[]:['SenderEventOutbox225']};}
function sn225Digest_(v){return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,JSON.stringify(v),Utilities.Charset.UTF_8)).replace(/=+$/,'');}
function sn225Event_(o,stage,at){const owner=String(o.MerchantID||''),id=String(o.OrderID||'');if(!owner||!id||!at)throw Error('Missing notification transition identity.');return {EventID:'evt-'+sn225Digest_([owner,id,stage,String(at),String(o.CourierID||''),String(o.TripID||'')]),OwnerID:owner,OrderID:id,OrderRef:id,Stage:stage,OccurredAt:String(at),ReadAt:'',SoundGroupID:'group-'+sn225Digest_([owner,stage,String(at),String(o.CourierID||''),String(o.TripID||'')]),SchemaVersion:2};}
function sn225Pending_(o){if(!o.SenderEventOutbox225)return [];const a=JSON.parse(String(o.SenderEventOutbox225));if(!Array.isArray(a))throw Error('Invalid sender event outbox.');return a;}
function sn225Drain_(o){const pending=sn225Pending_(o);if(!pending.length)return;const existing=new Set(readTableRaw211_(SN225_TABLE_).map(e=>String(e.EventID)));pending.forEach(e=>{if(String(e.OwnerID)!==String(o.MerchantID)||String(e.OrderID)!==String(o.OrderID))throw Error('Invalid sender event owner.');if(!existing.has(String(e.EventID))){appendStrict_(SN225_TABLE_,e);existing.add(String(e.EventID));}});updateRowWhere_(APP.SHEETS.ORDERS,x=>String(x.OrderID)===String(o.OrderID),{SenderEventOutbox225:''});o.SenderEventOutbox225='';}
// Called under the existing authoritative transition lock. The outbox and transition share ONE row write.
function sn225Changes_(before,changes){const after=Object.assign({},before,changes),pending=sn225Pending_(before),stages=[['accepted','AssignedAt'],['pickup_arrived','PickupArrivedAt'],['door_arrived','DoorArrivedAt']];stages.forEach(p=>{if(Object.prototype.hasOwnProperty.call(changes,p[1])&&after[p[1]]&&String(after[p[1]])!==String(before[p[1]]||''))pending.push(sn225Event_(after,p[0],after[p[1]]));});return pending.length?Object.assign({},changes,{SenderEventOutbox225:JSON.stringify(pending)}):changes;}
function sn225User_(data){return authRequireSession_((data||{}).token,'merchant');}
function sn225View_(e){return {eventId:String(e.EventID),orderId:String(e.OrderID),orderRef:String(e.OrderRef),stage:String(e.Stage),occurredAt:String(e.OccurredAt),readAt:e.ReadAt?String(e.ReadAt):null,soundGroupId:String(e.SoundGroupID),schemaVersion:2};}
function sn225Rows_(user){return readTableRaw211_(SN225_TABLE_).filter(e=>String(e.OwnerID)===String(user.UserID));}
function sn225SortKey_(e){return String(e.OccurredAt)+'|'+String(e.EventID);}
function senderNotificationsList(data){data=data||{};const user=sn225User_(data);if(!sn225Active_())return {success:true,enabled:false,events:[],unreadCount:0,nextCursor:null,couriers:{}};const myOrders=readTableRaw211_(APP.SHEETS.ORDERS).filter(o=>String(o.MerchantID)===String(user.UserID));if(!myOrders.some(o=>o.SenderEventOutbox225))return sn225ListBuild253_(user,myOrders,data,false);return withLock_(()=>{let pendingError=false;myOrders.filter(o=>o.SenderEventOutbox225).forEach(o=>{try{sn225Drain_(o)}catch(e){pendingError=true;}});return sn225ListBuild253_(user,myOrders,data,pendingError);});}
function sn225ListBuild253_(user,myOrders,data,pendingError){const all=sn225Rows_(user),limit=Math.max(1,Math.min(50,Math.floor(Number(data.limit)||30))),cursor=String(data.cursor||''),sorted=all.filter(e=>!cursor||sn225SortKey_(e)<cursor).sort((a,b)=>sn225SortKey_(b).localeCompare(sn225SortKey_(a))),page=sorted.slice(0,limit);const byId={};myOrders.forEach(o=>{byId[String(o.OrderID)]=o;});let users={};try{users=usersById_()}catch(e){}const couriers={};const events=page.map(e=>{const v=sn225View_(e),o=byId[v.orderId],cid=o&&o.CourierID?String(o.CourierID):'';v.courierId=cid;if(cid&&!couriers[cid]){const c=users[cid];let ph='';try{ph=chatPeerPhoto_(c)}catch(x){}couriers[cid]={name:c?(String(c.Name||'').trim().split(/\s+/)[0]||''):'',photo:ph};}return v;});return {success:true,enabled:true,events:events,unreadCount:all.filter(e=>!e.ReadAt).length,nextCursor:sorted.length>limit?sn225SortKey_(page[page.length-1]):null,pendingError:pendingError,couriers:couriers};}
function senderNotificationRead(data){data=data||{};const user=sn225User_(data);if(!sn225Active_())throw Error('سجل الإشعارات غير مفعّل بعد.');return withLock_(()=>{const e=sn225Rows_(user).find(e=>String(e.EventID)===String(data.eventId||''));if(!e)throw Error('الإشعار غير متاح لهذا الحساب.');if(!e.ReadAt){e.ReadAt=authNow_();updateRowWhere_(SN225_TABLE_,x=>String(x.EventID)===String(e.EventID)&&String(x.OwnerID)===String(user.UserID),{ReadAt:e.ReadAt});}const order=getOrder_(e.OrderID),available=!!order&&String(order.MerchantID)===String(user.UserID);return {success:true,event:sn225View_(e),available:available,orderId:available?String(e.OrderID):null};});}

/** Mark every unread history notification for this merchant read, in one call (bell open / read-all). */
function sn225OrderTransition_(before,changes){if(!sn225Active_()){updateOrder_(before.OrderID,changes);return;}const next=sn225Changes_(before,changes);updateOrder_(before.OrderID,next);try{sn225Drain_(Object.assign({},before,next));}catch(e){console.warn('Sender history pending retry, order transition committed.');}}

function sn225Preview_(){adminGuard_();if(!/\/dev(?:[?#]|$)/.test(ScriptApp.getService().getUrl()||''))throw Error('Owner TEST only.');const root=HtmlService.createHtmlOutputFromFile('Index').getContent(),styles=(root.match(/<style[^>]*>[\s\S]*?<\/style>/g)||[]).join(''),merchant=HtmlService.createHtmlOutputFromFile('Merchant').getContent(),bootstrap="window.currentToken='fixture-only';window.ogT=String;window.ogHtml=String;window.ogPl=function(n,s){return s};window.addEventListener('load',function(){if(window.merchantEventTimer)clearInterval(window.merchantEventTimer);document.getElementById('merchantPage').hidden=false;document.getElementById('merchantPage').style.display='block';merchantState.user={id:'fixture-owner',name:'حساب تجريبي',storeName:'متجر تجريبي',role:'merchant'};merchantState.orders=[];merchantState.tab='home';document.getElementById('merchantStore').textContent='متجر تجريبي';document.getElementById('merchantMain').innerHTML='<div class=empty>بيانات تجريبية فقط. لا توجد طلبات أو إشعارات حقيقية.</div>';var a=[{eventId:'fixture-door',orderId:'DEMO-102',orderRef:'DEMO-102',stage:'door_arrived',occurredAt:'2026-11-25T17:05:00Z',readAt:null},{eventId:'fixture-pickup',orderId:'DEMO-102',orderRef:'DEMO-102',stage:'pickup_arrived',occurredAt:'2026-11-25T16:35:00Z',readAt:null},{eventId:'fixture-accept',orderId:'DEMO-102',orderRef:'DEMO-102',stage:'accepted',occurredAt:'2026-11-25T16:10:00Z',readAt:'2026-11-25T16:12:00Z'}];merchantCall=function(n,d,ok,bad){if(n==='senderNotificationsList')ok({enabled:true,events:JSON.parse(JSON.stringify(a)),unreadCount:a.filter(function(e){return !e.readAt}).length,nextCursor:null});else if(n==='senderNotificationRead'){var e=a.find(function(e){return e.eventId===d.eventId});if(!e)return bad('غير متاح');e.readAt=e.readAt||new Date().toISOString();ok({event:e,available:false,orderId:null});}else if(bad)bad('Fixture only: blocked call');};merchantHistory225State_();merchantHistory225Load_(false);merchantBellToggle({stopPropagation:function(){}});});";return appHead_(HtmlService.createHtmlOutput('<!doctype html><html dir="rtl" lang="ar"><head><base target="_top">'+styles+'</head><body><aside style="padding:12px;background:#fff0c8;font:700 13px Arial">معاينة TEST لصاحب المشروع. بيانات وهمية في الذاكرة فقط، لا يتم إرسال أو حفظ إشعارات.</aside>'+'<section id="merchantPage" class="page">'+merchant+'</section><script>'+bootstrap+'</scr'+'ipt></body></html>').setTitle('ORDERGY sender history TEST').addMetaTag('viewport','width=device-width,initial-scale=1'));}

// Owner-invoked persistence check. Hard allowlist test DB, never changes SPREADSHEET_ID.
function ui226Preview_(){adminGuard_();if(!/\/dev(?:[?#]|$)/.test(ScriptApp.getService().getUrl()||''))throw Error('Owner TEST only.');var root=HtmlService.createHtmlOutputFromFile('Index').getContent(),styles=(root.match(/<style[^>]*>[\s\S]*?<\/style>/g)||[]).join(''),courier=HtmlService.createHtmlOutputFromFile('Courier').getContent(),boot="window.ogT=String;window.ogHtml=String;window.ogPl=function(n,s){return s};window.currentToken='fixture-only';window.addEventListener('load',function(){document.getElementById('courierPage').style.display='block';courierState.tab='trips';courierState.dash={};var t={tripID:'FIXTURE',tripName:'رحلة تجريبية',orderCount:2,status:'Active',orders:[{OrderID:'FIXTURE-A',MerchantName:'متجر تجريبي',PickupAddress:'عنوان استلام تجريبي',GoodsValue:120,ShippingFee:100,CollectTotal:220,CustomerName:'عميل تجريبي',CustomerPhone:'01000000000',DeliveryAddress:'عنوان تسليم تجريبي',Status:'Assigned'},{OrderID:'FIXTURE-B',GoodsValue:500,ShippingFee:100,CollectTotal:600,Status:'PickedUp'}]};courierState.trips={trips:[t]};document.getElementById('courierMain').innerHTML='<h2>رحلاتي</h2><div class=panel>'+courierTripMapHtml226_(t)+'</div>';window.ogStreetMap215=function(){};window.courierCall=function(n,d,ok,bad){if(n!=='courierTripRoute'){if(bad)bad('TEST blocks all writes');return;}ok({enabled:false,note:'بيانات وهمية لاختبار الواجهة. لا تمثل طريق رحلة حقيقية.',completedPickups226:[{type:'pickup',lat:30.057,lng:31.32,done226:true,orderIDs:['FIXTURE-B']}],stops:[{type:'pickup',lat:30.06,lng:31.325,address:'عنوان استلام تجريبي',orderIDs:['FIXTURE-A']},{type:'delivery',lat:30.063,lng:31.33,address:'عنوان تسليم تجريبي',orderIDs:['FIXTURE-A']}]});};courierTripMaps226_();window.ui226Next=function(){courierCall=function(n,d,ok,bad){if(n!=='courierTripRoute'){if(bad)bad('TEST blocks all writes');return;}ok({enabled:false,note:'TEST: بعد الاستلام، بيانات وهمية',completedPickups226:[{type:'pickup',lat:30.057,lng:31.32,done226:true,orderIDs:['FIXTURE-B']},{type:'pickup',lat:30.06,lng:31.325,done226:true,orderIDs:['FIXTURE-A']}],stops:[{type:'delivery',lat:30.063,lng:31.33,address:'عنوان تسليم تجريبي',orderIDs:['FIXTURE-A']}]});};courierTripMaps226_();};});";return appHead_(HtmlService.createHtmlOutput('<!doctype html><html dir=rtl lang=ar><head><base target=_top>'+styles+'</head><body><aside style="padding:12px;background:#fff0c8;font:700 13px Arial">OWNER TEST: بيانات وهمية فقط. كل عمليات حفظ/تغيير الطلبات معطلة. <button onclick="ui226Next()">اختبار ما بعد الاستلام، بدون حفظ</button></aside><section id=courierPage class=page>'+courier+'</section><script>'+boot+'</scr'+'ipt></body></html>').setTitle('ORDERGY226 owner TEST').addMetaTag('viewport','width=device-width,initial-scale=1'));}

function courierDeliveryProfit227_(o){const recorded=num_(o.CourierEarning)||APP.COURIER_PROFIT;if(bool_(o.CommissionFree)||String(o.CommissionStatus)==='Free'){const fee=num_(o.DeliveryFee);return fee>0?fee:recorded;}return recorded;}

/* ==================== 236: push devices (PUSH_ENABLED ships OFF) ==================== */
/* ORDERGY push backend 236 (adapted from agent draft). PUSH_ENABLED ships OFF.
   Adapters bound: PUSH_SS_() -> getDB_(); sessionUser_(token) -> authRequireSession_ without role pin, non-throwing. */
function sessionUser_(token){
  try{ var u=authRequireSession_(token); return {userID:String(u.UserID), role:String(u.Role)}; }
  catch(e){ return null; }
}
var PUSH = {
  PROJECT: 'ordergy-ed80c',
  SHEET: 'PushDevices',
  HEADERS: ['InstallationID','UserID','Role','FCMToken','Platform','AppVersion','Active','CreatedAt','LastSeenAt','Lang'],
  STAGES: {accepted:30*60000, pickup_arrived:15*60000, door_arrived:15*60000, courier_changed:30*60000, general:6*3600000, courier_10min:30*60000}
};
var OG_PUSH_ON_=null;function pushEnabled_(){ if(OG_PUSH_ON_===null)OG_PUSH_ON_=PropertiesService.getScriptProperties().getProperty('PUSH_ENABLED')==='true'; return OG_PUSH_ON_; }
function pushSheet_(){
  var ss=getDB_(), sh=ss.getSheetByName(PUSH.SHEET);
  if(!sh){ sh=ss.insertSheet(PUSH.SHEET); sh.getRange(1,1,1,PUSH.HEADERS.length).setValues([PUSH.HEADERS]); }
  return sh;
}
/* Called by the page via google.script.run with its session token. UserID/Role come from the session only. */
function registerPushDevice(sessionToken, p){
  var u=sessionUser_(sessionToken); if(!u) return {success:false,error:'auth'};
  var iid=String(p&&p.installationId||''), tok=String(p&&p.token||'');
  if(!/^[A-Za-z0-9-]{8,64}$/.test(iid) || tok.length<20 || tok.length>4096) return {success:false,error:'bad_input'};
  var lock=LockService.getScriptLock(); lock.waitLock(10000);
  try{
    var sh=pushSheet_(), vals=sh.getDataRange().getValues(), now=new Date().toISOString(), row=-1;
    for(var i=1;i<vals.length;i++){ if(String(vals[i][0])===iid){row=i+1;break;} }
    var rec=[iid,u.userID,u.role,tok,'android',String(p.appVersion||''),true,now,now,p.lang==='en'?'en':'ar'];
    if(row<0) sh.appendRow(rec);
    else { rec[7]=vals[row-2][7]||now; sh.getRange(row,1,1,rec.length).setValues([rec]); }
    return {success:true};
  } finally { lock.releaseLock(); }
}
function unregisterPushDevice(sessionToken, installationId){
  var u=sessionUser_(sessionToken); if(!u) return {success:false,error:'auth'};
  var sh=pushSheet_(), vals=sh.getDataRange().getValues();
  for(var i=1;i<vals.length;i++){
    if(String(vals[i][0])===String(installationId) && String(vals[i][1])===String(u.userID)) sh.getRange(i+1,7).setValue(false);
  }
  return {success:true};
}
function pushBody_(token, d){
  return {message:{token:token, data:d, android:{priority:'HIGH', ttl:Math.max(60, Math.floor((Number(d.expiry)-Date.now())/1000))+'s'}}};
}
/* a phone whose app is set to English gets its title and body in English (chat texts stay as written) */
function pushEn_(d){ var o={}; for(var k in d) o[k]=d[k]; if(o.title) o.title=ogTrEn_(o.title); if(o.body&&(!/^chat-/.test(o.eventId)||/^(عندك رسالة جديدة|📷 صورة|📍 موقع)/.test(o.body))) o.body=ogTrEn_(o.body); return o; }
/* One event -> all active devices of the recipient. event: {eventId, userID, orderRef, stage, occurredAt, soundGroupId} */
function sendPush_(ev){
  if(!pushEnabled_()) return {skipped:'disabled'};
  if(!PUSH.STAGES.hasOwnProperty(ev.stage)) return {skipped:'unknown_stage'};
  var sh=pushSheet_(), vals=(typeof dbcValues_==='function')?dbcValues_(sh, sh.getName()):sh.getDataRange().getValues(), out={sent:0,failed:0,deactivated:0};
  var data={eventId:String(ev.eventId), orderRef:String(ev.orderRef||''), orderId:String(ev.orderId||ev.orderRef||''), open:String(ev.open||'order_details'), stage:ev.stage,
            occurredAt:String(ev.occurredAt), expiry:String(Number(ev.occurredAt)+PUSH.STAGES[ev.stage])};
  if(ev.stage==='general'||ev.stage==='courier_10min'){ if(!ev.title||!ev.body) return {skipped:'no_text'}; data.title=String(ev.title).slice(0,120); data.body=String(ev.body).slice(0,600); }
  if(ev.soundGroupId) data.soundGroupId=String(ev.soundGroupId);   data.sound=({accepted:'accept',pickup_arrived:'pickup',door_arrived:'door'})[ev.stage]||'beep'; if(ev.sound) data.sound=String(ev.sound);
  if(Number(data.expiry)<=Date.now()) return {skipped:'expired'};
  var reqs=[], rows=[];
  for(var i=1;i<vals.length;i++){
    if((ev.userIDs?ev.userIDs.indexOf(String(vals[i][1]))<0:String(vals[i][1])!==String(ev.userID)) || vals[i][6]!==true) continue;
    reqs.push({url:'https://fcm.googleapis.com/v1/projects/'+PUSH.PROJECT+'/messages:send', method:'post', contentType:'application/json', muteHttpExceptions:true,
      headers:{Authorization:'Bearer '+ScriptApp.getOAuthToken()}, payload:JSON.stringify(pushBody_(String(vals[i][3]), String(vals[i][9]||'')==='en'?pushEn_(data):data))});
    rows.push(i);
  }
  // all of the recipient's devices in parallel instead of one after the other
  var resps=reqs.length?UrlFetchApp.fetchAll(reqs):[];
  for(var q=0;q<resps.length;q++){
    var r=resps[q], c=r.getResponseCode();
    if(c===200) out.sent++;
    else if(c===404 || (c===400 && /UNREGISTERED|INVALID_ARGUMENT/.test(r.getContentText()) && c!==403)){ sh.getRange(rows[q]+1,7).setValue(false); out.deactivated++; }
    else out.failed++;
  }
  return out;
}
/* Admin-only first proof: auth+scope check, delivers nothing. */
/* 236: MANUAL one-device push test. Run from the editor (function picker > Run) after a test
   phone registers. Sends ONE real push to ONE registered device, only when the installation
   belongs to expectedUserID. Deliberately ignores PUSH_ENABLED: it is the only send path until
   the property ships on. No sheet writes, no event rows. Named without a trailing underscore
   because the IDE function picker hides trailing-underscore functions. */
// Courier complaint submission. The courier files a complaint about his own work; the order is optional and must be one of his own.
function courierSubmitComplaint(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const cats = ["مشكلة في الأوردر", "مشكلة مع التاجر", "مشكلة مع العميل", "المحفظة والمستحقات", "العمولات والغرامات", "المكافآت والمسابقات", "مشكلة تقنية", "أخرى",
    "تاجر", "تسوية مالية", "عميل", "رحلة", "حساب", "التطبيق"];
  const category = String(data.category || "").trim();
  const title = cleanText_(data.title, 100);
  const description = cleanText_(data.description, 1000);
  const orderID = String(data.orderID || "").trim();
  if (!cats.includes(category)) throw new Error("نوع الشكوى غير صحيح.");
  if (!description) throw new Error("تفاصيل المشكلة مطلوبة.");
  if (orderID) {
    const own = readTable_(APP.SHEETS.ORDERS).some(o => String(o.OrderID) === orderID && String(o.CourierID) === String(user.UserID));
    if (!own) throw new Error("رقم الأوردر غير موجود في رحلاتك.");
  }
  const now = authNow_();
  return complaintOnce_(user.UserID, [category, title, orderID, description], complaintID => {
    ensureColumns_(APP.SHEETS.COMPLAINTS, ["AttachmentURLs", "ThreadJSON", "SeenAt"]);
    const savedFiles = complaintAttachmentsSave_(data.attachments, user.UserID);
    const attachmentURLs = savedFiles.map(function (f) { return "https://drive.google.com/file/d/" + f.id + "/view"; }).join("\n");
    appendStrict_(APP.SHEETS.COMPLAINTS, {
      ComplaintID: complaintID, UserID: user.UserID, Category: category,
      Reason: title || category, OrderID: orderID, Description: description, AttachmentURLs: attachmentURLs,
      Status: "Open", AdminReply: "", CreatedAt: now, UpdatedAt: now
    });
  });
}

/* Account deletion (Google Play requires a way to ask for it inside the app). It is a request: the admin gets it with the complaints; nothing is erased here. */
function accountDeleteRequest(data) {
  data = data || {};
  const user = authRequireSession_(data.token), id = String(user.UserID), role = String(user.Role);
  if (role === "admin") throw new Error("حساب الأدمن مش بيتحذف من هنا.");
  authTryCheck_("DEL" + id);
  if (!authCheckPassword_(String(data.password || ""), user)) { authTryFail_("DEL" + id); throw new Error("كلمة المرور غير صحيحة."); }
  const live = readTable_(APP.SHEETS.ORDERS).some(o => (String(o.MerchantID) === id || String(o.CourierID) === id) && !["Delivered", "Returned", "Cancelled"].includes(String(o.Status)));
  if (live) throw new Error("عندك أوردر لسه شغال. خلّصه أو الغيه الأول، وبعدها اطلب الحذف.");
  const old = readTable_(APP.SHEETS.COMPLAINTS).some(x => String(x.UserID) === id && String(x.Reason) === "طلب حذف الحساب" && String(x.Status) === "Open");
  if (old) return {success: true, already: true};
  return complaintOnce_(id, ["طلب حذف الحساب"], complaintID => {
    const now = authNow_();
    appendStrict_(APP.SHEETS.COMPLAINTS, {ComplaintID: complaintID, UserID: id, Category: "حساب", Reason: "طلب حذف الحساب", OrderID: "",
      Description: "صاحب الحساب طلب حذف حسابه وبياناته من الإعدادات.", Status: "Open", AdminReply: "", CreatedAt: now, UpdatedAt: now});
  });
}

// v288: merchant contests. Weekly (Sat-Thu, 50 delivered orders = 100 EGP), monthly (calendar month, 500 delivered orders = 1000 EGP) and previous (ended ones). Read only. No prize payout is done here.
function contestCfg_(kind) { return kind === "monthly" ? {goal: 500, prize: 1000} : {goal: 50, prize: 100}; }
function contestRange_(kind, ref) {
  const fmt = ms => Utilities.formatDate(new Date(ms), "UTC", "yyyy-MM-dd");
  const p = cairoDay_(ref).split("-").map(Number);
  if (kind === "monthly") {
    const s = Date.UTC(p[0], p[1] - 1, 1), e = Date.UTC(p[0], p[1], 0);
    return {start: fmt(s), end: fmt(e)};
  }
  const base = Date.UTC(p[0], p[1] - 1, p[2]);
  const dow = new Date(base).getUTCDay();
  let start = base - ((dow + 1) % 7) * 86400000;
  if (dow === 5) start += 7 * 86400000;
  return {start: fmt(start), end: fmt(start + 5 * 86400000)};
}
function contestCounts_(orders, users, start, end, myId) {
  const counts = {};
  orders.forEach(o => {
    if (String(o.Status) !== "Delivered" || !o.MerchantID) return;
    const mid = String(o.MerchantID);
    if (mid !== myId && (bool_(o.IsDemo) || (users[mid] && bool_(users[mid].IsDemo)))) return;
    const d = cairoDay_(o.DeliveredAt);
    if (!d || d < start || d > end) return;
    counts[mid] = (counts[mid] || 0) + 1;
  });
  return counts;
}
function contestNameOf_(users, id) { const u = users[id]; return u ? String(u.StoreName || u.Name || "متجر") : "متجر"; }
function contestRank_(counts, users) {
  const rows = Object.keys(counts).map(id => ({id: id, name: contestNameOf_(users, id), delivered: counts[id]}))
    .sort((a, b) => b.delivered - a.delivered || a.id.localeCompare(b.id));
  let rank = 0, prev = null;
  rows.forEach((r, i) => { if (r.delivered !== prev) { rank = i + 1; prev = r.delivered; } r.rank = rank; });
  return rows;
}
function merchantContestBoardRaw_(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const kind = String(data.period) === "monthly" ? "monthly" : "weekly";
  const cfg = contestCfg_(kind);
  const orders = readTable_(APP.SHEETS.ORDERS);
  const users = usersById_();
  const rg = contestRange_(kind, new Date().toISOString());
  const myId = String(user.UserID);
  const rows = contestRank_(contestCounts_(orders, users, rg.start, rg.end, myId), users);
  const mine = rows.find(r => r.id === myId);
  const me = mine ? {rank: mine.rank, name: mine.name, delivered: mine.delivered}
    : {rank: rows.length + 1, name: contestNameOf_(users, myId), delivered: 0};
  const endsAt = Utilities.parseDate(rg.end + " 23:59:59", APP.TIMEZONE, "yyyy-MM-dd HH:mm:ss").getTime();
  return {
    success: true, kind: kind, goal: cfg.goal, prize: cfg.prize, start: rg.start, end: rg.end,
    weekStart: rg.start, weekEnd: rg.end, endsAt: endsAt, nowMs: Date.now(),
    board: rows.slice(0, 10).map(r => ({rank: r.rank, name: r.name, delivered: r.delivered, isMe: r.id === myId})),
    me: me
  };
}
function merchantContestPastRaw_(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const orders = readTable_(APP.SHEETS.ORDERS);
  const users = usersById_();
  const myId = String(user.UserID);
  const list = [];
  const addOne = (kind, rg) => {
    const cfg = contestCfg_(kind);
    const rows = contestRank_(contestCounts_(orders, users, rg.start, rg.end, myId), users);
    const winners = rows.filter(r => r.delivered >= cfg.goal).map(r => ({name: r.name, delivered: r.delivered, isMe: r.id === myId}));
    list.push({kind: kind, start: rg.start, end: rg.end, goal: cfg.goal, prize: cfg.prize, winners: winners});
  };
  const now = new Date();
  const day = 86400000;
  const cur = contestRange_("weekly", now.toISOString());
  const curStart = Date.UTC.apply(null, cur.start.split("-").map((n, i) => i === 1 ? Number(n) - 1 : Number(n)));
  for (let i = 1; i <= 6; i++) {
    const s = curStart - i * 7 * day;
    addOne("weekly", {start: Utilities.formatDate(new Date(s), "UTC", "yyyy-MM-dd"), end: Utilities.formatDate(new Date(s + 5 * day), "UTC", "yyyy-MM-dd")});
  }
  const cp = cairoDay_(now.toISOString()).split("-").map(Number);
  for (let i = 1; i <= 3; i++) {
    const s = Date.UTC(cp[0], cp[1] - 1 - i, 1), e = Date.UTC(cp[0], cp[1] - i, 0);
    addOne("monthly", {start: Utilities.formatDate(new Date(s), "UTC", "yyyy-MM-dd"), end: Utilities.formatDate(new Date(e), "UTC", "yyyy-MM-dd")});
  }
  list.sort((a, b) => a.end < b.end ? 1 : -1);
  return {success: true, list: list};
}



/* v304: trip offer code + km to first pickup (display only) */
function ogTripCode_(orderIDs){
  try{
    const s=(orderIDs||[]).map(String).sort().join('|');
    let h=0;for(let i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))%2147483647;}
    return String(1000+(h%9000));
  }catch(e){return '';}
}
function ogKmToPickup_(userID,plan){
  try{
    if(!plan||!plan.stops)return 0;
    const first=plan.stops.find(function(s){return s.type==='pickup'&&isFinite(s.lat)&&isFinite(s.lng);});
    if(!first)return 0;
    const here=dispatchFreshLocation_(userID);
    if(!here)return 0;
    const km=haversineKm_(here,{lat:first.lat,lng:first.lng})*1.3;
    return isFinite(km)?Math.round(km*10)/10:0;
  }catch(e){return 0;}
}



/* ===== Public customer chat + call (item 28): customer on the track page chats with the assigned courier, text only. ===== */
function publicTrackVehiclePhoto(data) {
  const order = publicTrackOrderByToken_(data);
  const st = String(order.Status);
  const cid_ = returnCarrierID_(order);
  if (!cid_ || (st !== "Assigned" && st !== "PickedUp" && st !== "Returned")) throw new Error("صورة غير موجودة.");
  const d = courierDossierRead_(cid_) || {};
  const dd = (d.vehicle || {}).docs || {}, id = dd.vehiclePhotoFront || dd.vehicleFront;
  if (!id) throw new Error("صورة غير موجودة.");
  const blob = DriveApp.getFileById(String(id)).getBlob();
  return {success: true, image: 'data:' + blob.getContentType() + ';base64,' + Utilities.base64Encode(blob.getBytes())};
}
function publicTrackFindOrder_(token, rows) {
  /* One order per link, or nothing: a short link carries only the first 10 characters of the token, so a prefix that matches two orders must fail instead of showing the wrong customer's order. */
  const t = String(token || "").trim();
  const full = /^[0-9a-f]{64}$/.test(t), short = !full && /^[0-9a-f]{10,63}$/.test(t);
  if (!full && !short) throw new Error("رابط التتبع غير صحيح.");
  const hits = (rows || readTable_(APP.SHEETS.ORDERS)).filter(o => full ? String(o.TrackToken) === t : String(o.TrackToken || "").indexOf(t) === 0);
  if (hits.length !== 1) throw new Error("رابط التتبع غير صحيح.");
  return hits[0];
}
function publicTrackOrderByToken_(data) {
  return publicTrackFindOrder_(String((data || {}).token || "").trim());
}
function publicTrackTo_(data) { return String((data || {}).to || "") === "owner" ? "owner" : "courier"; }
function chatCustKey_(order, to) {
  return "CUSTOMER:" + String(order.OrderID) + (to === "owner" ? ":OWNER" : "");
}
function chatCustPeerStamps_(order, to) {
  const peerID = to === "owner" ? String(order.MerchantID) : String(order.CourierID);
  if (!peerID) return { read: "", received: "" };
  return { read: chatPeerReadAt_(peerID, order.OrderID + ":C"), received: chatPeerReceivedAt_(peerID, order.OrderID + ":C") };
}
function publicTrackChatView_(rows, to) {
  to = to === "owner" ? "owner" : "courier";
  return rows.filter(r => {
    const role = String(r.SenderRole || ""), own = /:OWNER$/.test(String(r.SenderID || ""));
    if (role === "customer") return to === "owner" ? own : !own;
    return role === (to === "owner" ? "merchant-cust" : "courier-cust");
  }).slice(-100).map(r => ({ id: String(r.MessageID), role: String(r.SenderRole || ""), mine: String(r.SenderRole || "") === "customer", text: chatPreview_(r.Body, 1), at: String(r.CreatedAt || "") }));
}
function publicTrackPeers_(order) {
  const out = {};
  try {
    const cid_ = returnCarrierID_(order);
    const c = cid_ ? authFindUserByID_(cid_) : null;
    if (c) out.courier = { name: String(c.Name || "المندوب"), phone: String(c.Phone || "") };
    const m = authFindUserByID_(order.MerchantID);
    if (m) out.owner = { name: String(m.StoreName || m.Name || "صاحب الأوردر"), phone: String(m.Phone || "") };
  } catch (e) {}
  return out;
}
function publicTrackChatList(data) {
  const order = publicTrackOrderByToken_(data);
  if (!order.CourierID) throw new Error("المحادثة بتفتح لما مندوب يقبل الأوردر.");
  const rows = chatRows_(order.OrderID), to = publicTrackTo_(data);
  try { chatStampSet_(chatCustKey_(order, to), order.OrderID + ":C", true); } catch (e) {}
  const ps = chatCustPeerStamps_(order, to);
  return { success: true, open: chatIsOpen_(order), peer: to === "owner" ? "صاحب الأوردر" : "المندوب", to: to, peers: publicTrackPeers_(order), peerReadAt: ps.read, peerReceivedAt: ps.received, messages: publicTrackChatView_(rows, to) };
}
function publicTrackChatPhoto(data) {
  const order = publicTrackOrderByToken_(data);
  const id = String((data || {}).id || "");
  if (!/^[\w-]{10,}$/.test(id)) throw new Error("صورة غير موجودة.");
  const c = CacheService.getScriptCache(), hit = c.get("ogcp:" + id);
  if (hit) return {success: true, photo: hit};
  const file = DriveApp.getFileById(id);
  if (String(file.getName()).indexOf("chat_" + String(order.OrderID) + "_") !== 0) throw new Error("صورة غير موجودة.");
  const out = "data:image/jpeg;base64," + Utilities.base64Encode(file.getBlob().getBytes());
  try { if (out.length < 100000) c.put("ogcp:" + id, out, 21600); } catch (e) {}
  return {success: true, photo: out};
}
// The customer sends a photo from the tracking page: same private folder and size limit as the app's chats, at most 15 photos per order every 6 hours.
function publicTrackChatUpload(data) {
  const order = publicTrackOrderByToken_(data);
  if (!order.CourierID) throw new Error("المحادثة بتفتح لما مندوب يقبل الأوردر.");
  if (!chatIsOpen_(order)) throw new Error("المحادثة اتقفلت بعد انتهاء الأوردر. تقدر تقراها بس.");
  const m = String((data || {}).photo || "").match(/^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/);
  if (!m) throw new Error("صيغة الصورة غير مدعومة.");
  const bytes = Utilities.base64Decode(m[1]);
  if (bytes.length < 200 || bytes.length > CHAT_PHOTO_MAX_) throw new Error("حجم الصورة كبير.");
  if ((bytes[0] & 255) !== 255 || (bytes[1] & 255) !== 216) throw new Error("صيغة الصورة غير مدعومة.");
  const c = CacheService.getScriptCache(), k = "ogcpN:" + order.OrderID, n = Number(c.get(k) || 0);
  if (n >= 15) throw new Error("بعت صور كتير. جرّب بعد شوية.");
  c.put(k, String(n + 1), 21600);
  const file = privateFolder_("CHAT_PHOTOS_FOLDER_ID", "ORDERGY - Chat Photos").createFile(Utilities.newBlob(bytes, "image/jpeg", "chat_" + String(order.OrderID) + "_CUSTOMER_" + Date.now() + ".jpg"));
  file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  try { c.put("ogcp:" + file.getId(), String(data.photo), 21600); } catch (e) {}
  return publicTrackChatSend({token: data.token, to: data.to, text: "[[" + "img:" + file.getId() + "]]"});
}
function publicTrackChatSend(data) {
  const order = publicTrackOrderByToken_(data);
  const to = publicTrackTo_(data);
  let text = String((data || {}).text || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!text) throw new Error("اكتب رسالة.");
  if (text.length > CHAT_MAX_LEN_) throw new Error("الرسالة بحد أقصى " + CHAT_MAX_LEN_ + " حرف.");
  return withLock_(() => {
    if (!order.CourierID) throw new Error("المحادثة بتفتح لما مندوب يقبل الأوردر.");
    if (!chatIsOpen_(order)) throw new Error("المحادثة اتقفلت بعد انتهاء الأوردر. تقدر تقراها بس.");
    const rows = chatRows_(order.OrderID);
    if (rows.length >= CHAT_MAX_PER_ORDER_) throw new Error("وصلت للحد الأقصى لرسائل المحادثة دي.");
    chatEnsureSheet_();
    const safe = /^[=+\-@]/.test(text) ? " " + text : text;
    rows.push(appendStrict_(CHAT_SHEET_, { MessageID: newID_("MSG"), OrderID: order.OrderID, SenderID: "CUSTOMER:" + order.OrderID + (to === "owner" ? ":OWNER" : ""), SenderRole: "customer", Body: safe, CreatedAt: authNow_() }));
    { const __ps = chatCustPeerStamps_(order, to); return { success: true, open: true, peer: to === "owner" ? "صاحب الأوردر" : "المندوب", to: to, peers: publicTrackPeers_(order), peerReadAt: __ps.read, peerReceivedAt: __ps.received, messages: publicTrackChatView_(chatRows_(order.OrderID), to) }; }
  });
}
/** Courier / owner side of the customer thread: the courier talks to the customer's courier thread, the owner to the owner thread. */
function chatCustView_(rows, side) {
  const own = side === "merchant";
  return rows.filter(r => {
    const role = String(r.SenderRole || ""), isOwn = /:OWNER$/.test(String(r.SenderID || ""));
    if (role === "customer") return own ? isOwn : !isOwn;
    return role === (own ? "merchant-cust" : "courier-cust");
  }).slice(-100).map(r => ({ id: String(r.MessageID), mine: String(r.SenderRole || "") !== "customer", text: String(r.Body || "").trim(), at: String(r.CreatedAt || "") }));
}
function chatCustList(data) { return courierReadScope211_(chatCustListRaw_)(data); }
function chatCustListRaw_(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const order = getOrder_(data.orderID);
  const side = chatSide_(user, order);
  if (!data.peek) { try { chatStampSet_(user.UserID, order.OrderID + ":C", true); } catch (e) {} }
  let custSeen = false;
  try { custSeen = !!chatPeerReadAt_("CUSTOMER:" + String(order.OrderID), String(order.OrderID) + ":V") || !!chatPeerReadAt_(chatCustKey_(order, side === "merchant" ? "owner" : "courier"), String(order.OrderID) + ":C"); } catch (e) {}
  let ord = null;
  try { if (side === "courier" && String(order.CourierID) === String(user.UserID)) { const us = {}, mu = authFindUserByID_(order.MerchantID); if (mu) us[String(order.MerchantID)] = mu; ord = courierOrderView_(order, us, null, user.UserID); } } catch (e) { ord = null; }
  return { success: true, open: chatIsOpen_(order), peer: "العميل", custSeen: custSeen, ord: ord, messages: chatCustView_(chatRows_(order.OrderID), side) };
}
function chatCustSend(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  let text = String(data.text || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (!text) throw new Error("اكتب رسالة.");
  if (text.length > CHAT_MAX_LEN_) throw new Error("الرسالة بحد أقصى " + CHAT_MAX_LEN_ + " حرف.");
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    const side = chatSide_(user, order);
    if (!order.CourierID) throw new Error("المحادثة بتفتح لما مندوب يقبل الأوردر.");
    if (!chatIsOpen_(order)) throw new Error("المحادثة اتقفلت بعد انتهاء الأوردر. تقدر تقراها بس.");
    const rows = chatRows_(order.OrderID);
    if (rows.length >= CHAT_MAX_PER_ORDER_) throw new Error("وصلت للحد الأقصى لرسائل المحادثة دي.");
    chatEnsureSheet_();
    const safe = /^[=+\-@]/.test(text) ? " " + text : text;
    rows.push(appendStrict_(CHAT_SHEET_, { MessageID: newID_("MSG"), OrderID: order.OrderID, SenderID: user.UserID, SenderRole: side === "merchant" ? "merchant-cust" : "courier-cust", Body: safe, CreatedAt: authNow_() }));
    return { success: true, open: true, peer: "العميل", messages: chatCustView_(chatRows_(order.OrderID), side) };
  });
}

// ---------- Item 2: the courier's pin correction is kept for the address ----------
// One row per normalized delivery address. A correction made at the door replaces the automatically
// resolved pin for every later order to the same address; a pin the merchant placed by hand always wins.
const ADDR_PIN_SHEET_ = "AddressPins";
const ADDR_PIN_HEADERS_ = ["AddressKey", "Address", "Lat", "Lng", "Note", "Fixes", "UpdatedAt", "UpdatedBy"];

function addrPinSheet_() {
  const db = getDB_();
  let sh = db.getSheetByName(ADDR_PIN_SHEET_);
  if (!sh) {
    sh = db.insertSheet(ADDR_PIN_SHEET_);
    sh.appendRow(ADDR_PIN_HEADERS_);
  }
  return sh;
}

function addrPinKey_(addr) {
  return geoNormAddr_(addr).toLowerCase().slice(0, 200);
}

function addrPinFind_(addr) {
  const key = addrPinKey_(addr);
  if (!key) return null;
  if (!getDB_().getSheetByName(ADDR_PIN_SHEET_)) return null;
  const row = readTable_(ADDR_PIN_SHEET_).find(r => String(r.AddressKey) === key);
  if (!row) return null;
  const lat = Number(row.Lat), lng = Number(row.Lng);
  if (!isFinite(lat) || !isFinite(lng) || lat < 21.5 || lat > 32 || lng < 24.5 || lng > 37) return null;
  return { lat: lat, lng: lng, note: String(row.Note || "") };
}

// Start point for the courier's correction sheet: the saved correction if there is one, else this order's pin.
function courierPinInfo(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const order = getOrder_(data.orderID);
  if (!order || String(order.CourierID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
  if (customerDataOver_(order)) throw new Error("الأوردر ده خلص ومكان العميل مابقاش متاح.");
  const saved = addrPinFind_(order.DeliveryAddress);
  return {
    success: true,
    lat: saved ? saved.lat : Number(order.DeliveryLat),
    lng: saved ? saved.lng : Number(order.DeliveryLng),
    address: String(order.DeliveryAddress || ""),
    note: saved ? saved.note : ""
  };
}

function courierSavePinFix(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const lat = Number(data.lat), lng = Number(data.lng);
  if (!isFinite(lat) || !isFinite(lng) || lat < 21.5 || lat > 32 || lng < 24.5 || lng > 37) {
    throw new Error("حدد مكان العميل على الخريطة (داخل مصر).");
  }
  const note = cleanText_(data.note, 120);
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.CourierID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (["Delivered", "Returned", "Cancelled", "Canceled"].indexOf(String(order.Status)) >= 0) {
      throw new Error("الأوردر خلص، مش هينفع تعدّل موقعه.");
    }
    const la = Number(lat.toFixed(6)), ln = Number(lng.toFixed(6));
    updateOrder_(order.OrderID, { DeliveryLat: la, DeliveryLng: ln });
    const addr = String(order.DeliveryAddress || "");
    const key = addrPinKey_(addr);
    if (key) {
      addrPinSheet_();
      const rows = readTable_(ADDR_PIN_SHEET_);
      const prior = rows.find(r => String(r.AddressKey) === key);
      const now = authNow_();
      if (prior) {
        updateRowWhere_(ADDR_PIN_SHEET_, x => String(x.AddressKey) === key, {
          Address: addr, Lat: la, Lng: ln,
          Note: note || String(prior.Note || ""),
          Fixes: (Number(prior.Fixes) || 0) + 1,
          UpdatedAt: now, UpdatedBy: String(user.UserID)
        });
      } else {
        addrPinSheet_().appendRow([key, addr, la, ln, note, 1, now, String(user.UserID)]);
      }
    }
    return { success: true, lat: la, lng: ln };
  });
}

/* =====================================================================
   ORDERGY items 126 + 127 — Code.gs additions (paste at the end of Code.gs)
   Built against Code.js @528. Reuses: authRequireSession_, readTable_,
   getDB_, authNow_, locationKey_, APP.SHEETS.TRIPS, APP.LOCATION_TTL_SECONDS,
   sendPush_, PUSH, chatSend.
   Two small in-place edits are needed outside this block — see STEP 2 and
   STEP 3 at the bottom. Nothing here runs until STEP 1 setup + a New version.
   ===================================================================== */

// ===== 126: native courier background tracking (APK 1.9 TripLocationService) =====
// The APK posts straight to /exec (no google.script.run), authenticated by a
// short-lived HMAC grant the courier page gets from courierNativeBootstrap.
// Fixes land in the SAME cache keys courierPingLocation writes (LOC_<tripID>),
// so the live map, dispatch distance sorting and merchantGetCourierLocation
// all see native fixes with zero further changes.

var NTR = {
  SECRET_PROP: "NATIVE_TRACK_SECRET",
  GRANT_TTL_MS: 90000,   // must stay under 120000: the APK rejects grants >120s out
  SEQ_TTL_S: 21600,      // 6h, matches CacheService max
  MAX_ACC_M: 100         // fixes worse than this are dropped (same rule as the APK)
};

function ntrSecret_() {
  const p = PropertiesService.getScriptProperties();
  let s = p.getProperty(NTR.SECRET_PROP);
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty(NTR.SECRET_PROP, s); }
  return s;
}
function ntrHex_(bytes) {
  return bytes.map(b => ("0" + ((b < 0 ? b + 256 : b).toString(16))).slice(-2)).join("");
}
// Stateless grant: "sessionId|courierID|expiresAtMs.<hmac-hex>". No store needed;
// a stopped session is blocked via the NTX_ cache key below.
function ntrGrant_(sessionId, courierID, exp) {
  const body = sessionId + "|" + courierID + "|" + exp;
  return body + "." + ntrHex_(Utilities.computeHmacSha256Signature(body, ntrSecret_()));
}
function ntrAuth_(sessionId, grant) {
  sessionId = String(sessionId || ""); grant = String(grant || "");
  if (!/^[A-Za-z0-9_-]{1,96}$/.test(sessionId) || grant.length < 24 || grant.length > 4096) return null;
  const dot = grant.lastIndexOf(".");
  if (dot < 0) return null;
  const body = grant.substring(0, dot), sig = grant.substring(dot + 1);
  const parts = body.split("|");
  if (parts.length !== 3 || parts[0] !== sessionId) return null;
  const exp = Number(parts[2]), now = Date.now();
  if (!isFinite(exp) || now > exp) return null;
  const expect = ntrHex_(Utilities.computeHmacSha256Signature(body, ntrSecret_()));
  if (expect.length !== sig.length) return null;
  let diff = 0; for (let i = 0; i < sig.length; i++) diff |= expect.charCodeAt(i) ^ sig.charCodeAt(i);
  if (diff !== 0) return null;
  const cache = CacheService.getScriptCache();
  if (cache.get("NTX_" + sessionId)) return null;          // session was stopped
  return { sessionId: sessionId, courierID: parts[1] };
}

// When must this courier be tracked? Active trip, or carrying an unconfirmed return.
function ntrScope_(courierID) {
  const trips = readTable_(APP.SHEETS.TRIPS)
    .filter(t => String(t.CourierID) === String(courierID) && String(t.Status) === "Active");
  if (trips.length) return { scope: "ACTIVE_TRIP", trips: trips.map(t => String(t.TripID)) };
  const carryingReturn = readTable_(APP.SHEETS.ORDERS).some(o =>
    String(o.Status) === "Returned" && !bool_(o.MerchantReturnConfirmed) &&
    String(typeof returnCarrierID_ === "function" ? returnCarrierID_(o) : o.CourierID) === String(courierID));
  if (carryingReturn) return { scope: "RETURN_CUSTODY", trips: [] };
  return null;
}

// Called from the courier page (google.script.run), session-authenticated.
function courierNativeBootstrap(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const sc = ntrScope_(user.UserID);
  if (!sc) return { required: false };
  const sessionId = Utilities.getUuid().replace(/-/g, "");
  const exp = Date.now() + NTR.GRANT_TTL_MS;
  return { required: true, scope: sc.scope, sessionId: sessionId,
           grant: ntrGrant_(sessionId, user.UserID, exp), expiresAtMs: exp };
}


function ntrHandle_(body) {
  const action = String(body.action || "");
  const auth = ntrAuth_(body.sessionId, body.grant);
  if (!auth) return { success: false, code: "auth" };   // APK stops itself on this
  const cache = CacheService.getScriptCache();

  if (action === "nativeTrackingRenew") {
    const sc = ntrScope_(auth.courierID);
    if (!sc) return { success: true, terminal: false, trackingRequired: false };
    const exp = Date.now() + NTR.GRANT_TTL_MS;
    return { success: true, terminal: false, trackingRequired: true,
             grant: ntrGrant_(auth.sessionId, auth.courierID, exp), expiresAtMs: exp };
  }

  if (action === "nativeTrackingLocation") {
    const lat = Number(body.latitude), lng = Number(body.longitude), acc = Number(body.accuracyM);
    // Egyptian land bounds + sane accuracy; a bad fix is dropped, tracking continues.
    if (!isFinite(lat) || !isFinite(lng) || lat < 22 || lat > 32 || lng < 24 || lng > 37 ||
        !isFinite(acc) || acc < 0 || acc > NTR.MAX_ACC_M) {
      return { success: true, terminal: false };
    }
    const seq = Number(body.sequence) || 0;
    const lastSeq = Number(cache.get("NTQ_" + auth.sessionId) || 0);
    if (seq <= lastSeq) return { success: true, terminal: false };  // replay / out of order
    cache.put("NTQ_" + auth.sessionId, String(seq), NTR.SEQ_TTL_S);
    const sc = ntrScope_(auth.courierID);
    if (!sc) return { success: true, terminal: false, trackingRequired: false };
    const at = new Date(Number(body.capturedAtMs) || Date.now()).toISOString();
    // Write to every ACTIVE trip cache key — identical shape to courierPingLocation.
    sc.trips.forEach(tid => cache.put(locationKey_(tid),
      JSON.stringify({ lat: lat, lng: lng, at: at }), APP.LOCATION_TTL_SECONDS));
    return { success: true, terminal: false };
  }

  if (action === "nativeTrackingStop") {
    cache.put("NTX_" + auth.sessionId, "1", NTR.SEQ_TTL_S);
    return { success: true, terminal: true };
  }
  return { success: false, code: "unknown_action" };
}

// APK native-tracking transport. Not a doPost of its own: Apps Script keeps only ONE doPost
// (the last file loaded wins), so the single doPost in Recharge.js routes these actions here.
const NTR_ACTIONS_ = { nativeTrackingLocation: 1, nativeTrackingRenew: 1, nativeTrackingStop: 1 };
function ntrDoPost_(e) {
  let out;
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const a = String(body.action || "");
    if (a === "nativeTrackingLocation" || a === "nativeTrackingRenew" || a === "nativeTrackingStop") {
      out = ntrHandle_(body);
    } else {
      out = { success: false, code: "unknown_action" };
    }
  } catch (err) {
    out = { success: false, code: "bad_request" };
  }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

// ===== 127: push with the courier-message sound when a chat message arrives =====
// Recipient = the OTHER side of the order chat (order owner for courier messages,
// assigned courier for owner messages). Push failure never fails the message.
function chatPushNotify_(order, sender, text) {
  try {
    if (typeof sendPush_ !== "function") return;
    const fromCourier = String(sender.Role) === "courier";
    const recipientID = fromCourier ? String(order.MerchantID || "") : String(order.CourierID || "");
    if (!recipientID) return;
    let bodyText = chatPreview_(text).replace(/\s+/g, " ").trim();
    if (bodyText.length > 100) bodyText = bodyText.substring(0, 100) + "…";
    sendPush_({
      eventId: "chat-" + String(order.OrderID) + "-" + Date.now(),
      userID: recipientID,
      orderRef: String(order.OrderID),
      stage: fromCourier ? "courier_10min" : "general",
      occurredAt: Date.now(),
      soundGroupId: "chat-" + String(order.OrderID),   // a burst sounds once, rest post silently
      title: fromCourier ? "رسالة من المندوب" : "رسالة من صاحب الأوردر",
      body: bodyText || "عندك رسالة جديدة"
    });
  } catch (e) { /* push is best-effort */ }
}


// ===== Push wiring (items 127): accepted / pickup_arrived / door_arrived go to the order owner. Best-effort, after the locked work finished. =====
function pushOwnerStage_(orderID, stage) {
  try {
    if (typeof sendPush_ !== "function") return;
    const o = getOrder_(orderID);
    if (!o || !o.MerchantID) return;
    sendPush_({eventId: stage + "-" + String(o.OrderID), userID: String(o.MerchantID), orderRef: String(o.OrderID),
               orderId: String(o.OrderID), open: "order_details",
               stage: stage, occurredAt: Date.now()});
  } catch (e) { /* push is best-effort */ }
}
/** Merchant push when a return transfer commits: same transport, same device targeting, same PUSH_ENABLED gate. */
function pushReturnTransferOwner_(orderID) {
  try {
    if (typeof sendPush_ !== "function") return;
    const o = getOrder_(orderID);
    if (!o || !o.MerchantID) return;
    let name = "";
    try { const c = authFindUserByID_(String(o.ReturnCarrierID || "")); name = c ? (String(c.Name || "").trim().split(/\s+/)[0] || "") : ""; } catch (e) {}
    sendPush_({eventId: "return-transfer-" + String(o.OrderID), userID: String(o.MerchantID), orderRef: String(o.OrderID),
               open: String(o.Status) === "Returned" ? "order_track" : "order_details",
               stage: "general", occurredAt: Date.now(),
               title: "المرتجع اتنقل لمندوب تاني",
               body: name ? (name + " هو اللي هيرجّعلك أوردر " + String(o.OrderID) + ". المبلغ زي ما هو.")
                          : ("مندوب تاني هو اللي هيرجّعلك أوردر " + String(o.OrderID) + ". المبلغ زي ما هو.")});
  } catch (e) { /* push is best-effort */ }
}
/** Merchant push when a heavy-load courier answers: accepts the sender's price or counters higher. Best-effort. */
function pushHeavyOfferOwner_(orderID, offer) {
  try {
    if (typeof sendPush_ !== "function") return;
    const o = getOrder_(orderID);
    if (!o || !o.MerchantID || !offer) return;
    let name = "";
    try { const c = authFindUserByID_(String(offer.courierID || "")); name = c ? (String(c.Name || "").trim().split(/\s+/)[0] || "") : ""; } catch (e) {}
    const price = round2_(Number(offer.price) || 0), counter = String(offer.kind || "") === "counter";
    sendPush_({eventId: "heavy-offer-" + String(o.OrderID) + "-" + String(offer.id || ""), userID: String(o.MerchantID), orderRef: String(o.OrderID),
               stage: "general", occurredAt: Date.now(),
               title: counter ? "عرض سعر جديد على حمولة نقل" : "مندوب قبل سعرك على حمولة نقل",
               body: counter
                 ? ((name ? "المندوب " + name + " قدّم عرض " : "وصل عرض ") + price + " ج.م على الأوردر " + String(o.OrderID) + ". افتح عروض النقل ووافق أو ارفض.")
                 : ((name ? "المندوب " + name + " قبل سعرك" : "مندوب قبل سعرك") + " على الأوردر " + String(o.OrderID) + " بـ" + price + " ج.م. افتح عروض النقل ووافق.")});
  } catch (e) { /* push is best-effort */ }
}
/** The swap also lands in the merchant bell, as the same stored record shape the three order transitions use. */
function sn225RecordReturnTransfer_(orderID) {
  try {
    if (typeof sn225Active_ !== "function" || !sn225Active_()) return;
    withLock_(() => {
      const o = getOrder_(orderID);
      if (!o || !o.MerchantID) return;
      const at = String(o.ReturnTransferAt || "");
      if (!at) return;
      const ev = sn225Event_(o, "return_transfer", at);
      const pending = sn225Pending_(o).filter(e => String(e.EventID) !== String(ev.EventID)).concat([ev]);
      updateOrder_(o.OrderID, { SenderEventOutbox225: JSON.stringify(pending) });
      sn225Drain_(getOrder_(o.OrderID));
    });
  } catch (e) { /* the bell record is best-effort; the swap itself already committed */ }
}
/** 71: عرض من مندوب نقل تقيل يدخل سجل الإشعارات نفسه (مش push بس)، إشعار لكل عرض. */
function sn225RecordHeavyOffer_(orderID, lockHeld) {
  try {
    if (typeof sn225Active_ !== "function" || !sn225Active_()) return;
    const work = () => {
      const o = getOrder_(orderID);
      if (!o || !o.MerchantID) return;
      const ev = sn225Event_(o, "heavy_offer", authNow_());
      const pending = sn225Pending_(o).filter(e => String(e.EventID) !== String(ev.EventID)).concat([ev]);
      updateOrder_(o.OrderID, { SenderEventOutbox225: JSON.stringify(pending) });
      sn225Drain_(getOrder_(o.OrderID));
    };
    if (lockHeld) work(); else withLock_(work);
  } catch (e) { /* best-effort */ }
}
/** 55: تغيير المندوب يدخل سجل الإشعارات كمان، مش push بس. */
function sn225RecordCourierChanged_(orderID, lockHeld) {
  try {
    if (typeof sn225Active_ !== "function" || !sn225Active_()) return;
    const work = () => {
      const o = getOrder_(orderID);
      if (!o || !o.MerchantID) return;
      const ev = sn225Event_(o, "courier_changed", authNow_());
      const pending = sn225Pending_(o).filter(e => String(e.EventID) !== String(ev.EventID)).concat([ev]);
      updateOrder_(o.OrderID, { SenderEventOutbox225: JSON.stringify(pending) });
      sn225Drain_(getOrder_(o.OrderID));
    };
    if (lockHeld) work(); else withLock_(work);
  } catch (e) { /* best-effort */ }
}
function courierCommitReturnTransfer(data) {
  const res = courierCommitReturnTransferCore_(data);
  try { if (res && res.success && !res.alreadyRecorded) { const oid_ = String((data || {}).orderID || ""); pushReturnTransferOwner_(oid_); sn225RecordReturnTransfer_(oid_); } } catch (e) {}
  return res;
}
function courierAcceptTrip(data) {
  const res = courierAcceptTripCore_(data);
  try { ((data && data.orderIDs) || []).forEach(id => pushOwnerStage_(String(id), "accepted")); } catch (e) {}
  return res;
}
function courierArrivedAtDoor(data) {
  courierProofLockCheck_(data);
  const res = courierArrivedAtDoorCore_(data);
  if (res && res.success && !res.already) pushOwnerStage_(String(data.orderID), "door_arrived");
  return res;
}
function courierMarkArrived(data) {
  courierProofLockCheck_(data);
  const res = courierMarkArrivedCore_(data);
  try {
    if (res && res.success) {
      readTable_(APP.SHEETS.ORDERS).filter(o => String(o.TripID) === String(data.tripID) && String(o.PickupArrivedAt) === String(res.arrivedAt))
        .forEach(o => pushOwnerStage_(String(o.OrderID), "pickup_arrived"));
    }
  } catch (e) {}
  return res;
}

/* Where the work is now: every waiting order in the app, counted per pickup area. No order, name, phone or address leaves the server,
   and the point is rounded to about a kilometre, so an area with one order does not show its shop. */
function workArea_(o){
  const bad=/\d|[٠-٩]|^(شارع|ش\.?|عمارة|عماره|مخزن|محل|برج|مول|شقة|شقه|الدور|دور|أمام|امام|بجوار|جنب|خلف|مصر)(\s|$)/;
  const a=String(o.PickupArea||'').split(/[،,\-\/]/).map(s=>s.trim().replace(/^(محافظة|حي|منطقة|منطقه)\s+/,'')).filter(s=>s.length>1&&s.length<=24&&!bad.test(s));
  return a[0]||'';
}
function courierWorkMap(data){
  const user=authRequireSession_((data||{}).token,'courier'),demo=bool_(user.IsDemo),c=CacheService.getScriptCache(),k='WORKMAP1_'+(demo?1:0);
  try{const v=c.get(k);if(v)return JSON.parse(v);}catch(e){}
  const z={};let total=0;
  readTable_(APP.SHEETS.ORDERS).forEach(o=>{
    if(String(o.Status)!=='New'||o.CourierID||bool_(o.IsHeavy)||bool_(o.IsDemo)!==demo||!isDue_(o))return;
    const p=dispatchPickup_(o),name=workArea_(o);if(!p||!name)return;
    const key=name.replace(/^ال/,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')+'|'+Math.round(p.lat*5)+'|'+Math.round(p.lng*5);
    const r=z[key]=z[key]||{name:name,n:0,lat:0,lng:0};r.n++;r.lat+=Number(p.lat);r.lng+=Number(p.lng);total++;
  });
  const areas=Object.keys(z).map(x=>{const r=z[x];return {name:r.name,n:r.n,lat:Math.round(r.lat/r.n*100)/100,lng:Math.round(r.lng/r.n*100)/100};}).sort((a,b)=>b.n-a.n).slice(0,40);
  const out={success:true,total:total,areas:areas};
  try{c.put(k,JSON.stringify(out),45);}catch(e){}
  return out;
}

// DEMO ONLY (remove before launch): demo courier gets a one-line reason why offers are empty, shown in the empty trips state.
function courierGetAvailableOrders(data) {
  const r = courierGetAvailableOrdersCore_(data);
  try {
    const user = authRequireSession_((data || {}).token, "courier");
  } catch (e) {}
  return r;
}

// DEMO ONLY (remove before launch): demo users see the order id and flag in a rating error.
function submitRating(data) {
  try { return submitRatingCore_(data); }
  catch (e) {
    let extra = '';
    try {
      const u = authRequireSession_((data || {}).token);
      if (bool_(u.IsDemo)) { const o = getOrder_((data || {}).orderID); extra = ' [dbg id=' + String((data || {}).orderID) + ' role=' + u.Role + ' CR=' + (o ? String(o.CourierRated) : 'none') + ' MR=' + (o ? String(o.MerchantRated) : 'none') + ' st=' + (o ? String(o.Status) : '') + ']'; }
    } catch (e2) {}
    throw new Error(String(e.message || e) + extra);
  }
}

// DEMO ONLY (remove before launch): a demo courier with no usable GPS fix accepts a trip from central Cairo. Real couriers always need a real fix.
function demoAcceptPos_(user, data) {
  data = data || {};
  if (DEMO.SKIP_DOOR_CHECK && user && bool_(user.IsDemo)) {
    return Object.assign({}, data, {lat: 30.0444, lng: 31.2357, accuracy: 10});
  }
  return data;
}

/* =====================================================================
   ORDERGY APK 2.0 server companions — paste at end of Code.gs AFTER file 1.
   (A) self-healing background tracking  (B) call signaling (free WebRTC)
   Built against Code.js @528 + the 126/127 patch. Reuses: authRequireSession_,
   readTable_, chatSide_, getOrder_, locationKey_, APP.*, pushSheet_, pushBody_,
   ntrScope_, ntrGrant_ (from file 1).
   ===================================================================== */

// ---------- shared: data-only FCM to all active devices of a user ----------
function ogSendDataToUser_(userID, data) {
  if (typeof pushEnabled_ === "function" && !pushEnabled_()) return { skipped: "disabled" };
  var sh = pushSheet_(), vals = sh.getDataRange().getValues(), out = { sent: 0, failed: 0 };
  for (var i = 1; i < vals.length; i++) {
    if (String(vals[i][1]) !== String(userID) || vals[i][6] !== true) continue;
    var r = UrlFetchApp.fetch("https://fcm.googleapis.com/v1/projects/" + PUSH.PROJECT + "/messages:send", {
      method: "post", contentType: "application/json", muteHttpExceptions: true,
      headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() },
      payload: JSON.stringify(pushBody_(String(vals[i][3]), data))
    });
    if (r.getResponseCode() === 200) out.sent++;
    else { out.failed++; if (r.getResponseCode() === 404) sh.getRange(i + 1, 7).setValue(false); }
  }
  return out;
}

// ---------- (A) self-healing tracking: cron every 10 min ----------
// Editor: install once via Triggers → Add trigger → ogTrackingMaintenance →
// time-driven → every 10 minutes. Free (Apps Script clock triggers).
function ogTrackingMaintenance() {
  var cache = CacheService.getScriptCache();
  var trips = readTable_(APP.SHEETS.TRIPS).filter(t => String(t.Status) === "Active");
  var byCourier = {};
  trips.forEach(t => { (byCourier[String(t.CourierID)] = byCourier[String(t.CourierID)] || []).push(t); });
  Object.keys(byCourier).forEach(function (courierID) {
    try {
      // newest fix across this courier's active trips
      var newest = 0;
      byCourier[courierID].forEach(function (t) {
        var raw = cache.get(locationKey_(String(t.TripID)));
        if (raw) { var at = Date.parse((JSON.parse(raw) || {}).at || 0) || 0; if (at > newest) newest = at; }
      });
      if (newest && Date.now() - newest < 3 * 60000) return;  // fixes are fresh, nothing to heal
      var sessionId = Utilities.getUuid().replace(/-/g, "");
      var exp = Date.now() + 90000;
      ogSendDataToUser_(courierID, {
        stage: "tracking_grant",
        sessionId: sessionId,
        grant: ntrGrant_(sessionId, courierID, exp),
        expiresAtMs: String(exp),
        eventId: "heal-" + sessionId,
        expiry: String(exp)
      });
    } catch (e) {}
  });
}

// ---------- (B) call signaling (voice calls over WebRTC, free) ----------
// State + signals live in CacheService (calls are ephemeral by nature).
var CALL = { RING_MS: 45000, TTL_S: 3600, MAX_SIGNALS: 200 };

function callParty_(user, order) { return chatSide_(user, order); } // "merchant" | "courier" (throws otherwise)
function callKey_(id) { return "CALL_" + id; }
function callGet_(id) { var r = CacheService.getScriptCache().get(callKey_(id)); return r ? JSON.parse(r) : null; }
function callPut_(c) { CacheService.getScriptCache().put(callKey_(c.callId), JSON.stringify(c), CALL.TTL_S); }

// Caller starts a call on an order whose chat is open.
function callStart(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const order = getOrder_(data.orderID);
  const side = callParty_(user, order);
  if (!chatIsOpen_(order)) throw new Error("المكالمة متاحة طول ما الأوردر شغال بس.");
  if (callGate_() === "H" && !callHalfway_(order).allowed) throw new Error("المكالمة بتتفتح لما المندوب يعدي نص الطريق.");
  if (callGate_() === "A" && !(order.PickupArrivedAt || order.DoorArrivedAt)) throw new Error("المكالمة بتتفتح بعد ما المندوب يدوس وصلت.");
  const calleeID = side === "courier" ? String(order.MerchantID) : String(order.CourierID);
  if (!calleeID) throw new Error("مفيش طرف تاني للمكالمة.");
  const callId = "c" + Utilities.getUuid().replace(/-/g, "").substring(0, 20);
  const rec = { callId: callId, orderID: String(order.OrderID), callerID: String(user.UserID),
                calleeID: calleeID, callerSide: side, state: "ringing",
                createdAt: Date.now(), signals: [] };
  callPut_(rec);
  const callerName = String(user.Name || user.StoreName || "أوردرجي").split(" ")[0];
  ogSendDataToUser_(calleeID, {
    stage: "incoming_call", callId: callId, callerName: callerName,
    eventId: "call-" + callId, orderRef: String(order.OrderID),
    expiry: String(Date.now() + CALL.RING_MS)
  });
  CacheService.getScriptCache().put("CALLRING_" + calleeID, callId, Math.ceil(CALL.RING_MS / 1000) + 5);
  return { success: true, callId: callId };
}

// Both parties: send a WebRTC signal or a call control action.
// kind: pick | decline | end | offer | answer | ice
function callSignal(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const c = callGet_(String(data.callId || ""));
  if (!c) throw new Error("المكالمة انتهت.");
  const uid = String(user.UserID);
  if (uid !== c.callerID && uid !== c.calleeID) throw new Error("غير مسموح.");
  const kind = String(data.kind || "");
  if (kind === "pick" && uid === c.calleeID && c.state === "ringing") c.state = "active";
  else if ((kind === "decline" || kind === "end") && c.state !== "ended") c.state = "ended";
  else if (kind === "offer" || kind === "answer" || kind === "ice") {
    if (c.signals.length < CALL.MAX_SIGNALS) {
      c.signals.push({ from: uid, kind: kind, payload: String(data.payload || "").substring(0, 4000), at: Date.now() });
    }
  } else if (kind !== "noop") throw new Error("إشارة غير معروفة.");
  callPut_(c);
  return { success: true };
}

// Both parties poll once a second while the call screen is open.
function callPoll(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const c = callGet_(String(data.callId || ""));
  if (!c) return { state: "ended" };
  const uid = String(user.UserID);
  if (uid !== c.callerID && uid !== c.calleeID) throw new Error("غير مسموح.");
  if (c.state === "ringing" && Date.now() - c.createdAt > CALL.RING_MS) { c.state = "ended"; callPut_(c); }
  const since = Number(data.since) || 0;
  return {
    state: c.state,
    role: uid === c.callerID ? "caller" : "callee",
    peerName: "", // page already knows the peer from the order chat
    signals: c.signals.filter((s, i) => i >= since).map(s => ({ kind: s.kind, payload: s.payload, mine: s.from === uid })),
    next: c.signals.length
  };
}

// Call window switch. "B" = whole active order (current). "A" = only after the courier taps "وصلت". Script Property CALL_GATE overrides (default A).
function callGate_() { var g = PropertiesService.getScriptProperties().getProperty("CALL_GATE"); return g === "B" || g === "A" ? g : "H"; }

// Esraa (Nov 30): the call button appears once the courier is past HALF of the way. Leg = courier start point (first location ping of the leg) to the stop (pickup while Assigned, customer once PickedUp). Straight-line distance. Missing coordinates = allowed (never block a call because data is missing).
function callLegKey_(order) { return "CALLLEG_" + order.OrderID + "_" + order.Status; }
function callHalfway_(order) {
  try {
    const st = String(order.Status);
    if (st !== "Assigned" && st !== "PickedUp") return { allowed: true, why: "not-in-leg" };
    if (!order.TripID) return { allowed: true, why: "no-trip" };
    const cache = CacheService.getScriptCache();
    const raw = cache.get(locationKey_(order.TripID));
    if (!raw) return { allowed: true, why: "no-location" };
    const here = JSON.parse(raw);
    let dest = null;
    if (st === "Assigned") dest = coordsFromUrl_(order.PickupMapURL);
    else if (order.DeliveryLat !== "" && order.DeliveryLat != null && order.DeliveryLng !== "" && order.DeliveryLng != null) dest = { lat: Number(order.DeliveryLat), lng: Number(order.DeliveryLng) };
    if (!dest || !(Number(dest.lat) || Number(dest.lng))) return { allowed: true, why: "no-destination" };
    const k = callLegKey_(order);
    let start = cache.get(k);
    if (!start) { cache.put(k, JSON.stringify({ lat: here.lat, lng: here.lng }), 21600); return { allowed: true, why: "no-start" }; }
    start = JSON.parse(start);
    const total = haversineKm_(start, dest), left = haversineKm_({ lat: here.lat, lng: here.lng }, dest);
    if (!(total > 0.05)) return { allowed: true, why: "short-leg" };
    return { allowed: left <= total / 2, left: left, total: total };
  } catch (e) { return { allowed: true, why: "error" }; }
}

// Client asks whether to show the call button for an order.
function callAvailable(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const order = getOrder_(data.orderID);
  callParty_(user, order);
  if (!chatIsOpen_(order)) return { allowed: false, msg: "المحادثة مقفولة، المكالمة مش متاحة." };
  const g = callGate_();
  if (g === "B") return { allowed: true };
  if (g === "A") { const ok = !!(order.PickupArrivedAt || order.DoorArrivedAt); return ok ? { allowed: true } : { allowed: false, msg: "المكالمة هتتفتح أول ما المندوب يوصل." }; }
  const h = callHalfway_(order);
  if (h.allowed) return { allowed: true };
  const rem = Math.max(0, (Number(h.left) || 0) - (Number(h.total) || 0) / 2);
  const txt = rem < 1 ? Math.max(10, Math.round(rem * 1000 / 10) * 10) + " متر" : (Math.round(rem * 10) / 10) + " كم";
  return { allowed: false, remainingKm: rem, msg: "لسه متبقي " + txt + " وتقدر تتصل." };
}

// Web clients poll this every 3-5s while no call screen is open (native gets the push).
function callIncoming(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const cache = CacheService.getScriptCache();
  const id = cache.get("CALLRING_" + String(user.UserID));
  if (!id) return { ringing: null };
  const c = callGet_(id);
  if (!c || c.state !== "ringing" || String(c.calleeID) !== String(user.UserID)) return { ringing: null };
  if (Date.now() - c.createdAt > CALL.RING_MS) return { ringing: null };
  return { ringing: { callId: c.callId, orderID: c.orderID, callerSide: c.callerSide } };
}

// ICE servers: STUN free always; TURN when Esraa's free Metered key is set.
// One manual step: sign up free at metered.ca (Open Relay), put the API key in
// Script Properties as CALL_TURN_APIKEY, and the project name as CALL_TURN_APP.
function callIceServers(data) {
  data = data || {};
  authRequireSession_(data.token);
  var servers = [{ urls: ["stun:stun.l.google.com:19302"] }];
  var p = PropertiesService.getScriptProperties();
  var key = p.getProperty("CALL_TURN_APIKEY"), app = p.getProperty("CALL_TURN_APP");
  if (key && app) {
    var cache = CacheService.getScriptCache(), cached = cache.get("CALL_TURN_CREDS");
    try {
      var creds = cached ? JSON.parse(cached) : null;
      if (!creds) {
        var r = UrlFetchApp.fetch("https://" + app + ".metered.live/api/v1/turn/credentials?apiKey=" + encodeURIComponent(key), { muteHttpExceptions: true });
        if (r.getResponseCode() === 200) { creds = JSON.parse(r.getContentText()); cache.put("CALL_TURN_CREDS", JSON.stringify(creds), 43200); }
      }
      if (creds && creds.length) servers = creds;
    } catch (e) {}
  }
  return { iceServers: servers, turnConfigured: !!(key && app) };
}

/* Egyptian carriers sit behind CGNAT, so most calls need TURN to connect.
   Until CALL_TURN_APIKEY is set the call screen should say calls may fail
   between different networks — see the web wiring contract (file 5). */

// DEMO ONLY: remove the ratings of ONE demo order so the rating prompt can be tested again. Never touches real orders or the ledger.
function demoClearRating(orderID) {
  const id = String(orderID || "").trim();
  const o = readTable_(APP.SHEETS.ORDERS).filter(x => String(x.OrderID) === id)[0];
  if (!o || !bool_(o.IsDemo)) throw new Error("demo orders only");
  const removed = demoDeleteRows_(APP.SHEETS.RATINGS, r => String(r.OrderID) === id);
  // The rating buttons gate on the order's MerchantRated/CourierRated flag columns, not only on Ratings rows.
  updateOrder_(id, { MerchantRated: false, CourierRated: false });
  return { removed: removed, flagsReset: true };
}

// DEMO ONLY: no-arg wrapper so the Apps Script Run dropdown can reset the rating of demo order ORD-F2A049E1. Guard lives inside demoClearRating.
/* ===== HEAVY LOADS: offer / counter-offer flow (Esraa approved the v5 screens) =====
 * A heavy order is an Orders row with Status "Offering" (so no normal courier pool ever lists it) and IsHeavy=true.
 * Couriers with a truck (type truck) or tricycle vehicle answer with an offer: accept the sender's price or counter higher.
 * Every courier answer is an offer that goes to the SENDER, who accepts it or rejects it (a rejection frees that courier).
 * Accepting one offer assigns the order to that courier with the accepted price, 20% platform commission, and closes the rest.
 * Offers live in script properties per order (HVO_<orderID>), written only inside withLock_. */
const HEAVY_ = {MIN_KG: 20, COMMISSION: 0.2, VEHICLES: ["truck", "tricycle"], MAX_PRICE: 100000};
function heavyOffers_(id) {
  const raw = PropertiesService.getScriptProperties().getProperty("HVO_" + id);
  try { return raw ? JSON.parse(raw) : []; } catch (e) { return []; }
}
function heavySaveOffers_(id, arr) { PropertiesService.getScriptProperties().setProperty("HVO_" + id, JSON.stringify(arr)); }
function heavyCommission_(price) { return round2_(Number(price) * HEAVY_.COMMISSION); }
function heavyEligible_(u) {
  if (!u || String(u.Role) !== "courier") return false;
  const d = courierDossierRead_(u.UserID) || {}, v = d.vehicle || {};
  const t = String(v.type || ""), k = String(v.kind || "");
  return !!heavyKindOf_(t, k);
}
function heavyKindOf_(t, k) { return t === "tricycle" || k === "tricycle" ? "tricycle" : t === "truck" || k === "truck" || k === "quarter" ? "truck" : ""; }
/** A load is only for the vehicles its owner chose: a tricycle courier never sees, answers or gets a load that asked for a truck. */
function heavyFits_(o, u) {
  const v = (courierDossierRead_(u.UserID) || {}).vehicle || {}, k = heavyKindOf_(String(v.type || ""), String(v.kind || ""));
  const want = String(o.HeavyVehicle || "").split(",").map(x => x.trim()).filter(Boolean);
  return !!k && (!want.length || want.indexOf(k) >= 0);
}
/** Saves the offers and puts a short summary on the order row, so the owner's screen is woken and his card changes at once. Call inside withLock_. */
function heavyOffersPut_(id, arr) {
  heavySaveOffers_(id, arr);
  const p = arr.filter(f => f.status === "Pending"), last = p[p.length - 1];
  let name = "";
  try { const c = last && authFindUserByID_(String(last.courierID)); name = c ? (String(c.Name || "").trim().split(/\s+/)[0] || "") : ""; } catch (e) {}
  ogEnsureOrderCols_(["HeavyOffers"]);
  updateOrder_(id, {HeavyOffers: last ? JSON.stringify({n: p.length, price: Number(last.price), kind: last.kind, name: name, id: last.id}) : ""});
}
/** Wakes couriers' screens and phones about a heavy load. Call inside withLock_: it is sent after the write. */
function heavyTell_(ids, key, o, title, body) {
  ids = ids.map(String).filter(Boolean);
  if (!ids.length) return;
  ogSigQueue_(ids);
  ogPushQueue_(() => sendPush_({eventId: "heavy-" + o.OrderID + "-" + key, userIDs: ids, orderRef: "", open: "home", stage: "general", occurredAt: Date.now(), title: title, body: body}));
}
/** A new load: every courier on duty who sees it in his list and may take one more order. */
function heavyTellNew_(o, orders) {
  const ids = readTable_(APP.SHEETS.USERS).filter(u => {
    if (String(u.Role) !== "courier" || String(u.AccountStatus) !== "Active" || !bool_(u.Available) || bool_(u.IsDemo) !== bool_(o.IsDemo)) return false;
    try { return heavyFits_(o, u) && courierActiveCount_(orders, u.UserID) < ogTripMax_(u); } catch (e) { return false; }
  }).map(u => String(u.UserID));
  heavyTell_(ids, "new", o, "حمولة جديدة متاحة", "من " + (o.PickupArea || o.PickupAddress) + " لـ " + (o.DeliveryArea || o.DeliveryAddress) + "، " + Number(o.HeavyKg) + " كجم بسعر " + Number(o.DeliveryFee) + " ج. افتح أوردرجي وابعت عرضك.");
}
function heavyOfferSummary_(o) {
  if (!bool_(o.IsHeavy) || String(o.Status) !== "Offering" || !o.HeavyOffers) return null;
  try { return JSON.parse(String(o.HeavyOffers)); } catch (e) { return null; }
}
function heavyOrderView_(o) {
  const p = coordsFromUrl_(o.PickupMapURL), d = {lat: Number(o.DeliveryLat), lng: Number(o.DeliveryLng)};
  let km = null;
  try { if (p && isFinite(d.lat)) km = Math.round(haversineKm_(p, d) * 10) / 10; } catch (e) {}
  return {id: String(o.OrderID), pickup: String(o.PickupAddress || ""), delivery: String(o.DeliveryAddress || ""),
    pickupArea: String(o.PickupArea || ""), deliveryArea: String(o.DeliveryArea || ""),
    kg: Number(o.HeavyKg) || 0, vehicle: String(o.HeavyVehicle || ""), price: Number(o.DeliveryFee) || 0, km: km,
    status: String(o.Status), createdAt: String(o.CreatedAt || "")};
}
function heavyOfferView_(f, users, rep) {
  const c = users[String(f.courierID)] || {}, r = reputationFor_(rep, f.courierID);
  return {id: f.id, cid: String(f.courierID || ""), courierName: String(c.Name || "مندوب"), verified: courierVerified_(c), stars: r.stars || 0, hasRatings: !!r.hasRatings, trips: r.orderCount || 0,
    price: Number(f.price), kind: f.kind, status: f.status, vehicle: (function () { try { return String(((courierDossierRead_(f.courierID) || {}).vehicle || {}).type || ""); } catch (e) { return ""; } })(), at: f.at};
}

function merchantHeavyCreate(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  launchGate_(user);
  ogFineGate_(user);
  const name = cleanText_(data.customerName, 80);
  if (!name) throw new Error("اسم المستلم مطلوب.");
  const phone = phoneNorm_(data.customerPhone);
  if (!/^01[0125][0-9]{8}$/.test(phone)) throw new Error("رقم موبايل المستلم غير صحيح.");
  const pickup = cleanText_(data.pickup, 300), delivery = cleanText_(data.delivery, 300);
  if (!pickup) throw new Error("عنوان الاستلام مطلوب.");
  if (!delivery) throw new Error("عنوان التسليم مطلوب.");
  const pLat = Number(data.pickupLat), pLng = Number(data.pickupLng), dLat = Number(data.deliveryLat), dLng = Number(data.deliveryLng);
  if (data.pickupLat === undefined || data.pickupLat === "" || !pickupInEgypt_(pLat, pLng)) throw new Error("حدد مكان الاستلام على الخريطة (داخل مصر).");
  if (data.deliveryLat === undefined || data.deliveryLat === "" || !pickupInEgypt_(dLat, dLng)) throw new Error("حدد مكان التسليم على الخريطة (داخل مصر).");
  const kg = Number(data.weightKg);
  if (!isFinite(kg) || Math.floor(kg) !== kg || kg < HEAVY_.MIN_KG) throw new Error("وزن الحمولة لازم يكون رقم صحيح " + HEAVY_.MIN_KG + " كجم أو أكتر.");
  const vehList = String(data.vehicle || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean);
  if (!vehList.length || vehList.some(function (x) { return HEAVY_.VEHICLES.indexOf(x) < 0; })) throw new Error("اختار عربية نقل أو تروسيكل.");
  const vehicle = HEAVY_.VEHICLES.filter(function (x) { return vehList.indexOf(x) >= 0; }).join(",");
  const price = round2_(Number(data.price));
  if (!isFinite(price) || price <= 0 || price > HEAVY_.MAX_PRICE) throw new Error("اكتب سعرك المعروض.");
  const reqId = String(data.clientRequestID || "").trim();
  if (reqId && !/^[A-Za-z0-9_-]{8,64}$/.test(reqId)) throw new Error("طلب غير صالح.");
  const sender = phoneNorm_(data.senderPhone) || String(user.Phone || "").trim();
  if (!/^01[0125][0-9]{8}$/.test(String(sender))) throw new Error("رقم موبايل المرسل غير صحيح.");
  if (!cleanText_(data.senderName, 80)) throw new Error("اسم المرسل مطلوب.");
  return withLock_(() => {
    ogEnsureOrderCols_(["IsHeavy", "HeavyKg", "HeavyVehicle", "ShippingPayer", "ClientRequestID", "SenderPhone", "OrderMode", "GoodsPayer", "GoodsPrepaidAt", "PickupArea", "DeliveryArea", "DeliveryLat", "DeliveryLng", "TrackToken", "DeliveryCode", "CodeAttempts", "SenderName", "PickupNote", "DeliveryNote"]);
    const rows = readTable_(APP.SHEETS.ORDERS);
    if (reqId) {
      const prior = rows.find(r => String(r.MerchantID) === String(user.UserID) && String(r.ClientRequestID || "") === reqId);
      if (prior) return {success: true, orderID: prior.OrderID, duplicate: true, order: heavyOrderView_(prior)};
    }
    const orderID = uniqueOrderID_(rows), comm = heavyCommission_(price);
    const row = Object.assign({
      OrderID: orderID, MerchantID: user.UserID, CustomerName: name, CustomerPhone: phone,
      PickupArea: cleanText_(data.pickupArea, 80) || pickup.slice(0, 80), DeliveryArea: cleanText_(data.deliveryArea, 80) || delivery.slice(0, 80),
      PickupAddress: pickup, PickupMapURL: pickupUrl_(pLat, pLng), DeliveryAddress: delivery, DeliveryLat: dLat, DeliveryLng: dLng,
      TotalAmount: 0, Status: "Offering", CourierID: "", TripID: "", TrackToken: newTrackToken_(), DeliveryCode: newDeliveryCode_(), CodeAttempts: 0,
      ScheduledDate: "", ScheduledTime: "", ScheduledFor: "", CreatedAt: authNow_(), DeliveredAt: "",
      MerchantSettlementConfirmed: false, MerchantReturnConfirmed: false,
      DeliveryFee: price, CourierEarning: round2_(price - comm), PlatformFee: comm,
      CommissionStatus: "", SettlementStatus: "", MerchantRated: false, CourierRated: false,
      ShippingPayer: "merchant", SenderPhone: sender, SenderName: cleanText_(data.senderName, 80), PickupNote: cleanText_(data.pickupNote, 200), DeliveryNote: cleanText_(data.deliveryNote, 200), ClientRequestID: reqId, OrderMode: "send", GoodsPayer: "", GoodsPrepaidAt: "",
      IsHeavy: true, HeavyKg: kg, HeavyVehicle: vehicle
    }, bool_(user.IsDemo) ? {IsDemo: true} : {});
    appendStrict_(APP.SHEETS.ORDERS, row);
    try { heavyTellNew_(row, rows); } catch (e) { console.warn("heavy push failed - " + (e && e.message)); }
    return {success: true, orderID: orderID, order: heavyOrderView_(row)};
  });
}

function merchantHeavyList(data) {
  const user = authRequireSession_((data || {}).token, "merchant");
  const allOrders = readTable_(APP.SHEETS.ORDERS);
  const orders = allOrders.filter(o => String(o.MerchantID) === String(user.UserID) && bool_(o.IsHeavy) && String(o.Status) === "Offering");
  const users = usersById_(), rep = reputationIndex_(allOrders, readTable_(APP.SHEETS.RATINGS));
  return {success: true, orders: orders.map(o => {
    const v = heavyOrderView_(o);
    v.offers = heavyOffers_(o.OrderID).filter(f => f.status === "Pending").sort((a, b) => a.price - b.price).map(f => heavyOfferView_(f, users, rep));
    try { const pp = coordsFromUrl_(o.PickupMapURL); v.edit = {name: String(o.CustomerName || ""), phone: String(o.CustomerPhone || ""), sName: String(o.SenderName || ""), sPhone: String(o.SenderPhone || ""), pkNote: String(o.PickupNote || ""), dlNote: String(o.DeliveryNote || ""), pkPin: pp ? {lat: Number(pp.lat), lng: Number(pp.lng)} : null, dlPin: isFinite(Number(o.DeliveryLat)) && o.DeliveryLat !== "" ? {lat: Number(o.DeliveryLat), lng: Number(o.DeliveryLng)} : null}; } catch (e) {}
    return v;
  })};
}

// 2026-12: the merchant can edit a heavy-load request (the pencil) as long as no courier was accepted yet.
// If the price, weight or vehicle changes, the pending offers are cleared, because couriers offered on the old details.
function merchantHeavyUpdate(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const name = cleanText_(data.customerName, 80);
  if (!name) throw new Error("اسم المستلم مطلوب.");
  const phone = phoneNorm_(data.customerPhone);
  if (!/^01[0125][0-9]{8}$/.test(phone)) throw new Error("رقم موبايل المستلم غير صحيح.");
  const pickup = cleanText_(data.pickup, 300), delivery = cleanText_(data.delivery, 300);
  if (!pickup) throw new Error("عنوان الاستلام مطلوب.");
  if (!delivery) throw new Error("عنوان التسليم مطلوب.");
  const pLat = Number(data.pickupLat), pLng = Number(data.pickupLng), dLat = Number(data.deliveryLat), dLng = Number(data.deliveryLng);
  if (data.pickupLat === undefined || data.pickupLat === "" || !pickupInEgypt_(pLat, pLng)) throw new Error("حدد مكان الاستلام على الخريطة (داخل مصر).");
  if (data.deliveryLat === undefined || data.deliveryLat === "" || !pickupInEgypt_(dLat, dLng)) throw new Error("حدد مكان التسليم على الخريطة (داخل مصر).");
  const kg = Number(data.weightKg);
  if (!isFinite(kg) || Math.floor(kg) !== kg || kg < HEAVY_.MIN_KG) throw new Error("وزن الحمولة لازم يكون رقم صحيح " + HEAVY_.MIN_KG + " كجم أو أكتر.");
  const vehList = String(data.vehicle || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean);
  if (!vehList.length || vehList.some(function (x) { return HEAVY_.VEHICLES.indexOf(x) < 0; })) throw new Error("اختار عربية نقل أو تروسيكل.");
  const vehicle = HEAVY_.VEHICLES.filter(function (x) { return vehList.indexOf(x) >= 0; }).join(",");
  const price = round2_(Number(data.price));
  if (!isFinite(price) || price <= 0 || price > HEAVY_.MAX_PRICE) throw new Error("اكتب سعرك المعروض.");
  const sender = phoneNorm_(data.senderPhone) || String(user.Phone || "").trim();
  if (!/^01[0125][0-9]{8}$/.test(String(sender))) throw new Error("رقم موبايل المرسل غير صحيح.");
  if (!cleanText_(data.senderName, 80)) throw new Error("اسم المرسل مطلوب.");
  return withLock_(() => {
    const o = getOrder_(data.orderID);
    if (!o || String(o.MerchantID) !== String(user.UserID) || !bool_(o.IsHeavy)) throw new Error("الطلب غير متاح.");
    if (String(o.Status) !== "Offering") throw new Error("مينفعش تعدّل الطلب بعد ما مندوب اتقبل.");
    const changedDeal = Number(o.DeliveryFee) !== price || Number(o.HeavyKg) !== kg || String(o.HeavyVehicle || "") !== vehicle;
    const comm = heavyCommission_(price);
    updateOrder_(o.OrderID, {
      CustomerName: name, CustomerPhone: phone,
      PickupArea: cleanText_(data.pickupArea, 80) || pickup.slice(0, 80), DeliveryArea: cleanText_(data.deliveryArea, 80) || delivery.slice(0, 80),
      PickupAddress: pickup, PickupMapURL: pickupUrl_(pLat, pLng), DeliveryAddress: delivery, DeliveryLat: dLat, DeliveryLng: dLng,
      DeliveryFee: price, CourierEarning: round2_(price - comm), PlatformFee: comm,
      SenderPhone: sender, SenderName: cleanText_(data.senderName, 80), PickupNote: cleanText_(data.pickupNote, 200), DeliveryNote: cleanText_(data.deliveryNote, 200),
      HeavyKg: kg, HeavyVehicle: vehicle
    });
    if (changedDeal) {
      const arr = heavyOffers_(o.OrderID);
      arr.forEach(function (f) { if (f.status === "Pending") { f.status = "Expired"; f.at = authNow_(); } });
      heavyOffersPut_(o.OrderID, arr);
    }
    return {success: true, orderID: o.OrderID, offersCleared: changedDeal};
  });
}
function merchantHeavyPhoto(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const o = getOrder_(data.orderID);
  if (!o || String(o.MerchantID) !== String(user.UserID) || !bool_(o.IsHeavy)) throw new Error("الطلب غير متاح.");
  const f = heavyOffers_(o.OrderID).find(x => x.id === String(data.offerID));
  if (!f) return {success: true, photo: ""};
  const cu = usersById_()[String(f.courierID)];
  return {success: true, photo: chatPeerPhoto_(cu)};
}

function merchantHeavyReject(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  return withLock_(() => {
    const o = getOrder_(data.orderID);
    if (!o || String(o.MerchantID) !== String(user.UserID) || !bool_(o.IsHeavy) || String(o.Status) !== "Offering") throw new Error("الطلب غير متاح.");
    const arr = heavyOffers_(o.OrderID), f = arr.find(x => x.id === String(data.offerID) && x.status === "Pending");
    if (!f) throw new Error("العرض ده لم يعد متاحًا.");
    f.status = "Rejected"; f.at = authNow_();
    heavyOffersPut_(o.OrderID, arr);
    heavyTell_([f.courierID], "no-" + f.id, o, "عرضك على الحمولة اترفض", "صاحب الحمولة رفض عرضك " + Number(f.price) + " ج. الحمولة لسه متاحة، وتقدر تبعت سعر تاني.");
    return {success: true};
  });
}

function merchantHeavyAccept(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const res = withLock_(() => {
    const o = getOrder_(data.orderID);
    if (!o || String(o.MerchantID) !== String(user.UserID) || !bool_(o.IsHeavy) || String(o.Status) !== "Offering") throw new Error("الطلب غير متاح.");
    const arr = heavyOffers_(o.OrderID), f = arr.find(x => x.id === String(data.offerID) && x.status === "Pending");
    if (!f) throw new Error("العرض ده لم يعد متاحًا.");
    requireColumns_(APP.SHEETS.USERS, ["Balance", "HeldBalance"]);
    const courier = authFindUserByID_(f.courierID);
    if (!courier || !heavyEligible_(courier) || !heavyFits_(o, courier) || !bool_(courier.Available)) throw new Error("المندوب ده مش متاح دلوقتي. اختار عرض تاني.");
    const orders = readTable_(APP.SHEETS.ORDERS);
    if (courierActiveCount_(orders, courier.UserID) >= ogTripMax_(courier)) throw new Error("المندوب ده عنده أوردرات نشطة كتير. اختار عرض تاني.");
    const price = round2_(f.price), comm = heavyCommission_(price);
    if (round2_(courier.Balance) + creditInfo_(courier, orders).allowance < comm) throw new Error("رصيد المندوب ده مش كفاية لعمولة المنصة. اختار عرض تاني.");
    requireColumns_(APP.SHEETS.TRIPS, ["TripName", "ArrivedAt", "ArrivedLat", "ArrivedLng", "LeftAt"]);
    const now = authNow_(), tripID = newID_("TRP"), tripName = nextTripName_();
    appendStrict_(APP.SHEETS.TRIPS, {TripID: tripID, CourierID: courier.UserID, Status: "Active", CreatedAt: now, AcceptedAt: now, CompletedAt: "", TripName: tripName, ArrivedAt: "", ArrivedLat: "", ArrivedLng: "", LeftAt: ""});
    appendStrict_(APP.SHEETS.TRIP_ORDERS, {TripID: tripID, OrderID: o.OrderID});
    sn225OrderTransition_(o, {Status: "Assigned", CourierID: courier.UserID, TripID: tripID, AssignedAt: now,
      PickupArrivedAt: "", PickupArrivedLat: "", PickupArrivedLng: "", PickupLeftAt: "", NavPickupAt: "", NavDoorAt: "",
      SettlementMethod: "", SettlementTiming: "", SettlementStatus: "ChoicePending",
      DeliveryFee: price, CourierEarning: round2_(price - comm), PlatformFee: comm,
      CommissionHeld: comm, CommissionStatus: "AwaitingHold", CommissionFree: ""});
    heavyTell_(arr.filter(x => x.status === "Pending" && x.id !== f.id && String(x.courierID) !== String(f.courierID)).map(x => x.courierID), "taken", o, "الحمولة راحت لمندوب تاني", "صاحب الحمولة اختار عرض تاني. هنبعتلك أول ما تنزل حمولة جديدة.");
    arr.forEach(x => { if (x.id === f.id) { x.status = "Accepted"; } else if (x.status === "Pending") { x.status = "Closed"; } x.at = now; });
    heavySaveOffers_(o.OrderID, arr);
    return {success: true, orderID: o.OrderID, tripID: tripID, price: price, commission: comm};
  });
  SpreadsheetApp.flush();
  return res;
}

function courierHeavyList(data) {
  const user = authRequireSession_((data || {}).token, "courier");
  if (!heavyEligible_(user)) return {success: true, eligible: false, items: []};
  const all = readTable_(APP.SHEETS.ORDERS);
  const items = all.filter(o => bool_(o.IsHeavy) && String(o.Status) === "Offering" && bool_(o.IsDemo) === bool_(user.IsDemo) && heavyFits_(o, user)).map(o => {
    const v = heavyOrderView_(o), mine = heavyOffers_(o.OrderID).filter(f => String(f.courierID) === String(user.UserID)).pop();
    v.mine = mine ? {id: mine.id, price: Number(mine.price), kind: mine.kind, status: mine.status} : null;
    return v;
  }).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  return {success: true, eligible: true, items: items, commissionPct: HEAVY_.COMMISSION * 100};
}

function courierHeavyRespond(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  if (!heavyEligible_(user)) throw new Error("حمولات النقل متاحة لمناديب عربيات النقل والتروسيكل فقط.");
  courierRequireDocuments_(user);
  courierRequireDocsApproved_(user);
  const res = withLock_(() => {
    const o = getOrder_(data.orderID);
    if (!o || !bool_(o.IsHeavy) || String(o.Status) !== "Offering" || bool_(o.IsDemo) !== bool_(user.IsDemo)) throw new Error("الطلب ده لم يعد متاحًا.");
    if (!heavyFits_(o, user)) throw new Error("الحمولة دي مطلوب لها نوع مركبة تاني.");
    const base = Number(o.DeliveryFee) || 0;
    let price = base, kind = "accept";
    if (data.price !== undefined && data.price !== null && data.price !== "") {
      price = round2_(Number(data.price));
      if (!isFinite(price) || price <= 0 || price > HEAVY_.MAX_PRICE) throw new Error("اكتب سعر صحيح.");
      if (price < base) throw new Error("السعر الجديد لازم يكون أعلى من سعر المرسل (" + base + " ج.م).");
      if (price > base) kind = "counter";
    }
    const arr = heavyOffers_(o.OrderID), mine = arr.filter(f => String(f.courierID) === String(user.UserID));
    if (mine.some(f => f.status === "Pending")) {
      mine.forEach(f => { if (f.status === "Pending") f.status = "Replaced"; });
    }
    const f = {id: newID_("HVF"), courierID: String(user.UserID), price: price, kind: kind, status: "Pending", at: authNow_()};
    arr.push(f);
    heavyOffersPut_(o.OrderID, arr);
    return {success: true, offerID: f.id, kind: kind, price: price, courierID: String(user.UserID)};
  });
  try { if (res && res.success) pushHeavyOfferOwner_(String(data.orderID), {id: res.offerID, courierID: res.courierID, price: res.price, kind: res.kind}); } catch (e) {}
  try { if (res && res.success) sn225RecordHeavyOffer_(String(data.orderID)); } catch (e) {}
  return res;
}

/* ===== DEMO personal account data seed (additive, idempotent, demo accounts only) =====
 * Run from the Apps Script Run dropdown (owner only). It never calls demoSetup/demoWipe, never changes passwords,
 * and only writes rows owned by the demo personal account (IsDemo=true, phone DEMO.PERSONAL_PHONE).
 * Rows it creates carry the tag "[تجريبي] بيانات" in CustomerName so a re-run replaces them instead of duplicating. */
// Item 12 (Esraa approved): edit customer name, customer phone and delivery address while the order is New and has no courier.
function merchantEditOrder(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const name = cleanText_(data.customerName, 80);
  if (!name) throw new Error("اسم العميل مطلوب.");
  const phone = phoneNorm_(data.customerPhone);
  if (!/^01[0125][0-9]{8}$/.test(phone)) throw new Error("رقم موبايل العميل غير صحيح.");
  const delivery = cleanText_(data.delivery, 300);
  if (!delivery) throw new Error("عنوان التسليم مطلوب.");
  return withLock_(() => {
    const order = getOrder_(data.orderID);
    if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (String(order.Status) !== "New" || String(order.CourierID || "")) throw new Error("مينفعش تعدّل الأوردر بعد ما مندوب يقبله.");
    updateOrder_(order.OrderID, {CustomerName: name, CustomerPhone: phone, DeliveryAddress: delivery});
    return {success: true};
  });
}

/**
 * Full edit of an order that has not gone out yet. UPDATE ONLY: there is no insert path
 * in this function at all, and the client's create path is unreachable from edit mode.
 * Pricing goes through weightPricing_ (the same path merchantCreateOrder uses) — never a second formula.
 */
function merchantUpdateOrder(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const orderID = String(data.orderID || "").trim();
  if (!orderID) throw new Error("رقم الأوردر مطلوب للتعديل.");

  const customerName = cleanText_(data.customerName, 80);
  if (!customerName) throw new Error("اسم العميل مطلوب.");
  const customerPhone = phoneNorm_(data.customerPhone);
  if (!/^01[0125][0-9]{8}$/.test(customerPhone)) throw new Error("رقم موبايل العميل غير صحيح.");
  const pickupArea = cleanText_(data.pickupArea, 80), deliveryArea = cleanText_(data.deliveryArea, 80);
  if (!pickupArea || !deliveryArea) throw new Error("اكتب منطقة الاستلام ومنطقة التسليم بدون تفاصيل العنوان.");
  const pickup = cleanText_(data.pickup, 300), delivery = cleanText_(data.delivery, 300);
  if (!pickup) throw new Error("مكان الاستلام مطلوب.");
  if (!delivery) throw new Error("مكان التسليم مطلوب.");

  let pickupMapURL;
  if (data.pickupLat !== undefined && data.pickupLat !== null && data.pickupLat !== "") {
    const pLat = Number(data.pickupLat), pLng = Number(data.pickupLng);
    if (!pickupInEgypt_(pLat, pLng)) throw new Error("حدد مكان الاستلام على الخريطة (داخل مصر).");
    pickupMapURL = pickupUrl_(pLat, pLng);
  } else {
    throw new Error("أكد مكان الاستلام على الخريطة بعد التعديل.");
  }

  const dLat = Number(data.deliveryLat), dLng = Number(data.deliveryLng);
  if (data.deliveryLat === undefined || data.deliveryLat === null || data.deliveryLat === "" ||
      !isFinite(dLat) || !isFinite(dLng) || dLat < 21.5 || dLat > 32 || dLng < 24.5 || dLng > 37) {
    throw new Error("حدد مكان العميل على الخريطة (داخل مصر).");
  }
  const pc = data.pinConfirm || {};
  const normAddr_ = x => String(x || "").replace(/\s+/g, " ").trim();
  if (pc.confirmed !== true || typeof pc.lat !== "number" || !isFinite(pc.lat) ||
      typeof pc.lng !== "number" || !isFinite(pc.lng) ||
      Math.abs(Number(pc.lat) - dLat) > 0.000002 || Math.abs(Number(pc.lng) - dLng) > 0.000002 ||
      !normAddr_(delivery) || normAddr_(pc.addr) !== normAddr_(delivery)) {
    throw new Error("أكد موقع العميل على الخريطة بعد آخر تعديل في العنوان.");
  }

  // Same pricing path as create: one weight, one fee table, one VIP rule.
  const wp_ = weightPricing_(data.weightKg);
  const vipOrder_ = bool_(data.vip) || String(data.vip) === "true";
  if (vipOrder_) { wp_.fee = APP.VIP_FEE + wp_.extra * APP.WEIGHT_EXTRA_FEE; wp_.courier = APP.VIP_COURIER + wp_.extra * APP.WEIGHT_EXTRA_COURIER; wp_.platform = APP.VIP_PLATFORM + wp_.extra * APP.WEIGHT_EXTRA_PLATFORM; }
  weightHeavySplit_(wp_);

  let goodsValue, shippingPayer = "customer";
  if (data.collectTotal !== undefined && data.collectTotal !== null && data.collectTotal !== "") {
    const collectTotal = Number(data.collectTotal);
    if (!isFinite(collectTotal) || collectTotal < 0) throw new Error("إجمالي التحصيل غير صحيح.");
    if (collectTotal > 1000000) throw new Error("إجمالي التحصيل كبير جدًا، راجع الرقم.");
    if (collectTotal > 0 && collectTotal < wp_.fee) throw new Error("إجمالي التحصيل لازم يكون 0 (الشحن على التاجر) أو يغطي الشحن (" + wp_.fee + " ج.م) على الأقل.");
    shippingPayer = collectTotal === 0 ? "merchant" : "customer";
    goodsValue = shippingPayer === "merchant" ? 0 : round2_(collectTotal - wp_.fee);
  } else {
    goodsValue = Number(data.amount);
    if (!isFinite(goodsValue) || goodsValue < 0) throw new Error("قيمة البضاعة غير صحيحة.");
    if (goodsValue > 1000000) throw new Error("قيمة البضاعة كبيرة جدًا، راجع الرقم.");
  }

  return withLock_(() => {
    const order = getOrder_(orderID);
    if (!order) throw new Error("الأوردر مش موجود.");
    if (String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر مش بتاع الحساب ده.");
    if (String(order.Status) !== "New") throw new Error("مينفعش تعدّل الأوردر بعد ما حالته بقت «" + String(order.Status) + "».");
    if (String(order.CourierID || "").trim()) throw new Error("مندوب قبل الأوردر، فمينفعش يتعدّل.");
    if (bool_(order.IsHeavy)) throw new Error("أوردر النقل التقيل بيتعدّل من شاشته.");
    // A personal "receive" order never carries goods money: the shop was paid outside the app.
    if (String(order.OrderMode) === "receive" && goodsValue > 0) throw new Error("الأوردر ده استلام وسعره مدفوع للمحل، فالتحصيل يكون الشحن بس (" + wp_.fee + " ج.م) أو 0.");
    const extra = {};
    if (data.senderPhone) {
      const sender = phoneNorm_(data.senderPhone);
      if (!/^01[0125][0-9]{8}$/.test(sender)) throw new Error("رقم المرسل غير صحيح.");
      extra.SenderPhone = sender;
    }
    const partial = data.partial === undefined ? bool_(order.PartialDelivery) : data.partial === true;
    if (partial || bool_(order.PartialDelivery) || data.inspect === true || bool_(order.Inspect)) {
      if (partial && shippingPayer !== "customer") throw new Error("التسليم الجزئي محتاج إجمالي تحصيل أكبر من 0.");
      ogEnsureOrderCols_(["Inspect", "PartialDelivery", "PiecesJSON"]);
      extra.PartialDelivery = partial;
      extra.PiecesJSON = partial ? partialPiecesJson_(data.partial === undefined ? ogPartialPieces_(order) : data.pieces, goodsValue) : "";
      if (data.inspect !== undefined) extra.Inspect = data.inspect === true;
    }
    coverageCheckNewOrder_(coordsFromUrl_(pickupMapURL), {lat: dLat, lng: dLng});
    const changes = Object.assign(extra, {
      CustomerName: customerName, CustomerPhone: customerPhone,
      PickupArea: pickupArea, DeliveryArea: deliveryArea,
      PickupAddress: pickup, PickupMapURL: pickupMapURL,
      DeliveryAddress: delivery, DeliveryLat: dLat, DeliveryLng: dLng,
      TotalAmount: round2_(goodsValue),
      DeliveryFee: wp_.fee, CourierEarning: wp_.courier, PlatformFee: wp_.platform
    });
    const hdr = requireHeaders_(APP.SHEETS.ORDERS);
    if (hdr.indexOf("ShippingPayer") >= 0) {
      changes.ShippingPayer = shippingPayer === "merchant" ? "merchant" : "";
    } else if (shippingPayer === "merchant") {
      throw new Error("خاصية «الشحن على التاجر» غير جاهزة بعد. لم يتم تعديل الأوردر.");
    }
    updateOrder_(orderID, changes);
    // The price above follows the VIP choice, so the VIP mark has to follow it too.
    if (vipOrder_ !== isVipOrder_(order)) {
      const sp = PropertiesService.getScriptProperties();
      if (vipOrder_) sp.setProperty("VIP_" + orderID, new Date().toISOString()); else sp.deleteProperty("VIP_" + orderID); OG_VIPM_ = null;
    }
    return {success: true, orderID: orderID, updated: true};
  });
}

// ===== Messages sheet: per-user read markers + chat summary (avatar, preview, unread) =====
const CHAT_READS_SHEET_ = "ChatReads";
function chatReadsSheet_() {
  const db = getDB_();
  let sh = db.getSheetByName(CHAT_READS_SHEET_);
  if (!sh) {
    sh = db.insertSheet(CHAT_READS_SHEET_);
    sh.appendRow(["UserID", "OrderID", "LastReadAt", "ReceivedAt"]);
    sh.getRange(1, 1, sh.getMaxRows(), 4).setNumberFormat("@");
  } else if (String(sh.getRange(1, 4).getValue() || "") !== "ReceivedAt") {
    sh.getRange(1, 4).setValue("ReceivedAt");
    sh.getRange(1, 4, sh.getMaxRows(), 1).setNumberFormat("@");
  }
  return sh;
}
function chatStampSet_(userID, orderID, readToo) {
  const sh = chatReadsSheet_();
  const now = authNow_();
  const last = sh.getLastRow();
  if (last >= 2) {
    const vals = sh.getRange(2, 1, last - 1, 4).getValues();
    for (let i = vals.length - 1; i >= 0; i--) {
      if (String(vals[i][0]) === String(userID) && String(vals[i][1]) === String(orderID)) {
        if (readToo) sh.getRange(i + 2, 3).setValue(now);
        sh.getRange(i + 2, 4).setValue(now);
        return;
      }
    }
  }
  sh.appendRow([String(userID), String(orderID), readToo ? now : "", now]);
}
function chatReadSet_(userID, orderID) { chatStampSet_(userID, orderID, true); }
function chatReceivedSet_(userID, orderID) { chatStampSet_(userID, orderID, false); }
// Peer photo as a small thumbnail, kept in the cache for 6 hours. It used to read the full photo
// from Drive (up to 900 KB) for every chat row on every open, which made the messages slow to open.
function chatPeerPhoto_(peer) {
  peer = demoCourierPhotoSeed_(peer);
  if (!peer || !peer.PhotoURL || String(peer.AccountStatus || "") !== "Active") return "";
  const k = "ogPh:" + String(peer.PhotoURL), c = og58Get_(k);
  if (c && typeof c.v === "string") return c.v;
  let v = "";
  try {
    const f = DriveApp.getFileById(String(peer.PhotoURL));
    let blob = null;
    try { blob = f.getThumbnail(); } catch (e) {}
    if (blob && blob.getBytes().length > 0 && blob.getBytes().length < 60000) v = "data:" + (blob.getContentType() || "image/png") + ";base64," + Utilities.base64Encode(blob.getBytes());
  } catch (e) {}
  if (!v) v = chatPeerPhotoFull_(peer);
  og58Put_(k, {v: v}, 21600);
  return v;
}
function chatPeerPhotoFull_(peer) {
  try {
    const blob = DriveApp.getFileById(String(peer.PhotoURL)).getBlob();
    const type = blob.getContentType();
    if (!/^image\/(jpeg|png|webp)$/.test(type)) return "";
    const bytes = blob.getBytes();
    if (bytes.length > 900000) return "";
    return "data:" + type + ";base64," + Utilities.base64Encode(bytes);
  } catch (e) { return ""; }
}
function chatSummary(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  ogSeen_(user.UserID);
  const dead = {Delivered: 1, Cancelled: 1, Canceled: 1, Returned: 1, Failed: 1, Expired: 1, Rejected: 1};
  const isCourier = String(user.Role) === "courier";
  const mine = readTable_(APP.SHEETS.ORDERS).filter(o => {
    const owner = isCourier ? String(o.CourierID || "") : String(o.MerchantID || "");
    return owner === String(user.UserID) && !dead[String(o.Status)];
  }).slice(0, 12);
  const users = usersById_();
  let chatAll = [];
  try { if (getDB_().getSheetByName(CHAT_SHEET_)) chatAll = readTable_(CHAT_SHEET_); } catch (e) {}
  const byOrder = {};
  chatAll.forEach(m => {
    const k = String(m.OrderID || "");
    if (!byOrder[k]) byOrder[k] = [];
    byOrder[k].push(m);
  });
  let reads = {};
  try {
    const sh = getDB_().getSheetByName(CHAT_READS_SHEET_);
    if (sh && sh.getLastRow() >= 2) {
      sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues().forEach(v => {
        if (String(v[0]) === String(user.UserID)) reads[String(v[1])] = String(v[2] || "");
      });
    }
  } catch (e) {}
  try {
    const rcv = {};
    const sh2 = getDB_().getSheetByName(CHAT_READS_SHEET_);
    if (sh2 && sh2.getLastRow() >= 2 && sh2.getLastColumn() >= 4) {
      sh2.getRange(2, 1, sh2.getLastRow() - 1, 4).getValues().forEach(v => { if (String(v[0]) === String(user.UserID)) rcv[String(v[1])] = String(v[3] || ""); });
    }
    mine.forEach(o => {
      const ms = (byOrder[String(o.OrderID)] || []).filter(m => String(m.SenderID) !== String(user.UserID));
      if (!ms.length) return;
      const lastAt = String(ms[ms.length - 1].CreatedAt || "");
      if (lastAt && lastAt > String(rcv[String(o.OrderID)] || "")) chatReceivedSet_(user.UserID, o.OrderID);
    });
  } catch (e) {}
  const rows = mine.map(o => {
    const peerID = isCourier ? String(o.MerchantID || "") : String(o.CourierID || "");
    const peer = peerID ? users[peerID] : null;
    const msgs = byOrder[String(o.OrderID)] || [];
    const lastRead = reads[String(o.OrderID)] || "";
    let unread = 0;
    msgs.forEach(m => {
      if (String(m.SenderID) !== String(user.UserID) && (!lastRead || String(m.CreatedAt) > lastRead)) unread++;
    });
    const lastMsg = msgs.length ? msgs[msgs.length - 1] : null;
    return {
      orderID: String(o.OrderID), status: String(o.Status || ""),
      peerName: peer ? String(peer.Name || "") : "",
      peerRole: peer ? String(peer.Role || "") : "",
      photo: chatPeerPhoto_(peer),
      unread: unread,
      lastBody: lastMsg ? chatPreview_(lastMsg.Body).replace(/\s+/g, " ").slice(0, 60) : "",
      lastMine: lastMsg ? String(lastMsg.SenderID) === String(user.UserID) : false,
      lastAt: lastMsg ? String(lastMsg.CreatedAt || "") : "",
      kind: "order"
    };
  });
  mine.forEach(o => {
    const cm = chatCustView_(byOrder[String(o.OrderID)] || [], isCourier ? "courier" : "merchant");
    if (!cm.length) return;
    const lr = reads[String(o.OrderID) + ":C"] || "";
    const last = cm[cm.length - 1];
    rows.push({
      kind: "customer", orderID: String(o.OrderID), status: String(o.Status || ""),
      peerName: "العميل", peerRole: "customer", photo: "",
      unread: cm.filter(m => !m.mine && (!lr || String(m.at) > lr)).length,
      lastBody: String(last.text || "").replace(/\s+/g, " ").slice(0, 60),
      lastMine: !!last.mine, lastAt: String(last.at || "")
    });
  });
  const total = rows.reduce((a, r) => a + r.unread, 0);
  return {success: true, rows: rows, total: total};
}

/** Courier profile photos for the sender's Home cards: one data URL per distinct courier, mapped by order. */
function merchantCourierPhotos(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  if (!["merchant", "personal"].includes(String(user.Role))) return {success: true, byOrder: {}, photos: {}};
  const all = readTable_(APP.SHEETS.ORDERS).filter(o => String(o.MerchantID) === String(user.UserID));
  const users = usersById_();
  const keys = {}, photos = {}, byOrder = {};
  let n = 0;
  const keyFor = id => {
    id = String(id || "");
    if (!id || !users[id]) return "";
    if (!keys[id]) {
      if (n >= 12) return "";
      keys[id] = "c" + (++n);
      const c = users[id];
      photos[keys[id]] = {name: String(c.Name || ""), photo: chatPeerPhoto_(c)};
    }
    return keys[id];
  };
  all.slice(-80).reverse().forEach(o => {
    const st = String(o.Status || "");
    if (["Cancelled", "Canceled"].includes(st)) return;
    const row = {};
    const cur = keyFor(o.CourierID);
    if (cur) row.cur = cur;
    try {
      const p = returnTransferRecord_(o);
      if (p && p.sourceID) { const a = keyFor(p.sourceID), b = keyFor(p.targetID); if (a) row.src = a; if (b) row.tgt = b; }
    } catch (e) {}
    if (row.cur || row.src || row.tgt) byOrder[String(o.OrderID)] = row;
  });
  return {success: true, byOrder: byOrder, photos: photos};
}

// Demo seed (Esraa request 2026-12-03): one settlement-awaiting order + one return-transfer Committed order on the demo merchant, for live card screenshots.
function merchantVehiclePhoto(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const order = getOrder_(data.orderID);
  if (!order || String(order.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
  const st = String(order.Status);
  const isRet = st === "Returned";
  if (!(st === "Assigned" || st === "PickedUp" || isRet)) throw new Error("صورة غير موجودة.");
  const cid = isRet ? returnCarrierID_(order) : String(order.CourierID || "");
  if (!cid) throw new Error("صورة غير موجودة.");
  const d = courierDossierRead_(cid) || {};
  const dd = (d.vehicle || {}).docs || {}, id = dd.vehiclePhotoFront || dd.vehicleFront;
  if (!id) throw new Error("صورة غير موجودة.");
  const blob = DriveApp.getFileById(String(id)).getBlob();
  return {success: true, image: 'data:' + blob.getContentType() + ';base64,' + Utilities.base64Encode(blob.getBytes())};
}

/** r1041 demo helper (demo-guarded): marks ORD-21C2C188 as VIP and ORD-E4DB2053 as heavy so the demo list shows all three card looks. */
function trackOffLine_(line, p) {
  if (!line || line.length < 2) return true;
  const cl = Math.cos(p.lat * Math.PI / 180), M = 111320;
  let best = Infinity;
  for (let i = 0; i < line.length - 1; i++) {
    const ax = (line[i][1] - p.lng) * cl * M, ay = (line[i][0] - p.lat) * M;
    const bx = (line[i + 1][1] - p.lng) * cl * M, by = (line[i + 1][0] - p.lat) * M;
    const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    const t = L ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / L)) : 0;
    const d = Math.hypot(ax + t * dx, ay + t * dy);
    if (d < best) best = d;
  }
  return best > 45;
}

const DEMO_COURIER_PHOTO_B64_ = "iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAIAAADTED8xAAAE2klEQVR42u3dP04bWxjG4TG4sRTo0rCDFGEFWUuQEC0dUroU6SKlSxshJTUboM8OKNgBC0AgKkQKS8hCwfjPOcfjeZ+nyr26F4fj7zff2CQwur887CDVjiNAACAAEAAIAAQAAgABgABAACAAEAAIAAQAAgABgABAACAAEAAIAAQAAgABgABAACAAEAAIAAQAAgABgABAACAAEAAIAAQAAoD1jB1BMx+Obhb/j69/HzixBkZ+UHYfxl0SAjD3ShCAuVeCAMy9EgRg9GUgAKMvAwEYfRkIwOjLoApfCR7s9G/179wGMEBWgQ1g+n0uAjAxPiMBmBWfl9cARsRLAhvA9PtMBWAmfL4CMA0+awGAAFwIfe4CMAFOQACee+cgAM+60xAACMAFz5kIwDPtZAQAAnD5dz42AKQG4PLvlGwAiAzA5d9Z2QAQGYDLvxOzASAyAJd/52YDgABAABAUgBcATs8GAAGAAEAAkBGAV8DO0AYAAYAAQAAgABAAJP6QvIfRsSf+NZOncxvA9OdKOx+3QHgNAAIAAbjBJeuUbABsABAABBo7gjV9Ovk++49/f30Z3iPaACw0i//9N9v+iAIYiOJvbrw2efUmstkj5rwRZAMUnsV6DbR/RAGAAEAAIAAQAF3XvfXue4335ts/ogBYZSLrzWL7RxQAy01k7Vls/4jDFvR3gv1Z6KWE/OVgGwC3QCAAEAAIAAQAAgABDEXad710VgIAAYAAQAAgAIgNwBtBTskGAAGAACAuAC8DnI8NAAIAASAAt7nknowNgA3gUkfqmdgA2AAgABvf/Y8AIEv0zwmePJ2X+o65P779mf7i7Ovn2r/t6WMVfKDkZWgDlPE8js8lVJ1+BNDfi1+9Ga3xkcNfC9kA5ZdApUmd/ZgNbrQEYAn0qIFK0++tsKCfEDNH2R8e82L015zXsh9NAALYQAOrDW6RD2L6BbCZBubcBc2Z4xX+F9MvgJ4GUOqVQI2XvAIQQKMGVi6h3ls9pl8AG2hgwRJqv8Vp+meNHUFj3sLvFV8HyLpAuvwLIHdKTL8AcmfF9Asgd2JMvwBy58b0CyB3eky/AHJnyPQLIHeSTL8AcufJ9C/IV4KXnqraf1bC6NsALq6mXwAaMP1ugdwOGX0ByMDoC6DH7m5vu657t7/f/kEne45fAGEZTB8IAcRlYPQFsE0ZlCrB3Atg60tYqgcTL4CIHtg4XwhDACAAEAAIAAQAAgABgABAACAAEAAIAAQAAgABgABAACAAEAAIAAQAAgABgABAACAAEAAIAJrz3aELeL93Mf3Fx9PHNo949XPXsRcxur88dArraDb0YhCAoReDAAy9GARg7pUgAKMvAwGYeyUIwOjLQABGXwYCMPoyEIDRl4EAjL4M3rZj+kk+n6ANYPStgtwNYPqdWOgGMPpWQe4GMP3OMDcA0+8kQ2+BjL7bodwNYPqdbW4Apt8J5wZg+p1zbgCm32nnBmD6nXluAKbfyecGYPqdf24Apt+zkBuA6fdc5AZg+j0jboEgMgCXf89LbgCm37OTG4Dp9xy5BYLIAFz+PVO5AZh+DbgFgsgAXP4tARsAIgNw+bcEbACIDMDl3xKwASAyAJd/S8AGgMgAXP4tARsABABpAbj/cRdkA4AAQAAQFIAXAF4G2AAgAKjsH+LNC/6RF7JiAAAAAElFTkSuQmCC";
function demoCourierPhotoSeed_(peer) {
  try {
    if (!peer || String(peer.PhotoURL || "") || !bool_(peer.IsDemo) || String(peer.Phone) !== DEMO.COURIER_PHONE) return peer;
    const folder = privateFolder_("PROFILE_PHOTOS_FOLDER_ID", "ORDERGY - Profile Photos");
    const file = folder.createFile(Utilities.newBlob(Utilities.base64Decode(DEMO_COURIER_PHOTO_B64_), "image/png", String(peer.UserID) + "_demo.png"));
    file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
    authUpdateUser_(peer.UserID, {PhotoURL: file.getId(), UpdatedAt: authNow_()});
    return Object.assign({}, peer, {PhotoURL: file.getId()});
  } catch (e) { return peer; }
}

function courierTransferProof(data){
  data=data||{};
  const u=authRequireSession_(data.token,'courier');
  const all=readTable_(APP.SHEETS.ORDERS);
  const o=all.find(x=>String(x.OrderID)===String(data.orderID));
  if(!o)throw new Error('الطلب مش موجود.');
  const p=returnTransferRecord_(o);
  if(!p)throw new Error('مفيش نقل عهدة على الطلب ده.');
  if(String(u.UserID)!==String(p.targetID)&&String(u.UserID)!==String(p.sourceID))throw new Error('مش من حقك تشوف إثبات النقل ده.');
  const out={success:true,orderID:String(o.OrderID),transferID:String(p.id),amount:num_(p.handoffAmount),committedAt:String(p.committedAt||''),sourceName:'',photo:''};
  try{const su=readTable_(APP.SHEETS.USERS).find(x=>String(x.UserID)===String(p.sourceID));if(su)out.sourceName=String(su.Name||'');}catch(e){}
  const id=String(p.receiptPhotoFileID||'');
  if(id){
    try{
      const blob=DriveApp.getFileById(id).getBlob();const bytes=blob.getBytes();
      if(bytes.length<=3*1024*1024)out.photo='data:'+(blob.getContentType()||'image/jpeg')+';base64,'+Utilities.base64Encode(bytes);
    }catch(e){}
  }
  return out;
}

// =====================================================
// r1183 · Admin referral list (full + drill-down) and owner notifications
// In-app only: nothing here sends email, SMS or WhatsApp.
// =====================================================
function adminReferralFeed8(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "admin");
  const users = readTable_(APP.SHEETS.USERS);
  const byId = {};
  users.forEach(function (u) { byId[String(u.UserID)] = u; });
  const earn = {};
  readTable_(APP.SHEETS.REFERRALS).forEach(function (r) {
    const k = String(r.ReferrerID);
    const e = earn[k] = earn[k] || { accrued: 0, paid: 0, orders: 0 };
    if (String(r.Status) === "Paid") e.paid += num_(r.Amount); else e.accrued += num_(r.Amount);
    e.orders++;
  });
  const nameOf = function (u) { return String((u && (u.StoreName || u.Name)) || ""); };
  const joiners = users.filter(function (u) {
    return String(u.ReferredBy || "") && byId[String(u.ReferredBy)] && !bool_(u.IsDemo);
  }).map(function (u) {
    const ref = byId[String(u.ReferredBy)];
    return {
      name: nameOf(u), role: String(u.Role || ""), at: String(u.CreatedAt || ""),
      phone: String(u.Phone || ""), referrer: nameOf(ref), code: String(ref.ReferralCode || ""),
      referrerID: String(ref.UserID), userID: String(u.UserID)
    };
  }).sort(function (a, b) { return String(b.at).localeCompare(String(a.at)); });

  const perRef = {};
  joiners.forEach(function (j) { perRef[j.referrerID] = (perRef[j.referrerID] || 0) + 1; });
  const owners = Object.keys(perRef).map(function (id) {
    const ref = byId[id], e = earn[id] || { accrued: 0, paid: 0, orders: 0 };
    return {
      referrerID: id, name: nameOf(ref), code: String(ref.ReferralCode || ""), phone: String(ref.Phone || ""),
      referred: perRef[id], accrued: round2_(e.accrued), paid: round2_(e.paid), orders: e.orders
    };
  }).sort(function (a, b) { return b.referred - a.referred; });

  const seenKey = "REF8SEEN_" + String(user.UserID);
  const seen = Number(PropertiesService.getScriptProperties().getProperty(seenKey) || 0);
  const fresh = joiners.filter(function (j) { return Date.parse(j.at) > seen; });
  const due = owners.filter(function (o) { return o.accrued > 0; });
  return {
    success: true,
    total: joiners.length,
    owners: owners,
    joiners: joiners.slice(0, 500),
    newJoiners: fresh.slice(0, 50),
    unseen: fresh.length,
    due: due,
    seenAt: seen ? new Date(seen).toISOString() : ""
  };
}

function adminReferralSeen8(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "admin");
  PropertiesService.getScriptProperties().setProperty("REF8SEEN_" + String(user.UserID), String(Date.now()));
  return { success: true };
}

/** Mark a state-derived notification read. Stored per user in script properties so it works without the history table. */
function ntReadMap_(userID){
  const raw=PropertiesService.getScriptProperties().getProperty('NTREAD_'+String(userID))||'[]';
  try{const a=JSON.parse(raw);return Array.isArray(a)?a:[]}catch(e){return []}
}
function senderNotificationStateRead(data){
  data=data||{};
  const user=sn225User_(data);
  const orderId=String(data.orderId||'').trim();
  const stateKey=String(data.stateKey||'').trim().slice(0,60);
  if(!orderId||!stateKey)throw Error('طلب غير مكتمل.');
  const k=orderId+'|'+stateKey;
  const list=ntReadMap_(user.UserID);
  if(list.indexOf(k)<0){
    list.push(k);
    PropertiesService.getScriptProperties().setProperty('NTREAD_'+String(user.UserID),JSON.stringify(list.slice(-400)));
  }
  try{
    const eventId='ST|'+String(user.UserID)+'|'+orderId+'|'+stateKey;
    const found=sn225Rows_(user).find(e=>String(e.EventID)===eventId);
    if(found&&!found.ReadAt)updateRowWhere_(SN225_TABLE_,x=>String(x.EventID)===eventId&&String(x.OwnerID)===String(user.UserID),{ReadAt:authNow_()});
  }catch(e){}
  return {success:true,eventId:k};
}

/** Read flags for state-derived notifications, so the client can derive the count from the server. */
function senderNotificationStateSeen(data){
  data=data||{};
  const user=sn225User_(data);
  const seen=ntReadMap_(user.UserID).map(function(k){return 'ST|||'+k});
  return {success:true,enabled:true,seen:seen};
}

function ogCourierAsset(name){
  if(name!=='CourierCss'&&name!=='CourierJs')throw new Error('bad asset');
  return HtmlService.createHtmlOutputFromFile(name).getContent();
}

/**
 * Item 26: courier stats for the courier ids already on the visible cards.
 * Returns {success:true, stats:[{courierId, ratingAvg|null, ratingCount, tripsDone, tripsTotal, tripsCancelled}]}
 * ratingAvg is null when the courier has no ratings, so the card can print its own wording.
 */
function merchantGetCourierStats(data){
  data = data || {};
  authRequireSession_(data.token, 'merchant');
  const ids = [];
  (data.courierIds || []).forEach(function(x){
    const s = String(x || '').trim();
    if (s && ids.indexOf(s) < 0) ids.push(s);
  });
  if (!ids.length) return { success: true, stats: [] };
  const want = {};
  ids.forEach(function(i){ want[i] = 1; });
  const acc = {};
  ids.forEach(function(i){
    acc[i] = { courierId: i, ratingAvg: null, ratingCount: 0, ratingSum: 0, tripsDone: 0, tripsTotal: 0, tripsCancelled: 0 };
  });
  readTable_('Orders').forEach(function(r){
    const c = String(r.CourierID || '');
    if (!want[c]) return;
    const a = acc[c];
    a.tripsTotal += 1;
    const st = String(r.Status || '');
    if (st === 'Delivered') a.tripsDone += 1;
    else if (st === 'Cancelled') a.tripsCancelled += 1;
  });
  readTable_('Ratings').forEach(function(r){
    const t = String(r.TargetID || '');
    if (!want[t]) return;
    const s = Number(r.Stars);
    if (!isFinite(s) || s < 1) return;
    const a = acc[t];
    a.ratingCount += 1;
    a.ratingSum += s;
  });
  const stats = ids.map(function(i){
    const a = acc[i];
    return {
      courierId: i,
      ratingAvg: a.ratingCount ? Math.round((a.ratingSum / a.ratingCount) * 100) / 100 : null,
      ratingCount: a.ratingCount,
      tripsDone: a.tripsDone,
      tripsTotal: a.tripsTotal,
      tripsCancelled: a.tripsCancelled
    };
  });
  return { success: true, stats: stats };
}

/* ---- Courier change (items 70/72/73/54/55): merchant reassigns a courier before pickup ---- */
const COURIER_CHANGE_PREFIX_ = "COURIER_CHANGE_";
function courierChangeLogKey_(orderID) {
  return COURIER_CHANGE_PREFIX_ + String(orderID);
}
function courierChangeLogRead_(orderID) {
  try {
    const v = PropertiesService.getScriptProperties().getProperty(courierChangeLogKey_(orderID));
    const arr = v ? JSON.parse(v) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}
/** The merchant never picks or swaps couriers by hand (Esraa, 2026-12-29): a courier changes only through the couriers' own switch. */
function courierChangeAllowed_(o) { return false; }
/** What the order details and the tracking page draw as "the courier changed": the last recorded change, or a finished return switch. null when nothing changed. */
function courierChangeView_(o, users) {
  try {
    const lg = courierChangeLogRead_(o.OrderID), p = returnTransferRecord_(o);
    if (!(p && p.state === "Committed")) return lg.length ? lg[lg.length - 1] : null;
    const by = users || usersById_(), a = by[String(p.sourceID)] || {}, b = by[String(p.targetID)] || {};
    return { at: p.committedAt || "", fromID: String(p.sourceID || ""), fromName: String(a.Name || p.sourceName || ""), fromPhoto: String(a.PhotoURL || ""), toID: String(p.targetID || ""), toName: String(b.Name || p.targetName || ""), toPhoto: String(b.PhotoURL || ""), reason: "" };
  } catch (e) { return null; }
}
function merchantCourierChoices(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const o = getOrder_(data.orderID);
  if (!o || String(o.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
  const currentID = String(o.CourierID || "");
  const list = readTable_(APP.SHEETS.USERS)
    .filter(u => String(u.Role) === "courier" && String(u.AccountStatus || "Active") === "Active" && String(u.UserID) !== currentID && bool_(u.IsDemo) === bool_(o.IsDemo))
    .map(u => ({
      userID: String(u.UserID),
      name: String(u.Name || ""),
      photo: String(u.PhotoURL || ""),
      phone: String(u.Phone || ""),
      available: bool_(u.Available)
    }))
    .sort((a, b) => (b.available ? 1 : 0) - (a.available ? 1 : 0));
  const history = courierChangeLogRead_(o.OrderID);
  const cur = usersById_()[currentID] || null;
  return {
    success: true,
    canChange: courierChangeAllowed_(o),
    currentID: currentID,
    currentName: cur ? String(cur.Name || "") : "",
    currentPhoto: cur ? String(cur.PhotoURL || "") : "",
    history: history.slice(-10),
    couriers: courierChangeAllowed_(o) ? list : []
  };
}
function merchantChangeCourier(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  const reason = String(data.reason || "").trim();
  return withLock_(() => {
    const o = getOrder_(data.orderID);
    if (!o || String(o.MerchantID) !== String(user.UserID)) throw new Error("الأوردر غير موجود.");
    if (!courierChangeAllowed_(o)) throw new Error("مش مسموح بتغيير المندوب بعد ما استلم الأوردر.");
    const users = usersById_();
    const target = users[String(data.courierID || "")];
    if (!target || String(target.Role) !== "courier") throw new Error("اختار مندوب صحيح.");
    if (String(target.UserID) === String(o.CourierID)) throw new Error("المندوب ده هو نفسه الحالي.");
    if (o.SettlementProofRef || o.SettlementProofFileID) throw new Error("المندوب حوّل مبلغ البضاعة مقدمًا للأوردر ده. تواصل مع الإدارة لتغييره.");
    const prev = users[String(o.CourierID || "")] || null, prevTrip = String(o.TripID || "");
    // the new courier starts from zero: his own free-order slot, no arrival time or settlement choice left from the previous one
    const free = launchInfo_(target.UserID, readTable_(APP.SHEETS.ORDERS)).availableSlots > 0;
    const now = authNow_();
    const tripID = newID_("TRP");
    requireColumns_(APP.SHEETS.TRIPS, ["TripName", "ArrivedAt", "ArrivedLat", "ArrivedLng", "LeftAt", "AdmissionJSON"].concat(DISPATCH_TRIP_COLUMNS_));
    appendStrict_(APP.SHEETS.TRIPS, {
      TripID: tripID, CourierID: String(target.UserID), Status: "Active", CreatedAt: now, AcceptedAt: now,
      CompletedAt: "", TripName: nextTripName_(), ArrivedAt: "", ArrivedLat: "", ArrivedLng: "", LeftAt: "",
      RoutePlan: "[]", RoutePlanUpdatedAt: now, AdmissionJSON: "{}"
    });
    appendStrict_(APP.SHEETS.TRIP_ORDERS, { TripID: tripID, OrderID: o.OrderID });
    updateOrder_(o.OrderID, {
      CourierID: String(target.UserID),
      Status: "Assigned",
      AssignedAt: now,
      TripID: tripID,
      PickupArrivedAt: "", PickupArrivedLat: "", PickupArrivedLng: "", PickupLeftAt: "", NavPickupAt: "", NavDoorAt: "",
      SettlementMethod: "", SettlementTiming: "", SettlementStatus: "ChoicePending",
      CommissionHeld: free ? 0 : orderPlatformFee_(o), CommissionStatus: free ? "Free" : "AwaitingHold", CommissionFree: free ? true : ""
    });
    refreshTripStatus_(prevTrip);
    const log = courierChangeLogRead_(o.OrderID);
    log.push({
      at: now,
      fromID: String(o.CourierID || ""),
      fromName: prev ? String(prev.Name || "") : "",
      fromPhoto: prev ? String(prev.PhotoURL || "") : "",
      toID: String(target.UserID),
      toName: String(target.Name || ""),
      toPhoto: String(target.PhotoURL || ""),
      reason: reason,
      by: String(user.UserID)
    });
    PropertiesService.getScriptProperties().setProperty(courierChangeLogKey_(o.OrderID), JSON.stringify(log.slice(-20)));
    try { sn225RecordCourierChanged_(String(o.OrderID), true); } catch (e) {}
    try { pushCourierChangedCustomer_(String(o.OrderID), String(target.UserID)); } catch (e) {}
    return {
      success: true,
      courierID: String(target.UserID),
      courierName: String(target.Name || ""),
      changedAt: now,
      history: log.slice(-10)
    };
  });
}

/** Customer push when the merchant swaps the courier. Personal-account owners only (merchant orders have no app account). Best-effort. */
function pushCourierChangedCustomer_(orderID, toCourierID) {
  try {
    if (typeof sendPush_ !== "function") return;
    const o = getOrder_(orderID);
    if (!o || !o.MerchantID) return;
    const owner = authFindUserByID_(String(o.MerchantID));
    if (!owner) return;
    let name = "";
    try { const c = authFindUserByID_(String(toCourierID || "")); name = c ? (String(c.Name || "").trim().split(/\s+/)[0] || "") : ""; } catch (e) {}
    sendPush_({eventId: "courier-changed-" + String(o.OrderID) + "-" + String(toCourierID || ""), userID: String(o.MerchantID), orderRef: String(o.OrderID),
               open: "order_track",
               stage: "general", occurredAt: Date.now(),
               title: "تم تغيير المندوب",
               body: name ? ("المندوب " + name + " بقى المسؤول عن أوردرك رقم " + String(o.OrderID) + ". تابع الرحلة من شاشة التتبع.")
                          : ("الأوردر رقم " + String(o.OrderID) + " اتنقل لمندوب تاني. تابع الرحلة من شاشة التتبع.")});
  } catch (e) { /* push is best-effort */ }
}

/** TEMP diagnostic (item 105): read-only snapshot of the 3 orders a demo courier could not rate. */
/** Push to the courier who was assigned directly by the merchant (no acceptance step). Best-effort, once per order+courier. */
function pushCourierNewTrip_(orderID, courierID) {
  try {
    if (typeof sendPush_ !== "function") return;
    const o = getOrder_(orderID);
    if (!o || String(o.CourierID || "") !== String(courierID || "")) return;
    sendPush_({eventId: "courier-new-trip-" + String(orderID) + "-" + String(courierID), userID: String(courierID), orderRef: String(orderID),
               open: "order_trip",
               stage: "general", occurredAt: Date.now(),
               title: "رحلة جديدة",
               body: "الأوردر " + String(orderID) + " اتحول لك. افتح «رحلاتي» واستلمه."});
  } catch (e) { /* push is best-effort */ }
}

/* ================= Courier notifications (server-side, same spreadsheet) =================
   One row per notification. EventKey is unique server-side (checked under the lock) so the same
   trip/status never produces a second row, whichever device the courier signs in from. */
const CN_SHEET = "CourierNotifications";
const CN_HEADERS = ["NotifID","EventKey","CourierID","Kind","Title","Body","OrderID","TripID","CreatedAt","ReadAt"];

function courierNotifSheet_(){
  const db = getDB_();
  let sh = db.getSheetByName(CN_SHEET);
  if (!sh) {
    sh = db.insertSheet(CN_SHEET);
    sh.getRange(1,1,1,CN_HEADERS.length).setValues([CN_HEADERS]);
    sh.setFrozenRows(1);
  } else {
    const head = sh.getRange(1,1,1,Math.max(sh.getLastColumn(),CN_HEADERS.length)).getValues()[0].map(String);
    const missing = CN_HEADERS.filter(h => head.indexOf(h) < 0);
    if (missing.length) sh.getRange(1,head.length+1,1,missing.length).setValues([missing]);
  }
  return sh;
}

function courierNotifKey_(o, status) { return "status:" + String(o.OrderID) + ":" + String(status); }

function courierNotifDesired_(trips) {
  // Only what the courier still has to act on, plus the last NOTIF_HISTORY_HOURS: rebuilding the whole
  // history as notifications flooded the bell (an old courier got ~150 unread rows on the first sync).
  const out = [];
  const cutoff = Date.now() - APP.NOTIF_HISTORY_HOURS * 3600e3;
  (trips || []).forEach(t => {
    const tid = String(t.tripID || "");
    if (!tid) return;
    const nm = String(t.tripName || tid);
    const live = String(t.status || "") === "Active";
    const created = Date.parse(String(t.createdAt || ""));
    if (!live && !(isFinite(created) && created >= cutoff)) return;
    if (live) {
      out.push({ key: "trip:" + tid, kind: "trip", title: "رحلة جديدة", body: nm + " · " + (Number(t.orderCount)||0) + " أوردر",
                 orderID: String(((t.orders||[])[0]||{}).OrderID || ""), tripID: tid, at: String(t.createdAt || "") });
    }
    (t.orders || []).forEach(o => {
      const st = String(o.Status || "");
      if (!st || st === "New") return;
      const at = String(o.PickedUpAt || o.DeliveredAt || o.AssignedAt || "");
      out.push({ key: courierNotifKey_(o, st), kind: "status", title: "تحديث حالة", body: courierNotifTitle_(st) + " · أوردر " + String(o.OrderID) + " · " + String(t.tripName || tid),
                 orderID: String(o.OrderID), tripID: tid, at: at });
    });
  });
  return out;
}

/**
 * One-time repair for rows written before the title/body split: the specific status text used to sit in
 * Title. Move it into the body and leave Title as the generic "تحديث حالة". Idempotent.
 */
function courierNotifRepairTitles_() {
  const sh = courierNotifSheet_();
  const last = sh.getLastRow();
  if (last < 2) return 0;
  const head = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
  const cKind = head.indexOf("Kind")+1, cTitle = head.indexOf("Title")+1,
        cBody = head.indexOf("Body")+1, cKey = head.indexOf("EventKey")+1;
  if (cKind < 1 || cTitle < 1 || cBody < 1 || cKey < 1) return 0;
  const vals = sh.getRange(2,1,last-1,head.length).getValues();
  const titles = vals.map(r => [r[cTitle-1]]);
  const bodies = vals.map(r => [r[cBody-1]]);
  let n = 0;
  vals.forEach((row, i) => {
    if (String(row[cKind-1]) !== "status") return;
    const parts = String(row[cKey-1] || "").split(":");
    const stTxt = parts.length >= 3 && parts[2] ? courierNotifTitle_(parts[2]) : "";
    const body = String(row[cBody-1] || "");
    if (String(row[cTitle-1] || "") !== "تحديث حالة") { titles[i][0] = "تحديث حالة"; n++; }
    if (stTxt && body.indexOf(stTxt) !== 0) { bodies[i][0] = body ? stTxt + " · " + body : stTxt; n++; }
  });
  if (n) {
    sh.getRange(2, cTitle, titles.length, 1).setValues(titles);
    sh.getRange(2, cBody, bodies.length, 1).setValues(bodies);
  }
  return n;
}

function courierNotifTitle_(st) {
  return ({Assigned:"المندوب اتسند للأوردر", PickedUp:"تم استلام الأوردر", Delivered:"تم تسليم الأوردر",
           Cancelled:"الأوردر اتلغى", Returned:"الأوردر رجع للتاجر"})[st] || "تحديث في الأوردر";
}

/** Idempotent: creates any missing notification rows for this courier, then returns his latest list. */
function courierNotifSync_(user, trips) {
  const cid = String((user||{}).UserID || "");
  if (!cid) return {items:[], unread:0};
  const desired = courierNotifDesired_(trips);
  courierNotifSheet_();
  let existing = readTable_(CN_SHEET);
  if (existing.some(r => String(r.Kind) === "status" && (String(r.Title) !== "تحديث حالة" ||
      (String(r.EventKey||"").split(":").length >= 3 && String(r.Body||"").indexOf(courierNotifTitle_(String(r.EventKey||"").split(":")[2])) !== 0)))) {
    try { withLock_(() => courierNotifRepairTitles_()); } catch (e) {}
    existing = readTable_(CN_SHEET);
  }
  const mine = existing.filter(r => String(r.CourierID) === cid);
  const have = {};
  existing.forEach(r => { have[String(r.EventKey)] = 1; });
  const missing = desired.filter(d => d.key && !have[d.key]).slice(0, APP.NOTIF_MAX_PER_SYNC);
  const added = [];
  if (missing.length) {
    withLock_(() => {
      // The read scope this call runs inside cached the sheet before we appended, so a plain readTable_ here
      // would miss a row another device just wrote (duplicate notifications). Read the sheet for real.
      const savedScope = ogReadScope211_;
      let again;
      try { ogReadScope211_ = null; again = readTable_(CN_SHEET); } finally { ogReadScope211_ = savedScope; }
      const keys = {};
      again.forEach(r => { keys[String(r.EventKey)] = 1; });
      missing.forEach(d => {
        if (keys[d.key]) return;
        keys[d.key] = 1;
        const row = { NotifID: newID_("NTF"), EventKey: d.key, CourierID: cid, Kind: d.kind,
          Title: d.title, Body: d.body, OrderID: d.orderID, TripID: d.tripID,
          CreatedAt: d.at || authNow_(), ReadAt: "" };
        appendStrict_(CN_SHEET, row);
        added.push(row);
      });
    });
  }
  // Existing rows plus the ones this call just wrote, so a new notification shows up in this response
  // instead of one 45-second poll later.
  const mineAll = mine.concat(added)
    .sort((a,b) => String(b.CreatedAt).localeCompare(String(a.CreatedAt)));
  const rows = mineAll.slice(0, 50);
  return {
    items: rows.map(r => ({ notifID: String(r.NotifID), kind: String(r.Kind), title: String(r.Title), body: String(r.Body),
      orderID: String(r.OrderID), tripID: String(r.TripID), createdAt: String(r.CreatedAt), read: !!String(r.ReadAt||"") })),
    unread: mineAll.filter(r => !String(r.ReadAt || "")).length,
    total: mineAll.length,
    hasMore: mineAll.length > rows.length
  };
}

/** Marks notifications read on the server. Writes ReadAt once; failures never block the UI. */
function courierNotifMarkRead(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "courier");
  const ids = (Array.isArray(data.notifIDs) ? data.notifIDs : []).map(String).filter(Boolean);
  const all = data.all === true;
  if (!ids.length && !all) return { success: true, updated: 0 };
  return withLock_(() => {
    const sh = courierNotifSheet_();
    const head = sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0].map(String);
    const cNotif = head.indexOf("NotifID")+1, cCour = head.indexOf("CourierID")+1, cRead = head.indexOf("ReadAt")+1;
    const last = sh.getLastRow();
    if (last < 2) return { success: true, updated: 0 };
    const vals = sh.getRange(2,1,last-1,head.length).getValues();
    const now = authNow_();
    let updated = 0;
    vals.forEach((row, i) => {
      if (String(row[cCour-1]) !== String(user.UserID)) return;
      if (String(row[cRead-1] || "")) return;
      if (!all && ids.indexOf(String(row[cNotif-1])) < 0) return;
      sh.getRange(i+2, cRead).setValue(now);
      updated++;
    });
    return { success: true, updated: updated };
  });
}

// ===================== NOTIFICATIONS 234 =====================
// SN234_BLOCK. Reuses the SenderNotifications table and its 9 columns; no new columns.
// Stages added: wallet_moved, rating_received, admin_broadcast.
// For admin_broadcast the message text travels in OrderRef (that column mirrors OrderID for
// order events, so it is free for broadcasts) and OrderID stays empty.
function sn234Row_(ownerID, stage, orderID, at, seed, text){
  var owner=String(ownerID||''); if(!owner) return null;
  var ts=String(at||authNow_()), oid=String(orderID||''), msg=String(text||'');
  return {EventID:'evt-'+sn225Digest_([owner,oid,stage,ts,String(seed||''),msg.slice(0,24)]),
    OwnerID:owner, OrderID:oid, OrderRef:oid||msg.slice(0,900), Stage:stage, OccurredAt:ts,
    ReadAt:'', SoundGroupID:'group-'+sn225Digest_([owner,stage,ts]), SchemaVersion:2};
}
function sn234Push_(ownerID, stage, orderID, at, seed, text){
  var row=sn234Row_(ownerID,stage,orderID,at,seed,text);
  if(!row) return '';
  var role='';
  try{var u=authFindUserByID_(ownerID);role=String((u&&u.Role)||'');}catch(e){}
  if(role==='courier'){
    const cid=sn234CourierPush_(String(ownerID), stage, String(orderID||''), String(at||authNow_()), String(text||''), row.EventID);
    sn234PhonePush_(ownerID, stage, text, row.EventID);
    return cid;
  }
  appendStrict_(SN225_TABLE_, row);
  sn234PhonePush_(ownerID, stage, text, row.EventID);
  return row.EventID;
}
// Phone notification + beep for the three non-order stages (wallet / rating / admin broadcast), for every role.
// Best-effort: a push failure never blocks the in-app notification.
function sn234PhonePush_(ownerID, stage, text, eventID){
  try{
    if(typeof sendPush_!=='function') return;
    var T={wallet_moved:['حركة في المحفظة','رصيدك أو مستحقاتك اتغيرت. افتح المحفظة تشوف التفاصيل.'],
      rating_received:['تقييم جديد','حد قيّمك. افتح تقييماتك تشوف التقييم.'],
      admin_broadcast:['إعلان من الإدارة',String(text||'')]}[String(stage)];
    if(!T) return;
    var body=T[1]; if(String(stage)==='wallet_moved'&&text) body=T[1]+' ('+String(text)+')';
    if(!body) return;
    sendPush_({eventId:'sn234-'+String(eventID), userID:String(ownerID), orderRef:'', stage:'general', sound:String(stage)==='wallet_moved'?'cash':'', occurredAt:Date.now(), title:T[0], body:body});
  }catch(e){ /* push is best-effort */ }
}
// Courier rows live in the courier's own notification table (CourierNotifications), which is what
// courierGetTrips already returns. One source of truth per role, no duplicate tables.
function sn234CourierPush_(courierID, stage, orderID, at, text, eventID){
  var T={
    wallet_moved:['حركة في المحفظة','رصيدك أو مستحقاتك اتغيرت. افتح المحفظة تشوف التفاصيل.'],
    rating_received:['تقييم جديد','حد قيّمك. افتح تقييماتك تشوف التقييم.'],
    admin_broadcast:['إعلان من الإدارة','']
  }[String(stage)] || ['تحديث',''];
  if(String(stage)==='doc_review'){ var dp=String(text||'').split('\n'); T=[dp[0],dp.slice(1).join(' ')]; }
  var body=String(stage)==='admin_broadcast' ? String(text||'') : T[1];
  if(String(stage)==='wallet_moved' && text) body=T[1]+' ('+String(text)+')';
  var key='n234:'+String(stage)+':'+String(eventID);
  courierNotifSheet_();
  var exists=readTable_(CN_SHEET).some(function(r){return String(r.EventKey)===key});
  if(exists) return eventID;
  appendStrict_(CN_SHEET, {NotifID:newID_('CN'), EventKey:key, CourierID:String(courierID), Kind:String(stage),
    Title:T[0], Body:body, OrderID:String(orderID||''), TripID:'', CreatedAt:String(at||authNow_()), ReadAt:''});
  return eventID;
}
// Wallet: only the four cases the owner approved. Internal moves and zero amounts never notify.
// Two movements on the same account inside two minutes collapse into the first one.
function sn234Wallet_(userID, kind, amount){
  var amt=round2_(amount); if(!(amt>0)) return;
  var tag={TOPUP:'topup', FINE:'deduct', CHARGE:'deduct', DEDUCT:'deduct', RETURNFEE:'deduct', RELEASE:'settle'}[String(kind)];
  if(!tag) return;
  var u=authFindUserByID_(userID); if(!u) return;
  var role=String(u.Role||'');
  if(role!=='merchant'&&role!=='courier'&&role!=='personal') return;
  if(tag==='topup'&&role==='personal') return;
  var since=new Date(Date.now()-120000).toISOString();
  var dup=readTable_(SN225_TABLE_).some(function(r){
    return String(r.OwnerID)===String(userID) && String(r.Stage)==='wallet_moved' && String(r.OccurredAt)>=since;
  });
  if(dup) return;
  sn234Push_(userID,'wallet_moved','',authNow_(),'wallet|'+tag,'EGP '+amt);
}
// Rating: any RATINGS append notifies the rated party, whichever branch wrote it.
var ogAppendStrict234_=appendStrict_;
appendStrict_=function(sheet,row){
  var out=ogAppendStrict234_(sheet,row);
  try{
    if(String(sheet)===String(APP.SHEETS.RATINGS)&&row&&row.TargetID){
      sn234Push_(String(row.TargetID),'rating_received',String(row.OrderID||''),String(row.CreatedAt||authNow_()),'rate|'+String(row.RatingID||''),'');
    }
  }catch(e){}
  return out;
};
// Admin broadcast: one row per recipient, capped at 500, all-or-nothing.
function sn234BroadcastCore_(text, role){
  var msg=String(text||'').trim(), r=String(role||'').trim();
  if(!msg) throw new Error('نص الإعلان فاضي.');
  if(['merchant','courier','personal'].indexOf(r)<0) throw new Error('الدور المستهدف غير معروف.');
  var users=readTable_(APP.SHEETS.USERS).filter(function(u){
    return String(u.Role)===r && String(u.Status)==='Active' && String(u.UserID||'');
  });
  if(users.length>500) throw new Error('عدد المستلمين '+users.length+' أكبر من السقف 500 — الإرسال اتلغى بالكامل.');
  var at=authNow_(), n=0;
  users.forEach(function(u){ sn234Push_(String(u.UserID),'admin_broadcast','',at,'bc|'+r,msg); n++; });
  return {success:true, sent:n, role:r};
}
// Public entry: admin session only.
function adminBroadcast234(data){
  data=data||{};
  var s=authRequireSession_(data.token,'admin');
  if(!s||!s.UserID) throw new Error('الجلسة غير صالحة.');
  if(String(s.Role)!=='admin') throw new Error('الإعلان متاح للإدارة فقط.');
  return sn234BroadcastCore_(data.text, data.role);
}
// Owner-only manual path from the Apps Script editor.
function adminBroadcastManual234(text, role){ adminGuard_(); return sn234BroadcastCore_(text, role); }

/* ===== OG_LIVE_234: one cheap delta call behind the live screens. Never returns a dashboard. ===== */
var OG_LIVE_234 = {SENDER_SHEET: 'SenderNotifications', CACHE_SECONDS: 12, MAX_ITEMS: 60};
function ogLiveSince234_(v) {
  if (!v) return 0;
  var n = Number(v);
  if (isFinite(n) && n > 0) return n;
  var t = Date.parse(String(v));
  return isFinite(t) ? t : 0;
}
function ogLiveSheet234_(name) {
  try { return readTable_(name); } catch (e) { return []; }
}
/* One snapshot per role, shared by every user of that role, rebuilt at most every CACHE_SECONDS. */
function ogLiveSnap234_(role) {
  var cache = CacheService.getScriptCache(), key = 'LV3_' + String(role || '');
  var raw = null;
  try { raw = cache.get(key); } catch (e) {}
  if (raw) { try { var o = JSON.parse(raw); if (o && o.at) return o; } catch (e) {} }
  var at = Date.now(), map = {}, offers = {n: 0, last: ''};
  ogLiveSheet234_(APP.SHEETS.ORDERS).forEach(function (o) {
    var id = String(o.OrderID || '');
    if (!id) return;
    var st = String(o.Status || '');
    map[id] = [st, [o.UpdatedAt, o.NavPickupAt, o.NavDoorAt, o.PickupArrivedAt, o.DoorArrivedAt, o.SettlementSubmittedAt, o.ReturnedAt, o.ReturnHandedOverAt, o.DisputeOpenedAt, o.CancelledAt, o.ReturnConfirmedAt, o.SettlementConfirmedAt, o.DeliveredAt, o.PickedUpAt, o.AssignedAt, o.CreatedAt].map(function (x) { return String(x || ''); }).sort().pop(), String(o.MerchantID || ''), String(o.CourierID || '')];
    if (st === 'New' && !String(o.CourierID || '')) { offers.n++; if (id > offers.last) offers.last = id; }
  });
  var chat = {};
  ogLiveSheet234_(CHAT_SHEET_).forEach(function (m) {
    var k = String(m.OrderID || '');
    if (!k) return;
    var ts = String(m.CreatedAt || ''), cur = chat[k];
    if (!cur || ts >= cur[0]) chat[k] = [ts, chatPreview_(m.Body).slice(0, 80), String(m.SenderID || ''), String(m.SenderRole || '')];
  });
  var unread = {};
  ogLiveSheet234_(OG_LIVE_234.SENDER_SHEET).forEach(function (r) {
    if (r.ReadAt) return;
    var k = String(r.OwnerID || '');
    if (k) unread[k] = (unread[k] || 0) + 1;
  });
  ogLiveSheet234_(CN_SHEET).forEach(function (r) {
    if (r.ReadAt) return;
    var k = String(r.CourierID || '');
    if (k) unread[k] = (unread[k] || 0) + 1;
  });
  var snap = {at: at, o: map, c: chat, u: unread, f: offers};
  try { var s = JSON.stringify(snap); if (s.length < 95000) cache.put(key, s, OG_LIVE_234.CACHE_SECONDS); } catch (e) {}
  return snap;
}
function ogLiveDelta_(data) {
  data = data || {};
  try {
    var user = authRequireSession_(data.token);
    var role = String(user.Role || ''), uid = String(user.UserID || '');
    ogSeen_(uid);
    var since = ogLiveSince234_(data.since);
    var snap = ogLiveSnap234_(role);
    var out = {ok: 1, now: new Date().toISOString(), since: new Date(snap.at).toISOString(),
      unread: Number((snap.u && snap.u[uid]) || 0), chats: [], orders: [], offers: null, loc: null};
    var ids = Object.keys(snap.o || {});
    for (var i = 0; i < ids.length && out.orders.length < OG_LIVE_234.MAX_ITEMS; i++) {
      var id = ids[i], v = snap.o[id];
      var mine = role === 'courier' ? String(v[3]) === uid : String(v[2]) === uid;
      if (!mine) continue;
      var t = Date.parse(String(v[1])) || 0;
      if (t > since) out.orders.push({id: id, status: v[0], stage: v[0], updatedAt: v[1]});
      var c = snap.c && snap.c[id];
      if (c) {
        var ct = Date.parse(String(c[0])) || 0;
        if (ct > since && out.chats.length < OG_LIVE_234.MAX_ITEMS)
          out.chats.push({id: id, at: c[0], text: c[1], from: String(c[2]) === uid ? 'me' : 'peer', role: c[3], to: /:OWNER$/.test(String(c[2])) ? 'owner' : ''});
      }
    }
    if (role === 'courier') {
      out.offers = snap.f || {n: 0, last: ''};
      try {
        var rawLoc = CacheService.getScriptCache().get('CL_' + uid);
        if (rawLoc) { var q = JSON.parse(rawLoc); if (q && q.lat) out.loc = {lat: Number(q.lat), lng: Number(q.lng), at: String(q.at || '')}; }
      } catch (e) {}
    }
    return out;
  } catch (e) { return {ok: 0, error: String((e && e.message) || e)}; }
}


// ===== Chat attachments 2026-12: a photo or the current location, sent from the clip button in every chat =====
// A photo is saved in a private Drive folder and the message body is "[[img:FILEID]]"; a location is "[[loc:LAT,LNG]]".
// chatPreview_ turns them into readable text for push, previews and the public tracking page.
const CHAT_PHOTO_MAX_ = 300 * 1024;
function chatPreview_(body, link) {
  const t = String(body || "").trim();
  if (/^\[\[img:[\w-]+\]\]$/.test(t)) return "📷 صورة";
  const m = t.match(/^\[\[loc:(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)\]\]$/);
  if (m) return link ? "📍 الموقع: https://maps.google.com/?q=" + m[1] + "," + m[2] : "📍 موقع";
  return t;
}
function chatUploadPhoto(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const order = getOrder_(data.orderID);
  chatSide_(user, order);
  if (!order.CourierID) throw new Error("المحادثة بتفتح لما مندوب يقبل الأوردر.");
  if (!chatIsOpen_(order)) throw new Error("المحادثة اتقفلت بعد انتهاء الأوردر. تقدر تقراها بس.");
  const m = String(data.photo || "").match(/^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/);
  if (!m) throw new Error("صيغة الصورة غير مدعومة.");
  const bytes = Utilities.base64Decode(m[1]);
  if (bytes.length < 200 || bytes.length > CHAT_PHOTO_MAX_) throw new Error("حجم الصورة كبير.");
  const folder = privateFolder_("CHAT_PHOTOS_FOLDER_ID", "ORDERGY - Chat Photos");
  const file = folder.createFile(Utilities.newBlob(bytes, "image/jpeg", "chat_" + String(order.OrderID) + "_" + String(user.UserID) + "_" + Date.now() + ".jpg"));
  file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  try { CacheService.getScriptCache().put("ogcp:" + file.getId(), String(data.photo), 21600); } catch (e) {}
  return {success: true, id: file.getId()};
}
function chatPhoto(data) {
  data = data || {};
  const user = authRequireSession_(data.token);
  const order = getOrder_(data.orderID);
  chatSide_(user, order);
  const id = String(data.id || "");
  if (!/^[\w-]{10,}$/.test(id)) throw new Error("صورة غير موجودة.");
  const c = CacheService.getScriptCache(), hit = c.get("ogcp:" + id);
  if (hit) return {success: true, photo: hit};
  const file = DriveApp.getFileById(id);
  if (String(file.getName()).indexOf("chat_" + String(order.OrderID) + "_") !== 0) throw new Error("صورة غير موجودة.");
  const out = "data:image/jpeg;base64," + Utilities.base64Encode(file.getBlob().getBytes());
  try { if (out.length < 100000) c.put("ogcp:" + id, out, 21600); } catch (e) {}
  return {success: true, photo: out};
}

// ===== Contests 2026-12: faster board and past winners =====
// The ranking of real (non-demo) merchants is shared by everyone and kept in the cache (board 2 minutes, past winners
// 30 minutes), so opening the contests page or switching weekly / monthly no longer reads the whole Orders sheet each time.
// A demo account still goes through the old live path (merchantContestBoardRaw_ / merchantContestPastRaw_) so it sees itself.
function merchantContestBoard(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  if (bool_(user.IsDemo)) return merchantContestBoardRaw_(data);
  const kind = String(data.period) === "monthly" ? "monthly" : "weekly";
  const cfg = contestCfg_(kind);
  const rg = contestRange_(kind, new Date().toISOString());
  const myId = String(user.UserID);
  const ck = "ogCtB:" + kind + ":" + rg.start + ":" + rg.end;
  let rows = og58Get_(ck);
  if (!Array.isArray(rows)) {
    const users = usersById_();
    rows = contestRank_(contestCounts_(readTable_(APP.SHEETS.ORDERS), users, rg.start, rg.end, ""), users);
    og58Put_(ck, rows, 600);
  }
  const mine = rows.find(r => r.id === myId);
  const me = mine ? {rank: mine.rank, name: mine.name, delivered: mine.delivered}
    : {rank: rows.length + 1, name: String(user.StoreName || user.Name || "متجر"), delivered: 0};
  const endsAt = Utilities.parseDate(rg.end + " 23:59:59", APP.TIMEZONE, "yyyy-MM-dd HH:mm:ss").getTime();
  return {
    success: true, kind: kind, goal: cfg.goal, prize: cfg.prize, start: rg.start, end: rg.end,
    weekStart: rg.start, weekEnd: rg.end, endsAt: endsAt, nowMs: Date.now(),
    board: rows.slice(0, 10).map(r => ({rank: r.rank, name: r.name, delivered: r.delivered, isMe: r.id === myId})),
    me: me
  };
}
function merchantContestPast(data) {
  data = data || {};
  const user = authRequireSession_(data.token, "merchant");
  if (bool_(user.IsDemo)) return merchantContestPastRaw_(data);
  const myId = String(user.UserID);
  const now = new Date(), day = 86400000;
  const cur = contestRange_("weekly", now.toISOString());
  const ck = "ogCtP:" + cur.start + ":" + cairoDay_(now.toISOString()).slice(0, 7);
  let list = og58Get_(ck);
  if (!Array.isArray(list)) {
    const orders = readTable_(APP.SHEETS.ORDERS), users = usersById_();
    list = [];
    const addOne = (kind, rg) => {
      const cfg = contestCfg_(kind);
      const rows = contestRank_(contestCounts_(orders, users, rg.start, rg.end, ""), users);
      list.push({kind: kind, start: rg.start, end: rg.end, goal: cfg.goal, prize: cfg.prize,
        winners: rows.filter(r => r.delivered >= cfg.goal).map(r => ({id: r.id, name: r.name, delivered: r.delivered}))});
    };
    const curStart = Date.UTC.apply(null, cur.start.split("-").map((n, i) => i === 1 ? Number(n) - 1 : Number(n)));
    for (let i = 1; i <= 6; i++) {
      const s = curStart - i * 7 * day;
      addOne("weekly", {start: Utilities.formatDate(new Date(s), "UTC", "yyyy-MM-dd"), end: Utilities.formatDate(new Date(s + 5 * day), "UTC", "yyyy-MM-dd")});
    }
    const cp = cairoDay_(now.toISOString()).split("-").map(Number);
    for (let i = 1; i <= 3; i++) {
      const s = Date.UTC(cp[0], cp[1] - 1 - i, 1), e = Date.UTC(cp[0], cp[1] - i, 0);
      addOne("monthly", {start: Utilities.formatDate(new Date(s), "UTC", "yyyy-MM-dd"), end: Utilities.formatDate(new Date(e), "UTC", "yyyy-MM-dd")});
    }
    list.sort((a, b) => a.end < b.end ? 1 : -1);
    og58Put_(ck, list, 1800);
  }
  return {success: true, list: list.map(p => ({kind: p.kind, start: p.start, end: p.end, goal: p.goal, prize: p.prize,
    winners: p.winners.map(w => ({name: w.name, delivered: w.delivered, isMe: w.id === myId}))}))};
}

/* Customer rating from the public tracking page: one rating per delivered order, for the courier, no login (the long tracking token is the key). */
function ogCustRated26_(orderID) {
  try { return readTable_(APP.SHEETS.RATINGS).some(r => String(r.OrderID) === String(orderID) && String(r.RaterRole) === "customer"); } catch (e) { return false; }
}
function publicTrackRate(data) {
  data = data || {};
  const token = String(data.token || "").trim();
  if (!/^[0-9a-f]{64}$/.test(token)) throw new Error("رابط التتبع غير صحيح.");
  const stars = Math.round(Number(data.stars));
  if (!(stars >= 1 && stars <= 5)) throw new Error("اختار من 1 لـ 5 نجوم.");
  const comment = String(data.comment || "").trim().slice(0, 300);
  return withLock_(() => {
    const order = publicTrackFindOrder_(token);
    if (String(order.Status) !== "Delivered") throw new Error("التقييم بيتفتح بعد التسليم.");
    const target = String(order.CourierID || "");
    if (!target) throw new Error("مفيش مندوب للأوردر ده.");
    if (ogCustRated26_(order.OrderID)) return {success: true, alreadyRecorded: true};
    requireColumns_(APP.SHEETS.RATINGS, ["Comment"]);
    appendStrict_(APP.SHEETS.RATINGS, {
      RatingID: newID_("RAT"), OrderID: order.OrderID, RaterID: "CUST:" + order.OrderID,
      RaterRole: "customer", TargetID: target, Stars: stars, Comment: comment, CreatedAt: authNow_()
    });
    return {success: true};
  });
}
