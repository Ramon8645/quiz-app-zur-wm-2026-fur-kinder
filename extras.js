// Profile (mehrere Kinder auf einem Gerät) und Pokale mit Extra-Packungen

/* ---------- Profile ---------- */
// Der erste Spielstand behält den alten Schlüssel "wmquiz26", weitere heißen "wmquiz26-<id>".
const TIERE=['fuchs','loewe','panda','frosch','hase','katze','baer','krake'],TIERNAME={fuchs:'Fuchs',loewe:'Löwe',panda:'Panda',frosch:'Frosch',hase:'Hase',katze:'Katze',baer:'Bär',krake:'Krake'};
const PMAX=6,PKEY='wmquiz26-profile';
const PR=(()=>{const std={akt:'',liste:[{id:'',name:'',tier:'fuchs'}]};try{const p=JSON.parse(localStorage[PKEY]);if(!p.liste?.length)return std;if(!p.liste.some(x=>x.id==p.akt))p.akt=p.liste[0].id;return p}catch{return std}})();
const prSave=()=>{try{localStorage[PKEY]=JSON.stringify(PR)}catch{}},prKey=id=>'wmquiz26'+(id&&'-'+id),ich=()=>PR.liste.find(x=>x.id==PR.akt),prName=p=>p.name||'Spieler '+(PR.liste.indexOf(p)+1);
const NEU=()=>({have:{},fav:'',lvl:1,runden:0,tore:0,slow:false,auto:true,mute:false,kino:true,klebfilm:true,rechenhilfe:true,elfshow:true,offen:[],rech:{},neu:[],elf:0,drei:0,meister:0,pokale:{},extra:0,wmt:null,wmp:0,jubel:'huepf'});
const laden=id=>{try{return JSON.parse(localStorage[prKey(id)])||{}}catch{return{}}};
function tierbild(t){if(t=='krake')return`<svg viewBox="-88 -84 176 176" aria-hidden="true">${krake}</svg>`;
  const[f,d,m]={fuchs:['#f0701a','#13204f','#fff'],loewe:['#ffc94d','#c8641b','#fff3d6'],panda:['#fff','#2b3350','#fff'],frosch:['#5ecb5a','#2f9440','#b9f0a6'],hase:['#d9d2c8','#ffb3c1','#fff'],katze:['#8f9bb8','#5d6a8c','#fff'],baer:['#a9713f','#7d4d24','#f0d3ae']}[t],K=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const ohr={fuchs:`<path d="M20 50 14 10 46 28zM80 50l6-40-32 18z" fill="${f}"/><path d="M22 34 20 19 33 27zM78 34l2-15-13 8z" fill="${d}"/>`,katze:`<path d="M20 50 18 12 46 28zM80 50l2-38-28 16z" fill="${f}"/><path d="M25 34 24 22 35 28zM75 34l1-12-11 6z" fill="#ffb3c1"/>`,loewe:K(50,55,43,d)+K(24,26,10,f)+K(76,26,10,f),panda:K(22,28,13,d)+K(78,28,13,d),baer:K(22,28,13,f)+K(78,28,13,f)+K(22,28,7,d)+K(78,28,7,d),hase:`<path d="M30 40C16 8 28-4 36 6s8 24 6 32zM70 40C84 8 72-4 64 6s-8 24-6 32z" fill="${f}"/><path d="M33 32c-6-16-2-22 1-18s5 12 4 17zM67 32c6-16 2-22-1-18s-5 12-4 17z" fill="${d}"/>`,frosch:K(28,28,15,f)+K(72,28,15,f)}[t],y=t=='frosch'?27:52,x=t=='frosch'?22:15;
  return`<svg viewBox="0 0 100 100" aria-hidden="true">${ohr}${K(50,56,t=='loewe'?32:36,f)}${t=='panda'?`<ellipse cx="34" cy="53" rx="11" ry="13" fill="${d}"/><ellipse cx="66" cy="53" rx="11" ry="13" fill="${d}"/>`:''}<ellipse cx="50" cy="72" rx="20" ry="14" fill="${m}"/>${K(50-x,y,7,t=='panda'||t=='frosch'?'#fff':'#13204f')}${K(50+x,y,7,t=='panda'||t=='frosch'?'#fff':'#13204f')}${t=='panda'||t=='frosch'?K(50-x,y,4,'#13204f')+K(50+x,y,4,'#13204f'):K(52-x,y-2,2.5,'#fff')+K(52+x,y-2,2.5,'#fff')}<path d="M44 64q6-4 12 0-2 6-6 6t-6-6z" fill="${t=='frosch'?f:'#13204f'}"/><path d="M40 75q10 9 20 0" fill="none" stroke="#13204f" stroke-width="3" stroke-linecap="round"/></svg>`}
