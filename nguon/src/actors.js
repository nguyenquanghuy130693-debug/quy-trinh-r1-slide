// Người, xe chữa cháy, đạo cụ hiện trường
import {THREE,mergeGeometries,scene,M,mat,G,V,PI,isTouch,wheel,hg,ctex,T} from './world.js';

const HM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72});
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_c=new THREE.Color();
// gộp nhiều khối thành một lưới, tô màu theo đỉnh để giảm số lần vẽ
export function vc(parts){
  const gs=parts.map(([geo,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1])=>{
    const g=geo.index?geo.toNonIndexed():geo.clone();g.clearGroups();
    for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);
    _m.compose(V(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)),V(sx,sy,sz));g.applyMatrix4(_m);
    _c.set(col);const n=g.attributes.position.count,a=new Float32Array(n*3);
    for(let i=0;i<n;i++){a[i*3]=_c.r;a[i*3+1]=_c.g;a[i*3+2]=_c.b}
    g.setAttribute('color',new THREE.BufferAttribute(a,3));return g});
  return mergeGeometries(gs)}
const cap=(r,l)=>hg('c'+r+'_'+l,()=>new THREE.CapsuleGeometry(r,l,3,8));
const sph=(r,a=12,b=9)=>hg('s'+r+a,()=>new THREE.SphereGeometry(r,a,b));
const LK={};
function limb(look){
  const k=JSON.stringify(look);if(LK[k])return LK[k];
  const S=look.suit,st=0xe4e8ec,B=0x161616,gl=look.glove||0x2b2b2b,sk=0xc08a64;
  const band=hg('band',()=>new THREE.CylinderGeometry(.212,.212,.045,14,1,true));
  const t=[[cap(.2,.34),S,0,.36,0,0,0,0,1.05,1,.72],[band,st,0,.5,0,0,0,0,1.06,1,.74],[band,st,0,.16,0,0,0,0,1.06,1,.74],[hg('neck',()=>G.cyl(.06,.07,.1,8)),sk,0,.72,0]];
  if(look.vest)t.push([cap(.215,.26),look.vest,0,.4,0,0,0,0,1.08,.9,.77]);
  if(look.scba)t.push([hg('scba',()=>G.cyl(.085,.085,.5,10)),0xd9dde0,0,.42,-.21]);
  if(look.hood){t.push([sph(.19),S,0,.88,0,0,0,0,.95,1.15,1],[hg('visor',()=>new THREE.SphereGeometry(.17,10,8,0,PI,PI*.28,PI*.4)),0x2a3440,0,.88,.045]);}
  else{t.push([sph(.115),sk,0,.86,.01,0,0,0,.92,1.08,1],[hg('helm',()=>new THREE.SphereGeometry(.14,14,8,0,PI*2,0,PI/2)),look.helmet,0,.88,0],[hg('brim',()=>G.cyl(.165,.172,.02,14)),look.helmet,0,.89,.015]);
    for(const s of[-1,1])t.push([hg('eye',()=>new THREE.SphereGeometry(.016,6,4)),B,s*.04,.88,.12]);}
  const up=vc([[cap(.065,.22),S,0,-.16,0]]),lo=vc([[cap(.058,.2),S,0,-.14,0],[sph(.06,8,6),gl,0,-.3,0]]);
  const th=vc([[cap(.085,.3),S,0,-.22,0]]),sh=vc([[cap(.075,.3),S,0,-.2,0],[hg('knee',()=>G.cyl(.082,.082,.04,10,true)),st,0,-.1,0],[hg('boot',()=>G.box(.13,.12,.27)),B,0,-.45,.04]]);
  return LK[k]={torso:vc(t),up,lo,th,sh}}
export function human(look){
  const P=limb(look),g=new THREE.Group(),hips=new THREE.Group();hips.position.y=.98;g.add(hips);
  const mk=(geo,par)=>{const o=new THREE.Mesh(geo,HM);o.castShadow=!isTouch;par.add(o);return o};
  const torso=new THREE.Group();hips.add(torso);mk(P.torso,torso);const arms=[],legs=[];
  for(const s of[-1,1]){const sh=new THREE.Group();sh.position.set(s*.25,.6,0);sh.rotation.z=s*.08;torso.add(sh);mk(P.up,sh);const el=new THREE.Group();el.position.y=-.32;sh.add(el);mk(P.lo,el);arms.push({sh,el})}
  for(const s of[-1,1]){const hj=new THREE.Group();hj.position.set(s*.11,0,0);hips.add(hj);mk(P.th,hj);const kn=new THREE.Group();kn.position.y=-.46;hj.add(kn);mk(P.sh,kn);legs.push({hj,kn})}
  g.visible=false;scene.add(g);
  const h={g,hips,torso,arms,legs,ph:Math.random()*6,t:Math.random()*10,pose:'idle',path:null,spd:0};all.push(h);return h}
