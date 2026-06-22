# ADR02: Warum ESP32 als Kommunikationsschnittstelle statt direkt am Raspberry Pi?

**Status:** ✅ **Akzeptiert**  
**Bezug:** Hardware-Architektur, räumliche Verteilung  
**Datum der Entscheidung:** Juni 2026

---

## Kontext

Die Sensoren (RFID, Reed-Kontakt, Display) sitzen in der Schlüsselbox. Der Raspberry Pi, der die Webanwendung hostet, befindet sich in einem anderen Raum. Es gibt verschiedene Wege, die Sensoren an das Gesamtsystem anzubinden.

### Problem
Es ist unpraktisch, viele physische Kabel (für SPI, I2C, GPIO) quer durch die Wohnung von der Schlüsselbox zum Raspberry Pi zu verlegen. Zudem soll das System modular aufgebaut sein.

---

## Entscheidung

Ein **ESP32 NodeMCU Development Board** wird direkt in der Schlüsselbox verbaut und dient als lokale Kommunikationsschnittstelle. Alle Sensoren werden mit dem ESP32 verbunden, welcher die Rohdaten sammelt und per WiFi (über MQTT) an den Raspberry Pi sendet.

---

## Begründung

- **Räumliche Entkopplung:** Keine langen, fehleranfälligen Kabel für Sensoren durch die Wohnung nötig. Nur ein Stromkabel für die Box reicht aus.
- **Microcontroller-Stärken:** Der ESP32 ist ideal für harte Echtzeit-Abfragen (wie SPI für RFID) und verfügt über ausreichend GPIO-Pins.
- **Hardware-Kosten:** Der ESP32 ist extrem kostengünstig und bietet out-of-the-box WiFi-Integration.

---

## Alternativen (überlegt, aber verworfen)

### Alternative 1: Direkt GPIO-Kabel vom Pi zur Box
Lange Kabel für Bus-Systeme wie I2C oder SPI sind extrem störanfällig und haben strikte Längenbeschränkungen (meist nur wenige Zentimeter bis Meter). Dies würde nicht funktionieren, da der Pi in einem anderen Raum steht.

### Alternative 2: Nur Raspberry Pi (komplett in die Box bauen)
Der Raspberry Pi könnte theoretisch in die Schlüsselbox eingebaut werden. Das macht die Box aber unnötig groß, führt zu Wärmeproblemen und erschwert die Wartbarkeit.

---

## Trade-offs

### ✅ Positiv
- Hohe Flexibilität bei der Aufstellung der Schlüsselbox
- Modulare Hardware-Architektur (könnte künftig um weitere Boxen oder Sensoren in anderen Räumen erweitert werden)
- Zuverlässiges Hardware-Polling (ESP32 ist nicht durch ein Betriebssystem blockiert)

### ⚠️ Negativ / Risiko
- Zusätzlicher Code nötig (Firmware für den ESP32 in C++)
- Kommunikation über WiFi fügt eine potenzielle Fehlerquelle hinzu

### 📝 Folgearbeit
- ESP32-Firmware entwickeln und auf Robustheit (WLAN Reconnect) prüfen
- MQTT-Topics definieren und dokumentieren

---

## Verweise

- [Komponenten.md - Funktionale Architektur](Komponenten.md#-funktionale-architektur--zusammenspiel)
- [Komponenten.md - ESP32 Erklärung](Komponenten.md#esp32-nodemcu-development-board-usb-c)

---

**← zurück zu** [Architektur-Entscheidungen](Architektur-Entscheidungen.md)
