# مدينة أوردرجي المصغّرة: صورة واحدة كبيرة + صور السكوتر من كل زاوية + نقط الطريق. python3 toy.py city|bike OUT width samples
import bpy, math, random, sys, json
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view as w2c
mode,out,WID,sam=sys.argv[-4],sys.argv[-3],int(sys.argv[-2]),int(sys.argv[-1]);random.seed(11)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;col=sc.collection
def mat(n,c,r=.6):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];f=lambda x:((x/255)/12.92 if x/255<=.04045 else ((x/255+.055)/1.055)**2.4)
    b.inputs['Base Color'].default_value=(*[f(int(c[i:i+2],16)) for i in(0,2,4)],1);b.inputs['Roughness'].default_value=r;return m
W=mat('w','F3F3F1');G=mat('g','DCDDDC');R=mat('r','B4B8BC');Y=mat('y','FFBC24');YD=mat('yd','E39A00');K=mat('k','161616',.4);GR=mat('gr','1E9E5A');GL=mat('gl','8FD3AE');BR=mat('br','C98B4A');CR=mat('cr','FFF3D6');SK=mat('sk','C68A5E');BL=mat('bl','2F6BFF');GN=mat('gn','A9D8B6')
root=None
def add(me,m,loc,smooth=False):
    o=bpy.data.objects.new('o',me);col.objects.link(o);o.location=loc;me.materials.append(m)
    if smooth:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    if root:o.parent=root
    return o