const all=[];
export const people=all;
function anim(h,dt){const sp=h.path?h.spd:0;h.t+=dt;const run=sp>3.5;h.ph+=dt*(sp>.1?2.4+sp*1.2:0);
  const a=Math.min(1,sp/3)*(run?1:.65),s=Math.sin(h.ph),st=sp<.1;
  h.legs[0].hj.rotation.x=s*a*.85;h.legs[1].hj.rotation.x=-s*a*.85;
  h.legs[0].kn.rotation.x=Math.max(0,Math.sin(h.ph+PI*.5))*a*1.3;h.legs[1].kn.rotation.x=Math.max(0,Math.sin(h.ph+PI*1.5))*a*1.3;
  h.hips.position.y=.98+Math.abs(Math.cos(h.ph))*.05*a;h.torso.rotation.x=run?.14:.03;
  const A=h.arms,set=(i,x,e,z)=>{A[i].sh.rotation.x=x;A[i].el.rotation.x=e;A[i].sh.rotation.z=z===undefined?(i?1:-1)*.08:z};
  if(st&&h.pose==='work'){for(const i of[0,1])set(i,-1.05+Math.sin(h.t*4+i)*.12,-.55);h.torso.rotation.x=.18}
  else if(st&&h.pose==='radio'){set(1,-.55,-2.25,-.12);set(0,0,-.2)}
  else if(st&&h.pose==='nozzle'){const w=Math.sin(h.t*9)*.012;set(0,-1.0+w,-.62,.32);set(1,-.72+w,-.95,-.3);h.torso.rotation.x=.16;h.legs[0].hj.rotation.x=-.32;h.legs[0].kn.rotation.x=.2;h.legs[1].hj.rotation.x=.3;h.hips.position.y=.94}
  else if(st&&h.pose==='support'){set(0,-.75,-.75,.2);set(1,-.75,-.75,-.2);h.torso.rotation.x=.22;h.legs[0].hj.rotation.x=-.25;h.legs[1].hj.rotation.x=.28;h.hips.position.y=.94}
  else if(st&&h.pose==='point'){set(1,-1.5,-.05,.05);set(0,0,-.25)}
  else{set(0,-s*a*.8,-(run?1.2:.25));set(1,s*a*.8,-(run?1.2:.25)-(st?Math.sin(h.t*1.6)*.03:0))}}
export function at(h,x,z,look,pose='idle'){h.path=null;h.g.position.set(x,0,z);if(look)h.g.rotation.y=Math.atan2(look[0]-x,look[1]-z);h.pose=pose;h.g.visible=true;return h}
export function walk(h,path,spd=1.6,done){h.g.visible=true;h.path=path.map(p=>V(p[0],0,p[1]));h.spd=spd;h.done=done;return h}
export const hide=(...hs)=>hs.forEach(h=>{h.g.visible=false;h.path=null});
export function updPeople(dt,cam){for(const h of all){if(!h.g.visible)continue;
  if(h.path){const p=h.g.position,q=h.path[0],dx=q.x-p.x,dz=q.z-p.z,L=Math.hypot(dx,dz);
    if(L<.15){h.path.shift();if(!h.path.length){h.path=null;const d=h.done;h.done=null;d&&d()}}
    else{const st=Math.min(L,h.spd*dt);p.x+=dx/L*st;p.z+=dz/L*st;let da=Math.atan2(dx,dz)-h.g.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));h.g.rotation.y+=da*Math.min(1,dt*8)}}
  if(h.g.position.distanceToSquared(cam)<160*160)anim(h,dt)}}

