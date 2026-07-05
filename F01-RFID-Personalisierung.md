# F01 – RFID-basierte Personalisierung

## 📌 Übersicht

Das System erkennt automatisch, welche Person den Schlüssel nimmt, basierend auf der eindeutigen RFID-ID. Dadurch können personalisierte Smart-Home-Einstellungen automatisch aktiviert werden (z.B. Heizung, Beleuchtung, etc.).

---

## 🎯 Anforderungen

### Funktional
- ESP32 muss RFID-Daten kontinuierlich erfassen (alle paar Sekunden)
- RFID-IDs müssen eindeutig zu einer Person zugeordnet werden
- Webanwendung muss Personen-Profile speichern und verwalten
- Smart-Home-Aktionen müssen personalisiert auslösbar sein

### Nicht-funktional
- Erkennungslatenz: max. 5 Sekunden
- Zuverlässigkeit: min. 95% Erkennungsrate
- RFID-Reichweite: 0-60mm

---

## ✅ Akzeptanzkriterien

- [x] RFID-Lesegerät erkennt mindestens 5 verschiedene Schlüssel zuverlässig
- [x] Erkannte RFID-ID wird korrekt an Webanwendung übermittelt
- [x] Webanwendung kann RFID-IDs zu Personennamen zuordnen
- [x] Smart-Home-Einstellungen pro Person sind konfigurierbar
- [x] Personalisierte Einstellungen werden bei Schlüsseln-Erkennung ausgelöst

---

## 🔗 Verweise

- **MQTT-Topics**: `schluesselbox/platz_1/erkannt`, `schluesselbox/platz_2/erkannt`, etc.
- **Komponenten**: RFID-Lesegerät (13,56 MHz), ESP32
- **Datenspeicherung**: Personen-Profile in Webanwendung
