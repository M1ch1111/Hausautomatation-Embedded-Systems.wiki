# Projektplan – Smarte Schlüsselbox

**Dokumentation der Feature-Entwicklung und Meilensteine**

---

## Projektüberblick

| Feld | Inhalt |
|---|---|
| **Projekttitel** | Smarte Schlüsselbox – Personalisiertes Smart Home & Tagesinformationen |
| **Ziel** | Schlüsselbox nutzen als Smart-Home-Touchpoint für Personalisierung, Informationen & Schlüsselsicherheit |
| **Team** | Michael Wiebe|
| **Start** | SoSe 2026 |
| **Abgabe** | [Semesterende] |
| **Status** | ⏳ M2 (Finalisierung) – Software fertiggestellt, Hardware montiert, Tests & Gehäuse-Integration |

---

## Meilensteine & Features

### **M1: Konzept & Planung** Abgeschlossen

**Ziel:** Anforderungen geklärt, Systemdesign und Architektur entschieden.

**Features:**

- [x] **F1.1:** Systemarchitektur definiert
  - Komponenten-Übersicht: [Komponenten.md](Komponenten.md)
  - Entscheidungen: [agent-workbench/decisions.md](../agent-workbench/projects/semesterprojekt/decisions.md)

- [x] **F1.2:** Anforderungen dokumentiert
  - In Scope: [Scope.md](Scope.md#in-scope)
  - Out of Scope: [Scope.md](Scope.md#out-of-scope)
  - Glossar: [Glossar.md](Glossar.md)

- [x] **F1.3:** Technik-Stack ausgewählt
  - Hardware-Komponenten
  - Software-Framework
  - Smart-Home-Integration (Schnittstelle)

---

### **M2: Hardware-Prototyp & Basis-Software** ✅ Abgeschlossen → M2+ Finalisierung ⏳

**Ziel:** Prototyp fertiggestellt, Software implementiert, Hardware montiert. Nun: Tests durchführen, 3D-Gehäuse-Integration, finale Validierung.

**Ziel:** Erste funktionierende Schlüsselbox mit Schlüsselerkennung und Warnung.

**Features:**

- [ ] **F01:** RFID-basierte Personalisierung
  - Wiki: [F01-RFID-Personalisierung](F01-RFID-Personalisierung)
  - Anforderung: RFID erkennt min. 5 Schlüssel, Zuordnung zu Personen
  - Status: 🔄 Offen

- [ ] **F03:** Türöffnungs-Erkennung
  - Wiki: [F03-Türöffnungs-Erkennung](F03-Türöffnungs-Erkennung)
  - Anforderung: Reed-Sensor erkennt offen/geschlossen
  - Status: 🔄 Offen

- [ ] **F04:** Status-Management
  - Wiki: [F04-Status-Management](F04-Status-Management)
  - Anforderung: Status-Modi (normalbetrieb, alarm, stummgeschaltet)
  - Status: 🔄 Offen

- [ ] **F05:** Warnung vor Schlüsselvergessen
  - Wiki: [F05-Warnung-Schlüsselvergessen](F05-Warnung-Schlüsselvergessen)
  - Anforderung: Aktive Warnung bei Hausverlass ohne Schlüssel
  - Status: 🔄 Offen

---

### **M3: Personalisierung & Informationen** ⏸️ Geplant

**Ziel:** Mehrnutzer-Unterstützung, Tagesinformationen anzeigen.

**Features:**

- [ ] **F02:** Mehrbenutzer-Unterstützung
  - Wiki: [F02-Mehrbenutzer-Unterstützung](F02-Mehrbenutzer-Unterstützung)
  - Anforderung: Min. 5 Schlüssel gleichzeitig verwalten
  - Status: 🔄 Offen

- [ ] **F06:** Alarm-Stummschalt-Funktion
  - Wiki: [F06-Alarm-Stummschalt](F06-Alarm-Stummschalt)
  - Anforderung: Button und Dashboard Stummschaltung
  - Status: 🔄 Offen

- [ ] **F07:** Wetter-Anzeige
  - Wiki: [F07-Wetter-Anzeige](F07-Wetter-Anzeige)
  - Anforderung: Aktuelle Wetter-Infos auf LCD
  - Status: 🔄 Offen

- [ ] **F08:** Müllabfuhr-Kalender
  - Wiki: [F08-Müllabfuhr-Kalender](F08-Müllabfuhr-Kalender)
  - Anforderung: Müllplan auf LCD anzeigen
  - Status: 🔄 Offen

---

### **M4: Tests, Validierung & Dokumentation** ⏸️ Geplant

**Ziel:** Stabilität, Dokumentation, Live-Demo vorbereitet.

**Features:**

- [ ] **F09:** Status-Abfrage
  - Wiki: [F09-Status-Abfrage](F09-Status-Abfrage)
  - Anforderung: Dashboard kann Status vom ESP abfragen
  - Status: 🔄 Offen

- [ ] **F10:** Remote-Überwachung
  - Wiki: [F10-Remote-Überwachung](F10-Remote-Überwachung)
  - Anforderung: Web-Dashboard mit Echtzeit-Status
  - Status: 🔄 Offen

- [ ] **F11:** Protokollierung / Audit-Trail
  - Wiki: [F11-Protokollierung](F11-Protokollierung)
  - Anforderung: Alle Zugriffe werden protokolliert
  - Status: 🔄 Offen

- [ ] **Tests & Validierung**
  - Unit & Integrationstests für kritische Logik
  - Stabilitäts-Tests (mehrere Tage ohne kritische Fehler)
  - Status: 🔄 Offen

- [ ] **Projektbericht & Dokumentation**
  - Anforderung: Technische Doku, Lessons Learned, Benutzerhandbuch
  - Wiki: [Projektbericht.md](Projektbericht.md)
  - Status: 🔄 Offen

- [ ] **Live-Demo & Abnahme**
  - Feature-Demo für Dozierenden, Abnahme durchlaufen
  - Status: 🔄 Offen

---

### **M5: Fertigstellung & Release** ⏸️ Geplant

**Ziel:** Final Release, Dokumentation abgeschlossen.

**Features:**

- [ ] **F5.1:** Code-Cleanup & Optimierung
  - Anforderung: Best Practices, Performance-Optimierungen
  - Status: 🔄 Offen

- [ ] **F5.2:** Finale Dokumentation & Wiki
  - Anforderung: Alle Features dokumentiert, Code-Kommentare vollständig
  - Status: 🔄 Offen

---

## Erfolgskriterien

Siehe [Scope.md → Akzeptanzkriterien](Scope.md#akzeptanz-grobe-kriterien)

---

## Links & Ressourcen

- **Projektvision:** [Projektvision.md](Projektvision.md)
- **Scope & Anforderungen:** [Scope.md](Scope.md)
- **Komponenten-Übersicht:** [Komponenten.md](Komponenten.md)
- **Way of Working:** [Way-of-Working.md](Way-of-Working.md)
- **Feature-Template:** [Feature-Template.md](Feature-Template.md)
- **Agent-Workbench:** [Plan](../agent-workbench/projects/semesterprojekt/plan.md), [Decisions](../agent-workbench/projects/semesterprojekt/decisions.md), [Review-Notes](../agent-workbench/projects/semesterprojekt/review-notes.md)