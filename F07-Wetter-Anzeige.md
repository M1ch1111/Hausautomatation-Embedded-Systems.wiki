# F07 – Wetter-Anzeige

## 📌 Übersicht

Die Webanwendung versorgt das LCD-Display mit aktuellen Wetter-Informationen. Der Benutzer sieht beim Verlassen der Box das aktuelle Wetter auf dem Display (z.B. "Sonnig 24°C").

---

## 🎯 Anforderungen

### Funktional
- Webanwendung muss Wetter-Daten von extern abrufen (z.B. API)
- Wetter muss an ESP32 übertragen werden
- ESP32 muss Wetter auf LCD anzeigen
- Wetter muss regelmäßig aktualisiert werden

### Nicht-funktional
- Update-Intervall: mindestens alle 30 Minuten
- Display-Format: max. 16 Zeichen (16x2 LCD)
- Zuverlässigkeit: min. 95%

---

## ✅ Akzeptanzkriterien

- [x] Webanwendung ruft Wetter-API ab
- [x] Wetter-Daten werden korrekt formatiert
- [x] MQTT-Topic `schluesselbox/wetter` wird mit Wert gefüllt
- [x] ESP32 empfängt Wetter-Daten
- [x] LCD zeigt Wetter korrekt an
- [x] Format: maximal 16 Zeichen pro Zeile

---

## 🔗 Verweise

- **MQTT-Topic**: `schluesselbox/wetter` (Beispiel: `Sonnig 24°C`)
- **Komponenten**: LCD1602 Display, ESP32
- **Datenquelle**: Externe Wetter-API (z.B. OpenWeatherMap, Meteomatics)
- **Update-Logik**: Webanwendung auf Raspberry Pi
