# نتيجة الاختبارات

الوقت: 2026-12-20T16:07:26.617Z · المدة: 57 ث · ناجح 13/13

## ✅ home: boots with no JS errors and renders new sections
- ✅ no uncaught JS errors []
- ✅ earnings card #ogEarn26
- ✅ carousel slides >= 2 (4)
- ✅ strips (goal/docs)
- ✅ old big current-trip card removed (tile + أوردرات في طريقك replace it)
- ✅ skeleton removed

## ✅ home: old 3 stat tiles are hidden
- ✅ #ogHm4stats display=none
- دوال سيرفر بدون بيانات تجريبية: courierAreaName

## ✅ home: no flicker (sections never appear then vanish) + request counts
- ✅ no section vanished after showing []
- ✅ courierOpenData called once (1)
- ✅ no duplicate trips fetch; offers refetch only once, driven by ogLiveDelta (0/1)
- ✅ total server calls in first 9s <= 32 (27)
- info: `{"calls_first_9s":27,"by_name":{"authLogin":1,"ogSplitParts2":1,"getGroupLinks":1,"getSupportWa":1,"courierRechargeInfo":1,"courierLaunchOffer":1,"courierOpenData":1,"courierAreaName":7,"profileGetPhoto":1,"ogLiveDelta":4,"courierGetAvailableOrders":1,"callIncoming":1,"courierHeavyList":1,"ogRtAuth":2,"chatSummary":1,"courierGetEarnings":1,"courierLeaderboard":1}}`
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ home: re-render never blinks the home (sections stay, no hold class)
- ✅ hold class never re-applied after home was ready (0)
- ✅ no frame without earn/strips/carousel across 3 re-renders (0 frames)
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ home: "15 orders" slide count follows dailyTarget; tapping it highlights the goal card; launch slide not clickable
- ✅ slide shows dailyTarget (12) not hardcoded 15
- ✅ tap on the 15-orders slide flashes goal card (black frame + yellow glow): true|solid rgb(17, 17, 17)|drop-shadow(rgba(245, 185, 46, 0.95) 0px 0px 10px) dr
- ✅ launch slide does nothing on tap
- دوال سيرفر بدون بيانات تجريبية: courierAreaName

## ✅ home: first "من أجلك" tile is current trip and opens the route screen
- ✅ first tile = رحلتك الجارية (cur|رحلتك الجارية)
- ✅ route screen opened
- ✅ opens the docked new trip page (tab 2, inside الجارية)
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ home: no active trip -> tile opens live tab with "not in a trip" + available-trips button
- ✅ tile still says رحلتك الجارية
- ✅ empty live page + button (مفيش رحلات جارية معاكأول ما تقبل رحلة هتظهر هنا.شوف الرحلات )
- ✅ button goes to available trips
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ home: "أوردرات في طريقك" stays visible with an empty message when there are no add-on offers
- ✅ section visible with empty message: أوردرات في طريقكمفيش أوردرات في سكتك دلوقتي.
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ home: "أوردرات في طريقك" shows add-on offers under the current trip
- ✅ section exists on home ("أوردرات في طريقك")
- ✅ offer card shows route + add wording: أوردرات في طريقكعدد الأوردرات: 1كود الرحلة: #TRP-28645B55إجمالي الشحن100 جإضافة اختيارية لرحلتك، مش هتدخل غير بموافقتك.موقعك الحاليالاستلام · مدينة نصرالتسليم · مصر الجديدةالوقت التقريبي للرحلة · غير متاح1 استلام · 1 تسليماقبل الإضافة
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ banner carousel: slide set stays the same after home is ready
- ✅ carousel slides are not added/removed after the home is ready (0.0s [h301-g,h301-r,h301-t,h301-l])
- info: `{"slide_set_timeline":["0.0s [h301-g,h301-r,h301-t,h301-l]"]}`
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ location: home opens without location permission; accept is disabled with an enable button
- ✅ no blocking permissions screen
- ✅ home sections rendered (727ms)
- ✅ enable-location card + button shown
- ✅ accept blocked without location
- دوال سيرفر بدون بيانات تجريبية: ogRtAuth

## ✅ ratings: page hides home banner/along section; complaint + details buttons present and work
- ✅ no home content over ratings page {"page":true,"leak":0,"alongTxt":false}
- ✅ history card has complaint button + merchant grey {"card":false,"cmp":false,"bg":""}
- ✅ details opens
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, courierRatingsLog

## ✅ home: tapping "تحتاج إجراء" shows the actions card at once (no raw card flash, no re-layout)
- ✅ no flash / no shake {"raw":0,"noCard":0,"tops":1,"n":40}
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

