// nạp phông chữ trước để nhãn 3D vẽ đúng dấu tiếng Việt
const f=[400,600].map(w=>document.fonts.load(w+' 40px "Be Vietnam Pro"','Cổng chính LNG'));
await Promise.race([Promise.all(f),new Promise(r=>setTimeout(r,3000))]).catch(()=>{});
try{await import('./main.js')}catch(e){const p=document.getElementById('load');document.body.className='ready s-start';p.textContent='Máy này không mở được phần 3D (WebGL). Mở lại bằng Chrome hoặc Safari bản mới, hoặc dùng máy khác.';p.style.color='#b3261e';document.getElementById('go').disabled=true;console.error(e)}
