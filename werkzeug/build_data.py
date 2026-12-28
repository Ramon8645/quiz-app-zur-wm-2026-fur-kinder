# Erzeugt ../wm-quiz/data.js aus den freien openfootball-Daten (CC0).
# Aufruf: python3 build_data.py <ordner-mit-worldcup.json/2026>
import json,sys,unicodedata as u
src=sys.argv[1]
L=lambda f:json.load(open(f'{src}/{f}'))
W,SQ=L('worldcup.json')['matches'],L('worldcup.squads.json')
key=lambda s:''.join(c for c in u.normalize('NFD',s) if not u.combining(c)).lower().replace('-',' ')
# code|name|artikel-name("für ...")|iso|hauptstadt|hallo|sprache|trikot|zweitfarbe|nummer|muster|fakt1|fakt2
T='''GER|Deutschland|de|Berlin|Hallo|de-DE|#ffffff|#111111|#111111||Deutschland war schon viermal Weltmeister: 1954, 1974, 1990 und 2014.|Das Wappentier auf dem Trikot ist ein Adler.
MEX|Mexiko|mx|Mexiko-Stadt|¡Hola!|es-MX|#0b7a4b|#d3202f|#ffffff||Mexiko war als erstes Land schon dreimal Gastgeber der WM: 1970, 1986 und 2026.|Schon vor vielen hundert Jahren tranken die Menschen in Mexiko Kakao.
RSA|Südafrika|za|Pretoria|Sawubona|zu-ZA|#ffd23c|#0b7a4b|#0b5a3a||Das Team heißt Bafana Bafana. Das bedeutet: die Jungs.|Südafrika hat gleich drei Hauptstädte. Eine davon ist Pretoria.
KOR|Südkorea|kr|Seoul|Annyeong|ko-KR|#e0263c|#111a3a|#ffffff||Aus Korea kommt der Kampfsport Taekwondo.|2002 war Südkorea zusammen mit Japan Gastgeber und wurde Vierter.
CZE|Tschechien|cz|Prag|Ahoj|cs-CZ|#d7202c|#17458f|#ffffff||In Tschechien sagt man Ahoj zur Begrüßung, wie die Seeleute. Dabei liegt das Land gar nicht am Meer.|Die Hauptstadt Prag hat eine riesige Burg.
BIH|Bosnien und Herzegowina|ba|Sarajevo|Zdravo|bs-BA|#1f4fb5|#ffd23c|#ffffff||In der Stadt Mostar springen mutige Leute von einer hohen alten Brücke in den Fluss.|2026 war das Team zum zweiten Mal bei einer WM dabei.
CAN|Kanada|ca|Ottawa|Hello|en-CA|#d7202c|#ffffff|#ffffff||Auf der Flagge ist ein Ahornblatt. Aus dem Saft vom Ahorn macht man süßen Sirup.|Das 6:0 gegen Katar war Kanadas allererster Sieg bei einer Männer-WM.
QAT|Katar|qa|Doha|Marhaba|ar-SA|#7a1737|#ffffff|#ffffff||Katar war 2022 Gastgeber der WM.|In Katar sind Falken sehr beliebte Tiere.
SUI|Schweiz|ch|Bern|Grüezi|de-CH|#dc1f2e|#ffffff|#ffffff||In der Schweiz gibt es vier Landessprachen: Deutsch, Französisch, Italienisch und Rätoromanisch.|Die Flagge der Schweiz ist quadratisch.
BRA|Brasilien|br|Brasília|Olá|pt-BR|#ffdc2e|#0b8f4d|#0b7a3f||Brasilien war fünfmal Weltmeister. Das hat sonst kein Land geschafft.|Brasilien war als einziges Land bei jeder WM dabei.
HAI|Haiti|ht|Port-au-Prince|Bonjou|fr-FR|#1c3fa8|#d7202c|#ffffff||Haiti liegt auf einer Insel in der Karibik.|Vor 2026 war Haiti erst einmal bei einer WM: im Jahr 1974.
MAR|Marokko|ma|Rabat|Salam|ar-SA|#c1202f|#0b6b3f|#ffffff||Das Team wird Löwen vom Atlas genannt. Der Atlas ist ein hohes Gebirge.|2022 kam Marokko als erstes Team aus Afrika ins Halbfinale.
SCO|Schottland|gb-sct|Edinburgh|Hello|en-GB|#14284f|#ffffff|#ffffff||Das Nationaltier von Schottland ist das Einhorn. Wirklich wahr!|In Schottland spielt man Dudelsack.
AUS|Australien|au|Canberra|G’day|en-AU|#ffcd2c|#0b6b45|#0b5a3a||Das Team heißt Socceroos. Das ist eine Mischung aus Soccer und Kängurus.|In Australien leben Koalas, Kängurus und Schnabeltiere.
PAR|Paraguay|py|Asunción|¡Hola!|es-ES|#ffffff|#d7202c|#14284f|s|Die Flagge von Paraguay hat hinten ein anderes Bild als vorne.|2026 gewann Paraguay gegen Deutschland im Elfmeterschießen.
TUR|Türkei|tr|Ankara|Merhaba|tr-TR|#ffffff|#e0202c|#e0202c||Auf der Flagge sind ein Halbmond und ein Stern.|2002 wurde die Türkei Dritter bei der WM.
USA|USA|us|Washington|Hi|en-US|#ffffff|#c8202f|#14284f||Die 50 Sterne auf der Flagge stehen für die 50 Bundesstaaten.|In den USA heißt Fußball Soccer.
CUW|Curaçao|cw|Willemstad|Bon dia|es-ES|#1647b5|#ffdc2e|#ffffff||Curaçao ist eine kleine Insel. Noch nie war ein Land mit so wenigen Einwohnern bei einer WM.|Die bunten Häuser in der Hauptstadt sind berühmt.
ECU|Ecuador|ec|Quito|¡Hola!|es-ES|#ffdc2e|#1c3fa8|#14284f||Ecuador ist nach dem Äquator benannt. Das ist die Linie rund um die Mitte der Erde.|Auf den Galápagos-Inseln leben Riesenschildkröten.
CIV|Elfenbeinküste|ci|Yamoussoukro|Bonjour|fr-FR|#f5812a|#ffffff|#ffffff||Das Team wird die Elefanten genannt.|Kein Land erntet mehr Kakao als die Elfenbeinküste.
JPN|Japan|jp|Tokio|Konnichiwa|ja-JP|#17318f|#ffffff|#ffffff||Japans Fans sind berühmt: Sie räumen nach dem Spiel das Stadion auf.|Das Team hat den Spitznamen Samurai Blue. Das heißt: blaue Samurai.
NED|Niederlande|nl|Amsterdam|Hoi|nl-NL|#f5711c|#14284f|#ffffff||Das Team spielt in Orange, obwohl die Flagge Rot, Weiß und Blau ist.|Die Niederlande standen dreimal im Finale, haben es aber noch nie gewonnen.
SWE|Schweden|se|Stockholm|Hej|sv-SE|#ffd52c|#17559f|#17458f||Aus Schweden kommt Pippi Langstrumpf.|1958 war Schweden Gastgeber und wurde Zweiter.
TUN|Tunesien|tn|Tunis|Aslema|ar-SA|#ffffff|#d7202c|#d7202c||Das Team wird Adler von Karthago genannt.|Ein Teil der riesigen Wüste Sahara liegt in Tunesien.
BEL|Belgien|be|Brüssel|Hallo|nl-BE|#c81f2e|#111111|#ffd23c||Das Team wird Rote Teufel genannt.|Belgien ist berühmt für Pommes, Waffeln und Schokolade.
EGY|Ägypten|eg|Kairo|Ahlan|ar-EG|#d3202f|#ffffff|#ffffff||In Ägypten stehen die berühmten Pyramiden.|1934 war Ägypten das erste Team aus Afrika bei einer WM.
IRN|Iran|ir|Teheran|Salam|fa-IR|#ffffff|#d7202c|#d7202c||Aus dem Iran kommen wunderschöne Teppiche.|Früher hieß das Land Persien. Daher haben Perserkatzen ihren Namen.
NZL|Neuseeland|nz|Wellington|Kia ora|en-NZ|#ffffff|#111111|#111111||Der Kiwi ist ein Vogel aus Neuseeland, der nicht fliegen kann.|Das Team heißt All Whites. Das bedeutet: ganz in Weiß.
CPV|Kap Verde|cv|Praia|Olá|pt-PT|#17459f|#ffffff|#ffffff||Kap Verde besteht aus vielen Inseln im Atlantischen Ozean.|Bei seiner allerersten WM schaffte Kap Verde ein 0:0 gegen den späteren Weltmeister Spanien.
KSA|Saudi-Arabien|sa|Riad|Marhaba|ar-SA|#0b7a4b|#ffffff|#ffffff||2034 soll die WM in Saudi-Arabien stattfinden.|In Saudi-Arabien gibt es Kamelrennen.
ESP|Spanien|es|Madrid|¡Hola!|es-ES|#cf1f2d|#ffcd2c|#ffdc2e||Spanien ist Weltmeister 2026! Auch 2010 hat Spanien die WM gewonnen.|Im Finale 2026 schoss Ferran Torres das einzige Tor.
URU|Uruguay|uy|Montevideo|¡Hola!|es-ES|#6bb8ea|#111111|#111a3a||Uruguay gewann 1930 die allererste WM. Sie fand auch dort statt.|Auf der Flagge lacht eine Sonne mit Gesicht.
FRA|Frankreich|fr|Paris|Bonjour|fr-FR|#1d3a8f|#d7202c|#ffffff||Frankreich war zweimal Weltmeister: 1998 und 2018.|Auf dem Trikot ist ein Hahn.
IRQ|Irak|iq|Bagdad|Marhaba|ar-SA|#0b7a4b|#ffffff|#ffffff||Im Gebiet vom heutigen Irak wurde vor über 5000 Jahren eine der ersten Schriften erfunden.|Vor 2026 war der Irak erst einmal bei einer WM: im Jahr 1986.
NOR|Norwegen|no|Oslo|Hei|nb-NO|#cf1f2d|#14284f|#ffffff||Im Norden von Norwegen geht die Sonne im Sommer wochenlang nicht unter.|2026 schaffte Norwegen einen Sieg gegen Brasilien.
SEN|Senegal|sn|Dakar|Nanga def|fr-FR|#ffffff|#0b7a4b|#0b7a4b||Das Team wird Löwen genannt.|Im Senegal wachsen Affenbrotbäume. Sie haben riesig dicke Stämme.
ALG|Algerien|dz|Algier|Salam|ar-SA|#ffffff|#0b7a4b|#0b7a4b||Das Team wird Wüstenfüchse genannt.|Algerien ist das größte Land in Afrika.
ARG|Argentinien|ar|Buenos Aires|¡Hola!|es-AR|#ffffff|#79c0ee|#14284f|s|Argentinien war dreimal Weltmeister: 1978, 1986 und 2022.|2026 stand Argentinien wieder im Finale und wurde Zweiter.
AUT|Österreich|at|Wien|Servus|de-AT|#d7202c|#ffffff|#ffffff||In Österreich gibt es viele hohe Berge. Der höchste heißt Großglockner.|2026 war Österreich zum ersten Mal seit 1998 wieder dabei.
JOR|Jordanien|jo|Amman|Marhaba|ar-SA|#ffffff|#d7202c|#d7202c||2026 war Jordanien zum allerersten Mal bei einer WM.|In Jordanien steht die Felsenstadt Petra. Sie wurde in rosa Felsen gehauen.
COL|Kolumbien|co|Bogotá|¡Hola!|es-CO|#ffdc2e|#1c3fa8|#14284f||In Kolumbien gibt es mehr Vogelarten als in jedem anderen Land.|2026 verlor Kolumbien erst im Elfmeterschießen gegen die Schweiz.
COD|DR Kongo|cd|Kinshasa|Mbote|fr-FR|#2f8fdc|#d7202c|#ffdc2e||Das Team wird die Leoparden genannt.|Nur hier lebt das Okapi in freier Natur. Es sieht aus wie ein Zebra, ist aber mit der Giraffe verwandt.
POR|Portugal|pt|Lissabon|Olá|pt-PT|#b81f2d|#0b6b3f|#ffffff||Von Portugal aus fuhren früher viele Entdecker mit Schiffen über das Meer.|Cristiano Ronaldo spielte 2026 schon seine sechste WM.
UZB|Usbekistan|uz|Taschkent|Salom|uz-UZ|#ffffff|#1f6fd0|#1f6fd0||2026 war Usbekistan zum allerersten Mal bei einer WM.|Das Land liegt in Asien, sehr weit weg von jedem Meer.
CRO|Kroatien|hr|Zagreb|Bok|hr-HR|#ffffff|#e0202c|#14284f|c|Das Trikot sieht aus wie ein Schachbrett in Rot und Weiß.|Die Krawatte hat ihren Namen von den Kroaten.
ENG|England|gb-eng|London|Hello|en-GB|#ffffff|#14284f|#14284f||In England wurden 1863 die Regeln für den modernen Fußball aufgeschrieben.|England war 1966 Weltmeister und wurde 2026 Dritter.
GHA|Ghana|gh|Accra|Akwaaba|en-GB|#ffffff|#111111|#111111||Das Team heißt Black Stars. Das bedeutet: schwarze Sterne.|Der schwarze Stern ist auch auf der Flagge.
PAN|Panama|pa|Panama-Stadt|¡Hola!|es-ES|#d7202c|#ffffff|#ffffff||Durch Panama führt ein Kanal. So müssen Schiffe nicht um ganz Südamerika fahren.|2026 war Panama zum zweiten Mal bei einer WM.'''
KONT={'UEFA':'Europa','CONMEBOL':'Südamerika','CONCACAF':'Nord- und Mittelamerika','CAF':'Afrika','AFC':'Asien','OFC':'Ozeanien'}
conf={t['fifa_code']:t['confed'] for t in L('worldcup.teams.json')}
eng={t['fifa_code']:t['name'] for t in L('worldcup.teams.json')}
code={v:k for k,v in eng.items()}
alias={('URU','agustin cano'):'agustin canobbio',('URU','maxi araujo'):'maximiliano araujo',('EGY','mostafa zico'):'mostafa ziko',
('JOR','mousa al tamari'):'musa al taamari',('CAN','stephan eustaquio'):'stephen eustaquio',('IRN','mohammad mohebbi'):'mohammad mohebi',('TUR','baris alper yilmaz'):'barıs alper yılmaz'}
goals={}
for m in W:
  for a,b in(('team1','goals1'),('team2','goals2')):
    for g in m.get(b,[]):
      if g.get('owngoal'):continue
      c=code[m[a]];k=(c,key(g['name']));k=(c,alias.get(k,k[1]));goals[k]=goals.get(k,0)+1
