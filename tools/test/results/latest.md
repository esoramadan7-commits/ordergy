# نتيجة الاختبارات

الوقت: 2026-12-20T16:04:45.645Z · المدة: 192 ث · ناجح 31/31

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

## ✅ messages: X in a chat opened from the messages list goes back to the list (one step); X in the list exits
- ✅ chat open, list closed
- ✅ X in chat -> back to messages list
- ✅ X in the list exits completely
- ✅ chat opened directly (not from list): X just closes
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ assistant chat: quick-services strip and input stay pinned while messages scroll
- ✅ strip + input stay inside the viewport after scrolling: {"qBottom":809,"iBottom":844,"h":844,"qTop":774}

## ✅ notifications: grey unread rows, mark-all-read wording, full text, copy order id, details button on action items, repeated items grouped
- ✅ unread row has a light grey background: rgb(241, 242, 243)
- ✅ mark-all wording: تحديد الكل كمقروء
- ✅ repeated notifications grouped (x2+)
- ✅ details button on an action notification
- ✅ order id with copy button
- ✅ description not clipped
- ✅ time under the text
- ✅ mark all read clears the unread rows
- ✅ one counter per visible header button (messages / notifications): ["الرسائل1:1","الإشعارات24:24"]
- info: `{"header_badges":["الرسائل1:1","الإشعارات24:24"]}`
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ banner carousel: slide set stays the same after home is ready
- ✅ carousel slides are not added/removed after the home is ready (0.0s [h301-g,h301-r,h301-t,h301-l])
- info: `{"slide_set_timeline":["0.0s [h301-g,h301-r,h301-t,h301-l]"]}`
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ banner carousel: wrap last->first is as smooth as a normal step
- ✅ no step has a burst of style/class changes (max 14, median 11)
- ✅ carousel advances on every 4s step, including the wrap (8,11,14,11,11)
- info: `{"slides":4,"mutations_per_4s_step":[8,11,14,11,11]}`
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ trip: route screen opens, shows destination card and primary button
- ✅ destination card
- ✅ primary button
- ✅ tabs (5)
- ✅ no JS errors
- ✅ courierTripRoute called <= 2
- دوال سيرفر بدون بيانات تجريبية: courierAreaName

