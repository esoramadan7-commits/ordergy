import bpy, math, bmesh
from mathutils import Vector as V, Matrix as M
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(n,c,r=.5,m=0,cc=0,em=None):
    x=bpy.data.materials.get(n)
    if x: return x
    x=bpy.data.materials.new(n);x.use_nodes=True;b=x.node_tree.nodes['Principled BSDF']
    f=lambda h:tuple(((int(h[i:i+2],16)/255)**2.2) for i in (1,3,5))+(1,)
    b.inputs['Base Color'].default_value=f(c);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=m;b.inputs['Coat Weight'].default_value=cc
    if em: b.inputs['Emission Color'].default_value=f(c);b.inputs['Emission Strength'].default_value=em
    return x
def add(o,m,p=None,smooth=True):
    if o.name not in bpy.context.scene.collection.all_objects: bpy.context.scene.collection.objects.link(o)
    if m: o.data.materials.clear();o.data.materials.append(m)
    if smooth and o.type=='MESH':
        for f in o.data.polygons:f.use_smooth=True
    if p:o.parent=p
    return o
def bm_obj(n,bm,m,p=None,smooth=True):
    me=bpy.data.meshes.new(n);bm.to_mesh(me);bm.free();return add(bpy.data.objects.new(n,me),m,p,smooth)
def tube(n,pts,r,m,p=None,res=6,cyc=False,poly=False):
    c=bpy.data.curves.new(n,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=res//2;c.resolution_u=6;c.use_fill_caps=True
    s=c.splines.new('POLY' if poly else 'BEZIER')
    if poly:
        s.points.add(len(pts)-1)
        for a,b in zip(s.points,pts):a.co=(*b,1)
    else:
        s.bezier_points.add(len(pts)-1)
        for a,b in zip(s.bezier_points,pts):a.co=b;a.handle_left_type=a.handle_right_type='AUTO'
    s.use_cyclic_u=cyc
    o=bpy.data.objects.new(n,c);bpy.context.scene.collection.objects.link(o);dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));bpy.data.objects.remove(o)
    return add(bpy.data.objects.new(n,me),m,p)
def cyl(n,a,b,r,m,p=None,r2=None,seg=24,bev=0):
    a,b=V(a),V(b);bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=(b-a).length)
    if bev: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z)<1e-6],offset=bev,segments=2,affect='EDGES')
    bmesh.ops.transform(bm,matrix=M.Translation((a+b)/2)@(b-a).to_track_quat('Z','Y').to_matrix().to_4x4(),verts=bm.verts);o=bm_obj(n,bm,m,p);sharp(o);return o
def box(n,c,s,m,p=None,bev=.01,seg=3,rot=None):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.transform(bm,matrix=M.Diagonal((*s,1)),verts=bm.verts)
    if bev:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=bev,segments=seg,affect='EDGES',profile=.5)
    if rot:bmesh.ops.transform(bm,matrix=rot,verts=bm.verts)
    bmesh.ops.translate(bm,vec=c,verts=bm.verts);o=bm_obj(n,bm,m,p);sharp(o,35);return o
def sharp(o,ang=40):
    bm=bmesh.new();bm.from_mesh(o.data)
    for e in bm.edges: e.smooth=not(len(e.link_faces)==2 and e.calc_face_angle(0)>math.radians(ang))
    bm.to_mesh(o.data);bm.free()
def loft(n,secs,m,p=None,sub=2,axis='x'):
    """secs: (x, zc, halfW, halfH, squareness 0..1, yoff) rings along X, closed and subdivided"""
    bm=bmesh.new();R=[];N=12
    for (x,z,w,h,q) in secs:
        r=[]
        for i in range(N):
            t=2*math.pi*(i+.5)/N;c,s=math.cos(t),math.sin(t);e=2/(2+3*q);r.append(bm.verts.new((x,w*math.copysign(abs(c)**e,c),z+h*math.copysign(abs(s)**e,s))))
        R.append(r)
    for a,b in zip(R,R[1:]):
        for i in range(N):bm.faces.new((a[i],a[(i+1)%N],b[(i+1)%N],b[i]))
    bm.faces.new(R[0][::-1]);bm.faces.new(R[-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    o=bm_obj(n,bm,m,p);d=o.modifiers.new('s','SUBSURF');d.levels=d.render_levels=sub;apply(o);return o
def apply(o):
    dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
    for f in me.polygons:f.use_smooth=True
def lathe(n,prof,m,p=None,seg=48,c=(0,0,0)):
    """profile (r, y) turned round the Y axis"""
    bm=bmesh.new();R=[]
    for (r,y) in prof:R.append([bm.verts.new((c[0]+r*math.cos(2*math.pi*i/seg),c[1]+y,c[2]+r*math.sin(2*math.pi*i/seg))) for i in range(seg)])
    for a,b in zip(R,R[1:]):
        for i in range(seg):bm.faces.new((a[i],a[(i+1)%seg],b[(i+1)%seg],b[i]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=bm_obj(n,bm,m,p);sharp(o,45);return o
def empty(n,loc=(0,0,0),p=None):
    o=bpy.data.objects.new(n,None);bpy.context.scene.collection.objects.link(o);o.location=loc
    if p:o.parent=p
    return o
def join(objs,n):
    """one mesh per material keeps draw calls low"""
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0];bpy.ops.object.join();objs[0].name=n;return objs[0]
def shot(path,cam,look,res=(900,650),spp=24,hdri=None,lens=45):
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=spp;s.cycles.use_denoising=True;s.render.resolution_x,s.render.resolution_y=res;s.render.filepath=path
    c=bpy.data.objects.new('c',bpy.data.cameras.new('c'));bpy.context.scene.collection.objects.link(c);c.data.lens=lens;c.location=cam;c.rotation_euler=(V(look)-V(cam)).to_track_quat('-Z','Y').to_euler();s.camera=c
    if not s.world:
        w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;nt=w.node_tree;bg=nt.nodes.get('Background') or nt.nodes.new('ShaderNodeBackground')
        if hdri:
            e=nt.nodes.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load(hdri);nt.links.new(e.outputs[0],bg.inputs[0])
    bpy.ops.render.render(write_still=True);bpy.data.objects.remove(c)
def export(path,**k):
    bpy.ops.export_scene.gltf(filepath=path,export_format='GLB',export_yup=True,export_apply=False,**k)
