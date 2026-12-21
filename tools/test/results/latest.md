# نتيجة الاختبارات

الوقت: 2026-12-21T21:58:17.880Z · المدة: 31 ث · ناجح 8/8

## ✅ home: first "من أجلك" tile is current trip and opens the route screen
- ✅ first tile = رحلتك الجارية (cur|رحلتك الجارية)
- ✅ route screen opened
- ✅ opens the docked new trip page (tab 2, inside الجارية)
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogSiteData, ogRtAuth

## ✅ home: no active trip -> tile opens live tab with "not in a trip" + available-trips button
- ✅ tile still says رحلتك الجارية
- ✅ empty live page + button (مفيش رحلات جارية معاكأول ما تقبل رحلة هتظهر هنا.شوف الرحلات )
- ✅ button goes to available trips
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogSiteData, ogRtAuth

## ✅ home: "أوردرات في طريقك" shows add-on offers under the current trip
- ✅ section exists on home ("أوردرات في طريقك")
- ✅ offer card shows route + add wording: أوردرات في طريقكعدد الأوردرات: 1كود الرحلة: #TRP-28645B55إجمالي الشحن100 جإضافة اختيارية لرحلتك، مش هتدخل غير بموافقتك.موقعك الحاليالاستلام · مدينة نصرالتسليم · مصر الجديدةالوقت التقريبي للرحلة · غير متاح1 استلام · 1 تسليماقبل الإضافة
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogSiteData, ogRtAuth

## ✅ assistant chat: quick-services strip and input stay pinned while messages scroll
- ✅ strip + input stay inside the viewport after scrolling: {"qBottom":809,"iBottom":844,"h":844,"qTop":774}

## ✅ trip: route screen opens, shows destination card and primary button
- ✅ destination card
- ✅ primary button
- ✅ tabs (3)
- ✅ no JS errors
- ✅ courierTripRoute called <= 2
- دوال سيرفر بدون بيانات تجريبية: courierAreaName

## ✅ trip: navigation button is tied to the order; arrive calls the server
- ✅ a visible primary button exists
- ✅ visible "start navigation" button carries the order id (ogRtNav('ORD-8B8CF5CB','https://www.goog)
- ✅ after navigating, the primary becomes an action button: "وصلت"
- ✅ status server call made after arriving
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogSiteData, courierMarkArrived

## ✅ tabs: earnings / rank / account / trips render without errors
- ✅ tab earnings has content (252 chars)
- ✅ tab rank has content (245 chars)
- ✅ tab account has content (257 chars)
- ✅ tab trips has content (47 chars)
- ✅ tab home has content (248 chars)
- ✅ no JS errors across tabs
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogSiteData, ogRtAuth

## ✅ trips live tab: the route page is docked inside it (same page as the design), and closes when leaving the live tab
- ✅ route page docked under the section tabs: {"shown":true,"dk":true,"below":true,"h":666}
- ✅ route page closes when leaving the live tab: none
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogSiteData, ogRtAuth

