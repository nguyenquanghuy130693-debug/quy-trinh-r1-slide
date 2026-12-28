// Người, xe chữa cháy, đạo cụ hiện trường
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {THREE,mergeGeometries,scene,M,mat,G,V,PI,isTouch,wheel,hg,ctex,T} from './world.js';

const HM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62,shadowSide:THREE.DoubleSide});
// sáng nhẹ từ trong để màu tươi, mặt không bị tối khi ngược nắng
HM.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*.2;')};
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
const cap=(r,l,a=6,b=18)=>hg('c'+r+'_'+l+a+b,()=>new THREE.CapsuleGeometry(r,l,a,b));
const sph=(r,a=20,b=13)=>hg('s'+r+a,()=>new THREE.SphereGeometry(r,a,b));

// ---------- nhân vật chibi: đầu to, thân tròn, mắt long lanh ----------
const HB=.45,HR=.42,SKIN=0xffb487,HAIR=0x2a1a16,INK=0x1b1220,HS=[1.07,.97,1];
// đặt một khối lên mặt cầu của đầu: a là góc ngang, e là góc cao, lift là độ nổi
const _Y=new THREE.Euler();
const face=(a,e,geo,col,sx=1,sy=1,sz=1,roll=0,lift=0)=>{const g=geo.clone(),R=HR+lift,p=V(Math.sin(a)*Math.cos(e)*R*HS[0],Math.sin(e)*R*HS[1],Math.cos(a)*Math.cos(e)*R*HS[2]);
  g.applyMatrix4(new THREE.Matrix4().compose(p,new THREE.Quaternion().setFromEuler(_Y.set(-e,a,roll,'YXZ')),V(sx,sy,sz)));return [g,col]};
const smile=hg('smile',()=>new THREE.TorusGeometry(.05,.0115,8,18,PI*.8)),EY=-.075;
const EG=()=>{const P=[];for(const s of[-1,1])P.push(face(s*.33,-.18,sph(.062),INK,1,1.42,.4),face(s*.33,-.28,sph(.04,16,12),0x7a4a2c,1,.8,.4,0,.012),face(s*.33+.055,-.1,sph(.021,12,8),0xffffff,1,1.1,.5,0,.024),face(s*.33-.045,-.27,sph(.0105,10,8),0xffffff,1,1,.5,0,.026));
  const g=vc(P);g.translate(0,-EY,0);return g};
