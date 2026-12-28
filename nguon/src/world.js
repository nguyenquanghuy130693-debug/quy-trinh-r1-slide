// Khung cảnh kho cảng: giữ lại từ tệp gốc của người dùng, tách thành mô-đun.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const isTouch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
const PI=Math.PI;
let seed=11;const R=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;

// ---------- renderer ----------
const canvas=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
// tông màu tươi (Khronos PBR Neutral), giữ đúng màu đồ bảo hộ
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`vec3 CustomToneMapping( vec3 color ){color*=toneMappingExposure;float x=min(color.r,min(color.g,color.b)),o=x<.08?x-6.25*x*x:.04;color-=o;float p=max(color.r,max(color.g,color.b));if(p<.76)return color;float d=.24,n=1.-d*d/(p+d-.76);color*=n/p;float g=1.-1./(.15*(p-n)+1.);return mix(color,vec3(n),g);}`);
renderer.toneMapping=THREE.CustomToneMapping;renderer.toneMappingExposure=0.76;
const maxAniso=renderer.capabilities.getMaxAnisotropy();
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0xc9d6e2,180,1300);
const camera=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,0.1,4000);

// sky + env
const sky=new Sky();sky.scale.setScalar(10000);
const su=sky.material.uniforms;su.turbidity.value=7;su.rayleigh.value=1.6;su.mieCoefficient.value=0.004;su.mieDirectionalG.value=0.8;
const sunDir=new THREE.Vector3().setFromSphericalCoords(1,THREE.MathUtils.degToRad(52),THREE.MathUtils.degToRad(125));
su.sunPosition.value.copy(sunDir);
scene.add(sky);
{const pm=new THREE.PMREMGenerator(renderer);const es=new THREE.Scene();const s2=new Sky();s2.scale.setScalar(1000);Object.assign(s2.material.uniforms.turbidity,{value:7});s2.material.uniforms.sunPosition.value.copy(sunDir);es.add(s2);scene.environment=pm.fromScene(es,0.02).texture;}
scene.add(new THREE.HemisphereLight(0xdce8f5,0x6e6450,0.55));
const sun=new THREE.DirectionalLight(0xfff1dc,2.7);
sun.castShadow=true;const SH=2048;sun.shadow.mapSize.set(SH,SH);
const sc=sun.shadow.camera;sc.left=-70;sc.right=70;sc.top=70;sc.bottom=-70;sc.near=1;sc.far=500;sun.shadow.bias=-0.0004;sun.shadow.normalBias=0.4;
scene.add(sun,sun.target);

// ---------- textures ----------
function ctex(w,h,fn,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fn(x,w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=maxAniso;return t}
function speck(x,w,h,base,cols,n,s0,s1,a0=.25,a1=.8){x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){x.globalAlpha=a0+R()*(a1-a0);x.fillStyle=cols[(R()*cols.length)|0];const s=s0+R()*(s1-s0);x.fillRect(R()*w,R()*h,s,s)}x.globalAlpha=1}
const T={};
// hạt tròn có bóng, vẽ lặp ở mép để ghép liền
function pebble(x,w,h,base,cols,n,r0,r1,a=.55){x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const r=r0+R()*(r1-r0),px=R()*w,py=R()*h,q=.6+R()*.4,t=R()*PI,c=cols[(R()*cols.length)|0];
  for(const dx of px<r1?[0,w]:px>w-r1?[0,-w]:[0])for(const dy of py<r1?[0,h]:py>h-r1?[0,-h]:[0]){x.globalAlpha=a*.5;x.fillStyle='#3a3f47';x.beginPath();x.ellipse(px+dx+r*.25,py+dy+r*.3,r,r*q,t,0,7);x.fill();x.globalAlpha=a;x.fillStyle=c;x.beginPath();x.ellipse(px+dx,py+dy,r,r*q,t,0,7);x.fill()}}x.globalAlpha=1}
