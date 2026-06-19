# Projektbericht – Smarte Schlüsselbox

---

## Problemstellung

### Ausgangssituation
- Moderne Smart-Home-Systeme (z.B. Home Assistant) sind nicht personalisiert – sie reagieren nicht darauf, **welche Person** gerade das Haus betritt oder verlässt
- Dies führt zu generischen Einstellungen, die nicht auf individuelle Bedürfnisse eingehen (z.B. manche mögen es warm, andere kühl)
- Tagesinformationen wie Wetter oder Müllabfuhr gehen im Alltag unter
- Das Vergessen des Hausschlüssels ist ein häufiges Ärgernis, das zu Aussperrungen führt

### Zielgruppe
- Hausbewohner mit Smart-Home-Systemen, die ihre Automatisierung personalisieren möchten
- Familien oder Wohngemeinschaften mit mehreren Bewohnern, die unterschiedliche Präferenzen haben

---

## Zielsetzung

### Hauptziele
Das Projekt soll eine **Smarte Schlüsselbox** entwickeln, die:

1. **Nutzer automatisch erkennt** – RFID-basierte Identifikation von wer die Schlüssel nimmt
2. **Personalisierung ermöglicht** – Unterschiedliche Smart-Home-Einstellungen pro Person
3. **Vor Schlüsselvergessen warnt** – Aktive Warnung, wenn Nutzer ohne Schlüssel gehen will
4. **Tagesinformationen bereitstellt** – Wetter, Müllabfuhr etc. auf LCD-Display
5. **Remote-Überwachung ermöglicht** – Web-Dashboard von überall erreichbar

### Erfolgskriterien
- ✅ Zuverlässige RFID-Erkennung (mind. 5 verschiedene Schlüssel)
- ✅ Aktive Warnung vor Schlüsselvergessen (min. 95% Zuverlässigkeit)
- ✅ Personalisierung für mind. 5 verschiedene Nutzer
- ✅ Stabile Laufzeit über mehrere Tage ohne kritische Fehler
- ✅ Intuitive Bedienung für Familie/Tester

---

## Lösungsansatz

### Architektur-Überblick
Die Lösung besteht aus einer **räumlich verteilten, MQTT-basierten Architektur**:

- **Box (ein Raum)**: ESP32 mit Sensoren (RFID, Reed-Sensor) + LCD-Display
- **Zentrale (anderer Raum)**: Raspberry Pi 5 mit Webanwendung + MQTT-Broker
- **Kommunikation**: WiFi/MQTT zwischen ESP32 und Raspberry Pi
- **Interface**: Browser-basiertes Dashboard auf Raspberry Pi

### Komponenten
| Komponente | Funktion |
|---|---|
| ESP32 NodeMCU | Zentrale Datenerfassung (Sensoren, WiFi/MQTT) |
| RFID-Lesegerät (13,56 MHz) | Erkennung von bis zu 5 Schlüsseln |
| Reed-Sensor | Erkennung, ob Box offen/geschlossen ist |
| LCD1602 RGB Display | Anzeige von Wetter, Müll, Status und Warnungen |
| Raspberry Pi 5 | Host für Webanwendung und MQTT-Broker |

### MQTT-Topologie
**ESP32 → Dashboard:**
- `schluesselbox/platz_1-5/erkannt` – Erkannte Schlüssel (z.B. "Papa")
- `schluesselbox/tuer` – Tür-Status (offen/geschlossen)
- `schluesselbox/status` – Box-Status (normalbetrieb/alarm/stummgeschaltet)

**Dashboard → ESP32:**
- `schluesselbox/wetter` – Wetter für LCD
- `schluesselbox/muell` – Müllplan für LCD
- `schluesselbox/anfrage` – Status-Abfrage

---

## Architektur & Designentscheidungen

Siehe detaillierte Dokumentation: [Architektur-Entscheidungen](Architektur-Entscheidungen)

### Wichtige Entscheidungen

| Entscheidung | Begründung |
|---|---|
| MQTT statt proprietärer Protokoll | Zuverlässig, energie-effizient, IoT-Standard |
| ESP32 statt direkt Raspberry Pi | WiFi/BLE, GPIO-Pins, Arduino-kompatibel, günstig |
| RFID statt NFC | Größere Reichweite (0-60mm), zuverlässiger |
| Webanwendung statt Home Assistant | Flexibilität, Lernziel des Moduls |
| Raspberry Pi als Zentrale | Leistung für Webanwendung, MQTT-Broker, GPIO |

