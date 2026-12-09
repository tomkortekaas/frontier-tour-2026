'use strict';
const {sessions,groups,features,goals}=DATA;
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='frontier-utrecht-2026-v1';
const defaults=()=>({version:1,lang:'nl',selected:[],swaps:{},checks:{},comments:{},notes:[]});
let state=defaults(), storageError=false;
try { const raw=localStorage.getItem(key); if(raw)state=validate(JSON.parse(raw)); } catch { storageError=true; }
function validate(v){
 const plain=o=>o && typeof o==='object' && !Array.isArray(o);
 if(!plain(v)||v.version!==1||!['nl','en'].includes(v.lang)||!Array.isArray(v.selected)||!v.selected.every(x=>sessions.some(s=>s.id===x&&s.type==='Alternatief'))||!Array.isArray(v.notes))throw Error();
 for(const [k,type] of [['comments','string'],['checks','boolean']]){
  if(!plain(v[k])||!Object.entries(v[k]).every(([id,val])=>/^(q\d+-\d+|f\d+|g\d+)$/.test(id)&&typeof val===type))throw Error();
 }
 const fields=['id','title','body','session','subject','type','priority','date'];
 if(!v.notes.every(n=>plain(n)&&fields.every(f=>typeof n[f]==='string')&&/^[\w-]+$/.test(n.id)&&Number.isFinite(Date.parse(n.date)))||new Set(v.notes.map(n=>n.id)).size!==v.notes.length)throw Error();
 const swaps=v.swaps??{};
 if(!plain(swaps)||!Object.entries(swaps).every(([base,id])=>Object.hasOwn(DATA.fallbacks,base)&&(base===id||DATA.fallbacks[base].includes(id))))throw Error();
 v={...v,swaps};
 return Object.fromEntries(Object.keys(defaults()).map(k=>[k,v[k]]));
}
function save(){try{localStorage.setItem(key,JSON.stringify(state));return true}catch{say('Opslaan mislukt. Exporteer je gegevens als back-up.');return false}}
let toast;
function say(msg){$('#status').textContent=msg;clearTimeout(toast);toast=setTimeout(()=>$('#status').textContent='',4500)}
const labels=['Vandaag','Programma','Vragen','Features','Notities'];
const paths=['<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>','<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18"/>','<path d="M4 4h16v13H9l-5 4zM9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 2h.01"/>','<path d="m12 2 9 5-9 5-9-5zm-9 10 9 5 9-5M3 17l9 5 9-5"/>','<path d="M4 4h12v3M4 4v17h14v-7m-9 2 1-4 9-9 3 3-9 9z"/>'];
let tab=0,edit=null,search='',filter='Alle typen',preview=null;
const minute=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const sessionById=new Map(sessions.map(s=>[s.id,s]));
const itinerary=sessions.filter(s=>s.type!=='Alternatief');
const ownerOf=id=>Object.keys(DATA.fallbacks).find(base=>DATA.fallbacks[base].includes(id));
function agenda(){
 const resolve=s=>sessionById.get(state.swaps[s.id])||s;
 const extras=sessions.filter(s=>state.selected.includes(s.id)&&!state.swaps[ownerOf(s.id)]);
 const plan=[...extras];
 const early=extras.find(x=>x.end<itinerary[0].start);
 itinerary.forEach((s,i)=>{
  if(s.type!=='Vrij'){plan.push(resolve(s));return}
  // A break runs between the presentations actually chosen on either side.
  const start=i?resolve(itinerary[i-1]).end:(early?.end||s.start);
  const end=i+1<itinerary.length?resolve(itinerary[i+1]).start:s.end;
  let cursor=start;
  for(const x of [...extras].sort((a,b)=>a.start.localeCompare(b.start))){
   if(x.end<=cursor||x.start>=end)continue;
   if(cursor<x.start)plan.push({...s,start:cursor,end:x.start});
   cursor=x.end;
  }
  if(cursor<end)plan.push({...s,start:cursor,end});
 });
 return plan.sort((a,b)=>a.start.localeCompare(b.start));
}
const loc=s=>s.loc||'Jaarbeurs Utrecht';
function timing(){
 const stamp=preview?'2026-12-10 '+preview:fmt.format(new Date()),date=stamp.slice(0,10),time=stamp.slice(-5),m=minute(time);
 const plan=agenda(),start=plan[0].start;
 const before=date<'2026-12-10'||(date==='2026-12-10'&&time<start),after=date>'2026-12-10'||(date==='2026-12-10'&&m>=1020);
 const active=before||after?[]:plan.filter(s=>s.start<=time&&s.end>time);
 const chosen=active.filter(s=>state.selected.includes(s.id));
 const next=after?[]:plan.filter(s=>s.type!=='Vrij'&&(date<'2026-12-10'||s.start>time));
 return {date,time,m,start,before,after,active:chosen.length?chosen:active,next:next.filter(s=>s.start===next[0]?.start)};
}
function sessionBackground(s){
 if(!s.about)return '';
 const people=s.speakers.map(p=>`<li><strong>${esc(p.name)}</strong>${p.org?' · '+esc(p.org):''}</li>`).join('');
 return `<details class="session-background" data-background="${s.id}"><summary>Inhoud en sprekers</summary><p>${esc(s.about)}</p><b>${s.stream?'Sprekers op de Mainstage':s.speakers.length===1?'Spreker':'Sprekers'}</b><ul>${people}</ul></details>`;
}
function altList(items){return items.map(s=>`<div class="item"><small>${s.start}–${s.end} · ${loc(s)}</small><h3>${esc(s.title)}</h3>${s.tip?'<p>'+esc(s.why)+'</p>':''}${sessionBackground(s)}<button data-alt="${s.id}" aria-pressed="${state.selected.includes(s.id)}">${state.selected.includes(s.id)?'Verwijderen uit programma':'Toevoegen aan programma'}</button>${conflict(s)}</div>`).join('')}
function walkMargin(a,b){
 if(!a.loc||!b.loc||a.loc===b.loc)return 0;
 return a.loc.split(',')[0]===b.loc.split(',')[0]?5:10;
}
function conflict(s,base){
 const issues=agenda().filter(x=>x.type!=='Vrij'&&x.id!==s.id&&(!base||(x.id!==base&&ownerOf(x.id)!==base))).flatMap(x=>{
  if(s.start<x.end&&x.start<s.end)return ['Overlap met '+x.title+' ('+x.start+'–'+x.end+').'];
  const gap=Math.max(minute(x.start)-minute(s.end),minute(s.start)-minute(x.end));
  const walk=walkMargin(s,x);
  return gap<walk?[`Zaalwisseling van ${gap} min bij ${x.title} · reken op circa ${walk} min lopen.`]:[];
 });
 return issues.map(x=>`<p class="warn">${esc(x)}</p>`).join('');
}
function choices(s){
 const base=DATA.fallbacks[s.id]?s.id:ownerOf(s.id);
 if(!base)return '';
 const original=sessionById.get(base),current=sessionById.get(state.swaps[base])||original;
 const cards=DATA.fallbacks[base].map(id=>{
  const alt=sessionById.get(id),walk=walkMargin(current,alt);
  const delay=minute(alt.start)-minute(current.start);
  const tight=walk>0&&delay<walk?' Vertrek vóór de start van je geplande sessie om op tijd te zijn.':'';
  return `<div class="item"><small>${alt.start}–${alt.end} · ${esc(alt.loc)} · ${esc(alt.code)}</small><h3>${esc(alt.title)}</h3><p>${esc(alt.why)}</p>${sessionBackground(alt)}${walk?`<p class="muted">Vanaf ${esc(current.loc)} · circa ${walk} min lopen.${tight}</p>`:''}${conflict(alt,base)}${current.id===id?'<small>In je programma</small>':`<button data-base="${base}" data-follow="${id}">Volg deze sessie</button>`}</div>`;
 }).join('');
 const restore=current.id!==base?`<div class="item"><p>Oorspronkelijk · ${esc(original.title)}</p>${conflict(original,base)}<button data-base="${base}" data-follow="${base}">Terug naar oorspronkelijke sessie</button></div>`:'';
 return `<details data-choices="${base}"><summary>Vol? Bekijk alternatieven</summary>${cards}${restore}</details>`;
}
function detail(s){return `<small>${s.start}–${s.end} · ${loc(s)}</small><h3>${esc(s.title)}</h3>${s.why?`<p>${esc(s.why)}</p><p class="ask"><b>Vraag om te onthouden</b><br>${esc(s.question||groups[s.topic].nl[0])}</p>`:''}${sessionBackground(s)}${choices(s)}`;}
function today(){
 const t=timing(), duration=1020-minute(t.start), progress=t.before?0:t.after?duration:t.m-minute(t.start);
 const related=sessions.filter(s=>s.type==='Alternatief'&&!ownerOf(s.id)&&[...t.active,...t.next].some(x=>s.start<x.end&&x.start<s.end));
 return `<section class="hero"><span class="eyebrow">Jaarbeurs Utrecht</span><b class="clock">${t.time}</b><h1>Microsoft Frontier Tour</h1><p>Donderdag 10 december 2026</p>${preview?'<b class="test">Gesimuleerde tijd</b>':''}<progress aria-label="Voortgang congresdag" max="${duration}" value="${progress}"></progress><div class="ends"><span>${t.start}</span><span>17:00</span></div></section><section class="card"><p class="eyebrow accent">Nu</p>${t.before?`<h2>Voor je programma</h2><p>De deuren openen om 07:00. Je persoonlijke programma begint om ${t.start}.</p>`:t.after?'<h2>Je persoonlijke programma is afgerond</h2><p>Je programma en notities blijven beschikbaar.</p>':t.active.map(s=>(s.type==='Vrij'?'<p class="muted">Pauze & vrije tijd</p>':'')+detail(s)).join('')}</section>${t.next.length?`<section class="card"><p class="eyebrow accent">Hierna · ${t.next[0].start}</p>${t.next.map(detail).join('')}${t.date==='2026-12-10'?`<small>Begint over ${minute(t.next[0].start)-t.m} minuten.</small>`:''}</section>`:''}${related.length?`<details><summary>Alternatieven rond dit tijdstip</summary>${altList(related)}</details>`:''}<details><summary>Mijn doelen voor de dag</summary><p>Kies wat je wilt meenemen uit de gesprekken.</p>${goals.map((g,i)=>check('g'+i,g)).join('')}</details>`;
}
function program(){
 const slots=agenda().map(s=>{
  const base=ownerOf(s.id)||s.id;
  const color=s.type==='Vrij'?'free':s.type==='Hoofdsessie'?'':'optional';
  const remove=state.selected.includes(s.id)&&!state.swaps[ownerOf(s.id)]?`<button data-alt="${s.id}">Verwijderen uit programma</button>`:'';
  return `<article data-slot="${base}" class="card slot ${color}"><details class="session-info"><summary><small>${s.start}–${s.end} · ${s.type}</small>${esc(s.title)}</summary><p>${loc(s)} ${s.code?'· '+s.code:''}</p>${s.why?'<p>'+esc(s.why)+'</p>':''}${s.type!=='Vrij'?conflict(s):''}${remove}</details>${sessionBackground(s)}${choices(s)}</article>`;
 });
 const extras=sessions.filter(s=>s.type==='Alternatief'&&!s.tip&&(!ownerOf(s.id)||state.selected.includes(s.id)));
 return `<h1>Programma</h1><p class="muted">Congres 07:00–17:15 · Jouw route ${agenda()[0].start}–17:00</p><details id="tips"><summary>Twee optionele tips</summary>${altList(sessions.filter(s=>s.tip))}</details><div class="timeline">${slots.join('')}</div><details id="alternatives"><summary>Overige alternatieve sessies</summary>${altList(extras)}</details>`;
}
function check(id,label){return `<label><input type="checkbox" data-check="${id}" ${state.checks[id]?'checked':''}>${esc(label)}</label>`;}
function annotation(id,label){return `<div class="item">${check(id,label)}<label>Notitie<textarea data-comment="${id}">${esc(state.comments[id])}</textarea></label></div>`;}
function questions(){return `<h1>Vragen</h1><p class="muted">Gespreksvragen voor de experts.</p><button id="lang">${state.lang==='nl'?'English':'Nederlands'}</button>${groups.map((g,i)=>`<details><summary><small>${g.name}</small>${esc(g[state.lang][0])}</summary>${g[state.lang].map((q,j)=>annotation(`q${i}-${j}`,j?q:state.lang==='nl'?'Hoofdvraag besproken':'Main question discussed')).join('')}</details>`).join('')}`;}
function catalog(){return `<h1>Features</h1><p class="muted">Onderwerpen om te verkennen met de experts.</p><div class="grid">${features.map(([name,desc],i)=>`<details><summary>${esc(name)}</summary><p>Te verkennen: ${esc(desc)}.</p>${annotation('f'+i,'Besproken')}</details>`).join('')}</div>`;}
const types=['Inzicht','Actie','Vraag','Contactpersoon','Idee'],priorities=['Normaal','Hoog','Laag'];
const options=(items,value)=>items.map(x=>`<option ${x===value?'selected':''}>${esc(x)}</option>`).join('');
const sessionName=id=>sessions.find(s=>s.id===id)?.title||'Losse notitie';
function noteList(){
 const matches=state.notes.filter(n=>(filter==='Alle typen'||n.type===filter)&&[n.title,n.body,n.subject,n.priority,sessionName(n.session)].join(' ').toLocaleLowerCase().includes(search.toLocaleLowerCase()));
 return matches.map(n=>`<article class="card"><small>${esc(n.type)} · ${esc(n.priority)} · ${fmt.format(new Date(n.date))}</small><h3>${esc(n.title||'Zonder titel')}</h3><p>${esc(n.body.slice(0,160))}</p><small>${esc(sessionName(n.session))} · ${esc(n.subject)}</small><p><button data-edit="${esc(n.id)}">Bewerken</button></p></article>`).join('')||'<p class="muted">Geen notities gevonden.</p>';
}
function notes(){
 const n=state.notes.find(n=>n.id===edit);
 if(n)return `<h1>Notitie</h1><p class="muted">Wijzigingen worden op dit apparaat bewaard.</p><div class="card"><label>Titel<input id="note-title" data-field="title" value="${esc(n.title)}"></label><label>Vrije tekst<textarea rows="5" data-field="body">${esc(n.body)}</textarea></label><label>Sessie<select data-field="session"><option value="">Losse notitie</option>${sessions.map(s=>`<option value="${s.id}" ${s.id===n.session?'selected':''}>${s.start} · ${esc(s.title)}</option>`).join('')}</select></label><label>Onderwerp<input list="topics" data-field="subject" value="${esc(n.subject)}"></label><datalist id="topics">${options(groups.map(g=>g.name),'')}</datalist><label>Type<select data-field="type">${options(types,n.type)}</select></label><label>Prioriteit<select data-field="priority">${options(priorities,n.priority)}</select></label><small>Aangemaakt op ${fmt.format(new Date(n.date))}</small></div><div class="row"><button id="done" class="primary">Gereed</button><button id="delete">Verwijderen</button></div>`;
 return `<h1>Notities</h1><button id="add" class="primary">＋ Nieuwe notitie</button><div class="card"><label>Zoeken<input type="search" id="search" value="${esc(search)}"></label><label>Filter op type<select id="filter">${options(['Alle typen',...types],filter)}</select></label></div><div id="list">${noteList()}</div><details><summary>Export & back-up</summary><div class="row"><button id="md">Markdown exporteren</button><button id="copy">Alles kopiëren</button><button id="json">JSON-back-up</button></div><label>JSON-back-up importeren<input type="file" id="import" accept=".json,application/json"></label></details>`;
}
function markdown(){
 const parts=['# Microsoft Frontier Tour · 10 december 2026','## Verwerkingsvraag','Vat de inzichten per thema samen. Maak voor het AI Hub-jaarplan een voorstel met acties, prioriteiten en open vragen. Onderscheid waarnemingen van voorstellen.','## Congresnotities'];
 for(const n of state.notes)parts.push('### '+(n.title||'Zonder titel'),[fmt.format(new Date(n.date)),sessionName(n.session),n.subject,n.type,n.priority].filter(Boolean).join(' · '),n.body);
 function entry(id,title){if(state.comments[id]||state.checks[id])parts.push('- ['+(state.checks[id]?'x':' ')+'] '+title+(state.comments[id]?'\n  '+state.comments[id]:''))}
 parts.push('## Gespreksvragen');groups.forEach((g,i)=>g.nl.forEach((q,j)=>entry('q'+i+'-'+j,q)));
 parts.push('## Features');features.forEach(([f],i)=>entry('f'+i,f));
 parts.push('## Doelstellingen');goals.forEach((g,i)=>entry('g'+i,g));return parts.join('\n\n');
}
function download(ext,body,type){const url=URL.createObjectURL(new Blob([body],{type})),a=document.createElement('a');a.href=url;a.download='frontier-tour-2026.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
function render(){const makers=[today,program,questions,catalog,notes];$('#view').innerHTML=makers[tab]();document.querySelectorAll('nav button').forEach((b,i)=>{if(i===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
$('nav').innerHTML=labels.map((n,i)=>`<button data-tab="${i}"><svg aria-hidden="true" viewBox="0 0 24 24">${paths[i]}</svg>${n}</button>`).join('');
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.tab!==undefined){tab=Number(b.dataset.tab);edit=null;render();scrollTo(0,0);return}
 if(b.hasAttribute('data-follow')){
  const {base,follow}=b.dataset;
  if(follow===base&&!state.selected.some(id=>ownerOf(id)===base))delete state.swaps[base];
  else state.swaps[base]=follow;
  const ok=save();render();
  const summary=document.querySelector(`[data-choices="${base}"] summary`);
  if(summary)summary.focus({preventScroll:true});
  if(ok)say(follow===base?'Oorspronkelijke sessie hersteld.':'Je programma is bijgewerkt.');
  return;
 }
 if(b.hasAttribute('data-alt')){
  const id=b.dataset.alt,added=!state.selected.includes(id),container=b.closest('details'),was=container?.open;
  state.selected=added?[...state.selected,id]:state.selected.filter(x=>x!==id);save();render();
  const replacement=document.querySelector(`button[data-alt="${id}"][aria-pressed]`);if(was&&replacement)replacement.closest('details').open=true;
  if(replacement)replacement.focus({preventScroll:true});say(added?'Toegevoegd aan je programma.':'Verwijderd uit je programma.');return;
 }
 if(b.dataset.edit){edit=b.dataset.edit;render();scrollTo(0,0);return}
 switch(b.id){
 case 'info':$('#settings').showModal();break;
 case 'lang':state.lang=state.lang==='nl'?'en':'nl';save();render();break;
 case 'add':edit=crypto.randomUUID();state.notes.unshift({id:edit,title:'',body:'',session:timing().active[0]?.id||'',subject:'',type:types[0],priority:priorities[0],date:new Date().toISOString()});save();render();$('#note-title').focus();break;
 case 'delete':if(!confirm('Deze notitie verwijderen?'))break;state.notes=state.notes.filter(n=>n.id!==edit);save();
 case 'done':edit=null;render();scrollTo(0,0);break;
 case 'md':download('md',markdown(),'text/markdown;charset=utf-8');break;
 case 'json':download('json',JSON.stringify(state,null,2),'application/json');break;
 case 'copy':try{await navigator.clipboard.writeText(markdown());say('Alle notities gekopieerd.')}catch{say('Kopiëren is geblokkeerd. Gebruik de Markdown-export.')}break;
 }
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.dataset.field){state.notes.find(n=>n.id===edit)[el.dataset.field]=el.value;save()}
 if(el.dataset.comment){state.comments[el.dataset.comment]=el.value;save()}
 if(el.dataset.check){state.checks[el.dataset.check]=el.checked;save()}
 if(el.id==='search'||el.id==='filter'){search=$('#search').value;filter=$('#filter').value;$('#list').innerHTML=noteList()}
});
document.addEventListener('change',async e=>{
 if(['sim','time'].includes(e.target.id)){preview=$('#sim').checked?($('#time').value||'12:00'):null;$('#time').disabled=!preview;if(tab===0)render()}
 if(e.target.id==='import'&&e.target.files[0]){
 try{const imported=validate(JSON.parse(await e.target.files[0].text()));if(confirm('Alle lokale notities en voorkeuren vervangen door deze back-up?')){state=imported;const ok=save();render();if(ok)say('Back-up geïmporteerd.')}}catch{say('Ongeldige back-up. Je huidige gegevens zijn behouden.')}e.target.value='';
 }
});
$('#time').disabled=true;render();if(storageError)say('Lokale gegevens konden niet worden gelezen.');
const disclosureKey=d=>d.dataset.background?'info-'+d.dataset.background:d.dataset.choices||d.querySelector('summary').textContent;
let previous=timing().time;
setInterval(()=>{const t=timing().time;if(t!==previous&&tab===0){const open=[...document.querySelectorAll('main details')].filter(d=>d.open).map(d=>disclosureKey(d));render();document.querySelectorAll('main details').forEach(d=>d.open=open.includes(disclosureKey(d)))}previous=t},1000);
if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>$('#offline').textContent='Offline beschikbaar op dit apparaat.').catch(()=>$('#offline').textContent='Offline-opslag is niet beschikbaar.')}
