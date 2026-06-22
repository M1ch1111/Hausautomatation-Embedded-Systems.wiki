# ADR01: Warum MQTT statt HTTP/REST oder Bluetooth?

**Status:** ✅ **Akzeptiert**  
**Bezug:** Kommunikation zwischen ESP32 und Raspberry Pi  
**Datum der Entscheidung:** Juni 2026

---

## Kontext

Sensoren in der Schlüsselbox (RFID-Lesegerät, Reed-Sensor) müssen regelmäßig Daten an den Raspberry Pi übertragen. Gleichzeitig muss der Pi Befehle zurück an das LCD-Display der Box senden (z.B. Wetter, Müllabfuhr, Warnungen). Es gibt mehrere Möglichkeiten der Kommunikation, insbesondere da die Komponenten räumlich getrennt sind.

### Problem
Die Kommunikation muss asynchron, zuverlässig und leichtgewichtig sein. Polling über HTTP von der Box zum Pi oder umgekehrt erzeugt Overhead und ist schwerfällig für eventbasierte Aktionen (z.B. Tür wird sofort geöffnet).

---

## Entscheidung

Wir verwenden **MQTT (Message Queuing Telemetry Transport)** über WiFi als zentrales Kommunikationsprotokoll. Der Raspberry Pi hostet den MQTT-Broker (z.B. mosquitto), und der ESP32 in der Box agiert als Publisher für Sensor-Daten und Subscriber für Display-Befehle.

---

## Begründung

- **Leichtgewichtig und schnell:** MQTT ist speziell für IoT und Microcontroller entwickelt und hat sehr geringen Overhead.
- **Event-basiert:** Das Publish/Subscribe-Modell passt perfekt zu Sensordaten. Die Webanwendung reagiert sofort auf neue Nachrichten, anstatt den ESP32 ständig abzufragen.
- **Zuverlässigkeit:** Bei kurzfristigen WLAN-Abbrüchen können Nachrichten über Quality of Service (QoS) sicher zugestellt werden.

---

## Alternativen (überlegt, aber verworfen)

### Alternative 1: REST/HTTP
HTTP ist zustandslos und primär für Request-Response ausgelegt. Für Sensordaten müssten Pi oder ESP ständiges Polling betreiben. Das verbraucht Ressourcen und erhöht die Latenz (z.B. beim Erkennen der Türöffnung).

### Alternative 2: Bluetooth (BLE)
Bluetooth ist für kurze Distanzen geeignet, aber anfällig für Abbrüche durch Wände hindurch. Da Pi und Box in unterschiedlichen Räumen stehen, ist WiFi die stabilere und reichweitenstärkere Lösung.

---

## Trade-offs

### ✅ Positiv
- Nahezu Echtzeit-Kommunikation
- Sehr ressourcenschonend für den ESP32
- Einfach zu debuggen (z.B. mit MQTT Explorer)

### ⚠️ Negativ / Risiko
- Setzt eine stabile WiFi-Verbindung voraus
- Zusätzliche Komponente (MQTT-Broker) muss auf dem Raspberry Pi installiert und gewartet werden

### 📝 Folgearbeit
- MQTT-Broker absichern (optional Benutzer/Passwort konfigurieren)
- Fallback-Logik im ESP32 bei Verbindungsverlust implementieren

---

## Verweise

- [Komponenten.md - Software & Technologie-Stack](Komponenten.md)
- [Software.md - MQTT Sektion](Software.md#-mqtt-message-queuing-telemetry-transport)

---

**← zurück zu** [Architektur-Entscheidungen](Architektur-Entscheidungen.md)
