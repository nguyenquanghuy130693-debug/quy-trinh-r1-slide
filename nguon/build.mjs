import * as es from 'esbuild';import fs from 'fs';
const F='node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-';
async function site(out,test){
  fs.mkdirSync(out+'/fonts',{recursive:true});
  for(const w of[400,600]){fs.copyFileSync(`${F}vietnamese-${w}-normal.woff2`,`${out}/fonts/vi${w}.woff2`);fs.copyFileSync(`${F}latin-${w}-normal.woff2`,`${out}/fonts/la${w}.woff2`)}
  await es.build({entryPoints:['src/ketqua.js'],bundle:true,minify:!test,format:'esm',target:'es2022',outfile:out+'/ket-qua.js',legalComments:'none'});fs.copyFileSync('ketqua.src.html',out+'/ket-qua.html');
  await es.build({entryPoints:['src/boot.js'],bundle:true,minify:!test,format:'esm',target:'es2022',outfile:out+'/app.js',define:{TEST:String(!!test),TEST_MS:'15'},legalComments:'none',loader:{'.json':'json'}});
  const css=await es.transform(fs.readFileSync('src/style.css','utf8'),{loader:'css',minify:true});fs.writeFileSync(out+'/style.css',css.code);
  fs.copyFileSync('config.js',out+'/config.js');fs.copyFileSync('logo.jpg',out+'/logo.jpg');fs.copyFileSync('index.src.html',out+'/index.html')}
if(fs.existsSync('../audio'))fs.cpSync('../audio','dist/audio',{recursive:true});
await Promise.all([site('dist'),process.argv.includes('--test')&&site('dist-test',true)]);
// bản một tệp, mở được không cần mạng
const b64=f=>fs.readFileSync(f).toString('base64');let h=fs.readFileSync('index.src.html','utf8'),css=fs.readFileSync('dist/style.css','utf8').replace(/url\((fonts\/\w+\.woff2)\)/g,(m,f)=>`url(data:font/woff2;base64,${b64('dist/'+f)})`);
const au={};for(const f of fs.readdirSync('dist/audio'))au[f.replace('.mp3','')]=b64('dist/audio/'+f);
const sub=(a,b)=>{if(!h.includes(a))throw a;h=h.split(a).join(b)};
sub('<link rel="stylesheet" href="style.css">',`<style>${css}</style>`);sub('href="logo.jpg"',`href="data:image/jpeg;base64,${b64('dist/logo.jpg')}"`);sub('src="logo.jpg"',`src="data:image/jpeg;base64,${b64('dist/logo.jpg')}"`);
sub('href="ket-qua.html"','href="https://nguyenquanghuy130693-debug.github.io/quy-trinh-r1-slide/ket-qua.html"');
sub('<script src="config.js"></script>',`<script>${fs.readFileSync('config.js','utf8')}window.__AUDIO=${JSON.stringify(au)}</script>`);
sub('<script type="module" src="app.js"></script>',`<script type="module">${fs.readFileSync('dist/app.js','utf8').replace(/<\/script/g,'<\\/script')}</script>`);
fs.writeFileSync('standalone.html',h);
console.log('app.js',(fs.statSync('dist/app.js').size/1024|0)+'KB','standalone',(fs.statSync('standalone.html').size/1048576).toFixed(1)+'MB');
