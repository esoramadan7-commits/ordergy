// The journey. Everything on screen is a function of one number p (0..1, the scroll), so scrolling back plays it backwards.
import * as THREE from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {U,clamp,lerp,ss,lin,GOLD,BLUE,ORANGE,rng} from './shared.js';import {makeCity,HZ,SHOPX,DOORX} from './city.js';import {makeStreet} from './street.js';import {actor,bike} from './actors.js';import {makePhone,card,PW} from './phone.js';import {route,pin,rings,trails} from './routes.js';import {makePost} from './post.js';
const O=[1256,0,297.2],X=SHOPX,X2=DOORX;                               // O: where the bike waits
// camera: p, position, look-at, field of view, follows-the-bike, depth of field
const K=[
[0,1880,235,-420,-300,95,330,36,0,0],[.045,1700,215,-270,-250,85,350,36,0,0],[.095,1470,150,90,500,40,300,40,0,0],[.128,1330,46,345,1240,8,292,42,0,.1],
[.144,1251,24,306.5,1250,5,290,44,0,.1],[.158,1251.6,2.3,305,1250,1.7,288,40,0,.35],[.180,1252.2,1.75,291.3,1250,1.3,286.4,40,0,.55],[.196,1252.05,1.72,287.3,1250.02,1.30,286.45,38,0,.8],[.212,1250.62,1.80,285.72,1250.05,1.36,286.55,36,0,.75],[.224,1250.20,1.66,286.16,1250.055,1.42,286.53,34,0,.5],[.238,1250.20,1.66,286.16,1250.055,1.42,286.53,34,0,.5],
[.252,1251.2,1.95,290.2,1250.2,1.5,286.4,42,0,.4],[.266,1251,5.5,306,1250,2.6,290,44,0,.1],[.288,1262,130,420,1250,0,285,42,0,0],[.312,1290,345,520,1302,0,262,38,0,0],[.345,1330,330,505,1318,0,266,38,0,0],
[.368,1268,38,332,1256,1,296,40,0,.1],[.388,1251.2,1.72,299.2,1253.3,1.22,294.6,38,0,.5],[.426,1252.6,1.60,299.4,1253.7,1.18,294.8,38,0,.5],[.440,1257.4,1.25,301.4,1256,.88,297.2,38,0,.4],
[.490,1257.4,1.25,301.4,1256,.88,297.2,38,1,.4],[.504,1258.6,.62,300.6,1256.2,.86,297.2,40,1,.4],[.518,1261.4,1.0,296.1,1256.0,.95,297.2,38,1,.45],[.531,1251.6,1.95,298.8,1259,1.0,297.2,44,1,.25],[.545,1247.5,6.2,298.6,1262,.4,297.2,46,1,.05],
[.566,1470,190,452,1476,0,300,42,0,0],[.590,1420,400,560,1452,0,292,38,0,0],[.632,1470,385,560,1470,0,292,38,0,0],[.656,1604,46,335,1618,2,293,40,0,.1],
[.672,1625.6,1.9,300.2,1619.6,1.25,292.4,38,0,.4],[.686,1621.0,1.52,296.1,1620.25,1.20,292.05,36,0,.6],[.722,1619.9,1.50,295.9,1620.25,1.22,292.05,36,0,.6],[.745,1620.1,1.45,294.6,1620.25,1.25,292.05,36,0,.8],
[.760,1690,330,-380,0,60,300,36,0,0],[.900,1690,330,-380,0,60,300,36,0,0],[.935,1560,440,-470,120,30,260,42,0,0],[.965,1500,520,-520,60,250,220,42,0,0],[1,1500,520,-520,60,250,220,42,0,0]];
const CH=[...Array(9)].map((_,j)=>pchip(K.map(k=>k[0]),K.map(k=>k[j+1])));
import {SC,SCR,PC,pchip,CARDS} from './plan.js';export {SC,SCR};
export const FILES=['bike','rider','stand','merchant','customer','street_lamp_01','potted_plant_04','covered_car','metal_office_desk','hand_truck'];
export async function createWorld(canvas,{base,scr0,Q,onProgress,lang}){
 const R=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false});R.toneMapping=THREE.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.info.autoReset=false;
 // ---- real loading progress: bytes received of the known total
 const TX=[['asphalt','asphalt_02_c'],['asphaltN','asphalt_02_n'],['floor','concrete_floor_02_c'],['floorN','concrete_floor_02_n'],['plaster','plastered_wall_c'],['plasterN','plastered_wall_n']];
 const size=await fetch(base+'models/sizes.json').then(r=>r.json());const jobs=[...FILES.map(f=>'models/'+f+(size.b64?'.json':'.glb')),'models/cairo.json',...TX.map(t=>'tex/'+t[1]+'.webp')];const total=jobs.reduce((a,j)=>a+(size[j]||1),0);let got=0;
 const pull=async j=>{const r=await fetch(base+j);if(!r.ok)throw Error(j+' '+r.status);if(!r.body)return r.arrayBuffer();const rd=r.body.getReader(),c=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;c.push(value);n+=value.length;got+=value.length;onProgress(Math.min(.92,got/total*.92))}const o=new Uint8Array(n);let k=0;for(const x of c){o.set(x,k);k+=x.length}return o.buffer};
 // some hosts refuse .glb files; tools-artifact.sh then ships the same models as text (size.b64)
 const model=async f=>{const b=await pull('models/'+f+(size.b64?'.json':'.glb'));if(!size.b64)return b;const s=atob(JSON.parse(new TextDecoder().decode(b)).d),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);return o.buffer};
 const gl=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),M={},tex={};let data;
 await Promise.all([...FILES.map(async f=>{M[f]=await gl.parseAsync(await model(f),'')}),(async()=>{data=JSON.parse(new TextDecoder().decode(await pull('models/cairo.json')))})(),...TX.map(async([k,f])=>{const b=await createImageBitmap(new Blob([await pull('tex/'+f+'.webp')]),{imageOrientation:'flipY'});const t=new THREE.Texture(b);t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(k.slice(-1)!=='N')t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;tex[k]=t})]);
 await document.fonts.load('900 40px Cairo','متجرك ORDERGY');
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.06,20000),fg=new THREE.Scene(),fc=new THREE.PerspectiveCamera(36,1,.01,60);
 const tick0=()=>new Promise(r=>setTimeout(r,0));await tick0();
 const city=makeCity(data,Q);scene.add(city.group,city.sky);onProgress(.94);await tick0();
 const st=makeStreet(M,Q,tex);scene.add(st.group);onProgress(.96);await tick0();
 // ---- light
 const sun=new THREE.DirectionalLight('#ffdcb4',4.2);sun.castShadow=true;sun.shadow.mapSize.setScalar(Q.shadow);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;scene.add(sun,sun.target);const hemi=new THREE.HemisphereLight('#bccde6','#93826c',1.5);scene.add(hemi);
 const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene();es.add(city.sky.clone());const env=pm.fromScene(es,0,1,20000).texture;scene.environment=env;scene.environmentIntensity=.55;
 {const s=new THREE.Scene();s.background=new THREE.Color('#050506');const b=(w,h,x,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};b(3,6,-6,2,3,'#ffffff',7);b(2,7,6,1,1,'#ffd48a',6);b(8,2,0,7,0,'#ffffff',4);b(5,3,0,-6,3,'#F5B92E',1.2);b(1.2,6,3,2,7,'#ffffff',4);fg.environment=pm.fromScene(s,.02).texture;fg.environmentIntensity=.9}
 const L1=new THREE.PointLight('#ffe2c0',0,13,1.7),L2=new THREE.PointLight('#ff9a4a',0,10,1.8);scene.add(L1,L2);for(const l of[...st.lights.shop,...st.lights.door])l.removeFromParent();
 // ---- people, bike, parcel
 const bk=bike(M.bike),rider=actor(M.rider,{brand:1}),cour=actor(M.stand,{brand:1}),mer=actor(M.merchant,{tint:{jacket:'#d8cfbf',skin:'#8d5a3a'}}),cus=actor(M.customer,{tint:{jacket:'#496684',pants:'#b7a88c',skin:'#95623f'}});bk.g.add(rider.g);rider.g.rotation.y=Math.PI/2;scene.add(bk.g,cour.g,mer.g,cus.g);
 const mat2=st.parcel.mats,parcel=new THREE.Mesh(st.parcel.geo,mat2);parcel.scale.set(.42,.30,.34);parcel.castShadow=true;scene.add(parcel);
 // ---- phones
 const scr={};let L='ar';const tl=new THREE.TextureLoader();const T=(n,l=L)=>{const k=l+'/'+n;if(!scr[k]){scr[k]=tl.load((scr0||base+"screens/")+k+'.webp',()=>{world.dirty=true});scr[k].colorSpace=THREE.SRGBColorSpace;scr[k].anisotropy=8}return scr[k]};
 const hand=makePhone(Q.hi);scene.add(hand.g);const ph=makePhone(true),pg=new THREE.Group();pg.add(ph.g);fg.add(pg);
 const cards=[];const mkCards=()=>{for(const c of cards){c.m.removeFromParent();c.m.geometry.dispose()}cards.length=0;for(const[n,r,a,b,dx,dy,dz]of CARDS){const m=card(T(n),r);m.material=new THREE.ShaderMaterial({uniforms:{t:{value:T(n)}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,0.);}'});m.userData={...m.userData,a,b,dx,dy,dz};ph.g.add(m);cards.push({m})}};
 // studio background and success badge
 const su={k:{value:0},t:U.uTime,asp:{value:1}};const stud=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:su,transparent:true,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform float k,t,asp;varying vec2 v;void main(){vec2 q=(v-vec2(.5,.52))*vec2(asp,1.);float d=length(q);vec3 c=mix(vec3(.060,.061,.066),vec3(.006,.0065,.008),smoothstep(.0,.85,d));float g=smoothstep(.75,.0,length(q-vec2(.42*sin(t*.12),.12)));c+=vec3(1.,.58,.10)*g*g*.045;gl_FragColor=vec4(c,k);}'}));stud.frustumCulled=false;const bgs=new THREE.Scene();bgs.add(stud);
 const chk=new THREE.Group();{const gm=new THREE.MeshPhysicalMaterial({color:'#17a35a',roughness:.22,metalness:.1,clearcoat:1,emissive:'#0d7a40',emissiveIntensity:.35}),wm=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.25,clearcoat:1,emissive:'#fff',emissiveIntensity:.25});const s=new THREE.Shape();for(let i=0;i<=120;i++){const a=i/120*6.2832,r=1+.055*Math.cos(a*12);i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(r,0)}const d=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.22,bevelEnabled:true,bevelSize:.07,bevelThickness:.07,bevelSegments:6}),gm);const p=new THREE.Shape();[[-.50,.02],[-.17,-.32],[.52,.38],[.36,.54],[-.17,.0],[-.34,.18]].forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));const c=new THREE.Mesh(new THREE.ExtrudeGeometry(p,{depth:.12,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:5}),wm);c.position.z=.30;chk.add(d,c);chk.traverse(o=>o.castShadow=true);scene.add(chk)}
 // ---- routes, pins
 const cour0=[[1435,242],[1361,242],[1361,300],[1252,300]],r1=route(cour0,2.3,GOLD);const trip=[[1250,300],[1287,300],[1287,358],[1361,358],[1435,358],[1435,242],[1509,242],[1583,242],[1583,358],[1657,358],[1657,300],[1620,300]],r2=route(trip,2.6,GOLD);r1.u.uO.value=r2.u.uO.value=0;scene.add(r1.m,r2.m);
 const ringS=rings(GOLD,30),ringC=rings(GOLD,24);ringS.m.position.set(1250,1.5,296);scene.add(ringS.m,ringC.m);
 const P=(k,c,t,x,z,s,y=6)=>{const o=pin(k,c,t,s);o.position.set(x,y,z);scene.add(o);o.userData.s=o.scale.clone();return o};
 const shopPin=P('store','#111','',1250,293,1.05),cps=[[1435,242],[1361,184],[1139,300],[1213,416],[1509,358],[1139,184],[1583,300],[1287,126]].map((c,i)=>{const o=P('bike',i?'#8b9099':GOLD,'',c[0],c[1],i?.72:1);const g=rings(i?'#c9ced8':GOLD,17);g.m.position.set(c[0],1.4,c[1]);scene.add(g.m);return{o,g,c}});
 const stops=[[1250,300,BLUE,'1',0],[1361,358,BLUE,'2',0],[1435,300,BLUE,'3',0],[1509,242,ORANGE,'1',0],[1583,300,ORANGE,'2',0],[1622,300,ORANGE,'3',0]].map(s=>{const o=P('x',s[2],s[3],s[0],s[1],1);let best=0,bd=1e9;for(let i=0;i<=300;i++){const q=r2.at(i/300),d=Math.hypot(q.x-s[0],q.z-s[1]);if(d<bd){bd=d;best=i/300}}return{o,t:best}});const mv=P('bike',GOLD,'',1250,300,1);
 // ---- finale trails
 const sx=k=>1213+74*k,sz=k=>300+58*k;const streets=r=>{const q=r();if(q<.62){const a=sx(Math.floor(r()*14)-3),b=sx(Math.floor(r()*14)-3),c=sz(Math.floor(r()*18)-13),d=sz(Math.floor(r()*18)-13);return r()<.5?[[a,2,c],[b,2,c],[b,2,d]]:[[a,2,c],[a,2,d],[b,2,d]]}if(q<.76){const s=r()<.5?912:-912;const z=-900+r()*600;return[[s,2,z],[s,2,z+500],[s,2,z+1100]]}if(q<.88){const z=r()<.5?430:-420;return[[1140,2,z],[930,9.5,z],[500,9.5,z]]}const a=-930-74*Math.floor(r()*14),b=-930-74*Math.floor(r()*14),c=300+58*(Math.floor(r()*20)-10),d=300+58*(Math.floor(r()*20)-10);return[[a,2,c],[b,2,c],[b,2,d]]};
 const tr=trails(Q.trails,streets,new THREE.Vector3(),1);scene.add(tr.p);const veil=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{k:{value:0}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform float k;void main(){gl_FragColor=vec4(.0035,.0037,.0045,k);}'}));veil.frustumCulled=false;veil.renderOrder=5.5;scene.add(veil);
 const post=makePost(R,Q);let W=1,H=1,dpr=1;const v=new THREE.Vector3(),lk=new THREE.Vector3(),pv=new THREE.Vector3(),bp=new THREE.Vector3(),q1=new THREE.Quaternion(),e1=new THREE.Euler();const mouse={x:0,y:0,sx:0,sy:0};let yaw=0,yawV=0,pick=0,last=0,lastDir=new THREE.Vector3(),lp=0;
 const bikeX=p=>p<.49?O[0]:p<.66?lerp(O[0],1560,Math.pow(lin(.49,.60,p),1.35)):lerp(1560,1613.5,1-Math.pow(1-lin(.645,.678,p),2.2));const bikeZ=p=>p<.6?lerp(O[2],301.6,ss(.492,.507,p)):lerp(301.6,297.4,ss(.655,.676,p));
 // the box rests on the hands of whoever is holding it
 const ha=new THREE.Vector3(),hb=new THREE.Vector3();const hold=(a,b,k,d)=>{a.hands(ha);b.hands(hb);ha.x+=.10*d;hb.x-=.10*d;parcel.position.lerpVectors(ha,hb,k);parcel.position.y+=.13+Math.sin(k*Math.PI)*.02};
 const world={dirty:true,SC,p:0,R,cam,scene,post,Q,
  setLang(l){L=l;mkCards();for(const[,n]of SCR)T(n);T('c_wallet',l==='en'?'en-dark':'ar-dark');T('m_add');world.dirty=true},
  resize(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,Q.dpr);R.setPixelRatio(1);R.setSize(Math.round(W*dpr),Math.round(H*dpr),false);post.size(Math.round(W*dpr),Math.round(H*dpr));cam.aspect=fc.aspect=W/H;fc.updateProjectionMatrix();su.asp.value=W/H;tr.u.uPx.value=H*dpr/900;world.dirty=true},
  mouse(x,y){mouse.x=x;mouse.y=y},spin(d){yawV+=d},phoneHit(x,y){const r=new THREE.Raycaster();r.setFromCamera({x,y},fc);fg.updateMatrixWorld();return r.intersectObject(ph.g,true).length>0},next(){pick=(pick+1)%SCR.length;world.pick=pick;world.dirty=true},inStudio:()=>su.k.value>.5,
  frame(p,t,dt=.016){world.p=p;U.uTime.value=t;const tall=clamp((1.25-W/H)/.8);                         // 1 on phones held upright
   mouse.sx+=(mouse.x-mouse.sx)*Math.min(1,dt*3);mouse.sy+=(mouse.y-mouse.sy)*Math.min(1,dt*3);
   const bxx=bikeX(p),bzz=bikeZ(p);const map=Math.max(ss(.270,.300,p)*(1-ss(.350,.372,p)),ss(.556,.584,p)*(1-ss(.640,.660,p)));const night=ss(.76,.79,p);U.uMap.value=map;U.uNight.value=night;U.uStudio.value=0;
   // camera
   const c=CH.map(f=>f(p));const rel=c[7];v.set(c[0]+rel*(bxx-O[0]),c[1],c[2]+rel*(bzz-O[2]));lk.set(c[3]+rel*(bxx-O[0]),c[4],c[5]+rel*(bzz-O[2]));let fov=c[6];
   if(p>.440&&p<.490){const k=lin(.440,.490,p),a=ss(0,1,k)*Math.PI*2,r=lerp(4.43,3.5,Math.sin(k*Math.PI)),a0=Math.atan2(4.2,1.4);v.set(bxx+Math.cos(a0+a)*r,1.25+.55*Math.sin(k*Math.PI*2),bzz+Math.sin(a0+a)*r);lk.set(bxx-.05*Math.sin(k*Math.PI),.88+.08*Math.sin(k*Math.PI),bzz)}
   const aer=v.y>60?1:0;const dist=v.distanceTo(lk);const mw=Math.min(dist*.035,aer?14:.22)*(1-ss(.735,.75,p)*(1-ss(.9,.93,p)));pv.subVectors(lk,v).normalize();q1.set(0,0,0,1);const rt=new THREE.Vector3().crossVectors(pv,cam.up).normalize();v.addScaledVector(rt,mouse.sx*mw);v.y+=mouse.sy*mw*.5;const br=Math.min(dist*.004,2);v.y+=Math.sin(t*.5)*br;v.addScaledVector(rt,Math.sin(t*.37)*br);
   if(tall){fov=lerp(fov,Math.min(74,fov*1.62),tall*(p>.208&&p<.245?.35:1));}
   cam.position.copy(v);cam.fov=fov;cam.up.set(0,1,0);cam.lookAt(lk);
   // the subject sits beside the text: shift the picture, not the camera
   const side=world.shift?world.shift(p):[0,0];cam.setViewOffset(W,H,side[0]*W,side[1]*H,W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();
   // sun and shadows follow the subject
   const sr=clamp(dist*(aer?.95:1.5),9,560);const sd=v.y>100?lk:lk.clone().lerp(v,.3);sun.target.position.copy(sd);sun.position.copy(sd).add(new THREE.Vector3(-.86,.44,.25).multiplyScalar(900));const s=sun.shadow.camera;if(Math.abs((s.right||0)-sr)/sr>.04){s.left=s.bottom=-sr;s.right=s.top=sr;s.near=200;s.far=1800;s.updateProjectionMatrix();sun.shadow.normalBias=clamp(sr*.0032,.035,.9)}
   sun.intensity=lerp(lerp(4.2,1.5,map),.22,night);sun.color.set(night>.5?'#8fa6d8':'#ffdcb4');hemi.intensity=lerp(lerp(1.5,1.5,map),.22,night);scene.environmentIntensity=lerp(.55,.05,night);
   const inS=p>.10&&p<.47,inD=p>.63&&p<.765;L1.intensity=inS?26:inD?17:0;L2.intensity=inS?4:inD?7:0;if(inD){L1.position.set(X2,2.9,st.front-.6);L2.position.set(X2,2.2,st.front+2.6)}else{L1.position.set(X,2.65,st.front-4.4);L2.position.set(X+2.6,2.6,st.front-7.4)}
   st.group.visible=v.y<900&&!(p>.79&&p<.88);
   // merchant and his phone
   const sh=p>.12&&p<.31;mer.g.visible=sh;mer.show(sh?1:0);mer.g.position.set(X,.165,st.front-6.95);const tap=ss(.222,.2285,p)*(1-ss(.2325,.239,p));mer.idle(t);mer.turn('foreR',tap*.10,0,-tap*.06);mer.turn('handR',tap*.18,0,0);mer.turn('f21R',Math.sin(tap*3.14)*.15,0,0);
   hand.g.visible=sh;if(sh){hand.g.position.set(X+.056,.165+1.262,st.front-6.95+.442);hand.g.rotation.set(-.62,Math.PI,0,'YXZ');hand.g.rotation.set(-.50,Math.PI+.10,.04,'YXZ');hand.g.scale.setScalar(1.12);hand.set(T('m_add'),T('m_orders'),ss(.2315,.238,p),0);hand.u.glow.value=1.0;hand.u.tap.value.set(.5,.115,lin(.2275,.236,p)*.42)}
   // the wave that leaves the phone
   const wv=lin(.2295,.345,p);U.uWaveC.value.set(X,st.front-6.5);U.uWaveR.value=Math.pow(wv,1.7)*640;U.uWaveA.value=(wv>0&&wv<1?1:0)*1.05*(1-ss(.75,1,wv))*lin(0,.03,wv);
   // pick-up at the shop, then the ride
   const g1=p>.355&&p<.47,ho=ss(.402,.420,p),sw=ss(.430,.441,p);const pk=p<.6;
   if(pk){cour.g.position.set(1254.05,.16,294.6);cour.g.rotation.y=-Math.PI/2;cus.g.position.set(1253.0-ss(.418,.432,p)*.55,.16,294.6);cus.g.rotation.y=Math.PI/2;cour.show(g1?1-sw:0);cus.show(g1?1-ss(.436,.446,p):0)}
   else{const st2=p>.665&&p<.775;const h2=ss(.690,.704,p);cour.g.position.set(1619.72-ss(.704,.722,p)*.4,.17,292.05);cour.g.rotation.y=Math.PI/2;cus.g.position.set(1620.78,.17,292.05);cus.g.rotation.y=-Math.PI/2;cour.show(st2?ss(.668,.680,p):0);cus.show(p>.645&&p<.775?1:0)}
   if(cour.g.visible){cour.idle(t);cour.arms(pk?ss(.386,.400,p):1-ss(.704,.716,p))}if(cus.g.visible){cus.idle(t+2);cus.arms(pk?1-ss(.420,.430,p):ss(.680,.692,p))}
   parcel.visible=false;if(g1){parcel.visible=p<.452;hold(cus,cour,ho,1);parcel.rotation.y=Math.PI/2;const k=ss(.428,.440,p);if(k>0){parcel.position.lerp(new THREE.Vector3(O[0]-.745,1.13,O[2]),k);parcel.position.y+=Math.sin(k*Math.PI)*.55;parcel.rotation.y=Math.PI/2*(1-k)}parcel.scale.set(.42,.30,.34).multiplyScalar(1-ss(.436,.446,p)*.35)}
   else if(p>.665&&p<.775){const h2=ss(.690,.704,p),k=ss(.668,.680,p);parcel.visible=k>.02;hold(cour,cus,h2,1);parcel.rotation.y=Math.PI/2;parcel.scale.set(.42,.30,.34).multiplyScalar(k)}
   // bike
   const bv=p>.35&&p<.775&&v.y<130;bk.g.visible=bv;if(bv){const d=.0006,vx=(bikeX(p+d)-bikeX(p-d))/(2*d),vz=(bikeZ(p+d)-bikeZ(p-d))/(2*d);const run=clamp(vx/1500);bp.set(bxx,.055,bzz);bk.g.position.copy(bp);bk.g.rotation.set(clamp(vz/Math.max(vx,400)*1.5,-.22,.22)*1,-Math.atan2(vz,Math.max(vx,1)),Math.sin(t*19)*.0016*run);bk.g.position.y+=Math.sin(t*23)*.003*run;bk.roll(bxx-O[0]);rider.show(p<.6?sw:1-ss(.668,.680,p));rider.u.uWind.value=run;rider.idle(t,.6);bk.beam.intensity=run*22*Q.hi;if(bk.N.tl)bk.N.tl.emissiveIntensity=p>.655?6:1.5}
   // map objects
   const m1=ss(.284,.302,p)*(1-ss(.350,.364,p)),acc=ss(.322,.330,p);const S=(o,k,pop=1)=>{o.visible=k>.01;o.material.opacity=clamp(k*1.4);const z=(tall?1.55:1)*(.6+.4*k)*pop;o.scale.copy(o.userData.s).multiplyScalar(z*(38/Math.max(20,cam.fov))**0)};
   S(shopPin,m1);ringS.u.uO.value=Math.max(m1,0);ringS.m.visible=m1>.01;cps.forEach((c,i)=>{const dl=Math.hypot(c.c[0]-X,c.c[1]-HZ);const lit=ss(dl-20,dl+30,U.uWaveR.value);const k=m1*(i?1-acc*.72:1);const go=i?0:ss(.338,.362,p);if(!i){const q=r1.at(go);c.o.position.set(q.x,6,q.z);c.g.m.position.set(q.x,1.4,q.z)}S(c.o,k*lit,i?1:1+.28*acc+.12*Math.sin(acc*3.14));c.g.u.uO.value=k*lit*(i?.5:1);c.g.m.visible=k>.01});
   r1.u.uT.value=ss(.328,.342,p);r1.u.uO.value=m1;r1.m.visible=m1>.01;ringC.m.visible=false;
   const m2=ss(.570,.588,p)*(1-ss(.638,.654,p)),tp=lin(.588,.634,p);r2.u.uT.value=tp;r2.u.uO.value=m2;r2.m.visible=m2>.01;stops.forEach((s,i)=>S(s.o,m2*ss(.566+i*.003,.576+i*.003,p),1+.35*Math.max(0,1-Math.abs(tp-s.t)*16)));{const q=r2.at(tp);mv.position.set(q.x,6,q.z);S(mv,m2,1.12)}world.trip={ts:stops.map(s=>s.t),tp,done:stops.filter(s=>tp>=s.t-.002).length,m:r2.L*tp,L:r2.L};
   // success badge
   const ck=ss(.704,.716,p)*(1-ss(.732,.742,p));chk.visible=ck>.01;if(chk.visible){const pop=ck<1&&p<.72?ck*(1+.28*Math.sin(ck*Math.PI)):ck;chk.position.set(1620.25,1.86+.02*Math.sin(t*1.6),292.25);chk.scale.setScalar(.125*pop);chk.rotation.y=(1-ss(.704,.720,p))*7+Math.sin(t*.9)*.22}
   // the phone show
   const sk=world.filming?0:ss(.738,.752,p)*(1-ss(.904,.920,p));su.k.value=sk;const pvw=p>.727&&p<.931&&!world.filming;pg.visible=pvw;stud.visible=sk>.001;yaw+=yawV*dt*60*.02;yawV*=Math.pow(.02,dt);yaw*=Math.pow(.35,dt);
   if(pvw){const k=PC.map(f=>f(p));const sm=W/H<1?1.0:1;const off=world.phoneShift?world.phoneShift(p):[0,0];const vh=2*k[2]*Math.tan(fc.fov*Math.PI/360),vw=vh*W/H;pg.position.set(k[0]+off[0]*vw,k[1]+off[1]*vh+Math.sin(t*.8)*.0012,-k[2]*(tall?lerp(1,1.30,tall):1));pg.rotation.set(k[3]+mouse.sy*-.10,k[4]+mouse.sx*.16+yaw,k[5]);
    let i=0;for(let j=0;j<SCR.length;j++)if(p>=SCR[j][0])i=j;const a=SCR[Math.max(0,i-1)],b=SCR[i];if(world.pick!=null&&p>.782&&p<.876){const o=SCR[pick];ph.set(T(o[1]),T(o[1]),1,0)}else if(p>.884){ph.set(T('c_wallet'),T('c_wallet',L==='en'?'en-dark':'ar-dark'),lin(.885,.898,p),1)}else ph.set(T(a[1]),T(b[1]),i?ss(b[0],b[0]+.006,p):1,0);
    cards.forEach(({m})=>{const d=m.userData;const o=world.pick!=null?0:ss(d.a+.005,d.a+.0095,p)*(1-ss(d.b-.0045,d.b-.0005,p));m.visible=o>.01;m.position.set(d.x+d.dx*o*(tall?.35:1),d.y+d.dy*o,.0043+d.dz*o*.8+.0002);m.scale.setScalar(1+.10*o)});fc.position.set(0,0,0);fc.updateMatrixWorld()}
   if(p<.775||p>.876){if(world.pick!=null){world.pick=null;pick=0}}
   // finale
   const f0=ss(.898,.912,p);tr.p.visible=f0>.01;if(tr.p.visible){const ga=ss(.940,.978,p);tr.u.uO.value=f0*(1-0*ga);tr.u.uG.value=ga;const D=900,vh=2*D*Math.tan(cam.fov*Math.PI/360),sz_=Math.min(vh*.42,vh*W/H*.62);cam.getWorldDirection(pv);tr.u.uRt.value.setFromMatrixColumn(cam.matrixWorld,0);tr.u.uUp.value.setFromMatrixColumn(cam.matrixWorld,1);tr.u.uCen.value.copy(cam.position).addScaledVector(pv,D).addScaledVector(tr.u.uUp.value,vh*(tall?.17:.155));tr.u.uSize.value=sz_;tr.u.uLp.value=Math.max(1.6,sz_/vh*H*dpr*1.35/Math.sqrt(Q.trails));const hh=vh/2,hw=hh*W/H;tr.u.uM.value.set(mouse.sx*hw/sz_,(mouse.sy*hh-vh*(tall?.17:.155))/sz_,1)}
   veil.material.uniforms.k.value=ss(.958,.985,p);veil.visible=p>.957;
   const far=p>.752&&p<.904;city.group.visible=!far;scene.visible=true;if(!far)city.tick(t);
   // picture
   const PU=post.U;PU.time.value=t%10;PU.foc.value=dist;PU.dof.value=c[8]*(1-sk);PU.exp.value=lerp(1.02,1.0,night);PU.bl.value=lerp(lerp(.42,.75,night),.10,ss(.955,.985,p));cam.getWorldDirection(pv);const dv=pv.clone().sub(lastDir);lastDir.copy(pv);const sp=(p-lp)/Math.max(dt,.008);lp=p;rt.crossVectors(pv,cam.up).normalize();const jump=Math.abs(sp)>.6;PU.vel.value.set(clamp(dv.dot(rt)*-.35,-.02,.02),clamp(dv.y*-.35,-.02,.02)).multiplyScalar(jump||sk>.5?0:1);PU.rad.value=jump||sk>.5||p>.94?0:clamp(Math.abs(sp)*.22*(rel>.5?1.6:1),0,.05);
   PU.vig.value=lerp(.8,.5,sk);
   R.setRenderTarget(post.target);R.autoClear=true;R.setClearColor('#000',1);if(far){R.clear()}else R.render(scene,cam);if(pvw||sk>.001){R.autoClear=false;if(sk>.001)R.render(bgs,fc);R.clearDepth();R.render(fg,fc);R.autoClear=true}post.render();R.info.reset();world.dirty=false}};
 world.setLang(lang);world.resize();onProgress(.97);await tick0();
 return world}
