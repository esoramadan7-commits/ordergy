import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from lib import *
reset();s=math.sin;c=math.cos;pi=math.pi
P=mat('paint','#0d0d0f',.22,.3,1);G=mat('gold','#F5B92E',.28,.2,1);K=mat('rubber','#0b0b0c',.88);CH=mat('chrome','#d8dadd',.14,1);A=mat('alloy','#8f9499',.38,1);D=mat('dark','#17181a',.55,.4);S=mat('seat','#121213',.62);H=mat('headlight','#fff3d6',.08,0,1,3);T=mat('taillight','#ff2a1a',.2,0,1,2);GL=mat('mirror','#dfe6ee',.03,1);E_=mat('engine','#3b3e42',.48,.85);BX=mat('boxshell','#0f1011',.42,.0,.4);O_=mat('amber','#ff9a1f',.2,0,1,.6)
root=empty('bike');WR=.305
def wheel(name,x,wid,disc):
    w=empty(name,(x,0,WR),root);o=[]
    t=wid/2;tr=[]
    for a in range(-6,7):
        th=a/6*pi*.62;tr.append((WR-t+ t*c(th)*1.0,t*s(th)))
    o.append(lathe('tyre',tr,K,w,72))
    # tread blocks
    bm=bmesh.new()
    for i in range(56):
        for sd in(-1,0,1):
            an=2*pi*(i+(.5 if sd else 0))/56;m=M.Rotation(-an,4,'Y')@M.Translation((WR-.0015-(.007 if sd else 0),sd*t*.52,0))@M.Rotation(sd*.5,4,'Z')@M.Diagonal((.008,t*.42,.019,1));bmesh.ops.create_cube(bm,size=1,matrix=m)
    o.append(bm_obj('tread',bm,K,w,False))
    rr=WR-wid*.92
    o.append(lathe('rim',[(rr+.004,-t*.62),(rr-.004,-t*.66),(rr-.012,-t*.4),(rr-.016,0),(rr-.012,t*.4),(rr-.004,t*.66),(rr+.004,t*.62)],CH,w,72))
    o.append(cyl('hub',(0,-.05,0),(0,.05,0),.034,A,w,seg=28,bev=.004));o.append(cyl('axle',(0,-.09,0),(0,.09,0),.009,CH,w,seg=12))
    for sd in(-1,1):o.append(cyl('fl',(0,sd*.038,0),(0,sd*.043,0),.046,A,w,seg=28))
    for i in range(36):
        sd=1 if i%2 else -1;an=2*pi*i/36;k=an+(.36 if i%4<2 else -.36);o.append(cyl('sp',(.042*c(k),sd*.04,.042*s(k)),((rr-.012)*c(an),sd*.006,(rr-.012)*s(an)),.0016,CH,w,seg=5))
    if disc:
        o.append(lathe('disc',[(.075,.058),(.12,.058),(.12,.062),(.075,.062),(.075,.058)],A,w,48))
        for i in range(5):an=2*pi*i/5;o.append(cyl('dl',(.03*c(an),.05,.03*s(an)),(.08*c(an+.3),.06,.08*s(an+.3)),.006,A,w,seg=8))
    else:
        o.append(cyl('drum',(0,-.062,0),(0,-.02,0),.075,A,w,seg=36,bev=.006))
        o.append(lathe('sprocket',[(.04,.05),(.095,.05),(.095,.054),(.04,.054)],A,w,40))
    return w
wheel('wheelF',.66,.085,True);wheel('wheelR',-.63,.105,False)
# ---- steering group (tilted fork)
f=empty('fork',(0,0,0),root);hd=V((.41,0,.86));ax=V((.66,0,WR));d=(ax-hd).normalized();L=(ax-hd).length
off=.045
for sd in(-1,1):
    y=sd*.088;u=hd+V((off,y,.03));e=ax+V((0,y,0));mid=u.lerp(e,.5)
    cyl('stan',u-d*.1,mid,.0165,CH,f);cyl('slider',mid,e+d*.02,.024,D,f,bev=.004);cyl('gait',mid-d*.12,mid,.026,K,f)
    for i in range(7):cyl('gr',mid-d*(.115-.017*i),mid-d*(.108-.017*i),.0295,K,f,seg=18)
    cyl('ind',(.47,sd*.13,.80),(.47,sd*.19,.80),.008,K,f,seg=10);loft('indl',[(.445,.80,.01,.01,0),(.46,.80,.026,.022,0),(.485,.80,.024,.02,0),(.497,.80,.008,.008,0)],O_,f,1).location=(0,sd*.205,0)
for z in(-.02,-.19):
    q=hd-d*(-.0)+d*(-z)+V((off*.6,0,.03));box('yoke',q,(.09,.225,.028),A,f,.008)
