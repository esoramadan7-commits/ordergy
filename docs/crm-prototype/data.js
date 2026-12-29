/* sample data only: everything below is made up, and every number on the screens is added up from it */
const H=36e5,DAY=864e5,NOW=Date.now(),TOD=new Date(NOW).setHours(0,0,0,0);
let sd=20261229;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296},ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pk=a=>a[Math.floor(rnd()*a.length)];
const STAFF=[['s1','سارة عادل','مدير النظام','sales'],['s2','كريم منصور','مبيعات','sales'],['s3','نور حسام','مبيعات','sales'],['s4','هدى فتحي','تشغيل','ops'],['s5','يوسف رأفت','حسابات','fin'],['s6','منى شريف','خدمة عملاء','sup']].map(x=>({id:x[0],nm:x[1],job:x[2],dep:x[3]}));
const ZN=['الدقي','المهندسين','مدينة نصر','مصر الجديدة','المعادي','التجمع الخامس','6 أكتوبر','الشيخ زايد','شبرا','الهرم','حلوان','وسط البلد'];
const SRC=['إحالة تاجر','فيسبوك','إنستجرام','زيارة ميدانية','الموقع','جوجل بلاي'],BIZ=['ملابس','أحذية','إكسسوارات','مكياج','إلكترونيات','هدايا','أدوات منزلية','مستلزمات أطفال'],VEH=['موتوسيكل','عربية','عجلة','تروسيكل'];
const SH1=['بوتيك','متجر','ستور','دكان','بيت','ركن','عالم'],SH2=['النور','ليلى','الياسمين','زهرة','كيان','لمسة','المدينة','روان','الأناقة','سما','تاليا','فرح'];
const F1=['أحمد','محمد','محمود','مصطفى','عمر','كريم','يوسف','إسلام','خالد','هاني','سيد','طارق','وليد','حسن','مروان','سامح'],F2=['علي','حسن','إبراهيم','سعيد','فؤاد','عبد الله','جمال','رمضان','شوقي','لطفي','نبيل','زكي'],FW=['سارة','مريم','نورهان','آية','هبة','دينا','رنا','سلمى','ياسمين','إيمان','أمل','ندى'];
let pn=1000;const phone=()=>'010'+String(55500000+(pn+=ri(3,97))).slice(-8);
const A={},M=[],C=[],U=[];
const mk=(o)=>{A[o.id]=Object.assign({tags:[],owner:pk(['s2','s3']),seen:NOW-ri(1,50)*H},o);return A[o.id]};
/* merchants: shape = how the shop behaves */
[['vip',4],['ok',14],['fade',5],['stop',4],['dead',5],['back',3],['new',6],['zero',5]].forEach(([k,n])=>{for(let i=0;i<n;i++){const j=M.length,reg=k==='new'?ri(2,12):k==='zero'?ri(1,16):k==='vip'?ri(95,120):ri(40,118);
 M.push(mk({id:'M'+(1001+j),role:'m',nm:SH1[j%7]+' '+SH2[j%12],person:pk(FW)+' '+pk(F2),ph:phone(),em:'shop'+(j+1)+'@example.com',zone:ZN[(j*7)%12],reg:NOW-reg*DAY-ri(0,20)*H,src:SRC[Math.min(5,Math.floor(rnd()*rnd()*7))],biz:BIZ[j%8],k,
 r1:k==='vip'?1.5:k==='ok'?.5:k==='fade'?.65:k==='stop'?.45:k==='dead'?.35:k==='back'?.45:k==='new'?.6:0,rp:rnd()<.14?.3:.07}))}});
