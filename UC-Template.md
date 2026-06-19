# UC-Template – Use Cases

Diese Seite dient als Template für neue Use Cases. Kopiere diese Struktur für jeden neuen Use Case.

---

## UC01 – Schlüsselbund betreten erkannt (Beispiel)

Dieser Use Case zeigt, wie ein Nutzer erkannt wird, wenn er die Schlüsselbox benutzt.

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

1. Nutzer nähert sich der Schlüsselbox
2. RFID-Lesegerät erfasst den Schlüssel-Tag
3. ESP32 sendet erkannte RFID-ID via MQTT
4. Webanwendung identifiziert Nutzer basierend auf Zuordnung
5. Smart-Home-Einstellungen werden aktiviert (Heizung, Licht, etc.)
6. LCD-Display zeigt Willkommens-Nachricht mit Namen

### Alternativer Ablauf

- **Schlüssel nicht registriert**: System zeigt "Unbekannter Schlüssel"
- **Sensor-Fehler**: Reed-Sensor erkennt Box nicht mehr – Warnung auf Display

### Akzeptanzkriterien

- [ ] RFID-Sensor erkennt mindestens 5 verschiedene Tags
- [ ] Erkannter Nutzer wird korrekt identifiziert
- [ ] Personalisierte Einstellungen werden aktiviert
- [ ] LCD zeigt Willkommens-Nachricht
- [ ] Erkennung erfolgt innerhalb von 5 Sekunden

### Nutzerperspektive

**US01-01: Papa kommt nach Hause**

"Ich (Papa) greife nach meinen Schlüsseln. Das System erkennt mich sofort (RFID), aktiviert meine Heizungs-Vorlieben (22°C) und zeigt auf dem Display: 'Willkommen Papa! Heute: Sonnig 24°C, Restmüll'."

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

(weitere Use Cases können hier hinzugefügt werden)
