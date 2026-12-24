// The dashboard bell and messages on the REAL server code: what needs action, reminders for unanswered complaints, the conversation and the reply.
const { world } = require('../e2e/world.js'), fs = require('fs'), path = require('path'), sl = ms => new Promise(r => setTimeout(r, ms)), SHOT = process.env.SHOT;
let bad = 0; const ok = (c, n, d) => { console.log((c ? '✅ ' : '❌ ') + n + (c ? '' : ' · ' + JSON.stringify(d))); c || bad++ };
(async () => {
  const W = await world({ scale: 0, workers: 2 }), id = (await W.order('MER-1')).orderID; await W.accept('COU-1', id);
  await W.api('COU-1', 'courierSubmitComplaint', { orderID: id, title: 'تأخير', category: 'مشكلة مع التاجر', description: 'التاجر اتأخر في تجهيز الأوردر وأنا واقف مستني' }); await W.advance(26 * 60);
  await W.api('MER-1', 'submitComplaint', { category: 'تسوية مالية', reason: 'المبلغ ناقص', description: 'المبلغ اللي وصلني ناقص 50 جنيه' }).catch(() => W.api('MER-1', 'merchantSubmitComplaint', { category: 'تسوية مالية', reason: 'المبلغ ناقص', description: 'المبلغ اللي وصلني ناقص 50 جنيه' }));
  const T = (await W.be.call('authLogin', [{ phone: W.U['ADM-1'].phone, password: 'test1234', role: 'admin' }])).token || await W.token('ADM-1');
  const html = fs.readFileSync(path.join(__dirname, '../../apps-script/Admin.html'), 'utf8').replace(/<\?!?=?[\s\S]*?\?>/g, '');
  for (const [w, h] of [[1280, 860], [390, 844]]) {
    const c = await W.open('MER-1', { noLogin: true, ctx: { viewport: { width: w, height: h }, isMobile: w < 500, deviceScaleFactor: SHOT ? 2 : 1 } }), p = c.page, m = w < 500 ? 'موبايل: ' : '', shot = n => SHOT && p.screenshot({ path: SHOT + (m ? 'm_' : 'd_') + n + '.png' }), E = (f, a) => p.evaluate(f, a);
    await p.unroute('**/*'); await p.route('**/*', r => r.request().url().startsWith('https://ordergy.test/') ? r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html }) : r.abort());
    if (process.env.FONT) await p.addInitScript(fs.readFileSync(process.env.FONT, 'utf8')); await p.addInitScript(t => localStorage.setItem('ORDERGY_ADMIN_TOKEN', t), T);
    await p.goto('https://ordergy.test/'); await p.waitForFunction(() => window.__nvBuilt); await sl(2500);
    const bg = k => E(k => +(document.querySelector('.nv-tb2[data-k="' + k + '"] em') || {}).textContent || 0, k), rows = () => E(() => document.querySelectorAll('#nvNtBox .nt-r').length), wide = () => E(() => document.documentElement.scrollWidth - innerWidth);
    const n0 = await bg('complaints'); ok(n0 === (m ? 1 : 2), m + 'messages icon counts complaints that wait for a reply', n0); if (!m) await shot('home');
    await p.click('.nv-tb2[data-k="notifs"]'); await sl(500); const nt = await E(() => ({ on: document.getElementById('nvs-notifs').classList.contains('on'), h: [...document.querySelectorAll('#nvNtBox .nv-h')].map(x => x.textContent), cm: [...document.querySelectorAll('[data-cm]')].map(b => b.closest('.nt-r').innerText), sk: !!document.querySelector('#nvNtBox .nv-sk'), act: document.querySelectorAll('#nvNtBox [data-act],#nvNtBox [data-go]').length }));
    ok(nt.on && nt.h.length === 2 && !nt.sk && nt.act > 0, m + 'the bell opens: needs action + reminders', nt); ok(await bg('notifs') === await rows(), m + 'bell number = notifications shown', [await bg('notifs'), await rows()]);
    if (!m) ok(nt.cm.length === 2 && /متأخرة/.test(nt.cm[0]) && /من يوم/.test(nt.cm[0]) && !/متأخرة/.test(nt.cm[1]), 'oldest unanswered first, marked late after a day', nt.cm); ok(await wide() <= 0, m + 'no sideways scroll (notifications)', await wide()); await shot('notifs');
    await p.click('[data-cm]'); await sl(1200); const ch = await E(() => ({ on: document.getElementById('nvs-complaints').classList.contains('on'), t: (document.querySelector('.ms-bd') || {}).innerText || '', vis: [...document.querySelectorAll('.cm-tx,[data-send]')].every(e => { const r = e.getBoundingClientRect(); return r.width > 40 && r.bottom <= innerHeight }) }));
    ok(ch.on && /اتراجعت/.test(ch.t) && (m ? /ناقص/ : /واقف مستني/).test(ch.t), m + '"ردّي عليها" opens that conversation and marks it reviewed', ch); ok(ch.vis, m + 'reply box fully on screen', ch); await shot('chat');
    await p.click('[data-send="0"]'); ok(/اكتبي الرد/.test(await p.textContent('.cm-er')), m + 'an empty reply is not sent', ''); await p.fill('.cm-tx', 'راجعنا الموضوع وهنحلها النهارده');
    await p.click('[data-send="' + (m ? 1 : 0) + '"]'); await sl(1500); const af = await E(() => ({ a: (document.querySelector('.ms-b.a') || {}).innerText || '', b: document.querySelector('.ms-hd .nv-badge').textContent, tx: document.querySelector('.cm-tx').value }));
    ok(/النهارده/.test(af.a) && af.b === (m ? 'اتقفلت' : 'اترد عليها') && !af.tx && await bg('complaints') === n0 - 1, m + 'the reply shows in the chat and the count drops', [af, await bg('complaints')]); await shot('sent'); ok(await wide() <= 0, m + 'no sideways scroll (messages)', await wide());
    if (m) { await p.click('[data-bk]'); await sl(200); ok(await E(() => document.querySelector('.ms-ls').offsetHeight > 0 && document.querySelector('.ms-ch').offsetHeight === 0), 'موبايل: back returns to the list', ''); await shot('list') }
    if (m && SHOT) { await p.click('#nvBurger'); await sl(400); await shot('menu'); await E(() => document.getElementById('nvShell').classList.remove('nv-open')); await sl(300) }
    await p.click('.nv-tb2[data-k="notifs"]'); await sl(300); ok(await E(() => document.querySelectorAll('[data-cm]').length) === n0 - 1, m + 'answered complaint leaves the reminders', ''); const er = c.calls.filter(x => x.e).map(x => x.n + ' ' + x.e); ok(!c.errs.length && !er.length, m + 'no errors', [c.errs, er]); await p.close();
  }
  const h = JSON.stringify(await W.api('COU-1', 'courierGetComplaintHistory')); ok(h.includes('هنحلها النهارده'), 'the courier got the reply', ''); process.exit(bad ? 1 : 0)
})().catch(e => { console.log('❌ ' + e.stack); process.exit(1) });
