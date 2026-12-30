'use strict';
const $=s=>document.querySelector(s),app=$('#app'),by={};
const store=Object.assign(NEU(),laden(PR.akt));
const save=()=>{try{localStorage[prKey(PR.akt)]=JSON.stringify(store)}catch{}};
TEAMS.forEach(t=>by[t.c]=t);
const POS=['Torwart','Abwehr','Mittelfeld','Sturm'],POSINFO=['Er beschützt das Tor und darf den Ball mit den Händen fangen.','Er stoppt die Gegner vor dem eigenen Tor.','Er verbindet Abwehr und Sturm und verteilt die Bälle.','Er spielt ganz vorne und will Tore schießen.'];
const PLAYERS=TEAMS.flatMap(t=>t.p.map(p=>({id:t.c+p[0],t,nr:p[0],name:p[1],pos:p[2],alter:p[3],verein:p[4],tore:p[5],wert:WERT[t.c+p[0]]}))),pid=Object.fromEntries(PLAYERS.map(p=>[p.id,p]));
const rnd=n=>Math.random()*n|0,pick=a=>a[rnd(a.length)],mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/ø/g,'o').toLowerCase();
const count=()=>Object.keys(store.have).filter(i=>pid[i]).length,teamCount=t=>t.p.filter(p=>store.have[t.c+p[0]]).length;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const embed=/^https?:$/.test(location.protocol)&&window.top===window.self&&!/claude/.test(location.hostname);
const art={GER:'',MEX:'',IRN:'der ',IRQ:'der ',SUI:'die ',TUR:'die ',CIV:'die ',NED:'die ',USA:'die ',SEN:'der ',COD:'die '};
const akk=t=>({der:'den ',die:'die '}[(art[t.c]||'').trim()]||'')+t.n;

let toastT;function toast(s){const e=$('#toast');e.textContent=s;e.className='an';clearTimeout(toastT);toastT=setTimeout(()=>e.className='',2600)}
const sayBtn=(id,txt='Vorlesen',cls='')=>`<button class="say ${cls}" data-say="${id}" aria-label="Vorlesen">${ic('say')}${txt?`<span>${txt}</span>`:''}</button>`;
let reden={};
function speak(parts,on){if(!Ton.any())return toast('Dieses Gerät hat leider keine Vorlese-Stimme.');Ton.say(parts,on)}

/* ---------- Fragen bauen ---------- */
const THEMEN=[['mix','Alles gemischt','mix'],['flaggen','Flaggen','team'],['laender','Länder','globe'],['spieler','Spieler','card'],['vereine','Vereine','wappen'],['wm','WM 2026','cup'],['regeln','Regeln','whistle'],['welt','Früher und Rekorde','star']];
const bekannt=['GER','AUT','SUI','ESP','FRA','ITA','BRA','ARG','ENG','USA','MEX','CAN','JPN','NED','POR','BEL','TUR','CRO','SWE','NOR','EGY','AUS'].filter(c=>by[c]).map(c=>by[c]);
// Die drei Stufen: Name, Beschreibung, Anzahl Fragen, Versuche pro Frage, Stufen aus fragen.js
const STUFEN=[,{n:'Kicker',d:'3 Antworten, 2 Versuche',f:8,v:2,s:[1,2]},{n:'Profi',d:'4 Antworten, 2 Versuche',f:10,v:2,s:[2,3]},{n:'Weltmeister',d:'Knifflig! Nur 1 Versuch',f:10,v:1,s:[3,4]}];
// Flaggen, die sich ähnlich sehen
const GLEICH=[['NED','PAR','CRO','FRA','CZE'],['EGY','IRQ','JOR','IRN'],['COL','ECU'],['AUS','NZL'],['TUR','TUN','ALG','MAR','KSA'],['NOR','ENG','SUI','AUT'],['ARG','URU','PAN'],['GHA','SEN','CIV','MEX'],['GER','BEL','ESP'],['CPV','CUW','BIH','SCO'],['QAT','JOR'],['USA','PAN','CPV'],['SWE','SCO','NOR'],['POR','MAR','GHA']];
const aehnlich=(t,n)=>{const a=mix([...new Set(GLEICH.filter(g=>g.includes(t.c)).flat())].filter(c=>c!=t.c)).map(c=>by[c]).slice(0,n);return[...a,...mix(TEAMS.filter(x=>x!=t&&!a.includes(x))).sort((x,y)=>(y.k==t.k)-(x.k==t.k))].slice(0,n)};
const pool=l=>l==1?bekannt:TEAMS;
const andere=(t,n,l,ok=()=>true)=>mix(pool(l).filter(x=>x!==t&&ok(x))).slice(0,n);
// Fragen zu Vereinen (Liste VEREINE in fragen.js)
const inLand=l=>'in '+({Türkei:'der Türkei',Schweiz:'der Schweiz',USA:'den USA',Niederlande:'den Niederlanden'}[l]||l),STARK=STARS.map(([n,s])=>({p:PLAYERS.find(x=>x.name==n),s})),klubName=v=>VEREINE[v]?.[0]||v;
const GROSS=['FC Bayern München','Real Madrid C. F.','FC Barcelona','Borussia Dortmund','Liverpool FC','Manchester City FC','Paris Saint-Germain','Juventus FC','Inter Miami CF','Arsenal FC'];
function clubVon(p,l){const v=p.verein,V=VEREINE[v],alle=(l==1?GROSS:Object.keys(VEREINE)).filter(x=>x!=v),nah=l==3&&V?mix(alle.filter(x=>VEREINE[x][2]==V[2])).slice(0,3):[],o=mix([v,...nah,...mix(alle.filter(x=>!nah.includes(x)))].slice(0,l==1?3:4));
  return{id:'v'+p.id,q:`Bei welchem Verein war ${p.name} während der WM 2026?`,sp:p.id,sf:1,a:o.map(x=>({t:klubName(x)})),ok:o.indexOf(v),why:V?`${V[0]} ist ${inLand(V[2])} zu Hause. ${V[3]}`:`${p.name} spielt für ${akk(p.t)}.`}}
function clubFrage(l){const n=l==1?2:3,typ=pick(l==1?['von','von','wer','land']:l==2?['von','von','wer','land','stadt']:['von','von','wer','zwei','zwei','stadt']),stars=STARK.filter(x=>VEREINE[x.p.verein]&&(l==1?x.s<3:true)).map(x=>x.p),von=p=>klubName(p.verein);
  if(typ=='von')return clubVon(pick(STARK.filter(x=>l==1?x.s<3:l==2||x.s>1)).p,l);
  if(typ=='wer'){const p=pick(stars),o=mix([p,...mix(stars.filter(x=>x.verein!=p.verein)).slice(0,n)]);return{id:'W'+p.verein,q:`Wer war während der WM 2026 im Verein ${von(p)}?`,a:o.map(x=>({t:x.name})),ok:o.indexOf(p),why:`${p.name} spielt für ${akk(p.t)}. ${VEREINE[p.verein][3]}`}}
  if(typ=='zwei'){const p=pick(stars.filter(x=>stars.some(y=>y!=x&&y.verein==x.verein))),m=pick(stars.filter(x=>x!=p&&x.verein==p.verein)),o=mix([m,...mix(stars.filter(x=>x.verein!=p.verein)).slice(0,n)]);return{id:'Z'+p.id,q:`Wer war während der WM 2026 im selben Verein wie ${p.name}?`,sp:p.id,sf:1,a:o.map(x=>({t:x.name})),ok:o.indexOf(m),why:`Beide waren im Verein ${von(p)}.`}}
  const c=pick((l==1?GROSS:Object.keys(VEREINE)).filter(v=>typ=='land'||VEREINE[v][1])),V=VEREINE[c],i=typ=='land'?2:1,rest=[...new Set(Object.values(VEREINE).map(x=>x[i]))].filter(x=>x&&x!=V[i]&&!(typ=='land'&&[V[2],x].every(y=>['England','Schottland'].includes(y)))),o=mix([V[i],...mix(l==1?rest.filter(x=>['Deutschland','Spanien','England','Italien','Frankreich','USA'].includes(x)):rest).slice(0,n)]);
  return{id:typ+c,q:typ=='land'?`In welchem Land ist der Verein ${V[0]} zu Hause?`:`In welcher Stadt ist der Verein ${V[0]} zu Hause?`,a:o.map(t=>({t})),ok:o.indexOf(V[i]),why:(typ=='land'?'':`${V[1]} liegt ${inLand(V[2])}. `)+V[3]}}
