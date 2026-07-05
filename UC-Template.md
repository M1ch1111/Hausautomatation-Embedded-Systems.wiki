# UC-Template – Use Cases

Diese Seite dient als Template für neue Use Cases. Kopiere diese Struktur für jeden neuen Use Case.

---

## UC01 – Schlüssel an Schlüsselbox aufgehängt (Beispiel)

Dieser Use Case zeigt, wie ein Nutzer erkannt wird, wenn er seinen Schlüssel an der Schlüsselbox aufhängt.

### Kurzprofil

| Feld | Inhalt |
|---|---|
| Ziel | System erkennt Nutzer basierend auf RFID-Schlüssel |
| Quellen | Projektvision, Scope |
| Akteure | Nutzer/Person, System (ESP32, Webanwendung) |
| Vorbedingung | RFID-Schlüssel ist registriert, System läuft |
| Nachbedingungen | Nutzer ist identifiziert, Webanwendung zeigt Personalisierung an |
| Wichtige UI-Bezüge | LCD-Display, Web-Dashboard |

### Standardablauf

1. Nutzer hängt seinen Schlüssel an die Schlüsselbox
2. RFID-Lesegerät am entsprechenden Platz erfasst den Schlüssel-Tag
3. ESP32 sendet erkannte RFID-ID via MQTT
4. Webanwendung identifiziert Nutzer basierend auf Zuordnung
5. Smart-Home-Einstellungen werden aktiviert (Heizung, Licht, etc.)
6. LCD-Display aktualisiert die Anzeige mit aktuellen Tagesinformationen

### Alternativer Ablauf

- **Schlüssel nicht registriert**: System zeigt "Unbekannter Schlüssel"
- **Sensor-Fehler**: Reed-Sensor erkennt Box nicht mehr – Warnung auf Display

### Akzeptanzkriterien

- [ ] RFID-Sensor erkennt mindestens 5 verschiedene Tags an den Plätzen
- [ ] Erkannter Nutzer wird korrekt identifiziert
- [ ] Personalisierte Einstellungen werden aktiviert
- [ ] LCD zeigt korrekte Tagesinformationen an
- [ ] Erkennung erfolgt innerhalb von 5 Sekunden

### Nutzerperspektive

**US01-01: Papa kommt nach Hause**

"Ich (Papa) hänge meinen Schlüssel an die Schlüsselbox. Das System erkennt den Schlüssel sofort (RFID), aktiviert meine Smart-Home-Vorlieben (z.B. Heizung auf 22°C) und zeigt auf dem Display die relevanten Tagesinformationen: 'Sonnig 24°C, Restmüll'."

---

## Vorlage für neue Use Cases

Kopiere die untenstehende Struktur für neue Use Cases:

---

# UCXX – [Titel des Use Cases]

### Kurzprofil

| Feld | Inhalt |
|---|---|
| Ziel | `[Was soll erreicht werden?]` |
| Quellen | `[Anforderungen, Features, ...]` |
| Akteure | `[Wer/Was ist beteiligt?]` |
| Vorbedingung | `[Was muss vorher gelten?]` |
| Nachbedingungen | `[Was gilt nach erfolgreichem Ablauf?]` |
| Wichtige UI-Bezüge | `[LCD, Dashboard, etc.]` |

### Standardablauf

1. `[Schritt 1]`
2. `[Schritt 2]`
3. `[Schritt 3]`
4. `[Schritt 4]`

### Alternativer Ablauf

- `[Alternative / Fehlerfall / Sonderfall]`
- `[Weitere Szenarien]`

### Akzeptanzkriterien

- [ ] `[Kriterium 1]`
- [ ] `[Kriterium 2]`
- [ ] `[Kriterium 3]`

### Nutzerperspektive

**USXX-01 [Titel der User Story]**

"`[Kurze Beschreibung aus Sicht einer Nutzerin oder eines Nutzers]`"

---

## Existierende Use Cases

---

## UC02 – Status-Überwachung via Dashboard

Dieser Use Case beschreibt, wie ein Nutzer das Dashboard nutzt, um den Systemzustand remote zu überwachen.

### Kurzprofil

| Feld | Inhalt |
|---|---|
| Ziel | Nutzer kann remote den Echtzeit-Status der Schlüsselbox und Anwesenheiten einsehen |
| Quellen | F10 (Remote-Überwachung), F09 (Status-Abfrage) |
| Akteure | Nutzer, System (Dashboard, MQTT Broker) |
| Vorbedingung | System läuft, Nutzer hat Zugriff auf das Dashboard |
| Nachbedingungen | Nutzer ist über den aktuellen Status voll informiert |
| Wichtige UI-Bezüge | Web-Dashboard |

### Standardablauf

1. Nutzer öffnet das Web-Dashboard im Browser (PC oder Smartphone).
2. Dashboard zeigt eine Übersicht der Schlüsselplätze an (Wer ist zuhause?).
3. Dashboard zeigt den Live-Status des Reed-Sensors an (Tür offen/geschlossen).
4. Dashboard zeigt den Online-Status der Schlüsselbox an.
5. In einem speziellen Bereich (z.B. Entwickler-Ansicht) werden die Live-MQTT-Nachrichten als Log angezeigt.

### Alternativer Ablauf

- **Schlüsselbox offline**: Dashboard zeigt an, dass die Verbindung zur Schlüsselbox abgebrochen ist und die Daten nicht aktuell sind.

### Akzeptanzkriterien

- [ ] Anwesenheit (hängende Schlüssel) wird pro Person korrekt und live angezeigt
- [ ] Türstatus (offen/geschlossen) aktualisiert sich in Echtzeit
- [ ] Online-/Offline-Status der ESP32-Verbindung ist sichtbar
- [ ] Dashboard verfügt über eine Ansicht für die zuletzt gesendeten MQTT-Nachrichten
- [ ] UI ist responsiv und auch auf dem Smartphone gut lesbar

### Nutzerperspektive

**US02-01: Status von unterwegs prüfen**

"Ich bin gerade unterwegs und öffne das Dashboard auf meinem Handy. Auf einen Blick sehe ich, dass die Schlüsselbox online ist, die Haustür sicher geschlossen ist und dass meine Familie bereits zuhause ist, da ihre Schlüssel in der Box hängen."