let eyeG,mouthS,mouthO,decoG;
const EM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.22,envMapIntensity:.5});
// viền nét vẽ: phóng nhẹ theo pháp tuyến, vẽ mặt sau
const OM=new THREE.MeshBasicMaterial({color:0x1a2547,side:THREE.BackSide});
OM.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+normal*.0115;')};
const LK={};
function limb(look){
  const k=JSON.stringify(look);if(LK[k])return LK[k];
  const S=look.suit,st=0xf4f7fa,B=0x23252b,gl=look.glove||0x34373f,dk=look.dark||0x20242e;
  const ring=(r,h)=>hg('ring'+r+'_'+h,()=>G.cyl(r,r,h,32,true));
  // thân
  const t=[[cap(.235,.13),S,0,.25,0,0,0,0,1.1,1,.88],[hg('neckc',()=>new THREE.TorusGeometry(.125,.045,8,24)),look.vest||S,0,.475,.005,PI/2,0,0,1.15,1,1]];
  if(look.vest){t.push([cap(.25,.09),look.vest,0,.3,0,0,0,0,1.1,1,.89],[ring(.2545,.042),0xe6ff3f,0,.27,0,0,0,0,1.1,1,.89]);for(const s of[-1,1])t.push([cap(.02,.11,4,8),0xe6ff3f,s*.118,.375,.19,-.2,0,0,1,1,.6])}
  else{t.push([ring(.241,.05),st,0,.17,0,0,0,0,1.1,1,.88],[ring(.241,.04),st,0,.32,0,0,0,0,1.1,1,.88],[cap(.012,.3,4,8),dk,0,.27,.205,0,0,0,1,1,.6])}
  if(!look.vest)t.push([hg('badge',()=>new THREE.CapsuleGeometry(.022,.05,4,10)),0xffffff,.115,.375,.19,-.45,.3,PI/2,1,1,.4]);
  if(look.scba)t.push([cap(.115,.24),look.tank||0xf6c945,0,.29,-.31],[ring(.119,.05),0xffffff,0,.33,-.31],[hg('valve',()=>G.cyl(.04,.05,.09,16)),0x59616b,0,.56,-.31],[cap(.045,.26,6,12),dk,0,.26,-.21,0,0,0,3.4,1,.6],
    ...[-1,1].map(s=>[cap(.024,.24,4,8),dk,s*.145,.34,.185,-.2,0,0,1,1,.5]));
  // đầu
  const h=[],hd=sph(HR,32,22);
  if(look.hood){ // mũ trùm cách nhiệt, kính lớn
    h.push([sph(.485,34,24),S,0,.015,-.06,0,0,0,1.05,1,1],[hd,SKIN,0,0,.1,0,0,0,.96,.92,.92]);
    h.push([hg('vring',()=>new THREE.TorusGeometry(.355,.046,10,40)),0xf4f8fc,0,0,.29,0,0,0,1.03,.95,.9]);
    for(const [a,z] of[[-.42,.5],[-.08,.56],[.28,.52]]){const q=face(a,z,sph(.1,16,10),HAIR,1.1,.7,.35,a*-.4);q[0].translate(0,0,.055);h.push(q)}
    h.push([hg('fil',()=>G.cyl(.07,.085,.1,20)),0x59616b,0,-.385,.3,PI/2.6]);
  }else{
    h.push([hd,SKIN,0,0,0,0,0,0,...HS]);
    for(const s of[-1,1])h.push([sph(.078,16,12),SKIN,s*.445,-.07,-.01,0,0,0,.55,1,.85],[sph(.045,12,8),0xf29a80,s*.468,-.07,.012,0,0,0,.4,1,.8]);
    h.push([hg('hairb',()=>new THREE.SphereGeometry(HR+.022,36,22,PI*.94,PI*1.12,0,PI*.7)),HAIR,0,0,0,0,0,0,...HS]);
    for(const [a,z,w] of[[-.72,.24,1.1],[-.36,.33,1.15],[.02,.36,1.15],[.4,.32,1.15],[.74,.24,1.1]])h.push(face(a,z,sph(.115,16,10),HAIR,w,.8,.34,a*-.45));
    for(const s of[-1,1])h.push(face(s*1.08,-.02,sph(.08,16,12),HAIR,.7,1.5,.4));
    // mũ bảo hộ
    const H=look.helmet,tl=-.17;
    h.push([hg('dome',()=>new THREE.SphereGeometry(.478,36,15,0,PI*2,0,PI*.5)),H,0,.125,-.02,tl,0,0,1.05,.92,1.03],[hg('rim',()=>new THREE.TorusGeometry(.49,.028,8,40)),H,0,.13,-.02,PI/2+tl,0,0,1.05,1.03,1],
      [hg('peak',()=>new THREE.SphereGeometry(.2,24,9,0,PI*2,0,PI*.5)),H,0,.165,.43,tl+.3,0,0,1.55,.3,1],[hg('ridge',()=>new THREE.TorusGeometry(.445,.036,8,28,PI)),H,0,.125,-.02,tl,PI/2,0,1.03,.965,1.05]);
    if(look.fire)h.push([hg('crest',()=>new THREE.TorusGeometry(.452,.05,8,28,PI)),0xffd23f,0,.125,-.02,tl,PI/2,0,1.03,.965,.7],[hg('shield',()=>new THREE.SphereGeometry(.1,20,14)),0xffd23f,0,.375,.375,-.7,0,0,.85,1.1,.3],[hg('flap',()=>new THREE.SphereGeometry(.485,30,8,PI*1.02,PI*.96,PI*.44,PI*.24)),0x8f0f18,0,.06,-.02,0,0,0,1.06,1,1.04]);
    else h.push([sph(.066,20,12),H===0xffffff?0x0b5cc0:0xffffff,0,.4,.35,-.72,0,0,1,1.05,.25]);
    // tai nghe bộ đàm
    if(look.comm)h.push([hg('cup',()=>G.cyl(.09,.09,.06,24)),dk,-.475,-.06,0,0,0,PI/2],[cap(.012,.2,4,8),dk,-.4,-.2,.22,1.15,0,.35],[sph(.028,12,10),dk,-.315,-.255,.345]);
  }
  const armU=vc([[cap(.078,.12),S,0,-.1,0]]),armL=vc([[cap(.074,.08),S,0,-.075,0],[ring(.077,.035),st,0,-.075,0],[ring(.082,.04),gl,0,-.135,0],[sph(.088,20,14),gl,0,-.205,.005,0,0,0,1,1.05,1.05],[sph(.036,12,10),gl,0,-.19,.085]]);
  const th=vc([[cap(.108,.07),S,0,-.085,0]]),sh=vc([[cap(.102,.05),S,0,-.05,0],[ring(.1045,.035),st,0,-.05,0],[ring(.112,.05),B,0,-.125,0],[sph(.125,22,14),B,0,-.185,.04,0,0,0,.95,.72,1.4],[hg('sole',()=>G.cyl(.118,.118,.035,24)),look.fire?0xffd23f:0x4a4f5a,0,-.255,.04,0,0,0,.98,1,1.42]]);
  return LK[k]={torso:vc(t),head:vc(h),up:armU,lo:armL,th,sh}}
