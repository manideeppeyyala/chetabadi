const $ = s => document.querySelector(s), app = $('#app');
const T = {
 te:{title:'సరదా చేతబడి',back:'← వెనక్కి',
  rulesH:'ఆగు మాంత్రికా! ముందు ఇది విను',
  rules:['ఇది కేవలం సరదా కోసమే. నిజం చేతబడి కాదు, మా దగ్గర దెయ్యాలు కూడా లేవు.','పగలు, ప్రతీకారాలు ఉంటే ఇక్కడ కాదు. టీ తాగి మాట్లాడుకోండి.','చూసి నవ్వే ఫ్రెండ్ ఫోటోనే పెట్టు. ఏడిపించడానికి వాడకు.','ఫోటో నీ ఫోన్‌లోనే ఉంటుంది. మాకు రాదు.'],
  agree:'ఒట్టు, సరదాకే!',whoH:'ఎవరితో చేయించాలి?',m:'మాంత్రికుడు',f:'మాంత్రికురాలు',photoH:'ఎవరికి చేద్దాం చేతబడి?',pick:'ఫోటో పెట్టు',change:'వేరే ఫోటో',hint:'ఫోటోని వేలితో జరిపి బొమ్మ ముఖంలో సరిగ్గా పెట్టు',zoom:'సైజు',turn:'తిప్పు',name:'పేరు (ఇష్టమైతే)',next:'బొమ్మ రెడీ!',bad:'ఈ ఫోటో తెరవలేకపోయాం. JPG లేదా PNG ఫోటో పెట్టి చూడు.',
  moodH:'ఏ రకం మంత్రాలు కావాలి?',good:'మంచి మంత్రాలు',goodS:'తిట్టకుండా దీవించు',normal:'మామూలు మంత్రాలు',normalS:'చిన్న చిన్న కష్టాలు',spicy:'బూతు మంత్రాలు',spicyS:'వెధవ, సన్నాసి లెవెల్ తిట్లు',
  subH:'ఏ పని కోసం మంత్రం?',catH:'ఏం జరగాలి?',own:'సొంత మంత్రం',ownH:'నీ మంత్రం నువ్వే రాయి',ownP:'ఉదా: వాడి సాక్సు ఎప్పుడూ ఒకటే దొరకాలి',go:'మొదలు పెట్టు',
  shout:{m:'పశుపతీ! పశుపతీ!',f:'అమ్మా బొమ్మాలీ!'},laka:'లక లక లక లక లక లక!',items:['నిమ్మకాయ','మిరపకాయ','లవంగం','ఈక'],target:'ఓ బొమ్మా! {n} మీద పని మొదలుపెట్టు!',swaha:'స్వాహా!',
  doneH:'చేతబడి పూర్తయింది!',doneP:'పని చేస్తుందా? అస్సలు చెయ్యదు. విరుగుడు కావాలంటే {n} కి ఒక బిర్యానీ కొనిపెట్టు.',again:'ఇంకో మంత్రం',other:'వేరే వాళ్ళకి',friend:'మన ఫ్రెండ్',mute:'సౌండ్',giftH:'మాంత్రికుల ఆర్గనైజేషన్‌కి దక్షిణ',giftP:'ఇవ్వాలనుకున్న వాళ్ళు ఏమైనా బహుమతులు ఇవ్వచ్చు. ₹16 నుండి ₹1016 వరకు, మీ ఇష్టం.',giftB:'🪔 దక్షిణ ఇవ్వు',giftN:'ఈ డబ్బు వెబ్‌సైట్ చేసినవాళ్ళకి వెళ్తుంది. ఇది విరాళం కాదు, పూజ కాదు.'},
 en:{title:'Sarada Chetabadi',back:'← Back',
  rulesH:'Wait, great sorcerer! Hear this first',
  rules:['This is only for fun. It is not real black magic, and we have no ghosts on staff.','Got a real grudge? Not here. Have a chai and talk it out.','Only use a photo of a friend who would laugh at this. Never use it to bully anyone.','The photo stays on your phone. We never receive it.'],
  agree:'I swear, only for fun!',whoH:'Who will perform it?',m:'Male mantrik',f:'Female mantrik',photoH:'Who gets the chetabadi?',pick:'Add a photo',change:'Change photo',hint:'Drag the photo until the face fits the doll',zoom:'Size',turn:'Turn',name:'Name (optional)',next:'Doll is ready!',bad:'We could not open this photo. Try a JPG or PNG.',
  moodH:'What kind of mantras?',good:'Good mantras',goodS:'Bless them instead',normal:'Normal mantras',normalS:'Small daily disasters',spicy:'Boothu mantras',spicyS:'Rude, at idiot-and-clown level',
  subH:'What is the mantra for?',catH:'What should happen?',own:'Write my own',ownH:'Write your own mantra',ownP:'Example: May they always find only one sock',go:'Begin',
  shout:{m:'Pasupathi! Pasupathi!',f:'Amma Bommali!'},laka:'Laka laka laka laka laka!',items:['Lemon','Chilli','Clove','Feather'],target:'O doll! Start working on {n}!',swaha:'Swaha!',
  doneH:'Chetabadi complete!',doneP:'Will it work? Not at all. To undo it, buy {n} a biryani.',again:'Another mantra',other:'Someone else',friend:'my friend',mute:'Sound',giftH:'Dakshina for the Mantrik Organisation',giftP:'Anyone who wants to can leave a gift. ₹16 to ₹1016, your choice.',giftB:'🪔 Give dakshina',giftN:'The money goes to the maker of this website. It is not a charity or a pooja.'}
};
const GIFT=''; // Topmate link for gifts. Empty hides the gift section.
const S = {lang:'te',step:'lang',img:null,x:0,y:0,z:1,r:0,name:'',who:'m',mood:'normal',last:{},cat:null,sub:null,curse:null};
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
function nextCurse(){const l=S.mood==='good'?S.cat.good:S.sub[S.mood],k=l[0].id,i=((S.last[k]??-1)+1)%l.length;S.last[k]=i;S.curse=l[i]}

