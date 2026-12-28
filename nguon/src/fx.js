// Hiệu ứng hiện trường: rò rỉ, hơi LNG, foam, màn nước, lăng A
import {THREE,scene,V,R,clamp,lerp,PI,isTouch,BAS,curtainN,vapor,wat,foamPS,WIND,pool,basinPool,G} from './world.js';
import {A,nozzle,hose} from './actors.js';
// mức hiện tại (k) tiến dần tới mức đích (to)
export const K={};
export const def=(n,rate,k=0)=>K[n]={k,to:k,rate};
def('leak',.22);def('pool',.06);def('gut',.08);def('basin',.06);def('foam',.075);def('curtain',.45);def('fog',.7);def('disp',.12);def('grind',1,1);
export function resetFx(){for(const n in K){K[n].k=K[n].to=n==='grind'?1:0}last=-1;vapor.n=wat.n=foamPS.n=0;hoses.forEach(h=>{h.set(0);h.to=0})}
const NOISE=`float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`;
const TAIL='\n#include <colorspace_fragment>\n';
// ---- màn nước
const curU={t:{value:0},k:{value:0}};
const cur=new THREE.Mesh(new THREE.PlaneGeometry(72,12),new THREE.ShaderMaterial({uniforms:curU,transparent:true,depthWrite:false,side:THREE.DoubleSide,
  vertexShader:'varying vec2 p;void main(){p=vec2(position.x,position.y+6.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:NOISE+`varying vec2 p;uniform float t,k;void main(){float a=0.;float c=floor(p.x/4.+.5);for(float i=-1.;i<=1.;i++){float nx=(c+i)*4.;if(abs(nx)>32.5)continue;vec2 d=vec2(p.x-nx,p.y);float r=length(d),an=atan(d.x,max(d.y,.001));float R=10.2*k*(1.-.28*an*an);
   float st=ns(vec2(an*26.+nx*3.1,r*.7-t*7.));float st2=ns(vec2(an*60.+nx,r*1.8-t*13.));
   a+=(1.-smoothstep(.62,.86,abs(an)))*(1.-smoothstep(R*.62,R,r))*(.22+.62*st*st+.3*st2*st2)*(.55+.45*exp(-r*.3));}
   gl_FragColor=vec4(mix(vec3(.72,.85,.98),vec3(1.),clamp(a,0.,1.)),clamp(a*.95,0.,.95)*step(.01,k));${TAIL}}`}));
cur.position.set(0,6.4,-181.5);cur.visible=false;cur.renderOrder=3;scene.add(cur);
// ---- lăng A: chùm phun phân tán
const fogU={t:{value:0},k:{value:0}};
export const fogMat=new THREE.ShaderMaterial({uniforms:fogU,transparent:true,depthWrite:false,side:THREE.DoubleSide,
  vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:NOISE+`varying vec2 u;uniform float t,k;void main(){float l=1.-u.y;float s=ns(vec2(u.x*46.,l*5.-t*9.)),s2=ns(vec2(u.x*110.,l*12.-t*16.));float a=(.3+.8*s*s+.4*s2*s2)*pow(1.-l,.45)*smoothstep(0.,.04,l)*step(l,k);gl_FragColor=vec4(mix(vec3(.75,.87,.98),vec3(1.),s),clamp(a*.7,0.,.9));${TAIL}}`});
const cone=(r,h)=>{const g=new THREE.ConeGeometry(r,h,40,1,true);g.translate(0,-h/2,0);g.rotateX(-PI/2);return g};
export const fogG=[cone(3.6,9.5),cone(2.3,9.8),cone(1,8)];
export const FOG=[{h:A.p[0],s:A.p[1],pos:[1.7,-169.5],aim:V(-7.5,3.1,-170.6)},{h:A.p[2],s:A.p[3],pos:[2.1,-174.4],aim:V(-7.2,2.7,-174.6)}].map(f=>{
  f.n=nozzle(f.h,0xc4151b);const g=new THREE.Group();fogG.forEach(q=>{const m=new THREE.Mesh(q,fogMat);m.renderOrder=4;g.add(m)});g.visible=false;scene.add(g);f.g=g;
  f.o=V(f.pos[0],.8,f.pos[1]);f.d=f.aim.clone().sub(f.o).normalize();f.o.addScaledVector(V(f.d.x,0,f.d.z).normalize(),.86);g.position.copy(f.o);g.lookAt(f.aim);return f});
export const POW={h:A.p[4],s:A.p[5],pos:[10.6,-169.7],n:nozzle(A.p[4],0x1f63b8)};
// vòi: từ cửa ra phía sau xe tới lăng
const Hz=(f,i)=>[f.pos[0]-.22,.74,f.pos[1]+.03];
export const hoses=[
  hose([[12.3,1.05,-142.1],[10.6,.09,-142.9],[7,.09,-145],[2.3,.09,-150],[2.1,.09,-160],[2.4,.09,-166.6],[4.1,.09,-168.9],[3.1,.5,-169.4],Hz(FOG[0])],0xd63a22),
  hose([[12.3,1.05,-140.9],[10,.09,-141.1],[4.5,.09,-143.5],[.6,.09,-150],[.4,.09,-160],[1,.09,-167],[3.6,.09,-170.6],[4.8,.09,-173.4],[3.4,.5,-174.3],Hz(FOG[1])],0xd63a22),
  hose([[28.5,1.15,-141.5],[26,.09,-141.9],[18,.09,-145.2],[8,.09,-147.4],[4.9,.09,-150.5],[4.9,.09,-160],[4.7,.09,-168.4],[8,.09,-170.4],[12.4,.09,-170.3],[12,.4,-169.8],[10.9,.72,-169.67]],0x1f63b8)];
// ---- foam giãn nở cao
const NF=isTouch?110:190,fm=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,isTouch?1:2),new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0x8fa3b8,emissiveIntensity:.28}),NF),fd=[];
for(let i=0;i<NF;i++){const x=(R()-.5)*(BAS.w-1.7),z=(R()-.5)*(BAS.d-1.7);fd.push({x,z,y:.25+R()*.55,s:.5+R()*.55,o:(BAS.w/2-x)/BAS.w*.62+R()*.16})}
fm.frustumCulled=false;fm.visible=false;fm.receiveShadow=true;scene.add(fm);
let last=-1;const m4=new THREE.Matrix4(),q0=new THREE.Quaternion();
function setFoam(k){if(Math.abs(k-last)<.002)return;last=k;fm.visible=k>.01;fd.forEach((f,i)=>{const a=clamp((k*1.02-f.o)/.26,0,1),e=a*a*(3-2*a);m4.compose(V(BAS.x+f.x,f.y*e+.02,BAS.z+f.z),q0,V(f.s*e+.0001,f.s*e*.82+.0001,f.s*e+.0001));fm.setMatrixAt(i,m4)});fm.instanceMatrix.needsUpdate=true}
// ---- LNG chảy theo rãnh xuống hố
const gut=new THREE.Mesh(new THREE.PlaneGeometry(1,.62),new THREE.MeshStandardMaterial({color:0xd8ecfa,roughness:.08,metalness:.1,emissive:0x5c7d99,emissiveIntensity:.35}));gut.rotation.x=-PI/2;gut.position.y=.075;gut.visible=false;scene.add(gut);
// ---- tia lửa hàn, mài (trước khi kiểm soát nguồn nhiệt)
export const GR=V(29.6,.75,-140.6);
const W1=[1,1,1],W2=[.93,.96,.99],B1=[.88,.94,1];
let acc={};const n=(key,rate,dt)=>{acc[key]=(acc[key]||0)+rate*dt;const c=Math.floor(acc[key]);acc[key]-=c;return c};
export function updFx(dt,t,q,eye){
  for(const i in K){const o=K[i],d=o.to-o.k;o.k+=Math.sign(d)*Math.min(Math.abs(d),o.rate*dt)}
  for(const h of hoses){if(h.k!==h.to)h.set(clamp(h.k+Math.sign(h.to-h.k)*dt*.32,0,1)>h.to&&h.to>h.k?h.to:clamp(h.k+Math.sign(h.to-h.k)*dt*.32,0,1))}
  const near=eye.distanceToSquared(V(5,2,-172))<170*170;
  const L=K.leak.k,D=K.disp.k,F=K.foam.k;
  pool.visible=K.pool.k>.02;pool.scale.setScalar(.01+K.pool.k*2.6);
  gut.visible=K.gut.k>.02;const gl=27*K.gut.k;gut.scale.x=Math.max(.01,gl);gut.position.x=-6.5+gl/2;gut.position.z=-172;gut.material.opacity=1;
  basinPool.visible=K.basin.k>.02;basinPool.position.y=.05+K.basin.k*.25;
  setFoam(F);
  if(near){
    // tia hơi tại điểm rò, trôi theo gió Đông sang Tây
    for(let i=n('l',46*L*q,dt);i>0;i--)vapor.emit(-8+(R()-.5)*.5,1,-172.6,(R()-.75)*2.4,.2+R()*.5,1.6+R()*2.6,(5.5+R()*3)*(1-.35*D),.55,(6.2+R()*4.6)*(1-.3*D),.5*(1-.45*D),W1,W2,.05+.16*D,.26);
    for(let i=n('p',9*K.pool.k*(.35+.65*Math.min(1,L*2))*(1-.6*D)*q,dt);i>0;i--)vapor.emit(-8+(R()-.5)*4,.3,-172.5+(R()-.5)*3.6,(R()-.5)*.4,.15,(R()-.5)*.4,5,1.2,6,.3,W1,W2,.04+.1*D,.22);
    for(let i=n('b',13*K.basin.k*(1-.93*F)*q,dt);i>0;i--)vapor.emit(BAS.x+(R()-.5)*BAS.w,.6,BAS.z+(R()-.5)*BAS.d,(R()-.5)*.5,.25+R()*.3,(R()-.5)*.5,5+R()*2.5,1.4,6.5+R()*3,.36,W1,W2,.05,.24);
    if(K.foam.to>K.foam.k+.004||(F>.05&&foamOn.v))for(let i=n('f',38*q,dt);i>0;i--)foamPS.emit(BAS.x+5,1.95+(R()-.5)*.7,BAS.z+(R()-.5)*.9,-2.2-R()*2,.3,(R()-.5)*1.2,.95,.5,.95,.95,W1,W1,-5,.1);
    if(K.curtain.k>.5)for(const c of curtainN)for(let i=n('c'+c.x,7*q,dt);i>0;i--)wat.emit(c.x+(R()-.5)*3,1+R()*6,c.z+(R()-.5)*.6,(R()-.5)*2,1+R()*2,(R()-.3)*.8,1.1,.35,1.1,.4,B1,W1,-7,.05);
    if(K.fog.k>.05)for(const f of FOG)for(let i=n('g'+f.pos[1],62*K.fog.k*q,dt);i>0;i--){const s=8.5+R()*3;wat.emit(f.o.x,f.o.y,f.o.z,f.d.x*s+(R()-.5)*4.6,f.d.y*s+(R()-.35)*3.8,f.d.z*s+(R()-.5)*4.6,1.05,.12,1.5,.42,B1,W1,-3,.35)}
    if(K.fog.k>.5)for(let i=n('m',9*q,dt);i>0;i--)vapor.emit(-5-R()*4,1.5+R()*2,-173+(R()-.5)*7,-.8,.5,0,3.4,1.5,5.5,.17,B1,W1,.12,.2);
    if(K.grind.k>.5&&eye.distanceToSquared(GR)<90*90)for(let i=n('s',90*q,dt);i>0;i--)wat.emit(GR.x,GR.y,GR.z,(R()-.5)*2.6,R()*2.4,1+R()*2.6,.5,.09,.05,1,[1,.75,.25],[1,.35,.05],-9.8,0);
  }
  cur.visible=K.curtain.k>.01;curU.k.value=K.curtain.k;curU.t.value=t;
  fogU.k.value=Math.max(K.fog.k,K.ofog?K.ofog.k:0);fogU.t.value=t;FOG.forEach(f=>f.g.visible=K.fog.k>.02);
  vapor.update(dt,WIND);wat.update(dt);foamPS.update(dt)}
export const foamOn={v:false};
