// The social links: one save on the dashboard feeds the web site (?site=links) and the apps.
const { world } = require('../e2e/world.js'); let bad = 0; const ok = (c, n, d) => { console.log((c ? '✅ ' : '❌ ') + n + (c ? '' : ' · ' + JSON.stringify(d))); c || bad++ };
(async () => {
  const W = await world({ scale: 0, workers: 1 }), site = async () => { const r = await W.be.call('doGet', [{ parameter: { site: 'links' } }]).catch(e => ({ e: e.message })); return r }, get = async () => (await W.be.call('ogSiteData', [])).links;
  const A = (d) => W.api('ADM-1', 'adminPanelSaveSiteData', d), err = p => p.then(() => '', e => e.message); let L = await get();
  ok(/facebook/.test(L.facebook) && /instagram/.test(L.instagram) && /tiktok/.test(L.tiktok) && L.linkedin === 'https://linkedin.com/company/ordergy', 'defaults: all four pages, LinkedIn included', L);
  await A({ links: { facebook: 'facebook.com/new', whatsapp: '٠١٠٤٣٢٠٥٩٣٣', linkedin: 'https://www.linkedin.com/company/ordergy' } }); L = await get();
  ok(L.facebook === 'https://facebook.com/new' && L.whatsapp === 'https://wa.me/201043205933' && /linkedin/.test(L.linkedin) && /instagram/.test(L.instagram), 'saved links reach the apps, a phone number becomes a WhatsApp link', L);
  ok(/واتساب/.test(await err(A({ links: { whatsapp: '123' } }))) && !!(await err(A({ links: { linkedin: 'javascript:alert(1) x' } }))), 'bad number or bad link is refused', '');
  for (const [u, sel] of [['COU-1', '#courierPage .og-soc'], ['MER-1', '.og-soc']]) { const c = await W.open(u, {}), p = c.page; await p.waitForTimeout(2500);
    const r = await p.evaluate(([l, u]) => { window.OG_SITE = { links: l }; const h = ogSocX(); window.OG_SITE = { links: { whatsapp: '"><img>', linkedin: '' } }; const h2 = ogSocX(); const f = [...document.scripts].map(s => s.textContent).filter(t => /class="og-soc"/.test(t) && /ogSocX\?ogSocX\(\)/.test(t)).length; return { n: (h.match(/<a /g) || []).length, wa: h.includes('wa.me/201043205933'), li: h.includes('linkedin.com/company'), bad: h2, f } }, [L, u]);
    ok(r.n === 2 && r.wa && r.li && r.bad === '' && r.f > 0 && !c.errs.length, u + ': WhatsApp and LinkedIn icons only with a real link', [r, c.errs]); await p.close() }
  process.exit(bad ? 1 : 0)
})().catch(e => { console.log('❌ ' + e.stack); process.exit(1) });
