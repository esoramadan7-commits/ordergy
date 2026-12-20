# نتيجة الاختبارات

الوقت: 2026-12-20T18:35:46.341Z · المدة: 16 ث · ناجح 2/3

## ✅ home: no active trip -> tile opens live tab with "not in a trip" + available-trips button
- ✅ tile still says رحلتك الجارية
- ✅ empty live page + button (مفيش رحلات جارية معاكأول ما تقبل رحلة هتظهر هنا.شوف الرحلات )
- ✅ button goes to available trips
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ❌ tabs: earnings / rank / account / trips render without errors
- ✅ tab earnings has content (255 chars)
- ✅ tab rank has content (252 chars)
- ✅ tab account has content (459 chars)
- ✅ tab trips has content (203 chars)
- ✅ tab home has content (249 chars)
- ❌ no JS errors across tabs
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ trips live tab: the route page is docked inside it (same page as the design), and closes when leaving the live tab
- ✅ route page docked under the section tabs: {"shown":true,"dk":true,"below":true,"h":660}
- ✅ route page closes when leaving the live tab: none
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

