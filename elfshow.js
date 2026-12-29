// Elfmeterschießen: Schussarten, Paraden und Torjubel. Abschaltbar in den Einstellungen (store.elfshow).
const elfShow=()=>store.elfshow!==false&&!calm.matches;
// f(u) liefert [x, y, Größe, Drehung, Streckung x, Streckung y] für u von 0 bis 1
const esBild=f=>Array.from({length:41},(_,i)=>{const[x,y,s=1,r=0,sx=1,sy=1]=f(i/40);return{transform:`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(s*sx).toFixed(3)},${(s*sy).toFixed(3)}) rotate(${r.toFixed(1)}deg)`}}),bahn=(id,f,ms,o={})=>bewege(id,esBild(f),ms,{easing:'linear',...o});
// Schussarten: Dauer, Bahn, Lob. a schwächt die Kurve ab.
const S0=Math.sin,PI=Math.PI,SCHUSS={
  kracher:{ms:430,n:'Was für ein Kracher!',f:(X,Y)=>u=>[kL(200,X,u),kL(268,Y,u)-8*S0(PI*u),kL(1,.62,u),560*u]},
  schlenzer:{ms:760,n:'Toller Schlenzer!',f:(X,Y,a=1)=>u=>[kL(200,X,u)+(X<200?-1:1)*(X>150&&X<250?62:48)*a*S0(PI*u),kL(268,Y,u)-26*a*S0(PI*u),kL(1,.62,u),900*u]},
  lupfer:{ms:1050,n:'Frecher Lupfer!',f:(X,Y)=>u=>[kL(200,X,u),kL(268,Y,u)-118*S0(PI*u),kL(1,.62,u)+.16*S0(PI*u),-420*u]},
  flach:{ms:560,n:'Schöner Flachschuss!',f:(X,Y)=>u=>[kL(200,X,kAus(u)*.4+u*.6),kL(268,Y+8,kAus(u)*.4+u*.6)-9*Math.abs(S0(3*PI*u))*(1-u),kL(1,.62,u),800*u]},
  aufsetzer:{ms:720,n:'Fieser Aufsetzer!',f:(X,Y)=>u=>{const h=.6,v=u<h?u/h:(u-h)/(1-h);return[kL(200,X,u),u<h?kL(268,214,v)-34*S0(PI*v):kL(214,Y,v)-14*S0(PI*v),kL(1,.62,u),700*u]}}};
