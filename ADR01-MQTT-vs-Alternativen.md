# ADR01: Warum MQTT statt HTTP/REST oder Bluetooth?

**Status:** ✅ **Akzeptiert**  
**Bezug:** Kommunikation zwischen ESP32 und Raspberry Pi  
**Datum der Entscheidung:** `[ Hier eintragen ]`

---

## Kontext

Sensoren in der Box müssen regelmäßig Daten an den Raspberry Pi übertragen (RFID-IDs, Reed-Sensor-Status). Der Pi muss auch Befehle zurück an die Box senden (Display-Inhalte). Es gibt mehrere Möglichkeiten der Kommunikation.

### Problem
`[ Weitere Kontext-Details hier eintragen ]`

---

## Entscheidung

`[ Welche Technologie/Protokoll wurde gewählt? Explizit beschreiben. ]`

---

## Begründung

- `[ Grund 1 - warum diese Lösung? ]`
- `[ Grund 2 ]`
- `[ Grund 3 ]`

---

## Alternativen (überlegt, aber verworfen)

### Alternative 1: REST/HTTP
`[ Warum nicht? ]`

### Alternative 2: Bluetooth
`[ Warum nicht? ]`

### Alternative 3: `[ Weitere Option ]`
`[ Warum nicht? ]`

---

## Trade-offs

### ✅ Positiv
- `[ Vorteil 1 ]`
- `[ Vorteil 2 ]`

### ⚠️ Negativ / Risiko
- `[ Nachteil oder Herausforderung 1 ]`
- `[ Nachteil oder Herausforderung 2 ]`

### 📝 Folgearbeit
- `[ Aufgabe 1 ]`
- `[ Aufgabe 2 ]`

---

## Verweise

- [Komponenten.md - Software & Technologie-Stack](Komponenten.md)
- [Software.md - MQTT Sektion](Software.md#-mqtt-message-queuing-telemetry-transport)

---

**← zurück zu** [Architektur-Entscheidungen](Architektur-Entscheidungen)