T.gravel=ctex(1024,1024,(x,w,h)=>pebble(x,w,h,'#aeb0ae',['#c4c5c2','#b6b7b4','#a3a5a5','#d0d0cb','#989b9d'],9000,2,6.5));
T.asph=ctex(1024,1024,(x,w,h)=>pebble(x,w,h,'#565c66',['#5f6670','#4d535c','#69707a'],7000,1.2,3.2,.4));
T.grass=ctex(1024,1024,(x,w,h)=>{speck(x,w,h,'#6f9a3c',['#5d8730','#80ab48','#8fb955','#527a2a'],42000,1.5,5,.2,.6);});
T.conc=ctex(1024,1024,(x,w,h)=>{speck(x,w,h,'#c3c6c8',['#b8bbbd','#cfd2d3','#adb1b4'],16000,1,3.5,.1,.4);for(let i=0;i<4;i++){const p=i*256+1;x.fillStyle='rgba(60,70,82,.42)';x.fillRect(p,0,3,h);x.fillRect(0,p,w,3);x.fillStyle='rgba(255,255,255,.4)';x.fillRect(p+3,0,2,h);x.fillRect(0,p+3,w,2)}});
T.mud=ctex(256,256,(x,w,h)=>speck(x,w,h,'#4b5a3a',['#3b4a2c','#5e6b45','#2f3d2a'],8000,2,6));
T.wall=ctex(512,512,(x,w,h)=>{x.fillStyle='#f4f1ea';x.fillRect(0,0,w,h);for(let i=0;i<2;i++){const X=60+i*256;x.fillStyle='#ffffff';x.beginPath();x.roundRect(X-10,130,156,200,14);x.fill();const g=x.createLinearGradient(0,140,0,320);g.addColorStop(0,'#8fc4ea');g.addColorStop(1,'#3f7fb8');x.fillStyle=g;x.beginPath();x.roundRect(X,140,136,180,8);x.fill();x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.moveTo(X+18,140);x.lineTo(X+58,140);x.lineTo(X+18,250);x.fill();x.fillStyle='#ffffff';x.fillRect(X+64,140,8,180)}x.fillStyle='#d5d0c4';x.fillRect(0,472,w,40)});
T.tank=ctex(1024,256,(x,w,h)=>{x.fillStyle='#eef0ef';x.fillRect(0,0,w,h);x.strokeStyle='rgba(120,125,130,.25)';x.lineWidth=2;for(let i=0;i<w;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let j=0;j<h;j+=42){x.beginPath();x.moveTo(0,j);x.lineTo(w,j);x.stroke()}const g=x.createLinearGradient(0,h*.7,0,h);g.addColorStop(0,'rgba(120,110,90,0)');g.addColorStop(1,'rgba(120,110,90,.35)');x.fillStyle=g;x.fillRect(0,0,w,h)});
function labelTank(txt,col='#1e5aa8',base='#eef0ef'){return ctex(2048,512,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);x.strokeStyle='rgba(110,110,110,.25)';x.lineWidth=2;for(let i=0;i<w;i+=48){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let j=0;j<h;j+=64){x.beginPath();x.moveTo(0,j);x.lineTo(w,j);x.stroke()}const g=x.createLinearGradient(0,h*.75,0,h);g.addColorStop(0,'rgba(110,100,80,0)');g.addColorStop(1,'rgba(110,100,80,.35)');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle=col;x.font='bold 90px sans-serif';x.textAlign='center';txt.split('\n').forEach((l,i)=>x.fillText(l,w*.12,h*.42+i*100));})}
T.water=ctex(256,256,(x,w,h)=>{const img=x.createImageData(w,h);const H=(i,j)=>Math.sin(i*.11+j*.05)*.5+Math.sin(i*.037-j*.13)*.7+Math.sin((i+j)*.21)*.25+Math.sin(i*.29-j*.17)*.15;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=H(i+1,j)-H(i-1,j),dy=H(i,j+1)-H(i,j-1);const n=V(-dx,-dy,2).normalize();const k=(j*w+i)*4;img.data[k]=(n.x*.5+.5)*255;img.data[k+1]=(n.y*.5+.5)*255;img.data[k+2]=(n.z*.5+.5)*255;img.data[k+3]=255}x.putImageData(img,0,0)},false);
T.water.repeat.set(60,30);
T.soft=ctex(128,128,(x,w,h)=>{x.scale(2,2);const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
T.drop=ctex(64,64,(x,w,h)=>{x.scale(2,2);const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.6,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32)});
T.fence=ctex(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.scale(4,4);x.strokeStyle='rgba(170,175,180,1)';x.lineWidth=1.6;for(let i=-64;i<128;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i+64,64);x.stroke();x.beginPath();x.moveTo(i+64,0);x.lineTo(i,64);x.stroke()}});
T.tape=ctex(128,16,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':'#d62828';x.beginPath();x.moveTo(i*16,0);x.lineTo(i*16+16,0);x.lineTo(i*16+8,h);x.lineTo(i*16-8,h);x.fill()}});
T.hull=ctex(4096,512,(x,w,h)=>{x.fillStyle='#1b4fb0';x.fillRect(0,0,w,h);x.fillStyle='#9c2a22';x.fillRect(0,h*.72,w,h);x.fillStyle='#f2f2f2';x.font='700 256px "Be Vietnam Pro",sans-serif';x.fillText('LNG',w*.42,h*.5);x.fillStyle='#ffffff';x.fillRect(0,h*.69,w,14)});

// màn hình DCS minh họa, không phải số liệu thật
T.scr=ctex(1024,384,(x,w,h)=>{x.scale(2,2);w/=2;h/=2;x.lineJoin=x.lineCap='round';x.fillStyle='#0a2038';x.fillRect(0,0,w,h);x.strokeStyle='#3fa9ff';x.lineWidth=5;x.beginPath();x.moveTo(20,140);x.lineTo(150,140);x.lineTo(150,70);x.lineTo(300,70);x.lineTo(300,140);x.lineTo(490,140);x.stroke();x.strokeStyle='#36d07f';x.beginPath();x.moveTo(60,30);x.lineTo(210,30);x.lineTo(210,165);x.lineTo(400,165);x.stroke();for(const [a,b,c]of[[95,140,'#ff5a4d'],[225,70,'#36d07f'],[360,140,'#36d07f'],[210,100,'#ffd23f']]){x.fillStyle=c;x.beginPath();x.moveTo(a-14,b-11);x.lineTo(a+14,b+11);x.lineTo(a+14,b-11);x.lineTo(a-14,b+11);x.fill()}x.fillStyle='#d8ecff';for(const[a,b]of[[400,36],[446,36]]){x.fillRect(a,b,34,56);x.fillStyle='#3fa9ff';x.fillRect(a,b+22,34,34);x.fillStyle='#d8ecff'}x.fillStyle='#b9261d';x.fillRect(0,0,w,14)});
function uvs(g,sx,sy){const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*sx,uv.getY(i)*sy);uv.needsUpdate=true;return g}
function mat(c,o={}){return new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.8,metalness:0},o))}
const M={
 gravel:mat(0xffffff,{map:T.gravel,roughness:.95}),grass:mat(0xffffff,{map:T.grass,roughness:1}),asph:mat(0xffffff,{map:T.asph,roughness:.9}),conc:mat(0xb4b9bc,{map:T.conc,roughness:.9}),mud:mat(0xffffff,{map:T.mud}),
 white:mat(0xeef0ee,{roughness:.45,metalness:.1}),tankSide:mat(0xffffff,{map:T.tank,roughness:.5,metalness:.1}),roof:mat(0xdfe2e2,{roughness:.5,metalness:.15}),
 steel:mat(0x8a9097,{roughness:.45,metalness:.7}),steelD:mat(0x4a5058,{roughness:.5,metalness:.6}),pipe:mat(0xc5c9cd,{roughness:.35,metalness:.75}),
 yellow:mat(0xf2c200,{roughness:.5}),red:mat(0xc8201e,{roughness:.5}),green:mat(0x2f6f3e),beige:mat(0xd5cdbd,{roughness:.85}),
 wall:mat(0xffffff,{map:T.wall,roughness:.85}),roofRed:mat(0xb5352a,{roughness:.7}),roofG:mat(0x8c9196,{roughness:.6,metalness:.3}),glass:mat(0x2a3b4c,{roughness:.1,metalness:.6}),
 trunk:mat(0x5a4632),leaf:mat(0xffffff,{roughness:.9}),fender:mat(0x1a1a1a,{roughness:.9}),black:mat(0x202020,{roughness:.6}),blue:mat(0x1f63b8,{roughness:.6}),
 fence:new THREE.MeshStandardMaterial({map:T.fence,transparent:true,alphaTest:.4,side:THREE.DoubleSide,roughness:.6,metalness:.5}),
 frost:mat(0xf4fbff,{roughness:.35,emissive:0x405060}),armG:mat(0xaeb3b8,{roughness:.35,metalness:.6}),roofBlue:mat(0x1f6fd1,{roughness:.5,metalness:.2}),
};
M.line=mat(0xf4f7fa,{roughness:.8});M.line.userData.flat=true;
M.gravel.userData.flat=M.grass.userData.flat=M.asph.userData.flat=M.mud.userData.flat=true;
const water=new THREE.Mesh(new THREE.PlaneGeometry(6000,1400),new THREE.MeshStandardMaterial({color:0x4e6a72,roughness:.18,metalness:.35,normalMap:T.water,normalScale:new THREE.Vector2(.35,.35)}));
water.rotation.x=-PI/2;water.position.set(0,-3,-850);scene.add(water);

