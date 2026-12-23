// textures, app screens (real screenshots from the test copy of the app), fonts, OSM footprints
import sharp from 'sharp';import fs from 'fs';import path from 'path';
const S=process.argv[2],P='assets-src/ph/tex/';
for(const n of['asphalt_02','concrete_floor_02','plastered_wall'])for(const[m,k]of[['Diffuse','c'],['nor_gl','n']])if(fs.existsSync(P+n+'_'+m+'.jpg'))await sharp(P+n+'_'+m+'.jpg').resize(512).webp({quality:78}).toFile(`public/tex/${n}_${k}.webp`);
if(S){const M={m_home:'m0',m_orders:'m1',m_add:'m2',m_wallet:'m4',m_order:'m6',m_chat:'m9',m_notif:'m10',c_home:'c0',c_wallet:'c2',c_trip:'t0',c_sum:'t2',c_avail:'t3'};
for(const[k,f]of Object.entries(M))for(const[l,d]of[['light','ar'],['dark','ar-dark'],['en','en'],['en-dark','en-dark']]){const i=`${S}/${l}_${f}.png`;if(!fs.existsSync(i)){console.log('missing',i);continue}fs.mkdirSync('public/screens/'+d,{recursive:true});await sharp(i).resize(560).webp({quality:80}).toFile(`public/screens/${d}/${k}.webp`)}}
const e=JSON.parse(fs.readFileSync('assets-src/osm/b1.json')).elements,lat0=30.0459,lon0=31.2243,o=[];
for(const w of e){if(w.tags['name:en']==='Cairo Tower'||!w.geometry)continue;const g=w.geometry.slice(0,-1).map(p=>[Math.round((p.lon-lon0)*96370),Math.round(-(p.lat-lat0)*110900)]);if(g.length<3)continue;const h=+w.tags.height||(+w.tags['building:levels']||0)*3.2||0;o.push([Math.round(h),...g.flat()])}
fs.writeFileSync('public/models/cairo.json',JSON.stringify(o));const t=e.find(w=>w.tags['name:en']==='Cairo Tower');console.log('buildings',o.length,'tower',t&&t.geometry[0],[Math.min(...o.map(a=>a[1])),Math.max(...o.map(a=>a[1])),Math.min(...o.map(a=>a[2])),Math.max(...o.map(a=>a[2]))]);
