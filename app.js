const $ = s => document.querySelector(s), app = $('#app');
const T = {
 te:{title:'సరదా చేతబడి',back:'← వెనక్కి',
  rulesH:'ఆగు మాంత్రికా! ముందు ఇది విను',
  rules:['ఇది కేవలం సరదా కోసమే. నిజం చేతబడి కాదు, మా దగ్గర దెయ్యాలు కూడా లేవు.','పగలు, ప్రతీకారాలు ఉంటే ఇక్కడ కాదు. టీ తాగి మాట్లాడుకోండి.','చూసి నవ్వే ఫ్రెండ్ ఫోటోనే పెట్టు. ఏడిపించడానికి వాడకు.','ఫోటో నీ ఫోన్‌లోనే ఉంటుంది. మాకు రాదు.'],
  agree:'ఒట్టు, సరదాకే!',whoH:'ఎవరితో చేయించాలి?',m:'మాంత్రికుడు',f:'మాంత్రికురాలు',photoH:'ఎవరికి చేద్దాం చేతబడి?',pick:'ఫోటో పెట్టు',change:'వేరే ఫోటో',hint:'ఫోటోని వేలితో జరిపి బొమ్మ ముఖంలో సరిగ్గా పెట్టు',zoom:'సైజు',turn:'తిప్పు',name:'పేరు (ఇష్టమైతే)',next:'బొమ్మ రెడీ!',bad:'ఈ ఫోటో తెరవలేకపోయాం. JPG లేదా PNG ఫోటో పెట్టి చూడు.',
  moodH:'ఏ రకం మంత్రాలు కావాలి?',good:'మంచి మంత్రాలు',goodS:'తిట్టకుండా దీవించు',normal:'మామూలు మంత్రాలు',normalS:'చిన్న చిన్న కష్టాలు',spicy:'బూతు మంత్రాలు',spicyS:'వెధవ, సన్నాసి లెవెల్ తిట్లు',
  subH:'ఏ పని కోసం మంత్రం?',voiceH:'మంత్రం ఎవరి గొంతుతో?',def:{m:'మాంత్రికుడి గొంతు',f:'మాంత్రికురాలి గొంతు'},defS:'వాళ్ళే గట్టిగా చదువుతారు',rec:'నా గొంతుతో రికార్డ్',recS:'పైన మంత్రం చదువు, లేదా నీ సొంత మంత్రం చెప్పు',stop:'ఆపు, రికార్డ్ అవుతోంది',file:'ఆడియో ఫైల్ పెట్టు',listen:'విను',redo:'మళ్ళీ రికార్డ్',useRec:'ఇదే వాడు',shuffle:'వేరే మంత్రం చూపించు',noVoice:'ఈ ఫోన్‌లో తెలుగు గొంతు లేదు. నీ గొంతుతో రికార్డ్ చెయ్యి.',micBad:'మైక్ తెరవలేకపోయాం. మైక్ పర్మిషన్ ఇచ్చి మళ్ళీ చూడు.',audBad:'ఈ ఆడియో ప్లే అవ్వలేదు. వేరే ఫైల్ పెట్టు.',catH:'ఏం జరగాలి?',own:'సొంత మంత్రం',ownH:'నీ మంత్రం నువ్వే రాయి',ownP:'ఉదా: వాడి సాక్సు ఎప్పుడూ ఒకటే దొరకాలి',go:'మొదలు పెట్టు',
  tap:'కింద వస్తువులు ఒక్కొక్కటి బొమ్మ మీద వెయ్యి',items:['నిమ్మకాయ','మిరపకాయ','లవంగం','ఈక'],target:'ఓ బొమ్మా! {n} మీద పని మొదలుపెట్టు!',swaha:'స్వాహా!',
  doneH:'చేతబడి పూర్తయింది!',doneP:'పని చేస్తుందా? అస్సలు చెయ్యదు. విరుగుడు కావాలంటే {n} కి ఒక బిర్యానీ కొనిపెట్టు.',again:'ఇంకో మంత్రం',other:'వేరే వాళ్ళకి',friend:'మన ఫ్రెండ్',mute:'సౌండ్'},
 en:{title:'Sarada Chetabadi',back:'← Back',
  rulesH:'Wait, great sorcerer! Hear this first',
  rules:['This is only for fun. It is not real black magic, and we have no ghosts on staff.','Got a real grudge? Not here. Have a chai and talk it out.','Only use a photo of a friend who would laugh at this. Never use it to bully anyone.','The photo stays on your phone. We never receive it.'],
  agree:'I swear, only for fun!',whoH:'Who will perform it?',m:'Male mantrik',f:'Female mantrik',photoH:'Who gets the chetabadi?',pick:'Add a photo',change:'Change photo',hint:'Drag the photo until the face fits the doll',zoom:'Size',turn:'Turn',name:'Name (optional)',next:'Doll is ready!',bad:'We could not open this photo. Try a JPG or PNG.',
  moodH:'What kind of mantras?',good:'Good mantras',goodS:'Bless them instead',normal:'Normal mantras',normalS:'Small daily disasters',spicy:'Boothu mantras',spicyS:'Rude, at idiot-and-clown level',
  subH:'What is the mantra for?',voiceH:'Whose voice reads it?',def:{m:'The male mantrik',f:'The female mantrik'},defS:'They chant it out loud',rec:'Record my voice',recS:'Read the mantra above, or say your own',stop:'Stop recording',file:'Add an audio file',listen:'Listen',redo:'Record again',useRec:'Use this',shuffle:'Show another mantra',noVoice:'This device has no English voice. Record your own instead.',micBad:'We could not open the microphone. Allow microphone access and try again.',audBad:'This audio would not play. Try another file.',catH:'What should happen?',own:'Write my own',ownH:'Write your own mantra',ownP:'Example: May they always find only one sock',go:'Begin',
  tap:'Drop the items on the doll, one by one',items:['Lemon','Chilli','Clove','Feather'],target:'O doll! Start working on {n}!',swaha:'Swaha!',
  doneH:'Chetabadi complete!',doneP:'Will it work? Not at all. To undo it, buy {n} a biryani.',again:'Another mantra',other:'Someone else',friend:'my friend',mute:'Sound'}
};
const S = {lang:'te',step:'lang',img:null,x:0,y:0,z:1,r:0,name:'',who:'m',mood:'normal',last:{},cat:null,sub:null,curse:null,rec:null};
const t = k => T[S.lang][k];
const fill = s => { const n = S.name.trim()||t('friend');
  // Telugu names join directly to "కి"; after a final virama a ZWNJ keeps the letters apart.
  if(/[\u0C00-\u0C7F]$/.test(n)) s = s.replace('{n} కి', ()=>n+(n.endsWith('\u0C4D')?'\u200C':'')+'కి');
  return s.replace('{n}',()=>n) };
