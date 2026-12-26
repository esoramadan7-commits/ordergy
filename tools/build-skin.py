#!/usr/bin/env python3
"""Puts src/index/ogSkin.js into apps-script/Index.html (script id="ogSkin", right after the language engine)."""
import re,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
js=open(R+'/src/index/ogSkin.js').read().strip()
st=open(R+'/src/index/ogSettings.js').read().strip()
la=open(R+'/src/index/ogLaunch.js').read().strip()
p=R+'/apps-script/Index.html';s=open(p).read()
tag='<script id="ogSkin">'+js+'</script>\n<script id="ogSettings">'+st+'</script>\n<script id="ogLaunchJs">'+la+'</script>'
s=re.sub(r'\n<script id="(?:ogSkin|ogSettings|ogLaunchJs)">.*?</script>','',s,flags=re.S)
i=s.index('</script>',s.index('<script id="ogLangEngine">'))+9
s=s[:i]+'\n'+tag+s[i:]
open(p,'w').write(s);print('ogSkin',len(js))
