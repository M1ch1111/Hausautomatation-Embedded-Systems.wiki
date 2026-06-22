# F10 – Remote-Überwachung

## 📌 Übersicht

Benutzer können die Schlüsselbox von überall über ein Web-Dashboard überwachen. Das Dashboard zeigt aktuellen Status, Wer gerade die Schlüssel nimmt, ob die Tür offen ist, und ob Warnungen aktiv sind.

---

## 🎯 Anforderungen

### Funktional
- Webanwendung muss Web-Interface (Browser) bereitstellen
- Dashboard muss Echtzeit-Status anzeigen (via MQTT-Updates)
- Benutzer muss Authentifizierung haben (optional: Admin-Ansicht)
- Dashboard muss responsive und benutzerfreundlich sein

### Nicht-funktional
- Update-Latenz: max. 5 Sekunden
- Verfügbarkeit: 24/7
- Skalierbarkeit: mindestens 10 gleichzeitige Benutzer
- Browser-Support: aktuelle Browser (Chrome, Firefox, Safari, Edge)

---

## ✅ Akzeptanzkriterien

- [ ] Web-Interface ist erreichbar über Raspberry Pi
- [ ] Status wird in Echtzeit angezeigt
- [ ] Dashboard zeigt alle relevanten Informationen
- [ ] Interface ist benutzerfreundlich und responsive
- [ ] Personen-Namen werden korrekt angezeigt
- [ ] Warnungen sind im Dashboard sichtbar

---

## 🔗 Verweise

- **Technologie**: HTTP/HTTPS + WebSocket (optional) für Echtzeit-Updates
- **Host**: Raspberry Pi 3 B+ (Port 80 oder 8080)
- **Backend**: Webanwendung (Flask, FastAPI, Express, etc.)
- **Frontend**: HTML/CSS/JavaScript (oder Framework)
- **Datenquelle**: MQTT-Broker auf Raspberry Pi