// ---------- static builder (merged by material) ----------
const bins=new Map();const stack=[new THREE.Matrix4()];
const tmpM=new THREE.Matrix4(),tq=new THREE.Quaternion(),te=new THREE.Euler(),ts=V(1,1,1);
function push(x,y,z,ry=0){const m=new THREE.Matrix4().compose(V(x,y,z),tq.setFromEuler(te.set(0,ry,0)),ts.set(1,1,1));stack.push(stack[stack.length-1].clone().multiply(m))}
function pop(){stack.pop()}
function put(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){let g=geo.index?geo.toNonIndexed():geo.clone();g.clearGroups();for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);tmpM.compose(V(x,y,z),tq.setFromEuler(te.set(rx,ry,rz)),V(sx,sy,sz));g.applyMatrix4(stack[stack.length-1].clone().multiply(tmpM));if(!bins.has(m))bins.set(m,[]);bins.get(m).push(g)}
function flush(){for(const [m,arr] of bins){const mg=mergeGeometries(arr);const mesh=new THREE.Mesh(mg,m);mesh.receiveShadow=true;mesh.castShadow=!m.userData.flat;scene.add(mesh)}bins.clear()}
const G={box:(w,h,d)=>new THREE.BoxGeometry(w,h,d),cyl:(a,b,h,s=16,open=false)=>new THREE.CylinderGeometry(a,b,h,s,1,open)};
function box(m,x,y,z,w,h,d,ry=0){put(G.box(w,h,d),m,x,y,z,0,ry)}
function pipeX(x1,x2,y,z,r=.3,m=M.pipe){put(G.cyl(r,r,Math.abs(x2-x1),20),m,(x1+x2)/2,y,z,0,0,PI/2)}
function pipeZ(z1,z2,y,x,r=.3,m=M.pipe){put(G.cyl(r,r,Math.abs(z2-z1),20),m,x,y,(z1+z2)/2,PI/2)}
function pipeY(y1,y2,x,z,r=.3,m=M.pipe){put(G.cyl(r,r,Math.abs(y2-y1),20),m,x,(y1+y2)/2,z)}

// colliders
const circles=[],boxes=[];
const addC=(x,z,r)=>circles.push({x,z,r});
const addB=(x1,z1,x2,z2)=>boxes.push({x1:Math.min(x1,x2),x2:Math.max(x1,x2),z1:Math.min(z1,z2),z2:Math.max(z1,z2)});

// ---------- ground ----------
function plane(m,x1,z1,x2,z2,y,tile){const w=x2-x1,d=z2-z1;const g=uvs(new THREE.PlaneGeometry(w,d),w/tile,d/tile);put(g,m,(x1+x2)/2,y,(z1+z2)/2,-PI/2)}
plane(M.grass,-1500,-150,1500,900,-0.05,24);
plane(M.gravel,-260,-150,260,170,0,14);
// roads
const roads=[[-260,-146,260,-134],[-260,-4,260,6],[-260,90,260,100],[4,-150,16,170],[-166,-150,-154,170],[144,-150,156,170],[54,100,66,170],[-1500,192,1500,208],[54,170,66,192]];
roads.forEach(r=>plane(M.asph,r[0],r[1],r[2],r[3],0.03,10));
// vạch tim đường, bỏ qua chỗ giao nhau
roads.slice(0,8).forEach((r,i)=>{const X=r[2]-r[0]>r[3]-r[1],a=X?Math.max(r[0],-400):r[1],b=X?Math.min(r[2],400):r[3],c=X?(r[1]+r[3])/2:(r[0]+r[2])/2;
  for(let p=a+2;p<b-3;p+=6){const x=X?p+1.5:c,z=X?c:p+1.5;if(roads.some((q,j)=>j!==i&&x>q[0]-2&&x<q[2]+2&&z>q[1]-2&&z<q[3]+2))continue;plane(M.line,x-(X?1.5:.09),z-(X?.09:1.5),x+(X?1.5:.09),z+(X?.09:1.5),.045,1)}});
// wetland / green areas
plane(M.grass,70,15,140,85,0.02,20);plane(M.mud,85,30,125,70,0.04,10);plane(M.grass,-140,20,-60,85,0.02,20);
// quay edge
box(M.conc,0,-1.6,-151.5,520,3.4,3);
for(let x=-255;x<=255;x+=10)put(G.cyl(.5,.5,4,8),M.conc,x,-3,-152.8);

// ---------- jetty ----------
// trestle + platform deck y=0 (top)
box(M.conc,0,-.6,-159,12,1.2,18);
box(M.conc,0,-.6,-175,72,1.2,14);
for(let x=-34;x<=34;x+=6)for(const z of[-169,-181])put(G.cyl(.45,.45,6,8),M.conc,x,-3.5,z);
for(let z=-166;z>=-150;z-=5)for(const x of[-5,5])put(G.cyl(.4,.4,6,8),M.conc,x,-3.5,z);
// handrails
for(const [a,b,z] of [[-36,-6,-168.2],[6,36,-168.2]]){pipeX(a,b,1.05,z,.04,M.yellow);for(let x=a;x<=b;x+=2)pipeY(0,1.05,x,z,.03,M.yellow)}
for(const x of[-5.8,5.8]){pipeZ(-168,-150,1.05,x,.04,M.yellow);for(let z=-168;z<=-150;z+=2)pipeY(0,1.05,x,z,.03,M.yellow)}
// dolphins & catwalks
for(const x of[-95,-62,62,95]){put(G.cyl(4,4,6,16),M.conc,x,-1.5,-186);box(M.fender,x,-1,-190.3,3,3,1.2);}
for(const [a,b] of[[-91,-66],[-58,-36],[36,58],[66,91]]){box(M.steel,(a+b)/2,.9,-184,Math.abs(b-a),.2,1.4);pipeX(a,b,2,-183.4,.03,M.yellow)}
for(const x of[-30,-12,12,30])box(M.fender,x,-1.2,-182.6,2.6,2.6,1.2);
// pipe rack along trestle to shore
for(let z=-168;z<=-148;z+=4){pipeY(0,3,3.2,z,.12,M.steelD);box(M.steelD,3.9,3,z,1.6,.15,.15)}
for(const [r,x,y] of[[.45,3.4,3.5],[.3,4.3,3.5],[.25,4.3,4.2]]){pipeZ(-172,-120,y,x,r)}
// jetty hut (nhà điều khiển cầu cảng)
box(M.wall,-27,1.6,-172.5,7,3.2,5);box(M.roofBlue,-27,3.45,-172.5,7.8,.6,5.8);box(M.glass,-27,1.9,-169.95,4,1.2,.1);addB(-30.5,-175,-23.5,-170);
// jetty fire monitor towers
const monitorTops=[];
for(const x of[-33,33]){for(const dx of[-.8,.8])for(const dz of[-.8,.8])pipeY(0,12,x+dx,-171+dz,.12,M.red);for(let y=3;y<12;y+=3)box(M.red,x,y,-171,1.8,.12,1.8);box(M.red,x,12.2,-171,2.4,.3,2.4);put(G.cyl(.25,.3,1.6,8),M.red,x,13.2,-171.8,-.9);monitorTops.push(V(x,13.4,-172.6))}
// impounding basin (hố thu LNG tràn)
const BAS={x:22,z:-174.5,w:9,d:6};
box(M.conc,BAS.x,.35,BAS.z-BAS.d/2,BAS.w+.6,.7,.3);box(M.conc,BAS.x,.35,BAS.z+BAS.d/2,BAS.w+.6,.7,.3);box(M.conc,BAS.x-BAS.w/2,.35,BAS.z,.3,.7,BAS.d);box(M.conc,BAS.x+BAS.w/2,.35,BAS.z,.3,.7,BAS.d);
box(M.black,BAS.x,.02,BAS.z,BAS.w,.04,BAS.d);
// gutter from leak to basin
box(M.steelD,7,.03,-172,28,.06,.8);
// foam generator & ADV-01001
box(M.red,BAS.x+6.5,1.2,BAS.z,1.6,2.4,1.6);put(G.cyl(.7,.7,1.4,16),M.steel,BAS.x+5.2,2,BAS.z,0,0,PI/2);
box(M.red,29.5,.6,-169.6,.8,1.2,.8);
// ADV-00401 water curtain nozzles along seaward edge
const curtainN=[];for(let x=-32;x<=32;x+=4){put(G.cyl(.08,.08,.6,6),M.steel,x,.3,-181.6);curtainN.push(V(x,.6,-181.6))}
pipeX(-34,34,.25,-181.3,.15,M.red);
box(M.red,-4.7,.6,-158,.8,1.2,.8);// ADV-00401 valve on trestle
// windsock on land near CP
pipeY(0,8,46,-147,.08,M.steel);
const sock=new THREE.Mesh(new THREE.CylinderGeometry(.45,.2,2.4,12,1,true),mat(0xff6a00,{side:THREE.DoubleSide}));sock.rotation.z=PI/2;sock.position.set(44.8,7.9,-147);scene.add(sock);

