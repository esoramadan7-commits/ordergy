// الصفحة الرئيسية الجديدة (صور حقيقية + حركة). node build/new.mjs  →  public/new/index.html
import { writeFileSync, readFileSync } from 'fs'; import { SITE, PRICE as P } from '../content/site.js';
import { MARKSVG as L } from '../src/v3/marksvg.js';
const app = s => SITE.app + (s ? '?start=' + s : ''), T = 'target="_blank" rel="noopener"', paid = 500, h = s => s.split('|').map(l => `<span class="ln"><span>${l}</span></span>`).join('');
const layers = (n, a, extra = '') => `<div class="ph" role="img" aria-label="${a}"><img src="img/${n}-bgl.webp" alt="" class="bgl" decoding="async"><img src="img/${n}-fg.webp" alt="" class="fg" decoding="async">${extra}</div>`;
const V = [['motorcycle', 'موتوسيكل'], ['scooter', 'سكوتر'], ['bicycle', 'عجلة'], ['car', 'عربية'], ['microbus', 'ميكروباص'], ['quarter', 'ربع نقل'], ['truck', 'نقل']];
const pct = P.ship * P.courierPct / 100, ST = [
  ['التاجر بينشر<br>الأوردر.', 'يكتب العنوان والوزن ويدوس «نشر».', 'بيوصله إشعار بأوردر قريب منه.'],
  ['أقرب مندوب<br>يوافق.', 'اسم المندوب ورقمه قدامه على طول.', 'مكسبه مكتوب قبل ما يوافق.'],
  ['المندوب استلم<br>من المحل.', 'كاش في إيده، أو تحويل أول ما العميل يستلم.', 'الأوردر معاه، والعنوان جاهز.'],
  ['الأوردر<br>في الطريق.', 'متابعه لحظة بلحظة على الخريطة.', 'الطريق مرسوم قدامه لحد العميل.'],
  ['وصل لباب<br>العميل.', 'جاله إشعار في نفس اللحظة.', 'سلّم الأوردر وخلّص رحلته.'],
  ['وكل واحد<br>خد حقه.', `ليه ${paid - P.ship} من الـ ${paid} جنيه، بعد ${P.ship} شحن.`, `ليه ${pct} جنيه، ${P.courierPct}% من الشحن.`]];