const BAU={
  flaggen(l){const t=pick(pool(l)),o=mix([t,...(l==1?andere(t,2,l):aehnlich(t,3))]);
    return rnd(2)?{id:'f'+t.c,q:'Zu welchem Land gehört diese Flagge?',pic:t.c,a:o.map(x=>({t:x.n})),ok:o.indexOf(t),why:t.f[0]}
      :{id:'f'+t.c,q:`Welche Flagge gehört zu: ${t.n}?`,a:o.map(x=>({t:x.n,f:x.c})),ok:o.indexOf(t),why:t.f[1]}},
  laender(l){const typ=l==1?pick(['k','n']):l==2?pick(['k','h','n','c','c']):pick(['c','c','h','g','p','p']);let t=pick(pool(l));
    if(typ=='k'){const k=['Europa','Südamerika','Nord- und Mittelamerika','Afrika','Asien','Ozeanien'];
      if(['AUS','TUR','EGY'].includes(t.c))t=by.JPN;const o=mix([t.k,...mix(k.filter(x=>x!=t.k&&!(l==1&&/amerika/.test(t.k)&&/amerika/.test(x)))).slice(0,l==1?2:3)]);
      return{id:'k'+t.c,q:`Auf welchem Kontinent liegt ${t.n}?`,pic:t.c,a:o.map(x=>({t:x})),ok:o.indexOf(t.k),why:`Die Hauptstadt heißt ${t.cap}. `+t.f[0]}}
    if(typ=='h'){t=pick(TEAMS.filter(x=>!/^(¡Hola!|Hello|Hi|Salam|Marhaba|Olá|Bonjour|Hallo|Ahlan)$/.test(x.hi)));const o=mix([t,...andere(t,3,3,x=>x.hi!=t.hi)]);
      return{id:'h'+t.c,q:`In welchem Land sagt man zur Begrüßung „${t.hi}“?`,a:o.map(x=>({t:x.n,f:x.c,k:1})),ok:o.indexOf(t),why:t.f[0]}}
    if(typ=='p'){const o=mix([pick(TEAMS.filter(x=>x.g==t.g&&x!=t)),...mix(TEAMS.filter(x=>x.g!=t.g)).slice(0,3)]),i=o.findIndex(x=>x.g==t.g);
      return{id:'p'+t.c,q:`Welches Team war 2026 in einer Gruppe mit: ${t.n}?`,pic:t.c,a:o.map(x=>({t:x.n,f:x.c,k:1})),ok:i,why:`In Gruppe ${t.g} spielten ${TEAMS.filter(x=>x.g==t.g).map(x=>x.n).join(', ').replace(/, ([^,]*)$/,' und $1')}.`}}
    if(typ=='c'){if(t.c=='RSA')t=by.NOR;const o=mix([t,...(l==3?mix(TEAMS.filter(x=>x!=t&&x.k==t.k&&x.c!='RSA')).slice(0,3):[])]);if(o.length<4)o.push(...andere(t,4-o.length,2,x=>!o.includes(x)));for(let i=o.length;i>1;){const j=rnd(i--);[o[i],o[j]]=[o[j],o[i]]};return{id:'c'+t.c,q:`Wie heißt die Hauptstadt von ${t.n}?`,pic:t.c,a:o.map(x=>({t:x.cap})),ok:o.indexOf(t),why:t.f[1]}}
    if(typ=='g'){const o=mix([t,...mix(TEAMS.filter(x=>x.rs<t.rs)).slice(0,3)]);if(o.length<4||t.rs<3)return landFrage(l);
      return{id:'g'+t.c,q:'Welches Team kam bei der WM 2026 am weitesten?',a:o.map(x=>({t:x.n,f:x.c,k:1})),ok:o.indexOf(t),why:`${t.n}: ${t.r}`+(/!$/.test(t.r)?'':'.')}}
    const T=['GER','ENG','SCO','AUS','NZL','EGY','JPN','ECU','SWE','SUI','CAN','NED'],F={GER:'Welches Team hat einen Adler als Wappentier?',ENG:'Wo wurden die Regeln für den modernen Fußball aufgeschrieben?',SCO:'Welches Land hat das Einhorn als Nationaltier?',AUS:'In welchem Land leben Koalas und Kängurus?',NZL:'Aus welchem Land kommt der Kiwi, ein Vogel, der nicht fliegt?',EGY:'In welchem Land stehen die berühmten Pyramiden?',JPN:'Wessen Fans räumen nach dem Spiel das Stadion auf?',ECU:'Zu welchem Land gehören die Inseln mit den Riesenschildkröten?',SWE:'Aus welchem Land kommt Pippi Langstrumpf?',SUI:'In welchem Land sagen viele „Grüezi“?',CAN:'Welches Land hat ein Ahornblatt auf der Flagge?',NED:'Welches Team spielt in Orange?'};
    t=by[pick(T)];const o=mix([t,...andere(t,l==1?2:3,1,x=>!(t.c=='GER'&&['EGY','MEX','AUT'].includes(x.c)))]);const show=t.c!='CAN';
    return{id:'n'+t.c,q:F[t.c],a:o.map(x=>show?{t:x.n,f:x.c,k:1}:{t:x.n}),ok:o.indexOf(t),why:t.f[0]}},
  spieler(l){const [n]=pick(STARS.filter(s=>l==1?s[1]<3:l==2||s[1]>1)),p=PLAYERS.find(x=>x.name==n);
    let typ=l==1?pick([0,0,'verein']):pick(l==2?['land','pos','wer','wer','verein']:['verein','verein','tore','nr','wer','wer']);if(typ=='wer'&&!FOTOS[p.id])typ=l==2?0:'verein';if(typ=='tore'&&!p.tore)typ='nr';
    if(typ=='pos')return{id:'q'+p.id,q:`Wo spielt ${n} bei der WM meistens?`,sp:p.id,a:['Im Tor','In der Abwehr','Im Mittelfeld','Im Sturm'].map(t=>({t})),ok:p.pos,why:POSINFO[p.pos]};
    if(typ=='wer'){const g=l==2?PLAYERS.filter(x=>x!=p&&x.name!=n&&STARS.some(s=>s[0]==x.name)):PLAYERS.filter(x=>x.t==p.t&&x!=p&&x.pos==p.pos);let o=mix(g).slice(0,3);if(o.length<3)o=mix(PLAYERS.filter(x=>x.t==p.t&&x!=p)).slice(0,3);o=mix([p,...o]);
      return{id:'w'+p.id,q:'Wer ist auf diesem Foto?',sp:p.id,sf:1,a:o.map(x=>({t:x.name})),ok:o.indexOf(p),why:`Er spielt für ${akk(p.t)} und trägt die Nummer ${p.nr}.`}}
    if(typ=='tore'){const o=mix([p.tore,...mix([1,2,3,4,5,6,7,8,10,12].filter(x=>x!=p.tore&&Math.abs(x-p.tore)<5)).slice(0,3)]);return{id:'t'+p.id,q:`Wie viele Tore schoss ${n} bei der WM 2026?`,sp:p.id,a:o.map(x=>({t:x==1?'1 Tor':x+' Tore'})),ok:o.indexOf(p.tore),why:`${n} spielt für ${akk(p.t)}.`}}
    if(typ=='nr'){const o=mix([p.nr,...mix([1,4,5,6,7,8,9,10,11,14,17,19,20,21,23].filter(x=>x!=p.nr)).slice(0,3)]);return{id:'r'+p.id,q:`Welche Rückennummer trug ${n} bei der WM 2026?`,sp:p.id,sf:1,a:o.map(x=>({t:'Nummer '+x})),ok:o.indexOf(p.nr),why:`${n} spielt für ${akk(p.t)}.`}}
    if(typ=='verein')return clubVon(p,l);
    const o=mix([p.t,...andere(p.t,l==1?2:3,1)]);return{id:'s'+p.id,q:`Für welches Land spielt ${n}?`,sp:FOTOS[p.id]?p.id:'',sf:1,a:o.map(x=>({t:x.n,f:x.c,k:1})),ok:o.indexOf(p.t),why:p.tore?`${n} schoss bei der WM 2026 ${p.tore==1?'ein Tor':p.tore+' Tore'}.`:`Auf dem Trikot steht die Nummer ${p.nr}.`}},
  ergebnis(){const m=pick(MATCHES.filter(m=>m[5]!='p')),[a,b]=[by[m[0]],by[m[1]]],r=m[2]+':'+m[3],o=mix([r,...mix([m[3]+':'+m[2],`${m[2]+1}:${m[3]}`,`${m[2]}:${m[3]+1}`,`${m[2]+1}:${m[3]+1}`,`${m[2]+2}:${m[3]}`,'0:0','1:1'].filter((x,i,A)=>x!=r&&A.indexOf(x)==i)).slice(0,3)]);
    return{id:'e'+m[0]+m[1],q:`Wie ging das Spiel ${a.n} gegen ${b.n} bei der WM 2026 aus?`,a:o.map(t=>({t})),ok:o.indexOf(r),why:(m[2]==m[3]?'Es gab keinen Sieger.':`Gewonnen hat: ${(m[2]>m[3]?a:b).n}.`)+(m[5]=='v'?' Es gab eine Verlängerung.':'')}}};
