// Load on the isolated copy (real server code, Apps Script-like costs per operation): node tools/e2e/stress.js   → JSON to $OUT
const { world, PW } = require('./world'), fs = require('fs'), S = process.env.OUT || '/tmp', pc = (a, p) => a.length ? a.slice().sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * p))] : 0;
(async () => {
  const W = await world({ scale: +(process.env.SCALE || 1), workers: 30 }), T = W.be.T, out = [], N = 20;
  await W.be.x(`(function(){var u=readTable_('Users'),c=u.find(function(x){return x.UserID==='COU-1'}),m=u.find(function(x){return x.UserID==='MER-1'}),P=PropertiesService.getScriptProperties(),d=P.getProperty('COURIER_DOSSIER_COU-1');for(var i=0;i<${N};i++){var a=Object.assign({},c,{UserID:'SC-'+i,Phone:'0109000'+(1000+i),Email:'sc'+i+'@example.invalid',Name:'مندوب '+i,ReferralCode:'SC'+i});delete a._row;appendStrict_('Users',a);d&&P.setProperty('COURIER_DOSSIER_SC-'+i,d);var b=Object.assign({},m,{UserID:'SM-'+i,Phone:'0108000'+(1000+i),Email:'sm'+i+'@example.invalid',Name:'تاجر '+i,ReferralCode:'SM'+i});delete b._row;appendStrict_('Users',b)}})()`);
  const cs = [], ms = []; for (let i = 0; i < N; i++) { cs.push(['SC-' + i, '0109000' + (1000 + i), 'courier']); ms.push(['SM-' + i, '0108000' + (1000 + i), 'merchant']) }
  const all = async (name, jobs) => { const t0 = Date.now(), c0 = T.calls.length, r = await Promise.all(jobs.map(async f => { const t = Date.now(); try { const v = await f(); return { ms: Date.now() - t, v } } catch (e) { return { ms: Date.now() - t, e: e.message } } })); const o = { name, n: jobs.length, ok: r.filter(x => !x.e && !(x.v && x.v.success === false)).length, errs: [...new Set(r.filter(x => x.e || x.v && x.v.success === false).map(x => (x.e || x.v.message || 'refused').slice(0, 90)))], p50: pc(r.map(x => x.ms), .5), p95: pc(r.map(x => x.ms), .95), total: Date.now() - t0, props: T.calls.slice(c0).reduce((s, x) => s + Object.entries(x.stat || {}).filter(([k]) => /^pr\./.test(k)).reduce((a, [, v]) => a + v, 0), 0) }; out.push(o); console.log(JSON.stringify(o)); return r };
  W.be.lat.scale = 1; const tk = {};
  (await all('دخول في نفس اللحظة', [...cs, ...ms].map(([id, phone, role]) => async () => { const r = await W.be.call('authLogin', [{ phone, password: PW, role }]); tk[id] = r.token; return r }))); Object.keys(tk).forEach(k => { W.U[k] = { id: k, at: W.P.shop } });
  const api = (id, fn, a) => W.be.call(fn, [{ token: tk[id], ...a }], id);
  // the world's own order helper, with the new merchants' sessions
  const wt = W.api; W.api = (id, fn, a = {}) => tk[id] ? api(id, fn, a) : wt(id, fn, a);
  const od = await all('أوردرات في نفس اللحظة', ms.map(([id]) => () => W.order(id))); const ids = od.filter(x => x.v && x.v.orderID).map(x => x.v.orderID);
  out[out.length - 1].unique = new Set(ids).size === ids.length && W.be.rows('Orders').length === ids.length;
  // everyone sees the offers, then all of them press accept on the SAME order
  const p = W.P.shop; W.be.x('1'); const of = await all('فتح الأوردرات المتاحة', cs.map(([id]) => () => api(id, 'courierGetAvailableOrders', { lat: p[0], lng: p[1], locAt: W.be.now() })));
  const f = of.map(x => ((x.v || {}).offers || []).find(o => o.orderIDs.map(String).includes(ids[0]))); const go = cs.map(([id], i) => [id, f[i]]).filter(x => x[1]);
  out[out.length - 1].blocked = [...new Set(f.map(x => x ? x.blocked || x.blockedReason || (x.proposalID ? '' : JSON.stringify(Object.keys(x))) : 'none'))]; console.log(out[out.length - 1].blocked);
  if (go.length) { await all('مندوبين بيقبلوا نفس الأوردر', go.map(([id, o]) => () => W.takeOffer(id, o, p))); const r = W.be.row('Orders', 'OrderID', ids[0]), tr = W.be.rows('Trips').filter(t => JSON.stringify(t).includes(ids[0])); Object.assign(out[out.length - 1], { winner: r.CourierID, trips: tr.length }) }
  await all('تحديث لحظي لكل المستخدمين', [...cs, ...ms].map(([id]) => () => api(id, 'ogLiveDelta', {})));
  const w1 = await all('نفس الأوردر بيتبعت 10 مرات', Array.from({ length: 10 }, () => () => W.order('SM-1', { clientRequestID: 'dupdupdup123' }))); out[out.length - 1].created = new Set(w1.filter(x => x.v && x.v.orderID).map(x => x.v.orderID)).size;
  fs.writeFileSync(S + '/stress.json', JSON.stringify(out)); await W.close(); process.exit()
})().catch(e => { console.log('ERR ' + e.stack.slice(0, 500)); process.exit(1) });
