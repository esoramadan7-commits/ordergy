// ============================================================
//  كل الأرقام والروابط في مكان واحد. غيّر هنا بس، والموقع كله بيتغير.
//  Numbers and links used everywhere on the site.
// ============================================================
export const SITE = {
  // رابط التطبيق الحالي: كل زراير التسجيل والدخول بتفتحه
  app: 'https://script.google.com/macros/s/AKfycbx9kmmqqFTGaGXFjXY1XXjjDfLvAcCH6c9ctxHkA4DE7qku6je4f2jts4a4Z7eYQra_dQ/exec',
  // رابط تحميل التطبيق: سيبه فاضي لحد ما يبقى فيه لينك حقيقي، والزرار هيظهر لوحده لما تحطه
  download: '',
  // رقم واتساب الدعم (من غير +)
  whatsapp: '201043205933',
  // الدومين النهائي: بيتستخدم في محركات البحث
  domain: 'https://ordergy.pages.dev',
};
export const PRICE = {
  ship: 100,        // سعر الشحن العادي
  baseKg: 3,        // الوزن اللي السعر ده بيشمله
  extraKg: 20,      // سعر كل كيلو زيادة
  maxKg: 20,        // أقصى وزن للأوردر العادي
  vip: 200,         // الأوردر العاجل
  courierPct: 80,   // نصيب المندوب من الشحن %
  freeOrders: 5,    // أول أوردرات للمندوب من غير عمولة
  returnFee: 75, returnPlatform: 15,   // رسوم المرتجع كلها، ونصيب المنصة منها
  fine: 20,         // غرامة الإلغاء بعد القبول / الانتظار
  bonus: 100, bonusOrders: 15,        // بونص اليوم
  referral: 1,      // مكافأة الإحالة لكل أوردر
  maxValue: 10000,  // أقصى قيمة للشحنة
};
// أقصى عدد أوردرات في الرحلة لكل وسيلة
export const VEHICLES = { motorcycle: 10, car: 10, truck: 10, tricycle: 10, bicycle: 5, walk: 3 };
