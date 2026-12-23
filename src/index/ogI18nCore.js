/* ogI18nCore: turns one Arabic interface text into English. The same code runs in the page and on the server (push texts).
   ogI18nMake_(raw) reads the dictionary ("arabic<TAB>english" lines) and returns tr(text). A text it does not know stays as it is. */
function ogI18nMake_(raw){
var IDX=Object.create(null),MAXL=Object.create(null),STAR=[],PN=Object.create(null),C=new Map(),miss=Object.create(null);
var TOK=/[\u0621-\u065F\u0670-\u06D3]+|[0-9\u0660-\u0669]+(?:[.,:\/][0-9\u0660-\u0669]+)*|[A-Za-z][A-Za-z0-9_'\u2019]*(?:-[A-Za-z0-9]+)*|\{\w*\}/g,AR=/[\u0621-\u064A]/,MJ=/\u062C\.\s?\u0645(?![\u0621-\u064A])/g;
function lat(s){return s.replace(/[\u0660-\u0669]/g,function(c){return String(c.charCodeAt(0)-1632)})}
function nw(w){return w.replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[\u0623\u0625\u0622\u0671]/g,"\u0627").replace(/\u0629/g,"\u0647")}
function toks(s){var o=[],m;TOK.lastIndex=0;while(m=TOK.exec(s)){var c=m[0].charCodeAt(0),t="{"===m[0][0]?"*":c>=48&&c<=57||c>=1632&&c<=1641?"#":c>127?"a":"l";o.push({t:t,k:"a"===t?nw(m[0]):"l"===t?m[0].toLowerCase():t,r:m[0],s:m.index,e:m.index+m[0].length})}return o}
function strip(s){return s.replace(/^[\s.,:;!?|)\u2026\u00b7\u2014\u060c-]+/,"").replace(/[\s.,:;!?|(\u2026\u00b7\u2014\u060c-]+$/,"")}
String(raw||"").split("\n").forEach(function(l){var i=l.indexOf("\t");if(i<1||"#"===l[0]&&" "===l[1])return;var a=l.slice(0,i).replace(MJ,"جم"),b=strip(l.slice(i+1)),t=toks(a),pn="^"===b[0];pn&&(b=b.slice(1));if(!t.length||!b)return;var hd=a.slice(0,t[0].s),tl=a.slice(t[t.length-1].e);var qn=function(x){return x.trim().replace(/\u061F/g,"?").replace(/[\u00AB\u201C]/g,'"').replace(/[\u00BB\u201D]/g,'"')},em=/[\u2600-\u27BF\uD83C-\uD83E]/,et=qn(tl),eh=qn(hd);em.test(et)&&qn(b).slice(-et.length)===et&&(b=b.trim().slice(0,-et.length).trim(),tl="");em.test(eh)&&qn(b).slice(0,eh.length)===eh&&(b=b.trim().slice(eh.length).trim(),hd="");/\)/.test(tl)&&/\)$/.test(b)&&(b=b.slice(0,-1));/[+(]/.test(hd)&&(b=b.replace(/^[+(]\s*/,""));/["\u201D\u00BB]/.test(tl)&&(b=b.replace(/["\u201D]$/,""));/["\u00AB]/.test(hd)&&(b=b.replace(/^["\u201C]/,""));
if(1===t.length&&"a"===t[0].t&&1===t[0].k.length)return;
var used=0,n=0;t.forEach(function(x){if("#"===x.t){var v=lat(x.r),re=new RegExp("(^|[^\\d.\\x01])"+v.replace(/\./g,"\\.")+"(?![\\d])"),b2=b.replace(re,"$1\x01"+n+"\x02");b=b2;n++}});
var st=t.some(function(x){return"*"===x.t});if(st){var q=0;b=b.replace(/\{\w*\}/g,function(){return"\x03"+q+++"\x02"});STAR.push({k:t.map(function(x){return x.k}),b:b});return}
var k=t.map(function(x){return x.k}).join(" ");if(k in IDX)return;IDX[k]=b;pn&&(PN[b]=1);var f=t[0].k;if(!(MAXL[f]>=t.length))MAXL[f]=t.length});
/* counted nouns: "3 ..." / "15 ..." -> right singular or plural */
var N={};[["order","اوردر اوردرات اوردرين طلب طلبات"],["trip","رحله رحلات"],["day","يوم ايام"],["min","دقيقه دقايق دقائق د"],["hour","ساعه ساعات س"],["sec","ثانيه ثواني ث"],["courier","مندوب مناديب مندوبين"],["rating","تقييم تقييمات"],["item","قطعه قطع"],["stop","محطه محطات"],["message","رساله رسايل رسائل"],["notification","اشعار اشعارات"],["shipment","شحنه شحنات"],["photo","صوره صور"],["return","مرتجع مرتجعات"],["document","مستند مستندات"],["month","شهر شهور"],["person","شخص اشخاص"],["time","مره مرات"],["fine","غرامه غرامات"],["point","نقطه نقاط"],["offer","عرض عروض"],["merchant","تاجر تجار"],["delivery","توصيله توصيلات تسليمه تسليمات"],["digit","رقم ارقام"],["action","اجراء اجراءات"],["chat","محادثه محادثات"],["complaint","شكوي شكاوي"],["field","خانه خانات"],["step","خطوه خطوات"],["member","عضو"],["week","اسبوع اسابيع"],["star","نجمه نجوم"],["settlement","تسويه تسويات"],["customer","عميل عملاء"],["attempt","محاوله محاولات"]].forEach(function(x){x[1].split(" ").forEach(function(w){N[w]=x[0]})});
function pl(w,n){return 1===n||"min"===w||"sec"===w?w:"person"===w?"people":"delivery"===w?"deliveries":w+"s"}
var UN={"ج":"EGP","جم":"EGP","جنيه":"EGP","جنيها":"EGP","كم":"km","كيلو":"km","كجم":"kg","م":"m","متر":"m","ص":"AM"};
var ONLY={"ج":"EGP","جم":"EGP","كم":"km","كجم":"kg","د":"min","م":"m","ث":"s"};
var KEEP=/^(I\b|I['\u2019]|[A-Z]{2,}|InstaPay|WhatsApp|Vodafone|Google|Standard|Heavy Cargo|Egypt|Cairo|Giza|Facebook|Android|Excel|Chrome|Safari|Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|January|February|March|April|May\b|June|July|August|September|October|November|December|Ahmed|Esraa)/;
var ROLE=/^(المندوب|التاجر|العميل|المرسل|المستلم|المتجر|للعميل|للتاجر|للمندوب|اهلا|مرحبا|تمام|مشوار|من|الي|في|عند|مع)$/;
var ADDR=/شارع|(^|\s)ش\s?[.\d]|عمار[ةه]|ميدان|الدور|شق[ةه]|برج|كمبوند|متفرع|بجوار|أمام|امام|خلف|طريق|محور|فيلا|فيلل/;
function gap(g){return g.replace(/\u060C/g,",").replace(/\u061B/g,";").replace(/\u061F/g,"?").replace(/\u00AB/g,"\u201C").replace(/\u00BB/g,"\u201D").replace(/\u066A/g,"%").replace(/\u2190/g,"\u2192").replace(/[\u200F\u202B\u202E]/g,"")}
function starM(k,t,ki,ti,cap){if(ki===k.length)return ti===t.length;if("*"===k[ki]){for(var z=1;z<=7&&ti+z<=t.length;z++){cap.push([ti,ti+z-1]);if(starM(k,t,ki+1,ti+z,cap))return!0;cap.pop()}return!1}if(ti>=t.length||t[ti].k!==k[ki])return!1;return starM(k,t,ki+1,ti+1,cap)}
function tr(s){if("string"!=typeof s||!AR.test(s))return s;if(C.has(s))return C.get(s);var r=go(s.replace(MJ,"جم")).replace(/(^|[^\d.,])1 (pickup|drop-off|delivery|return) points\b/g,"$11 $2 point");/[A-Za-z]/.test(r)&&r!==s.replace(MJ,"جم")||(r=s);if(C.size>6e3)C.clear();C.set(s,r);return r}
function go(s){var t=toks(s),i,first=0,last=t.length-1;while(first<=last&&"a"!==t[first].t)first++;while(last>=first&&"a"!==t[last].t)last--;
if(first===last){var w0=t[first].k;if(1===t.length&&1===w0.length)return ONLY[w0]?s.replace(t[0].r,ONLY[w0]):s}
for(i=0;i<STAR.length;i++){var K=STAR[i],cap=[];if(K.k.length>t.length+0||K.k[0]!=="*"&&K.k[0]!==t[0].k)continue;if(starM(K.k,t,0,0,cap)){var h=t.filter(function(x){return"#"===x.t});var b=K.b.replace(/\x03(\d+)\x02/g,function(_,n){var c=cap[n];return c?lat(sub(s.slice(t[c[0]].s,t[c[1]].e))):""}).replace(/\x01(\d+)\x02/g,function(_,n){return h[n]?lat(h[n].r):""});return gap(s.slice(0,t[0].s))+b+gap(s.slice(t[t.length-1].e))}}
var out="",pos=0,M=0,U=0,L=0,lead=0;i=0;
function put(x,e){var g=gap(s.slice(pos,t[i].s));out+=g;if(x){var st=/(^|[.!?:\u00b7\u2022|\n\u201D\u2014]\s*[\u201C(]?|[\u201C(])$/.test(out)||!/[A-Za-z\u0621-\u064A]/.test(out)&&!/\d\s*$/.test(out);if(!st&&!PN[x]&&!KEEP.test(x))x=x.charAt(0).toLowerCase()+x.slice(1);else if(st&&/[.!?]\s*$/.test(out))x=x.charAt(0).toUpperCase()+x.slice(1);if(/[A-Za-z0-9]$/.test(out)&&/^[A-Za-z0-9]/.test(x))out+=" ";out+=x}pos=e}
while(i<t.length){var x=t[i],j,k,done=!1,mx=Math.min(MAXL[x.k]||0,t.length-i);
for(j=mx;j>0&&!done;j--){if(1===j&&("a"!==x.t))break;var ks=t.slice(i,i+j);k=ks.map(function(y){return y.k}).join(" ");
if(1===j){var p=t[i-1],near=p&&"#"===p.t&&/^\s*$/.test(s.slice(p.e,x.s));if(near&&(N[k]||UN[k]))break}
var v=IDX[k];if(void 0===v)continue;if("a"!==x.t&&!ks.some(function(y){return"a"===y.t}))continue;
var nums=ks.filter(function(y){return"#"===y.t});v=v.replace(/\x01(\d+)\x02/g,function(_,n){return nums[n]?lat(nums[n].r):""});
var nA=ks.filter(function(y){return"a"===y.t}).length;M+=nA;L=Math.max(L,nA);if(!i&&(ROLE.test(x.k)||/^\s*:/.test(s.slice(ks[j-1].e))))lead=1;put(v,ks[j-1].e);i+=j;done=!0}
if(done)continue;
if("a"!==x.t){put(lat(x.r).replace(/^(.)/,"$1"),x.e);i++;continue}
var pr=t[i-1],n1=pr&&"#"===pr.t&&/^\s*$/.test(s.slice(pr.e,x.s))?pr:null,w=null;
if(n1){if("م"===x.k)w=/:/.test(n1.r)||/^\s*$/.test(s.slice(x.e))&&/\d:\d/.test(n1.r)?"PM":t[i+1]&&"كم"===t[i+1].k?"m":"m";else if("ص"===x.k)w="AM";else if("كيلو"===x.k)w="km";else if(N[x.k])w=pl(N[x.k],Number(lat(n1.r).replace(/,/g,"")));else w=UN[x.k]||null}
if(w){M++;put(w,x.e);i++;continue}
U++;var g=gap(s.slice(pos,x.s));out+=(/[A-Za-z]$/.test(out)&&!g?" ":"")+g+x.r;pos=x.e;i++}
out+=gap(s.slice(pos));
if(U){var ok=!ADDR.test(s)&&U<=5&&(L>=2&&M>=U||L>=3&&M*2>=U||lead&&U<=4);if(!ok){miss[s]=1;return s}miss["~ "+s]=1}
return out.replace(/\b1 (order|trip|day|rating|item|stop|message|notification|shipment|photo|return|document|month|fine|point|offer|merchant|courier|digit|action|chat|complaint|hour)s\b/g,"1 $1").replace(/ +([,.;?])/g,"$1").replace(/ {2,}/g," ")}
function sub(s){if(!AR.test(s))return s;var u=Object.keys(miss).length,r=go(s);return AR.test(r)?s:r.charAt(0).toLowerCase()===r.charAt(0)||PN[r]||KEEP.test(r)?r:r.charAt(0).toLowerCase()+r.slice(1)}
tr.miss=miss;tr.has=function(s){return toks(String(s).replace(MJ,"جم")).map(function(x){return x.k}).join(" ")in IDX};tr.noun=function(w){return!!(N[nw(w)]||UN[nw(w)])};return tr}
