// Rechenhilfe in drei Stufen: 1 Bild mit Zehnern und Einern, 2 Flitz springt auf dem Zahlenstrahl, 3 Zwischenschritt zum Selberrechnen.
// Sie zeigt den Weg, aber nie die Lösung. Der letzte Schritt bleibt immer beim Kind.
function rhWeg(r){let{a,b,plus}=r;if(plus&&a<10)[a,b]=[b,a];const v=plus?'+':'−',s=plus?1:-1,z=b-b%10,n=b%10,ae=a%10,az=(a-ae)/10;
  const zwei=(d1,d2)=>({start:a,sprung:[d1,d2],frage:`${a} ${d1<0?'−':'+'} ${Math.abs(d1)}`,soll:a+d1,danach:`Super! Jetzt rechne noch ${a+d1} ${d2<0?'−':'+'} ${Math.abs(d2)}. Das zählt!`});
  if(z&&n)return zwei(s*z,s*n);
  if(z)return{start:a,sprung:[s*z],frage:`${az} ${v} ${z/10}`,was:'Rechne nur die Zehner:',soll:az+s*z/10,danach:`Genau, so viele Zehner sind es! ${ae?`Dazu kommen noch ${ae} Einer.`:'Einer gibt es keine.'} Wie heißt die Zahl?`};
  if(plus?ae+b<=10:ae>=b)return{start:a,sprung:[s*b],frage:`${ae} ${v} ${b}`,was:'Rechne nur die Einer:',soll:ae+s*b,danach:`Genau, das sind die Einer! Dazu kommen noch ${az} Zehner. Wie heißt die Zahl?`};
  return ae?zwei(s*(plus?10-ae:ae),s*(plus?b-10+ae:b-ae)):zwei(-10,10-b)}
const rhZahl=d=>(d<0?'−':'+')+Math.abs(d);

// Stufe 1: Eine Stange ist ein Zehner, ein Ball ist ein Einer. Bei Minus rollt weg, was abgezogen wird.
function rhBild(r){const Z=n=>Math.floor(n/10),E=n=>n%10;let x=0,t='',w=0;
  const stange=(f,weg)=>{t+=`<g class="rh-t ${weg?'rh-weg':''}" style="--i:${w++}"><rect x="${x}" y="8" width="11" height="90" rx="5.5" fill="${f}"/>${Array.from({length:9},(_,i)=>`<path d="M${x+1} ${17+i*9}h9" stroke="#fff" stroke-width="1.4"/>`).join('')}</g>`;x+=15},
    baelle=(n,f,ab)=>{for(let i=0;i<n;i++)t+=`<circle class="rh-t ${i>=n-ab?'rh-weg':''}" style="--i:${w++}" cx="${x+6+Math.floor(i/5)*15}" cy="${90-i%5*17}" r="6.5" fill="${f}"/>`;x+=Math.ceil(n/5)*15};
  const teil=(n,f)=>{for(let i=0;i<Z(n);i++)stange(f);if(Z(n)&&E(n))x+=5;baelle(E(n),f,0)};
  if(r.plus){teil(r.a,'#1b49d6');x+=12;t+=`<path d="M${x} 53h16M${x+8} 45v16" stroke="#13204f" stroke-width="4" stroke-linecap="round"/>`;x+=30;teil(r.b,'#d9480f')}
  else{const auf=E(r.a)<E(r.b)?1:0,ganz=Z(r.a)-auf,weg=Z(r.b);for(let i=0;i<ganz;i++)stange('#1b49d6',i>=ganz-weg);x+=5;if(auf){baelle(10,'#0b7fc4',0);x+=5}const n0=E(r.a),ab=E(r.b);
    if(auf){const teile=t.split('<circle'),k=teile.length-1;for(let i=1;i<=k;i++)if(i>10-(ab-n0))teile[i]=teile[i].replace('rh-t ','rh-t rh-weg ');t=teile.join('<circle')}baelle(n0,'#1b49d6',Math.min(ab,n0))}
  const b=Math.max(x,150);return`<svg viewBox="${(x-b)/2-6} 0 ${b+12} 106" role="img" aria-label="${r.plus?`${r.a} und ${r.b} als Zehner-Stangen und Bälle`:`${r.a} als Zehner-Stangen und Bälle, ${r.b} davon sind durchsichtig`}">${t}</svg>`}