const radioG=()=>hg('radio',()=>vc([[new THREE.CapsuleGeometry(.045,.09,6,14),0x20242e,0,0,0,0,0,0,1,1,.65],[G.cyl(.011,.014,.17,10),0x20242e,.022,.16,0],[new THREE.SphereGeometry(.017,10,8),0xff4a3a,-.02,.1,.005],[G.box(.05,.035,.01),0x58d68d,0,.03,.03]]));
const blobM=new THREE.MeshBasicMaterial({map:T.soft,color:0x0a1530,transparent:true,opacity:.42,depthWrite:false,toneMapped:false});
export function human(look){
  const P=limb(look),g=new THREE.Group(),hips=new THREE.Group();hips.position.y=HB;g.add(hips);const ol=[];
  const mk=(geo,par,m=HM,line=true)=>{const o=new THREE.Mesh(geo,m);o.castShadow=line;par.add(o);if(line){const l=new THREE.Mesh(geo,OM);o.add(l);ol.push(l)}return o};
  const torso=new THREE.Group();hips.add(torso);mk(P.torso,torso);const arms=[],legs=[];
  const head=new THREE.Group();head.position.y=.875;torso.add(head);mk(P.head,head);
  if(!eyeG){eyeG=EG();decoG=vc([-1,1].flatMap(s=>[face(s*.62,-.37,sph(.06,18,10),0xff7f74,1.2,.72,.16),face(s*.35,.075,cap(.0125,.055,4,8),HAIR,1,1,.6,PI/2+s*.16,.003)]));mouthS=vc([face(0,-.41,smile,0x8a2f2a,1,1,1,PI*1.1)]);mouthO=vc([face(0,0,sph(.052,18,12),0x7d1f24,1.05,1.1,.35),face(0,-.05,sph(.034,14,10),0xff8a86,1.05,.7,.4,0,.012)])}
  const dc=mk(decoG,head,HM,false),eyes=mk(eyeG,head,EM,false),ms=mk(mouthS,head,HM,false),mo=mk(mouthO,head,HM,false);eyes.position.y=EY;mo.position.set(0,-.178,-.034);mo.rotation.x=.1;mo.visible=false;
  if(look.hood){for(const o of[eyes,ms,dc])o.position.z=.062;mo.position.z=.028}
  for(const s of[-1,1]){const sh=new THREE.Group();sh.position.set(s*.262,.4,0);torso.add(sh);mk(P.up,sh);const el=new THREE.Group();el.position.y=-.185;sh.add(el);mk(P.lo,el);arms.push({sh,el})}
  for(const s of[-1,1]){const hj=new THREE.Group();hj.position.set(s*.118,.02,0);hips.add(hj);mk(P.th,hj);const kn=new THREE.Group();kn.position.y=-.2;hj.add(kn);mk(P.sh,kn);legs.push({hj,kn})}
  const radio=mk(radioG(),arms[1].el);radio.position.set(0,-.27,-.075);radio.rotation.x=PI*.95;
  const blob=new THREE.Mesh(hg('blob',()=>new THREE.PlaneGeometry(1.25,1.25)),blobM);blob.rotation.x=-PI/2;blob.position.y=.045;blob.renderOrder=1;g.add(blob);
  g.visible=false;scene.add(g);
  const h={g,hips,torso,head,arms,legs,eyes,ms,mo,radio,ol,ph:Math.random()*6,t:Math.random()*10,bk:1+Math.random()*3,yaw:0,hy:0,talk:0,pose:'idle',path:null,spd:0};all.push(h);return h}
