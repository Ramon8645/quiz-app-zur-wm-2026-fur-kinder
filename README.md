# WM-Quiz 2026

Quiz-App für Kinder von 7 bis 9 Jahren, für Tablet und Smartphone.

## Starten
Auf einer eigenen Webadresse laufen die Lernvideos direkt in der App. Spiel- und Torvideos der FIFA sind auf fremden Seiten gesperrt und öffnen sich immer auf YouTube.
- Mit GitHub: im Repository unter Settings > Pages bei "Branch" `main` und `/ (root)` wählen und speichern.
- Online: den ganzen Ordner auf einen Webspace laden (z. B. per Drag-and-drop bei Netlify). Danach im Browser "Zum Home-Bildschirm" wählen.
- Zum Ausprobieren am Computer: in diesem Ordner `python3 -m http.server 8000` starten und http://localhost:8000 öffnen.

Ein Doppelklick auf `index.html` geht auch, dann öffnen sich Videos auf YouTube.

## Ändern
- `fragen.js`: eigene Fragen, eine pro Zeile
- `videos.js`: Videos austauschen. Steht als Kanal `FIFA`, öffnet sich das Video auf YouTube.
- `data.js`: Teams, Spieler, Spiele

## Quellen
Kader und Ergebnisse: openfootball/worldcup.json (CC0). Flaggen: flag-icons (MIT). Schriften: Andika und Baloo 2 (SIL Open Font License).
Spielerfotos: Wikimedia Commons, freie Lizenzen. Fotograf, Lizenz und Dateiname stehen für jedes Bild in `fotos.js` und auf der Karte. Die Bilder wurden zugeschnitten; bei CC BY-SA gilt dieselbe Lizenz auch für den Zuschnitt.
Inoffizielles Fan-Projekt, keine Verbindung zur FIFA.

Kartenwert (`werte.js`): eigener Spielwert bis 99, kein offizielles Rating und kein Marktwert. Grundlage ist die Spielstärke in der Saison 2025/26 (`werkzeug/werte_basis.txt`, eigene Einschätzung), dazu kommt ein kleiner Bonus für WM-Tore, Auszeichnungen und den Titel. Zum Ändern: Zahl in `werte_basis.txt` anpassen und `python3 werkzeug/build_werte.py` ausführen. Ab 86 gilt eine Karte als Topspieler (`TOP` in `app.js`).

Elfmeterschießen: `elfer.js`, WM-Turnier in `turnier.js`, Schussarten und Torjubel in `elfshow.js` (Freischaltung in `JUBEL`). Kartengewinn steht in `elfPreis` und `PARADEN`. Tempo, Größe des grünen Felds und Stärke des Torwarts stehen pro Stufe in `ELF` ganz oben.

Kartenpackung und Sammelalbum: `album.js`.

Profile und Pokale: `extras.js`. Die Ziele für Pokale stehen in `ZIELE`.

Übertragungscode: `code.js`. Der Code gilt nur, solange die Kartenliste in `data.js` gleich bleibt. QR-Code zeigen: `qr.js`, qrcode-generator 2.0.4 von Kazuhiko Arase (MIT). QR-Code scannen mit Kamera oder Foto: `jsqr.js`, jsQR 1.4.0 (Apache 2.0, `lizenzen/jsqr.txt`), wird erst beim Scannen geladen. Die Kamerabilder bleiben auf dem Gerät. Die Kamera braucht https.

Torschuss-Film: `kino.js`. Jede Zeile in `KINO` ist eine Variante, oben die Tore, unten die Abwehr.

Karten pro Quiz: nur für genügend richtige Antworten beim ersten Versuch (`kAb` und `kFuer` in `app.js`). Auf allen Stufen gibt es ab 4 Treffern die erste Karte, danach eine je weiterem Treffer. Das sind höchstens 5 beim Kicker und 7 bei Profi und Weltmeister.

Ist keine Karte mehr möglich, bietet das Quiz einmal drei Zusatzfragen an (`ZUSATZ`) oder kann beendet werden.

Rechenhilfe: `hilfe.js`. Drei Stufen (Bild, Zahlenstrahl, Zwischenschritt), die Lösung wird nie gezeigt.
