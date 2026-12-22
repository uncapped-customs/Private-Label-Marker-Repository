// Electro mill pattern archive: loads the data files and renders the page.
// The data lives in /data/*.json. See CONTRIBUTING.md before editing.
(async()=>{
// Leave REPO empty to work it out from the GitHub Pages address, or set it to 'owner/repo'
// if you put the site on your own domain.
let REPO='';
const get=f=>fetch('data/'+f,{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error(f);return r.json()});
let srcs,mk,pat,md,pt,sl;
try{[srcs,mk,md,pt,sl]=await Promise.all(['sources.json','markers.json','mods.json','parts.json','seals.json'].map(get));pat=(await Promise.all(mk.map(m=>get('patterns/'+m.key+'.json')))).flat()}
catch(e){document.getElementById('out').innerHTML='<div class="empty">The data files did not load ('+e.message+'). If you opened index.html straight from your computer, open the GitHub Pages address instead, or run a local server (see README).</div>';return}
const S=Object.fromEntries(Object.entries(srcs).map(([k,v])=>[k,[v.label,v.url]]));
const M=mk.map(x=>[x.key,x.name,x.summary]);
const C={insider:'Insider',consensus:'Consensus',claim:'Single claim',unknown:'Unknown'};
const D=pat.map(a=>({m:a.marker,n:a.name,y:a.years,by:a.milled_by,q:a.quantity,c:a.confidence,r:!!a.rare,note:a.note||'',s:(a.sources||[]).filter(k=>S[k]),i:a.image_search,p:a.photos||[]}));
const X=md.map(x=>[x.markers.join('|'),x.name,x.type,x.description||'',(x.sources||[]).filter(k=>S[k])]);
const PC=pt.categories;
const P=pt.parts.map(x=>[x.markers.join('|'),x.category,x.name,x.notes||'',(x.sources||[]).filter(k=>S[k])]);
const SL=sl.map(x=>[x.marker,x.assembly,x.location,x.size,x.quantity,x.material,x.metric_alternate||'',(x.sources||[]).filter(k=>S[k])]);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mname=k=>M.find(x=>x[0]==k)[1];
let cur=(location.hash||'').slice(1); if(!M.some(x=>x[0]==cur)) cur='all';
let rareOnly=false, term='', mods=false;
const rb=document.getElementById('rare');
const tabs=document.getElementById('tabs'), out=document.getElementById('out');
tabs.innerHTML=[['all','All']].concat(M.map(x=>[x[0],x[1]])).map(([k,l])=>`<button data-k="${k}" aria-pressed="${k==cur}">${l}</button>`).join('');
const st=document.getElementById('stats');
st.innerHTML=[[D.length,'patterns logged'],[D.filter(d=>d.r).length,'rare / one-off'],[D.filter(d=>d.c!='unknown').length,'with a count']].map(([n,l])=>`<div><b>${n}</b>${l}</div>`).join('');
const img=d=>'https://www.google.com/search?tbm=isch&q='+encodeURIComponent(d.i||(d.n.replace(/["()]/g,'')+' '+(d.m=='dm'?'Matrix':mname(d.m))+' paintball'));
const pics=d=>d.p.length?`<span class="gal">${d.p.map(f=>`<a href="img/${f}.jpg"><img src="img/${f}.jpg" alt="${esc(d.n)}, ${f.startsWith('catalog')?'Bob Long factory catalog page':f.startsWith('ad-')?'original magazine ad':f.endsWith('parts')?'disassembled':(f.endsWith('right')?'right':'left')+' side'}" loading="lazy"></a>`).join('')}</span>`:'';
const row=d=>`<tr class="${d.r?'isr':''}"><td class="n">${esc(d.n)}${d.note?`<span class="note">${esc(d.note)}</span>`:''}${pics(d)}</td><td>${esc(d.y)}</td><td>${esc(d.by)}</td><td class="qty">${esc(d.q)}<br><span class="pill c-${d.c}">${C[d.c]}</span></td><td class="ph"><a href="${img(d)}">Photos</a>${d.s.map(k=>`<a href="${esc(S[k][1])}">${esc(S[k][0])}</a>`).join('')}</td></tr>`;
const tbl=rows=>rows.length?`<div class="scroll"><table class="stack"><thead><tr><th>Pattern</th><th>Years</th><th>Milled by</th><th>Est. made</th><th>Photos &amp; sources</th></tr></thead><tbody>${rows.map(row).join('')}</tbody></table></div>`:`<div class="empty">Nothing matches.</div>`;
const KC={Mod:'c-consensus',Part:'c-unknown','How-to':'c-insider'};
const xrow=x=>`<tr><td class="n">${esc(x[1])}${x[3]?`<span class="note">${esc(x[3])}</span>`:''}</td><td><span class="pill ${KC[x[2]]}">${x[2]}</span></td><td class="ph">${x[4].map(k=>`<a href="${esc(S[k][1])}">${esc(S[k][0])}</a>`).join('')}</td></tr>`;
const xtbl=rows=>rows.length?`<div class="scroll"><table class="stack"><thead><tr><th>Mod or part</th><th>Type</th><th>Tutorials &amp; sources</th></tr></thead><tbody>${rows.map(xrow).join('')}</tbody></table></div>`:`<div class="empty">Nothing logged yet.</div>`;
const prow=x=>`<tr><td>${esc(x[1])}</td><td class="n">${esc(x[2])}${x[3]?`<span class="note">${esc(x[3])}</span>`:''}</td><td class="ph">${x[4].map(k=>`<a href="${esc(S[k][1])}">${esc(S[k][0])}</a>`).join('')}</td></tr>`;
const ptbl=rows=>rows.length?`<div class="scroll"><table class="stack"><thead><tr><th>Part</th><th>Makers &amp; models</th><th>Sources</th></tr></thead><tbody>${rows.map(prow).join('')}</tbody></table></div>`:`<div class="empty">Nothing logged yet.</div>`;
const AS={'003':[1.42,1.52],'004':[1.78,1.78],'005':[2.57,1.78],'006':[2.90,1.78],'007':[3.68,1.78],'008':[4.47,1.78],'009':[5.28,1.78],'010':[6.07,1.78],'011':[7.65,1.78],'012':[9.25,1.78],'013':[10.82,1.78],'014':[12.42,1.78],'015':[14.00,1.78],'016':[15.60,1.78],'017':[17.17,1.78],'018':[18.77,1.78],'020':[21.95,1.78],'022':[25.12,1.78],'023':[26.70,1.78],'111':[10.77,2.62],'112':[12.37,2.62],'113':[13.94,2.62],'114':[15.54,2.62],'118':[21.89,2.62]};
const asmm=z=>{const m=z.match(/^(\d{3})/);const d=m&&AS[m[1]];return d?`<span class="note">${d[0].toFixed(2)} × ${d[1].toFixed(2)} mm (ID × CS)</span>`:''};
const srow=x=>`<tr><td>${esc(x[1])}</td><td class="n">${esc(x[2])}</td><td><b>${esc(x[3])}</b>${asmm(x[3])}</td><td>${esc(x[4])}</td><td>${esc(x[5])}</td><td>${esc(x[6])}</td><td class="ph">${x[7].map(k=>`<a href="${esc(S[k][1])}">${esc(S[k][0])}</a>`).join('')}</td></tr>`;
const stbl=rows=>rows.length?`<p class="snote">Sizes are AS568 dash numbers (1/16-inch rings are 1.78 mm thick) unless marked in mm. The metric options are worked out from AS568 dimensions, not factory parts: a 2.0 mm cross-section gives about 12% more squeeze in a worn or loose groove. That is fine for static seals but adds drag on moving ones, so test bolt and hammer seals before gaming them.</p><div class="scroll"><table class="stack"><thead><tr><th>Assembly</th><th>Location</th><th>Size</th><th>Qty</th><th>Material / durometer</th><th>Metric option &amp; notes</th><th>Sources</th></tr></thead><tbody>${rows.map(srow).join('')}</tbody></table></div>`:`<div class="empty">Nothing logged yet.</div>`;
function renderMods(t){
 out.innerHTML=M.filter(x=>cur=='all'||x[0]==cur).map(([k,l])=>{
  const rows=X.filter(x=>x[0].split('|').includes(k)&&(!t||(x[1]+' '+x[3]).toLowerCase().includes(t)));
  const parts=P.filter(x=>x[0].split('|').includes(k)&&(!t||(x[1]+' '+x[2]+' '+x[3]).toLowerCase().includes(t))).sort((a,b)=>PC.indexOf(a[1])-PC.indexOf(b[1]));
  const seals=SL.filter(x=>x[0]==k&&(!t||x.slice(1,7).join(' ').toLowerCase().includes(t)));
  if(!rows.length&&!parts.length&&!seals.length&&t) return '';
  return `<section id="${k}-mods"><div class="mh"><h2>${l}: mods &amp; parts</h2></div><h3>DIY mods &amp; how-tos</h3>${xtbl(rows)}<h3>Aftermarket parts catalog</h3>${ptbl(parts)}<h3>Seal list</h3>${stbl(seals)}</section>`;
 }).join('')||'<div class="empty">Nothing matches.</div>';
}

// Teams and private-label companies, matched on pattern name and "milled by". Only groups with 3+ entries get a section.
const GROUPS=[['San Diego Dynasty',/Dynasty/],['Russian Legion',/Russian Legion/],['Ripper / Jim Eaton',/Ripper|Eaton/],['Dye',d=>/^Dye\b/.test(d.by)],['Warped Sportz (Dark)',d=>/Warped Sportz/.test(d.by)],['Adrenalin',/Adrenalin/],['Cobra',/Cobra|Mamba/],['Lasoya',/Lasoya/],['Impact',/Impact/],['Shocktech',/Shocktech/],['Ironmen',/Ironmen/],['Team Strange',/Strange/],['FreeFlow',/free ?flow/i],['XSV',d=>/XSV/.test(d.by)],['Destructive Customs',/Destructive Customs|\bDC\b/],['JMJ Concepts',/JMJ/],['Dan Bonebrake',/Bonebrake/],['Toxic',/Toxic/],['Naughty Dogs',/Naughty Dogs/],['Adventure Beach',/Adventure Beach/],['Hybrid Technologies',/Hybrid/],['Ton Ton Flinguers',/Ton ?Ton/],['Octane',/Octane/],['Nasty',/Nasty/],["Pev's Paintball",/Pev's/],['Ground Zero',/\bGZ\b|Ground Zero/],['Element',/Element/],['Aardvark',/Aardvark/],['Joy Division',/Joy/],['Master Tech',/Master Tech/],['Arsenal',/Arsenal/],['KAPP',/KAPP/],['Highlander (Action Pursuit)',/Highlander/],['Immortal (OTE)',/Immortal/],['Planet Eclipse private labels',d=>/Planet Eclipse for /.test(d.by)]];
const inGroup=(g,d)=>typeof g[1]==='function'?g[1](d):g[1].test(d.n+' '+d.by);
let teams=false;
function renderTeams(t){
 const hit=d=>(!t||[d.n,d.y,d.by,d.note,d.q].join(' ').toLowerCase().includes(t))&&(!rareOnly||d.r)&&(cur=='all'||d.m==cur);
 const lab=d=>({...d,n:d.m=='aka'?d.n:mname(d.m)+' · '+d.n});
 const secs=GROUPS.map(g=>[g[0],D.filter(d=>inGroup(g,d))]).filter(([,a])=>a.length>2).map(([n,a])=>[n,a.length,a.filter(hit)]).filter(([,,a])=>a.length).sort((x,y)=>y[1]-x[1]);
 out.innerHTML=secs.map(([n,c,a])=>`<section><div class="mh"><h2>${esc(n)}</h2><p>${c} entries across the archive${a.length<c?`, ${a.length} shown`:''}.</p></div>${tbl(a.map(lab))}</section>`).join('')||'<div class="empty">Nothing matches.</div>';
}
function render(){
 const t=term.toLowerCase();
 rb.hidden=mods;
 if(mods) return renderMods(t);
 if(teams) return renderTeams(t);
 const hit=d=>!t||[d.n,d.y,d.by,d.note,d.q].join(' ').toLowerCase().includes(t);
 out.innerHTML=M.filter(x=>cur=='all'||x[0]==cur).map(([k,l,desc])=>{
  const all=D.filter(d=>d.m==k&&hit(d));
  const prod=all.filter(d=>!d.r), rare=all.filter(d=>d.r);
  if(!all.length&&t) return '';
  return `<section id="${k}"><div class="mh"><h2>${l}</h2><p>${esc(desc)}</p></div>${rareOnly?'':`<h3>Production &amp; private-label patterns</h3>${tbl(prod)}`}<h3 class="r">Ultra-low quantity &amp; one-offs</h3>${tbl(rare)}</section>`;
 }).join('')||'<div class="empty">Nothing matches.</div>';
}
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=b.dataset.k;tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));try{history.replaceState(null,'',cur=='all'?' ':'#'+cur)}catch(_){}render()});
document.getElementById('q').addEventListener('input',e=>{term=e.target.value;render()});
const vb=document.getElementById('view'),tvb=document.getElementById('teamv');vb.addEventListener('click',()=>{mods=!mods;if(mods){teams=false;tvb.setAttribute('aria-pressed',false)}vb.setAttribute('aria-pressed',mods);render()});tvb.addEventListener('click',()=>{teams=!teams;if(teams){mods=false;vb.setAttribute('aria-pressed',false)}tvb.setAttribute('aria-pressed',teams);render()});
rb.addEventListener('click',()=>{rareOnly=!rareOnly;rb.setAttribute('aria-pressed',rareOnly);render()});
document.getElementById('srcs').innerHTML=['aka','angels','lib','lopez','zd','sft','mtx','faq'].map(k=>`<li><a href="${esc(S[k][1])}">${esc(S[k][0])}</a></li>`).join('');
render();
const lb=document.getElementById('lb'),lbi=document.getElementById('lbi'),lbc=document.getElementById('lbc');
document.addEventListener('click',e=>{const a=e.target.closest('.gal a');if(!a)return;e.preventDefault();const im=a.querySelector('img');lbi.src=a.getAttribute('href');lbi.alt=im?im.alt:'';lbc.textContent=im?im.alt:'';try{lb.showModal()}catch(_){lb.setAttribute('open','')}});
const lbclose=()=>{try{lb.close()}catch(_){lb.removeAttribute('open')}};
document.getElementById('lbx').addEventListener('click',lbclose);
lb.addEventListener('click',e=>{if(e.target===lb||e.target===lbi)lbclose()});
// Contribute links point at this repo's issue forms.
if(!REPO&&location.hostname.endsWith('.github.io')){const owner=location.hostname.split('.')[0];const seg=location.pathname.split('/')[1];REPO=owner+'/'+(seg&&!seg.includes('.')?seg:location.hostname)}
const cb=document.getElementById('contrib');
if(REPO&&cb){const u='https://github.com/'+REPO;cb.innerHTML=[['new-pattern.yml','Add a pattern or a count'],['correction.yml','Correct an entry'],['photo.yml','Send a photo']].map(([t,l])=>`<li><a href="${u}/issues/new?template=${t}">${l}</a></li>`).join('')+`<li><a href="${u}">See the data and edit history</a></li>`}
})();
