// صفحة التاجر: مميزات بس (كلام Esraa بالنص)، مجسم لكل ميزة على خط أفقي متموّج. لفّات المجسمات من tools-objects
import { SITE, PRICE as R } from '../content/site.js'; import { foot } from './biz.mjs';
const N = { scooter: [27, 1100], inspect: [25, 800], partial: [25, 800], price: [25, 800] };
if (R.ship !== 100) throw new Error('السعر اتغير: لازم مجسم «100 ج» يترندر من جديد (tools-objects/obj.py price)');
export const ob = L => {
  const T = (a, e) => L === 'ar' ? a : e, cta = `<a class="bz-b" href="${SITE.app}?start=register-merchant" target="_blank" rel="noopener">${T('سجّل كتاجر', 'Sign up as a merchant')}</a>`;
  const obj = (k, alt, c = '') => { const [n, s] = N[k.split('-')[0]] || [25, 760]; return `<div class="ob-o ${c}" data-k="${k}" data-n="${n}" role="img" aria-label="${alt}"><img src="@/new/ob/${k}/${String(n >> 1).padStart(2, '0')}.webp" alt="" width="${s}" height="${s}" ${c ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"><canvas width="${s}" height="${s}"></canvas></div>` };
  const S = [
    ['price-' + L, T('100 جنيه', '100 EGP'), T('سعر شحن ثابت', 'One fixed shipping price'), T('لأي مكان', 'Wherever it goes')],
    ['money', T('فلوس', 'Money'), T('دفع مقدم من المندوب', 'Paid upfront by the courier'), T('أو تحصيل لحظي لحظة استلام العميل', 'Or collected the moment your customer receives it')],
    ['pin', T('دبوس على خريطة', 'A pin on a map'), T('تتبع مباشر', 'Live tracking'), T('على الخريطة لايف', 'On the map, as it moves')],
    ['inspect', T('كرتونة مفتوحة وعدسة', 'An open box and a magnifier'), T('متاح معاينة', 'Inspection available'), ''],
    ['partial', T('كراتين استلمها العميل وكرتونة راجعة', 'Boxes kept and one box returned'), T('متاح تسليم جزئي', 'Partial delivery available'), '']];
  // أنواع الأوردر زي ما هي في التطبيق، والأسعار من content/site.js
  const kinds = [['<path d="M4 8 12 4l8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>', 'Standard', T(`${R.ship} جنيه لحد ${R.baseKg} كيلو`, `${R.ship} EGP up to ${R.baseKg} kg`), T('التوصيل العادي', 'Everyday delivery')], ['<path d="M13 3 5 13.500h6L10 21l8-10.500h-6z"/>', 'VIP', T(`${R.vip} جنيه لحد ${R.baseKg} كيلو`, `${R.vip} EGP up to ${R.baseKg} kg`), T('للأوردر المستعجل', 'For urgent orders')], ['<path d="M2.500 6h11v10h-11zM13.500 9.500h4l4 3.500v3h-8M6.500 18.500a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600M17 18.500a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600"/>', 'Heavy Cargo', T(`أكتر من ${R.maxKg} كيلو`, `Over ${R.maxKg} kg`), T('المناديب بيبعتوا سعرهم وإنت تختار', 'Couriers send prices, you choose')]];
  const types = `<div class="ob-y"><div class="ob-t"><h2>${T('أنواع الأوردرات', 'Order types')}</h2><ul>${kinds.map(([i, n, p, d]) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg><h3 lang="en" dir="ltr">${n}</h3><b>${p}</b><p>${d}</p></li>`).join('')}</ul></div></div>`;
  return `<div class="bz ob"><section class="ob-w" aria-label="${T('مميزات أوردرجي للتجار', 'ORDERGY features for merchants')}"><div class="ob-p"><div class="ob-k"><svg class="ob-c" aria-hidden="true"><path/><path/></svg><div class="ob-h"><div class="ob-t in"><h1>${T('من بابك لباب عميلك', 'From your door to theirs')}</h1>${cta}</div>${obj('scooter-' + L, T('سكوتر أوردرجي', 'The ORDERGY scooter'), 'ob-big')}</div>
${S.map(([k, alt, h, p], q) => `${q === 1 ? types : ''}<div class="ob-s"><div class="ob-t"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>${obj(k, alt)}</div>`).join('')}</div></div></section>${foot(L, cta, T)}</div>`;
};
