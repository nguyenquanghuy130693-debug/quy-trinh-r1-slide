// Trang xem kết quả của người phụ trách. Mật khẩu do kho kết quả kiểm tra, không nằm trong trang này.
import {call,THU,TRUY,TRUY3B} from './store.js';
const $=id=>document.getElementById(id),cfg=window.DRILL_CONFIG,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const vn=(x,d=1)=>Number(x||0).toFixed(d).replace('.',','),mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
const luc=s=>{const d=new Date(s);return isNaN(d)?'':d.toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'})};
const KEY='dtlng_the',the=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}},nhoThe=v=>{try{v?localStorage.setItem(KEY,v):localStorage.removeItem(KEY)}catch(e){}};
let mk=null,P=[],T=[],V=[],E=[];
const suco=p=>/^OD-/.test(p.ten)?'od':'lng'; // mã lượt chơi Odorant bắt đầu bằng OD-, còn lại là rò rỉ LNG
const LOI={khoangay:'Sai mật khẩu quá nhiều lần. Trang khóa đến hết hôm nay. Bạn vẫn xem được trong Google Sheet.',chuadat:'Chưa đặt mật khẩu. Nhập mật khẩu vào ô B1 của trang "Cài đặt" trong Google Sheet.',maychu:'Kho kết quả đang bận. Thử lại sau ít phút.',hetthe:''};
const loi=r=>r.loi==='sai'?(r.con?`Sai mật khẩu. Còn ${r.con} lần thử.`:'Sai mật khẩu. Trang khóa 15 phút.'):r.loi==='khoa'?`Trang đang khóa. Thử lại sau ${r.phut} phút.`:LOI[r.loi]??LOI.maychu;
const err=t=>{$('mkE').hidden=!t;$('mkE').textContent=t||'';$('mk').setAttribute('aria-invalid',!!t)};

async function lay(o,b,cho){const cu=b.textContent;b.disabled=true;b.textContent=cho;
  try{const r=await call({loai:'xem',...o});if(r.ok&&r.the)nhoThe(r.the);return r}
  catch(e){return {ok:false,loi:'mang'}}
  finally{b.disabled=false;b.textContent=cu}}
LOI.mang='Không kết nối được với kho kết quả. Kiểm tra mạng rồi thử lại.';

function vao(r){r.phieu.sort((a,b)=>a.nhan<b.nhan?1:-1);T=r.phieu.filter(p=>p.ten===THU);V=r.phieu.filter(p=>p.ten===TRUY);E=r.phieu.filter(p=>p.ten===TRUY3B);P=r.phieu.filter(p=>![THU,TRUY,TRUY3B].includes(p.ten));$('login').hidden=true;$('dash').hidden=false;$('bOut').hidden=false;$('bSheet').href=/^https:\/\/docs\.google\.com\//.test(r.link)?r.link:'#';
  $('msg').textContent=`Cập nhật lúc ${new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})}.`+(r.tongphieu>3000?` Đang hiện 3000 phiếu mới nhất trong ${r.tongphieu} phiếu.`:'');
  const v=$('fV'),cu=v.value;v.replaceChildren(new Option('Tất cả',''),...[...new Set(P.map(p=>p.vitri))].sort((a,b)=>a.localeCompare(b,'vi')).map(x=>new Option(x,x)));v.value=cu;if(v.selectedIndex<0)v.value='';ve()}

