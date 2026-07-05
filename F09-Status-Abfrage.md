# F09 – Status-Abfrage

## 📌 Übersicht

Die Webanwendung kann den ESP32 per MQTT auffordern, seinen aktuellen Status zu senden. Dies ermöglicht Synchronisierung zwischen Webanwendung und ESP32 sowie Debugging und Monitoring.

---

## 🎯 Anforderungen

### Funktional
- Webanwendung muss Status-Abfrage-Topic publishen können
- ESP32 muss auf Status-Abfrage reagieren
- ESP32 muss allen aktuellen Status senden (RFID, Tür, Status-Modus)
- Abfrage muss jederzeit möglich sein

### Nicht-funktional
- Response-Zeit: max. 5 Sekunden
- Zuverlässigkeit: 100%

---

## ✅ Akzeptanzkriterien

- [x] Dashboard hat Button zur Status-Abfrage
- [x] MQTT-Topic `schluesselbox/anfrage` wird mit `status_bitte` gefüllt
- [x] ESP32 empfängt Abfrage-Nachricht
- [x] ESP32 sendet alle aktuellen Status auf entsprechenden Topics
- [x] Webanwendung aktualisiert sich mit neuen Daten
- [x] Monitoring-Tool kann Status abfragen

---

## 🔗 Verweise

- **MQTT-Topic (Request)**: `schluesselbox/anfrage` (Wert: `status_bitte`)
- **MQTT-Topics (Response)**: `schluesselbox/tuer`, `schluesselbox/status`, `schluesselbox/platz_X/erkannt`, etc.
- **Logik**: Implementiert im ESP32-Firmware