// ---------- unloading arms (dynamic) ----------
const arms=[];
function makeArm(x,vapor){const g=new THREE.Group();g.position.set(x,0,-176);scene.add(g);
 const pm=M.armG;
 const ped=new THREE.Mesh(G.cyl(.55,.7,12,14),pm);ped.position.y=6;ped.castShadow=true;g.add(ped);
 const base=new THREE.Mesh(G.box(2.4,.6,2.4),M.conc);base.position.y=.3;g.add(base);
 const sw=new THREE.Group();sw.position.y=12.4;g.add(sw);
 const inb=new THREE.Group();sw.add(inb);
 const a1=new THREE.Mesh(G.cyl(.35,.35,11,10),pm);a1.position.y=5.5;a1.castShadow=true;inb.add(a1);
 const cw=new THREE.Mesh(G.box(1.2,2.4,1.2),M.steelD);cw.position.y=-1.8;inb.add(cw);
 const elbow=new THREE.Group();elbow.position.y=11;inb.add(elbow);
 const a2=new THREE.Mesh(G.cyl(.3,.3,9,10),pm);a2.position.y=-4.5;a2.castShadow=true;elbow.add(a2);
 const coup=new THREE.Mesh(G.cyl(.55,.55,.9,12),M.blue);coup.position.y=-9;elbow.add(coup);
 // product pipe from pedestal base toward gutter
 const p=new THREE.Mesh(G.cyl(.28,.28,5,10),M.pipe);p.rotation.x=PI/2;p.position.set(0,1,2.6);g.add(p);
 const fl=new THREE.Mesh(G.cyl(.5,.5,.25,12),vapor?M.steel:M.frost);fl.rotation.x=PI/2;fl.position.set(0,1,3.2);g.add(fl);
 const a={g,inb,elbow,k:1,target:1};arms.push(a);return a}
[-8,0,8].forEach((x,i)=>makeArm(x,i==2));
function poseArm(a){// k=1 connected, 0 stowed
 a.inb.rotation.x=lerp(0,-.72,a.k);a.elbow.rotation.x=lerp(.15,1.7,a.k)}
arms.forEach(poseArm);

// ---------- tanks ----------
function tank(x,z,r,h,tex,opts={}){push(x,0,z);
 put(G.cyl(r+1.2,r+1.6,.8,48),M.conc,0,.4);
 const side=new THREE.MeshStandardMaterial({map:tex,roughness:opts.rough||.5,metalness:opts.metal??.1,color:opts.color||0xffffff});
 put(new THREE.CylinderGeometry(r,r,h,64,1,true),side,0,h/2);
 const RR=r*1.4,th=Math.asin(r/RR);put(new THREE.SphereGeometry(RR,48,10,0,PI*2,0,th),opts.roofM||M.roof,0,h-RR*Math.cos(th));
 put(new THREE.TorusGeometry(r-.3,.05,4,64),M.yellow,0,h+1.1,0,PI/2);
 // spiral stairs
 const n=Math.floor(h/.6),a0=opts.a0||0;
 for(let i=0;i<n;i++){const a=a0+i*(1.5*PI/n)/1;const rr=r+.8;put(G.box(1.1,.08,.35),M.steelD,Math.sin(a)*rr,i*.6+.6,Math.cos(a)*rr,0,a);}
 const pts=[];for(let i=0;i<=40;i++){const a=a0+i/40*1.5*PI*(n-1)/n;pts.push(V(Math.sin(a)*(r+1.35),.6+i/40*(n-1)*.6+1,Math.cos(a)*(r+1.35)))}
 put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),80,.04,4),M.yellow);
 pop();addC(x,z,r+1.6)}
const lngTex=labelTank('TS-T-02.01\nLNG STORAGE TANK','#222','#d8d0c0');
tank(-205,40,40,44,lngTex,{rough:.9,metal:0,roofM:M.beige,a0:.4});
tank(-120,-62,22,30,labelTank('TK-0701'),{a0:1.2});
tank(-66,-98,22,30,labelTank('TK-0801'),{a0:.6});
tank(205,-40,11,14,T.tank);tank(212,10,11,14,T.tank);
[[120,-45,6,16],[136,-45,6,16],[120,-28,6,16],[136,-28,6,16],[106,-60,3.5,10],[118,-62,3.5,10],[130,-62,3.5,10],[150,-30,4,12]].forEach(t=>tank(t[0],t[1],t[2],t[3],labelTank('LPG','#c8201e')));
// other company tanks (outside, west)
[[-330,-60,16,16],[-360,-10,16,16],[-325,40,14,15],[-380,60,14,15]].forEach(t=>tank(t[0],t[1],t[2],t[3],T.tank));
// LNG concrete tank ring top structure
push(-205,0,40);for(let i=0;i<8;i++){const a=i/8*2*PI;pipeY(44,52,Math.sin(a)*10,Math.cos(a)*10,.15,M.steel)}box(M.steel,0,52,0,24,.4,24);pop();
// spheres
function sphere(x,z,r){push(x,0,z);put(new THREE.SphereGeometry(r,32,20),M.white,0,r+5);for(let i=0;i<8;i++){const a=i/8*2*PI;pipeY(0,r+5,Math.sin(a)*r*.92,Math.cos(a)*r*.92,.35,M.white)}box(M.steelD,0,(r+5)/2+3,r+1.5,2,r+11,2);pop();addC(x,z,r+.6)}
sphere(110,-115,8);sphere(132,-112,8);sphere(220,-95,8);sphere(240,-102,8);sphere(260,-96,8);
// bullets (kho định áp, background)
for(let i=0;i<11;i++)for(let j=0;j<3;j++){const x=165+i*4.4,z=-130+j*20;push(x,0,z);put(G.cyl(1.7,1.7,14,16),M.white,0,3,0,PI/2);put(new THREE.SphereGeometry(1.7,12,8),M.white,0,3,7,0,0,0,1,1,.45);put(new THREE.SphereGeometry(1.7,12,8),M.white,0,3,-7,0,0,0,1,1,.45);box(M.conc,0,.8,-4,2.6,1.6,.8);box(M.conc,0,.8,4,2.6,1.6,.8);pop()}
addB(162,-140,213,-100);

