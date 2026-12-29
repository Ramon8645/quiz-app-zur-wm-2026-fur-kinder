// Übertragungscode: packt das Album eines Kindes in einen kurzen Text. Kein Server, nichts geht ins Internet.
// Aufbau: "WM26-" + base64url von [Version, Prüfzahl der Kartenliste (2), Werte, Name, Karten, neue Karten, offene Karten, Prüfsumme (2)]
const CV=1,crc=b=>{let c=0xffff;for(const x of b){c^=x<<8;for(let i=0;i<8;i++)c=c&0x8000?(c<<1^0x1021)&0xffff:c<<1&0xffff}return c};
let kNr;const kartenNr=()=>kNr??=(()=>{const m=new Map(PLAYERS.map((p,i)=>[p.id,i]));m.probe=crc(new TextEncoder().encode(PLAYERS.map(p=>p.id).join()));return m})();
function packen(s,p){const N=kartenNr(),b=[CV,N.probe>>8,N.probe&255],z=n=>{n=Math.max(0,Math.floor(n)||0);while(n>127){b.push(n%128+128);n=Math.floor(n/128)}b.push(n)};
  [s.lvl,s.runden,s.tore,s.elf,s.drei,s.meister,s.extra,TEAMS.findIndex(t=>t.c==s.fav)+1,TIERE.indexOf(p.tier)].forEach(z);
  const name=new TextEncoder().encode(p.name);z(name.length);b.push(...name);
  const liste=l=>{z(l.length);let v=0;l.forEach(i=>{z(i-v);v=i})},nr=l=>l.filter(i=>N.has(i)).map(i=>N.get(i)).sort((a,b)=>a-b),h=nr(Object.keys(s.have));
  if(h.length>Math.ceil(PLAYERS.length/8)){b.push(1);const m=new Uint8Array(Math.ceil(PLAYERS.length/8));h.forEach(i=>m[i>>3]|=1<<(i&7));b.push(...m)}else{b.push(0);liste(h)}
  liste(nr(s.neu.filter(i=>s.have[i])));const o=[...new Set(s.offen)].filter(i=>N.has(i)&&!s.have[i]);z(o.length);o.forEach(i=>z(N.get(i)*2+(s.rech[i]?1:0)));
  z(s.wmp);z(Object.keys(JUBEL).indexOf(s.jubel));z(s.wmt?1:0);if(s.wmt)[s.wmt.l,s.wmt.r,...s.wmt.t.map(c=>TEAMS.findIndex(t=>t.c==c))].forEach(z); // seit dem WM-Turnier, ältere Codes hören vorher auf
  const c=crc(b);b.push(c>>8,c&255);return'WM26-'+btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function auspacken(text){const m=/WM26-([\w-]+)/i.exec(String(text).replace(/\s+/g,''));if(!m)return{fehler:'Das ist kein Album-Code. Er beginnt mit WM26-.'};
  try{const b=Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),d=b.subarray(0,-2);if(b.length<8||crc(d)!=b.at(-2)*256+b.at(-1))return{fehler:'Der Code ist nicht vollständig. Kopiere ihn noch einmal ganz.'};
    const N=kartenNr();if(d[0]!=CV||d[1]*256+d[2]!=N.probe)return{fehler:'Der Code kommt aus einer anderen Version der App. Lade die App auf beiden Geräten neu.'};
    let i=3;const B=()=>{if(i>=d.length)throw 0;return d[i++]},z=()=>{let n=0,f=1,x;do{x=B();n+=(x&127)*f;f*=128}while(x>127);return n},id=n=>{if(!PLAYERS[n])throw 0;return PLAYERS[n].id},liste=()=>{let v=0;return Array.from({length:Math.min(z(),PLAYERS.length)},()=>id(v+=z()))};
    const s={};[s.lvl,s.runden,s.tore,s.elf,s.drei,s.meister,s.extra]=Array.from({length:7},z);s.lvl=Math.min(3,Math.max(1,s.lvl));s.fav=TEAMS[z()-1]?.c||'';const tier=TIERE[z()]||'fuchs',l=z(),name=new TextDecoder().decode(Uint8Array.from({length:Math.min(l,60)},B)).slice(0,12);
    let h;if(B()){h=[];for(let k=0;k<Math.ceil(PLAYERS.length/8);k++){const x=B();for(let j=0;j<8;j++)if(x>>j&1)h.push(id(k*8+j))}}else h=liste();
    s.have=Object.fromEntries(h.map(x=>[x,1]));s.neu=liste().filter(x=>s.have[x]);s.offen=[];s.rech={};for(let k=z();k--;){const x=z(),q=id(x>>1);s.offen.push(q);if(x&1)s.rech[q]=rechnung(s.lvl)}
    if(i<d.length){s.wmp=z();s.jubel=Object.keys(JUBEL)[z()]||'huepf';if(z()){const l=z(),r=z(),t=Array.from({length:16},()=>TEAMS[z()]?.c);if(l>0&&l<4&&r<4&&t.every(Boolean)&&new Set(t).size==16)s.wmt={l,r,t}}}
    return{s,name,tier,n:h.length}}catch{return{fehler:'Der Code ist beschädigt. Kopiere ihn noch einmal ganz.'}}}