const Y={suit:0xf2b705,helmet:0xffffff},FF={suit:0x3a3a34,helmet:0xc1121f,scba:true},TH={suit:0x8fa6ba,hood:true,glove:0x8fa6ba,scba:true},GD={suit:0x4b5d3a,helmet:0x2d3a24,vest:0xc8e600},CT={suit:0x3f6fa8,helmet:0xf4d03f};
export const A={
  tc:human({...Y,vest:0x1f63b8}),ch:human({...Y,vest:0xd62828}),ch2:human(Y),
  dcs:human(Y),jetty:human(Y),mcc:human(Y),tn:human(Y),bv:human(GD),bv2:human(GD),
  tf:human(Y),r1:human(TH),r2:human(TH),
  p:[0,1,2,3,4,5,6].map(()=>human(FF)),
  c:[0,1,2,3,4,5].map(()=>human(CT)),
  x:[0,1,2,3].map(()=>human({suit:0x2f3b57,helmet:0xd8dde2,scba:true})),
};
// lăng phun cầm tay
export function nozzle(h,col){const n=new THREE.Mesh(vc([[G.cyl(.055,.075,.5,10),0x20242a,0,0,.18,PI/2],[G.cyl(.085,.06,.16,12),col,0,0,.48,PI/2]]),HM);n.position.set(0,.27,.42);h.torso.add(n);n.visible=false;return n}

// ---------- xe chữa cháy ----------
const signTex=(t,bg,fg)=>ctex(512,96,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.font='800 66px "Be Vietnam Pro",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+4)});
const TM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.18});
export function fireTruck(type,label){
  const g=new THREE.Group(),rd=0xc4151b,b=(w,h,d)=>G.box(w,h,d),P=[
    [b(2.5,.45,9.2),0x1c1e22,0,.85,0],[b(2.5,2.25,2.4),rd,0,2.15,3.4],[b(2.54,.85,1.35),0x23303c,0,2.6,3.75],[b(2.3,.9,.06),0x23303c,0,2.55,4.62],[b(2.56,.16,2.42),0xffffff,0,1.75,3.4],[b(2.5,.35,.3),0xe9edf0,0,.95,4.65],
    [b(.35,.2,.08),0xfff6d0,-.9,1.4,4.62],[b(.35,.2,.08),0xfff6d0,.9,1.4,4.62]];
  if(type==='water'){P.push([b(2.5,2.45,6),rd,0,2.3,-1.2],[b(2.54,.16,6.02),0xffffff,0,1.62,-1.2],[b(2.56,1.05,1.7),0xaeb6bd,0,2.5,.7],[b(2.2,.12,5.6),0x6b7178,0,3.58,-1.2],
      [G.cyl(.28,.34,.5,12),0x7a828a,0,3.85,-.3],[G.cyl(.13,.17,1.5,10),0xc4151b,0,4.2,.25,PI/2.4],[b(.5,.1,4.2),0xc9ced3,.8,3.72,-1.6]);
    for(const x of[-.6,.6])P.push([G.cyl(.16,.16,.35,12),0xd9a400,x,1.05,-4.7,PI/2])}
  else{P.push([b(2.5,.5,6),rd,0,1.35,-1.2],[b(2.3,.12,6),0x6b7178,0,1.66,-1.2]);
    for(const z of[.45,-2.35])P.push([G.cyl(1.02,1.02,1.7,20),0xf1f4f7,0,2.75,z,0,0,0],[new THREE.SphereGeometry(1.02,18,8,0,PI*2,0,PI/2),0xf1f4f7,0,3.6,z,0,0,0,1,.45,1],[G.cyl(1.04,1.04,.22,20),0x1f63b8,0,2.75,z],[G.cyl(.16,.16,.3,10),0x7a828a,0,4.1,z]);
    for(let i=0;i<5;i++)P.push([G.cyl(.14,.14,1.5,8),0x20242a,-.8+i*.4,2.5,-3.85]);
    for(const x of[-.6,.6])P.push([G.cyl(.14,.14,.35,12),0x1f63b8,x,1.15,-4.45,PI/2])}
  const o=new THREE.Mesh(vc(P),TM);o.castShadow=true;g.add(o);
  for(const z of[3,-1.6,-3.1])for(const x of[-1.12,1.12])wheel(g,x,z);
  const st=new THREE.MeshStandardMaterial({map:signTex(label,type==='water'?'#ffffff':'#1f63b8',type==='water'?'#c4151b':'#ffffff'),roughness:.5});
  for(const s of[-1,1]){const W=type==='water',p=new THREE.Mesh(new THREE.PlaneGeometry(W?3.5:2.6,W?.66:.49),st);p.position.set(s*1.275,W?2.6:1.36,W?-2.25:-1.15);p.rotation.y=s*PI/2;g.add(p)}
  const lb=[-1,1].map((s,i)=>{const l=new THREE.Mesh(hg('lb',()=>G.box(.6,.2,.32)),mat(i?0x000844:0x440000,{emissive:i?0x2860ff:0xff1500,emissiveIntensity:0}));l.position.set(s*.55,3.4,3.3);g.add(l);return l});
  scene.add(g);return {g,lb,on:false}}
