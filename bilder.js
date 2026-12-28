// Alle Zeichnungen als SVG
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const flag=(t,cls='')=>`<img class="flag ${cls}" src="flags/${t.iso}.webp" alt="Flagge ${esc(t.n)}" width="400" height="300" draggable="false">`;

const I={ // Symbole
home:'<path d="M12 3 2.5 11.2h2.7V20h5v-5.5h3.6V20h5v-8.8h2.7z"/>',
quiz:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1.3 15.6h-2.6V15h2.6zm1.9-7.1c-.4.7-1.2 1.1-1.6 1.6-.3.4-.3.8-.3 1.4h-2.5c0-1.300.1-2 .7-2.700.5-.6 1.500-1.100 1.500-2 0-.6-.4-1-1-1-.8 0-1.200.6-1.200 1.400H8.200C8.200 7 9.700 5.600 12 5.600c2.200 0 3.700 1.200 3.700 3 0 .7-.2 1.300-.5 1.900z"/>',
team:'<path d="M5 2h2v20H5zM8 3.500c4-2 7 2 12 0v9.500c-5 2-8-2-12 0z"/>',
wappen:'<path d="M12 1.500 21 4v8c0 5.500-4 9-9 11-5-2-9-5.500-9-11V4zM6 6.300V11h6V4.700zM12 11v8.500c3.500-1.700 6-4.200 6-7.500v-1z"/>',
card:'<path d="M9.500 2.500h9A2.500 2.500 0 0 1 21 5v12a2.500 2.500 0 0 1-2.500 2.500h-9A2.500 2.500 0 0 1 7 17V5a2.500 2.500 0 0 1 2.500-2.500zM5 6.500v11A4 4 0 0 0 9 21.500h6.500A3 3 0 0 1 13 23H7a4 4 0 0 1-4-4V9a3 3 0 0 1 2-2.500z"/>',
video:'<path d="M5 4h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm5 4v8l6.500-4z"/>',
say:'<path d="M3 9v6h4l6 5V4L7 9zm12.500-.5a5 5 0 0 1 0 7l1.500 1.500a7 7 0 0 0 0-10zm3-3a9.200 9.200 0 0 1 0 13l1.500 1.500a11.300 11.300 0 0 0 0-16z"/>',
back:'<path d="M14.500 4 6.500 12l8 8 2.300-2.300L11.100 12l5.700-5.700z"/>',
next:'<path d="m9.500 4 8 8-8 8-2.300-2.300 5.700-5.700-5.700-5.700z"/>',
x:'<path d="m5.500 3.500 6.500 6.500 6.500-6.500 2 2L14 12l6.500 6.500-2 2L12 14l-6.500 6.500-2-2L10 12 3.500 5.500z"/>',
ok:'<path d="m9.500 19.500-7-7L5 10l4.500 4.500L19 5l2.500 2.500z"/>',
star:'<path d="m12 1.800 3.100 6.500 7.100 1-5.200 5 1.300 7.100L12 18l-6.300 3.400L7 14.300l-5.200-5 7.100-1z"/>',
heart:'<path d="M12 21S2.500 15.300 2.500 8.800A5 5 0 0 1 12 6.700a5 5 0 0 1 9.500 2.100C21.500 15.300 12 21 12 21z"/>',
gear:'<path d="M12 2 9.800 4.800 6.300 4.300 5.800 7.800 2.500 9.300 4 12l-1.500 2.700 3.300 1.500.5 3.500 3.500-.5L12 22l2.200-2.800 3.500.5.5-3.500 3.300-1.500L20 12l1.500-2.700-3.300-1.500-.5-3.500-3.500.5zm0 6.500a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7z"/>',
globe:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM5 9c2 0 2 2 4 2s2 3 1 4-1 3-2 3.500A8 8 0 0 1 4.200 10zm7-4.900c1 1 3 .9 3 2.400s-2 1-2 2.500 2 1 3 2 0 3 1 4 2-1 2.500-3A8 8 0 0 0 12 4.100z"/>',
whistle:'<path d="M2 8h11l7-4 2 3-5 3.500A6.500 6.500 0 1 1 5.500 13H2zm9 4a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z"/>',
cup:'<path d="M7 2h10v2h4v3c0 3-2 5-4.500 5.300A5.500 5.500 0 0 1 13 14.900V18h3.500v3.500h-9V18H11v-3.100a5.500 5.500 0 0 1-3.500-2.600C5 12 3 10 3 7V4h4zM5 6v1c0 1.500.8 2.600 2 3V6zm12 0v4c1.200-.4 2-1.500 2-3V6z"/>',
mix:'<path d="M17 3l5 4-5 4V8.500h-2L8.500 18H2v-3h5L13.500 5.500H17zM2 5.500h6.500l1.700 2.600L8.500 10.500 7 8.500H2zM17 13l5 4-5 4v-2.500h-3.500l-1.800-2.600 1.700-2.400 1.600 2h2z"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

const ball=(x,y,r,cls='')=>`<g class="${cls}" transform="translate(${x} ${y})"><g class="b"><circle r="${r}" fill="#fff"/><g transform="scale(${r/50})"><path d="M0-19 18-6 11 15-11 15-18-6z" fill="#13204f"/><path d="M-9-49 0-38 9-49A50 50 0 0 0-9-49zM44-23 34-12 42 3 50 2A50 50 0 0 0 44-23zM-44-23-34-12-42 3-50 2A50 50 0 0 1-44-23zM24 43 21 30 34 22 41 28A50 50 0 0 1 24 43zM-24 43-21 30-34 22-41 28A50 50 0 0 0-24 43z" fill="#13204f"/><path d="M0-19V-38M18-6 34-12M11 15 21 30M-11 15-21 30M-18-6-34-12" stroke="#13204f" stroke-width="3"/><path d="M50 0A50 50 0 0 1-32 38 58 58 0 0 0 38-32 50 50 0 0 1 50 0z" fill="#13204f" opacity=".16"/></g></g></g>`;

// Flitz, der Fuchs
const fuchs=`<svg class="fuchs" viewBox="0 0 220 270" role="img" aria-label="Flitz, der Fuchs">
<ellipse cx="110" cy="260" rx="62" ry="8" fill="#0a2a6b" opacity=".25"/>
<g class="f-body">
<g class="f-tail"><path d="M142 212c40 8 72-18 66-62-3-22-18-30-24-46-6 28-28 34-36 58-6 18-10 34-6 50z" fill="#f0701a"/><path d="M208 150c-3-22-18-30-24-46-3 13-9 21-16 29 6 10 14 6 20 14s10 6 20 3z" fill="#fff"/></g>
<path d="M84 212h20v34H84zM118 212h20v34h-20z" fill="#fff"/><path d="M84 222h20v7H84zM118 222h20v7h-20z" fill="#e8283c"/>
<path d="M106 256H72c-3-10 6-15 14-15h20zM116 256h34c3-10-6-15-14-15h-20z" fill="#13204f"/>
<path d="M76 186h70l2 34h-32l-5-14-5 14H74z" fill="#1b3bb0"/>
<path class="f-arm" d="M80 140c-16 4-34 16-42 34l14 9c8-12 20-18 32-20z" fill="#ffd21f"/><circle class="f-arm" cx="44" cy="180" r="11" fill="#f0701a"/>
<g class="f-wave"><path d="M142 140c18-2 32-14 38-34l15 6c-6 28-24 46-49 52z" fill="#ffd21f"/><circle cx="189" cy="102" r="12" fill="#f0701a"/></g>
<path d="M78 134c20-8 46-8 66 0 6 18 6 38 3 56H75c-3-18-3-38 3-56z" fill="#ffd21f"/><path d="M130 131c5 1 10 2 14 3 6 18 6 38 3 56h-16c5-20 5-42-1-59z" fill="#f2b400"/>
<text x="108" y="178" text-anchor="middle" font-family="Baloo" font-size="36" fill="#1b3bb0">26</text>
<g class="f-head">
<path d="M52 62 44 8c18 4 36 16 44 32zM168 62l8-54c-18 4-36 16-44 32z" fill="#f0701a"/><path d="M58 48 54 22c10 4 18 10 23 18zM162 48l4-26c-10 4-18 10-23 18z" fill="#13204f"/>
<path d="M110 30c44 0 70 26 74 60-16 34-46 52-74 52S52 124 36 90c4-34 30-60 74-60z" fill="#f0701a"/>
<path d="M36 90c18-10 42-6 52 8 6 8 38 8 44 0 10-14 34-18 52-8-16 34-46 52-74 52S52 124 36 90z" fill="#fff"/>
<g class="f-eyes"><ellipse cx="82" cy="80" rx="10" ry="13" fill="#13204f"/><ellipse cx="138" cy="80" rx="10" ry="13" fill="#13204f"/><circle cx="85.500" cy="75" r="4" fill="#fff"/><circle cx="141.500" cy="75" r="4" fill="#fff"/></g>
<path class="f-mouth" d="M94 116c8 5 24 5 32 0-1 15-8 21-16 21s-15-6-16-21z" fill="#a3142b"/><path d="M99 103c4-5 18-5 22 0 1 6-7 12-11 12s-12-6-11-12z" fill="#13204f"/>
<circle cx="62" cy="106" r="8" fill="#ffb3a0"/><circle cx="158" cy="106" r="8" fill="#ffb3a0"/>
</g></g></svg>`;

const krake=`<g class="krake"><g class="k-in"><path d="M-34 22c-16 2-30-4-34-20M34 22c16 2 30-4 34-20M-26 32c-8 14-26 12-32 6M26 32c8 14 26 12 32 6M-10 36c-2 12-10 14-16 14M10 36c2 12 10 14 16 14" fill="none" stroke="#c22b85" stroke-width="11" stroke-linecap="round"/><path d="M-36 12c-6-34 10-54 36-54s42 20 36 54c-4 24-14 28-36 28s-32-4-36-28z" fill="#ec4aa3"/><path d="M16-38c16 8 24 26 20 50-3 18-9 25-21 27 8-20 9-54 1-77z" fill="#c22b85"/><g fill="#fff"><circle cx="-13" cy="-8" r="11"/><circle cx="13" cy="-8" r="11"/></g><g fill="#13204f"><circle cx="-12" cy="-5" r="5.500"/><circle cx="12" cy="-5" r="5.500"/></g><path d="M-10 13q10 9 20 0" fill="none" stroke="#13204f" stroke-width="4" stroke-linecap="round"/><g fill="#ffd21f"><circle cx="-69" cy="-2" r="13"/><circle cx="69" cy="-2" r="13"/></g><path d="M-38-20q38-22 76 0l-2-9q-36-22-72 0z" fill="#fff"/></g></g>`;

// Torszene im Quiz
const torszene=`<svg id="tor" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
<defs><linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1b49d6"/><stop offset="1" stop-color="#38a5f2"/></linearGradient><pattern id="netz" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M0 0 11 11M11 0 0 11" stroke="#fff" stroke-width="1" opacity=".7"/></pattern></defs>
<path fill="url(#h1)" d="M-400-600h1200v800H-400z"/>${crowd(-400,800,12,6)}
<path d="M-400 112h1200v700H-400z" fill="#19a457"/><path d="M-400 128h1200v18H-400zM-400 168h1200v22H-400zM-400 214h1200v26H-400zM-400 268h1200v32H-400z" fill="#128c48"/>
<path d="M92 28h216v96H92z" fill="url(#netz)"/><path d="M88 128V24h224v104" fill="none" stroke="#c6d4ee" stroke-width="9"/><path d="M87 128V23h224v105" fill="none" stroke="#fff" stroke-width="6"/>
<g transform="translate(200 88)">${krake}</g>${ball(200,168,17,'ball')}</svg>`;

function crowd(x0,x1,y,rows){ // Zuschauer
  const c=['#ffd21f','#ff4d6d','#fff','#7ed6ff','#ff9340','#2247c4'];let s=`<path d="M${x0} ${y-12}h${x1-x0}v${rows*17+16}H${x0}z" fill="#12338f"/>`,n=7;
  for(let r=0;r<rows;r++){const p=c.map(()=>'');for(let x=x0+(r%2)*9;x<x1;x+=18){n=(n*31+17)%101;p[n%6]+=`M${x} ${y+r*17}a6.500 6.500 0 1 0 13 0a6.500 6.500 0 1 0-13 0`}
    s+=`<g class="reihe r${r%2}">`+p.map((d,i)=>`<path d="${d}" fill="${c[i]}"/>`).join('')+'</g>'}
  return s}

const stadion=()=>`<svg class="stadion" viewBox="0 0 1200 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs><linearGradient id="him" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1b49d6"/><stop offset="1" stop-color="#4cb8f7"/></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1fb463"/><stop offset="1" stop-color="#0f8a45"/></linearGradient></defs>
<path fill="url(#him)" d="M-600-900h2400v1520H-600z"/>
<circle cx="970" cy="110" r="150" fill="#ffd21f" opacity=".18"/><circle cx="970" cy="110" r="62" fill="#ffd21f"/>
<g class="wolke" fill="#fff"><path d="M120 150a34 34 0 0 1 60-24 44 44 0 0 1 82 6 28 28 0 0 1 8 55H140a22 22 0 0 1-20-37z"/><path opacity=".75" d="M700 90a24 24 0 0 1 42-17 31 31 0 0 1 58 4 20 20 0 0 1 6 39h-92a16 16 0 0 1-14-26z"/></g>
<path d="M-600 300C0 190 1200 190 1800 300v200H-600z" fill="#0f2c84"/><path d="M-600 300C0 190 1200 190 1800 300v-26C1200 164 0 164-600 274z" fill="#f4f7ff"/>
<g fill="#dfe8fb"><path d="M168 90h12v200h-12zM1020 90h12v200h-12z"/></g><g fill="#13204f"><path d="M118 52h112v48H118zM970 52h112v48H970z"/></g><g fill="#fff6c2" class="licht"><path d="M126 58h28v36h-28zM160 58h28v36h-28zM194 58h28v36h-28zM978 58h28v36h-28zM1012 58h28v36h-28zM1046 58h28v36h-28z"/></g>
${crowd(-600,1800,298,7)}
<path d="M-600 408h2400v26H-600z" fill="#ff4d6d"/><path d="M-600 430h2400v200H-600z" fill="url(#gr)"/>
<g fill="#fff" opacity=".1"><path d="M60 430h150L20 620h-230zM360 430h150l-60 190H190zM660 430h150l200 190H770zM960 430h150l420 190h-250z"/></g>
<path d="M-600 446h2400" stroke="#fff" stroke-width="5" opacity=".8"/></svg>`;

function trikot(t,nr,name){const[a,b,n,p]=t.kit,id='k'+t.c+nr;
  const pat=p=='s'?`<path d="M64 20h14v130H64zM93 20h14v130H93zM122 20h14v130h-14z" fill="${b}"/>`:p=='c'?Array.from({length:42},(_,i)=>(i%7+(i/7|0))%2?'':`<path d="M${48+i%7*15} ${22+(i/7|0)*22}h15v22h-15z" fill="${b}"/>`).join(''):'';
  return `<svg class="trikot" viewBox="0 0 200 160" aria-hidden="true"><defs><clipPath id="${id}"><path d="M70 14c14 12 46 12 60 0l18 7v133H52V21z"/></clipPath></defs>
<path d="M52 21 14 48l18 34 22-13zM148 21l38 27-18 34-22-13z" fill="${a}"/><path d="M14 48l18 34 8-5-18-34zM186 48l-18 34-8-5 18-34z" fill="${b}"/>
<g clip-path="url(#${id})"><path d="M40 0h120v160H40z" fill="${a}"/>${pat}<path d="M126 0h40v160h-30c6-50 4-110-10-160z" fill="#0b1b4d" opacity=".1"/></g><path d="M70 14c14 12 46 12 60 0" fill="none" stroke="${b}" stroke-width="7"/>
<path d="M70 14 14 48l18 34 20-12v84h96V70l20 12 18-34-56-34c-14 12-46 12-60 0z" fill="none" stroke="#0b1b4d" stroke-opacity=".28" stroke-width="2.500"/>
<text x="100" y="118" text-anchor="middle" font-family="Baloo" font-size="72" fill="${n}" ${p?'stroke="#fff" stroke-width="7" paint-order="stroke"':''}>${nr}</text></svg>`}
const pokal=`<svg class="pokal" viewBox="0 0 160 200" aria-hidden="true"><path d="M34 26H8c0 40 16 58 42 62l4-16C38 68 28 58 26 42h10zM126 26h26c0 40-16 58-42 62l-4-16c16-4 26-14 28-30h-10z" fill="#e8a800"/><path d="M30 12h100c4 60-16 96-40 104v26H70v-26C46 108 26 72 30 12z" fill="#ffd21f"/><path d="M104 12h26c4 60-16 96-40 104v26h-8v-30c18-22 26-60 22-100z" fill="#e8a800"/><path d="M52 142h56l8 26H44z" fill="#e8a800"/><path d="M34 166h92v24H34z" fill="#13204f"/><path d="m80 34 8 17 19 2-14 13 4 19-17-9-17 9 4-19-14-13 19-2z" fill="#fff"/></svg>`;
const torbild='<svg viewBox="0 0 240 130"><path d="M20 20h200v100H20z" fill="url(#netz2)"/><defs><pattern id="netz2" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 0 14 14M14 0 0 14" stroke="#fff" stroke-width="1.5"/></pattern></defs><path d="M20 126V20h200v106" fill="none" stroke="#fff" stroke-width="11"/>'+ball(150,96,24)+'</svg>';
const rasenbild='<svg viewBox="0 0 240 130"><path d="M0 90h240v40H0z" fill="#0a5f30"/><path d="'+Array.from({length:24},(_,i)=>'M'+i*10+' 100q4-'+(24+i*7%22)+' '+(i%2?-3:9)+'-'+(38+i*5%17)+' 6 26 5 56z').join('')+'" fill="#0a5f30"/>'+ball(120,62,32)+'</svg>';
const ballbild='<svg viewBox="-60 -60 120 120">'+ball(0,0,52)+'</svg>',krakebild='<svg viewBox="-90 -52 180 112">'+krake+'</svg>';
// Foto aus dem Sammelbild des Teams (6 pro Reihe), mit Nummer. Ohne Foto: Trikot.
function portrait(p){const f=FOTOS[p.id],t=p.t;if(!f)return trikot(t,p.nr);
  const n=Object.keys(FOTOS).length&&(portrait.z??={},portrait.z[t.c]??=Math.ceil(t.p.filter(x=>FOTOS[t.c+x[0]]).length/6)),r=f[0]/6|0,[a,b,c]=t.kit;
  return `<span class="foto" role="img" aria-label="Foto von ${esc(p.name)}" style="background-image:url(fotos/${t.c}.webp);background-size:600% ${n*100}%;background-position:${f[0]%6*20}% ${n>1?r/(n-1)*100:0}%"><i style="background:${a};color:${c};border-color:${b}">${p.nr}</i></span>`}