const esArt=z=>pick(z<3?['kracher','schlenzer','lupfer','kracher']:z==4?['lupfer','lupfer','flach','aufsetzer']:['flach','aufsetzer','schlenzer','kracher']);
// Hängt Teilstücke aneinander: [[Dauer, Bahn], …]
const esKette=T=>{const g=T.reduce((s,t)=>s+t[0],0);return[u=>{let t=u*g;for(const[i,[d,f]]of T.entries()){if(t<=d||i==T.length-1)return f(kKl(t/d));t-=d}},g]},esWeg=(a,b,h=0)=>u=>[kL(a[0],b[0],u),kL(a[1],b[1],u)-h*S0(PI*u),kL(a[2]??.62,b[2]??.62,u),560+260*u];
// Torwart hechtet von der Mitte nach (x, y)
const esHecht=(x,y,r,st=.16)=>u=>{const v=kAus(u);return[kL(200,x,v),kL(146,y,v)-16*S0(PI*v),1,r*v,1+st*v,1-st*.5*v]};
const esBeule=(x,y,warte)=>{const b=$('#ebeule');if(b)b.animate([{transform:`translate(${x}px,${y}px) scale(.4)`,opacity:1},{transform:`translate(${x}px,${y}px) scale(1.25)`,opacity:1,offset:.35},{transform:`translate(${x}px,${y}px) scale(.9)`,opacity:0}],{duration:520,delay:warte})};
// Der ganze Schuss des Kindes. art: 0 grün, 1 gelb, 2 rot. Ergebnis: [Zeit bis zur Entscheidung, Ruf, Zusatz]
function esSchuss(z,art,halt,Z){const[x,y]=mitte(z),sp=z%3-1,typ=esArt(z),A=SCHUSS[typ],K=SCHUSS.kracher;
  const start=(T,ton)=>{const[f,g]=esKette(T);bahn('#eball',f,g*Z);if(ton)nach(T[0][0]*Z,()=>Ton.play(ton));return T[0][0]*Z},falsch=()=>{const k=pick([0,1,2,3,4,5].filter(i=>i%3!=z%3)),[kx,ky]=mitte(k);bahn('#ekeeper',esHecht(kx,ky+6,(k%3-1)*30),520*Z,{delay:60*Z})};
  if(art==2){falsch();const w=pick(sp?['ueber','vorbei','pfosten','latte']:['ueber','latte']);
    if(w=='vorbei'){const X=sp<0?-24:424;return[start([[480,K.f(X,y)],[260,esWeg([X,y],[X+sp*70,y-10,.45])]]),'Vorbei!','Ganz knapp neben das Tor.']}
    if(w=='pfosten'){const X=sp<0?18:382;return[start([[430,K.f(X,y)],[520,esWeg([X,y],[200+sp*90,262,.95],40)]],'holz'),'Pfosten!','Der Ball springt zurück ins Feld.']}
    if(w=='latte')return[start([[430,K.f(x,46)],[560,esWeg([x,46],[x*.6+80,258,.95],20)]],'holz'),'Latte!','So ein Pech!'];
    const X=200+sp*126;return[start([[430,K.f(X,2)],[300,esWeg([X,2],[200+sp*156,-80,.35])]]),'Drüber!','Der Ball fliegt auf die Tribüne.']}
  if(halt){const w=pick(['fangen','faust',z<3?'finger':'bein']),t=A.ms*Z,E1=[x,y],d=sp||pick([-1,1]);bahn('#ekeeper',esHecht(x,y+6,sp*30),Math.min(420,A.ms*.8)*Z,{delay:Math.max(0,A.ms*Z-430*Z)});
    if(w=='fangen'){nach(t,()=>{Ton.play('dumpf');bahn('#ekeeper',u=>[x,kL(y+6,168,kWeich(u)),1,sp*30*(1-u),1.16-.16*u,.92+.08*u],420)});return[start([[A.ms,A.f(x,y)],[420/Z,esWeg(E1,[x,164])]]),'Gehalten!','Der Torwart fängt den Ball.']}
    if(w=='faust')return[start([[A.ms,A.f(x,y)],[600,esWeg(E1,[x+d*230,60,.8],60)]],'dumpf'),'Gehalten!','Der Torwart faustet den Ball weg.'];
    if(w=='finger')return[start([[A.ms,A.f(x,y)],[420,esWeg(E1,[x+d*40,-70,.5])]],'dumpf'),'Gehalten!','Mit den Fingerspitzen über das Tor!'];
    return[start([[A.ms,A.f(x,y)],[560,esWeg(E1,[x+d*60,262,.95],30)]],'dumpf'),'Gehalten!','Der Torwart wehrt mit dem Bein ab.']}
  // Tor: ins Netz, vom Pfosten oder von der Latte
  const X=x+sp*16,Y=y-(z<3?10:-8),r=Math.random();let zusatz=A.n;const kt=sp?pick(['falsch','streck','steht','trick']):pick(['falsch','trick']);
  if(kt=='streck')bahn('#ekeeper',esHecht(200+sp*46,y,sp*26,.3),460*Z,{delay:80*Z});else if(kt=='steht')bahn('#ekeeper',u=>[200+5*S0(9*PI*u)*(1-u),146+10*u,1,0,1,1-.06*u],700*Z);
  else if(kt=='trick'){const s=sp?-sp:pick([-1,1]);bahn('#ekeeper',u=>{const v=kAus(kKl(u*1.5));return[200+s*128*v,146+30*v,1,s*(40*v+50*kKl(u*2-1)),1,1]},720*Z);if(r>.5)zusatz='Der Torwart ist reingefallen!'}else falsch();
  if(sp&&r<.14){const P=sp<0?24:376,t=start([[430,K.f(P,y)],[320,esWeg([P,y],[200+sp*70,176,.56])]],'holz');esBeule(200+sp*70,170,t+300*Z);return[t+260*Z,'Tor!','Vom Pfosten ins Netz!']}
  if(z<3&&r<.26){const t=start([[430,K.f(x,54)],[320,esWeg([x,54],[x,180,.56])]],'holz');return[t+260*Z,'Tor!','Von der Latte ins Tor!']}
  const t=start([[A.ms,A.f(X,Y)],[90,esWeg([X,Y],[X+sp*4,Y,.58])],[320,esWeg([X+sp*4,Y,.58],[X-sp*8,186,.56])]]);esBeule(X,Y,t);return[t,'Tor!',zusatz]}
