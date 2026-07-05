# F05 – Warnung vor Schlüsselvergessen

## 📌 Übersicht

Das System warnt den Benutzer, wenn er die Schlüsselbox verlassen will, aber die Schlüssel noch in der Box sind. Diese Warnung wird durch rotes LCD-Backlight, Text auf dem Display und ggf. ein akustisches Signal kommuniziert.

---

## 🎯 Anforderungen

### Funktional
- System muss erkennen, wenn Nutzer gehen will (RFID erkannt, dann nicht mehr)
- System muss prüfen, ob Schlüssel noch in Box sind (Reed-Sensor)
- Warnung muss auf LCD-Display angezeigt werden (rotes Backlight + Text)
- Warnung muss optional auch im Dashboard sichtbar sein

### Nicht-funktional
- Warn-Latenz: max. 5 Sekunden
- Zuverlässigkeit: min. 95% (keine false-positives)

---

## ✅ Akzeptanzkriterien

- [x] System erkennt, wenn Nutzer ohne Schlüssel gehen will
- [x] Reed-Sensor Status wird korrekt geprüft
- [x] Alarm wird ausgelöst, wenn Schlüssel fehlen
- [x] LCD wird rot und zeigt Warnung an
- [x] Warnung kann per Button oder Dashboard stummgeschaltet werden
- [x] Dashboard zeigt Warnung-Status an

---

## 🔗 Verweise

- **MQTT-Topics**: `schluesselbox/status` (Wert: `alarm`), `schluesselbox/tuer`, `schluesselbox/platz_X/erkannt`
- **Logik**: Implementiert in Webanwendung (Regelwerk)
- **Komponenten**: LCD-Display (RGB-Backlight), Reed-Sensor, optionaler Buzzer
