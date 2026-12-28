import {S,CASES,setCase,SERIES_GO,PHASES,WHO,ACK,WRONG,clips} from './cases.js';
import * as snd from './snd.js';
import * as st from './stage.js';
import {results} from './result.js';
import {flush,demTruy} from './store.js';
const $=id=>document.getElementById(id),cfg=window.DRILL_CONFIG,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const body=document.body,panel=$('panel'),STOP=Symbol('dừng');
let run=0,g=null;
// mã thiết bị không bị ngắt dòng
export const rich=(e,t)=>{e.replaceChildren(...t.split(/([A-Z]{2,}(?:-[A-Z0-9]+)+(?: A\/B| M[AB])?|\d+ giây|\d+(?:,\d+)? tấn\/giờ)/).filter(Boolean).map((x,i)=>/^([A-Z]{2,}-|\d)/.test(x)?el('span','nb',x):x));return e};
const wait=ms=>new Promise(r=>setTimeout(r,TEST?Math.min(ms,20):ms));
const cmd=o=>o.clip||o.q+'_cmd',bao=o=>o.rep.clip||o.q+'_rep',L_=i=>S.SERIES[i].clip||S.loat+i;
const chk=id=>{if(id!==run)throw STOP};
export const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
const now=()=>g&&g.t0?(performance.now()-g.t0)/1000:0;

// ---------- khung nhìn thật sau khi trừ các bảng ----------
function measure(){const W=innerWidth,H=innerHeight,top=$('bar').offsetHeight+$('board').firstElementChild.offsetHeight,v=st.view,side=matchMedia('(orientation:landscape),(min-width:820px)').matches;
  const r=(body.classList.contains('s-start')?$('start'):panel).getBoundingClientRect();
  if(body.classList.contains('s-start')&&side)Object.assign(v,{x:r.right,y:top,w:W-r.right,h:H-top});
  else if(side)Object.assign(v,{x:0,y:top,w:r.width?r.left:W,h:H-top});
  else Object.assign(v,{x:0,y:top,w:W,h:Math.max(70,(r.height?r.top:H)-top)})}
const ro=new ResizeObserver(measure);ro.observe(panel);ro.observe($('start'));ro.observe($('board').firstElementChild);addEventListener('resize',measure);

// ---------- bảng bộ đàm ----------
function say(who,txt){const w=WHO[who];panel.style.setProperty('--c',w.col);$('who').textContent=w.name;rich($('txt'),txt)}
function clear(){panel.classList.remove('ask','done');$('opts').replaceChildren();$('why').hidden=true;$('hint').hidden=true;$('hint').className='';$('timer').hidden=true;panel.scrollTop=0}
function hint(t,bad){$('hint').hidden=!t;$('hint').className=bad?'bad':'';$('hint').textContent=t||''}
function log(who,txt){g.log.push({t:now(),who,txt})}
async function voice(id){panel.classList.add('talk');await snd.play(id);panel.classList.remove('talk')}
async function line(id,who,txt){const r=run;say(who,txt);log(who,txt);st.talk(who);await voice(id);st.talk(null);chk(r)}

