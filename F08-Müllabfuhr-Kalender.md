# F08 – Müllabfuhr-Kalender

## 📌 Übersicht

Die Webanwendung versorgt das LCD-Display mit Informationen zur nächsten Müllabfuhr. Der Benutzer sieht beim Verlassen der Box, welche Mülltonnen heute geleert werden (z.B. "Restmüll", "Papiertonne").

---

## 🎯 Anforderungen

### Funktional
- Webanwendung muss Müllabfuhr-Kalender verwalten oder von API abrufen
- Müllabfuhr-Info muss an ESP32 übertragen werden
- ESP32 muss Müllplan auf LCD anzeigen
- Info muss täglich aktualisiert werden

### Nicht-funktional
- Update-Intervall: täglich um Mitternacht oder mehrmals täglich
- Display-Format: max. 16 Zeichen (16x2 LCD)
- Zuverlässigkeit: min. 99%

---

## ✅ Akzeptanzkriterien

- [ ] Müllabfuhr-Kalender ist in Webanwendung konfigurierbar
- [ ] Aktuelle Mülltonnen werden ermittelt
- [ ] MQTT-Topic `schluesselbox/muell` wird mit Wert gefüllt
- [ ] ESP32 empfängt Müllplan-Daten
- [ ] LCD zeigt Müllplan korrekt an
- [ ] Format: maximal 16 Zeichen pro Zeile

---

## 🔗 Verweise

- **MQTT-Topic**: `schluesselbox/muell` (Beispiel: `Restmüll`, `Papiertonne`)
- **Komponenten**: LCD1602 Display, ESP32
- **Datenquelle**: Konfigurierbar in Webanwendung oder externe API (z.B. Abfallwirtschaft)
- **Konfiguration**: Admin-Interface in Webanwendung
