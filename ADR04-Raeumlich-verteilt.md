# ADR04: Warum räumlich verteilt (Box in Raum A, Raspberry Pi in Raum B)?

**Status:** ✅ **Akzeptiert**  
**Bezug:** Architektur, Platzierung der Hardware  
**Datum der Entscheidung:** `[ Hier eintragen ]`

---

## Kontext

Die Schlüsselbox muss zentral zugänglich sein (typisch Eingangsbereich). Die Webanwendung mit MQTT-Broker könnte überall stehen (in der Box oder in anderem Raum). Es gibt verschiedene Ansätze der räumlichen Verteilung.

### Problem
`[ Weitere Kontext-Details hier eintragen ]`

---

## Entscheidung

`[ Raspberry Pi in anderem Raum oder in/bei der Box? Explizit beschreiben. ]`

---

## Begründung

- `[ Grund 1 - warum diese Lösung? ]`
- `[ Grund 2 ]`
- `[ Grund 3 ]`

---

## Alternativen (überlegt, aber verworfen)

### Alternative 1: Alles in der Box
`[ Warum nicht? ]`

### Alternative 2: Alles am Raspberry Pi
`[ Warum nicht? ]`

### Alternative 3: `[ Weitere Option ]`
`[ Warum nicht? ]`

---

## Trade-offs

### ✅ Positiv
- `[ Modulare Struktur ]`
- `[ Einfachere Box-Konstruktion ]`
- `[ Weitere Vorteile ]`

### ⚠️ Negativ / Risiko
- `[ WiFi-Abhängigkeit ]`
- `[ Netzwerk-Latenz ]`
- `[ Weitere Risiken ]`

### 📝 Folgearbeit
- `[ WiFi-Stabilität testen ]`
- `[ Fallback-Szenarien evaluieren ]`
- `[ Weitere Aufgaben ]`

---

## Verweise

- [Komponenten.md - Funktionale Architektur](Komponenten.md#-funktionale-architektur--zusammenspiel)
- [Komponenten.md - Raspberry Pi Erklärung](Komponenten.md#raspberry-pi-5-2gb-ram)
- [Komponenten.md - ESP32 Erklärung](Komponenten.md#esp32-nodemcu-development-board-usb-c)

---

**← zurück zu** [Architektur-Entscheidungen](Architektur-Entscheidungen)
