# Way of Working

**Teaminternes Dokument** – Inhalt ist für das Entwicklungsteam bestimmt und wird nicht aktiv mit Dozierenden besprochen.

## Ziel dieses Dokuments

Das Team hält hier fest, wie es zusammenarbeitet. Kein Prozesshandbuch – nur die Punkte, die das Team explizit vereinbart hat.

---

## Versionskontrolle

| Punkt | Vereinbarung |
|-------|-------------|
| Repository | GitHub (`Hausautomatation-Embedded-Systems`) |
| Branching | Feature Branches (`feature/*`), Main ist produktiv |
| Merge / Review | Direktes Merge auf Main nach lokaler Verifikation |
| Commit-Meldungen | Aussagekräftig, referenzieren GitHub Issue: `refs #<issue-nr>` |

---

## Aufgabenverteilung

| Punkt | Vereinbarung |
|-------|-------------|
| Wo werden Aufgaben verwaltet? | GitHub Issues im `Hausautomatation-Embedded-Systems` Repository |
| Wie werden Aufgaben zugeteilt? | Pull-Prinzip – Team wählt selbständig aus dem Backlog |
| Backlog-Verwaltung | In `agent-workbench/projects/semesterprojekt/plan.md` |
| Fortschritt-Tracking | Open-Questions, Decisions, Review-Notes in `agent-workbench/` |

---

## Kommunikation

| Punkt | Vereinbarung |
|-------|-------------|
| Hauptkanal | Slack / MS Teams (Team-Workspace) |
| Synchrone Treffen | Wöchentlich oder nach Bedarf; Agenda/Notizen im Wiki |
| Asynchroner Austausch | GitHub Issues und PRs für fachliche Diskussionen |
| Wiki-Aktualisierung | Nach größeren Entscheidungen oder am Sprint-Ende |

---

## Definition of Ready

Ein Issue ist ready zum Entwickeln, wenn:

- ✅ **User Story / Anforderung geklärt** – Issue enthält Wiki-Link zur Feature-Seite (ggf. unter `Features/`)
- ✅ **Akzeptanzkriterien vorhanden** – Checklist im Issue ist ausfüllbar
- ✅ **Scope geklärt** – Technische Diskussion im Issue abgeschlossen
- ✅ **Team-Konsens** – Keine offenen Fragen oder Abhängigkeiten

---

## Definition of Done

Eine Funktion / ein Bugfix gilt als fertig, wenn:

- ✅ **Code ist funktionstüchtig** – Feature läuft lokal
- ✅ **Tests vorhanden** – Unit Tests für kritische Logik; grüner Build
- ✅ **Code-Qualität** – Kein offensichtlicher Code-Smell; Dokumentation vorhanden
- ✅ **Wiki aktualisiert** – Feature-Seite im Wiki unter `Features/` + Umsetzung dokumentiert
- ✅ **GitHub Issue aktualisiert** – Akzeptanzkriterien-Checklist ist 100% bestätigt

---

## Abnahmeprozess

Jede Funktion / jedes Feature durchläuft formale Abnahme durch die Dozierenden:

### 1. **Anforderung im Wiki**
   - Jedes größere Feature hat eine Wiki-Seite unter `Features/` mit:
     - User Story / Anforderung
     - Akzeptanzkriterien (funktional)
     - **Abnahme-Tabelle** (Dozierenden füllen aus)

### 2. **Umsetzung – GitHub Issue**
   - GitHub Issue enthält:
     - Link zur Wiki-Seite
     - Technische Akzeptanzkriterien-Checkliste (für Team / Agent)
     - **Kein inhaltlicher Duplikat** – Wiki ist Quelle der Wahrheit

### 3. **Implementierung & Verifikation**
   - Team markiert Issue als `in-progress`
   - Code wird auf Feature Branch entwickelt
   - Lokale Verifikation gegen Definition of Done

### 4. **Abnahme durch Dozierenden**
   - Dozierenden testen Feature gegen Wiki-Anforderungen
   - Füllen Abnahme-Tabelle in Wiki-Seite aus (Datum, Name, Status)
   - ✅ / ❌ / 🔄 (Nachbesserung erforderlich)

### 5. **Abschluss**
   - Nach Abnahme:
     - GitHub Issue wird geschlossen
     - Backlog-Status in `plan.md` auf ✅ gesetzt
     - Feature Branch wird gelöscht

---

## KI-gestützte Entwicklung (Agent / Copilot)

- **Einsatz erlaubt** – Copilot/Agenten unterstützen Implementierung und Recherche
- **Ergebnisse müssen geprüft werden** – Team/Dozierenden sind verantwortlich für Korrektheit
- **Dokumentation** – Verwendete Prompts und Entscheidungen werden notiert (siehe `agent-workbench/prompts/`)
- **Qualität** – Siehe Copilot-Anweisungen: Fakten mit Quellen, keine Annahmen ohne Kennzeichnung

---

## Offene Punkte

- [ ] Exakte Kommunikationsplattform bestätigen (Slack / Teams / Discord)
- [ ] Sprint-Länge / Meilensteine definieren
- [ ] Review-Prozess für Code-Qualität kalibrieren (optional: automatische Checks)
- [ ] Eskalations-Prozess für blockierte Issues

---

**Version:** 1.0  
**Zuletzt aktualisiert:** Mai 2026  
**Verantwortlich:** Entwicklungsteam