const nap=ms=>new Promise(r=>setTimeout(r,ms)),hold=(p,ms)=>Promise.all([p,nap(ms)]); // at least ms, so lines stay readable when muted
function throwIn(from,fire,icon){if(calm)return;const a=from.getBoundingClientRect(),b=fire.getBoundingClientRect();
 for(let i=0;i<5;i++){const x=el('span',{className:'drop',ariaHidden:'true'},icon);x.style.left=a.left+a.width/2-17+'px';x.style.top=a.top+'px';document.body.append(x);
  const dx=b.left+b.width/2-a.left-a.width/2+(Math.random()*26-13),dy=b.top+b.height*.55-a.top;
  x.animate([{transform:'none'},{transform:`translate(${dx*.6}px,${dy-90}px) rotate(260deg) scale(1.25)`,offset:.6},{transform:`translate(${dx}px,${dy}px) rotate(520deg) scale(.3)`,opacity:.2}],{duration:560,delay:i*55,easing:'ease-in',fill:'both'}).finished.then(()=>x.remove(),()=>x.remove())}}

/* ---------- the mantrik speaks ---------- */
// Speak a line. ready() runs when its last word is over (the laugh may still be going).
const voiceLine=(m,add,REACT,id,text,cls,{ready,above,hit}={})=>{const cue=CUES[id],words=text.split(' ').map(w=>el('span',{className:'w'},w)),p=el('p',{className:'line '+(cls||'')});
 words.forEach((w,i)=>p.append(i?' ':'',w));m.replaceChildren(...(above?[el('p',{className:'line'},above)]:[]),p);
 let isReady=false;const go1=()=>{if(!isReady){isReady=true;ready?.()}};
 if(!cue){words.forEach(w=>w.classList.add('lit'));go1();return hold(speak(id,text),muted?1200+text.length*45:1800)}
 const total=cue.say.reduce((n,[a,b])=>n+b-a,0),end=cue.say.at(-1)[1],quick=cls==='say'?{skip:Math.max(0,cue.say[0][0]-.9),until:end+.3}:undefined;
 // start second of each word: by phrase when the counts fit the text on screen, else spread over the whole line
 const spread=(ws,[a,b])=>{const n=ws.reduce((k,w)=>k+w.textContent.length,0);let k=0;return ws.map(w=>{const x=a+(b-a)*k/n;k+=w.textContent.length;return x})};
 const known=(cue.words||[]).reduce((k,x)=>k+(x||0),0),free=words.length-known,fits=cue.words&&S.lang==='te'&&(cue.words.includes(null)?free>0:!free);let from=0;
 const at=fits?cue.say.flatMap((ph,i)=>{const k=cue.words[i]??free;return spread(words.slice(from,from+=k),ph)})
  :spread(words,[0,total]).map(x=>{for(const[a,b]of cue.say){if(x<=b-a)return a+x;x-=b-a}return end});
 const hits=[...cue.hits],ha=[...cue.ha];
 return hold(speak(id,text,(t)=>{words.forEach((w,i)=>{if(t>=at[i])w.classList.add('lit')});
  while(hits.length&&t>=hits[0][0]){const k=hits.shift()[1];hit?hit(k):REACT[k]?.()}
  while(ha.length&&t>=ha[0]){ha.shift();add('ha',170)}
  if(t>=end)go1()},quick),muted?1200+text.length*45:1800).then(()=>{words.forEach(w=>w.classList.add('lit'));go1()})};
