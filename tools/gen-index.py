#!/usr/bin/env python3
"""Generate docs/COURIER_INDEX.md from apps-script/CourierJs.html (re-run after every change)."""
import re
s=open('apps-script/CourierJs.html',encoding='utf-8').read()
rows=[];pos=0
for m in re.finditer(r'<(script|style)([^>]*)>(.*?)</\1>',s,re.S):
    kind,attrs,body=m.groups();i=re.search(r'id="([^"]+)"',attrs)
    fns=re.findall(r'function ([A-Za-z0-9_$]+)\(',body)
    rows.append((s.count('\n',0,m.start())+1,kind,i.group(1) if i else '-',len(body),body.count('setInterval('),body.count('new MutationObserver'),body.count('!important'),', '.join(dict.fromkeys(fns))[:90]))
out=['# فهرس CourierJs.html (مولَّد تلقائيًا: python3 tools/gen-index.py)\n','| سطر | نوع | id | حجم | interval | MO | !important | دوال |','|---|---|---|---|---|---|---|---|']
out+=['| %d | %s | %s | %d | %d | %d | %d | %s |'%r for r in rows]
open('docs/COURIER_INDEX.md','w',encoding='utf-8').write('\n'.join(out)+'\n')
print(len(rows),'blocks')