---

## Umsetzung

### Entwicklungsschritte

**M1 – Konzept & Planung** ✅
- Anforderungen geklärt
- Komponenten ausgewählt
- Architektur entschieden
- Wiki aufgebaut

**M2 – Hardware-Prototyp & Basis-Software** ✅ Abgeschlossen
**M3 – Personalisierung & Informationen** ✅ Abgeschlossen
**M4 – Tests, Validierung & Dokumentation** ⏳ Fast fertig
- [ ] RFID-Integration testen
- [ ] Reed-Sensor kalibrieren
- [ ] LCD-Display ansteuern
- [ ] Webanwendung Basis-Gerüst

**M3 – Personalisierung & Informationen** ⏸️ Geplant
- Mehrbenutzer-Logik
- Wetter-API Integration
- Müllabfuhr-Kalender

**M4 – Tests & Dokumentation** ⏸️ Geplant
- Unit & Integrationstests
- Stabilitätstests
- Finales Benutzerhandbuch

### Tech-Stack
- **Backend**: Python (Flask/FastAPI) oder Node.js (Express)
- **Frontend**: HTML/CSS/JavaScript (oder Vue/React)
- **MQTT-Broker**: mosquitto
- **Firmware**: C++ (Arduino IDE)
- **Datenbank**: SQLite oder PostgreSQL (für Protokolle)

---

## Verifikation (Tests/Checks)

### Geplante Tests

- [ ] **Unit Tests** – RFID-Erkennung, Reed-Sensor-Logik, Status-Management
- [ ] **Integrationstests** – ESP32 ↔ MQTT Broker ↔ Webanwendung
- [ ] **Stabilitätstests** – 72h Dauerlauf ohne kritische Fehler
- [ ] **Benutzer-Akzeptanztests** – Familie testet Bedienung
- [ ] **Sicherheits-Check** – MQTT verschlüsselt, Passwörter gehashed

### Verifikations-Checklist (vor Abgabe)
- [ ] Alle 11 Features sind dokumentiert
- [ ] Mindestens M2 & M3 funktionsfähig
- [ ] Wiki ist vollständig und konsistent
- [ ] Code ist kommentiert
- [ ] Keine kritischen Fehler unter normaler Nutzung

---

## KI-Einsatz

### Tools
- **GitHub Copilot** – Code-Generierung und Debugging
- **Copilot Chat** – Architektur-Beratung, Fehlersuche
- **Copilot Agents** – Wiki-Strukturierung, Dokumentation

### Unterstützte Aufgaben
- Systemarchitektur entwerfen
- MQTT-Kommunikation debuggen
- Feature-Spezifikationen schreiben
- Wiki-Struktur optimieren
- Code-Refactoring

### Verifizierung
- Alle AI-generierten Inhalte wurden manuell geprüft
- Technische Korrektheit durch Studentenverstand verifiziert
- Architektur-Entscheidungen wurden persönlich getroffen

---

## Lessons Learned

*Wird nach Projektabschluss gefüllt*

### Was hat gut funktioniert?
- (wird gefüllt)

### Was könnte verbessert werden?
- (wird gefüllt)

### Erkannte Muster & Best Practices
- (wird gefüllt)

---

## Zusammenfassung

Die Smarte Schlüsselbox zeigt, wie ein alltäglicher Gegenstand (Schlüssel) zum Smart-Home-Touchpoint für Personalisierung, Information und Sicherheit wird. Das Projekt kombiniert IoT-Hardware (ESP32, Sensoren) mit Web-Technologie und MQTT-Kommunikation – ein praxisnahes Beispiel für moderne eingebettete Systeme.

**Status:** ⏳ **M4 (Fast fertig)** – Projekt beinahe abgeschlossen, letzte Validierung läuft  
**Abgabe:** [Semesterende 2026]  
**Dokumentation:** [Wiki](https://github.com/M1ch1111/Hausautomatation-Embedded-Systems/wiki) | [Code](https://github.com/M1ch1111/Hausautomatation-Embedded-Systems)