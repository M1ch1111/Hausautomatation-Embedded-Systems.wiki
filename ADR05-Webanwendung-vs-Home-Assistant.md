# ADR05: Warum eigenes Dashboard als Kernlogik statt Home Assistant?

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

Wir entwickeln ein **eigenes, maßgeschneidertes Dashboard** für die Kernlogik (Schlüsselerkennung, Warnungen, Display-Steuerung, Protokollierung). **Home Assistant** wird ergänzend als **Bridge für Smart-Home-Geräte** eingesetzt (z.B. Philips Hue, Heizung), nicht als zentrale Plattform.

---

## Begründung

- **Lernziel des Moduls:** Eines der Kernziele dieses Projekts ist es, die gesamten Zusammenhänge eines IoT-Systems von der Hardware über die Protokolle (MQTT) bis hin zum Backend und Frontend selbst zu verstehen und zu programmieren.
- **Volle Flexibilität:** Ein eigenes Dashboard erlaubt es, exakt die Features (Wetter-Anzeige, Müllkalender, spezifisches Nutzer-Dashboard) so zu designen, wie sie für den Use-Case der Schlüsselbox optimal sind.
- **Home Assistant als Bridge:** Statt alles selbst zu programmieren, wird Home Assistant gezielt für die Smart-Home-Geräte-Integration eingesetzt. So profitiert man von der riesigen Geräte-Unterstützung, ohne die Kernlogik abzugeben.
- **Ressourcenschonend:** Durch Docker-Container laufen Dashboard, MQTT-Broker und Home Assistant isoliert und effizient auf dem Raspberry Pi 5.

---

## Alternativen (überlegt, aber verworfen)

### Alternative 1: Home Assistant als einzige Plattform
Bietet eine riesige Community und einfache Integration von MQTT. Für ein reales Produktszenario wäre dies eventuell the bessere Wahl. Im akademischen Kontext dieses Projekts wurde es als **alleinige Plattform** verworfen, um die Programmierkompetenz in der eigenen Webentwicklung zu schärfen. **Jedoch wird Home Assistant gezielt als Bridge für Smart-Home-Geräte eingesetzt.**

### Alternative 2: Cloud-Lösungen (AWS IoT, Blynk etc.)
Verlagert die Logik in die Cloud. Dies widerspricht dem Konzept einer lokalen und privaten Smart-Home-Lösung und macht das System abhängig von der Internetverbindung.

---

## Trade-offs

### ✅ Positiv
- Maximaler Lerneffekt in Backend-Entwicklung und Protokoll-Integration
- Maßgeschneidertes, aufgeräumtes User Interface für die Schlüsselbox
- Home Assistant ermöglicht trotzdem einfache Anbindung bestehender Smart-Home-Geräte
- Docker-Container halten alle Services sauber getrennt

### ⚠️ Negativ / Risiko
- Höherer Entwicklungsaufwand für das eigene Dashboard (Logging, Logik muss selbst programmiert werden)
- Zwei Systeme zu warten (eigenes Dashboard + Home Assistant)

### 📝 Folgearbeit
- Architektur der Webanwendung festlegen (Backend, Frontend)
- Datenbank-Schema (z.B. SQLite) für Nutzer und Protokollierung entwerfen

---

## Verweise

- [Software.md - Webanwendung Sektion](Software#-webanwendung)
- [Projektbericht.md - Lösungsansatz](Projektbericht)

---

**← zurück zu** [Architektur-Entscheidungen](Architektur-Entscheidungen)
