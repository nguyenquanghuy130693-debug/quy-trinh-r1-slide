// Đạo diễn hiện trường: góc máy, vị trí người, hành động 3D theo từng lệnh
import {THREE,scene,camera,renderer,sun,sunDir,water,T,V,clamp,lerp,PI,isTouch,BAS,arms,poseArm,ccrRoof,placeLabels,vapor,wat,foamPS,lngTrucks,ship,tugs,drive,movers,updMovers,tape,beacons,sock} from './world.js';
import {A,at,walk,hide,people,speak,updPeople,truckW,truckP,ext,lampE,lampP,setLamp,tnH,gateL,frost,setAdv} from './actors.js';
import {K,resetFx,updFx,hoses,FOG,POW,foamOn} from './fx.js';
import * as OD from './od.js';
import {S} from './cases.js';
import * as snd from './snd.js';

const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// t: điểm nhìn, d: hướng từ điểm nhìn tới máy quay, r: bán kính vùng cần thấy (m), in: trong phòng điều khiển
export const SHOTS={
  overview:{t:[2,3,-172],d:[.7,.5,1],r:44},patrol:{t:[-5.4,1.3,-169.8],d:[.12,.32,1],r:3.9},
  ccr:{t:[-34,1.3,-30],d:[.35,.85,1],r:5.6,in:1},console:{t:[-33.7,1.2,-31.1],d:[.95,.62,.55],r:2.7,in:1},fg:{t:[-29.1,1.2,-31.1],d:[.9,.62,.55],r:2.7,in:1},dptc:{t:[-37.6,1.2,-30.9],d:[-.4,.6,1],r:2.9,in:1},esd:{t:[-39.4,1.2,-27],d:[1,.75,.55],r:2.7,in:1},
  ign:{t:[28,1.1,-140],d:[-.45,.42,1],r:4},basin:{t:[22,1,-174],d:[.3,.55,1],r:6.4},gate:{t:[58.6,1.3,167.6],d:[-.3,.34,-1],r:6.4},muster:{t:[53,1.1,138],d:[-.35,.4,1],r:6},g7:{t:[245.6,1.1,-19],d:[-1,.38,.5],r:5.2},
  leak:{t:[-7.4,1.3,-172.4],d:[.22,.42,1],r:5},tugs:{t:[128,2,-226],d:[-.35,.35,1],r:27},contract:{t:[36,1.1,-138.4],d:[.55,.34,1],r:6.2},mcc:{t:[78,1.3,-33.6],d:[.4,.35,1],r:3},pump:{t:[69,1.1,-117.6],d:[.35,.42,1],r:4.4},
  hut:{t:[-23.4,1.2,-169.4],d:[.7,.3,1],r:3.2},ship:{t:[2,8,-184],d:[.8,.42,1],r:20},tn:{t:[-108.6,1.8,96],d:[.5,.24,-1],r:7.4},tnExit:{t:[-106,2,94],d:[.6,.3,-1],r:10},tnout:{t:[-80,1.4,93],d:[.55,.5,-1],r:14},cp:{t:[45.4,1.3,-126],d:[-.3,.3,1],r:3.8},
  recon:{t:[-5.4,1.2,-171.4],d:[.12,.4,1],r:4.2},station:{t:[100,2,30],d:[-.25,.34,1],r:9.5},trucks:{f:()=>truckW.g.position,d:[.75,.5,.7],r:13},hmi:{t:[-33.5,3,-36.6],d:[.02,.04,1],r:2.12,in:1,fix:1},
  both:{t:[14.5,3,-177.5],d:[.55,.42,1],r:15},curtain:{t:[2,4.6,-180],d:[.7,.27,1],r:21},truckW:{t:[16,1.6,-141.6],d:[-.3,.42,1],r:9},langA:{t:[-2,1.6,-171.8],d:[-.62,.55,1],r:7},truckP:{t:[31,1.6,-141.8],d:[-.3,.42,1],r:9},fire:{t:[13,1,-159],d:[.16,.95,1],r:25},
  gatein:{t:[60,1.6,160],d:[-.5,.42,-1],r:12},arms:{t:[0,9,-178],d:[.85,.2,1],r:14},secure:{t:[11,1,-146.5],d:[1,.55,-.25],r:7.5},stageW:{t:[51,1.5,-138.5],d:[-1,.34,.22],r:5},stageP:{t:[67,1.5,-138.5],d:[-1,.34,.22],r:5},...OD.SHOTS};

