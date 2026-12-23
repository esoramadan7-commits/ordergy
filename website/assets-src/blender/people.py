# Courier, merchant and customer. Body: MakeHuman base mesh (CC0). Clothes: cloth simulation from the rest pose into the final pose.
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from lib import *
import numpy as np
D='/home/user/makehumancommunity/makehuman/makehuman/data/';WHO=sys.argv[1];SHOT=sys.argv[2] if len(sys.argv)>2 else None
reset()
# ---------- base mesh + targets
vs=[];groups={};g=None;uvs=[]
for l in open(D+'3dobjs/base.obj'):
    if l[:2]=='v ':vs.append([float(x) for x in l.split()[1:4]])
    elif l[:2]=='vt':uvs.append([float(x) for x in l.split()[1:3]])
    elif l[:2]=='g ':g=l[2:].strip();groups.setdefault(g,[])
    elif l[:2]=='f ':groups[g].append([int(x.split('/')[0])-1 for x in l.split()[1:]])
vs=np.array(vs)
def target(p,w):
    for l in open(D+'targets/'+p+'.target'):
        q=l.split()
        if len(q)==4 and q[0][0]!='#':vs[int(q[0])]+=w*np.array([float(x) for x in q[1:]])
MIX={'rider':(.55,.45,'averagemuscle-averageweight',.5),'stand':(.55,.45,'averagemuscle-averageweight',.5),'merchant':(.6,.4,'averagemuscle-maxweight',.45),'customer':(.75,.25,'averagemuscle-averageweight',.3)}[WHO]
target('macrodetails/caucasian-male-young',MIX[0]);target('macrodetails/african-male-young',MIX[1]*.6);target('macrodetails/caucasian-male-old',.15 if WHO=='merchant' else 0)
target('macrodetails/universal-male-young-averagemuscle-averageweight',1-MIX[3]);target('macrodetails/universal-male-young-'+MIX[2],MIX[3])
vs=np.stack([vs[:,0],-vs[:,2],vs[:,1]],1)*.1
floor=min(vs[i][2] for f in groups['body'] for i in f);vs[:,2]-=floor
vs*=1.76/max(vs[i][2] for f in groups['body'] for i in f)
# ---------- reduced skeleton
sk=json.load(open(D+'rigs/default.mhskel'));J=lambda n:V(vs[sk['joints'][n]].mean(0))
B={'hips':('root','spine05',None),'spine':('spine04','spine03','hips'),'chest':('spine02','spine01','spine'),'neck':('neck01','neck03','chest'),'head':('head','head','neck')}
for s in'LR':
    B.update({'clav'+s:('clavicle.'+s,'shoulder01.'+s,'chest'),'arm'+s:('upperarm01.'+s,'upperarm02.'+s,'clav'+s),'fore'+s:('lowerarm01.'+s,'lowerarm02.'+s,'arm'+s),'hand'+s:('wrist.'+s,'wrist.'+s,'fore'+s),'thigh'+s:('upperleg01.'+s,'upperleg02.'+s,'hips'),'shin'+s:('lowerleg01.'+s,'lowerleg02.'+s,'thigh'+s),'foot'+s:('foot.'+s,'foot.'+s,'shin'+s)})
    for i in range(1,6):
        for k in(1,2,3):n=f'finger{i}-{k}.{s}';B[f'f{i}{k}{s}']=(n,n,'hand'+s if k==1 else f'f{i}{k-1}{s}')
rep={}
for k,(a,b,_) in B.items():rep[a]=k;rep[b]=k
def owner(n):
    while n and n not in rep:n=sk['bones'][n]['parent']
    return rep.get(n,'hips')
ad=bpy.data.armatures.new('rig');rig=bpy.data.objects.new('rig',ad);bpy.context.scene.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig;bpy.ops.object.mode_set(mode='EDIT')
for k,(a,b,p) in B.items():
    e=ad.edit_bones.new(k);e.head=J(a+'____head');e.tail=J(b+'____tail')
    if p:e.parent=ad.edit_bones[p]
bpy.ops.object.mode_set(mode='OBJECT')
W=json.load(open(D+'rigs/default_weights.mhw'))['weights'];VW={}
for b,l in W.items():
    o=owner(b)
    for v,w in l:VW.setdefault(v,{});VW[v][o]=VW[v].get(o,0)+w