let PF=null; // Formular: {id, name, tier}
const werChip=()=>`<button class="wer" data-prof="liste" aria-label="Wer spielt? Jetzt: ${esc(prName(ich()))}"><span>${tierbild(ich().tier)}</span><b>${esc(ich().name||'Wer spielt?')}</b></button>`;
function prListe(){PF=null;reden.wer=['Wer spielt? Tipp auf dein Bild.'];
  modal(`<h2>Wer spielt?</h2><div class="profile">${PR.liste.map(p=>{const s=p.id==PR.akt?store:laden(p.id),n=Object.keys(s.have||{}).filter(i=>pid[i]).length;return`<div class="${p.id==PR.akt?'akt':''}"><button class="pwahl" data-prof="wahl" data-id="${p.id}"><span>${tierbild(p.tier)}</span><b>${esc(prName(p))}</b><small>${n} ${n==1?'Karte':'Karten'}</small></button><button class="pedit" data-prof="edit" data-id="${p.id}" aria-label="${esc(prName(p))} ändern">Ändern</button></div>`}).join('')}
  ${PR.liste.length<PMAX?`<div><button class="pwahl neu" data-prof="neu"><span>+</span><b>Neues Kind</b><small>Eigenes Album</small></button></div>`:''}</div><p>Jedes Kind hat ein eigenes Album und eigene Pokale. Alles bleibt nur auf diesem Gerät.</p><p class="mitte"><button class="hell" data-code="menue">Album übertragen</button></p>`,'Wer spielt?')}
function prForm(id){const p=PR.liste.find(x=>x.id===id);PF=p?{...p}:{id:null,name:'',tier:TIERE.find(t=>!PR.liste.some(x=>x.tier==t))||'fuchs'};
  modal(`<h2>${p?'Profil ändern':'Neues Kind'}</h2><label class="pname"><span>Name oder Spitzname</span><input id="pname" maxlength="12" autocomplete="off" value="${esc(PF.name)}"></label><h3>Such dir ein Tier aus!</h3><div class="tiere">${TIERE.map(t=>`<button data-prof="tier" data-id="${t}" aria-pressed="${PF.tier==t}" aria-label="${TIERNAME[t]}">${tierbild(t)}</button>`).join('')}</div>
  <div class="reihe-b"><button class="weiter" data-prof="ok">${ic('ok')} Fertig</button></div>${p&&PR.liste.length>1?`<p class="mitte"><button class="pweg" data-prof="weg">Profil und Album löschen</button></p>`:''}`,p?'Profil ändern':'Neues Kind')}
function wechsle(id){save();for(const k in store)delete store[k];Object.assign(store,NEU(),laden(id));PR.akt=id;prSave();R=E=B=null;HB.i=0;ELFW.t=ELFW.g=ELFW.m='';Object.assign(KF,{q:'',t:'',p:'',m:'0',n:60});pruefe({});save()}
function profTu(a,b){const id=b.dataset.id;Ton.play('tip');
  if(a=='liste')return prListe();if(a=='neu')return prForm();if(a=='edit')return prForm(id);
  if(a=='tier'){PF.tier=id;return document.querySelectorAll('.tiere button').forEach(x=>x.setAttribute('aria-pressed',x==b))}
  if(a=='wahl'){if(id!=PR.akt)wechsle(id);zu();location.hash='start';zeig('start');toast(`Hallo ${prName(ich())}!`);return}
  if(a=='ok'){PF.name=$('#pname').value.trim();if(PF.id===null){const neu='p'+Date.now().toString(36);PR.liste.push({id:neu,name:PF.name,tier:PF.tier});wechsle(neu);zu();location.hash='start';zeig('start');return toast(`Hallo ${prName(ich())}! Viel Spaß!`)}
    Object.assign(PR.liste.find(x=>x.id===PF.id),{name:PF.name,tier:PF.tier});prSave();if(route=='start')zeig('start');return prListe()}
  if(a=='weg'){if(!b.dataset.ja){b.dataset.ja=1;b.textContent='Wirklich löschen? Das Album ist dann weg. Noch einmal tippen.';return}
    const weg=PF.id,akt=weg==PR.akt;if(akt)wechsle(PR.liste.find(x=>x.id!=weg).id);PR.liste=PR.liste.filter(x=>x.id!=weg);prSave();try{localStorage.removeItem(prKey(weg))}catch{}if(akt){location.hash='start';zeig('start')}return prListe()}}

