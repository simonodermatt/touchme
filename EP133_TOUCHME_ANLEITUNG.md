# Anleitung: Teenage Engineering EP-133 K.O. II + Playtronica TouchMe (mit Wassergeräuschen & 4 Samples auf A–D)

> **Kurz-Hinweis:** Diese Anleitung bezieht sich auf den **Teenage Engineering EP-133 K.O. II** in Verbindung mit dem **Playtronica TouchMe** und deiner **TouchMe → EP-133 Web-App** (MIDI Bridge + Sample Slicer). Alle Tastenkombinationen stammen aus dem offiziellen Teenage-Engineering-Handbuch (inkl. OS 2.5+) und der offiziellen Playtronica-Dokumentation.

---

## Überblick: Dein Ziel-Setup

- **1 eigenes Projekt** auf dem EP-133 (automatisch gespeichert, jederzeit wieder aufrufbar).
- **4 eigene Samples** (kurze & lange Wassergeräusche) verteilt auf die Gruppen **A, B, C und D**.
- **Jedes Sample in verschiedenen Tonhöhen** über alle 12 Pads und per **TouchMe** spielbar.
- **Organischer, weicher Klang** durch Hüllkurven (Envelope), Filter, Reverse und Reverb.

---

## Schritt 1: Eigenes, leeres Projekt anlegen & speichern

Der EP-133 hat **9 Projekte** (`1`–`9`). Ab Werk sind die Projekte `1`–`5` Demos und **`6`–`9` leer**.

1. Drücke **`MAIN`**, um auf den Startbildschirm zu kommen.
2. Halte **`MAIN`** gedrückt: Das aktuell aktive Projekt blinkt über den Ziffern-Pads `1`–`9`.
3. Halte währenddessen ein freies Zahlen-Pad (z. B. **`6`**) ca. **1 Sekunde lang gedrückt**, bis der EP-133 in das neue Projekt wechselt.
4. Lass beide Tasten los — du bist jetzt in deinem eigenen Projekt.

### Wie wird gespeichert?
- **Automatisches Speichern:** Der EP-133 speichert **jede Änderung** (geladene Sounds, Lautstärken, Filter, Effekte, Patterns) **sofort automatisch** im Gerät. Es gibt keinen separaten „Save“-Knopf.
- **Zwischenstand als Szene sichern (`COMMIT`):** Wenn du später Patterns aufnimmst und eine gute Version einfrieren willst, drücke **`SHIFT + MAIN`**. Das kopiert deinen aktuellen Stand in die nächste Szene.
- **Sicherheits-Backup (empfohlen):** Verbinde den EP-133 per USB-C mit dem Browser, öffne das **EP Sample Tool** (über den `EP Tool ↗`-Button in unserer App) und erstelle unter **Backup / Restore** gelegentlich eine Sicherung auf deinem PC/Handy.

---

## Schritt 2: Die 4 Wasser-Samples optimal vorbereiten (Sample Slicer)

Bevor die Samples auf den EP-133 kommen, bereite sie in unserer App im Tab **02 Sample Slicer** vor:

| Gruppe | Empfohlener Sample-Typ | Länge | Empfohlene Slicer-Einstellungen |
|---|---|---|---|
| **A** | Kurzer, klarer **Wassertropfen / „Plop“** | 0,2 – 0,8 s | Modus *One-Shot*, Fade-In `3 ms`, Fade-Out `25 ms`, Norm. `-0.3 dB`, Mono |
| **B** | Mittleres **Plätschern / Wellen-Spritzer** | 1,0 – 2,5 s | Modus *Phrase*, Fade-In `20 ms`, Fade-Out `80 ms`, Norm. `-0.3 dB`, Mono |
| **C** | Langes, ruhiges **Bachrauschen / Fläche** | 3,0 – 8,0 s | Modus *Phrase*, Fade-In `60 ms`, Fade-Out `200 ms`, Norm. `-0.3 dB`, Mono |
| **D** | **Spezial-Sound** (tiefes Blubbern, Unterwasser-Ton oder Glas-Klang) | 1,5 – 4,0 s | Modus *Phrase*, Fade-In `30 ms`, Fade-Out `150 ms`, Norm. `-0.3 dB`, Mono |

> **Tipp:** **Mono** spart 50 % Speicher auf dem EP-133 und erlaubt ab OS 2.5 bis zu **40 Sekunden** pro Sample (Stereo: 20 s). Gerade für Wassergeräusche mit anschließendem Stereo-Reverb am EP-133 klingt Mono als Ausgangsmaterial sehr sauber und aufgeräumt.

---

## Schritt 3: Die 4 Samples auf Gruppe A, B, C und D laden

Du hast zwei Wege — nimm den, der für dich bequemer ist:

