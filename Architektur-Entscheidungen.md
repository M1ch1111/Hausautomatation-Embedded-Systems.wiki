# Architektur-Entscheidungen (ADRs)

Übersicht der akzeptierten technischen Entscheidungen und ihrer Begründungen.

---

## 📋 Alle Architektur-Entscheidungen

| # | Entscheidung | Status | Bezug | Details |
|---|---|---|---|---|
| **ADR01** | Warum MQTT statt HTTP/REST/Bluetooth? | ✅ Akzeptiert | Kommunikation | [→ ADR01](ADR01-MQTT-vs-Alternativen) |
| **ADR02** | Warum ESP32 als Kommunikationsschnittstelle? | ✅ Akzeptiert | Hardware-Architektur | [→ ADR02](ADR02-ESP32-Schnittstelle) |
| **ADR03** | Warum Lochrasterplatine verlötet statt Steckbrett? | ✅ Akzeptiert | Integration & Zuverlässigkeit | [→ ADR03](ADR03-Lochrasterplatine) |
| **ADR04** | Warum räumlich verteilt (Box + Pi in anderem Raum)? | ✅ Akzeptiert | Platzierung & Modularität | [→ ADR04](ADR04-Raeumlich-verteilt.md) |
| **ADR05** | Warum eigene Webanwendung statt Home Assistant? | ✅ Akzeptiert | Software-Architektur | [→ ADR05](ADR05-Webanwendung-vs-Home-Assistant.md) |
| **ADR06** | Warum RFID statt Kamera oder NFC? | ✅ Akzeptiert | Hardware, Sensoren | [→ ADR06](ADR06-RFID-Erkennung.md) |

---

## 🔗 Detaillierte ADRs

- **[ADR01: MQTT vs. Alternativen](ADR01-MQTT-vs-Alternativen)** – Warum MQTT als Kommunikationsprotokoll?
- **[ADR02: ESP32 als Schnittstelle](ADR02-ESP32-Schnittstelle)** – Warum separate Microcontroller in der Box?
- **[ADR03: Lochrasterplatine](ADR03-Lochrasterplatine)** – Warum verlötete Verdrahtung statt Steckbrett?
- **[ADR04: Räumlich verteilt](ADR04-Raeumlich-verteilt.md)** – Warum Sensoren und Pi in verschiedenen Räumen?
- **[ADR05: Webanwendung statt Home Assistant](ADR05-Webanwendung-vs-Home-Assistant.md)** – Warum eine Custom App entwickelt wird.
- **[ADR06: RFID-Erkennung](ADR06-RFID-Erkennung.md)** – Warum RFID-Tags für die Personalisierung genutzt werden.

---