def part(n,faces,m,sub=0,off=0,smooth=0,noise=0):
    ids=sorted({i for f in faces for i in f});mp={v:i for i,v in enumerate(ids)}
    me=bpy.data.meshes.new(n);me.from_pydata([tuple(vs[i]) for i in ids],[],[[mp[i] for i in f] for f in faces]);o=add(bpy.data.objects.new(n,me),m)
    for b in B:o.vertex_groups.new(name=b)
    for i,v in enumerate(ids):
        for b,w in VW.get(v,{'hips':1}).items():o.vertex_groups[b].add([i],w,'REPLACE')
    return o,ids
def bake(o):apply(o)
def center(f):return vs[f].mean(0)
def top(f):  # strongest bone of a face
    t={}
    for i in f:
        for b,w in VW.get(i,{}).items():t[b]=t.get(b,0)+w
    return max(t,key=t.get) if t else 'hips'
C=WHO in('rider','stand')
skin=mat('skin',{'rider':'#a06c49','stand':'#a06c49','merchant':'#9a6643','customer':'#a87350'}[WHO],.48);jk=mat('jacket',{'rider':'#141517','stand':'#141517','merchant':'#d9d4ca','customer':'#5b6f86'}[WHO],.78);pn=mat('pants',{'rider':'#232528','stand':'#232528','merchant':'#34373d','customer':'#c1b49b'}[WHO],.85);sh=mat('shoe','#101113',.5);so=mat('sole','#e8e8e6' if not C else '#F5B92E',.6)
tt=groups['helper-tights'];body=groups['body']
waist=J('spine05____tail').z+.0;wr=J('wrist.L____head');el=J('lowerarm01.L____head');ank=J('foot.L____head').z
short=WHO in('merchant','customer')
def isleg(f):return top(f)[:5] in('thigh','shinL','shinR','footL','footR') or center(f)[2]<waist-.02 and top(f) in('hips',)
def handish(f):return top(f)[0]=='f' and top(f)[1].isdigit() or top(f)[:4]=='hand'
def pastw(f,cut):
    s=1 if center(f)[0]>0 else -1;c=V((abs(center(f)[0]),center(f)[1],center(f)[2]));d=(wr-el);return (c-el).dot(d)/d.length_squared>cut
def isarm(f):return top(f)[:4]=='fore' or handish(f)
jf=[f for f in tt if not (top(f)[:5] in('shinL','shinR','footL','footR')) and center(f)[2]>waist-.13 and not(top(f)[:5]=='thigh' and center(f)[2]<waist-.13) and not handish(f) and not(isarm(f) and pastw(f,-.12 if short else .97))]
pf=[f for f in tt if not isarm(f) and top(f)[:4] not in('arm','clav') and center(f)[2]<waist+.03 and center(f)[2]>ank-.035 and top(f)[:3]!='arm' and abs(center(f)[0])<.42]
O={}
hb=[f for f in body if (top(f) in('head','neck') and not C) or handish(f) or (short and isarm(f)) or center(f)[2]>J('neck01____head').z-.05 and abs(center(f)[0])<.12]
O['skin'],_=part('skin',hb,skin)
col,_=part('col',[f for f in body],None)
O['jacket'],_=part('jacket',jf,jk);O['pants'],_=part('pants',pf,pn)
# ---------- pose
pb=rig.pose.bones
def upd():bpy.context.view_layer.update()
def place(b,R):  # world rotation applied to the rest orientation, about the bone's own head
    upd();h=pb[b].head.copy();pb[b].matrix=M.Translation(h)@(R@ad.bones[b].matrix_local.to_3x3()).to_4x4();upd()
def rd(b):return (ad.bones[b].tail_local-ad.bones[b].head_local).normalized()
def frame(a,b):
    x=a.normalized();y=(b-x*b.dot(x)).normalized();return M((x,y,x.cross(y))).transposed()
def aim(b,d,n0=None,n=None):
    d=V(d).normalized()
    if n is None:place(b,rd(b).rotation_difference(d).to_matrix())
    else:place(b,frame(d,V(n))@frame(rd(b),n0).inverted())