cyl('stem',hd+V((0,0,.07)),hd+d*.22,.024,D,f)
# front fender follows the tyre
def fender(n,x,r,w,a0,a1,m,p):
    bm=bmesh.new();R=[]
    for i in range(19):
        a=a0+(a1-a0)*i/18;q=[]
        for j in range(7):
            u=(j-3)/3;rr=r-.026*u*u;q.append(bm.verts.new((x+rr*c(a),u*w,WR+rr*s(a))))
        R.append(q)
    for a_,b in zip(R,R[1:]):
        for j in range(6):bm.faces.new((a_[j],a_[j+1],b[j+1],b[j]))
    o=bm_obj(n,bm,m,p);md=o.modifiers.new('t','SOLIDIFY');md.thickness=.004;apply(o);sharp(o,50)
fender('ffen',.66,WR+.035,.062,.12*pi,.93*pi,P,f)
for sd in(-1,1):tube('fst',[(.66,sd*.085,WR+.03),(.70,sd*.07,WR+.2),(.68,sd*.055,WR+.325)],.005,CH,f)
box('caliper',(.58,.075,WR+.075),(.06,.03,.075),G,f,.01)
# headlight, cluster, bars
loft('hlbody',[(.44,.86,.05,.05,.2),(.48,.862,.098,.09,.35),(.53,.862,.108,.098,.35),(.555,.862,.104,.094,.35)],P,f)
loft('lens',[(.548,.862,.092,.082,.35),(.562,.862,.088,.078,.35),(.574,.862,.06,.055,.2)],H,f);
loft('ring',[(.54,.862,.103,.093,.35),(.558,.862,.101,.091,.35)],CH,f)
for y in(-.045,.045):cyl('clock',(.425,y,.965),(.45,y,.995),.04,D,f,bev=.006);cyl('clockg',(.425-.001,y,.9655),(.424,y,.964),.034,GL,f)
tube('bar',[(.36,.37,1.02),(.40,.25,1.035),(.425,.11,.985),(.425,-.11,.985),(.40,-.25,1.035),(.36,-.37,1.02)],.011,CH,f)
for sd in(-1,1):
    cyl('grip',(.385,sd*.275,1.031),(.357,sd*.385,1.018),.0175,K,f,bev=.004);tube('lever',[(.42,sd*.255,1.025),(.445,sd*.30,1.015),(.415,sd*.385,1.005)],.0055,A,f);box('perch',(.405,sd*.245,1.032),(.035,.04,.03),D,f,.006)
    tube('mst',[(.40,sd*.235,1.04),(.40,sd*.27,1.13),(.37,sd*.33,1.20)],.0055,D,f)
    m=loft('mir',[(-.022,0,.02,.012,.2),(-.014,0,.066,.04,.35),(0,0,.072,.044,.35),(.004,0,.066,.04,.35)],D,f);m.matrix_basis=M.Translation((.36,sd*.355,1.225))@M.Rotation(pi,4,'Z')@M.Rotation(-sd*.2,4,'Z')
    g=loft('mirg',[(.003,0,.062,.036,.35),(.006,0,.06,.034,.35)],GL,f,1);g.matrix_basis=m.matrix_basis.copy()
tube('cable1',[(.41,.24,1.03),(.52,.16,1.0),(.52,.08,.80),(.60,.08,.5)],.004,K,f);tube('cable2',[(.41,-.24,1.03),(.53,-.15,.98),(.50,-.05,.80),(.40,-.03,.70)],.004,K,f)
# ---- frame
tube('spine',[(.40,0,.82),(.18,0,.76),(-.12,0,.68),(-.26,0,.55),(-.24,0,.34)],.022,D,root)
tube('down',[(.41,0,.76),(.33,0,.52),(.24,0,.30),(.05,0,.235),(-.24,0,.27)],.018,D,root)
for sd in(-1,1):
    tube('rail',[(-.10,sd*.05,.70),(-.45,sd*.105,.735),(-.86,sd*.10,.79)],.014,D,root);tube('stay',[(-.24,sd*.07,.36),(-.42,sd*.10,.58),(-.60,sd*.105,.75)],.012,D,root)
    tube('swing',[(-.22,sd*.075,.32),(-.44,sd*.09,.31),(-.66,sd*.088,WR)],.018,D,root)
    a,b=V((-.56,sd*.125,.335)),V((-.44,sd*.125,.70));cyl('shock',a,b,.012,CH,root);cyl('shockc',a.lerp(b,.55),b,.024,D,root,bev=.004)
    pts=[a.lerp(b,.08+.75*i/80)+V((c(i*.62)*.026,s(i*.62)*.026,0)) for i in range(81)];tube('spring',pts,.0045,G,root,4,poly=True)
    cyl('peg',(-.14,sd*.10,.30),(-.14,sd*.235,.30),.013,K,root,bev=.003);cyl('peg2',(-.50,sd*.13,.40),(-.50,sd*.225,.40),.011,K,root)
    tube('pegb',[(-.24,sd*.08,.30),(-.18,sd*.10,.29),(-.14,sd*.105,.30)],.01,D,root)
    # side panel
    p=loft('side',[(-.33,.60,.012,.05,.4),(-.27,.60,.022,.085,.5),(-.14,.605,.026,.095,.5),(-.03,.63,.022,.065,.4),(.02,.65,.01,.03,.2)],P,root);p.location=(0,sd*.10,0)
    q=loft('sidestripe',[(-.26,.60,.008,.010,.3),(-.14,.61,.014,.014,.3),(-.02,.635,.008,.008,.3)],G,root,1);q.location=(0,sd*.118,0)
    tube('tst',[(-.80,sd*.10,.77),(-.86,sd*.155,.74)],.007,K,root);loft('tind',[(-.885,.74,.008,.008,0),(-.87,.74,.024,.02,0),(-.85,.74,.02,.017,0)],O_,root,1).location=(0,sd*.17,0)