### Weg A: Direkt per USB-Audio Live-Send (ab EP-133 OS 2.5, ohne Datei-Download)
1. Verbinde den EP-133 per **USB-C** mit Smartphone oder Laptop.
2. Einmalig am EP-133 USB-Audio aktivieren: **`SHIFT + ERASE`** → **`510`** (`smp.usb.rec`) wählen (optional **`511`** `smp.usb.mon` zum Mithören).
3. Am EP-133 **`SAMPLE`** drücken → so oft **`+`** drücken, bis im Display **`USB`** als Aufnahmequelle steht.
4. Gruppe **`A`** drücken → in unserer App **„Auswahl per USB senden“** (3s stummer Countdown) antippen → während des Countdowns am EP-133 **Pad `1`** gedrückt halten, bis das Sample durchgelaufen ist.
5. Dasselbe wiederholen für:
   - Gruppe **`B`** → **Pad `1`** (Sample 2)
   - Gruppe **`C`** → **Pad `1`** (Sample 3)
   - Gruppe **`D`** → **Pad `1`** (Sample 4)
6. Mit **`MAIN`** den Sample-Modus wieder verlassen.

### Weg B: Über das Teenage Engineering EP Sample Tool (WAV-Dateien)
1. Exportiere deine 4 Ausschnitte in unserer App als `.wav` (`46875 Hz`).
2. Öffne über **`EP Tool ↗`** das offizielle [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) in Chrome und ziehe die 4 WAV-Dateien auf vier freie Slots (merke dir die 3-stelligen Slot-Nummern, z. B. `701`, `702`, `703`, `704`).
3. Am EP-133 zuweisen:
   - Gruppe **`A`** → **`SOUND`** drücken → **Pad `1`** antippen → **`SOUND` gedrückt halten** und auf den Ziffernpads `7` `0` `1` tippen → **`ENTER`**.
   - Dasselbe für Gruppe **`B`** (Pad `1` → `702`), **`C`** (Pad `1` → `703`) und **`D`** (Pad `1` → `704`).
4. Mit **`MAIN`** zurück auf den Startbildschirm.

---

## Schritt 4: Jedes Sample über alle Tasten in verschiedenen Tonhöhen spielen (`KEYS`)

Genau hier liegt der häufigste Stolperstein am EP-133:

- **Ohne `KEYS`-Modus (`MAIN`)** spielt jedes der 12 Pads ein *anderes* Sample (Pad 1–12).
- **Mit `KEYS`-Modus (`KEYS`)** wird das **eine** ausgewählte Sample automatisch in **verschiedenen Tonhöhen über alle 12 Pads** (und über alle 128 MIDI-Noten!) verteilt.

### So aktivierst du es:
1. Drücke **`MAIN`**.
2. Drücke Gruppe **`A`** und tippe kurz auf **Pad `1`** (dein 1. Wasser-Sample).
3. Drücke **`KEYS`** (die Taste leuchtet).
4. Jetzt spielen alle 12 Pads dein Sample A in verschiedenen Tonhöhen!

### Tonleiter, Grundton & Oktave im `KEYS`-Modus einstellen:
- **`KEYS` gedrückt halten + `−` / `+`**: Oktave tiefer / höher.
- **`KEYS` gedrückt halten + `KNOB X` (orange)**: Grundton (Key) wählen.
- **`KEYS` gedrückt halten + `KNOB Y` (grau)**: Tonleiter (Scale) wählen — z. B. Pentatonik oder Chromatisch (`12T`).

### Live zwischen A, B, C und D wechseln:
Tippe einfach auf **`A`**, **`B`**, **`C`** oder **`D`** (und falls nötig kurz auf **Pad `1`**) — der EP-133 bleibt spielbereit für dein nächstes Wasser-Sample in allen Tonhöhen.

---

## Schritt 5: Ansteuerung mit dem Playtronica TouchMe (inkl. Lösung für „alle 4 ansprechen“)

### Grund-Setup MIDI (einmalig)
1. **Am EP-133:** **`SHIFT + ERASE`** (System-Menü) → MIDI-Kanal **`110`** (`mid.chn.all`, empfängt alle Kanäle) oder **`111`** (`mid.chn.ch.1`) wählen → mit **`ENTER`** bestätigen → **`MAIN`** drücken.
2. **In unserer App (Tab `01 MIDI Bridge`):**
   - **INPUT:** `TouchMe`
   - **OUTPUT:** `EP-133`
   - **Ziel-Kanal:** `Original` (oder `Kanal 1`)
   - **Oktave:** Starte mit **`−1`** (wichtiger Tipp: Der TouchMe sendet ab Werk sehr hoch von `C3` bis `C6`, MIDI-Noten `48–84`. Mit **`−1`** in unserer Bridge landen die Töne deutlich voller und musikalischer auf dem EP-133!).

