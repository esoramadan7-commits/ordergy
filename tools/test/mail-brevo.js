// Code emails: Brevo when a key is saved, Google's mail without one and whenever Brevo fails; the key never comes back to the page.
const { world } = require('../e2e/world.js'); let bad = 0; const ok = (c, n, d) => { console.log((c ? '✅ ' : '❌ ') + n + (c ? '' : ' · ' + JSON.stringify(d))); c || bad++ };
(async () => {
  const W = await world({ scale: 0, workers: 1 }), K = 'xkeysib-' + 'a1b2c3d4'.repeat(6), A = (f, d) => W.api('ADM-1', f, d || {}), err = p => p.then(() => '', e => e.message);
  let seen = null; const net = (code, body) => { seen = null; W.be.T.net = q => /api\.brevo\.com/.test(q.url) ? (seen = q, { code: code || 500, body: JSON.stringify(body || {}) }) : null }, last = () => seen && { p: seen.url.split('/v3/')[1], b: seen.payload ? JSON.parse(seen.payload) : null };
  const send = () => W.be.x(`ogMailSend_('to@example.invalid','عنوان','كود 123456','<b>123456</b>')`), mails = () => W.be.T.mail.length;
  net(201); let n = mails(); ok(await send() === 'google' && mails() === n + 1 && !(last()), 'no key: Google sends and Brevo is not called', '');
  ok(/xkeysib/.test(await err(A('adminPanelMailKeySave', { key: 'abc' }))), 'a wrong-looking key is refused', '');
  net(401, { message: 'Key not found' }); ok(/رفضت/.test(await err(A('adminPanelMailKeySave', { key: K }))), 'a rejected key is not saved', '');
  net(401, { message: 'We have detected you are using an unrecognised IP address' }); ok(/Authorised IPs/.test(await err(A('adminPanelMailKeySave', { key: K }))), 'the IP lock is explained', '');
  net(200, { senders: [{ email: 'x@example.invalid', active: false }] }); ok(/مرسل/.test(await err(A('adminPanelMailKeySave', { key: K }))) && !(await A('adminPanelMailKeyStatus')).saved, 'an unconfirmed sender is refused and nothing is saved', '');
  net(200, { senders: [{ email: 'from@example.invalid', active: true }] }); let r = await A('adminPanelMailKeySave', { key: K }); ok(r.saved && r.sender === 'from@example.invalid' && !JSON.stringify(r).includes(K), 'saved, and the key does not come back', r);
  net(201, { messageId: 'x' }); n = mails(); ok(await send() === 'brevo' && mails() === n, 'with a key Brevo sends, not Google', ''); r = last(); ok(r.p === 'smtp/email' && r.b.to[0].email === 'to@example.invalid' && r.b.sender.email === 'from@example.invalid' && /123456/.test(r.b.htmlContent), 'the message is complete', r);
  for (const c of [429, 500]) { net(c); n = mails(); ok(await send() === 'google' && mails() === n + 1, 'Brevo ' + c + ': Google sends instead', '') } ok((await A('adminPanelMailKeyStatus')).error, 'the panel shows the last failure', '');
  ok(await err(W.api('MER-1', 'adminPanelMailKeySave', { key: '' })) && await err(W.api('COU-1', 'adminPanelMailKeyStatus', {})), 'admin only', '');
  r = await A('adminPanelMailKeySave', { key: '' }); ok(!r.saved, 'removing the key', r); await W.close(); process.exit(bad ? 1 : 0)
})().catch(e => { console.log('❌ ' + e.stack); process.exit(1) });