fender('rfen',-.63,WR+.05,.075,.02*pi,.80*pi,P,root)
# tank and seat
loft('tank',[(-.05,.79,.055,.045,.3),(.0,.805,.095,.07,.4),(.10,.83,.135,.095,.4),(.22,.845,.15,.105,.35),(.32,.845,.135,.095,.3),(.385,.83,.09,.07,.2),(.41,.82,.045,.04,.1)],P,root,3)
for sd in(-1,1):
    k=loft('knee',[(-.0,.815,.006,.03,.3),(.08,.825,.012,.05,.4),(.18,.835,.012,.05,.4),(.24,.84,.006,.025,.2)],K,root);k.location=(0,sd*.135,0)
    k=loft('tstripe',[(.10,.80,.006,.006,.2),(.22,.80,.01,.012,.2),(.34,.82,.006,.007,.2)],G,root,1);k.location=(0,sd*.142,0);k.rotation_euler=(0,0,-sd*.10)
cyl('cap',(.17,0,.945),(.165,0,.958),.036,CH,root,bev=.004)
loft('seat',[(.0,.80,.05,.022,.4),(-.04,.80,.085,.035,.5),(-.16,.79,.118,.04,.6),(-.30,.795,.135,.042,.6),(-.38,.82,.13,.048,.6),(-.52,.835,.12,.046,.6),(-.62,.84,.09,.034,.5),(-.65,.84,.05,.018,.4)],S,root,3)
# engine
loft('case',[(-.17,.33,.05,.05,.5),(-.13,.335,.095,.095,.6),(.0,.335,.11,.105,.6),(.12,.33,.10,.09,.6),(.17,.32,.06,.05,.5)],E_,root)
for sd in(-1,1):
    cyl('cov',(-.05,sd*.09,.335),(-.05,sd*.132,.335),.082,A,root,seg=36,bev=.012);cyl('cov2',(.075,sd*.09,.325),(.075,sd*.12,.325),.052,A,root,seg=30,bev=.01)
    for i in range(5):an=i*2*pi/5+.3;cyl('bolt',(-.05+.068*c(an),sd*.13,.335+.068*s(an)),(-.05+.068*c(an),sd*.137,.335+.068*s(an)),.006,CH,root,seg=6)
R=M.Rotation(-.18,4,'Y')
for i in range(11):
    z=.445+i*.0165;box('fin',(.05+(z-.44)*.18,0,z),(.17-.02*(i>8),.165-.02*(i>8),.0055),E_,root,.002,1,R)
