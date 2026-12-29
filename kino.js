// Torschuss-Film nach jeder Antwort: richtig = Tor, falsch = kein Tor. Ein Tipp überspringt ihn, in den Einstellungen lässt er sich ausschalten.
// Szene: 400 x 300 Einheiten, Tor von x 20 bis 380 und y 48 bis 198. Ein Punkt ist [x, y, Größe].
// Varianten: n Name, r Ruf, lauf Anlauf (normal, trick, fall, kopf), s Start, c Bogen, z Ziel, f Flugzeit in ms, k Torwart [x, y, Drehung, Verzögerung, Dauer], w Mauer,
// nach: netz | fang | [x, y, Größe] wohin der Ball danach fliegt, an: was er vorher trifft (hand, holz, mauer, linie), extra: feuer, flatter, dreh, tanz, hoch
const KINO={
tor:[
{n:'Flachschuss',r:'Tooor!',c:[110,235],z:[56,182],f:430,k:[128,160,-55,140,420]},
{n:'Schlenzer um die Mauer',r:'Traumtor!',c:[455,175],z:[332,80],f:850,k:[286,122,35,420,420],w:[95,140,185]},
{n:'Lupfer',r:'Wie frech!',c:[205,-95],z:[215,120],f:1050,k:[86,176,-78,60,420]},
{n:'Kracher',r:'Wummms!',c:[250,165],z:[304,68],f:330,k:[196,150,720,120,900],extra:'feuer'},
{n:'Flatterball',r:'Tooor!',c:[170,120],z:[84,92],f:1000,k:[285,150,30,700,350],extra:'flatter'},
{n:'An den Innenpfosten',r:'Und drin!',c:[330,190],z:[371,128],f:460,k:[300,150,50,160,380],an:'holz',ab:[270,176]},
{n:'Tunnel',r:'Durch die Beine!',c:[200,225],z:[200,184],f:520,k:[200,100,0,60,300],extra:'hoch'},
{n:'Fallrückzieher',r:'Weltklasse!',lauf:'fall',s:[208,172,1.1],c:[120,80],z:[66,78],f:520,k:[120,120,-40,330,380]},
{n:'Kopfball',r:'Tooor!',lauf:'kopf',s:[196,176,1.05],c:[290,110],z:[336,172],f:520,k:[262,150,45,300,380]},
{n:'Unterkante Latte',r:'Und drin!',c:[230,140],z:[252,54],f:420,k:[232,112,12,120,320],an:'holz',ab:[248,186]},
{n:'Verzögerter Anlauf',r:'Ausgetrickst!',lauf:'trick',c:[270,235],z:[322,184],f:720,k:[88,170,-72,-260,460]},
{n:'Schuss in den Winkel',r:'Ins Kreuzeck!',c:[110,110],z:[48,66],f:560,k:[112,110,-42,180,420]}],
kein:[
{n:'Flugparade',r:'Gehalten!',c:[110,130],z:[78,84],f:560,k:[104,96,-48,120,400],an:'hand',nach:[-70,40,.7]},
{n:'Sicher gefangen',r:'Gefangen!',c:[250,150],z:[240,136],f:620,k:[240,136,8,140,380],nach:'fang'},
{n:'Faustabwehr',r:'Weggeboxt!',c:[200,120],z:[205,78],f:540,k:[202,112,0,150,330],an:'hand',nach:[250,-90,.45],extra:'hoch'},
{n:'Fußabwehr',r:'Abgewehrt!',c:[270,235],z:[318,178],f:480,k:[286,166,62,100,340],an:'hand',nach:[230,262,.95]},
{n:'Pfostenschuss',r:'Pfosten!',c:[90,180],z:[22,120],f:460,k:[120,150,-40,150,380],an:'holz',nach:[-90,232,.85]},
{n:'Lattenschuss',r:'Latte!',c:[250,140],z:[262,47],f:440,k:[244,112,14,130,320],an:'holz',nach:[330,-80,.5]},
{n:'Zu hoch gezielt',r:'Drüber!',c:[215,120],z:[240,-60,.32],f:760,k:[205,128,0,250,350],nach:'weg',extra:'schau'},
{n:'Knapp daneben',r:'Vorbei!',c:[330,190],z:[452,150,.42],f:680,k:[300,150,40,160,420],nach:'weg'},
{n:'Die Mauer steht',r:'Abgeblockt!',c:[195,215],z:[190,178,.78],f:300,k:[215,150,0,0,200],w:[140,188,236],an:'mauer',nach:[300,292,1.15]},
{n:'Fallrückzieher',r:'Gehalten!',lauf:'fall',s:[208,172,1.1],c:[250,90],z:[290,112],f:560,k:[282,116,32,140,380],nach:'fang'},
{n:'Auf der Linie geklärt',r:'Gerettet!',c:[130,235],z:[84,170],f:560,k:[290,160,62,60,420],an:'linie',nach:[-60,70,.8]},
{n:'Kopfball',r:'Gehalten!',lauf:'kopf',s:[196,176,1.05],c:[130,110],z:[74,150],f:560,k:[100,150,-62,130,380],an:'hand',nach:[-80,190,.8]}]};

