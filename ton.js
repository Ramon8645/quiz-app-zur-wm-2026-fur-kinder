// Vorlesen und Geräusche
const Ton=(()=>{
  let ctx,tts=null,run=0;const syn=window.speechSynthesis;let keep=[];
  // In Claude gibt es eine eigene Stimme. Sie springt ein, wenn das Gerät keine deutsche Stimme hat.
  try{window.claude?.use?.('tts').then(t=>tts=t).catch(()=>{})}catch{}
  const voices=()=>{try{return syn?.getVoices()||[]}catch{return[]}};voices();
  const voice=l=>{const v=voices().filter(v=>v.lang.replace('_','-').toLowerCase().startsWith(l.slice(0,2).toLowerCase()));
    return v.find(x=>/google|natural|premium|enhanced|anna|petra/i.test(x.name))||v[0]};
  function stop(){run++;try{syn?.cancel()}catch{}try{tts?.stop()}catch{}document.body.classList.remove('spricht')}
  const one=(p,rate)=>new Promise(res=>{
    const v=voice(p.l||'de-DE')||(p.l&&voice('de-DE')),u=new SpeechSynthesisUtterance(p.t);
    u.lang=v?.lang||p.l||'de-DE';if(v)u.voice=v;u.rate=rate;u.pitch=1.1;keep=[u];
    const t=setTimeout(res,2500+p.t.length*160);u.onend=u.onerror=()=>{clearTimeout(t);res()};syn.speak(u)});
  // parts: Texte oder {t:Text, l:Sprache}. on(i) meldet, welcher Teil gerade dran ist.
  async function say(parts,on){
    stop();const me=run;parts=[].concat(parts).map(p=>typeof p=='string'?{t:p}:p);
    const rate=store.slow?.8:.95,ownVoice=syn&&(voice('de')||!tts);
    if(!syn&&!tts){on?.(-1);return}
    document.body.classList.add('spricht');
    for(let i=0;i<parts.length&&me==run;i++){on?.(i);
      if(ownVoice)await one(parts[i],rate);else try{await tts.speak(parts[i].t,{language:parts[i].l||'de',rate})}catch{break}}
    if(me==run){document.body.classList.remove('spricht');on?.(-1)}}
  function ac(){try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();if(ctx.state=='suspended')ctx.resume()}catch{}return ctx}
  function tone(f,t,d,type='triangle',v=.18,f2){const c=ctx,o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);
    g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.015);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d+.05)}
  function noise(t,d,v,f){const c=ctx,b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
    const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain(),n=c.currentTime+t;s.buffer=b;q.type='bandpass';q.frequency.value=f;q.Q.value=.7;g.gain.setValueAtTime(.001,n);g.gain.linearRampToValueAtTime(v,n+d*.25);g.gain.linearRampToValueAtTime(.001,n+d);s.connect(q).connect(g).connect(c.destination);s.start(n)}
  const fx={kick(){tone(170,0,.16,'sine',.5,55)},tor(){noise(.25,1.700,.35,1000);[523,659,784,1047].forEach((f,i)=>tone(f,.3+i*.1,.3))},halt(){tone(330,.3,.2);tone(262,.48,.32)},
    holz(){tone(620,0,.35,'triangle',.3,540);tone(1240,0,.2,'sine',.14);noise(.05,.7,.16,500)},dumpf(){tone(150,0,.14,'sine',.45,70);noise(0,.1,.3,900)},
    herz(){tone(64,0,.13,'sine',.7,44);tone(58,.2,.14,'sine',.5,40)},raunen(){noise(0,1.7,.22,480)},pfiff(){tone(2300,0,.12,'square',.05);tone(2350,.16,.4,'square',.05)},karte(){tone(700,0,.1);tone(1050,.08,.2)},riss(){noise(0,.5,.5,3200);noise(.12,.35,.35,5200)},blatt(){noise(0,.32,.22,2400)},tip(){tone(520,0,.07,'sine',.12)}};
  return{say,stop,play(n){if(store.mute||!ac())return;try{fx[n]()}catch{}},any:()=>!!(syn||tts)}})();
