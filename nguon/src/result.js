// Chấm điểm, phiếu kết quả, nộp về kho
import {ORDERS,WHO} from './scenario.js';
import {mmss,rich} from './main.js';
import {keep,waiting,flush} from './store.js';
const cfg=window.DRILL_CONFIG,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const vn=(x,d=1)=>x.toFixed(d).replace('.',',');
export function summary(g){
  const n=g.ans.length,score=Math.round(g.ans.reduce((s,a)=>s+a.pts,0)/Math.max(1,n)),first=g.ans.filter(a=>a.ok&&a.tries.length===1).length,avg=g.ans.reduce((s,a)=>s+a.time,0)/Math.max(1,n);
  const wrong=g.ans.reduce((s,a)=>s+a.tries.filter(k=>k!==0).length,0);
  return {n,score,first,avg,wrong,rank:score>=cfg.xuatSac?'Xuất sắc':score>=cfg.dat?'Đạt':'Chưa đạt',cls:score>=cfg.xuatSac?'a':score>=cfg.dat?'b':'c',role:g.role==='all'?'Toàn ca':WHO[g.role].name,
    when:g.start.toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'})}}
const verdict=a=>a.ok?(a.tries.length===1?'Đúng ngay':`Đúng ở lần ${a.tries.length}`):a.tries.length?'Không chọn được đáp án đúng':'Không phản hồi';
export function report(g){const s=summary(g),L=[];
  L.push('KẾT QUẢ DIỄN TẬP ỨNG CỨU RÒ RỈ LNG TẠI CẦU CẢNG','',`Họ tên: ${g.name}`);if(g.unit)L.push(`Ca, đơn vị: ${g.unit}`);
  L.push(`Vị trí: ${s.role}`,`Bắt đầu: ${s.when}`,'',`ĐIỂM: ${s.score}/100 (${s.rank})`,`Đúng ngay lần đầu: ${s.first}/${s.n} lệnh`,`Số lần chọn sai: ${s.wrong}`,`Phản ứng trung bình: ${vn(s.avg)} giây`,`Tổng thời gian xử lý: ${mmss(g.total)}`,'','CHI TIẾT TỪNG LỆNH');
  g.ans.forEach((a,i)=>{const o=ORDERS.find(x=>x.q===a.q);L.push(`${i+1}. ${o.name}: ${verdict(a)}, ${vn(a.time)} giây, ${a.pts} điểm`)});
  const bad=g.ans.filter(a=>a.tries.some(k=>k!==0)||!a.ok);
  if(bad.length){L.push('','CÁC LỰA CHỌN SAI');bad.forEach(a=>{const o=ORDERS.find(x=>x.q===a.q);L.push(`- ${o.name}`);a.tries.filter(k=>k!==0).forEach(k=>L.push(`  Đã chọn: ${o.opts[k]}`));L.push(`  Đáp án đúng: ${o.opts[0]}`)})}
  return {subject:`Kết quả diễn tập rò rỉ LNG cầu cảng: ${g.name}, ${s.score}/100`,body:L.join('\n')}}
const slip=(g,s)=>({id:crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12),ten:g.name,donvi:g.unit,vitri:s.role,batdau:g.start.toISOString(),diem:s.score,xeploai:s.rank,dungngay:s.first,solenh:s.n,sai:s.wrong,tb:+s.avg.toFixed(1),tong:Math.round(g.total),
  ct:g.ans.map(a=>{const o=ORDERS.find(x=>x.q===a.q);return {n:o.name,ok:a.ok,t:+a.time.toFixed(1),p:a.pts,s:a.tries.filter(k=>k!==0).map(k=>o.opts[k])}})});
export function results(box,g,again,home){
  const s=summary(g),rp=report(g),p=slip(g,s);box.hidden=false;box.replaceChildren();
  const sum=el('div','sum'),big=el('div','big',s.score);big.append(el('small',null,'/100'));const d=el('div');d.append(el('div','rank '+s.cls,s.rank),el('p',null,[g.name,g.unit,s.role].filter(Boolean).join(', ')),el('p',null,s.when));sum.append(big,d);
  const dl=el('dl');[['Đúng ngay lần đầu',`${s.first}/${s.n} lệnh`],['Số lần chọn sai',s.wrong],['Phản ứng trung bình',vn(s.avg)+' giây'],['Tổng thời gian xử lý',mmss(g.total)]].forEach(([a,b])=>{const w=el('div');w.append(el('dt',null,a),el('dd',null,b));dl.append(w)});
  // nộp kết quả
  const send=el('section','send'),st=el('p','st'),lai=el('button','btn','Nộp lại'),row=el('div','row'),cp=el('button','btn ghost','Sao chép phiếu');
  const giu=keep(p),nop=async()=>{lai.hidden=true;if(!cfg.khoKetQua){st.textContent=giu?'Kho kết quả chưa bật. Phiếu đang giữ trên máy này và sẽ tự nộp khi bạn mở lại trang sau khi kho được bật.':'Kho kết quả chưa bật. Bấm Sao chép phiếu để gửi cho người phụ trách.';return}
    st.textContent='Đang nộp phiếu cho người phụ trách…';await flush();if(waiting(p.id))await flush();const con=waiting(p.id);lai.hidden=!con;st.classList.toggle('ok',!con);
    st.textContent=!con?'Đã nộp phiếu cho người phụ trách.':giu?'Chưa nộp được. Phiếu đang giữ trên máy này và sẽ tự nộp khi bạn mở lại trang lúc có mạng.':'Chưa nộp được. Bấm Nộp lại hoặc Sao chép phiếu để gửi cho người phụ trách.'};
  lai.onclick=nop;st.setAttribute('role','status');
  cp.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(rp.subject+'\n\n'+rp.body);ok=true}catch(e){const t=el('textarea');t.value=rp.subject+'\n\n'+rp.body;document.body.append(t);t.select();try{ok=document.execCommand('copy')}catch(_){}t.remove()}cp.textContent=ok?'Đã sao chép':'Không sao chép được';setTimeout(()=>cp.textContent='Sao chép phiếu',2200)};
  row.append(cp);if(navigator.share){const sh=el('button','btn ghost','Chia sẻ');sh.onclick=()=>navigator.share({title:rp.subject,text:rp.body}).catch(()=>{});row.append(sh)}
  send.append(st,lai,row);nop();
  // từng lệnh
  const ul=el('ol','rl');g.ans.forEach((a,i)=>{const o=ORDERS.find(x=>x.q===a.q),li=el('li'),dt=el('details'),sm=el('summary'),mt=el('span','mt'),bd=el('div','bd');
    mt.append(el('b',a.ok&&a.tries.length===1?'g1':a.ok?'g2':'g3',verdict(a)),`, ${vn(a.time)} giây`);sm.append(el('span','n',i+1),el('span','nm',o.name),el('span','pt',a.pts+' điểm'),mt);
    const p=(h,t)=>{const e=el('p');e.append(el('strong',null,h),rich(el('span'),t));bd.append(e)};
    a.tries.filter(k=>k!==0).forEach(k=>p('Đã chọn sai',o.opts[k]));p('Đáp án đúng',o.opts[0]);p('Vì sao',o.why);bd.append(el('cite',null,'Nguồn: '+o.src));dt.append(sm,bd);li.append(dt);ul.append(li)});
  const lg=el('details'),ol=el('ol','lg');lg.append(el('summary',null,'Nhật ký diễn biến theo thời gian thực'));g.log.forEach(l=>{const li=el('li'),x=el('div');x.append(el('b',null,WHO[l.who].name),l.txt);li.append(el('time',null,mmss(l.t)),x);ol.append(li)});lg.append(ol);
  const ft=el('div'),b1=el('button','btn','Làm lại'),b2=el('button','btn ghost','Về màn hình đầu');b1.onclick=again;b2.onclick=home;ft.style.marginTop='18px';ft.append(b1,b2);
  box.append(sum,dl,send,el('h2',null,'Từng lệnh'),el('p','note','Bấm vào một lệnh để xem đáp án, giải thích và nguồn.'),ul,lg,ft)}
