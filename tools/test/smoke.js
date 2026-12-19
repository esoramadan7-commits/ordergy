const L = require('./lib');
(async () => { const t = await L.open(); await L.loginCourier(t); try { await L.homeReady(t) } catch (e) { console.log('home not ready', e.message.split('\n')[0]) }
 console.log(await t.page.evaluate(() => ({ main: !!document.getElementById('courierMain'), earn: !!document.getElementById('ogEarn26'), errs: window.__errs.slice(0, 5), tab: window.courierState && courierState.tab })));
 console.log(t.srv.st.calls.map(c => c.name+(c.batched?'*':'')).join(','), 'UNMOCKED', [...t.srv.st.unmocked]); await t.page.screenshot({ path: '/tmp/smoke.png' }); await t.close() })();
