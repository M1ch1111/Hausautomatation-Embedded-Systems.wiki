## Ziel des Dokuments

Dieses Dokument definiert klar die Grenzen des Semesterprojekts "Smarte Schlüsselbox". Es dokumentiert, was im Projekt enthalten ist (In Scope) und was bewusst ausgeschlossen wird (Out of Scope), um realistische Erwartungen zu setzen und Scope Creep zu vermeiden.

---

## In Scope

### Hardware & Komponenten
- Entwicklung und Integration einer physischen Schlüsselbox
- RFID/NFC-Sensor zur Erkennung von Schlüsseln
- Display zur Anzeige von Informationen
- Sensoren für Nutzer-Erkennung
- Netzwerk-Verbindung (WiFi/Bluetooth)

### Software & Funktionalität
- Grundlegendes Smart-Home-System zur Personalisierung
- Anzeige von Tagesinformationen (Wetter, Müllabfuhr, etc.)
- Erkennung, ob Schlüssel in der Box sind (Ja/Nein)
- Warnung vor dem Vergessen des Schlüssels
- Basis-Benutzerschnittstelle (UI) auf dem Display
- Logging und einfache Datenerfassung

### Dokumentation
- Projektbericht und finale Dokumentation
- Benutzer-Handbuch (Grundlagen)
- Technische Architektur-Dokumentation
- Code-Kommentierung

### Testing
- Interne Tests mit Betreuer und Familie
- Basis-Funktionsprüfung
- Fehlerbehandlung für kritische Szenarien

---

## Out of Scope

### Hardware-Erweiterungen
- Multi-Room Systemunterstützung
- Integration in bestehende Smart-Home Plattformen (wie Home Assistant, SmartThings)
- Kamera-basierte Schlüssel-Erkennung
- Advanced Sensoren (z.B. Bewegungs-, Temperatur-Sensoren)
- Sprachsteuerung

### Software-Features
- Benutzer-Authentifizierung (Login/Passwort)
- Cloud-Integration
- Mobile App
- Echtzeit-Benachrichtigungen (SMS, Push)
- Machine Learning für Muster-Erkennung
- Verlauf/Historische Daten (nur aktueller Status)

### Testing
- Umfangreiche User-Akzeptanztests mit externen Nutzern
- Performance-Testing unter extremen Bedingungen
- Sicherheits-Penetrationstests

### Dokumentation
- Video-Tutorials
- Installationsanleitung für andere Haushalte
- Multilingual Support

### Weitere
- Firmware-Updates über the Air (OTA)
- Commercialisierung oder Production-Readiness
- Integration mit Haushalts-Geräten
- Sicherheits-Audit durch Externe

---

## Akzeptanz (Grobe Kriterien)

### Funktional
- [ ] Schlüsselbox erkennt zuverlässig, ob Schlüssel vorhanden sind
- [ ] System warnt aktiv vor dem Verlassen ohne Schlüssel
- [ ] Tagesinformationen werden auf dem Display angezeigt
- [ ] Personalisierung funktioniert für mindestens 5 Nutzer
- [ ] Keine kritischen Fehler während normaler Nutzung

### Nicht-Funktional
- [ ] System läuft stabil über mehrere Tage ohne Neustart
- [ ] Benutzeroberfläche ist intuitiv bedienbar (Familie versteht es ohne Anleitung)
- [ ] Reaktionszeit für Schlüssel-Erkennung < 2 Sekunden

### Dokumentation
- [ ] Projektbericht ist vollständig
- [ ] Code ist kommentiert und nachvollziehbar
- [ ] Technische Architektur ist dokumentiert

### Präsentation
- [ ] Live-Demo funktioniert zuverlässig
- [ ] Projektbericht enthält Lessons Learned

---

## Verweise

- **Detaillierte Features**: [Features](Features) (F01-F11)
- **Projektplan & Meilensteine**: [Plan.md](Plan.md)
- **Technische Architektur**: [Komponenten.md](Komponenten.md), [Software.md](Software.md)
- **Anforderungen**: [REQ-Template.md](REQ-Template.md)