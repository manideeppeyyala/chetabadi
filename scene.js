// Night scene: background, crows, the two mantriks. All original SVG.
const CROW=`<svg viewBox="0 0 120 60" aria-hidden="true"><g fill="#050204"><path d="M22 34q18-12 46-5l26-4 20 5-18 5q-22 12-46 7L14 48l10-9-14-3Z"/><path class="wing" d="M44 31Q40 4 66 0l-2 8 10-3-5 9 9 0-10 17Z"/></g><circle cx="97" cy="28" r="1.8" fill="#ff3b1f"/></svg>`;
document.querySelector('#bg').innerHTML=`
<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090307"/><stop offset=".45" stop-color="#2b0710"/><stop offset=".8" stop-color="#13040a"/></linearGradient>
 <radialGradient id="halo"><stop offset=".3" stop-color="#e2401f" stop-opacity=".65"/><stop offset="1" stop-color="#e2401f" stop-opacity="0"/></radialGradient></defs>
 <rect width="400" height="800" fill="url(#sky)"/><circle cx="286" cy="130" r="170" fill="url(#halo)"/>
 <circle cx="286" cy="130" r="66" fill="#d8431f"/><g fill="#a92c14"><circle cx="264" cy="112" r="13"/><circle cx="306" cy="150" r="17"/><circle cx="300" cy="96" r="7"/><circle cx="262" cy="158" r="7"/></g>
 <g fill="none" stroke="#060205" stroke-linecap="round"><path stroke-width="46" d="M-6 800Q34 560 4 330"/><path stroke-width="22" d="M8 400Q30 250 120 190M4 340Q0 220 40 110"/><path stroke-width="10" d="M70 228Q150 210 232 226M104 198Q150 150 160 92M28 150Q80 100 92 40"/><path stroke-width="5" d="M180 216q40-30 66-30M154 130q30-20 36-50M130 206q10 30 50 40M60 112q-4-40-30-70M84 72q30-10 40-36"/><path stroke-width="2.5" d="M96 208v150M122 200v96M150 214v120M176 218v70M206 222v100M60 240v170"/></g>
 <path d="M0 650Q90 600 200 640T400 620V800H0Z" fill="#070205"/>
 <g fill="#070205"><path d="M318 640v-52q16-22 32 0v52ZM362 634v-34q12-16 26 0v34ZM262 644v-28q10-14 22 0v28Z"/></g>
</svg><div class="fog"></div><div class="fog two"></div><div id="crows"></div><div id="flash"></div>`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function crow(){if(calm||document.hidden)return;const c=document.createElement('div'),left=Math.random()<.5,s=.5+Math.random()*1.1;
 c.className='crow'+(left?' rev':'');c.style.cssText=`top:${3+Math.random()*62}%;--s:${s};--dy:${Math.round(Math.random()*200-130)}px;animation-duration:${(9-s*3.2).toFixed(1)}s`;
 c.innerHTML=CROW;c.onanimationend=e=>{if(e.target===c)c.remove()};document.querySelector('#crows').append(c)}
function flock(n){for(let i=0;i<n;i++)setTimeout(crow,i*170)}
setInterval(crow,2100);flock(3);
function lightning(){if(calm)return;const f=document.querySelector('#flash');f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}

