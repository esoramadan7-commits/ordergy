#!/usr/bin/env python3
"""Remove declarations that a LATER rule with the identical selector (same @media context) overrides.
Safe: same selector => same specificity; later wins when it is !important or the earlier one is not.
usage: css-dedupe.py file.html"""
import re,sys
def decls(body):
    out=[];cur='';q=None;d=0
    for ch in body:
        if q:
            cur+=ch
            if ch==q:q=None
            continue
        if ch in '"\'':q=ch;cur+=ch;continue
        if ch=='(':d+=1
        if ch==')':d-=1
        if ch==';' and d==0: out.append(cur);cur=''
        else: cur+=ch
    if cur.strip():out.append(cur)
    return out
def parse(css,ctx,rules):
    i=0;n=len(css);items=[]
    while i<n:
        b=css.find('{',i)
        if b<0: items.append(('raw',css[i:]));break
        head=css[i:b];d=0;k=b
        while k<n:
            if css[k]=='{':d+=1
            elif css[k]=='}':
                d-=1
                if d==0:break
            k+=1
        body=css[b+1:k]
        if re.match(r'\s*@(media|supports)',head):
            sub=[];items.append(('at',head,sub));parse(body,ctx+(head.strip(),),sub);sub_rules=sub
            items[-1]=('at',head,sub)
            rules.append(items[-1]) if False else None
        elif head.strip().startswith('@'): items.append(('raw',head+'{'+body+'}'))
        else:
            r={'k':'rule','head':head,'ds':decls(body),'ctx':ctx};items.append(('rule',r));rules.append(r)
        i=k+1
    return items
def ser(items):
    o=[]
    for it in items:
        if it[0]=='raw':o.append(it[1])
        elif it[0]=='at':o.append(it[1]+'{'+ser(it[2])+'}')
        else:
            r=it[1]
            if r['ds']:o.append(r['head']+'{'+';'.join(r['ds'])+'}')
    return ''.join(o)
def process(css):
    rules=[];items=parse(css,(),rules)
    # note: rules inside @media are collected through the recursive parse via shared list
    return items,rules
def run(css):
    rules=[]
    def parse2(css,ctx):
        i=0;n=len(css);items=[]
        while i<n:
            b=css.find('{',i)
            if b<0: items.append(('raw',css[i:]));break
            head=css[i:b];d=0;k=b
            while k<n:
                if css[k]=='{':d+=1
                elif css[k]=='}':
                    d-=1
                    if d==0:break
                k+=1
            body=css[b+1:k]
            if re.match(r'\s*@(media|supports)',head): items.append(('at',head,parse2(body,ctx+(re.sub(r'\s+','',head),))))
            elif head.strip().startswith('@'): items.append(('raw',head+'{'+body+'}'))
            else:
                r={'head':head,'sel':re.sub(r'\s+',' ',head.strip()),'ds':decls(body),'ctx':ctx};items.append(('rule',r));rules.append(r)
            i=k+1
        return items
    items=parse2(css,())
    last={}  # (ctx,sel,prop) -> (important) of latest seen scanning backwards
    removed=0
    for r in reversed(rules):
        keep=[]
        for dcl in r['ds']:
            if ':' not in dcl: keep.append(dcl);continue
            p,v=dcl.split(':',1);p=p.strip().lower();imp='!important' in v.replace(' ','')
            if p.startswith('--') or '-webkit-' in v or '-moz-' in v or v.strip().startswith('-'): keep.append(dcl);continue
            key=(r['ctx'],r['sel'],p)
            if key in last and (last[key] or not imp): removed+=1;continue
            # first seen from the end (latest) or weaker: record strongest
            last[key]=last.get(key,False) or imp
            keep.append(dcl)
        r['ds']=keep
    return ser(items),removed
f=sys.argv[1];s=open(f).read();n0=len(s);tot=0
def sub(m):
    global tot
    nb,r=run(m.group(2));tot+=r;return m.group(1)+nb+m.group(3)
s=re.sub(r'(<style[^>]*>)(.*?)(</style>)',sub,s,flags=re.S)
open(f,'w').write(s);print(f,'overridden declarations removed:',tot,'bytes:',n0-len(s))
