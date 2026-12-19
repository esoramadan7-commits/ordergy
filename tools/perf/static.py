#!/usr/bin/env python3
"""Static metrics of the courier bundle. Usage: python3 tools/perf/static.py [file]"""
import re,sys,json
f=sys.argv[1] if len(sys.argv)>1 else 'apps-script/CourierJs.html'
s=open(f,encoding='utf-8').read()
L=s.split('\n')
sc=re.findall(r'<script([^>]*)>(.*?)</script>',s,re.S)
st=re.findall(r'<style([^>]*)>(.*?)</style>',s,re.S)
m={
 'bytes':len(s.encode()),'lines':len(L),'longest_line':max(map(len,L)),
 'lines_over_5k':sum(len(l)>5000 for l in L),
 'scripts':len(sc),'styles':len(st),'css_bytes':sum(len(b) for _,b in st),
 'base64_bytes':sum(len(x) for x in re.findall(r'data:image/[a-z]+;base64,[A-Za-z0-9+/=]+',s)),
 'important':s.count('!important'),
 'setInterval':s.count('setInterval('),'MutationObserver':s.count('new MutationObserver'),
 'courierCall_wraps':s.count('window.courierCall=function'),
 'courierRender_wraps':s.count('window.courierRender='),
}
print(json.dumps(m,ensure_ascii=False,indent=1))
