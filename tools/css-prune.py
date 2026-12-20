#!/usr/bin/env python3
"""Drop CSS rules whose selectors ALL target removed (dead) UI. usage: css-prune.py file.html"""
import re,sys
DEAD=re.compile(r'\.og4-(tr|bc|cd|c1|icp|ad|c3|sg|su|ln|bd)\b|ogChatModal|ogChatList|ogChatTitle|og-p4|og27|og63|og73|ogc2-|ogSeen26|ogc27|ogChatSend|ogChatClose|#ogChatIn\b')
def split_sel(s):
    out=[];d=0;cur=''
    for ch in s:
        if ch in '([':d+=1
        if ch in ')]':d-=1
        if ch==',' and d==0: out.append(cur);cur=''
        else: cur+=ch
    out.append(cur);return out
def prune(css):
    out=[];i=0;n=len(css);removed=0
    while i<n:
        b=css.find('{',i)
        if b<0: out.append(css[i:]);break
        head=css[i:b]
        # find matching brace
        d=0;k=b
        while k<n:
            if css[k]=='{':d+=1
            elif css[k]=='}':
                d-=1
                if d==0:break
            k+=1
        body=css[b+1:k]
        if head.strip().startswith('@'):
            if re.match(r'\s*@(media|supports)',head):
                nb,r=prune(body);removed+=r;out.append(head+'{'+nb+'}')
            else: out.append(head+'{'+body+'}')
        else:
            sels=split_sel(head)
            live=[x for x in sels if not DEAD.search(x)]
            if not live: removed+=1
            elif len(live)<len(sels): removed+=len(sels)-len(live);out.append(','.join(live)+'{'+body+'}')
            else: out.append(head+'{'+body+'}')
        i=k+1
    return ''.join(out),removed
f=sys.argv[1];s=open(f).read();tot=0;n0=len(s)
def sub(m):
    global tot
    nb,r=prune(m.group(2));tot+=r;return m.group(1)+nb+m.group(3)
s=re.sub(r'(<style[^>]*>)(.*?)(</style>)',sub,s,flags=re.S)
open(f,'w').write(s);print(f,'rules/selectors removed:',tot,'bytes:',n0-len(s))