// Der Schuss vom Gegner. gehalten: Flitz war da.
function esHalten(z,g){const[x,y]=mitte(z),sp=z%3-1,d=sp||pick([-1,1]);if(!g){Ton.play('dumpf');esBeule(x,y,0);bahn('#eball',esWeg([x,y,.68],[x,186,.6]),420);return''}
  const w=pick(['fangen','faust',z<3?'finger':'bein']);Ton.play('dumpf');
  if(w=='fangen'){bahn('#ekeeper',u=>[x,kL(y+8,160,kWeich(u)),1+.1*S0(PI*u),sp*38*(1-u)],460);bahn('#eball',esWeg([x,y,.68],[x,158,.68]),460);return'Du hast den Ball sicher gefangen!'}
  bahn('#ekeeper',u=>[x,y+8,1+.12*S0(PI*u),sp*38],350);
  if(w=='faust'){bahn('#eball',esWeg([x,y,.68],[x+d*240,50,.85],60),620);return'Super weggefaustet!'}
  if(w=='finger'){bahn('#eball',esWeg([x,y,.68],[x+d*40,-80,.5]),440);return'Mit den Fingerspitzen! Weltklasse!'}
  bahn('#eball',esWeg([x,y,.68],[x+d*60,262,.95],30),560);return'Mit dem Bein geklärt!'}
// Zeitlupe: das Bild fährt an die Ecke heran
const esNah=(z,ms)=>{const[x,y]=mitte(z),b=$('.ebox>svg');b.style.transformOrigin=`${x/4}% ${y/3}%`;b.animate([{transform:'none'},{transform:'scale(1.3)',offset:.7},{transform:'scale(1.3)'}],{duration:ms,easing:'ease-in-out'}).finished.then(()=>b.animate([{transform:'scale(1.3)'},{transform:'none'}],{duration:350,easing:'ease-out'})).catch(()=>{})};
// Entscheidender Schuss: Das Stadion wird leise, man hört nur noch das Herz.
function esHerz(){const me=E,nr=E.erg[0].length+E.erg[1].length;let n=0;Ton.play('raunen');setTimeout(function schlag(){if(E!==me||me.fertig||me.phase=='aus'||me.erg[0].length+me.erg[1].length!=nr||n++>14)return;Ton.play('herz');setTimeout(schlag,820)},500)}

/* ---------- Torjubel ---------- */
// ab: so viele Siege braucht man, t: so viele WM-Titel. f(u) liefert [x, y, Drehung, Streckung x]
const JUBEL={huepf:{n:'Hüpfen',ab:0,f:u=>[0,-46*Math.abs(S0(3*PI*u)),0,1]},salto:{n:'Salto',ab:1,f:u=>[0,-74*Math.abs(S0(2*PI*u)),720*u,1]},rutsch:{n:'Knierutscher',ab:3,f:u=>[kL(-170,40,kAus(u)),16,-30*(1-kKl(u*3-2)),1]},flieger:{n:'Flieger',ab:6,f:u=>[84*S0(2*PI*u),-12*Math.abs(S0(4*PI*u)),26*Math.cos(2*PI*u)*(1-kKl(u*6-5)),1]},kreisel:{n:'Kreisel',ab:10,f:u=>[0,-20*S0(PI*u),0,Math.cos(6*PI*u)]},rakete:{n:'Rakete',ab:0,t:1,f:u=>{const v=1-Math.abs(2*u-1);return[4*S0(40*u)*v,-300*v*v,0,1]}}};
const ejFrei=j=>JUBEL[j].t?(store.wmp||0)>=JUBEL[j].t:(store.elf||0)>=JUBEL[j].ab,ejJetzt=()=>JUBEL[store.jubel]&&ejFrei(store.jubel)?store.jubel:'huepf';
const ejBild=(j,x,y,k=1)=>esBild(u=>{const[a,b,r,s]=JUBEL[j].f(u);return[x+a*k,y+b*k,1,r,s,1]});
function ejZeig(){const g=$('#ejubel');if(!g)return;g.innerHTML=fuchs.replace('<svg class','<svg x="-46" y="-56" width="92" height="113" class');g.style.opacity=1;bewege('#ejubel',ejBild(ejJetzt(),200,222),1600,{easing:'linear'});$('.elfer').classList.add('jubelt')}
const ejWahl=()=>`<h2>Dein Torjubel</h2><div class="ej-wahl">${Object.keys(JUBEL).map(j=>{const J=JUBEL[j],f=ejFrei(j),n=J.ab-(store.elf||0);return`<button data-elf="j-${j}" ${f?`aria-pressed="${ejJetzt()==j}"`:'disabled'}><span>${fuchs}</span><b>${J.n}</b><small>${f?'':J.t?'Gewinne das WM-Turnier':`Noch ${n} ${n==1?'Sieg':'Siege'}`}</small></button>`}).join('')}</div>`;
function ejNimm(j){if(!JUBEL[j]||!ejFrei(j))return;store.jubel=j;save();Ton.play('tip');document.querySelectorAll('.ej-wahl button:enabled').forEach(b=>{const an=b.dataset.elf=='j-'+j;b.setAttribute('aria-pressed',an);if(an&&!calm.matches)b.querySelector('.fuchs').animate(ejBild(j,0,0,.3),{duration:1300})})}
