import {FLOW,ORDERS,PHASES,WHO,ACK,WRONG,AGAIN,ROLE_KEYS,ROLE_DESC,clips} from './scenario.js';
import * as snd from './snd.js';
import * as st from './stage.js';
import {results} from './result.js';
const $=id=>document.getElementById(id),cfg=window.DRILL_CONFIG,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const body=document.body,panel=$('panel'),STOP=Symbol('dừng');
let run=0,g=null;
// mã thiết bị không bị ngắt dòng
export const rich=(e,t)=>{e.replaceChildren(...t.split(/([A-Z]{2,}(?:-[A-Z0-9]+)+(?: A\/B| M[AB])?|\d+ giây|\d+(?:,\d+)? tấn\/giờ)/).filter(Boolean).map((x,i)=>/^([A-Z]{2,}-|\d)/.test(x)?el('span','nb',x):x));return e};
const wait=ms=>new Promise(r=>setTimeout(r,TEST?Math.min(ms,20):ms));
const chk=id=>{if(id!==run)throw STOP};
export const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
const now=()=>g&&g.t0?(performance.now()-g.t0)/1000:0;

// ---------- khung nhìn thật sau khi trừ các bảng ----------
function measure(){const W=innerWidth,H=innerHeight,top=$('bar').offsetHeight,v=st.view,side=matchMedia('(orientation:landscape),(min-width:820px)').matches;
  const r=(body.classList.contains('s-start')?$('start'):panel).getBoundingClientRect();
  if(body.classList.contains('s-start')&&side)Object.assign(v,{x:r.right,y:top,w:W-r.right,h:H-top});
  else if(side)Object.assign(v,{x:0,y:top,w:r.width?r.left:W,h:H-top});
  else Object.assign(v,{x:0,y:top,w:W,h:Math.max(70,(r.height?r.top:H)-top)})}
const ro=new ResizeObserver(measure);ro.observe(panel);ro.observe($('start'));addEventListener('resize',measure);

// ---------- bảng bộ đàm ----------
function say(who,txt){const w=WHO[who];panel.style.setProperty('--c',w.col);$('who').textContent=w.name;rich($('txt'),txt)}
function clear(){panel.classList.remove('ask','done');$('opts').replaceChildren();$('why').hidden=true;$('hint').hidden=true;$('hint').className='';$('timer').hidden=true;panel.scrollTop=0}
function hint(t,bad){$('hint').hidden=!t;$('hint').className=bad?'bad':'';$('hint').textContent=t||''}
function log(who,txt){g.log.push({t:now(),who,txt})}
async function voice(id){panel.classList.add('talk');await snd.play(id);panel.classList.remove('talk')}
async function line(id,who,txt){const r=run;say(who,txt);log(who,txt);await voice(id);chk(r)}

