// Every effect is synthesised in the browser. Voices are only real recordings (see VOICES in mantras.js).
let ac,out,wet,noiseBuf,muted=false,timer;
function ctx(){if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=muted?0:entrance.paused?.8:.25;const lim=ac.createDynamicsCompressor();out.connect(lim).connect(ac.destination);
  noiseBuf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const ir=ac.createBuffer(2,ac.sampleRate*2.6,ac.sampleRate);for(let c=0;c<2;c++){const q=ir.getChannelData(c);for(let i=0;i<q.length;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/q.length,3)}
  wet=ac.createConvolver();wet.buffer=ir;const w=ac.createGain();w.gain.value=.4;wet.connect(w).connect(out)}
 if(ac.state==='suspended')ac.resume();return ac}
function bus(vol,echo){const g=ac.createGain();g.gain.value=vol;g.connect(out);if(echo)g.connect(wet);return g}
function curve(p,pts,s){p.setValueAtTime(pts[0][1],s);for(const[t,v]of pts.slice(1))p.linearRampToValueAtTime(v,s+t)}
function osc(type,freq,env,to,at=0){const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+at,end=env.at(-1)[0];o.type=type;curve(o.frequency,freq,s);curve(g.gain,env,s);o.connect(g).connect(to);o.start(s);o.stop(s+end+.05);return o}
function hiss(ftype,freq,q,env,to,at=0){const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),s=ac.currentTime+at;n.buffer=noiseBuf;n.loop=true;f.type=ftype;f.Q.value=q;curve(f.frequency,freq,s);curve(g.gain,env,s);n.connect(f).connect(g).connect(to);n.start(s,Math.random()*2);n.stop(s+env.at(-1)[0]+.05)}
const FX={
 howl(at=0){ctx();const b=bus(.3,true),k=.85+Math.random()*.3;for(const[m,v]of[[1,.5],[2.01,.12],[3,.04]]){const o=osc('sine',[[0,260*k*m],[.7,600*k*m],[2,570*k*m],[3.4,300*k*m]],[[0,0],[.5,v],[2.2,v],[3.5,0]],b,at),l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.5;lg.gain.value=9*m;l.connect(lg).connect(o.frequency);l.start();l.stop(ac.currentTime+at+3.6)}},
 caw(n=3){ctx();const b=bus(.5,true);for(let i=0;i<n;i++){const at=i*.42,p=.9+Math.random()*.2;for(const fr of[1150,1900]){const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=fr*p;f.Q.value=3;f.connect(b);const o=osc('sawtooth',[[0,390*p],[.07,520*p],[.3,360*p]],[[0,0],[.03,.6],[.2,.45],[.31,0]],f,at),l=ac.createOscillator(),lg=ac.createGain();l.type='square';l.frequency.value=68;lg.gain.value=90;l.connect(lg).connect(o.frequency);l.start();l.stop(ac.currentTime+at+.4)}hiss('bandpass',[[0,1500],[.3,1200]],2,[[0,0],[.03,.5],[.3,0]],b,at)}},
 owl(){ctx();const b=bus(.4,true);[[0,.25],[.45,.16],[.7,.6]].forEach(([at,l])=>osc('sine',[[0,330],[l*.3,370],[l,310]],[[0,0],[.05,.5],[l*.7,.4],[l,0]],b,at))},
 thunder(at=0){ctx();const b=bus(1,true);hiss('lowpass',[[0,900],[.4,220],[3,60]],.5,[[0,0],[.03,1],[.4,.5],[.7,.75],[3,0]],b,at)},
 creak(){ctx();const b=bus(.2,true),f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=7;f.connect(b);osc('sawtooth',[[0,38],[.5,75],[1,48],[1.6,110]],[[0,0],[.1,1],[1.4,.8],[1.7,0]],f)},
 cackle(at=0){ctx();const b=bus(.4,true);for(let i=0;i<9;i++){const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1250-i*35;f.Q.value=3;f.connect(b);const p=S.who==='f'?1.7:1;osc('sawtooth',[[0,(330-i*13)*p],[.1,(230-i*10)*p]],[[0,0],[.02,1],[.12,0]],f,at+i*.15)}},
 bell(at=0){ctx();const b=bus(.22,true);[[220,1],[523,.5],[741,.4],[1180,.2]].forEach(([f,v])=>osc('sine',[[0,f],[2.5,f]],[[0,0],[.01,v],[.4,v*.4],[2.5,0]],b,at))},
 heart(){ctx();const b=bus(.9);for(let i=0;i<4;i++)for(const d of[0,.22])osc('sine',[[0,75],[.16,38]],[[0,0],[.02,d?.6:.9],[.2,0]],b,i*.85+d)},
 drum(at=0){ctx();osc('sine',[[0,170],[.25,48]],[[0,0],[.01,.9],[.3,0]],bus(.8,true),at)},
 boing(){ctx();osc('triangle',[[0,180],[.12,620],[.3,300]],[[0,0],[.02,.5],[.3,0]],bus(.5))},
 fart(at=0){ctx();const b=bus(.5);for(let i=0;i<10;i++)osc('sawtooth',[[0,95-i*4+Math.random()*25],[.07,55]],[[0,0],[.01,.5],[.075,0]],b,at+i*.06)}
};
function ambience(){if(timer)return;ctx();loadClips();const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();n.buffer=noiseBuf;n.loop=true;f.type='bandpass';f.frequency.value=420;f.Q.value=2.5;g.gain.value=.11;l.frequency.value=.13;lg.gain.value=240;l.connect(lg).connect(f.frequency);n.connect(f).connect(g).connect(out);n.start();l.start();
 for(const h of[49,52]){const o=ac.createOscillator(),q=ac.createGain();o.type='triangle';o.frequency.value=h;q.gain.value=.12;o.connect(q).connect(out);o.start()}
 let bag=[];const tick=()=>{if(speaking&&!scare&&S.step==='ritual'&&performance.now()-lastMusic>45000){lastMusic=performance.now();frighten('kanchana')}else if(!document.hidden&&!muted&&!speaking&&!scare){if(!bag.length)bag=['howl','caw','girl','owl','thunder','kanchana','creak','caw','girl','heart','bell','howl'].sort(()=>Math.random()-.5);const k=bag.pop();if(k==='caw')flock(3);if(k==='thunder')lightning();SCARES[k]?frighten(k):FX[k]()}timer=setTimeout(tick,3200+Math.random()*3800)};timer=setTimeout(tick,4500)}