F=[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
def box(x,y,z,a,b,c,m,bev=.05,rot=None):
    me=bpy.data.meshes.new('b');a,b,h=a/2,b/2,c/2;me.from_pydata([(-a,-b,-h),(a,-b,-h),(a,b,-h),(-a,b,-h),(-a,-b,h),(a,-b,h),(a,b,h),(-a,b,h)],[],F);o=add(me,m,(x,y,z+h))
    if bev:d=o.modifiers.new('b','BEVEL');d.width=min(bev,a*.6,b*.6,h*.6);d.segments=3
    if rot:o.rotation_euler=rot
    return o
def rev(prof,m,loc,n=28,rot=None,sm=True):
    v=[(r*math.cos(2*math.pi*k/n),r*math.sin(2*math.pi*k/n),z) for r,z in prof for k in range(n)];f=[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for i in range(len(prof)-1) for k in range(n)]
    f+=[tuple(range(n))[::-1],tuple((len(prof)-1)*n+k for k in range(n))];me=bpy.data.meshes.new('r');me.from_pydata(v,[],f);o=add(me,m,loc,sm)
    if rot:o.rotation_euler=rot
    return o
def ball(x,y,z,r,m,sz=1):return rev([(max(.001,r*math.sin(math.pi*i/14)),-r*sz*math.cos(math.pi*i/14)) for i in range(15)],m,(x,y,z))
def cyl(x,y,z,r,h,m,rot=None):return rev([(r*.9,0),(r,h*.06),(r,h*.94),(r*.9,h)],m,(x,y,z),32,rot,False)
def tree(x,y,s=1,m=W):cyl(x,y,.05,.05*s,.35*s,W);ball(x,y,.3*s+.5*s,.3*s,m,1.55)
way=[(18,8),(4,8),(4,0),(-4,0),(-4,-8),(-10.2,-8)];shop=(10,10);home=(-10,-6)
d=Vector((.7,-.7,.92)).normalized();cam=bpy.data.cameras.new('c');cam.type='ORTHO';co=bpy.data.objects.new('c',cam);col.objects.link(co);sc.camera=co;co.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler()
sc.world=bpy.data.worlds.new('w');sc.world.use_nodes=True;bg=sc.world.node_tree.nodes['Background'];bg.inputs[0].default_value=(1,1,1,1);bg.inputs[1].default_value=(.4 if mode=='city' else .62)
l=bpy.data.lights.new('s','SUN');l.energy=(2.35 if mode=='city' else 2.7);l.angle=.1;o=bpy.data.objects.new('s',l);o.rotation_euler=Vector((-.55,-.35,1)).to_track_quat('Z','Y').to_euler();col.objects.link(o)
sc.render.engine='CYCLES';sc.cycles.samples=sam;sc.cycles.use_denoising=True;sc.cycles.max_bounces=4;sc.view_settings.view_transform='Standard';sc.render.image_settings.file_format='PNG'
if mode=='city':
    P,ST=4.0,1.25;me=bpy.data.meshes.new('gr');me.from_pydata([(-70,-70,0),(70,-70,0),(70,70,0),(-70,70,0)],[],[(0,1,2,3)]);add(me,R,(0,0,0))
    segs=list(zip(way,way[1:]))
    def dist(cx,cy,front):
        best=99
        for (ax,ay),(bx,by) in segs:
            for k in range(41):
                x,y=ax+(bx-ax)*k/40,ay+(by-ay)*k/40;dx,dy=cx-x,cy-y
                if not front or dx-dy>.5:best=min(best,math.hypot(dx,dy))
        return best
    for i in range(-13,14):
        for j in range(-13,14):
            cx,cy=i*P+P/2,j*P+P/2
            if abs(cx-cy)>44 or not -42<cx+cy<54:continue
            box(cx,cy,-.05,P-ST,P-ST,.12,W,.04)
            for a,b in((0,2),(2,0)):pass
            if (cx,cy) in(shop,home):continue
            low=dist(cx,cy,True)<3.1;k=random.random()
            if k<.2 or(low and k<.5):
                for a,b in((-.8,-.75),(.65,.7),(.75,-.65),(-.6,.8),(0,.05)):tree(cx+a,cy+b,random.uniform(.8,1.15),GN if random.random()<.35 else W)
                if k<.1:box(cx,cy-.6,.07,.9,.28,.16,BL,.03);box(cx,cy-.45,.2,.9,.06,.22,BL,.02)
                continue
            h=random.uniform(.45,.75) if low else random.uniform(1.3,3.4)
            if random.random()<.5:box(cx,cy,.05,2.2,2.2,h,W);box(cx+.3,cy+.2,h+.04,1,1,.28,W)
            else:box(cx-.58,cy,.05,1.02,2.2,h,W);box(cx+.62,cy+.3,.05,1.02,1.5,h*.62,W)
            if not low and k>.45:
                for f in range(int((h-.3)/.55)):
                    for w in(-.8,-.35):box(cx+w,cy-1.1,.4+f*.55,.24,.05,.3,G,0)
    for x in [18-n*1.0 for n in range(60)]:pass
    x,y=shop;box(x,y,.06,2.5,2.3,1.35,Y);box(x,y,1.41,2.62,2.42,.14,YD)
    for n in range(6):box(x-1.05+n*.42,y-1.38,1.02,.42,.55,.07,K if n%2 else W,.02,(.25,0,0))
    box(x-.5,y-1.16,.12,1.1,.06,.72,CR,.02);box(x+.65,y-1.16,.06,.6,.06,.95,K,.02);box(x+1.26,y,.35,.06,1.4,.6,CR,.02)
    for a,b,z,s in((-1.0,-1.62,.06,.34),(-.6,-1.66,.06,.27),(-.98,-1.62,.4,.22)):box(x+a,y+b,z,s,s,s,BR,.02)
    x,y=home;box(x,y,.06,2.3,2.2,1.9,GR);box(x,y,1.96,2.45,2.35,.13,GL);box(x-.4,y+.4,2.08,.8,.8,.4,GR);box(x,y-1.12,.06,.62,.06,1.0,W,.02)
    for a in(-.75,.75):box(x+a,y-1.12,.45,.42,.06,.5,CR,.02);box(x+a,y-1.12,1.25,.42,.06,.42,CR,.02);box(x+1.16,y+a,1.2,.06,.45,.45,CR,.02);box(x+1.16,y+a,.45,.06,.45,.45,CR,.02)
    for a,b in((-1.05,-1.55),(1.05,-1.55)):tree(x+a,y+b+.25,.55,GN)
    A=1.3;cam.ortho_scale=46;sc.render.resolution_x=WID;sc.render.resolution_y=int(WID/A);co.location=Vector((3.2/2+.1,3.2/2-.1,0))+d*90
    bpy.context.view_layer.update();q=lambda v:[round(c,5) for c in(lambda p:(p.x,1-p.y))(w2c(sc,co,Vector(v)))]
    # طريق بلفات ناعمة: [x,y,زاوية]
    rad=1.0;pts=[Vector(way[0])]
    for a,b,c in zip(way,way[1:],way[2:]):
        a,b,c=map(Vector,(a,b,c));p=b+(a-b).normalized()*rad;r=b+(c-b).normalized()*rad;pts.append(p)
        for k in range(1,9):t=k/9;pts.append(p*(1-t)**2+b*2*t*(1-t)+r*t*t)
        pts.append(r)
    pts.append(Vector(way[-1]));L=[0]
    for a,b in zip(pts,pts[1:]):L.append(L[-1]+(b-a).length)
    def at(s):
        for i in range(len(L)-1):
            if s<=L[i+1]+1e-6:u=(s-L[i])/(L[i+1]-L[i]);v=pts[i+1]-pts[i];return pts[i]+v*u,math.degrees(math.atan2(v.y,v.x))%360
    N=160;path=[]
    for k in range(N+1):p,a=at(L[-1]*k/N);path.append(q((p.x,p.y,.02))+[round(a)])
    json.dump(dict(aspect=A,len=round(L[-1],2),shopS=round(8/L[-1],4),path=path,shop=q((*shop,2.0)),home=q((*home,2.7)),unit=1/46),open(out+'.json','w'))
    sc.render.filepath=out+'.png';bpy.ops.render.render(write_still=True)
else:
    root=bpy.data.objects.new('root',None);col.objects.link(root)  # السكوتر ماشي ناحية +x
    for x in(-.42,.44):cyl(x,.075,.17,.17,.15,K,(math.pi/2,0,0));cyl(x,.085,.17,.08,.17,W,(math.pi/2,0,0))
    box(-.22,0,.2,.62,.26,.2,Y,.07);box(.08,0,.16,.4,.24,.08,K,.03);box(.32,0,.2,.1,.3,.48,Y,.05,(0,-.28,0));box(-.2,0,.4,.5,.24,.08,K,.04);box(.27,0,.66,.05,.52,.05,K,.02);box(.46,0,.32,.26,.16,.07,Y,.03);ball(.38,0,.58,.06,CR)
    box(-.5,0,.45,.44,.46,.44,K,.05);box(-.5,0,.6,.455,.475,.07,Y,.01)
    box(-.12,0,.46,.26,.32,.44,K,.09);box(-.0,.1,.4,.36,.12,.13,K,.05);box(-.0,-.1,.4,.36,.12,.13,K,.05);box(.16,.11,.18,.12,.11,.3,K,.04);box(.16,-.11,.18,.12,.11,.3,K,.04)
    for s in(-1,1):box(.09,s*.19,.68,.36,.1,.1,K,.04,(0,.2,0))
    ball(-.08,0,1.05,.17,Y,1.05);box(.03,0,1.0,.14,.22,.1,K,.04)
    sc.render.film_transparent=True;cam.ortho_scale=2.0;sc.render.resolution_x=sc.render.resolution_y=WID;co.location=Vector((0,0,.5))+d*20
    for k in range(10):root.rotation_euler=(0,0,math.radians(180+k*10));sc.render.filepath=f'{out}{k}.png';bpy.ops.render.render(write_still=True)
