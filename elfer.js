// Elfmeterschießen: abwechselnd schießen und halten, fünf Schüsse pro Team, danach bis zur Entscheidung.
let E=null; // laufendes Spiel
const ELF=[,{t:1500,g:34,h:[.12,.4],f:1500,s:1},{t:1150,g:24,h:[.2,.5],f:1150},{t:850,g:17,h:[.3,.6],f:880}]; // t: Tempo Balken, g: grünes Feld in %, h: Torwart hält (grün, gelb), f: Flugzeit beim Halten in ms, s: richtige Seite genügt
const ECKE=['oben links','oben Mitte','oben rechts','unten links','unten Mitte','unten rechts'],mitte=z=>[80+z%3*120,z<3?88:160];
const ELFW={t:'',g:''};
const schuetzen=t=>PLAYERS.filter(p=>p.t==t&&p.pos).sort((a,b)=>b.wert-a.wert).slice(0,8),torwart=t=>PLAYERS.filter(p=>p.t==t&&!p.pos).sort((a,b)=>b.wert-a.wert)[0];
function elferMenue(){
  ELFW.t||=store.fav||'GER';if(!ELFW.g||ELFW.g==ELFW.t)ELFW.g=pick(bekannt.filter(t=>t.c!=ELFW.t)).c;
  reden.elf=['So geht das Elfmeterschießen.','Du schießt: Tipp eine Ecke im Tor an. Stoppe dann den Balken im grünen Feld.','Du hältst: Warte auf den Schuss. Tipp schnell dorthin, wo der Ball hinfliegt.','Wer mehr Tore schießt, gewinnt. Für einen Sieg bekommst du eine Karte!'];
  const wahl=(k,n)=>`<label class="elft"><b>${n}</b>${flag(by[ELFW[k]])}<select data-elfwahl="${k}" aria-label="${n}">${TEAMS.map(t=>`<option value="${t.c}" ${ELFW[k]==t.c?'selected':''}>${esc(t.n)}</option>`).join('')}</select></label>`;
  return kopf('Elfmeterschießen','start')+`<section class="wahl elfm"><div class="gegen">${wahl('t','Dein Team')}<i>gegen</i>${wahl('g','Gegner')}</div>
  <h2 id="wl">Wie schwer soll es sein?</h2><div class="stufe" role="group" aria-labelledby="wl">${[1,2,3].map(i=>`<button data-lvl="${i}" aria-pressed="${store.lvl==i}"><span>${ic('star').repeat(i)}</span>${STUFEN[i].n}<small>${['','Langsamer Ball','Schneller Ball','Blitzschnell!'][i]}</small></button>`).join('')}</div>
  <p class="mitte"><button class="gross-knopf" data-elf="los">Anpfiff!</button></p>
  <div class="regeln"><div class="titel"><h2>So geht es</h2>${sayBtn('elf','','klein')}</div><ol><li><b>Schießen:</b> Tipp eine Ecke im Tor an. Stoppe dann den Balken im grünen Feld.</li><li><b>Halten:</b> Tipp schnell dorthin, wo der Ball hinfliegt.</li><li><b>Gewinnen:</b> Für jeden Sieg gibt es eine Spielerkarte!</li></ol>${store.elf?`<p>Schon ${store.elf==1?'ein Sieg':store.elf+' Siege'}. Weiter so!</p>`:''}</div></section>`}