function phase(p,t){const n=PHASES[p].split(' · ')[0];$('t2').textContent=n;$('phase').replaceChildren(el('span','ph',n+': '),t)}
// ---------- một lệnh ----------
const shuffle=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function ask(o,par){const r=run;return new Promise((res,rej)=>{
  const ord=shuffle(5),box=$('opts'),tries=[],t0=performance.now();let over=false,rep=0,busy=false,rem=false;
  panel.classList.add('ask');hint('');box.replaceChildren();
  ord.forEach((k,i)=>{const b=el('button','opt');b.type='button';b.dataset.k=k;b.style.animationDelay=i*35+'ms';const s=rich(el('span'),o.opts[k]);b.append(el('b',null,'ABCDE'[i]),s);b.onclick=()=>pick(k,b,s);box.append(b)});
  panel.scrollTop=0;const tm=$('timer');tm.hidden=false;tm.className='';
  const sec=()=>(performance.now()-t0)/1000;
  const iv=setInterval(()=>{if(r!==run){clearInterval(iv);return rej(STOP)}const s=sec();tm.textContent=s.toFixed(1).replace('.',',')+' giây';tm.classList.toggle('late',s>cfg.nhanhGiay);
    if(s>=cfg.hetGiay)return end(null);
    if(s>=cfg.nhacLaiGiay*(rep+1)&&!(par&&(busy||snd.talking()))){rep++;if(!busy&&!snd.talking()&&!o.situ)(async()=>{rem=true;panel.classList.add('talk');hint('Trưởng ca nhắc lại lệnh.',true);await snd.play('again');if(!over)await snd.play(cmd(o));if(!over){rem=false;panel.classList.remove('talk')}})()}},100);
  function end(k){over=true;clearInterval(iv);panel.classList.remove('talk');if(!par||busy||rem)snd.stop();[...box.children].forEach(b=>{b.disabled=true;if(+b.dataset.k===0){b.classList.add('ok');b.lastChild.prepend(el('em',null,k===0?`Đúng, ${sec().toFixed(1).replace('.',',')} giây`:'Đáp án đúng'))}});panel.classList.add('done');
    res({ok:k===0,tries,time:sec()})}
  async function pick(k,b,s){if(over||sec()<.25)return;tries.push(k);if(k===0)return end(0);
    b.disabled=true;b.classList.add('no');s.prepend(el('em',null,'Sai'));const m=WRONG[(tries.length-1)%WRONG.length];log('tc',m.txt);g.ans.wrong=(g.ans.wrong||0)+1;
    hint(tries.length>1?'Gợi ý: '+o.why.split('. ')[0].replace(/\.$/,'')+'.':m.txt,true);panel.scrollTop=0;
    if(tries.length>=4)return end(null);
    busy=true;panel.classList.add('talk');await snd.play('wrong_'+(tries.length-1)%WRONG.length);if(!over)panel.classList.remove('talk');busy=false}
})}
function grade(a){const c=cfg,n=a.tries.length;if(!a.ok)return 0;const base=c.diemDung[n-1]||0;return Math.round(base+(n===1?c.diemTocDo*Math.max(0,Math.min(1,(c.chamGiay-a.time)/(c.chamGiay-c.nhanhGiay))):0))}
function why(o){$('why').hidden=false;rich($('why').children[0],'Đáp án đúng: '+o.opts[0]);rich($('why').children[1],o.why);$('why').children[2].textContent='Nguồn: '+o.src}
async function order(o){const r=run,mine=g.role==='all'||g.role===o.role,i=S.ORDERS.indexOf(o);
  phase(o.ph,`Lệnh ${i+1}/${S.ORDERS.length}`);$('prog').style.transform=`scaleX(${(i+.3)/S.ORDERS.length})`;
  clear();st.PRE[o.q]&&st.PRE[o.q]();st.shot(o.loc);
  if(mine||!o.situ){hint(mine?'Nghe hết lệnh, 5 phương án sẽ hiện ra.':'');await line(cmd(o),o.who,o.txt)}
  let a=null;
  if(mine){a=await ask(o);chk(r);a.q=o.q;a.pts=grade(a);g.ans.push(a);log(o.role,a.ok?`Chọn đúng${a.tries.length>1?' ở lần '+a.tries.length:''}: ${o.opts[0]}`:'Không phản hồi đúng. Kíp trực thực hiện thay.');await wait(a.tries.length===1&&a.ok?900:1500);chk(r)}
  const late=a&&!(a.ok&&a.tries.length===1);
  clear();
  if(late)why(o);
  const key=st.KEY[o.q];if(key)key();
  if(!o.noack)await line('ack_'+o.role,o.role,ACK[o.role].txt);
  if(key){await wait(700);chk(r)}
  st.ACT[o.q]&&st.ACT[o.q]();st.shot(o.fxshot||o.loc);
  await line(bao(o),o.rep.who,o.rep.txt);
  await wait(late?3500:1100);chk(r)}