const landFrage=BAU.laender;
['wm','regeln','welt','vereine','laender'].forEach(k=>BAU[k]=l=>{if(k=='laender'&&Math.random()<.6)return landFrage(l);if(k=='vereine'&&Math.random()<.7)return clubFrage(l);if(k=='wm'&&l==3&&!rnd(4))return BAU.ergebnis();const c=FRAGEN.filter(f=>f[0]==k&&STUFEN[l].s.includes(f[1])),f=pick(c),o=mix(f[3].slice(0,l==1?3:4));return{id:f[2],q:f[2],a:o.map(t=>({t})),ok:o.indexOf(f[3][0]),why:f[4]}});
// Hängt so lange neue Fragen an, bis es N sind. Keine Frage kommt doppelt.
function fragenDazu(qs,th,l,N){const ids=new Set(qs.map(f=>f.id));let g=0;const alle=mix(['flaggen','laender','spieler','wm','regeln','welt','wm','flaggen','spieler','laender','vereine','vereine']);
  while(qs.length<N&&g++<900){const f=BAU[th=='mix'?alle[qs.length%alle.length]:th](g>400?Math.min(3,l+1):l);if(!ids.has(f.id)){ids.add(f.id);qs.push(f)}}return qs}
function neueRunde(th){const l=store.lvl;R={th,l,qs:fragenDazu([],th,l,STUFEN[l].f),i:0,pts:0,erg:[],weg:[],fertig:false};Ton.play('pfiff');zeig('quiz')}
let R=null;

/* ---------- Rechnen: öffnet die Hälfte der gewonnenen Karten, ein Versuch pro Karte ---------- */
// Ein- und zweistellige Zahlen, Ergebnis nie über 100. Stufe 1: ohne Zehnerübergang, 2 und 3: mit Zehnerübergang, bei 3 öfter zwei zweistellige Zahlen
function rechnung(l){const klein=Math.random()<[,.6,.5,.25][l],plus=rnd(2)==1;for(;;){let a=10+rnd(90),b=klein?1+rnd(9):10+rnd(90);const e=plus?a+b:a-b,ueber=plus?a%10+b%10>9:a%10<b%10;
  if(e<1||e>100||(l==1?ueber:!ueber))continue;if(plus&&klein&&rnd(3)==0)[a,b]=[b,a];return{a,b,plus,e}}}
const zeichen=r=>`${r.a} ${r.plus?'+':'−'} ${r.b}`;
let RE=null;const pk=()=>route=='elfer'?E:route=='pokale'?B:R; // Karten aus dem Quiz oder vom Elfmeterschießen

function zeigRechnung(i){const r=pk().re[i];RE={i,ein:''};reden.re=[`Wie viel ist ${r.a} ${r.plus?'plus':'minus'} ${r.b}?`];
  modal(`<div class="rechnen"><h2>Rechne und öffne die Karte!</h2><div class="aufgabe"><span>${zeichen(r)} =</span><output id="ein" tabindex="-1" aria-live="polite">?</output>${sayBtn('re','','klein')}</div><p id="rtipp" role="status">Du hast einen Versuch. Rechne genau!</p>${rhHtml()}
  <div class="tasten" id="tasten">${[1,2,3,4,5,6,7,8,9,'weg',0,'ok'].map(t=>`<button data-taste="${t}" ${t=='weg'?'aria-label="Löschen"':t=='ok'?'aria-label="Fertig"':''}>${t=='weg'?ic('back'):t=='ok'?ic('ok'):t}</button>`).join('')}</div></div>`,'Rechenaufgabe');$('#ein').focus({preventScroll:true});if(store.auto)speak(reden.re)}
function hilfe(r){let{a,b}=r,vor='';const v=r.plus?'+':'−';if(a<10){[a,b]=[b,a];vor=`Tausche: ${a} + ${b}. `}
  if(b<10){const bis=r.plus?10-a%10:a%10; // erst bis zum Zehner, dann den Rest
    if((r.plus?a%10+b<=10:a%10>=b))return`${vor}Rechne nur die Einer: ${a%10} ${v} ${b}. Dann kommen die Zehner dazu.`;
    if(!bis)return`Rechne zuerst ${a} − 10 = ${a-10}. Dann ${a-10} + ${10-b}.`;
    const m=r.plus?a+bis:a-bis;return`${vor}Rechne zuerst ${a} ${v} ${bis} = ${m}. Dann ${m} ${v} ${b-bis}.`}
  const z=b-b%10,n=b%10,m=r.plus?a+z:a-z;return n?`Rechne zuerst ${a} ${v} ${z} = ${m}. Dann ${m} ${v} ${n}.`:'Rechne nur mit den Zehnern. Die Einer bleiben gleich.'}
function taste(t){if(!RE||!$('#ein'))return;const r=pk().re[RE.i],o=$('#ein'),tip=$('#rtipp');
  if(t=='weg')RE.ein=RE.ein.slice(0,-1);else if(t!='ok'){if(RE.ein.length<3)RE.ein=RE.ein=='0'?t:RE.ein+t}
  else{if(!RE.ein)return tip.textContent='Tipp zuerst deine Lösung ein.';if(RE.zw)return rhPruef();$('.rh-knopf')?.remove();
    if(+RE.ein==r.e){const i=RE.i;RE=null;o.className='gut';Ton.stop();Ton.play('tor');document.querySelectorAll('[data-taste]').forEach(b=>b.disabled=true);tip.textContent='Richtig!';const P=pk();return setTimeout(()=>{if(pk()===P&&P.fertig&&!P.auf.includes(i))oeffne(i)},650)}
    const i=RE.i;RE=null;$('#rhbild')?.remove();$('.rechnen').classList.remove('rh-offen');verliere(i);o.className='schlecht';Ton.stop();Ton.play('halt');
    tip.innerHTML=`<span>Leider falsch. Richtig ist <b>${zeichen(r)} = ${r.e}</b>.<br>Diese Karte ist weg.</span>`;$('#tasten').outerHTML=`<div class="loesung"><p>So geht es: ${hilfe(r)}</p><button class="weiter" data-zu>Weiter</button></div>`;$('.loesung .weiter').focus({preventScroll:true});
    if(store.auto)speak([`Leider falsch. Richtig ist ${r.e}.`,'Diese Karte ist weg.']);return}
  o.className='';o.textContent=RE.ein||'?';Ton.play('tip')}
const erledigt=id=>{store.offen=store.offen.filter(x=>x!=id);delete store.rech[id];save()};
// Falsch gerechnet: Karte zählt nicht. Der Spieler kann in einer späteren Runde neu gewonnen werden.
function verliere(i){pk().aus.push(i);erledigt(pk().neu[i]);const b=document.querySelector(`[data-auf="${i}"]`);if(b)b.outerHTML=rueck(i);const f=$('#packfuss');if(f)f.innerHTML=packFuss()}
const rueck=i=>{const r=pk().re[i],aus=pk().aus.includes(i);return`<button class="rueck ${aus?'aus':r?'':'frei'}" data-auf="${i}" aria-label="Karte ${i+1}: ${aus?'verloren':r?`Rechnung ${zeichen(r)} lösen`:'aufdecken'}" ${aus?'disabled':''} >${aus?ic('x'):`<svg viewBox="-55 -55 110 110">${ball(0,0,42)}</svg>`}<b>${aus?'Verloren':r?zeichen(r):'Tipp mich!'}</b></button>`};
function oeffne(i){if(pk().auf.includes(i)||pk().aus.includes(i))return;const p=pid[pk().neu[i]];zu();pk().auf.push(i);store.have[p.id]=1;if(!store.neu.includes(p.id))store.neu.push(p.id);erledigt(p.id);pruefe(pk());umdrehen(i)}

