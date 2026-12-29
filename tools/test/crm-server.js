// The CRM on the REAL server code: who may read and write what, the log, the rules act once, and staff roles.
const {world}=require('../e2e/world.js'),seed=require('../e2e/seed.js');
let bad=0;const ok=(c,n,d='')=>{console.log((c?'✅ ':'❌ ')+n+(c?'':' · '+JSON.stringify(d)));c||bad++};
(async()=>{const W=await world({scale:0});await (seed.seed||seed)(W,'MER-1','COU-1');await W.api('MER-1','submitComplaint',{category:'تسوية مالية',reason:'المبلغ ناقص',description:'المبلغ ناقص 50 جنيه'});
const G=async()=>JSON.parse(await W.api('ADM-1','adminCrmGet')),sv=(...ops)=>W.api('ADM-1','adminCrmSave',{ops}),f=(id,fn,a)=>W.fail(id,fn,a);
let g=await G();ok(g.M.length>=2&&g.C.length>=4&&g.O.length>5&&g.U.length,'reads real people and orders');
ok(!W.be.T.sheets.CrmItems,'reading alone creates no sheet');
for(const u of ['MER-1','COU-1'])for(const fn of ['adminCrmGet','adminCrmSave','adminCrmRun','adminCrmRules'])ok(await f(u,fn,{ops:[{k:'note',id:'MER-1',txt:'x'}]}),u+' blocked from '+fn);
let r=await sv({k:'lead',set:{nm:'محل تجربة',ph:'01099990001',stg:'محتمل',owner:'ADM-1'}});ok(r.made[0].id,'lead created',r);
ok(/مسجل قبل/.test(await f('ADM-1','adminCrmSave',{ops:[{k:'lead',set:{nm:'x',ph:'01099990001'}}]})),'same phone refused');
await sv({k:'lead',id:r.made[0].id,set:{stg:'مهتم'}},{k:'note',id:'MER-1',txt:'ملاحظة'},{k:'prof',id:'MER-1',set:{owner:'ADM-1',tags:['مهم']}});
await sv({k:'task',set:{nm:'كلمه',a:'MER-1',due:W.be.now()+30*6e4,rem:60}});
g=await G();ok(g.LEAD[0].stg==='مهتم'&&g.M.find(x=>x.id==='MER-1').tags[0]==='مهم','changes come back');
ok(g.LOG.some(l=>l.f==='محتمل'&&l.to==='مهتم'),'log keeps before and after',g.LOG);
for(const [o,n] of [[{k:'zz',set:{}},'unknown kind'],[{k:'prof',id:'MER-1',set:{hack:1}},'unknown field'],[{k:'prof',id:'MER-1',set:{owner:'COU-1'}},'owner not staff'],[{k:'staff',id:'ADM-1',set:{job:'مبيعات'}},'last manager kept'],[{k:'lead',id:'L-NO',set:{stg:'x'}},'missing record']])ok(await f('ADM-1','adminCrmSave',{ops:[o]}),'refused: '+n);
await sv({k:'rule',set:{tr:'zero',v:0,ac:'task',by:'ADM-1',on:1}},{k:'rule',set:{tr:'due',v:0,ac:'notify',by:'ADM-1',on:1}});
const a=await W.api('ADM-1','adminCrmRun'),b=await W.api('ADM-1','adminCrmRun');ok(a.done>0&&b.done===0&&b.skipped===a.done,'rules act once',[a,b]);
await W.be.x('crmSweep_()');const p1=W.be.T.push.length;await W.be.x('crmSweep_()');ok(W.be.T.push.length===p1,'reminder is sent once');
ok(W.be.T.push.every(p=>!/crm-/.test(JSON.stringify(p))||p.token.includes('ADM')),'CRM pushes go to staff only');
// a second admin with a limited role
await W.be.x("authUpdateUser_('MER-2',{Role:'admin'})");await W.be.x("PropertiesService.getScriptProperties()");
const t=await W.be.call('authLogin',[{phone:W.U['MER-2'].phone,password:'test1234',role:'admin'}]);ok(t.token,'second admin signs in',t);
if(t.token){const as=(fn,a={})=>W.be.call(fn,[{token:t.token,...a}],'MER-2').then(x=>({x}),e=>({e:e.message}));
await sv({k:'staff',id:'MER-2',set:{job:'مبيعات'}});const q=JSON.parse((await as('adminCrmGet')).x);
ok(!q.LED.length&&!q.MV.length&&q.O.every(o=>o.val===undefined&&o.plat===undefined)&&q.C.every(c=>c.bal===undefined),'sales gets no money at all');
for(const fn of ['adminPanelGetDash','adminPanelGetReports','adminPanelGetTable','adminPanelGetRecharges','adminPanelSaveSiteData','adminComplaintReply','adminCrmRun'])ok(/صلاحيات/.test((await as(fn,{t:'ledger'})).e||''),'sales blocked: '+fn,(await as(fn,{t:'ledger'})));
ok((await as('adminCrmSave',{ops:[{k:'staff',id:'MER-2',set:{job:'مدير النظام'}}]})).e,'sales cannot raise its own role');
const m=JSON.parse((await as('adminPanelGetMany',{calls:[{n:'adminPanelGetReports',d:{}},{n:'adminPanelGetOrders',d:{}}]})).x);ok(!m[0].ok&&!m[1].ok,'batch read respects the role',m.map(x=>x.ok));
await sv({k:'staff',id:'MER-2',set:{job:'خدمة عملاء'}});const c=g.TK.find(x=>x.chat);if(c)ok((await as('adminComplaintReply',{id:c.id,text:'تم'})).x,'support may answer a complaint');else ok(false,'a complaint exists');await sv({k:'staff',id:'MER-2',set:{job:'تشغيل'}});ok((await as('adminPanelMarkLinkSent',{orderID:g.O[0].id})).e?.includes('صلاحيات')!==true,'operations may mark a tracking link');ok(!/صلاحيات/.test((await as('adminPanelReviewDoc',{userID:'COU-1',key:'photo',action:'approve'})).e||''),'operations may review papers');for(const fn of ['adminPanelRechargeResolve','adminPanelBonusApprove','adminPanelSaveSiteData','adminPanelResolveDispute'])ok(/صلاحيات/.test((await as(fn)).e||''),'operations blocked: '+fn);const mm=JSON.parse((await as('adminPanelGetMany',{calls:['adminPanelGetOrders','adminPanelGetCouriers','adminPanelGetComplaints','adminPanelGetRecharges'].map(n=>({n,d:{}}))})).x);ok(mm.map(x=>x.ok).join()==='1,1,1,0','operations reads its pages only',mm.map(x=>x.ok+(x.e||'')));}
await W.close();process.exit(bad?1:0)})().catch(e=>{console.log('❌',e.stack);process.exit(1)})