// ---------- pipe racks ----------
function rack(x1,z1,x2,z2,h=6,w=6){const along=x1==x2?'z':'x';const L=along=='x'?Math.abs(x2-x1):Math.abs(z2-z1);const n=Math.floor(L/8);
 for(let i=0;i<=n;i++){const t=i/n;const x=lerp(x1,x2,t),z=lerp(z1,z2,t);
  if(along=='x'){pipeY(0,h,x,z-w/2,.15,M.steelD);pipeY(0,h,x,z+w/2,.15,M.steelD);box(M.steelD,x,h,z,.3,.3,w);box(M.steelD,x,h-2.2,z,.25,.25,w)}
  else{pipeY(0,h,x-w/2,z,.15,M.steelD);pipeY(0,h,x+w/2,z,.15,M.steelD);box(M.steelD,x,h,z,w,.3,.3);box(M.steelD,x,h-2.2,z,w,.25,.25)}}
 const off=[-2,-.8,.6,1.8];off.forEach((o,k)=>{const r=[.5,.35,.3,.22][k];if(along=='x'){pipeX(x1,x2,h+.2+r,z1+o,r);if(k<2)pipeX(x1,x2,h-2+r,z1+o+.4,r*.8,k?M.green:M.pipe)}else{pipeZ(z1,z2,h+.2+r,x1+o,r);if(k<2)pipeZ(z1,z2,h-2+r,x1+o+.4,r*.8,k?M.green:M.pipe)}})}
rack(-2,-120,-2,-40);rack(-160,-40,-2,-40,6.5);rack(-150,40,-160,40);rack(-2,-40,100,-40,6);rack(100,-40,100,-100,6);
// LNG process area (vaporizers, pumps)
for(let i=0;i<4;i++){push(-140+i*10,0,30);box(M.steel,0,4,0,6,8,3);for(let k=0;k<5;k++)pipeY(8,10,-2+k,0,.12);pop()}
for(let i=0;i<3;i++){push(-150+i*12,0,60);put(G.cyl(1.8,1.8,7,16),M.white,0,3.5);box(M.conc,0,.2,0,5,.4,5);pop()}
addB(-144,26,-106,34);

// ---------- buildings ----------
function building(x,z,w,d,h,o={}){push(x,0,z,o.ry||0);
 const wm=o.wm||M.wall;
 put(uvs(new THREE.PlaneGeometry(w,h),w/4,h/3.5),wm,0,h/2,d/2);put(uvs(new THREE.PlaneGeometry(w,h),w/4,h/3.5),wm,0,h/2,-d/2,0,PI);
 put(uvs(new THREE.PlaneGeometry(d,h),d/4,h/3.5),wm,w/2,h/2,0,0,PI/2);put(uvs(new THREE.PlaneGeometry(d,h),d/4,h/3.5),wm,-w/2,h/2,0,0,-PI/2);
 if(o.red){const s=new THREE.Shape();s.moveTo(-d/2-.8,0);s.lineTo(d/2+.8,0);s.lineTo(0,d*.32);s.lineTo(-d/2-.8,0);const eg=new THREE.ExtrudeGeometry(s,{depth:w+1.6,bevelEnabled:false});put(eg,M.roofRed,-w/2-.8,h,0,0,PI/2);}
 else{box(o.rm||M.roofG,0,h+.2,0,w+.4,.4,d+.4);box(M.conc,0,h+.7,d/2,w+.4,.6,.2);box(M.conc,0,h+.7,-d/2,w+.4,.6,.2)}
 pop();if(!o.nocol)addB(x-w/2,z-d/2,x+w/2,z+d/2)}
building(60,120,32,14,7.5,{red:true});// nhà điều hành
building(18,122,22,12,4.5);// nhà ăn
building(78,-40,14,10,5);// MCC
building(70,-126,16,10,5);// nhà bơm chữa cháy
building(-110,128,12,8,4);// cầu cân TN LNG
building(150,140,18,10,4);building(200,130,24,12,5);
// fire station with open bays
push(100,0,22);box(M.wall,0,3.5,-6,26,7,1);box(M.wall,-13,3.5,0,1,7,12);box(M.wall,13,3.5,0,1,7,12);box(M.roofG,0,7.2,0,27,.4,13);for(const x of[-4.5,4.5])box(M.wall,x,3.5,0,1,7,12);box(M.red,0,6.4,6.1,26,1,.2);pop();
addB(87,16,113,18);addB(86,16,88,28);addB(112,16,114,28);addB(95,16,96,28);addB(104,16,105,28);
// CCR with interior
const CCR={x1:-42,x2:-18,z1:-37,z2:-23};
{const h=4.6,{x1,x2,z1,z2}=CCR;
 box(M.conc,(x1+x2)/2,.05,(z1+z2)/2,x2-x1,.1,z2-z1);
 const W=(ax,az,bx,bz)=>{const w=Math.abs(bx-ax)||.4,d=Math.abs(bz-az)||.4;box(M.wall,(ax+bx)/2,h/2,(az+bz)/2,w,h,d);addB(Math.min(ax,bx)-.2,Math.min(az,bz)-.2,Math.max(ax,bx)+.2,Math.max(az,bz)+.2)};
 W(x1,z1,x2,z1);W(x1,z1,x1,z2);W(x2,z1,x2,z2);W(x1,z2,-32,z2);W(-28,z2,x2,z2);
 box(M.glass,-36,2.2,z2+.22,6,1.4,.05);box(M.glass,-23,2.2,z2+.22,6,1.4,.05);
 // desks + screens
 const scr=new THREE.MeshStandardMaterial({color:0x05101c,emissive:0xffffff,emissiveMap:T.scr,emissiveIntensity:1.25,roughness:.3});
 for(let i=0;i<4;i++){box(M.steelD,-38+i*4.5,.75,-32,3.6,1.5,1.2);box(scr,-38+i*4.5,1.8,-32.4,2.8,.9,.1)}
 box(scr,-30,3,z1+.3,16,2.2,.1);// video wall
 box(M.red,-40.5,1,-27,1.2,2,1.6);// ESD auxiliary console
 box(M.yellow,-19.6,1.3,-30,1,1.6,1.4);// alarm panel
 addB(-40,-32.7,-23.5,-31.3);
}
const ccrRoof=new THREE.Mesh(G.box(25,.4,15),M.roofG);ccrRoof.position.set(-30,4.8,-30);ccrRoof.castShadow=true;scene.add(ccrRoof);
// TN LNG canopy
push(-110,0,100);for(const x of[-12,12])for(const z of[-6,6])pipeY(0,7,x,z,.3,M.steel);box(M.roofG,0,7.2,0,28,.4,16);for(const x of[-7,0,7])box(M.conc,x,.3,0,2,.6,12);pop();

// fence
{const posts=[];const fz1=-150,fz2=170,fx1=-260,fx2=260;
 const seg=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az);const g=uvs(new THREE.PlaneGeometry(L,2.4),L/1.5,1.5);put(g,M.fence,(ax+bx)/2,1.2,(az+bz)/2,0,-Math.atan2(bz-az,bx-ax));for(let t=0;t<=L;t+=4)posts.push([lerp(ax,bx,t/L),lerp(az,bz,t/L)])};
 seg(fx1,fz2,52,fz2);seg(68,fz2,fx2,fz2);seg(fx1,fz1,fx1,fz2);seg(fx2,fz1,fx2,-26);seg(fx2,-14,fx2,fz2);
 posts.forEach(p=>put(G.cyl(.05,.05,2.6,6),M.steel,p[0],1.3,p[1]));
 addB(fx1-1,fz1,fx1+.3,fz2);addB(fx2-.3,fz1,fx2+1,-26);addB(fx2-.3,-14,fx2+1,fz2);addB(fx1,fz2-.3,52,fz2+.5);addB(68,fz2-.3,fx2,fz2+.5)}