const adder=sc=>(c,ms)=>{sc.classList.remove(c);void sc.offsetWidth;sc.classList.add(c);if(ms)setTimeout(()=>sc.classList.remove(c),ms)};
const sceneReact=add=>({drum(){FX.drum();add('thump',260)},fire(){add('flare',900)},crows(){flock(5);FX.caw(2)},lean(){add('lean',1500)},bolt(){lightning();FX.thunder();add('thump',300);add('flare',900)},shake(){add('wiggle',500)},fart(){FX.fart();add('thump',260)}});
const glow=(target,ms=2600)=>{const b=typeof target==='string'?document.querySelector(target):target;if(!b||b.disabled)return;b.classList.add('hot');setTimeout(()=>b.classList.remove('hot'),ms)};
// Says the lines of a screen one after another until the visitor moves on.
async function recite(sc,m,ids,extra={}){const add=adder(sc),react={...sceneReact(add),button(){glow('#app .btn.main')},gift(){const g=document.querySelector('.gift');g?.scrollIntoView({behavior:calm?'auto':'smooth',block:'center'});glow('.gift .btn',5000)},...extra};
 for(const id of ids){if(!sc.isConnected)return;await voiceLine(m,add,react,id,TALK[id][S.lang],'say');if(sc.isConnected)await nap(60)}}
// A small talking mantrik with a speech bubble, for the screens before and after the ritual.
function host(ids,{face=true,react,after}={}){const sc=el('section',{className:'talker'+(face?'':' noface')}),m=el('div',{className:'bubble',ariaLive:'polite'},el('p',{className:'line say'},'…'));
 if(face){const h=el('div',{className:'head'});h.innerHTML=mantrik(S.step==='lang'||S.step==='rules'?'m':S.who);sc.append(h)}sc.append(m);
 setTimeout(async()=>{await after;recite(sc,m,ids,react)},80);return sc}