// ---------- loạt lệnh, các vị trí làm song song ----------
const cell=(k,s)=>st.cell(S.OF[k]||k,s);
let xong=new Set(),bd={},radio=[],rtok=0;
function board(mine){const ul=$('board').firstElementChild;bd={};xong=new Set();const CHIP=S.CHIP,ks=Object.keys(CHIP);ul.style.setProperty('--n',ks.length);ul.classList.toggle('hep',ks.length>5);ul.replaceChildren(...ks.map(k=>{const li=el('li',mine(k)?'me':''),n=S.PAR_ORDER.filter(q=>Q(q).role===k).length,s=el('span');bd[k]={li,s,n,d:0};li.append(el('b',null,CHIP[k]),s);chip(k);return li}));$('cap').hidden=true;$('board').hidden=false;measure()}
function chip(k,c){const b=bd[k];if(c)b.li.classList.add(c);b.s.textContent=b.d>=b.n?'Xong':Object.keys(bd).length>5||$('board').firstElementChild.classList.contains('hep')?`${b.d}/${b.n}`:`${b.d}/${b.n} việc`;b.li.classList.toggle('ok',b.d>=b.n)}
const Q=q=>S.ORDERS.find(o=>o.q===q);
// báo cáo qua bộ đàm chạy nền; bận quá lâu thì chỉ ghi vào nhật ký
function radioIn(o,own){log(o.rep.who,o.rep.txt);radio.push({o,own,t:performance.now()});if(radio.length===1&&!radio.on)pump()}
async function pump(){const tk=rtok,q=radio;q.on=true;
  while(q.length&&tk===rtok){const m=q[0];
    if(performance.now()-m.t>(m.own?12000:6000)){q.shift();continue}if(snd.talking()){await wait(200);if(TEST)await wait(20);continue}
    q.shift();const w=WHO[m.o.rep.who];$('cap').replaceChildren(el('b',null,w.short+': '),rich(el('span'),m.o.rep.txt));$('cap').style.setProperty('--c',w.col);$('cap').hidden=false;bd[m.o.role].li.classList.add('say');st.talk(m.o.rep.who);
    await snd.play(bao(m.o));if(tk!==rtok)return;st.talk(null);bd[m.o.role].li.classList.remove('say');$('cap').hidden=true}
  q.on=false}
const quiet=async()=>{const r=run;while(radio.length||radio.on||snd.talking()){await wait(120);if(TEST)await wait(20);chk(r)}};
function parEnd(){rtok++;radio=[];$('board').hidden=true;$('cap').hidden=true;st.split(null);measure()}
function finished(o){const b=bd[o.role];b.d++;xong.add(o.q);chip(o.role);$('prog').style.transform=`scaleX(${(S.ORDERS.findIndex(x=>x.par)+Object.values(bd).reduce((s,x)=>s+x.d,0))/S.ORDERS.length})`}
// việc chỉ làm được sau việc của vị trí khác, ví dụ sơ cứu sau khi người bị nạn được đưa ra
const den=async o=>{const r=run;while(o.after&&!xong.has(o.after)){await wait(150);if(TEST)await wait(20);chk(r)}};
// vị trí do máy đóng vai
async function auto(k,i){const r=run,L=S.PAR_ORDER.map(Q).filter(o=>o.role===k);await wait(1200+i*1300);
  for(const o of L){chk(r);await den(o);st.PRE[o.q]&&st.PRE[o.q]();cell(k,o.loc);await wait(k==='dcs'?2300:4200);chk(r);
    st.QUIET[o.q]&&st.QUIET[o.q]();st.ACT[o.q]&&st.ACT[o.q]();cell(k,o.fxshot||o.loc);await wait(o.lau||(k==='dcs'?2900:4300));chk(r);finished(o);radioIn(o)}}
async function mission(o,i,n){const r=run;phase(2,n>5&&g.role==='all'?`Song song, việc ${i+1}/${n}`:`Việc của bạn ${i+1}/${n}`);clear();
  if(o.after&&!xong.has(o.after)){const t=Q(o.after);st.shot(t.fxshot||t.loc);say('tc',`Chờ ${WHO[t.role].name} đưa người bị nạn ra khu vực an toàn.`);await den(o);await wait(600);chk(r)}
  st.PRE[o.q]&&st.PRE[o.q]();st.shot(o.loc,g.role==='all'||!i);say('tc',o.txt);hint(WHO[o.role].name+' thực hiện.');await wait(900);chk(r);
  const a=await ask(o,true);chk(r);a.q=o.q;a.pts=grade(a);g.ans.push(a);log(o.role,a.ok?`Chọn đúng${a.tries.length>1?' ở lần '+a.tries.length:''}: ${o.opts[0]}`:'Không phản hồi đúng. Kíp trực thực hiện thay.');
  const late=!(a.ok&&a.tries.length===1);await wait(late?1500:900);chk(r);clear();say(o.role,ACK[o.role].txt);if(late)why(o);
  const key=st.KEY[o.q];if(key){key();await wait(1900);chk(r)}
  st.ACT[o.q]&&st.ACT[o.q]();st.shot(o.fxshot||o.loc);cell(o.role,o.fxshot||o.loc);if(o.lau){await wait(o.lau);chk(r)}say(o.rep.who,o.rep.txt);finished(o);radioIn(o,true);await wait(late?5000:2600);chk(r)}
