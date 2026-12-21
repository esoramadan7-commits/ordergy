// Screenshot of the "what happened with the customer" card. node tools/test/shot-outcome.js out.png [kind-to-pick]
const L=require('./lib.js');(async()=>{const t=await L.open({});await L.loginCourier(t);
const o=t.srv.st.fx.open.trips.trips[0].orders[1];await L.homeReady(t);
const r=await t.page.evaluate(([id,k])=>{const o=courierState.trips.trips.flatMap(x=>x.orders).find(x=>x.OrderID===id);o.Status='PickedUp';courierOutcomeOpen(id);if(k)document.querySelector('.ogoc-o[data-k='+k+']').click();const m=document.getElementById('courierFormModal');return [m.outerHTML.slice(0,1500),JSON.stringify(o).slice(0,1500)]},[o.OrderID,process.argv[3]||'']);
if(process.env.V)console.log(r.join('\n\n'));await t.page.waitForTimeout(500);await t.page.screenshot({path:process.argv[2]});process.exit()})();
