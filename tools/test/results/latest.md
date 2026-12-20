# نتيجة الاختبارات

الوقت: 2026-12-20T11:29:40.984Z · المدة: 36 ث · ناجح 9/9

## ✅ home: boots with no JS errors and renders new sections
- ✅ no uncaught JS errors []
- ✅ earnings card #ogEarn26
- ✅ carousel slides >= 2 (4)
- ✅ strips (goal/docs)
- ✅ old big current-trip card removed (tile + أوردرات في طريقك replace it)
- ✅ skeleton removed

## ✅ home: old 3 stat tiles are hidden
- ✅ #ogHm4stats display=none

## ✅ home: no flicker (sections never appear then vanish) + request counts
- ✅ no section vanished after showing []
- ✅ courierOpenData called once (1)
- ✅ no duplicate trips fetch; offers refetch only once, driven by ogLiveDelta (0/1)
- ✅ total server calls in first 9s <= 25 (17)
- info: `{"calls_first_9s":17,"by_name":{"authLogin":1,"ogSplitParts2":1,"getGroupLinks":1,"getSupportWa":1,"courierRechargeInfo":1,"courierLaunchOffer":1,"courierOpenData":1,"profileGetPhoto":1,"ogLiveDelta":3,"courierGetAvailableOrders":1,"callIncoming":1,"courierHeavyList":1,"chatSummary":1,"courierGetEarnings":1,"courierLeaderboard":1}}`

## ✅ home: re-render never blinks the home (sections stay, no hold class)
- ✅ hold class never re-applied after home was ready (0)
- ✅ no frame without earn/strips/carousel across 3 re-renders (0 frames)

## ✅ home: "15 orders" slide count follows dailyTarget; tapping it highlights the goal card; launch slide not clickable
- ✅ slide shows dailyTarget (12) not hardcoded 15
- ✅ tap on the 15-orders slide flashes goal card (black frame + yellow glow): true|solid rgb(17, 17, 17)|drop-shadow(rgba(245, 185, 46, 0.95) 0px 0px 10px) dr
- ✅ launch slide does nothing on tap

## ✅ home: first "من أجلك" tile is current trip and opens the route screen
- ✅ first tile = رحلتك الجارية (cur|رحلتك الجارية)
- ✅ route screen opened

## ✅ home: no active trip -> tile opens live tab with "not in a trip" + available-trips button
- ✅ tile still says رحلتك الجارية
- ✅ empty live page + button (مفيش رحلات جارية معاكأول ما تقبل رحلة هتظهر هنا.شوف الرحلات )
- ✅ button goes to available trips
- دوال سيرفر بدون بيانات تجريبية: courierAreaName

## ✅ home: "أوردرات في طريقك" stays visible with an empty message when there are no add-on offers
- ✅ section visible with empty message: أوردرات في طريقكمفيش أوردرات في سكتك دلوقتي.

## ✅ home: "أوردرات في طريقك" shows add-on offers under the current trip
- ✅ section exists on home ("أوردرات في طريقك")
- ✅ offer card shows route + add wording: أوردرات في طريقكعدد الأوردرات: 1كود الرحلة: #TRP-28645B55إجمالي الشحن100 جإضافة اختيارية لرحلتك، مش هتدخل غير بموافقتك.موقعك الحاليالاستلام · مدينة نصرالتسليم · مصر الجديدةالوقت التقريبي للرحلة · غير متاح1 استلام · 1 تسليماقبل الإضافة

