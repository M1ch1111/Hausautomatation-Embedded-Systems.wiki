# Architektur-Entscheidungen (ADRs)

Dokumentation der wichtigsten technischen Entscheidungen und deren Begründungen.

---

## ADR01: Warum MQTT statt direkter HTTP/REST oder Bluetooth?

**Status:** `[ ]` (Vorgeschlagen | Akzeptiert | Abgelöst)  
**Bezug:** Kommunikation zwischen ESP32 und Raspberry Pi

### Kontext

Sensoren in der Box müssen regelmäßig Daten an den Raspberry Pi übertragen (RFID-IDs, Reed-Sensor-Status). Der Pi muss auch Befehle zurück an die Box senden (Display-Inhalte). Es gibt mehrere Möglichkeiten der Kommunikation.

### Entscheidung

`[ Hier später eintragen: Welche Technologie/Protokoll wurde gewählt? ]`

### Begründung

- `[ Grund 1 - warum diese Lösung? ]`
- `[ Grund 2 ]`
- `[ Grund 3 ]`

### Alternativen (überlegt, aber verworfen)

- **Alternative 1**: `[ z.B. REST/HTTP - Warum nicht? ]`
- **Alternative 2**: `[ z.B. Bluetooth - Warum nicht? ]`
- **Alternative 3**: `[ z.B. weitere Optionen ]`

### Trade-offs

- **positiv**: `[ Vorteile der Lösung ]`
- **negativ/Risiko**: `[ Nachteile oder Herausforderungen ]`
- **Folgearbeit**: `[ Welche Aufgaben entstehen daraus? ]`

### Verweise

