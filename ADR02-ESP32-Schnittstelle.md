# ADR02: Warum ESP32 als Kommunikationsschnittstelle statt direkt am Raspberry Pi?

**Status:** ✅ **Akzeptiert**  
**Bezug:** Hardware-Architektur, räumliche Verteilung  
**Datum der Entscheidung:** `[ Hier eintragen ]`

---

## Kontext

Sensoren sitzen in der Schlüsselbox in einem Raum. Der Raspberry Pi mit Webanwendung und MQTT-Broker sitzt in einem anderen Raum. Es gibt verschiedene Wege, die Sensoren ans System anzubinden.

### Problem
`[ Weitere Kontext-Details hier eintragen ]`

---

## Entscheidung

`[ ESP32 als Vermittler oder direkt am Pi? Explizit beschreiben. ]`

---

## Begründung

- `[ Grund 1 - warum diese Lösung? ]`
- `[ Grund 2 ]`
- `[ Grund 3 ]`

---

## Alternativen (überlegt, aber verworfen)

### Alternative 1: Direkt GPIO-Kabel vom Pi zur Box
`[ Warum nicht? ]`

### Alternative 2: Nur Raspberry Pi ohne ESP
`[ Warum nicht? ]`

### Alternative 3: `[ Weitere Option ]`
`[ Warum nicht? ]`

---

## Trade-offs

### ✅ Positiv
- `[ Flexibilität ]`
- `[ Wartbarkeit ]`
- `[ Erweiterbarkeit ]`

### ⚠️ Negativ / Risiko
- `[ Zusätzliche Komponente ]`
- `[ Komplexere Kommunikation ]`
- `[ Weitere Risiken ]`

### 📝 Folgearbeit
- `[ Firmware für ESP ]`
- `[ MQTT-Konfiguration ]`
- `[ Weitere Aufgaben ]`

---

## Verweise

- [Komponenten.md - Funktionale Architektur](Komponenten.md#-funktionale-architektur--zusammenspiel)
- [Komponenten.md - ESP32 Erklärung](Komponenten.md#esp32-nodemcu-development-board-usb-c)

---

**← zurück zu** [Architektur-Entscheidungen](Architektur-Entscheidungen)
