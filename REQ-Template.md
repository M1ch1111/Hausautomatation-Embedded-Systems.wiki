# REQ-Template – Anforderungen

Diese Seite dient als Template für nicht-funktionale und querschnittliche Anforderungen.

---

## REQ01 – Erkennungs-Latenz (Beispiel)

Dieser Use Case zeigt, wie nicht-funktionale Anforderungen dokumentiert werden.

### Überblick

| Feld | Inhalt |
|---|---|
| ID | REQ01 |
| Titel | Erkennungs-Latenz RFID |
| Quellen | F01 – RFID-basierte Personalisierung |
| Priorität | **Mandatory** – Nutzer müssen sofortige Reaktion spüren |

### Anforderung

**Das System muss einen RFID-Schlüssel innerhalb von max. 5 Sekunden erkennen und die Webanwendung benachrichtigen.**

Detaillierung:
- RFID-Sensor fragt Schlüssel ab: max. 2 Sekunden
- MQTT-Übertragung zum Raspberry Pi: max. 1 Sekunde
- Webanwendung verarbeitet Event: max. 2 Sekunden
- **Gesamtlatenz: max. 5 Sekunden**

### Begründung

- Nutzer erwartet sofortiges Feedback, wenn Schlüssel genommen werden
- Zu lange Latenz (>10s) führt zu Frustration
- Nutzer soll automatische Einstellungen sofort aktivieren sehen

### Prüfhinweis

**Test: RFID-Scan-to-Dashboard-Response**
1. RFID-Schlüssel in Scanbereich halten
2. Zeitstempel beim Scan notieren
3. Zeitstempel beim Dashboard-Update notieren
4. Differenz sollte ≤ 5 Sekunden sein
5. Test wiederholen mit 10 verschiedenen Schlüsseln

**Akzeptanz:** Mind. 9 von 10 Tests ≤ 5 Sekunden

---

## Vorlage für neue Anforderungen

Kopiere die untenstehende Struktur für neue Anforderungen:

---

# REQXX – [Titel der Anforderung]

### Überblick

| Feld | Inhalt |
|---|---|
| ID | REQXX |
| Titel | `[z. B. Performance, Sicherheit, Benutzbarkeit]` |
| Quellen | `[Feature-ID, Stakeholder-Anforderung, ...]` |
| Priorität | `[**Mandatory** | Should | Could]` |

### Anforderung

`[Die Anforderung in klarer, überprüfbarer Formulierung]`

**Detaillierung:**
- `[Punkt 1]`
- `[Punkt 2]`
- `[Punkt 3]`

### Begründung

- `[Warum ist diese Anforderung wichtig?]`
- `[Auswirkungen bei Nichterfüllung?]`
- `[Nutzer-Impact]`

### Prüfhinweis

**Test: [Testname]**
1. `[Schritt 1]`
2. `[Schritt 2]`
3. `[Schritt 3]`

**Akzeptanz:** `[Kriterium für erfolgreich]`

---

## Existierende Anforderungen

(weitere Anforderungen können hier hinzugefügt werden)