/* ---------- Fenster ---------- */
let CO=null; // gelesener Code, wartet auf die Auswahl
const codeMenue=()=>modal(`<h2>Album übertragen</h2><p>Nimm ein Album auf ein anderes Gerät mit oder heb es als Sicherung auf.</p><div class="cwahl"><button data-code="zeig"><span>${tierbild(ich().tier)}</span><b>Code zeigen</b><small>Auf diesem Gerät liegt das Album von ${esc(prName(ich()))}</small></button><button data-code="lies"><span>${ic('card')}</span><b>Code eingeben</b><small>Ein Album auf dieses Gerät holen</small></button></div>`,'Album übertragen');
const codeLink=c=>location.origin+location.pathname+'#album-'+c;
function codeZeigen(){save();const c=packen(store,ich());let qr='';if(embed)try{const q=qrcode(0,'L');q.addData(codeLink(c));q.make();qr=`<div class="qr">${q.createSvgTag({cellSize:4,margin:16,scalable:true})}</div><p><b>So geht es am einfachsten:</b> Scanne das Bild mit der Kamera des anderen Geräts.</p>`}catch{}
  modal(`<h2>Album von ${esc(prName(ich()))}</h2><p>${count()} ${count()==1?'Karte ist':'Karten sind'} in diesem Code.</p>${qr}<label class="pname"><span>${qr?'Oder kopiere den Code':'Kopiere den Code'}</span><textarea id="codefeld" rows="4" readonly spellcheck="false">${c}</textarea></label><div class="reihe-b"><button class="weiter" data-code="kopier">Code kopieren</button>${embed&&navigator.share?'<button class="hell" data-code="teil">Link senden</button>':''}</div>
  <p>Auf dem anderen Gerät: Tierbild antippen, dann „Album übertragen“ und „Code eingeben“.</p><p>Der Code enthält den Namen und den Spielstand. Danach sind es zwei getrennte Alben. Neue Karten kommen nicht von selbst auf das andere Gerät.</p>`,'Code zeigen')}
const codeLesen=(t='',f='')=>{modal(`<h2>Code eingeben</h2><label class="pname"><span>Füge den Code hier ein</span><textarea id="codefeld" rows="5" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="WM26-">${esc(t)}</textarea></label><p class="cfehler" role="alert">${esc(f)}</p><div class="reihe-b"><button class="weiter" data-code="pruef">Weiter</button></div>`,'Code eingeben');$('#codefeld').focus()};
function codeVorschau(t){const c=auspacken(t);if(c.fehler)return codeLesen(t,c.fehler);CO=c;const kz=p=>p.id==PR.akt?count():Object.keys(laden(p.id).have||{}).filter(i=>pid[i]).length,runden=p=>p.id==PR.akt?store.runden:laden(p.id).runden||0,n=x=>`${x} ${x==1?'Karte':'Karten'}`,leer=PR.liste.filter(p=>!kz(p)&&!runden(p)),da=leer.find(p=>p.id==PR.akt)||leer[0],neu=!da&&PR.liste.length<PMAX;
  modal(`<h2>Dieses Album holen?</h2><div class="cinfo"><span>${tierbild(c.tier)}</span><p><b>${esc(c.name||'Album ohne Namen')}</b><br>${n(c.n)}, ${c.s.runden} ${c.s.runden==1?'Quizrunde':'Quizrunden'}</p></div>
  ${da||neu?`<button class="weiter" data-code="nimm" data-id="${da?esc(da.id):'+'}">${ic('ok')} Album holen</button>`:''}
  ${PR.liste.filter(p=>p!=da&&!leer.includes(p)).map(p=>`<button class="cersetz" data-code="nimm" data-id="${esc(p.id)}" data-frag="1">Album von ${esc(prName(p))} ersetzen (${n(kz(p))})</button>`).join('')}
  <p>${da||neu?'„Album holen“ lässt alle anderen Alben auf diesem Gerät, wie sie sind.':'Es gibt schon 6 Kinder auf diesem Gerät. Du kannst ein Album ersetzen.'}</p>`,'Album holen')}
function codeNimm(b){const c=CO,{id,frag}=b.dataset;if(!c)return;if(frag&&!b.dataset.ja){b.dataset.ja=1;b.textContent='Wirklich ersetzen? Das alte Album ist dann weg. Noch einmal tippen.';return}
  CO=null;let z=id;const{auto,slow,mute,kino,klebfilm,rechenhilfe,elfshow}=store;if(id=='+'){z='p'+Date.now().toString(36);PR.liste.push({id:z,name:c.name,tier:c.tier})}else Object.assign(PR.liste.find(p=>p.id==id),{tier:c.tier},c.name?{name:c.name}:{});
  wechsle(z);Object.assign(store,NEU(),{auto,slow,mute,kino,klebfilm,rechenhilfe,elfshow},c.s);pruefe({});store.extra=c.s.extra;save(); // Pokale ergeben sich aus dem Spielstand, Extra-Packungen kommen aus dem Code
  let ok=false;try{ok=JSON.parse(localStorage[prKey(z)]).runden==store.runden}catch{}
  zu();location.hash='start';zeig('start');konfetti(120);Ton.play('tor');toast(ok?`Das Album von ${prName(ich())} ist da!`:'Das Album ist da, aber dieser Browser speichert es nicht.')}
async function codeTu(a,b){Ton.play('tip');if(a=='menue')return codeMenue();if(a=='zeig')return codeZeigen();if(a=='lies')return codeLesen();if(a=='pruef')return codeVorschau($('#codefeld').value);if(a=='nimm')return codeNimm(b);const f=$('#codefeld'),c=f.value;
  if(a=='teil')return navigator.share({title:'Mein WM-Quiz Album',url:codeLink(c)}).catch(()=>{});
  let ok=false;try{await navigator.clipboard.writeText(c);ok=true}catch{f.focus();f.select();try{ok=document.execCommand('copy')}catch{}}toast(ok?'Code kopiert!':'Bitte den markierten Code selbst kopieren.')}
function codeAusLink(){const m=/^#album-(.+)/.exec(location.hash);if(!m)return'';history.replaceState(null,'','#start');return m[1]}