function phase(p,t){const n=PHASES[p].split(' · ')[0];$('t2').textContent=n;$('phase').replaceChildren(el('span','ph',n+': '),t)}
// ---------- một lệnh ----------
const shuffle=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function ask(o){const r=run;return new Promise((res,rej)=>{
  const ord=shuffle(5),box=$('opts'),tries=[],t0=performance.now();let over=false,rep=0,busy=false;
  panel.classList.add('ask');hint('');box.replaceChildren();
  ord.forEach((k,i)=>{const b=el('button','opt');b.type='button';b.dataset.k=k;b.style.animationDelay=i*35+'ms';const s=rich(el('span'),o.opts[k]);b.append(el('b',null,'ABCDE'[i]),s);b.onclick=()=>pick(k,b,s);box.append(b)});
  panel.scrollTop=0;const tm=$('timer');tm.hidden=false;tm.className='';
  const sec=()=>(performance.now()-t0)/1000;
  const iv=setInterval(()=>{if(r!==run){clearInterval(iv);return rej(STOP)}const s=sec();tm.textContent=s.toFixed(1).replace('.',',')+' giây';tm.classList.toggle('late',s>cfg.nhanhGiay);
    if(s>=cfg.hetGiay)return end(null);
    if(s>=cfg.nhacLaiGiay*(rep+1)){rep++;if(!busy&&!snd.talking()&&!o.situ)(async()=>{panel.classList.add('talk');hint('Trưởng ca nhắc lại lệnh.',true);await snd.play('again');if(!over)await snd.play(o.q+'_cmd');panel.classList.remove('talk')})()}},100);
  function end(k){over=true;clearInterval(iv);panel.classList.remove('talk');snd.stop();[...box.children].forEach(b=>{b.disabled=true;if(+b.dataset.k===0){b.classList.add('ok');b.lastChild.prepend(el('em',null,k===0?`Đúng, ${sec().toFixed(1).replace('.',',')} giây`:'Đáp án đúng'))}});panel.classList.add('done');
    res({ok:k===0,tries,time:sec()})}
  async function pick(k,b,s){if(over||sec()<.25)return;tries.push(k);if(k===0)return end(0);
    b.disabled=true;b.classList.add('no');s.prepend(el('em',null,'Sai'));const m=WRONG[(tries.length-1)%WRONG.length];log('tc',m.txt);g.ans.wrong=(g.ans.wrong||0)+1;
    hint(tries.length>1?'Gợi ý: '+o.why.split('. ')[0].replace(/\.$/,'')+'.':m.txt,true);panel.scrollTop=0;
    if(tries.length>=4)return end(null);
    busy=true;panel.classList.add('talk');await snd.play('wrong_'+(tries.length-1)%WRONG.length);if(!over)panel.classList.remove('talk');busy=false}
})}
function grade(a){const c=cfg,n=a.tries.length;if(!a.ok)return 0;const base=c.diemDung[n-1]||0;return Math.round(base+(n===1?c.diemTocDo*Math.max(0,Math.min(1,(c.chamGiay-a.time)/(c.chamGiay-c.nhanhGiay))):0))}
async function order(o){const r=run,mine=g.role==='all'||g.role===o.role,i=ORDERS.indexOf(o);
  phase(o.ph,`Lệnh ${i+1}/${ORDERS.length}`);$('prog').style.transform=`scaleX(${(i+.3)/ORDERS.length})`;
  clear();st.PRE[o.q]&&st.PRE[o.q]();st.shot(o.loc);
  if(mine||!o.situ){hint(mine?'Nghe hết lệnh, 5 phương án sẽ hiện ra.':'');await line(o.q+'_cmd',o.who,o.txt)}
  let a=null;
  if(mine){a=await ask(o);chk(r);a.q=o.q;a.pts=grade(a);g.ans.push(a);log(o.role,a.ok?`Chọn đúng${a.tries.length>1?' ở lần '+a.tries.length:''}: ${o.opts[0]}`:'Không phản hồi đúng. Kíp trực thực hiện thay.');await wait(a.tries.length===1&&a.ok?900:1500);chk(r)}
  const late=a&&!(a.ok&&a.tries.length===1);
  clear();
  if(late){$('why').hidden=false;rich($('why').children[0],'Đáp án đúng: '+o.opts[0]);rich($('why').children[1],o.why);$('why').children[2].textContent='Nguồn: '+o.src}
  const key=st.KEY[o.q];if(key)key();
  if(!o.noack)await line('ack_'+o.role,o.role,ACK[o.role].txt);
  if(key){await wait(700);chk(r)}
  st.ACT[o.q]&&st.ACT[o.q]();st.shot(o.fxshot||o.loc);
  await line(o.q+'_rep',o.rep.who,o.rep.txt);
  await wait(late?3500:1100);chk(r)}
async function event(f){const r=run;phase(f.ph,PHASES[f.ph].split(' · ')[1]);clear();st.EV[f.ev]&&st.EV[f.ev]();st.shot(f.shot);
  for(let i=0;i<f.lines.length;i++){await line(`${f.ev}_${i}`,f.lines[i].who,f.lines[i].txt);await wait(350);chk(r)}
  if(f.ev==='intro'){g.t0=performance.now();g.start=new Date();$('clock').hidden=false}
  if(f.ev==='outside')await wait(3500);chk(r)}

// ---------- vòng đời bài diễn tập ----------
let lock=null;const awake=async()=>{try{lock=await navigator.wakeLock.request('screen')}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&body.classList.contains('s-run'))awake()});
async function drill(info){const r=++run;g={...info,log:[],ans:[],t0:0};window.__g=TEST?g:undefined;
  body.className='ready s-run';$('res').hidden=true;$('bLog').hidden=false;$('clock').hidden=true;$('prog').style.transform='scaleX(0)';st.reset();st.start();awake();measure();
  try{for(const f of FLOW){f.q?await order(f):await event(f)}
    $('prog').style.transform='scaleX(1)';g.total=now();finish()}
  catch(e){if(e!==STOP)throw e}}
function finish(){run++;st.halt();snd.stop();lock&&lock.release().catch(()=>{});$('bLog').hidden=true;$('log').hidden=true;$('phase').textContent='Kết quả';body.className='ready s-res';scrollTo(0,0);
  results($('res'),g,()=>drill({name:g.name,unit:g.unit,role:g.role}),home)}