const flitzHinten=`<g id="kf"><g id="kf-r"><g id="kf-t"><path d="M4-44c26 10 50-6 47-44-13 3-20 14-29 18S8-60 4-44z" fill="#f0701a"/><path d="M51-88c-13 3-20 14-26 17 6 6 15 9 22 7 3-7 5-15 4-24z" fill="#fff"/></g>
<g id="kf-b0"><path d="M0-2V20" stroke="#f0701a" stroke-width="12"/><path d="M0 17V32" stroke="#fff" stroke-width="12"/><path d="M-6 22H6" stroke="#e8283c" stroke-width="3"/><path d="M-9 41V33q9-6 18 0v8z" fill="#13204f"/></g><g id="kf-b1"><path d="M0-2V20" stroke="#f0701a" stroke-width="12"/><path d="M0 17V32" stroke="#fff" stroke-width="12"/><path d="M-6 22H6" stroke="#e8283c" stroke-width="3"/><path d="M-9 41V33q9-6 18 0v8z" fill="#13204f"/></g>
<path d="M-20-56H20L23-30H3L0-37-3-30H-23z" fill="#1b49b0"/><g id="kf-a0"><path d="M0 0 0 26" stroke="#f0701a" stroke-width="9" stroke-linecap="round"/><path d="M0 0V11" stroke="#e8a800" stroke-width="12" stroke-linecap="round"/></g><g id="kf-a1"><path d="M0 0 0 26" stroke="#f0701a" stroke-width="9" stroke-linecap="round"/><path d="M0 0V11" stroke="#e8a800" stroke-width="12" stroke-linecap="round"/></g>
<path d="M-21-86q21-9 42 0l2 34h-46z" fill="#ffd21f"/><text x="0" y="-59" text-anchor="middle" style="font:800 20px Baloo,sans-serif" fill="#13204f">26</text>
<g id="kf-k"><path d="M-25-110-28-146-4-128zM25-110 28-146 4-128z" fill="#f0701a"/><path d="M-26-130-28-146-16-137zM26-130 28-146 16-137z" fill="#13204f"/><path d="M-32-100q3-31 32-31t32 31q-5 9-12 11-20 7-40 0-7-2-12-11z" fill="#f0701a"/><path d="M-32-100q3 8 12 11l-1-9zM32-100q-3 8-12 11l1-9z" fill="#fff"/></g></g></g>`;
const mauerTier=(t,i)=>`<g id="km${i}"><path d="M-9-2V-16M9-2V-16" stroke="#13204f" stroke-width="8" stroke-linecap="round"/><path d="M-17-46q17-7 34 0l2 32h-38z" fill="#e8283c"/><path d="M-19-40-7-24M19-40 7-24" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${tierbild(t).replace('<svg ','<svg x="-22" y="-84" width="44" height="44" ')}</g>`;
const kinoSzene=v=>`<svg viewBox="0 0 400 300" aria-hidden="true"><defs><linearGradient id="kih" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1b49d6"/><stop offset="1" stop-color="#38a5f2"/></linearGradient><pattern id="kin" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 0 14 14M14 0 0 14" stroke="#fff" opacity=".6"/></pattern><radialGradient id="kig"><stop stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<g id="kwelt"><path fill="url(#kih)" d="M-900-900h2200V200H-900z"/>${crowd(-900,1300,2,11)}<path d="M-900 186h2200v900H-900z" fill="#19a457"/><path d="M-900 206h2200v22H-900zM-900 252h2200v28H-900zM-900 312h2200v36H-900zM-900 390h2200v46H-900z" fill="#128c48"/><path d="M-20 200H420L500 268H-100z" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
<path d="M20 50h360v148H20z" fill="#0b1b4d" opacity=".62"/><path d="M20 50h360v148H20z" fill="url(#kin)"/><g id="kbeule" opacity="0"><circle r="46" fill="url(#kig)"/><path d="M-34-20Q0 12 34-20M-38 2Q0 34 38 2M-22-36Q-2 0-20 36M22-36Q2 0 20 36M0-40V40" fill="none" stroke="#fff" stroke-width="2"/></g><g id="ktiefe"></g>
<path d="M16 202V46h368v156" fill="none" stroke="#c6d4ee" stroke-width="12"/><path id="kholz" d="M14 202V44h370v158" fill="none" stroke="#fff" stroke-width="8"/>
${v.an=='linie'?mauerTier('frosch',9):''}<g id="kkeeper">${krake}<g id="koh" opacity="0"><path d="M-14 8h28v14h-28z" fill="#ec4aa3"/><ellipse cy="17" rx="6" ry="7" fill="#13204f"/></g></g>${(v.w||[]).map((x,i)=>mauerTier(['panda','baer','frosch'][i],i)).join('')}
<ellipse cx="200" cy="284" rx="13" ry="4" fill="#fff"/><ellipse id="kschatten" rx="17" ry="5" fill="#0b1537" opacity=".3"/><g id="kspur">${'<circle r="17"/>'.repeat(6)}</g><g id="kball">${ball(0,0,19)}</g><g id="kzack" opacity="0"><path d="M0-34 7-12 28-22 14-3 34 8 11 9 14 32 0 14-14 32-11 9-34 8-14-3-28-22-7-12z" fill="#ffd21f" stroke="#fff" stroke-width="3"/></g>
${flitzHinten}<g id="kjubel" opacity="0">${fuchs.replace('<svg class','<svg x="-52" y="-128" width="104" height="128" class')}</g></g></svg>`;