const elfSzene=()=>`<svg viewBox="0 0 400 300" aria-hidden="true"><defs><linearGradient id="eh" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1b49d6"/><stop offset="1" stop-color="#38a5f2"/></linearGradient><pattern id="en" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 0 14 14M14 0 0 14" stroke="#fff" opacity=".6"/></pattern></defs>
<path fill="url(#eh)" d="M-900-900h2200V200H-900z"/>${crowd(-900,1300,2,11)}<path d="M-900 186h2200v900H-900z" fill="#19a457"/><path d="M-900 206h2200v22H-900zM-900 252h2200v28H-900zM-900 312h2200v36H-900zM-900 390h2200v46H-900z" fill="#128c48"/>
<path d="M20 50h360v148H20z" fill="#0b1b4d" opacity=".62"/><path d="M20 50h360v148H20z" fill="url(#en)"/><path d="M16 202V46h368v156" fill="none" stroke="#c6d4ee" stroke-width="12"/><path d="M14 202V44h370v158" fill="none" stroke="#fff" stroke-width="8"/>
<ellipse cx="200" cy="284" rx="13" ry="4" fill="#fff"/><circle id="ering" r="27" fill="none" stroke="#ffd21f" stroke-width="6" opacity="0"/><g id="ekeeper"></g><g id="eball">${ball(0,0,19)}</g></svg>`;
const bewege=(id,ks,ms,o={})=>$(id)?.animate(ks,{duration:ms,fill:'forwards',easing:'ease-out',...o}),ort=(x,y,s=1,r=0)=>({transform:`translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`});
const nach=(ms,f)=>{const me=E;setTimeout(()=>{if(E===me&&!me.fertig)f()},ms)};
const elfPunkte=i=>{const N=Math.max(5,E.erg[0].length,E.erg[1].length),a=E.erg[i];return`<span class="ep" aria-label="${a.filter(Boolean).length} Tore">${Array.from({length:5},(_,k)=>{const v=a[k+N-5];return`<i class="${v==null?'':v?'j':'n'}">${v==null?'':ic(v?'ok':'x')}</i>`}).join('')}</span>`};
const treffer=i=>E.erg[i].filter(Boolean).length;
function elfTafel(){const T=[E.t,E.g];$('#etafel').innerHTML=T.map((t,i)=>`<div class="${E.dran==i?'dran':''}">${flag(t)}${elfPunkte(i)}</div>`).join(`<strong>${treffer(0)}:${treffer(1)}</strong>`)}
function elfStart(){const t=by[ELFW.t],g=by[ELFW.g];if(t==g)return toast('Such dir zwei verschiedene Teams aus.');
  E={t,g,l:store.lvl,erg:[[],[]],dran:0,phase:'',S:[schuetzen(t),schuetzen(g)],fertig:false,neu:[],re:[],auf:[],aus:[]};document.body.dataset.r='spiel';
  app.innerHTML=`<section class="elfer"><div class="etop"><button class="rund" data-elf="ende" aria-label="Spiel beenden">${ic('x')}</button><div id="etafel"></div></div>
  <div class="eb"><div class="ebox">${elfSzene()}<div class="ezonen">${ECKE.map((n,i)=>`<button data-ziel="${i}" aria-label="${n}"></button>`).join('')}</div></div><p id="ruf" aria-live="polite"></p></div><div class="eunten" id="eunten"></div></section>`;
  scrollTo(0,0);Ton.play('pfiff');elfRunde()}
function elfRunde(){const s=E.S[E.dran][E.erg[E.dran].length%8],ich=!E.dran,erst=!E.erg[E.dran].length;elfTafel();E.ziel=null;E.s=s;$('#ruf').className='';
  ['#eball','#ekeeper','#ering'].forEach(i=>$(i).getAnimations().forEach(a=>a.cancel()));$('#eball').style.transform='translate(200px,268px)';$('#ering').style.opacity=0;const k=$('#ekeeper');k.style.transform='translate(200px,146px)';
  k.innerHTML=ich?krake:fuchs.replace('<svg class','<svg x="-46" y="-62" width="92" height="113" class');
  document.querySelectorAll('[data-ziel]').forEach(b=>{b.className='';b.disabled=!ich});
  $('#eunten').innerHTML=`<div class="ewer"><span class="ebild">${portrait(s)}</span><div><small>${ich?'Du schießt mit':`Du hältst mit ${esc(torwart(E.t).name)} gegen`}</small><b>${esc(s.name)}</b></div></div><p id="esag" role="status">${ich?'Tipp eine Ecke im Tor an!':'Tipp dorthin, wo der Ball hinfliegt!'}</p><div id="etu">${ich?'':'<button class="weiter" data-elf="bereit">Ich bin bereit!</button>'}</div>`;
  E.phase=ich?'zielen':'bereit';if(erst&&store.auto)speak(ich?'Du schießt! Tipp eine Ecke im Tor an.':'Jetzt hältst du! Tipp schnell dorthin, wo der Ball hinfliegt.')}
