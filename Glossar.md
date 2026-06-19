# Glossar – Fachbegriffe & Definitionen

## Hardware & Sensoren

### RFID (Radio Frequency Identification)
Funktechnik zur kontaktlosen Identifikation von Objekten. In diesem Projekt: Erkennung von Schlüsseln über RFID-Tags.

### NFC (Near Field Communication)
Kurzstrecken-Funktechnik (ISO 14443-A Standard), ähnlich RFID, aber für nähere Distanzen optimiert.

### Reed-Sensor / Magnetschalter
Mechanischer Schalter, der bei Annäherung eines Magneten kontaktlos auslöst. Hier: Redundante Bestätigung von Schlüssel-Präsenz.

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

### MQTT
Message Queuing Telemetry Transport - Leichtgewichtiges IoT-Protokoll für asynchrone Kommunikation zwischen Geräten (z.B. ESP32 und Raspberry Pi).

## Projekt-Spezifisch

### Personalisierung
Automatische Anpassung von Smart-Home-Einstellungen (Heizung, Licht, etc.) basierend auf identifiziertem Nutzer.

### Nutzer-Erkennung
Automatische Bestimmung, welche Person die Schlüsselbox benutzt (z.B. über RFID-Karten oder NFC-Tags).

### Schlüsselerkennung
Erkennung, ob Schlüssel in der Box vorhanden sind (via RFID/Reed-Sensor).

### Tagesinformationen
Bereitsstellung von zeitgebundenen, persönlichen Informationen wie Wetter, Müllabfuhr-Termine, etc.

### Feature
Zusammengefasste Funktionalität des Systems, z.B. "Warnung vor Schlüsselverlust". Dokumentiert mit Anforderungen und Akzeptanzkriterien.

### Meilenstein (M)
Größere Projektphase mit klaren Zielen (z.B. M1: Planung, M2: Hardware-Prototyp). Besteht aus mehreren Features.
