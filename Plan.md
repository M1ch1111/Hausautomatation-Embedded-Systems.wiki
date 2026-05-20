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
| **Status** | ⏳ In Bearbeitung – Konzeptphase |

---

## Meilensteine & Features

### 🎯 **M1: Konzept & Planung** ✅ Abgeschlossen

**Ziel:** Anforderungen geklärt, Systemdesign und Architektur entschieden.

**Features:**

- [ ] **F1.1:** Systemarchitektur definiert
  - Komponenten-Übersicht: [Komponenten.md](Komponenten.md)
  - Entscheidungen: [agent-workbench/decisions.md](../agent-workbench/projects/semesterprojekt/decisions.md)

- [ ] **F1.2:** Anforderungen dokumentiert
  - In Scope: [Scope.md](Scope.md#in-scope)
  - Out of Scope: [Scope.md](Scope.md#out-of-scope)
  - Glossar: [Glossar.md](Glossar.md)

- [ ] **F1.3:** Technik-Stack ausgewählt
  - Hardware-Komponenten
  - Software-Framework
  - Smart-Home-Integration (Schnittstelle)

---

### 🔧 **M2: Hardware-Prototyp & Basis-Software** ⏳ In Bearbeitung

**Ziel:** Erste funktionierende Schlüsselbox mit Schlüsselerkennung.

**Features:**

- [ ] **F2.1:** Schlüsselerkennung (RFID/NFC)
  - Wiki: [Features/Schlüsselerkennung.md](Features/Schlüsselerkennung.md)
  - Anforderung: Zuverlässige Erkennung
  - Status: 🔄 Offen

- [ ] **F2.2:** Warnung vor Schlüsselverlust
  - Wiki: [Features/Warnung-Schlüsselverlust.md](Features/Warnung-Schlüsselverlust.md)
  - Anforderung: Aktive Warnung bei Hausverlass ohne Schlüssel
  - Status: 🔄 Offen

- [ ] **F2.3:** Display-Integration & UI
  - Wiki: [Features/Display-UI.md](Features/Display-UI.md)
  - Anforderung: Basis-Interface
  - Status: 🔄 Offen

---

### 📊 **M3: Personalisierung & Informationen** ⏸️ Geplant

**Ziel:** Mehrnutzer-Unterstützung, Tagesinformationen anzeigen.

**Features:**

- [ ] **F3.1:** Nutzer-Erkennung (min. 2 Nutzer)
  - Wiki: [Features/Nutzer-Erkennung.md](Features/Nutzer-Erkennung.md)
  - Anforderung: Automatische Erkennung, wer das Haus betritt
  - Status: 🔄 Offen

- [ ] **F3.2:** Personalisierte Smart-Home-Einstellungen
  - Wiki: [Features/Personalisierung.md](Features/Personalisierung.md)
  - Anforderung: Heizung, Licht an Nutzer anpassen
  - Status: 🔄 Offen

- [ ] **F3.3:** Tagesinformationen (Wetter, Müllabfuhr, etc.)
  - Wiki: [Features/Tagesinformationen.md](Features/Tagesinformationen.md)
  - Anforderung: Wetter + individualisierte Daten anzeigen
  - Status: 🔄 Offen

---

### ✅ **M4: Tests, Validierung & Dokumentation** ⏸️ Geplant

**Ziel:** Stabilität, Dokumentation, Live-Demo vorbereitet.

**Features:**

- [ ] **F4.1:** Unit & Integrationstests
  - Anforderung: Kritische Logik getestet, grüne CI/CD
  - Status: 🔄 Offen

- [ ] **F4.2:** Stabilitäts-Tests
  - Anforderung: Mehrere Tage ohne kritische Fehler
  - Status: 🔄 Offen

- [ ] **F4.3:** Projektbericht & Dokumentation
  - Anforderung: Technische Doku, Lessons Learned, Benutzerhandbuch
  - Wiki: [Projektbericht.md](Projektbericht.md)
  - Status: 🔄 Offen

- [ ] **F4.4:** Live-Demo & Abnahme
  - Anforderung: Feature-Demo für Dozierenden, Abnahme durchlaufen
  - Status: 🔄 Offen

---

### 🎁 **M5: Fertigstellung & Release** ⏸️ Geplant

**Ziel:** Final Release, Dokumentation abgeschlossen.

**Features:**

- [ ] **F5.1:** Code-Cleanup & Optimierung
  - Anforderung: Best Practices, Performance-Optimierungen
  - Status: 🔄 Offen

- [ ] **F5.2:** Finale Dokumentation & Wiki
  - Anforderung: Alle Features dokumentiert, Code-Kommentare vollständig
  - Status: 🔄 Offen

---

## Abhängigkeiten & Kritische Pfade

```
M1 (Planung)
    ├── M2 (Hardware + Basis-Software)
    │   ├── F2.1 (Schlüsselerkennung) ← KRITISCH
    │   ├── F2.2 (Warnung)
    │   └── F2.3 (Display)
    │
    ├── M3 (Personalisierung)
    │   ├── F3.1 (Nutzer-Erkennung) ← abhängig von F2.1
    │   ├── F3.2 (Smart-Home-Anbindung)
    │   └── F3.3 (Tagesinformationen)
    │
    ├── M4 (Tests & Doku)
    └── M5 (Release)
```

**Kritischer Pfad:** F2.1 (Schlüsselerkennung) blockiert F3.1 (Nutzer-Erkennung)

---

## Erfolgskriterien

Siehe [Scope.md → Akzeptanz](Scope.md#akzeptanz-grobe-kriterien)

- ✅ Schlüsselbox erkennt zuverlässig die Schlüssel
- ✅ Warnung funktioniert
- ✅ Personalisierung für 5 Nutzer
- ✅ Stabil über mehrere Tage
- ✅ Dokumentation + Demo

---

## Status-Legende

| Symbol | Bedeutung |
|---|---|
| 🔄 | Offen – noch nicht gestartet |
| ⏳ | In Arbeit – aktuelle Entwicklung |
| 🔍 | Review – wartet auf Code-Review/Abnahme |
| ✅ | Fertig – Abnahme abgeschlossen |
| ❌ | Blockiert – externe Abhängigkeit fehlt |
| ⏸️ | Geplant – für späteren Meilenstein |

---

## Links & Ressourcen

- **Projektvision:** [Projektvision.md](Projektvision.md)
- **Scope & Anforderungen:** [Scope.md](Scope.md)
- **Komponenten-Übersicht:** [Komponenten.md](Komponenten.md)
- **Way of Working:** [Way-of-Working.md](Way-of-Working.md)
- **Feature-Template:** [Feature-Template.md](Feature-Template.md)
- **Agent-Workbench:** [Plan](../agent-workbench/projects/semesterprojekt/plan.md), [Decisions](../agent-workbench/projects/semesterprojekt/decisions.md), [Review-Notes](../agent-workbench/projects/semesterprojekt/review-notes.md)