for(let i=0;i<34;i++){const k=i<6?'top':i<24?'ok':i<28?'low':'idle';C.push(mk({id:'C'+(2001+i),role:'c',nm:F1[i%16]+' '+F2[(i*5+Math.floor(i/16))%12],ph:phone(),em:'courier'+(i+1)+'@example.com',zone:ZN[(i*5)%12],reg:NOW-ri(28,120)*DAY,src:SRC[ri(0,5)],veh:VEH[i%7===0?1:i%5===0?2:0],owner:'s4',k,w:k==='top'?6:k==='ok'?3:k==='low'?2:1,acc:k==='top'?ri(90,98):k==='low'?ri(42,59):ri(68,92),can:k==='low'?ri(11,19):ri(0,7),star:k==='top'?4.9:k==='low'?3.9:4.2+ri(0,6)/10,mins:k==='top'?ri(31,40):ri(42,75),on:rnd()<.45&&k!=='idle'}))}
for(let i=0;i<150;i++)U.push(mk({id:'U'+(3001+i),role:'u',nm:(i%2?pk(FW):pk(F1))+' '+pk(F2),ph:phone(),em:'',zone:ZN[(i*11)%12],reg:NOW-ri(1,110)*DAY,src:'أوردر',owner:'s6'}));
U[4].ph=M[7].ph;U[4].nm=M[7].person;U[31].ph=U[90].ph;U[31].nm=U[90].nm;
/* orders */
const O=[],stt=['Delivered','Returned','Cancelled'];
M.forEach(m=>{const age=Math.floor((NOW-m.reg)/DAY);for(let d=age;d>=0;d--){let r=m.r1;if(m.k==='fade'&&d<14)r*=.3;if(m.k==='stop'&&d<ri(9,12))r=0;if(m.k==='dead'&&d<34)r=0;if(m.k==='back')r=d<6?.7:d<34?0:r;if(d===age)r=0;
 let n=Math.floor(r)+(rnd()<r%1?1:0);while(n--){const t=TOD-d*DAY+ri(10,20)*H+ri(0,59)*6e4;if(t>NOW)continue;const pool=C.filter(c=>c.reg<t&&(c.k!=='idle'||t<NOW-13*DAY)),W=pool.reduce((s,c)=>s+c.w,0);let q=rnd()*W,c=pool[0];for(const x of pool){q-=x.w;if(q<=0){c=x;break}}
 const kg=rnd()<.82?3:ri(4,8),vip=rnd()<.05,fee=vip?200:100+(kg-3)*20,h=(NOW-t)/H,x=rnd();let s=x<m.rp?'Returned':x<m.rp+.05?'Cancelled':'Delivered';if(h<4&&rnd()<.75)s=h<.7?'New':h<1.8?'Assigned':'PickedUp';if(!c&&s!=='Cancelled')s='New';
 O.push({t,m:m.id,c:s==='New'||!c?'':c.id,u:pk(U).id,zone:pk(ZN),s,val:ri(4,28)*50,fee,earn:fee*.8,kg,vip,min:c?Math.round(c.mins*(.7+rnd()*.7)):0})}}});