const all=[];
export const people=all;
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),lim=(v,m)=>Math.max(-m,Math.min(m,v));
// ai đang nói trên bộ đàm thì mấp máy miệng
let speaker=null;export const speak=h=>{speaker=h||null};
function anim(h,dt,cam,d2){const sp=h.path?h.spd:0;h.t+=dt;const run=sp>3.5;h.ph+=dt*(sp>.1?4+sp*2.1:0);
  const a=Math.min(1,.35+sp/3)*(sp>.1?1:0),s=Math.sin(h.ph),st=sp<.1,L=h.legs,br=Math.sin(h.t*2.2);
  L[0].hj.rotation.x=s*a*.8;L[1].hj.rotation.x=-s*a*.8;L[0].kn.rotation.x=Math.max(0,Math.sin(h.ph+PI*.5))*a*1.1;L[1].kn.rotation.x=Math.max(0,Math.sin(h.ph+PI*1.5))*a*1.1;
  h.hips.position.y=HB+Math.abs(Math.cos(h.ph))*.075*a;h.torso.rotation.set(run?.16:.02,0,s*.09*a);h.torso.scale.set(1-br*.006,1+br*.012*(st?1:0),1-br*.006);
  const A=h.arms,set=(i,x,e,z)=>{A[i].sh.rotation.x=x;A[i].el.rotation.x=e;A[i].sh.rotation.z=z===undefined?(i?1:-1)*.3:z},rad=st&&h.pose==='radio';h.radio.visible=rad;
  if(st&&h.pose==='work'){for(const i of[0,1])set(i,-1.25+Math.sin(h.t*7+i*2.4)*.16,-.35,(i?-1:1)*.12);h.torso.rotation.x=.12}
  else if(rad){set(1,-1.32+br*.02,-1.5,.42);set(0,.05,-.25,-.32)}
  else if(st&&h.pose==='nozzle'){const w=Math.sin(h.t*26)*.012;set(0,-1.2+w,-.2,.52);set(1,-1.05+w,-.35,-.5);h.torso.rotation.x=.16+w;L[0].hj.rotation.x=-.42;L[0].kn.rotation.x=.25;L[1].hj.rotation.x=.4;h.hips.position.y=HB-.03}
  else if(st&&h.pose==='support'){const w=Math.sin(h.t*20)*.01;set(0,-1.25+w,-.2,.1);set(1,-1.25+w,-.2,-.1);h.torso.rotation.x=.2;L[0].hj.rotation.x=-.35;L[1].hj.rotation.x=.38;h.hips.position.y=HB-.03}
  else if(st&&h.pose==='sit'){set(0,-.7,-.7,.12);set(1,-1.5,-1.5,.3);h.torso.rotation.x=.16;for(const i of[0,1]){L[i].hj.rotation.x=-1.45;L[i].kn.rotation.x=.5}h.hips.position.y=.24}
  else if(h.lie){set(0,.05,-.2,.14);set(1,.05,-.2,-.14)}
  else if(st&&h.pose==='point'){set(1,-1.55+br*.03,-.03,.08);set(0,.1,-1.1,-.75)}
  else{set(0,-s*a*.95,-(run?1.2:.3));set(1,s*a*.95,-(run?1.2:.3))}
  // quay về phía người xem: thân quay khi đứng nói bộ đàm hoặc chờ, còn lại chỉ ngoái đầu
  const c=Math.atan2(cam.x-h.g.position.x,cam.z-h.g.position.z);
  if(st){const rel=wrap(c-h.yaw),mx=h.pose==='radio'?3:h.pose==='idle'?1.5:0,tgt=h.yaw+lim(Math.sign(rel)*Math.max(0,Math.abs(rel)-.4),mx);h.g.rotation.y+=wrap(tgt-h.g.rotation.y)*Math.min(1,dt*5)}
  const rl=wrap(c-h.g.rotation.y),want=Math.abs(rl)<2.5?lim(rl*.92,1.05):0;h.hy+=(want-h.hy)*Math.min(1,dt*5);
  const tk=h===speaker?1:0;h.talk+=(tk-h.talk)*Math.min(1,dt*10);const o=tk?Math.abs(Math.sin(h.t*11)*Math.sin(h.t*4.7+.6)):0;
  h.head.rotation.set((st?0:.04)+Math.sin(h.t*9)*.035*h.talk+(h.pose==='work'&&st?.1:0)-(d2<900?.06:0),h.hy,Math.sin(h.t*1.3)*.035+s*a*.05);
  h.mo.visible=h.talk>.3;h.ms.visible=!h.mo.visible;h.mo.scale.set(1,.35+o*.85,1);
  h.bk-=dt;if(h.bk<0)h.bk=2+Math.random()*3.5;h.eyes.scale.y=h.bk<.13?.12:1;
  if(h.lie){h.g.rotation.set(-PI/2,0,0);h.g.position.set(0,.86,.7);h.head.rotation.set(0,0,0);h.eyes.scale.y=.12;d2=1}
  const near=d2<55*55;if(h.near!==near){h.near=near;h.ol.forEach(m=>m.visible=near)}}
