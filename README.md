# Meine Spiele

Die Startseite ist eine Bibliothek, von der aus du die Spiele öffnest.

## Spiele

- Bibliothek: https://faxkks.github.io/Website/
- Zombie-Alarm: https://faxkks.github.io/Website/zombie.html
- Zahlenraten: https://faxkks.github.io/Website/zahlenraten.html
- Formel-GP 3D: https://faxkks.github.io/Website/renngame.html

Formel-GP 3D bietet Grand Prix und Zeitfahren auf vereinfachten Layouts von
Monaco (3,337 km) und Bahrain (5,412 km). Streckenlänge, Fahrzeuggröße und
Umgebung sind daran angepasst. Die Fahrphysik berücksichtigt Lenkwinkel,
Kurvengrip, Bremslast, Auslaufzonen und vorausliegende Kurvengrenzen. Das HUD
zeigt Geschwindigkeit, Gang, Drehzahl und aktuellen Reifen-Grip an. Das Spiel ist
stumm und unterstützt Touch, Tastatur und Controller. Die Verfolgerkamera passt
ihr Sichtfeld an das Tempo an; per „3D-Karte“ oder M wechselst du in eine
räumliche Gesamtansicht der Strecke und zurück.

Die Streckenkarte und Kurvenpositionen sind schematisch angenähert, nicht
vermessene 1:1-Streckenkopien. Autos und Umgebung sind prozedural erstellte,
stilisierte Modelle. Das zusätzliche Fahrzeug-Asset „Ferrari F1-75“ stammt von
Sketcher und ist als CC-BY-NC-4.0 ausgewiesen; die Lizenz und Attribution liegen
unter `assets/cars/LICENSE.txt`.

Für die lokale Vorschau starte einen Server:

```bash
python3 -m http.server 8080
```

Öffne danach `http://localhost:8080/`.

Das Spiel unterstuetzt Touch-Steuerung, Tastatur (WASD oder Pfeiltasten) und
Gamepads. Ziehe den virtuellen Stick zum Bewegen. Auf einem Controller bewegt
der linke Stick die Spielfigur, der rechte zielt, A/X oder R2 feuern und Start
oeffnet oder schliesst den Shop. Mit Stick oder Steuerkreuz waehlst du dort
Upgrades, A kauft. Schnellfeuer, Lauftempo und Extra-Leben werden mit jedem
weiteren Level teurer. Vollbild zeigt Spiel, Shop und Steuerung zusammen, sofern
der Browser Vollbild unterstuetzt.
