# نتيجة الاختبارات

الوقت: 2026-12-20T12:24:34.490Z · المدة: 43 ث · ناجح 4/4

## ✅ banner carousel: slide set stays the same after home is ready
- ✅ carousel slides are not added/removed after the home is ready (0.0s [h301-g,h301-r,h301-t,h301-l])
- info: `{"slide_set_timeline":["0.0s [h301-g,h301-r,h301-t,h301-l]"]}`

## ✅ banner carousel: wrap last->first is as smooth as a normal step
- ✅ no step has a burst of style/class changes (max 14, median 11)
- ✅ carousel advances on every 4s step, including the wrap (8,11,14,11,11)
- info: `{"slides":4,"mutations_per_4s_step":[8,11,14,11,11]}`

## ✅ ratings: page hides home banner/along section; complaint + details buttons present and work
- ✅ no home content over ratings page {"page":true,"leak":0,"alongTxt":false}
- ✅ history card has complaint button + merchant grey {"card":false,"cmp":false,"bg":""}
- ✅ details opens
- دوال سيرفر بدون بيانات تجريبية: courierRatingsLog

## ✅ banner: loops through all slides in order, wrapping to the first without flashing another slide
- ✅ slides 4 seq [["g",0],["r",4358],["t",8326],["l",12299],["g",16268],["r",20356]]