function elfZiel(z){if(!E)return;
  if(E.phase=='zielen'||E.phase=='kraft'){document.querySelectorAll('[data-ziel]').forEach((b,i)=>b.className=i==z?'ziel':'');E.ziel=z;Ton.play('tip');if(E.phase=='kraft')return;
    E.phase='kraft';const g=ELF[E.l].g,y=20;$('#esag').textContent='Stoppe im grünen Feld!';
    $('#etu').innerHTML=`<div class="kraft" style="background:linear-gradient(90deg,var(--rot) ${50-g/2-y}%,var(--gelb) 0 ${50-g/2}%,#1fb463 0 ${50+g/2}%,var(--gelb) 0 ${50+g/2+y}%,var(--rot) 0)"><i id="ezeiger"></i></div><button class="weiter" data-elf="schuss">Schuss!</button>`;
    if(store.auto&&!E.erg[0].length)speak('Stoppe im grünen Feld!');const me=E,s=E.s,t0=performance.now();requestAnimationFrame(function f(){if(E!==me||E.phase!='kraft'||E.s!==s)return;const u=(performance.now()-t0)/ELF[E.l].t%2;E.pos=(u<1?u:2-u)*100;$('#ezeiger').style.left=E.pos+'%';requestAnimationFrame(f)})}
  else if(E.phase=='flug'&&E.tipp==null){E.tipp=z;const[x,y]=mitte(z);document.querySelector(`[data-ziel="${z}"]`).className='ziel';bewege('#ekeeper',[ort(200,146),ort(x,y+8,1,(z%3-1)*38)],260)}}
function elfSchuss(){if(E?.phase!='kraft')return;E.phase='flug0';const L=ELF[E.l],ab=Math.abs((E.pos??0)-50),art=ab<=L.g/2?0:ab<=L.g/2+20?1:2,z=E.ziel,[x,y]=mitte(z);
  const halt=art<2&&Math.random()<L.h[art],k=halt?z:pick([0,1,2,3,4,5].filter(i=>i!=z&&(art==2||i%3!=z%3))),[kx,ky]=mitte(k);$('#etu').innerHTML='';$('#esag').textContent='';document.querySelectorAll('[data-ziel]').forEach(b=>{b.disabled=true;b.className=''});Ton.stop();Ton.play('kick');
  bewege('#ekeeper',[ort(200,146),ort(kx,ky+6,1,(k%3-1)*26)],430,{delay:90});
  if(art==2)bewege('#eball',[ort(200,268),ort(200+(x-200)*1.05,4,.6,500),ort(200+(x-200)*1.3,-70,.35,800)],850);
  else if(halt)bewege('#eball',[{...ort(200,268),offset:0},{...ort(x,y,.75,400),offset:.5},{...ort(x+(200-x)*.25,238,.9,250),offset:1}],1000);
  else bewege('#eball',[ort(200,268),ort(x+(z%3-1)*16,y-(z<3?10:-8),.62,520)],520);
  nach(620,()=>elfErgebnis(art<2&&!halt,art==2?'Drüber!':halt?'Gehalten!':'Tor!'))}