const el = (tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
const btn = (text,fn,cls='')=>el('button',{className:'btn '+cls,type:'button',onclick:fn},text);
const big = (icon,text,small,fn)=>{const b=btn('',fn);b.append(el('span',{className:'i',ariaHidden:'true'},icon),text);if(small)b.append(el('small',{},small));return b};

/* ---------- doll ---------- */
function doll(){const d=$('#doll-t').content.firstElementChild.cloneNode(true);place(d);return d}
function place(d){const p=d.querySelector('#photo');d.querySelector('#blank').style.display=S.img?'none':'';if(!S.img){p.style.display='none';return}
 p.style.display='';const k=164/Math.min(S.img.w,S.img.h),w=S.img.w*k,h=S.img.h*k;
 for(const [a,v] of Object.entries({href:S.img.url,x:-w/2,y:-h/2,width:w,height:h,transform:`translate(${150+S.x} ${122+S.y}) rotate(${S.r}) scale(${S.z})`}))p.setAttribute(a,v)}
async function load(file){const url=URL.createObjectURL(file);try{const i=new Image();i.src=url;await i.decode();
 const k=Math.min(1,1000/Math.max(i.naturalWidth,i.naturalHeight)),c=el('canvas',{width:Math.round(i.naturalWidth*k),height:Math.round(i.naturalHeight*k)});
 c.getContext('2d').drawImage(i,0,0,c.width,c.height);S.img={url:c.toDataURL('image/jpeg',.88),w:c.width,h:c.height};Object.assign(S,{x:0,y:0,z:1,r:0})}finally{URL.revokeObjectURL(url)}}
function draggable(d,sync){const pts=new Map();const gap=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
 d.onpointerdown=e=>{d.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY})};
 d.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;const before=pts.size===2?gap():0,k=300/d.getBoundingClientRect().width,n={x:e.clientX,y:e.clientY};pts.set(e.pointerId,n);
  if(pts.size===1){S.x=clamp(S.x+(n.x-p.x)*k,-160,160);S.y=clamp(S.y+(n.y-p.y)*k,-160,160)}else if(pts.size===2&&before)S.z=clamp(S.z*gap()/before,.5,4);place(d);sync()};
 d.onpointerup=d.onpointercancel=e=>pts.delete(e.pointerId)}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));