/* ---------- Karten ---------- */
const TOP=86,istTop=p=>p.wert>=TOP,topZahl=PLAYERS.filter(istTop).length;
const glanz='<span class="glanz" aria-hidden="true"></span>'+[1,2,3,4].map(i=>`<span class="funkel u${i}" aria-hidden="true">${ic('star')}</span>`).join('');
const bildfeld=p=>`<span class="bf">${portrait(p)}<span class="wert"><small>Wert</small>${p.wert}</span>${istTop(p)?glanz:''}</span>`;
const karte=(p,o={})=>`<button class="karte ${istTop(p)?'top':''} ${store.have[p.id]?'gold':''} ${o.cls||''}" data-karte="${p.id}" style="--a:${p.t.kit[0]=='#ffffff'?p.t.kit[1]:p.t.kit[0]}" aria-label="${esc(p.name)}, ${esc(p.t.n)}, Wert ${p.wert}${istTop(p)?', Topspieler':''}${store.have[p.id]?', gesammelt':''}">
<span class="kopf">${flag(p.t)}<b>${POS[p.pos]}</b>${store.have[p.id]?ic('star'):''}</span>${bildfeld(p)}<strong>${esc(p.name)}</strong></button>`;
const quelle=id=>{const f=FOTOS[id];return f?`<p class="quelle">Foto: ${esc(f[1])}, ${LIZENZEN[f[2]]?`<a href="${esc(LIZENZEN[f[2]].replace(/^http:/,'https:'))}" target="_blank" rel="noopener">${esc(f[2])}</a>`:esc(f[2])}, zugeschnitten, <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f[3])}" target="_blank" rel="noopener">Wikimedia Commons</a></p>`:!Object.keys(FOTOS).length?'':'<p class="quelle">Für diesen Spieler gibt es noch kein freies Foto.</p>'};
function zeigKarte(id){const p=pid[id],T=[`${p.name}. ${p.t.n}. Rückennummer ${p.nr}.`,`${istTop(p)?'Das ist ein Topspieler! ':''}Seine Karte hat den Wert ${p.wert}.`,`${POS[p.pos]}: ${POSINFO[p.pos]}`,`${p.name} war bei der WM ${p.alter} Jahre alt und spielte im Verein ${p.verein}.`,p.tore?`${p.tore==1?'Ein Tor':p.tore+' Tore'} bei der WM 2026!`:''].filter(Boolean);reden.k=T;
  let L=route=='karten'?kListe().map(x=>x.id):[];if(!L.includes(id))L=p.t.p.map(x=>p.t.c+x[0]);const i=L.indexOf(id),blaettern=L.length>1; // im Album nur gesammelte Karten
  modal(`<div class="gross ${istTop(p)?'top':''} ${store.have[id]?'gold':''}" style="--a:${p.t.kit[0]=='#ffffff'?p.t.kit[1]:p.t.kit[0]}"><div class="vorn">${istTop(p)?'<span class="strahlen" aria-hidden="true"></span>':''}${flag(p.t)}${bildfeld(p)}</div><div class="info">${istTop(p)?`<p class="topband">${ic('star')} Topspieler</p>`:''}<h2>${esc(p.name)}</h2>
  <p class="land"><a href="#team-${p.t.c.toLowerCase()}">${esc(p.t.n)}</a></p><dl><div><dt>Position</dt><dd>${POS[p.pos]}</dd></div><div><dt>Alter bei der WM</dt><dd>${p.alter} Jahre</dd></div><div><dt>Verein bei der WM</dt><dd>${esc(p.verein)}</dd></div><div><dt>Tore bei der WM 2026</dt><dd>${p.tore}</dd></div></dl>
  <p class="tipp">${store.have[id]?ic('star')+' In deinem Album!':'Noch nicht im Album. Spiel ein Quiz und sammle Karten!'}</p>${TORE[id]?`<div class="torfilme">${torFilme(p)}</div>`:''}${quelle(id)}</div></div>
  <div class="reihe-b">${blaettern?`<button class="rund" data-karte="${L.at(i-1)}" aria-label="Vorige Karte">${ic('back')}</button>`:''}${sayBtn('k')}${blaettern?`<button class="rund" data-karte="${L[(i+1)%L.length]}" aria-label="Nächste Karte">${ic('next')}</button>`:''}</div>`,p.name)}

/* ---------- Spiel- und Tor-Videos ---------- */
// Die FIFA sperrt ihre Videos auf fremden Seiten, claude.ai sperrt alle fremden Fenster. Beides geht nur auf YouTube, mit Hinweis vorher.
const film=(id,titel,innen,cls='',von='FIFA')=>`<button class="${cls}" ${embed&&von!='FIFA'?'data-film':'data-yt'}="${id}" data-titel="${esc(titel)}" data-von="${esc(von)}">${innen}</button>`;
const zuYoutube=d=>modal(`<h2>${esc(d.titel)}</h2><div class="raus">${ic('video')}<p><b>Dieses Video läuft nur auf YouTube.</b><br>Dabei verlässt du das WM-Quiz. Frag zuerst einen Erwachsenen!</p></div><div class="reihe-b"><button class="weiter" data-zu>Hier bleiben</button><a class="hell" href="https://www.youtube.com/watch?v=${d.yt}" target="_blank" rel="noopener" data-raus>Auf YouTube ansehen</a></div><p class="mitte">Video von ${esc(d.von)}</p>`,d.titel);
const spielFilm=(m,txt)=>{const id=HIGHLIGHTS[m[0]+m[1]];return id?film(id,`${by[m[0]].n} gegen ${by[m[1]].n}`,ic('video')+`<span>${txt}</span>`,'film'):''};
const torFilme=p=>(TORE[p.id]||[]).map(v=>film(v[0],`${p.name}: ${v[1]}`,ic('video')+`<span>${esc(v[1])}</span>`,'film')).join('');
/* ---------- Fenster ---------- */
let vorher;function modal(h,name){const m=$('#modal');if(m.hidden)vorher=document.activeElement;m.innerHTML=`<div class="fenster" role="dialog" aria-modal="true" aria-label="${esc(name)}"><button class="zu rund" data-zu aria-label="Schließen">${ic('x')}</button>${h}</div>`;m.hidden=false;document.body.classList.add('zu-scroll');m.querySelector('.zu').focus({preventScroll:true})}
function zu(){const m=$('#modal');if(m.hidden)return;m.hidden=true;m.innerHTML='';document.body.classList.remove('zu-scroll');Ton.stop();if(vorher?.isConnected)vorher.focus({preventScroll:true})}

/* ---------- Seiten ---------- */
const kopf=(t,back,extra='')=>`<header class="kopfzeile">${back?`<a class="rund" href="#${back}" aria-label="Zurück">${ic('back')}</a>`:''}<h1>${t}</h1>${extra}</header>`;
const S={};
S.start=()=>{const w=['ESP','ARG','ENG'].map(c=>by[c]),f=by[store.fav];
  reden.zahlen=['Bei der WM 2026 spielten 48 Mannschaften.','Es gab 104 Spiele in 16 Stadien.','Dabei fielen 308 Tore!','Gastgeber waren die USA, Kanada und Mexiko.'];
  reden.podium=['Spanien wurde Weltmeister.','Argentinien wurde Zweiter.','England wurde Dritter.','Das Finale gewann Spanien mit 1 zu 0. Ferran Torres schoss das Tor.'];
  return`<section class="held">${stadion()}${werChip()}<button class="rund einst" data-einst aria-label="Einstellungen">${ic('gear')}</button>
  <h1>WM-Quiz 2026</h1><div class="buehne"><button class="flitz" data-flitz aria-label="Flitz etwas fragen">${fuchs}</button><button class="kick" data-kick aria-label="Ball kicken"><svg viewBox="-55 -55 110 110">${ball(0,0,50)}</svg></button><p class="blase" id="blase">Hallo${ich().name?' '+esc(ich().name):''}, ich bin Flitz! Tipp mich an.</p></div>
  <a class="gross-knopf" href="#quiz">${ic('quiz')} ${R&&!R.fertig?'Weiterspielen':'Quiz spielen'}</a></section>
  <section class="kacheln"><a href="#elfer" class="k5"><span>${torbild}</span><b>Elfmeterschießen</b><small>${store.wmt?`Dein Turnier: ${etRunde(store.wmt.r)}`:'Gewinne das WM-Turnier!'}</small></a><a href="#pokale" class="k6"><span>${pokal}</span><b>Pokale</b><small>${store.extra&&frei().length?extraText()+(store.extra==1?' wartet!':' warten!'):`${Object.keys(store.pokale).length} gewonnen`}</small></a><a href="#teams" class="k1"><span class="fl">${['BRA','GER','JPN'].map(c=>flag(by[c])).join('')}</span><b>Teams</b><small>48 Länder entdecken</small></a>
  <a href="#karten" class="k2"><span class="kt">${trikot(by.ARG,10)}${trikot(by.FRA,10)}</span><b>Mein Album</b><small>${count()} von ${PLAYERS.length} gesammelt</small></a>
  <a href="#videos" class="k3"><span>${ic('video')}</span><b>Videos</b><small>Schauen und staunen</small></a>
  <a href="#${f?'team-'+f.c.toLowerCase():'teams'}" class="k4"><span>${f?flag(f):ic('heart')}</span><b>${f?esc(f.n):'Mein Team'}</b><small>${f?'Dein Lieblingsteam':'Such dir eins aus'}</small></a></section>
  <section class="band podium"><div class="titel"><h2>So endete die WM</h2>${sayBtn('podium','','klein')}</div><div class="stufen">${[1,0,2].map(i=>`<a href="#team-${w[i].c.toLowerCase()}" class="p${i+1}">${i?'':pokal}${flag(w[i])}<b>${w[i].n}</b><i>${i+1}</i></a>`).join('')}</div><p class="finale">Finale: Spanien 1:0 Argentinien, nach Verlängerung</p></section>
  <section class="band zahlen"><div class="titel"><h2>Die WM in Zahlen</h2>${sayBtn('zahlen','','klein')}</div><ul>${[[48,'Teams'],[16,'Stadien'],[104,'Spiele'],[308,'Tore']].map(z=>`<li><b>${z[0]}</b>${z[1]}</li>`).join('')}</ul><div class="hosts">${['USA','CAN','MEX'].map(c=>`<a href="#team-${c.toLowerCase()}">${flag(by[c])}${by[c].n}</a>`).join('')}</div><p>Diese drei Länder waren zusammen Gastgeber.</p></section>
  <footer><button data-einst>Für Eltern</button></footer>`};