const kKl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),kL=(a,b,u)=>a+(b-a)*u,kAus=u=>1-(1-u)**3,kWeich=u=>u*u*(3-2*u);
// Baut die Bühne für eine Variante. male(t) zeichnet den Zustand nach t Millisekunden, unabhängig vom Bild davor.
function kinoBuehne(v,gut,wurzel){wurzel.innerHTML=kinoSzene(v);const g=i=>wurzel.querySelector('#'+i),set=(e,t)=>e.setAttribute('transform',t),el=Object.fromEntries(['kwelt','kbeule','ktiefe','kkeeper','koh','kschatten','kball','kzack','kf','kjubel','kholz'].map(i=>[i,g(i)])),spur=[...g('kspur').children],dreh=el.kball.querySelector('.b'),teil=Object.fromEntries(['r','t','b0','b1','a0','a1','k'].map(i=>[i,g('kf-'+i)]));
  const L=v.lauf||'normal',A=L=='trick'?1250:L=='normal'?800:900,T=A+v.f,ab=v.ab?260:0,ende=T+ab+(gut?1500:1350),S=v.s||[200,268,1],Z=[v.z[0],v.z[1],v.z[2]||.58],C=v.c,netz=gut,holz=v.an=='holz',seite=Math.sign(v.z[0]-200)||1;
  const flug=u=>{const q=1-u;let x=q*q*S[0]+2*q*u*C[0]+u*u*Z[0],y=q*q*S[1]+2*q*u*C[1]+u*u*Z[1];if(v.extra=='flatter')x+=Math.sin(u*Math.PI*4)*42*(1-u*.7);return[x,y,kL(S[2],Z[2],kAus(u)*.6+u*.4)]};
  const vorher=t=>{const u=kKl(t/A);if(L=='fall')return u<.35?[208,268-kKl(u/.35)*8,1]:[208,260-Math.sin((u-.35)/.65*Math.PI*.62)*96+(u-.35)/.65*0,1+.1*u].map((x,i)=>i==1?kL(x,S[1],kKl((u-.75)/.25)):x);if(L=='kopf'){const w=kKl((u-.15)/.85);return[kL(-160,S[0],w),kL(210,S[1],w)-Math.sin(w*Math.PI)*70,1.05]}return S};
  const danach=t=>{let w=t-T;if(v.ab){if(w<ab){const u=w/ab;return[kL(Z[0],v.ab[0],u),kL(Z[1],v.ab[1],u),kL(Z[2],.52,u)]}w-=ab}
    const Q=v.ab?[v.ab[0],v.ab[1],.52]:Z;if(netz){const u=kKl(w/130),f=kKl((w-130)/420),h=188;const y0=Q[1]-3,y=kL(y0,h,f*f),b=w>550?Math.abs(Math.sin(kKl((w-550)/500)*Math.PI*2))*9*(1-kKl((w-550)/500)):0;return[Q[0]-seite*f*14,Math.min(h,y)-b,kL(Q[2],.5,u)]}
    if(v.nach=='fang'){const k=keeper(t);return[k[0]-2,k[1]+26,.62]}if(v.nach=='weg')return[Q[0]+(Q[0]-C[0])*.0012*w,Q[1]+(Q[1]-C[1])*.0009*w,Math.max(.12,Q[2]-w*.0002)];
    const N=v.nach,u=kKl(w/720),bogen=N[1]>150?-46*Math.sin(u*Math.PI):0;return[kL(Q[0],N[0],kAus(u)*.5+u*.5),kL(Q[1],N[1],N[1]>150?u*u*.6+u*.4:u)+bogen,kL(Q[2],N[2],u)]};
  const ballOrt=t=>t<A?vorher(t):t<T?flug((t-A)/v.f):danach(t);
  function keeper(t){const[x,y,r,d,dur]=v.k,t0=A+d,u=kAus(kKl((t-t0)/dur)),vor=1-kKl((t-t0)/80);let X=200+Math.sin(t/170)*13*vor,Y=150-Math.abs(Math.sin(t/170))*5*vor,rr=Math.sin(t/170)*5*vor,sx=1,sy=1;
    if(v.extra=='flatter'&&t>A&&t<t0){X=200+Math.sin((t-A)/90)*46;rr=Math.sin((t-A)/90)*14}
    if(u>0){X=kL(200,x,u);Y=kL(150,y,u)-(v.extra=='hoch'?0:Math.sin(u*Math.PI)*16);rr=r*u}
    const w=t-T-ab;if(v.extra=='hoch'&&t>t0+dur)Y=kL(y,152,kKl((t-t0-dur-120)/260)**2);
    if(w>0){if(gut){const f=kKl(w/380);if(Math.abs(r)<200)Y=kL(Y,176,f*f);if(Math.abs(r)==720)rr=720+Math.sin(w/80)*10*(1-kKl(w/900));sy=1-.14*f;sx=1+.08*f}
      else if(v.nach=='fang'){const f=kKl(w/350);X=kL(X,x,f);Y=kL(Y,150,f)-Math.abs(Math.sin(w/150))*12*kKl((w-350)/100);rr=rr*(1-f)}
      else{const f=kWeich(kKl((w-250)/350));rr*=1-f;Y=kL(Y,150,f)-Math.abs(Math.sin(w/140))*20*kKl((w-600)/80)}}
    return[X,Y,rr,sx,sy]}
  const stoss=(t,t0,d)=>t<t0||t>t0+d?0:Math.sin((t-t0)/d*Math.PI);
  function male(t){t=Math.min(t,ende);const[bx,by,bs]=ballOrt(t),drin=netz&&t>=T+ab;
    // Ball, Schatten, Spur
    const eltern=drin?el.ktiefe:el.kwelt;if(el.kball.parentNode!=eltern)drin?eltern.append(el.kball):eltern.insertBefore(el.kball,el.kzack);
    set(el.kball,`translate(${bx} ${by}) scale(${bs})`);const rollt=t<A&&L!='kopf'&&L!='fall'?0:v.nach=='fang'&&t>T?0:(t-A)*(v.f<400?1.5:.9)*seite;dreh.style.transform=`rotate(${rollt}deg)`;
    const tief=kKl((1-bs)/.42),boden=kL(284,199,tief),h=kKl((boden-by)/150);set(el.kschatten,`translate(${bx} ${boden}) scale(${bs*(1-h*.4)})`);el.kschatten.setAttribute('opacity',v.nach=='weg'&&t>T?0:.32*(1-h*.7));
    spur.forEach((c,i)=>{const s=t-(i+1)*(v.f<400?16:34);if(t<=A||s<A||t>T+140||drin){c.setAttribute('opacity',0);return}const[x,y,z]=ballOrt(s);set(c,`translate(${x} ${y}) scale(${z*(1-i*.12)})`);c.setAttribute('fill',v.extra=='feuer'?['#fff3b0','#ffd21f','#ff9d2e','#ff6a1f','#e8283c','#a3142b'][i]:'#fff');c.setAttribute('opacity',(v.extra=='feuer'?.85:.36)*(1-i/6.5))});
    // Torwart
    const[X,Y,r,sx,sy]=keeper(t);set(el.kkeeper,`translate(${X} ${Y}) rotate(${r}) scale(${.95*sx} ${.95*sy})`);el.koh.setAttribute('opacity',gut&&t>A+v.f*.55||!gut&&v.an=='holz'&&t>T-60&&t<T+500?1:0);
    // Mauer und Retter auf der Linie
    (v.w||[]).forEach((x,i)=>{const j=Math.sin(kKl((t-A-40-i*35)/520)*Math.PI);set(g('km'+i),`translate(${x} ${236-j*(gut?22:30)}) scale(1 ${1-stoss(t,A-180,200)*.12})`)});
    if(v.an=='linie'){const u=kAus(kKl((t-A-40)/(v.f-60))),w=kKl((t-T-300)/300);set(g('km9'),`translate(${kL(-70,78,u)} ${206-Math.sin(u*Math.PI)*34-Math.abs(Math.sin((t-T)/140))*16*w}) rotate(${stoss(t,T-60,420)*-26}) scale(1.05)`)}
    // Treffer: Netz, Pfosten, Stern
    const nz=t-T-ab,nb=netz&&nz>0?Math.exp(-nz/420)*(1+.25*Math.sin(nz/45)):0,q=v.ab||v.z;set(el.kbeule,`translate(${q[0]} ${q[1]}) scale(${.5+nb*.8})`);el.kbeule.setAttribute('opacity',kKl(nb*1.2));
    const zt=t-T,za=(v.an||v.nach=='fang')&&zt>=0&&zt<340?1-zt/340:0;set(el.kzack,`translate(${v.z[0]} ${v.z[1]}) scale(${.5+(1-za)*.9}) rotate(${zt*.12})`);el.kzack.setAttribute('opacity',za);
    set(el.kholz,holz&&zt>0?`translate(${Math.sin(zt/16)*5*Math.exp(-zt/160)} ${Math.cos(zt/19)*3*Math.exp(-zt/160)})`:'');
    flitz(t);
    // Kamera
    const nah=kWeich(kKl((t-A)/(v.f+200))),zoom=1+.05*kKl(t/A)+.13*nah,wackel=v.extra=='feuer'&&t>T?Math.exp(-(t-T)/200)*7:holz&&t>T?Math.exp(-(t-T)/160)*3:0,cx=kL(200,200+(v.z[0]-200)*.12,nah),cy=kL(160,138,nah);
    set(el.kwelt,`translate(${200+Math.sin(t/17)*wackel} ${150+Math.cos(t/13)*wackel}) scale(${zoom}) translate(${-cx} ${-cy-(1-zoom)*0})`)}
  function flitz(t){const u=kKl(t/A),lauf=t<A,rt=t-T-ab,jub=gut&&rt>180;let x,y,s=.84,hop=0,rot=0,b0=0,b1=0,a0=12,a1=-12,kopf=0;
    if(L=='fall'){x=185;y=296;const v0=kKl((u-.45)/.55),n=kKl((t-A)/420);hop=Math.sin(kKl((t-A*.45)/(A*.55+420))*Math.PI)*62;rot=-(v0*v0*170+n*190);b1=-70*stoss(t,A-170,330);b0=30*stoss(t,A-300,500);a0=70*v0*(1-n)+12;a1=-a0}
    else if(L=='kopf'){x=kL(140,186,kWeich(kKl(u/.7)));y=296;hop=stoss(t,A-330,660)*42;kopf=-24*stoss(t,A-200,190)+26*stoss(t,A-20,220);if(u<.6){b0=Math.sin(t/62)*38;b1=-b0}else{b0=22*stoss(t,A-330,660);b1=-b0}a0=60*stoss(t,A-330,660)+12;a1=-a0}
    else{let w=u;if(L=='trick')w=u<.45?u/.45*.62:u<.72?.62+Math.sin((u-.45)/.27*Math.PI*3)*.015:kL(.62,1,(u-.72)/.28);x=kL(92,184,w);y=kL(338,294,w);const steht=L=='trick'&&u>.45&&u<.72,g0=Math.sin(t/(steht?38:62))*(steht?16:40);b0=g0;b1=-g0;a0=-g0*.9+8;a1=g0*.9-8;hop=Math.abs(Math.sin(t/62))*5;
      if(t>A-170){const h=kKl((t-A+170)/130),k=kKl((t-A+40)/130),z=kKl((t-A-130)/260);b0=0;b1=kL(kL(kL(b1,48,h),-72,k),0,z);a0=kL(12,62,h)*(1-z)+12*z;a1=-a0;hop=0;rot=(-7*h+12*k)*(1-z)}}
    if(!lauf){const w=kWeich(kKl((t-A-120)/420));x=kL(x,v.an=='linie'?190:v.k[0]<170?304:96,w);y=kL(y,v.an=='linie'?322:306,w)}
    if(!gut&&rt>250){const w=kKl((rt-250)/300);a0=kL(a0,152,w);a1=-a0;kopf=Math.sin(rt/170)*7*w;s=.84}
    set(el.kf,`translate(${x} ${y-hop}) scale(${s})`);set(teil.r,`rotate(${rot} 0 -58)`);set(teil.t,`rotate(${Math.sin(t/110)*12+(!gut&&rt>250?34:0)} 4 -44)`);set(teil.b0,`translate(-11 -40) rotate(${b0})`);set(teil.b1,`translate(11 -40) rotate(${b1})`);set(teil.a0,`translate(-20 -79) rotate(${a0})`);set(teil.a1,`translate(20 -79) rotate(${a1})`);set(teil.k,`rotate(${kopf} 0 -90)`);
    el.kf.setAttribute('opacity',jub?0:1);el.kjubel.setAttribute('opacity',jub?1:0);if(jub){const j=Math.abs(Math.sin((rt-180)/190));set(el.kjubel,`translate(${x} ${y-j*38}) rotate(${Math.sin((rt-180)/190)*8}) scale(${1+.06*(1-j)} ${1-.07*(1-j)})`)}}
  const ton=[[A,'kick'],...(holz?[[T,'holz']]:v.an||v.nach=='fang'?[[T,'dumpf']]:[]),[gut?T+ab-200:T+60,gut?'tor':'halt']];
  return{male,ende,treffer:T+ab,ton}}

