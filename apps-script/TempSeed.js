

// ===== TEMP TEST DATA: Esraa sender account in-transit test orders =====
function esraaTestOrdersSeed_() {
  adminGuard_();
  esraaTestOrdersWipe_();
  var MERCHANT = 'PER-487ED300';
  var now = new Date().toISOString();
  var props = PropertiesService.getScriptProperties();
  var cache = CacheService.getScriptCache();
  var db = getDB_();
  var users = db.getSheetByName('Users');
  var trips = db.getSheetByName('Trips');
  var orders = db.getSheetByName('Orders');
  function hdr(sh){ return sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0]; }
  function rowFrom(headers,obj){ return headers.map(function(h){ return obj[h]!=null?obj[h]:''; }); }
  var defs = [
    {cid:'COU-TSTCAR01', cname:'[تجريبي TEST] مندوب عربية', phone:'1000000091',
     v:{type:'car',brand:'نيسان',model:'صني',color:'فضية',plate:'أ ب ج 1234'},
     trip:'TRP-TSTCAR01', oid:'ORD-TSTCAR01', cust:'[تجريبي TEST] عميل عربية',
     lat:31.2070, lng:30.0482, dlat:31.2084, dlng:30.0516},
    {cid:'COU-TSTMOT01', cname:'[تجريبي TEST] مندوب موتوسيكل', phone:'1000000092',
     v:{type:'motorcycle',brand:'هوندا',model:'CB 150',color:'سوداء',plate:'د هـ و 567'},
     trip:'TRP-TSTMOT01', oid:'ORD-TSTMOT01', cust:'[تجريبي TEST] عميل موتوسيكل',
     lat:31.2055, lng:30.0465, dlat:31.2084, dlng:30.0516},
    {cid:'COU-TSTBIK01', cname:'[تجريبي TEST] مندوب عجلة', phone:'1000000093',
     v:{type:'bicycle',brand:'',model:'',color:'',plate:''},
     trip:'TRP-TSTBIK01', oid:'ORD-TSTBIK01', cust:'[تجريبي TEST] عميل عجلة',
     lat:31.2040, lng:30.0450, dlat:31.2084, dlng:30.0516}
  ];
  var uh=hdr(users), th=hdr(trips), oh=hdr(orders);
  defs.forEach(function(d){
    users.appendRow(rowFrom(uh,{UserID:d.cid,Name:d.cname,Email:'demo-test-'+d.phone+'@example.invalid',Phone:d.phone,Role:'courier',Available:true,Verified:true,CreatedAt:now,UpdatedAt:now,AccountStatus:'Active',IsDemo:true,Balance:0,HeldBalance:0}));
    trips.appendRow(rowFrom(th,{TripID:d.trip,CourierID:d.cid,Status:'Active',CreatedAt:now,AcceptedAt:now,TripName:'[تجريبي TEST] رحلة جارية'}));
    orders.appendRow(rowFrom(oh,{OrderID:d.oid,MerchantID:MERCHANT,CustomerName:d.cust,CustomerPhone:'0100000099'+d.phone.slice(-1),PickupAddress:'[تجريبي] شارع الثورة، العجوزة',DeliveryAddress:'[تجريبي] شارع الأهرام، الجيزة',TotalAmount:250,Status:'PickedUp',CourierID:d.cid,TripID:d.trip,CreatedAt:now,UpdatedAt:now,AssignedAt:now,PickedUpAt:now,TrackToken:(Utilities.getUuid()+Utilities.getUuid()).replace(/-/g,''),DeliveryCode:'1234',DeliveryLat:d.dlat,DeliveryLng:d.dlng,IsDemo:true,ShippingFee:60,DeliveryFee:60}));
    props.setProperty('COURIER_DOSSIER_'+d.cid, JSON.stringify({activatedAt:now,recordApproved:true,vehicle:d.v}));
    cache.put('LOC_'+d.trip, JSON.stringify({lat:d.lat,lng:d.lng,at:now}), 21600);
  });
  var out = defs.map(function(d){return d.oid+' / '+d.cid+' / '+d.v.type;});
  Logger.log('SEEDED: '+out.join(' | '));
  return out;
}

function esraaTestOrdersWipe_() {
  adminGuard_();
  var db = getDB_();
  var props = PropertiesService.getScriptProperties();
  var n = {orders:0,trips:0,users:0,dossiers:0};
  var orders = db.getSheetByName('Orders');
  var ov = orders.getDataRange().getValues();
  for (var i=ov.length-1;i>=1;i--){ if (String(ov[i][0]).indexOf('ORD-TST')===0){ orders.deleteRow(i+1); n.orders++; } }
  var trips = db.getSheetByName('Trips');
  var tv = trips.getDataRange().getValues();
  for (var j=tv.length-1;j>=1;j--){ if (String(tv[j][0]).indexOf('TRP-TST')===0){ trips.deleteRow(j+1); n.trips++; } }
  var users = db.getSheetByName('Users');
  var uv = users.getDataRange().getValues();
  for (var k=uv.length-1;k>=1;k--){ if (String(uv[k][0]).indexOf('COU-TST')===0){ users.deleteRow(k+1); n.users++; } }
  ['COU-TSTCAR01','COU-TSTMOT01','COU-TSTBIK01','COU-TSTWLK01'].forEach(function(id){ props.deleteProperty('COURIER_DOSSIER_'+id); n.dossiers++; });
  Logger.log('WIPED: '+JSON.stringify(n));
  return n;
}
// ===== END TEMP TEST DATA =====

// touch

// One-shot: add the PayoutName header column to the Users sheet. Safe to re-run.
// One-shot: host the approved assistant robot asset as a public Drive file. Safe to re-run (skips if logged id exists).
// One-shot: seed a test TRUCK courier + active trip + PickedUp order for layout verification. Safe to re-run (replaces rows).
// One-shot owner audit: verify dispatch route ordering + mid-trip insertion with live code on the seeded truck trip.
// DEMO ONLY: gives the demo courier an Active trip with two demo orders (one Assigned, one PickedUp) and a demo location, so the map screens can be checked. Never touches real data.
// DEMO ONLY diagnostic: logs what courierTripRoute would build for the demo courier's active trip.
