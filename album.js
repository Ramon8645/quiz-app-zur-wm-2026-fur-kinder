// Kartenpackung zum Aufreißen und Sammelalbum zum Blättern

/* ---------- Packung: aufreißen, dann eine Karte nach der anderen umdrehen ---------- */
const packHtml=()=>`<div id="pack" class="packung">${packInnen()}</div>`;
const fertigK=(P,i)=>P.auf.includes(i)||P.aus.includes(i);
function packInnen(){const P=pk(),n=P.neu.length;P.k??=0;
  if(!P.riss)return`<h2>${n==1?'Du bekommst eine Karte!':`Du bekommst ${n} Karten!`}</h2><button class="tuete" data-riss aria-label="Packung aufreißen"><span class="zacken"></span><span class="lasche"></span><span class="hoch"><svg viewBox="-55 -55 110 110">${ball(0,0,48)}</svg><b>WM 2026</b><small>${n} ${n==1?'Karte':'Karten'}</small></span></button><p class="regel">Tipp auf die Packung oder wisch darüber!</p>`;
  if(P.k>=n){const weg=P.aus.length;return`<h2>${P.auf.length?'Deine neuen Karten':'Diesmal hat es nicht geklappt.'}</h2>${weg?`<p class="regel">${weg==1?'Eine Karte ging':weg+' Karten gingen'} verloren.</p>`:''}<div class="pack">${P.auf.map(i=>`<div class="dreh">${karte(pid[P.neu[i]])}</div>`).join('')}</div>${P.auf.length?`<button class="weiter" data-kleben>${ic('card')} Ins Album kleben</button>`:''}${pokBlock(P)}`}
  const k=P.k,id=P.neu[k],auf=P.auf.includes(k);
  return`<p class="zaehler">Karte ${k+1} von ${n}</p><div class="stapel" style="--rest:${Math.min(3,n-k-1)}">${Array.from({length:Math.min(3,n-k-1)},(_,i)=>`<i style="--i:${i+1}"></i>`).join('')}<div class="wende ${auf?'gedreht':''}"><div class="hinten">${rueck(k)}</div><div class="vorne">${auf?karte(pid[id]):''}</div></div></div><div id="packfuss">${packFuss()}</div>`}
function packFuss(){const P=pk(),k=P.k;if(!fertigK(P,k))return`<p class="regel">${P.re[k]?'Löse die Rechnung und dreh die Karte um. Du hast einen Versuch!':'Tipp auf die Karte und dreh sie um!'}</p>`;
  return`<button class="weiter" data-naechste>${k<P.neu.length-1?'Nächste Karte':'Fertig'} ${ic('next')}</button>`}
const packNeu=()=>{const e=$('#pack');if(!e)return;e.innerHTML=packInnen();e.closest('.ergebnis').classList.toggle('offenes',!!pk().riss);e.closest('.ergebnis').classList.toggle('fertig',pk().k>=pk().neu.length)};
function reiss(){const P=pk(),t=$('.tuete');if(!P||P.riss||!t||t.classList.contains('riss'))return;Ton.stop();Ton.play('riss');t.classList.add('riss');konfetti(50,t);
  setTimeout(()=>{if(pk()!==P)return;P.riss=true;if(!$('#pack'))return;packNeu();scrollTo(0,0);$('.stapel').classList.add('rein');$('.stapel .rueck')?.focus({preventScroll:true})},calm.matches?0:750)}
function umdrehen(i){const P=pk(),w=$('.wende');if(!w||P.k!=i)return;const p=pid[P.neu[i]],top=istTop(p);w.querySelector('.vorne').innerHTML=karte(p);void w.offsetWidth;w.classList.add('gedreht');if(top)w.classList.add('jubel');Ton.play('karte');
  setTimeout(()=>{if(pk()!==P||P.k!=i||!$('#packfuss'))return;konfetti(top?160:40,w);if(top)Ton.play('tor');$('#packfuss').innerHTML=packFuss();$('[data-naechste]').focus({preventScroll:true})},calm.matches?0:top?1100:650);
  speak(top?['Wow, ein Topspieler!',p.name+'!',p.t.n,`Wert ${p.wert}`]:[p.name+'!',p.t.n,`Wert ${p.wert}`])}
function naechste(){const P=pk(),s=$('.wende');if(!s||P.wechsel||!fertigK(P,P.k))return;P.wechsel=true;Ton.stop();Ton.play('tip');s.classList.add('weg');
  setTimeout(()=>{P.wechsel=false;P.k++;if(pk()!==P||!$('#pack'))return;packNeu();$('.stapel .rueck,[data-kleben],[data-nochmal],[data-elf]')?.focus({preventScroll:true});if(P.k>=P.neu.length){scrollTo(0,0);pokFeier(P)}},calm.matches?0:320)}

