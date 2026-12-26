// أقسام المعلومات المحددة في الرئيسية: أرقام، 4 خطوات، كلمنا. كل رقم من content/site.js. الشكل في public/new/facts.css
import { COMMON } from '../content/common.js'; import { SITE, PRICE as R, VEHICLES as V } from '../content/site.js';
const NT = 'target="_blank" rel="noopener"', ship = R.ship;
const VI = {
  walk: '<circle cx="25" cy="8" r="4"/><path d="M25 14v14l-7 13M25 28l7 13M25 17l-8 8M25 17l8 7"/><rect x="33" y="24" width="9" height="9" rx="1.500"/>',
  bicycle: '<circle cx="11" cy="32" r="8"/><circle cx="37" cy="32" r="8"/><path d="M11 32l7-15h13l6 15M18 17l7 15H11M25 32l6-15-2-5h5M14 14h7"/>',
  motorcycle: '<circle cx="10" cy="34" r="6.500"/><circle cx="38" cy="34" r="6.500"/><path d="M16.500 34h12l6-14h-5M34.500 20 38 34M10 27.500h10l5-5h7M4 14h12v10H4z"/>',
  car: '<path d="M4 33V24l6-2 5-9h16l7 9 6 2v9h-5M31 33H17M9 33H4M10 22h28M24 13v9"/><circle cx="13" cy="33" r="4.500"/><circle cx="35" cy="33" r="4.500"/>',
  truck: '<path d="M8 34H4V12h24v22H17M28 20h9l7 8v6h-3M32 34h-4M34 20v8h10"/><circle cx="12.500" cy="34" r="4.500"/><circle cx="36.500" cy="34" r="4.500"/>' };
export const facts = (l, b, app) => {
  const T = (a, e) => l === 'ar' ? a : e, hd = (h, p) => `<h2>${h}</h2><p class="fx-p">${p}</p>`, btn = (role, t, c = '') => `<a class="btn ${c}" href="${app('register-' + role)}" ${NT}>${t}</a>`;
  const nums = [[ship, T('جنيه الشحن', 'EGP shipping'), ''], [9, T('مناطق', 'Areas'), T('القاهرة والجيزة والمدن الجديدة', 'Cairo, Giza and the new cities')], [15, T('ساعة في اليوم', 'Hours a day'), T('من 8 الصبح لـ11 بالليل', 'From 8 am to 11 pm')]];
  const steps = [
    [T('التاجر بينشر الأوردر', 'The merchant posts the order'), T(`بيحدد مكان العميل والوزن والمبلغ، وسعر الشحن ${ship} جنيه ثابت لأي مكان`, `They set the customer, weight and total. Shipping is a fixed ${ship} EGP to anywhere`)],
    [T('أقرب مندوب بيوافق', 'The nearest courier accepts'), T('الأولوية للقريب منك عشان سرعة التوصيل', 'The closest one to you comes first, for a faster delivery')],
    [T('المندوب بيستلم الأوردر', 'The courier picks it up'), T('بيدفعلك تمنه كاش وهو بيستلم، أو بيحوّلك لحظة استلام العميل', 'They pay you cash at pickup, or transfer it the moment the customer receives it')],
    [T('العميل بيستلم', 'The customer receives it'), T('متاح معاينة عند الاستلام، ومتاح تسليم جزئي', 'They can inspect it on arrival, and partial delivery is available')]];
  return {
    top: `<section class="fx-n" data-tone="dark" aria-label="${T('أوردرجي بالأرقام', 'ORDERGY in numbers')}"><dl>${nums.map(([n, u, t]) => `<div><dt>${u}${t ? `<small>${t}</small>` : ''}</dt><dd>${n}</dd></div>`).join('')}</dl></section>
<section class="fx" id="steps" data-tone="dark"><div class="fx-c">${hd(T('الأوردر بيوصل في 4 خطوات', 'Delivered in 4 steps'), T('من المحل لباب العميل، وكله من التطبيق', 'From the shop to the door, all from the app'))}</div><ol class="fx-s">${steps.map(([h, p], k) => `<li><i>${k + 1}</i><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></section>`,
    end: `<section class="fx fx-c alt" id="start" data-tone="dark">${hd(T('عندك سؤال قبل ما تبدأ؟', 'A question before you start?'), T('كلّمنا ونساعدك تسجّل وتبعت أول أوردر', 'Talk to us and we will help you sign up and send your first order'))}<div class="bs"><a class="btn" href="https://wa.me/${SITE.whatsapp}" ${NT}>${T('كلّمنا على واتساب', 'Chat on WhatsApp')}</a></div></section>
${siteFoot(l)}` };
};
// قسم الوسايل: بيظهر آخر صفحة المناديب
export const fleet = L => {
  const T = (a, e) => L === 'ar' ? a : e;
  const kg = T('أوردرات في المشوار', 'orders a trip'), veh = [['walk', T('مشي ومواصلات', 'On foot or transit'), V.walk], ['bicycle', T('عجلة', 'Bicycle'), V.bicycle], ['motorcycle', T('موتوسيكل وسكوتر', 'Motorcycle or scooter'), V.motorcycle], ['car', T('عربية وفان', 'Car or van'), V.car], ['truck', T('نقل وتروسيكل', 'Truck or tricycle'), V.truck]];
  return `<section class="fx alt" id="fleet" data-dk><div class="fx-c"><h2>${T('كل وسيلة ليها عدد أوردرات', 'Every ride has its own load')}</h2><p class="fx-p">${T('اشتغل باللي عندك، حتى لو ماشي', 'Work with what you have, even on foot')}</p></div><ul class="fx-v">${veh.map(([k, n, c]) => `<li><svg viewBox="0 0 48 44" aria-hidden="true">${VI[k]}</svg><h3>${n}</h3><p>${T('لحد', 'Up to')} <b>${c}</b> ${kg}</p></li>`).join('')}</ul><p class="fx-w">${T(`شحنة أكتر من ${R.maxKg} كيلو؟ <b>النقل بيبعت سعره، والتاجر يوافق أو يرفض</b>`, `More than ${R.maxKg} kg? <b>Truck couriers send a price, and the merchant accepts or refuses</b>`)}</p></section>`;
};

// آخر الصفحة: أعمدة زي المواقع الكبيرة، وكل لينك مرة واحدة. نفس الفوتر في الرئيسية والتجار والمناديب
export const siteFoot = L => {
  const T = (a, e) => L === 'ar' ? a : e, n = COMMON[L].nav, a = (id, t) => `<li><a href="${id}.html">${t || n[id]}</a></li>`, r = (role, t) => `<li><a href="${SITE.app}?start=register-${role}" ${NT}>${t}</a></li>`;
  const cols = [[T('ابدأ معانا', 'Get started'), r('merchant', T('سجّل كتاجر', 'Sign up as a merchant')) + r('courier', T('انضم كمندوب', 'Join as a courier'))], [T('اعرف أكتر', 'Learn more'), a('how') + a('features') + a('coverage')], [T('الحاسبات', 'Calculators'), a('shipping-calculator') + a('earnings-calculator')], [T('المساعدة', 'Help'), a('faq') + a('contact', T('الشكاوى والتواصل', 'Complaints and contact'))]];
  return `<footer class="sf" data-tone="dark"><div class="sf-c">${cols.map(([h, l]) => `<nav aria-label="${h}"><h3>${h}</h3><ul>${l}</ul></nav>`).join('')}</div><div class="sf-b"><small>© 2026 ORDERGY</small><ul>${a('about')}${a('terms')}${a('privacy')}</ul></div></footer>`;
};