def limb(u,l,t,pole):
    upd();a=pb[u].head.copy();t=V(t);L1=(ad.bones[l].head_local-ad.bones[u].head_local).length;L2=ad.bones[l].length;d=t-a;n=min(d.length,(L1+L2)*.995);d.normalize();x=(L1*L1-L2*L2+n*n)/(2*n);h=math.sqrt(max(0,L1*L1-x*x));p=V(pole);p=(p-d*p.dot(d)).normalized();k=a+d*x+p*h
    aim(u,k-a);upd();aim(l,t-pb[l].head)
def palm(s):
    i,p,h=(ad.bones[x+s].head_local for x in('f21','f51','hand'));n=((i-h).cross(p-h)).normalized();return n if s=='L' else -n
def hand(s,d,n,curl,thumb=.4,point=False):
    """d: wrist to knuckles, n: where the palm faces"""
    r=palm(s);rr=r if r.dot(V((0,0,-1)))>0 or True else -r
    aim('hand'+s,d,PALM[s],n)
    for i in range(1,6):
        for k in(1,2,3):
            b=f'f{i}{k}{s}';c=(thumb if i==1 else (.12 if point and i==2 else curl[k-1]));upd()
            ax=pb['hand'+s].matrix.to_3x3()@(ad.bones['hand'+s].matrix_local.to_3x3().inverted()@(rd('hand'+s).cross(PALM[s])).normalized())
            R0=pb[b].matrix.to_3x3();h=pb[b].head.copy();pb[b].matrix=M.Translation(h)@(M.Rotation(c,3,ax)@R0).to_4x4();upd()
# palm normal in the rest pose, checked against the finger bend (fingers bend toward the palm)
PALM={}
for s in'LR':
    i=palm(s);tip=ad.bones['f33'+s].tail_local-ad.bones['f31'+s].head_local;mid=ad.bones['f32'+s].head_local-ad.bones['f31'+s].head_local;bend=tip.normalized()-mid.normalized();PALM[s]=i if i.dot(bend)>0 else -i
def lean(b,ang,axis='X'):upd();R0=pb[b].matrix.to_3x3();h=pb[b].head.copy();pb[b].matrix=M.Translation(h)@(M.Rotation(ang,3,axis)@R0).to_4x4();upd()
FW=V((0,-1,0));UP=V((0,0,1))
if WHO=='rider':
    H=pb['hips'];h0=ad.bones['hips'].head_local.copy();hz=ad.bones['thighL'].head_local.z
    H.matrix=M.Translation(V((0,.235,.945-(hz-h0.z))))@(M.Rotation(.12,3,'X')@ad.bones['hips'].matrix_local.to_3x3()).to_4x4();upd();lean('spine',.12);lean('chest',.06);lean('neck',-.06);lean('head',-.14)
    for s,k in(('L',1),('R',-1)):
        limb('arm'+s,'fore'+s,(k*.325,-.300,1.075),(k*.85,.25,-.55));hand(s,(k*-.10,-.96,-.22),(0,-.12,-1),(.95,1.15,.7),.35)
        limb('thigh'+s,'shin'+s,(k*.175,.20,.405),(k*.12,-1,.35));aim('foot'+s,(k*.12,-1,-.38))
elif WHO=='stand':
    for s,k in(('L',1),('R',-1)):
        limb('arm'+s,'fore'+s,(k*.165,-.30,1.03),(k*.8,.45,-.5));hand(s,(k*-.25,-.96,.10),(k*-.35,0,.93) if 0 else (-k*.6,-.1,.8),(.22,.3,.2),.1)
        limb('thigh'+s,'shin'+s,(k*.11,.02 if k>0 else -.05,ank),(k*.1,-1,0));aim('foot'+s,(k*.22,-1,-.42))
    lean('head',.16)
elif WHO=='merchant':
    lean('chest',.05);lean('neck',.12);lean('head',.24)
    limb('armL','foreL',(.10,-.33,1.16),(.8,.35,-.6));hand('L',(-.45,-.62,.55),(-.2,.55,.8),(.45,.5,.4),.5)
    limb('armR','foreR',(-.13,-.27,1.17),(-.85,.3,-.5));hand('R',(.62,-.62,.10),(.15,-.25,-.9),(.9,1.1,.8),.5,True)
    for s,k in(('L',1),('R',-1)):limb('thigh'+s,'shin'+s,(k*.11,.02,ank),(k*.1,-1,0));aim('foot'+s,(k*.2,-1,-.42))