# Kurz vor der WM ersetzte Spieler (Quelle: Wikipedia, 2026 FIFA World Cup squads; mit den Aufstellungen abgeglichen)
ERSATZ={('BIH',24):('Nidal Čelik','Arjan Malić','DF','2005-08-28','SK Sturm Graz'),('ENG',12):('Tino Livramento','Trevoh Chalobah','DF','1999-07-05','Chelsea FC'),
('HAI',14):('Leverton Pierre','Garven Metusala','DF','1999-12-31','Colorado Springs Switchbacks FC'),('JPN',6):('Wataru Endo','Shūto Machino','FW','1999-09-30','Borussia Mönchengladbach'),
('MAR',5):('Nayef Aguerd','Marwane Saâdane','DF','1992-01-17','Al-Fateh SC'),('MAR',17):('Abde Ezzalzouli','Amine Sbaï','FW','2000-11-05','Angers SCO'),
('NZL',7):('Matthew Garbett','Logan Rogerson','FW','1998-05-28','Auckland FC'),('UZB',10):('Jaloliddin Masharipov','Ruslanbek Jiyanov','MF','2001-06-05','Navbahor Namangan')}
for t in SQ:
  for p in t['players']:
    e=ERSATZ.get((t['fifa_code'],p['number']))
    if e:
      assert p['name']==e[0],p
      p.update(name=e[1],pos=e[2],date_of_birth=e[3],club={'name':e[4]})