export const truckW=fireTruck('water','XE NƯỚC'),truckP=fireTruck('powder','XE BỘT');
export const ext=[fireTruck('water','HỖ TRỢ'),fireTruck('water','HỖ TRỢ')];

// ---------- vòi ----------
export function hose(pts,col,r=.085){const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)),false,'catmullrom',.35);
  const m=new THREE.Mesh(new THREE.TubeGeometry(c,140,r,6),new THREE.MeshStandardMaterial({color:col,roughness:.65}));m.castShadow=!isTouch;m.visible=false;scene.add(m);
  const n=m.geometry.index.count;return {m,k:0,to:0,set(k){this.k=k;m.visible=k>.005;m.geometry.setDrawRange(0,Math.floor(n*k/3)*3)}}}

// ---------- đạo cụ cố định ----------
{ // lều chỉ huy
  const g=new THREE.Group();g.position.set(46,0,-127);
  g.add(new THREE.Mesh(vc([[G.box(4.6,.12,3.6),0x1f63b8,0,2.7,0],[G.cyl(0,3.3,.8,4),0x2b74d0,0,3.15,0,0,PI/4],...[-2.1,2.1].flatMap(x=>[-1.6,1.6].map(z=>[G.cyl(.05,.05,2.7,6),0xdfe5ea,x,1.35,z])),[G.box(2,.08,.9),0xf3f6f9,0,.85,.2],[G.cyl(.05,.05,.85,6),0x55606b,-.8,.42,.2],[G.cyl(.05,.05,.85,6),0x55606b,.8,.42,.2],[G.box(.7,.03,.5),0xffffff,.2,.91,.2]]),TM));scene.add(g)}
{ // tủ điện MCC và cụm bơm chữa cháy
  const g=new THREE.Mesh(vc([[G.box(3.4,2,.6),0xcfd6dc,78,1,-34.4],[G.box(.9,1.7,.05),0xb8c1c9,77,1,-34.08],[G.box(.9,1.7,.05),0xb8c1c9,78,1,-34.08],[G.box(.9,1.7,.05),0xb8c1c9,79,1,-34.08],
    ...[66.5,71].flatMap(x=>[[G.box(3.2,.25,1.4),0x8d949b,x,.12,-118.2],[G.cyl(.55,.55,1.6,16),0xc4151b,x-.6,.85,-118.2,0,0,PI/2],[G.cyl(.45,.6,.7,14),0xc4151b,x+.8,.8,-118.2,0,0,PI/2],[G.cyl(.16,.16,1.6,10),0xc4151b,x+.9,1.6,-118.2]]),[G.cyl(.2,.2,8,10),0xc4151b,69.5,2.4,-118.2,0,0,PI/2]]),TM);g.castShadow=true;scene.add(g)}
