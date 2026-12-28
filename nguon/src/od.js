// Hiện trường rò rỉ Odorant tại bồn V-2701. Vị trí, kích thước chỉ để minh họa; van theo KCTV.HD.103 Rev.03, Hình 1 và Hình 2.
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {THREE,scene,V,R,G,M,T,mat,clamp,PI,isTouch,vapor,wat,WIND,drive,movers,ctex,placeLabel,placeLabels} from './world.js';
import {A,human,at,walk,hide,vc,nozzle,hose,truckW,truckP,ext} from './actors.js';
import {K,def,hoses,fogG,fogMat} from './fx.js';

const Yv={suit:0xffc400,helmet:0xffffff},HT={suit:0x2aa198,helmet:0xffffff,vest:0xffd23f},HM={suit:0x2aa198,hood:true,glove:0x20242a},YT={suit:0xffffff,helmet:0xffffff,vest:0x2e9d5b,comm:1};
A.v=human(HT);A.h=[human({...HT,comm:1}),human(HT)];A.hm=[human(HM),human(HM)];A.y=[human(YT),human(YT)];A.at=human({...Yv,vest:0x2e9d5b,scba:true});
const LK=V(-76.4,.42,-20.3),PO=V(-77,0,-19.2),GR=V(-52,.75,-13.4),O=new THREE.Group();scene.add(O);
const PM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.12}),add=(P,sh=true)=>{const m=new THREE.Mesh(vc(P),PM);m.castShadow=sh;m.receiveShadow=true;O.add(m);return m},rb=(w,h,d,r=.06)=>new RoundedBoxGeometry(w,h,d,3,r);
const sign=(t,bg,fg,s=120,w=1024,h=192)=>ctex(w,h,(x,a,b)=>{x.fillStyle=bg;x.fillRect(0,0,a,b);x.fillStyle=fg;x.font=`700 ${s}px "Be Vietnam Pro",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,a/2,b/2+6)});
const plate=(t,w,h,x,y,z,ry=0,bg='#ffffff',fg='#0b3a78',s)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:sign(t,bg,fg,s),roughness:.6}));p.position.set(x,y,z);p.rotation.y=ry;if(w<1)p.scale.setScalar(1.3);O.add(p);return p};
const wh=0xf4f7fa,st=0x9aa5b0,dk=0x39424d,bl=0x1f63b8,ye=0xf2c200,rd=0xc8201e;
// van tay gạt: thân, cổ, tay gạt vàng
const valve=(x,y,z,c=ye)=>[[G.cyl(.09,.09,.34,14),st,x,y+.17,z],[G.cyl(.15,.15,.05,18),dk,x,y+.04,z],[G.cyl(.15,.15,.05,18),dk,x,y+.32,z],[new THREE.SphereGeometry(.13,16,12),st,x,y+.18,z],[rb(.05,.05,.46,.02),c,x,y+.3,z+.2]];
{ // bồn V-2701 nằm ngang trên bệ
  const X=-80.6,Z=-24.4,Y=1.75;
  add([[G.box(8.4,.18,3.6),0xb9bfc4,X,.09,Z],[rb(7.2,.75,2.3),bl,X,.62,Z],...[-2.9,0,2.9].map(d=>[G.box(.3,.3,2.1),dk,X+d,.3,Z]),
    [G.cyl(1.05,1.05,4.6,44),wh,X,Y,Z,0,0,PI/2],[new THREE.SphereGeometry(1.05,40,24),wh,X-2.3,Y,Z,0,0,0,.6,1,1],[new THREE.SphereGeometry(1.05,40,24),wh,X+2.3,Y,Z,0,0,0,.6,1,1],
    [G.cyl(1.062,1.062,.08,44,true),0xc4cdd6,X-1.7,Y,Z,0,0,PI/2],[G.cyl(1.062,1.062,.08,44,true),0xc4cdd6,X+1.7,Y,Z,0,0,PI/2],
    ...valve(X-2,2.78,Z),...valve(X+.9,2.78,Z),...valve(X+1.9,2.78,Z,rd),
    [G.cyl(.05,.05,.7,10),st,X-1.1,3.1,Z],[G.cyl(.2,.2,.07,24),wh,X-1.1,3.5,Z+.02,PI/2],[G.cyl(.13,.13,.8,16),st,X+.3,3.2,Z],[G.cyl(.2,.16,.3,16),rd,X+.3,3.7,Z],
    // hai bơm P-2701 A/B và tủ LCP
    [G.box(3.2,.2,1.6),0xb9bfc4,-87,.1,Z],...[-87.8,-86.4].flatMap(x=>[[rb(.8,.5,.7),bl,x,.5,Z],[G.cyl(.2,.2,.9,18),st,x,1.15,Z],[G.cyl(.28,.28,.2,18),dk,x,1.65,Z]]),[rb(1,1.5,.5),0xe4e9ee,-90,1.15,Z],[G.box(.7,.45,.03),0x20344c,-90,1.45,Z+.26],
    [G.cyl(.05,.05,5.2,10),st,-84.8,2.9,Z,0,0,PI/2]]);
  plate('V-2701',2.1,.56,X,1.78,Z+1.08,0,'#f4f7fa','#142238',150);plate('P-2701 A/B',1.5,.28,-87.1,.24,Z+.86,0,'#ffffff','#142238');
  for(const [t,x,y] of[['V-15',-82.6,3.66],['PG, V-13',-81.7,4.1],['PRV',-80.3,4.4],['V-11',-79.7,3.66],['V-10',-78.55,3.72]])plate(t,t.length>4?.86:.56,.24,x,y,Z+.02,0,t==='V-10'?'#c4151b':'#0b3a78','#ffffff',t.length>4?110:140)}
{ // bình Odorant di động: thân đứng, N1 đến N5 trên đỉnh
  const X=-72.6,Z=-20.4;
  add([[rb(2.1,.16,2.1),dk,X,.2,Z],[G.cyl(.9,.9,1.7,40),0xe9eef3,X,1.2,Z],[new THREE.SphereGeometry(.9,40,16,0,PI*2,0,PI/2),0xe9eef3,X,2.04,Z,0,0,0,1,.36,1],[G.cyl(.915,.915,.2,40,true),0xf28c1e,X,1.55,Z],[G.cyl(.36,.36,.14,28),st,X,2.4,Z],
    ...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>[G.cyl(.05,.05,2.5,10),bl,X+a*.98,1.35,Z+b*.98]),...[-1,1].flatMap(a=>[[G.box(2,.07,.07),bl,X,2.6,Z+a*.98],[G.box(.07,.07,2),bl,X+a*.98,2.6,Z]]),
    ...valve(X-.24,2.42,Z+.05,rd),...valve(X+.24,2.42,Z,ye),[G.cyl(.03,.03,.5,8),st,X,2.7,Z-.22],
    // cụm chai Nitơ
    ...[0,.5,1].flatMap(d=>[[G.cyl(.2,.2,1.3,20),0x35506e,-70.4+d,.72,-23.6],[new THREE.SphereGeometry(.2,18,10),0x35506e,-70.4+d,1.37,-23.6],[G.cyl(.05,.05,.2,10),ye,-70.4+d,1.6,-23.6]])]);
  plate('ODORANT',1.1,.24,X,1.05,Z+.92,0,'#ffffff','#c4151b',130);plate('N3',.4,.22,X-.34,3.02,Z+.06,0,'#c4151b','#ffffff',150);plate('N2',.4,.22,X+.3,3.02,Z+.02,0,'#0b3a78','#ffffff',150);
  plate('NITƠ',.9,.2,-69.9,.75,-23.38,0,'#ffffff','#142238')}
// ống mềm nạp và ống Nitơ
const tube=(p,c,r)=>{const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q=>V(...q)),false,'catmullrom',.4),90,r,10),mat(c,{roughness:.6}));m.castShadow=true;O.add(m)};
tube([[-72.84,2.75,-20.35],[-73.3,3.02,-20.3],[-74.1,2,-20.2],[-75.2,.55,-20.1],[-76.4,.36,-20.3],[-77.5,.7,-21.3],[-78.3,2.4,-23],[-78.6,3.35,-24],[-78.7,3.1,-24.4]],0x22262e,.085);
tube([[-72.36,2.75,-20.4],[-71.6,3,-21],[-70.8,2,-22.6],[-70.4,1.65,-23.5]],0x1f63b8,.04);
{ // vòi tắm, rửa mắt khẩn cấp ở phía đầu gió; lều chỉ huy; cọc gió
  const X=-56.2,Z=-21;add([[G.cyl(1.3,1.3,.06,36),0xdfe6ec,X+.2,.03,Z+.9],[G.cyl(.07,.07,3.1,12),0x2e9d5b,X,1.55,Z],[G.cyl(.05,.05,1,12),0x2e9d5b,X,3.05,Z+.5,PI/2],[G.cyl(.3,.1,.2,24),ye,X,2.95,Z+1],[G.cyl(.3,.2,.14,24),ye,X-.5,1.05,Z+.2],[G.cyl(.04,.04,.5,10),0x2e9d5b,X-.25,1.0,Z+.1,0,0,PI/2],[rb(.7,.42,.5),0xffffff,X+1.9,.24,Z+.9],[rb(.5,.1,.12,.02),0x2e9d5b,X+1.9,.46,Z+.9],[rb(1.3,.34,.6),0xdfe6ec,X+.35,.2,Z+1]]);
  plate('RỬA KHẨN CẤP',1.9,.36,X,3.55,Z+.02,0,'#2e9d5b','#ffffff',110);
  const cx=-46,cz=-13;add([[G.box(4.6,.12,3.6),0x1f63b8,cx,2.7,cz],[G.cyl(0,3.3,.8,4),0x2b74d0,cx,3.15,cz,0,PI/4],...[-2.1,2.1].flatMap(x=>[-1.6,1.6].map(z=>[G.cyl(.05,.05,2.7,8),0xdfe5ea,cx+x,1.35,cz+z])),[G.box(2,.08,.9),0xf3f6f9,cx,.85,cz],[G.box(.7,.03,.5),0xffffff,cx+.2,.91,cz]]);
  add([[G.cyl(.07,.07,6,12),st,-64,3,-30],[G.box(1.4,.9,.9),0x59616b,GR.x,.45,-14.6],[rb(1.7,.1,1),dk,GR.x,.62,-13.6]])}
const sock=new THREE.Mesh(new THREE.CylinderGeometry(.16,.42,2.2,14,1,true),mat(0xff6a00,{side:THREE.DoubleSide}));sock.rotation.z=-PI/2;sock.position.set(-65.2,5.9,-30);O.add(sock);
// vũng tràn
const pool=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshStandardMaterial({color:0xc9b544,roughness:.08,metalness:.1,transparent:true,opacity:.82}));pool.rotation.x=-PI/2;pool.position.set(PO.x,.055,PO.z);O.add(pool);
// đê cát: bao cát xếp thành vòng
const NB=34,bag=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.19,.36,6,14),new THREE.MeshStandardMaterial({color:0xd9b777,roughness:.95}),NB*2),bd=[];
for(let l=0;l<2;l++)for(let i=0;i<NB;i++){const a=(i+l*.5)/NB*PI*2+.6;bd.push({a,l,r:2.85-l*.1,o:(i/NB)*.7+l*.22})}
bag.castShadow=bag.receiveShadow=true;bag.frustumCulled=false;O.add(bag);
// màng thấm hút: các tấm trải trên nền
const NP=26,pad=new THREE.InstancedMesh(rb(.78,.035,.78,.015),new THREE.MeshStandardMaterial({color:0xf2f6fa,roughness:1}),NP),pd=[];for(let i=0;i<NP;i++){const a=i*2.4,r=.4*Math.sqrt(i);pd.push([PO.x+Math.cos(a)*r,PO.z+Math.sin(a)*r,R()*.7])}
pad.receiveShadow=true;pad.frustumCulled=false;O.add(pad);
let lb=-1,lp=-1;const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
function setBags(k){if(Math.abs(k-lb)<.002)return;lb=k;bag.visible=k>.01;bd.forEach((b,i)=>{const s=clamp((k-b.o)/.08,0,1)||.0001;q.setFromEuler(e.set(0,-b.a,PI/2,'YXZ'));q.setFromEuler(e.set(PI/2,0,b.a));m4.compose(V(PO.x+Math.cos(b.a)*b.r,.17+b.l*.26,PO.z+Math.sin(b.a)*b.r),q,V(s,s,s));bag.setMatrixAt(i,m4)});bag.instanceMatrix.needsUpdate=true}
function setPads(k){if(Math.abs(k-lp)<.002)return;lp=k;pad.visible=k>.01;pd.forEach((p,i)=>{const s=clamp((k*1.05-i/NP)/.06,0,1)||.0001;m4.compose(V(p[0],.085+i*.0015,p[1]),q.setFromEuler(e.set(0,p[2],0)),V(s,1,s));pad.setMatrixAt(i,m4)});pad.instanceMatrix.needsUpdate=true}
// bơm hút và thùng chứa
const suck=new THREE.Mesh(vc([[rb(1.3,.12,.8),dk,-74.6,.16,-14.6],[G.cyl(.28,.28,.7,24),bl,-74.8,.55,-14.6,0,0,PI/2],[rb(.5,.6,.5),0xf28c1e,-74.2,.52,-14.6],...[-72.8,-71.7].flatMap(x=>[[G.cyl(.42,.42,1.15,30),0x1f63b8,x,.6,-14.6],[new THREE.TorusGeometry(.42,.03,8,30),0x174d92,x,.8,-14.6,PI/2],[new THREE.TorusGeometry(.42,.03,8,30),0x174d92,x,.4,-14.6,PI/2],[G.cyl(.07,.07,.08,14),st,x+.2,1.2,-14.6]])]),PM);suck.castShadow=true;O.add(suck);
// cáng cứu thương
const cang=new THREE.Group();cang.add(new THREE.Mesh(vc([...[-.42,.42].map(x=>[G.cyl(.03,.03,2.5,10),st,x,.62,0,PI/2]),[rb(.8,.05,1.9,.02),0xf28c1e,0,.63,0]]),PM));cang.visible=false;scene.add(cang);
// dây khoanh vùng
const tape=new THREE.Group();{const tm=new THREE.MeshBasicMaterial({map:T.tape.clone(),side:THREE.DoubleSide});tm.map.repeat.set(14,1);const P=[[-92,-14],[-67,-14],[-67,-28.5],[-92,-28.5]];P.forEach(p=>{const m=new THREE.Mesh(G.cyl(.05,.05,1.1,10),M.red);m.position.set(p[0],.55,p[1]);tape.add(m)});P.forEach((p,i)=>{const n=P[(i+1)%4],L=Math.hypot(n[0]-p[0],n[1]-p[1]),m=new THREE.Mesh(new THREE.PlaneGeometry(L,.14),tm);m.position.set((p[0]+n[0])/2,.98,(p[1]+n[1])/2);m.rotation.y=-Math.atan2(n[1]-p[1],n[0]-p[0]);tape.add(m)})}O.add(tape);
placeLabels.forEach(s=>{if(s.userData.t==='Chỉ huy hiện trường')s.userData.k='lng'});
for(const a of[['Bồn Odorant V-2701',-80,6.6,-24],['Chỉ huy hiện trường',-46,5,-13]]){placeLabel(...a);placeLabels.at(-1).userData.k='od'}

// ---------- mức hiệu ứng ----------
def('oleak',.35);def('opool',.07);def('odike',.13);def('ofog',.6);def('odisp',.12);def('opad',.16);def('ogrind',1);def('omui',.5);def('orua',.6);
const FOGO=[{h:A.p[0],s:A.p[1],pos:[-68.4,-16.6],aim:V(-78.4,3,-18.6)},{h:A.p[2],s:A.p[3],pos:[-67.6,-24.8],aim:V(-78,3.1,-21.2)}].map(f=>{f.n=nozzle(f.h,0xc4151b);const g=new THREE.Group();fogG.forEach(q=>{const m=new THREE.Mesh(q,fogMat);m.renderOrder=4;g.add(m)});g.visible=false;scene.add(g);f.g=g;
  f.o=V(f.pos[0],.8,f.pos[1]);f.d=f.aim.clone().sub(f.o).normalize();f.o.addScaledVector(V(f.d.x,0,f.d.z).normalize(),.86);g.position.copy(f.o);g.lookAt(f.aim);return f});
const Hz=f=>[f.pos[0]+.24,.74,f.pos[1]+.03],n0=hoses.length;
hoses.push(hose([[-56.6,1.05,1.6],[-54.8,.4,1.4],[-54.4,.09,-1.5],[-58,.09,-6],[-63,.09,-11],[-66,.09,-15.6],[-67.2,.35,-16.4],Hz(FOGO[0])],0xd63a22),hose([[-56.6,1.05,.4],[-53.6,.4,.2],[-53,.09,-4],[-56.6,.09,-10],[-62.6,.09,-17.5],[-64.6,.09,-23],[-66.4,.35,-24.6],Hz(FOGO[1])],0xd63a22),
  hose([[-75.1,.6,-14.6],[-75.8,.7,-15.4],[-76.3,.75,-16.5],[-76.7,.4,-17.4],[-77,.09,-18.6]],0x2b2f36,.06),hose([[-73.9,.6,-14.6],[-73.4,1.5,-14.6],[-72.9,1.75,-14.6],[-72.6,1.15,-14.6]],0x2b2f36,.05));
const HO=hoses.slice(n0),spr=nozzle(A.r1,0x2e9d5b);
let on=false,acc={};const n=(k,r,dt)=>{acc[k]=(acc[k]||0)+r*dt;const c=Math.floor(acc[k]);acc[k]-=c;return c};
const Y1=[.95,.93,.62],Y2=[.97,.97,.86],B1=[.88,.94,1],W=[1,1,1];
export function show(v){on=v;O.visible=v;for(const s of placeLabels)s.userData.off=s.userData.k&&s.userData.k!==(v?'od':'lng')}
export function upd(dt,t,qq,eye){if(!on)return;
  const L=K.oleak.k,P=K.opool.k,D=K.odisp.k;pool.visible=P>.02;pool.scale.setScalar(.01+P*2.55);setBags(K.odike.k);setPads(K.opad.k);sock.rotation.y=Math.sin(t*1.3)*.12;
  FOGO.forEach(f=>f.g.visible=K.ofog.k>.02);if(eye.distanceToSquared(PO)>150*150)return;
  // hơi màu vàng nhạt chỉ để dễ nhìn, Odorant thật không màu
  for(let i=n('l',34*L*qq,dt);i>0;i--)vapor.emit(LK.x+(R()-.5)*.4,LK.y+.1,LK.z+(R()-.5)*.4,-.4-R()*1.2,.35+R()*.5,(R()-.4)*1.2,(5+R()*3)*(1-.35*D),.5,(5.4+R()*3.6)*(1-.35*D),.4*(1-.5*D),Y1,Y2,.04+.14*D,.26);
  for(let i=n('p',13*P*(1-.65*D)*(1-K.opad.k*.9)*qq,dt);i>0;i--)vapor.emit(PO.x+(R()-.5)*4,.25,PO.z+(R()-.5)*3.8,(R()-.6)*.4,.14,(R()-.5)*.3,6,1,5.6,.3*(1-.4*D),Y1,Y2,.03+.1*D,.24);
  for(let i=n('d',70*L*qq,dt);i>0;i--)wat.emit(LK.x,LK.y,LK.z,(R()-.6)*1.6,.6+R()*1.2,.4+R()*1.5,.55,.11,.07,.9,[.86,.76,.25],[.86,.8,.4],-7,0);
  if(K.ofog.k>.05){for(const f of FOGO)for(let i=n('g'+f.pos[1],62*K.ofog.k*qq,dt);i>0;i--){const s=8.5+R()*3;wat.emit(f.o.x,f.o.y,f.o.z,f.d.x*s+(R()-.5)*4.6,f.d.y*s+(R()-.35)*3.8,f.d.z*s+(R()-.5)*4.6,1.05,.12,1.5,.42,B1,W,-3,.35)}}
  if(K.ogrind.k>.5)for(let i=n('s',90*qq,dt);i>0;i--)wat.emit(GR.x,GR.y,GR.z,(R()-.5)*2.6,R()*2.4,1+R()*2.6,.5,.09,.05,1,[1,.75,.25],[1,.35,.05],-9.8,0);
  if(K.orua.k>.3)for(let i=n('r',60*qq,dt);i>0;i--)wat.emit(-56.2+(R()-.5)*.4,2.85,-20+(R()-.5)*.4,(R()-.5)*.5,-1.4,(R()-.5)*.5,.75,.1,.09,.75,B1,W,-6,0);
  if(K.omui.k>.3){const p=A.r1.g.position,a=A.r1.g.rotation.y;for(let i=n('m',70*qq,dt);i>0;i--)wat.emit(p.x+Math.sin(a)*.9,.8,p.z+Math.cos(a)*.9,Math.sin(a)*3+(R()-.5)*2,.3+R()*.8,Math.cos(a)*3+(R()-.5)*2,.8,.08,.7,.4,[.75,.95,.82],W,-3,.4)}}

// ---------- góc máy, nhãn ----------
export const SHOTS={o_over:{t:[-73.5,1.8,-19],d:[.5,.4,1],r:12.5},o_leak:{t:[-75.2,1.4,-19.8],d:[.16,.42,1],r:4.7},o_iso:{t:[-75.7,2,-21.4],d:[.12,.42,1],r:3.9},o_cang:{f:()=>V(cang.visible?cang.position.x:-71.2,1.1,cang.visible?cang.position.z:-17),d:[.25,.45,1],r:4},o_ign:{t:[-51.6,1.1,-12.6],d:[-.45,.42,1],r:3.7},o_cloud:{t:[-84,2.5,-19],d:[-.35,.5,1],r:19},o_resc:{t:[-70.5,1.1,-16.6],d:[.2,.48,1],r:5.6},o_aid:{t:[-55.4,1.35,-19.6],d:[.1,.36,1],r:3.1},
  o_ct:{t:[-57.2,1.1,-11],d:[-.2,.42,1],r:6.6},o_team:{t:[-61,1.1,-9.2],d:[.25,.4,1],r:3.6},o_cp:{t:[-46.4,1.3,-12.4],d:[-.3,.32,1],r:3.7},o_park:{t:[-55,1.6,-.4],d:[-.32,.5,1],r:11.5},o_dike:{t:[-76.2,.9,-17.8],d:[.25,.62,1],r:5},o_spray:{t:[-73,1.9,-19.6],d:[.38,.52,1],r:9},o_sec:{t:[-78,1,-19],d:[.35,.6,1],r:10}};
export const TAGS=[['oleak','Điểm rò Odorant',[-76.4,2,-20.3]],['ovic','Người bị nạn',()=>cang.visible?V(cang.position.x,2,cang.position.z):V(A.v.g.position.x,2.1,A.v.g.position.z)],['orec','Đội trinh sát',()=>V(A.r1.g.position.x,2.3,A.r1.g.position.z)],['odike','Đê cát',[-79.6,1.4,-17.8]],['osuck','Bơm hút, thùng chứa',[-73,2,-14.6]],['opad','Màng thấm hút',[-77.2,1,-19]],['ospray','Lăng phun nước',[-67.8,2.6,-20.6]],['owater','Xe nước',()=>V(truckW.g.position.x,4.9,truckW.g.position.z)],['opow','Xe bột, trực sẵn',()=>V(truckP.g.position.x,5.1,truckP.g.position.z)],['owind','Gió: Đông → Tây',[-65,7.2,-30]]];
export const INFO=['oleak','ovic','owind'];

// ---------- người và hành động ----------
export function make({tag,isRun,late}){
  const team=()=>FOGO.forEach(f=>{at(f.h,...f.pos,[f.aim.x,f.aim.z],'nozzle');f.n.visible=true;const a=Math.atan2(f.aim.x-f.pos[0],f.aim.z-f.pos[1]);at(f.s,f.pos[0]-Math.sin(a)*1.15,f.pos[1]-Math.cos(a)*1.15,[f.aim.x,f.aim.z],'support')});
  const ngoi=()=>at(A.v,-73.2,-16.9,[-72,-12],'sit');
  const sau=()=>{cang.visible=false;hide(A.at);at(A.p[4],-60.6,-23.4,[-56,-20]);at(A.p[5],-61.6,-22.2,[-56,-20]);at(A.v,-56,-20,[-55,-14],'sit');A.v.g.position.y=.12;at(A.y[0],-57.1,-19.5,[-56,-20],'work');at(A.y[1],-54.8,-19.7,[-56,-20],'idle')};
  const cho=x=>{for(let k=movers.length;k--;)if(movers[k].obj===x)movers.splice(k,1)};
  return {
  reset(){show(true);K.ogrind.k=K.ogrind.to=1;cang.visible=false;suck.visible=false;tape.visible=false;spr.visible=false;FOGO.forEach(f=>f.n.visible=false);lb=lp=-1;cho(cang);
    hide(...A.c.slice(0,2),A.jetty,A.tn);A.v.g.position.y=0;band.visible=false;
    at(A.tf,-70.6,-17,[-75,-20.5],'idle');at(A.v,-75.6,-18.5,[-76.4,-20.3],'work');at(A.h[0],-74.3,-22.2,[-72.6,-20.4],'work');at(A.h[1],-70.2,-21.6,[-72.6,-20.6],'work');at(A.jetty,-22.7,-168.9,[0,-172]);
    at(A.c[0],-52,-12.3,[-52,-14],'work');at(A.c[1],-50.4,-11.4,[-52,-13.6])},
  PRE:{
    od_detect(){K.oleak.to=1;K.opool.to=.55;ngoi();at(A.h[0],-67.8,-20.4,[-75,-20]);at(A.h[1],-67,-18.6,[-75,-20]);at(A.tf,-69.4,-15.6,[-76,-20],'radio');tag('oleak');tag('ovic')},
    od_ign(){walk(A.tf,[[-55.2,-10.6]],3.2,()=>at(A.tf,-55.2,-10.6,[-52,-13],'point'));A.tf.g.position.set(-61,0,-10.4)},
    od_evac(){at(A.bv,55.2,166.6,[60,160],'radio')},od_bqd(){at(A.dcs,-38,-30.7,[-38,-33],'radio')},od_notify(){at(A.dcs,-38,-30.7,[-38,-33],'radio')},od_esd(){at(A.dcs,-38.7,-27,[-40,-27])},
    od_count(){for(let i=2;i<6;i++)at(A.c[i],243+(i%2)*1.5,-22+i*1.1,[249,-17.4]);at(A.bv2,248,-17.8,[243,-19],'radio')},
    od_elec(){at(A.mcc,78.2,-33.1,[78.2,-35])},od_pump(){at(A.mcc,68.6,-116.6,[68.6,-119])},od_ship(){at(A.jetty,-22.7,-168.9,[0,-190],'radio')},od_ready(){at(A.jetty,-22.7,-168.9,[0,-190],'radio')},
    od_rescue(){ngoi();at(A.p[4],-66.6,-16.4,[-71,-17]);at(A.p[5],-65.8,-14.8,[-71,-17]);at(A.at,-65,-17.6,[-71,-17]);at(A.y[0],-57.1,-19.5,[-66,-17]);at(A.y[1],-54.8,-19.7,[-66,-17])},
    od_inh(){sau()},od_eye(){sau()},od_skin(){sau()},
    od_team(){at(A.h[0],-64.8,-12.8,[-60,-9],'idle');at(A.h[1],-66.2,-13.6,[-60,-9],'idle')},
    od_deploy(){truckW.on=truckP.on=true;at(A.p[6],-58,-3.8,[-54,2],'radio')},
    od_recon(){hide(A.tf);at(A.r1,-66.4,-18.2,[-75,-20]);at(A.r2,-65.6,-19.8,[-75,-20])},od_iso(){at(A.r1,-73.9,-18.7,[-75.6,-20.4],'point');at(A.r2,-73.6,-22.3,[-76,-20.4],'radio')},
    od_dike(){hide(A.r1,A.r2);at(A.p[4],-72.8,-16.6,[-76,-18.8],'work');at(A.p[5],-73.4,-20.2+1.6,[-76,-19],'idle');at(A.p[6],-70.8,-14.8,[-76,-18],'radio')},
    od_suck(){hide(A.p[4],A.p[5],...A.h);suck.visible=true;at(A.hm[0],-73.7,-15.8,[-74.8,-14.6]);at(A.hm[1],-75.9,-15.2,[-77,-18]);A.p[6].g.visible=false},
    od_absorb(){suck.visible=true;at(A.hm[0],-73.7,-16.4,[-77,-19]);at(A.hm[1],-78.6,-15.6,[-77,-19])},
    od_wind(){at(A.dcs,-29,-30.7,[-29,-33],'work')},od_spray(){hide(...A.hm);team();at(A.p[6],-62.8,-12.6,[-70,-18],'radio')},
    od_cloud(){at(A.dcs,-38,-30.7,[-38,-33],'radio')},od_support(){at(A.bv,55.4,163.6,[60,176],'point');ext.forEach((t,i)=>{t.g.position.set(60,0,216+i*14);t.g.rotation.y=PI})},
    od_check(){K.odisp.to=1;K.ofog.to=.2;at(A.r1,-73.9,-18.4,[-76,-20.4]);at(A.r2,-73.8,-22.4,[-76,-20.4])},od_deodor(){K.ofog.to=0;hide(A.r2);HO.forEach(h=>h.to=0);at(A.r1,-73.2,-17,[-77,-19.2]);spr.visible=true},
    od_secure(){spr.visible=false;hide(A.r1);at(A.bv,-70,-12.4,[-77,-18]);at(A.bv2,-84,-12.4,[-80,-18])}},
  ACT:{
    od_detect(){},od_ign(){K.ogrind.to=0;A.c[0].pose='idle'},od_evac(){},od_bqd(){},od_notify(){},od_count(){A.bv2.pose='radio'},od_esd(){A.dcs.pose='work';late(()=>A.dcs.pose='radio',1500)},od_elec(){},od_pump(){},od_ship(){},od_ready(){},
    od_rescue(){walk(A.p[4],[[-72.2,-16.2]],2.8);walk(A.p[5],[[-72.3,-17.9]],2.8);late(()=>{hide(A.v);cang.visible=true;cang.position.set(-72.6,0,-17);cang.rotation.y=PI/2;A.v.g.visible=false;at(nan,0,0);nan.g.visible=true;
      const dich=[[-66,-17],[-58.6,-18.4]];drive(cang,dich,2.4);walk(A.at,[[-66,-20.2],[-60.4,-21.2]],2.4);A.p[4].follow=[cang,1.5];A.p[5].follow=[cang,-1.5]},2300)},
    od_inh(){A.y[0].pose='work';A.y[1].pose='radio'},od_eye(){K.orua.to=1;late(()=>{K.orua.to=0;band.visible=true},4200)},od_skin(){K.orua.to=1;A.y[1].pose='work';late(()=>K.orua.to=0,6500)},
    od_team(){at(A.h[0],-61.6,-9.8,[-56,-6],'idle');at(A.h[1],-60.2,-9.4,[-56,-6],'radio')},
    od_deploy(){hide(...A.p.slice(0,6));for(const [t,x] of[[truckW,2],[truckP,18]]){t.g.position.set(x,0,1);t.g.rotation.y=-PI/2}drive(truckW,[[-62,1]],13);drive(truckP,[[-46,1]],12);tag('owater');tag('opow')},
    od_recon(){walk(A.r1,[[-73.9,-18.7]],1.9,()=>at(A.r1,-73.9,-18.7,[-76,-20.4],'point'));walk(A.r2,[[-73.4,-18]],1.8,()=>at(A.r2,-72.4,-17.6,[-76,-20.4],'radio'));tag('orec')},
    od_iso(){A.r1.pose='work';K.oleak.to=0;tag('oleak',true,'Đã cô lập')},od_dike(){K.odike.to=1;A.p[5].pose='work';tag('orec',false);tag('odike')},
    od_suck(){A.hm[0].pose='work';A.hm[1].pose='support';HO[2].to=HO[3].to=1;K.opool.to=.16;K.opool.rate=.055;tag('osuck')},od_absorb(){A.hm[0].pose=A.hm[1].pose='work';HO[2].to=HO[3].to=0;K.opad.to=1;K.opool.to=0;tag('opad')},
    od_wind(){A.dcs.pose='radio';tag('owind')},od_spray(){HO[0].to=HO[1].to=1;K.ofog.to=1;K.odisp.to=1;tag('ospray')},od_cloud(){},
    od_support(){ext.forEach((t,i)=>drive(t,[[60,104],[14,95],[10,80],[10,6],[4,1],[-26+i*13,1]],15));A.x.forEach((h,i)=>at(h,-43+i*1.3,-9.4,[-46,-12]))},
    od_check(){A.r1.pose='work';A.r2.pose='radio'},od_deodor(){A.r1.pose='nozzle';K.omui.to=1;tag('opad',false);K.opad.to=0},od_secure(){K.omui.to=0;tape.visible=true;tag('ospray',false)}},
  EV:{od_intro(){},od_confirm(){},od_contract(){walk(A.c[0],[[-49,-9.4],[-28,-8]],1.7);walk(A.c[1],[[-47,-8.4],[-26,-7]],1.7);walk(A.h[0],[[-61.6,-9.8]],1.5);walk(A.h[1],[[-60.2,-9.4]],1.4)},
    od_hand(){at(A.ch,-47.2,-11,[-45.4,-12],'radio');at(A.ch2,-45,-10.8,[-47,-12]);hide(A.v,...A.y,A.at);tag('ovic',false)},od_safe(){A.ch.pose='radio'},od_end(){}},
  SPK:{tc:A.tc,ch:A.ch,tf:A.tf,dcs:A.dcs,jetty:A.jetty,mcc:A.mcc,pccc:A.p[6],bv:A.bv,htsx:A.h[1],yt:A.y[1]}}}
// băng hai mắt sau khi rửa
const band=new THREE.Mesh(new THREE.CylinderGeometry(.462,.45,.17,36,1,true),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9}));band.position.set(0,-.075,.012);band.visible=false;A.v.head.add(band);
// người nằm trên cáng
const nan=human(HT);cang.add(nan.g);nan.lie=true;
export const vic=()=>cang.visible?cang.position.x:A.v.g.position.x;