function rhBildText(r){const g=r.plus?r.a%10+r.b%10>=10:r.a%10<r.b%10;return r.plus?`Eine Stange sind 10 Bälle. Zähle erst die Stangen, dann die Bälle.${g?' 10 Bälle sind wieder eine Stange.':''}`:`${r.b} rollen weg. Zähle, was übrig bleibt.${g?' Dafür wurde eine Stange zu 10 Bällen.':' Eine Stange sind 10 Bälle.'}`}

// Stufe 2 und 3: Zahlenstrahl. An den Landepunkten steht ein Fragezeichen, auch der Zehner darunter bleibt dann ohne Zahl.
function rhStrahl(W,geloest){const P=[W.start];W.sprung.forEach(d=>P.push(P.at(-1)+d));let lo=Math.floor(Math.min(...P)/10)*10,hi=Math.ceil(Math.max(...P)/10)*10;if(hi-lo<20)hi<100?hi+=10:lo-=10;
  const X=n=>18+(n-lo)/(hi-lo)*284,geheim=P.slice(1);let t='';for(let n=lo;n<=hi;n++){const z=n%10==0;if(!z&&hi-lo>50&&n%5)continue;t+=`<path d="M${X(n)} ${z?74:78}v${z?14:6}" stroke="#13204f" stroke-width="${z?2.5:1.2}"/>`;if(z&&!geheim.includes(n)&&n!=W.start)t+=`<text x="${X(n)}" y="101" class="rh-zahl">${n}</text>`}
  const boegen=W.sprung.map((d,i)=>{const x=X(P[i]),y=X(P[i+1]),h=Math.min(46,16+Math.abs(y-x)*.28)-(i&&W.sprung[0]*d<0?14:0);return{x,y,h,d}});
  // Schilder unter der Linie, mit etwas Abstand zueinander
  const S=P.map((n,i)=>({n,i,x:X(n),z:X(n)})).sort((a,b)=>a.x-b.x);for(let k=0;k<30;k++)for(let j=1;j<S.length;j++){const f=36-(S[j].z-S[j-1].z);if(f>0){S[j-1].z-=f/2;S[j].z+=f/2}}const li=Math.max(0,18-S[0].z),re=Math.max(0,S.at(-1).z-302);S.forEach(s=>s.z+=li-re);
  return{boegen,html:`<svg viewBox="0 0 320 136" role="img" aria-label="Zahlenstrahl: Flitz startet bei ${W.start} und springt ${W.sprung.map(rhZahl).join(', dann ')}"><path d="M8 81H312" stroke="#13204f" stroke-width="3" stroke-linecap="round"/>${t}
  ${boegen.map((b,i)=>`<g class="rh-bogen" data-b="${i}"><path d="M${b.x} 76Q${(b.x+b.y)/2} ${76-b.h*2} ${b.y} 76" fill="none" stroke="${i?'#d9480f':'#1b49d6'}" stroke-width="3" stroke-dasharray="6 5"/><text x="${Math.min(296,Math.max(24,(b.x+b.y)/2))}" y="${Math.max(14,Math.min(Math.abs(b.y-b.x)<44?36:99,70-b.h))}" class="rh-sprung" fill="${i?'#b83a08':'#1b49d6'}">${rhZahl(b.d)}</text></g>`).join('')}
  ${S.map(s=>{const auf=!s.i||geloest&&s.i==1&&P.length>2;return`<g class="rh-schild ${s.i==1&&P.length>2&&!geloest?'rh-jetzt':''}"><path d="M${s.x} 88L${s.z} 110" stroke="#13204f" stroke-width="1.5"/><rect x="${s.z-16}" y="108" width="32" height="24" rx="9" fill="${auf?'#13204f':'#ffd21f'}"/><text x="${s.z}" y="126" class="rh-wert" fill="${auf?'#fff':'#13204f'}">${auf?s.n:'?'}</text></g>`}).join('')}
  <g class="rh-flitz">${tierbild('fuchs').replace('<svg ','<svg x="-17" y="-34" width="34" height="34" ')}</g></svg>`}}
