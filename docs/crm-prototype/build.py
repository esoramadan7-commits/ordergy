import re,json
P='../adm/luc/package/icons/'
A=open('app.js',encoding='utf8').read();I={}
import os
for n in sorted(set(re.findall(r"'([a-z]+(?:-[a-z0-9]+)*)'",A))):
    p=P+n+'.svg'
    if os.path.exists(p) and n not in('list',):
        s=open(p).read();I[n]=re.sub(r'\s*\n\s*','',re.search(r'<svg[^>]*>(.*)</svg>',s,re.S)[1]).strip()
for n in set(re.findall(r"ic\('([a-z0-9-]+)'",A))|set(re.findall(r"(?:btn|ib|mi)\([^,()]+,'([a-z0-9-]+)'",A)):
    if n not in I: print('no icon?',n)
src=open('/tmp/og-app/apps-script/Admin.html',encoding='utf8').read();m=re.search(r'<div class="logo logo-img">\s*(<svg.*?</svg>)',src,re.S);logo=m[1]
html=f'''<!DOCTYPE html>
<html lang="ar" dir="rtl" data-th="light"><head><meta charset="utf-8"><title>ORDERGY CRM</title>
<meta name="claude:search" content="Interactive Arabic prototype of a CRM and operations system for a delivery company, with made-up sample data. The viewer opens a full profile for any merchant, courier or customer, drags cards on sales and recruiting boards, edits segment and automation rules, works tasks, tickets and an inbox, searches by phone number, and switches between staff accounts to see permissions.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap">
<style>
{open('../adm/style.css',encoding='utf8').read()}{open('extra.css',encoding='utf8').read()}</style></head><body>
<aside id="side"><div class="brand"><span>{logo}</span><span><b>ORDER<i>GY</i></b><small>CRM والعمليات</small></span></div><nav id="nav" aria-label="القائمة"></nav><div class="sfoot"><button class="it" id="col"><svg class="i flip" viewBox="0 0 24 24" aria-hidden="true">{I.get("chevrons-right") or re.sub(chr(10),"",re.search(r"<svg[^>]*>(.*)</svg>",open(P+"chevrons-right.svg").read(),re.S)[1])}</svg><span>طي القائمة</span></button></div></aside><div id="shade"></div>
<div id="main"><div class="demo">نموذج للاعتماد: كل الأسماء والأرقام تجريبية، ومفيش حاجة بتتبعت لحد</div><header id="top"></header><main id="page"></main></div>
<div id="ov"></div><div id="tip" role="tooltip"></div><div id="toast" role="status" aria-live="polite"></div>
<script>
{{
/* icons: Lucide (ISC licence) */
const ICO={json.dumps(I,ensure_ascii=False)};
{open('data.js',encoding='utf8').read()}
{A}
window.__t={{S,D,P,A,M,C,O,TASK,TK,go,page}};
}}
</script></body></html>'''
open('index.html','w',encoding='utf8').write(html);print(len(html),len(I))