export function at(h,x,z,look,pose='idle'){h.path=h.follow=null;h.g.position.set(x,0,z);if(look){h.yaw=Math.atan2(look[0]-x,look[1]-z);h.g.rotation.y=h.yaw}h.pose=pose;h.g.visible=true;return h}
export function walk(h,path,spd=1.6,done){h.g.visible=true;h.path=path.map(p=>V(p[0],0,p[1]));h.spd=spd;h.done=done;return h}
export const hide=(...hs)=>hs.forEach(h=>{h.g.visible=false;h.path=null});
export function updPeople(dt,cam){for(const h of all){if(!h.g.visible){h.follow=null;continue}
  if(h.follow){const [c,o]=h.follow,a=c.rotation.y;h.path=null;h.g.position.set(c.position.x+Math.sin(a)*o,0,c.position.z+Math.cos(a)*o);h.g.rotation.y=h.yaw=a;h.pose='support'}
  if(h.path){const p=h.g.position,q=h.path[0],dx=q.x-p.x,dz=q.z-p.z,L=Math.hypot(dx,dz);
    if(L<.15){h.path.shift();if(!h.path.length){h.path=null;const d=h.done;h.done=null;d&&d()}}
    else{const st=Math.min(L,h.spd*dt);p.x+=dx/L*st;p.z+=dz/L*st;let da=Math.atan2(dx,dz)-h.g.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));h.g.rotation.y+=da*Math.min(1,dt*8);h.yaw=h.g.rotation.y}}
  let c=cam,d2=1e9;if(Array.isArray(cam)){for(const x of cam){const d=h.g.position.distanceToSquared(x);if(d<d2){d2=d;c=x}}}else d2=h.g.position.distanceToSquared(cam);if(d2<160*160)anim(h,dt,c,d2)}}

