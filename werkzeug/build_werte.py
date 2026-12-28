# Erzeugt ../werte.js: eigener Kartenwert 50-99 (kein offizielles Rating, kein Marktwert).
# Aufruf: python3 build_werte.py <wiki.json der Seite "2026 FIFA World Cup squads">
import json,re,sys,os,math,collections,unicodedata as u
H=os.path.dirname(os.path.abspath(__file__))+'/../'
key=lambda s:set(''.join(c for c in u.normalize('NFD',s) if not u.combining(c)).lower().replace('-',' ').replace('ı','i').split())
src=open(H+'data.js').read()
T=[(c,int(rs),json.loads('['+p+']')) for c,rs,p in re.findall(r'\{"c":"(\w+)".*?"rs":(\d),"p":\[\n(.*?)\]\},\n',src,re.S)]
stars={n:int(l) for n,l in re.findall(r"\['([^']+)',(\d)\]",open(H+'fragen.js').read().split('const STARS=')[1])}
w=json.load(open(sys.argv[1]))['parse']['wikitext'];S=[]
for t in re.split(r'\n===[^=]+===\n',w)[1:]:
  P={}
  for l in t.split('\n'):
    f=lambda k:re.search(r'\|\s*'+k+r'\s*=\s*(\d+)',l)
    if re.search('nat fs',l) and f('no'):P[int(f('no')[1])]=(l,int(f('caps')[1]) if f('caps') else 0,int(f('goals')[1]) if f('goals') else 0)
  if len(P)>20:S.append(P)
# Auszeichnungen der WM 2026: Goldener Ball, Silberner Ball, Goldener Schuh, Handschuh, bester junger Spieler, Siegtor im Finale
EHRE={'Rodri':6,'Lionel Messi':5,'Kylian Mbappé':5,'Unai Simón':5,'Pau Cubarsí':6,'Ferran Torres':3}
out={};N={}
for c,rs,P in T:
  best=max(S,key=lambda s:sum(len(key(p[1])&key(s[p[0]][0])) for p in P if p[0] in s))
  for no,n,pos,alter,_,tore in P:
    l,caps,g=best[no]
    v=58+rs*1.5+11*min(1,caps/90)**.6+min(3,g/15)+3.4*math.sqrt(tore)*(1 if tore else 0)+{1:18,2:14,3:10}.get(stars.get(n),0)+EHRE.get(n,0)+(3 if pos==0 else 0)
    out[c+str(no)]=min(99,round(v if v<88 else 88+(v-88)*.42));N[c+str(no)]=n
R=sorted(out,key=lambda i:-out[i])
print(len(out),min(out.values()),[(N[i],out[i]) for i in R[:75]]);print(sorted(collections.Counter(out.values()).items()))
open(H+'werte.js','w').write('// Eigener Kartenwert (50-99) aus Laenderspielen, Toren, Teamerfolg, Bekanntheit und WM-Auszeichnungen\nconst WERT='+json.dumps(out,separators=(',',':'))+';\n')