### Jetzt gibt es zwei Spielweisen mit dem TouchMe:

#### Spielweise 1 (Empfohlen): Ein Sound nach dem anderen über alle Tonhöhen (`KEYS` AN)
- Am EP-133 ist **`KEYS` eingeschaltet**.
- Der **TouchMe** spielt das aktive Sample (z. B. Gruppe **A**, Pad `1`) fließend durch alle Tonhöhen — je stärker oder feuchter der Kontakt, desto höher der Ton.
- Mit einer Hand wechselst du am EP-133 per Druck auf **`A`**, **`B`**, **`C`** oder **`D`** zwischen deinen 4 Wasser-Sounds (kurze Tropfen ↔ langes Rauschen ↔ Blubbern).

#### Spielweise 2 (Geheimtipp!): Alle 4 Gruppen *ohne Umschalten* mit dem TouchMe ansprechen (`KEYS` AUS)
Wenn du möchtest, dass **eine einzige TouchMe-Berührung je nach Stärke automatisch alle 4 Gruppen A, B, C und D anspricht**, nutze diese offizielle MIDI-Zuordnung des EP-133 im normalen **`MAIN`-Modus (`KEYS` AUS)**:

| MIDI-Noten | Ziel auf dem EP-133 (bei `KEYS` AUS) |
|---|---|
| `36 – 47` | **Gruppe A** (alle 12 Pads) |
| `48 – 59` | **Gruppe B** (alle 12 Pads) |
| `60 – 71` | **Gruppe C** (alle 12 Pads) |
| `72 – 83` | **Gruppe D** (alle 12 Pads) |

**So richtest du diesen Multi-Zonen-Trick ein:**
1. Stelle in unserer **MIDI Bridge** die Oktave auf **`−1`** (dann deckt der TouchMe statt `48–84` den Bereich **`36–72`** ab, oder bei **`0`** den Bereich **`48–84`**).
2. Lege in **Gruppe A** dein 1. Sample auf mehrere Pads (z. B. Pad 1–6) und stimme sie über **`SOUND` → Pitch** leicht unterschiedlich (z. B. `-4`, `-2`, `0`, `+2`, `+5`, `+7`).
3. Mach dasselbe in **Gruppe B** (Sample 2), **Gruppe C** (Sample 3) und **Gruppe D** (Sample 4).
4. Schalte **`KEYS` AUS** (`MAIN`-Modus).
5. **Ergebnis:** Leichte Berührung am TouchMe spielt sanfte, tiefe Sounds aus **Gruppe A**, mittlere Berührung wandert in **Gruppe B** und **C**, starker Kontakt (oder Eintauchen ins Wasser!) löst die hellen Sounds in **Gruppe D** aus — **alle 4 Sounds reagieren nacheinander, ohne dass du am EP-133 umschalten musst!**

> **Bonus-Idee (Live-Looping):** Du kannst im `KEYS`-Modus zuerst eine lange Wasser-Fläche aus **Gruppe C** als Loop aufnehmen (`RECORD + PLAY`), sie im Hintergrund laufen lassen und dann auf **Gruppe A** (Wassertropfen) umschalten, um mit dem **TouchMe** live Tropfen-Melodien darüberzuspielen!

---

## Schritt 6: Sound-Design-Tricks – So klingen Wassergeräusche richtig schön

Rohe Wasseraufnahmen klingen oft etwas „rauschig“ oder abgehackt. Mit diesen 6 Handgriffen am EP-133 (und am TouchMe) verwandeln sie sich in warme, magische Klangwelten:

### 1. Play-Mode passend zu kurzen vs. langen Samples (`SHIFT + SOUND`)
Wähle dein Pad → drücke **`SHIFT + SOUND`** → erste Seite **`SND`**:
- **Kurze Tropfen (Gruppe A):** **`ONE`** (One-Shot) → jeder angetippte Tropfen klingt komplett aus, auch bei ganz kurzer TouchMe-Berührung.
- **Lange Wasserflächen (Gruppe B / C / D):** **`KEY`** (Gate) oder **`LEG`** (Legato) → der Klang läuft nur solange du berührst, und bei `LEG` gleiten Tonhöhenwechsel weicher ineinander.

### 2. Weiche Hüllkurve gegen Klicks (`SHIFT + SOUND` → `+` bis `ENV`)
Das ist der **wichtigste Trick für organische Sounds**:
- **`KNOB X` (Attack):** Etwas nach rechts drehen → das Wasser blendet weich ein statt hart zu „knallen“.
- **`KNOB Y` (Release):** Deutlich nach rechts drehen → beim Loslassen am TouchMe schwingt das Wasser sanft aus, statt abrupt abzureißen!
- *(Tipp: **`SHIFT` beim Drehen halten** für extra feine Regelung.)*

