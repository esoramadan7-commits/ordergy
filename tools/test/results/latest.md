# نتيجة الاختبارات

الوقت: 2026-12-21T22:50:41.419Z · المدة: 17 ث · ناجح 4/4

## ✅ home: first "من أجلك" tile is current trip and opens the route screen
- ✅ first tile = رحلتك الجارية (cur|رحلتك الجارية)
- ✅ route screen opened
- ✅ opens the docked new trip page (tab 2, inside الجارية)
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogSiteData, ogRtAuth

## ✅ trip: route screen opens, shows destination card and primary button
- ✅ destination card
- ✅ primary button
- ✅ tabs (3)
- ✅ no JS errors
- ✅ courierTripRoute called <= 2
- دوال سيرفر بدون بيانات تجريبية: courierAreaName

## ✅ trips live tab: the route page is docked inside it (same page as the design), and closes when leaving the live tab
- ✅ route page docked under the section tabs: {"shown":true,"dk":true,"below":true,"h":666}
- ✅ route page closes when leaving the live tab: none
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogSiteData, ogRtAuth

## ✅ route page: three tabs (next stop / full route / summary), copy button, summary rows, tab 1 hidden
- ✅ three tabs in order, old tab deleted: {"tabs":["الوجهة التالية","مسار الرحلة بالكامل","ملخص الرحلة"],"t1":false,"rows":3,"back":false,"prog":true,"cp":true}
- ✅ summary shows stops with progress card and no back button, copy button present: {"tabs":["الوجهة التالية","مسار الرحلة بالكامل","ملخص الرحلة"],"t1":false,"rows":3,"back":false,"prog":true,"cp":true}
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogSiteData

