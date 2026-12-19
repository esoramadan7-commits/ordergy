# نتيجة الاختبارات

الوقت: 2026-12-19T17:29:16.470Z · المدة: 111 ث · ناجح 9/12

## ✅ home: boots with no JS errors and renders new sections
- ✅ no uncaught JS errors []
- ✅ earnings card #ogEarn26
- ✅ carousel slides >= 2 (3)
- ✅ strips (goal/docs)
- ✅ current-trip card
- ✅ skeleton removed
- دوال سيرفر بدون بيانات تجريبية: getGroupLinks, profileGetInfo, merchantHeavyList, merchantGetSecondary, courierLaunchOffer, merchantCourierPhotos, profileGetPhoto, ogLiveDelta, chatSummary

## ✅ home: old 3 stat tiles are hidden
- ✅ #ogHm4stats display=none
- دوال سيرفر بدون بيانات تجريبية: getGroupLinks, profileGetInfo, merchantHeavyList, merchantGetSecondary, courierLaunchOffer, merchantCourierPhotos, profileGetPhoto, ogLiveDelta, chatSummary, courierHeavyList, callIncoming

## ✅ home: no flicker (sections never appear then vanish) + request counts
- ✅ no section vanished after showing []
- ✅ courierOpenData called once (1)
- ✅ no duplicate trips/offers fetch (0)
- ✅ total server calls in first 9s <= 25 (19)
- info: `{"calls_first_9s":19,"by_name":{"getGroupLinks":1,"getSupportWa":1,"profileGetInfo":1,"merchantHeavyList":1,"authLogin":1,"merchantGetSecondary":1,"courierOpenData":1,"courierLaunchOffer":1,"merchantCourierPhotos":1,"profileGetPhoto":1,"ogLiveDelta":2,"chatSummary":1,"courierTripRoute":1,"courierHeavyList":1,"callIncoming":1,"courierRechargeInfo":1,"courierGetEarnings":1,"courierLeaderboard":1}}`
- دوال سيرفر بدون بيانات تجريبية: getGroupLinks, profileGetInfo, merchantHeavyList, merchantGetSecondary, courierLaunchOffer, merchantCourierPhotos, profileGetPhoto, ogLiveDelta, chatSummary, courierHeavyList, callIncoming, courierRechargeInfo

## ✅ banner carousel: wrap last->first is as smooth as a normal step
- ✅ no step has a burst of style/class changes (max 11, median 11)
- ✅ carousel advances on every 4s step, including the wrap (11,11,11,11)
- info: `{"slides":3,"mutations_per_4s_step":[11,11,11,11]}`
- دوال سيرفر بدون بيانات تجريبية: getGroupLinks, profileGetInfo, merchantHeavyList, merchantCourierPhotos, chatSummary, ogLiveDelta, merchantGetSecondary, courierLaunchOffer, profileGetPhoto, courierHeavyList, callIncoming, courierRechargeInfo

## ✅ trip: route screen opens, shows destination card and primary button
- ✅ destination card
- ✅ primary button
- ✅ tabs (7)
- ✅ no JS errors
- ✅ courierTripRoute called <= 2
- دوال سيرفر بدون بيانات تجريبية: getGroupLinks, profileGetInfo, merchantHeavyList, merchantGetSecondary, chatSummary, courierLaunchOffer, merchantCourierPhotos, profileGetPhoto, ogLiveDelta

## ❌ trip: start navigation then arrive calls the right server function
- ❌ after navigate the primary becomes an action button: "ابدأ الملاحة"
- ❌ status server call made ()
- دوال سيرفر بدون بيانات تجريبية: getGroupLinks, profileGetInfo, merchantHeavyList, merchantGetSecondary, chatSummary, courierLaunchOffer, merchantCourierPhotos, profileGetPhoto, ogLiveDelta, courierGetOrderSenderPhoto, courierHeavyList, callIncoming

## ✅ chat: opens once, shows messages; sender avatars + order card (known gap)
- ✅ messages rendered (2)
- ✅ peer name header
- ⚠️ (مشكلة معروفة، مسجلة للإصلاح) chatList requests <= 2 in first 2.5s (3)
- ⚠️ (مشكلة معروفة، مسجلة للإصلاح) chatPeerInfo requests <= 2 (4)
- ⚠️ (مشكلة معروفة، مسجلة للإصلاح) per-message sender avatars (0)
- دوال سيرفر بدون بيانات تجريبية: getGroupLinks, profileGetInfo, merchantHeavyList, merchantGetSecondary, chatSummary, courierLaunchOffer, merchantCourierPhotos, profileGetPhoto, ogLiveDelta, courierHeavyList, callIncoming, courierRechargeInfo

## ❌ tabs: earnings / rank / account / trips render without errors
- ✅ tab earnings has content (255 chars)
- ✅ tab rank has content (252 chars)
- ✅ tab account has content (459 chars)
- ✅ tab trips has content (851 chars)
- ❌ tab home has content (0 chars)
- ✅ no JS errors across tabs
- دوال سيرفر بدون بيانات تجريبية: getGroupLinks, profileGetInfo, merchantHeavyList, merchantGetSecondary, courierLaunchOffer, chatSummary, merchantCourierPhotos, profileGetPhoto, ogLiveDelta, callIncoming, courierProfileRequests, courierRechargeInfo, courierHeavyList

## ✅ perf: timers/observers live count and idle callbacks
- ✅ {"intervals_live":146,"observers_live":66,"interval_cb_per_s":194.375,"observer_cb_per_s":397.5}
- دوال سيرفر بدون بيانات تجريبية: getGroupLinks, profileGetInfo, merchantHeavyList, merchantGetSecondary, courierLaunchOffer, chatSummary, merchantCourierPhotos, profileGetPhoto, ogLiveDelta, courierHeavyList, callIncoming, courierRechargeInfo

## ❌ visual: home
- ❌ pixel diff 5.410% (limit 0.4%)

## ✅ visual: trip-route
- ✅ pixel diff 0.000% (limit 0.4%)

## ✅ visual: tab-earnings
- ✅ pixel diff 0.000% (limit 0.4%)

## الأداء (وسيط 3 تشغيلات، سيرفر ثابت)
```json
{
 "runs": 3,
 "intervals_live": 146,
 "observers_live": 66,
 "interval_cb_per_s": 194,
 "observer_cb_per_s": 397.5,
 "all": [
  {
   "intervals_live": 146,
   "observers_live": 66,
   "interval_cb_per_s": 193.375,
   "observer_cb_per_s": 395.625
  },
  {
   "intervals_live": 146,
   "observers_live": 66,
   "interval_cb_per_s": 194,
   "observer_cb_per_s": 398.875
  },
  {
   "intervals_live": 146,
   "observers_live": 66,
   "interval_cb_per_s": 194.375,
   "observer_cb_per_s": 397.5
  }
 ]
}
```
