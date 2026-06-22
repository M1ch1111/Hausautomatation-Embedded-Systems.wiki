# ADR04: Warum räumlich verteilt (Box in Raum A, Raspberry Pi in Raum B)?

**Status:** ✅ **Akzeptiert**  
**Bezug:** Architektur, Platzierung der Hardware  
**Datum der Entscheidung:** Juni 2026

---

## Kontext

Die physische Schlüsselbox muss zwingend im Eingangsbereich (Flur) platziert werden, wo die Schlüssel aufbewahrt werden. Die zentrale Intelligenz (Webanwendung, Datenbank, MQTT-Broker) benötigt einen Raspberry Pi. Es stellt sich die Frage, wo dieser platziert wird.

### Problem
Der Flur bietet meist wenig Platz. Ein Raspberry Pi benötigt mehr Strom (12.5W+), erzeugt Abwärme und macht die Konstruktion der eigentlichen Schlüsselbox klobiger und teurer.

---

## Entscheidung

Das System wird **räumlich verteilt**. Die kompakte Schlüsselbox mit ESP32 und Sensoren wird im Flur montiert. Der Raspberry Pi wird in einem anderen Raum (z.B. Arbeitszimmer) betrieben und agiert als unabhängiger Server.

---

## Begründung

- **Kompaktes Design:** Die Schlüsselbox bleibt klein und optisch ansprechend, da sie keine große Hardware aufnehmen muss.
- **Zentrale Infrastruktur:** Der Raspberry Pi kann im Arbeitszimmer besser mit dem Netzwerk verbunden sein (z.B. per LAN-Kabel am Router) und als Server auch für künftige Smart-Home-Erweiterungen genutzt werden.
- **Thermische Vorteile:** Der Pi erzeugt Abwärme, die in einem geschlossenen 3D-Druck-Gehäuse (der Schlüsselbox) zu Hitzeproblemen führen könnte.

---

## Alternativen (überlegt, aber verworfen)

### Alternative 1: Alles in der Box (All-in-One)
Würde den ESP32 überflüssig machen, aber die Schlüsselbox stark vergrößern. Zudem wäre eine sehr starke Stromversorgung im Flur nötig, und die Abwärme des Pi wäre in der kleinen Box problematisch.

### Alternative 2: Komplett in der Cloud (Kein lokaler Pi)
Würde den lokalen Server einsparen, verursacht aber Abhängigkeiten von externen Diensten und eine ständige Internetanbindung. Die lokale Webanwendung auf dem Pi gewährt volle Datenkontrolle und Offline-Fähigkeit im LAN.

---

## Trade-offs

### ✅ Positiv
- Sehr elegante und schlanke Schlüsselbox
- Keine thermischen Probleme
- Der Raspberry Pi kann parallel für andere Projekte genutzt werden

### ⚠️ Negativ / Risiko
- System hängt von einer funktionierenden lokalen Netzwerkverbindung (WLAN) ab
- Zwei separate Stromanschlüsse notwendig (einer im Flur, einer für den Pi)

### 📝 Folgearbeit
- WLAN-Stabilität am Standort der Schlüsselbox sicherstellen
- Sicherstellen, dass der Pi immer unter der gleichen lokalen IP oder Hostname erreichbar ist

---

## Verweise

- [Komponenten.md - Funktionale Architektur](Komponenten.md#-funktionale-architektur--zusammenspiel)
- [Komponenten.md - ESP32 Erklärung](Komponenten.md#esp32-nodemcu-development-board-usb-c)

---

**← zurück zu** [Architektur-Entscheidungen](Architektur-Entscheidungen.md)
