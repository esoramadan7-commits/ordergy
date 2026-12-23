// The phone: real app screens on a real device body. Two screens can be shown at once with a wipe between them.
import * as THREE from 'three';import {canvasTex} from './street.js';
const W=.0716,H=.1554,R=.0118,T=.0078;
const rr=(w,h,r)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
const uvq=(g,w,h)=>{const p=g.attributes.position,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){u[i*2]=p.getX(i)/w+.5;u[i*2+1]=p.getY(i)/h+.5}g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g};
export const PW=W,PH=H;
export function makePhone(hi=true){const g=new THREE.Group(),seg=hi?10:5;const body=new THREE.ExtrudeGeometry(rr(W-.0022,H-.0022,R-.0011),{depth:T-.0024,bevelEnabled:true,bevelThickness:.0012,bevelSize:.0011,bevelSegments:hi?5:2,curveSegments:seg*2});body.translate(0,0,-(T-.0024)/2);
 const fr=new THREE.MeshPhysicalMaterial({color:'#2b2c2f',metalness:1,roughness:.26}),back=new THREE.MeshPhysicalMaterial({color:'#0e0f11',metalness:.2,roughness:.32,clearcoat:1,clearcoatRoughness:.08});
 const b=new THREE.Mesh(body,fr);g.add(b);const bk=new THREE.Mesh(uvq(new THREE.ShapeGeometry(rr(W-.003,H-.003,R-.0015),seg*2),W,H),back);bk.rotation.y=Math.PI;bk.position.z=-T/2-.00003;g.add(bk);
 const black=new THREE.Mesh(new THREE.ShapeGeometry(rr(W-.0024,H-.0024,R-.0012),seg*2),new THREE.MeshPhysicalMaterial({color:'#020203',roughness:.1}));black.position.z=T/2+.00003;g.add(black);
 const sw=W-.0056,shh=H-.0056;const u={a:{value:null},b:{value:null},k:{value:0},mode:{value:0},glow:{value:1},tap:{value:new THREE.Vector3(.5,.5,0)},asp:{value:(780/1688)/(sw/shh)}};
 const sm=new THREE.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 v;varying vec3 n,p;void main(){v=uv;n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);p=m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:`uniform sampler2D a,b;uniform float k,mode,glow,asp;uniform vec3 tap;varying vec2 v;varying vec3 n,p;
  vec2 fit(vec2 u){return vec2(u.x,1.-(1.-u.y)*min(1.,asp));}
  void main(){float e;vec2 ua=v,ub=v;if(mode<.5){e=smoothstep(0.,1.,k);ua.x+=e*.28;ub.x-=(1.-e)*1.;vec3 A=texture2D(a,fit(ua)).rgb*(1.-.45*e);vec3 B=texture2D(b,fit(ub)).rgb;float s=step(1.-e,v.x);gl_FragColor=vec4(mix(A,B,s),1.);}
  else{float d=length((v-vec2(.5,.0))*vec2(.46,1.));float w=smoothstep(d-.015,d+.015,k*1.2);gl_FragColor=vec4(mix(texture2D(a,fit(v)).rgb,texture2D(b,fit(v)).rgb,w)+vec3(1.,.72,.2)*(w*(1.-w))*2.,1.);}
  float td=length((v-tap.xy)*vec2(.46,1.));gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.96,.72,.18),smoothstep(tap.z,tap.z-.01,td)*smoothstep(tap.z-.05,tap.z,td)*step(.001,tap.z)*(1.-tap.z*2.2));
  vec3 V=normalize(-p);float f=pow(1.-max(dot(n,V),0.),4.);float gl=smoothstep(.02,.0,abs(v.x*.6+v.y-.95+n.x*1.6)-.10)*.035;gl_FragColor.rgb=gl_FragColor.rgb*glow+f*.35+gl;
  #include <colorspace_fragment>
  }`,toneMapped:false});
 const sc=new THREE.Mesh(uvq(new THREE.ShapeGeometry(rr(sw,shh,R-.0026),seg*2),sw,shh),sm);sc.position.z=T/2+.00007;sc.name='screen';g.add(sc);
 const isl=new THREE.Mesh(new THREE.ShapeGeometry(rr(.0175,.0048,.0024),10),new THREE.MeshBasicMaterial({color:'#000'}));isl.position.set(0,H/2-.0082,T/2+.0001);g.add(isl);
 for(const[y,h,s]of[[.036,.016,1],[.030,.009,-1],[.014,.009,-1]]){const k=new THREE.Mesh(new THREE.BoxGeometry(.0009,h,.0028),fr);k.position.set(s*W/2,y,0);g.add(k)}
 const bump=new THREE.Mesh(new THREE.ExtrudeGeometry(rr(.030,.032,.008),{depth:.0012,bevelEnabled:true,bevelSize:.0006,bevelThickness:.0006,bevelSegments:3}),back);bump.rotation.y=Math.PI;bump.position.set(.0165,.0545,-T/2);g.add(bump);
 for(const[x,y]of[[.0095,.0615],[.0095,.0475],[.0235,.0545]]){const ring=new THREE.Mesh(new THREE.TorusGeometry(.0058,.0007,10,32),fr);ring.position.set(x,y,-T/2-.0021);g.add(ring);const l=new THREE.Mesh(new THREE.CircleGeometry(.0055,28),new THREE.MeshPhysicalMaterial({color:'#05070c',roughness:.03,clearcoat:1}));l.rotation.y=Math.PI;l.position.set(x,y,-T/2-.0019);g.add(l)}
 g.traverse(o=>{if(o.isMesh&&o!==sc)o.castShadow=true});
 return{g,u,screen:sc,set(a,b,k=0,mode=0){u.a.value=a;u.b.value=b||a;u.k.value=k;u.mode.value=mode}}}
/** a card lifted out of the screen: crop of the real screenshot */
export function card(tex,[x,y,w,h],scale=1){const cw=W*w,ch=cw*(h*1688)/(w*780);const m=new THREE.Mesh(uvq(new THREE.ShapeGeometry(rr(cw,ch,Math.min(.0034,ch*.3)),8),cw,ch),new THREE.MeshBasicMaterial({map:tex,toneMapped:false,transparent:true}));const u=m.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,x+u.getX(i)*w,1-(y+(1-u.getY(i))*h));m.userData={cw,ch,x:(x+w/2-.5)*W,y:(.5-y-h/2)*H};return m}