/* ---------- Pokale ---------- */
// Jedes erreichte Ziel und jedes volle Team bringt einen Pokal und eine Extra-Packung.
const tops=()=>PLAYERS.filter(p=>istTop(p)&&store.have[p.id]).length;
const ZIELE=[{id:'k',n:'Karten sammeln',w:()=>count(),z:[1,10,25,50,100,200,400,800,1248]},{id:'s',n:'Topspieler sammeln',w:tops,z:[1,5,15,30,45]},{id:'r',n:'Quizrunden schaffen',w:()=>store.runden,z:[3,10,25,50,100]},{id:'d',n:'Drei Sterne holen',w:()=>store.drei,z:[1,5,15,40]},{id:'m',n:'Drei Sterne als Weltmeister',w:()=>store.meister,z:[1,5,15]},{id:'e',n:'Elfmeterschießen gewinnen',w:()=>store.elf||0,z:[1,5,15,40]},{id:'w',n:'WM-Turnier gewinnen',w:()=>store.wmp||0,z:[1,3,10]},{id:'t',n:'Tore schießen',w:()=>store.tore,z:[25,100,300,1000]}];
const METALL=[['#e39a5b','#b96b30'],['#dfe6f5','#9ba8c4'],['#ffd21f','#e8a800']],becher=(i,n)=>{const[a,b]=METALL[n==1?2:Math.floor(i/(n-1)*2+.001)];return pokal.replace(/#ffd21f/g,a).replace(/#e8a800/g,b)};
function pruefe(P){P.pok??=[];const da=(id,text,bild)=>{if(store.pokale[id])return;store.pokale[id]=1;store.extra++;P.pok.push({text,bild})};
  for(const z of ZIELE){const w=z.w();z.z.forEach((x,i)=>w>=x&&da(z.id+x,`${z.n}: ${x}`,becher(i,z.z.length)))}
  for(const t of TEAMS)if(teamCount(t)==26)da('T'+t.c,`Team komplett: ${t.n}`,flag(t));
  save();return P.pok}
const frei=()=>PLAYERS.filter(p=>!store.have[p.id]&&!store.offen.includes(p.id));
const extraText=()=>store.extra==1?'1 Extra-Packung':store.extra+' Extra-Packungen';
const pokBlock=P=>`${P.pok?.length?`<div class="neupok"><h3>${P.pok.length==1?'Neuer Pokal!':P.pok.length+' neue Pokale!'}</h3><ul>${P.pok.slice(0,4).map(x=>`<li>${x.bild}<b>${esc(x.text)}</b></li>`).join('')}</ul>${P.pok.length>4?`<p>und ${P.pok.length-4} weitere</p>`:''}</div>`:''}${store.extra&&frei().length?`<button class="weiter extra" data-pok="auf">${extraText()} öffnen</button>`:''}`;
function pokFeier(P){if(!P.pok?.length)return;setTimeout(()=>{if(pk()!==P)return;Ton.play('tor');konfetti(160);if(store.auto)speak(P.pok.length==1?['Du hast einen neuen Pokal gewonnen!',P.pok[0].text]:`Du hast ${P.pok.length} neue Pokale gewonnen!`)},500)}
let B=null; // Extra-Packung
function extraAuf(){const von=route=='pokale'?B?.von:route;if(route!='pokale'){location.hash='pokale';if(route!='pokale')zeig('pokale')}
  const f=mix(frei());if(!store.extra||!f.length)return;const fav=f.find(p=>p.t.c==store.fav),l=[...new Set([...(fav?[fav]:[]),...f])].slice(0,3);store.extra--;
  B={von,fertig:true,neu:mix(l).map(p=>p.id),re:[],auf:[],aus:[],riss:false,k:0,pok:[]};B.re=B.neu.map((_,i)=>i%2?rechnung(store.lvl):null);store.offen.push(...B.neu);B.neu.forEach((id,i)=>{if(B.re[i])store.rech[id]=B.re[i]});save();
  app.innerHTML=`<section class="ergebnis"><div class="e-kopf"><div class="flitz">${fuchs}</div><div><h1>Extra-Packung!</h1><p>Die hast du dir mit einem Pokal verdient.</p></div></div>${packHtml()}<div class="reihe-b"><button class="hell" data-pok="zurueck">Zu den Pokalen</button></div></section>`;scrollTo(0,0);Ton.play('karte')}
const pokTu=d=>d=='auf'?extraAuf():(location.hash='pokale',zeig('pokale'));
function pokalSeite(){const n=Object.keys(store.pokale).length,T=[...TEAMS].sort((a,b)=>teamCount(b)-teamCount(a)||(b.c==store.fav)-(a.c==store.fav)||a.n.localeCompare(b.n,'de'));
  reden.pok=['Hier sind deine Pokale.','Für jeden Pokal bekommst du eine Extra-Packung mit drei Karten.','Drei Sterne im Quiz bringen dir immer einen Topspieler.'];
  return kopf('Meine Pokale','start')+`<div class="pokinfo"><p><b>${n}</b> ${n==1?'Pokal':'Pokale'} gewonnen</p>${sayBtn('pok','','klein')}</div>
  <section class="pokseite">${store.extra&&frei().length?`<div class="extrabox"><p>${store.extra==1?'Eine Extra-Packung wartet':store.extra+' Extra-Packungen warten'} auf dich!</p><button class="weiter" data-pok="auf">Packung holen</button></div>`:''}
  <ul class="regel3"><li>Jeder Pokal bringt eine Extra-Packung mit 3 Karten.</li><li>Eine Quizrunde ist geschafft, wenn du mindestens eine Karte gewinnst.</li><li>3 Sterne im Quiz bringen immer einen Topspieler in die Packung.</li><li>${store.fav?`Von deinem Lieblingsteam (${esc(by[store.fav].n)}) bekommst du besonders oft Karten.`:'Wähl ein <a href="#teams">Lieblingsteam</a>! Davon bekommst du dann besonders oft Karten.'}</li></ul>
  <div class="ziele">${ZIELE.map(z=>{const w=z.w(),i=z.z.findIndex(x=>w<x),voll=i<0,x=voll?z.z.at(-1):z.z[i];return`<div class="ziel1"><h3>${z.n}</h3><div class="becher">${z.z.map((y,j)=>`<span class="${w>=y?'':'nochnicht'}" aria-label="${y}: ${w>=y?'gewonnen':'noch offen'}" role="img">${becher(j,z.z.length)}<i>${y}</i></span>`).join('')}</div><div class="balken"><i style="width:${voll?100:w/x*100}%"></i></div><small>${voll?'Alles geschafft!':`${w} von ${x}`}</small></div>`}).join('')}</div>
  <h2>Team-Pokale</h2><p>Sammle alle 26 Karten von einem Team.</p><div class="teampok">${T.map(t=>{const c=teamCount(t);return`<button data-teamseite="${t.c}" class="${c==26?'voll':''}" aria-label="${esc(t.n)}: ${c} von 26 Karten">${flag(t)}<b>${esc(t.n)}</b><span class="balken"><i style="width:${c/26*100}%"></i></span><small>${c==26?'Komplett!':c+' von 26'}</small></button>`}).join('')}</div></section>`}
function zurTeamseite(c){KF.m='0';HB.i=HEFT.indexOf(by[c])*2+1;location.hash='karten'}
