# ADR06: Warum RFID (13,56 MHz) statt NFC oder Kamera für die Nutzererkennung?

**Status:** ✅ **Akzeptiert**  
**Bezug:** Hardware, Sensoren, Personalisierung  
**Datum der Entscheidung:** Juni 2026

---

## Kontext

Die Kernfunktion der Box ist die automatische Personalisierung (welcher Nutzer nimmt den Schlüssel?). Dafür muss das System den Schlüssel oder den Nutzer zuverlässig erkennen. Es gibt verschiedene Technologien: Kamera (Gesichtserkennung), NFC, Bluetooth-Tags oder RFID.

### Problem
Die Erkennung muss schnell, fehlerfrei, datenschutzfreundlich und alltagstauglich sein. Der Benutzer soll keinen zusätzlichen Aufwand haben (z.B. "Scannen" per Smartphone).

---

## Entscheidung

Wir nutzen ein **RFID-Lesegerät (13,56 MHz)**, bei dem an jedem Schlüsselbund ein kleiner passiver RFID-Tag (Dongle) befestigt wird.

---

## Begründung

- **Passive Technologie:** Die RFID-Tags benötigen keine Batterie, was den Wartungsaufwand auf null reduziert.
- **Größere Reichweite als NFC:** Das 13,56 MHz RFID Modul erlaubt eine Erkennung auf eine Distanz von bis zu 0-60mm. Der Tag muss also nicht exakt aufgelegt werden, sondern es reicht, wenn der Schlüssel in der Box hängt oder liegt.
- **Zuverlässigkeit:** RFID ist sehr robust gegenüber Störfaktoren. Es funktioniert auch im Dunkeln und ohne Sichtverbindung.

---

## Alternativen (überlegt, aber verworfen)

### Alternative 1: Kamera (Gesichtserkennung / Mustererkennung)
Wäre technologisch anspruchsvoll (Machine Learning), aber stark abhängig von den Lichtverhältnissen im Flur. Zudem ist eine Kamera im Eingangsbereich aus Datenschutzgründen (Privatsphäre) für viele Nutzer unerwünscht.

### Alternative 2: Aktive Bluetooth-Tags (BLE Beacons)
Erlauben eine größere Reichweite (Raum-Erkennung), benötigen aber eine kleine Batterie, die gewechselt werden muss. Das widerspricht dem "Set and Forget"-Ansatz eines Schlüssels.

### Alternative 3: NFC
NFC benötigt fast zwingend physischen Kontakt (oft < 1 cm). Das würde erfordern, dass Nutzer den Schlüsselbund exakt auf einen Punkt legen müssen, was den Komfort einschränkt.

---

## Trade-offs

### ✅ Positiv
- Extrem wartungsarm (keine Batterien in den Schlüsseln)
- Zuverlässig und alltagstauglich
- Sehr kostengünstige Hardware
- Keine Datenschutzbedenken wie bei einer Kamera

### ⚠️ Negativ / Risiko
- RFID-Signale können durch viel Metall am Schlüsselbund leicht abgeschirmt werden
- Lesereichweite ist begrenzt; die Box muss so gebaut sein, dass die Schlüssel nah genug am Lesegerät hängen.

### 📝 Folgearbeit
- 3D-Gehäuse so designen, dass das RFID-Modul optimal nah an den Aufhänge-Positionen der Schlüssel platziert ist.
- RFID-Tags an die Nutzer verteilen und im System registrieren.

---

## Verweise

- [Komponenten.md - Sensoren & Eingabe](Komponenten.md#-sensoren--eingabe)
- [Projektbericht.md - Lösungsansatz](Projektbericht.md)

---

**← zurück zu** [Architektur-Entscheidungen](Architektur-Entscheidungen.md)