async function batch(){const r=run,all=S.PAR_ORDER.map(Q),mine=k=>g.role==='all'||g.role===k,L=all.filter(o=>mine(o.role)),{SERIES,CHIP,CELL}=S,con=S.FLOW.find(f=>f.ev&&f.par);
  parEnd();phase(2,'Trưởng ca ra loạt lệnh');clear();board(mine);
  for(let i=0;i<SERIES.length;i++){const s=SERIES[i],first=all.find(o=>o.role===s.to);clear();hint(L.length?'Nghe hết loạt lệnh, việc của bạn hiện ra ngay sau đó.':'Nghe trưởng ca giao việc cho từng vị trí.');
    st.PRE[first.after||first.q]();if(!first.after)cell(s.to,first.loc);st.shot(first.loc,true);chip(s.to,'on');await line(L_(i),'tc',s.txt||Q(s.clip.replace('_cmd','')).txt);await wait(150);chk(r)}
  const k0=L.length&&g.role!=='all'?g.role:'dcs';clear();await line('ack_'+k0,k0,ACK[k0].txt);
  // mọi vị trí bắt đầu cùng lúc
  phase(2,'Cùng thực hiện');st.EV[con.ev]();st.cell('ct',con.shot);st.split(CELL);let left=0;
  Object.keys(CHIP).filter(k=>!mine(k)).forEach((k,i)=>{left++;auto(k,i).then(()=>left--,e=>{if(e!==STOP)throw e})});
  await line('loat_go','tc',SERIES_GO.txt);await wait(1800);chk(r);
  if(L.length){st.split(null);for(let i=0;i<L.length;i++)await mission(L[i],i,L.length);st.split(CELL)}
  phase(2,'Cùng thực hiện');clear();say('tc','Trưởng ca theo dõi, chờ các vị trí báo cáo hoàn thành.');const cl=async()=>{await quiet();await line(con.lines[0].clip||con.ev+'_0',con.lines[0].who,con.lines[0].txt)};
  if(L.length)await cl();
  if(left){clear();say('tc','Trưởng ca theo dõi, chờ các vị trí báo cáo hoàn thành.');while(left){await wait(150);if(TEST)await wait(20);chk(r)}}
  if(!L.length)await cl();await quiet();await wait(500);chk(r);parEnd()}
async function event(f){const r=run;phase(f.ph,PHASES[f.ph].split(' · ')[1]);clear();st.EV[f.ev]&&st.EV[f.ev]();st.shot(f.shot);
  for(let i=0;i<f.lines.length;i++){await line(f.lines[i].clip||`${f.ev}_${i}`,f.lines[i].who,f.lines[i].txt);await wait(350);chk(r)}
  if(f===S.FLOW[0]){g.t0=performance.now();g.start=new Date();$('clock').hidden=false}
  if(f.ev==='outside')await wait(3500);chk(r)}

// ---------- vòng đời bài diễn tập ----------
let lock=null;const awake=async()=>{try{lock=await navigator.wakeLock.request('screen')}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&body.classList.contains('s-run'))awake()});
async function drill(info){const r=++run;g={...info,log:[],ans:[],t0:0};window.__g=TEST?g:undefined;
  body.className='ready s-run';parEnd();$('res').hidden=true;$('bLog').hidden=false;$('clock').hidden=true;$('prog').style.transform='scaleX(0)';st.reset();st.start();awake();measure();
  try{let par=false;for(const f of S.FLOW){if(f.par){if(!par){par=true;await batch()}}else f.q?await order(f):await event(f)}
    $('prog').style.transform='scaleX(1)';g.total=now();finish()}
  catch(e){if(e!==STOP)throw e}}
function finish(){run++;parEnd();st.halt();snd.stop();lock&&lock.release().catch(()=>{});$('bLog').hidden=true;$('log').hidden=true;$('phase').textContent='Kết quả';body.className='ready s-res';scrollTo(0,0);
  results($('res'),g,()=>drill({thu:g.thu,role:g.role}),home)}
function home(){run++;parEnd();st.halt();snd.stop();$('log').hidden=true;$('bLog').hidden=true;$('clock').hidden=true;$('res').hidden=true;$('phase').textContent=S.noi;$('prog').style.transform='scaleX(0)';body.className='ready s-start';st.reset();measure()}
setInterval(()=>{if(g&&g.t0&&body.classList.contains('s-run'))$('clock').lastChild.textContent=mmss(now())},250);