export const lampE=lamp(78,1.75,-34.02),lampP=lamp(68.6,1.35,-117.5);
function lamp(x,y,z){const m=new THREE.Mesh(hg('lamp',()=>new THREE.SphereGeometry(.13,10,8)),new THREE.MeshStandardMaterial({color:0x333333,emissive:0xff2a1a,emissiveIntensity:1.4}));m.position.set(x,y,z);scene.add(m);return m}
export const setLamp=(l,c)=>l.material.emissive.set(c);
// ống nạp xe bồn
export const tnH=[-117,-110,-103].map(x=>{const h=hose([[x+3,1,99.5],[x+2.4,3.4,99],[x+1.2,2.6,97],[x+.6,1.6,95.4]],0xaeb3b8,.12);h.set(1);return h});
// cổng chính: hai cánh mở ra
export const gateL=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(60+s*8,0,170);const m=new THREE.Mesh(vc([[G.box(7.6,.1,.1),0x1f63b8,-s*3.9,2.1,0],[G.box(7.6,.1,.1),0x1f63b8,-s*3.9,.3,0],...Array.from({length:14},(_,i)=>[G.box(.06,1.8,.06),0x1f63b8,-s*(.3+i*.56),1.2,0])]),TM);g.add(m);scene.add(g);return g});
// đường ống rò: viền tuyết bám
export const frost=new THREE.Mesh(new THREE.TorusGeometry(.48,.13,10,22),M.frost);frost.position.set(-8,1,-172.8);scene.add(frost);
// bảng ESD Auxiliary console
{const p=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.15),new THREE.MeshStandardMaterial({roughness:.6,map:ctex(512,392,(x,w,h)=>{x.fillStyle='#f4f7fa';x.fillRect(0,0,w,h);x.fillStyle='#c4151b';x.fillRect(0,0,w,84);x.fillStyle='#fff';x.textAlign='center';x.font='700 42px "Be Vietnam Pro",sans-serif';x.fillText('EMERGENCY STOP',w/2,57);['Kho LNG','Kho lạnh','Kho định áp'].forEach((t,i)=>{const a=88+i*168;x.fillStyle='#f2c200';x.beginPath();x.arc(a,205,64,0,7);x.fill();x.fillStyle='#d01a1a';x.beginPath();x.arc(a,205,46,0,7);x.fill();x.fillStyle='#142238';x.font='600 27px "Be Vietnam Pro",sans-serif';x.fillText(t,a,325)})})}));p.position.set(-39.86,1.42,-27);p.rotation.y=PI/2;scene.add(p)}
// hai van xả ADV ngoài cầu cảng: mở từ phòng điều khiển, biển trạng thái đổi theo
const stTex=[['VAN ĐÓNG','#5b6b7c'],['ĐANG MỞ','#0e8a4a']].map(([t,c])=>signTex(t,c,'#ffffff'));
const plate=(w,h,x,y,z,map)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map,roughness:.6}));p.position.set(x,y,z);scene.add(p);return p};
const adv=[[29.5,-169.6,'ADV-01001'],[-4.7,-158,'ADV-00401']].map(([x,z,t])=>{plate(1.5,.3,x,1.5,z+.42,signTex(t,'#ffffff','#c4151b'));const s=plate(1.5,.3,x,1.82,z+.42,stTex[0]);
  const w=new THREE.Mesh(vc([[new THREE.TorusGeometry(.26,.035,8,20),0xf2c200,0,0,0],[G.box(.5,.03,.03),0xf2c200],[G.box(.03,.5,.03),0xf2c200]]),TM);w.position.set(x,.85,z+.5);scene.add(w);return s});
// bảng ADV trên màn hình lớn phòng điều khiển (minh họa, không phải giao diện DCS thật)
const on=[false,false],hit=[false,false],F=(w,s)=>`${w} ${s}px "Be Vietnam Pro",sans-serif`;
const hmi=x=>{const W=1024,H=560;x.fillStyle='#0b2f5c';x.fillRect(0,0,W,H);x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle='#fff';x.font=F(600,42);x.fillText('Màn hình DCS: van xả ADV cầu cảng',34,66);
  [['ADV-01001','Foam hố thu gom','HS-01001A'],['ADV-00401','Màn nước','HS-00401']].forEach(([v,n,h],i)=>{const X=34+(1-i)*486,o=on[i];x.fillStyle='#fff';x.beginPath();x.roundRect(X,100,470,426,18);x.fill();
    x.fillStyle='#0b2f5c';x.font=F(600,58);x.fillText(v,X+28,172);x.fillStyle='#43566b';x.font=F(400,38);x.fillText(n,X+28,226);
    x.fillStyle=o?'#0e8a4a':'#5b6b7c';x.beginPath();x.roundRect(X+28,254,414,96,12);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font=F(600,54);x.fillText(o?'ĐANG MỞ':'ĐÓNG',X+235,321);
    x.fillStyle=hit[i]?'#ffd23f':'#1167c2';x.beginPath();x.roundRect(X+28,384,414,112,56);x.fill();x.fillStyle=hit[i]?'#0b2f5c':'#fff';x.font=F(600,54);x.fillText(h,X+235,459);x.textAlign='left'})};
const hTex=ctex(1024,560,hmi);{const p=new THREE.Mesh(new THREE.PlaneGeometry(4.02,2.2),new THREE.MeshBasicMaterial({map:hTex,toneMapped:false}));p.position.set(-33.5,3,-36.62);scene.add(p)}
// i: 0 là ADV-01001, 1 là ADV-00401
export function setAdv(i,open,press=false){on[i]=open;hit[i]=press;adv[i].material.map=stTex[+open];hmi(hTex.image.getContext('2d'));hTex.needsUpdate=true}
