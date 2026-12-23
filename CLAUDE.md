# ORDERGY: rules for Claude (apply every session)

- User is Esraa; reply in short Egyptian Arabic. Execute fast, explain little. Keep `/home/user/EDITS_LIVE.md` and the task list updated after every step.
- Locate the exact edit spot (grep) instead of reading whole files; batch related edits; never change features or design outside the request.
- **Testing policy:** after an edit under `apps-script/` run only the targeted check (`tools/test/run.sh --only "<spec name part>"`, add `--no-visual` if irrelevant). Run the FULL suite (`tools/test/run.sh`, ~2.5 min) once at the end of each phase. Never repeat tests without a reason. Do not publish if a check fails unless it is a listed known issue (⚠️). Report in one line.
- Only the demo courier account is ever used live (creds from env, never stored). Never save passwords anywhere.
- Never force-push or rewrite `main` history. Work on a branch and merge only when she says so. Apps Script is capped at 200 versions: batch pushes.
- Before big edits: `git branch stable/<date> origin/main` and push it (tags fail from this environment).
- Details: docs/TESTING.md, docs/BACKUP.md, docs/metrics.md, docs/COURIER_INDEX.md (regenerate with `python3 tools/gen-index.py`).

## تعديل الأجزاء الكبيرة (CourierJs / CourierCss)
- المصدر في `src/courier-js/*.html` و`src/courier-css/*.html` (ملفات صغيرة، الخريطة في `docs/CHUNKS.md`). **لا تعدّل `apps-script/CourierJs.html` أو `CourierCss.html` يدويًا.**
- بعد التعديل: `python3 tools/build-parts.py` (يولّد الملفين) ثم `python3 tools/gen-index.py` ثم الاختبار المستهدف. `tools/test/run.sh` يفشل لو الملفين غير محدَّثين.
- أدوات CSS: `tools/css-prune.py` (حذف قواعد واجهات محذوفة) و`tools/css-dedupe.py` (حذف خصائص تم تجاوزها بقاعدة لاحقة بنفس الـselector).
- أضف hooks بدل wrappers: `ogAfterRender_(fn)` بعد `courierRender`، و`ogCallHook_({re,pre,ok})` للـ`courierCall`. ممنوع `window.courierRender=` / `window.courierCall=` جديدة.
- تنبيه: النشر الحي يعمل بـ split (`ogSplitEnabled_()=true`: الأجزاء تُحمَّل وقت التشغيل)، بينما الاختبار الآلي يجمّعها inline. أي تغيير في ترتيب/تحميل الأجزاء يحتاج تجربة حقيقية.

## قياس الوقت وبداية المهمة
- أول أمر في أي مهمة: `tools/task-start.sh "اسم المهمة"` (يتأكد من الفرع وتزامن src/apps-script). آخر أمر: `tools/task-end.sh`. السجل في `docs/WORKLOG.md`.
- القياس يبدأ من أول أمر، لا من وصول رسالة المستخدم.

## قواعد ثابتة من Esraa
- سعر الشحن ونصيب المندوب والعمولة ييجوا دايمًا من الأوردر نفسه (`DeliveryFee` / `CourierEarning` محسوبين من النوع والوزن). ممنوع رقم مكتوب بالإيد في أي شاشة.
- زرار التأكيد الأسود دايمًا شمال، والإلغاء يمين (Esraa صححت القاعدة 2026-12-23).
- سويتش أوردر (`apps-script/OgSwitch.js`, `src/courier-js/051-trip-ogSwitch.html`): بكود بين المندوبين بس، ومش متاح للنقل التقيل (`IsHeavy`). تسليم المرتجع للتاجر من غير أي كود.

## الداكن والإنجليزي تلقائي مع أي تعديل (قاعدة ثابتة من Esraa 2026-12-23)
- اكتب أي تعديل بالفاتح والعربي بس. الداكن بيتولّد لوحده وقت التشغيل من `src/index/ogSkin.js` (أي `<style>` أو inline). ممنوع كتابة ألوان داكنة منفصلة أو `invert`.
- أي نص عربي جديد لازم سطر `عربي<TAB>English` في `src/i18n/en.tsv`، وبعدها `tools/build-parts-all.sh` (يولّد كل الملفات). الاختبار والنشر بيقفوا لوحدهم لو فيه نص ناقص (`tools/i18n-check.py gate`). الأسماء ونصوص الأدمن المستثناة في `src/i18n/ignore.txt`.
- أي عنصر بيعرض اسم أو عنوان أو رسالة مكتوبة من مستخدم: `data-ugc` عشان ما يتترجمش.
- المظهر الأول لأي مستخدم: فاتح + عربي.
