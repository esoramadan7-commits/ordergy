// The shipping price the merchant / personal screens show must equal what the server stores, for every weight, normal and VIP.
const fs=require('fs'),path=require('path'),A=process.env.OG_APPS_DIR||path.join(__dirname,'../../apps-script'),rd=f=>fs.readFileSync(path.join(A,f),'utf8');
const c=rd('Code.js'),m=rd('Merchant.html'),ok=(b,t)=>{console.log((b?'✅ ':'❌ ')+t);if(!b)process.exitCode=1};
const fn=(s,n)=>{const i=s.indexOf('function '+n+'(');let d=0,j=s.indexOf('{',i);for(let k=j;;k++){if(s[k]==='{')d++;if(s[k]==='}'&&!--d)return s.slice(i,k+1)}};
const num=k=>Number(new RegExp('\\b'+k+':\\s*(\\d+)').exec(c)[1]),APP={};
['SHIPPING_FEE','PLATFORM_FEE','COURIER_PROFIT','VIP_FEE','VIP_COURIER','VIP_PLATFORM','WEIGHT_BASE_KG','WEIGHT_MAX_KG','WEIGHT_EXTRA_FEE','WEIGHT_EXTRA_COURIER','WEIGHT_EXTRA_PLATFORM'].forEach(k=>APP[k]=num(k));
const vipLine=/if \(vipOrder_\) \{ wp_\.fee[^\n]*/g,lines=c.match(vipLine);ok(lines.length===2&&lines[0]===lines[1],'create and edit use one VIP rule');
const server=new Function('APP','round2_',fn(c,'weightHeavySplit_')+fn(c,'weightPricing_')+'return function(kg,vipOrder_){const wp_=weightPricing_(kg);'+lines[0]+'weightHeavySplit_(wp_);return wp_}')(APP,x=>Math.round(x*100)/100);
const client=A=>new Function('merchantState',fn(m,'merchantWeightFee')+fn(m,'vfee')+fn(m,'vf')+'return{n:merchantWeightFee,v:vfee,f:vf}')({feeBase:A.SHIPPING_FEE,wcfg:{baseKg:A.WEIGHT_BASE_KG,maxKg:A.WEIGHT_MAX_KG,extraPerKg:A.WEIGHT_EXTRA_FEE,vipFee:A.VIP_FEE}});
const same=()=>{const q=client(APP);for(let k=1;k<=20;k++){const n=server(k,false),v=server(k,true);if(q.n(k)!==n.fee||q.v(k)!==v.fee||q.f(k)!==v.fee||n.courier+n.platform!==n.fee||v.courier+v.platform!==v.fee)return false}return true};
ok(same(),'normal and VIP, 1 to 20 kg: screen price = server price, and courier + platform = the whole fee');
ok(/vipFee: APP\.VIP_FEE/.test(c),'the server sends the VIP price to the screens');
const s5=server(5,false),s20=server(20,false),faq=rd('Courier.html');ok(faq.includes(`5 كجم = ${s5.fee} ج وليك ${s5.courier}، و20 كجم = ${s20.fee} ج وليك ${s20.courier}`),`the courier's answer states the real share (${s5.courier} of ${s5.fee}, ${s20.courier} of ${s20.fee})`);
Object.assign(APP,{SHIPPING_FEE:110,COURIER_PROFIT:88,PLATFORM_FEE:22,VIP_FEE:230,VIP_COURIER:184,VIP_PLATFORM:46,WEIGHT_EXTRA_FEE:25});ok(same(),'if the rules change on the server, every screen follows');