const Y={suit:0xffc400,helmet:0xffffff,comm:1},FF={suit:0x2c3350,helmet:0xe0202b,scba:true,fire:1,glove:0xffd23f},TH={suit:0x9fc4e4,hood:true,glove:0x7fa9cf,scba:true},GD={suit:0x3f6a3c,helmet:0xffffff,vest:0xff7a1a,comm:1},CT={suit:0x2f7fe0,helmet:0xffd23f};
export const A={
  tc:human({...Y,vest:0x1167d8}),ch:human({...Y,vest:0xe5262f,helmet:0xffffff}),ch2:human(Y),
  dcs:human(Y),jetty:human(Y),mcc:human(Y),tn:human(Y),bv:human(GD),bv2:human(GD),
  tf:human(Y),r1:human(TH),r2:human(TH),
  p:[0,1,2,3,4,5,6].map(()=>human(FF)),
  c:[0,1,2,3,4,5].map(()=>human(CT)),
  x:[0,1,2,3].map(()=>human({suit:0x24407e,helmet:0xf4f7fa,scba:true,fire:1})),
};
// lăng phun cầm tay
export function nozzle(h,col){const n=new THREE.Mesh(vc([[G.cyl(.055,.075,.5,10),0x20242a,0,0,.18,PI/2],[G.cyl(.085,.06,.16,12),col,0,0,.48,PI/2]]),HM);n.position.set(0,.3,.27);n.scale.setScalar(1.12);h.torso.add(n);n.visible=false;return n}

