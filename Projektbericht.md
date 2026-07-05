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
- **Zentrale (anderer Raum)**: Raspberry Pi 5 mit Docker-Containern (Dashboard, MQTT-Broker, Home Assistant)
- **Kommunikation**: WiFi/MQTT zwischen ESP32 und Raspberry Pi
- **Interface**: Browser-basiertes Dashboard auf Raspberry Pi

### Komponenten
| Komponente | Funktion |
|---|---|
| ESP32 NodeMCU | Zentrale Datenerfassung (Sensoren, WiFi/MQTT) |
| RFID-Lesegerät (13,56 MHz) | Erkennung von bis zu 5 Schlüsseln |
| Reed-Sensor | Erkennung, ob Haustür offen/geschlossen ist |
| LCD1602 RGB Display | Anzeige von Wetter, Müll, Status und Warnungen |
| Raspberry Pi 5 | Host für Dashboard, MQTT-Broker und Home Assistant (Docker) |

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
| MQTT statt proprietärem Protokoll | Zuverlässig, energie-effizient, IoT-Standard |
| ESP32 statt direkt Raspberry Pi | WiFi/BLE, GPIO-Pins, Arduino-kompatibel, günstig |
| RFID statt NFC | Größere Reichweite (0-60mm), zuverlässiger |
| Eigenes Dashboard + Home Assistant | Dashboard für Kernlogik, Home Assistant als Smart-Home-Bridge |
| Docker auf Raspberry Pi 5 | Isolierte Services, einfaches Deployment, reproduzierbar |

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
- [x] Unit & Integrationstests für kritische Logik
- [x] Stabilitäts-Tests (mehrere Tage Dauerbetrieb)
- [x] Projektbericht & Wiki-Dokumentation
- [ ] Remote-Überwachung (F10) fertigstellen
- [ ] Protokollierung / Audit-Trail (F11) fertigstellen
- [ ] Live-Demo & Abnahme vorbereiten


### Tech-Stack
- **Firmware**: C++ (Arduino IDE) mit PubSubClient, Wire, SPI
- **MQTT-Broker**: Mosquitto (Docker-Container auf Raspberry Pi 5)
- **Dashboard**: Webanwendung (Docker-Container auf Raspberry Pi 5)
- **Smart-Home-Integration**: Home Assistant (Docker-Container auf Raspberry Pi 5)
- **Deployment**: Docker Compose auf Raspberry Pi OS

---

## Verifikation (Tests/Checks)

### Geplante Tests

- [x] **Unit Tests** – RFID-Erkennung, Reed-Sensor-Logik, Status-Management
- [x] **Integrationstests** – ESP32 ↔ MQTT Broker ↔ Dashboard
- [x] **Stabilitätstests** – 72h Dauerlauf ohne kritische Fehler
- [x] **Benutzer-Akzeptanztests** – Familie testet Bedienung
- [ ] **Sicherheits-Check** – MQTT-Authentifizierung (optional, lokal im Heimnetz)

### Verifikations-Checklist (vor Abgabe)
- [x] Alle 11 Features sind dokumentiert
- [x] Mindestens M2 & M3 funktionsfähig
- [x] Wiki ist vollständig und konsistent
- [x] Code ist kommentiert
- [x] Keine kritischen Fehler unter normaler Nutzung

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
- Technische Korrektheit durch manuelle Tests und Code-Review verifiziert
- Architektur-Entscheidungen wurden persönlich getroffen

---

## Lessons Learned

### Was hat gut funktioniert?
- **MQTT-basierte Architektur**: Die Publish/Subscribe-Kommunikation zwischen ESP32 und Raspberry Pi erwies sich als zuverlässig und einfach zu debuggen (z.B. mit MQTT Explorer)
- **Docker-basiertes Deployment**: Durch Docker-Container auf dem Raspberry Pi konnten MQTT-Broker, Dashboard und Home Assistant sauber voneinander getrennt und einfach verwaltet werden
- **Räumliche Trennung (ESP32 + Pi)**: Die Entscheidung, die Sensorik (ESP32) von der Intelligenz (Raspberry Pi) räumlich zu trennen, hat sich bewährt – kompakte Box, flexible Aufstellung
- **KI-gestützte Entwicklung**: GitHub Copilot hat insbesondere bei Dokumentation, Wiki-Strukturierung und Boilerplate-Code erheblich Zeit gespart
- **Wiki-first Dokumentation**: Das parallele Dokumentieren während der Entwicklung hat dafür gesorgt, dass die Dokumentation am Ende nicht als Last empfunden wurde

### Was könnte verbessert werden?
- **Bus-Blockierung durch RFID-Reader**: Ein Problem, das in Zukunft behoben werden muss, ist, dass sich mehrere RFID-Reader auf dem I2C/SPI-Bus gegenseitig blockieren können, was die Code-Ausführung verlangsamt.
- **Performance**: Die Performance (z.B. Ladezeiten oder Reaktionsgeschwindigkeit) könnte noch weiter optimiert werden.
- **Konkretere Tech-Stack-Entscheidungen**: Einige technische Entscheidungen (z.B. Dashboard-Framework) wurden erst spät getroffen – frühere Festlegung hätte Nacharbeit gespart
- **Feature-Tracking im Wiki**: Die Status-Updates im Wiki (Feature-Status, Akzeptanzkriterien) wurden nicht immer zeitnah aktualisiert, was zu Inkonsistenzen führte

### Erkannte Muster & Best Practices
- **ADRs frühzeitig schreiben**: Architecture Decision Records haben geholfen, Entscheidungen nachvollziehbar zu dokumentieren und bei der Präsentation zu begründen
- **MQTT für IoT**: MQTT ist ideal für verteilte Sensorsysteme – leichtgewichtig, zuverlässig, gut tooling-unterstützt
- **Docker für Embedded Linux**: Container vereinfachen das Deployment erheblich und ermöglichen reproduzierbare Setups
- **Home Assistant als Bridge**: Statt alle Smart-Home-Integrationen selbst zu programmieren, kann Home Assistant gezielt als Brücke zu Smart-Home-Geräten eingesetzt werden

---

## Zusammenfassung

Die Smarte Schlüsselbox zeigt, wie ein alltäglicher Gegenstand (Schlüssel) zum Smart-Home-Touchpoint für Personalisierung, Information und Sicherheit wird. Das Projekt kombiniert IoT-Hardware (ESP32, Sensoren) mit Docker-basierter Infrastruktur (Dashboard, MQTT-Broker, Home Assistant) auf einem Raspberry Pi 5 – ein praxisnahes Beispiel für moderne eingebettete Systeme.

**Status:** ⏳ **M4 (Fast fertig)** – Projekt beinahe abgeschlossen, F10 & F11 als Future Work geplant, Demo wird vorbereitet  
**Abgabe:** Juli 2026  
**Dokumentation:** [Wiki](https://github.com/M1ch1111/Hausautomatation-Embedded-Systems/wiki) | [Code](https://github.com/M1ch1111/Hausautomatation-Embedded-Systems)