function home(){run++;st.halt();snd.stop();$('log').hidden=true;$('bLog').hidden=true;$('clock').hidden=true;$('res').hidden=true;$('phase').textContent='Kho cảng LNG';$('prog').style.transform='scaleX(0)';body.className='ready s-start';st.reset();measure()}
setInterval(()=>{if(g&&g.t0&&body.classList.contains('s-run'))$('clock').lastChild.textContent=mmss(now())},250);

// ---------- màn hình đầu ----------
{const box=$('roles'),n=k=>k==='all'?ORDERS.length:ORDERS.filter(o=>o.role===k).length;
 for(const k of['all',...ROLE_KEYS]){const l=el('label','role'),i=el('input');i.type='radio';i.name='role';i.value=k;i.checked=k==='all';l.append(i,el('b',null,k==='all'?'Toàn ca':WHO[k].name),el('i',null,n(k)+' lệnh'),el('small',null,ROLE_DESC[k]));box.append(l)}
 const c=cfg,ul=el('ul');[`Mỗi lệnh tối đa ${c.diemDung[0]+c.diemTocDo} điểm. Điểm cuối là trung bình các lệnh đã trả lời.`,`Chọn đúng lần 1 được ${c.diemDung[0]} điểm, lần 2 được ${c.diemDung[1]}, lần 3 được ${c.diemDung[2]}.`,`Đúng ngay lần 1 trong ${c.nhanhGiay} giây được cộng đủ ${c.diemTocDo} điểm tốc độ, giảm dần về 0 ở giây ${c.chamGiay}.`,`Đồng hồ phản ứng chạy khi trưởng ca nói xong. Quá ${c.hetGiay} giây tính là không phản hồi.`,`Từ ${c.xuatSac} điểm là Xuất sắc, từ ${c.dat} điểm là Đạt.`].forEach(t=>ul.append(el('li',null,t)));$('rule').append(ul);
 if(c.tuDongGui)$('load').after(el('p','note','Làm xong, phiếu kết quả gồm họ tên, điểm và các lựa chọn sẽ tự gửi về email người phụ trách.'));
 try{const s=JSON.parse(localStorage.getItem('dtlng')||'{}');$('fn').value=s.name||'';$('fu').value=s.unit||''}catch(e){}}
$('form').addEventListener('submit',e=>{e.preventDefault();const f=$('fn'),name=f.value.trim();$('fnE').hidden=!!name;f.setAttribute('aria-invalid',!name);if(!name)return f.focus();
  snd.unlock();const unit=$('fu').value.trim();try{localStorage.setItem('dtlng',JSON.stringify({name,unit}))}catch(e){}document.activeElement&&document.activeElement.blur();drill({name,unit,role:document.querySelector('[name=role]:checked').value})});
$('fn').addEventListener('input',()=>{$('fnE').hidden=true;$('fn').removeAttribute('aria-invalid')});
$('test').onclick=async()=>{const b=$('test');if(snd.talking())return snd.stop();snd.unlock();b.textContent='Đang phát, bấm để dừng';await snd.play('alarm_0');b.textContent='Nghe thử bộ đàm'};
$('skip').onclick=()=>snd.stop();
$('bSnd').onclick=()=>{const m=!snd.S.muted();snd.mute(m);$('bSnd').setAttribute('aria-pressed',m);$('bSnd').setAttribute('aria-label',m?'Bật tiếng':'Tắt tiếng')};
$('bLog').onclick=()=>{const ol=$('logL');ol.replaceChildren(...[...g.log].reverse().map(l=>{const li=el('li'),d=el('div');d.append(el('b',null,WHO[l.who].name),l.txt);li.append(el('time',null,mmss(l.t)),d);return li}));$('log').hidden=false;$('log').scrollTop=0;$('logX').focus()};
$('logX').onclick=()=>{$('log').hidden=true;$('bLog').focus()};
$('quit').onclick=home;
addEventListener('keydown',e=>{if(e.key==='Escape')$('log').hidden=true;const i='abcde'.indexOf(e.key.toLowerCase());if(i>=0&&body.classList.contains('s-run')&&!e.ctrlKey&&!e.metaKey){const b=$('opts').children[i];b&&!b.disabled&&b.click()}});
snd.preload(clips().map(c=>c.id),p=>{$('load').textContent=p<1?`Đang tải giọng bộ đàm, ${Math.round(p*100)}%`:'Nên đeo tai nghe hoặc mở loa. Có thể xoay ngang điện thoại để xem rộng hơn.'});
document.fonts.ready.finally(()=>{st.reset();measure();st.go();requestAnimationFrame(()=>requestAnimationFrame(()=>body.classList.add('ready')))});
if(TEST){window.__st=st;window.__FLOW=FLOW}