ST={'Round of 32':1,'Round of 16':2,'Quarter-final':3,'Semi-final':4,'Match for third place':4,'Final':5}
reach={}
ms=[]
for m in W:
  a,b,s=code[m['team1']],code[m['team2']],m['score']
  r=s.get('et',s['ft']);st=ST.get(m['round'],0)
  for t in(a,b):reach[t]=max(reach.get(t,0),st)
  ms.append([a,b,r[0],r[1],st if m['round']!='Match for third place' else 6,'p' if 'p' in s else 'v' if 'et' in s else '',s.get('p',[0,0])])
res=['Schied in der Gruppenphase aus','Kam ins Sechzehntelfinale','Kam ins Achtelfinale','Kam ins Viertelfinale','','']
spec={'ESP':'Weltmeister!','ARG':'Zweiter Platz','ENG':'Dritter Platz','FRA':'Vierter Platz'}
teams=[];used=set();order={'GK':0,'DF':1,'MF':2,'FW':3}
sq={t['fifa_code']:t for t in SQ}
for line in T.split('\n'):
  c,n,iso,cap,hi,lang,s1,s2,num,pat,f1,f2=line.split('|')
  P=[]
  for p in sq[c]['players']:
    k=(c,key(p['name']));used.add(k)
    y,mo,d=map(int,p['date_of_birth'].split('-'))
    age=2026-y-((mo,d)>(6,11))
    P.append([p['number'],p['name'],order[p['pos']],age,p['club']['name'],goals.get(k,0)])
  P.sort(key=lambda p:p[0]);assert len(P)==26
  teams.append(dict(c=c,n=n,iso=iso,cap=cap,hi=hi,lang=lang,kit=[s1,s2,num,pat],f=[f1,f2],k=KONT[conf[c]],g=sq[c]['group'],r=spec.get(c,res[reach[c]]),rs=reach[c],p=P))
assert len(teams)==48 and not set(goals)-used,set(goals)-used
teams.sort(key=lambda t:key(t['n']))
out='// Kader, Tore und Ergebnisse: openfootball/worldcup.json (CC0). Erzeugt mit build_data.py.\n// Spieler: [Nummer, Name, Position 0-3, Alter am 11.6.2026, Verein bei der WM, WM-Tore 2026]\nconst TEAMS=[\n'
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
for t in teams:
  P=t.pop('p');out+=j(t)[:-1]+',"p":[\n'+',\n'.join(j(p) for p in P)+']},\n'
out+='];\n// Spiele: [Team1, Team2, Tore1, Tore2, Runde 0-6, v=Verlaengerung p=Elfmeterschiessen, Elfmeter]\nconst MATCHES=[\n'+',\n'.join(j(m) for m in ms)+'];\n'
open(sys.argv[2],'w').write(out);print(len(out),sum(goals.values()))