/* ---------- voices: recording first, else the device's own speaking voice ---------- */
const synth=window.speechSynthesis;synth?.getVoices();
const MALE=/rishi|mohan|male|ravi|prabhat|daniel|madhur/i,FEMALE=/female|geeta|shruti|veena|tara|heera|neerja|samantha|isha/i;
function deviceVoice(lang){const all=(synth?.getVoices()||[]).filter(v=>v.lang.replace('_','-').toLowerCase().startsWith(lang));
 const local=all.filter(v=>v.localService),pool=local.length?local:all,ind=pool.filter(v=>/in$/i.test(v.lang)),use=ind.length?ind:pool;
 const fem=v=>FEMALE.test(v.name),male=v=>!fem(v)&&MALE.test(v.name);return use.find(S.who==='f'?fem:male)||use[0]}
let turn=0,chain=Promise.resolve(),current=null;
function hush(){turn++;chain=Promise.resolve();synth?.cancel();try{current?.stop()}catch{}current=null;talking(false)}
function talking(on){speaking=on;document.querySelector('.scene')?.classList.toggle('talk',on);if(out&&!muted)out.gain.setTargetAtTime(on||!entrance.paused?.28:.8,ac.currentTime,.12)}
async function decode(data){return ctx().decodeAudioData(data)}
const clips={};
async function buffer(src){try{return clips[src]??=await decode(await (await fetch(src)).arrayBuffer())}catch{return null}}
async function clip(id){const src=VOICES[`${id}-${S.who}`]||VOICES[id]||VOICES[id+'-m'];return src?buffer(src):null}
// Short background clips: ducked with the other effects, and never started over a voice.
let scare=null,speaking=false,girlTurn=0,lastMusic=-1e6;
async function frighten(kind){const list=SCARES[kind],b=await buffer(list[kind==='girl'?girlTurn++%list.length:0]);if(!b||muted||scare||document.hidden||(speaking&&kind==='girl'))return;
 const n=ac.createBufferSource(),g=bus(kind==='girl'?.75:.6,kind==='girl');n.buffer=b;n.connect(g);scare=n;n.onended=()=>{scare=null};n.start()}