else:
    for s,k in(('L',1),('R',-1)):
        limb('arm'+s,'fore'+s,(k*.175,-.34,1.02),(k*.8,.45,-.5));hand(s,(k*-.2,-.96,.12),(-k*.5,-.1,.85),(.25,.35,.25),.1)
        limb('thigh'+s,'shin'+s,(k*.10,.03 if k<0 else -.04,ank),(k*.1,-1,0));aim('foot'+s,(k*.2,-1,-.42))
    lean('head',.10)
upd();T={b.name:(b.location.copy(),b.rotation_quaternion.copy()) for b in pb}
sc=bpy.context.scene;N1,N2=26,(52 if C else 46);sc.frame_start=1;sc.frame_end=N2
for b in pb:
    b.location=(0,0,0);b.rotation_quaternion=(1,0,0,0);b.keyframe_insert('location',frame=1);b.keyframe_insert('rotation_quaternion',frame=1)
    b.location,b.rotation_quaternion=T[b.name];b.keyframe_insert('location',frame=N1);b.keyframe_insert('rotation_quaternion',frame=N1)
# ---------- clothes
def arm(o):m=o.modifiers.new('a','ARMATURE');m.object=rig
def push(o,d):
    me=o.data;n=[v.normal.copy() for v in me.vertices]
    for v,k in zip(me.vertices,n):v.co+=k*(d(v.co) if callable(d) else d)
def lap(o,it,f=.5):m=o.modifiers.new('l','SMOOTH');m.iterations=it;m.factor=f;apply_keep(o)
def apply_keep(o):
    vg=[g.name for g in o.vertex_groups];dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg),preserve_all_data_layers=True,depsgraph=dg);o.modifiers.clear();o.data=me
    for f in me.polygons:f.use_smooth=True
def rest(o):
    a=o.data.attributes.new('_rest','FLOAT_VECTOR','POINT');a.data.foreach_set('vector',[c for v in o.data.vertices for c in v.co])
arm(col);cm=col.modifiers.new('c','COLLISION');col.collision.thickness_outer=.004;col.collision.cloth_friction=8
def cloth(o,off,pin,sm=3,shrink=0,mass=.35,bend=.6):
    push(o,.006);lap(o,sm);s=o.modifiers.new('s','SUBSURF');s.levels=1;apply_keep(o);push(o,off);rest(o)
    vg=o.vertex_groups.new(name='pin')
    for v in o.data.vertices:
        w=pin(v.co)
        if w>0:vg.add([v.index],w,'REPLACE')
    arm(o);c=o.modifiers.new('cl','CLOTH');k=c.settings;k.quality=7;k.mass=mass;k.tension_stiffness=k.compression_stiffness=22;k.shear_stiffness=8;k.bending_stiffness=bend;k.tension_damping=k.compression_damping=12;k.air_damping=2;k.vertex_group_mass='pin';k.pin_stiffness=1;k.shrink_min=shrink
    c.collision_settings.distance_min=.004;c.collision_settings.collision_quality=3;c.point_cache.frame_start=1;c.point_cache.frame_end=N2
nk=J('neck01____head').z;hw=lambda p:(V((abs(p.x),p.y,p.z))-el).dot(wr-el)/(wr-el).length_squared
def pj(p):
    if p.z>nk-.035 and abs(p.x)<.11:return 1
    if abs(p.x)>.2 and hw(p)>(.9 if not short else -.2) and p.z>1.0-.3 and abs(p.x)>.3:return .9
    if p.z<waist-.10 and abs(p.x)<.25:return .8 if C else .6
    return 0
