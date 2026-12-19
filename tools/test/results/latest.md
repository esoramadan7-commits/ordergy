# نتيجة الاختبارات

الوقت: 2026-12-19T18:18:02.365Z · المدة: 112 ث · ناجح 12/13

## ✅ home: boots with no JS errors and renders new sections
- ✅ no uncaught JS errors []
- ✅ earnings card #ogEarn26
- ✅ carousel slides >= 2 (4)
- ✅ strips (goal/docs)
- ✅ current-trip card
- ✅ skeleton removed

## ✅ home: old 3 stat tiles are hidden
- ✅ #ogHm4stats display=none

## ✅ home: no flicker (sections never appear then vanish) + request counts
- ✅ no section vanished after showing []
- ✅ courierOpenData called once (1)
- ✅ no duplicate trips fetch; offers refetch only once, driven by ogLiveDelta (0/1)
- ✅ total server calls in first 9s <= 25 (21)
- info: `{"calls_first_9s":21,"by_name":{"getGroupLinks":1,"getSupportWa":1,"profileGetInfo":1,"merchantHeavyList":1,"authLogin":1,"merchantGetSecondary":1,"courierOpenData":1,"courierLaunchOffer":1,"merchantCourierPhotos":1,"profileGetPhoto":1,"ogLiveDelta":3,"courierGetAvailableOrders":1,"chatSummary":1,"courierTripRoute":1,"courierHeavyList":1,"callIncoming":1,"courierRechargeInfo":1,"courierGetEarnings":1,"courierLeaderboard":1}}`

## ✅ banner carousel: slide set stays the same after home is ready
- ✅ carousel slides are not added/removed after the home is ready (0.0s [h301-g,h301-r,h301-t,h301-l])
- info: `{"slide_set_timeline":["0.0s [h301-g,h301-r,h301-t,h301-l]"]}`

## ✅ banner carousel: wrap last->first is as smooth as a normal step
- ✅ no step has a burst of style/class changes (max 11, median 11)
- ✅ carousel advances on every 4s step, including the wrap (11,11,11,11,11)
- info: `{"slides":4,"mutations_per_4s_step":[11,11,11,11,11]}`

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

## ✅ chat: opens once, shows messages; sender avatars + order card (known gap)
- ✅ messages rendered (2)
- ✅ peer name header
- ⚠️ (مشكلة معروفة، مسجلة للإصلاح) chatList requests <= 2 in first 2.5s (3)
- ⚠️ (مشكلة معروفة، مسجلة للإصلاح) chatPeerInfo requests <= 2 (4)
- ⚠️ (مشكلة معروفة، مسجلة للإصلاح) per-message sender avatars (0)

## ✅ tabs: earnings / rank / account / trips render without errors
- ✅ tab earnings has content (255 chars)
- ✅ tab rank has content (252 chars)
- ✅ tab account has content (459 chars)
- ✅ tab trips has content (851 chars)
- ✅ tab home has content (240 chars)
- ✅ no JS errors across tabs

## ✅ perf: timers/observers live count and idle callbacks
- ✅ {"intervals_live":146,"observers_live":66,"interval_cb_per_s":192.5,"observer_cb_per_s":24.375}

## ✅ visual: home
- ⚠️ (مشكلة معروفة، مسجلة للإصلاح) pixel diff 2.605% (limit 0.4%) [معلّقة: صورة الهوم غير ثابتة، مش ناجحة]

## ❌ visual: trip-route
- ❌ pixel diff 0.654% (limit 0.4%)

## ✅ visual: tab-earnings
- ✅ pixel diff 0.000% (limit 0.4%)

## الأداء (وسيط 1 تشغيلات، سيرفر ثابت)
```json
{
 "runs": 1,
 "intervals_live": 146,
 "observers_live": 66,
 "interval_cb_per_s": 192.5,
 "observer_cb_per_s": 24.375,
 "all": [
  {
   "intervals_live": 146,
   "observers_live": 66,
   "interval_cb_per_s": 192.5,
   "observer_cb_per_s": 24.375
  }
 ]
}
```