// ---------- camera ----------
const C={shot:SHOTS.overview,t:V(2,3,-172),d:V(.7,.5,1).normalize(),r:44,dist:90,from:null,k:1,T:1,yaw:0,pit:0,zoom:1,vis:null,cx:0,cy:0};
export const view={x:0,y:0,w:innerWidth,h:innerHeight};
export function shot(n,cut){const s=SHOTS[n];if(!s)return;const nt=s.f?s.f().clone():V(...s.t);const far=nt.distanceTo(C.t);C.from={t:C.t.clone(),d:C.d.clone(),r:C.r};C.shot=s;C.yaw=C.pit=0;C.zoom=1;C.k=cut||still||TEST?1:0;C.T=clamp(far/85,1,1.9);C.arc=far>45?Math.min(45,far*.2):0;C.name=n}
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const td=V(),tt=V(),up=V(0,1,0);
function updCam(dt,t){
  const s=C.shot,W=innerWidth,H=innerHeight;C.k=Math.min(1,C.k+dt/C.T);const e=ease(C.k);
  tt.copy(s.f?s.f():td.set(...s.t));td.set(...s.d).normalize();
  if(C.from&&C.k<1){C.t.lerpVectors(C.from.t,tt,e);C.d.lerpVectors(C.from.d,td,e).normalize();C.r=lerp(C.from.r,s.r,e)}else{C.t.copy(tt);C.d.copy(td);C.r=s.r}
  const arc=C.k<1?Math.sin(e*PI)*C.arc:0;
  // khung nhìn thật (trừ phần bị bảng bộ đàm che)
  const f=clamp(dt*6,0,1);C.cx+=((view.x+view.w/2)-C.cx)*f;C.cy+=((view.y+view.h/2)-C.cy)*f;
  const tf=Math.tan(camera.fov*PI/360),ha=tf*view.h/H,wa=tf*view.w/H;let D=C.r/Math.max(.13,Math.min(ha,wa))*C.zoom;D=Math.max(3.2,D);C.dist+=(D-C.dist)*(C.k<1?1:f);if(TEST)C.dist=D;
  const sway=still||s.fix?0:Math.sin(t*.16)*.05;const sp=new THREE.Spherical().setFromVector3(C.d);sp.theta+=C.yaw+sway;sp.phi=clamp(sp.phi-C.pit,.25,1.5);sp.radius=C.dist;
  camera.position.setFromSpherical(sp).add(C.t);camera.position.y=Math.max(1.1,camera.position.y)+arc;camera.up.copy(up);camera.lookAt(C.t);
  if(TEST){C.cx=view.x+view.w/2;C.cy=view.y+view.h/2}
  camera.setViewOffset(W,H,W/2-C.cx,H/2-C.cy,W,H);
  ccrRoof.visible=!s.in;
  sun.target.position.copy(C.t);sun.position.copy(C.t).addScaledVector(sunDir,200);
  const m=C.r>30?70:C.r>14?46:26,sc=sun.shadow.camera;if(sc.right!==m){sc.left=sc.bottom=-m;sc.right=sc.top=m;sc.updateProjectionMatrix()}}
{ // xoay, phóng to bằng tay
  const cv=renderer.domElement,P=new Map();let pd=0;
  cv.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);pd=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;
    if(P.size===1){C.yaw-=dx*.006;C.pit=clamp(C.pit+dy*.004,-.7,.9)}else{const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)C.zoom=clamp(C.zoom*pd/d,.45,2.2);pd=d}});
  const up=e=>{P.delete(e.pointerId);pd=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();C.zoom=clamp(C.zoom*Math.exp(e.deltaY*.001),.45,2.2)},{passive:false})}