## ✅ trip: navigation button is tied to the order; arrive calls the server
- ✅ a visible primary button exists
- ✅ visible "start navigation" button carries the order id (ogRtNav('ORD-8B8CF5CB','https://www.goog)
- ✅ after navigating, the primary becomes an action button: "وصلت لمكان الاستلام"
- ✅ status server call made after arriving
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, courierMarkArrived

## ✅ chat: opens once, shows messages; sender avatars + customer order card
- ✅ messages rendered (2)
- ✅ peer name header
- ✅ chatList requests <= 2 in first 2.5s (1)
- ✅ chatPeerInfo requests <= 2 (1)
- ✅ no avatar next to messages (0)
- ✅ camera button next to the paperclip
- ✅ top-of-chat link: كلّم العميل اللي هيستلم الأوردر‹
- ✅ header: no "رسائل العميل" button, details line under last-seen, no big card
- ✅ customer chat shows order card
- ✅ customer not on app -> whatsapp + call buttons: العميل مش موجود على التطبيقلسه ما فتحش لينك التتبع. كلّمه على الواتساب أو الفون.واتساباتصا
- ✅ customer not on app -> send bar hidden
- ✅ top link lives outside the re-rendered message list
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ location: home opens without location permission; accept is disabled with an enable button
- ✅ no blocking permissions screen
- ✅ home sections rendered (750ms)
- ✅ enable-location card + button shown
- ✅ accept blocked without location
- دوال سيرفر بدون بيانات تجريبية: ogRtAuth

## ✅ tabs: earnings / rank / account / trips render without errors
- ✅ tab earnings has content (252 chars)
- ✅ tab rank has content (252 chars)
- ✅ tab account has content (459 chars)
- ✅ tab trips has content (1102 chars)
- ✅ tab home has content (249 chars)
- ✅ no JS errors across tabs
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ fx: tap highlight (ring, chip, hand) on a target card
- ✅ ring + chip + hand applied
- ✅ black ring and chip bubble drawn
- ✅ clears {"cls":true,"chip":"اختبار","hand":true,"ring":"rgb(17, 17, 17) 0px 0px 0px 2px","after":"\"اختبار\"","cleared":true}
- دوال سيرفر بدون بيانات تجريبية: courierAreaName

## ✅ ratings: page hides home banner/along section; complaint + details buttons present and work
- ✅ no home content over ratings page {"page":true,"leak":0,"alongTxt":false}
- ✅ history card has complaint button + merchant grey {"card":false,"cmp":false,"bg":""}
- ✅ details opens
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, courierRatingsLog

## ✅ banner: loops through all slides in order, wrapping to the first without flashing another slide
- ✅ slides 4 seq [["g",0],["r",4361],["t",8328],["l",12295],["g",16262],["r",20353]]
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ notifications: tapping a row marks it read (stays read, even after a reload from the server), lowers the counter, and jumps to the order
- ✅ tap closes the sheet and opens the trips tab: {"un":23,"stored":23,"tab":"trips","sheet":false}
- ✅ counter dropped by one and stays: {"before":{"un":24,"rows":24},"after":{"un":23,"stored":23,"tab":"trips","sheet":false}}
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth, courierNotifMarkRead

## ✅ trips live tab: the route page is docked inside it (same page as the design), and closes when leaving the live tab
- ✅ route page docked under the section tabs: {"shown":true,"dk":true,"below":true,"h":666}
- ✅ route page closes when leaving the live tab: none
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ route page: three tabs (next stop / full route / summary), copy button, summary rows, tab 1 hidden
- ✅ three tabs in order, old tab deleted: {"tabs":["الوجهة التالية","مسار الرحلة بالكامل","ملخص الرحلة"],"t1":false,"rows":3,"back":false,"prog":true,"cp":true}
- ✅ summary shows stops with progress card and no back button, copy button present: {"tabs":["الوجهة التالية","مسار الرحلة بالكامل","ملخص الرحلة"],"t1":false,"rows":3,"back":false,"prog":true,"cp":true}
- دوال سيرفر بدون بيانات تجريبية: courierAreaName

## ✅ home: tapping "تحتاج إجراء" shows the actions card at once (no raw card flash, no re-layout)
- ✅ no flash / no shake {"raw":0,"noCard":0,"tops":1,"n":40}
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ ratings: overlay starts right under the header even inside an offset (phone-frame) container
- ✅ overlay top 146 vs header bottom 146
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, courierRatingsLog

## ✅ perf: timers/observers live count and idle callbacks
- ✅ {"intervals_live":59,"observers_live":25,"interval_cb_per_s":71.375,"observer_cb_per_s":10.375}
- دوال سيرفر بدون بيانات تجريبية: courierAreaName, ogRtAuth

## ✅ visual: home
- ✅ baseline updated

## ✅ visual: trip-route
- ✅ baseline updated

## ✅ visual: tab-earnings
- ✅ baseline updated

## الأداء (وسيط 3 تشغيلات، سيرفر ثابت)
```json
{
 "runs": 3,
 "intervals_live": 59,
 "observers_live": 25,
 "interval_cb_per_s": 71.375,
 "observer_cb_per_s": 10.375,
 "all": [
  {
   "intervals_live": 59,
   "observers_live": 25,
   "interval_cb_per_s": 71.375,
   "observer_cb_per_s": 10.125
  },
  {
   "intervals_live": 59,
   "observers_live": 25,
   "interval_cb_per_s": 71.375,
   "observer_cb_per_s": 10.375
  },
  {
   "intervals_live": 59,
   "observers_live": 25,
   "interval_cb_per_s": 71.375,
   "observer_cb_per_s": 10.375
  }
 ]
}
```