const curseText=()=>S.curse.id==='own'?S.curse.te:fill(S.curse[S.lang]);
function nextCurse(){const l=S.mood==='good'?S.cat.good:S.sub[S.mood],k=l[0].id,i=((S.last[k]??-1)+1)%l.length;S.last[k]=i;S.curse=l[i];S.rec=null}

/* ---------- screens ---------- */
const BACK={rules:'lang',who:'rules',photo:'who',mood:'photo',cat:'mood',sub:'cat',own:'cat',voice:()=>S.curse.id==='own'?'own':S.sub?'sub':'cat',ritual:'voice',done:'cat'};
const back=()=>{const b=BACK[S.step];return typeof b==='function'?b():b};
const go=step=>{hush();stopMic(true);S.step=step;render();scrollTo(0,0)};
const screens={
 lang:()=>[el('h1',{},'సరదా చేతబడి'),doll(),el('div',{className:'row'},btn('తెలుగు',()=>{S.lang='te';ambience();FX.boing();go('rules')},'main'),btn('English',()=>{S.lang='en';ambience();FX.boing();go('rules')}))],
 rules:()=>[el('h2',{},t('rulesH')),el('div',{className:'rules'},...t('rules').map(r=>el('p',{},r))),btn(t('agree'),()=>{FX.thunder();lightning();go('who')},'main')],
 who:()=>[el('h2',{},t('whoH')),el('div',{className:'stack'},...['m','f'].map(g=>{const b=btn('',()=>{S.who=g;FX.cackle();flock(5);go('photo')},'who');b.innerHTML=mantrik(g);b.append(el('span',{},t(g)));return b}))],
 photo(){const d=doll(),err=el('p',{className:'err',role:'alert'}),file=el('input',{type:'file',accept:'image/*',hidden:true});
  file.onchange=async()=>{if(!file.files[0])return;try{await load(file.files[0]);FX.boing();render()}catch{err.textContent=t('bad')}};
  const out=[el('h2',{},t('photoH')),d,file,err];
  if(!S.img)return[...out,btn(t('pick'),()=>file.click(),'main')];
  const range=(k,min,max,step)=>{const i=el('input',{type:'range',min,max,step});i.value=S[k];i.oninput=()=>{S[k]=+i.value;place(d)};return i};
  const z=range('z',.5,4,.01),r=range('r',-180,180,1);draggable(d,()=>z.value=S.z);
  const name=el('input',{type:'text',maxLength:24,value:S.name,placeholder:t('name'),ariaLabel:t('name')});name.oninput=()=>S.name=name.value;
  return[...out.slice(0,2),el('p',{style:'text-align:center'},t('hint')),file,err,el('label',{},t('zoom'),z),el('label',{},t('turn'),r),name,el('div',{className:'row'},btn(t('change'),()=>file.click()),btn(t('next'),()=>{FX.drum();go('mood')},'main'))]},
 mood:()=>[el('h2',{},t('moodH')),el('div',{className:'stack'},...[['good','😇'],['normal','😜'],['spicy','🌶️']].map(([m,i])=>big(i,t(m),t(m+'S'),()=>{S.mood=m;FX.boing();go('cat')})))],
 cat:()=>[el('h2',{},t('catH')),el('div',{className:'row'},...CATEGORIES.map(c=>big(c.icon,c[S.lang],'',()=>{S.cat=c;S.sub=null;c.id==='gas'?FX.fart():FX.boing();if(S.mood==='good'){nextCurse();go('voice')}else go('sub')}))),btn(t('own'),()=>go('own'))],
 sub:()=>[el('h2',{},t('subH')),el('div',{className:'stack'},...S.cat.subs.map(u=>btn(u[S.lang],()=>{S.sub=u;FX.creak();nextCurse();go('voice')})))],
 voice(){const own=S.curse.id==='own',err=el('p',{className:'err',role:'alert'}),text=el('p',{className:'line curse spell'},curseText());
  const keep=async blob=>{try{S.rec=await decode(await blob.arrayBuffer());if(S.step==='voice')render()}catch{err.textContent=t('audBad')}};
  const recB=big('🎙️',t(S.rec?'redo':'rec'),S.rec?'':t('recS'),async()=>{if(mic)return stopMic();hush();err.textContent='';try{await startMic(keep);if(S.step!=='voice')return stopMic(true);recB.classList.add('live');recB.lastChild.textContent=t('stop')}catch{err.textContent=t('micBad')}});
  if(S.rec)recB.append(el('small',{},''));
  const file=el('input',{type:'file',accept:'audio/*',hidden:true});file.onchange=()=>file.files[0]&&keep(file.files[0]);
  const out=[el('h2',{},t('voiceH')),text];
  if(!own)out.push(el('button',{className:'text',type:'button',onclick:()=>{nextCurse();render()}},t('shuffle')));
  out.push(el('div',{className:'stack'},...(S.rec?[el('div',{className:'row'},btn(t('listen'),()=>{hush();speak('',null,S.rec)}),btn(t('useRec'),()=>go('ritual'),'main'))]:[]),
   big('🔥',t('def')[S.who],t('defS'),()=>{S.rec=null;go('ritual')}),recB,btn(t('file'),()=>file.click())),file,err);
  const check=()=>{if(!S.rec&&!deviceVoice(S.lang)&&err.isConnected&&S.step==='voice')err.textContent=t('noVoice')};setTimeout(check,1200);
  return out},
 own(){const a=el('textarea',{rows:4,maxLength:120,placeholder:t('ownP'),ariaLabel:t('ownH')});return[el('h2',{},t('ownH')),a,btn(t('go'),()=>{const v=a.value.trim();if(!v)return a.focus();S.curse={id:'own',te:v,en:v};S.rec=null;go('voice')},'main')]},
 ritual(){const c=CHANTS[Math.floor(Math.random()*CHANTS.length)],lines=[[c[S.lang],'',c.id],[fill(t('target')),'','target'],[curseText(),'curse',S.curse.id]];
  let n=0;const m=el('div',{className:'mantra',ariaLive:'polite'},el('p',{},t('tap'))),sc=el('div',{className:'scene'}),sw=btn(t('swaha'),()=>{sw.disabled=true;sc.classList.add('boom');lightning();flock(9);FX.thunder();FX.caw(4);[0,.15,.3,.4,.5].forEach(x=>FX.drum(x));FX.cackle(.6);FX.fart(2);hush();speak('swaha',t('swaha'));setTimeout(()=>{if(S.step==='ritual'&&sc.isConnected)go('done')},2600)},'main');sw.disabled=true;sc.innerHTML=mantrik(S.who)+FIRE+FIRE;sc.append(doll());
  const wig=()=>{sc.classList.remove('wiggle');void sc.offsetWidth;sc.classList.add('wiggle')};
  sc.querySelector('.doll').onclick=()=>{wig();FX.boing()};
  const icons=['🍋','🌶️','🟤','🪶'];
  const tray=el('div',{className:'tray'},...icons.map((ic,i)=>big(ic,t('items')[i],'',()=>{
   for(let k=0;k<5;k++){const x=el('span',{className:'drop',ariaHidden:'true',style:`left:${20+Math.random()*55}%;animation-delay:${k*.08}s`},ic);x.onanimationend=()=>x.remove();sc.append(x)}
   wig();FX.drum();FX.drum(.16);
   if(n<3){if(!n)m.replaceChildren();const[txt,cls,id]=lines[n++];m.append(el('p',{className:'line '+cls},txt));const said=speak(id,txt,n===3&&S.rec);[()=>FX.bell(),()=>FX.howl(),()=>{FX.heart();FX.caw(2)}][n-1]();if(n===3)said.then(()=>{if(sc.isConnected)sw.disabled=false})}})));
  return[sc,m,tray,sw]},
 done:()=>[doll(),el('div',{className:'done stack'},el('h2',{},t('doneH')),el('p',{},fill(t('doneP')))),btn(t('again'),()=>go('cat'),'main'),btn(t('other'),()=>{Object.assign(S,{img:null,name:''});go('photo')})]
};
function render(){document.documentElement.lang=S.lang;document.title=t('title');
 app.className=S.step==='lang'?'home':S.step==='photo'&&S.img?'adjust':'';app.replaceChildren(...screens[S.step]());
 const b=$('#back');b.hidden=!BACK[S.step];b.textContent=t('back');b.onclick=()=>go(back());$('#mute').ariaLabel=t('mute')}
$('#mute').onclick=e=>{setMute(!muted);e.currentTarget.textContent=muted?'🔇':'🔊';e.currentTarget.setAttribute('aria-pressed',muted)};
render();
