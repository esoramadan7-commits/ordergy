# Poly Haven (CC0) downloads: glTF models at 1k, plus HDRI and tiling textures.
import json,os,sys,subprocess
from concurrent.futures import ThreadPoolExecutor as P
A='https://api.polyhaven.com/files/'
def get(u,o=None):
    c=['curl','-s','-f','-m','50',u]
    if o:
        os.makedirs(os.path.dirname(o),exist_ok=True)
        if os.path.exists(o) and os.path.getsize(o): return
        return subprocess.run(c+['-o',o]).returncode
    return subprocess.run(c,capture_output=True).stdout
def model(n):
    f=json.loads(get(A+n))['gltf']['1k']['gltf'];b=f'ph/{n}/'
    get(f['url'],b+n+'.gltf')
    for k,v in f['include'].items(): get(v['url'],b+k)
    return n,sum(v['size'] for v in f['include'].values())//1024
def hdri(n):
    f=json.loads(get(A+n))['hdri']['1k']['hdr'];get(f['url'],f'ph/hdri/{n}.hdr');return n,f['size']//1024
def tex(n):
    f=json.loads(get(A+n));o=[]
    for m in ('Diffuse','nor_gl','Rough'):
        if m in f: get(f[m]['1k']['jpg']['url'],f'ph/tex/{n}_{m}.jpg');o.append(m)
    return n,o
J=[(model,n) for n in 'cardboard_box_01 steel_frame_shelves_01 metal_office_desk street_lamp_01 street_lamp_02 exterior_aircon_unit rollershutter_door modular_urban_apartments_facade industrial_pipe_lamp hand_truck potted_plant_04 modular_electricity_poles concrete_road_barrier covered_car security_light desk_lamp_arm_01 clipboard island_tree_02'.split()]
J+=[(hdri,n) for n in 'cedar_bridge_sunset_1 signal_hill_sunrise rooftop_night northcliff'.split()]+[(tex,n) for n in sys.argv[1:]]
def r(j):
    try: return j[0](j[1])
    except Exception as e: return j[1],'ERR',str(e)[:80]
with P(8) as p:
    for x in p.map(r,J): print(*x)
