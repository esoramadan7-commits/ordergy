/* server side: only texts that leave the app (push) need it; every screen text is translated on the phone */
var OG_TR_=null;
function ogTrEn_(s){if(!OG_TR_){try{var t=HtmlService.createHtmlOutputFromFile('I18nEn').getContent(),m=/<script[^>]*>([\s\S]*)<\/script>/.exec(t);OG_TR_=ogI18nMake_(m?m[1]:'')}catch(e){OG_TR_=function(x){return x}}}return OG_TR_(String(s==null?'':s))}