const G = JSON.parse(readFileSync(new URL('../assets-src/toy/path.json', import.meta.url), 'utf8')), at = p => `left:${p[0] * 100}%;top:${p[1] * 100}%`, i0 = Math.round(G.shopS * 160), pl = a => a.map(p => `${(p[0] * 2200).toFixed(1)},${(p[1] * 1692).toFixed(1)}`).join(' ');
const tick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
writeFileSync(new URL('../public/new/index.html', import.meta.url), `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><meta name="theme-color" content="#0A0A0A">
<title>أوردرجي: كل أوردر له طريق</title><meta name="description" content="شحن أوردراتك، متابعة المندوب، وتحصيل فلوسك من مكان واحد.">
<link rel="icon" href="../icon.png"><link rel="preload" as="image" href="img/day.webp" media="(min-width:821px)"><link rel="preload" as="image" href="img/day-m.webp" media="(max-width:820px)"><link rel="preload" as="font" type="font/woff2" href="cairo-arabic-wght-normal.woff2" crossorigin>
<link rel="stylesheet" href="new.css"><script>document.documentElement.className='js'</script></head><body>
<a class="skip" href="#start">تخطَّ الجولة</a>
<div id="stage" aria-hidden="true"><picture><source media="(max-width:820px)" srcset="img/day-m.webp"><img src="img/day.webp" alt=""></picture><picture class="nt"><source media="(max-width:820px)" srcset="img/night-m.webp"><img src="img/night.webp" alt="" loading="lazy"></picture><canvas></canvas></div>
<header id="top"><a class="logo" href="#" aria-label="ORDERGY">${L}<span>ORDER<i>GY</i></span></a><nav id="nav" aria-label="القائمة"><a href="../merchants.html">للتجار</a><a href="../couriers.html">للمناديب</a><a href="../pricing.html">الأسعار</a><a href="../faq.html">الأسئلة الشائعة</a><a href="../contact.html">تواصل معنا</a><a class="in" href="${app('login')}" ${T}>تسجيل الدخول</a></nav><div class="acts"><a class="login" href="${app('login')}" ${T}>تسجيل الدخول</a><a class="btn" href="${app()}" ${T}>ابدأ الآن</a><button class="mb" type="button" aria-label="القائمة" aria-expanded="false" aria-controls="nav"><i></i><i></i></button></div></header>
<main>
<section class="hero" data-tone="dark"><div class="shade"></div><svg class="way" viewBox="0 0 2000 1333" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="w1" d="M470 922C760 918 1140 916 1440 921S1820 938 2010 950"/><path class="w2" d="M470 922C760 918 1140 916 1440 921S1820 938 2010 950"/></svg>
<img class="rider" src="img/courier-fg.webp" alt="مندوب أوردرجي جنب الموتوسيكل" fetchpriority="high"><div class="wrap"><h1>${h('كل أوردر له طريق.|وطريقه أوردرجي.')}</h1><p class="up">شحن أوردراتك، متابعة المندوب، وتحصيل فلوسك من مكان واحد.</p><div class="bs up"><a class="btn" href="${app('register-merchant')}" ${T}>ابدأ الشحن</a><a class="btn g" href="${app('register-courier')}" ${T}>انضم كمندوب</a></div></div><a class="go" href="#shop">اكتشف الرحلة<i></i></a></section>

<section class="sc tour" id="shop" data-tone="light" style="--len:9" aria-label="رحلة الأوردر"><div class="v"><div class="wrap">
<div class="side"><div class="steps">${ST.map(([t, m, c], i) => `<article><span class="no">${i + 1}<i>/${ST.length}</i></span><h2>${t}</h2><ul><li><img src="img/face-merchant.webp" alt=""><span><b>التاجر</b>${m}</span></li><li><img src="img/face-courier.webp" alt=""><span><b>المندوب</b>${c}</span></li></ul></article>`).join('')}</div><button type="button" class="btn play"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="a" d="M8 5v14l11-7z"/><path class="b" d="M8 5v14M16 5v14"/></svg><span>ابدأ الرحلة</span></button></div>
<div class="dial"><div class="disc" role="img" aria-label="مدينة مصغّرة: المندوب بياخد الأوردر من المحل ويوصله لبيت العميل"><div class="world" data-g='${JSON.stringify({ s: G.shopS, p: G.path.map(p => [+p[0].toFixed(4), +p[1].toFixed(4), p[2]]) })}'><img class="city" src="img/city.webp" alt="" decoding="async"><svg viewBox="0 0 2200 1692" preserveAspectRatio="none" aria-hidden="true"><polyline class="w0" points="${pl(G.path.slice(i0))}"/><polyline class="w1" pathLength="1" points="${pl(G.path.slice(i0))}"/></svg><div class="bike"></div>
<div class="pin pm" style="${at(G.shop)}"><img src="img/face-merchant.webp" alt=""></div><div class="pin pc" ><img src="img/face-courier.webp" alt=""></div><div class="pin pu" style="${at(G.home)}"><img src="img/face-customer.webp" alt=""></div></div></div>
<svg class="ring" viewBox="0 0 200 200" aria-hidden="true"><circle class="r0" cx="100" cy="100" r="98"/><circle class="r1" pathLength="1" cx="100" cy="100" r="98" transform="rotate(-90 100 100)"/></svg>
${ST.map(([t], i) => `<button type="button" class="nd" style="--a:${i * 360 / ST.length}deg" aria-label="الخطوة ${i + 1}: ${t.replace(/<br>/g, ' ')}"><span>${i + 1}</span></button>`).join('')}
<div class="chip c0 card"><b>أوردر جديد<small>بيانات للتوضيح</small></b><dl><div><dt>العميل</dt><dd>منى أحمد</dd></div><div><dt>العنوان</dt><dd>المعادي، القاهرة</dd></div></dl><div class="post"><span>انشر الأوردر</span><em>${tick}الأوردر اتنشر</em></div></div>
<div class="chip card note">${tick}<span><b>أحمد وافق</b>جاي للمحل دلوقتي</span></div>
<div class="chip card note">${tick}<span><b>تم الاستلام</b>الأوردر مع المندوب</span></div>
<div class="chip card note go2"><i></i><span><b>في الطريق</b>رايح لبيت العميل</span></div>
<div class="chip card note">${tick}<span><b>تم التسليم</b>منى أحمد استلمت</span></div>
<div class="chip card pay"><div><small>التاجر</small><b>${paid - P.ship} ج.م</b></div><div><small>المندوب</small><b>${pct} ج.م</b></div></div>
</div></div></div></section>

<section class="sc rider2" data-tone="dark" style="--len:3"><div class="v"><div class="pic">${layers('courier', 'مندوب أوردرجي')}</div><div class="tx"><h2>${h('اشتغل وقت ما تحب.|وباللي عندك.')}</h2><p>مفيش معاد ثابت. مكسبك مكتوب على كل رحلة قبل ما توافق.</p><dl class="big"><div><dt>${P.courierPct}%</dt><dd>نصيبك من رسوم الشحن</dd></div><div><dt>${P.freeOrders}</dt><dd>أول أوردرات من غير عمولة</dd></div></dl><a class="btn" href="${app('register-courier')}" ${T}>انضم كمندوب</a></div><div class="veh"><div>${V.map(([f, a]) => `<figure><img src="img/${f}.webp" alt="" loading="lazy"><figcaption>${a}</figcaption></figure>`).join('')}</div></div></div></section>

<section class="sc end" id="start" data-tone="dark" style="--len:2.4"><div class="v"><div class="shade"></div><div class="wrap"><h2 class="xl">${h('جاهز تبدأ رحلتك؟')}</h2><div class="bs"><a class="btn" href="${app('register-merchant')}" ${T}>سجّل كتاجر</a><a class="btn g" href="${app('register-courier')}" ${T}>انضم كمندوب</a></div><footer><nav aria-label="روابط"><a href="../merchants.html">للتجار</a><a href="../couriers.html">للمناديب</a><a href="../pricing.html">الأسعار</a><a href="../terms.html">الشروط</a><a href="../privacy.html">الخصوصية</a><a href="../contact.html">تواصل معنا</a></nav><small>صور القاهرة: Muhammed Fatih Beki و Mahmoud Zakariya، من Pexels</small></footer></div></div></section>
</main><script type="module" src="new.js"></script></body></html>`);
