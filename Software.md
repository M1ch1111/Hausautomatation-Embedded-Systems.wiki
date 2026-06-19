# Software & Technologie-Stack

Übersicht der Software und Technologien, die in der Smarten Schlüsselbox verwendet werden.

---

## 🏠 Webanwendung

**Zentrale Anwendung für Schlüsselbox-Verwaltung**

- **Lauf-Ort**: Raspberry Pi (in anderem Raum)
- **Zugriff**: Browser (HTTP/HTTPS)

- **Hauptaufgaben**:
  - MQTT-Kommunikation mit ESP32 (Sensor-Daten empfangen)
  - Verarbeitung von Sensor-Daten (RFID, Reed-Sensor)
  - Benutzerinterface für Browser
  - Benachrichtigungen und Warnungen
  - Datenspeicherung und Logging
  - Integration mit Smart-Home-Geräten (optional)
  
- **Was die Webanwendung tut**:
  - Empfängt MQTT-Nachrichten vom ESP (RFID-ID, Reed-Sensor-Status)
  - Identifiziert den Nutzer anhand der RFID-ID
  - Verarbeitet Logik: Welche Informationen sollen angezeigt werden?
  - Sendet Befehle per MQTT an ESP für Display (Text, Farbe)
  - Zeigt aktuelle Daten im Browser-Interface
  - Speichert Zugriffsprotokolle und Ereignisse
  - Optional: Steuert verbundene Smart-Home-Geräte
  
- **Frontend**: HTML/CSS/JavaScript oder Framework (React, Vue, etc.)
- **Backend**: Python Flask, Node.js, oder ähnlich
- **Konfiguration**: YAML/JSON oder Web-Konfigurationsseite

---

## 🔗 MQTT (Message Queuing Telemetry Transport)

**Leichtgewichtiges Messaging-Protokoll für IoT-Kommunikation**

- **Was ist MQTT?**
  - Publish-Subscribe Protokoll über WiFi
  - Ideal für verteilte Sensoren und Aktuatoren
  - Zuverlässige asynchrone Kommunikation
  
- **Broker**: Läuft auf dem Raspberry Pi (z.B. `mosquitto` oder eingebaut in Webanwendung)

- **Topics in unserem System**:

#### 📤 Vom ESP32 gesendet (Dashboard/Webanwendung hört zu):

| Topic | Beschreibung | Beispiel-Wert |
|---|---|---|
| `schluesselbox/status` | Status der Box | `normalbetrieb`, `alarm`, `stummgeschaltet_button` |
| `schluesselbox/tuer` | Tür offen/geschlossen (Reed-Sensor) | `offen`, `geschlossen` |
| `schluesselbox/platz_1/erkannt` ... `platz_5/erkannt` | Schlüssel erkannt (RFID) | `Papa`, `Mama`, `Kind1`, etc. |
| `schluesselbox/platz_1/entfernt` ... `platz_5/entfernt` | Schlüssel entfernt | (leere Payload) |

#### 📥 Vom Dashboard/Webanwendung gesendet (ESP32 hört zu):

| Topic | Beschreibung | Beispiel-Wert | Zweck |
|---|---|---|---|
| `schluesselbox/anfrage` | Status-Abfrage | `status_bitte` | Triggert sofortiges Senden aller Zustände vom ESP |
| `schluesselbox/wetter` | Wetter für LCD-Display | `Sonnig 24°C` | Anzeige auf LCD1602 |
| `schluesselbox/muell` | Müllabfuhr für LCD-Display | `Restmüll`, `Papiertonne` | Anzeige auf LCD1602 |

- **Datenfluss**:
  ```
  ESP32 (Publisher auf: status, tuer, platz_*/erkannt, platz_*/entfernt)
    ↓ WiFi/MQTT
  MQTT Broker auf Raspberry Pi
    ↓ 
  Webanwendung (Subscriber)
  
  Webanwendung (Publisher auf: anfrage, wetter, muell)
    ↓ WiFi/MQTT
  MQTT Broker auf Raspberry Pi
    ↓
  ESP32 (Subscriber, zeigt wetter/muell auf Display an)
  
  Webanwendung
    ↓ HTTP/WebSocket
  Browser User Interface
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

## 🐧 Raspberry Pi OS & Webanwendungs-Stack

**Betriebssystem und Webanwendung**

- **OS**: Raspberry Pi OS (Debian-basiert)
- **MQTT-Broker**: `mosquitto` oder ähnlich (läuft als Service)
- **Webanwendung**: Läuft als Service/Container

- **Backend-Optionen**:
  - Python (Flask, FastAPI)
  - Node.js (Express, etc.)
  - Andere Web-Frameworks
  
- **Frontend**:
  - HTML/CSS/JavaScript
  - Oder Framework (React, Vue, Angular, etc.)

- **Datenbank** (optional):
  - SQLite, PostgreSQL, oder ähnlich
  - Für Speicherung von Zugriffsprotokollen und Benutzer-Profilen

- **Integration mit MQTT**:
  - MQTT-Client-Library für die gewählte Sprache
  - Abonniert Topics vom ESP
  - Veröffentlicht Topics für Display-Befehle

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
    ┌──────────────▼──────────────────┐
    │ MQTT Broker (mosquitto)         │
    │ + WiFi-Netzwerk                 │
    │ (auf Raspberry Pi)              │
    └──────────────┬──────────────────┘
                   │ WiFi / MQTT
                   ▼
┌─────────────────────────────────────────────────────────┐
│ ANDERER RAUM                                            │
│                                                          │
│  ┌──────────────────────────────────┐                  │
│  │ Raspberry Pi                     │                  │
│  │ + Webanwendung                   │                  │
│  │                                  │                  │
│  │ ├─ MQTT Subscriber (Backend)     │                  │
│  │ │  (liest: rfid, reed)           │                  │
│  │ │                                │                  │
│  │ ├─ Verarbeitungslogik            │                  │
│  │ │  (Nutzer-Erkennung,           │                  │
│  │ │   Entscheidungen)              │                  │
│  │ │                                │                  │
│  │ ├─ MQTT Publisher                │                  │
│  │ │  (sendet: display)             │                  │
│  │ │                                │                  │
│  │ ├─ HTTP/WebSocket Server         │                  │
│  │ │  (Frontend für Browser)        │                  │
│  │ │                                │                  │
│  │ └─ Datenbank (optional)          │                  │
│  │    (Protokolle, Profile)         │                  │
│  └──────────────┬───────────────────┘                  │
│                 │                                       │
│            HTTP │                                       │
│                 ▼                                       │
│         ┌──────────────────┐                           │
│         │  Browser         │                           │
│         │  Web-Interface   │                           │
│         │  (für User)      │                           │
│         └──────────────────┘                           │
│                                                         │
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
| **Webanwendung** | Flexible, benutzerdefinierte Lösung statt bestehende Plattform |
| **MQTT** | Zuverlässig, energie-effizient für IoT, dezentrales Design |
| **ESP32** | WiFi/Bluetooth, GPIO-Pins, Arduino-kompatibel, günstig |
| **Raspberry Pi** | Leistung für Webanwendung, MQTT-Broker, viele GPIO-Pins |
| **I2C für Display** | Nur 2 Drähte nötig, einfach zu implementieren |
| **SPI für RFID** | Schneller als I2C, ideal für Sensor-Erfassung |

---
