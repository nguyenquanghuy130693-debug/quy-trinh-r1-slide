// Âm thanh: giọng bộ đàm (thẻ audio) và tiếng nền hiện trường (WebAudio)
import DUR from './dur.json';
const el=new Audio();el.preload='auto';el.playsInline=true;
const blobs={};let ctx,amb,sir,sirO,his,wtr,fin=null,muted=false;
export const S={muted:()=>muted,dur:id=>DUR[id]||3};
const SILENT='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAACAgICAgICAgA==';
const src=id=>blobs[id]||(window.__AUDIO?blobs[id]='data:audio/mpeg;base64,'+window.__AUDIO[id]:`audio/${id}.mp3`);
export async function preload(ids,cb){if(window.__AUDIO)return cb(1);let i=0,ok=0;const work=async()=>{while(i<ids.length){const id=ids[i++];if(!blobs[id])try{const r=await fetch(`audio/${id}.mp3`);if(r.ok)blobs[id]=URL.createObjectURL(await r.blob())}catch(e){}cb(++ok/ids.length)}};await Promise.all(Array.from({length:6},work))}
export function unlock(){el.src=SILENT;el.play().catch(()=>{});
  if(ctx){ctx.resume();return}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();ctx.resume();
  amb=ctx.createGain();amb.gain.value=muted?0:1;amb.connect(ctx.destination);
  sir=ctx.createGain();sir.gain.value=0;const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;sirO=ctx.createOscillator();sirO.type='sawtooth';sirO.frequency.value=520;const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.32;lg.gain.value=190;lfo.connect(lg).connect(sirO.frequency);sirO.connect(lp).connect(sir).connect(amb);sirO.start();lfo.start();
  const nb=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const nz=(type,f,q)=>{const s=ctx.createBufferSource();s.buffer=nb;s.loop=true;const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;const g=ctx.createGain();g.gain.value=0;s.connect(b).connect(g).connect(amb);s.start();return g};
  his=nz('bandpass',3800,.8);wtr=nz('lowpass',1100,.4)}
let sirenOn=0;export const siren=v=>sirenOn=v;
// mức tiếng nền, tự hạ khi có người nói
export function ambient(leak,water){if(!ctx)return;const talk=!!fin,t=ctx.currentTime,s=(g,v)=>g.gain.setTargetAtTime(v,t,talk?.08:.25);
  s(sir,sirenOn*(talk?.002:.035));s(his,leak*(talk?.004:.045));s(wtr,water*(talk?.01:.11))}
export function mute(v){muted=v;el.muted=v;if(amb)amb.gain.value=v?0:1}
export function play(id){stop();return new Promise(res=>{let g;const done=()=>{if(fin!==done)return;fin=null;clearTimeout(g);el.onended=el.onerror=null;res()};fin=done;
  const slow=()=>{clearTimeout(g);g=setTimeout(done,S.dur(id)*1000+300)};
  if(TEST){g=setTimeout(done,TEST_MS);return}
  el.onended=done;el.onerror=slow;el.src=src(id);el.muted=muted;const p=el.play();p&&p.catch(e=>{if(e.name!=='AbortError'&&fin===done)slow()});g=setTimeout(done,(S.dur(id)+7)*1000)})}
export function stop(){if(fin){const f=fin;try{el.pause()}catch(e){}f()}}
export const talking=()=>!!fin;