/* ---------- Album ---------- */
const HEFT=[...TEAMS].sort((a,b)=>a.g.localeCompare(b.g)||a.n.localeCompare(b.n,'de')),SEITEN=HEFT.length*2; // Seite 0 = Umschlag, dann zwei Seiten pro Team
const HB={i:0,lock:false,wisch:0},doppelt=()=>matchMedia('(min-width:900px)').matches;
const sicht=i=>!i?[0]:doppelt()?(i=i%2?i:i-1,[i,i+1]):[i],seiteVon=id=>{const p=pid[id];return HEFT.indexOf(p.t)*2+1+(kader(p.t).indexOf(p)>12)};
const kader=t=>PLAYERS.filter(p=>p.t==t).sort((a,b)=>a.nr-b.nr);
const farbe=t=>t.kit[0]=='#ffffff'?t.kit[1]:t.kit[0];
const sticker=(p,neu)=>`<button class="sticker ${istTop(p)?'top':''} ${neu?'frisch':''}" data-karte="${p.id}" style="--a:${farbe(p.t)}" aria-label="${esc(p.name)}, Nummer ${p.nr}${istTop(p)?', Topspieler':''}"><span class="bf">${portrait(p)}${istTop(p)?glanz:''}</span><b class="${/\S{11}/.test(p.name)?'lang':''}">${esc(p.name)}</b></button>`;
const platz=p=>`<span class="platz" role="img" aria-label="${esc(p.name)}, Nummer ${p.nr}, fehlt noch"><i>${p.nr}</i><b class="${/\S{11}/.test(p.name)?'lang':''}">${esc(p.name)}</b></span>`;
function umschlag(){const n=store.neu.length;return`<div class="blatt umschlag"><div class="u-top"><small>${ich().name?'Album von '+esc(ich().name):'Mein Sammelalbum'}</small><h2>WM 2026</h2></div><div class="u-bild">${pokal}${fuchs}</div>
  <p><b>${count()}</b> von ${PLAYERS.length} Karten</p><p class="schatz"><span>Albumwert <strong>${PLAYERS.reduce((s,p)=>s+(store.have[p.id]?p.wert:0),0).toLocaleString('de-DE')}</strong></span><span>Topspieler <strong>${PLAYERS.filter(p=>istTop(p)&&store.have[p.id]).length} von ${topZahl}</strong></span></p>
  ${n?`<button class="weiter" data-neuseite>${n==1?'1 neue Karte':n+' neue Karten'} einkleben</button>`:`<button class="weiter" data-blatt="1">Album öffnen</button>`}${count()?'':'<p class="u-tipp">Gewinne Karten im Quiz und beim Elfmeterschießen!</p>'}</div>`}
function seite(n,frisch){if(!n)return umschlag();const t=HEFT[(n-1)>>1],b=n%2==0,l=kader(t).slice(b?13:0,b?26:13),c=teamCount(t);
  return`<div class="blatt ${b?'rechte':'linke'}" style="--a:${farbe(t)}"><div class="b-kopf">${b?`<span><em>${esc(t.n)}</em>Gruppe ${t.g}</span><strong>${c==26?'Team komplett!':`${c} von 26`}</strong>`:`${flag(t)}<h2>${esc(t.n)}</h2>`}</div>
  <div class="plaetze">${l.map(p=>store.have[p.id]?sticker(p,frisch&&store.neu.includes(p.id)):platz(p)).join('')}<p class="b-info">${esc(t.f[b?1:0]||t.f[0])}</p></div><small class="b-nr">${n}</small></div>`}
const heftInnen=(s,frisch)=>s.map(n=>seite(n,frisch)).join('');
const heftHtml=()=>`<div class="heftleiste"><button class="rund" data-blatt="-" aria-label="Zurückblättern">${ic('back')}</button><select id="hteam" aria-label="Seite im Album"><option value="0">Umschlag</option>${[...new Set(HEFT.map(t=>t.g))].map(g=>`<optgroup label="Gruppe ${g}">${HEFT.map((t,i)=>t.g==g?`<option value="${i*2+1}">${esc(t.n)}</option>`:'').join('')}</optgroup>`).join('')}</select><button class="rund" data-blatt="+" aria-label="Weiterblättern">${ic('next')}</button></div>
  <div class="tisch"><div id="heft" class="heft"></div></div><p class="mitte" id="hneu"></p>`;
