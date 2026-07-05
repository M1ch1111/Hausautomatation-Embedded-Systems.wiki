# Glossar – Fachbegriffe & Definitionen

## Hardware & Sensoren

### ESP32 NodeMCU
Microcontroller mit WiFi/Bluetooth Konnektivität, GPIO-Pins und Arduino-Kompatibilität. Im Projekt: Zentrale Datenerfassungseinheit in der Schlüsselbox.

### Raspberry Pi
Single-Board-Computer auf Linux/Debian-Basis. Im Projekt: Host für Webanwendung und MQTT-Broker, zentrale Intelligenz.

### Lochrasterplatine
Leiterplatte mit durchgehenden Löchern zur Bestückung mit elektronischen Bauteilen (hier: verlötet, nicht gesteckt). Nicht zu verwechseln mit einem Breadboard (Steckbrett).

### RFID (Radio Frequency Identification)
Funktechnik zur kontaktlosen Identifikation von Objekten. In diesem Projekt: Erkennung von Schlüsseln über RFID-Tags.

### NFC (Near Field Communication)
Kurzstrecken-Funktechnik (ISO 14443-A Standard), ähnlich RFID, aber für nähere Distanzen optimiert.

### Reed-Sensor / Magnetschalter
Mechanischer Schalter, der bei Annäherung eines Magneten kontaktlos auslöst. Hier: Erkennung, ob die Haustür offen oder geschlossen ist.

### GPIO (General Purpose Input/Output)
Allzweck-Ein/Ausgabepins eines Mikrocontrollers zur Verbindung mit Sensoren und Ausgabegeräten.

### I2C (Inter-Integrated Circuit)
Daten-Kommunikationsprotokoll zwischen Mikrocontrollern und Peripherie-Komponenten. Verwendet für: LCD Display.

### SPI (Serial Peripheral Interface)
Hochgeschwindigkeits-Kommunikationsprotokoll für synchrone Datenübertragung. Verwendet für: RFID-Lesegerät.

## Software & Systeme

### Smart Home
Vernetztes Wohnungssystem, das Geräte automatisiert steuert (Heizung, Beleuchtung, Sicherheit, etc.). Hier: Personalisierung basierend auf erkanntem Nutzer.

### Webanwendung
Benutzerdefinierbares Softwaresystem, das im Browser ausgeführt wird und die Schlüsselbox überwacht/steuert. Läuft auf dem Raspberry Pi.

### Dashboard
Web-basierte Benutzeroberfläche zur Überwachung und Steuerung der Schlüsselbox. Zeigt Live-Status, Nutzer, Warnungen an.

### MQTT (Message Queuing Telemetry Transport)
Leichtgewichtiges IoT-Protokoll für asynchrone Kommunikation zwischen Geräten. Im Projekt: Verbindung ESP32 ↔ Webanwendung.

### MQTT-Topic
Nachrichtenkanal in MQTT, über den Publisher Daten versenden und Subscriber diese empfangen (z.B. `schluesselbox/tuer`).

### MQTT-Broker
Zentraler Message-Router in einem MQTT-System. Im Projekt: mosquitto auf dem Raspberry Pi.

### WebSocket
Protokoll für bidirektionale Kommunikation zwischen Browser und Server über eine persistente Verbindung. Für Echtzeit-Updates im Dashboard.

## Projekt-Spezifisch

### Personalisierung
Automatische Anpassung von Smart-Home-Einstellungen (Heizung, Licht, etc.) basierend auf identifiziertem Nutzer.

### Nutzer-Erkennung
Automatische Bestimmung, welche Person die Schlüsselbox benutzt (via RFID-Erkennung).

### Schlüsselerkennung
Erkennung, ob und welche Schlüssel in der Box vorhanden sind (via RFID/Reed-Sensor).

### Tagesinformationen
Bereitstellung von zeitgebundenen, persönlichen Informationen wie Wetter, Müllabfuhr-Termine, etc.

### Audit-Trail / Protokollierung
Systematische Erfassung aller Zugriffe und Status-Änderungen in einer Datenbank für Nachverfolgung und Debugging.

### Feature
Zusammengefasste Funktionalität des Systems (z.B. "Warnung vor Schlüsselvergessen" = F05). Dokumentiert mit Anforderungen und Akzeptanzkriterien.

### Meilenstein (M)
Größere Projektphase mit klaren Zielen (z.B. M1: Planung, M2: Hardware-Prototyp, M3: Personalisierung, M4: Tests & Dokumentation).
