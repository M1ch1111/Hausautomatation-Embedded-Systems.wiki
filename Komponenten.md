# Komponenten

## Übersicht

Dieses Dokument listet alle geplanten Komponenten für die Smarte Schlüsselbox auf. Die genauen Modelle und Erklärungen werden später ergänzt, wenn die Auswahl getroffen wurde.

---

## Mikrocontroller / Single Board Computer

### Raspberry Pi 5 2GB RAM
- **Funktion**: Zentrale Computing-Einheit, läuft Home Assistant und die Logik der smarten Schlüsselbox
- **Spezifikation**: Broadcom BCM2712 Quad-Core ARM Cortex-A76, 2GB RAM, WiFi 802.11ac, Bluetooth 5.3, 40-Pin GPIO
- **Begründung**: Ausreichend Performance für Home Assistant, GPIO-Pins für Sensoren/Display, etablierte Community
- **Preis (ca.)**: 68,90 €
- **Status**: Ausgewählt

---

## Sensoren & Eingabe

### RFID Lesegerät mit SPI Schnittstelle
- **Funktion**: Erkennung von RFID-Karten/Tags zum Identifizieren der Schlüssel und Nutzer
- **Spezifikation**: Betriebsspannung 3,3V, Stromaufnahme 13-26mA, Frequenz 13,56 MHz, Leseabstand 0-60mm, SPI-Protokoll, Max. 10 Mbit/s, Betriebstemperatur -20~80°C, inkl. Karte & Dongle
- **Begründung**: SPI-Schnittstelle kompatibel mit Raspberry Pi, sichere Methode zur Erkennung von Schlüsseln/Nutzern
- **Preis (ca.)**: 12,00 €
- **Status**: Ausgewählt

### Reed-Sensor (Magnetschalter)
- **Funktion**: Erkennung, ob Schlüssel in der Box vorhanden sind (mechanischer Kontakt)
- **Spezifikation**: Reed-Kontakt, Bereich 11-16mm, Schaltleistung 10W, Abmessungen 23x14,6x6mm, SPST-NO Konfiguration, 0,5A Umschaltstrom, IP68, max. 110V Schaltspannung
- **Begründung**: Redundante Methode zur Bestätigung von Schlüssel-Präsenz, robust und wartungsarm
- **Preis (ca.)**: 3,80 €
- **Status**: Ausgewählt

---

## Display & Ausgabe

### LCD1602 RGB Modul (16x2 LCD)
- **Funktion**: Anzeige von Tagesinformationen (Wetter, Müllabfuhr) und Nutzermeldungen
- **Spezifikation**: 16x2 LCD Display, RGB Backlight, 3.3V/5V kompatibel, I2C-Schnittstelle, Farb-Hintergrund wählbar
- **Begründung**: Kompakte Größe, I2C ermöglicht einfache Ansteuerung, RGB-Backlight für visuelles Feedback (z.B. Warnung in Rot)
- **Preis (ca.)**: 13,90 €
- **Status**: Ausgewählt

### [Weitere Ausgabe-Komponente]
- **Funktion**: 
- **Spezifikation**: 
- **Begründung**: 
- **Preis (ca.)**: 
- **Status**: ⏳ Offen

---

## Konnektivität

### ESP32 NodeMCU Development Board (USB-C)
- **Funktion**: Zusätzliche Microcontroller-Unit für WiFi/Bluetooth, alternative oder komplementäre Steuerungseinheit
- **Spezifikation**: 2.4 GHz WiFi, Bluetooth, USB-C, CH340 Chip, GPIO-Pins
- **Begründung**: Ergänzung zum Raspberry Pi für dezentrale Verarbeitung oder als Redundanz, WiFi/Bluetooth für Konnektivität
- **Preis (ca.)**: 6,00 €
- **Status**: Ausgewählt

### [Weitere Kommunikation]
- **Funktion**: 
- **Spezifikation**: 
- **Begründung**: 
- **Preis (ca.)**: 
- **Status**: ⏳ Offen

---

## Stromversorgung

### Stromversorgung
- **Funktion**: Spannungsversorgung für alle Komponenten
- **Spezifikation**: Für Raspberry Pi 5 empfohlen: USB-C Netzteil 15W+, für Sensoren/Display: Spannungsregler
- **Begründung**: Stabiler Betrieb aller Komponenten erforderlich
- **Preis (ca.)**: TBD
- **Status**: Zu kaufen

### [Zusätzliche Stromkomponenten]
- **Funktion**: 
- **Spezifikation**: 
- **Begründung**: 
- **Preis (ca.)**: 
- **Status**: ⏳ Offen

---

## Gehäuse & Mechanik

### Gehäuse / Schlosskammer
- **Funktion**: Physische Box zur Aufbewahrung der Schlüssel mit Halterung für Sensoren
- **Spezifikation**: Kostenloser 3D Druck
- **Begründung**: Schützt Komponenten, verwirklicht das Konzept der Schlüsselbox
- **Preis (ca.)**: Kostenlos
- **Status**: Ausgewählt

### [Weitere mechanische Komponenten]
- **Funktion**: 
- **Spezifikation**: 
- **Begründung**: 
- **Preis (ca.)**: 
- **Status**: ⏳ Offen

---

## Sonstiges / Zubehör

### Diverse Jumper Kabel
- **Funktion**: Verbindung aller elektronischen Komponenten
- **Spezifikation**: Standard Jumper Wire Set mit verschiedenen Längen und Steckertypen
- **Begründung**: Notwendig für prototypische Verdrahtung und Verbindung von Sensoren/Display
- **Preis (ca.)**: 6,20 €
- **Status**: Ausgewählt

### Komponente 2
- **Funktion**: 
- **Spezifikation**: 
- **Begründung**: 
- **Preis (ca.)**: 
- **Status**: ⏳ Optional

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

