# F02 – Mehrbenutzer-Unterstützung

## 📌 Übersicht

Die Schlüsselbox kann bis zu 5 verschiedene Schlüssel gleichzeitig verwalten. Jeder Schlüssel kann mit einer Person verknüpft werden (z.B. Papa, Mama, Kind1, Gast, etc.).

---

## 🎯 Anforderungen

### Funktional
- System muss bis zu 5 verschiedene RFID-Tags verwalten
- Jeder Schlüssel muss einer Person zugeordnet werden können
- Mehrere Schlüssel können gleichzeitig in der Box sein
- Status für jeden Platz muss unabhängig überwacht werden

### Nicht-funktional
- Speicherplatz: mindestens 5 Slots für RFID-Profile
- Erkennungsgenauigkeit: min. 99% (keine Verwechslungen)

---

## ✅ Akzeptanzkriterien

- [x] System erkennt bis zu 5 verschiedene RFID-Tags eindeutig
- [x] Jeder Platz hat eigenes Erkannungs-Topic (`schluesselbox/platz_1/erkannt`, etc.)
- [x] Mehrere Schlüssel können gleichzeitig präsent sein
- [x] Personen-Namen können pro Platz konfiguriert werden
- [x] Jeder Schlüssel wird korrekt erkannt und angezeigt

---

## 🔗 Verweise

- **MQTT-Topics**: `schluesselbox/platz_1/erkannt` bis `schluesselbox/platz_5/erkannt`, `platz_1/entfernt` bis `platz_5/entfernt`
- **Komponenten**: RFID-Lesegerät, ESP32
- **Speicherung**: Personen-Profile und Schlüssel-Zuordnung in Webanwendung