function rhSpring(box,B,von,bis){const f=box.querySelector('.rh-flitz'),bo=[...box.querySelectorAll('.rh-bogen')],setz=(x,y)=>f.setAttribute('transform',`translate(${x} ${y})`);
  if(calm.matches||von>=bis){const b=B[bis-1];return b?setz(b.y,75):setz(B[0].x,75)}
  bo.forEach((e,i)=>e.style.opacity=i<von?1:0);setz(B[von].x,75);let t0=null;const D=950,P=450;requestAnimationFrame(function geh(t){if(!f.isConnected)return;t0??=t;const s=t-t0-P,i=Math.min(bis-1,von+Math.max(0,Math.floor(s/(D+P)))),u=Math.min(1,Math.max(0,(s-(i-von)*(D+P))/D)),b=B[i],q=u*u*(3-2*u);
    bo.forEach((e,k)=>{if(k<i||k==i&&u>0)e.style.opacity=k<i?1:Math.min(1,u*2)});setz(b.x+(b.y-b.x)*q,75-4*b.h*q*(1-q));if(i<bis-1||u<1)requestAnimationFrame(geh)})}

const rhAn=()=>store.rechenhilfe!==false;
const rhHtml=()=>rhAn()?`<div id="rhbild" hidden></div><button class="hell rh-knopf" data-rhilfe>${tierbild('fuchs')}<span>Hilf mir!</span></button>`:'';
const rhWort=t=>t.replace(/−/g,' minus ').replace(/\+/g,' plus ').replace(/ +/g,' ');
const rhSag=t=>{$('#rtipp').textContent=t;if(store.auto)speak([rhWort(t)])};
function rhAufgabe(){const r=pk().re[RE.i],W=RE.zw&&rhWeg(r);RE.ein='';reden.re=[`Wie viel ist ${rhWort(W?W.frage:zeichen(r))}?`];$('.aufgabe').classList.toggle('rh-zwischen',!!W);$('.aufgabe>span').textContent=(W?W.frage:zeichen(r))+' =';const o=$('#ein');o.className='';o.textContent='?'}
// Ein Tipp auf den Knopf: eine Stufe mehr Hilfe
function rhMehr(){if(!RE||!$('#rhbild'))return;const r=pk().re[RE.i],W=rhWeg(r),box=$('#rhbild'),k=$('.rh-knopf span');Ton.stop();Ton.play('tip');
  if(RE.zw){RE.zw=false;RE.h=2;rhAufgabe();k.textContent='Schritt für Schritt';return rhSag('Rechne jetzt die ganze Aufgabe. Du hast einen Versuch.')}
  RE.h=(RE.h||0)+1;box.hidden=false;$('.rechnen').classList.add('rh-offen');
  if(RE.h==1){box.innerHTML=rhBild(r);k.textContent='Mehr Hilfe';return rhSag(rhBildText(r))}
  if(RE.h==2){const s=rhStrahl(W);box.innerHTML=s.html;rhSpring(box,s.boegen,0,s.boegen.length);k.textContent='Schritt für Schritt';return rhSag(`Flitz startet bei ${W.start}. Er springt ${W.sprung.map(rhZahl).join(', dann ')}. Wo landet er?`)}
  const s=rhStrahl(W);box.innerHTML=s.html;rhSpring(box,s.boegen,0,W.was?0:1);RE.zw=true;rhAufgabe();k.textContent='Zurück zur Aufgabe';rhSag(W.was?`${W.was} ${W.frage}. Hier darfst du üben!`:'Wo landet Flitz zuerst? Hier darfst du üben!')}
// Antwort auf den Zwischenschritt: kostet nie eine Karte
function rhPruef(){const W=rhWeg(pk().re[RE.i]),o=$('#ein');if(+RE.ein!=W.soll){RE.ein='';RE.fehl=(RE.fehl||0)+1;o.textContent='?';o.className='';void o.offsetWidth;o.className='rh-nein';return rhSag(RE.fehl<2?'Noch nicht. Probier es noch einmal!':W.was?'Noch nicht. Nimm deine Finger zum Zählen!':'Noch nicht. Zähle auf dem Zahlenstrahl mit!')}
  Ton.play('karte');RE.zw=false;RE.h=3;rhAufgabe();if(!W.was){const box=$('#rhbild'),s=rhStrahl(W,true);box.innerHTML=s.html;rhSpring(box,s.boegen,1,2)}$('.rh-knopf').hidden=true;rhSag(W.danach);$('#ein').focus({preventScroll:true})}