S.pokale=()=>pokalSeite();
S.elfer=()=>elferMenue();
S.quiz=()=>R?R.fertig?ergebnis():frage():kopf('Quiz','start')+`<section class="wahl"><h2 id="wl">Wie schwer soll es sein?</h2><div class="stufe" role="group" aria-labelledby="wl">${[1,2,3].map(i=>`<button data-lvl="${i}" aria-pressed="${store.lvl==i}"><span>${ic('star').repeat(i)}</span>${STUFEN[i].n}<small>${STUFEN[i].d}</small>${frei().length?`<em class="kmenge">${ic('card')} bis ${kFuer(i,STUFEN[i].f)} Karten</em>`:''}</button>`).join('')}</div>${frei().length?'<p class="kregel" id="kregel">'+kRegel(store.lvl)+'</p>':''}
  <h2>Such dir ein Thema aus!</h2><div class="themen">${THEMEN.map((t,i)=>`<button data-thema="${t[0]}" class="t${i}">${ic(t[2])}<b>${t[1]}</b></button>`).join('')}</div></section>`;
// Sterne nach Punkten (erster Versuch 2, zweiter Versuch 1). Drei Sterne bringen immer mindestens eine Karte.
const sterneFuer=(p,n)=>p>=n*1.6?3:p>=n?2:1;
// Karten nur für genügend Treffer: Es zählt der erste Versuch. Ab kAb Treffern gibt es die erste Karte, jeder weitere bringt eine mehr.
const kAb=l=>4,erstTor=()=>R.erg.filter(x=>x==2).length,kFuer=(l,t)=>Math.max(0,t-kAb(l)+1);
const kRegel=l=>`Ab ${kAb(l)} richtigen Antworten bekommst du Karten. Jede weitere richtige bringt eine mehr!${STUFEN[l].v>1?' Es zählt nur der erste Versuch.':''}`;
function kartenPlan(){let t=0;return R.qs.map((_,i)=>{const gut=R.erg[i]!=null?R.erg[i]==2:!(i==R.i&&R.weg.length);if(gut)t++;return gut&&t>=kAb(R.l)?1:0})}
const kSicher=()=>Math.min(kFuer(R.l,erstTor()),frei().length),nKarten=n=>n==1?'1 Karte':n+' Karten';
// Reicht es nach dieser Antwort nicht mehr für eine Karte? Dann gibt es einmal drei Zusatzfragen, oder das Quiz darf enden.
const ZUSATZ=3,kVorbei=()=>frei().length>0&&R.erg[R.i]!=null&&erstTor()+R.qs.length-R.i-1<kAb(R.l);
const kText=()=>R.zusatz?'Für eine Karte reicht es diesmal nicht mehr.':'Für eine Karte reicht es nicht mehr. Hol sie dir mit Zusatzfragen!';
function zusatzfragen(){if(R.zusatz||!kVorbei())return;const n=R.qs.length;fragenDazu(R.qs,R.th,R.l,n+ZUSATZ);R.zusatz=R.qs.length-n;Ton.play('pfiff');weiter()}
const kZahl=()=>{if(!frei().length)return'<p class="kzahl" hidden></p>';const n=kSicher(),fehlt=kAb(R.l)-erstTor();return`<p class="kzahl ${R.plus==R.i&&R.erg[R.i]!=null?'mehr':''}">${ic('card')} ${n?nKarten(n):kartenPlan().some(Boolean)?`Noch ${fehlt} richtige`:'Keine Karte'}</p>`};
const punkte=()=>{const K=frei().length?kartenPlan():[];return`<ol class="punkte ${R.zusatz?'mitzusatz':''}" aria-label="Frage ${R.i+1} von ${R.qs.length}">${R.qs.map((_,i)=>`<li class="${R.erg[i]!=null?'e'+R.erg[i]:i==R.i?'jetzt':''}"><span>${R.erg[i]?ic('ok'):''}</span>${K[i]?`<i class="${R.erg[i]!=null?'da':''}" role="img" aria-label="${R.erg[i]!=null?'Hier gab es':'Hier gibt es vielleicht'} eine Karte mehr">+</i>`:''}</li>`).join('')}</ol>`};
function frage(){const f=R.qs[R.i],done=R.erg[R.i]!=null;
  return`<section class="spiel"><div class="feld"><div class="tafel"><button class="rund" data-ende aria-label="Quiz beenden">${ic('x')}</button>${punkte()}</div>${kZahl()}${torszene}<p id="ruf" aria-live="polite"></p></div>
  <div class="karton"><div class="fr">${f.pic?flag(by[f.pic],'fpic'):f.sp?`<span class="fsp">${f.sf?portrait(pid[f.sp]).replace(/<i .*?<\/i>/,''):portrait(pid[f.sp])}</span>`:''}<h1>${esc(f.q)}</h1>${sayBtn('frage','','')}</div>
  <div class="antw ${f.a[0].f&&!f.a[0].k?'fahnen':''}">${f.a.map((a,i)=>`<button data-antw="${i}" class="${R.weg.includes(i)?'falsch':done&&i==f.ok?'richtig':''}" ${done||R.weg.includes(i)?'disabled':''} ${a.f&&!a.k?`aria-label="Flagge ${'ABCD'[i]}"`:''}><i>${'ABCD'[i]}</i>${a.f?flag(by[a.f]).replace(/alt="[^"]*"/,'alt=""'):''}${a.f&&!a.k?'':`<span>${esc(a.t)}</span>`}</button>`).join('')}</div>
  <div id="warum">${done?warum(f):''}</div></div></section>`}
const warum=f=>`<p><b>${esc(f.a[f.ok].t)}</b> ist richtig. ${esc(f.why)}</p>${R.plus==R.i&&frei().length?`<p class="kplus">${ic('card')} ${kSicher()==1?'Geschafft! Deine erste Karte!':`Eine Karte mehr! Jetzt sind es ${nKarten(kSicher())}.`}</p>`:''}${kVorbei()?`<p class="kende">${ic('card')} ${kText()}</p>`:''}${kVorbei()&&!R.zusatz?`<button class="weiter" data-zusatz>${ZUSATZ} Zusatzfragen ${ic('next')}</button><button class="hell" data-schluss>Quiz beenden</button>`:`<button class="weiter" data-weiter>${R.i<R.qs.length-1?'Weiter':'Zum Ergebnis'} ${ic('next')}</button>${kVorbei()&&R.i<R.qs.length-1?'<button class="hell" data-schluss>Quiz beenden</button>':''}`}`;
function liesFrage(){const f=R.qs[R.i],m=/^(.*)„(.+)“\?$/.exec(f.q);let P;
  if(m){const t=TEAMS.find(t=>t.hi==m[2]);P=[m[1],{t:m[2],l:t?.lang}]}else P=[f.q];const n=P.length;
  if(!(f.a[0].f&&!f.a[0].k))P.push(...f.a.map((a,i)=>'ABCD'[i]+': '+a.t));
  speak(P,i=>document.querySelectorAll('[data-antw]').forEach((b,j)=>b.classList.toggle('dran',j==i-n)))}
function antwort(i){const f=R.qs[R.i];if(KI||R.erg[R.i]!=null||R.weg.includes(i))return;Ton.stop();document.querySelectorAll('[data-antw]').forEach(x=>x.classList.remove('dran'));
  if(!kinoAn())return auswerten(i,false);
  const r=R,at=R.i,gut=i==f.ok;document.querySelector(`[data-antw="${i}"]`).classList.add('gewaehlt');kino(gut,gut&&R.weg.length?'Nachschuss-Tor!':'').then(ok=>{if(ok&&R===r&&R.i==at&&route=='quiz')auswerten(i,true)})}
// Löst die Antwort auf. film: Der Torschuss-Film ist schon gelaufen, sonst kommt die kurze Szene oben im Bild.
function auswerten(i,film){const f=R.qs[R.i],b=document.querySelector(`[data-antw="${i}"]`),tor=$('#tor'),ruf=$('#ruf'),szene=(k,ton)=>{if(!film){tor.setAttribute('class',k);Ton.play(ton)}};b.classList.remove('gewaehlt');
  if(!film){tor.setAttribute('class','');void tor.getBoundingClientRect();Ton.play('kick')}
  if(i==f.ok){R.erg[R.i]=R.weg.length?1:2;R.pts+=R.erg[R.i];if(R.erg[R.i]==2&&kFuer(R.l,erstTor()))R.plus=R.i;store.tore++;save();b.classList.add('richtig');szene('tor'+(1+rnd(3)),'tor');ruf.textContent=R.weg.length?'Nachschuss-Tor!':pick(['Tooor!','Super Tor!','Volltreffer!','Klasse!']);fertigFrage(f,true,film);if(!film)setTimeout(()=>konfetti(90),500)}
  else{R.weg.push(i);b.classList.add('falsch');b.disabled=true;szene('halt','halt');
    if(R.weg.length>=STUFEN[R.l].v){R.erg[R.i]=0;document.querySelector(`[data-antw="${f.ok}"]`).classList.add('richtig');ruf.textContent='Nicht schlimm!';fertigFrage(f,false,film)}
    else{ruf.textContent='Gehalten!';$('#warum').innerHTML='<p><b>Fast! Versuch es noch einmal.</b></p>';if(store.auto)setTimeout(()=>R&&!R.fertig&&R.erg[R.i]==null&&!KI&&speak(film?'Fast! Versuch es noch einmal.':'Gehalten! Versuch es noch einmal.'),film?150:700)}}
  if(!film){ruf.className='';void ruf.offsetWidth;ruf.className='an'}}
function fertigFrage(f,gut,film){document.querySelectorAll('[data-antw]').forEach(b=>b.disabled=true);$('.punkte').outerHTML=punkte();$('.kzahl').outerHTML=kZahl();const w=$('#warum');w.innerHTML=warum(f);const at=R.i;
  setTimeout(()=>{const k=w.querySelector('.weiter');k?.focus({preventScroll:true});w.lastElementChild?.scrollIntoView({block:'nearest',behavior:calm.matches?'auto':'smooth'})},350);
  if(store.auto)setTimeout(()=>R&&!R.fertig&&R.i==at&&route=='quiz'&&speak([gut?'Richtig!':`Richtig ist: ${f.a[f.ok].t}.`,f.why,...(kVorbei()&&!R.kGesagt?(R.kGesagt=R.zusatz?0:1,[kText()]):[])]),film?300:1300)}
function weiter(ende){Ton.stop();if(!ende&&R.i<R.qs.length-1){R.i++;R.weg=[];zeig('quiz')}else{const s=sterneFuer(R.pts,R.qs.length),N=kFuer(R.l,erstTor());R.fertig=true;R.sterne=s;if(N)store.runden++;if(s==3){store.drei++;if(R.l==3)store.meister++}pruefe(R);
    const neu=[],alt=store.offen.filter(i=>pid[i]&&!store.have[i]),offen=mix(PLAYERS.filter(p=>!store.have[p.id]&&!alt.includes(p.id))),fav=offen.filter(p=>p.t.c==store.fav),stars=offen.filter(p=>STARS.some(x=>x[0]==p.name));
    const top=s==3&&N?offen.find(istTop):null;if(top)neu.push(top); // drei Sterne: ein Topspieler sicher
    if(N>1||rnd(2))fav.filter(p=>p!=top).slice(0,N>3?2:1).forEach(p=>neu.push(p));if(!top&&N>2&&stars[0]&&!neu.includes(stars[0]))neu.push(stars[0]);for(const p of offen){if(neu.length>=N)break;if(!neu.includes(p))neu.push(p)}
    const frisch=mix(neu.slice(0,N)),ti=frisch.indexOf(top);if(ti%2==1)[frisch[ti],frisch[ti-1]]=[frisch[ti-1],frisch[ti]]; // Topspieler ohne Rechnung
    const alleK=[...alt,...frisch.map(p=>p.id)],rest=alleK.slice(12),altR=store.rech;R.neu=alleK.slice(0,12);R.auf=[];R.aus=[];R.riss=false;R.k=0;const ka=Math.min(alt.length,12),kf=R.neu.length-ka;R.woher=[[kf,`${kf==1?'Karte':'Karten'} für ${erstTor()} richtige Antworten${ersterV()}`],[ka,`${ka==1?'Karte':'Karten'} von letztes Mal`]].filter(x=>x[0]);
    let k=0;R.re=R.neu.map(id=>alt.includes(id)?store.rech[id]||null:k++%2?rechnung(R.l):null); // jede zweite neue Karte mit Rechnung
    store.offen=alleK;store.rech=Object.fromEntries([...R.neu.map((id,i)=>[id,R.re[i]]),...rest.map(id=>[id,altR[id]])].filter(x=>x[1]));save();if(!R.neu.length)pokFeier(R);zeig('quiz');if(R.neu.length||s>1)setTimeout(()=>{konfetti(200);Ton.play('tor')},300);
    if(store.auto)setTimeout(()=>route=='quiz'&&R?.fertig&&speak(`${s>1?'Super gespielt':'Gut gekämpft'}! Du hast ${R.erg.filter(Boolean).length} Tore geschossen. ${R.neu.length?`Du bekommst ${nKarten(R.neu.length)}. Reiß deine Packung auf!`:frei().length?keineKarten():''}`),900)}}
const ersterV=()=>STUFEN[R.l].v>1?' beim ersten Versuch':'';
const keineKarten=()=>erstTor()<kAb(R.l)?`Für eine Karte brauchst du ${kAb(R.l)} richtige Antworten${ersterV()}. Du hattest ${erstTor()}. Versuch es gleich noch einmal!`:'';
const ergebnis=()=>`<section class="ergebnis ${R.riss?'offenes':''} ${!R.neu.length||R.k>=R.neu.length?'fertig':''}"><div class="e-kopf"><div class="flitz">${fuchs}</div><div><h1>${['','Gut gekämpft!','Stark gespielt!','Weltklasse!'][R.sterne]}</h1><div class="sterne" role="img" aria-label="${R.sterne} von 3 Sternen">${[1,2,3].map(i=>`<span class="${i<=R.sterne?'an':''}" style="--d:${i*.25}s">${ic('star')}</span>`).join('')}</div><p>${R.erg.filter(Boolean).length} Tore aus ${R.erg.length} Schüssen, Stufe ${STUFEN[R.l].n}</p></div></div>${R.neu.length&&R.woher?`<div class="kherkunft"><ul>${R.woher.map(x=>`<li><strong>${x[0]}</strong> ${x[1]}</li>`).join('')}</ul></div>`:''}
  ${R.neu.length?packHtml():(frei().length?`<p class="kherkunft">${keineKarten()}</p>`:'<h2>Du hast schon alle Karten!</h2>')+pokBlock(R)}
  <div class="reihe-b"><button class="weiter" data-nochmal>${ic('quiz')} Noch einmal</button><button class="hell" data-anderes>Anderes Thema</button></div></section>`;

S.teams=()=>kopf('Alle 48 Teams','start')+`<div class="filter"><label class="such"><span>Land suchen</span><input id="tsuche" type="search" autocomplete="off" placeholder="Zum Beispiel Japan"></label></div><div class="gruppen">${'ABCDEFGHIJKL'.split('').map(g=>`<section><h2>Gruppe ${g}</h2><div>${TEAMS.filter(t=>t.g==g).map(t=>`<a href="#team-${t.c.toLowerCase()}" data-n="${esc(norm(t.n))}">${flag(t)}<b>${esc(t.n)}</b>${store.fav==t.c?ic('heart'):''}</a>`).join('')}</div></section>`).join('')}</div><p class="leer" hidden>Kein Land gefunden.</p>`;
const RN=['Gruppe','Sechzehntelfinale','Achtelfinale','Viertelfinale','Halbfinale','Finale','Spiel um Platz 3'];
S.team=c=>{const t=by[c];if(!t)return S.teams();reden.team=[t.n+'.',`Die Hauptstadt heißt ${t.cap}.`,'Hallo heißt dort:',{t:t.hi,l:t.lang},...t.f,`Bei der WM 2026: ${t.r}`];reden.hallo=[{t:t.hi,l:t.lang}];const dunkel=t.kit[0]=='#ffffff'?t.kit[1]:t.kit[0];
  return`<div class="team" style="--a:${dunkel}">${kopf(esc(t.n),'teams',`<button class="rund herz ${store.fav==t.c?'an':''}" data-fav="${t.c}" aria-pressed="${store.fav==t.c}" aria-label="Lieblingsteam">${ic('heart')}</button>`)}
  <section class="steck"><div class="t-bild">${flag(t)}${trikot(t,26)}</div><div><ul class="fakten"><li><span>Hauptstadt</span><b>${esc(t.cap)}</b></li><li><span>Kontinent</span><b>${t.k}</b></li><li><span>So sagt man Hallo</span><b>${esc(t.hi)}</b>${sayBtn('hallo','','klein')}</li><li><span>WM 2026</span><b>${t.r}</b></li></ul>
  <div class="wissen"><h2>Wusstest du das?</h2>${t.f.map(f=>`<p>${esc(f)}</p>`).join('')}${sayBtn('team','Alles vorlesen')}</div></div></section>
  <section class="spiele"><h2>Die Spiele</h2><ul>${MATCHES.filter(m=>m[0]==c||m[1]==c).map(m=>{const a=m[0]==c?0:1,g=by[m[1-a]],x=m[2+a],y=m[3-a],px=m[6][a],py=m[6][1-a],w=x>y||px>py?'sieg':x==y&&px==py?'remis':'nieder';return`<li class="${w}"><small>${RN[m[4]]}${m[4]?'':' '+t.g}</small><a href="#team-${g.c.toLowerCase()}">${flag(g)}${esc(g.n)}</a><b>${x}:${y}</b><em>${{sieg:'Sieg',remis:'Unentschieden',nieder:'Niederlage'}[w]}${m[5]=='p'?`, ${px}:${py} im Elfmeterschießen`:m[5]=='v'?' nach Verlängerung':''}</em>${spielFilm(m,'Highlights')}</li>`}).join('')}</ul></section>
  <section><h2>Die Spieler</h2><p>${teamCount(t)} von 26 Karten gesammelt</p>${POS.map((n,i)=>`<h3>${n}</h3><div class="karten">${t.p.filter(p=>p[2]==i).map(p=>karte(pid[t.c+p[0]])).join('')}</div>`).join('')}</section></div>`};

const KF={q:'',t:'',p:'',m:'0',n:60};
const kListe=()=>{const q=norm(KF.q.trim()),l=PLAYERS.filter(p=>(!q||norm(p.name).includes(q))&&(!KF.t||p.t.c==KF.t)&&(KF.p===''||p.pos==KF.p)&&store.have[p.id]&&(KF.m!='2'||istTop(p)));return KF.m=='2'?l.sort((a,b)=>b.wert-a.wert):l};
const kGitter=()=>{const l=kListe();return`${count()?`<p class="anz">${l.length} ${l.length==1?'Karte':'Karten'}</p>`:''}${l.length?`<div class="karten">${l.slice(0,KF.n).map(p=>karte(p)).join('')}</div>`:`<p class="leer">${!count()?'Dein Album ist noch leer. Spiel ein Quiz oder gewinne im Elfmeterschießen. Dann bekommst du Karten!':KF.m=='2'&&!PLAYERS.some(p=>istTop(p)&&store.have[p.id])?'Du hast noch keinen Topspieler. Spiel weiter und sammle!':'Keine Karte gefunden.'}</p>`}${l.length>KF.n?'<button class="weiter" data-mehr>Mehr Karten zeigen</button>':''}`};
const KT=[['0','Album'],['1','Meine Karten'],['2','Topspieler']];
S.karten=()=>kopf('Mein Album','start')+`<div class="ktabs"><div class="um" role="group" aria-label="Ansicht">${KT.map(t=>`<button data-m="${t[0]}" aria-pressed="${KF.m==t[0]}">${t[1]}</button>`).join('')}</div></div><div id="kinhalt">${kInhalt()}</div>`;
const kInhalt=()=>KF.m=='0'?heftHtml():`<div class="filter" ${count()?'':'hidden'}>
  <label class="such"><span>Spieler suchen</span><input id="ksuche" type="search" autocomplete="off" placeholder="Name" value="${esc(KF.q)}"></label>
  <label><span>Team</span><select id="kteam"><option value="">Alle Teams</option>${TEAMS.map(t=>`<option value="${t.c}" ${KF.t==t.c?'selected':''}>${esc(t.n)}</option>`).join('')}</select></label>
  <label><span>Position</span><select id="kpos"><option value="">Alle</option>${POS.map((n,i)=>`<option value="${i}" ${KF.p===String(i)?'selected':''}>${n}</option>`).join('')}</select></label></div><div id="gitter">${kGitter()}</div>`;

const BILD={ball:ballbild,tor:torbild,rasen:rasenbild,krake:krakebild,fuchs,pokal,trikot:trikot(by.GER,10),kreis:trikot(by.ESP,1)};
const VF={tab:embed?'lernen':'spiele',t:'',r:''};
const vInhalt=()=>{
  if(VF.tab=='tore'){const l=PLAYERS.filter(p=>TORE[p.id]&&(!VF.t||p.t.c==VF.t)).sort((a,b)=>b.tore-a.tore||a.name.localeCompare(b.name));
    return l.length?`<div class="karten">${l.map(p=>`<div class="torkarte" style="--a:${p.t.kit[0]=='#ffffff'?p.t.kit[1]:p.t.kit[0]}"><button data-karte="${p.id}" aria-label="Karte von ${esc(p.name)}">${portrait(p)}</button><b>${esc(p.name)}</b><small>${esc(p.t.n)}, ${p.tore==1?'1 Tor':p.tore+' Tore'}</small>${torFilme(p)}</div>`).join('')}</div>`:'<p class="leer">Dieses Team hat keine Tor-Videos.</p>'}
  if(VF.tab=='lernen')return`<div class="videos">${VIDEOS.map((v,i)=>film(v[0],v[1],`<span class="bild v${i%4}">${BILD[v[3]]}<span class="play">${ic('video')}</span></span><b>${esc(v[1])}</b><small>${esc(v[2])}</small>`,'',v[2])).join('')}</div>`;
  const l=MATCHES.filter(m=>(!VF.t||m[0]==VF.t||m[1]==VF.t)&&(VF.r===''||m[4]==VF.r)).reverse();
  return l.length?`<div class="partien">${l.map(m=>{const[x,y]=[by[m[0]],by[m[1]]];return film(HIGHLIGHTS[m[0]+m[1]],`${x.n} gegen ${y.n}`,`<small>${RN[m[4]]}${m[4]?'':' '+x.g}</small><span>${flag(x)}<b>${esc(x.n)}</b></span><strong>${m[2]}:${m[3]}</strong><span>${flag(y)}<b>${esc(y.n)}</b></span><em>${ic('video')} Highlights</em>`)}).join('')}</div>`:'<p class="leer">Hier gibt es kein Spiel.</p>'};
const vHinweis=()=>embed&&VF.tab=='lernen'?'Diese Videos laufen direkt hier in der App.':'Diese Videos laufen nur auf YouTube. Frag vorher einen Erwachsenen!';
S.videos=()=>kopf('Videos','start')+`<p class="hinweis" id="vhinweis">${vHinweis()}</p>
  <div class="filter"><div class="um" role="group" aria-label="Welche Videos">${(embed?[['lernen','Lernen'],['spiele','Spiele'],['tore','Tore']]:[['spiele','Spiele'],['tore','Tore'],['lernen','Lernen']]).map(t=>`<button data-vtab="${t[0]}" aria-pressed="${VF.tab==t[0]}">${t[1]}</button>`).join('')}</div>
  <label class="vf"><span>Team</span><select id="vteam"><option value="">Alle Teams</option>${TEAMS.map(t=>`<option value="${t.c}" ${VF.t==t.c?'selected':''}>${esc(t.n)}</option>`).join('')}</select></label>
  <label class="vr"><span>Runde</span><select id="vrunde"><option value="">Alle Runden</option>${[5,6,4,3,2,1,0].map(i=>`<option value="${i}" ${VF.r===String(i)?'selected':''}>${i?RN[i]:'Gruppenphase'}</option>`).join('')}</select></label></div>
  <div id="vliste" data-tab="${VF.tab}">${vInhalt()}</div>`;
const vNeu=()=>{const e=$('#vliste');e.dataset.tab=VF.tab;e.innerHTML=vInhalt();$('#vhinweis').textContent=vHinweis()};

function einst(){const row=(k,t,on)=>`<button class="schalter" data-set="${k}" role="switch" aria-checked="${on}"><span>${t}</span><i></i></button>`;
  modal(`<h2>Einstellungen</h2>${row('auto','Fragen automatisch vorlesen',store.auto)}${row('slow','Langsam vorlesen',store.slow)}${row('mute','Geräusche',!store.mute)}${row('kino','Torschuss-Film nach jeder Antwort',store.kino)}${row('elfshow','Animationen beim Elfmeterschießen',store.elfshow!==false)}${row('klebfilm','Animation beim Einkleben ins Album',store.klebfilm!==false)}${row('rechenhilfe','Rechenhilfe anbieten',store.rechenhilfe!==false)}${calm.matches?'<p>Dieses Gerät hat Bewegungen ausgeschaltet. Darum läuft der Torschuss-Film nicht.</p>':''}
  <h3>Für Eltern</h3><p>Der Spielstand bleibt nur auf diesem Gerät. Die App hat keine Werbung und keine Käufe. ${embed?'Lernvideos laufen in der App und werden beim Antippen von YouTube geladen. Spiel- und Torvideos der FIFA öffnen sich auf YouTube.':'Videos öffnen sich auf YouTube.'}</p><p>Kader und Ergebnisse stammen von openfootball. Flaggen: flag-icons. Spielerfotos: Wikimedia Commons, der Fotograf steht auf jeder Karte. Vereine und Alter gelten für den Beginn der WM im Juni 2026. Dies ist ein Fan-Projekt und kein Angebot der FIFA.</p>
  <claude-share></claude-share><button class="hell" data-code="menue">Album übertragen</button> <button class="hell" data-reset>Spielstand von ${esc(prName(ich()))} löschen</button>`,'Einstellungen')}

/* ---------- Ablauf ---------- */
let route='';const NAV=[['start','Start','home'],['quiz','Quiz','quiz'],['teams','Teams','team'],['karten','Album','card'],['videos','Videos','video']];
function zeig(r,c){const neu=route!=r||c;route=r;E=B=null;klebStop();kinoStop();Ton.stop();zu();document.body.dataset.r=r=='quiz'&&R&&!R.fertig?'spiel':r;app.innerHTML=S[r](c);if(r=='karten')heftZeigen();
  $('#nav').innerHTML=NAV.map(n=>`<a href="#${n[0]}" ${n[0]==(r=='team'?'teams':r)?'aria-current="page"':''}>${ic(n[2])}<span>${n[1]}</span></a>`).join('');
  if(neu||r=='quiz')scrollTo(0,0);if(r=='quiz'&&R&&!R.fertig){reden.frage=1;if(store.auto&&R.erg[R.i]==null)setTimeout(()=>route=='quiz'&&R&&!R.fertig&&R.erg[R.i]==null&&Ton.any()&&liesFrage(),450)}}
function gehe(){const code=codeAusLink(),h=location.hash.slice(1)||'start',m=/^team-([a-z]{3})$/.exec(h);
  if(h=='pokale'&&route==h&&B)return; // offene Extra-Packung nicht überschreiben
  if(h=='quiz'&&R?.fertig&&(R.k??0)>=R.neu.length)R=null; // Runde vorbei und Packung leer: neues Quiz
  m?zeig('team',m[1].toUpperCase()):zeig(['start','quiz','teams','karten','videos','elfer','pokale'].includes(h)?h:'start');if(code)codeVorschau(code)}
const SPRUCH=()=>{const t=pick(TEAMS);return pick([`Wusstest du das? ${pick(t.f)}`,'Lust auf ein Quiz? Ich halte dir die Daumen!',`„${t.hi}“ sagt man in ${t.n}.`.replace(/in (USA|Schweiz|Türkei|Elfenbeinküste|DR Kongo)/,'in der $1').replace('in der USA','in den USA').replace('in Niederlande','in den Niederlanden').replace(/in (Iran|Irak)/,'im $1').replace('in Senegal','im Senegal')])};

document.addEventListener('click',e=>{const b=e.target.closest('button,a,[data-zu]');if(e.target.id=='modal')return zu();if(!b)return;const d=b.dataset;
  if('say'in d){if(document.body.classList.contains('spricht'))return Ton.stop();return d.say=='frage'?liesFrage():speak(reden[d.say])}
  if('zu'in d)return zu();if('karte'in d){Ton.play('karte');Ton.stop();return zeigKarte(d.karte)}
  if('flitz'in d){const s=SPRUCH(),el=$('#blase');el.textContent=s;hopp(b);Ton.play('tip');return speak(s)}
  if('kick'in d){b.classList.remove('los');void b.offsetWidth;b.classList.add('los');return Ton.play('kick')}
  if('ziel'in d)return elfZiel(+d.ziel);if('elf'in d)return elfTu(d.elf);
  if('lvl'in d){store.lvl=+d.lvl;save();Ton.play('tip');document.querySelectorAll('[data-lvl]').forEach(x=>x.setAttribute('aria-pressed',x==b));if($('#kregel'))$('#kregel').textContent=kRegel(store.lvl);return}
  if('thema'in d)return neueRunde(d.thema);if('antw'in d)return antwort(+d.antw);if('weiter'in d)return weiter();if('rhilfe'in d)return rhMehr();if('zusatz'in d)return zusatzfragen();if('schluss'in d)return weiter(true);
  if('ende'in d)return modal(`<h2>Willst du aufhören?</h2><div class="reihe-b"><button class="weiter" data-zu>Weiterspielen</button><button class="hell" data-anderes>Aufhören</button></div>`,'Quiz beenden');
  if('nochmal'in d)return neueRunde(R.th);if('anderes'in d){R=null;return zeig('quiz')}
  if('code'in d)return codeTu(d.code,b);if('prof'in d)return profTu(d.prof,b);if('pok'in d)return pokTu(d.pok);if('teamseite'in d)return zurTeamseite(d.teamseite);
  if('riss'in d)return reiss();if('naechste'in d)return naechste();if('kleben'in d)return einkleben();if('neuseite'in d)return klebStart();if('klebe'in d)return klebTu(d.klebe);if('kleballe'in d)return klebAlle();if('klebzu'in d){klebStop();Ton.stop();return heftZeigen()}if('blatt'in d)return blattTu(d.blatt);
  if('auf'in d){const i=+d.auf;return pk().re[i]?zeigRechnung(i):oeffne(i)};if('taste'in d)return taste(d.taste);
  if('fav'in d){store.fav=store.fav==d.fav?'':d.fav;save();const on=!!store.fav;b.classList.toggle('an',on);b.setAttribute('aria-pressed',on);toast(on?`${by[d.fav].n} ist jetzt dein Lieblingsteam!`:'Lieblingsteam entfernt');if(on){Ton.play('karte');konfetti(50,b)}return}
  if('m'in d){KF.m=d.m;KF.n=60;document.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x==b));$('#kinhalt').innerHTML=kInhalt();return heftZeigen()}
  if('mehr'in d){KF.n+=60;return $('#gitter').innerHTML=kGitter()}
  if('vtab'in d){VF.tab=d.vtab;Ton.play('tip');document.querySelectorAll('[data-vtab]').forEach(x=>x.setAttribute('aria-pressed',x==b));return vNeu()}
  if('raus'in d)return void setTimeout(zu,300);if('yt'in d){Ton.stop();return zuYoutube(d)}
  if('film'in d){Ton.stop();return modal(`<h2>${esc(d.titel)}</h2><div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${d.film}?autoplay=1&rel=0&playsinline=1&hl=de" title="${esc(d.titel)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p>Von ${esc(d.von)}. <a href="https://www.youtube.com/watch?v=${d.film}" target="_blank" rel="noopener">Läuft nicht? Auf YouTube öffnen</a></p>`,d.titel)}
  if('einst'in d)return einst();
  if('set'in d){store[d.set]=!store[d.set];save();const on=d.set=='mute'?!store.mute:store[d.set];b.setAttribute('aria-checked',on);if(d.set=='slow')speak('So klinge ich jetzt.');else if(on)Ton.play('tip');return}
  if('reset'in d){if(b.dataset.reset!='ja'){b.dataset.reset='ja';b.textContent='Wirklich alles löschen? Noch einmal tippen.';return}const{auto,slow,mute,kino,klebfilm,rechenhilfe,elfshow}=store;Object.assign(store,NEU(),{auto,slow,mute,kino,klebfilm,rechenhilfe,elfshow});HB.i=0;R=null;ELFW.m='';save();gehe();return toast('Spielstand gelöscht')}
  if(b.matches('a[href^="#"]')){Ton.play('tip');if(b.hash==location.hash){e.preventDefault();gehe()}}});
document.addEventListener('input',e=>{const t=e.target;
  if(t.id=='tsuche'){const q=norm(t.value.trim());let n=0;document.querySelectorAll('.gruppen section').forEach(s=>{let k=0;s.querySelectorAll('a').forEach(a=>{const ok=a.dataset.n.includes(q);a.hidden=!ok;k+=ok});s.hidden=!k;n+=k});$('.leer').hidden=n>0;return}
  if(t.dataset.elfwahl){ELFW[t.dataset.elfwahl]=t.value;t.parentElement.querySelector('.flag').outerHTML=flag(by[t.value]);return}
  if(t.id=='hteam')return blaettern(+t.value);
  const f={vteam:'t',vrunde:'r'}[t.id];if(f){VF[f]=t.value;return vNeu()}
  const k={ksuche:'q',kteam:'t',kpos:'p'}[t.id];if(k){KF[k]=t.value;KF.n=60;$('#gitter').innerHTML=kGitter()}});
document.addEventListener('keydown',e=>{const m=$('#modal');if(m.hidden)return;if(e.key=='Escape')return zu();if(RE&&$('#ein')){if(/^\d$/.test(e.key))return taste(e.key);if(e.key=='Backspace')return taste('weg');if(e.key=='Enter'&&!e.target.matches('.zu,.say')){e.preventDefault();return taste('ok')}}if(e.key=='Tab'){const f=[...m.querySelectorAll('button,a,iframe')];if(!f.length)return;if(e.shiftKey&&document.activeElement==f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement==f.at(-1)){e.preventDefault();f[0].focus()}}});
function hopp(b){b.classList.remove('hopp');void b.offsetWidth;b.classList.add('hopp')}

/* ---------- Konfetti ---------- */
let teile=[],lauf=0;function konfetti(n,el){if(calm.matches)return;const c=$('#konfetti'),W=c.width=innerWidth,H=c.height=innerHeight,r=el?.getBoundingClientRect(),x=r?r.left+r.width/2:W/2,y=r?r.top+r.height/2:H*.3;
  for(let i=0;i<n;i++)teile.push({x,y,vx:(Math.random()-.5)*W*.022,vy:-4-Math.random()*11,s:6+Math.random()*8,a:Math.random()*6,d:(Math.random()-.5)*.3,c:pick(['#ffd21f','#ff4d6d','#fff','#1fb463','#7ed6ff'])});
  if(!lauf)lauf=requestAnimationFrame(function f(){const g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);teile=teile.filter(p=>p.y<c.height+20);for(const p of teile){p.vy+=.28;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.a+=p.d;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);g.restore()}lauf=teile.length?requestAnimationFrame(f):0})}

addEventListener('hashchange',gehe);addEventListener('pagehide',()=>Ton.stop());
{const alt=pruefe({}).length,los=d=>{if(d?.R?.qs&&!(d.R.fertig&&!d.R.aus))R=d.R;gehe();if(!$('#modal').hidden)return;if(route=='start'&&PR.liste.length>1)prListe();else if(alt)toast(alt==1?'Ein neuer Pokal wartet auf dich!':'Neue Pokale warten auf dich!')},hot=window.claude?.hot;hot?.snapshot?.(()=>({R}));hot?.ready?hot.ready(los):los(hot?.data)}
if(embed){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l);navigator.serviceWorker?.register('sw.js').catch(()=>{})}