### 3. Magische Rückwärts-Wellen (`SHIFT + SOUND` → `+` bis `TIM`, OS 2.5+)
- Auf der **`TIM`**-Seite mit **`KNOB X`** auf **`REV` (Reverse)** stellen.
- Rückwärts abgespielte Wassertropfen und Plätschern klingen wie träumerische, sphärische Ambient-Wellen! Probiere das besonders auf **Gruppe D**.

### 4. Raum & Tiefe mit Reverb, Delay oder Chorus (`FX`-Taste)
1. Drücke **`FX`** → wähle mit **`−` / `+`** den Effekt **`REVERB`** (oder **`DELAY`** / **`CHORUS`**).
   - **Reverb-Tipp für Wasser:**
     - **`KNOB X` (Length):** Mittel bis hoch (schafft einen weiten Höhlen-/Ozean-Raum).
     - **`KNOB Y` (Color):** Leicht nach links („dunkler“) drehen — das nimmt scharfes Zischen aus dem Wasser und macht den Hall samtig weich!
2. **FX-Anteil pro Gruppe regeln:** Drücke **`A`**, **`B`**, **`C`** oder **`D`**, halte **`FADER`** gedrückt und wähle das **`FX`**-Pad → schiebe den Fader hoch.
   - *Beispiel:* Kurze Tropfen (A) viel Reverb/Delay, langes Bachrauschen (C) etwas weniger Reverb, damit es nicht matschig wird.

### 5. Scharfes Rauschen weichfiltern (Lowpass-Filter am Fader)
Wasser enthält viele hohe Frequenzen („Zischen“).
- Wähle die Gruppe (z. B. **C**) → halte **`FADER`** gedrückt und tippe das **`LPF`**-Pad (Low-Pass-Filter).
- Ziehe den Fader etwas herunter: Das grelle Rauschen verschwindet und verwandelt sich in einen warmen **Unterwasser- / Ambient-Klang**. Wenn du den Fader beim Spielen langsam hochziehst, „taucht“ der Sound wunderschön auf!

### 6. TouchMe selbst „schöner“ einstellen
- **Pentatonische Tonleiter wählen:** Auf der Rückseite des TouchMe über die `SCALE`-Ringe auf **Pentatonik** stellen (5 harmonische Töne — egal wie man berührt, es klingt nie schief!).
- **Feintuning im Browser (`https://settings.playtronica.com/#/touchme` in Chrome):**
  - **Humanize einschalten:** Variiert die Lautstärke jeder Note leicht (statt starr immer 127) → klingt bei Tropfen und Wellen viel lebendiger!
  - **Custom Range etwas eingrenzen:** Z. B. auf `C3` bis `C5` (2 Oktaven statt 3). Zu hohe Töne (`C6`) klingen bei Wasser-Samples oft zu dünn/spitz.
  - **Sensitivity anpassen:** Wenn du echtes Wasser (Schale mit Wasser + Krokodilklemme an ein TouchMe-Pad) als Sensor nutzt, leitet Wasser sehr gut — drehe die Empfindlichkeit bei Bedarf etwas herunter, damit du sanfte Übergänge spielen kannst.

---

## Schnell-Spickzettel (wichtigste Tasten am EP-133 K.O. II)

| Aktion | Tastenkombination am EP-133 |
|---|---|
| Projekt wechseln (1–9, 6–9 leer) | `MAIN` halten + Zahl `1`–`9` (ca. 1 Sek.) |
| Aktuelle Szene sichern/duplizieren | `SHIFT + MAIN` (*Commit*) |
| Sound in verschiedenen Tonhöhen spielen | Gruppe `A/B/C/D` → Pad → `KEYS` |
| Oktave im `KEYS`-Modus ändern | `KEYS` halten + `−` / `+` |
| Grundton / Tonleiter im `KEYS`-Modus | `KEYS` halten + `KNOB X` / `KNOB Y` |
| Play-Mode / Envelope / Reverse öffnen | Pad antippen → `SHIFT + SOUND` → `−` / `+` |
| Feineinstellung an Drehreglern | `SHIFT` halten + `KNOB X` / `KNOB Y` |
| Effekt (Reverb / Delay / Chorus) wählen | `FX` → `−` / `+` |
| Fader auf Lautstärke / Filter / FX stellen | `FADER` halten + gewünschtes Pad (`LVL`, `LPF`, `FX`, …) |
| System-Menü (MIDI-Kanal `110`, USB-Rec `510`, USB-Mon `511`) | `SHIFT + ERASE` → Nummer eingeben → `ENTER` |
| Zurück zum Hauptbildschirm | `MAIN` |
