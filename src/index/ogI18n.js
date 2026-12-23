/* ogI18n: Arabic <-> English for every text on the screen, at once and without a reload.
   The app always works with its Arabic texts; only what is painted is translated, and the original is kept beside it.
   Dictionary: src/i18n/en.tsv -> apps-script/I18nEn.html, asked for only when English is chosen, then kept on the phone. */
!function(){
var VER="@VER@",EN=!1,L="ar",tr=null,AT=["placeholder","title","aria-label","alt"];
try{L="en"===localStorage.getItem("ordergy_lang")?"en":"ar"}catch(e){}
window.ogLang=L;
window.ogT=function(s){return s};window.ogPl=function(n,s){return s};
var AR=/[\u0621-\u064A]/,NP=Node.prototype,dV=Object.getOwnPropertyDescriptor(NP,"nodeValue"),dT=Object.getOwnPropertyDescriptor(NP,"textContent"),dI=Object.getOwnPropertyDescriptor(HTMLElement.prototype,"innerText"),
O=new WeakMap,A=new WeakMap,REV=new Map,SKIP=/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/;
/* what people wrote themselves is never translated */
var UGC="[data-ugc],.ogct-bub .tx,.bub,.a3-pname b,.customer-name,.courier-name,.ogct-nm,#ogMsgsSheet .ogp-nm,.og109n,.og7nm,.og7-nm,.ogr2-nm,.og-tlnm,.ogacc-nm,.ogmsgs-nm,.rf-wn b,.rf-wn small,.rf-actor,.route-address";
function gv(n){return dV.get.call(n)}
function text(n){var v=gv(n),r=O.get(n);if(r&&r.n===v)return;if(!AR.test(v)&&v.indexOf("\u066A")<0){r&&O.delete(n);return}var p=n.parentNode;if(!p||SKIP.test(p.nodeName)||p.closest&&p.closest(UGC)||p.closest&&p.closest("#ogMsgsSheet .ogp-pv,.ogmsgs-pv")&&!tr.has(v))return;
if("OPTION"===p.nodeName&&!p.hasAttribute("value"))p.setAttribute("value",v.replace(/\s+/g," ").trim());
var e=AR.test(v)?one(v,p,n):v;e=e.replace(/\u066A/g,"%");if(e!==v){O.set(n,{o:v,n:e});REV.size<4e3&&REV.set(e,v);dV.set.call(n,e)}else r&&O.delete(n)}
function one(v,p,n){var t=v.trim();if("\u0645"===t||"\u0635"===t){var q=p&&p.textContent||"",b=n&&n.previousSibling;if(b&&/\d:\d\d\s*$/.test(dT.get.call(b))||/\d:\d\d\s*[\u0645\u0635]\s*$/.test(q))return v.replace(t,"\u0645"===t?"PM":"AM")}
/* a number in its own tag before the word: "<b>50</b> orders" */
var w=/^([\u0621-\u0652]+)(\s+(?:[\u0621-\u0652]+\s*){1,3})?$/.exec(t);if(w&&n&&tr.noun(w[1])){var q=n.previousSibling;for(var z=n,k=0;!q&&k<2&&(z=z.parentNode);k++)q=z.previousSibling;var m=q&&/(?:^|[^\d.:])(\d[\d,]*)\s*$/.exec(dT.get.call(q));if(m){var e=tr(m[1]+" "+t);if(e.slice(0,m[1].length)===m[1]&&!AR.test(e))return v.replace(t,e.slice(m[1].length).trim())}}return tr(v)}
function attrs(el){for(var i=0;i<AT.length;i++){var a=AT[i],v=el.getAttribute(a);if(!v)continue;var m=A.get(el);if(m&&m[a]&&m[a].n===v||!AR.test(v))continue;var e=tr(v);if(e!==v){m||A.set(el,m={});m[a]={o:v,n:e};el.setAttribute(a,e)}}}
function own(el){if(SKIP.test(el.nodeName)){"TEXTAREA"===el.nodeName&&attrs(el);return}attrs(el)}
function scan(n){if(3===n.nodeType)return text(n);if(1!==n.nodeType&&11!==n.nodeType)return;1===n.nodeType&&own(n);var w=document.createTreeWalker(n,5,null),x;while(x=w.nextNode())3===x.nodeType?text(x):own(x)}
var mo=new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if("childList"===m.type)for(var j=0;j<m.addedNodes.length;j++)m.addedNodes[j].isConnected&&scan(m.addedNodes[j]);else"characterData"===m.type?text(m.target):attrs(m.target)}});
/* the app's own code keeps reading its Arabic texts */
function orig(root){var s="",w=document.createTreeWalker(root,4,null),x;while(x=w.nextNode()){var r=O.get(x),v=gv(x);s+=r&&r.n===v?r.o:v}return s}
function patch(){if(patch.d)return;patch.d=1;
Object.defineProperty(NP,"nodeValue",{configurable:!0,enumerable:dV.enumerable,get:function(){var v=dV.get.call(this);if(EN&&3===this.nodeType){var r=O.get(this);if(r&&r.n===v)return r.o}return v},set:dV.set});
Object.defineProperty(NP,"textContent",{configurable:!0,enumerable:dT.enumerable,get:function(){var v=dT.get.call(this);if(!EN||!v||SKIP.test(this.nodeName)||!/[A-Za-z]/.test(v))return v;if(3===this.nodeType){var r=O.get(this);return r&&r.n===v?r.o:v}return orig(this)},set:dT.set});
dI&&Object.defineProperty(HTMLElement.prototype,"innerText",{configurable:!0,enumerable:dI.enumerable,get:function(){var v=dI.get.call(this);return EN&&/[A-Za-z]/.test(v)&&this.childElementCount<40?orig(this):v},set:dI.set})
var gA=Element.prototype.getAttribute;Element.prototype.getAttribute=function(a){var v=gA.call(this,a);if(EN&&v&&this.nodeType){var m=A.get(this);if(m&&m[a]&&m[a].n===v&&!busy)return m[a].o}return v}}
var busy=0,_at=attrs;attrs=function(el){busy=1;try{_at(el)}finally{busy=0}};
["alert","confirm","prompt"].forEach(function(k){var f=window[k];f&&(window[k]=function(m,d){return f.call(window,EN?tr(String(null==m?"":m)):m,d)})});
var OP={childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:AT},SH=[];
/* banners live in shadow roots: same rules inside them */
var aS=Element.prototype.attachShadow;aS&&(Element.prototype.attachShadow=function(o){var r=aS.call(this,o);SH.push(r);EN&&shOn(r);return r});
function shOn(r){if(!r.__st){r.__st=document.createElement("style");r.__st.textContent=".txt{direction:ltr!important;text-align:left!important}.btn{direction:ltr!important}.btn svg{transform:scaleX(-1)}.chip{left:248px!important;direction:ltr!important}.txt h1 em{text-transform:lowercase}"}scan(r);r.appendChild(r.__st);mo.observe(r,OP);setTimeout(function(){EN&&r.appendChild(r.__st)},0)}
function on(){EN=!0;patch();scan(document.documentElement);mo.observe(document,OP);SH=SH.filter(function(r){return r.host&&r.host.isConnected});SH.forEach(shOn)}
function off(){mo.disconnect();EN=!1;offR(document.documentElement);SH.forEach(function(r){r.__st&&r.__st.remove();offR(r)})}
function offR(root){var w=document.createTreeWalker(root,5,null),x;while(x=w.nextNode()){if(3===x.nodeType){var v=gv(x),r=O.get(x);if(r&&r.n===v)dV.set.call(x,r.o);else if(!r&&/[A-Za-z]/.test(v)&&REV.has(v)&&!SKIP.test(x.parentNode.nodeName))dV.set.call(x,REV.get(v));O.delete(x)}else{var m=A.get(x);if(m){for(var a in m)x.getAttribute(a)===m[a].n&&x.setAttribute(a,m[a].o);A.delete(x)}}}}
/* the dictionary: from the phone at once, a newer one is fetched quietly */
var raw="",wait=null;
function use(t){raw=t;tr=ogI18nMake_(t);window.__trMiss=tr.miss}
function read(){try{var s=localStorage.getItem("ordergy_i18n")||"",i=s.indexOf("\n");if(i>0&&s.length>5e4)return[s.slice(0,i),s.slice(i+1)]}catch(e){}return null}
function clean(t){var m=/<script[^>]*>([\s\S]*)<\/script>/.exec(t||"");return m?m[1].trim():""}
function fetchD(cb){if(wait){wait.push(cb);return}wait=[cb];var n=0;function end(ok){var l=wait;wait=null;l.forEach(function(f){f&&f(ok)})}
function go(){if(!(window.google&&google.script&&google.script.run)){return++n<60?setTimeout(go,150):end(!1)}google.script.run.withSuccessHandler(function(r){var t=clean(r&&r.text);if(!r||r.len!==(r.text||"").length||t.length<5e4)return++n<4?setTimeout(go,900):end(!1);try{localStorage.setItem("ordergy_i18n",VER+"\n"+t)}catch(e){}use(t);end(!0)}).withFailureHandler(function(){++n<4?setTimeout(go,900):end(!1)}).ogSplitPart2("I18nEn")}go()}
/* called when the settings open, so that a tap on English is instant */
window.ogLangWarm=function(){if(tr)return;var c=read();c&&c[0]===VER?use(c[1]):fetchD()};
window.ogSetLang=function(l,done){if("ar"!==l&&"en"!==l)return;function fin(){L=window.ogLang=l;try{localStorage.setItem("ordergy_lang",l)}catch(e){}
"en"===l?EN||on():EN&&off();window.ogSkinLang_&&ogSkinLang_("en"===l);try{window.dispatchEvent(new CustomEvent("oglang",{detail:l}))}catch(e){}try{window.ogPushLang_&&ogPushLang_()}catch(e){}done&&done(!0)}
if("ar"===l||tr)return fin();var c=read();if(c&&c[0]===VER){use(c[1]);return fin()}fetchD(function(ok){ok?fin():done&&done(!1)})};
window.ogTr_=function(s){return EN?tr(s):s};window.ogTrRaw_=function(n){return dT.get.call(n)};
if("en"===L){var c=read();if(c){use(c[1]);on();if(c[0]!==VER)fetchD(function(ok){if(ok&&EN){off();on()}})}else fetchD(function(ok){ok&&"en"===window.ogLang&&!EN&&on()})}
}();