/* ---------- screens ---------- */
const gift=()=>el('section',{className:'gift'},el('h3',{},t('giftH')),el('p',{},t('giftP')),el('a',{className:'btn main',href:GIFT,target:'_blank',rel:'noopener',onclick:()=>FX.bell()},t('giftB')),el('small',{},t('giftN')));
const BACK={rules:'lang',who:'rules',rise:'who',photo:'who',mood:'photo',cat:'mood',sub:'cat',own:'cat',ritual:()=>S.curse.id==='own'?'own':S.sub?'sub':'cat',done:'cat'};
const back=()=>{const b=BACK[S.step];return typeof b==='function'?b():b};
const go=step=>{hush();S.step=step;render();scrollTo(0,0)};
const screens={
 lang(){const ids=S.met?FLOW.lang:FLOW.first;S.met=true;return[el('h1',{},'సరదా చేతబడి'),doll(),host(ids,{after:greeted}),el('div',{className:'row'},btn('తెలుగు',()=>{S.lang='te';ambience();FX.boing();go('rules')},'main'),btn('English',()=>{S.lang='en';ambience();FX.boing();go('rules')}))]},
 rules:()=>[host(FLOW.rules),el('h2',{},t('rulesH')),el('div',{className:'rules'},...t('rules').map(r=>el('p',{},r))),btn(t('agree'),()=>{FX.thunder();lightning();go('who')},'main')],
 who:()=>[el('h2',{},t('whoH')),host(FLOW.who,{face:false,react:{m(){glow('.who-m')},f(){glow('.who-f')}}}),el('div',{className:'stack'},...['m','f'].map(g=>{const b=btn('',()=>{S.who=g;loadVoice();go('rise')},'who who-'+g);b.innerHTML=mantrik(g);b.append(el('span',{},t(g)));return b}))],
 // The chosen mantrik rises to their own film dialogue. A tap skips it.
 rise(){const sc=el('button',{className:'scene rise',type:'button'});sc.innerHTML=mantrik(S.who)+FIRE+FIRE;sc.append(el('span',{className:'shout'},t('shout')[S.who]));
  const next=()=>{if(S.step==='rise'&&sc.isConnected)go('photo')};sc.onclick=next;
  setTimeout(()=>{if(!sc.isConnected)return;lightning();flock(9);FX.thunder();hold(speak('select-'+S.who),3600).then(next)},60);
  return[sc]},
 photo(){const d=doll(),err=el('p',{className:'err',role:'alert'}),file=el('input',{type:'file',accept:'image/*',hidden:true});
  file.onchange=async()=>{if(!file.files[0])return;try{await load(file.files[0]);hush();FX.boing();render()}catch{err.textContent=t('bad')}};
  const out=[el('h2',{},t('photoH')),d,file,err];
  if(!S.img)return[host(FLOW.photo),...out,btn(t('pick'),()=>file.click(),'main')];
  const range=(k,min,max,step)=>{const i=el('input',{type:'range',min,max,step});i.value=S[k];i.oninput=()=>{S[k]=+i.value;place(d)};return i};
  const z=range('z',.5,4,.01),r=range('r',-180,180,1);draggable(d,()=>z.value=S.z);
  const name=el('input',{type:'text',maxLength:24,value:S.name,placeholder:t('name'),ariaLabel:t('name')});name.oninput=()=>S.name=name.value;
  return[host(FLOW.adjust),...out.slice(0,2),el('p',{style:'text-align:center'},t('hint')),file,err,el('label',{},t('zoom'),z),el('label',{},t('turn'),r),name,el('div',{className:'row'},btn(t('change'),()=>file.click()),btn(t('next'),()=>{FX.drum();go('mood')},'main'))]},
 mood:()=>[host(FLOW.mood,{react:{good(){glow('.stack .btn:nth-child(1)')},normal(){glow('.stack .btn:nth-child(2)')},spicy(){glow('.stack .btn:nth-child(3)')}}}),el('h2',{},t('moodH')),el('div',{className:'stack'},...[['good','😇'],['normal','😜'],['spicy','🌶️']].map(([m,i])=>big(i,t(m),t(m+'S'),()=>{S.mood=m;FX.boing();go('cat')})))],
 cat:()=>[el('h2',{},t('catH')),el('div',{className:'row'},...CATEGORIES.map(c=>big(c.icon,c[S.lang],'',()=>{S.cat=c;S.sub=null;c.id==='gas'?FX.fart():FX.boing();if(S.mood==='good'){nextCurse();go('ritual')}else go('sub')}))),btn(t('own'),()=>go('own'))],
 sub:()=>[el('h2',{},t('subH')),el('div',{className:'stack'},...S.cat.subs.map(u=>btn(u[S.lang],()=>{S.sub=u;FX.creak();nextCurse();go('ritual')})))],
 own(){const a=el('textarea',{rows:4,maxLength:120,placeholder:t('ownP'),ariaLabel:t('ownH')});return[el('h2',{},t('ownH')),a,btn(t('go'),()=>{const v=a.value.trim();if(!v)return a.focus();S.curse={id:'own',te:v,en:v};go('ritual')},'main')]},
 // Everything in the ritual follows the voice: words light up as they are said, and CUES tell the scene when to react.
 ritual(){const m=el('div',{className:'mantra',ariaLive:'polite'}),sc=el('div',{className:'scene'}),level=S.mood==='spicy'?'spicy':'normal';
  sc.innerHTML=mantrik(S.who)+FIRE+FIRE;sc.append(doll());
  const alive=()=>sc.isConnected,show=(...ls)=>m.replaceChildren(...ls.map(([x,c])=>el('p',{className:'line '+(c||'')},x)));
  const add=adder(sc),REACT=sceneReact(add);
  const perform=(...a)=>voiceLine(m,add,REACT,...a);
  sc.querySelector('.doll').onclick=()=>{add('wiggle');FX.boing()};
  const sw=btn(t('swaha'),async()=>{sw.dataset.used='1';sw.disabled=true;sw.classList.remove('hot');hush();let blown=false;
   const blast=()=>{if(blown||!alive())return;blown=true;sc.classList.add('boom');lightning();flock(9);FX.thunder();FX.caw(4);[0,.15,.3,.4,.5].forEach(x=>FX.drum(x));setTimeout(()=>{if(alive()){FX.cackle();FX.fart(1.3)}},1500)};
   add('flare');if(muted||!CUES.swaha)blast();
   await perform('swaha',t('swaha'),'curse',{hit:k=>k==='bolt'?blast():REACT[k]()});if(!alive())return;blast();await nap(1500);if(S.step==='ritual'&&alive())go('done')},'main');sw.disabled=true;
  let n=-1,nudge;
  const order=()=>{n++;const i=n,s=STEPS[i],x=s[level][S.lang],id=`step-${s.id}-${level[0]}`;items[i].classList.add('hot');
   const open=()=>{if(i===n&&alive())items[i].disabled=false};
   const wait=k=>{clearTimeout(nudge);if(k<2)nudge=setTimeout(()=>{if(i!==n||!alive()||items[i].disabled||document.hidden)return;const other=VOICES[`nudge-${s.id}-${S.who}`]&&level==='spicy';perform(other?`nudge-${s.id}`:id,x,'order').then(()=>{if(i===n&&!items[i].disabled)wait(k+1)})},7000)};
   perform(id,x,'order',{ready:open}).then(()=>{if(i===n&&!items[i].disabled)wait(0)})};
  const burn=async i=>{if(i!==n||items[i].disabled)return;clearTimeout(nudge);hush();items[i].disabled=true;items[i].classList.remove('hot');throwIn(items[i],sc.querySelectorAll('.fire')[i%2],STEPS[i].icon);
   FX.drum();FX.drum(.16);await nap(550);if(!alive())return;add('flare');add('wiggle');lightning();if(i%2)flock(4);show([t('laka'),'curse lit']);
   await hold(speak(i?'laka-short':'laka'),1800);if(!alive())return;sc.classList.remove('flare');i<STEPS.length-1?order():finish()};
  const pick=l=>l[Math.floor(Math.random()*l.length)];
  const finish=async()=>{FX.bell();const c2=pick(CHANTS.slice(level==='spicy'?3:4));await perform(c2.id,c2[S.lang]);if(!alive())return;const x=fill(t('target'));await perform('target',x);if(!alive())return;
   FX.heart();await hold(perform(S.curse.id,curseText(),'curse',{above:x}),2500);if(!alive())return;const open=()=>{if(alive()&&!sw.dataset.used){sw.disabled=false;sw.classList.add('hot')}};await perform('call',TALK.call[S.lang],'order',{ready:open,hit:()=>{}});open()};
  const items=STEPS.map((s,i)=>{const b=big(s.icon,t('items')[i],'',()=>burn(i));b.disabled=true;return b});
  const c=pick(CHANTS.slice(0,3));show([c[S.lang]]);
  setTimeout(async()=>{if(!alive())return;FX.bell();await perform(c.id,c[S.lang]);if(alive())order()},400);
  return[sc,m,el('div',{className:'tray'},...items),sw]},
 done(){const sc=el('div',{className:'scene'}),m=el('div',{className:'mantra',ariaLive:'polite'});sc.innerHTML=mantrik(S.who)+FIRE+FIRE;sc.append(doll());
  setTimeout(()=>recite(sc,m,[...(S.mood==='spicy'?FLOW.doneSpicy:FLOW.done),...(GIFT?FLOW.gift:[]),...FLOW.end]),500);
  return[sc,m,el('div',{className:'done stack'},el('h2',{},t('doneH')),el('p',{},fill(t('doneP')))),btn(t('again'),()=>go('cat'),'main'),btn(t('other'),()=>{Object.assign(S,{img:null,name:''});go('photo')}),...(GIFT?[gift()]:[])]}
};
function render(){document.documentElement.lang=S.lang;document.title=t('title');
 app.className=S.step==='lang'?'home':S.step==='photo'&&S.img?'adjust':'';app.replaceChildren(...screens[S.step]());
 const b=$('#back');b.hidden=!BACK[S.step];b.textContent=t('back');b.onclick=()=>go(back());$('#mute').ariaLabel=t('mute')}
$('#mute').onclick=e=>{setMute(!muted);e.currentTarget.textContent=muted?'🔇':'🔊';e.currentTarget.setAttribute('aria-pressed',muted)};
render();