// trees (instanced)
const treeP=[];
for(let x=-1400;x<1400;x+=14){treeP.push([x+R()*4,186+R()*2]);treeP.push([x+R()*4,214+R()*3])}
for(let x=-250;x<250;x+=9)if(Math.abs(x-60)>14)treeP.push([x,164+R()*2]);
for(let i=0;i<120;i++)treeP.push([-1200+R()*900,240+R()*400]);for(let i=0;i<120;i++)treeP.push([300+R()*900,240+R()*400]);
for(let i=0;i<60;i++)treeP.push([270+R()*200,-140+R()*300]);
for(let i=0;i<30;i++)treeP.push([75+R()*60,20+R()*60]);
for(let i=0;i<20;i++)treeP.push([25+R()*60,108+R()*40]);
for(let i=treeP.length-1;i>=0;i--){const p=treeP[i];if((p[0]>56&&p[0]<128&&p[1]>10&&p[1]<104)||(p[0]>32&&p[0]<92&&p[1]>126&&p[1]<168))treeP.splice(i,1)}
// mangrove island + far bank
const mangrove=[];for(let i=0;i<900;i++){const t=R();const x=-700+t*1500;const half=60+Math.sin(t*9)*35+R()*20;const z=-420+(R()-.5)*2*half;mangrove.push([x,z])}
for(let i=0;i<500;i++)mangrove.push([-2000+R()*4000,-1200-R()*200]);
{const tg=new THREE.IcosahedronGeometry(1,2),trg=G.cyl(.18,.25,1,10);const n=treeP.length;
 const crowns=new THREE.InstancedMesh(tg,M.leaf,n),far=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),M.leaf,mangrove.length),trunks=new THREE.InstancedMesh(trg,M.trunk,n);const m4=new THREE.Matrix4(),c=new THREE.Color();
 treeP.forEach((p,i)=>{const s=2.2+R()*1.8;m4.compose(V(p[0],1.6+s*.4,p[1]),tq.identity(),V(1,3.4,1));trunks.setMatrixAt(i,m4);m4.compose(V(p[0],3.6+s*.8,p[1]),tq.setFromEuler(te.set(0,R()*3,0)),V(s,s*1.15,s));crowns.setMatrixAt(i,m4);crowns.setColorAt(i,c.setHSL(.25+R()*.06,.45,.22+R()*.1))});
 mangrove.forEach((p,j)=>{const s=5+R()*6;m4.compose(V(p[0],-3+s*.5,p[1]),tq.identity(),V(s,s*.6,s));far.setMatrixAt(j,m4);far.setColorAt(j,c.setHSL(.27+R()*.05,.4,.15+R()*.08))});
 crowns.castShadow=trunks.castShadow=true;crowns.receiveShadow=true;scene.add(crowns,far,trunks)}
// far bank strip & port cranes (background)
plane(M.grass,-3000,-1400,3000,-1180,-2.5,30);
for(let i=0;i<5;i++){push(380+i*34,0,-160);for(const dx of[-5,5])for(const dz of[-6,6])pipeY(0,40,dx,dz,.5,M.blue);box(M.blue,0,40,-10,12,2,60);box(M.blue,0,44,0,4,8,4);pop()}
for(let i=0;i<30;i++)box(new THREE.MeshStandardMaterial({color:new THREE.Color().setHSL(R(),.5,.4)}),370+R()*200,1.3+((R()*3)|0)*2.6,-120+R()*90,12,2.6,2.5);
plane(M.conc,340,-160,700,-40,.01,10);
// light poles
for(const p of[[10,-120],[10,-60],[10,20],[10,80],[-30,-140],[54,-129],[150,-60],[60,140],[-160,0],[-110,80]]){pipeY(0,12,p[0],p[1],.12,M.steel);box(M.steelD,p[0],12.1,p[1],1.2,.25,.6)}
flush();

// ---------- particles ----------
class PS{constructor(max,{add=false,map=T.soft}={}){this.max=max;this.n=0;const g=new THREE.BufferGeometry();
 this.p=new Float32Array(max*3);this.c=new Float32Array(max*3);this.s=new Float32Array(max);this.a=new Float32Array(max);
 this.v=new Float32Array(max*3);this.age=new Float32Array(max);this.life=new Float32Array(max);this.s0=new Float32Array(max);this.s1=new Float32Array(max);this.a0=new Float32Array(max);this.gr=new Float32Array(max);this.c0=new Float32Array(max*3);this.c1=new Float32Array(max*3);this.dr=new Float32Array(max);
 g.setAttribute('position',new THREE.BufferAttribute(this.p,3));g.setAttribute('col',new THREE.BufferAttribute(this.c,3));g.setAttribute('size',new THREE.BufferAttribute(this.s,1));g.setAttribute('alpha',new THREE.BufferAttribute(this.a,1));
 this.mat=new THREE.ShaderMaterial({uniforms:{map:{value:map},scale:{value:600}},transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,
  vertexShader:'attribute float size;attribute float alpha;attribute vec3 col;varying float vA;varying vec3 vC;uniform float scale;void main(){vA=alpha;vC=col;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=min(size*scale/-mv.z,260.);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform sampler2D map;varying float vA;varying vec3 vC;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vC,t.a*vA);\n#include <colorspace_fragment>\n}'});
 this.pts=new THREE.Points(g,this.mat);this.pts.frustumCulled=false;this.g=g;scene.add(this.pts)}
 emit(px,py,pz,vx,vy,vz,life,s0,s1,a0,c0,c1,gr=0,dr=0){if(this.n>=this.max)return;const i=this.n++;const i3=i*3;
  this.p[i3]=px;this.p[i3+1]=py;this.p[i3+2]=pz;this.v[i3]=vx;this.v[i3+1]=vy;this.v[i3+2]=vz;this.age[i]=0;this.life[i]=life;this.s0[i]=s0;this.s1[i]=s1;this.a0[i]=a0;this.gr[i]=gr;this.dr[i]=dr;
  this.c0[i3]=c0[0];this.c0[i3+1]=c0[1];this.c0[i3+2]=c0[2];this.c1[i3]=c1[0];this.c1[i3+1]=c1[1];this.c1[i3+2]=c1[2]}
 kill(i){const j=--this.n;if(i===j)return;const c3=(a,b,k)=>{a[b*k]=a[j*k];if(k===3){a[b*3+1]=a[j*3+1];a[b*3+2]=a[j*3+2]}};
  for(const A of[this.p,this.v,this.c0,this.c1])c3(A,i,3);for(const A of[this.age,this.life,this.s0,this.s1,this.a0,this.gr,this.dr])A[i]=A[j]}
 update(dt,wind){for(let i=0;i<this.n;i++){this.age[i]+=dt;if(this.age[i]>=this.life[i]){this.kill(i);i--;continue}const i3=i*3;
  this.v[i3+1]+=this.gr[i]*dt;const d=1-this.dr[i]*dt;this.v[i3]=this.v[i3]*d+(wind?wind.x*this.dr[i]*dt:0);this.v[i3+2]=this.v[i3+2]*d+(wind?wind.z*this.dr[i]*dt:0);this.v[i3+1]*=d;
  this.p[i3]+=this.v[i3]*dt;this.p[i3+1]+=this.v[i3+1]*dt;this.p[i3+2]+=this.v[i3+2]*dt;
  if(this.gr[i]<-1&&this.p[i3+1]<-2.9){this.age[i]=this.life[i];}
  const t=this.age[i]/this.life[i];this.s[i]=lerp(this.s0[i],this.s1[i],t);this.a[i]=this.a0[i]*Math.min(1,t*6)*(1-t);
  this.c[i3]=lerp(this.c0[i3],this.c1[i3],t);this.c[i3+1]=lerp(this.c0[i3+1],this.c1[i3+1],t);this.c[i3+2]=lerp(this.c0[i3+2],this.c1[i3+2],t)}
  this.g.setDrawRange(0,this.n);for(const k of['position','col','size','alpha'])this.g.attributes[k].needsUpdate=true}}