let KI=null;const kinoStapel={tor:[],kein:[]};
const kinoAn=()=>store.kino!==false&&!calm.matches;
function kinoStop(){if(!KI)return;const k=KI;KI=null;cancelAnimationFrame(k.raf);k.box.remove();k.fertig(false)}
// Spielt einen Film. Das Versprechen liefert true, wenn er zu Ende ist oder übersprungen wurde, false beim Verlassen der Seite.
const kino=(gut,ruf)=>new Promise(fertig=>{kinoStop();const art=gut?'tor':'kein',st=kinoStapel[art];if(!st.length){st.push(...mix([...KINO[art]]));if(st.length>1&&st.at(-1)==kinoStapel['alt'+art])st.unshift(st.pop())}const v=kinoStapel['alt'+art]=st.pop(),box=document.createElement('section');
  box.className='kino';box.setAttribute('aria-label','Torschuss');box.innerHTML=`<div class="kbild"></div><p class="kname"></p><p class="kruf" role="status"></p><button class="hell kskip" aria-label="Film überspringen">Überspringen ${ic('next')}</button>`;document.body.append(box);
  const b=kinoBuehne(v,gut,box.firstChild),k=KI={box,fertig,raf:0},zu=()=>{if(KI!==k)return;KI=null;cancelAnimationFrame(k.raf);box.classList.add('raus');setTimeout(()=>box.remove(),220);fertig(true)};let t=0,alt=null,ton=b.ton.slice(),da=false;
  box.onclick=e=>{e.stopPropagation();zu()};box.querySelector('.kskip').focus({preventScroll:true});b.male(0);
  k.raf=requestAnimationFrame(function f(n){if(KI!==k)return;if(alt!=null)t+=Math.min(100,n-alt);alt=n;b.male(t);ton=ton.filter(x=>x[0]>t||(Ton.play(x[1]),false));
    if(!da&&t>b.treffer+60){da=true;box.classList.add(gut?'gut':'schade');box.querySelector('.kruf').textContent=ruf||v.r;box.querySelector('.kname').textContent=v.n;if(gut)konfetti(110,box.querySelector('#kjubel'))}
    if(t>=b.ende)return zu();k.raf=requestAnimationFrame(f)})});
