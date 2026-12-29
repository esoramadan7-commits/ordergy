// The CRM pages of the dashboard on the REAL server code: every page opens, the buttons save on the server and survive a reload, a limited role sees only its own systems.
const { world } = require('../e2e/world.js'), S0 = require('../e2e/seed.js'), fs = require('fs'), path = require('path'), sl = ms => new Promise(r => setTimeout(r, ms)), SHOT = process.env.SHOT;
let bad = 0; const ok = (c, n, d) => { console.log((c ? '✅ ' : '❌ ') + n + (c ? '' : ' · ' + JSON.stringify(d))); c || bad++ };
(async () => {
  const W = await world({ scale: +process.env.SCALE || 0, workers: 2 }); await (S0.seed || S0)(W, 'MER-1', 'COU-1');
  await W.api('MER-1', 'submitComplaint', { category: 'تسوية مالية', reason: 'المبلغ ناقص', description: 'المبلغ ناقص 50 <b>جنيه</b>' }).catch(e => console.log('⚠️ complaint: ' + e.message));
  const T = await W.token('ADM-1'), html = fs.readFileSync(path.join(__dirname, '../../apps-script/Admin.html'), 'utf8').replace(/<\?!?=?[\s\S]*?\?>/g, '');
  const open = async (w, h, tok, hash = '') => {
    const c = await W.open('MER-1', { noLogin: true, ctx: { viewport: { width: w, height: h }, isMobile: w < 500, deviceScaleFactor: SHOT ? +process.env.DPR || 1 : 1 } }), p = c.page; await p.unroute('**/*');
    await p.route('**/*', r => r.request().url().startsWith('https://ordergy.test/') ? r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html }) : r.abort()); c.dlg = []; p.on('dialog', d => { c.dlg.push(d.message()); d.accept() });
    if (process.env.FONT) await p.addInitScript(fs.readFileSync(process.env.FONT, 'utf8')); await p.addInitScript(t => { if (!window.name) { window.name = 'x'; localStorage.clear(); localStorage.setItem('ORDERGY_ADMIN_TOKEN', t) } }, tok);
    await p.goto('https://ordergy.test/' + hash); await p.waitForFunction(() => window.__nvBuilt && crmHost.shadowRoot.querySelector('#page h1'), null, { timeout: 15000 }); await sl(SHOT ? 2300 : 300); return c;
  };
  const c = await open(1440, 900, T), p = c.page, E = (f, a) => p.evaluate(f, a), page = () => E(() => { const r = crmHost.shadowRoot.querySelector('#page'); return { h: (r.querySelector('h1') || {}).textContent || '', t: r.innerText, bad: (r.innerText.match(/undefined|NaN|\[object|Invalid|Infinity/) || [''])[0], sc: document.documentElement.scrollWidth - innerWidth } });
  const over = () => E(() => crmOver.shadowRoot.querySelector('#ov').innerText), toast = () => E(() => crmOver.shadowRoot.querySelector('#toast').innerText), act = (a, r = 'crmHost') => p.locator(`#${r} [data-a="${a}"]`).first().click();
  const fill = async (o, sub = true) => { for (const k in o) { const f = p.locator(`#crmOver [name="${k}"]`); (await f.evaluate(e => e.tagName)) === 'SELECT' ? await f.selectOption(o[k]) : await f.fill(o[k]) } if (sub) await p.locator('#crmOver form [type=submit],#crmOver form .btn.p').first().click(); await sl(900) };
  const shot = (n, q = p) => SHOT && q.screenshot({ path: SHOT + n + '.png' });
  ok((await page()).h.includes('أهلًا'), 'the first page is what needs doing today', await page());
  const keys = await E(() => crm.nav.flatMap(g => g[2].map(x => x[0]))), wrong = [];
  for (const k of keys) { await E(k => go('crm-' + k), k); await sl(120); const r = await page(); if (!r.h || r.bad || r.sc > 0 || r.t.length < 40) wrong.push(k + JSON.stringify({ ...r, t: r.t.slice(0, 80) })); await shot('d_' + k) }
  ok(!wrong.length, 'all ' + keys.length + ' pages open with clean numbers', wrong);
  // profile, note, call, tag, owner
  await E(() => crm.t.D.acc('MER-1')); await sl(150); let r = await page(); ok(/01\d{9}/.test(r.t) && !r.bad && r.t.includes('المبلغ ناقص 50 <b>جنيه</b>'), 'the full profile shows contact, orders and complaints as plain text', r.t.slice(0, 400)); await shot('d_acc_m');
  await p.locator('#crmHost #nt').fill('ملاحظة <img src=x onerror=alert(1)>'); await act('nsave:MER-1'); await sl(900); r = await page(); ok(r.t.includes('ملاحظة <img'), 'a note is saved and shown as text', await toast());
  await act('call:MER-1'); await fill({ r: 'رد ومهتم', n: 'هيبدأ بكرة', d: '1' }); ok(/اتسجلت/.test(await toast()), 'a call is logged with a follow-up', await toast());
  await act('tag:MER-1'); await fill({ t: 'مهم' }); await act('own:MER-1'); await fill({}); await E(() => crm.t.D.acc('COU-1')); await sl(150); r = await page(); ok(!r.bad && /المستندات/.test(r.t), 'the courier profile opens', r); await shot('d_acc_c');
  // leads
  await E(() => go('crm-pipem')); await act('lnew:l'); await fill({ nm: 'محل النور', ph: '01055501234', zone: 'المعادي' }); await act('lnew:l'); await fill({ nm: 'تاني', ph: '01055501234', zone: 'x' }); ok(/مسجل قبل كده/.test(await toast()), 'the same phone is not added twice', await toast());
  const lead = await E(() => crm.t.LEAD[0].id); await E(id => { crm.t.S.arg = ''; go('crm-pipem'); crm.t.D.move(id) }, lead); await fill({ s: 'مهتم' }); ok(await E(() => crm.t.LEAD[0].stg) === 'مهتم', 'a lead moves to another stage', await toast());
  await E(id => crm.t.D.move(id), lead); await fill({ s: 'نشط' }); ok(/لوحدها/.test(await toast()), 'a stage that comes from real orders cannot be set by hand', await toast()); await E(() => crm.t.page()); await shot('d_pipem2');
  // tasks, tickets, rules, settings
  await E(() => go('crm-tasks')); await p.locator('#crmHost [data-a^="tnew"]').first().click(); await fill({ nm: 'مهمة تجربة' }); const task = await E(() => crm.t.TASK.find(t => t.nm === 'مهمة تجربة').id); await E(id => crm.t.D.tdone(id), task); await fill({ r: 'تمت' }); ok(await E(id => crm.t.TASK.find(t => t.id === id).st, task) === 'خلصت', 'a task is created and finished', await toast()); await shot('d_tasks2');
  await E(() => crm.t.D.tknew('COU-1')); await fill({}); ok(/اتعملت/.test(await toast()), 'a manual ticket is opened', await toast()); await shot('d_ticket');
  await E(() => crm.t.D.close()); await E(() => go('crm-tickets')); const cm = (W.be.rows('Complaints') || [])[0]; if (cm) { await E(id => crm.t.D.tkend(id), cm.ComplaintID); await fill({ res: 'حوّلنالك الفرق' }); const h = JSON.stringify(W.be.rows('Complaints')); ok(h.includes('حوّلنالك الفرق'), 'solving a real complaint sends the reply to its owner', await toast()) } else ok(false, 'the test data has a complaint', 0);
  await E(() => go('crm-auto')); await act('rex'); await sl(900); await p.locator('#crmHost [data-a^="rtog"]').first().click(); await sl(700); await act('run'); await sl(1200); ok(/اتنفذ|مفيش جديد/.test(await toast()), 'rules are added, switched on and run', await toast()); await shot('d_auto2');
  await E(() => go('crm-seg')); await p.locator('#crmHost [data-r="vip"]').fill('3'); await p.locator('#crmHost [data-r="vip"]').press('Tab'); await sl(900); ok(/اتحدّثت/.test(await toast()), 'a segment limit is changed', await toast());
  // search
  await p.click('#nvFind'); await p.locator('#crmOver #pq').fill('01055501234'); await sl(200); ok((await over()).includes('محل النور'), 'the search finds a person by phone', await over()); await shot('d_find'); await p.keyboard.press('Escape'); await p.click('#nvAdd'); await sl(100); ok(/تذكرة/.test(await over()), 'quick add opens', await over()); await p.keyboard.press('Escape');
  await E(() => go('crm-orders')); await p.locator('#crmHost [data-a^="ord:"]').first().click(); await sl(700); ok(/المسار/.test(await over()) && /العنوان/.test(await over()), 'the order card shows the real times and address', await over()); await shot('d_ord'); await p.keyboard.press('Escape');
  await p.reload(); await p.waitForFunction(() => window.__nvBuilt && crmHost.shadowRoot.querySelector('#page h1')); await E(() => crm.t.D.acc('MER-1')); await sl(200); r = await page(); ok(r.t.includes('مهم') && r.t.includes('ملاحظة <img') && r.t.includes('هيبدأ بكرة'), 'everything is still there after opening again', r.t.slice(0, 500)); await shot('d_acc_m2');
  await E(() => go('crm-audit')); r = await page(); ok(/محل النور/.test(r.t) && /مهتم/.test(r.t), 'the log has who, before and after', r.t.slice(0, 300)); await shot('d_audit2');
  // phone
  const m = await open(390, 844, T), mw = []; for (const k of keys) { await m.page.evaluate(k => go('crm-' + k), k); await sl(100); const x = await m.page.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (x > 0) mw.push(k + x); await shot('m_' + k, m.page) } await m.page.evaluate(() => crm.t.D.acc('MER-1')); await sl(150); await shot('m_acc', m.page);
  const mx = await m.page.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(!mw.length && mx <= 0, 'on a phone nothing goes out of the screen', [mw, mx]); await m.page.click('#nvBurger'); await sl(350); await shot('m_menu', m.page);
  // a limited role
  await W.be.x("authUpdateUser_('MER-2',{Role:'admin'})"); const t2 = (await W.be.call('authLogin', [{ phone: W.U['MER-2'].phone, password: 'test1234', role: 'admin' }])).token; await W.api('ADM-1', 'adminCrmSave', { ops: [{ k: 'staff', id: 'MER-2', set: { job: 'مبيعات' } }] });
  const s = await open(1440, 900, t2), sp = s.page; await sl(1200); const vis = await sp.evaluate(() => [...document.querySelectorAll('.nv-ni[data-k]')].filter(b => !b.hidden && !b.closest('.nv-g').hidden).map(b => b.dataset.k)); ok(vis.includes('crm-merchants') && !vis.some(k => /money|ledger|dues|wallets|roles|audit|recharge|settings|orders|^home|bonus/.test(k)), 'sales sees only its own pages', vis);
  await sp.evaluate(() => go('crm-money')); await sl(150); ok(!/ربح|ج\.م/.test(await sp.evaluate(() => crmHost.shadowRoot.querySelector('#page').innerText)), 'and no money', ''); ok(!s.dlg.length, 'no error windows for a limited role', s.dlg); await shot('d_sales', sp);
  await E(() => logout()); await sl(300); ok(await E(() => !crmHost.shadowRoot.querySelector('#page').innerText && !Object.keys(crm.t.A).length), 'signing out clears the data from the page', '');
  const er = [c, m].flatMap(x => x.calls.filter(y => y.e).map(y => y.n + ' ' + y.e)); ok(!er.filter(x => !/مسجل قبل كده/.test(x)).length, 'no server errors', er); ok(![c, m, s].some(x => x.errs.length), 'no JS errors', [c, m, s].map(x => x.errs)); ok(!c.dlg.length, 'no pop-up from saved text', c.dlg);
  await W.close?.(); process.exit(bad ? 1 : 0)
})().catch(e => { console.log('❌ ' + e.stack); process.exit(1) });