const vapor=new PS(isTouch?420:700),wat=new PS(isTouch?1500:2600,{map:T.drop}),foamPS=new PS(260);
const WIND=V(-2.6,0,.3);
function textSprite(txt,col='#0b3a78',bg='rgba(255,255,255,.93)',fs=40){const c=document.createElement('canvas');const x=c.getContext('2d');const F=`700 ${fs}px "Be Vietnam Pro",sans-serif`;x.font=F;const w=Math.ceil(x.measureText(txt).width)+36;c.width=w;c.height=fs+26;x.font=F;x.fillStyle=bg;x.beginPath();x.roundRect(0,0,w,c.height,14);x.fill();x.fillStyle=col;x.textBaseline='middle';x.fillText(txt,18,c.height/2+2);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=maxAniso;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false,fog:false}));s.userData.ar=w/c.height;return s}
const placeLabels=[];
function placeLabel(txt,x,y,z,size=3.2){const s=textSprite(txt);s.scale.set(size*s.userData.ar,size,1);s.position.set(x,y,z);s.userData.t=txt;scene.add(s);placeLabels.push(s)}
[['Phòng điều khiển (CCR)',-30,8,-30],['Nhà MCC',78,8,-40],['Nhà bơm chữa cháy',70,8,-126],['Trạm PCCC',100,10,22],['Nhà điều hành',60,12,120],['Nhà ăn',18,8,122],['Cổng chính',60,6,174],['Cổng số 7 · Điểm tập kết 1',252,6,-20],['Điểm tập kết 2',60,5,140],['Trạm nạp xe bồn',-110,10,100],['Kho LNG',-205,58,40],['TK-0701',-120,36,-62],['TK-0801',-66,36,-98],['Chỉ huy hiện trường',46,5.2,-127]].forEach(a=>placeLabel(...a));

// ---------- vehicles ----------
const HG={};const hg=(k,f)=>HG[k]||(HG[k]=f());
const WM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6});
const wheelG=r=>{const P=[[G.cyl(r*.96,r*.96,.34,28),0x24272e],[new THREE.TorusGeometry(r*.84,r*.17,10,28).rotateX(PI/2).scale(1,1.9,1),0x24272e],[G.cyl(r*.56,r*.56,.42,24),0xe3e8ed],[G.cyl(r*.3,r*.34,.47,20),0xaab3bc]],c=new THREE.Color();
  return mergeGeometries(P.map(([q,k])=>{const g=q.index?q.toNonIndexed():q;g.clearGroups();g.deleteAttribute('uv');c.set(k);const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}))};
function wheel(g,x,z,r=.55){const w=new THREE.Mesh(hg('wh'+r,()=>wheelG(r)),WM);w.rotation.z=PI/2;w.position.set(x,r,z);w.castShadow=true;g.add(w)}
function lngTruck(){const g=new THREE.Group();const add=(geo,m,x,y,z,rx=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.rotation.x=rx;o.castShadow=true;g.add(o);return o};
 const b=(w,h,d,r)=>hg(`rb${w}_${h}_${d}`,()=>new RoundedBoxGeometry(w,h,d,4,r)),cab=hg('mcab',()=>mat(0x1c62d6,{roughness:.4,metalness:.15})),wh=hg('mwh',()=>mat(0xf6f9fc,{roughness:.35,metalness:.15})),gl=hg('mgl',()=>mat(0x24405c,{roughness:.2,metalness:.2})),lit=hg('mlit',()=>mat(0xfff3c4,{roughness:.3}));
 add(b(2.44,2.5,2.4,.4),cab,0,2.15,5.5);add(b(2.5,.9,1.1,.2),gl,0,2.62,5.85);add(b(2.1,.95,.2,.09),gl,0,2.62,6.66);add(b(2.5,.36,.4,.15),wh,0,1.02,6.6);for(const s of[-1,1])add(hg('hl',()=>new THREE.SphereGeometry(.19,20,12)),lit,s*.85,1.5,6.64).scale.z=.4;
 add(b(2,.4,13,.12),M.black,0,.9,0);add(hg('tkc',()=>G.cyl(1.25,1.25,10,40)),wh,0,2.55,-1.1,PI/2);for(const s of[-1,1]){const e=add(hg('tke',()=>new THREE.SphereGeometry(1.25,40,16)),wh,0,2.55,-1.1+s*5);e.scale.z=.45}
 for(const z of[-4.6,-1.1,2.4])add(hg('tkr',()=>new THREE.TorusGeometry(1.255,.045,8,48)),cab,0,2.55,z);add(b(.7,.25,7,.1),M.steel,0,3.86,-1.1);
 for(const z of[5,-4,-5.5])for(const x of[-1.1,1.1])wheel(g,x,z,.5);return {g}}
const movers=[];
function drive(obj,path,speed,done,rev){for(let k=movers.length-1;k>=0;k--)if(movers[k].obj===obj)movers.splice(k,1);movers.push({obj,path:path.map(p=>V(p[0],0,p[1])),i:0,speed,done,rev})}
function updMovers(dt){for(let k=movers.length-1;k>=0;k--){const m=movers[k];const o=m.obj.g||m.obj;const tgt=m.path[m.i];const d=tgt.clone().sub(o.position);d.y=0;const L=d.length();
 if(L<.5){m.i++;if(m.i>=m.path.length){movers.splice(k,1);m.done&&m.done();continue}}else{const st=Math.min(L,m.speed*dt);d.normalize();o.position.addScaledVector(d,st);const ang=Math.atan2(d.x,d.z)+(o.userData.yawOff||0)+(m.rev?PI:0);let da=ang-o.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));o.rotation.y+=da*Math.min(1,dt*3)}}}
