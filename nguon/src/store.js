// Nộp phiếu về kho kết quả. Phiếu chưa nộp được giữ trên máy và tự nộp lại lần sau.
export const THU='Chơi thử';
const cfg=window.DRILL_CONFIG,KEY='dtlng_cho';let mem=[],busy=null;
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return mem}};
const save=a=>{mem=a;try{localStorage.setItem(KEY,JSON.stringify(a.slice(-30)));return true}catch(e){return false}};
export async function call(o){const c=new AbortController(),t=setTimeout(()=>c.abort(),40000);
  try{const r=await fetch(cfg.khoKetQua,{method:'POST',body:JSON.stringify(o),signal:c.signal});return await r.json()}finally{clearTimeout(t)}}
export const keep=p=>save([...load().filter(x=>x.id!==p.id),p]);
export const waiting=id=>load().some(x=>x.id===id);
// nộp lần lượt mọi phiếu đang giữ; phiếu hỏng thì bỏ, lỗi khác thì giữ lại
export const flush=()=>busy||(busy=(async()=>{if(!cfg.khoKetQua)return;for(const p of load()){let r;try{r=await call({loai:'nop',phieu:p})}catch(e){break}if(r.ok||r.loi==='phieu')save(load().filter(x=>x.id!==p.id));else break}})().finally(()=>{busy=null}));
// Đếm lượt mở trang: mỗi lần mở một lượt, chỉ ghi giờ, không ghi gì về người xem. Bỏ qua bản ngoại tuyến và trình duyệt tự động.
export const TRUY='Truy cập';
export const TRUY3B='Truy cập ESD 3-B'; // ghi từ trang mô phỏng esd-3b/
export const demTruy=()=>{if(!cfg.khoKetQua||location.protocol!=='https:'||navigator.webdriver)return;
  const id='tc-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10).padEnd(8,'0');
  call({loai:'nop',phieu:{id,ten:TRUY,donvi:'',vitri:TRUY,batdau:new Date().toISOString(),diem:0,xeploai:'',dungngay:0,solenh:0,sai:0,tb:0,tong:0,ct:[{n:TRUY,ok:false,t:0,p:0,s:[]}]}}).catch(()=>{})};
