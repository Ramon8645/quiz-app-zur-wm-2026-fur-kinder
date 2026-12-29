# Erzeugt ../werte.js: eigener Kartenwert 50-99 (kein offizielles Rating, kein Marktwert).
# Wert = Spielstärke aus werte_basis.txt + kleiner WM-Bonus (Tore, Auszeichnungen, Titel). Aufruf: python3 build_werte.py
import json,re,os,math,collections
H=os.path.dirname(os.path.abspath(__file__))+'/'
T=[(c,json.loads('['+p+']')) for c,p in re.findall(r'\{"c":"(\w+)".*?"p":\[\n(.*?)\]\},\n',open(H+'../data.js').read(),re.S)]
B={z.split()[0]:list(map(int,z.split()[1:])) for z in open(H+'werte_basis.txt') if z.strip() and z[0]!='#'}
# Goldener, Silberner Ball, Goldener Schuh, Goldener Handschuh, bester junger Spieler, Siegtor im Finale
EHRE={'Rodri':3,'Unai Simón':3,'Pau Cubarsí':3,'Lionel Messi':1,'Kylian Mbappé':1,'Ferran Torres':1};MEISTER='ESP'
out={};N={}
for c,P in T:
  assert len(P)==len(B[c])==26,c
  for no,n,pos,alter,verein,tore in P:
    out[c+str(no)]=min(99,B[c][no-1]+round(1.2*math.sqrt(tore))+EHRE.get(n,0)+(c==MEISTER));N[c+str(no)]=n
assert all(any(n==x for x in N.values()) for n in EHRE)
R=sorted(out,key=lambda i:-out[i]);print(len(out),min(out.values()),[(N[i],out[i]) for i in R[:90]]);k=collections.Counter(out.values());s=0
for v in sorted(k,reverse=True):
  s+=k[v]
  if v>82:print(v,'und mehr:',s)
open(H+'../werte.js','w').write('// Eigener Kartenwert (50-99): Spielstärke in der Saison 2025/26 plus kleiner WM-Bonus. Erzeugt mit werkzeug/build_werte.py\nconst WERT='+json.dumps(out,separators=(',',':'))+';\n')