// ---------- nhãn trên hiện trường ----------
const TAGS=[['foam','Foam tại hố thu gom',[22,2.6,-174.5]],['curtain','Màn nước ADV-00401',[16,9.5,-181.5]],['water','Xe nước',()=>V(truckW.g.position.x,4.9,truckW.g.position.z)],['lang','Lăng A phun phân tán',[1.6,5,-172.4]],['powder','Xe bột, trực sẵn',()=>V(truckP.g.position.x,5.1,truckP.g.position.z)],['leak','Điểm rò rỉ',[-8,2.9,-172.6]],['tug','Tàu lai trực hỗ trợ',()=>V(tugs[0].g.position.x,8,tugs[0].g.position.z)],['arm','Cần nhập vẫn nối',[0,12,-181]],['wind','Gió: Đông → Tây',()=>V(sock.position.x-1,9.2,sock.position.z)],...OD.TAGS];
const INFO=new Set(['leak','wind','tug','arm',...OD.INFO]);
const box=document.getElementById('tags'),tags={};let nTag=0;
for(const [k,txt,p] of TAGS){const e=document.createElement('div');e.className='tag '+k;const b=document.createElement('b'),s=document.createElement('span');s.textContent=txt;e.append(b,s);e.hidden=true;box.append(e);tags[k]={e,b,s,txt,p:typeof p==='function'?p:()=>V(...p),on:false}}
export function tag(k,on=true,txt){const g=tags[k];if(on&&!g.on&&!INFO.has(k))g.b.textContent=++nTag;g.on=on;g.s.textContent=txt||g.txt;g.e.classList.toggle('ok',!!txt);g.e.hidden=false;g.w=g.e.offsetWidth;g.e.hidden=true}
const pv=V();
function updTags(){if(cells.length){for(const k in tags)tags[k].e.hidden=true;return}for(const s of placeLabels){const d=s.position.distanceTo(camera.position);s.visible=!s.userData.off&&d>36&&d<330;const z=clamp(d*.034,1.4,7);s.scale.set(z*s.userData.ar,z,1)}const W=innerWidth,H=innerHeight,used=[];for(const k in tags){const g=tags[k];let show=g.on&&!C.shot.in;if(show){pv.copy(g.p());const d=pv.distanceTo(camera.position);pv.project(camera);const x=(pv.x+1)/2*W,y=(1-pv.y)/2*H;show=pv.z<1&&d<(INFO.has(k)?170:C.shot.r<(S.k==='od'?18:30)?150:0)&&x>view.x+20&&x<view.x+view.w-20&&y>view.y+22&&y<view.y+view.h-6;
    if(show){let yy=y;for(let n=0;n<5;n++){const o=used.find(u=>Math.abs(u.x-x)<(u.w+g.w)/2+4&&Math.abs(u.y-yy)<27);if(!o)break;yy=o.y-28}
      const xx=clamp(x,view.x+g.w/2+4,view.x+view.w-g.w/2-4);if(yy<view.y+20)show=false;else{used.push({x:xx,y:yy,w:g.w});g.e.style.transform=`translate(${xx.toFixed(1)}px,${yy.toFixed(1)}px) translate(-50%,-50%)`}}}
  if(g.e.hidden===show)g.e.hidden=!show}}

// ---------- chia màn hình: nhiều vị trí làm cùng lúc ----------
const cellBox=document.getElementById('cells'),cellShot={};let cells=[];
export const cell=(k,s)=>{cellShot[k]=s};
export function split(list){
  cells=(list||[]).map(([k,name])=>{const e=document.createElement('div');e.textContent=name;return {k,e,cam:V(),shot:null,t:V(),d:V()}});cellBox.replaceChildren(...cells.map(c=>c.e));cellBox.hidden=!cells.length;document.body.classList.toggle('split',!!cells.length);
  renderer.setScissorTest(!!cells.length);renderer.shadowMap.autoUpdate=!cells.length;
  if(!cells.length){renderer.setViewport(0,0,innerWidth,innerHeight);resize()}}