function elfBereit(){if(E?.phase!='bereit')return;E.phase='warten';E.tipp=null;$('#etu').innerHTML='';$('#esag').textContent='Achtung …';Ton.stop();Ton.play('pfiff');
  document.querySelectorAll('[data-ziel]').forEach(b=>b.disabled=false);
  nach(900+rnd(1100),()=>{const L=ELF[E.l],z=E.ziel=rnd(6),[x,y]=mitte(z);E.phase='flug';$('#esag').textContent='Jetzt!';Ton.play('kick');
    if(E.l==1){const r=$('#ering');r.style.transform=`translate(${x}px,${y}px)`;r.style.opacity=1}
    bewege('#eball',[ort(200,268),ort(x,y,.68,600)],L.f,{easing:'linear'});
    nach(L.f+30,()=>{E.phase='aus';const g=E.tipp!=null&&(E.tipp==z||(L.s&&E.tipp%3==z%3));$('#ering').style.opacity=0;document.querySelectorAll('[data-ziel]').forEach(b=>{b.disabled=true;b.className=''});
      if(g){bewege('#ekeeper',[ort(x,y+8,1,(z%3-1)*38),ort(x,y+8,1.12,(z%3-1)*38),ort(x,y+8,1,(z%3-1)*38)],350);bewege('#eball',[ort(x,y,.68),ort(x+(200-x)*.3,240,.9,-300)],520)}
      elfErgebnis(!g,g?'Gehalten!':'Tor für '+E.g.n+'!')})})}
function elfErgebnis(tor,txt){E.phase='aus';const ich=!E.dran,gut=tor==ich;E.erg[E.dran].push(tor);elfTafel();const r=$('#ruf');r.textContent=txt;r.className='sofort '+(gut?'':'schade');$('#esag').textContent='';Ton.play(gut?'tor':'halt');if(gut)konfetti(ich?90:60,$('.ebox'));
  const[a,b]=E.erg,N=Math.max(5,a.length,b.length),ma=treffer(0),mb=treffer(1),aus=ma+N-a.length<mb||mb+N-b.length<ma;
  nach(1900,()=>{if(aus)return elfEnde();E.dran=1-E.dran;if(a.length==5&&b.length==5){toast('Unentschieden! Jetzt entscheidet jedes Paar Schüsse.')}elfRunde()})}
function elfEnde(){const a=treffer(0),b=treffer(1),sieg=a>b;E.fertig=true;E.phase='';store.tore+=a;
  if(sieg){store.elf=(store.elf||0)+1;const p=pick(PLAYERS.filter(p=>!store.have[p.id]&&!store.offen.includes(p.id)));
    if(p){const r=rnd(2)?rechnung(E.l):null;E.neu=[p.id];E.re=[r];store.offen.push(p.id);if(r)store.rech[p.id]=r}}
  save();document.body.dataset.r='elfer';
  app.innerHTML=`<section class="ergebnis"><div class="e-kopf"><div class="flitz">${fuchs}</div><div><h1>${sieg?'Gewonnen!':'Gut gekämpft!'}</h1><div class="endstand">${flag(E.t)}<strong>${a}:${b}</strong>${flag(E.g)}</div><p>${sieg?'Du hast das Elfmeterschießen gewonnen.':`Diesmal war ${esc((art[E.g.c]||'')+E.g.n)} besser. Versuch es noch einmal!`}</p></div></div>
  ${E.neu.length?`<h2>Deine Siegerkarte!</h2>${E.re[0]?'<p class="regel">Rechne genau: Du hast einen Versuch.</p>':''}<div class="pack"><div class="dreh">${rueck(0)}</div></div>`:sieg?'<h2>Du hast schon alle Karten!</h2>':''}
  <div class="reihe-b"><button class="weiter" data-elf="los">Noch einmal</button><button class="hell" data-elf="ende">Andere Teams</button></div></section>`;scrollTo(0,0);
  if(sieg){konfetti(200);Ton.play('tor')}if(store.auto)speak(sieg?['Gewonnen!',`${a} zu ${b}.`,...(E.neu.length?['Öffne deine Siegerkarte!']:[])]:['Gut gekämpft!','Versuch es noch einmal.'])}
const elfTu=d=>({los:elfStart,ende:()=>zeig('elfer'),bereit:elfBereit,schuss:elfSchuss})[d]();
