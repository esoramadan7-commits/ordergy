// The REAL rule for when the courier sees the merchant's number: from acceptance (cancelling = fine) until the order ends, own order only.
const vm = require('vm'), fs = require('fs'), path = require('path'), code = fs.readFileSync(path.join(__dirname, '../../apps-script/Code.js'), 'utf8');
const i = code.indexOf('function senderPhoneVisible_('), c = vm.createContext({}); vm.runInContext(code.slice(i, code.indexOf('\n}', i) + 2), c);
let bad = 0; const T = { TripID: 'T', CourierID: 'C', Status: 'Active' }, v = (o, t) => c.senderPhoneVisible_(Object.assign({ TripID: 'T', CourierID: 'C' }, o), t === undefined ? T : t), ok = (x, m) => { console.log((x ? '✅ ' : '❌ ') + m); x || (bad = 1) };
ok(!v({ Status: 'New' }) && !v({ Status: 'Offering' }), 'hidden before a courier accepts'); ok(v({ Status: 'Assigned' }) && v({ Status: 'PickedUp' }), 'shown from acceptance until the order ends');
ok(!v({ Status: 'Delivered' }) && !v({ Status: 'Cancelled' }) && !v({ Status: 'Returned' }), 'hidden after the end'); ok(!v({ Status: 'Assigned', CourierID: 'X' }) && !v({ Status: 'Assigned', TripID: 'Y' }) && !v({ Status: 'Assigned' }, null) && !v({ Status: 'Assigned' }, Object.assign({}, T, { Status: 'Done' })), 'never for another courier, another trip or a closed trip');
process.exit(bad);