const csp=new THREE.Spherical();
function drawCells(){
  const W=innerWidth,H=innerHeight,vw=view.w<W&&H>=600?W:view.w,n=cells.length,cols=vw>view.h*1.15?3:2,rows=Math.ceil(n/cols),gap=3,w=Math.floor((vw-gap*(cols-1))/cols),h=Math.floor((view.h-gap*(rows-1))/rows);if(w<20||h<20)return;
  const roof=ccrRoof.visible,tf=Math.tan(camera.fov*PI/360);for(const s of placeLabels)s.visible=false;
  renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);renderer.setClearColor(0xe8f1fc,1);renderer.clear();renderer.setScissorTest(true);
  camera.clearViewOffset();camera.aspect=w/h;camera.updateProjectionMatrix();for(const p of[vapor,wat,foamPS])p.mat.uniforms.scale.value=h*renderer.getPixelRatio()/(2*tf);
  cells.forEach((c,i)=>{const s=SHOTS[cellShot[c.k]],x=view.x+(i%cols)*(w+gap),y=view.y+Math.floor(i/cols)*(h+gap);if(!s)return;
    csp.setFromVector3(td.set(...s.d));csp.phi=clamp(csp.phi,.25,1.5);csp.radius=Math.max(3.2,s.r/Math.max(.13,tf*Math.min(1,w/h)));
    tt.copy(s.f?s.f():c.t.set(...s.t));camera.position.setFromSpherical(csp).add(tt);camera.position.y=Math.max(1.1,camera.position.y);camera.up.copy(up);camera.lookAt(tt);c.cam.copy(camera.position);ccrRoof.visible=!s.in;
    renderer.setViewport(x,H-y-h,w,h);renderer.setScissor(x,H-y-h,w,h);renderer.render(scene,camera);
    const z=x+','+y+','+w;if(c.z!==z){c.z=z;c.e.style.cssText=`left:${x}px;top:${vw>view.w&&i>=cols?y+38:y+h}px;max-width:${w}px`}});
  ccrRoof.visible=roof}

// ---------- hiện trường ----------
let luot=0,gateK=0,gateTo=0,alarm=false,tn=[1,1,1],running=false;
const DESK={console:[-33.5,-30.7],fg:[-29,-30.7],dptc:[-38,-30.7]};
const crewAt=()=>{A.p.forEach((h,i)=>at(h,94.5+i*1.9,31.2+(i%2)*.9,[100,60]))};
export function reset(){
  luot++;resetFx();movers.length=0;hide(...people);nTag=0;for(const k in tags){tags[k].on=false;tags[k].b.textContent=''}
  split(null);gateK=gateTo=0;alarm=false;snd.siren(0);foamOn.v=false;setAdv(0,false);setAdv(1,false);
  arms.forEach(a=>{a.k=1;poseArm(a)});ship.g.visible=true;ship.g.position.set(0,-3,-206);ship.g.rotation.y=0;tugs[0].g.position.set(300,-3,-330);tugs[1].g.position.set(340,-3,-360);
  truckW.g.position.set(95.5,0,26);truckP.g.position.set(104.5,0,26);truckW.g.rotation.y=truckP.g.rotation.y=0;truckW.on=truckP.on=false;
  ext.forEach((t,i)=>{t.g.position.set(330+i*14,0,200);t.g.rotation.y=-PI/2;t.on=true});
  lngTrucks.forEach((t,i)=>{t.g.visible=true;t.g.position.set(-117+i*7,0,100);t.g.rotation.y=PI});tnH.forEach(h=>h.set(1));tn=[1,1,1];
  tape.visible=false;setLamp(lampE,0x18c04a);setLamp(lampP,0xff2a1a);frost.visible=true;
  FOG.forEach(f=>f.n.visible=false);POW.n.visible=false;
  at(A.tc,-35.7,-29.9,[-34,-32],'radio');at(A.dcs,-33.5,-30.7,[-33.5,-33],'work');at(A.jetty,-22.7,-168.9,[0,-172]);at(A.tf,-3.2,-167.6,[-8,-172]);
  at(A.c[0],GRX,-141.6,[GRX,-140],'work');at(A.c[1],31.2,-139.6,[GRX,-140.6]);for(let i=2;i<6;i++)at(A.c[i],14+i*2.2,96+(i%2)*1.6,[50,137]);
  at(A.bv,55.2,166.6,[60,160]);at(A.bv2,249,-17.4,[243,-19]);at(A.mcc,80.4,-32,[78,-34]);at(A.tn,-106.4,95.2,[-110,97]);
  crewAt();OD.show(false);A.h.forEach(h=>hide(h));if(S.k==='od')od.reset();shot(S.home,true)}
