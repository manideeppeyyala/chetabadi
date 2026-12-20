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

function mantrik(g){const f=g==='f',id='k'+g,robe=f?'#5c0a16':'#1f1420';
 const lines=(list,w,c='#0a0406')=>`<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round">${list.map(d=>`<path d="${d}"/>`).join('')}</g>`;
 const both=x=>x+`<g transform="matrix(-1 0 0 1 400 0)">${x}</g>`;
 const skull=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M-11 0a11 12 0 1 1 22 0l-4 7v7H-7V7Z" fill="#d8c8a2" stroke="#0a0406" stroke-width="2"/><path d="M-5 0h.1M5 0h.1" stroke="#0a0406" stroke-width="7" stroke-linecap="round"/><path d="M-3 9v5M1 9v5M5 9v4" stroke="#0a0406" stroke-width="1.5"/></g>`;
 const arm=`<path d="M112 232Q54 250 50 170" fill="none" stroke="${robe}" stroke-width="34" stroke-linecap="round"/><path d="M34 176l-8 34 14-12 2 30 12-22 10 24 4-30 12 12-8-36Z" fill="${robe}"/><path d="M50 180Q44 160 48 144" stroke="url(#s${id})" stroke-width="15" fill="none"/>
  ${lines(['M46 146Q30 134 20 106','M46 142Q36 118 34 86','M50 140Q52 112 56 78','M54 142Q64 118 78 92','M54 150Q72 146 88 124'],8,'#7d5a48')}${lines(['M20 106Q14 92 18 78','M34 86Q30 70 36 56','M56 78Q56 60 64 48','M78 92Q86 80 98 74','M88 124Q98 116 106 118'],4.5,'#0a0406')}${lines(['M46 170Q44 158 48 150','M52 172Q54 160 51 150'],1.6,'#3a1719')}
  ${f?'<path d="M38 172h24M38 180h25" stroke="#d99a1e" stroke-width="4"/>':'<path d="M38 170h24M37 177h26" stroke="#8f1218" stroke-width="5"/>'}`;
 const hair=f?`<path d="M200 22C130 10 120 70 118 130 112 200 70 240 88 330H312C330 240 288 200 282 130 280 70 270 10 200 22Z" fill="#0a0406"/>`+both(lines(['M150 34Q104 6 96 44T58 62','M138 50Q96 44 92 84T50 108','M128 74Q96 84 100 122T66 150','M122 110Q92 140 104 176T78 214','M170 26Q140-6 118 8T84 4','M118 150Q84 200 100 240T72 300'],8)+lines(['M140 60Q120 110 124 180','M130 90Q110 170 116 250'],2,'#55464a'))
 :`<path d="M146 90Q112 150 112 260L148 250 160 120ZM254 90Q288 150 288 260L252 250 240 120Z" fill="#0a0406"/>`+both(lines(['M154 66Q118 110 124 180T108 262','M148 80Q110 130 112 190T92 246','M160 58Q132 90 136 160T126 270'],14)+lines(['M140 84Q116 140 122 220','M150 80Q130 130 132 230'],2.4,'#6a5c5c'));
 const crown=f?`${skull(200,34,1.15)}${both('<path d="M186 40Q150 34 138 62" fill="none" stroke="#d8c8a2" stroke-width="5" stroke-dasharray="9 5"/>')}`
 :both('<path d="M184 48Q140 44 112 22 96 6 104-12 78 4 88 32 108 66 170 68Z" fill="#b9a882" stroke="#0a0406" stroke-width="3"/><path d="m146 46-4 14M128 36l-7 12M112 22l-11 7" stroke="#4e3d2c" stroke-width="3"/>')+skull(200,34,1.45);
 const eye=`<ellipse cx="174" cy="112" rx="27" ry="19" fill="url(#o${id})"/><circle class="ember" cx="175" cy="112" r="20" fill="url(#g${id})"/><path d="M156 106Q176 100 192 118 172 124 156 106Z" fill="#ffdf5e"/><ellipse class="pupil" cx="176" cy="112" rx="2.6" ry="6.5" fill="#1b0003"/><path d="M152 98Q176 92 196 112" fill="none" stroke="#0a0406" stroke-width="${f?5:9}" stroke-linecap="round"/>`;
 return`<svg class="mantrik" viewBox="0 -14 400 344" role="img" aria-label="${f?'Female':'Male'} mantrik"><defs>
 <linearGradient id="s${id}" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#c4703a"/><stop offset=".45" stop-color="#75503f"/><stop offset="1" stop-color="#33222a"/></linearGradient>
 <radialGradient id="o${id}"><stop offset=".3" stop-color="#080203"/><stop offset="1" stop-color="#080203" stop-opacity="0"/></radialGradient>
 <radialGradient id="g${id}"><stop stop-color="#ff7a1c"/><stop offset="1" stop-color="#e01808" stop-opacity="0"/></radialGradient></defs>
 ${hair}<path d="M58 330Q74 220 166 206h68q92 14 108 124l-18-14-14 14Z" fill="${robe}"/>
 ${both(lines(['M150 214Q120 260 124 330','M170 216Q156 270 160 330','M104 240Q92 280 94 330'],4,f?'#2e040b':'#0a0406'))}${f?'<path d="M166 208Q230 262 330 296" stroke="#c98a1c" stroke-width="8" fill="none"/><path d="M162 218Q226 272 330 308" stroke="#c98a1c" stroke-width="2.5" fill="none"/>':both('<path d="M166 206 96 222l10 12-22 4 16 10-20 10 26 2 4 12 60-40Z" fill="#0d070c"/>')}
 <path d="M180 168h40v40q-20 18-40 0Z" fill="#3b2322"/><path d="M190 180v28M210 180v28" stroke="#1d0d10" stroke-width="3"/>
 <g class="arm l">${arm}</g><g transform="matrix(-1 0 0 1 400 0)"><g class="arm r">${arm}</g></g>
 <path d="M150 96Q148 50 200 50T250 96Q252 124 238 148 228 182 200 196 172 182 162 148 148 124 150 96Z" fill="url(#s${id})"/>
 ${both('<path d="M154 124Q166 142 178 176 164 162 158 146Z" fill="#1b0b0f" opacity=".75"/>')}${both(lines(['M176 70Q188 64 197 70','M174 80Q186 74 196 80','M160 130Q172 138 186 132','M164 136Q174 142 184 138','M188 142Q174 148 170 162'],1.8,'#1d0d10'))}
 ${f?'<path d="M148 116Q140 44 200 44 162 64 148 116ZM252 116Q260 44 200 44q38 20 52 72Z" fill="#0a0406"/>':''}
 ${both(eye)}
 <path d="M196 116q-2 16-10 24 14 8 28 0-8-8-10-24" fill="#4e3028"/><path d="M188 141l6-2M206 139l6 2" stroke="#0a0406" stroke-width="4" stroke-linecap="round"/>
 <ellipse cx="200" cy="88" rx="${f?10:7}" ry="${f?10:15}" fill="#d41118"/><path d="M200 100v12" stroke="#d41118" stroke-width="3" stroke-linecap="round"/>
 ${f?'<circle cx="215" cy="140" r="6" fill="none" stroke="#e0a52a" stroke-width="2.4"/>'+both('<path d="M147 130v8" stroke="#e0a52a" stroke-width="3"/>'+skull(147,148,.6)):''}
 ${f?'':'<path d="M156 138q12 8 22 10 22-8 44 0 12-2 22-10 4 40-8 78l-8-8-6 44-10-16-10 52-12-52-10 18-6-46-10 8q-12-38-8-78Z" fill="#0a0406"/>'+both(lines(['M172 170Q176 210 190 244','M166 160Q168 190 178 214'],2,'#6a5c5c'))}
 <g class="jaw"><path d="M172 151Q200 160 228 151 226 184 200 186 174 184 172 151Z" fill="#1e0104"/><path d="m180 180 4-9 5 10 5-9 6 10 5-9 6 9 5-9 4 7Q200 190 180 180Z" fill="#cdb673"/></g>
 <path d="m174 151 5 10 5-7 4 13 6-11 6 8 6-8 6 11 4-13 5 7 5-10Q200 160 174 151Z" fill="#dcc88a"/><path d="M188 166v9M212 166v6" stroke="#b00d14" stroke-width="3" stroke-linecap="round"/>
 ${crown}${[[134,226,.75],[152,246,.85],[175,260,.95],[225,260,.95],[248,246,.85],[266,226,.75]].map(a=>skull(...a)).join('')}${skull(200,272,1.25)}</svg>`}
const FIRE=`<svg class="fire" viewBox="0 0 80 120" aria-hidden="true"><g class="fl"><path d="M40 4Q70 44 66 76T40 108 14 78Q14 58 26 48q2 14 8 16Q28 34 40 4Z" fill="#e2401f"/><path d="M42 40q18 24 14 44t-16 22-16-22 10-20q2 8 6 8-4-16 2-32Z" fill="#ffc22e"/></g><path d="M8 104h64l-10 14H18Z" fill="#3a1512"/></svg>`;