function ve(){
  const q=$('fT').value.trim().toLocaleLowerCase('vi'),v=$('fV').value,sc=$('fS').value,n=+$('fN').value,d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(n?n-1:0));
  const L=P.filter(p=>(!v||p.vitri===v)&&(!sc||suco(p)===sc)&&(!q||(p.ten+' '+p.donvi).toLocaleLowerCase('vi').includes(q))&&(!n||new Date(p.nhan)>=d)),tb=f=>L.length?L.reduce((s,p)=>s+Number(f(p)||0),0)/L.length:0;
  const dat=L.filter(p=>p.diem>=cfg.dat).length;
  $('tk').replaceChildren(...[['Lượt truy cập trang',V.filter(p=>!n||new Date(p.nhan)>=d).length],['Lượt truy cập mô phỏng ESD 3-B',E.filter(p=>!n||new Date(p.nhan)>=d).length],['Lượt tính điểm',L.length],['Lượt chơi thử',T.filter(p=>!n||new Date(p.nhan)>=d).length],['Điểm trung bình',L.length?vn(tb(p=>p.diem)):'0'],[`Đạt từ ${cfg.dat} điểm`,`${dat}/${L.length} lượt`],['Phản ứng trung bình',vn(tb(p=>p.tb))+' giây']].map(([a,b])=>{const w=el('div');w.append(el('dt',null,a),el('dd',null,b));return w}));
  // tỉ lệ phiếu không đúng ngay lần đầu, theo từng lệnh
  const M=new Map();L.forEach(p=>p.ct.forEach(c=>{const m=M.get(c.n)||{n:0,s:0};m.n++;if(!c.ok||c.s.length)m.s++;M.set(c.n,m)}));
  const H=[...M].filter(([,m])=>m.s).sort((a,b)=>b[1].s/b[1].n-a[1].s/a[1].n||b[1].s-a[1].s).slice(0,5);
  $('hay').replaceChildren(...H.map(([t,m])=>{const l=el('li');l.append(el('span',null,t),el('b',null,`${m.s}/${m.n} lượt sai`));return l}));$('hS').hidden=$('hay').hidden=!H.length;
  $('hP').textContent=L.length?`Từng lượt chơi (${L.length})`:P.length?'Không có lượt nào khớp bộ lọc':'Chưa có lượt nào';
  $('ds').hidden=!L.length;$('ds').replaceChildren(...L.map(p=>{const li=el('li'),dt=el('details'),sm=el('summary'),mt=el('span','mt'),c=p.diem>=cfg.xuatSac?'g1':p.diem>=cfg.dat?'gb':'g3';
    mt.append(el('b',c,p.xeploai),`, ${[p.vitri,p.donvi].filter(Boolean).join(', ')}. ${luc(p.nhan)}`);sm.append(el('span','pt '+c,p.diem),el('span','nm',p.ten),mt);dt.append(sm);
    // chỉ dựng chi tiết khi mở phiếu
    dt.addEventListener('toggle',()=>{if(!dt.open||dt.children[1])return;const b=el('div','bd');b.append(el('p',null,`Đúng ngay lần đầu ${p.dungngay}/${p.solenh} lệnh, sai ${p.sai} lần, phản ứng trung bình ${vn(p.tb)} giây, tổng thời gian ${mmss(p.tong)}. Bắt đầu ${luc(p.batdau)}.`));
      const ol=el('ol','ct');p.ct.forEach(c=>{const l=el('li'),ng=c.ok&&!c.s.length;l.append(el('span','nm',c.n),el('span',ng?'g1':c.ok?'g2':'g3',(ng?'Đúng ngay':c.ok?`Đúng ở lần ${c.s.length+1}`:c.s.length?'Không chọn được đáp án đúng':'Không phản hồi')+`, ${vn(c.t)} giây, ${c.p} điểm`));c.s.forEach(x=>l.append(el('span','sai','Đã chọn sai: '+x)));ol.append(l)});b.append(ol);dt.append(b)});
    li.append(dt);return li}))}

function ra(t){mk=null;P=[];T=[];V=[];E=[];nhoThe(null);$('dash').hidden=true;$('bOut').hidden=true;$('login').hidden=false;$('ds').replaceChildren();$('hay').replaceChildren();$('tk').replaceChildren();$('mk').value='';err(t);$('mk').focus()}
$('login').addEventListener('submit',async e=>{e.preventDefault();const v=$('mk').value.trim();if(!v){err('Nhập mật khẩu.');return $('mk').focus()}err('');const r=await lay({mk:v,nho:$('nho').checked},$('vao'),'Đang mở…');if(r.ok){mk=v;$('mk').value='';vao(r)}else{err(loi(r));$('mk').select()}});
$('mk').addEventListener('input',()=>err(''));
$('bNew').onclick=async()=>{const r=await lay(mk?{mk}:{the:the()},$('bNew'),'Đang tải…');if(r.ok)vao(r);else if(['sai','hetthe','khoa','khoangay'].includes(r.loi))ra(r.loi==='hetthe'?'Nhập lại mật khẩu.':loi(r));else $('msg').textContent=loi(r)};
$('bOut').onclick=()=>ra('');
['input','change'].forEach(t=>$('loc').addEventListener(t,ve));
if(!cfg.khoKetQua){$('vao').disabled=true;$('mk').disabled=true;$('nho').disabled=true;err('Trang chưa nối với kho lưu kết quả. Làm theo mục "Bật kho kết quả" trong HUONG-DAN.md.')}
else if(the()){const r=await lay({the:the()},$('vao'),'Đang mở…');if(r.ok)vao(r);else if(r.loi==='hetthe')nhoThe(null);else err(loi(r))}
