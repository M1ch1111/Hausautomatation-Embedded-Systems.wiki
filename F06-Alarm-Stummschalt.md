# F06 – Alarm-Stummschalt-Funktion

## 📌 Übersicht

Der Benutzer kann den Alarm/die Warnung per Button an der Schlüsselbox oder per Dashboard deaktivieren. Der Status wird als `stummgeschaltet_button` dokumentiert.

---

## 🎯 Anforderungen

### Funktional
- Button an Schlüsselbox muss Alarm deaktivieren können
- Dashboard muss Alarm-Stummschalt-Option bieten
- Status `stummgeschaltet_button` muss dokumentiert werden
- Alarm kann später wieder aktiviert werden (z.B. wenn Schlüssel wieder in Box)

### Nicht-funktional
- Button-Response-Zeit: max. 1 Sekunde
- Stummschaltung bleibt aktiv bis zur manuellen Aktivierung oder Status-Reset

---

## ✅ Akzeptanzkriterien

- [ ] Button an Schlüsselbox funktioniert zuverlässig
- [ ] Status wechselt zu `stummgeschaltet_button`
- [ ] LCD-Alarm wird sofort deaktiviert
- [ ] Dashboard zeigt Stummschalt-Status an
- [ ] Stummschaltung kann per Dashboard rückgängig gemacht werden

---

## 🔗 Verweise

- **MQTT-Topic**: `schluesselbox/status` (Wert: `stummgeschaltet_button`)
- **Hardware**: Button an GPIO-Pin des ESP32
- **Logik**: Implementiert in Webanwendung
