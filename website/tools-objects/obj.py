import bpy, sys, os, bmesh
from math import *
from mathutils import Vector
D = '/tmp/claude-0/s/542711748857/scratchpad/obj/'
a = sys.argv[1:]
name, size, spp, out, frames = a[0], int(a[1]), int(a[2]), a[3], [float(x) for x in a[4].split(',')]
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
def lin(h): return tuple(((c / 12.92) if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))) + (1,)
def mat(n, col, r=.5, m=0, coat=0, img=None, em=0):
    M = bpy.data.materials.new(n); M.use_nodes = True; N = M.node_tree.nodes; b = N['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(col); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = m; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .12
    if img:
        t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(img); t.extension = 'EXTEND'
        if em: b.inputs['Base Color'].default_value = (0, 0, 0, 1); M.node_tree.links.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = em
        else: M.node_tree.links.new(t.outputs[0], b.inputs['Base Color'])
    return M
YE, BK, WH = mat('ye', '#FFB800', .32, 0, .5), mat('bk', '#101012', .38, 0, .35), mat('wh', '#F4F2EE', .45, 0, .2)
GR, GN, GD = mat('gr', '#C9C7C2', .5), mat('gn', '#1E9E5A', .5), mat('gd', '#F2A90A', .24, .85)
KR, KD = mat('kr', '#C08A54', .85), mat('kd', '#A87442', .9)
root = bpy.data.objects.new('root', None); S.collection.objects.link(root)
def fin(o, m, bev=0, seg=5, smooth=True):
    o.data.materials.clear(); o.data.materials.append(m)
    if bev: b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = .6
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
        w = o.modifiers.new('n', 'WEIGHTED_NORMAL'); w.keep_sharp = True
    o.parent = root; return o
def box(x, y, z, sx, sy, sz, m, bev=.02):  # المركز في x,y والقاعدة على z
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + sz / 2)); o = bpy.context.object; o.scale = (sx, sy, sz); bpy.ops.object.transform_apply(location=False, rotation=False); return fin(o, m, bev)
def cyl(x, y, z, r, h, m, bev=.01, ax='z', v=96):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=v, location=(x, y, z + (h / 2 if ax == 'z' else 0)), rotation=(0, 0, 0) if ax == 'z' else (pi / 2, 0, 0)); return fin(bpy.context.object, m, bev, 4)
def plate(x, y, z, w, h, r, d, m, uv=False):  # لوح بأركان دايرية واقف، وشه لـ -y
    me = bpy.data.meshes.new('p'); bm = bmesh.new(); pts = []
    for cx, cz, s in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(17): t = radians(s + i * 90 / 16); pts.append((cx + r * cos(t), 0, cz + r * sin(t)))
    f = bm.faces.new([bm.verts.new(p) for p in pts]); 
    if f.normal.y > 0 or True: bm.normal_update()
    if f.normal.y > 0: f.normal_flip()
    if uv:
        L = bm.loops.layers.uv.new('u')
        for l in f.loops: l[L].uv = (l.vert.co.x / w + .5, l.vert.co.z / h + .5)
    if d:
        e = bmesh.ops.extrude_face_region(bm, geom=[f]); vs = [q for q in e['geom'] if isinstance(q, bmesh.types.BMVert)]; bmesh.ops.translate(bm, verts=vs, vec=(0, d, 0)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('p', me); S.collection.objects.link(o); o.location = (x, y, z); return fin(o, m, min(.018, d * .3) if d else 0, 4)
def text(s, x, y, z, h, m, d=.006, rz=0, rx=pi / 2):
    c = bpy.data.curves.new('t', 'FONT'); c.body = s; c.font = bpy.data.fonts.load('/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'); c.size = h; c.extrude = d; c.align_x = 'CENTER'; c.align_y = 'CENTER'; o = bpy.data.objects.new('t', c); S.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (rx, 0, rz); c.materials.append(m); o.parent = root; return o
Hh, el, look = 1, .22, 70
def parcel():
    box(0, 0, 0, 1.5, 1.15, .95, KR, .018); box(0, 0, -.003, .2, 1.156, .956, YE, .018)
    box(-.752, 0, .2, .004, .62, .46, WH, .001); [box(-.756, .03 * 0 + dy, .5 - i * .075, .003, w, .028, BK, .001) for i, (w, dy) in enumerate([(.46, .02), (.34, .08), (.4, .05)])]
    box(-.756, -.16 * 0, .235, .003, .46, .05, YE, .001)
    text('ORDERGY', -.44, -.578, .16, .115, BK, .001); return .95, 1.0
def shop():
    box(0, -.06, 0, 2.1, 1.62, .09, GR, .03); box(0, .16, .09, 1.9, 1.06, 1.36, WH, .035); box(0, .16, 1.45, 2.0, 1.14, .1, BK, .025)
    box(0, -.39, 1.13, 1.7, .05, .24, BK, .02); text('SHOP', 0, -.418, 1.25, .15, YE, .006)
    box(-.32, -.375, .22, 1.02, .04, .66, BK, .015); GL = mat('gl', '#FFD98A', .3); b = GL.node_tree.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value = lin('#FFC96A'); b.inputs['Emission Strength'].default_value = .55; box(-.32, -.392, .265, .94, .02, .57, GL, .008)
    box(.56, -.375, .09, .5, .04, .8, BK, .015); box(.56, -.392, .13, .42, .02, .72, GL, .008); cyl(.4, -.42, .46, .018, .16, YE, .005)
    n = 9; w = 1.9 / n  # التندة
    for i in range(n):
        m = YE if i % 2 == 0 else WH; x0 = -.95 + i * w; me = bpy.data.meshes.new('a'); bm = bmesh.new(); P = [(-.36, 1.12), (-.52, 1.075), (-.68, 1.0), (-.8, .9)]
        V = [[bm.verts.new((x0 + s * w, y, z)) for y, z in P] for s in (0.0, 1.0)]
        for j in range(3): bm.faces.new((V[0][j], V[0][j + 1], V[1][j + 1], V[1][j]))
        L = [bm.verts.new((x0 + w / 2 - cos(t) * w / 2, -.802, .9 - .03 - sin(t) * w * .42)) for t in [k * pi / 12 for k in range(13)]]; bm.faces.new([V[0][3]] + L + [V[1][3]]); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('a', me); S.collection.objects.link(o); q = o.modifiers.new('s', 'SOLIDIFY'); q.thickness = .025; fin(o, m, 0)
    box(-.5, -.62, .09, .34, .28, .24, KR, .01); box(-.5, -.62, .089, .06, .283, .243, YE, .01); box(-.52, -.62, .331, .24, .22, .17, KR, .01); box(-.52, -.62, .33, .045, .223, .173, YE, .01); return 1.55, 1.25
def pin():
    box(0, 0, 0, 1.9, 1.9, .12, mat('mp', '#DEDAD2', .7), .05); RD = mat('rd', '#FFFFFF', .7)
    for q, w in ((-.5, .13), (.42, .09)): box(q, 0, .112, w, 1.84, .012, RD, .004); box(0, q * .9, .112, 1.84, w, .0125, RD, .004)
    PK = mat('pk', '#9CCB9F', .7); box(-.72, .66, .112, .24, .4, .02, PK, .008); box(.7, -.68, .112, .34, .34, .02, PK, .008)
    for x, y, w, d, h in ((-.05, .7, .5, .32, .16), (.7, .1, .28, .42, .22), (-.76, 0, .22, .5, .14), (-.02, -.74, .5, .3, .12), (.7, .7, .3, .32, .13), (-.76, -.74, .22, .28, .18)): box(x, y, .115, w, d, h, WH, .025)
    c = bpy.data.curves.new('r', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = .03; c.bevel_resolution = 8; s = c.splines.new('POLY'); R = [(-.5, -.92), (-.5, -.45), (.42, -.45), (.42, .378), (0.0, .378)]; s.points.add(len(R) - 1)
    for i, (x, y) in enumerate(R): s.points[i].co = (x, y, .14, 1)
    o = bpy.data.objects.new('r', c); S.collection.objects.link(o); c.materials.append(YE); o.parent = root
    r, zc = .36, 1.16; tz = .16; dd = zc - tz; th = asin(r / dd); prof = [(.0, tz)] + [(r * cos(t), zc + r * sin(t)) for t in [-pi / 2 + (pi / 2 - th) + k * (pi / 2 + th) / 40 for k in range(41)]]; prof[1:1] = [(.018, tz + .015)]; prof[-1] = (0, zc + r)
    me = bpy.data.meshes.new('n'); bm = bmesh.new(); seg = 96; rings = [[bm.verts.new((x * cos(u), .378 + x * sin(u), z)) for u in [k * 2 * pi / seg for k in range(seg)]] if x > 1e-4 else [bm.verts.new((0, .378, z))] for x, z in prof]
    for A, B in zip(rings, rings[1:]):
        for k in range(seg):
            k2 = (k + 1) % seg; bm.faces.new((A[0], B[k2], B[k]) if len(A) == 1 else (A[k], A[k2], B[0]) if len(B) == 1 else (A[k], A[k2], B[k2], B[k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('n', me); S.collection.objects.link(o); fin(o, YE)
    cyl(0, .378, zc, .17, .735, mat('wd', '#FFFFFF', .35), .012, 'y'); return 1.5, 1.32
def phone(L):
    w, h = .92, 1.96; plate(0, -.055, h / 2 + .02, w, h, .15, .11, BK); plate(0, -.0565, h / 2 + .02, w - .05, h - .05, .128, 0, mat('sc', '#000000', .2, 0, 0, D + 'scr-%s.png' % L, 1.0), True)
    plate(0, .056, h / 2 + .02, w - .09, h - .09, .11, .004, mat('bk2', '#1A1A1D', .55)); box(w / 2, 0, 1.3, .016, .04, .2, GR, .006)
    for i in (0, 1): cyl(.27, .068, 1.72 - i * .24, .1, .05, BK, .012, 'y'); cyl(.27, .095, 1.72 - i * .24, .062, .01, GR, .003, 'y')
    text('ORDERGY', 0, .064, .9, .12, YE, .001, pi); return 2.0, 1.15
def money():
    import random; random.seed(4)
    def coin(x, y, z): 
        cyl(x, y, z, .36, .085, GD, .016); bpy.ops.mesh.primitive_torus_add(major_radius=.29, minor_radius=.014, major_segments=96, location=(x, y, z + .085)); fin(bpy.context.object, GD)
    for i in range(9): coin(.55 + random.uniform(-.02, .02), -.05 + random.uniform(-.02, .02), i * .086)
    for i in range(5): coin(.12 + random.uniform(-.02, .02), -.62 + random.uniform(-.015, .015), i * .086)
    for i in range(3):
        for k in range(9): o = box(-.5 + random.uniform(-.012, .012), .12 + random.uniform(-.012, .012), i * .2 + k * .0205, 1.12, .62, .019, GN if k % 2 else mat('g%d%d' % (i, k), '#38B374', .6), .004); 
        box(-.5, .12, i * .2 - .002, .2, .635, .19, WH, .008)
    z = .588; box(-.5, .12, z, .2, .637, .004, WH, .001); LG = mat('lg', '#BFE6CF', .6)
    for x in (-.86, -.14): cyl(x, .12, z - .002, .12, .004, LG, .001)
    return .8, 1.15
def bike():
    bpy.ops.import_scene.gltf(filepath=D + 'bike.glb'); T = [o for o in S.objects if o.parent is None and o is not root]
    for o in T: o.parent = root
    for m in bpy.data.materials:
        b = m.node_tree and m.node_tree.nodes.get('Principled BSDF')
        if not b: continue
        if m.name == 'boxlogo':
            for l in list(b.inputs['Base Color'].links): m.node_tree.links.remove(l)
            b.inputs['Base Color'].default_value = lin('#101012')
        if m.name == 'gold': b.inputs['Base Color'].default_value = lin('#FFB800'); b.inputs['Metallic'].default_value = 0
        if m.name == 'paint': b.inputs['Base Color'].default_value = lin('#FFB800'); b.inputs['Metallic'].default_value = 0; b.inputs['Roughness'].default_value = .25; b.inputs['Coat Weight'].default_value = 1
    bpy.context.view_layer.update(); lb = bpy.data.objects.get('dbox_boxlogo'); q = [lb.matrix_world @ Vector(c) for c in lb.bound_box]; mn = [min(p[i] for p in q) for i in range(3)]; mx = [max(p[i] for p in q) for i in range(3)]; print('LOGO', mn, mx); bx = bpy.data.objects.get('dbox_boxshell'); q = [bx.matrix_world @ Vector(c) for c in bx.bound_box]; s0 = [min(p[i] for p in q) for i in range(3)]; s1 = [max(p[i] for p in q) for i in range(3)]; print('SHELL', s0, s1)
    zc = (mn[2] + mx[2]) / 2; h = (s1[0] - s0[0]) * .16; xc = (s0[0] + s1[0]) / 2
    for sg in (-1, 1): text('ORDERGY', xc, (s0[1] - .001) if sg < 0 else (s1[1] + .001), zc, h, YE, .0015, 0 if sg < 0 else pi)
    text('ORDERGY', mn[0] - .001, (mn[1] + mx[1]) / 2, zc, h, YE, .0015, -pi / 2); return 1.37, 1.12
def scooter():
    bpy.ops.import_scene.gltf(filepath=D + 'hf/g/9dc0ed72.glb'); piv = bpy.data.objects.new('piv', None); S.collection.objects.link(piv); T = [o for o in S.objects if o.parent is None and o not in (root, piv)]
    for o in T: o.parent = piv
    piv.parent = root; piv.rotation_euler = (0, 0, pi / 2); piv.location = (-.12, 0, -.065)
    BL, RB, RM, CH, AL = mat('bl', '#121214', .42, 0, .25), mat('rb', '#0E0E0F', .75), mat('rm', '#2A2A2E', .32, .8), mat('ch', '#E8E8EA', .14, 1), mat('al', '#8E8E93', .3, 1)
    PT = mat('pt', '#FFB800', .22, 0, 1); PT.node_tree.nodes['Principled BSDF'].inputs['Coat Roughness'].default_value = .04
    PB = mat('pb', '#FFB800', .22, 0, 1); N = PB.node_tree.nodes; K = PB.node_tree.links; b = N['Principled BSDF']; b.inputs['Coat Roughness'].default_value = .04
    tc = N.new('ShaderNodeTexCoord'); tc.object = piv; sp = N.new('ShaderNodeSeparateXYZ'); K.new(tc.outputs['Object'], sp.inputs[0])
    def mth(op, a, c): 
        m = N.new('ShaderNodeMath'); m.operation = op
        for q, v in enumerate((a, c)):
            if isinstance(v, (int, float)): m.inputs[q].default_value = v
            elif v is not None: K.new(v, m.inputs[q])
        return m.outputs[0]
    X, Y, Z = sp.outputs; ax = mth('ABSOLUTE', X, None); wd = mth('ADD', .035, mth('MULTIPLY', mth('SUBTRACT', Z, .60), .42)); inn = mth('LESS_THAN', ax, wd); m1 = mth('MULTIPLY', mth('MULTIPLY', inn, mth('GREATER_THAN', Z, .60)), mth('LESS_THAN', Y, -.70))
    low = mth('LESS_THAN', Z, mth('ADD', .33, mth('MULTIPLY', mth('ADD', Y, .6), .10))); msk = mth('MAXIMUM', m1, mth('MULTIPLY', low, mth('GREATER_THAN', Y, -.55)))
    mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; K.new(msk, mx.inputs['Factor']); mx.inputs[6].default_value = lin('#FFB800'); mx.inputs[7].default_value = lin('#121214'); K.new(mx.outputs[2], b.inputs['Base Color'])
    A = {4: PB, 13: PT, 30: BL, 28: BL, 5: BL, 6: BL, 8: mat('st', '#161618', .5, 0, .2), 64: RB, 15: RB, 24: RB, 16: RM, 25: RM, 26: AL, 18: RM, 20: YE, 22: AL, 32: AL, 34: CH, 36: AL, 38: BL, 40: BL, 41: CH, 43: BL, 45: RB, 47: BL, 10: PT, 49: CH, 51: CH, 60: AL}
    for o in list(S.objects):
        if o.name.startswith('Object_') and o.type == 'MESH':
            n = int(o.name.split('_')[1].split('.')[0])
            if n in (62, 58): bpy.data.objects.remove(o); continue
            if n in A: o.data.materials.clear(); o.data.materials.append(A[n])
    bpy.context.view_layer.update()
    # الصندوق فوق الكرسي الوراني
    cx, bz = -.80, .865; box(cx, 0, bz, .56, .54, .46, BL, .035); box(cx, 0, bz + .455, .575, .555, .018, YE, .008); box(cx, 0, bz + .47, .585, .565, .085, BL, .035); box(cx, 0, bz + .548, .30, .05, .012, YE, .005); box(cx + .02, 0, bz - .03, .48, .36, .035, RM, .01)
    for s in (-1, 1): box(cx + .1, s * .1, bz - .16, .03, .03, .15, RM, .006); box(cx + .16, s * .2, bz + .42, .05, .165 * 0 + .03, .07, RM, .008) if 0 else None
    bpy.context.view_layer.update()
    LG = mat('lgo', '#FFFFFF', .4); t = LG.node_tree.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(D + 'logo.png'); q = LG.node_tree.nodes['Principled BSDF']; LG.node_tree.links.new(t.outputs[0], q.inputs['Base Color']); LG.node_tree.links.new(t.outputs[1], q.inputs['Alpha'])
    for x, y, r in ((cx, -.2712, 0), (cx, .2712, pi), (cx - .2812, 0, -pi / 2)): o = plate(0, 0, 0, .42, .42 * 760 / 1024, .01, 0, LG, True); o.location = (x, y, bz + .225); o.rotation_euler = (0, 0, r); o.visible_shadow = False
    return 1.5, 1.2
def curve(P, w, m, y=0):
    c = bpy.data.curves.new('k', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = w; c.bevel_resolution = 6; c.use_fill_caps = True; s = c.splines.new('POLY'); s.points.add(len(P) - 1)
    for i, p in enumerate(P): s.points[i].co = (*p, 1)
    o = bpy.data.objects.new('k', c); S.collection.objects.link(o); c.materials.append(m); o.parent = root; return o
def carton(x, y, z, sx, sy, sz, rz=0):
    L = [box(0, 0, 0, sx, sy, sz, KR, .016), box(0, 0, -.002, .16 * sx, sy + .006, sz + .005, YE, .016), text('ORDERGY', -.28 * sx, -sy / 2 - .002, sz * .2, .1 * sx, BK, .001)]
    e = bpy.data.objects.new('e', None); S.collection.objects.link(e); e.parent = root; e.location = (x, y, z); e.rotation_euler = (0, 0, rz)
    for o in L: o.parent = e
def inspect():
    w, d, h, k = 1.3, 1.0, .72, .035; KI = mat('ki', '#A87442', .9)
    box(0, 0, 0, w, d, .03, KI, .005)
    for s in (-1, 1): box(0, s * (d / 2 - k / 2), 0, w, k, h, KR, .008); box(s * (w / 2 - k / 2), 0, 0, k, d - .01, h, KR, .008)
    def flap(s, ax, a):
        L = .42; o = box(0, 0, 0, w - .02 if ax == 'y' else L, L if ax == 'y' else d - .02, .028, KR, .008)
        for v in o.data.vertices: v.co = v.co + (Vector((0, s * L / 2, 0)) if ax == 'y' else Vector((s * L / 2, 0, 0)))
        o.location = (0, s * (d / 2 - .01), h - .01) if ax == 'y' else (s * (w / 2 - .01), 0, h - .01); o.rotation_euler = (s * a, 0, 0) if ax == 'y' else (0, -s * a, 0)
    flap(-1, 'y', -.28); flap(1, 'y', .85); flap(-1, 'x', -.3); flap(1, 'x', -.3)
    text('ORDERGY', -.3, -d / 2 - .002, .17, .14, BK, .001); box(.3, -d / 2 - .001, .1, .34, .004, .26, WH, .001); [box(.3 - x, -d / 2 - .004, .3 - i * .055, q, .003, .022, BK, .001) for i, (q, x) in enumerate([(.26, 0), (.2, .03), (.23, .015)])]
    TS = mat('ts', '#FFFFFF', .8); 
    for i, (m, dx) in enumerate(((BK, 0), (TS, .01), (YE, -.01), (TS, .012), (YE, 0))): box(dx, 0, .16 + i * .115, 1.02, .78, .11, m, .045)
    box(0, -.02, .735, .3, .2, .012, BK, .004)
    r = .34; e = bpy.data.objects.new('e', None); S.collection.objects.link(e); e.parent = root; e.location = (.42, -.18, 1.22); e.rotation_euler = (radians(-22), radians(-38), 0); L = []
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=.042, major_segments=128, minor_segments=24, rotation=(pi / 2, 0, 0)); L.append(fin(bpy.context.object, BK))
    G = mat('gls', '#EAF6FF', .03); g = G.node_tree.nodes['Principled BSDF']; g.inputs['Alpha'].default_value = .22; L.append(cyl(0, 0, 0, r - .02, .02, G, .004, 'y')); L[-1].visible_shadow = False
    L += [cyl(0, 0, -r - .09, .035, .12, CHR, .006), cyl(0, 0, -r - .56, .06, .48, YE, .03)]
    for o in L: o.parent = e
    return 1.6, 1.22
def badge(x, y, z, m, P):
    cyl(x, y, z, .25, .07, m, .02, 'y'); curve([(x + a, y - .045, z + b) for a, b in P], .026, WH)
def partial():
    carton(-.62, .1, 0, 1.0, .8, .62, .06); carton(-.56, .1, .622, .78, .62, .48, -.12); carton(.66, -.18, 0, .72, .6, .46, -.22)
    badge(-.08, -.42, 1.02, GN, [(-.11, 0), (-.03, -.085), (.12, .085)])
    badge(.94, -.62, .56, BK, [(.1, -.07), (.1, .02), (.07, .055), (.03, .065), (-.11, .065)]); curve([(.94 - .04, -.665, .56 + .13), (.94 - .115, -.665, .56 + .065), (.94 - .04, -.665, .56)], .026, WH); return 1.25, 1.42
def price(L):  # تيكت سعر واقف: الرقم من PRICE.ship (ob.mjs بيقف لو السعر اتغير)
    w, h, d = 2.15, 1.25, .2; z0 = .02 + h / 2; me = bpy.data.meshes.new('p'); bm = bmesh.new(); r = .16; pts = []
    C = [(w / 2, h / 2), (-w / 2 + .3, h / 2), (-w / 2 - .12, h / 2 - .36), (-w / 2 - .12, -h / 2 + .36), (-w / 2 + .3, -h / 2), (w / 2, -h / 2)]
    for i, p in enumerate(C):
        p = Vector(p); a, b = (Vector(C[i - 1]) - p).normalized(), (Vector(C[(i + 1) % 6]) - p).normalized(); an = a.angle(b); q = r / tan(an / 2); c = p + (a + b).normalized() * (r / sin(an / 2)); s, e = p + a * q - c, p + b * q - c; g = s.angle(e); sg = 1 if s.x * e.y - s.y * e.x > 0 else -1
        for k in range(13): t = sg * g * k / 12; pts.append((c.x + s.x * cos(t) - s.y * sin(t), -d / 2, c.y + s.x * sin(t) + s.y * cos(t)))
    f = bm.faces.new([bm.verts.new(p) for p in pts]); e = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, verts=[v for v in e['geom'] if isinstance(v, bmesh.types.BMVert)], vec=(0, d, 0)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('p', me); S.collection.objects.link(o); o.location = (0, 0, z0); fin(o, YE, .045, 6)
    hx = -w / 2 + .14
    for s in (-1, 1): bpy.ops.mesh.primitive_torus_add(major_radius=.095, minor_radius=.026, major_segments=64, minor_segments=20, location=(hx, s * d / 2, z0), rotation=(pi / 2, 0, 0)); fin(bpy.context.object, CHR)
    cyl(hx, 0, z0, .09, d + .004, BK, .002, 'y')
    P = [(hx - .02 - .62 * sin(t) * (.35 + .65 * sin(t / 2)), .02 + .12 * cos(t * 1.5), z0 + .62 * (1 - cos(t)) * .62) for t in [k * pi * 1.92 / 40 for k in range(41)]]; curve(P, .021, BK)
    t = text('100', .14 if L == 'en' else .38, -d / 2 - .02, z0 + (.13 if L == 'en' else 0), .92 if L == 'en' else .84, BK, .025); t.data.bevel_depth = .008; t.data.bevel_resolution = 3
    if L == 'en': u = text('EGP', .14, -d / 2 - .02, z0 - .38, .3, BK, .025)
    else: u = text(chr(0x62c), -.5, -d / 2 - .02, z0 + .06, .84, BK, .025); u.data.font = bpy.data.fonts.load(D + 'cairo-x.ttf')
    u.data.bevel_depth = .006; return 1.35, 1.36
def logo(x, y, z, w, rz=0):  # لوجو أوردرجي على سطح واقف
    LG = bpy.data.materials.get('lgx')
    if not LG: LG = mat('lgx', '#FFFFFF', .4); q = LG.node_tree.nodes['Principled BSDF']; i = LG.node_tree.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(D + 'logo.png'); LG.node_tree.links.new(i.outputs[0], q.inputs['Base Color']); LG.node_tree.links.new(i.outputs[1], q.inputs['Alpha'])
    o = plate(0, 0, 0, w, w * 760 / 1024, .01, 0, LG, True); o.location = (x, y, z); o.rotation_euler = (0, 0, rz); o.visible_shadow = False
def side(P, w, m, bev=.05, r=.08, y=0, seg=6):  # شكل جانبي بأركان ملفوفة ممدود بالعرض
    pts = []; n = len(P)
    for i, p in enumerate(P):
        p = Vector(p[:2]); q = P[i][2] if len(P[i]) > 2 else r; a, b = Vector(P[i - 1][:2]) - p, Vector(P[(i + 1) % n][:2]) - p; q = min(q, a.length * .48, b.length * .48); s, e = p + a.normalized() * q, p + b.normalized() * q
        for k in range(11): u = k / 10; pts.append((1 - u) ** 2 * s + 2 * u * (1 - u) * p + u * u * e)
    me = bpy.data.meshes.new('p'); bm = bmesh.new(); f = bm.faces.new([bm.verts.new((v.x, -w / 2, v.y)) for v in pts]); e = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, verts=[v for v in e['geom'] if isinstance(v, bmesh.types.BMVert)], vec=(0, w, 0)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('p', me); S.collection.objects.link(o); o.location = (0, y, 0); return fin(o, m, bev, seg)
def ring(x, y, z, R0, r, m, rot=(pi / 2, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R0, minor_radius=r, major_segments=96, minor_segments=24, location=(x, y, z), rotation=rot); return fin(bpy.context.object, m)
def wheel(x, y, r, w, s):
    RB = bpy.data.materials.get('rbx') or mat('rbx', '#141416', .8); cyl(x, y, r, r, w, RB, .035, 'y'); cyl(x, y + s * .012, r, r * .62, w, GR, .012, 'y'); cyl(x, y + s * .02, r, r * .5, w, BK, .01, 'y'); cyl(x, y + s * .03, r, r * .2, w, YE, .01, 'y')
def lamp(): M = bpy.data.materials.get('lmp') or mat('lmp', '#FFF6DC', .15); b = M.node_tree.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value = lin('#FFF1C9'); b.inputs['Emission Strength'].default_value = .6; return M
def bag():  # شنطة ظهر للي ماشي أو راكب مواصلات
    box(0, 0, .05, 1.02, .72, 1.2, BK, .12); box(0, -.02, .93, 1.05, .74, .05, YE, .02); box(0, -.36, .13, .84, .1, .46, BK, .05); box(0, -.415, .5, .7, .012, .022, YE, .004); logo(0, -.3615, .755, .4)
    for s in (-1, 1): box(s * .515, -.02, .16, .06, .4, .42, BK, .03); curve([(s * .3, .34 + .34 * sin(t), .2 + .95 * t / pi) for t in [k * pi / 24 for k in range(25)]], .05, YE); box(s * .5, -.2, .5, .04, .05, .36, YE, .01)
    curve([(-.17 + .34 * k / 20, .1, 1.24 + .14 * sin(pi * k / 20)) for k in range(21)], .032, YE); return 1.4, 1.12
def cycle():
    r = .44
    for x in (-.68, .68):
        ring(x, 0, r, r - .03, .036, BK); ring(x, 0, r, r - .075, .018, YE); cyl(x, 0, r, .05, .12, CHR, .01, 'y')
        for k in range(14): t = k * 2 * pi / 14; curve([(x, 0, r), (x + (r - .08) * cos(t), 0, r + (r - .08) * sin(t))], .004, CHR)
    A, B, C, H, E = (-.68, 0, r), (-.1, 0, .36), (-.3, 0, 1.0), (.47, 0, 1.0), (.5, 0, .86)
    for p, q, w in ((B, C, .034), (C, H, .034), (B, E, .038)): curve([p, q], w, YE)
    for s in (-1, 1): curve([(-.68, s * .06, r), (-.1, s * .03, .36)], .02, YE); curve([(-.68, s * .06, r), (-.28, s * .03, .93)], .018, YE); curve([(.68, s * .06, r), (.52, s * .06, .8), (.49, s * .02, .86)], .024, BK)
    curve([(.52, 0, .8), (.45, 0, 1.14)], .036, YE); curve([(.38 - .12 * cos(t) * 0 - .1 * abs(cos(t)) ** 2, -.32 * cos(t), 1.17 + .03 * abs(cos(t))) for t in [k * pi / 20 for k in range(21)]], .02, BK)
    for s in (-1, 1): curve([(.28, s * .32, 1.2), (.16, s * .33, 1.2)], .03, BK)
    curve([(-.3, 0, .98), (-.325, 0, 1.08)], .024, CHR); side([(-.52, 1.09), (-.1, 1.1), (-.12, 1.15), (-.35, 1.17), (-.52, 1.18)], .2, BK, .035, .05)
    cyl(-.1, 0, .36, .13, .03, BK, .006, 'y'); curve([(-.1, -.08, .36), (.02, -.08, .2)], .017, CHR); box(.03, -.13, .175, .13, .1, .03, BK, .008); curve([(-.1, .08, .36), (-.22, .08, .52)], .017, CHR); box(-.22, .13, .51, .13, .1, .03, BK, .008)
    for s in (-1, 1): curve([(-.68, s * .09, r), (-.8, s * .12, .93)], .012, BK)
    box(-.84, 0, .93, .5, .3, .03, BK, .01); box(-.86, 0, .97, .54, .5, .46, BK, .04); box(-.86, 0, 1.34, .555, .515, .035, YE, .012); logo(-.86, -.2512, 1.14, .34); logo(-1.1312, 0, 1.14, .34, -pi / 2); box(.56, 0, .93, .1, .1, .1, BK, .03); box(.612, 0, .945, .02, .075, .07, lamp(), .008); return 1.3, 1.3
def car():
    side([(-1.2, .24), (1.22, .24), (1.27, .5, .1), (1.16, .68, .16), (.62, .78, .2), (-1.12, .8, .12), (-1.24, .55, .1)], 1.04, YE, .09, .1)
    GL = mat('glc', '#1B1E24', .08, 0, 1); side([(-1.02, .74), (.68, .74), (.26, 1.17, .16), (-.72, 1.18, .2)], .9, GL, .07, .06); side([(-.8, 1.13), (.3, 1.13), (.22, 1.205, .06), (-.68, 1.215, .06)], .84, YE, .03, .05)
    for s in (-1, 1):
        side([(-.2, .76), (-.12, .76), (-.12, 1.17), (-.2, 1.17)], .012, YE, .004, .01, s * .452); box(-.16, s * .521, .3, .008, .004, .42, BK, .001)
        for x in (.06, -.62): box(x, s * .524, .62, .14, .012, .025, BK, .005)
        box(.42, s * .56, .78, .1, .12, .075, YE, .025)
        for x in (-.74, .76): cyl(x, s * .44, .25, .275, .17, BK, .02, 'y'); wheel(x, s * .46, .235, .17, s)
        box(1.2, s * .36, .5, .07, .2, .1, lamp(), .03); box(-1.215, s * .38, .52, .05, .16, .1, mat('tl', '#C8281E', .25), .02)
    box(1.235, 0, .3, .06, .7, .12, BK, .03); box(-.24, 0, 1.2, .66, .62, .035, BK, .012); box(-.26, 0, 1.235, .56, .5, .27, BK, .04); box(-.26, 0, 1.45, .575, .515, .025, YE, .008); logo(-.26, -.2512, 1.355, .26); return 1.5, 1.38
def truck():
    box(-.1, 0, .22, 2.3, .5, .1, BK, .02); side([(.62, .26), (1.24, .26), (1.27, .72, .08), (1.12, 1.18, .12), (.62, 1.2, .08)], .96, YE, .07, .05)
    GL = mat('glc', '#1B1E24', .08, 0, 1); side([(.76, .76), (1.12, .76), (1.02, 1.09), (.76, 1.09)], .985, GL, .01, .05); o = box(1.205, 0, .77, .02, .8, .35, GL, .008); o.rotation_euler = (0, -radians(18), 0)
    box(-.36, 0, .33, 1.72, 1.06, 1.12, BK, .04); box(-.36, 0, 1.39, 1.735, 1.075, .05, YE, .014); box(-.36, 0, .36, 1.735, 1.075, .05, YE, .014); logo(-.36, -.5312, .92, .82); logo(-.36, .5312, .92, .82, pi); logo(-1.2212, 0, .92, .7, -pi / 2)
    for s in (-1, 1):
        for x in (-.78, .9): wheel(x, s * .43, .25, .18, s)
        box(1.255, s * .33, .42, .03, .18, .1, lamp(), .012); box(1.12, s * .54, .74, .05, .1, .2, BK, .02)
    box(1.265, 0, .27, .05, .9, .1, BK, .02); return 1.45, 1.42
CHR = mat('chr', '#D8D8DC', .18, 1)
z, R = price(name[-2:]) if name.startswith('price') else phone(name[-2:]) if name.startswith('phone') else globals()[name.split('-')[0]]()
# الاستوديو: أرضية بتاخد الضل بس، وسوفت بوكس فوق وجنب
bpy.ops.mesh.primitive_plane_add(size=40); FL = bpy.context.object; FL.is_shadow_catcher = True
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (1, .99, .97, 1); W.node_tree.nodes['Background'].inputs[1].default_value = .62
def area(loc, sx, sy, p, c=(1, 1, 1)):
    l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size = sx; l.size_y = sy; l.energy = p; l.color = c; o = bpy.data.objects.new('l', l); S.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector((0, 0, z / 2)) - o.location).to_track_quat('-Z', 'Y').to_euler()
area((-2.6, -2.2, 5.0), 5, 5, 215); area((4.2, -1.6, 2.2), .9, 3.6, 85); area((0, 4.2, 3.4), 4, 1.2, 110)
cam = bpy.data.cameras.new('c'); cam.lens = 85; co = bpy.data.objects.new('c', cam); S.collection.objects.link(co); S.camera = co
dist = R * 85 / 18 * 1.16; ta = Vector((0, 0, z * .47)); e = {'pin': .5, 'money': .42, 'parcel': .36, 'bike': .16, 'scooter': .24, 'inspect': .46, 'partial': .36, 'bag': .22, 'cycle': .18, 'car': .3, 'truck': .24}.get(name.split('-')[0], .2); co.location = ta + Vector((0, -cos(e), sin(e))) * dist; co.rotation_euler = (ta - co.location).to_track_quat('-Z', 'Y').to_euler()
S.render.engine = 'CYCLES'; c = S.cycles; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .05; c.use_denoising = True; c.max_bounces = 4; S.render.use_persistent_data = True; S.render.film_transparent = True; S.render.resolution_x = S.render.resolution_y = size; S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'; S.view_settings.view_transform = 'Khronos PBR Neutral'
if len(a) > 5: S.render.threads_mode = 'FIXED'; S.render.threads = int(a[5])
OB = [o for o in S.objects if o.type in ('MESH', 'CURVE', 'FONT') and o is not FL]; os.makedirs(os.path.dirname(out), exist_ok=True)
for sh in (0, 1):
    FL.hide_render = not sh; S.render.resolution_x = S.render.resolution_y = size // 4 if sh else size; c.samples = 48 if sh else spp
    for o in OB: o.visible_camera = not sh
    for f in frames:
        root.rotation_euler = (0, 0, radians(f)); S.render.filepath = out + ('s' if sh else 'o') + '%+06.1f.png' % f
        if not os.path.exists(S.render.filepath): bpy.ops.render.render(write_still=True)
