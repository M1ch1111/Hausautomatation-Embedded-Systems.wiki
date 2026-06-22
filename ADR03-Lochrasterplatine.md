# ADR03: Warum Lochrasterplatine verlötet statt Steckbrett?

**Status:** ✅ **Akzeptiert**  
**Bezug:** Hardware-Integration, Zuverlässigkeit  
**Datum der Entscheidung:** Juni 2026

---

## Kontext

In der Schlüsselbox müssen das RFID-Lesegerät, der Reed-Sensor, das LCD-Display und der ESP32 miteinander verbunden werden. Für den Prototypenbau werden oft Breadboards (Steckbretter) genutzt, aber für den langfristigen Einsatz gibt es verschiedene Grade der Dauerhaftigkeit.

### Problem
Die Schlüsselbox hängt im Flur, es werden täglich Schlüssel hineingehängt und herausgenommen. Dadurch entstehen Erschütterungen. Wackelkontakte würden das System unzuverlässig machen.

---

## Entscheidung

Alle Verbindungen zwischen den Komponenten und dem ESP32 werden **fest auf einer Lochrasterplatine verlötet**.

![Kabelbaum der Lochrasterplatine](Bilder/kabelbaum.jpg)  

---

## Begründung

- **Mechanische Stabilität:** Jumper-Kabel auf einem Steckbrett lösen sich durch Erschütterungen leicht. Eine verlötete Verbindung verhindert Wackelkontakte.
- **Kompakte Bauweise:** Eine Lochrasterplatine benötigt deutlich weniger Platz als ein klassisches Steckbrett und lässt sich gut in die 3D-gedruckte Schlüsselbox integrieren.
- **Zuverlässigkeit:** Da SPI- und I2C-Verbindungen (für RFID und Display) empfindlich auf Kontaktprobleme reagieren, ist Löten der sicherste Weg, um Signalfehler zu vermeiden.

---

## Alternativen (überlegt, aber verworfen)

### Alternative 1: Steckbrett (Breadboard)
Eignet sich hervorragend für die erste Testphase (M2), ist jedoch nicht alltagstauglich, da Kabel versehentlich herausrutschen können, wenn man z.B. einen Schlüssel in die Box wirft.

### Alternative 2: Professionell gefertigte Platine (PCB)
Ein eigens designtes PCB wäre noch robuster und professioneller. Der Zeit- und Kostenaufwand für das Design und die Bestellung steht jedoch nicht im Verhältnis zum Nutzen für diesen Einzel-Prototypen.

---

## Trade-offs

### ✅ Positiv
- Sehr hohe Stabilität im Alltagseinsatz
- Keine Wackelkontakte
- Sauberes Kabelmanagement in der Box

### ⚠️ Negativ / Risiko
- Änderungen an der Verschaltung sind nachträglich schwer und zeitaufwändig umzusetzen
- Benötigt handwerkliches Geschick und Zeit beim Löten

### 📝 Folgearbeit
- Schaltplan sorgfältig prüfen, bevor gelötet wird
- Ausreichend Platz im Gehäuse für die Platine vorsehen

---

## Verweise

- [Komponenten.md - Jumper Kabel & Lochrasterplatine](Komponenten.md#diverse-jumper-kabel)
- [Software.md - Datenfluss & Kommunikation](Software.md#-datenfluss--kommunikation)

---

**← zurück zu** [Architektur-Entscheidungen](Architektur-Entscheidungen.md)