const GRX=29.6;
export const wind=()=>tag(S.k==='od'?'owind':'wind');
const team=()=>{FOG.forEach(f=>{at(f.h,...f.pos,[f.aim.x,f.aim.z],'nozzle');f.n.visible=true;const a=Math.atan2(f.aim.x-f.pos[0],f.aim.z-f.pos[1]);at(f.s,f.pos[0]-Math.sin(a)*1.15+.1,f.pos[1]-Math.cos(a)*1.15,[f.aim.x,f.aim.z],'support')})};
const route=x=>[[95,40],[62,40],[62,1],[24,1],[10,-10],[10,-126],[20,-138.5],[x,-138.5]];
const stage=(t,x)=>{const k=movers.findIndex(m=>m.obj===t);if(k>=0)movers.splice(k,1);t.g.position.set(x,0,-138.5);t.g.rotation.y=PI/2};
// chuẩn bị người khi lệnh bắt đầu phát
export const PRE={
  detect(){K.leak.to=1;K.pool.to=.55;K.gut.to=1;K.basin.to=1;at(A.tf,-3.2,-167.6,[-8,-172],'radio');tag('leak')},
  ign(){walk(A.tf,[[25.2,-139.8]],3,()=>at(A.tf,25.2,-139.8,[29,-141],'point'));A.tf.g.position.set(18,0,-138)},
  foamact(){at(A.dcs,...DESK.console,[-33.5,-33],'work')},evac(){at(A.bv,55.2,166.6,[60,160],'radio')},bqd(){at(A.dcs,...DESK.dptc,[-38,-33],'radio')},
  headcount(){for(let i=2;i<6;i++)at(A.c[i],243+(i%2)*1.5,-22+i*1.1,[249,-17.4]);at(A.c[0],241.4,-18.4,[249,-17.4]);A.c[0].g.visible=false;at(A.bv2,248,-17.8,[243,-19],'radio')},
  esd(){at(A.dcs,-38.7,-27,[-40,-27])},gpp(){at(A.dcs,...DESK.dptc,[-38,-33],'radio')},tug(){at(A.dcs,...DESK.console,[-33.5,-33],'radio')},
  elec(){at(A.mcc,78.2,-33.1,[78.2,-35])},pump(){at(A.mcc,68.6,-116.6,[68.6,-119])},shipstop(){at(A.jetty,-22.7,-168.9,[0,-190],'radio')},
  tn1(){at(A.tn,-106.4,95,[-109,96])},tn2(){at(A.tn,-100,93,[-108,96],'point')},
  recon(){hide(A.tf);at(A.r1,4.2,-168.9,[-8,-172]);at(A.r2,5,-170.6,[-8,-172])},assess(){at(A.dcs,...DESK.fg,[-29,-33],'work')},
  deploy(){truckW.on=truckP.on=true;crewAt()},foam(){at(A.dcs,...DESK.console,[-33.5,-33],'work')},curtain(){at(A.dcs,...DESK.console,[-33.5,-33],'work')},
  water(){if(truckW.g.position.x!==50||Math.abs(truckW.g.position.z+138.5)>1)stage(truckW,50);stage(truckP,66);team();at(A.p[6],9.4,-139.2,[16,-141.5],'radio')},
  langA(){team();hoses[0].to=hoses[1].to=1},powder(){at(POW.h,...POW.pos,[-8,-172],'idle');at(POW.s,12,-168.95,[-8,-172],'idle')},
  support(){at(A.bv,55.4,163.6,[60,176],'point');ext.forEach((t,i)=>{t.g.position.set(60,0,216+i*14);t.g.rotation.y=PI})},
  hold(){at(A.jetty,-22.7,-168.9,[0,-190],'radio')},
  recheck(){K.fog.to=.22;at(A.r1,-4.4,-170.6,[-8,-172.8]);at(A.r2,-3.6,-172.9,[-8,-172.8])},secure(){at(A.bv,9.5,-144.7,[6,-160]);at(A.bv2,17.5,-144.6,[14,-160])}};
