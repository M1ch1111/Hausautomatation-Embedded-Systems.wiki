# F03 – Türöffnungs-Erkennung

## 📌 Übersicht

Der Reed-Sensor überwacht, ob die Schlüsselbox offen oder geschlossen ist. Diese Information wird kontinuierlich an die Webanwendung übertragen.

---

## 🎯 Anforderungen

### Funktional
- Reed-Sensor muss Türöffnung/Schließung zuverlässig erkennen
- Status muss alle paar Sekunden aktualisiert werden
- Webanwendung muss Türstatus in Echtzeit erhalten

### Nicht-funktional
- Erkennungslatenz: max. 2-5 Sekunden
- Zuverlässigkeit: min. 99%
- Magnetischer Bereich: 11-16mm

---

## ✅ Akzeptanzkriterien

- [ ] Reed-Sensor erkennt Türöffnung zuverlässig
- [ ] Status wird korrekt als `offen` oder `geschlossen` übermittelt
- [ ] Webanwendung zeigt Türstatus an
- [ ] Status-Änderungen werden in Echtzeit erkannt
- [ ] Dashboard zeigt Türstatus persistent an

---

## 🔗 Verweise

- **MQTT-Topic**: `schluesselbox/tuer` (Werte: `offen`, `geschlossen`)
- **Komponenten**: Reed-Sensor (Magnetschalter), GPIO-Pin auf ESP32
- **Display**: Türstatus kann auf LCD angezeigt werden