- [Komponenten.md - Software & Technologie-Stack](Software.md)
- [Software.md - MQTT Sektion](Software.md#-mqtt-message-queuing-telemetry-transport)

---

## ADR02: Warum ESP32 als Kommunikationsschnittstelle statt direkt am Raspberry Pi?

**Status:** `[ ]` (Vorgeschlagen | Akzeptiert | Abgelöst)  
**Bezug:** Hardware-Architektur, räumliche Verteilung

### Kontext

Sensoren sitzen in der Schlüsselbox in einem Raum. Der Raspberry Pi mit Home Assistant sitzt in einem anderen Raum. Es gibt verschiedene Wege, die Sensoren ans System anzubinden.

### Entscheidung

`[ Hier später eintragen: ESP32 als Vermittler oder direkt am Pi? ]`

### Begründung

- `[ Grund 1 - warum diese Lösung? ]`
- `[ Grund 2 ]`
- `[ Grund 3 ]`

### Alternativen (überlegt, aber verworfen)

- **Alternative 1**: `[ z.B. Direkt GPIO-Kabel vom Pi zur Box - Warum nicht? ]`
- **Alternative 2**: `[ z.B. Nur Raspberry Pi ohne ESP - Warum nicht? ]`
- **Alternative 3**: `[ z.B. weitere Optionen ]`

### Trade-offs

- **positiv**: `[ Flexibilität, Wartbarkeit, Erweiterbarkeit? ]`
- **negativ/Risiko**: `[ Zusätzliche Komponente, komplexere Kommunikation? ]`
- **Folgearbeit**: `[ Firmware für ESP, MQTT-Konfiguration, etc. ]`

### Verweise

- [Komponenten.md - Funktionale Architektur](Komponenten.md#-funktionale-architektur--zusammenspiel)
- [Komponenten.md - ESP32 Erklärung](Komponenten.md#esp32-nodemcu-development-board-usb-c)

---

## ADR03: Warum Lochrasterplatine (verlötet) statt Steckbrett für Prototyp?

**Status:** `[ ]` (Vorgeschlagen | Akzeptiert | Abgelöst)  
**Bezug:** Hardware-Integration, Zuverlässigkeit

### Kontext

Alle Sensoren, das Display und der ESP müssen miteinander verbunden werden. Es gibt unterschiedliche Grade der Dauerhaftigkeit und Zuverlässigkeit.

### Entscheidung

`[ Hier später eintragen: Lochrasterplatine verlötet oder andere Lösung? ]`

### Begründung

- `[ Grund 1 - warum diese Lösung? ]`
- `[ Grund 2 ]`
- `[ Grund 3 ]`

### Alternativen (überlegt, aber verworfen)

- **Alternative 1**: `[ z.B. Steckbrett ohne Löten - Warum nicht? ]`
- **Alternative 2**: `[ z.B. Professionelle PCB - Warum nicht? ]`
- **Alternative 3**: `[ z.B. weitere Optionen ]`

### Trade-offs

- **positiv**: `[ Stabilität, Zuverlässigkeit, Dauerhaftigkeit? ]`
- **negativ/Risiko**: `[ Schwer zu ändern, Zeitaufwand zum Löten? ]`
- **Folgearbeit**: `[ Löt-Arbeiten, Verdrahtungsplan, etc. ]`

### Verweise

- [Komponenten.md - Jumper Kabel & Lochrasterplatine](Komponenten.md#diverse-jumper-kabel)

---

## ADR04: Warum räumlich verteilt (Box in Raum A, Raspberry Pi in Raum B)?

**Status:** `[ ]` (Vorgeschlagen | Akzeptiert | Abgelöst)  
**Bezug:** Architektur, Platzierung der Hardware

### Kontext

Die Schlüsselbox muss zentral zugänglich sein (typisch Eingangsbereich). Home Assistant könnte überall stehen (in der Box oder in anderem Raum). Es gibt verschiedene Ansätze.

### Entscheidung

`[ Hier später eintragen: Raspberry Pi in anderem Raum oder in/bei der Box? ]`

### Begründung

- `[ Grund 1 - warum diese Lösung? ]`
- `[ Grund 2 ]`
- `[ Grund 3 ]`

### Alternativen (überlegt, aber verworfen)

- **Alternative 1**: `[ z.B. Alles in der Box - Warum nicht? ]`
- **Alternative 2**: `[ z.B. weitere Optionen ]`

### Trade-offs

- **positiv**: `[ Modulare Struktur, einfachere Box-Konstruktion? ]`
- **negativ/Risiko**: `[ WiFi-Abhängigkeit, latency? ]`
- **Folgearbeit**: `[ WiFi-Stabilität prüfen, Fallback-Szenarien? ]`

### Verweise

- [Komponenten.md - Funktionale Architektur](Komponenten.md#-funktionale-architektur--zusammenspiel)

---

## ADR05: [Weitere Entscheidung - Titel hier eintragen]

**Status:** `[ ]` (Vorgeschlagen | Akzeptiert | Abgelöst)  
**Bezug:** `[ z.B. Kategorie ]`

### Kontext

`[ Ausgangslage oder Problem ]`

### Entscheidung

`[ Gewählte Lösung ]`

### Begründung

- `[ Grund 1 ]`
- `[ Grund 2 ]`
- `[ Grund 3 ]`

### Alternativen (überlegt, aber verworfen)

- **Alternative 1**: `[ Warum nicht? ]`
- **Alternative 2**: `[ Warum nicht? ]`

### Trade-offs

- **positiv**: `[ Vorteile ]`
- **negativ/Risiko**: `[ Nachteile oder Risiken ]`
- **Folgearbeit**: `[ Aufgaben ]`

### Verweise

- `[ Relevante Seiten ]`

---

## Zusammenfassung

| ADR | Entscheidung | Status | Auswirkung |
|---|---|---|---|
| ADR01 | MQTT vs. Alternativen | `[ ]` | Kommunikations-Protokoll |
| ADR02 | ESP32 als Schnittstelle | `[ ]` | Hardware-Architektur |
| ADR03 | Lochrasterplatine verlötet | `[ ]` | Integration & Zuverlässigkeit |
| ADR04 | Räumlich verteilt | `[ ]` | Platzierung & Modularität |
| ADR05 | `[ Weitere... ]` | `[ ]` | `[ ]` |

---
