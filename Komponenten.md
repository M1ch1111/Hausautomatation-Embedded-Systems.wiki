# Komponenten

## Übersicht

Dieses Dokument listet alle geplanten Komponenten für die Smarte Schlüsselbox auf. Die genauen Modelle und Erklärungen werden später ergänzt, wenn die Auswahl getroffen wurde.

---

## 🔄 Funktionale Architektur & Zusammenspiel

Die Smarte Schlüsselbox ist **räumlich verteilt** und kommuniziert über **MQTT**:

### Räumliche Aufteilung:
- **In der Schlüsselbox** (gleicher Raum):
  - RFID-Lesegerät → Erkennung welcher Schlüssel gerade genommen wird
  - Reed-Sensor → Haustür-Status (offen/geschlossen)
  - LCD-Display → Benutzer-Feedback (Wetter, Müll, Infos)
  - **ESP32** → Zentrale Kommunikationsschnittstelle
  - Lochrasterplatine (verlötet) → Verbindung aller Komponenten
  - Stromversorgung über Netzteil am ESP

- **In anderem Raum**:
  - **Raspberry Pi 5** → Zentrale Intelligenz mit Dashboard, MQTT-Broker & Home Assistant (Docker)
  - Separate Stromversorgung (USB-C Netzteil)
  - **Browser** → Zugriff auf Dashboard von überall

### Ablauf (mit MQTT-Kommunikation):
1. **Sensor-Erfassung**: RFID-Lesegerät und Reed-Sensor werden vom ESP **alle paar Sekunden** abgefragt
2. **Daten-Versand**: ESP sendet Sensor-Daten über **WiFi/MQTT** an Raspberry Pi:
   - Topic: `schluesselbox/platz_X/erkannt` → erkannter Schlüssel (z.B. `Papa`)
   - Topic: `schluesselbox/tuer` → Tür-Status (z.B. `offen`/`geschlossen`)
   - Topic: `schluesselbox/status` → Box-Status (z.B. `normalbetrieb`)
3. **Zentrale Verarbeitung**: Raspberry Pi empfängt MQTT-Nachrichten im Dashboard und entscheidet:
   - Welche Informationen sollen angezeigt werden?
   - Sollte eine Warnung gezeigt werden?
   - Welche Smart-Home-Einstellungen passen zu dieser Person?
4. **Feedback an Display**: Raspberry Pi sendet Antwort-Nachricht per MQTT:
   - Topic: `schluesselbox/wetter` → Wetter für LCD (z.B. `Sonnig 24°C`)
   - Topic: `schluesselbox/muell` → Müllplan für LCD (z.B. `Restmüll`)
5. **Display-Ausgabe**: ESP empfängt die MQTT-Nachrichten und zeigt sie auf dem LCD an
6. **Browser-Zugriff**: Benutzer kann das Dashboard über Browser aufrufen und die Schlüsselbox überwachen/steuern

---

## Mikrocontroller / Single Board Computer

