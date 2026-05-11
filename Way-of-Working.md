# Way of Working

**Solo-Entwicklungsdokument** – Persönlicher Workflow für die eigenständige Umsetzung des Projekts mit KI-Unterstützung.

## Ziel dieses Dokuments

Festhaltung der persönlichen Arbeitsweise: wie wird geplant, implementiert, getestet und dokumentiert. Fokus auf effiziente Solo-Entwicklung mit Copilot/Agent als Partner.

---

## Versionskontrolle

| Punkt | Vereinbarung |
|-------|-------------|
| Repository | GitHub (`Hausautomatation-Embedded-Systems`) |
| Branching | Feature Branches (`feature/*`), Main ist produktiv |
| Merge / Review | Direktes Merge auf Main nach lokaler Verifikation |

---

## Arbeitsplanung & Backlog

| Punkt | Vereinbarung |
|-------|-------------|
| Backlog-Verwaltung | `agent-workbench/projects/semesterprojekt/plan.md` – zentrale Planung |
| Priorisierung | Features/Bugs nach Projektziel geordnet, aktuelle Iteration markiert |
| Fortschritt-Tracking | Status in `plan.md` (offen → in-progress → review → ✅), Details in Subdateien |
| Decisions & Questions | `decisions.md` für Arch-Entscheidungen, `open-questions.md` für Blockers |
| Review-Notizen | `review-notes.md` – Lessons Learned, Verbesserungen nach Iteration |

---

## Dokumentation & Reflexion

| Punkt | Vereinbarung |
|-------|-------------|
| Wiki | Zentrale Dokumentation: Features, Anforderungen, Entscheidungen, Lerneffekte |
| Agent-Workbench | `agent-workbench/prompts/` – verwendete Prompts für Reproducibility |
| Code-Dokumentation | Wichtige technische Entscheidungen und Quirks in Code-Kommentaren festhalten |
| Reflexion | Nach größeren Meilensteinen: `review-notes.md` aktualisieren mit Was hat funktioniert? |

---

## Definition of Ready

Eine Task ist ready zum Starten, wenn:

- ✅ **Anforderung im Wiki dokumentiert** – Feature-Beschreibung, User Story, Akzeptanzkriterien
- ✅ **Scope geklärt** – Keine offenen technischen Fragen (sonst in `open-questions.md` notieren)
- ✅ **Abhängigkeiten geklärt** – Andere Features/Tasks hängen nicht davon ab oder sind ready
- ✅ **Umsetzungsweg skizziert** – Grobe technische Lösung im `plan.md` oder in Notizen festgehalten

---

## Definition of Done

Eine Funktion / ein Bugfix gilt als fertig, wenn:

- ✅ **Funktionsfähig & getestet** – Feature läuft lokal, grüne Tests (Unit/Integration)
- ✅ **Code-Review** – Selbst Code Review durchführen (Linting, Best Practices); oder mit Agent durchgehen
- ✅ **Dokumentiert** – Code-Kommentare für nicht-triviale Logik; ggf. Wiki-Seite aktualisiert
- ✅ **Plan aktualisiert** – Status in `plan.md` auf ✅, ggf. Learnings in `review-notes.md` notiert
- ✅ **Commit & Push** – Code ist auf GitHub, Branch ist merged oder in main

---

## Entwicklungszyklus (Solo)

### 1. **Planung**
   - Feature in `plan.md` aufnehmen mit:
     - Kurzbeschreibung
     - Akzeptanzkriterien (was ist "fertig"?)
     - Geschätzte Komplexität
   - Offene Fragen oder Risiken in `open-questions.md` sammeln

### 2. **Implementierung**
   - Feature Branch erstellen: `feature/name`
   - Mit Copilot/Agent Code entwickeln
   - Lokal testen gegen Akzeptanzkriterien
   - Regelmäßig Learnings/Entscheidungen notieren

### 3. **Code Review (selbst)**
   - Linting & automatische Checks
   - Mit Agent durchgehen: Ist der Code verständlich? Fehlerbehandlung ok?
   - Test-Abdeckung prüfen

### 4. **Merge & Dokumentation**
   - Nach lokalem OK: Merge in `main`
   - Wiki aktualisieren (ggf. neue Feature-Seite oder existierende Docs)
   - Learnings in `review-notes.md` eintragen
   - Status in `plan.md` auf ✅ setzen

### 5. **Retrospektive (optional, nach Meilenstein)**
   - Was hat gut funktioniert? Was war schwierig?
   - Tooling/Prozess anpassen wenn nötig

---

## KI-gestützte Entwicklung (Agent / Copilot)

**Copilot/Agent als Entwicklungspartner:**

- **Code-Generierung** – Boilerplate, Testcode, Refactoring
- **Recherche & Dokusuche** – Frameworks, APIs, Best Practices
- **Code Review & Debugging** – Mit Agent durchgehen, Verbesserungen vorschlagen
- **Dokumentation** – READMEs, Wiki-Seiten, Kommentare schreiben

**Qualitätssicherung:**

- ✅ **Verantwortung** – Du bist verantwortlich für Korrektheit und Design (Agent ist Helfer, nicht Ersatz)
- ✅ **Fakten absichern** – Code testen, APIs verifizieren, Quellen checken
- ✅ **Prompt-Dokumentation** – Wichtige/komplexe Prompts in `agent-workbench/prompts/` speichern (mit Kontext und Ergebnis)
- ✅ **Review-Standard** – Siehe [Copilot-Anweisungen](.github/copilot-instructions.md): Fachlich korrekt, Annahmen markiert, nachvollziehbar begründet

---

## Offene Punkte

- [ ] Dozierendenabnahme: Wenn relevant – Wiki-Feature-Seite mit Abnahmetabelle + finale Verifikation
- [ ] Automatisierte Checks definieren (Linting, Build, Tests)
- [ ] Versionierung: Wie wird vom WIP-Stand zum Release versioniert?

---

**Version:** 2.0 (Solo)  
**Zuletzt aktualisiert:** Mai 2026  
**Gültig für:** Solo-Entwicklung mit KI-Unterstützung
