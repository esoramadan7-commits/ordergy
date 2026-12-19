# نتيجة الاختبارات

الوقت: 2026-12-19T20:47:17.385Z · المدة: 106 ث · ناجح 17/17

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

## ✅ home: "أوردرات في طريقك" shows add-on offers under the current trip
- ✅ section exists on home ("أوردرات في طريقك")
- ✅ offer card shows route + add wording: أوردرات في طريقكعدد الأوردرات: 1كود الرحلة: #TRP-28645B55إجمالي الشحن100 جإضافة اختيارية لرحلتك، مش هتدخل غير بموافقتك.موقعك الحاليالاستلام · مدينة نصرالتسليم · مصر الجديدةالوقت التقريبي للرحلة · غير متاح1 استلام · 1 تسليماقبل الإضافة

## ✅ messages: X in a chat opened from the messages list goes back to the list (one step); X in the list exits
- ✅ chat open, list closed
- ✅ X in chat -> back to messages list
- ✅ X in the list exits completely
- ✅ chat opened directly (not from list): X just closes

## ✅ banner carousel: slide set stays the same after home is ready
- ✅ carousel slides are not added/removed after the home is ready (0.0s [h301-g,h301-r,h301-t,h301-l])
- info: `{"slide_set_timeline":["0.0s [h301-g,h301-r,h301-t,h301-l]"]}`

## ✅ banner carousel: wrap last->first is as smooth as a normal step
- ✅ no step has a burst of style/class changes (max 14, median 11)
- ✅ carousel advances on every 4s step, including the wrap (8,11,14,11,11)
- info: `{"slides":4,"mutations_per_4s_step":[8,11,14,11,11]}`

## ✅ trip: route screen opens, shows destination card and primary button
- ✅ destination card
- ✅ primary button
- ✅ tabs (7)
- ✅ no JS errors
- ✅ courierTripRoute called <= 2

## ✅ trip: navigation button is tied to the order; arrive calls the server
- ✅ a visible primary button exists
- ✅ visible "start navigation" button carries the order id (ogRtNav('ORD-8B8CF5CB','https://www.goog)
- ✅ after navigating, the primary becomes an action button: "وصلت لمكان الاستلام"
- ✅ status server call made after arriving
- دوال سيرفر بدون بيانات تجريبية: courierMarkArrived

## ✅ chat: opens once, shows messages; sender avatars + customer order card
- ✅ messages rendered (2)
- ✅ peer name header
- ✅ chatList requests <= 2 in first 2.5s (1)
- ✅ chatPeerInfo requests <= 2 (1)
- ✅ per-message sender avatars (2)
- ✅ top-of-chat link: كلّم العميل اللي هيستلم الأوردر‹
- ✅ header: no "رسائل العميل" button, order card on top (opens details)
- ✅ customer chat shows order card
- ✅ customer not on app -> whatsapp + call buttons: العميل مش موجود على التطبيقلسه ما ردّش في الشات. كلّمه على الواتساب أو الفون.واتساباتصال|h

## ✅ location: home opens without location permission; accept is disabled with an enable button
- ✅ no blocking permissions screen
- ✅ home sections rendered (743ms)
- ✅ enable-location card + button shown
- ✅ accept blocked without location

## ✅ tabs: earnings / rank / account / trips render without errors
- ✅ tab earnings has content (255 chars)
- ✅ tab rank has content (252 chars)
- ✅ tab account has content (459 chars)
- ✅ tab trips has content (1084 chars)
- ✅ tab home has content (241 chars)
- ✅ no JS errors across tabs

## ✅ perf: timers/observers live count and idle callbacks
- ✅ {"intervals_live":53,"observers_live":25,"interval_cb_per_s":65.375,"observer_cb_per_s":8.125}

## الأداء (وسيط 3 تشغيلات، سيرفر ثابت)
```json
{
 "runs": 3,
 "intervals_live": 53,
 "observers_live": 25,
 "interval_cb_per_s": 65.5,
 "observer_cb_per_s": 8.125,
 "all": [
  {
   "intervals_live": 53,
   "observers_live": 25,
   "interval_cb_per_s": 65.5,
   "observer_cb_per_s": 8.125
  },
  {
   "intervals_live": 53,
   "observers_live": 25,
   "interval_cb_per_s": 65.5,
   "observer_cb_per_s": 8
  },
  {
   "intervals_live": 53,
   "observers_live": 25,
   "interval_cb_per_s": 65.375,
   "observer_cb_per_s": 8.125
  }
 ]
}
```