const lngTrucks=[lngTruck(),lngTruck(),lngTruck()];lngTrucks.forEach((t,i)=>{t.g.position.set(-117+i*7,0,100);t.g.rotation.y=PI;scene.add(t.g)});
// ship (membrane LNG carrier) + tugs + LPG ship
function makeShip(L,B,H,hullTex,deck,acc){const g=new THREE.Group();const s=new THREE.Shape();const b=B/2;s.moveTo(-L/2,-b);s.lineTo(L/2-B*1.3,-b);s.quadraticCurveTo(L/2,-b*.7,L/2,0);s.quadraticCurveTo(L/2,b*.7,L/2-B*1.3,b);s.lineTo(-L/2,b);s.lineTo(-L/2,-b);
 const eg=new THREE.ExtrudeGeometry(s,{depth:H,bevelEnabled:false});eg.rotateX(-PI/2);
 const uv=eg.attributes.uv,pos=eg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pos.getX(i)+L/2)/L,pos.getY(i)/H);
 const hull=new THREE.Mesh(eg,new THREE.MeshStandardMaterial({map:hullTex,roughness:.6,metalness:.2}));hull.castShadow=true;hull.receiveShadow=true;g.add(hull);
 const dk=new THREE.Mesh(G.box(L*.97,.3,B*.96),mat(deck));dk.position.set(-L*.01,H,0);g.add(dk);
 return {g,acc,hull}}
const ship=makeShip(170,30,17,T.hull,0x4f9a5a);ship.g.userData.yawOff=-PI/2;
{const g=ship.g;const add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
 add(G.box(110,3,20),M.white,0,18.5,0);// trunk deck
 for(let i=0;i<6;i++)add(G.cyl(.35,.35,110,8),mat(0x4f9a5a),0,20.3,-8+i*3.2).rotation.z=PI/2;
 for(let i=0;i<4;i++)add(G.cyl(1.2,1.2,2.5,10),M.white,-40+i*27,21,0);
 add(G.box(14,14,26),M.white,-62,24,0);add(G.box(15,1,30),M.white,-62,31.2,0);add(G.box(4,7,4),mat(0x223355),-68,34,0);
 add(G.box(26,1.6,6),M.steelD,0,17.6,11);for(let i=-1;i<=1;i++)add(G.cyl(.4,.4,6,10),M.pipe,i*8,18.5,13).rotation.x=PI/2;
 add(G.cyl(.15,.15,12,6),M.steel,78,24,0);
 // gangway
 const gw=add(G.box(1.2,.2,16),M.steel,-15,9,10);gw.rotation.x=.55;
}
ship.g.position.set(0,-3,-206);scene.add(ship.g);
const lpgShip=makeShip(110,20,12,ctex(512,64,(x,w,h)=>{x.fillStyle='#b8231d';x.fillRect(0,0,w,h);x.fillStyle='#601010';x.fillRect(0,h*.75,w,h)}),0x335533);
{const g=lpgShip.g;const a=new THREE.Mesh(G.box(10,10,16),M.white);a.position.set(45,17,0);g.add(a);for(let i=0;i<3;i++){const d=new THREE.Mesh(G.cyl(3,3,4,14),M.white);d.position.set(-25+i*18,14,0);g.add(d)}}
lpgShip.g.position.set(210,-3,-196);scene.add(lpgShip.g);
function tug(){const g=new THREE.Group();g.userData.yawOff=-PI/2;const s=makeShip(24,8,4,ctex(256,64,(x,w,h)=>{x.fillStyle='#ea5a1e';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.fillRect(0,h*.6,w,h*.07);x.fillStyle='#22262e';x.fillRect(0,h*.72,w,h)}),0x59616b);s.g.position.y=0;g.add(s.g);const a=(o,m,x,y,z,rz=0)=>{const q=new THREE.Mesh(o,m);q.position.set(x,y,z);q.rotation.z=rz;q.castShadow=true;g.add(q);return q},b=(w,h,d,r)=>new RoundedBoxGeometry(w,h,d,4,r),gl=mat(0x24405c,{roughness:.2});
 a(b(9,2.6,6,.5),M.white,1.5,5.3,0);a(b(5,2.3,4.8,.5),M.white,2.6,7.6,0);a(b(5.12,.95,4.92,.2),gl,2.6,7.8,0);a(b(5.6,.3,5.4,.14),mat(0xea5a1e),2.6,8.85,0);for(const s of[-1,1]){for(let i=0;i<3;i++)a(new THREE.CylinderGeometry(.42,.42,.12,24).rotateX(PI/2),gl,-1+i*2.3,5.5,s*3);a(G.cyl(.62,.7,2.6,24),mat(0xea5a1e),-2.6,7.4,s*1.5);a(G.cyl(.64,.64,.5,24),mat(0x22262e),-2.6,8.6,s*1.5)}
 a(G.cyl(.09,.12,4,12),M.steel,2.2,10.8,0);a(new THREE.SphereGeometry(.2,14,10),M.red,2.2,12.9,0);
 for(let i=0;i<8;i++)for(const s of[-1,1])a(new THREE.TorusGeometry(.55,.22,10,20),mat(0x22262e),-10+i*2.5,3.35,s*4.05);g.position.y=-3;scene.add(g);return {g}}
const tugs=[tug(),tug()];tugs[0].g.position.set(300,-3,-330);tugs[1].g.position.set(340,-3,-360);
// barrier tape (hidden until secured)
const tape=new THREE.Group();{const pts=[[0,-147],[20,-147],[30,-152],[36,-152]];for(const p of[[-12,-146],[-12,-150],[24,-146],[24,-150]]){const post=new THREE.Mesh(G.cyl(.06,.06,1.1,6),M.red);post.position.set(p[0],.55,p[1]);tape.add(post)}
 const t=new THREE.Mesh(new THREE.PlaneGeometry(36,.12),new THREE.MeshBasicMaterial({map:T.tape,side:THREE.DoubleSide}));T.tape.repeat.set(36,1);t.position.set(6,1,-146);tape.add(t)}
tape.visible=false;scene.add(tape);
// pool + foam meshes
const pool=new THREE.Mesh(new THREE.CircleGeometry(1,32),new THREE.MeshStandardMaterial({color:0xcfe6f5,roughness:.05,metalness:.2,transparent:true,opacity:.85}));pool.rotation.x=-PI/2;pool.position.set(-8,.06,-172.5);pool.scale.setScalar(.01);scene.add(pool);
const basinPool=new THREE.Mesh(new THREE.PlaneGeometry(BAS.w-.2,BAS.d-.2),pool.material);basinPool.rotation.x=-PI/2;basinPool.position.set(BAS.x,.05,BAS.z);basinPool.visible=false;scene.add(basinPool);
// alarm beacons
const beacons=[];for(const p of[[-36,-168],[36,-168],[10,-140],[-18,-24],[100,16],[60,113]]){const b=new THREE.Mesh(G.cyl(.25,.25,.5,10),mat(0x440000,{emissive:0xff2000,emissiveIntensity:0}));b.position.set(p[0],p[0]==60?9:5,p[1]);pipeY(0,b.position.y-.25,p[0],p[1],.06,M.steel);scene.add(b);beacons.push(b)}
flush();
export {THREE,mergeGeometries,scene,camera,renderer,sun,sunDir,water,T,M,mat,G,V,R,clamp,lerp,PI,isTouch,BAS,curtainN,arms,poseArm,ccrRoof,vapor,wat,foamPS,WIND,lngTrucks,ship,lpgShip,tugs,drive,movers,updMovers,tape,pool,basinPool,beacons,placeLabels,sock,wheel,hg,ctex,placeLabel};
