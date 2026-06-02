# Software & Technologie-Stack

Übersicht der Software und Technologien, die in der Smarten Schlüsselbox verwendet werden.

---

## 🏠 Home Assistant

**Plattform für Smart-Home-Automatisierung**

- **Lauf-Ort**: Raspberry Pi (in anderem Raum)
- **Hauptaufgaben**:
  - Zentrale Hub für Smart-Home-Geräte (Heizung, Licht, Rollläden, etc.)
  - MQTT-Broker und Message-Handler
  - Verarbeitung von Sensordaten aus der Schlüsselbox
  - Automation basierend auf erkanntem Nutzer
  - Speicherung und Protokollierung von Ereignissen
  
- **Was Home Assistant tut**:
  - Empfängt MQTT-Nachrichten vom ESP (RFID-ID, Reed-Sensor-Status)
  - Identifiziert den Nutzer anhand der RFID-ID
  - Entscheidet: Welche Einstellungen passen zu dieser Person?
  - Sendet Befehle an Smart-Home-Geräte (z.B. "Heizung auf 21°C für Michael")
  - Sendet Display-Inhalte per MQTT an ESP (Wetter, Müllabfuhr, Warnungen)
  - Protokolliert alle Zugriffe und Fehler
  
- **Konfiguration**: YAML-basiert, einfach zu erweitern

---

## 🔗 MQTT (Message Queuing Telemetry Transport)

**Leichtgewichtiges Messaging-Protokoll für IoT-Kommunikation**

- **Was ist MQTT?**
  - Publish-Subscribe Protokoll über WiFi
  - Ideal für verteilte Sensoren und Aktuatoren
  - Zuverlässige asynchrone Kommunikation
  
- **Broker**: Home Assistant hat einen eingebauten MQTT-Broker (oder `mosquitto`)

- **Topics in unserem System**:
  - `home/schluesselbox/rfid` → RFID-ID vom ESP
    - Payload: z.B. `"1A2B3C4D5E6F"` (eindeutige Schlüssel-ID)
  - `home/schluesselbox/reed` → Schlüssel-Status vom ESP
    - Payload: z.B. `"present"` oder `"missing"`
  - `home/schluesselbox/display` → Display-Befehle vom Raspberry Pi an ESP
    - Payload: z.B. `{"text": "⚠️ Schlüssel vergessen!", "color": "red"}`

- **Datenfluss**:
  ```
  ESP32 (Publisher)
    ↓
  MQTT Topics (home/schluesselbox/*)
    ↓
  Raspberry Pi (Subscriber)
  
  Raspberry Pi (Publisher)
    ↓
  MQTT Topics (home/schluesselbox/display)
    ↓
  ESP32 (Subscriber)
  ```

---

## 💻 ESP32 Firmware

**Eingebettete Software auf dem ESP32 Microcontroller**

- **Programmiersprache**: C++ (Arduino IDE)

- **Hauptaufgaben**:
  - Sensor-Erfassung: Fragt alle paar Sekunden RFID und Reed-Sensor ab
  - Datensammlung: Speichert und validiert die Sensordaten
  - WiFi-Verbindung: Verbindet sich mit dem Heimnetzwerk
  - MQTT-Kommunikation: 
    - Veröffentlicht Sensor-Daten auf Topics
    - Abonniert Display-Commands vom Raspberry Pi
  - Display-Steuerung: Sendet Text und Farben zum LCD-Display (I2C)

- **Bibliotheken**:
  - `PubSubClient` → MQTT-Kommunikation
  - `Wire` → I2C für LCD-Display
  - `SPI` → SPI für RFID-Lesegerät
  
- **Sensor-Polling-Intervall**: Typisch alle 2-5 Sekunden

---

## 🐧 Raspberry Pi OS & Python

**Betriebssystem und Scripting**

- **OS**: Raspberry Pi OS (Debian-basiert)
- **Home Assistant**: Läuft darauf als Service

- **Optionale Python-Skripte**:
  - Zusätzliche Verarbeitung von Sensor-Daten
  - Datenbankzugriffe für Nutzer-Profile
  - Integration externer APIs (Wetter, Müllabfuhr-Kalender)
  - Logging und Monitoring

---

## 🔄 Datenfluss & Kommunikation

```
┌─────────────────────────────────────────────────────────┐
│ SCHLÜSSELBOX (ein Raum)                                 │
│                                                          │
│  ┌──────────────┐  ┌─────────────┐                     │
│  │ RFID Reader  │  │ Reed Sensor │                     │
│  └──────┬───────┘  └──────┬──────┘                     │
│         │ SPI             │ GPIO                       │
│         └────────┬────────┘                            │
│                  ▼                                      │
│         ┌─────────────────┐                            │
│         │  ESP32          │  ◄─ Lochrasterplatine     │
│         │  + Firmware     │                            │
│         └────────┬────────┘                            │
│                  │                                      │
│         I2C      ▼                                      │
│         ┌─────────────────┐                            │
│         │  LCD1602        │                            │
│         │  RGB Display    │                            │
│         └─────────────────┘                            │
│                  ▲                                      │
│                  │ WiFi / MQTT                         │
└──────────────────┼──────────────────────────────────────┘
                   │
    ┌──────────────▼──────────────┐
    │ MQTT Broker / Netzwerk      │
    │ (WiFi, MQTT Topics)         │
    └──────────────┬──────────────┘
                   │ WiFi / MQTT
                   ▼
┌─────────────────────────────────────────────────────────┐
│ ANDERER RAUM                                            │
│                                                          │
│  ┌──────────────────────────────┐                      │
│  │ Raspberry Pi                 │                      │
│  │ + Home Assistant             │                      │
│  │                              │                      │
│  │ ├─ MQTT Subscriber           │                      │
│  │ │  (liest: rfid, reed)       │                      │
│  │ │                            │                      │
│  │ ├─ Automation Engine         │                      │
│  │ │  (Nutzer-Erkennung,       │                      │
│  │ │   Entscheidungslogik)      │                      │
│  │ │                            │                      │
│  │ ├─ MQTT Publisher            │                      │
│  │ │  (sendet: display)         │                      │
│  │ │                            │                      │
│  │ └─ Smart-Home Integration    │                      │
│  │    (steuert andere Geräte)   │                      │
│  └──────────────────────────────┘                      │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 🔐 Sicherheit & Zuverlässigkeit

- **WiFi-Verschlüsselung**: WPA2/WPA3 für Netzwerk-Verbindung
- **MQTT ohne Authentication** (lokal im Heimnetz - optional mit Passwort erweiterbar)
- **Fehlerbehandlung**: 
  - ESP versucht automatisch WiFi-Verbindung zu reestablishen
  - Home Assistant protokolliert alle Fehler
  - Fallback bei MQTT-Verbindungsverlust
- **Daten-Speicherung**: Home Assistant speichert Logs mit allen Zugriffen

---

## 📝 Technologie-Entscheidungen

| Technologie | Warum? |
|---|---|
| **Home Assistant** | Etablierte IoT-Platform, einfach erweiterbar, große Community |
| **MQTT** | Zuverlässig, energie-effizient für IoT, dezentrales Design |
| **ESP32** | WiFi/Bluetooth, GPIO-Pins, Arduino-kompatibel, günstig |
| **Raspberry Pi** | Leistung für Home Assistant, viele GPIO-Pins, etabliert |
| **I2C für Display** | Nur 2 Drähte nötig, einfach zu implementieren |
| **SPI für RFID** | Schneller als I2C, ideal für Sensor-Erfassung |

---
