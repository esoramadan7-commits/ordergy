/* ogSkin: one engine for the dark look and for the English left-to-right layout.
   It rewrites the colours / sides of every <style> and every inline style, so new screens follow by themselves. */
!function(){
var DK=0,EN="en"===window.ogLang,PREF="light",MQ=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):null;
/* first opening is always light; dark or "follow the device" only when the user picked it in the settings */
try{PREF=localStorage.getItem("ordergy_theme")||"light"}catch(e){}/^(dark|system)$/.test(PREF)||(PREF="light");
function want(){return"dark"===PREF||"system"===PREF&&MQ&&MQ.matches?1:0}DK=want();
/* design tokens of the dark look (the light look keeps the original colours of the page) */
var TK={page:"#101113",card:"#1C1E22",pop:"#25282D",chip:"#25282D",chip2:"#2F3238",mid:"#474B53",line:"#34373D",text:"#F5F5F5",muted:"#A6ABB4",dim:"#8A9099",text0:"#F5F5F5",muted0:"#A6ABB4",dim0:"#8A9099",brown0:"initial",ink:"#33363C",onink:"#F5F5F5",btn:"#F5F5F5",onbtn:"#101113"};
function V(k){return"var(--og-"+k+")"}
var PG="html,body,.app,.mbody,.og-mh6,.ogc,#ogRouteOv,#ogDocsPg,.ogOd,#ogOd .bd,#merchantMain,#courierMain";
/* ---------- colours ---------- */
function parse(c){var m,h;c=c.trim().toLowerCase();if("white"===c)return[255,255,255,1];if("black"===c)return[0,0,0,1];
if(m=/^#([0-9a-f]{3,8})$/.exec(c)){h=m[1];if(h.length<5)h=h.replace(/./g,"$&$&");return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16),h.length>7?parseInt(h.substr(6,2),16)/255:1]}
if(m=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,\/]+([\d.]+)(%?))?\s*\)$/.exec(c))return[+m[1],+m[2],+m[3],void 0===m[4]?1:m[5]?m[4]/100:+m[4]];return null}
function hsl(p){var r=p[0]/255,g=p[1]/255,b=p[2]/255,x=Math.max(r,g,b),n=Math.min(r,g,b),d=x-n,l=(x+n)/2,s=d?d/(1-Math.abs(2*l-1)):0,h=d?x===r?((g-b)/d+6)%6:x===g?(b-r)/d+2:(r-g)/d+4:0;return[h*60,s,l,d]}
function out(h,s,l,a){s=Math.min(1,s);var f=function(n){var k=(n+h/30)%12;return Math.round(255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1))))};return a<1?"rgba("+f(0)+", "+f(8)+", "+f(4)+", "+Math.round(1e3*a)/1e3+")":"rgb("+f(0)+", "+f(8)+", "+f(4)+")"}
function al(k,a){if(!(a<1))return TK[k]?V(k):k;var p=parse(TK[k]||k);return"rgba("+p[0]+", "+p[1]+", "+p[2]+", "+a+")"}
function lum(p){var f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return.2126*f(p[0])+.7152*f(p[1])+.0722*f(p[2])}
function bg(c,pg){var p=parse(c);if(!p)return c;var a=p[3],q=hsl(p),neu=q[3]<.07||q[2]>.93&&q[3]<.05;if(a<.35)return c;
if(q[2]<.2)return a<.95?c:V(pg?"page":"ink");
if(neu){if(q[2]>.92&&pg)return al("page",a);if(q[2]>.985)return al("card",a);if(q[2]>.9)return al("chip",a);if(q[2]>.8)return al("chip2",a);if(q[2]>.6)return al("mid",a);return c}
if(q[2]>.78||q[2]>.68&&q[1]<.5)return out(q[0],Math.min(.45,.6*q[1]),.17,a);return c}
function tx(c,on){var p=parse(c);if(!p)return c;var a=p[3],q=hsl(p);if(q[3]<.13){if(q[2]<.36)return al("text",a);if(q[2]<.58)return al("muted",a);if(q[2]<.8)return al("dim",a);return a>.95&&q[2]>.93?"var(--og-onink, "+c+")":c}
if(on&&q[2]>.45)return"var(--og-onink, "+c+")";if(q[2]<.2)return al("text",a);if(lum(p)<.3){var l=q[2],x;for(x=0;x<40&&lum(parse(out(q[0],Math.min(.85,q[1]),l,1)))<.34;x++)l+=.015;x=out(q[0],Math.min(.85,q[1]),l,a);return q[0]>22&&q[0]<60?"var(--og-brown, "+x+")":x}return c}
function bd(c){var p=parse(c);if(!p)return c;var a=p[3],q=hsl(p);if(a<.12)return c;if(q[3]<.09){if(q[2]>.72)return al("line",a);if(q[2]<.25)return a<.5?c:al("#D7DADD",a);return c}if(q[2]>.72)return out(q[0],Math.min(.4,.6*q[1]),.3,a);return q[2]<.2?al("#D7DADD",a):c}
var CR=/#[0-9a-f]{3,8}\b|rgba?\([^()]*\)|\b(?:white|black)\b/gi;
function each(v,f){return/url\(/i.test(v)?v.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)|#[0-9a-f]{3,8}\b|rgba?\([^()]*\)/gi,function(x,_i){return/^url/i.test(x)?x.replace(/%23([0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-f])/gi,function(_,h){var n=tx("#"+h).replace(/var\(--og-(\w+)(?:, ([^)]*))?\)/,function(_,k,d){return d||TK[k]}),p=parse(n);return"%23"+(p?p.slice(0,3).map(function(z){return("0"+z.toString(16)).slice(-2)}).join(""):h)}):f(x)}):v.replace(CR,function(x){return f(x)})}
/* a solid mid colour behind the text (yellow / green buttons): its dark text stays dark */
function solid(v){if(/var\(--[\w-]*(gold|yellow|accent|green|red|ok)(?![\w-]*(soft|wash))/.test(v||""))return!0;var m=String(v||"").match(CR);return!!m&&m.every(function(c){var p=parse(c),q=p&&hsl(p);return p&&p[3]>.6&&q[3]>.25&&q[2]>.35&&q[2]<=.78})}
function dark(n,v,ctx){n=n.toLowerCase();if(!/#|rgb|white|black/i.test(v))return v;
if("color"===n||"-webkit-text-fill-color"===n||"caret-color"===n)return ctx.solid?v:each(v,function(c){return tx(c,ctx.ink)});
if("fill"===n||"stroke"===n||"stop-color"===n)return each(v,function(c){return tx(c)});
if("background"===n||"background-color"===n||"background-image"===n)return each(v,function(c){return bg(c,ctx.page)});
if(/^(border|outline)/.test(n)&&!/radius|width|style/.test(n))return each(v,bd);
if("box-shadow"===n)return each(v,function(c){var p=parse(c);return p&&p[3]>.9?bd(c):p&&p[0]+p[1]+p[2]>600?"rgba(0, 0, 0, "+Math.min(.4,p[3])+")":c});
if("--"===n.slice(0,2)){if("--b"===n&&(hsl(parse(v.trim())||[0,0,0,1])[2]>.85))return bg(v.trim());if(/^--(og-|b$|t$|tx$|u$|on$|off$|r\d*$|h$|w$)/.test(n))return v;return each(v,function(c){if(/line|bord|-bd|hairline/.test(n))return bd(c);if(/text|ink|mut|grey|fg|inactive|^--(soft|c|a|link|err)$/.test(n)&&!/wash|-bg/.test(n)&&hsl(parse(c)||[0,0,0,1])[2]<.9)return tx(c);if(/bg|card|sage|wash|soft|sub|shade|notice|white/.test(n))return bg(c);var p=parse(c),q=p&&hsl(p);return p?q[2]>.8?bg(c):tx(c):c})}return v}
/* ---------- sides ---------- */
function sw(s){return s.replace(/\b(left|right)\b/gi,function(x){return"left"===x.toLowerCase()?"right":"left"})}
function parts(v){var o=[],d=0,c="";for(var i=0;i<v.length;i++){var ch=v[i];"("===ch&&d++;")"===ch&&d--;/\s/.test(ch)&&!d?c&&(o.push(c),c=""):c+=ch}c&&o.push(c);return o}
function neg(x){x=x.trim();return/^[-+]?0[a-z%]*$/i.test(x)?x:/^-/.test(x)?x.slice(1):/^[\d.+]/.test(x)?"-"+x.replace("+",""):"calc(-1 * "+x+")"}
function flip(n,v,ctx){var l=n.toLowerCase(),imp="",m;if("--"===l.slice(0,2))return[n,v];if(m=/\s*!important\s*$/i.exec(v)){imp=m[0];v=v.slice(0,m.index)}
if("direction"===l)return[n,(/rtl/i.test(v)?"ltr":v)+imp];
if("text-align"===l)return[n,(ctx.ltr?/right|left/i.test(v)?"left":v:sw(v))+imp];
if("float"===l||"clear"===l||"transform-origin"===l||"background-position"===l||"object-position"===l)return[n,sw(v)+imp];
if(/^(left|right)$|-(left|right)(-|$)/.test(l)&&!/^scroll-snap/.test(l))return[sw(n),v+imp];
if(/^(margin|padding|inset|border-width|border-style|border-color)$/.test(l)){m=parts(v);if(4===m.length)v=[m[0],m[3],m[2],m[1]].join(" ");return[n,v+imp]}
if("border-radius"===l&&v.indexOf("/")<0){m=parts(v);if(4===m.length)v=[m[1],m[0],m[3],m[2]].join(" ");else if(3===m.length)v=[m[1],m[0],m[1],m[2]].join(" ");else if(2===m.length)v=m[1]+" "+m[0];return[n,v+imp]}
if("transform"===l||"translate"===l)return[n,v.replace(/translate(X|3d)?\(([^(),]+|[^(),]*\([^()]*\)[^(),]*)(,[^)]*)?\)/gi,function(_,k,x,r){return"translate"+(k||"")+"("+neg(x)+(r||"")+")"})+imp];
if("box-shadow"===l)return[n,v.replace(/(^|,\s*)(inset\s+)?(-?[\d.]+(?:px)?)(?=\s+-?[\d.]+)/gi,function(_,a,b,x){return a+(b||"")+neg(x)})+imp];
if(/gradient/.test(v))return[n,v.replace(/\bto\s+[a-z ]+/gi,sw).replace(/gradient\(\s*(-?[\d.]+)deg/gi,function(_,d){return"gradient("+-d+"deg"})+imp];
return[n,v+imp]}
function isInk(v){var m=String(v||"").match(CR);return!!m&&m.every(function(c){var p=parse(c);return p&&p[3]>.9&&hsl(p)[2]<.2})}
/* ---------- a whole stylesheet ---------- */
function ctxOf(ds){var x={},b="";ds.forEach(function(d){var n=d[0].toLowerCase();/^background(-color|-image)?$/.test(n)&&(b=d[1]);"direction"===n&&/ltr/i.test(d[1])&&(x.ltr=1);"position"===n&&/fixed/.test(d[1])&&(x.fx=1);"inset"===n&&/^0/.test(d[1].trim())&&(x.in0=1)});x.solid=solid(b);x.ink=isInk(b);x.page=x.fx&&x.in0;return x}
function decls(ds,sel){var x=ctxOf(ds);if(sel&&pgSel(sel))x.page=1;var kb=DK&&knob(ds,sel);return ds.map(function(d){var n=d[0],v=d[1],r;DK&&!(kb&&/^background/.test(n))&&(v=dark(n,v,x));EN&&(r=flip(n,v,x),n=r[0],v=r[1],"content"===n.toLowerCase()&&/[\u0621-\u064A]/.test(v)&&window.ogTr_&&(v=v.replace(/"([^"]*)"/g,function(_,q){return'"'+ogTr_(q)+'"'})));return n+":"+v}).join(";")+tok(ds)}
/* text tokens follow the surface: dark on yellow, light on every other surface (they win or lose together with the background) */
var YT=[["text","#101113"],["muted","#463A14"],["dim","#5A4B1C"],["brown","#4A3906"]];
function tok(ds){if(!DK)return"";var i,v,c=0;for(i=ds.length;i--;){if("color"===ds[i][0].toLowerCase())c=1;if(!v&&/^background(-color|-image)?$/i.test(ds[i][0]))v=ds[i][1]}if(!v||/^\s*(none|transparent|inherit|unset|0|url)/i.test(v))return"";var im=/!important/i.test(v)?"!important":"",g=goldV(v);if(!g&&!/#|rgb|white|black|var\(/i.test(v))return"";
return";"+YT.map(function(t){return"--og-"+t[0]+":"+(g?t[1]:"var(--og-"+t[0]+"0)")+im}).join(";")+(g&&!c?";color:var(--og-text)":"")}
function goldV(v){if(/var\(--(gold|yellow|std-gold)\)/.test(v))return!0;var m=String(v||"").match(CR);m=m&&m.filter(function(c){var p=parse(c);return p&&p[3]>.5});return!!m&&!!m.length&&m.every(function(c){var p=parse(c),q=hsl(p);return q[0]>25&&q[0]<58&&q[1]>.5&&q[2]>.42&&q[2]<.8})}
function pgSel(s){return s.split(",").some(function(x){return/(^|[\s>])(html|body|:root|\.app|\.mbody|\.og-mh6|\.ogc|#ogRouteOv|#ogDocsPg|#ogOd( \.bd)?|#(merchant|courier)Main|#[A-Za-z]*(Page|Screen|Splash|Boot|Ov)|\.page|\.ch7|#merchantMap|#ogCallUI|\.og108mw|\.og108d)(\.[\w-]+|\[[^\]]*\]|:not\([^)]*\))*\s*$/i.test(x.trim())})}
/* round white knobs of switches stay light */
function knob(ds,sel){var o={};ds.forEach(function(d){o[d[0].toLowerCase()]=d[1]});return(/::?(after|before)/.test(sel)&&!(parseFloat(o.width)>30)||/^(50%|99+px)/.test(o["border-radius"]||"")&&parseFloat(o.width)<=30)&&/^(#fff|#ffffff|white)\b/i.test(o.background||o["background-color"]||"")&&!o.color}
function css(t){var o="",cur="",ds=[],sel="",q="",p=0,i=0,L=t.length,c;function push(){var k=cur.indexOf(":"),s=cur.trim();if(s)k>0?ds.push([cur.slice(0,k).trim(),cur.slice(k+1).trim()]):ds.push([s,""]);cur=""}
for(;i<L;i++){c=t[i];if(q){cur+=c;"\\"===c?cur+=t[++i]||"":c===q&&(q="");continue}if('"'===c||"'"===c){q=c;cur+=c;continue}
if("/"===c&&"*"===t[i+1]&&!p){var e=t.indexOf("*/",i+2);if(e<0)break;i=e+1;continue}
if("("===c)p++;else if(")"===c&&p)p--;if(p){cur+=c;continue}
if("{"===c){if(ds.length){o+=ds.map(function(d){return d[0]+(d[1]?":"+d[1]:"")}).join(";")+";";ds=[]}sel=cur;o+=cur+"{";cur=""}
else if("}"===c){push();ds.length&&(o+=decls(ds,sel));ds=[];sel="";o+="}"}
else if(";"===c){"@"===cur.trim()[0]?(o+=cur+";",cur=""):push()}else cur+=c}return o+cur}
/* ---------- applying ---------- */
var SO=new WeakMap,IO=new WeakMap,AO=new WeakMap,FL=new WeakMap,MAP=".maplibregl-map,.mapboxgl-map,.leaflet-container,.gm-style,[data-noskin]";
function style(el){if(el.closest&&el.closest("[data-noskin]"))return;var t=el.textContent,r=SO.get(el);if(!r||t!==r.n){if(!t)return;r={o:t};SO.set(el,r)}var n=DK||EN?css(r.o):r.o;if(n!==t){el.textContent=n;}r.n=n}
var NM=["color","-webkit-text-fill-color","background-color","background-image","border-top-color","border-right-color","border-bottom-color","border-left-color","outline-color","box-shadow","fill","stroke"];
function inl(el){var st=el.style;if(!st||!st.length)return;var rec=IO.get(el);if(st.backgroundColor||st.backgroundImage){var gv=goldV(st.backgroundImage&&/grad/.test(st.backgroundImage)?st.backgroundImage:st.backgroundColor);if(gv&&!(rec&&rec["--og-text"])){rec||IO.set(el,rec={});YT.forEach(function(z){z=["--og-"+z[0],z[1]];st.setProperty(z[0],z[1]);rec[z[0]]={o:"",p:"",n:z[1]}})}}var x={ink:isInk(st.backgroundColor),solid:solid(st.backgroundImage&&"none"!==st.backgroundImage&&"initial"!==st.backgroundImage?st.backgroundImage:st.backgroundColor),page:"fixed"===st.position&&/^0/.test(st.top)&&/^0/.test(st.bottom)};
for(var z=st.length,cu=[];z--;)"--"===st[z].slice(0,2)&&"--og-"!==st[z].slice(0,5)&&cu.push(st[z]);var LN=cu.length?NM.concat(cu):NM;for(var i=0;i<LN.length;i++){var n=LN[i],v=st.getPropertyValue(n);if(!v){rec&&rec[n]&&delete rec[n];continue}if(rec&&rec[n]&&rec[n].n===v)continue;var w=/^--(c|a)$/.test(n)?each(v,function(c){return tx(c)}):dark(n,v,x);if(w===v)continue;var pr=st.getPropertyPriority(n);st.setProperty(n,w,pr);rec||IO.set(el,rec={});rec[n]={o:v,p:pr,n:st.getPropertyValue(n)}}}
function undo(el){var rec=IO.get(el);if(rec){for(var n in rec)el.style.getPropertyValue(n)===rec[n].n&&(rec[n].o?el.style.setProperty(n,rec[n].o,rec[n].p):el.style.removeProperty(n));IO.delete(el)}rec=AO.get(el);if(rec){for(n in rec)el.setAttribute(n,rec[n]);AO.delete(el)}}
function attrs(el){["fill","stroke","stop-color"].forEach(function(n){var v=el.getAttribute(n);if(!v||!/^#|rgb|black/i.test(v))return;var r=AO.get(el);if(r&&r[n+"!"]===v)return;var w=tx(v);if(w!==v){r||AO.set(el,r={});r[n]=v;el.setAttribute(n,w)}})}
/* back / next arrows point the other way in English */
function arrow(ps){var a=Array.prototype.map.call(ps,function(p){var n=p.nodeName;return"path"===n?p.getAttribute("d")||"":"polyline"===n?"M"+p.getAttribute("points"):"line"===n?"M"+[p.getAttribute("x1"),p.getAttribute("y1")]+"L"+[p.getAttribute("x2"),p.getAttribute("y2")]:"z"}),t=a.join(" ");
if(!t||/[aAcCqQsStTzZ]/.test(t))return!1;var x=0,y=0,sub=[],cur=null,re=/([mMlLhHvV])([^mMlLhHvV]*)/g,m;while(m=re.exec(t)){var c=m[1],n=(m[2].match(/-?(?:\d+\.\d+|\.\d+|\d+)/g)||[]).map(Number),i=0;do{if(/[hH]/.test(c))x="h"===c?x+n[i++]:n[i++];else if(/[vV]/.test(c))y="v"===c?y+n[i++]:n[i++];else{var nx=n[i++],ny=n[i++];if(/[ml]/.test(c)){x+=nx;y+=ny}else{x=nx;y=ny}}if(/[mM]/.test(c)&&i<=2){sub.push(cur=[[x,y]])}else cur&&cur.push([x,y])}while(i<n.length)}
/* a chevron: three points, the middle one sticks out sideways */
var ch=sub.filter(function(q){return 3===q.length&&Math.abs(q[0][0]-q[2][0])<1.2&&Math.abs(q[1][0]-q[0][0])>2&&Math.abs(q[1][1]-(q[0][1]+q[2][1])/2)<1.2});if(1!==ch.length)return!1;return sub.every(function(q){return q===ch[0]||2===q.length&&Math.abs(q[0][1]-q[1][1])<.5})}
function flipEl(el){if(FL.has(el))return;var r={},d=el.getAttribute("dir");
if("svg"===el.nodeName.toLowerCase()){var ps=el.querySelectorAll("path,polyline,line,circle,rect,polygon");if(ps.length&&ps.length<3&&arrow(ps)&&!el.style.transform&&!(el.parentNode&&/x26bk/.test(el.parentNode.className))){r.a=el.style.scale;el.style.scale="-1 1"}FL.set(el,r);if(!el.getAttribute("style"))return}
if("rtl"===d){el.setAttribute("dir","ltr");r.d=1}var s=el.getAttribute("style");FL.set(el,r);if(!s||null!=r.a)return;var n=flipDecl(s);if(n.replace(/\s/g,"")!==s.replace(/\s/g,"").replace(/;$/,"")){el.setAttribute("style",n);r.o=s;r.n=el.getAttribute("style")}}
function flipDecl(s){var ds=[],m,re=/([\w-]+)\s*:\s*((?:"[^"]*"|'[^']*'|\([^()]*(?:\([^()]*\)[^()]*)*\)|[^;"'(])+)/g;while(m=re.exec(s))ds.push([m[1],m[2].trim()]);var x=ctxOf(ds);return ds.map(function(k){var r=flip(k[0],k[1],x);return r[0]+":"+r[1]}).join(";")}
function unflip(el){var r=FL.get(el);if(!r)return;FL.delete(el);if(null!=r.a)el.style.scale=r.a;if(r.d)el.setAttribute("dir","rtl");if(r.o){var c=el.getAttribute("style")||"";el.setAttribute("style",c===r.n?r.o:flipDecl(c.replace(/direction:\s*ltr/,"direction:"+(/direction:\s*rtl/.test(r.o)?"rtl":"ltr"))).replace(/direction:\s*ltr/,/direction:\s*rtl/.test(r.o)?"direction:rtl":"direction:ltr"))}}
function one(el){var n=el.nodeName;if("STYLE"===n)return style(el);if("SCRIPT"===n)return;if(EN&&!inMap(el))flipEl(el);if(DK){PB(el);el.style&&el.style.length&&!inMap(el)&&inl(el);(el.hasAttribute("fill")||el.hasAttribute("stroke")||el.hasAttribute("stop-color"))&&!inMap(el)&&attrs(el)}}
function inMap(el){return!!(el.closest&&el.closest(MAP))}
function tree(n){one(n);var l=n.querySelectorAll("style,[style],[fill],[stroke],[stop-color]"+(EN?",[dir],svg":"")+(DK?","+BT:""));for(var i=0;i<l.length;i++)one(l[i])}
/* main (black) buttons become white with black text; a sheet over a dimmed page gets the pop-up tone */
var Q=[],qs=0,BT="button,a,.btn,[role=button],[role=tab],label,[onclick]",INKC="rgb(51, 54, 60)",BTNC="rgb(245, 245, 245)";
function PB(el){if(el.matches&&(el.matches(BT)||el.parentNode===document.body||el.style.position))Q.push(el)}
function paintB(){var l=Q;Q=[];for(var i=0;i<l.length;i++){var e=l[i];if(!e.isConnected||e.__pb===Q)continue;e.__pb=Q;var c=getComputedStyle(e),b=c.backgroundColor,f=e.hasAttribute("data-og-btn");
if(e.matches(BT)){var r=e.getBoundingClientRect(),y=(b===INKC||f&&b===BTNC)&&r.height<=84&&!e.querySelector("img,video,canvas")&&!e.disabled;y!==f&&(r.height||!f)&&(y?e.setAttribute("data-og-btn",""):e.removeAttribute("data-og-btn"))}
if("fixed"===c.position){var m=/^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)/.exec(b);if(m&&+m[4]>.15&&+m[1]+ +m[2]+ +m[3]<160||e.querySelector(":scope>.bg,:scope>.ov,:scope>.dim"))e.setAttribute("data-og-pop","")}}}
function qflush(){Q.length&&paintB()}
var mo=new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i],t=m.target;if("attributes"===m.type){if("style"===m.attributeName){DK&&!inMap(t)&&inl(t)}else if(DK){PB(t);if(t.children.length<30&&/show|open|active|sel|on\b/.test(t.className||""))t.querySelectorAll&&t.querySelectorAll("button,.btn").forEach(PB)}continue}if("characterData"===m.type){t=t.parentNode;t&&"STYLE"===t.nodeName&&style(t);continue}if("STYLE"===t.nodeName){style(t);continue}for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];1===n.nodeType&&n.isConnected&&tree(n)}}DK&&qflush()});
function watch(){mo.disconnect();if(DK||EN)mo.observe(document,{childList:!0,subtree:!0,characterData:!0,attributes:!!DK,attributeFilter:DK?["style","class","disabled"]:void 0})}
function base(){var h=document.documentElement,t=document.getElementById("ogTokens");h.classList.toggle("og-dark",!!DK);h.style.colorScheme=DK?"dark":"";h.classList.toggle("og-en",EN);h.setAttribute("dir",EN?"ltr":"rtl");h.lang=EN?"en":"ar";
if(!t&&DK){t=document.createElement("style");t.id="ogTokens";t.setAttribute("data-noskin","");var k,c=":root{";for(k in TK)c+="--og-"+k+":"+TK[k]+";";t.textContent=c+"}html.og-dark{background:var(--og-page)}html.og-dark .app:not(#x#x),html.og-dark .page:not(#x#x#x#x#x#x#x#x#x#x#x){background:var(--og-page)!important}html.og-dark [data-og-pop]{--og-card:"+TK.pop+";--og-chip:"+TK.chip2+"}html.og-dark [data-og-btn]:not(#x#x){--og-ink:var(--og-btn)!important;--og-text:var(--og-onbtn)!important;--og-text0:var(--og-onbtn);--og-onink:var(--og-onbtn);--og-muted:#4A4D54!important;--og-muted0:#4A4D54;--og-dim:#5A5E66!important;--og-dim0:#5A5E66;--og-mid:#D5D8DC;--og-chip:#E6E8EB;--og-chip2:#DADDE1;--og-line:#CFD3D8}html.og-dark input,html.og-dark textarea,html.og-dark select{color-scheme:dark}html.og-dark ::placeholder{color:var(--og-dim)}";(document.head||h).appendChild(t)}else if(t&&!DK)t.remove();
var m=document.querySelector('meta[name="theme-color"]');if(m){m.__o=m.__o||m.content;m.content=DK?TK.page:m.__o}}
function redo(f){mo.disconnect();f();base();document.querySelectorAll("style").forEach(function(s){var r=SO.get(s);r&&s.textContent!==r.n&&SO.delete(s);style(s)});if(DK||EN){tree(document.documentElement);DK&&qflush()}watch()}
function allEls(f){document.querySelectorAll("*").forEach(f)}
window.ogIsDark=function(){return!!DK};window.ogTheme=function(){return PREF};
/* "light" | "dark" | "system" : applied at once, nothing reloads, whatever is typed or running stays as it is */
window.ogSetTheme=function(p){PREF=/^(dark|system)$/.test(p)?p:"light";try{localStorage.setItem("ordergy_theme",PREF)}catch(e){}apply()};
function apply(){var d=want();if(d!==DK)redo(function(){if(DK){allEls(undo);allEls(function(e){e.removeAttribute("data-og-btn");e.removeAttribute("data-og-pop")})}DK=d});try{window.dispatchEvent(new CustomEvent("ogtheme",{detail:!!DK}))}catch(e){}}
if(MQ)MQ.addEventListener?MQ.addEventListener("change",apply):MQ.addListener&&MQ.addListener(apply);
window.ogSkinLang_=function(en){if(en===EN)return;redo(function(){EN||0;if(EN)allEls(unflip);EN=en})};
window.ogSkinCss_=css;
/* maps: the same map, light or dark tiles, changes with the look */
window.ogMapStyle=function(){return"https://tiles.openfreemap.org/styles/"+(DK?"dark":"positron")};
window.ogMapTone=function(){return DK?"Dark":"Light"};
if(DK||EN){base();watch();tree(document.documentElement);DK&&document.addEventListener("DOMContentLoaded",qflush)}
}();
