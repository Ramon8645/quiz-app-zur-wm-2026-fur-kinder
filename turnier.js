// WM-Turnier im Elfmeterschießen: Achtelfinale bis Finale. store.wmt={l:Stufe, r:Runde 0-3, t:[16 Teams]}, das eigene Team steht auf Platz 0.
// Die anderen Spiele gewinnt immer das stärkere Team. Darum muss nur die Reihenfolge der Teams gespeichert werden.
const etKraft=c=>{const w=PLAYERS.filter(p=>p.t.c==c).map(p=>p.wert).sort((a,b)=>b-a).slice(0,11);return w.reduce((a,b)=>a+b,0)/w.length},etRunde=r=>RN[r+2];
function etNeu(t,l){const s=mix(TEAMS.filter(x=>x.c!=t)).slice(0,15).map(x=>x.c).sort((a,b)=>etKraft(b)-etKraft(a)),[g4,g3,g2,g1]=[s[0],s[1+rnd(2)],s[4+rnd(2)],s[9+rnd(5)]],rest=s.filter(c=>![g1,g2,g3,g4].includes(c));
  return{l,r:0,t:[t,g1,...mix([g2,rest.at(-1)]),...mix([g3,...rest.slice(-4,-1)]),...mix([g4,...rest.slice(0,7)])]}}
const etSieger=(T,ab,n)=>ab==0?T.t[0]:T.t.slice(ab,ab+n).reduce((a,b)=>etKraft(b)>etKraft(a)?b:a),etGegner=T=>by[etSieger(T,2**T.r,2**T.r)];
function etBaum(T){const feld=(r,ab)=>{const n=2**r;if(r>T.r)return'<i class="et-f"></i>';const c=etSieger(T,ab,n),raus=r<T.r&&etSieger(T,ab-ab%(2*n),2*n)!=c;return`<i class="et-f ${ab?'':'du'} ${raus?'aus':''} ${r==T.r&&ab==n?'geg':''}">${flag(by[c])}</i>`},
  spalte=(r,s)=>{const n=8>>r,F=Array.from({length:n},(_,i)=>feld(r,s*8+i*2**r));return`<div class="et-s ${s?'re':''}">${n==1?F[0]:Array.from({length:n/2},(_,i)=>`<div class="et-paar">${F[2*i]}${F[2*i+1]}</div>`).join('')}</div>`};
  return`<div class="et-baum" role="img" aria-label="Turnierbaum: ${esc(by[T.t[0]].n)} steht im ${etRunde(T.r)}">${[0,1,2,3].map(r=>spalte(r,0)).join('')}<div class="et-pokal">${pokal}</div>${[3,2,1,0].map(r=>spalte(r,1)).join('')}</div>`}
function etSeite(wahl,stufen){const T=store.wmt;
  if(!T)return`<h2>Führ dein Team zum Pokal!</h2><div class="et-team">${wahl('t','Dein Team')}</div>${stufen}<p class="mitte"><button class="gross-knopf" data-elf="neu">Turnier starten!</button></p>`;
  const a=by[T.t[0]],g=etGegner(T);return`<h2 class="et-titel">${etRunde(T.r)}</h2><div class="et-next">${flag(a)}<div><b>${esc(a.n)}</b><i>gegen</i><b>${esc(g.n)}</b></div>${flag(g)}</div>
  <p class="mitte"><button class="gross-knopf" data-elf="los">${etRunde(T.r)} spielen</button></p>${etBaum(T)}<p class="mitte"><small>Stufe ${STUFEN[T.l].n}. Dein Turnier bleibt gespeichert.</small></p>`}
