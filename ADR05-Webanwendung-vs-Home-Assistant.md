# ADR05: Warum eigene Webanwendung statt Home Assistant / fertige Lösungen?

**Status:** ✅ **Akzeptiert**  
**Bezug:** Software-Architektur, Backend  
**Datum der Entscheidung:** Juni 2026

---

## Kontext

Um die Daten der Sensoren auszuwerten, Smart-Home-Regeln umzusetzen und das Display zu steuern, bedarf es einer zentralen Logik. Fertige Open-Source Smart-Home Plattformen wie *Home Assistant* oder *openHAB* bieten out-of-the-box sehr viele Funktionen.

### Problem
Die Verwendung einer mächtigen fertigen Lösung nimmt viel Entwicklungsarbeit ab, reduziert jedoch auch den Lerneffekt und die Möglichkeit, das System vollumfänglich von Grund auf zu verstehen und nach eigenen Vorstellungen maßzuschneidern.

---

## Entscheidung

Wir entwickeln eine **eigene, maßgeschneiderte Webanwendung** (z.B. mit Python/Flask oder Node.js), anstatt eine existierende Plattform wie Home Assistant zu verwenden.

---

## Begründung

- **Lernziel des Moduls:** Eines der Kernziele dieses Projekts ist es, die gesamten Zusammenhänge eines IoT-Systems von der Hardware über die Protokolle (MQTT) bis hin zum Backend und Frontend selbst zu verstehen und zu programmieren.
- **Volle Flexibilität:** Eine eigene Anwendung erlaubt es, exakt die Features (Wetter-Anzeige, Müllkalender, spezifisches Nutzer-Dashboard) so zu designen, wie sie für den Use-Case der Schlüsselbox optimal sind, ohne Workarounds für komplexe Plattformen suchen zu müssen.
- **Ressourcenschonend:** Eine minimalistische Webanwendung benötigt weniger Ressourcen auf dem Raspberry Pi als ein kompletter Home Assistant Server.

---

## Alternativen (überlegt, aber verworfen)

### Alternative 1: Home Assistant
Bietet eine riesige Community und einfache Integration von MQTT. Für ein reales Produktszenario wäre dies eventuell die bessere Wahl. Im akademischen Kontext dieses Projekts wurde es jedoch verworfen, um die Programmierkompetenz in der eigenen Webentwicklung zu schärfen.

### Alternative 2: Cloud-Lösungen (AWS IoT, Blynk etc.)
Verlagert die Logik in die Cloud. Dies widerspricht dem Konzept einer lokalen und privaten Smart-Home-Lösung und macht das System abhängig von der Internetverbindung.

---

## Trade-offs

### ✅ Positiv
- Maximaler Lerneffekt in Backend-Entwicklung und Protokoll-Integration
- Maßgeschneidertes, aufgeräumtes User Interface
- Geringer Ressourcenverbrauch auf dem Raspberry Pi

### ⚠️ Negativ / Risiko
- Höherer Entwicklungsaufwand (Dashboard, Logging, Logik muss selbst programmiert werden)
- Anbindung an bestehende Smart-Home-Systeme (z.B. Philips Hue) muss manuell über APIs gelöst werden, anstatt fertige Plugins zu nutzen.

### 📝 Folgearbeit
- Architektur der Webanwendung festlegen (Backend, Frontend)
- Datenbank-Schema (z.B. SQLite) für Nutzer und Protokollierung entwerfen

---

## Verweise

- [Software.md - Webanwendung Sektion](Software.md#-webanwendung)
- [Projektbericht.md - Lösungsansatz](Projektbericht.md)

---

**← zurück zu** [Architektur-Entscheidungen](Architektur-Entscheidungen.md)