def pp(p):return 1 if p.z>waist-.02 else (.9 if p.z<ank+.03 else 0)
cloth(O['jacket'],lambda p:.016 if C else .013+.022*max(0,min(1,(waist+.14-p.z)/.2)),pj,4,-.05,.4,1.2 if C else .5);cloth(O['pants'],lambda p:.003+.018*max(0,min(1,(waist-.02-p.z)/.4)),pp,3,-.04,.4,.8)
for f in range(1,N2+1):sc.frame_set(f)
# ---------- freeze in the final pose, bind there
def freeze(o):
    apply_keep(o)
    for g in [g for g in o.vertex_groups if g.name=='pin']:o.vertex_groups.remove(g)
s=O['skin'];rest(s);sb=s.modifiers.new('s','SUBSURF');sb.levels=1;arm(s)
for o in O.values():freeze(o)
for n,tk in(('jacket',.004),('pants',.003)):
    o=O[n];sm=o.modifiers.new('s','SMOOTH');sm.iterations=2;sm.factor=.4;m=o.modifiers.new('t','SOLIDIFY');m.thickness=tk;m.offset=-1;m.use_rim_only=True;apply_keep(o)
pose=pb['head'].matrix.copy();foot={s:pb['foot'+s].matrix.copy() for s in'LR'};R0h=ad.bones['head'].matrix_local.copy()
def glue(o,b):  # rigid part modelled in the rest pose, moved with its bone
    o.data.transform(pb[b].matrix@ad.bones[b].matrix_local.inverted());vg=o.vertex_groups.new(name=b);vg.add(range(len(o.data.vertices)),1,'REPLACE');O[o.name]=o
hc=V(np.mean([vs[i] for f in body if top(f)=='head' for i in f],axis=0));hx=[vs[i] for f in body if top(f)=='head' for i in f];lo,hi=np.min(hx,0),np.max(hx,0);hc=V((0,(lo[1]+hi[1])/2,hi[2]-.105))
# shoes
for s_,k in(('L',1),('R',-1)):
    f=[vs[i] for q in body if top(q)=='foot'+s_ for i in q];a,b=np.min(f,0),np.max(f,0);cx=(a[0]+b[0])/2;L=b[1]-a[1];y0,y1=a[1]-.012,min(b[1],ad.bones['foot'+s_].head_local.y+.07)
    sec=[(0,.03,.02,.02,.2),(.05,.035,.042,.034,.4),(.22,.045,.052,.044,.4),(.45,.055,.047,.056,.4),(.65,.07,.042,.07,.4),(.82,.075,.042,.076,.4),(.95,.065,.038,.066,.4),(1,.05,.02,.04,.2)]
    o=loft('shoe'+s_,[(y0+(y1-y0)*t,z,w,h,q) for t,z,w,h,q in sec],sh);o.data.transform(M.Translation((cx,0,0))@M(((0,1,0,0),(1,0,0,0),(0,0,1,0),(0,0,0,1))));o.data.flip_normals();glue(o,'foot'+s_)
    o=loft('sole'+s_,[(y0+(y1-y0)*t,.010,w*1.06+.003,.011,.8) for t,z,w,h,q in sec],so);o.data.transform(M.Translation((cx,0,0))@M(((0,1,0,0),(1,0,0,0),(0,0,1,0),(0,0,0,1))));o.data.flip_normals();glue(o,'foot'+s_)
if C:
    HM=mat('helmet','#0c0d0e',.16,.1,1);VS=mat('visor','#0a0b0d',.04,.6,1);GD=mat('gold','#F5B92E',.3,.1,1)
    def shell(n,r,m,keep,th=0,sc_=(1,1,1)):
        bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=72,v_segments=48,radius=1)
        for v in bm.verts:
            x,y,z=v.co;w=.120;d=.150 if y<0 else .144;h=.142 if z>0 else .160;jaw=1-.16*max(0,-z)**1.5;v.co=V((x*(w*jaw+r),y*(d+r)*(1-.05*max(0,-z)),z*(h+r)))
        bmesh.ops.delete(bm,geom=[f for f in bm.faces if not keep(f.calc_center_median())],context='FACES')
        o=bm_obj(n,bm,m)
        if th:q=o.modifiers.new('t','SOLIDIFY');q.thickness=th;q.offset=-1;apply(o)
        o.data.transform(M.Translation(hc+V((0,.006,-.012))));glue(o,'head');return o
    win=lambda p:p.y<-.055 and -.045<p.z-.12*(-p.y-.12)*0<.052
    shell('helm',.004,HM,lambda p:not win(p) and p.z>-.150,.012);shell('visor',.0075,VS,lambda p:p.y<-.045 and -.052<p.z<.060,.002);shell('hstripe',.0052,GD,lambda p:abs(p.x)<.013 and p.z>.062 or abs(p.x)<.013 and p.y>.05 and p.z>-.06,.001);shell('hrim',.0062,mat('dark','#1a1b1d',.6),lambda p:-.158<p.z<-.138,.003)
    for sd in(-1,1):o=cyl('hinge'+('L' if sd>0 else 'R'),(sd*.120,-.028,.0),(sd*.134,-.028,.0),.02,mat('dark','#1a1b1d',.6));o.data.transform(M.Translation(hc+V((0,.006,-.012))));glue(o,'head')