// ---------- xe chữa cháy ----------
const signTex=(t,bg,fg)=>ctex(1024,192,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.font='800 132px "Be Vietnam Pro",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+8)});
const TM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.18});
export function fireTruck(type,label){
  const g=new THREE.Group(),rd=0xdc1f26,ch=0xdfe6ec,gls=0x24405c,b=(w,h,d,r=.12)=>new RoundedBoxGeometry(w,h,d,3,Math.min(r,w*.49,h*.49,d*.49)),P=[
    [b(2.44,.5,9.1),0x23262d,0,.86,0],[b(2.56,2.55,2.5,.42),rd,0,2.2,3.4],[b(2.6,.95,1.15,.2),gls,0,2.66,3.72],[b(2.2,1.02,.2,.09),gls,0,2.66,4.6],[b(2.62,.17,2.3,.06),0xffffff,0,1.72,3.42],[b(2.66,.42,.42,.16),ch,0,.98,4.62],
    [b(1.3,.3,.12,.05),0x23262d,0,1.42,4.63],[b(.62,.1,.03,.01),0xffffff,-.55,2.95,4.7,0,0,.5],[b(1.5,.14,.7,.06),0xffffff,0,3.5,3.3]];
  for(const x of[-.92,.92])P.push([G.cyl(.25,.25,.12,28),ch,x,1.45,4.6,PI/2],[new THREE.SphereGeometry(.2,24,12),0xfff3c4,x,1.45,4.65,0,0,0,1,1,.4],[b(.1,.5,.28,.05),0x23262d,x*1.52,2.75,4.35],[b(.12,.12,.12,.04),0xff9a1f,x*1.2,1.12,4.72]);
  for(const x of[-1.27,1.27])for(const z of[3,-1.6,-3.1])P.push([new THREE.TorusGeometry(.66,.09,10,24,PI),0x23262d,x,.62,z,0,PI/2]);
  if(type==='water'){P.push([b(2.56,2.55,6,.3),rd,0,2.36,-1.25],[b(2.62,.17,5.8,.06),0xffffff,0,1.58,-1.25],[b(2.6,1.15,1.6,.1),0xc3ccd4,0,2.55,.72],[b(2.1,.14,5.3,.06),0x7b838c,0,3.66,-1.25],
      [G.cyl(.3,.38,.5,24),0x8b949d,0,3.9,-.3],[G.cyl(.14,.19,1.5,20),0xdc1f26,0,4.25,.25,PI/2.4],[G.cyl(.2,.2,.18,20),0xffd23f,0,4.48,.92,PI/2.4]);
    for(let i=0;i<5;i++)P.push([b(2.63,.035,1.45,.015),0x8b949d,0,2.15+i*.2,.72]);
    for(const x of[-.35,.35])P.push([b(.09,.09,4.4,.04),ch,.75+x,3.84,-1.5]);for(let i=0;i<9;i++)P.push([G.cyl(.03,.03,.7,8),ch,.75,3.84,-3.5+i*.5,0,0,PI/2]);
    for(const x of[-.6,.6])P.push([G.cyl(.17,.17,.4,24),0xffc21f,x,1.05,-4.7,PI/2],[G.cyl(.21,.21,.08,24),0xffc21f,x,1.05,-4.86,PI/2])}
  else{P.push([b(2.56,.55,6,.16),rd,0,1.36,-1.25],[b(2.3,.12,5.8,.05),0x7b838c,0,1.68,-1.25]);
    for(const z of[.45,-2.35])P.push([G.cyl(1.02,1.02,1.7,40),0xf6f9fc,0,2.75,z],[new THREE.SphereGeometry(1.02,40,12,0,PI*2,0,PI/2),0xf6f9fc,0,3.6,z,0,0,0,1,.45,1],[G.cyl(1.04,1.04,.26,40,true),0x1167d8,0,2.75,z],[G.cyl(1.035,1.035,.06,40,true),0x1167d8,0,3.1,z],[G.cyl(.17,.17,.3,20),0x8b949d,0,4.1,z],[new THREE.TorusGeometry(.2,.035,8,24),0xffd23f,0,4.27,z,PI/2]);
    for(let i=0;i<5;i++)P.push([new THREE.CapsuleGeometry(.14,1.25,6,16),0x35506e,-.8+i*.4,2.5,-3.85]);
    for(const x of[-.6,.6])P.push([G.cyl(.15,.15,.4,24),0x1167d8,x,1.15,-4.5,PI/2])}
  const o=new THREE.Mesh(vc(P),TM);o.castShadow=true;g.add(o);
  for(const z of[3,-1.6,-3.1])for(const x of[-1.12,1.12])wheel(g,x,z);
  const st=new THREE.MeshStandardMaterial({map:signTex(label,type==='water'?'#ffffff':'#1f63b8',type==='water'?'#c4151b':'#ffffff'),roughness:.5});
  for(const s of[-1,1]){const W=type==='water',p=new THREE.Mesh(new THREE.PlaneGeometry(W?3.5:2.6,W?.66:.49),st);p.position.set(s*1.3,W?2.6:1.4,W?-2.25:.75);p.rotation.y=s*PI/2;g.add(p)}
  const lb=[-1,1].map((s,i)=>{const l=new THREE.Mesh(hg('lb',()=>new RoundedBoxGeometry(.6,.24,.34,3,.1)),mat(i?0x000844:0x440000,{emissive:i?0x2860ff:0xff1500,emissiveIntensity:0}));l.position.set(s*.42,3.66,3.3);g.add(l);return l});
  scene.add(g);return {g,lb,on:false}}
export const truckW=fireTruck('water','XE NƯỚC'),truckP=fireTruck('powder','XE BỘT');
export const ext=[fireTruck('water','HỖ TRỢ'),fireTruck('water','HỖ TRỢ')];

// ---------- vòi ----------
export function hose(pts,col,r=.085){const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)),false,'catmullrom',.35);
  const m=new THREE.Mesh(new THREE.TubeGeometry(c,isTouch?160:220,r,isTouch?8:10),new THREE.MeshStandardMaterial({color:col,roughness:.65}));m.castShadow=!isTouch;m.visible=false;scene.add(m);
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