const tunedFor=w=>Object.keys(CUES).map(id=>VOICES[`${id}-${w}`]).filter(Boolean);
function loadClips(){const later=[...tunedFor('m'),...tunedFor('f')];for(const src of [...Object.values(VOICES),...Object.values(SCARES).flat()])if(!later.includes(src))buffer(src)}
const early=ids=>Promise.all(ids.map(id=>VOICES[id+'-m']&&buffer(VOICES[id+'-m'])));
async function loadVoice(){const mine=id=>VOICES[`${id}-${S.who}`]||VOICES[id+'-m'];await Promise.all([...FLOW.photo,...FLOW.adjust,...FLOW.mood].map(id=>mine(id)&&buffer(mine(id))));for(const src of tunedFor(S.who))buffer(src)}
// Plays a voice and reports every frame: seconds so far and loudness 0..1. The mouth, arms and fire follow it.
function play(buf,frame,{skip=0,until=Infinity}={}){return new Promise(fin=>{let over=false;const done=()=>{if(!over){over=true;fin()}};const c=ctx(),n=c.createBufferSource(),g=c.createGain(),e=c.createGain(),an=c.createAnalyser(),d=new Float32Array(512);
 n.buffer=buf;g.gain.value=1.1;e.gain.value=.7;n.connect(g).connect(c.destination);n.connect(e).connect(wet);n.connect(an);an.fftSize=512;
 const start=c.currentTime,sc=document.querySelector('.scene,.talker');let live=true,soft=0;
 const tick=()=>{if(!live)return;an.getFloatTimeDomainData(d);let x=0;for(const v of d)x+=v*v;soft=Math.max(Math.min(1,Math.sqrt(x/d.length)*2.7),soft*.8);sc?.style.setProperty('--v',soft.toFixed(2));const t=c.currentTime-start-(c.outputLatency||0)+skip;frame?.(t,soft);if(t>=until)done();requestAnimationFrame(tick)};
 sc?.classList.add('voice');
 n.onended=()=>{live=false;sc?.style.setProperty('--v',0);sc?.classList.remove('voice');done()};
 current={stop(){g.gain.setTargetAtTime(0,c.currentTime,.05);e.gain.setTargetAtTime(0,c.currentTime,.05);n.stop(c.currentTime+.22)}};n.start(0,skip);requestAnimationFrame(tick)})}
function utter(text){return new Promise(done=>{const v=deviceVoice(S.lang);if(!v)return done();const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;
 const f=S.who==='f';u.pitch=f?(FEMALE.test(v.name)?.85:1.25):(MALE.test(v.name)&&!FEMALE.test(v.name)?.6:.2);u.rate=f?.85:.75;
 const stop=setTimeout(done,12000);u.onend=u.onerror=()=>{clearTimeout(stop);done()};window._u=u;synth.speak(u)})}
// Lines wait for each other, so quick taps never cut a mantra off.
function speak(id,text,frame,opt){const my=turn;return chain=chain.then(async()=>{if(my!==turn||muted)return;const b=await clip(id);if(my!==turn||muted)return;talking(true);await(b?play(b,(t,v)=>{if(my===turn)frame?.(t,v)},opt):text&&utter(text));if(my===turn)talking(false)})}

function setMute(m){muted=m;if(m){hush();entrance.pause()}if(out)out.gain.value=m?0:.8}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();ac?.suspend()}else ac?.resume()});

/* ---------- entrance dialogue: plays on arrival, or on the first touch if the browser blocks sound ---------- */
const entrance=new Audio('audio/entrance.mp3');entrance.preload='auto';
let entering=false;
const gate=document.querySelector('#gate');
function enter(){if(muted||entering)return;entering=true;entrance.play().then(openGate,()=>{entering=false;if(!gate.dataset.open)gate.hidden=false})}
// The mantrik greets the visitor once the entrance dialogue is over.
let greet;const greeted=new Promise(r=>greet=r);
function openGate(){if(gate.dataset.open)return;gate.dataset.open='1';early([...FLOW.first,...FLOW.rules]).then(()=>early([...FLOW.who,...FLOW.photo,...FLOW.adjust,...FLOW.mood]));if(muted)greet();setTimeout(greet,9000);if(gate.hidden)return;gate.classList.add('open');setTimeout(()=>{gate.hidden=true},1300)}
// The door always opens on a click, even if the dialogue cannot play.
gate.addEventListener('click',()=>setTimeout(openGate,250));
entrance.onplaying=()=>{if(out&&!muted)out.gain.value=.25};
entrance.onerror=()=>greet();addEventListener('pointerdown',()=>{if(ac?.state==='suspended'&&!document.hidden)ac.resume()},true);
entrance.onended=()=>{greet();if(out&&!muted)out.gain.value=.8};
for(const e of ['pointerdown','touchend','click','keydown'])addEventListener(e,enter,true);
enter();