// phòng điều khiển bấm nút HS trên màn hình DCS, van ngoài hiện trường mở theo
const press=(i,was)=>{shot('hmi');setTimeout(()=>{if(!running)return;setAdv(i,was,true);setTimeout(()=>running&&setAdv(i,true),TEST?0:600)},TEST?0:900)};
// vị trí không do người chơi giữ: mở van mà không chuyển góc máy
export const QUIET={curtain(){setAdv(1,true,true)},foamact(){setAdv(0,true,true)}};
export const KEY={foamact(){press(0,false)},foam(){shot('hmi')},curtain(){press(1,false)}};
// hành động khi vận hành viên đã chọn đúng
export const ACT={
  detect(){},ign(){K.grind.to=0;A.c[0].pose='idle'},foamact(){setAdv(0,true);K.foam.to=.42;foamOn.v=true;tag('foam')},
  evac(){gateTo=1;for(let i=2;i<6;i++){A.c[i].g.position.set(38+i*1.6,0,120+(i%2)*2);walk(A.c[i],[[46+i*2.2,137+(i%2)*1.6]],2.6)}},bqd(){},headcount(){A.bv2.pose='radio'},
  esd(){A.dcs.pose='work';K.leak.to=.55;K.pool.to=.4;setTimeout(()=>A.dcs.pose='radio',1500)},gpp(){},
  tug(){tugs[0].g.position.set(190,-3,-262);tugs[1].g.position.set(214,-3,-280);drive(tugs[0],[[132,-226]],9);drive(tugs[1],[[152,-240]],9);tag('tug')},
  elec(){A.mcc.pose='work';setTimeout(()=>{setLamp(lampE,0xff2a1a);A.mcc.pose='radio'},TEST?0:1800)},pump(){A.mcc.pose='work';setTimeout(()=>{setLamp(lampP,0x18c04a);A.mcc.pose='radio'},TEST?0:1800)},
  shipstop(){K.leak.to=.34;K.gut.to=.6;K.pool.to=.3},tn1(){A.tn.pose='work';tn=[0,0,0]},
  tn2(){lngTrucks.forEach((t,i)=>setTimeout(()=>{if(!running)return;drive(t,[[-117+i*7,88],[-88,90],[56,95],[60,110],[60,200],[600,200]],8.5,()=>t.g.visible=false)},(2-i)*(TEST?10:2700)))},
  recon(){walk(A.r1,[[-4.4,-170.4]],1.5,()=>at(A.r1,-4.4,-170.4,[-8,-172.8],'point'));walk(A.r2,[[-3.6,-172.4]],1.4,()=>at(A.r2,-3.6,-172.4,[-8,-172.8],'radio'))},assess(){A.dcs.pose='radio'},
  deploy(){hide(...A.p);drive(truckW,route(50),15);setTimeout(()=>running&&drive(truckP,[[104.5,40],...route(66)],15),TEST?0:900)},
  foam(){setAdv(0,true);K.foam.to=1;foamOn.v=true;hide(A.r1,A.r2)},curtain(){setAdv(1,true);K.curtain.to=1;tag('curtain')},
  water(){drive(truckW,[[17,-141.5]],6.5,()=>{hoses[0].to=hoses[1].to=1},true);tag('water')},langA(){K.fog.to=1;K.disp.to=1;tag('lang')},
  powder(){drive(truckP,[[33,-141.5]],6.5,()=>{hoses[2].to=1;POW.n.visible=true;at(POW.h,...POW.pos,[-8,-172],'nozzle');at(POW.s,11.9,-169.55,[-8,-172],'support')},true);tag('powder')},
  support(){ext.forEach((t,i)=>drive(t,[[60,104],[14,95],[10,80],[10,-126],[22,-134],[62+i*14,-137.5]],13));A.x.forEach((h,i)=>at(h,49+i*1.3,-124.6,[46,-126]))},
  hold(){A.jetty.pose='radio';tag('arm');setTimeout(()=>{if(running&&C.name==='arms')shot('tugs')},TEST?0:3600)},
  recheck(){A.r1.pose='work';K.leak.to=0;K.pool.to=0;K.gut.to=0;K.basin.to=.2;tag('leak',true,'Hết rò rỉ')},secure(){tape.visible=true;K.fog.to=0;K.curtain.to=0;setAdv(1,false);tag('lang',false);tag('curtain',false)}};
export const EV={
  confirm(){},alarm(){alarm=true;snd.siren(1);truckW.on=truckP.on=true;wind()},contract(){walk(A.c[0],[[36,-139],[58,-134]],1.7);walk(A.c[1],[[38,-137.4],[58,-132]],1.7)},
  handover(){at(A.ch,44.6,-125,[46.2,-126],'radio');at(A.ch2,46.6,-124.8,[45,-127]);snd.siren(0)},outside(){},safe(){A.ch.pose='radio';alarm=false;truckW.on=truckP.on=false;ext.forEach(t=>t.on=false)},end(){},intro(){}};