box('cylb',(.066,0,.53),(.115,.115,.19),E_,root,.01,2,R);box('head',(.088,0,.645),(.135,.13,.05),A,root,.014,3,R);cyl('plug',(.10,-.05,.65),(.15,-.10,.665),.01,K,root)
cyl('carb',(-.045,0,.60),(.02,0,.605),.032,A,root,bev=.005);box('air',(-.14,0,.60),(.13,.13,.16),D,root,.03)
tube('ex1',[(.115,-.02,.60),(.23,-.06,.575),(.285,-.085,.44),(.22,-.115,.27),(.02,-.135,.225),(-.22,-.15,.24)],.0205,CH,root,10)
cyl('muf',(-.22,-.155,.245),(-.76,-.175,.335),.044,CH,root,seg=32,bev=.012);cyl('muf2',(-.76,-.175,.335),(-.79,-.176,.340),.02,K,root);
bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.1,segments=2,affect='EDGES');bmesh.ops.transform(bm,matrix=M.Translation((-.42,-.212,.285))@M.Rotation(.165,4,'Y')@M.Diagonal((.26,.006,.05,1)),verts=bm.verts);bm_obj('shield',bm,D,root)
# chain, stands, plate, tail
tube('chain1',[(-.02,.105,.37),(-.32,.10,.41),(-.63,.055,.40)],.0065,A,root,4);tube('chain2',[(-.02,.105,.30),(-.32,.10,.24),(-.63,.055,.21)],.0065,A,root,4);box('cguard',(-.33,.112,.405),(.52,.018,.05),D,root,.008,2,M.Rotation(-.03,4,'Y'))
tube('sidest',[(-.05,.10,.24),(-.10,.17,.15),(-.13,.25,.02)],.010,D,root)
loft('tail',[(-.80,.80,.05,.03,.4),(-.84,.80,.07,.036,.4),(-.865,.80,.062,.030,.4),(-.875,.80,.04,.018,.3)],T,root);box('plate',(-.935,0,.55),(.006,.19,.13),mat('plate','#e9eaec',.5),root,.002,1,M.Rotation(.25,4,'Y'));tube('plst',[(-.84,0,.74),(-.90,0,.67),(-.93,0,.60)],.01,K,root)
# rack + delivery box (its own node)
for sd in(-1,1):tube('rack',[(-.42,sd*.15,.865),(-.60,sd*.155,.90),(-.98,sd*.155,.90)],.010,D,root);tube('rackl',[(-.60,sd*.12,.76),(-.74,sd*.15,.84),(-.88,sd*.155,.90)],.009,D,root)
for x in(-.60,-.72,-.84,-.97):tube('rk',[(x,-.155,.90),(x,.155,.90)],.008,D,root)
b=empty('dbox',(-.745,0,.912),root);X=.46;Y=.46;Z=.44
box('shell',(0,0,Z*.40),(X,Y,Z*.80),BX,b,.028,5);box('lid',(0,0,Z*.80+.055),(X+.018,Y+.018,.10),BX,b,.03,5);box('seal',(0,0,Z*.80+.002),(X-.01,Y-.01,.012),K,b,.002,1)
for sd in(-1,1):box('trim',(sd*0,sd*(Y/2+.001),Z*.075),(X*.86,.006,.018),G,b,.002,1)
box('trimb',(-X/2-.001,0,Z*.075),(.006,Y*.86,.018),G,b,.002,1);box('latch',(-X/2-.012,0,Z*.79),(.02,.07,.05),CH,b,.006);box('refl',(-X/2-.003,0,Z*.70),(.004,.30,.022),T,b,.001,1)
for sd in(-1,1):box('hinge',(X/2+.006,sd*.13,Z*.80),(.016,.05,.04),D,b,.004)
# logo planes (textured in the page with the original logo)
LG=mat('boxlogo','#ffffff',.45)
def quad(n,co,p):
    bm=bmesh.new();v=[bm.verts.new(x) for x in co];f=bm.faces.new(v);uv=bm.loops.layers.uv.new();[setattr(l[uv],'uv',q) for l,q in zip(f.loops,((0,0),(1,0),(1,1),(0,1)))];bm_obj(n,bm,LG,p,False)
y=Y/2+.004;quad('lgL',[(.17,y,.06),(-.17,y,.06),(-.17,y,.32),(.17,y,.32)],b);quad('lgR',[(-.17,-y,.06),(.17,-y,.06),(.17,-y,.32),(-.17,-y,.32)],b);x=-X/2-.004;quad('lgB',[(x,.17,.05),(x,-.17,.05),(x,-.17,.31),(x,.17,.31)],b)
# join by parent + material
bpy.context.view_layer.update()
gr={}
for o in list(bpy.context.scene.objects):
    if o.type=='MESH' and o.parent and o.data.materials[0]: gr.setdefault((o.parent.name,o.data.materials[0].name),[]).append(o)
for (p,m),l in gr.items():
    for o in l:
        o.data.transform(o.matrix_basis);o.matrix_basis=M.Identity(4)
    if len(l)>1:join(l,p+'_'+m)
    else:l[0].name=p+'_'+m
print('tris',sum(len(p.vertices)-2 for o in bpy.context.scene.objects if o.type=='MESH' for p in o.data.polygons))
bpy.ops.wm.save_as_mainfile(filepath='/tmp/bike.blend');export('/tmp/bike.glb')
if len(sys.argv)>1:
    fl=box('floor',(0,0,-.05),(30,30,.1),mat('fl','#77736c',.6),None,0)
    H_='../ph/hdri/cedar_bridge_sunset_1.hdr';shot(sys.argv[1],(1.75,-2.2,1.25),(-.1,0,.6),hdri=os.path.abspath(H_));shot(sys.argv[1].replace('.png','2.png'),(-1.9,1.9,1.35),(-.1,0,.62))
