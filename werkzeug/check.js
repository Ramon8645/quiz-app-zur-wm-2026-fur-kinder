const fs=require('fs');const {FRAGEN,STARS}=require('../fragen.js');
const T=new Function(fs.readFileSync(__dirname+'/../data.js','utf8')+';return TEAMS')();
const c={};for(const f of FRAGEN){if(f.length!=5||new Set(f[3]).size!=4)console.log('BAD',f);const k=f[0]+f[1];c[k]=(c[k]||0)+1}
console.log(FRAGEN.length,c);
for(const [n] of STARS){const h=T.flatMap(t=>t.p.filter(p=>p[1]==n).map(p=>t.c+p[0]));if(h.length!=1)console.log('STAR?',n,h)}