O.sort((a,b)=>a.t-b.t).forEach((o,i)=>{o.id='OG-'+(10001+i);o.end=['Delivered','Returned','Cancelled'].includes(o.s)?Math.min(NOW,o.t+o.min*6e4+ri(20,70)*6e4):0});
const lateC=[C[7].id,C[13].id,C[24].id];O.forEach(o=>{if(o.s==='Delivered'){const h=(NOW-o.t)/H;o.set=h>72?!(lateC.includes(o.c)&&h<150&&rnd()<.7):h>20?rnd()<.75:rnd()<.3}});
/* courier wallets: top-ups in, commission out; the first 5 orders of a courier are free of commission */
const LED=[],bal={},cnt={};let ln=70001;const mv=(c,k,a,t,o)=>{const b=bal[c]||0;bal[c]=b+a;LED.push({id:'TX-'+ln++,t,c,k,a,before:b,after:bal[c],o:o||''})};
O.forEach(o=>{if(!o.c||!o.end)return;if(o.s==='Delivered'){cnt[o.c]=(cnt[o.c]||0)+1;o.plat=cnt[o.c]<=5?0:o.fee-o.earn;if(o.plat){if((bal[o.c]||0)<o.plat+10)mv(o.c,'شحن محفظة',300,o.end-2*H);mv(o.c,'عمولة أوردر',-o.plat,o.end,o.id)}}else if(o.s==='Returned'){o.plat=15;if((bal[o.c]||0)<20)mv(o.c,'شحن محفظة',300,o.end-2*H);mv(o.c,'نصيب المنصة من مرتجع',-15,o.end,o.id)}else o.plat=0});
C.forEach(c=>c.bal=bal[c.id]||0);LED.sort((a,b)=>b.t-a.t);
const EXP=[[2,'بونص يومي',100],[5,'إحالة',50],[9,'بونص يومي',100],[16,'جايزة مسابقة',250],[23,'بونص يومي',100],[41,'إحالة',50],[48,'جايزة مسابقة',250]].map(x=>({t:NOW-x[0]*DAY,k:x[1],a:x[2]}));
const OM={},OC={},OU={};O.forEach(o=>{(OM[o.m]=OM[o.m]||[]).push(o);if(o.c)(OC[o.c]=OC[o.c]||[]).push(o);(OU[o.u]=OU[o.u]||[]).push(o)});
const oOf=a=>(a.role==='m'?OM:a.role==='c'?OC:OU)[a.id]||[];
/* activity written by people */
const ACT=[];const act=(a,k,txt,by,t)=>ACT.push({a,k,txt,by:by||'s1',t:t||Date.now()});
const CT=[['call','مكالمة: راضي عن الخدمة، طلب معاد استلام أبدري'],['call','مكالمة: ما ردش، هنجرّب بكرة'],['note','بيشتغل أكتر يوم الخميس والجمعة'],['note','بيفضّل التسوية إنستاباي'],['msg','بعتله رسالة ترحيب وشرح أول أوردر'],['call','مكالمة: بيقارن الأسعار بشركة تانية']];
M.concat(C).forEach(a=>{for(let i=ri(0,3);i--;){const x=pk(CT);act(a.id,x[0],x[1],a.role==='c'?'s4':a.owner,a.reg+rnd()*(NOW-a.reg))}});
/* tickets */
const TT=['تأخير في التسليم','منتج تالف','فرق في المبلغ','سلوك مندوب','مشكلة في الحساب','تأخير تسوية'],CAUSE=['زحمة في المنطقة','تغليف ضعيف','رقم العميل غلط','المندوب ما بلّغش','خطأ في البيانات'];
const TK=[];for(let i=0;i<34;i++){const old=i>=9,o=O[O.length-1-(old?ri(40,900):ri(6,90))],by=i%4===3&&o.c?o.c:o.m,t=old?o.end+ri(1,9)*H:NOW-[0.6,1.5,3,5,9,14,20,26,31][i]*H,pr=i%5===0?'عاجل':i%3===0?'عالية':'عادية',sla=pr==='عاجل'?4:pr==='عالية'?12:24;
 TK.push({id:'TK-'+(501+i),type:TT[i%6],a:by,o:o.id,by:i%7===0?'s4':'s6',pr,t,sla,st:old?'اتحلت':['جديدة','شغالين عليها','مستنية رد'][i%3],first:old||i%3?ri(4,75):null,end:old?t+ri(1,sla+5)*H:0,comp:old&&i%6===1?ri(1,4)*50:0,cause:old?CAUSE[i%5]:'',res:old?pk(['اتواصلنا مع الطرفين واتحلت','اتسوى الفرق','اتنبّه على المندوب']):'',csat:old&&i%3!==1?ri(3,5):null,esc:0})}
