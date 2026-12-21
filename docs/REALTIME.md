# التحديث اللحظي (Firebase Realtime Database)

الكود جاهز ومتوصّل. بيشتغل أول ما تضبطي الإعدادات دي، وقبلها الصفحات بتكمّل بالفحص الدوري (كل 4 ثواني للمندوب و6 للتاجر) من غير أي عطل.

## اللي محتاج تعمليه مرة واحدة
1. **Firebase Console** ← مشروع ORDERGY ← **Build > Realtime Database > Create database** (اختاري أقرب منطقة). انسخي رابط القاعدة (بيبدأ بـ `https://` وبينتهي بـ `firebasedatabase.app`).
2. تبويب **Rules** وحطي القواعد دي واضغطي Publish:
```
{ "rules": { ".read": false, ".write": false, "sig": { "$k": { ".read": true, ".write": false } } } }
```
القواعد دي بتسمح بقراءة عقدة واحدة معروف اسمها بس. مفيش بيانات أوردرات بتتخزن في Firebase، بس توقيت آخر تغيير.
3. **Project settings > General > Your apps > Web app**: انسخي كائن الإعدادات (`firebaseConfig`).
4. **Apps Script > Project Settings > Script properties** ضيفي:
   - `RTDB_URL` = رابط القاعدة من الخطوة 1
   - `RT_WEB_CONFIG` = كائن `firebaseConfig` بصيغة JSON، مثلًا `{"apiKey":"...","authDomain":"...","databaseURL":"https://...","projectId":"..."}`
5. تأكيد الكتابة من السيرفر: شغّلي الدالة `rtTest` من محرر Apps Script (لازم تكتب وتقرأ بنجاح). الحساب اللي ناشر التطبيق لازم يكون Owner أو Editor على مشروع Firebase.

## ازاي بيشتغل
- كل كتابة أوردر أو رسالة شات بتتسجل في طابور، وبعد فك القفل `ogAfterWrite_` (Realtime.js) بيبعت إشارة واحدة لكل المعنيين: التاجر، المندوب الحالي والسابق، ومندوب المرتجع. `sig/offers` بيتغير بس لما أوردر يدخل أو يخرج من المتاح أو يتعرض مرتجع للنقل.
- العقدة `{ts, s}`: `s=1` لصاحب التغيير نفسه، علشان صفحته ما تنبّهوش على حاجة هو عملها.
- المندوب: الإشارة بتشغّل `courierPollEvents("me"|"offers")` فورًا (صوت + جرس + تحديث) عن طريق `ogPollNow_` في `050-notif-ogLivePush.html`، حتى لو الصفحة خاملة. الطلبات دي بتتخطى كاش الواجهة (`ogFresh`).
- لو اتصال Firebase وقع: الفحص الدوري بيرجع لـ4 ثواني للمندوب و6 للتاجر، ولو شغال 20 و30 ثانية كاحتياطي.
- ليه مش pulse كل 2-3 ثواني: نداء السيرفر الواحد اتقاس بحوالي 2 ثانية (2026-12-21)، فكل مندوب كان هيشغل تنفيذ طول الوقت.
- الدفع (FCM) بيشتغل بس لو `PUSH_ENABLED=true` في Script Properties.
- الاختبار: `node tools/test/live-signals.js` (منطق السيرفر) و`tools/test/run.sh --only "live events"` (الواجهة).