function mantrik(g){const f=g==='f',id='sk'+g;
 const eye=x=>`<g><path d="M${x-19} 112q18-18 38 0-18 13-38 0Z" fill="#ffd028"/><circle class="pupil" cx="${x}" cy="110" r="4.5" fill="#120306"/></g>`;
 const arm=`<path d="M112 226Q52 244 50 168" fill="none" stroke="${f?'#74101f':'#3a1c30'}" stroke-width="38" stroke-linecap="round"/><path d="M50 172v-20" stroke="url(#${id})" stroke-width="25"/>${f?'<path d="M36 166h28M36 158h28" stroke="#f0a51a" stroke-width="4"/>':'<path d="M36 162h28" stroke="#7c1b12" stroke-width="7"/>'}<path d="M50 142 24 112M47 136 36 96M52 134 53 90M56 136 70 98M58 144 82 124" stroke="#a85f38" stroke-width="9" stroke-linecap="round"/><path d="m24 112-7-12M36 96l-4-13M53 90v-14M70 98l5-12M82 124l10-6" stroke="#1a070b" stroke-width="5" stroke-linecap="round"/>`;
 const strand=(d,w)=>`<path d="${d}" fill="none" stroke="#080306" stroke-width="${w}" stroke-linecap="round"/>`;
 const hair=f?`<path d="M200 18C118 12 112 90 116 150c-4 60-40 90-30 160l26-26 6 40 26-34h112l26 34 6-40 26 26c10-70-26-100-30-160 4-60-2-138-84-132Z" fill="#080306"/>${strand('M124 70Q84 90 96 150M276 70q40 20 28 80M130 44Q96 40 90 80M270 44q34-4 40 36',6)}`
 :`<ellipse cx="200" cy="26" rx="34" ry="25" fill="#080306"/><path d="M180 44h40" stroke="#c3272b" stroke-width="9"/>${strand('M152 70Q116 130 128 238M248 70q36 60 24 168M162 60Q136 120 146 220M238 60q26 60 16 160',19)}<path d="M146 104Q142 40 200 42t54 62Z" fill="#080306"/>`;
 return`<svg class="mantrik" viewBox="0 0 400 330" role="img" aria-label="${f?'Female':'Male'} mantrik"><defs><linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#d27a3c"/><stop offset=".6" stop-color="#8b4429"/><stop offset="1" stop-color="#4a1f1c"/></linearGradient></defs>
 ${hair}<path d="M74 330Q82 218 168 200h64q86 18 94 130Z" fill="${f?'#74101f':'#3a1c30'}"/>${f?'<path d="M168 200Q230 250 318 290" stroke="#e09a18" stroke-width="9" fill="none"/>':''}
 <path d="M178 160h44v36q-22 22-44 0Z" fill="#5c2a20"/>
 <g class="arm l">${arm}</g><g transform="translate(400 0) scale(-1 1)"><g class="arm r">${arm}</g></g>
 <path d="M150 104Q148 52 200 52t50 52q0 50-50 84-50-34-50-84Z" fill="url(#${id})"/>
 ${f?'<path d="M148 112Q144 46 200 44 168 62 148 112ZM252 112Q256 46 200 44q32 18 52 68Z" fill="#080306"/><circle cx="214" cy="137" r="5" fill="none" stroke="#f5b61c" stroke-width="2.5"/><path d="M148 130v16M252 130v16" stroke="#f5b61c" stroke-width="6" stroke-linecap="round"/>':''}
 <g fill="#180609"><ellipse cx="176" cy="112" rx="25" ry="17"/><ellipse cx="224" cy="112" rx="25" ry="17"/></g>${eye(176)}${eye(224)}
 <path d="M150 88 194 104M250 88 206 104" stroke="#080306" stroke-width="${f?6:10}" stroke-linecap="round"/>
 <ellipse cx="200" cy="80" rx="${f?10:8}" ry="${f?10:14}" fill="#e0201b"/><path d="M196 116l-7 22h22" fill="none" stroke="#3a1512" stroke-width="3"/>
 ${f?'':'<path d="M150 124q4 22 24 24 26-10 52 0 20-2 24-24 8 60-18 88-14 18-32 50-18-32-32-50-26-28-18-88Z" fill="#0c0508"/>'}
 <path d="M176 150q24 9 48 0-5 24-24 24t-24-24Z" fill="#2a0308"/><path d="m180 152 5 7 5-5 5 6 5-5 5 5 5-6 5 5 5-7q-20 6-40 0Z" fill="#f4e3b5"/>
 <g fill="#e9d9b4" stroke="#12060a" stroke-width="2">${[[142,222],[160,240],[240,240],[258,222]].map(([x,y])=>`<path d="M${x-9} ${y}a9 9 0 1 1 18 0l-4 6v5h-10v-5Z"/><path d="M${x-4} ${y}h.1M${x+4} ${y}h.1" stroke-width="5" stroke-linecap="round"/>`).join('')}</g></svg>`}
const FIRE=`<svg class="fire" viewBox="0 0 80 120" aria-hidden="true"><g class="fl"><path d="M40 4Q70 44 66 76T40 108 14 78Q14 58 26 48q2 14 8 16Q28 34 40 4Z" fill="#e2401f"/><path d="M42 40q18 24 14 44t-16 22-16-22 10-20q2 8 6 8-4-16 2-32Z" fill="#ffc22e"/></g><path d="M8 104h64l-10 14H18Z" fill="#3a1512"/></svg>`;