/* conversations */
const CV=[];[[M[5],'الأوردر اتأخر على العميل، ممكن أعرف المندوب فين؟','app',0.3,0],[C[7],'حوّلت الفلوس إنستاباي ومحتاج تأكيد','app',1.1,'s5'],[M[19],'عايز أغيّر عنوان الاستلام','app',2.2,'s6'],[U[12],'مين المندوب اللي جاي؟','web',3.4,0],[M[1],'ممكن خصم لو الأوردرات زادت؟','app',7,'s2'],[C[25],'التطبيق مش بيستقبل طلبات','app',11,'s4'],[M[30],'إزاي أعمل أول أوردر؟','app',22,'s3'],[M[9],'شكرًا، المشكلة اتحلت','app',30,'s6']].forEach((x,i)=>{const T0=NOW-x[3]*H,ms=[{me:0,t:T0-ri(5,20)*6e4,x:'السلام عليكم'},{me:0,t:T0,x:x[1]}];if(x[4])ms.push({me:x[4],t:T0+ri(3,25)*6e4,x:pk(['وعليكم السلام، بتابع معاك حالًا','أهلًا بيك، لحظة وأراجعها'])});if(i===7)ms.reverse();CV.push({id:'CV'+i,a:x[0].id,ch:x[2],by:x[4]||'',st:i===7?'مقفولة':'مفتوحة',ms:ms.sort((a,b)=>a.t-b.t),un:x[4]?0:1})});
const QR=['أهلًا بيك في أوردرجي، بتابع معاك حالًا','الأوردر في الطريق، هنبلّغك أول ما يوصل','محتاجين رقم الأوردر عشان نراجعه','اتأكدنا من التحويل، شكرًا ليك'];
/* leads and applicants */
const LS=['محتمل','تم التواصل','مهتم','مستني التسجيل'],MS=[...LS,'تم التسجيل','مستني أول أوردر','نشط','VIP','غير نشط','مفقود'],CS=['طلب جديد','تم التواصل','مستني المستندات','مراجعة المستندات','مستني التفعيل','تم التفعيل','مستني أول أوردر','نشط','غير نشط','موقوف','مرفوض'];
const LEAD=[];for(let i=0;i<21;i++){const st=i<7?0:i<12?1:i<16?2:i<18?3:9;LEAD.push(mk({id:'L'+(4001+i),role:'l',nm:SH1[(i*3)%7]+' '+pk(['مودا','جولي','أوركيد','لافندر','تريند','ماسة','رويال','كلاسي'])+' '+(i+1),person:pk(FW)+' '+pk(F2),ph:phone(),em:'',zone:pk(ZN),reg:NOW-ri(1,26)*DAY,src:SRC[ri(0,4)],biz:pk(BIZ),owner:pk(['s2','s3']),stg:MS[st],since:NOW-ri(0,8)*DAY-ri(1,9)*H,why:st===9?pk(['السعر أعلى من المنافس','بيشتغل مع شركة تانية','خارج منطقة الخدمة']):'',next:st<4?TOD+ri(-1,5)*DAY+12*H:0}))}
const APP=[];for(let i=0;i<17;i++){const st=[0,0,0,1,1,2,2,2,3,3,4,4,5,6,9,10,10][i];APP.push(mk({id:'P'+(5001+i),role:'p',nm:F1[(i*3+2)%16]+' '+F2[(i*7+1)%12],ph:phone(),em:'',zone:pk(ZN),reg:NOW-ri(1,18)*DAY,src:pk(SRC),veh:pk(VEH),owner:i%3?'s4':'s1',stg:CS[st],since:NOW-ri(0,6)*DAY-ri(1,20)*H,why:st===10?pk(['رخصة منتهية','بيانات غير مطابقة']):st===9?'تسويات متأخرة':'',docs:[1,st>2,st>2,st>3||i%2].map(Boolean)}))}
/* tasks */
let tn=801;const TASK=[];const addTask=(o)=>{const t=Object.assign({id:'T-'+tn++,by:'s2',a:'',pr:'عادية',due:TOD+17*H,st:'مفتوحة',note:'',res:'',rem:60,made:Date.now(),end:0},o);TASK.unshift(t);return t};
[['متابعة أول أوردر',M[42].id,'s2','عالية',0],['مكالمة: الأوردرات قلّت',M[19].id,'s3','عالية',0],['مراجعة فرق تسوية',M[1].id,'s5','عاجل',-1],['استكمال مستندات',APP[6].id,'s4','عادية',1],['عرض خدمة لتاجر جديد',LEAD[13].id,'s2','عادية',2],['زيارة ميدانية',LEAD[8].id,'s3','عادية',3],['تدريب على التسليم الجزئي',C[25].id,'s4','عالية',1],['الرد على سؤال الأسعار',M[1].id,'s2','عادية',0],['مراجعة تقرير الأسبوع','','s1','عادية',4],['متابعة تاجر رجع يشتغل',M[33].id,'s3','عادية',-2]].forEach(x=>addTask({nm:x[0],a:x[1],by:x[2],pr:x[3],due:TOD+x[4]*DAY+ri(11,19)*H,made:NOW-ri(1,5)*DAY}));
for(let i=0;i<46;i++){const s=pk(STAFF),d=ri(1,28),t=addTask({nm:pk(['مكالمة متابعة','مراجعة مستندات','تأكيد تسوية','رد على استفسار','ترحيب بتاجر جديد']),a:pk(i%2?M:C).id,by:s.id,due:TOD-d*DAY+15*H,made:NOW-(d+2)*DAY,st:'خلصت',res:pk(['تم','رد وهيكمل معانا','اتحل'])});t.end=t.due+(rnd()<.8?-1:1)*ri(1,20)*H}
const AUD=[{t:NOW-3*H,by:'s1',x:'غيّر حد تصنيف VIP',f:'80 أوردر',to:'100 أوردر'},{t:NOW-26*H,by:'s4',x:'فعّل مندوب '+C[3].nm,f:'مستني التفعيل',to:'تم التفعيل'},{t:NOW-30*H,by:'s5',x:'أكّد تسوية '+M[2].nm,f:'مستني',to:'اتأكد'}];