function heftZeigen(){const h=$('#heft');if(!h)return;const s=sicht(HB.i);HB.lock=false;h.className='heft '+(s.length>1?'zwei':HB.i?'eins':'deckel');h.innerHTML=heftInnen(s,true);
  const da=s.flatMap(n=>n?kader(HEFT[(n-1)>>1]).slice(n%2?0:13,n%2?13:26).map(p=>p.id):[]).filter(i=>store.neu.includes(i));
  if(da.length){store.neu=store.neu.filter(i=>!da.includes(i));save();setTimeout(()=>Ton.play('karte'),250)}
  $('#hteam').value=HB.i?((HB.i-1)>>1)*2+1:0;document.querySelector('[data-blatt="-"]').disabled=!HB.i;document.querySelector('[data-blatt="+"]').disabled=s.at(-1)>=SEITEN;
  $('#hneu').innerHTML=store.neu.length&&HB.i?`<button class="weiter" data-neuseite>${store.neu.length==1?'Noch 1 neue Karte':`Noch ${store.neu.length} neue Karten`} einkleben</button>`:''}
async function blaettern(z){z=Math.max(0,Math.min(SEITEN,z));const alt=sicht(HB.i),neu=sicht(z),h=$('#heft');if(!h||HB.lock||alt[0]==neu[0])return;const vor=z>HB.i;HB.i=z;Ton.play('blatt');
  const oben=$('.heftleiste').getBoundingClientRect().top;if(oben<1&&h.getBoundingClientRect().top<0)scrollTo(0,scrollY+h.getBoundingClientRect().top-80);
  if(calm.matches)return heftZeigen();HB.lock=true;
  const unten=s=>{h.className='heft '+(s.length>1?'zwei':s[0]?'eins':'deckel');h.innerHTML=heftInnen(s)};
  const dreh=(n,wo,von,bis,ms,easing)=>{const e=document.createElement('div');e.className='flug '+wo;e.innerHTML=seite(n);h.append(e);return e.animate([{transform:`perspective(2000px) rotateY(${von}deg)`},{transform:`perspective(2000px) rotateY(${bis}deg)`}],{duration:ms,easing,fill:'forwards'}).finished.then(()=>e)};
  try{
    if(alt.length>1&&neu.length>1){
      if(vor){unten([alt[0],neu[1]]);(await dreh(alt[1],'rechts',0,-90,260,'ease-in')).remove();await dreh(neu[0],'links',90,0,300,'ease-out')}
      else{unten([neu[0],alt[1]]);(await dreh(alt[0],'links',0,90,260,'ease-in')).remove();await dreh(neu[1],'rechts',-90,0,300,'ease-out')}}
    else if(vor){unten(neu);await dreh(alt.at(-1),neu.length>1?'rechts':'voll',0,-95,480,'ease-in')}
    else{unten(alt);await dreh(neu[0],alt.length>1?'rechts':'voll',-95,0,480,'ease-out')}
  }catch{}
  HB.lock=false;if(h.isConnected)heftZeigen()}
const blattTu=d=>blaettern(d=='+'?sicht(HB.i).at(-1)+1:d=='-'?sicht(HB.i)[0]-1:+d);
const neueSeite=()=>{const s=store.neu.filter(i=>pid[i]).map(seiteVon).sort((a,b)=>a-b);if(s.length)blaettern(s.find(x=>x>HB.i)??s[0])};
function einkleben(){KF.m='0';HB.i=0;location.hash='karten';setTimeout(()=>route=='karten'&&neueSeite(),500)}

// Wischen: im Album blättern, Packung aufreißen
let wx=null;addEventListener('pointerdown',e=>{const w=e.target.closest?.('#heft,.tuete');wx=w?{x:e.clientX,y:e.clientY,w}:null});
addEventListener('pointerup',e=>{if(!wx)return;const dx=e.clientX-wx.x,dy=e.clientY-wx.y,w=wx.w;wx=null;if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.4)return;HB.wisch=Date.now();w.id=='heft'?blattTu(dx<0?'+':'-'):reiss()});
addEventListener('click',e=>{if(Date.now()-HB.wisch<350&&e.target.closest?.('#heft,.tuete')){e.stopPropagation();e.preventDefault()}},true);
let breit=doppelt();addEventListener('resize',()=>{const d=doppelt();if(breit!=d&&$('#heft'))heftZeigen();breit=d});