// ---------- màn hình đầu ----------
let nap=0;const dem={};
function chonSC(k){setCase(k);const box=$('roles'),n=k=>k==='all'?S.ORDERS.length:S.ORDERS.filter(o=>o.role===k).length,cu=(document.querySelector('[name=role]:checked')||{}).value;box.replaceChildren();
 for(const k of['all',...S.ROLE_KEYS]){const l=el('label','role'),i=el('input');i.type='radio';i.name='role';i.value=k;i.checked=k===(S.ROLE_KEYS.includes(cu)?cu:'all');l.append(i,el('b',null,k==='all'?'Toàn ca':WHO[k].name),el('i',null,n(k)+' lệnh'),el('small',null,S.ROLE_DESC[k]));box.append(l)}
 $('t1').textContent=S.tua;$('phase').textContent=S.noi;document.querySelectorAll('[data-sc]').forEach(e=>e.hidden=e.dataset.sc!==S.k);
 const m=++nap,het=()=>m===nap&&($('load').textContent='Nên đeo tai nghe hoặc mở loa. Có thể xoay ngang điện thoại để xem rộng hơn.');if(dem[S.k])het();else{const key=S.k;snd.preload(clips().map(c=>c.id),p=>{if(p>=1)dem[key]=1;if(m!==nap)return;p<1?$('load').textContent=`Đang tải giọng bộ đàm, ${Math.round(p*100)}%`:het()})}}
{for(const k in CASES)$('n_'+k).textContent=CASES[k].ORDERS.length+' lệnh';
 const c=cfg,ul=el('ul');[`Mỗi lệnh tối đa ${c.diemDung[0]+c.diemTocDo} điểm. Điểm cuối là trung bình các lệnh đã trả lời.`,`Chọn đúng lần 1 được ${c.diemDung[0]} điểm, lần 2 được ${c.diemDung[1]}, lần 3 được ${c.diemDung[2]}.`,`Đúng ngay lần 1 trong ${c.nhanhGiay} giây được cộng đủ ${c.diemTocDo} điểm tốc độ, giảm dần về 0 ở giây ${c.chamGiay}.`,`Đồng hồ phản ứng chạy khi trưởng ca nói xong. Ở giai đoạn xử lý ban đầu, đồng hồ chạy khi từng việc của bạn hiện ra. Quá ${c.hetGiay} giây tính là không phản hồi.`,`Từ ${c.xuatSac} điểm là Xuất sắc, từ ${c.dat} điểm là Đạt.`].forEach(t=>ul.append(el('li',null,t)));$('rule').append(ul);
 try{localStorage.removeItem('dtlng')}catch(e){}}
const chon=n=>document.querySelector(`[name=${n}]:checked`).value;
$('form').addEventListener('submit',e=>{e.preventDefault();snd.unlock();document.activeElement&&document.activeElement.blur();drill({thu:chon('mode')==='thu',role:chon('role')})});
$('test').onclick=async()=>{const b=$('test');if(snd.talking())return snd.stop();snd.unlock();b.textContent='Đang phát, bấm để dừng';await snd.play(S.k==='od'?'od_alarm_0':'alarm_0');b.textContent='Nghe thử bộ đàm'};
$('skip').onclick=()=>snd.stop();
$('bSnd').onclick=()=>{const m=!snd.S.muted();snd.mute(m);$('bSnd').setAttribute('aria-pressed',m);$('bSnd').setAttribute('aria-label',m?'Bật tiếng':'Tắt tiếng')};
$('bLog').onclick=()=>{const ol=$('logL');ol.replaceChildren(...[...g.log].reverse().map(l=>{const li=el('li'),d=el('div');d.append(el('b',null,WHO[l.who].name),l.txt);li.append(el('time',null,mmss(l.t)),d);return li}));$('log').hidden=false;$('log').scrollTop=0;$('logX').focus()};
$('logX').onclick=()=>{$('log').hidden=true;$('bLog').focus()};
$('quit').onclick=home;
addEventListener('keydown',e=>{if(e.key==='Escape')$('log').hidden=true;const i='abcde'.indexOf(e.key.toLowerCase());if(i>=0&&body.classList.contains('s-run')&&!e.ctrlKey&&!e.metaKey){const b=$('opts').children[i];b&&!b.disabled&&b.click()}});
document.querySelectorAll('[name=sc]').forEach(i=>i.onchange=()=>{if(i.checked){chonSC(i.value);st.reset()}});
chonSC(document.querySelector('[name=sc]:checked').value);
document.fonts.ready.finally(()=>{st.reset();measure();st.go();requestAnimationFrame(()=>requestAnimationFrame(()=>body.classList.add('ready')))});
// phiếu chưa nộp được của lần trước
flush();addEventListener('online',flush);demTruy();
if(TEST){window.__st=st;window.__FLOW=()=>S.FLOW}
