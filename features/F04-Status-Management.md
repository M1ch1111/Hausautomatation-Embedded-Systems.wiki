# F04 – Status-Management

## 📌 Übersicht

Die Schlüsselbox hat mehrere Status-Modi, die verschiedene Betriebszustände repräsentieren: `normalbetrieb`, `alarm`, `stummgeschaltet_button`. Der aktuelle Status wird kontinuierlich von der Webanwendung überwacht und auf dem LCD-Display angezeigt.

---

## 🎯 Anforderungen

### Funktional
- System muss verschiedene Status-Modi unterstützen
- Status-Übergänge müssen regelbasiert sein
- Status muss auf LCD-Display und Dashboard angezeigt werden
- Webanwendung muss Status ändern können

### Nicht-funktional
- Status-Wechsel-Latenz: max. 2 Sekunden
- Zuverlässigkeit: 100% Status-Tracking

---

## ✅ Akzeptanzkriterien

- [ ] Status `normalbetrieb` ist Standard-Zustand
- [ ] System wechselt zu `alarm`, wenn Warnung ausgelöst wird
- [ ] Status `stummgeschaltet_button` wird erkannt, wenn Nutzer Alarm deaktiviert
- [ ] Status-Übergänge sind regelbasiert und dokumentiert
- [ ] Dashboard zeigt aktuellen Status an

---

## 🔗 Verweise

- **MQTT-Topic**: `schluesselbox/status` (Werte: `normalbetrieb`, `alarm`, `stummgeschaltet_button`)
- **Logik**: Implementiert in Webanwendung auf Raspberry Pi
- **Display**: Status wird auf LCD-Farbe abgebildet (Grün = ok, Rot = Alarm)
