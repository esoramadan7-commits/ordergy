// The two journeys. Each one is a list of scenes: [piece of film, how long it stays]. Change the order or the length here.
// S = the fixed shipping price. V = the vehicles, drawn by the page itself like the phone (P).
// A sunrise  B the shop  C nearest courier  D pick-up at the shop  E the ride  F many orders, one trip  G delivery  P the phone  Z ending
export const SEG = { A: [0, .11], B: [.112, .25], C: [.25, .366], D: [.368, .438], E: [.442, .546], F: [.55, .655], G: [.658, .748], Z: [.756, .848] };
export const SPAN = .848; // the whole film, first to last picture
export const JOURNEY = {
  merchant: [['A', 1], ['B', 1.2], ['S', 1.35], ['C', 1.3], ['D', 1], ['E', 1.3], ['G', 1.25], ['P', 3], ['Z', 1]],
  courier: [['E', 1.1], ['A', 1.05], ['V', 2.8], ['C', 1.3], ['D', .9], ['F', 1.35], ['G', 1.25], ['P', 3], ['Z', 1]],
};
// real pictures: they replace the film in these scenes (public/photos/<name>.webp, made with tools-photos.mjs).
// FACE = where the person stands across the picture, so phones keep them in the middle
export const PHOTOS = { merchant: { A: 'merchant', B: 'shop', D: 'courier', G: 'customer' }, courier: { E: 'courier', D: 'shop', G: 'customer' } };
// scenes that borrow another piece of film (only pieces without people are used: A the city, C and F the map, Z the night)
export const PIECE = { merchant: { S: 'A', E: 'F' }, courier: {} };
export const USED = ['A', 'C', 'F', 'Z'];
export const FACE = { merchant: '6%', courier: '42%', customer: '45%', shop: '45%' };
// photos that fill the whole screen with an empty wall for the text (mirrored in English)
export const WIDE = ['customer', 'shop'];
export const SCREENS = { merchant: ['m_add', 'm_orders', 'm_order', 'm_notif', 'm_home'], courier: ['c_home', 'c_avail', 'c_trip', 'c_sum', 'c_wallet'] };
export const plan = role => { const l = JOURNEY[role], T = l.reduce((a, s) => a + s[1], 0); let x = 0; return l.map(([seg, w]) => { const a = x / T; x += w; return { seg, piece: PIECE[role][seg] || seg, a, b: x / T, w, photo: PHOTOS[role][seg], film: seg !== 'P' && seg !== 'V' && !PHOTOS[role][seg] } }) };
export const length = role => JOURNEY[role].reduce((a, s) => a + s[1], 0);
