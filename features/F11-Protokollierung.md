# F11 – Protokollierung / Audit-Trail

## 📌 Übersicht

Alle Zugriffe und Status-Änderungen werden protokolliert. Dies ermöglicht ein Audit-Trail für Sicherheit, Debugging und Analyse von Nutzer-Verhalten (z.B. "Wer hat wann die Schlüssel genommen?", "Waren die Schlüssel jemals vergessen?").

---

## 🎯 Anforderungen

### Funktional
- Webanwendung muss alle Ereignisse in Datenbank speichern
- Protokoll muss enthalten: Zeitstempel, Nutzer, Aktion, Status
- Protokoll muss abfragbar und exportierbar sein
- Daten müssen persistent gespeichert werden

### Nicht-funktional
- Speicher: max. 1GB für ca. 1 Jahr Daten (geschätzt)
- Abfrage-Performance: < 1 Sekunde
- Datenschutz: Zugriffsschutz auf Protokoll-Daten

---

## ✅ Akzeptanzkriterien

- [ ] Datenbank (SQLite oder PostgreSQL) ist konfiguriert
- [ ] Jeder MQTT-Event wird geloggt
- [ ] Zeitstempel wird korrekt erfasst
- [ ] Nutzer-Name wird korrekt zugeordnet
- [ ] Protokoll kann im Dashboard angezeigt werden
- [ ] Export zu CSV/JSON ist möglich

---

## 🔗 Verweise

- **Datenbank**: SQLite (lokal) oder PostgreSQL (empfohlen)
- **Datenquelle**: Alle MQTT-Events im Broker
- **Datenstruktur**: Tabelle mit Spalten: timestamp, user, action, status, details
- **Interface**: Admin-Panel im Dashboard zum Ansehen von Logs