// nhân vật đang nói trên bộ đàm
const LSPK={tc:A.tc,ch:A.ch,tf:A.tf,dcs:A.dcs,jetty:A.jetty,mcc:A.mcc,tn:A.tn,pccc:A.p[6],bv:A.bv};
export const talk=w=>speak((S.k==='od'?od.SPK:LSPK)[w]);
// ---------- sự cố rò rỉ Odorant: dùng lại các việc giống nhau, thêm phần riêng ----------
const od=OD.make({tag,isRun:()=>running,late:(f,ms)=>{const n=luot;setTimeout(()=>running&&n===luot&&f(),TEST?0:ms)}});
Object.assign(PRE,od.PRE);Object.assign(ACT,od.ACT);Object.assign(EV,od.EV);
ACT.od_evac=()=>ACT.evac();ACT.od_elec=()=>ACT.elec();ACT.od_pump=()=>ACT.pump();
EV.od_alarm=()=>EV.alarm();const hand=EV.od_hand;EV.od_hand=()=>{hand();snd.siren(0)};const safe=EV.od_safe;EV.od_safe=()=>{safe();EV.safe()};
export const start=()=>running=true,halt=()=>{running=false;snd.siren(0)};

// ---------- vòng lặp ----------
let tPrev=performance.now(),q=isTouch?.8:1,slow=0,fast=0,frames=0,acc=0;
export function resize(){camera.aspect=innerWidth/innerHeight;camera.fov=50;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);const s=innerHeight*renderer.getPixelRatio()/(2*Math.tan(camera.fov*PI/360));for(const p of[vapor,wat,foamPS])p.mat.uniforms.scale.value=s}
addEventListener('resize',resize);resize();
let t=0;
export function step(dt){t+=dt;updMovers(dt);updPeople(dt,cells.length&&cells[0].z?cells.map(c=>c.cam):camera.position);updCam(dt,t);OD.upd(dt,t,q,cells.length&&cells[0].z?cells[0].cam:camera.position);updFx(dt,t,q,camera.position);
  tnH.forEach((h,i)=>{if(h.k!==tn[i])h.set(clamp(h.k+(tn[i]-h.k>0?1:-1)*dt*.5,0,1))});
  gateK+=clamp(gateTo-gateK,-dt*.5,dt*.5);gateL.forEach((g,i)=>g.rotation.y=(i?1:-1)*gateK*1.75);
  const bl=Math.sin(t*9)>0;beacons.forEach(b=>b.material.emissiveIntensity=alarm?(bl?2.4:.15):0);
  [truckW,truckP,...ext].forEach(k=>k.lb.forEach((l,i)=>l.material.emissiveIntensity=k.on?((bl?i:1-i)?3:.1):0));
  T.water.offset.set(t*.006,t*.01);sock.rotation.y=Math.sin(t*1.3)*.12;ship.g.position.y=-3+Math.sin(t*.5)*.06;
  snd.ambient(Math.max(K.leak.k,K.oleak.k*.6)*(C.dist<120?1:.3),Math.max(K.curtain.k,K.fog.k,K.ofog.k,K.orua.k*.5)*(C.shot.in?.1:1))}
function loop(now){requestAnimationFrame(loop);let dt=(now-tPrev)/1000;tPrev=now;if(document.hidden)return;
  if(dt<.5&&!cells.length){acc+=dt;if(++frames===45){const a=acc/45;frames=0;acc=0;
    // máy khỏe thì tăng độ nét, máy yếu thì giảm dần để không giật
    if(!slow&&a<.0185){if(++fast===3){const m=Math.min(devicePixelRatio,isTouch?2.5:3);if(m>renderer.getPixelRatio()){renderer.setPixelRatio(m);resize()}}}else fast=0;
    if(a>.036&&++slow<6){q=Math.max(.35,q*.75);const pr=Math.max(.9,renderer.getPixelRatio()*.82);renderer.setPixelRatio(pr);resize();if(slow===3)renderer.shadowMap.enabled=false,scene.traverse(o=>o.material&&(o.material.needsUpdate=true))}}}
  step(Math.min(.05,dt));cells.length?drawCells():renderer.render(scene,camera);updTags()}
export const go=()=>requestAnimationFrame(loop);
export const info=()=>renderer.info.render;
export const dbg={C,K,A,step,draw(){renderer.render(scene,camera);updTags()}};

export const vic=OD.vic;