else:
    HR=mat('hair','#17120f',.75);sf=[f for f in body if top(f)=='head']
    def scalp(c):y=(c[1]-hc.y);z=c[2]-hc.z;return z>.045 and y>-.075+max(0,.075-z)*.9 or (y>.005 and z>-.055 and abs(c[0])<.09 and not(abs(c[0])>.062 and y<.03 and z<.03)) 
    o,_=part('hair',[f for f in sf if scalp(center(f))],HR);push(o,.006);sbb=o.modifiers.new('s','SUBSURF');sbb.levels=2;tx=bpy.data.textures.new('h','CLOUDS');tx.noise_scale=.012;dd=o.modifiers.new('d','DISPLACE');dd.texture=tx;dd.strength=.007;apply_keep(o);rest(o);glue2=pb['head'].matrix@ad.bones['head'].matrix_local.inverted();o.data.transform(glue2);[o.vertex_groups.remove(g) for g in list(o.vertex_groups)];vg=o.vertex_groups.new(name='head');vg.add(range(len(o.data.vertices)),1,'REPLACE');O['hair']=o
    EY=mat('eye','#efeae4',.12,0,1);IR=mat('iris','#2a1a10',.1,0,1)
    for s_ in'LR':
        c=J('eye.'+s_+'____head');
        for n,r,m,q in(('eye',.0125,EY,0),('iris',.0126,IR,1)):
            bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=24,v_segments=16,radius=r)
            if q:bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().y>-r*.89],context='FACES')
            o=bm_obj(n+s_,bm,m);o.data.transform(M.Translation(c));glue(o,'head')
bpy.data.objects.remove(col)
bpy.context.view_layer.objects.active=rig;rig.animation_data_clear()
for b in pb:b.location,b.rotation_quaternion=T[b.name]
upd();bpy.ops.object.mode_set(mode='POSE');bpy.ops.pose.armature_apply();bpy.ops.object.mode_set(mode='OBJECT')
for o in O.values():
    o.parent=rig;arm(o)
    for f in o.data.polygons:f.use_smooth=True
print(WHO,'tris',{n:sum(len(p.vertices)-2 for p in o.data.polygons) for n,o in O.items()});print('hands',[tuple(round(x,3) for x in ad.bones['f31'+s].head_local) for s in'LR'],'head',tuple(round(x,3) for x in hc))
bpy.ops.wm.save_as_mainfile(filepath=f'/tmp/{WHO}.blend');bpy.ops.object.select_all(action='SELECT');export(f'/tmp/{WHO}.glb',export_attributes=True,export_animations=False,export_skins=True)
if SHOT:
    if WHO=='rider':
        with bpy.data.libraries.load('/tmp/bike.blend') as (a,b):b.objects=[x for x in a.objects if x!='floor']
        r=None
        for o in b.objects:bpy.context.scene.collection.objects.link(o);r=o if o.name=='bike' else r
        rig.rotation_euler=(0,0,pi/2) if 0 else (0,0,math.pi/2)
    box('floor',(0,0,-.05),(30,30,.1),mat('fl','#77736c',.6),None,0);H_=os.path.abspath('../ph/hdri/cedar_bridge_sunset_1.hdr')
    if WHO=='rider':shot(SHOT,(2.0,-2.3,1.35),(-.1,0,.8),(760,760),16,H_,50)
    else:shot(SHOT,(1.0,-2.6,1.45),(0,0,.92),(560,760),16,H_,50)