### Raspberry Pi 5
![Raspberry Pi 5](Bilder/Raspberry5.jpg)  
*Quelle: [amazon.com](https://amazon.com)*
- **Funktion**: Zentrale Computing-Einheit, läuft Dashboard, MQTT-Broker und Home Assistant (jeweils als Docker-Container)
- **Spezifikation**: Broadcom BCM2712 Quad-Core ARM Cortex-A76 2.4GHz, 2GB LPDDR4X RAM, WiFi 802.11ac (Dual-Band), Bluetooth 5.0/BLE, 40-Pin GPIO
- **Begründung**: Ausreichend Performance für Docker-Container (Dashboard, MQTT-Broker, Home Assistant), etablierte Community, kostengünstig
- **Preis (ca.)**: 68,90 €
- **Status**: Ausgewählt

**📌 Erklärung im Projekt:**
Der Raspberry Pi 5 ist das "Gehirn" der Schlüsselbox. Er sitzt in einem anderen Raum und betreibt alle Services als **Docker-Container**:
- Läuft **Dashboard** (Docker-Container) → Zentrale Anwendungslogik und Benutzerinterface
- Läuft **MQTT-Broker** (Docker-Container, mosquitto) → Zentrale Message-Vermittlung
- Läuft **Home Assistant** (Docker-Container) → Anbindung von Smart-Home-Geräten (z.B. Philips Hue, Heizung)
- **Empfängt MQTT-Nachrichten** vom ESP über WiFi:
  - RFID-IDs (wer greift den Schlüssel?)
  - Türstatus vom Reed-Sensor (Haustür offen/geschlossen?)
- **Verarbeitet Daten**: Anhand der erkannten Person und des Türstatus:
  - Welche Informationen sollen angezeigt werden?
  - Sollte eine Warnung gesendet werden?
  - Welche Smart-Home-Einstellungen passen?
- **Sendet Informationen per MQTT** an den ESP:
  - Wetter-Infos (z.B. "Sonnig 24°C") zum Anzeigen auf LCD
  - Müllplan (z.B. "Restmüll heute") zum Anzeigen auf LCD
- **Hostet Dashboard**: Browser können über HTTP/HTTPS zugreifen
- **Speichert Daten**: Protokolliert alle Zugriffe für Auswertung und Debugging
- **Separate Stromversorgung**: Läuft auf eigenem USB-C Netzteil (27W) in anderem Raum

---

## Sensoren & Eingabe

### RFID Lesegerät mit SPI Schnittstelle
![RFID Lesegerät](Bilder/rfid.jpg)  
- **Funktion**: Erkennung von RFID-Karten/Tags zum Identifizieren der Schlüssel und Nutzer
- **Spezifikation**: Betriebsspannung 3,3V, Stromaufnahme 13-26mA, Frequenz 13,56 MHz, Leseabstand 0-60mm, SPI-Protokoll, Max. 10 Mbit/s, Betriebstemperatur -20~80°C, inkl. Karte & Dongle
- **Begründung**: SPI-Schnittstelle kompatibel mit ESP32, sichere Methode zur Erkennung von Schlüsseln/Nutzern
- **Preis (ca.)**: 12,00 €
- **Status**: Ausgewählt

**📌 Erklärung im Projekt:**
Das RFID-Lesegerät ist die "Erkennungs-Augen" der Schlüsselbox. Es:
- **Kontinuierliches Scanning**: Wird vom ESP **alle paar Sekunden** abgefragt, ob ein Schlüssel in der Nähe ist
- **Erkennt Schlüssel automatisch**: Jeder Schlüssel hat ein RFID-Tag mit eindeutiger ID
- **Identifiziert den Nutzer**: Die RFID-ID verrät dem System, wer gerade den Schlüssel nimmt (Michael, Partner, etc.)
- **SPI-Kommunikation**: Läuft über **verlötete Jumper auf Lochrasterplatine** direkt zum ESP (schnell und zuverlässig)
- **Daten an ESP**: Der ESP sammelt die Schlüssel-Namen und sendet sie per **MQTT an Raspberry Pi** (Topics: `schluesselbox/platz_1/erkannt`, `schluesselbox/platz_2/erkannt`, etc. mit Werten wie `Papa`, `Mama`, etc.)
- **Ermöglicht Personalisierung**: Unterschiedliche Nutzer → unterschiedliche Smart-Home-Einstellungen & Informationen

### Reed-Sensor (Magnetschalter)
![Reed-Sensor](Bilder/Reed.jpg)  
*Quelle: [reichelt.de](https://www.reichelt.de)*
- **Funktion**: Erkennung, ob die Haustür gerade offen steht oder nicht
- **Spezifikation**: Reed-Kontakt, Bereich 11-16mm, Schaltleistung 10W, Abmessungen 23x14,6x6mm, SPST-NO Konfiguration, 0,5A Umschaltstrom, IP68, max. 110V Schaltspannung
- **Begründung**: Robust und wartungsarm, zuverlässig zur Überprüfung des Türstatus
- **Preis (ca.)**: 3,80 €
- **Status**: Ausgewählt

**📌 Erklärung im Projekt:**
Der Reed-Sensor überwacht den **Haustür-Status**. Funktionsweise:
- **Mechanischer Kontakt**: Magnet an der Haustür → Kontakt schließt sich, wenn Tür geschlossen ist
- **Regelmäßige Abfrage**: Der ESP fragt den Reed-Sensor **alle paar Sekunden** ab und sendet den Status an den Raspi
- **Status-Übermittlung**: ESP sendet per MQTT (Topic: `schluesselbox/tuer`, Werte: `offen` oder `geschlossen`)
- **Haustür-Überwachung**: Der Raspi weiß, ob die Haustür gerade offen steht oder nicht
- **Einfach und robust**: Mechanischer Kontakt, keine Elektronik → funktioniert immer, auch bei Stromausfällen
- **Hängt am ESP32**: Verbindung über GPIO-Pin auf Lochrasterplatine

---

## Display & Ausgabe

### LCD1602 RGB Modul (16x2 LCD)
![LCD1602 RGB Modul](Bilder/LCD1602.jpg)  
*Quelle: [welectron.com](https://www.welectron.com)*
- **Funktion**: Anzeige von Tagesinformationen (Wetter, Müllabfuhr) und Nutzermeldungen
- **Spezifikation**: 16x2 LCD Display, RGB Backlight, 3.3V/5V kompatibel, I2C-Schnittstelle, Farb-Hintergrund wählbar
- **Begründung**: Kompakte Größe, I2C ermöglicht einfache Ansteuerung, RGB-Backlight für visuelles Feedback (z.B. Warnung in Rot)
- **Preis (ca.)**: 13,90 €
- **Status**: Ausgewählt

**📌 Erklärung im Projekt:**
Das LCD-Display ist die "Informations-Schnittstelle" zwischen Schlüsselbox und Nutzer. Es:
- **Hängt am ESP32**: Über Lochrasterplatine mit dem ESP verlötet (I2C-Verbindung)
- **Empfängt Informationen vom Raspberry Pi per MQTT**: Der ESP abonniert MQTT-Topics:
  - `schluesselbox/wetter` (z.B. "Sonnig 24°C")
  - `schluesselbox/muell` (z.B. "Restmüll", "Papiertonne")
- **Zeigt Tagesinformationen**: Wetter, Müllabfuhr heute, je nach erkanntem Nutzer personalisierte Infos
- **Verarbeitet Infos lokal**: Der ESP entscheidet, wie die empfangenen Infos dargestellt werden
- **I2C-Kommunikation**: Verbindung ESP ↔ Display über 2 Drähte (verlötet auf Lochrasterplatine)

---

## Konnektivität

### ESP32 NodeMCU Development Board (USB-C)
![ESP32 NodeMCU](Bilder/NODEMCU-ESP32.jpg)  
*Quelle: [reichelt.de](https://www.reichelt.de)*
- **Funktion**: Zentrale Datenerfassungs- und Kommunikationseinheit in der Schlüsselbox, verbindet Sensoren per WiFi/MQTT mit dem Raspberry Pi
- **Spezifikation**: 2.4 GHz WiFi, Bluetooth, USB-C, CH340 Chip, GPIO-Pins
- **Begründung**: Kostengünstige lokale Datenerfassung mit WiFi-Anbindung, Arduino-kompatibel, ausreichend GPIO-Pins für alle Sensoren
- **Preis (ca.)**: 6,00 €
- **Status**: Ausgewählt

**📌 Erklärung im Projekt:**
Der ESP32 ist die **zentrale Kommunikationsschnittstelle** zwischen Sensoren und Raspberry Pi:
- **Nicht ein Backup**, sondern das Herzstück der Datenerfassung in der Box
- **Hauptaufgaben**:
  - Fragt **alle paar Sekunden** RFID-Lesegerät und Reed-Sensor ab (über SPI und GPIO)
  - Sammelt die Sensor-Daten
  - Sendet sie per **WiFi/MQTT zum Raspberry Pi** (in anderem Raum)
- **MQTT-Publisher**: Veröffentlicht Daten auf Topics:
  - `schluesselbox/platz_1/erkannt` bis `schluesselbox/platz_5/erkannt` → erkannter Schlüssel (z.B. "Papa", "Mama")
  - `schluesselbox/tuer` → Tür offen/geschlossen (z.B. "offen", "geschlossen")
  - `schluesselbox/status` → Status der Box (z.B. "normalbetrieb", "alarm")
- **MQTT-Subscriber**: Abonniert Topics für Display und Status:
  - `schluesselbox/wetter` → erhält Wetter-Info für LCD (z.B. "Sonnig 24°C")
  - `schluesselbox/muell` → erhält Müllplan für LCD (z.B. "Restmüll", "Papiertonne")
  - `schluesselbox/anfrage` → Status-Abfrage (triggert Senden aller Zustände)
- **Stromversorgung für Box**: Der ESP hat ein separates Netzteil und versorgt alle Komponenten in der Box mit Strom (RFID, Reed-Sensor, Display, Kabel)
- **Lochrasterplatine**: Alle Sensoren und das Display sind verlötet auf einer Lochrasterplatine, die mit dem ESP verbunden ist

---

## Stromversorgung

### Stromversorgung
- **Funktion**: Spannungsversorgung für alle Komponenten
- **Spezifikation**: Für Raspberry Pi 5 empfohlen: USB-C Netzteil 27W (5V/5A), für Sensoren/Display: Spannungsregler
- **Begründung**: Stabiler Betrieb aller Komponenten erforderlich
- **Preis (ca.)**: TBD
- **Status**: Zu kaufen

**📌 Erklärung im Projekt:**
Die Stromversorgung ist die "Lebensader" des Gesamtsystems mit **zwei separaten Netzteilen**:

1. **Netz für Schlüsselbox** (in der Box):
   - Netzteil am ESP versorgt alle Komponenten in der Box
   - RFID-Lesegerät: 3,3V / ~20mA
   - Reed-Sensor: 3,3V / ~1mA
   - LCD-Display: 3,3V oder 5V / ~30mA
   - Jumper-Kabel auf Lochrasterplatine: Verbindungen
   - Vorteil: Räumliche Trennung, ESP-Netzteil sitzt nah bei den Sensoren

2. **Netz für Raspberry Pi** (anderer Raum):
   - USB-C Netzteil 27W (5V/5A) für Raspberry Pi 5
   - Separate Stromversorgung, nicht abhängig von der Box
   - Vorteil: Raspberry Pi läuft auch wenn Box ausgeschaltet ist

- **Stabilität essentiell**: Schwankungen können zu Fehlern bei Sensor-Erfassung führen
- **Kommunikation über WiFi/MQTT**: Die beiden Netzteile sind räumlich und elektrisch unabhängig, kommunizieren nur drahtlos

---

## Gehäuse & Mechanik

### Gehäuse / Schlosskammer
- **Funktion**: Physische Box zur Aufbewahrung der Schlüssel mit Halterung für Sensoren
- **Spezifikation**: Kostenloser 3D Druck
- **Begründung**: Schützt Komponenten, verwirklicht das Konzept der Schlüsselbox
- **Preis (ca.)**: Kostenlos
- **Status**: Ausgewählt

**📌 Erklärung im Projekt:**
Das Gehäuse ist das "physische Fundament" der Schlüsselbox:
- **Inhalt der Box**: Nur diese Komponenten:
  - RFID-Lesegerät (oben oder vorne)
  - Reed-Sensoren (an den Schlüsselhaken)
  - LCD-Display (auf der Vorderseite)
  - **ESP32** mit Lochrasterplatine (hinten in der Box)
  - Netzteil für die Box (in Steckdose neben der Box, nicht in der Box)
  
- **Was NICHT in der Box sitzt**:
  - Raspberry Pi → sitzt in anderem Raum auf eigenem Netzteil
  - Raspberry Pi Netzteil → sitzt in anderem Raum
  
- **Funktionen des Gehäuses**:
  - Schlüsselspeicher: Hauptfunktion - Schlüssel werden hier aufbewahrt
  - Sensor-Halterungen: Sichere Befestigung aller Komponenten
  - Schutz: Elektronik und Kabel sind geschützt vor Staub und physischen Beschädigungen
  - Benutzerfreundlichkeit: Klare Struktur - Schlüssel rein, Infos ablesen, fertig
  - Aesthetik: Sieht wie ein modernes Smart-Home-Gerät aus

---

## Sonstiges / Zubehör

### Diverse Jumper Kabel
![Kabelbaum](Bilder/kabelbaum.jpg)  
- **Funktion**: Verbindung aller elektronischen Komponenten
- **Spezifikation**: Standard Jumper Wire Set mit verschiedenen Längen und Steckertypen
- **Begründung**: Notwendig für prototypische Verdrahtung und Verbindung von Sensoren/Display
- **Preis (ca.)**: 6,20 €
- **Status**: Ausgewählt

**📌 Erklärung im Projekt:**
Jumper-Kabel und Lochrasterplatine sind die "Nervenbahnen" des Systems in der Box:
- **Nicht einfach lose Kabel**: Alle Verbindungen sind **verlötet auf einer Lochrasterplatine**
- **Verbindungen auf der Platine**:
  - RFID-Lesegerät → ESP über SPI (GND, 3.3V, SCLK, MOSI, MISO, CS)
  - Reed-Sensor → ESP über GPIO (GND, Signal)
  - LCD-Display → ESP über I2C (GND, SDA, SCL, 5V/3.3V)
  - Stromversorgung: 3,3V und 5V Leitungen von Netzteil zu allen Komponenten
  - Masse: Gemeinsame GND-Verbindung aller Komponenten (kritisch!)
- **Vorteil der Lochrasterplatine**:
  - Stabil und dauerhaft → keine wackelnden Kontakte
  - Kompakt → passt in die Box
  - Wartbar → alle Verbindungen sichtbar und nachvollziehbar
  - Prototyping → bei Bedarf Komponenten austauschbar

---

## Zusammenfassung

| Kategorie | Komponente | Status | Kosten (ca.) |
|---|---|---|---|
| Mikrocontroller | Raspberry Pi 5 2GB | Ausgewählt | 68,90 € |
| Sensoren | RFID Lesegerät + Reed-Sensor | Ausgewählt | 15,80 € |
| Display | LCD1602 RGB Modul | Ausgewählt | 13,90 € |
| Konnektivität | ESP32 NodeMCU | Ausgewählt | 6,00 € |
| Stromversorgung | USB-C + Regler | Zu kaufen | TBD |
| Gehäuse | Box/Schlosskammer | Ausgewählt | Kostenlos |
| Zubehör | Jumper Kabel | Ausgewählt | 6,20 € |
| **GESAMT** | | | **~110,80 € + Stromversorgung** |

